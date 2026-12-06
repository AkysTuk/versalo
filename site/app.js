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
  var PRODUCTS = {
    EN: { url: 'my-shop.com/products/tote', title: 'Organic cotton tote bag', price: '$29.00', desc: 'Roomy, washable, made to last. Fits a laptop and the weekly shop.', cta: 'Add to cart' },
    DE: { url: 'my-shop.com/de/products/tote', title: 'Tragetasche aus Bio-Baumwolle', price: '27,00 €', desc: 'Geräumig, waschbar, langlebig. Passt für Laptop und Wocheneinkauf.', cta: 'In den Warenkorb' },
    FR: { url: 'my-shop.com/fr/products/tote', title: 'Sac cabas en coton bio', price: '27,00 €', desc: 'Spacieux, lavable, conçu pour durer. Pour l’ordinateur comme pour les courses.', cta: 'Ajouter au panier' },
    JA: { url: 'my-shop.com/ja/products/tote', title: 'オーガニックコットンのトートバッグ', price: '¥4,300', desc: 'たっぷり入って洗える、長く使えるトート。ノートPCも週末の買い物も。', cta: 'カートに追加' }
  };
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

  if (card) {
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
