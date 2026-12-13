/* The NEXORA evening score: an original lounge piece played live in the browser with the Web Audio API.
   Nothing is downloaded and there is nothing to license. 112 BPM, a slow deep-house pulse for a hotel terrace
   at dusk: electric-piano chords (Dm9, Bbmaj9, Fmaj9, Gm9), a warm pad, sub bass, a soft kick, shaker and
   the odd high bell. It starts on the guest's tap (browsers only allow sound after a tap).
   Score.start(), Score.stop(), Score.playing(), Score.click() for the countdown board */
window.Score = (function () {
  'use strict';

  var BPM = 112;
  var STEP = 60 / BPM / 4;       // one sixteenth
  var LOOKAHEAD = 0.16;          // seconds scheduled ahead
  var VOLUME = 0.78;

  var PROG = [
    { bass: 38, keys: [53, 57, 60, 64] },   // Dm9
    { bass: 34, keys: [53, 57, 60, 62] },   // Bbmaj9
    { bass: 41, keys: [55, 57, 60, 64] },   // Fmaj9
    { bass: 43, keys: [53, 58, 62, 69] }    // Gm9
  ];
  var KEYS_A = [[0, 5, .9], [6, 3, .6], [10, 5, .75]];
  var KEYS_B = [[0, 3, .7], [3, 3, .55], [8, 7, .8]];
  var BASS = [[0, 2, 0, 1], [3, 1, 0, .7], [7, 2, 0, .85], [10, 3, 0, .9], [14, 1, 12, .55]];

  var ctx, master, bus, verb, noise, timer;
  var step = 0, next = 0, on = false;

  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function build() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ctx = new AC();

    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = .01; comp.release.value = .25;
    master = ctx.createGain(); master.gain.value = 0;
    comp.connect(master); master.connect(ctx.destination);

    bus = ctx.createGain(); bus.gain.value = 1; bus.connect(comp);

    // a 3-second room made of decaying noise
    var len = ctx.sampleRate * 3, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = ir.getChannelData(c);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    verb = ctx.createConvolver(); verb.buffer = ir;
    var wet = ctx.createGain(); wet.gain.value = .55;
    verb.connect(wet); wet.connect(comp);

    var nl = ctx.sampleRate;
    noise = ctx.createBuffer(1, nl, ctx.sampleRate);
    var nd = noise.getChannelData(0);
    for (var j = 0; j < nl; j++) nd[j] = Math.random() * 2 - 1;
    return true;
  }

  function voice(node, pan, send) {
    var p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan || 0; node.connect(p); p.connect(bus); } else node.connect(bus);
    if (send) { var s = ctx.createGain(); s.gain.value = send; node.connect(s); s.connect(verb); }
  }

  // electric piano: two-operator FM with a short bright tine
  function epiano(t, m, dur, vel) {
    var f = hz(m);
    var car = ctx.createOscillator(); car.frequency.value = f;
    var mod = ctx.createOscillator(); mod.frequency.value = f;
    var mg = ctx.createGain();
    mg.gain.setValueAtTime(f * 2.4 * vel, t);
    mg.gain.exponentialRampToValueAtTime(f * .35, t + .9);
    mod.connect(mg); mg.connect(car.frequency);
    var tine = ctx.createOscillator(); tine.frequency.value = f * 4;
    var tg = ctx.createGain();
    tg.gain.setValueAtTime(f * 1.2 * vel, t);
    tg.gain.exponentialRampToValueAtTime(1, t + .07);
    tine.connect(tg); tg.connect(car.frequency);
    var amp = ctx.createGain();
    var end = t + dur;
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(.11 * vel, t + .006);
    amp.gain.exponentialRampToValueAtTime(.035 * vel, t + Math.max(.2, dur));
    amp.gain.exponentialRampToValueAtTime(.0001, end + .45);
    car.connect(amp);
    voice(amp, (Math.random() - .5) * .5, .32);
    [car, mod, tine].forEach(function (o) { o.start(t); o.stop(end + .5); });
  }

  function pad(t, notes, dur) {
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 760; lp.Q.value = .5;
    var amp = ctx.createGain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(.05, t + 1.6);
    amp.gain.setValueAtTime(.05, t + dur - .2);
    amp.gain.linearRampToValueAtTime(0, t + dur + 1.6);
    lp.connect(amp);
    voice(amp, 0, .5);
    notes.forEach(function (m) {
      [-7, 7].forEach(function (cents) {
        var o = ctx.createOscillator(); o.type = 'sawtooth';
        o.frequency.value = hz(m - 12); o.detune.value = cents;
        var g = ctx.createGain(); g.gain.value = .18;
        o.connect(g); g.connect(lp);
        o.start(t); o.stop(t + dur + 1.8);
      });
    });
  }

  function bass(t, m, dur, vel) {
    var f = hz(m);
    var o = ctx.createOscillator(); o.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.frequency.value = f * 2;
    var g2 = ctx.createGain(); g2.gain.value = .22;
    var amp = ctx.createGain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(.34 * vel, t + .012);
    amp.gain.setValueAtTime(.28 * vel, t + dur - .03);
    amp.gain.linearRampToValueAtTime(0, t + dur + .04);
    o.connect(amp); o2.connect(g2); g2.connect(amp);
    voice(amp, 0, 0);
    o.start(t); o2.start(t); o.stop(t + dur + .06); o2.stop(t + dur + .06);
  }

  function kick(t, vel) {
    var o = ctx.createOscillator();
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(46, t + .1);
    var amp = ctx.createGain();
    amp.gain.setValueAtTime(.85 * vel, t);
    amp.gain.exponentialRampToValueAtTime(.0001, t + .4);
    o.connect(amp); voice(amp, 0, 0);
    o.start(t); o.stop(t + .42);
  }

  function hiss(t, vel, decay, freq, type, pan, send) {
    var s = ctx.createBufferSource(); s.buffer = noise;
    var f = ctx.createBiquadFilter(); f.type = type || 'highpass'; f.frequency.value = freq || 7000;
    var amp = ctx.createGain();
    amp.gain.setValueAtTime(vel, t);
    amp.gain.exponentialRampToValueAtTime(.0001, t + decay);
    s.connect(f); f.connect(amp); voice(amp, pan || 0, send || 0);
    s.start(t, Math.random() * .5); s.stop(t + decay + .02);
  }

  function bell(t, m) {
    var f = hz(m);
    var car = ctx.createOscillator(); car.frequency.value = f;
    var mod = ctx.createOscillator(); mod.frequency.value = f * 3.5;
    var mg = ctx.createGain();
    mg.gain.setValueAtTime(f * 1.4, t);
    mg.gain.exponentialRampToValueAtTime(1, t + 1.6);
    mod.connect(mg); mg.connect(car.frequency);
    var amp = ctx.createGain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(.035, t + .004);
    amp.gain.exponentialRampToValueAtTime(.0001, t + 2.6);
    car.connect(amp); voice(amp, (Math.random() - .5) * .9, .8);
    car.start(t); mod.start(t); car.stop(t + 2.7); mod.stop(t + 2.7);
  }

  function play(s, t) {
    var barNo = Math.floor(s / 16), st = s % 16;
    var chord = PROG[Math.floor(barNo / 2) % PROG.length];
    var second = barNo % 2 === 1;
    var phrase = barNo % 24;
    var drums = barNo >= 4 && phrase < 20;
    var swing = st % 2 ? STEP * .12 : 0;

    if (!second && st === 0) pad(t, chord.keys, STEP * 32);
    (second ? KEYS_B : KEYS_A).forEach(function (h) {
      if (h[0] !== st) return;
      chord.keys.forEach(function (m, i) { epiano(t + i * .012, m, h[1] * STEP, h[2] * (.85 + Math.random() * .15)); });
    });
    if (barNo >= 2) BASS.forEach(function (b) { if (b[0] === st) bass(t, chord.bass + b[2], b[1] * STEP, b[3]); });
    if (drums && st % 4 === 0) kick(t, st === 0 ? 1 : .88);
    if (barNo >= 4 && st % 4 === 2) hiss(t + swing, .1, .09, 6500, 'highpass', .15, .05);
    if (barNo >= 4 && st % 2 === 1) hiss(t + swing, .028 + Math.random() * .02, .04, 9000, 'highpass', -.3, 0);
    if (drums && (st === 4 || st === 12)) hiss(t, .09, .14, 1500, 'bandpass', 0, .45);
    if (barNo >= 1 && (st === 7 || st === 14) && Math.random() < .2) bell(t, chord.keys[3] + 12);
  }

  function tick() {
    while (next < ctx.currentTime + LOOKAHEAD) { play(step, next); next += STEP; step++; }
  }

  function start() {
    if (!ctx && !build()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (!timer) { next = ctx.currentTime + .08; timer = setInterval(tick, 25); }
    var now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(VOLUME, now + 2.4);
    on = true;
  }

  function stop() {
    if (!ctx) return;
    var now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + .5);
    on = false;
    setTimeout(function () { if (!on && ctx.state === 'running') ctx.suspend(); }, 600);
  }

  document.addEventListener('visibilitychange', function () {
    if (!ctx || !on) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  // a soft card tick for the countdown board, only while the music plays
  function click(level) {
    if (!ctx || !on || !noise) return;
    var t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noise;
    f.type = 'bandpass'; f.frequency.value = 2600 + Math.random() * 600; f.Q.value = 1.4;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.09 * (level || 1), t + .002);
    g.gain.exponentialRampToValueAtTime(.0001, t + .045);
    src.connect(f); f.connect(g); g.connect(bus);
    src.start(t, Math.random() * 2); src.stop(t + .06);
  }

  return { start: start, stop: stop, click: click, playing: function () { return on; } };
})();
