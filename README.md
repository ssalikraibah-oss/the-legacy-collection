# The Legacy Collection

English-only creative agency website built with Next.js 16, dataset-backed
country/currency selection and a centralized USD pricing configuration.

## Run

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run test:e2e
```

The Playwright suite starts the production server, crawls internal links,
checks required and portfolio routes, verifies desktop/mobile navigation,
checks the contact flow and validates official starting prices.

## Architecture

- `src/app/` contains English-only public routes.
- `src/data/services.ts` is the single source of truth for core and additional
  starting prices.
- `src/data/countries.ts` uses `world-countries` for ISO country/territory
  codes, flags and calling codes.
- `src/data/currencies.ts` uses `currency-codes` for ISO 4217 records.
- `src/app/api/rates/route.ts` requests live USD conversion from ExchangeRate-API.
  If conversion is unavailable, the UI keeps the original USD price.
- `src/app/api/contact/route.ts` and `/api/audit` deliver enquiries through
  Resend when `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`
  are configured. They can also forward to `CONTACT_FORM_ENDPOINT` or
  `AUDIT_FORM_ENDPOINT`. Without delivery configuration, they explicitly
  return `503`.

## Environment

For Resend delivery, configure:

- `RESEND_API_KEY` — a Resend API key.
- `CONTACT_TO_EMAIL` — the agency inbox that receives enquiries.
- `CONTACT_FROM_EMAIL` — a verified Resend sender address.

Alternatively, configure `CONTACT_FORM_ENDPOINT` for project enquiries and
`AUDIT_FORM_ENDPOINT` for audit requests. These endpoints must be approved
HTTPS delivery URLs.

Payment processing is intentionally not enabled.
