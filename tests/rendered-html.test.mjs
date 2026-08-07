import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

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

test("home pages include indexable bilingual metadata and structured data", async () => {
  const [englishResponse, spanishResponse] = await Promise.all([
    request("/", { headers: { accept: "text/html" } }),
    request("/es", { headers: { accept: "text/html" } }),
  ]);
  const english = await englishResponse.text();
  const spanish = await spanishResponse.text();

  assert.match(
    english,
    /<link rel="canonical" href="https:\/\/rrc-maintenance-hauling\.g3lasio\.chatgpt\.site\/"/,
  );
  assert.match(english, /hrefLang="es-US"/i);
  assert.match(english, /property="og:image"/);
  assert.match(english, /"@type":"LocalBusiness"/);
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

  assert.match(spanish, /<main lang="es-US"/);
  assert.match(
    spanish,
    /<link rel="canonical" href="https:\/\/rrc-maintenance-hauling\.g3lasio\.chatgpt\.site\/es"/,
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
  assert.match(robots, /Disallow: \/api\//i);
  assert.match(
    robots,
    /Sitemap: https:\/\/rrc-maintenance-hauling\.g3lasio\.chatgpt\.site\/sitemap\.xml/i,
  );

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

  assert.equal(manifestResponse.status, 200);
  const manifest = await manifestResponse.json();
  assert.equal(manifest.name, "RRC Maintenance & Hauling");
  assert.equal(manifest.theme_color, "#072e1b");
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

test("quote API maps a valid request to the LeadPrime webhook", async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = "";
  let capturedInit;

  globalThis.fetch = async (input, init) => {
    capturedUrl = String(input);
    capturedInit = init;
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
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
          preferredTime: "8:00–11:00 AM",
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
    assert.equal(payload.lead_source, "RRC Website Quote Form");
    assert.equal(payload.preferred_language, "en");
    assert.equal(payload.consent_to_sms, true);
    assert.equal(payload.metadata.city_or_zip, "Sacramento 95824");
    assert.equal(payload.metadata.requested_service, "Property or rental cleanout");
    assert.equal(payload.metadata.preferred_date, "2026-08-15");
    assert.equal(payload.metadata.preferred_time, "8:00–11:00 AM");
    assert.equal(payload.metadata.phone_display, "(916) 555-0110");
    assert.match(payload.notes, /Preferred arrival window: 8:00–11:00 AM/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
