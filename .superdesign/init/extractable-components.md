# LunaStudio / StoreDoctor AI — Extractable Components

## Layout Components

### TopNav
- Source: `shopify-shield.html` / `../lumastudio-api-hub/lib/viral_pages.js`
- Category: layout
- Description: Single-row sticky top bar (`64px`) with LunaStudio / StoreDoctor AI mark, 4 concise links, and 1 primary CTA
- Extractable props: `activeItem` (string, default: `"scanner"`), `ctaLabel` (string, default: `"Book $250 Sprint"`)
- Hardcoded: Brand text, hairline border, backdrop blur, spacing, font families

### SiteFooter
- Source: `shopify-shield.html` / `../lumastudio-api-hub/lib/viral_pages.js`
- Category: layout
- Description: Two-column compliance footer with LunaStudio identity, Argentina address, and quick links
- Extractable props: `showDirectoryLink` (boolean, default: `true`)
- Hardcoded: Legal copy, email link, border, responsive flex wrapping

## Basic Components

### ScoreDiffCard
- Source: `shopify-shield.html` / `../lumastudio-api-hub/lib/viral_pages.js`
- Category: basic
- Description: Visual Before -> Projected score comparison card with progress meter and 3 compliance check rows
- Extractable props: `beforeScore` (number, default: `61`), `afterScore` (number, default: `94`), `domain` (string, default: `"yourstore.com"`)
- Hardcoded: Emerald/crimson semantic styling, tabular mono numbers, card elevation

### PricingTierCard
- Source: `shopify-shield.html`
- Category: basic
- Description: Conversion-focused pricing card supporting standard and featured (`2px solid #0E1116`) states
- Extractable props: `featured` (boolean, default: `false`), `price` (string, default: `"$250"`)
- Hardcoded: Instrument Serif price display, check-list spacing, hover lift
