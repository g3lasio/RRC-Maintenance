import { NextRequest, NextResponse } from "next/server";
import { CONSENT_TEXT } from "../../lib/site-data";

type QuotePayload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  city?: unknown;
  service?: unknown;
  details?: unknown;
  preferredDate?: unknown;
  preferredTime?: unknown;
  consent?: unknown;
  companyWebsite?: unknown;
  language?: unknown;
  sourceUrl?: unknown;
  attribution?: unknown;
};

const MAX_REQUEST_BYTES = 20_000;

// Campaign parameters LeadPrime stores on the lead. `utm_source` is handled
// separately below because it is the only one that rewrites the lead's `source`.
const ATTRIBUTION_KEYS = [
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "msclkid",
] as const;

const CLICK_ID_KEYS = ["gclid", "fbclid", "msclkid"] as const;

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanEmail(value: unknown) {
  const candidate = clean(value, 254);
  if (!candidate) return "";
  // Deliberately permissive: a malformed address should not cost RRC the lead,
  // so anything that is not plausibly an address is dropped rather than rejected.
  return /^[^\s@]+@[^\s@.]+\.[^\s@]+$/.test(candidate) ? candidate : "";
}

function cleanSourceUrl(value: unknown) {
  const candidate = clean(value, 500);
  if (!candidate) return "";

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

function cleanAttribution(value: unknown) {
  if (!value || typeof value !== "object") return {};

  const source = value as Record<string, unknown>;
  const result: Record<string, string> = {};

  for (const key of [...ATTRIBUTION_KEYS, "utm_source"] as const) {
    const entry = clean(source[key], 200);
    if (entry) result[key] = entry;
  }

  return result;
}

function normalizeUsPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const localDigits = digits.length === 11 && digits.startsWith("1")
    ? digits.slice(1)
    : digits;

  if (localDigits.length !== 10) return null;

  return {
    e164: `+1${localDigits}`,
    display: `(${localDigits.slice(0, 3)}) ${localDigits.slice(3, 6)}-${localDigits.slice(6)}`,
  };
}

function getWebhookUrl() {
  const value = process.env.LEADPRIME_WEBHOOK_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    const isLeadPrimeWebhook =
      url.protocol === "https:" &&
      url.hostname === "leadprime.chyrris.com" &&
      url.pathname.startsWith("/api/leads/webhook/wh_");
    if (!isLeadPrimeWebhook) return null;

    // Optional pipeline routing: LeadPrime reads ?group=<pipeline> and drops the
    // lead onto that board's first stage. An unknown group falls back to the
    // default pipeline on their side, so a stale value never loses the lead.
    const group = process.env.LEADPRIME_LEAD_GROUP;
    if (group && !url.searchParams.has("group")) {
      url.searchParams.set("group", group);
    }

    return url.toString();
  } catch {
    return null;
  }
}

// LeadPrime enforces an HMAC only for webhooks that have a signing secret, which
// is issued when the webhook key is regenerated. Signing whenever the secret is
// configured means a future key rotation cannot silently start returning 401.
async function signBody(secret: string, body: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(body));

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, error: "JSON request required" }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return json({ ok: false, error: "Request too large" }, 413);
  }

  let payload: QuotePayload;

  try {
    payload = (await request.json()) as QuotePayload;
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  if (clean(payload.companyWebsite, 200)) {
    return json({ ok: true });
  }

  const name = clean(payload.name, 100);
  const phone = clean(payload.phone, 24);
  const email = cleanEmail(payload.email);
  const city = clean(payload.city, 100);
  const service = clean(payload.service, 120);
  const details = clean(payload.details, 1600);
  const preferredDate = clean(payload.preferredDate, 30);
  const preferredTime = clean(payload.preferredTime, 60);
  const language = payload.language === "es" ? "es" : "en";
  const sourceUrl = cleanSourceUrl(payload.sourceUrl);
  const attribution = cleanAttribution(payload.attribution);
  const consent = payload.consent === true;
  const normalizedPhone = normalizeUsPhone(phone);

  if (
    !name ||
    !normalizedPhone ||
    !city ||
    !service ||
    !details ||
    !consent
  ) {
    return json({ ok: false, error: "Missing or invalid required fields" }, 400);
  }

  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    return json({ ok: false, error: "Service unavailable" }, 503);
  }

  // LeadPrime maps `utm_source` straight onto the lead's `source`, and only the
  // sources in its ad allow-list (webhook, google_ads, meta_ads, microsoft_ads…)
  // receive the proactive first-touch follow-up. Forwarding an arbitrary
  // `utm_source` would therefore silently opt website leads out of that
  // automation, so it is only sent when a click ID is already deciding the
  // source. Otherwise it is preserved in the note instead of being lost.
  const hasClickId = CLICK_ID_KEYS.some((key) => attribution[key]);
  const untrackedUtmSource = !hasClickId ? attribution.utm_source : "";

  const timeline = [preferredDate, preferredTime].filter(Boolean).join(" · ");

  const notes = [
    details,
    preferredDate ? `Preferred date: ${preferredDate}` : "",
    preferredTime ? `Preferred arrival window: ${preferredTime}` : "",
    `City/ZIP: ${city}`,
    `Preferred language: ${language === "es" ? "Spanish" : "English"}`,
    untrackedUtmSource ? `Campaign source: ${untrackedUtmSource}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const forwardedAttribution: Record<string, string> = {};
  for (const key of ATTRIBUTION_KEYS) {
    if (attribution[key]) forwardedAttribution[key] = attribution[key];
  }
  if (hasClickId && attribution.utm_source) {
    forwardedAttribution.utm_source = attribution.utm_source;
  }

  // Field names follow the LeadPrime webhook contract exactly. `consent`,
  // `consent_text` and `page_url` are what write the A2P 10DLC consent record;
  // any other spelling is ignored and the lead lands with no consent on file.
  const body = JSON.stringify({
    name,
    phone: normalizedPhone.e164,
    ...(email ? { email } : {}),
    city,
    service,
    project_type: service,
    message: notes,
    ...(timeline ? { timeline } : {}),
    consent: true,
    consent_text: CONSENT_TEXT[language],
    page_url: sourceUrl,
    source_url: sourceUrl,
    ...forwardedAttribution,
  });

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  const signingSecret = process.env.LEADPRIME_WEBHOOK_SECRET;
  if (signingSecret) {
    headers["X-LeadPrime-Signature"] = await signBody(signingSecret, body);
  }

  // One retry, deliberately narrow. A 5xx means LeadPrime threw before writing
  // the lead, and a TypeError means the request never reached it, so neither can
  // duplicate a lead. Timeouts are ambiguous and are not retried.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body,
        cache: "no-store",
        redirect: "follow",
        signal: AbortSignal.timeout(12_000),
      });

      if (upstream.ok) return json({ ok: true });

      if (upstream.status >= 500 && attempt === 0) continue;

      console.error("LeadPrime webhook rejected quote request", {
        status: upstream.status,
      });
      return json({ ok: false, error: "Lead service rejected request" }, 502);
    } catch (error) {
      if (error instanceof TypeError && attempt === 0) continue;

      console.error("LeadPrime webhook request failed", {
        reason: error instanceof Error ? error.name : "unknown",
      });
      return json({ ok: false, error: "Lead service unavailable" }, 502);
    }
  }

  console.error("LeadPrime webhook retry exhausted");
  return json({ ok: false, error: "Lead service unavailable" }, 502);
}
