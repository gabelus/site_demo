/* TBF — Peintre en bâtiment, Rambouillet
   Interactions du site vitrine (aucune dépendance). */
(function () {
  'use strict';

  function motionOn() {
    try { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return true; }
  }

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Entrée de l’accueil ----------
     Les animations sont en CSS (.js-motion) ; ici on ne fait que les échelonner. */

  if (motionOn()) {
    document.documentElement.classList.add('js-motion');
    var hero = $('[data-hero]');
    if (hero) {
      var order = $$('[data-intro], [data-intro-line]', hero);
      order.forEach(function (el, i) { el.style.animationDelay = (120 + i * 110) + 'ms'; });
    }
  }

  /* ---------- Apparition au défilement ---------- */

  function setupReveal() {
    if (!motionOn() || !('IntersectionObserver' in window)) return;
    var vh = window.innerHeight || 800;
    var targets = $$('[data-reveal], .step');
    var pending = targets.filter(function (el) { return el.getBoundingClientRect().top >= vh * 0.9; });
    pending.forEach(function (el) { el.classList.add('is-pending'); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.style.transitionDelay = (el.getAttribute('data-delay') || 0) + 'ms';
        el.classList.remove('is-pending');
        el.addEventListener('transitionend', function done() {
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', done);
        });
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    pending.forEach(function (el) { io.observe(el); });
    window.addEventListener('beforeprint', function () {
      pending.forEach(function (el) { el.classList.remove('is-pending'); });
    });
  }

  setupReveal();

  /* ---------- Cartes services → formulaire avec le type de travaux choisi ---------- */

  var select = $('[data-travaux]');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-type]');
    if (!a || !select) return;
    var type = a.getAttribute('data-type');
    Array.prototype.forEach.call(select.options, function (o) { if (o.text === type) select.value = o.value; });
    showForm();
  });

  /* ---------- Demande de devis ---------- */

  var form = $('[data-quote-form]');
  var sentBox = $('[data-form-sent]');
  var errorBox = $('[data-form-error]');

  function showError(msg) { errorBox.textContent = msg; errorBox.hidden = false; }
  function hideError() { errorBox.textContent = ''; errorBox.hidden = true; }

  function showForm() {
    if (!form) return;
    form.hidden = false;
    sentBox.hidden = true;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = String(fd.get('nom') || '').trim();
      var digits = String(fd.get('telephone') || '').replace(/\D/g, '');
      if (!name || digits.length < 9) {
        showError('Merci d’indiquer votre nom et un numéro de téléphone valide.');
        return;
      }
      hideError();
      var btn = $('[type="submit"]', form);
      var btnLabel = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Envoi en cours…';
      fetch(form.getAttribute('action') || '/', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(fd).toString()
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        $('[data-sent-name]', sentBox).textContent = name.split(/\s+/)[0];
        form.hidden = true;
        sentBox.hidden = false;
      }).catch(function () {
        showError('L’envoi n’a pas abouti. Appelez-nous directement au 01 30 46 35 46.');
      }).then(function () {
        btn.disabled = false;
        btn.textContent = btnLabel;
      });
    });

    $('[data-form-reset]', sentBox).addEventListener('click', function () {
      form.reset();
      hideError();
      showForm();
    });
  }
})();
