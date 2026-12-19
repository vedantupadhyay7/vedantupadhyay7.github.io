/* Vedant Upadhyay — site scripts (no dependencies) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  $('#themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('vu-theme', next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  menuBtn.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach(function (a) {
    a.addEventListener('click', function () { navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Nav shadow + active link ---------- */
  var nav = $('.nav');
  window.addEventListener('scroll', function () { nav.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });
  var sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          $$('#navLinks a').forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 3D chip cube: build 3×3 tiles per face ---------- */
  var ICONS = ['i-chip', 'i-brain', 'i-wave', 'i-memristor', 'i-wafer'];
  // per face: which tile is dark (d), the glowing core (c), and which carry icons
  var LAYOUT = {
    'f-front':  { d: [1, 3, 8], icons: { 1: 'i-brain', 3: 'i-wave', 8: 'i-memristor', 5: 'i-chip' } },
    'f-right':  { d: [0, 4, 7], icons: { 0: 'i-wave', 4: 'i-brain', 7: 'i-chip', 2: 'i-memristor' } },
    'f-top':    { d: [1, 3, 5, 7], c: 4, icons: { 4: 'i-chip', 0: 'i-wafer' } },
    'f-left':   { d: [2, 6], icons: { 2: 'i-chip', 6: 'i-wave' } },
    'f-back':   { d: [4], icons: { 4: 'i-brain' } },
    'f-bottom': { d: [0, 8], icons: {} }
  };
  $$('.cube .face').forEach(function (face) {
    var key = Array.prototype.find.call(face.classList, function (c) { return LAYOUT[c]; });
    var cfg = LAYOUT[key] || { d: [], icons: {} };
    for (var i = 0; i < 9; i++) {
      var t = document.createElement('div');
      t.className = 'ct' + (cfg.d.indexOf(i) > -1 ? ' dark' : '') + (cfg.c === i ? ' core' : '');
      t.style.setProperty('--td', (7 + Math.random() * 6).toFixed(2) + 's');
      t.style.setProperty('--tdl', (-Math.random() * 10).toFixed(2) + 's');
      var ic = cfg.icons[i];
      if (ic) t.innerHTML = '<svg aria-hidden="true"><use href="#' + ic + '"/></svg>';
      face.appendChild(t);
    }
  });

  /* ---------- Floating tiles (buoyancy) ---------- */
  function seedTiles(container, spots) {
    if (!container) return;
    spots.forEach(function (s) {
      var el = document.createElement('span');
      el.className = 'ftile buoy' + (s[3] ? ' ' + s[3] : '');
      el.style.left = s[0] + '%';
      el.style.top = s[1] + '%';
      el.style.width = el.style.height = s[2] + 'px';
      el.style.setProperty('--dur', (5.5 + Math.random() * 5).toFixed(2) + 's');
      el.style.setProperty('--delay', (-Math.random() * 8).toFixed(2) + 's');
      el.style.setProperty('--amp', (6 + Math.random() * 14).toFixed(1) + 'px');
      el.style.setProperty('--tilt', ((Math.random() * 6) - 3).toFixed(2) + 'deg');
      container.appendChild(el);
    });
  }
  // [left%, top%, size px, variant]
  seedTiles($('#floatField'), [
    [2, 12, 26], [5, 20, 14, 'solid'], [1, 58, 34], [4, 78, 18, 'glass'], [9, 90, 12],
    [44, 6, 16], [52, 14, 30, 'glass'], [48, 84, 22], [57, 90, 12, 'solid'],
    [63, 6, 20, 'solid'], [74, 4, 14], [90, 10, 34, 'glass'], [96, 24, 16],
    [93, 46, 24], [88, 60, 14, 'solid'], [97, 72, 30], [82, 88, 18, 'glass'], [70, 92, 26],
    [60, 50, 12], [66, 30, 18, 'glass']
  ]);
  seedTiles($('#iepTiles'), [
    [3, 8, 28], [7, 18, 14, 'solid'], [94, 6, 36], [88, 18, 16, 'solid'], [97, 40, 22],
    [2, 60, 20], [5, 88, 32], [92, 82, 26], [60, 4, 14], [48, 96, 18, 'solid']
  ]);

  /* ---------- Scroll reveal ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Publications: filter + search ---------- */
  var pubs = $$('#pubList .pub'), activeFilter = 'all', search = $('#pubSearch'), empty = $('#pubEmpty');
  function applyPubs() {
    var q = (search.value || '').trim().toLowerCase(), shown = 0;
    pubs.forEach(function (p) {
      var tags = (p.getAttribute('data-tags') || '').split(' ');
      var okF = activeFilter === 'all' || tags.indexOf(activeFilter) > -1;
      var okQ = !q || p.textContent.toLowerCase().indexOf(q) > -1;
      var show = okF && okQ;
      p.classList.toggle('hide', !show);
      if (show) { p.classList.add('in'); shown++; }
    });
    empty.hidden = shown > 0;
  }
  $$('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('.chip').forEach(function (x) { x.classList.remove('active'); });
      c.classList.add('active');
      activeFilter = c.getAttribute('data-filter');
      applyPubs();
    });
  });
  search.addEventListener('input', applyPubs);

  /* ---------- Lightbox (IEP photos) ---------- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var items = $$('.lb-open'), idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + items.length) % items.length;
    lbImg.src = items[idx].getAttribute('data-src');
    lbImg.alt = items[idx].querySelector('img').alt;
    lbCap.textContent = items[idx].getAttribute('data-cap') || '';
  }
  function openLb(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  items.forEach(function (b, i) { b.addEventListener('click', function () { openLb(i); }); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { show(idx - 1); });
  $('#lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  $('#year').textContent = new Date().getFullYear();
})();
