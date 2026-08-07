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
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/manifest.webmanifest`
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

`NEXT_PUBLIC_SITE_URL` sets the canonical origin used by metadata, the XML
sitemap and `robots.txt`. It defaults to the production domain
`https://rrcmaintenances.chyrris.com`, so it only needs setting to point a
preview deployment at itself.

`GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` are optional ownership
tokens for the respective webmaster tools.

`LEADPRIME_WEBHOOK_SECRET` is optional and only needed if the webhook key is
regenerated in LeadPrime. Regenerating issues an HMAC signing secret, after
which unsigned posts are rejected with `401`. When the variable is set, the
quote route signs the exact request body with HMAC-SHA256 and sends it as
`X-LeadPrime-Signature`.

`LEADPRIME_LEAD_GROUP` is optional and routes website leads to a specific
LeadPrime pipeline via `?group=<slug>`. An unknown slug falls back to the
default pipeline rather than dropping the lead.

## LeadPrime integrations

The quote form validates and normalizes requests at `/api/quote`, then forwards
only approved fields to the configured LeadPrime webhook. The webhook URL is not
committed to source control: this repository is public, and anyone holding the
URL can write leads into the CRM.

### Webhook field contract

LeadPrime's intake reads a fixed set of field names and silently ignores
anything else, so the payload uses these exact keys:

| Sent | LeadPrime column | Notes |
| --- | --- | --- |
| `name`, `phone`, `city` | same | `phone` is normalized to E.164 |
| `service` / `project_type` | `project_type` | |
| `message` | `notes` + `ai_summary` | full detail, then date, window, city, language |
| `timeline` | `timeline` | requested date and arrival window |
| `consent` | `has_sms_consent` | **must** be `consent`; other spellings record no consent |
| `consent_text` | `lead_consent.consent_text` | the exact opt-in wording shown to the visitor |
| `page_url` | `lead_consent.source_url` | only stored when consent is recorded |

`consent`, `consent_text` and `page_url` together write the A2P 10DLC consent
audit record. Renaming any of them means leads arrive with no consent on file
and RRC cannot lawfully text them.

### Campaign attribution

The form carries `utm_*` parameters and `gclid` / `fbclid` / `msclkid` through
the session so attribution survives navigation. `utm_source` is deliberately
withheld unless a click ID is also present: LeadPrime copies `utm_source` onto
the lead's `source`, and only sources in its ad allow-list (`webhook`,
`google_ads`, `meta_ads`, `microsoft_ads`, …) receive the proactive first-touch
follow-up. An untracked `utm_source` is written into the lead note instead.

The LeadPrime widget token is intentionally public because it is used by the
browser embed. The widget script loads after the page and does not block the
primary content. On phones the launcher is lifted above the fixed mobile action
bar so the two controls do not overlap.

## Search and AI discovery

Every public page is server-rendered and included in the sitemap. English and
Spanish equivalents have canonical and alternate-language links. Structured
data describes the business, services, service areas, breadcrumbs and visible
FAQ content. `robots.txt` allows standard search crawlers and OAI-SearchBot
while excluding the lead API from crawling.

`robots.txt` names each assistant crawler explicitly (OpenAI, Anthropic,
Perplexity, Google-Extended, Applebot-Extended, Meta, Amazon, DuckAssist and
others) because most of them ignore the wildcard group. `/llms.txt` is a short
orientation file and `/llms-full.txt` inlines every service, city and FAQ answer
so an assistant can answer from a single fetch instead of crawling 44 pages.

Search Console and Bing Webmaster Tools still require domain ownership and a
one-time sitemap submission after the permanent domain is connected.

## Content notes

Website photographs are representative AI-created service images and are not
presented as completed RRC projects. Hauling availability depends on address,
material type and local requirements. RRC is not advertised as a licensed
contractor; maintenance copy is limited accordingly.
