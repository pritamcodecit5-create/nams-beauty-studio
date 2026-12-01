/* NAM'S BEAUTY STUDIO — site scripts (no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var WA_NUMBER = '61493479897';

  /* Footer year */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Sticky header shadow */
  var header = $('.site-header');
  var toTop = $('.to-top');
  function onScroll() {
    var y = window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* Mobile menu */
  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');
  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* Scroll reveal */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Remote photo failure handling: show a soft branded tile, never an unrelated image */
  function markFailed(img) {
    var holder = img.closest('.gallery-item') || img.closest('.ph') || img.parentNode;
    if (holder) holder.classList.add('img-failed');
    if (img.closest('.gallery-item')) { img.closest('.gallery-item').hidden = true; }
    if (window.console) console.warn('Image failed to load:', img.src);
  }
  $$('img.cdn-img').forEach(function (img) {
    img.addEventListener('error', function () { markFailed(img); });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) markFailed(img);
  });

  /* Services: accordions + category navigation */
  var accs = $$('details.acc');
  if (accs.length) {
    var small = window.matchMedia('(max-width: 900px)').matches;
    if (small) accs.forEach(function (d, i) { d.open = false; });
    function openFromHash() {
      var id = decodeURIComponent(location.hash.replace('#', ''));
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      var d = target.matches('details') ? target : target.querySelector('details.acc');
      if (target.matches('details')) { target.open = true; }
      else { $$('details.acc', target).forEach(function (x, i) { if (i === 0) x.open = true; }); }
      setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
    if (small && !location.hash) accs[0].open = true;

    var chips = $$('.cat-nav a');
    var sections = chips.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    if ('IntersectionObserver' in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            chips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('href') === '#' + en.target.id); });
            var act = $('.cat-nav a.active');
            if (act && act.scrollIntoView) { var ul = act.parentNode.parentNode; ul.scrollLeft = act.offsetLeft - 20; }
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach(function (s) { if (s) so.observe(s); });
    }
  }

  /* Lightbox */
  var lb = $('.lightbox');
  if (lb) {
    var lbImg = $('img', lb), lbCount = $('.lb-count', lb);
    var items = [], idx = 0, lastFocus = null;
    function collect() {
      items = $$('[data-lightbox]').filter(function (b) { return !(b.closest('[hidden]')); });
    }
    function show(i) {
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      var im = $('img', items[idx]);
      lbImg.src = im.currentSrc || im.src;
      lbImg.alt = im.alt;
      lbCount.textContent = (idx + 1) + ' / ' + items.length;
    }
    function open(i) { collect(); lastFocus = document.activeElement; lb.classList.add('open'); document.body.style.overflow = 'hidden'; show(i); $('.lb-close', lb).focus(); }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; lbImg.removeAttribute('src'); if (lastFocus) lastFocus.focus(); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lightbox]');
      if (b) { collect(); open(items.indexOf(b)); }
    });
    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', function () { show(idx - 1); });
    $('.lb-next', lb).addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    var x0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* Appointment enquiry form */
  var form = $('#enquiry-form');
  if (form) {
    var dateInput = $('#f-date');
    if (dateInput) {
      var t = new Date(); var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      dateInput.min = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
    }
    var status = $('#form-status');
    function setErr(field, msg) {
      var wrap = field.closest('.field');
      wrap.classList.toggle('invalid', !!msg);
      $('.err', wrap).textContent = msg || '';
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    function validate() {
      var ok = true, first = null;
      var name = $('#f-name'), email = $('#f-email'), msg = $('#f-message'), phone = $('#f-phone');
      var checks = [
        [name, !name.value.trim(), 'Please enter your full name.'],
        [email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()), 'Please enter a valid email address.'],
        [phone, phone.value.trim() && !/^[0-9+()\s-]{8,20}$/.test(phone.value.trim()), 'Please enter a valid phone number.'],
        [msg, msg.value.trim().length < 5, 'Please tell us a little about your appointment request.']
      ];
      checks.forEach(function (c) {
        setErr(c[0], c[1] ? c[2] : '');
        if (c[1]) { ok = false; if (!first) first = c[0]; }
      });
      if (first) first.focus();
      return ok;
    }
    $$('input,textarea,select', form).forEach(function (f) {
      f.addEventListener('input', function () { if (f.closest('.field').classList.contains('invalid')) setErr(f, ''); });
    });
    function say(html) { status.innerHTML = html; status.classList.add('show'); status.focus(); }
    function build() {
      var v = function (id) { return ($('#' + id).value || '').trim(); };
      var lines = [
        "Hello NAM'S BEAUTY STUDIO, I would like to enquire about an appointment.",
        '',
        'Name: ' + v('f-name'),
        'Email: ' + v('f-email')
      ];
      if (v('f-phone')) lines.push('Phone: ' + v('f-phone'));
      if (v('f-service')) lines.push('Service: ' + v('f-service'));
      if (v('f-date')) lines.push('Preferred date: ' + v('f-date'));
      if (v('f-time')) lines.push('Preferred time: ' + v('f-time'));
      lines.push('', 'Message: ' + v('f-message'));
      return lines.join('\n');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if ($('#f-website').value) return; /* honeypot */
      if (!validate()) return;
      var text = build();
      var endpoint = form.getAttribute('data-endpoint');
      var done = "<strong>Thank you.</strong> This is an enquiry only, not a confirmed booking. The salon will confirm your appointment separately.";
      if (endpoint) {
        var data = {}; $$('input,select,textarea', form).forEach(function (f) { if (f.name) data[f.name] = f.value; });
        data.summary = text;
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error('bad'); form.reset(); say(done); })
          .catch(function () {
            say("Sorry, we couldn't send that automatically. Please <a href='https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text) + "' target='_blank' rel='noopener'>send it on WhatsApp</a> or call 0493 479 897.");
          });
      } else {
        var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
        var w = window.open(url, '_blank'); if (w) { try { w.opener = null; } catch (err) {} }
        say("<strong>Your enquiry is ready in WhatsApp.</strong> " + (w ? '' : "If it didn't open, <a href='" + url + "' target='_blank' rel='noopener'>tap here to open WhatsApp</a>. ") + "Please press send there. This is an enquiry only, not a confirmed booking. The salon will confirm your appointment separately.");
      }
    });
  }
})();
