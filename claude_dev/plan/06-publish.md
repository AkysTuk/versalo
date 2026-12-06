# Phase 06 — Publish

### Task 6: Public repo, CI deploy, live verification

**Files:**
- Create: `.github/workflows/deploy.yml`, `README.md`, `claude_dev/FINAL_REPORT.md`

- [ ] **Step 1: Workflow** `.github/workflows/deploy.yml`

```yaml
name: Test & deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@<latest major, check with gh api>
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm test
        env:
          CI: true

  deploy:
    needs: test
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v6
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v4
        with:
          path: site
      - id: deployment
        uses: actions/deploy-pages@v4
```

(Resolve the setup-node major with `gh api repos/actions/setup-node/releases/latest --jq .tag_name` before writing.)

- [ ] **Step 2: README.md** — what it is, live link, requirement checklist mapped to code, local run (`npm i`, `npx playwright install chromium`, `npm test`, `npm run serve`, `npm run lh`), structure.

- [ ] **Step 3: Repo + Pages**
```bash
gh repo create AkysTuk/versalo --public --source . --remote origin --description "Versalo — one-page landing: Sell in 30 languages by Friday"
gh api -X POST repos/AkysTuk/versalo/pages -f build_type=workflow
git push -u origin main
gh run watch --exit-status
```

- [ ] **Step 4: Live checks**
  - `curl -sI https://akystuk.github.io/versalo/` → 200; `og.png` → 200 image/png.
  - Run the Playwright suite against live: `BASE_URL=https://akystuk.github.io/versalo/ npx playwright test` (config reads `process.env.BASE_URL`, skips webServer when set).
  - PageSpeed mobile via API: `curl -s "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https%3A%2F%2Fakystuk.github.io%2Fversalo%2F&strategy=mobile&category=performance"` → `lighthouseResult.categories.performance.score >= 0.9` (run 2–3×); user confirms on https://pagespeed.web.dev.
  - `seo-audit:seo-page-audit` on the live URL; fix anything relevant.

- [ ] **Step 5: FINAL_REPORT.md** — what was built, verification evidence (test output, Lighthouse/PSI scores), tools used, known limitations.

- [ ] **Step 6: Commit & push** `docs(06-publish): readme, final report` → deploy green.
