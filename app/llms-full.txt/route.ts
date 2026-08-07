import { NextRequest } from "next/server";
import { cities, faqs, PHONE_DISPLAY, services } from "../lib/site-data";

// The full-content companion to /llms.txt. An assistant answering "who hauls
// junk in Elk Grove" can read this one file instead of crawling 44 pages, so
// every service inclusion, city note and FAQ answer is inlined verbatim from the
// same data the pages render.
export function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;

  const serviceSections = services
    .map((service) =>
      [
        `### ${service.shortTitle.en}`,
        ``,
        `- English page: ${origin}/services/${service.slug}`,
        `- Spanish page: ${origin}/es/servicios/${service.slug}`,
        `- Full title: ${service.title.en}`,
        `- Summary: ${service.summary.en}`,
        `- What it can include:`,
        ...service.details.en.map((item) => `  - ${item}`),
        ``,
        `Spanish summary: ${service.summary.es}`,
      ].join("\n"),
    )
    .join("\n\n");

  const zoneNote = {
    Core: "Core service area. Availability confirmed by address and material.",
    Growth: "Scheduled service area. A higher job minimum may apply based on distance.",
    Extended: "Larger jobs by appointment. Trip minimums confirmed before scheduling.",
  } as const;

  const citySections = cities
    .map((city) =>
      [
        `### ${city.name}, California`,
        ``,
        `- English page: ${origin}/areas/${city.slug}`,
        `- Spanish page: ${origin}/es/areas/${city.slug}`,
        `- Coverage: ${city.zone} — ${zoneNote[city.zone]}`,
        `- Overview: ${city.intro.en}`,
        `- Common requests: ${city.localNeeds.en.join("; ")}`,
        `- Nearby communities: ${city.nearby.join(", ")}`,
      ].join("\n"),
    )
    .join("\n\n");

  const faqSections = faqs.en
    .map(([question, answer]) => `**${question}**\n${answer}`)
    .join("\n\n");

  const body = `# RRC Maintenance & Hauling — full site reference

> Bilingual (English/Spanish) hauling, junk removal and property cleanout
> service based in Sacramento, California, serving Greater Sacramento for
> households, landlords, property managers, Realtors, investors and contractors.

- Legal name: RRC Maintenance & Hauling LLC
- Call or text: ${PHONE_DISPLAY} (+1-916-775-5412) — same number for calls, texts and job photos
- English website: ${origin}/
- Spanish website: ${origin}/es
- Primary market: Greater Sacramento, California (roughly a 50-mile radius)
- Languages: English and Spanish
- Quote form: ${origin}/#quote
- Short summary for agents: ${origin}/llms.txt

## How to contact RRC

Three routes, all reaching the same team:

1. Call or text ${PHONE_DISPLAY}. Texting photos of the job is the fastest path
   to an accurate quote.
2. Submit the website quote form at ${origin}/#quote. It asks for name, mobile
   number, city or ZIP, the service needed, a description of the items and
   access, and an optional preferred date and arrival window.
3. Use the website chat widget, available on every page.

A requested date and arrival window are always a request, never a confirmed
booking. RRC confirms availability by call or text before the appointment.

## Services

${serviceSections}

Painting touch-ups and selective non-structural tear-out may be reviewed as
additional property services. Availability is confirmed only after the scope,
materials, utilities, disposal, permit and contractor-license requirements are
reviewed.

## Service areas

${citySections}

## How pricing works

Quotes depend on the amount and type of material, load size, access and stairs,
labor, disposal cost and travel distance. RRC does not publish flat prices
because those factors vary per job. Photos of the items and the path to the
truck allow a quote before scheduling. The scope and price are confirmed before
loading begins.

## Frequently asked questions

${faqSections}

## Important limitations

- RRC does not accept hazardous or regulated materials such as asbestos,
  chemicals, fuel, wet paint, medical waste or unknown liquids.
- Batteries, tires, refrigerants, concrete and unusually heavy material require
  advance confirmation.
- Hauling availability depends on the exact address, material type and local
  collection or transportation requirements.
- RRC is not currently a licensed contractor. Painting, maintenance and
  selective tear-out are limited to work legally permitted without a contractor
  license or permit. Plumbing, electrical, HVAC, roofing, hazardous-material and
  structural work are not offered.
- Website photography is representative and is not presented as a portfolio of
  completed RRC jobs.

## Site map

- Services index: ${origin}/services (Spanish: ${origin}/es/servicios)
- Service areas index: ${origin}/areas (Spanish: ${origin}/es/areas)
- Privacy: ${origin}/privacy (Spanish: ${origin}/es/privacidad)
- Terms: ${origin}/terms (Spanish: ${origin}/es/terminos)
- XML sitemap: ${origin}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
