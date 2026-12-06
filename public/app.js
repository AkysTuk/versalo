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

  if (form && success) {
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
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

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
  // Product variants are rendered by Astro from src/data/landing.ts into #product-data (one source).
  var dataEl = document.getElementById('product-data');
  var PRODUCTS = dataEl ? JSON.parse(dataEl.textContent) : {};
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.lang-tabs [role="tab"]'));
  var card = document.getElementById('product-panel');

  function select(tab) {
    var code = tab.getAttribute('data-lang');
    var data = PRODUCTS[code];
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    card.setAttribute('lang', code.toLowerCase());
    card.setAttribute('aria-labelledby', tab.id);
    Object.keys(data).forEach(function (k) {
      card.querySelector('[data-field="' + k + '"]').textContent = data[k];
    });
  }

  if (card && dataEl) {
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = tabs[(i + d + tabs.length) % tabs.length];
        next.focus();
        select(next);
      });
    });
  }
})();
