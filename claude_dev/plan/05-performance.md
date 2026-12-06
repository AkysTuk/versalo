# Phase 05 — Performance

### Task 5: Lighthouse mobile ≥ 95 locally

**Files:** `site/index.html`, `site/app.js` (only if findings require), `claude_dev/plan/notes/05-notes.md`

- [ ] **Step 1:** `npm run serve` in background; `mkdir -p .lighthouse && npm run lh` (Lighthouse default = mobile emulation, Slow 4G, 4× CPU).
- [ ] **Step 2:** Read scores:
  `node -e "const r=require('./.lighthouse/mobile.report.json');for(const[k,v]of Object.entries(r.categories))console.log(k,Math.round(v.score*100));console.log('LCP',r.audits['largest-contentful-paint'].displayValue,'CLS',r.audits['cumulative-layout-shift'].displayValue,'TBT',r.audits['total-blocking-time'].displayValue)"`
  Expected: performance ≥ 95, accessibility ≥ 95, best-practices ≥ 95, seo ≥ 95; CLS < 0.05.
- [ ] **Step 3:** If below: use `web-vitals-auditor:vitals-interpreter` on the JSON; typical fixes — font `size-adjust`d fallback / `font-display: optional` for Inter to kill CLS, drop preload if it competes with HTML, reduce shadows, `content-visibility: auto` on below-fold sections.
- [ ] **Step 4:** `npm test` still green.
- [ ] **Step 5: Commit** `perf(05-performance): lighthouse mobile tuning` (only if changes were made).
