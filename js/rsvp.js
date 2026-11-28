/*
  NEXORA Annual Partner Summit 2026: RSVP
  ---------------------------------------------------------------
  Four steps: attendance, about you, interests, preferences, then confirmation.
  Guests who decline finish on step 1 (name and an optional future-events opt-in).

  Answers are validated in the browser and turned into one structured record
  (buildResponse). Where that record goes is set by RSVP_ENDPOINT below:
    empty     front-end demo. Nothing is stored, sent or transmitted, and the page
              says so on the form and on the confirmation screen.
    a URL     the record is POSTed as JSON. Any endpoint that accepts JSON works
              (your own API, a CRM webhook, a form service). A non-2xx reply shows
              a retry message instead of the confirmation.

  Stored values are stable codes (for example "finance-banking"), not translated
  labels, so responses in Georgian and English aggregate cleanly.
*/
(function () {
  'use strict';

  var N = window.NEXORA;
  if (!N) return;
  var t = N.t;

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Option sets (labels live in i18n.js as rsvp.o.<group>.<code>) ---------- */
  var OPTIONS = {
    attendance: ['attending', 'declined'],
    futureInfo: ['yes', 'no'],
    industry: ['finance-banking', 'technology', 'real-estate', 'retail-consumer', 'healthcare', 'professional-services', 'other'],
    role: ['executive', 'business-owner', 'management', 'marketing-communications', 'business-development', 'specialist', 'other'],
    topics: ['growth-strategy', 'innovation-technology', 'market-trends', 'partnerships', 'leadership-management', 'customer-experience', 'sustainability', 'other'],
    valueDrivers: ['new-opportunities', 'potential-partners', 'networking', 'insights', 'existing-relationships'],
    followUp: ['yes', 'later', 'no'],
    dietary: ['vegetarian', 'vegan', 'gluten-free', 'other', 'none'],
    accessibility: ['yes', 'no']
  };
  var RSVP_ENDPOINT = ''; // see the note at the top of this file
  var IS_DEMO = !RSVP_ENDPOINT;

  var EXCLUSIVE = { dietary: 'none' }; // choosing this clears the others (and vice versa)
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TOTAL_STEPS = 4;

  var panel = $('#rsvp-panel');
  var form = $('#rsvp-form');
  var stepper = $('#stepper');
  var nextBtn = $('#rsvp-next');
  var backBtn = $('#rsvp-back');
  var consent = $('#rsvp-consent');
  var success = $('#rsvp-success');
  var alertBox = $('#rsvp-alert');
  var steps = $$('.step', form);

  var current = 1;
  var submitting = false;
  var lastResponse = null;
  var calendarDownloaded = false;

  // Demo notices and the data preview exist only while no endpoint is configured
  $$('[data-demo-only]').forEach(function (el) { if (!IS_DEMO) el.parentNode.removeChild(el); });

  /* ---------- Build option controls ---------- */
  $$('[data-options]', form).forEach(function (box) {
    var group = box.getAttribute('data-options');
    var type = box.getAttribute('data-type');
    var name = box.getAttribute('data-name');
    box.innerHTML = OPTIONS[group].map(function (code) {
      return '<label class="option">' +
        '<input type="' + type + '" name="' + name + '" value="' + code + '">' +
        '<span class="option__box option__box--' + type + '" aria-hidden="true"></span>' +
        '<span class="option__text" data-i18n="rsvp.o.' + group + '.' + code + '"></span>' +
      '</label>';
    }).join('');
  });
  N.translate(form);

  /* ---------- Reading answers ---------- */
  function text(name) {
    var el = form.elements[name];
    return el ? String(el.value || '').trim() : '';
  }
  function choice(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }
  function choices(name) {
    return $$('input[name="' + name + '"]:checked', form).map(function (el) { return el.value; });
  }
  function orNull(v) { return v ? v : null; }

  /* ---------- Conditional blocks ---------- */
  function matches(rule) {
    var neg = rule.indexOf('!=') > -1;
    var parts = rule.split(neg ? '!=' : '=');
    var name = parts[0], value = parts[1];
    var selected = $$('input[name="' + name + '"]:checked', form).map(function (el) { return el.value; });
    var hit = selected.indexOf(value) > -1;
    return neg ? !hit : hit;
  }

  function updateConditionals() {
    $$('[data-when]', form).forEach(function (block) {
      var show = matches(block.getAttribute('data-when'));
      if (show === !block.hidden) return;
      block.hidden = !show;
      if (show && !N.reduceMotion.matches) {
        block.classList.remove('is-revealing');
        void block.offsetWidth;
        block.classList.add('is-revealing');
      }
    });
    $$('[data-optional-when]', form).forEach(function (el) {
      el.hidden = !matches(el.getAttribute('data-optional-when'));
    });
    updateNav();
  }

  form.addEventListener('change', function (e) {
    var input = e.target;
    var group = input.name;
    if (EXCLUSIVE[group] && input.checked) {
      $$('input[name="' + group + '"]', form).forEach(function (el) {
        if (input.value === EXCLUSIVE[group] ? el !== input : el.value === EXCLUSIVE[group]) el.checked = false;
      });
    }
    if (group === 'attendance') carryOverDeclineDetails();
    updateConditionals();
    revalidate(group);
  });
  form.addEventListener('input', function (e) { revalidate(e.target.name); });

  // If a guest first chose "cannot attend", typed their details, then changed their mind
  function carryOverDeclineDetails() {
    if (choice('attendance') !== 'attending') return;
    if (!text('fullName') && text('declineName')) form.elements.fullName.value = text('declineName');
    if (!text('email') && text('declineEmail')) form.elements.email.value = text('declineEmail');
  }

  /* ---------- Validation ---------- */
  function emailError(value, required) {
    if (!value) return required ? 'rsvp.err.emailRequired' : null;
    return EMAIL_RE.test(value) ? null : 'rsvp.err.emailInvalid';
  }

  var RULES = {
    1: function () {
      var errs = { attendance: choice('attendance') ? null : 'rsvp.err.attendance' };
      if (choice('attendance') === 'declined') {
        errs.declineName = text('declineName').length >= 2 ? null : 'rsvp.err.name';
        errs.declineEmail = emailError(text('declineEmail'), choice('futureInfo') === 'yes');
      }
      return errs;
    },
    2: function () {
      return {
        fullName: text('fullName').length >= 2 ? null : 'rsvp.err.name',
        company: text('company') ? null : 'rsvp.err.company',
        email: emailError(text('email'), true),
        industry: choice('industry') ? null : 'rsvp.err.industry',
        role: choice('role') ? null : 'rsvp.err.role'
      };
    },
    3: function () {
      return { topics: choices('topics').length ? null : 'rsvp.err.topics' };
    },
    4: function () { return {}; }
  };

  // Map an input name to the field wrapper that shows its error
  var FIELD_OF = { declineName: 'declineName', declineEmail: 'declineEmail', futureInfo: 'declineEmail' };

  function setError(fieldName, key) {
    var wrap = form.querySelector('[data-field="' + fieldName + '"]');
    if (!wrap) return;
    var err = wrap.querySelector('.field__error');
    wrap.classList.toggle('is-invalid', !!key);
    wrap.setAttribute('data-error-key', key || '');
    if (err) {
      err.textContent = key ? t(key) : '';
      if (key && !N.reduceMotion.matches) {
        err.classList.remove('is-new');
        void err.offsetWidth;
        err.classList.add('is-new');
      }
    }
    $$('.field__input', wrap).forEach(function (input) {
      input.setAttribute('aria-invalid', key ? 'true' : 'false');
      if (err && !input.closest('.reveal-block--inline')) {
        if (!err.id) err.id = 'err-' + fieldName;
        input.setAttribute('aria-describedby', err.id);
      }
    });
  }

  function validateStep(step) {
    var errs = RULES[step]();
    var first = null;
    Object.keys(errs).forEach(function (field) {
      setError(field, errs[field]);
      if (errs[field] && !first) first = field;
    });
    return first;
  }

  function revalidate(inputName) {
    var field = FIELD_OF[inputName] || inputName;
    var wrap = form.querySelector('[data-field="' + field + '"]');
    if (!wrap || !wrap.classList.contains('is-invalid')) return;
    var errs = RULES[current]();
    if (field in errs) setError(field, errs[field]);
  }

  function focusField(field) {
    var wrap = form.querySelector('[data-field="' + field + '"]');
    if (!wrap) return;
    var target = wrap.querySelector('.field__input, input');
    if (target) target.focus({ preventScroll: true });
    var top = wrap.getBoundingClientRect().top;
    if (top < 90 || top > window.innerHeight - 120) {
      window.scrollTo({ top: window.scrollY + top - 120, behavior: N.reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  /* ---------- Step navigation ---------- */
  function isDeclining() { return current === 1 && choice('attendance') === 'declined'; }

  function updateNav() {
    var label;
    if (submitting) label = 'rsvp.submitting';
    else if (current === TOTAL_STEPS) label = 'rsvp.submit';
    else if (isDeclining()) label = 'rsvp.submitDecline';
    else label = 'rsvp.next';
    $('[data-next-label]', nextBtn).textContent = t(label);
    backBtn.hidden = current === 1;
    consent.hidden = !(current === TOTAL_STEPS || isDeclining());
    updateStepper();
  }

  function updateStepper() {
    var declining = isDeclining();
    stepper.classList.toggle('is-declining', declining);
    $$('.stepper__item', stepper).forEach(function (item) {
      var n = Number(item.getAttribute('data-stepper'));
      var btn = $('.stepper__btn', item);
      item.classList.toggle('is-current', n === current);
      item.classList.toggle('is-done', n < current);
      btn.disabled = !(n < current);
      if (n === current) btn.setAttribute('aria-current', 'step'); else btn.removeAttribute('aria-current');
    });
    $('[data-stepper-num]', stepper).textContent = '0' + current;
    $('[data-stepper-name]', stepper).textContent = declining ? t('rsvp.declineStatus') : t('rsvp.steps.' + current);
    $('[data-stepper-status]', stepper).textContent = declining
      ? t('rsvp.declineStatus')
      : t('rsvp.stepStatus').replace('{n}', current).replace('{name}', t('rsvp.steps.' + current));
  }

  function goStep(n) {
    if (n === current || n < 1 || n > TOTAL_STEPS) return;
    var forward = n > current;
    var from = steps[current - 1];
    var to = steps[n - 1];
    from.hidden = true;
    to.hidden = false;
    to.classList.remove('is-entering-forward', 'is-entering-back');
    if (!N.reduceMotion.matches) {
      void to.offsetWidth;
      to.classList.add(forward ? 'is-entering-forward' : 'is-entering-back');
    }
    current = n;
    updateNav();

    var title = $('.step__title', to);
    title.focus({ preventScroll: true });
    var top = panel.getBoundingClientRect().top;
    if (top < 72 || top > window.innerHeight * 0.4) {
      window.scrollTo({ top: window.scrollY + top - 96, behavior: N.reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  stepper.addEventListener('click', function (e) {
    var btn = e.target.closest('.stepper__btn');
    if (!btn || btn.disabled) return;
    goStep(Number(btn.closest('.stepper__item').getAttribute('data-stepper')));
  });
  backBtn.addEventListener('click', function () { goStep(current - 1); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return;
    var invalid = validateStep(current);
    if (invalid) { focusField(invalid); return; }
    if (isDeclining()) { submitResponse('declined'); return; }
    if (current < TOTAL_STEPS) { goStep(current + 1); return; }
    submitResponse('attending');
  });

  /* ---------- Data model (CRM-ready) ---------- */
  function buildResponse(status) {
    var attending = status === 'attending';
    var marketing = attending ? choices('marketingOptIn').length > 0 : choice('futureInfo') === 'yes';
    var accessibility = choice('accessibility');
    return {
      schema: 'invite-studio.rsvp/v1',
      demo: IS_DEMO,
      event: {
        id: 'nexora-partner-summit-2026',
        name: 'NEXORA Annual Partner Summit 2026',
        start: '2026-12-12T17:00:00+04:00',
        end: '2026-12-12T21:00:00+04:00',
        venue: 'Rooms Hotel Tbilisi, 14 Merab Kostava Street, Tbilisi'
      },
      submittedAt: new Date().toISOString(),
      locale: N.lang(),
      attendance: status,
      guest: attending
        ? { fullName: text('fullName'), company: text('company'), jobTitle: orNull(text('jobTitle')), email: text('email') }
        : { fullName: text('declineName'), company: null, jobTitle: null, email: orNull(text('declineEmail')) },
      profile: attending ? {
        industry: choice('industry'),
        industryOther: choice('industry') === 'other' ? orNull(text('industryOther')) : null,
        role: choice('role'),
        roleOther: choice('role') === 'other' ? orNull(text('roleOther')) : null
      } : null,
      interests: attending ? {
        topics: choices('topics'),
        topicsOther: choices('topics').indexOf('other') > -1 ? orNull(text('topicsOther')) : null,
        valueDrivers: choices('valueDrivers'),
        followUp: orNull(choice('followUp')),
        followUpTopic: choice('followUp') === 'yes' ? orNull(text('followUpTopic')) : null
      } : null,
      preferences: attending ? {
        dietary: choices('dietary'),
        dietaryOther: choices('dietary').indexOf('other') > -1 ? orNull(text('dietaryOther')) : null,
        accessibility: {
          required: accessibility ? accessibility === 'yes' : null,
          notes: accessibility === 'yes' ? orNull(text('accessibilityNotes')) : null
        },
        calendarInvite: choices('calendarInvite').length > 0
      } : null,
      // Attendance processing and marketing are recorded separately
      consent: {
        eventManagement: { granted: true, basis: 'rsvp-submission' },
        marketing: { granted: marketing, source: attending ? 'preferences-opt-in' : 'decline-future-info' }
      }
    };
  }

  /* ---------- Submit ---------- */
  function setSubmitting(on) {
    submitting = on;
    nextBtn.classList.toggle('is-submitting', on);
    nextBtn.disabled = on;
    nextBtn.setAttribute('aria-busy', String(on));
    updateNav();
  }

  function showAlert(key) {
    alertBox.setAttribute('data-error-key', key || '');
    alertBox.textContent = key ? t(key) : '';
    alertBox.hidden = !key;
  }

  function send(record) {
    if (IS_DEMO) {
      // Demo: a short pause stands in for the network request. Nothing leaves the browser.
      return new Promise(function (resolve) { window.setTimeout(resolve, N.reduceMotion.matches ? 150 : 900); });
    }
    return window.fetch(RSVP_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(record)
    }).then(function (res) {
      if (!res.ok) throw new Error('RSVP endpoint replied ' + res.status);
    });
  }

  function submitResponse(status) {
    setSubmitting(true);
    showAlert(null);
    lastResponse = buildResponse(status);
    send(lastResponse).then(function () {
      setSubmitting(false);
      calendarDownloaded = false;
      if (lastResponse.preferences && lastResponse.preferences.calendarInvite) {
        N.downloadCalendar();
        calendarDownloaded = true;
      }
      showSuccess();
    }, function (err) {
      console.error('[NEXORA RSVP]', err);
      setSubmitting(false);
      showAlert('rsvp.err.send');
    });
  }

  function renderSuccess() {
    if (!lastResponse) return;
    var attending = lastResponse.attendance === 'attending';
    var p = attending ? 'rsvp.ok.' : 'rsvp.decline.';
    ['eyebrow', 'title', 'line1', 'line2'].forEach(function (k) {
      var el = $('[data-success="' + k + '"]', success);
      el.textContent = t(p + k);
      el.hidden = !el.textContent;
    });
    var notes = [];
    if (calendarDownloaded) notes.push(t('rsvp.note.calendar'));
    if (lastResponse.consent.marketing.granted) notes.push(t('rsvp.note.future'));
    var note = $('[data-success="note"]', success);
    note.textContent = notes.join(' ');
    note.hidden = !notes.length;

    $('#guest-pass').hidden = !attending;
    $('[data-success="actions"]', success).hidden = !attending;
    $('[data-pass="name"]', success).textContent = lastResponse.guest.fullName;
    $('[data-pass="company"]', success).textContent = lastResponse.guest.company || '';
    var json = $('#rsvp-json');
    if (json) json.textContent = JSON.stringify(lastResponse, null, 2);
  }

  function showSuccess() {
    renderSuccess();
    form.hidden = true;
    stepper.hidden = true;
    success.hidden = false;
    success.classList.remove('is-shown');
    void success.offsetWidth;
    success.classList.add('is-shown');
    $('.success__title', success).focus({ preventScroll: true });
    var top = panel.getBoundingClientRect().top;
    if (top < 72 || top > window.innerHeight * 0.4) {
      window.scrollTo({ top: window.scrollY + top - 96, behavior: N.reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  $('#rsvp-edit').addEventListener('click', function () {
    success.hidden = true;
    success.classList.remove('is-shown');
    form.hidden = false;
    stepper.hidden = false;
    var preview = $('details', success);
    if (preview) preview.open = false;
    var target = 1;
    steps.forEach(function (s, i) { s.hidden = i !== target - 1; });
    current = target;
    updateNav();
    $('.step__title', steps[0]).focus({ preventScroll: true });
  });

  var jsonDownload = $('#rsvp-json-download');
  if (jsonDownload) jsonDownload.addEventListener('click', function () {
    if (!lastResponse) return;
    var slug = (lastResponse.guest.fullName || 'guest').toLowerCase().replace(/[^a-z0-9ა-ჿ]+/g, '-').replace(/^-|-$/g, '') || 'guest';
    N.downloadFile('nexora-rsvp-' + slug + '.json', JSON.stringify(lastResponse, null, 2), 'application/json');
  });

  /* ---------- Language changes ---------- */
  N.onLangChange(function () {
    $$('[data-error-key]', form).forEach(function (wrap) {
      var key = wrap.getAttribute('data-error-key');
      var err = wrap.querySelector('.field__error');
      if (key && err) err.textContent = t(key);
    });
    if (alertBox.getAttribute('data-error-key')) showAlert(alertBox.getAttribute('data-error-key'));
    updateNav();
    renderSuccess();
  });

  updateConditionals();
})();
