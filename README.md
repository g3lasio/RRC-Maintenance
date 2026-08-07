# RRC Maintenance & Hauling

Production website for RRC Maintenance & Hauling, a bilingual hauling,
property-cleanout and property-ready service based in Greater Sacramento.

## What is included

- English and Spanish experiences with separate indexable URLs
- Six service pages in each language
- Ten Greater Sacramento city pages in each language
- Call, SMS and photo-quote calls to action for `(916) 775-5412`
- Server-side quote form integration with LeadPrime
- LeadPrime chat widget integration
- Privacy, service terms and service-limit disclosures
- Responsive navigation and mobile action bar
- XML sitemap, robots.txt, canonical URLs and `hreflang`
- LocalBusiness, Service, FAQ, ItemList and Breadcrumb JSON-LD
- Open Graph and social-sharing metadata
- AI-discovery support through OAI-SearchBot access and `/llms.txt`
- Web app manifest, security headers and route/integration tests

## Routes

- `/` and `/es`
- `/services` and `/es/servicios`
- `/services/[service]` and `/es/servicios/[service]`
- `/areas` and `/es/areas`
- `/areas/[city]` and `/es/areas/[city]`
- `/privacy`, `/terms`, `/es/privacidad`, `/es/terminos`
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`
- `/api/quote`

## Local development

Requirements: Node.js 22.13 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Useful checks:

```bash
npm run lint
npm test
npm run validate:artifact
```

## Environment variables

`LEADPRIME_WEBHOOK_URL` is required in production and must remain secret. The
public website never receives this value; the quote route sends leads to it
from the server.

`NEXT_PUBLIC_SITE_URL` sets the canonical origin used by metadata and the XML
sitemap. Update it when the permanent custom domain is connected.

`GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` are optional ownership
tokens for the respective webmaster tools.

## LeadPrime integrations

The quote form validates and normalizes requests at `/api/quote`, then forwards
only approved fields to the configured LeadPrime webhook. The webhook URL is
not committed to source control.

The LeadPrime widget token is intentionally public because it is used by the
browser embed. The widget script loads after the page and does not block the
primary content.

## Search and AI discovery

Every public page is server-rendered and included in the sitemap. English and
Spanish equivalents have canonical and alternate-language links. Structured
data describes the business, services, service areas, breadcrumbs and visible
FAQ content. `robots.txt` allows standard search crawlers and OAI-SearchBot
while excluding the lead API from crawling.

Search Console and Bing Webmaster Tools still require domain ownership and a
one-time sitemap submission after the permanent domain is connected.

## Content notes

Website photographs are representative AI-created service images and are not
presented as completed RRC projects. Hauling availability depends on address,
material type and local requirements. RRC is not advertised as a licensed
contractor; maintenance copy is limited accordingly.
