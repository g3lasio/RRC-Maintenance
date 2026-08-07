import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

const SITE_ORIGIN = "https://rrcmaintenances.chyrris.com";

const serviceSlugs = [
  "junk-removal-hauling",
  "property-cleanouts",
  "commercial-cleanouts",
  "furniture-appliance-removal",
  "yard-debris-removal",
  "property-reset",
  "minor-property-maintenance",
];

const citySlugs = [
  "sacramento",
  "elk-grove",
  "rancho-cordova",
  "citrus-heights",
  "roseville",
  "folsom",
  "west-sacramento",
  "davis",
  "woodland",
  "rocklin",
];

const publicHtmlRoutes = [
  "/",
  "/es",
  "/services",
  "/es/servicios",
  ...serviceSlugs.flatMap((slug) => [
    `/services/${slug}`,
    `/es/servicios/${slug}`,
  ]),
  "/areas",
  "/es/areas",
  ...citySlugs.flatMap((slug) => [
    `/areas/${slug}`,
    `/es/areas/${slug}`,
  ]),
  "/privacy",
  "/terms",
  "/es/privacidad",
  "/es/terminos",
];

function runtimeEnv(extra = {}) {
  return {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
    ...extra,
  };
}

function executionContext() {
  return {
    waitUntil() {},
    passThroughOnException() {},
  };
}

async function request(path, init, extraEnv) {
  return worker.fetch(
    new Request(`http://localhost${path}`, init),
    runtimeEnv(extraEnv),
    executionContext(),
  );
}

test("all 44 public HTML routes render successfully", async () => {
  assert.equal(publicHtmlRoutes.length, 44);

  const responses = await Promise.all(
    publicHtmlRoutes.map((path) =>
      request(path, { headers: { accept: "text/html" } }),
    ),
  );

  responses.forEach((response, index) => {
    assert.equal(
      response.status,
      200,
      `${publicHtmlRoutes[index]} returned ${response.status}`,
    );
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  });
});

test("worker serves pages when the host passes no bindings object", async () => {
  // vinext's Node production server calls fetch(request) with no env. Reading a
  // binding off that undefined threw before the first route ever ran, so every
  // page — not just the ones needing a binding — answered "Internal Server
  // Error". Static pages must render with no bindings at all.
  for (const path of ["/", "/es", "/robots.txt"]) {
    const response = await worker.fetch(
      new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
      undefined,
      executionContext(),
    );
    assert.equal(response.status, 200, `${path} returned ${response.status}`);
  }

  // The quote route still needs its webhook binding, and says so honestly
  // instead of surfacing a crash.
  const quote = await worker.fetch(
    new Request("http://localhost/api/quote", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "No Bindings QA",
        phone: "(916) 555-0117",
        city: "Sacramento",
        service: "Junk removal / hauling",
        details: "Runs without a bindings object present.",
        consent: true,
        language: "en",
      }),
    }),
    undefined,
    executionContext(),
  );
  assert.equal(quote.status, 503);
});

test("worker keeps host environment variables a Node deployment provides", async () => {
  // Railway and other Node hosts configure the app through process.env and pass
  // no bindings. The worker used to clear every unbound name on each request,
  // deleting the deployment's own webhook URL and forcing a permanent 503.
  const originalUrl = process.env.LEADPRIME_WEBHOOK_URL;
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";

  process.env.LEADPRIME_WEBHOOK_URL =
    "https://leadprime.chyrris.com/api/leads/webhook/wh_host-env";
  globalThis.fetch = async (input) => {
    capturedUrl = String(input);
    return new Response("{}", { status: 201 });
  };

  try {
    const response = await worker.fetch(
      new Request("http://localhost/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Host Env QA",
          phone: "(916) 555-0118",
          city: "Sacramento",
          service: "Junk removal / hauling",
          details: "The host environment must survive the bindings bridge.",
          consent: true,
          language: "en",
        }),
      }),
      undefined,
      executionContext(),
    );

    assert.equal(response.status, 200);
    assert.equal(
      capturedUrl,
      "https://leadprime.chyrris.com/api/leads/webhook/wh_host-env",
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUrl === undefined) delete process.env.LEADPRIME_WEBHOOK_URL;
    else process.env.LEADPRIME_WEBHOOK_URL = originalUrl;
  }
});

test("home pages include indexable bilingual metadata and structured data", async () => {
  const [englishResponse, spanishResponse] = await Promise.all([
    request("/", { headers: { accept: "text/html" } }),
    request("/es", { headers: { accept: "text/html" } }),
  ]);
  const english = await englishResponse.text();
  const spanish = await spanishResponse.text();

  assert.match(
    english,
    new RegExp(`<link rel="canonical" href="${SITE_ORIGIN}/"`),
  );
  assert.match(english, /hrefLang="es-US"/i);
  assert.match(english, /property="og:image"/);
  assert.match(english, /"@type":"FAQPage"/);
  assert.match(english, /lp_wid_7c6eba12d71608084e7147734368398423c5da64/);
  assert.match(english, /name="preferredTime"/);
  assert.match(english, /Commercial cleanout/);
  assert.match(english, /class="language-toggle"/);
  assert.match(english, /href="tel:\+19167755412"/);
  assert.match(english, /Painting &amp; turnover touch-ups/);
  assert.match(english, /Selective demolition &amp; tear-out/);
  assert.match(english, /pattern="\\\(\[0-9\]\{3\}\\\) \[0-9\]\{3\}-\[0-9\]\{4\}"/);
  assert.match(english, /Representative scenes created to explain the service/);
  assert.doesNotMatch(english, /name="robots" content="noindex/i);

  assert.match(english, /"@type":\["LocalBusiness","HomeAndConstructionBusiness"\]/);
  assert.match(english, /"@type":"GeoCircle"/);
  assert.match(english, /rel="alternate" type="text\/plain" href="\/llms\.txt"/);
  assert.match(english, /rel="icon" href="[^"]*\/favicon\.png"/);
  assert.match(english, /rel="apple-touch-icon" href="[^"]*\/apple-touch-icon\.png"/);
  assert.doesNotMatch(english, /favicon\.svg/);

  assert.match(spanish, /<main lang="es-US"/);
  // The single root layout emits <html lang="en"> for every route, so the
  // Spanish chrome declares its own language for screen readers.
  assert.match(spanish, /<header class="site-header" lang="es-US"/);
  assert.match(spanish, /<footer class="site-footer" lang="es-US"/);
  assert.match(
    spanish,
    new RegExp(`<link rel="canonical" href="${SITE_ORIGIN}/es"`),
  );
  assert.match(spanish, /hrefLang="en-US"/i);
});

test("crawler and AI discovery endpoints expose the complete site", async () => {
  const [robotsResponse, sitemapResponse, llmsResponse, manifestResponse] =
    await Promise.all([
      request("/robots.txt"),
      request("/sitemap.xml"),
      request("/llms.txt"),
      request("/manifest.webmanifest"),
    ]);

  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  assert.match(robots, /User-Agent: OAI-SearchBot/i);
  // Assistant crawlers largely ignore the wildcard group, so each has to be
  // named for RRC to be readable and citable by that assistant.
  for (const agent of [
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-User",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "Amazonbot",
    "DuckAssistBot",
  ]) {
    assert.match(
      robots,
      new RegExp(`User-Agent: ${agent}\\s*$`, "im"),
      `robots.txt is missing ${agent}`,
    );
  }
  assert.match(robots, /Disallow: \/api\//i);
  assert.match(robots, new RegExp(`Sitemap: ${SITE_ORIGIN}/sitemap\\.xml`, "i"));
  assert.match(robots, new RegExp(`Host: ${SITE_ORIGIN}`, "i"));

  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  assert.equal((sitemap.match(/<url>/g) || []).length, 44);
  assert.match(sitemap, /hreflang="es-US"/);
  assert.match(sitemap, /\/areas\/sacramento/);
  assert.match(sitemap, /\/es\/servicios\/property-cleanouts/);
  assert.match(sitemap, /\/services\/commercial-cleanouts/);

  assert.equal(llmsResponse.status, 200);
  const llms = await llmsResponse.text();
  assert.match(llms, /^# RRC Maintenance & Hauling/m);
  assert.match(llms, /Call or text: \+1-916-775-5412/);
  assert.match(llms, /Website photography is representative/);
  assert.match(llms, /\/llms-full\.txt/);

  const llmsFullResponse = await request("/llms-full.txt");
  assert.equal(llmsFullResponse.status, 200);
  const llmsFull = await llmsFullResponse.text();
  // An assistant should be able to answer from this one file, so every service
  // and every city has to be present with its own detail.
  for (const slug of serviceSlugs) {
    assert.match(llmsFull, new RegExp(`/services/${slug}\\b`), `llms-full.txt is missing ${slug}`);
  }
  for (const slug of citySlugs) {
    assert.match(llmsFull, new RegExp(`/areas/${slug}\\b`), `llms-full.txt is missing ${slug}`);
  }
  assert.match(llmsFull, /\(916\) 775-5412/);
  assert.match(llmsFull, /How is a hauling quote calculated\?/);
  assert.match(llmsFull, /not currently a licensed contractor/);

  assert.equal(manifestResponse.status, 200);
  const manifest = await manifestResponse.json();
  assert.equal(manifest.name, "RRC Maintenance & Hauling");
  assert.equal(manifest.theme_color, "#072e1b");
  // The starter template's placeholder favicon.svg was a generic blue mark and
  // won over the PNG in every browser that prefers SVG. It is gone; only the
  // RRC emblem ships now.
  assert.ok(
    manifest.icons.every((icon) => !icon.src.endsWith(".svg")),
    "manifest still references an SVG icon",
  );
  assert.ok(manifest.icons.some((icon) => icon.purpose === "maskable"));
});

test("quote API rejects malformed requests without contacting LeadPrime", async () => {
  const response = await request("/api/quote", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "QA", phone: "123" }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    ok: false,
    error: "Missing or invalid required fields",
  });
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("quote API requires the server-only LeadPrime runtime binding", async () => {
  const response = await request("/api/quote", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "RRC Binding QA",
      phone: "(916) 555-0110",
      city: "Sacramento",
      service: "Property cleanout",
      details: "Runtime binding validation without an external submission.",
      consent: true,
      companyWebsite: "",
      language: "en",
    }),
  });

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    ok: false,
    error: "Service unavailable",
  });
});

test("quote API maps a valid request onto the LeadPrime webhook contract", async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  let capturedInit;

  globalThis.fetch = async (input, init) => {
    capturedUrl = String(input);
    capturedInit = init;
    return new Response(JSON.stringify({ success: true }), {
      status: 201,
      headers: { "content-type": "application/json" },
    });
  };

  try {
    const response = await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "RRC Integration QA",
          phone: "(916) 555-0110",
          city: "Sacramento 95824",
          service: "Property or rental cleanout",
          details: "Automated mapping test; no external lead should be created.",
          preferredDate: "2026-08-15",
          preferredTime: "8:00\u201311:00 AM",
          consent: true,
          companyWebsite: "",
          language: "en",
          sourceUrl: "https://example.com/services/property-cleanouts",
        }),
      },
      {
        LEADPRIME_WEBHOOK_URL:
          "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
      },
    );

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(
      capturedUrl,
      "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
    );
    assert.equal(capturedInit.method, "POST");

    const payload = JSON.parse(capturedInit.body);
    assert.equal(payload.name, "RRC Integration QA");
    assert.equal(payload.phone, "+19165550110");
    assert.equal(payload.city, "Sacramento 95824");
    assert.equal(payload.service, "Property or rental cleanout");
    assert.equal(payload.project_type, "Property or rental cleanout");
    assert.equal(payload.timeline, "2026-08-15 \u00b7 8:00\u201311:00 AM");
    assert.match(payload.message, /Preferred arrival window: 8:00\u201311:00 AM/);
    assert.match(payload.message, /City\/ZIP: Sacramento 95824/);
    assert.equal(
      payload.page_url,
      "https://example.com/services/property-cleanouts",
    );

    // LeadPrime only records A2P 10DLC consent for these exact field names; any
    // other spelling silently stores the lead with no consent on file.
    assert.equal(payload.consent, true);
    assert.match(payload.consent_text, /^I agree that RRC may call or text me/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("quote API forwards the Spanish consent text it actually displayed", async () => {
  const originalFetch = globalThis.fetch;
  let capturedInit;

  globalThis.fetch = async (input, init) => {
    capturedInit = init;
    return new Response("{}", { status: 201 });
  };

  try {
    await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Prueba QA",
          phone: "(916) 555-0111",
          city: "Elk Grove",
          service: "Retiro / hauling",
          details: "Prueba automatizada del contrato del webhook.",
          consent: true,
          language: "es",
        }),
      },
      {
        LEADPRIME_WEBHOOK_URL:
          "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
      },
    );

    const payload = JSON.parse(capturedInit.body);
    assert.equal(payload.consent, true);
    assert.match(payload.consent_text, /^Acepto que RRC me llame/);
    assert.match(payload.message, /Preferred language: Spanish/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("quote API keeps campaign attribution from hijacking the LeadPrime source", async () => {
  const originalFetch = globalThis.fetch;
  const bodies = [];

  globalThis.fetch = async (input, init) => {
    bodies.push(JSON.parse(init.body));
    return new Response("{}", { status: 201 });
  };

  const base = {
    name: "Attribution QA",
    phone: "(916) 555-0112",
    city: "Roseville",
    service: "Junk removal / hauling",
    details: "Attribution mapping check for the quote route.",
    consent: true,
    language: "en",
  };
  const env = {
    LEADPRIME_WEBHOOK_URL:
      "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
  };

  try {
    // Organic UTM tagging: utm_source must NOT be forwarded, because LeadPrime
    // copies it onto the lead's `source` and only its ad allow-list receives the
    // proactive first-touch follow-up. It is preserved in the note instead.
    await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...base,
          attribution: {
            utm_source: "newsletter",
            utm_medium: "email",
            utm_campaign: "august-cleanouts",
          },
        }),
      },
      env,
    );

    assert.equal(bodies[0].utm_source, undefined);
    assert.equal(bodies[0].utm_medium, "email");
    assert.equal(bodies[0].utm_campaign, "august-cleanouts");
    assert.match(bodies[0].message, /Campaign source: newsletter/);

    // A real ad click already decides the source, so utm_source rides along.
    await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...base,
          attribution: { utm_source: "google", gclid: "abc123" },
        }),
      },
      env,
    );

    assert.equal(bodies[1].gclid, "abc123");
    assert.equal(bodies[1].utm_source, "google");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("quote API signs the payload when a webhook secret is configured", async () => {
  const originalFetch = globalThis.fetch;
  let capturedInit;

  globalThis.fetch = async (input, init) => {
    capturedInit = init;
    return new Response("{}", { status: 201 });
  };

  try {
    await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Signature QA",
          phone: "(916) 555-0113",
          city: "Folsom",
          service: "Yard debris removal",
          details: "Signature check for the LeadPrime HMAC contract.",
          consent: true,
          language: "en",
        }),
      },
      {
        LEADPRIME_WEBHOOK_URL:
          "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
        LEADPRIME_WEBHOOK_SECRET: "test-secret",
      },
    );

    const signature = capturedInit.headers["X-LeadPrime-Signature"];
    assert.match(signature, /^[0-9a-f]{64}$/);

    const { createHmac } = await import("node:crypto");
    const expected = createHmac("sha256", "test-secret")
      .update(capturedInit.body)
      .digest("hex");
    assert.equal(signature, expected);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("quote API retries once when LeadPrime fails before writing the lead", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;
    return calls === 1
      ? new Response("boom", { status: 500 })
      : new Response("{}", { status: 201 });
  };

  try {
    const response = await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Retry QA",
          phone: "(916) 555-0114",
          city: "Davis",
          service: "Junk removal / hauling",
          details: "Retry behaviour check for the quote route.",
          consent: true,
          language: "en",
        }),
      },
      {
        LEADPRIME_WEBHOOK_URL:
          "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
      },
    );

    assert.equal(calls, 2);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("quote API routes to a configured LeadPrime pipeline group", async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";

  globalThis.fetch = async (input) => {
    capturedUrl = String(input);
    return new Response("{}", { status: 201 });
  };

  try {
    await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Group QA",
          phone: "(916) 555-0115",
          city: "Woodland",
          service: "Property Reset for a rental",
          details: "Pipeline routing check for the quote route.",
          consent: true,
          language: "en",
        }),
      },
      {
        LEADPRIME_WEBHOOK_URL:
          "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
        LEADPRIME_LEAD_GROUP: "property-managers",
      },
    );

    assert.equal(
      capturedUrl,
      "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only?group=property-managers",
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("quote API drops honeypot submissions without contacting LeadPrime", async () => {
  const originalFetch = globalThis.fetch;
  let called = false;

  globalThis.fetch = async () => {
    called = true;
    return new Response("{}", { status: 201 });
  };

  try {
    const response = await request(
      "/api/quote",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Spam Bot",
          phone: "(916) 555-0116",
          city: "Sacramento",
          service: "Junk removal / hauling",
          details: "Filled every field including the hidden one.",
          consent: true,
          companyWebsite: "https://spam.example",
          language: "en",
        }),
      },
      {
        LEADPRIME_WEBHOOK_URL:
          "https://leadprime.chyrris.com/api/leads/webhook/wh_test-only",
      },
    );

    assert.equal(response.status, 200);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
