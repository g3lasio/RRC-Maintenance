# RRC Maintenance & Hauling

Production website for RRC Maintenance & Hauling in Greater Sacramento. The site is bilingual, mobile-first and built with Next.js/Vinext for Cloudflare Workers through ChatGPT Sites.

## Included

- English and Spanish home, service, city and legal pages
- Local SEO pages for ten Sacramento-area cities
- XML sitemap, robots directives, canonical URLs and language alternatives
- LocalBusiness structured data and `llms.txt` for AI discovery
- LeadPrime quote webhook and embedded chat
- Call and SMS actions for `(916) 775-5412`
- Automated checks for rendered metadata, discovery files and safe form validation

## Local development

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Run the launch checks with:

```bash
npm run lint
npm run build
node --test tests/rendered-html.test.mjs
```

## Environment variables

`LEADPRIME_WEBHOOK_URL` is required in the hosting environment and must remain secret. `NEXT_PUBLIC_SITE_URL` is optional and should be set to the final custom domain after it is connected; until then the production Sites URL is used.

Do not commit webhook URLs, tokens or local `.env` files.

## Production

Current Sites project: `RRC Maintenance & Hauling`

Current public URL: <https://rrc-maintenance-hauling.g3lasio.chatgpt.site>
