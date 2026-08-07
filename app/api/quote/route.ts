import { NextRequest, NextResponse } from "next/server";

type QuotePayload = {
  name?: unknown;
  phone?: unknown;
  city?: unknown;
  service?: unknown;
  details?: unknown;
  preferredDate?: unknown;
  consent?: unknown;
  companyWebsite?: unknown;
  language?: unknown;
  sourceUrl?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: NextRequest) {
  let payload: QuotePayload;

  try {
    payload = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  if (clean(payload.companyWebsite, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(payload.name, 100);
  const phone = clean(payload.phone, 24);
  const city = clean(payload.city, 100);
  const service = clean(payload.service, 120);
  const details = clean(payload.details, 1600);
  const preferredDate = clean(payload.preferredDate, 30);
  const language = payload.language === "es" ? "es" : "en";
  const sourceUrl = clean(payload.sourceUrl, 500);
  const consent = payload.consent === true;

  if (!name || !phone || !city || !service || !details || !consent) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }

  const webhookUrl = process.env.LEADPRIME_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ ok: false, error: "Service unavailable" }, { status: 503 });
  }

  const notes = [
    details,
    preferredDate ? `Preferred date: ${preferredDate}` : "",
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
        consent_to_sms: true,
        metadata: {
          city_or_zip: city,
          requested_service: service,
          preferred_date: preferredDate || null,
          language,
        },
      }),
      cache: "no-store",
    });

    if (!upstream.ok) {
      return NextResponse.json({ ok: false, error: "Lead service rejected request" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Lead service unavailable" }, { status: 502 });
  }
}
