# LunaStudio / StoreDoctor AI — Shared UI Components

## TopNav (Sticky Header)
- File: `shopify-shield.html` / `lumastudio-api-hub/lib/viral_pages.js`
- Description: Single-row sticky top bar with unified `LunaStudio` / `StoreDoctor AI` identity, 3 navigation links, and 1 primary CTA.

```html
<header class="site-header">
  <div class="wrap nav">
    <a class="brand" href="https://storedoctor.storedoctor-ai.workers.dev/">
      <span class="brand-mark" aria-hidden="true"></span>
      <span>LunaStudio</span>
      <span class="brand-sep">/</span>
      <span class="brand-sub">StoreDoctor AI</span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      <a href="https://storedoctor.storedoctor-ai.workers.dev/">Live Scanner</a>
      <a href="https://storedoctor.storedoctor-ai.workers.dev/directory">86+ Audited Brands</a>
      <a href="https://storedoctor.storedoctor-ai.workers.dev/sprint">48h Turnkey ($250)</a>
      <a href="https://matiascorrea2024-star.github.io/lumastudio-seo-tools/index.html">Tools &amp; APIs</a>
    </nav>
    <a class="btn primary nav-cta" href="https://storedoctor.storedoctor-ai.workers.dev/sprint">Book $250 Sprint</a>
  </div>
</header>
```

## ScoreDiffCard (Before -> After Visual Proof)
- Description: Compact visual diagnostic card showing live score jump (`61 -> 94`), GMC/GEO/EAA sub-bars, and instant domain scan input.

```html
<div class="proof-card">
  <div class="proof-head">
    <span class="mono-tag">LIVE EDGE DIAGNOSTIC · 0 MS</span>
    <span class="status-pill ok">+33 PTS PROJECTED</span>
  </div>
  <div class="score-compare">
    <div><span class="k">CURRENT</span><strong class="score-num warn">61/100</strong></div>
    <div class="score-arrow">&rarr;</div>
    <div><span class="k">AFTER 4-FILE PATCH</span><strong class="score-num ok">94/100</strong></div>
  </div>
  <div class="meter-track"><div class="meter-before" style="width:61%"></div><div class="meter-after" style="width:94%"></div></div>
</div>
```

## PricingTierCard
- Description: Standardized 3-tier ladder (`$29` Self-Serve Pack, `$250` Flat 48h Turnkey Sprint [Recommended], `$199/mo` Agency Unlimited / `$350` n8n Rescue).

```html
<article class="card featured">
  <div>
    <span class="tag accent">RECOMMENDED · 24–48H TURNKEY</span>
    <h3>48h Duplicate-Theme Sprint</h3>
    <div class="price">$250 <small>flat · Payoneer USD ACH or Card</small></div>
    <ul class="check-list">
      <li>Unpublished duplicate theme install &amp; QA</li>
      <li>Native GMC JSON-LD, /llms.txt &amp; WCAG 2.2 AA</li>
      <li>100% Working-Code Guarantee under NDA</li>
    </ul>
  </div>
  <a class="btn primary full" href="#book">Book $250 Sprint</a>
</article>
```

## SiteFooter
- Description: Clean 2-column footer with unified `LunaStudio` branding, physical address (CAN-SPAM), and direct links.

```html
<footer class="site-footer">
  <div class="wrap footer-row">
    <div><strong>LunaStudio</strong> &middot; StoreDoctor AI &middot; Matias Correa &middot; San Lorenzo, Santa Fe 2200, Argentina</div>
    <div class="footer-links">
      <a href="https://storedoctor.storedoctor-ai.workers.dev/directory">Directory</a>
      <a href="https://storedoctor.storedoctor-ai.workers.dev/sprint">48h Sprint ($250)</a>
      <a href="https://apify.com/lunastudio" target="_blank" rel="noopener">Apify (25 Actors)</a>
      <a href="mailto:matiascorrea2024@gmail.com">matiascorrea2024@gmail.com</a>
    </div>
  </div>
</footer>
```
