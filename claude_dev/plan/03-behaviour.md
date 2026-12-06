# Phase 03 — Behaviour (`site/app.js`)

### Task 3: Form validation, dataLayer, hero language tabs

**Files:**
- Create: `site/app.js`
- Test: `tests/landing.spec.mjs`

**Interfaces:**
- Consumes: DOM contract from phase 02.
- Produces: `window.dataLayer` gets exactly one `{event: "generate_lead", plan: "starter"}` per successful signup; nothing else.

- [ ] **Step 1: Write failing tests**

```js
const leads = (page) => page.evaluate(() => (window.dataLayer || []).filter((e) => e && e.event === 'generate_lead'));

test.describe('signup form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./');
    await page.evaluate(() => { window.__noReload = true; });
  });

  test('empty submit shows both errors next to fields', async ({ page }) => {
    await page.getByRole('button', { name: 'Start translating' }).click();
    for (const id of ['name', 'email']) {
      const err = page.locator(`#${id} + .field__error`);
      await expect(err).toBeVisible();
      await expect(err).not.toBeEmpty();
      await expect(page.locator(`#${id}`)).toHaveAttribute('aria-invalid', 'true');
    }
    await expect(page.locator('#name')).toBeFocused();
    expect(await leads(page)).toHaveLength(0);
    await expect(page.locator('#signup-success')).toBeHidden();
  });

  test('invalid email shows only email error', async ({ page }) => {
    await page.getByLabel('Name').fill('Maria');
    await page.getByLabel('Email').fill('maria@shop');
    await page.getByRole('button', { name: 'Start translating' }).click();
    await expect(page.locator('#name + .field__error')).toBeHidden();
    await expect(page.locator('#email + .field__error')).toHaveText('Enter a valid email, like you@store.com.');
    expect(await leads(page)).toHaveLength(0);
  });

  test('whitespace-only name is rejected', async ({ page }) => {
    await page.getByLabel('Name').fill('   ');
    await page.getByLabel('Email').fill('maria@store.com');
    await page.getByRole('button', { name: 'Start translating' }).click();
    await expect(page.locator('#name + .field__error')).toHaveText('Please enter your name.');
  });

  test('error clears once the field is fixed', async ({ page }) => {
    await page.getByRole('button', { name: 'Start translating' }).click();
    await page.getByLabel('Name').fill('Maria');
    await expect(page.locator('#name + .field__error')).toBeHidden();
    await expect(page.locator('#name')).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('valid submit: success, single dataLayer event, no reload', async ({ page }) => {
    await page.getByLabel('Name').fill('Maria');
    await page.getByLabel('Email').fill('maria@store.com');
    await page.getByRole('button', { name: 'Start translating' }).click();
    const success = page.locator('#signup-success');
    await expect(success).toBeVisible();
    await expect(success).toContainText('Maria');
    await expect(success).toContainText('maria@store.com');
    await expect(page.locator('#signup-form')).toBeHidden();
    expect(await leads(page)).toEqual([{ event: 'generate_lead', plan: 'starter' }]);
    expect(await page.evaluate(() => window.__noReload)).toBe(true);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(page.viewportSize().width);
  });

  test('user input is rendered as text, not HTML', async ({ page }) => {
    await page.getByLabel('Name').fill('<img src=x onerror=window.__xss=1>');
    await page.getByLabel('Email').fill('a@b.co');
    await page.getByRole('button', { name: 'Start translating' }).click();
    await expect(page.locator('#signup-success img')).toHaveCount(0);
    expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  });
});

test('app.js contains the exact dataLayer call', async ({ request }) => {
  const src = await (await request.get('app.js')).text();
  expect(src).toContain('window.dataLayer.push({event: "generate_lead", plan: "starter"})');
});

test('hero language tabs switch the product card', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('tab', { name: 'JA' }).click();
  await expect(page.getByRole('tab', { name: 'JA' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-field="title"]')).toHaveText('オーガニックコットンのトートバッグ');
});

test('no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./');
  await page.getByRole('button', { name: 'Start translating' }).click();
  expect(errors).toEqual([]);
});
```

- [ ] **Step 2: Run** `npm test` → behaviour tests FAIL (no app.js).

- [ ] **Step 3: Implement `site/app.js`**

```js
(function () {
  'use strict';

  // ---- Signup form -------------------------------------------------------
  var form = document.getElementById('signup-form');
  var success = document.getElementById('signup-success');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function check(input) {
    var v = input.value.trim();
    if (input.id === 'name') return v ? '' : 'Please enter your name.';
    if (!v) return 'Please enter your email.';
    return EMAIL_RE.test(v) ? '' : 'Enter a valid email, like you@store.com.';
  }

  function show(input, msg) {
    var err = document.getElementById(input.id + '-error');
    err.textContent = msg;
    err.hidden = !msg;
    if (msg) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  if (form) {
    var fields = [form.elements.name, form.elements.email];

    fields.forEach(function (input) {
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') show(input, check(input));
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      fields.forEach(function (input) {
        var msg = check(input);
        show(input, msg);
        if (msg && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event: "generate_lead", plan: "starter"});

      success.querySelector('[data-success="name"]').textContent = fields[0].value.trim();
      success.querySelector('[data-success="email"]').textContent = fields[1].value.trim();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });
  }

  // ---- Hero language tabs -------------------------------------------------
  var PRODUCTS = {
    EN: { url: 'my-shop.com/products/tote', title: 'Organic cotton tote bag', price: '$29.00', desc: 'Roomy, washable, made to last. Fits a laptop and the weekly shop.', cta: 'Add to cart' },
    DE: { url: 'my-shop.com/de/products/tote', title: 'Tragetasche aus Bio-Baumwolle', price: '27,00 €', desc: 'Geräumig, waschbar, langlebig. Passt für Laptop und Wocheneinkauf.', cta: 'In den Warenkorb' },
    FR: { url: 'my-shop.com/fr/products/tote', title: 'Sac cabas en coton bio', price: '27,00 €', desc: 'Spacieux, lavable, conçu pour durer. Pour l’ordinateur comme pour les courses.', cta: 'Ajouter au panier' },
    JA: { url: 'my-shop.com/ja/products/tote', title: 'オーガニックコットンのトートバッグ', price: '¥4,300', desc: 'たっぷり入って洗える、長く使えるトート。ノートPCも週末の買い物も。', cta: 'カートに追加' }
  };
  var tabs = document.querySelectorAll('.lang-tabs [role="tab"]');
  var card = document.querySelector('.product');

  function select(tab) {
    var code = tab.getAttribute('data-lang');
    var data = PRODUCTS[code];
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    card.setAttribute('lang', code.toLowerCase());
    Object.keys(data).forEach(function (k) {
      card.querySelector('[data-field="' + k + '"]').textContent = data[k];
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var next = tabs[(i + d + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });
})();
```

- [ ] **Step 4: Run** `npm test` → all PASS on desktop + mobile.

- [ ] **Step 5: Commit** `feat(03-behaviour): form validation, dataLayer lead event, hero language tabs`
