/* NEXORA Year-End Gala 2026: dictionary and page behaviour.
   Texts: data-i18n (text) and data-i18n-attr="attr:key". The guest's name goes into every [data-guest].
   Personal links: ?guest=Mariam%20Qajaia (any language). Without it, the sample guest below is shown.
   ?open skips the opening; ?lang=en opens in English.
   The reply form and the awards ballot are presentation versions: nothing is stored or sent.
   Set RSVP_URL to collect replies and VOTE_URL to collect ballots (for example a Google Apps Script web app). */
(function () {
  'use strict';

  var RSVP_URL = '';

  var T = {
    ka: {
      'meta.title': 'NEXORA · საახალწლო საღამო 2026',
      'guest.sample': 'მარიამ ქაჯაია',
      'a11y.lang': 'ენის არჩევა',
      'intro.for': 'პირადი მოსაწვევი',
      'intro.open': 'მოსაწვევის გახსნა',
      'intro.hint': 'დააჭირეთ ვარსკვლავს გასახსნელად',
      'intro.sound': 'მოსაწვევი მუსიკით გაიხსნება',
      'sound.label': 'მუსიკა',
      'hero.title': 'გიწვევთ NEXORA‑ს საახალწლო კორპორატიულ საღამოზე',
      'when.day': 'როდის',
      'when.dayValue': 'შაბათი, 26 დეკემბერი 2026',
      'when.time': 'დრო',
      'when.place': 'სად',
      'count.title': 'საღამომდე დარჩა',
      'count.started': 'საღამო დაიწყო',
      'count.d': 'დღე',
      'count.h': 'საათი',
      'count.m': 'წუთი',
      'count.s': 'წამი',
      'letter.title': 'წელი, რომელიც ერთად შევქმენით.',
      'letter.p1': '2026 წელი ჩვენი გუნდის წელი იყო: ყოველი მიღწევის უკან თქვენი შრომა და ენთუზიაზმი დგას.',
      'letter.p2': 'გიწვევთ საახალწლო საღამოზე, სადაც ამ წელს ერთად აღვნიშნავთ: საზეიმო ვახშამი, გასართობი შოუ, მუსიკა და დაჯილდოება, სადაც წლის საუკეთესო თანამშრომლებს თავად თქვენ აირჩევთ.',
      'letter.signOff': 'მადლიერებით,',
      'letter.signName': 'NEXORA‑ს ხელმძღვანელობა',
      'program.title': 'საღამოს პროგრამა',
      'program.1': 'სტუმრების მიღება და კოქტეილი',
      'program.2': 'საზეიმო ვახშამი',
      'program.3': 'გასართობი შოუ',
      'program.4': 'დაჯილდოება: წლის საუკეთესო თანამშრომლები',
      'program.5': 'DJ და ცეკვა',
      'program.6': 'შუაღამის სადღეგრძელო',
      'awards.title': 'წლის ჯილდოები',
      'awards.lede': 'ყოველი განყოფილება თავად ირჩევს თავის საუკეთესო თანამშრომელს. გამარჯვებულებს საღამოს, 22:00-ზე, დაჯილდოებაზე დავასახელებთ.',
      'awards.r1t': 'ხმის მიცემა',
      'awards.r1': 'დახურული და ანონიმური: თქვენი სახელი ბიულეტენს არ ერთვის.',
      'awards.r2t': 'წესი',
      'awards.r2': 'თითო განყოფილებაში ერთი ხმა. შეგიძლიათ ხმა მისცეთ მხოლოდ იმ განყოფილებებს, რომლებსაც კარგად იცნობთ.',
      'awards.r3t': 'ვადა',
      'awards.r3': 'ხმის მიცემა სრულდება 22 დეკემბერს, 18:00-ზე.',
      'awards.depts': 'განყოფილებები',
      'awards.step': 'განყოფილება {n} / {t}',
      'awards.count': 'არჩეულია {n} / {t}',
      'awards.seal': 'ბიულეტენის დალუქვა',
      'awards.sending': 'იგზავნება…',
      'awards.demo': 'საპრეზენტაციო ვერსია: ხმა არსად იგზავნება და არ ინახება.',
      'awards.sheet': 'ბიულეტენი',
      'awards.sealedTitle': 'ბიულეტენი დალუქულია',
      'awards.sealedText': 'გმადლობთ. თქვენი ხმა ანონიმურია; შედეგებს 26 დეკემბერს, დაჯილდოებაზე გავიგებთ.',
      'awards.already': 'თქვენ უკვე მიეცით ხმა',
      'awards.change': 'ხმის შეცვლა',
      'dept.sales': 'გაყიდვები',
      'dept.marketing': 'მარკეტინგი',
      'dept.tech': 'ტექნოლოგიები',
      'dept.finance': 'ფინანსები',
      'dept.ops': 'ოპერაციები',
      'dept.people': 'ადამიანური რესურსები',
      'dress.title': 'ჩაცმის სტილი',
      'dress.him': 'მამაკაცებისთვის',
      'dress.himText': 'სმოკინგი ან მუქი კლასიკური კოსტიუმი, ჰალსტუხ-პეპელა.',
      'dress.her': 'ქალბატონებისთვის',
      'dress.herText': 'გრძელი საღამოს კაბა ან ელეგანტური კოქტეილის კაბა.',
      'dress.palette': 'საღამოს ფერები',
      'dress.alt': 'ქალბატონი შამპანურისფერ გრძელ კაბაში და მამაკაცი სმოკინგში',
      'dress.c1': 'შავი',
      'dress.c2': 'შუაღამის ლურჯი',
      'dress.c3': 'ვერცხლისფერი',
      'dress.c4': 'შამპანური',
      'place.alt': 'Rooms Hotel Tbilisi',
      'place.address': 'მისამართი',
      'place.addressValue': 'მერაბ კოსტავას ქუჩა 14, თბილისი',
      'place.arrival': 'სტუმრების მიღება',
      'place.arrivalValue': '19:00-დან',
      'place.dress': 'ჩაცმის სტილი',
      'place.map': 'რუკაზე ნახვა',
      'place.calendar': 'კალენდარში დამატება',
      'reply.title': 'დაადასტურეთ დასწრება',
      'reply.by': 'გთხოვთ, უპასუხოთ 20 დეკემბრამდე.',
      'reply.yes': 'დავესწრები',
      'reply.no': 'ვერ დავესწრები',
      'reply.name': 'სახელი და გვარი',
      'reply.company': 'განყოფილება',
      'reply.send': 'პასუხის გაგზავნა',
      'reply.confirm': 'დასწრების დადასტურება',
      'reply.optional': '(არასავალდებულო)',
      'reply.sending': 'იგზავნება…',
      'reply.demo': 'ეს საპრეზენტაციო ვერსიაა: პასუხი არსად იგზავნება და არ ინახება.',
      'err.choice': 'აირჩიეთ, დაესწრებით თუ არა.',
      'err.name': 'მიუთითეთ სახელი და გვარი.',
      'err.send': 'პასუხი ვერ გაიგზავნა. შეამოწმეთ ინტერნეტი და სცადეთ ხელახლა.',
      'pass.role': 'სტუმარი',
      'pass.status': 'დასწრება დადასტურებულია',
      'pass.text': 'თქვენ სტუმრების სიაში ხართ. ეს ბეჯი შესასვლელთან წარადგინეთ.',
      'pass.edit': 'პასუხის შეცვლა',
      'declined.title': 'გმადლობთ, რომ გვაცნობეთ.',
      'declined.text': 'გვენატრებით. ბიულეტენით ხმის მიცემა მაინც შეგიძლიათ.',
      'foot.concept': 'საკონცეფციო პროექტი. NEXORA და ეს ღონისძიება გამოგონილია.',
      'cal.title': 'NEXORA საახალწლო საღამო 2026'
    },
    en: {
      'meta.title': 'NEXORA · Year-End Gala 2026',
      'guest.sample': 'Mariam Qajaia',
      'a11y.lang': 'Choose language',
      'intro.for': 'A personal invitation for',
      'intro.open': 'Open the invitation',
      'intro.hint': 'Tap the star to open',
      'intro.sound': 'The invitation opens with music',
      'sound.label': 'Music',
      'hero.title': 'you are invited to the NEXORA Year-End Gala',
      'when.day': 'When',
      'when.dayValue': 'Saturday, December 26, 2026',
      'when.time': 'Time',
      'when.place': 'Where',
      'count.title': 'Until the evening',
      'count.started': 'The evening has begun',
      'count.d': 'days',
      'count.h': 'hours',
      'count.m': 'minutes',
      'count.s': 'seconds',
      'letter.title': 'The year we made together.',
      'letter.p1': '2026 belonged to our team: behind every result is your work and your energy.',
      'letter.p2': 'Join us for a year-end evening to celebrate it together: a gala dinner, a show, music, and an awards ceremony where you choose the Employees of the Year.',
      'letter.signOff': 'With gratitude,',
      'letter.signName': 'The NEXORA Leadership Team',
      'program.title': 'The evening',
      'program.1': 'Welcome cocktails',
      'program.2': 'Gala dinner',
      'program.3': 'The show',
      'program.4': 'Awards: Employees of the Year',
      'program.5': 'DJ and dancing',
      'program.6': 'Midnight toast',
      'awards.title': 'The Year’s Awards',
      'awards.lede': 'Each department chooses its own Employee of the Year. The winners are announced on the night, at the 22:00 awards.',
      'awards.r1t': 'Voting',
      'awards.r1': 'Closed and anonymous: your name is not attached to the ballot.',
      'awards.r2t': 'Rule',
      'awards.r2': 'One vote per department. Vote only in the departments you know well.',
      'awards.r3t': 'Closes',
      'awards.r3': 'Voting closes on December 22 at 18:00.',
      'awards.depts': 'Departments',
      'awards.step': 'Department {n} of {t}',
      'awards.count': '{n} of {t} chosen',
      'awards.seal': 'Seal the ballot',
      'awards.sending': 'Sending…',
      'awards.demo': 'Presentation version: the vote is not sent or stored.',
      'awards.sheet': 'Ballot',
      'awards.sealedTitle': 'Your ballot is sealed',
      'awards.sealedText': 'Thank you. Your vote is anonymous; we will all hear the results at the awards on December 26.',
      'awards.already': 'You have already voted',
      'awards.change': 'Change your vote',
      'dept.sales': 'Sales',
      'dept.marketing': 'Marketing',
      'dept.tech': 'Technology',
      'dept.finance': 'Finance',
      'dept.ops': 'Operations',
      'dept.people': 'People and Culture',
      'dress.title': 'Dress code',
      'dress.him': 'For him',
      'dress.himText': 'A tuxedo or a dark classic suit, with a bow tie.',
      'dress.her': 'For her',
      'dress.herText': 'A long evening gown or an elegant cocktail dress.',
      'dress.palette': 'The evening’s colours',
      'dress.alt': 'A woman in a long champagne gown and a man in a tuxedo',
      'dress.c1': 'Black',
      'dress.c2': 'Midnight blue',
      'dress.c3': 'Silver',
      'dress.c4': 'Champagne',
      'place.alt': 'Rooms Hotel Tbilisi',
      'place.address': 'Address',
      'place.addressValue': '14 Merab Kostava Street, Tbilisi',
      'place.arrival': 'Guest arrival',
      'place.arrivalValue': 'From 19:00',
      'place.dress': 'Dress code',
      'place.map': 'Open the map',
      'place.calendar': 'Add to calendar',
      'reply.title': 'Confirm your attendance',
      'reply.by': 'Kindly reply by December 20.',
      'reply.yes': 'I will attend',
      'reply.no': 'I cannot attend',
      'reply.name': 'Full name',
      'reply.company': 'Department',
      'reply.send': 'Send reply',
      'reply.confirm': 'Confirm attendance',
      'reply.optional': '(optional)',
      'reply.sending': 'Sending…',
      'reply.demo': 'This is a presentation version: replies are not sent or stored.',
      'err.choice': 'Choose whether you will attend.',
      'err.name': 'Enter your full name.',
      'err.send': 'The reply was not sent. Check your connection and try again.',
      'pass.role': 'Guest',
      'pass.status': 'Attendance confirmed',
      'pass.text': 'You are on the guest list. Show this badge at the entrance.',
      'pass.edit': 'Change reply',
      'declined.title': 'Thank you for letting us know.',
      'declined.text': 'We will miss you. You can still vote in the awards ballot.',
      'foot.concept': 'Concept project. NEXORA and this event are fictional.',
      'cal.title': 'NEXORA Year-End Gala 2026'
    }
  };

  // Nominees for Employee of the Year, by department: [Georgian name, English name, Georgian role, English role]
  var DEPTS = [
    { key: 'sales', people: [
      ['ანა მაისურაძე', 'Ana Maisuradze', 'უფროსი მენეჯერი, კორპორატიული კლიენტები', 'Senior Manager, Corporate Clients'],
      ['გიორგი კაპანაძე', 'Giorgi Kapanadze', 'რეგიონული გაყიდვები', 'Regional Sales'],
      ['ლევან ჯაფარიძე', 'Levan Japaridze', 'ახალი ბაზრები', 'New Markets']] },
    { key: 'marketing', people: [
      ['მარიამ ხუციშვილი', 'Mariam Khutsishvili', 'ბრენდის მენეჯერი', 'Brand Manager'],
      ['თამარ გელაშვილი', 'Tamar Gelashvili', 'ციფრული მარკეტინგი', 'Digital Marketing'],
      ['დავით ნოზაძე', 'Davit Nozadze', 'კომუნიკაციები', 'Communications']] },
    { key: 'tech', people: [
      ['ლუკა ჩიქოვანი', 'Luka Chikovani', 'წამყვანი დეველოპერი', 'Lead Developer'],
      ['სალომე ბაქრაძე', 'Salome Bakradze', 'პროდუქტის დიზაინერი', 'Product Designer'],
      ['ნიკა ტაბიძე', 'Nika Tabidze', 'ინფრასტრუქტურა', 'Infrastructure']] },
    { key: 'finance', people: [
      ['ეკა ლორთქიფანიძე', 'Eka Lortkipanidze', 'ფინანსური ანალიტიკოსი', 'Financial Analyst'],
      ['ირაკლი მესხი', 'Irakli Meskhi', 'ბუღალტერია', 'Accounting'],
      ['ქეთევან ცერცვაძე', 'Ketevan Tsertsvadze', 'ხაზინა', 'Treasury']] },
    { key: 'ops', people: [
      ['ზურაბ გოგიტიძე', 'Zurab Gogitidze', 'ლოჯისტიკა', 'Logistics'],
      ['ნათია ჯავახიშვილი', 'Natia Javakhishvili', 'მომსახურების ხარისხი', 'Service Quality'],
      ['ბექა სურმავა', 'Beka Surmava', 'შესყიდვები', 'Procurement']] },
    { key: 'people', people: [
      ['ლიკა ადამია', 'Lika Adamia', 'ტალანტების მოზიდვა', 'Talent Acquisition'],
      ['სანდრო ჭელიძე', 'Sandro Chelidze', 'სწავლება და განვითარება', 'Learning and Development'],
      ['მაკა ღლონტი', 'Maka Ghlonti', 'შიდა კომუნიკაცია', 'Internal Communications']] }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var params = new URLSearchParams(location.search);
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'ka';
  var t = function (k) { return (T[lang] && T[lang][k]) || T.ka[k] || ''; };
  var invited = (params.get('guest') || '').trim().slice(0, 60);
  var guest = function () { return invited || t('guest.sample'); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  var NS = 'http://www.w3.org/2000/svg';

  /* ── Text helpers ── */
  function splitWords(el, cls, masked) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      if (masked) {
        s.className = 'w';
        var inner = document.createElement('span'); inner.textContent = w; inner.style.setProperty('--i', i); s.appendChild(inner);
      } else { s.className = cls; s.textContent = w; }
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    if (masked) el.setAttribute('aria-label', words.join(' '));
  }

  /* ── Language ── */
  function setLang(next) {
    lang = T[next] ? next : 'ka';
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    $$('[data-guest]').forEach(function (el) { el.textContent = guest(); });
    splitWords($('#heroTitle'), '', true);
    splitWords($('#lede'), 'lw', false);
    $$('[data-rise]').forEach(function (el) { splitWords(el, '', true); });
    var nameField = $('#replyForm').elements.name;
    if (!nameField.dataset.touched) nameField.value = guest();
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    if (evening.built) evening.fillMoments();
    if (ballot.ready) ballot.render();
    if (form) { renderChips(); sendLabel(); }
    try { localStorage.setItem('nexora-lang', lang); } catch (e) {}
  }

  /* ── Sound ── */
  var soundBtn = $('#soundBtn');
  function music(onOff) {
    if (!window.Score) return;
    if (onOff) Score.start(); else Score.stop();
    soundBtn.setAttribute('aria-pressed', String(onOff));
  }
  soundBtn.addEventListener('click', function () { music(!Score.playing()); });

  /* ── Opening ── */
  var intro = $('#intro');
  function arrive() {
    document.body.classList.add('is-in');
    document.body.classList.remove('is-locked');
    if (intro.parentNode) setTimeout(function () { intro.remove(); }, 700);
  }
  function enter() {
    music(true);
    intro.classList.add('is-going');
    var b = $('#openBtn').getBoundingClientRect(), c = $('#stage').getBoundingClientRect();
    Stage.form(calm, b.left + b.width / 2 - c.left, b.top + b.height / 2 - c.top);
    setTimeout(arrive, calm ? 200 : 1700);
  }

  /* ── The evening: pinned stage, sky to night, windows light up, the clock rolls on ── */
  var evening = {
    el: $('#evening'), items: [], idx: -1, built: false,
    build: function () {
      this.items = $$('#programList li').map(function (li) {
        return { t: li.getAttribute('data-t'), at: parseFloat(li.getAttribute('data-at')), li: li };
      });
      var clock = $('#clock'), cols = [];
      [0, 1, -1, 2, 3].forEach(function (pos) {
        if (pos < 0) { var c = document.createElement('span'); c.className = 'colon'; c.textContent = ':'; clock.appendChild(c); return; }
        var dg = document.createElement('span'); dg.className = 'dg';
        var col = document.createElement('span'); col.className = 'dg__col';
        for (var d = 0; d < 10; d++) { var s = document.createElement('span'); s.textContent = d; col.appendChild(s); }
        dg.appendChild(col); clock.appendChild(dg); cols.push(col);
      });
      this.cols = cols;
      var stops = $('#dialStops');
      this.stops = this.items.map(function (it) { var s = document.createElement('span'); s.style.left = it.at + '%'; stops.appendChild(s); return s; });
      this.fill = $('#dialFill'); this.marker = $('#dialMarker'); this.moon = $('#moon');
      this.stars();
      this.el.classList.add('is-live');
      this.built = true;
      this.fillMoments();
    },
    stars: function () {
      var seed = 3; var rand = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      var out = [];
      for (var i = 0; i < 110; i++) out.push((rand() * 100).toFixed(2) + 'vw ' + (rand() * 46).toFixed(2) + 'svh 0 ' + (rand() < .15 ? '1px' : '0') + ' rgba(238,237,232,' + (.25 + rand() * .6).toFixed(2) + ')');
      $('#stars').style.boxShadow = out.join(',');
    },
    fillMoments: function () {
      var m = $('#moment'); m.textContent = '';
      this.moments = this.items.map(function (it) {
        var s = document.createElement('span'); s.textContent = it.li.querySelector('span').textContent; m.appendChild(s); return s;
      });
      var cur = this.idx; this.idx = -1; this.show(Math.max(0, cur));
    },
    show: function (i) {
      if (i === this.idx) return;
      this.idx = i;
      var digits = this.items[i].t.replace(':', '').split('').map(Number);
      this.cols.forEach(function (c, n) { c.style.transform = 'translateY(' + (-digits[n]) + 'em)'; });
      this.moments.forEach(function (s, n) { s.classList.toggle('is-on', n === i); s.classList.toggle('is-past', n < i); });
      this.stops.forEach(function (s, n) { s.classList.toggle('is-done', n <= i); });
    },
    update: function (h, w) {
      var r = this.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > h) return;
      var p = clamp(-r.top / (this.el.offsetHeight - h), 0, 1);
      this.el.style.setProperty('--p', p.toFixed(4));
      var n = this.items.length, i = Math.min(n - 1, Math.floor(p * n)), frac = clamp(p * n - i, 0, 1);
      var a = this.items[i].at, b = i < n - 1 ? this.items[i + 1].at : 100, pos = a + (b - a) * frac;
      this.fill.style.width = pos + '%';
      this.marker.style.left = pos + '%';
      this.show(i);
      // the moon rises above the mountains and crosses the sky
      var mx = w * (.86 - p * .48), my = h * (.36 - Math.sin(Math.min(1, p * 1.15) * Math.PI * .55) * (w < 700 ? .14 : .24));
      this.moon.style.transform = 'translate3d(' + mx.toFixed(1) + 'px,' + my.toFixed(1) + 'px,0)';
      // the city lights up as the evening goes on: all of it is lit by the awards at 22:00
      city.set(clamp(p / .62, 0, 1));
    }
  };

  /* ── Place: the N opens until the venue fills the screen ── */
  var scene = $('#placeScene'), win = $('#window');
  function placeUpdate(h, w) {
    var r = scene.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) return;
    var k = clamp(-r.top / (scene.offsetHeight - h), 0, 1);
    var m0 = Math.min(w * .5, h * .38 / 1.2), m1 = Math.hypot(w, h) / 24 * 1.4 * 100;
    var e = ease(clamp(k / .85, 0, 1));
    win.style.setProperty('--m', (m0 * Math.pow(m1 / m0, e)).toFixed(1) + 'px');
    scene.style.setProperty('--r', e.toFixed(3));
  }

  /* ── The letter lights up word by word as it is read ── */
  function ledeUpdate(h) {
    var el = $('#lede'), r = el.getBoundingClientRect();
    if (r.bottom < -50 || r.top > h) return;
    var words = el.children, k = clamp((h * .85 - r.top) / (r.height + h * .3), 0, 1), on = Math.round(k * words.length);
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < on);
  }

  /* ── One loop for everything that moves ── */
  var lastY = scrollY;
  function loop() {
    var h = innerHeight, w = innerWidth, y = scrollY, dy = y - lastY; lastY = y;
    if (document.body.classList.contains('is-in')) Stage.scroll(y / (h * .9));
    ledeUpdate(h);
    if (evening.built) evening.update(h, w);
    placeUpdate(h, w);
    requestAnimationFrame(loop);
  }

  /* ── Countdown to 19:00 on 26 December, Tbilisi time ──
     A split-flap board. A card flips only when its figure changes; when the board first comes into view
     every card shuffles through a few figures and settles, like a departure board updating. */
  var START = Date.parse('2026-12-26T19:00:00+04:00');
  var count = {
    cards: [], ready: false,
    build: function () {
      var self = this;
      $$('#count .board__unit').forEach(function (u) {
        var box = u.querySelector('.board__cards');
        for (var n = 0; n < 2; n++) {
          var el = document.createElement('span'); el.className = 'flap';
          el.innerHTML = '<span class="flap__top"></span><span class="flap__bot"></span><span class="flap__ft"></span><span class="flap__fb"></span>';
          box.appendChild(el);
          self.cards.push({ el: el, unit: u.getAttribute('data-unit'), i: n, v: -1, t: 0,
            top: el.children[0], bot: el.children[1], ft: el.children[2], fb: el.children[3] });
        }
      });
      this.cards.forEach(function (c) { c.top.textContent = c.bot.textContent = '0'; c.v = 0; });
      var box = $('#count');
      var start = function () {
        box.classList.add('is-on');
        self.shuffle(function () { self.ready = true; self.tick(); });
      };
      if (calm || !('IntersectionObserver' in window)) { this.ready = true; this.tick(); }
      else new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); start(); } }, { threshold: .4 }).observe(box);
      setTimeout(function () { self.tick(); setInterval(function () { self.tick(); }, 1000); }, 1000 - (Date.now() % 1000));
      this.tick(true);
    },
    flip: function (c, v, fast, delay) {
      if (v === c.v) return;
      var old = c.v, self = this;
      setTimeout(function () {
        c.top.textContent = v; c.fb.textContent = v;
        c.ft.textContent = old; c.bot.textContent = old;
        c.el.style.setProperty('--dur', fast ? '70ms' : '230ms');
        c.el.classList.remove('is-flip'); void c.el.offsetWidth; c.el.classList.add('is-flip');
        clearTimeout(c.t);
        c.t = setTimeout(function () { c.bot.textContent = v; c.el.classList.remove('is-flip'); }, fast ? 150 : 480);
        if (window.Score && Score.click) Score.click(fast ? .45 : 1);
      }, delay || 0);
      c.v = v;
    },
    shuffle: function (done) {
      var self = this, rounds = 9;
      this.cards.forEach(function (c, k) {
        for (var r = 0; r < rounds; r++) {
          (function (r) {
            setTimeout(function () { self.flip(c, (c.v + 1 + Math.floor(Math.random() * 8)) % 10, true); }, k * 45 + r * 95);
          })(r);
        }
      });
      setTimeout(done, this.cards.length * 45 + rounds * 95 + 80);
    },
    values: function () {
      var left = Math.max(0, START - Date.now()), s = Math.floor(left / 1000);
      return { left: left, d: Math.min(99, Math.floor(s / 86400)), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    },
    tick: function (silent) {
      var v = this.values(), self = this;
      if (this.ready) {
        var n = 0;
        this.cards.slice().reverse().forEach(function (c) {
          var dgt = +String(v[c.unit]).padStart(2, '0')[c.i];
          if (dgt !== c.v) { self.flip(c, dgt, false, n * 60); n++; }
        });
      }
      var title = $('#count-title span');
      if (!v.left && title.getAttribute('data-i18n') !== 'count.started') { title.setAttribute('data-i18n', 'count.started'); title.textContent = t('count.started'); }
      $('#count').setAttribute('aria-label', v.d + ' ' + t('count.d') + ', ' + v.h + ' ' + t('count.h') + ', ' + v.m + ' ' + t('count.m'));
    }
  };

  /* ── Awards ballot: one anonymous choice per department, sealed once sent ── */
  var VOTE_URL = '';
  var BALLOT_KEY = 'nexora-ballot-2026';
  var ballot = {
    cur: 0, picks: {}, sealed: false, timer: 0,
    init: function () {
      var saved = null; try { saved = JSON.parse(localStorage.getItem(BALLOT_KEY)); } catch (e) {}
      var self = this;
      $('#deptTabs').addEventListener('click', function (e) {
        var b = e.target.closest('button[data-i]'); if (!b) return;
        clearTimeout(self.timer); self.go(+b.getAttribute('data-i'));
      });
      $('#nominees').addEventListener('change', function (e) {
        var d = DEPTS[self.cur]; self.picks[d.key] = +e.target.value;
        self.renderTabs(); self.renderCount();
        clearTimeout(self.timer);
        var next = self.nextOpen();
        if (next >= 0) self.timer = setTimeout(function () { self.go(next); }, calm ? 0 : 700);
      });
      $('#ballot').addEventListener('submit', function (e) { e.preventDefault(); self.send(); });
      $('#reVote').addEventListener('click', function () { self.reopen(); });
      if (saved && saved.sealed) { this.picks = saved.picks || {}; this.seal(false); }
      this.ready = true;
      this.render();
    },
    nextOpen: function () {
      for (var k = 1; k <= DEPTS.length; k++) { var i = (this.cur + k) % DEPTS.length; if (this.picks[DEPTS[i].key] == null) return i; }
      return -1;
    },
    go: function (i) { this.cur = i; this.renderPanel(true); this.renderTabs(); },
    name: function (p) { return lang === 'ka' ? p[0] : p[1]; },
    render: function () { this.renderTabs(); this.renderPanel(false); this.renderCount(); if (this.sealed) this.fillSheet(); },
    renderTabs: function () {
      var self = this;
      $('#deptTabs').innerHTML = DEPTS.map(function (d, i) {
        return '<button type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === self.cur) + '" class="' + (self.picks[d.key] != null ? 'is-picked' : '') + '">' + t('dept.' + d.key) + '</button>';
      }).join('');
      var on = $('#deptTabs [aria-selected="true"]');
      if (on && on.scrollIntoView && this.ready) { var box = $('#deptTabs'); box.scrollTo({ left: on.offsetLeft - box.clientWidth / 2 + on.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }
    },
    renderPanel: function (animate) {
      var d = DEPTS[this.cur], pick = this.picks[d.key], self = this;
      $('#deptStep').textContent = t('awards.step').replace('{n}', this.cur + 1).replace('{t}', DEPTS.length);
      $('#deptName').textContent = t('dept.' + d.key);
      var list = $('#nominees');
      list.setAttribute('aria-label', t('dept.' + d.key));
      list.innerHTML = d.people.map(function (p, i) {
        var nm = self.name(p), ini = nm.split(' ').map(function (w) { return w.charAt(0); }).join('');
        return '<li style="--i:' + i + '"><label class="nominee"><input type="radio" name="nominee" value="' + i + '"' + (pick === i ? ' checked' : '') + '>' +
          '<span class="nominee__mono" aria-hidden="true">' + ini + '</span>' +
          '<span class="nominee__text"><span class="nominee__name">' + nm + '</span><span class="nominee__role">' + p[lang === 'ka' ? 2 : 3] + '</span></span>' +
          '<span class="nominee__tick" aria-hidden="true"></span></label></li>';
      }).join('');
      var panel = $('#deptPanel');
      panel.classList.remove('is-in'); void panel.offsetWidth; if (animate || !this.ready) panel.classList.add('is-in');
    },
    renderCount: function () {
      var n = Object.keys(this.picks).length;
      $('#ballotCount').textContent = t('awards.count').replace('{n}', n).replace('{t}', DEPTS.length);
      $('#sealBtn').disabled = !n;
    },
    fillSheet: function () {
      var self = this;
      $('#sheet').innerHTML = '<b>' + t('awards.sheet') + '</b>' + DEPTS.filter(function (d) { return self.picks[d.key] != null; }).map(function (d) {
        return '<i>' + t('dept.' + d.key) + '</i><span>' + self.name(d.people[self.picks[d.key]]) + '</span>';
      }).join('');
      $('#sealedTitle').textContent = t(this.again ? 'awards.already' : 'awards.sealedTitle');
    },
    send: function () {
      var self = this, btn = $('#sealBtn'), label = btn.querySelector('span');
      btn.disabled = true; label.textContent = t('awards.sending');
      var votes = {}; DEPTS.forEach(function (d) { if (self.picks[d.key] != null) votes[d.key] = d.people[self.picks[d.key]][1]; });
      var sending = VOTE_URL
        ? fetch(VOTE_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ballot: votes }) })
        : new Promise(function (r) { setTimeout(r, 500); });
      sending.then(function () {
        try { localStorage.setItem(BALLOT_KEY, JSON.stringify({ sealed: true, picks: self.picks })); } catch (e) {}
        self.seal(true);
      }).catch(function () { btn.disabled = false; }).then(function () { label.textContent = t('awards.seal'); });
    },
    reopen: function () {
      this.sealed = false; this.again = false; this.cur = 0;
      try { localStorage.removeItem(BALLOT_KEY); } catch (e) {}
      $('#sealed').hidden = true; $('#sealed').classList.remove('is-sealing', 'is-done');
      $('#ballot').hidden = false;
      this.render();
      $('#ballot').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    },
    seal: function (animate) {
      this.sealed = true; this.again = !animate;
      $('#ballot').hidden = true;
      var box = $('#sealed'); box.hidden = false;
      this.fillSheet();
      box.classList.toggle('is-sealing', animate && !calm);
      box.classList.toggle('is-done', !animate || calm);
      if (animate) box.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
    }
  };

  /* ── The city in "The evening" ──
     Two photographs of the same view of Tbilisi, one before and one after the lights, and a map that says
     when each light comes on (river lamps, windows, the church, Narikala, Sameba, the funicular, the tower).
     The scroll through the evening drives it: the shader dims the dusk towards night and adds each light as
     its time comes, with a short flicker on some windows. Without WebGL, or with reduced motion, the lit
     photo is shown as it is. */
  var city = {
    p: 0, live: false,
    init: function () {
      var box = $('.city'), cv = $('#cityGl');
      if (!box || calm) return;
      var gl = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false });
      if (!gl) return;
      var vs = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
      var fs = 'precision mediump float;varying vec2 v;uniform sampler2D dark,lit,map;uniform float p;' +
        'void main(){vec3 d=texture2D(dark,v).rgb;vec3 l=texture2D(lit,v).rgb;vec3 m=texture2D(map,v).rgb;' +
        'float fade=max(m.b*.25,.01);float k=clamp((p-m.r)/fade,0.,1.);' +
        'float local=(p-m.r)*7.5;' +
        'if(m.g>.74&&local>0.&&local<.5){float f=fract(sin(floor(local*26.)*12.9898+m.g*78.233)*43758.545);k*=mix(.12,1.,step(.45,f));}' +
        'vec3 add=max(l-d,0.);float y=dot(add,vec3(.3,.59,.11));add=mix(add,y*vec3(1.,.93,.8),.4)*1.12;' +
        'float night=mix(1.,.6,smoothstep(0.,.75,p));' +
        'gl_FragColor=vec4(d*night+add*k,1.);}';
      function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
      var pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
      gl.useProgram(pr);
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      var self = this, names = ['dark', 'lit', 'map'], files = ['images/city-dark.jpg', 'images/city-lit.jpg', 'images/city-map.png'], left = 3;
      this.gl = gl; this.uP = gl.getUniformLocation(pr, 'p');
      files.forEach(function (src, i) {
        var img = new Image();
        img.onload = function () {
          gl.activeTexture(gl.TEXTURE0 + i);
          var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
          var f = i === 2 ? gl.NEAREST : gl.LINEAR;
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.uniform1i(gl.getUniformLocation(pr, names[i]), i);
          if (--left === 0) self.ready();
        };
        img.src = src;
      });
    },
    draw: function () { this.gl.uniform1f(this.uP, this.p); this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4); },
    set: function (p) {
      if (Math.abs(p - this.p) < .002) return;
      this.p = p;
      if (this.live) this.draw();
    },
    ready: function () {
      this.live = true; this.draw();
      $('.city').classList.add('is-gl');
    }
  };

  /* ── Start ── */
  var saved = null; try { saved = localStorage.getItem('nexora-lang'); } catch (e) {}
  if (!calm) evening.build();
  setLang(params.get('lang') || saved || 'ka');
  count.build();
  city.init();
  ballot.init();
  if ('IntersectionObserver' in window) {
    var riser = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-seen'); riser.unobserve(e.target); } });
    }, { threshold: .6 });
    $$('[data-rise]').forEach(function (el) { riser.observe(el); });
  } else $$('[data-rise]').forEach(function (el) { el.classList.add('is-seen'); });
  var sw = $('#dress');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { sw.classList.add('is-in'); o.disconnect(); } }, { threshold: .3 }).observe(sw);
  else sw.classList.add('is-in');
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  $('#replyForm').elements.name.addEventListener('input', function () { this.dataset.touched = '1'; });

  Stage.init($('#stage'), calm);
  if (params.has('open')) { Stage.form(true); intro.remove(); arrive(); }
  else $('#openBtn').addEventListener('click', enter, { once: true });
  requestAnimationFrame(loop);

  /* ── Calendar file ── */
  $('#addCal').addEventListener('click', function () {
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NEXORA//Year-End Gala//EN', 'BEGIN:VEVENT',
      'UID:nexora-gala-2026@invitee.ge', 'DTSTAMP:20261101T000000Z',
      'DTSTART:20261226T150000Z', 'DTEND:20261226T210000Z',
      'SUMMARY:' + t('cal.title'), 'LOCATION:Rooms Hotel Tbilisi\\, 14 Merab Kostava St\\, Tbilisi',
      'DESCRIPTION:Dress code: Black Tie', 'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'nexora-year-end-gala-2026.ics';
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ── Reply ── */
  var form = $('#replyForm');
  var status = $('#formStatus');
  var head = $('#replyHead');
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var deptPick = null;
  function renderChips() {
    $('#deptChips').innerHTML = DEPTS.map(function (d) {
      return '<label><input type="radio" name="dept" value="' + d.key + '"' + (deptPick === d.key ? ' checked' : '') + '><span>' + t('dept.' + d.key) + '</span></label>';
    }).join('');
  }
  function sendLabel() {
    var c = form.querySelector('input[name="attendance"]:checked');
    var key = c && c.value === 'no' ? 'reply.send' : 'reply.confirm';
    var el = $('#sendLabel'); el.setAttribute('data-i18n', key); el.textContent = t(key);
  }
  renderChips(); sendLabel();
  $('#deptChips').addEventListener('change', function (e) { deptPick = e.target.value; });
  form.addEventListener('change', function (e) {
    if (e.target.name !== 'attendance') return;
    sendLabel(); status.textContent = '';
    form.classList.add('has-choice');
  });
  form.elements.name.addEventListener('input', function () { form.classList.remove('has-error'); if (status.textContent) status.textContent = ''; });
  function edit() {
    $('#done').hidden = true; $('#declined').hidden = true;
    form.hidden = false; head.hidden = false; status.textContent = '';
  }
  $$('[data-edit]').forEach(function (b) { b.addEventListener('click', edit); });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var choice = form.querySelector('input[name="attendance"]:checked');
    var name = form.elements.name.value.trim();
    var company = deptPick ? t('dept.' + deptPick) : '';
    if (!choice) { status.textContent = t('err.choice'); return; }
    if (!name) { status.textContent = t('err.name'); form.classList.add('has-error'); form.elements.name.focus(); return; }
    status.textContent = '';
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.querySelector('span');
    btn.disabled = true; label.textContent = t('reply.sending');

    var send = RSVP_URL
      ? fetch(RSVP_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: name, company: company, attendance: choice.value }) })
      : new Promise(function (r) { setTimeout(r, 600); });

    send.then(function () {
      form.hidden = true; head.hidden = true;
      if (choice.value === 'yes') {
        $('#passName').textContent = name;
        $('#passCompany').textContent = company;
        $('#passNo').textContent = 'NX-' + String(hash(name + company) % 1000).padStart(3, '0');
        $('#done').hidden = false;
      } else {
        $('#declined').hidden = false;
      }
      $('#reply').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    }).catch(function () {
      status.textContent = t('err.send');
    }).then(function () {
      btn.disabled = false; sendLabel();
    });
  });
})();
