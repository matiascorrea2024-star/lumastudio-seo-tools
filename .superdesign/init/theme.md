# LunaStudio / StoreDoctor AI — Theme & Tokens

## Part 1 — Compact Token Summary
- **Palette (Light Editorial Swiss Engineering):**
  - `--bg`: `#F6F5F1` (warm archival stone ground)
  - `--surface`: `#FFFFFF` (crisp card surface)
  - `--surface-subtle`: `#EFECE4` (secondary pill / input ground)
  - `--ink`: `#0E1116` (deep obsidian primary text)
  - `--muted`: `#4B5563` (secondary copy, WCAG AA > 6.5:1)
  - `--border`: `#E2DFD7` (1px hairline warm border)
  - `--accent`: `#0A6847` (verified emerald primary CTA)
  - `--accent-hover`: `#085439`
  - `--accent-soft`: `#E7F5EF`
  - `--warn`: `#B42318` (critical audit signal only)
  - `--warn-soft`: `#FEF2F2`
  - `--amber`: `#B45309` (at-risk score band)
  - `--code-bg`: `#0C1017` (obsidian code block)
- **Typography:**
  - Display: `'Instrument Serif', Georgia, serif` (H1 `clamp(40px, 5vw, 62px)`, line-height `1.03`, tracking `-0.02em`)
  - Body / UI: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif` (Body `15.5px`, line-height `1.6`)
  - Mono / Data: `'JetBrains Mono', ui-monospace, monospace` (`font-variant-numeric: tabular-nums`)
- **Layout & Motion:**
  - Max width: `1140px`, edge padding `24px`, section rhythm `64px–84px`, card radius `14px`, button radius `8px` (`min-height: 44px`)
  - Micro-interactions: `transform: translateY(-2px)` + subtle shadow on linked card hover (`180ms ease`), `overflow-x: clip` at `390px` mobile.

## Part 2 — Raw CSS Variables
```css
:root {
  --bg: #f6f5f1;
  --surface: #ffffff;
  --surface-subtle: #efece4;
  --ink: #0e1116;
  --muted: #4b5563;
  --border: #e2dfd7;
  --accent: #0a6847;
  --accent-hover: #085439;
  --accent-soft: #e7f5ef;
  --warn: #b42318;
  --warn-soft: #fef2f2;
  --amber: #b45309;
  --code-bg: #0c1017;
  --shadow-sm: 0 1px 2px rgba(14, 17, 22, 0.04);
  --shadow-md: 0 12px 32px rgba(14, 17, 22, 0.07);
}
```
