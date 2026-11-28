/*
  NEXORA Annual Partner Summit 2026: page interactions
  ---------------------------------------------------------------
  1. Language (GE / EN) and the shared API (window.NEXORA) used by rsvp.js
  2. Navigation: scrolled state, sliding active indicator, mobile menu
  3. Image slots
  4. Intro, hero entrance and scroll reveals
  5. Program schedule (drawn once on entry)
  6. Countdown
  7. Add to calendar (.ics generated in the browser)
  8. Mobile sticky RSVP bar
*/
(function () {
  'use strict';

  var DICT = window.NEXORA_I18N || {};
  var LANGS = ['ka', 'en'];
  var DEFAULT_LANG = 'ka';
  var STORAGE_KEY = 'nexora-lang';
  var INTRO_KEY = 'nexora-intro';

  // Event start and end in Tbilisi time (UTC+4)
  var EVENT_START = new Date('2026-12-12T17:00:00+04:00').getTime();
  var EVENT_END = new Date('2026-12-12T21:00:00+04:00').getTime();

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var currentLang = DEFAULT_LANG;
  var langListeners = [];

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function t(key) {
    var table = DICT[currentLang] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    var fallback = DICT[DEFAULT_LANG] || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : '';
  }

  function store(kind, key, value) {
    try {
      var s = window[kind];
      if (value === undefined) return s.getItem(key);
      s.setItem(key, value);
    } catch (e) { /* storage unavailable: nothing is remembered */ }
    return null;
  }

  /* ------------------------------------------------------------------
     1. Language
     ------------------------------------------------------------------ */
  function translate(scope) {
    var ctx = scope || document;
    $$('[data-i18n]', ctx).forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]', ctx).forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-attr]', ctx).forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
  }

  function initialLang() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'ge') fromUrl = 'ka';
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    var stored = store('localStorage', STORAGE_KEY);
    return LANGS.indexOf(stored) > -1 ? stored : DEFAULT_LANG;
  }

  function applyLang(lang) {
    currentLang = LANGS.indexOf(lang) > -1 ? lang : DEFAULT_LANG;
    root.lang = currentLang;
    translate(document);

    document.title = t('meta.title');
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    $$('.lang__btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });
    langListeners.forEach(function (fn) { fn(currentLang); });
  }

  function switchLang(lang) {
    if (lang === currentLang) return;
    store('localStorage', STORAGE_KEY, lang);
    if (reduceMotion.matches) { applyLang(lang); return; }
    document.body.classList.add('is-switching');
    window.setTimeout(function () {
      applyLang(lang);
      document.body.classList.remove('is-switching');
    }, 200);
  }

  $$('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () { switchLang(btn.getAttribute('data-lang')); });
  });

  // Development aid: keys present in only one language
  (function checkDictionary() {
    var ka = DICT.ka || {}, en = DICT.en || {};
    var missing = Object.keys(ka).filter(function (k) { return !(k in en); })
      .concat(Object.keys(en).filter(function (k) { return !(k in ka); }));
    if (missing.length) console.warn('[NEXORA i18n] keys missing in one language:', missing);
  })();

  /* ------------------------------------------------------------------
     2. Navigation
     ------------------------------------------------------------------ */
  var nav = $('#nav');
  var burger = $('#burger');
  var menu = $('#menu');
  var navLinks = $$('.nav__links a');
  var indicator = $('.nav__indicator');
  var menuCloseTimer = null;
  var activeId = null;

  // Solid once you leave the top; steps aside while reading down, returns on the way up
  var lastY = window.scrollY;
  function onScrollNav() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    var menuOpen = document.body.classList.contains('menu-open');
    if (!menuOpen && Math.abs(y - lastY) > 6) {
      nav.classList.toggle('is-tucked', y > lastY && y > window.innerHeight * 0.6);
      lastY = y;
    }
    if (menuOpen || y < 24) nav.classList.remove('is-tucked');
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  function moveIndicator() {
    var link = navLinks.filter(function (a) { return a.getAttribute('data-nav') === activeId; })[0];
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a === link);
      if (a === link) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    if (!link) { indicator.style.opacity = '0'; return; }
    indicator.style.opacity = '1';
    indicator.style.width = link.offsetWidth + 'px';
    // .nav__links is positioned, so offsetLeft is already relative to it
    indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
  }

  function setBurgerLabel() {
    var open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menuOpen'));
  }

  // While the menu is open, the page behind it is taken out of the tab order
  function setPageInert(on) {
    [$('main'), $('.footer'), $('#sticky-cta')].forEach(function (el) {
      if (el) el.toggleAttribute('inert', on);
    });
  }

  function openMenu() {
    window.clearTimeout(menuCloseTimer);
    menu.hidden = false;
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { menu.classList.add('is-open'); });
    });
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    nav.classList.add('is-scrolled');
    setPageInert(true);
    setBurgerLabel();
  }

  function closeMenu(returnFocus) {
    if (burger.getAttribute('aria-expanded') !== 'true') return;
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    setPageInert(false);
    setBurgerLabel();
    onScrollNav();
    menuCloseTimer = window.setTimeout(function () { menu.hidden = true; }, reduceMotion.matches ? 0 : 600);
    if (returnFocus) burger.focus();
  }

  burger.addEventListener('click', function () {
    if (burger.getAttribute('aria-expanded') === 'true') closeMenu(false); else openMenu();
  });
  $$('a', menu).forEach(function (a) {
    a.addEventListener('click', function () { if (a.getAttribute('href').charAt(0) === '#') closeMenu(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(true); });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) {
    if (mq.matches) closeMenu(false);
    moveIndicator();
  });
  window.addEventListener('resize', moveIndicator);
  langListeners.push(setBurgerLabel, function () { window.requestAnimationFrame(moveIndicator); });

  // Scroll spy: sections without a nav link (hero, countdown, footer) clear the indicator
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        activeId = entry.target.id || null;
        moveIndicator();
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('#top, #about, #location, #program, .countdown, #rsvp, .footer').forEach(function (el) { spy.observe(el); });
  }

  /* ------------------------------------------------------------------
     3. Image slots: a photo fades in over its placeholder once loaded,
        then the placeholder is switched off. If a file is missing,
        the designed placeholder simply stays.
     ------------------------------------------------------------------ */
  $$('.media__img[src]').forEach(function (img) {
    var slot = img.closest('.media-slot');
    function done() {
      img.classList.add('is-loaded');
      if (slot) window.setTimeout(function () { slot.classList.add('is-photo'); }, 1400);
    }
    function fail() {
      img.removeAttribute('src');
      console.info('[NEXORA] image not found, showing placeholder:', img.currentSrc || 'slot');
    }
    if (img.complete && img.naturalWidth) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', fail, { once: true });
    }
  });

  /* ------------------------------------------------------------------
     4. Intro, hero entrance and scroll reveals
     ------------------------------------------------------------------ */
  function revealHero() { document.body.classList.add('is-loaded'); }

  /* The intro plays once per session (decided by the inline script in <head>).
     Its percentage follows three real milestones: the document, the web fonts
     and the hero photograph. The bar never runs ahead of what has loaded and
     never takes less than MIN_MS, so a cached visit still reads as a deliberate
     reveal. On a slow connection it stops waiting at MAX_MS and lets the page
     load in place: the hero photo fades in whenever it arrives. */
  function runIntro(onReveal) {
    var intro = $('#intro');
    if (!intro || !root.classList.contains('intro-on')) {
      if (intro) intro.remove();
      onReveal();
      return;
    }

    var MIN_MS = 1250;
    var MAX_MS = 3400;
    var fill = $('#intro-fill');
    var out = $('#intro-percent');
    var milestones = { document: true, fonts: false, hero: false };
    var start = performance.now();
    var shown = 0;
    var finished = false;

    root.classList.add('intro-lock');

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { milestones.fonts = true; });
    } else {
      milestones.fonts = true;
    }
    var heroImg = $('.hero .media__img');
    if (!heroImg || !heroImg.getAttribute('src') || (heroImg.complete && heroImg.naturalWidth)) {
      milestones.hero = true;
    } else {
      var heroDone = function () { milestones.hero = true; };
      heroImg.addEventListener('load', heroDone, { once: true });
      heroImg.addEventListener('error', heroDone, { once: true });
    }

    function loadedShare() {
      var keys = Object.keys(milestones);
      return keys.filter(function (k) { return milestones[k]; }).length / keys.length;
    }

    function render(value) {
      fill.style.transform = 'scaleX(' + value.toFixed(4) + ')';
      out.textContent = String(Math.round(value * 100));
    }

    function finish() {
      if (finished) return;
      finished = true;
      render(1);
      store('sessionStorage', INTRO_KEY, '1');
      intro.classList.add('is-leaving');
      // The hero begins to settle while the curtain lifts, so the two read as one movement
      window.setTimeout(onReveal, 380);
      window.setTimeout(function () {
        root.classList.remove('intro-on', 'intro-lock');
        intro.remove();
      }, 1500);
    }

    function frame(now) {
      if (finished) return;
      var elapsed = now - start;
      var pace = Math.min(1, elapsed / MIN_MS);
      var target = elapsed > MAX_MS ? 1 : Math.min(loadedShare(), pace);
      shown += (target - shown) * 0.14;
      if (target === 1 && shown > 0.996) { finish(); return; }
      render(shown);
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function startHero() {
    if (document.fonts && document.fonts.ready) {
      var heroTimeout = window.setTimeout(revealHero, 600);
      document.fonts.ready.then(function () { window.clearTimeout(heroTimeout); revealHero(); });
    } else {
      revealHero();
    }
  }

  var revealables = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; });
      batch.forEach(function (entry, i) {
        entry.target.style.setProperty('--reveal-delay', Math.min(i * 0.08, 0.4) + 's');
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Image drift: photographs move a few percent slower than the page.
     Only images on screen are updated; nothing runs with reduced motion. */
  var drifting = $$('[data-parallax]');
  if (drifting.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
    var inView = [];
    var driftTicking = false;
    var updateDrift = function () {
      driftTicking = false;
      var vh = window.innerHeight;
      inView.forEach(function (img) {
        var box = img.parentElement.getBoundingClientRect();
        var progress = (box.top + box.height / 2 - vh / 2) / (vh + box.height); // about -0.5 to 0.5
        img.style.setProperty('--drift', (progress * -12).toFixed(2) + '%');
      });
    };
    var requestDrift = function () {
      if (!driftTicking && inView.length) { driftTicking = true; window.requestAnimationFrame(updateDrift); }
    };
    var driftObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var i = inView.indexOf(entry.target);
        if (entry.isIntersecting && i < 0) inView.push(entry.target);
        if (!entry.isIntersecting && i > -1) inView.splice(i, 1);
      });
      requestDrift();
    });
    drifting.forEach(function (img) { img.classList.add('is-drifting'); driftObserver.observe(img); });
    window.addEventListener('scroll', requestDrift, { passive: true });
    window.addEventListener('resize', requestDrift);
  }

  /* ------------------------------------------------------------------
     5. Program schedule: drawn once when it enters the viewport. The rail
        extends, then each time slot settles in sequence (timing in CSS).
     ------------------------------------------------------------------ */
  var schedule = $('#schedule');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var scheduleObserver = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      schedule.classList.add('is-drawn');
      scheduleObserver.disconnect();
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.2 });
    scheduleObserver.observe(schedule);
  } else {
    schedule.classList.add('is-drawn');
  }

  /* ------------------------------------------------------------------
     6. Countdown: digits ease in when they change, no idle animation
     ------------------------------------------------------------------ */
  var timer = $('#timer');
  var timerStatus = $('#timer-status');
  var units = {
    days: $('[data-unit="days"]', timer),
    hours: $('[data-unit="hours"]', timer),
    minutes: $('[data-unit="minutes"]', timer),
    seconds: $('[data-unit="seconds"]', timer)
  };
  var countdownState = null;
  var countdownInterval = null;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function renderStatus() {
    if (!countdownState || countdownState === 'upcoming') return;
    var prefix = countdownState === 'live' ? 'countdown.live' : 'countdown.done';
    $('[data-status-title]', timerStatus).textContent = t(prefix + 'Title');
    $('[data-status-text]', timerStatus).textContent = t(prefix + 'Text');
  }

  // Each digit has its own slot; only digits that change move (old rises out, new rises in)
  function buildDigits(el, text) {
    el.textContent = '';
    text.split('').forEach(function (ch) {
      var slot = document.createElement('span');
      slot.className = 'digit';
      var glyph = document.createElement('span');
      glyph.className = 'digit__glyph';
      glyph.textContent = ch;
      slot.appendChild(glyph);
      el.appendChild(slot);
    });
  }

  function setUnit(el, text) {
    if (el.getAttribute('data-value') === text) return;
    var animate = el.hasAttribute('data-value') && !reduceMotion.matches;
    el.setAttribute('data-value', text);
    var slots = $$('.digit', el);
    if (slots.length !== text.length) { buildDigits(el, text); return; }

    slots.forEach(function (slot, i) {
      var current = slot.querySelector('.digit__glyph:not(.is-leaving)');
      if (current.textContent === text[i]) return;
      if (!animate) { current.textContent = text[i]; return; }
      var next = document.createElement('span');
      next.className = 'digit__glyph is-entering';
      next.textContent = text[i];
      current.classList.add('is-leaving');
      slot.appendChild(next);
      window.setTimeout(function () {
        current.remove();
        next.classList.remove('is-entering');
      }, 700);
    });
  }

  function tick() {
    var now = Date.now();
    var state = now < EVENT_START ? 'upcoming' : (now < EVENT_END ? 'live' : 'done');

    if (state !== countdownState) {
      countdownState = state;
      timer.hidden = state !== 'upcoming';
      timerStatus.hidden = state === 'upcoming';
      $('#countdown-title').hidden = state !== 'upcoming';
      renderStatus();
    }

    if (state === 'upcoming') {
      var s = Math.floor(Math.max(0, EVENT_START - now) / 1000);
      var values = {
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60
      };
      Object.keys(units).forEach(function (k) { setUnit(units[k], pad(values[k])); });
      timer.setAttribute('aria-label',
        values.days + ' ' + t('countdown.days') + ', ' + values.hours + ' ' + t('countdown.hours') + ', ' +
        values.minutes + ' ' + t('countdown.minutes'));
    } else if (countdownInterval && state === 'done') {
      window.clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  /* ------------------------------------------------------------------
     7. Add to calendar: builds an .ics file locally (no network)
     ------------------------------------------------------------------ */
  var VENUE = 'Rooms Hotel Tbilisi, 14 Merab Kostava Street, Tbilisi, Georgia';
  var MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Rooms+Hotel+Tbilisi%2C+14+Merab+Kostava+Street%2C+Tbilisi';

  function icsEscape(str) {
    return String(str).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  }

  // RFC 5545: lines longer than 75 octets are folded. Georgian letters are 3 bytes in UTF-8.
  function icsFold(line) {
    var parts = [];
    var chunk = '';
    var bytes = 0;
    for (var i = 0; i < line.length; i++) {
      var code = line.charCodeAt(i);
      var ch = line.charAt(i);
      var size = code < 0x80 ? 1 : code < 0x800 ? 2 : 3;
      if (code >= 0xD800 && code <= 0xDBFF) { ch += line.charAt(++i); size = 4; }
      if (bytes + size > 74) {
        parts.push(chunk);
        chunk = ' ';
        bytes = 1;
      }
      chunk += ch;
      bytes += size;
    }
    parts.push(chunk);
    return parts.join('\r\n');
  }

  function downloadFile(filename, content, type) {
    var blob = new Blob([content], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function downloadCalendar() {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//NEXORA//Annual Partner Summit 2026//' + currentLang.toUpperCase(),
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:nexora-partner-summit-2026@nexora.example',
      'DTSTAMP:' + stamp,
      'DTSTART:20261212T130000Z',
      'DTEND:20261212T170000Z',
      'SUMMARY:' + icsEscape(t('cal.title')),
      'DESCRIPTION:' + icsEscape(t('cal.description')),
      'LOCATION:' + icsEscape(VENUE),
      'URL:' + MAP_URL,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + icsEscape(t('cal.title')),
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    downloadFile(t('cal.file'), lines.map(icsFold).join('\r\n') + '\r\n', 'text/calendar;charset=utf-8');
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-add-calendar]')) downloadCalendar();
  });

  /* ------------------------------------------------------------------
     8. Mobile sticky RSVP bar: visible after the hero, hidden near the form
     ------------------------------------------------------------------ */
  var sticky = $('#sticky-cta');
  if ('IntersectionObserver' in window) {
    var visible = { hero: true, rsvp: false, footer: false };
    var updateSticky = function () {
      var show = !visible.hero && !visible.rsvp && !visible.footer;
      sticky.classList.toggle('is-visible', show);
      sticky.setAttribute('aria-hidden', String(!show));
      $('a', sticky).tabIndex = show ? 0 : -1;
    };
    var watch = function (el, key, margin) {
      new IntersectionObserver(function (entries) {
        visible[key] = entries[0].isIntersecting;
        updateSticky();
      }, { rootMargin: margin || '0px' }).observe(el);
    };
    watch($('#top'), 'hero', '0px 0px -40% 0px');
    watch($('#rsvp'), 'rsvp', '0px 0px -10% 0px');
    watch($('.footer'), 'footer');
  }

  /* ------------------------------------------------------------------
     Shared API for js/rsvp.js
     ------------------------------------------------------------------ */
  window.NEXORA = {
    t: t,
    translate: translate,
    lang: function () { return currentLang; },
    onLangChange: function (fn) { langListeners.push(fn); },
    reduceMotion: reduceMotion,
    downloadCalendar: downloadCalendar,
    downloadFile: downloadFile
  };

  applyLang(initialLang());

  langListeners.push(renderStatus, tick);
  tick();
  countdownInterval = window.setInterval(tick, 1000);

  runIntro(startHero);
})();
