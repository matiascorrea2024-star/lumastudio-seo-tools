# LunaStudio / StoreDoctor AI — Page Dependency Trees

## /sprint & /shopify-shield.html (Flagship $250 Turnkey Sprint)
Entry: `shopify-shield.html` (mirrored natively at `storedoctor.storedoctor-ai.workers.dev/sprint`)
Dependencies:
- Shared CSS tokens (`theme.md`)
- `TopNav` (`layouts.md`)
- Hero 2-Column Split (`ScoreDiffCard` + Primary Payoneer ACH / Secondary PayPal Card CTA + Guarantee)
- 3-Tier Unified Pricing Grid (`$29` Pack / `$250` Turnkey Sprint [Featured] / `$199/mo` Agency & `$350` n8n)
- 3-Step Duplicate-Theme SOP + `./demo_3in1_35s.mp4`
- Verified Public Infrastructure (`Apify 25`, `RapidAPI`, `GitHub`) + Direct Founder Contact
- `SiteFooter` (`layouts.md`)

## /report/:domain (Dynamic StoreDoctor Audit Report)
Entry: `../lumastudio-api-hub/lib/viral_pages.js` -> `renderReportHtml`
Dependencies:
- `SHARED_CSS` + `pageShell` (`TopNav` + `SiteFooter`)
- `../lumastudio-api-hub/lib/paypal_ipn.js` (`unlock29Url`, `paypalTurnkey250Url`, `payoneerTurnkeyMailto`, `subStore39Url`, `subAgency199Url`)
- `../storedoctor-edge/src/index.js` (`INTENT_BEACON_SCRIPT` + KV `cache:v3:`)

## /storedoctor.html & Edge / (Live Auto-Compiler)
Entry: `storedoctor.html` & `../lumastudio-api-hub/public/index.html`
Dependencies:
- Shared CSS tokens + `TopNav` + `SiteFooter`
- Live fetch `https://storedoctor.storedoctor-ai.workers.dev/api/compile-preview?domain=...`
- Head-to-head battle launcher `/vs/<a>/<b>` + `./storedoctor_battle_demo.mp4`

## /index.html (LunaStudio Product & Engineering Hub)
Entry: `index.html`
Dependencies:
- Shared CSS tokens + `TopNav` + Sticky Category Jump Bar + `SiteFooter`
- Section 01: Flagship StoreDoctor AI & $250 Turnkey Sprint
- Section 02: 6 Local-First Pro Apps + $49 All-Access Bundle
- Section 03: Free Browser-Local Calculators & Converters
- Section 04: Cloud APIs (25 Apify Actors, RapidAPI, n8n Pack, MCP Server)
