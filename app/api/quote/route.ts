import { NextRequest, NextResponse } from "next/server";

type QuotePayload = {
  name?: unknown;
  phone?: unknown;
  city?: unknown;
  service?: unknown;
  details?: unknown;
  preferredDate?: unknown;
  preferredTime?: unknown;
  consent?: unknown;
  companyWebsite?: unknown;
  language?: unknown;
  sourceUrl?: unknown;
};

const MAX_REQUEST_BYTES = 20_000;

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
  const city = clean(payload.city, 100);
  const service = clean(payload.service, 120);
  const details = clean(payload.details, 1600);
  const preferredDate = clean(payload.preferredDate, 30);
  const preferredTime = clean(payload.preferredTime, 60);
  const language = payload.language === "es" ? "es" : "en";
  const sourceUrl = cleanSourceUrl(payload.sourceUrl);
  const consent = payload.consent === true;
  const phoneDigits = phone.replace(/\D/g, "");

  if (
    !name ||
    !phone ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15 ||
    !city ||
    !service ||
    !details ||
    !consent
  ) {
    return json({ ok: false, error: "Missing or invalid required fields" }, 400);
  }

  const webhookUrl = process.env.LEADPRIME_WEBHOOK_URL;
  if (!webhookUrl) {
    return json({ ok: false, error: "Service unavailable" }, 503);
  }

  const notes = [
    details,
    preferredDate ? `Preferred date: ${preferredDate}` : "",
    preferredTime ? `Preferred arrival window: ${preferredTime}` : "",
    `City/ZIP: ${city}`,
    `Preferred language: ${language === "es" ? "Spanish" : "English"}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        phone,
        city,
        service,
        message: notes,
        notes,
        source: "RRC Website",
        lead_source: "RRC Website Quote Form",
        source_url: sourceUrl,
        preferred_language: language,
        consent_to_sms: consent,
        metadata: {
          city_or_zip: city,
          requested_service: service,
          preferred_date: preferredDate || null,
          preferred_time: preferredTime || null,
          language,
        },
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12_000),
    });

    if (!upstream.ok) {
      return json({ ok: false, error: "Lead service rejected request" }, 502);
    }

    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "Lead service unavailable" }, 502);
  }
}
