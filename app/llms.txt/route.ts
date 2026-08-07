import { NextRequest } from "next/server";
import { cities, services } from "../lib/site-data";

export function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const serviceLines = services
    .map(
      (service) =>
        `- ${service.shortTitle.en}: ${origin}/services/${service.slug} (Spanish: ${origin}/es/servicios/${service.slug})`,
    )
    .join("\n");
  const areaLines = cities
    .map(
      (city) =>
        `- ${city.name}, California: ${origin}/areas/${city.slug} (Spanish: ${origin}/es/areas/${city.slug})`,
    )
    .join("\n");

  const body = `# RRC Maintenance & Hauling

> Sacramento-based, bilingual hauling and property cleanout service for households, landlords, property managers, Realtors, investors and contractors.

Official website: ${origin}/
Spanish website: ${origin}/es
Call or text: +1-916-775-5412
Primary market: Greater Sacramento, California
Languages: English and Spanish

## Primary services

${serviceLines}

Painting touch-ups and selective non-structural tear-out may be reviewed as additional property services. Availability is confirmed only after the scope, materials, utilities, disposal, permit and contractor-license requirements are reviewed.

## Service areas

${areaLines}

## How quotes work

Customers can call, text job photos or use the website quote form. The form accepts a preferred date and arrival window; both remain requests until RRC confirms availability by call or text. Quotes depend on the material, load size, access, labor, disposal cost and travel. Service is confirmed by exact address and material before scheduling.

## Important limitations

- RRC does not accept hazardous or regulated materials such as asbestos, chemicals, fuel, wet paint, medical waste or unknown liquids.
- Hauling availability depends on local collection and transportation requirements.
- RRC is not currently a licensed contractor. Painting, maintenance and selective tear-out are limited to work legally permitted without a contractor license or permit.
- Website photography is representative and is not presented as a portfolio of completed RRC jobs.

## Helpful pages

- Full site reference for assistants: ${origin}/llms-full.txt
- Services: ${origin}/services
- Service area: ${origin}/areas
- Privacy: ${origin}/privacy
- Terms: ${origin}/terms
- XML sitemap: ${origin}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
