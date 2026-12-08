/* ============================================================
   SpeakSteps — محرّك التطبيق
   - مسار 10 وحدات من A0 لـ A2
   - مايك + مراجعة نطق (سحابي SpeechRecognition أو محلي Web Audio)
   - تقدّم محفوظ على الجهاز (localStorage)
   ============================================================ */
(function () {
  'use strict';

  var UNITS = (window.UNITS || []).concat(window.UNITS2 || []);
  var KEY = 'speaksteps.v2';
  var ST = load();
  var CTX = { unit: null, quiz: null };
  var ROUTE = '';
  function go(r) {
    ROUTE = r || '';
    try { if (location.hash !== '#' + ROUTE) location.hash = ROUTE; } catch (e) {}
    render();
  }

  /* ---------- state ---------- */
  function load() {
    var def = { xp: 0, streak: 0, lastDay: '', mode: 'cloud', rate: 0.9, typing: false, units: {}, words: {}, decks: {}, total: 0, extra: [] };
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!s) return def;
      for (var k in def) if (!(k in s)) s[k] = def[k];
      return s;
    } catch (e) { return def; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  function today() { return new Date().toISOString().slice(0, 10); }
  function touchStreak() {
    var t = today();
    if (ST.lastDay === t) return;
    var y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    ST.streak = ST.lastDay === y ? ST.streak + 1 : 1;
    ST.lastDay = t; save();
  }
  function unitRec(id) { return ST.units[id] || (ST.units[id] = { quiz: 0, seen: 0, shadow: 0 }); }
  function wordRec(w) { return ST.words[w] || (ST.words[w] = { tries: 0, best: 0 }); }
  function addXP(n) { ST.xp += n; save(); renderHUD(); }

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[’']/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function words(s) { return norm(s) ? norm(s).split(' ') : []; }
  function pct(n) { return Math.round(n * 100); }

  /* ---------- speech: text to speech ---------- */
  var voices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = speechSynthesis.getVoices() || [];
    if (!voices.length) setTimeout(loadVoices, 300);
  }
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice() {
    var en = voices.filter(function (v) { return /^en(-|_)?/i.test(v.lang); });
    var pref = en.filter(function (v) { return v.lang.replace('_', '-') === 'en-US'; });
    return (pref[0] || en[0] || null);
  }
  function say(text, rate) {
    if (!('speechSynthesis' in window)) { toast('المتصفح ده مابيدعمش الصوت.'); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
    u.rate = rate || ST.rate || 0.9;
    speechSynthesis.speak(u);
  }
  function speakWord(w) { say(w, 0.85); }

  /* ---------- pronunciation engine ---------- */
  function lcs(a, b) { // longest common subsequence (word level) → matched pairs
    var n = a.length, m = b.length, dp = [], i, j;
    for (i = 0; i <= n; i++) { dp[i] = []; for (j = 0; j <= m; j++) dp[i][j] = 0; }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    // backtrace
    var pairs = []; i = n; j = m;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1]) { pairs.push([i - 1, j - 1]); i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    return pairs.reverse();
  }
  function lev(a, b) {
    var n = a.length, m = b.length, prev = [], cur, i, j;
    for (j = 0; j <= m; j++) prev[j] = j;
    for (i = 1; i <= n; i++) {
      cur = [i];
      for (j = 1; j <= m; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[m];
  }
  var HINTS = [
    { re: /^(p)/, t: 'صوت /p/: اقفل شفايفك واطلق هوا، مش "ب".' },
    { re: /(v)/, t: 'صوت /v/: الشفة تحت تلمس السنان اللي فوق والفايبريشن يبان.' },
    { re: /th/, t: 'صوت /th/: طرف السان بين السنان.' },
    { re: /^(sh)/, t: 'صوت /sh/: زي "ش" عربي بالظبط.' },
    { re: /^(r)/, t: 'صوت /r/: السان بيتلوي من غير ما يلمس سقف الحلق.' },
    { re: /(ee)/, t: 'صوت /i:/ طويل — اسحب الصوت شوية.' },
    { re: /^(w)/, t: 'صوت /w/: الشفايف بتقرب بعض زي "و" بس مش بتقفل.' },
    { re: /(ing)$/, t: 'نهاية -ing: بتطلع /ɪŋ/ من غير جيم مصرية.' }
  ];
  function hintsFor(word) {
    var out = [];
    HINTS.forEach(function (x) { if (x.re.test(word) && out.indexOf(x.t) < 0) out.push(x.t); });
    return out;
  }
  function scoreAttempt(target, heard) {
    var tw = words(target), hw = words(heard);
    var pairs = lcs(tw, hw);
    var matched = {}; pairs.forEach(function (p) { matched[p[0]] = p[1]; });
    var tokens = tw.map(function (w, i) {
      return { w: w, ok: matched[i] !== undefined, heard: matched[i] !== undefined ? hw[matched[i]] : null };
    });
    var used = {}; for (var k in matched) used[matched[k]] = 1;
    var tips = [];
    tokens.forEach(function (t) {
      if (t.ok) return;
      var best = null, bd = 99;
      hw.forEach(function (c, j) {
        if (used[j]) return;
        var d = lev(norm(c), t.w);
        if (d < bd) { bd = d; best = c; }
      });
      if (best && bd <= 2) {
        t.heard = best; used[hw.indexOf(best)] = 1;
        var hs = hintsFor(t.w);
        tips.push('«' + t.w + '» طلعت «' + best + '» — ' + (hs[0] || 'جرّب تنطقها أوضح وتاني ببطء.'));
      } else if (best) {
        tips.push('كلمة «' + t.w + '» مش مسموعة — قولها لوحدها الأول.');
      } else {
        tips.push('كلمة «' + t.w + '» ناقصة من الكلام.');
      }
    });
    var score = tw.length ? pairs.length / tw.length : 0;
    return { score: score, tokens: tokens, tips: tips.slice(0, 4), heard: heard };
  }
  function verdict(s) {
    if (s >= 0.9) return { cls: 'good', label: 'نطق ممتاز · <bdi>' + pct(s) + '%</bdi>', msg: 'واضح جدًا، كمّل كده.' };
    if (s >= 0.7) return { cls: 'mid', label: 'قريب · <bdi>' + pct(s) + '%</bdi>', msg: 'شاطر. عيد تاني وبطّأ شوية.' };
    if (s >= 0.4) return { cls: 'bad', label: 'محتاج تدريب · <bdi>' + pct(s) + '%</bdi>', msg: 'اسمع الجملة الأول وبعدين قولها وراها (شادوينج).' };
    return { cls: 'bad', label: 'حاول تاني · <bdi>' + pct(s) + '%</bdi>', msg: 'قرب من المايك وقول الجملة كاملة وبصوت أوضح.' };
  }

  /* ---------- mic: cloud (SpeechRecognition) ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function cloudListen(onResult, onError, onEnd, interim) {
    if (!SR) { onError('لا-دعم'); return null; }
    var r = new SR();
    r.lang = 'en-US'; r.continuous = false; r.interimResults = !!interim; r.maxAlternatives = 3;
    var done = false, best = '';
    r.onresult = function (ev) {
      var acc = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) acc += ev.results[i][0].transcript + ' ';
      if (interim) onResult(acc.trim(), true);
      if (ev.results[ev.results.length - 1].isFinal) { best = acc.trim(); done = true; onResult(best, false); }
    };
    r.onerror = function (ev) {
      var m = ev.error;
      onError(m === 'not-allowed' || m === 'service-not-allowed' ? 'المايك مقفول — اسمح بالوصول من إعدادات المتصفح.'
        : m === 'no-speech' ? 'ماسمعتش صوت — قرّب من المايك وقول تاني.'
          : m === 'network' ? 'مفيش نت للتحليل السحابي — استخدم «تقييم محلي» من الإعدادات.'
            : 'حصلت مشكلة: ' + m);
    };
    r.onend = function () { onEnd(done); };
    try { r.start(); } catch (e) { onError('المايك مشغول، استنى ثانية.'); }
    return r;
  }
  /* ---------- mic: local (Web Audio, offline) ---------- */
  var AC = null;
  function audioCtx() {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  var MR = {
    start: function (onDone, onError) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        onError('المتصفح مش بيدعم المايك. افتح الصفحة بـ https أو على localhost.'); return;
      }
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
        .then(function (stream) {
          var rec = new MediaRecorder(stream), chunks = [];
          rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
          rec.onstop = function () {
            stream.getTracks().forEach(function (t) { t.stop(); });
            var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
            analyze(blob).then(onDone).catch(function () { onError('مقدرتش أحلل التسجيل.'); });
          };
          rec.start();
          setTimeout(function () { if (rec.state === 'recording') rec.stop(); }, 6000);
          MR.stop = function () { if (rec.state === 'recording') rec.stop(); };
        })
        .catch(function (e) {
          onError(e && e.name === 'NotAllowedError' ? 'المايك مقفول — دوس على أيقونة القفل في العنوان واسمح بالمايك.'
            : 'مش لاقي مايك. اتأكد إنه متوصل.');
        });
    }, stop: null
  };
  function analyze(blob) {
    return blob.arrayBuffer().then(function (buf) {
      return audioCtx().decodeAudioData(buf);
    }).then(function (ab) {
      var d = ab.getChannelData(0), sr = ab.sampleRate, win = Math.floor(sr * 0.02), rms = [], i;
      for (i = 0; i + win < d.length; i += win) {
        var s = 0, j;
        for (j = 0; j < win; j++) s += d[i + j] * d[i + j];
        rms.push(Math.sqrt(s / win));
      }
      var peak = Math.max.apply(null, rms.length ? rms : [0]);
      var thr = peak * 0.22;
      var voiced = rms.filter(function (x) { return x > thr; }).length * 0.02; // seconds of voice
      var bursts = 0, prev = 0;
      rms.forEach(function (x) { var on = x > thr; if (on && !prev) bursts++; prev = on ? 1 : 0; });
      return { dur: ab.duration, peak: peak, voiceSec: voiced, bursts: bursts, blob: blob };
    });
  }

  /* ---------- toasts ---------- */
  function toast(msg, ms) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, ms || 3200);
  }

  /* ---------- HUD ---------- */
  function renderHUD() {
    $('#hud-xp').textContent = ST.xp;
    $('#hud-streak').textContent = ST.streak;
    var doneCount = UNITS.filter(function (u) { return (ST.units[u.id] || {}).quiz >= 6; }).length;
    var p = UNITS.length ? doneCount / UNITS.length : 0;
    $('#hud-bar').style.width = pct(p) + '%';
    $('#hud-prog').textContent = doneCount + '/' + UNITS.length + ' وحدات خلصت';
  }

  /* ---------- public API (for partner.js + inline handlers) ---------- */
  window.SS = {
    say: say, speak: speakWord, scoreAttempt: scoreAttempt, verdict: verdict,
    cloudListen: cloudListen, recordLocal: function (ok, err) { MR.start(ok, err); },
    addXP: function (n) { ST.xp += n; save(); renderHUD(); },
    addCard: function (w, ar, ex) {
      if (!w) return;
      var exists = allWords().some(function (c) { return norm(c.w) === norm(w); });
      if (!exists) {
        ST.extra.push({ w: w, a: ar || '', ex: ex || '', at: Date.now() });
      }
      var r = deckRec(w);
      r.box = 1; r.due = Date.now();
      save();
    },
    mode: function () { return ST.mode; }, norm: norm, typingOn: function () { return !!ST.typing; },
    units: function () { return UNITS; }, go: go, toast: toast
  };

  /* ---------- views ---------- */
  function home() {
    var wrap = h('div', 'view');
    var doneCount = UNITS.filter(function (u) { return (ST.units[u.id] || {}).quiz >= 6; }).length;
    var hero = h('section', 'hero');
    hero.innerHTML =
      '<div class="hero-txt">' +
      '<p class="kicker">رحلة من الصفر</p>' +
      '<h1>اتكلم إنجليزي من أول يوم</h1>' +
      '<p class="lead">10 وحدات قصيرة. كل وحدة: كلمات + قاعدة + استماع + اختبار + <b>مايك يقيّم نطقك كلمة بكلمة</b>.</p>' +
      '<div class="hero-actions">' +
      '<button class="btn primary" id="go-next">' + (doneCount ? 'كمّل من حيث ما وقفت' : 'ابدأ الوحدة الأولى') + '</button>' +
      '<button class="btn ghost" id="go-mic">جرّب المايك دلوقتي</button>' +
      '</div>' +
      '<p class="credit-hero">برمجة وتطوير <b>محمد مختار</b> · <a href="mailto:v0-1@live.com" class="hero-mail">v0-1@live.com</a></p></div>' +
      '<div class="ring-wrap"><svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="52" class="ring-bg"/><circle id="ring-fg" cx="60" cy="60" r="52" class="ring-fg"/></svg>' +
      '<div class="ring-txt"><b>' + pct(UNITS.length ? doneCount / UNITS.length : 0) + '%</b><span>من المنهج</span></div></div>';
    wrap.appendChild(hero);

    var mic = h('section', 'card mic-card');
    mic.innerHTML =
      '<div><h2><span class="dot"></span> مراجعة النطق بالمايك</h2>' +
      '<p>دوس 🎤 واقرا الجملة بصوت واضح. التطبيق يسمعك، يحوّل كلامك لنص، ويقارنه بالجملة الأصلية ويحسب النسبة ويوريك الكلمات الغلط.</p>' +
      '<p class="mini" id="engine-note"></p></div>' +
      '<div class="mic-demo">' +
      '<p class="demo-sent" id="demo-sent">Please say this sentence clearly.</p>' +
      '<div class="row"><button class="btn ghost sm" id="demo-hear">🔊 اسمع</button>' +
      '<button class="btn mic" id="demo-mic">🎤 اتكلم</button></div>' +
      '<div class="feedback" id="demo-fb"></div></div>';
    wrap.appendChild(mic);

    var quick = h('section', 'quick');
    quick.innerHTML =
      '<button class="qcard partner" id="open-partner"><span class="qic">🗣️</span>' +
      '<b>شريك الكلام</b><small>سيناريوهات جاهزة (تعارف · مطعم · مقابلة · آيلتس)</small></button>' +
      '<button class="qcard ai" id="open-ai"><span class="qic">🤖</span>' +
      '<b>شريك AI</b><small>محادثة حرة بالذكاء الاصطناعي + تصحيح كل جملة</small></button>' +
      '<button class="qcard cards" id="open-cards"><span class="qic">🔁</span>' +
      '<b>بطاقات مراجعة</b><small>مراجعة سريعة بنظام التكرار المتباعد — <span id="due-count">0</span> كارت مستحق</small></button>' +
      '<button class="qcard ielts" id="open-ielts"><span class="qic">🎯</span>' +
      '<b>آيلتس سبيكينج</b><small>الأجزاء التلاتة + كروت + عبارات مستوى 7+</small></button>' +
      '<button class="qcard listen" id="open-shadow"><span class="qic">🔊</span>' +
      '<b>اسمع وردّد</b><small>مقاطع كاملة A1 → C1 بسرعة بطيئة وعادية</small></button>';
    wrap.appendChild(quick);

    var list = h('section', 'units');
    list.appendChild(h('h2', null, 'المنهج'));
    UNITS.forEach(function (u, i) {
      var r = ST.units[u.id] || {};
      var done = r.quiz >= 6;
      var c = h('button', 'unit-row' + (done ? ' done' : ''));
      c.innerHTML =
        '<span class="u-idx">' + (done ? '✓' : (i + 1)) + '</span>' +
        '<span class="u-main"><b>' + u.title + '</b><small>' + u.titleEn + ' · ' + u.vocab.length + ' كلمة · ' + u.shadow.length + ' جملة تدريب</small></span>' +
        '<span class="u-meta"><span class="pill lvl">' + u.level + '</span>' +
        (r.quiz ? '<span class="pill q">اختبار ' + r.quiz + '/8</span>' : '') + '</span>';
      c.onclick = function () { go('unit/' + u.id); };
      list.appendChild(c);
    });
    wrap.appendChild(list);

    var rev = h('section', 'card');
    var weak = Object.keys(ST.words).filter(function (w) { return ST.words[w].tries && ST.words[w].best < 80; });
    rev.innerHTML = '<h2>كلمات محتاجة مراجعة</h2>' +
      (weak.length ? '<div class="chips">' + weak.map(function (w) { return '<button class="chip" data-w="' + w.replace(/"/g, '') + '">' + w + '</button>'; }).join('') + '</div>'
        : '<p class="mini">لسه مفيش كلمات متسجلة. أول ما تجرّب المايك، الكلمات اللي محتاجة شغل هتظهر هنا.</p>');
    rev.querySelectorAll('.chip').forEach(function (b) { b.onclick = function () { speakWord(b.getAttribute('data-w')); }; });
    wrap.appendChild(rev);

    wrap.querySelector('#go-next').onclick = function () {
      var next = UNITS.filter(function (u) { return !((ST.units[u.id] || {}).quiz >= 6); })[0] || UNITS[0];
      go('unit/' + next.id);
    };
    wrap.querySelector('#go-mic').onclick = function () {
      UNITS[0].vocab.forEach(function (v) {});
      go('unit/' + UNITS[0].id);
    };
    // demo
    var demo = 'Please say this sentence clearly.';
    wrap.querySelector('#demo-hear').onclick = function () { say(demo); };
    wrap.querySelector('#demo-mic').onclick = function () {
      runMic(wrap.querySelector('#demo-mic'), wrap.querySelector('#demo-fb'), demo, function () {});
    };
    var note = wrap.querySelector('#engine-note');
    note.textContent = engineNote();
    wrap.querySelector('#open-partner').onclick = function () { window.PARTNER.open(); };
    wrap.querySelector('#open-ai').onclick = function () { window.AIP.open(); };
    wrap.querySelector('#open-cards').onclick = function () { go('cards'); };
    wrap.querySelector('#open-ielts').onclick = function () { go('ielts'); };
    wrap.querySelector('#open-shadow').onclick = function () { go('shadow'); };
    var due = dueCount();
    wrap.querySelector('#due-count').textContent = due;
    return wrap;
  }
  function engineNote() {
    if (ST.mode === 'local') return 'التقييم الحالي: محلي في المتصفح (بدون نت) — يقيس وضوح الصوت وجودة الإيقاع، لكن مابيحوّلش الكلام لنص.';
    if (!SR) return 'المتصفح ده مابيدعمش تحويل الكلام لنص. غيّر للتقييم المحلي من الإعدادات، أو افتح بـ Chrome / Edge.';
    return 'التقييم الحالي: تحويل كلامك لنص ومقارنته بالجملة (Chrome / Edge / Safari). الأول مرة المتصفح هيطلب إذن المايك — وافق.';
  }

  function unitView(id) {
    var u = UNITS.filter(function (x) { return x.id === id; })[0];
    if (!u) { go(''); return h('div'); }
    CTX.unit = u;
    var r = unitRec(u.id);
    var wrap = h('div', 'view');

    var head = h('header', 'unit-head');
    head.innerHTML = '<button class="back" id="back">← المنهج</button>' +
      '<div class="u-title"><span class="pill lvl">' + u.level + '</span><h1>' + u.title + '</h1>' +
      '<span class="mini">' + u.titleEn + '</span></div>' +
      '<p class="goal">' + u.goal + '</p>';
    head.querySelector('#back').onclick = function () { go(''); };
    wrap.appendChild(head);

    /* --- 1. vocab --- */
    var v = h('section', 'card');
    v.appendChild(h('h2', null, '١ · كلمات الوحدة — ' + u.vocab.length));
    v.appendChild(h('p', 'mini', 'دوس 🔊 تسمع الكلمة، و 🎤 تجرب تنطقها وتاخد تقييم فوري.'));
    var grid = h('div', 'vocab');
    u.vocab.forEach(function (item) {
      var wr = wordRec(item.w);
      var box = h('div', 'vcard');
      box.innerHTML =
        '<div class="vtop"><b dir="ltr">' + item.w + '</b><span class="ar">' + item.a + '</span></div>' +
        '<p class="ex" dir="ltr">' + item.ex + '</p>' +
        '<div class="row"><button class="ib" title="اسمع">🔊</button><button class="ib" title="اسمع المثال">💬</button>' +
        '<button class="btn mic sm">🎤 نطق</button><span class="badge" data-badge>' + (wr.best ? 'أحسن: ' + wr.best + '%' : '') + '</span></div>' +
        '<div class="feedback small"></div>';
      var fb = box.querySelector('.feedback');
      box.querySelectorAll('.ib')[0].onclick = function () { speakWord(item.w); };
      box.querySelectorAll('.ib')[1].onclick = function () { say(item.ex); };
      box.querySelector('.btn.mic').onclick = function (ev) {
        runMic(ev.currentTarget, fb, item.w, function (res) {
          var wr2 = wordRec(item.w);
          wr2.tries++; wr2.best = Math.max(wr2.best, pct(res.score)); save();
          box.querySelector('[data-badge]').innerHTML = 'أحسن: <bdi>' + wr2.best + '%</bdi>';
          if (pct(res.score) >= 70) addXP(2);
        });
      };
      grid.appendChild(box);
    });
    v.appendChild(grid);
    wrap.appendChild(v);

    /* --- 2. grammar --- */
    var g = h('section', 'card');
    g.innerHTML = '<h2>٢ · قاعدة الوحدة</h2><h3>' + u.grammar.title + '</h3>' +
      '<p class="rule">' + u.grammar.rule + '</p>' +
      '<div class="gb"><div class="good"><span>✓ صح</span><p dir="ltr">' + u.grammar.good + '</p></div>' +
      '<div class="bad"><span>✕ غلط</span><p dir="ltr">' + u.grammar.bad + '</p></div></div>' +
      '<p class="tip">💡 ' + u.grammar.tip + '</p>';
    wrap.appendChild(g);

    /* --- 3. shadow --- */
    var sh = h('section', 'card');
    sh.appendChild(h('h2', null, '٣ · اسمع وردّد (شادوينج)'));
    sh.appendChild(h('p', 'mini', 'اسمع الجملة الأول، وبعدين سجّل نفسك بنفس السرعة. التطبيق يقارن كلامك بالجملة.'));
    u.shadow.forEach(function (sent, i) {
      var row = h('div', 'shadow-row');
      row.innerHTML =
        '<span class="num">' + (i + 1) + '</span>' +
        '<p dir="ltr" class="sent">' + sent + '</p>' +
        '<div class="row"><button class="ib" data-r="0.65" title="بطيء">🐢</button><button class="ib" data-r="1" title="عادي">🔊</button>' +
        '<button class="btn mic sm" data-mic>🎤 سجّل</button></div>' +
        '<div class="feedback small"></div>';
      row.querySelectorAll('.ib').forEach(function (b) {
        b.onclick = function () { say(sent, parseFloat(b.getAttribute('data-r'))); };
      });
      row.querySelector('[data-mic]').onclick = function (ev) {
        runMic(ev.currentTarget, row.querySelector('.feedback'), sent, function (res) {
          if (res.score >= 0.7) { r.shadow = Math.max(r.shadow, sent.length); unitRec(u.id).shadow = r.shadow; addXP(3); save(); }
        });
      };
      sh.appendChild(row);
    });
    wrap.appendChild(sh);

    /* --- 4. quiz --- */
    var q = h('section', 'card');
    q.appendChild(h('h2', null, '٤ · اختبار الوحدة (8 أسئلة)'));
    var qbox = h('div', 'quiz');
    q.appendChild(qbox);
    startQuiz(qbox, u);
    wrap.appendChild(q);

    return wrap;
  }

  function startQuiz(root, u) {
    if (!u.quiz || !u.quiz.length) { root.innerHTML = '<p class="mini">مفيش اختبار في الوحدة دي.</p>'; return; }
    var answers = [];
    var idx = 0;
    function draw() {
      root.innerHTML = '';
      var item = u.quiz[idx];
      var bar = h('div', 'qbar');
      bar.innerHTML = '<span>سؤال ' + (idx + 1) + ' من ' + u.quiz.length + '</span>';
      var prog = h('div', 'qprog'); var fill = h('i'); fill.style.width = ((idx / u.quiz.length) * 100) + '%'; prog.appendChild(fill);
      bottom(bar); root.appendChild(bar); root.appendChild(prog);
      root.appendChild(h('p', 'qtext', item.q));
      var opts = h('div', 'opts');
      item.o.forEach(function (o, i) {
        var b = h('button', 'opt');
        b.innerHTML = '<span class="k">' + 'abc'[i].toUpperCase() + '</span> ' + o;
        b.onclick = function (ev) {
          var ok = i === item.c;
          ev.currentTarget.classList.add(ok ? 'ok' : 'no');
          if (!ok) root.querySelectorAll('.opt')[item.c].classList.add('ok');
          root.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
          answers[idx] = ok;
          addXP(ok ? 3 : 0);
          setTimeout(function () { idx++; if (idx < u.quiz.length) draw(); else finish(); }, 700);
        };
        opts.appendChild(b);
      });
      root.appendChild(opts);
      function bottom(x) { root.appendChild(x); }
    }
    function finish() {
      var correct = answers.filter(Boolean).length;
      var rec = unitRec(u.id);
      rec.quiz = Math.max(rec.quiz, correct);
      save();
      if (correct >= 6) addXP(15);
      root.innerHTML = '';
      var done = correct >= 6;
      var panel = h('div', 'result ' + (done ? 'pass' : 'fail'));
      panel.innerHTML =
        '<h3>' + (done ? 'شاطر! خلّصت الوحدة ✅' : 'قريب — حاول تاني') + '</h3>' +
        '<p class="big">' + correct + ' / ' + u.quiz.length + '</p>' +
        '<p>' + (done ? 'عايز تقفل الوحدة بدرجة أحسن؟' : 'راجع الكلمات والقاعدة فوق، وبعدين عيد الاختبار.') + '</p>' +
        '<div class="row"><button class="btn primary" id="again">إعادة المحاولة</button>' +
        '<button class="btn ghost" id="nextu">' + (nextUnit(u.id) ? 'الوحدة اللي بعدها →' : 'رجوع للمنهج') + '</button></div>';
      root.appendChild(panel);
      root.querySelector('#again').onclick = function () { answers = []; idx = 0; draw(); };
      root.querySelector('#nextu').onclick = function () {
        var n = nextUnit(u.id);
        go(n ? 'unit/' + n.id : '');
      };
      renderHUD();
    }
    draw();
  }
  function nextUnit(id) {
    var i = UNITS.findIndex(function (u) { return u.id === id; });
    return UNITS[i + 1] || null;
  }

  /* ---------- mic run (shared) ---------- */
  var busy = false;
  function runMic(btn, fb, target, onScore) {
    if (!btn.dataset.label) btn.dataset.label = btn.textContent.trim();
    if (busy) { toast('استنى التسجيل ده يخلص.'); return; }
    fb.className = 'feedback' + (fb.classList.contains('small') ? ' small' : '');
    if (ST.mode === 'local') return runLocal(btn, fb, target, onScore);

    if (!SR) {
      fb.innerHTML = '<p class="warn">المتصفح مابيدعمش تحويل الكلام لنص. جرّب Chrome أو Edge، أو غيّر لـ «تقييم محلي» من ⚙️.</p>';
      return;
    }
    busy = true; btn.classList.add('rec'); btn.textContent = '🎙️ بيسمع...';
    fb.innerHTML = '<p class="live">بتكلم...</p>';
    var got = false;
    cloudListen(function (txt, isInterim) {
      if (isInterim) { fb.innerHTML = '<p class="live" dir="ltr">' + txt + '</p>'; return; }
      got = true;
      var res = scoreAttempt(target, txt);
      paintScore(fb, target, res);
      onScore(res);
    }, function (msg) {
      fb.innerHTML = '<p class="warn">' + msg + '</p>';
    }, function (done) {
      busy = false; btn.classList.remove('rec'); btn.textContent = btn.dataset.label || '🎤 سجّل';
      if (!done && !got) {
        fb.innerHTML = (fb.innerHTML.indexOf('warn') > -1 ? fb.innerHTML : '') + '<p class="mini">ماسمعتش كلام — دوس تاني واتكلم على طول.</p>';
      }
    }, true);
  }
  function runLocal(btn, fb, target, onScore) {
    busy = true; btn.classList.add('rec'); btn.textContent = '🎙️ سجّل 6 ثواني...';
    MR_START(function (a) {
      busy = false; btn.classList.remove('rec'); btn.textContent = btn.dataset.label;
      if (a.voiceSec < 0.25) {
        fb.innerHTML = '<p class="warn">ماسمعتش صوت واضح. قرّب من المايك واتكلم بصوت أعلى.</p>';
        return;
      }
      var targetWords = words(target).length;
      var clarity = Math.min(1, a.peak / 0.12);
      var lenFit = Math.min(1, a.voiceSec / Math.max(0.35, targetWords * 0.26));
      var score = 0.55 * Math.min(1, clarity) * 0.4 + 0.45 * lenFit;
      score = Math.max(0.15, Math.min(0.97, score));
      var v = verdict(score);
      fb.innerHTML = '<div class="scorebar"><div class="meter ' + v.cls + '"><b>' + v.label + '</b><span>' + v.msg + '</span></div>' +
        '<ul class="mini"><li>مدة الكلام: <bdi>' + a.voiceSec.toFixed(1) + '</bdi> ثانية</li>' +
        '<li>مقاطع صوتية (تقريبًا كلمات): <bdi>' + a.bursts + '</bdi> — الجملة <bdi>' + targetWords + '</bdi> كلمة</li>' +
        '<li>وضوح الصوت: <bdi>' + pct(clarity) + '%</bdi></li></ul>' +
        '<audio controls src="' + URL.createObjectURL(a.blob) + '"></audio>' +
        '<p class="mini">ده تقييم محلي بدون تحليل كلام؛ للتقييم الدقيق كلمة بكلمة فعّل التقييم السحابي من ⚙️.</p></div>';
      onScore({ score: score, tips: [] });
    }, function (msg) {
      busy = false; btn.classList.remove('rec'); btn.textContent = btn.dataset.label;
      fb.innerHTML = '<p class="warn">' + msg + '</p>';
    });
  }
  function MR_START(ok, err) { MR.start(ok, err); }

  function paintScore(fb, target, res) {
    var v = verdict(res.score);
    var html = '<div class="scorebar"><div class="meter ' + v.cls + '"><b>' + v.label + '</b><span>' + v.msg + '</span></div>';
    html += '<p class="tokens">' + res.tokens.map(function (t) {
      return '<span class="tok ' + (t.ok ? 'ok' : 'no') + '" dir="ltr">' + t.w + '</span>';
    }).join(' ') + '</p>';
    if (res.heard) html += '<p class="mini">سمعتك بتقول: <span dir="ltr">“' + res.heard + '”</span></p>';
    if (res.tips.length) html += '<ul class="tips">' + res.tips.map(function (t) { return '<li>' + t.replace(/\n/g, ' — ') + '</li>'; }).join('') + '</ul>';
    html += '<div class="row"><button class="btn ghost sm" onclick="speakTarget(this)">🔊 اسمعها تاني</button>' +
      '<button class="btn ghost sm" data-retry>🎤 جرّب تاني</button></div></div>';
    fb.innerHTML = html;
    var retry = fb.querySelector('[data-retry]');
    if (retry) retry.onclick = function () { var host = fb.closest('.vcard, .shadow-row') || fb.parentNode; var b = host.querySelector('.btn.mic'); if (b) b.click(); };
    fb._target = target;
  }
  window.speakTarget = function (b) {
    var fb = b.closest('.feedback'); say(fb && fb._target ? fb._target : '');
  };


  /* ============================================================
     بطاقات المراجعة (تكرار متباعد)
     ============================================================ */
  function allWords() {
    var out = [];
    UNITS.forEach(function (u) {
      u.vocab.forEach(function (v) {
        out.push({ w: v.w, a: v.a, ex: v.ex, unit: u.title, level: u.level, id: u.id });
      });
    });
    (ST.extra || []).forEach(function (c) {
      if (!out.some(function (o) { return norm(o.w) === norm(c.w); })) {
        out.push({ w: c.w, a: c.a, ex: c.ex, unit: 'كلمات من الشريك', level: 'AI', id: 'ai' });
      }
    });
    return out;
  }
  function deckRec(w) {
    if (!ST.decks[w]) ST.decks[w] = { box: 1, due: 0, seen: 0, ok: 0, bad: 0 };
    return ST.decks[w];
  }
  function dueList() {
    var now = Date.now();
    return allWords().filter(function (c) { return (ST.decks[c.w] || {}).due === undefined ? true : ST.decks[c.w].due <= now; });
  }
  function dueCount() { return dueList().length; }
  function schedule(w, grade) {
    var r = deckRec(w);
    r.seen++;
    if (grade === 0) { r.bad++; r.box = 1; r.due = Date.now() + 10 * 60 * 1000; }
    else {
      r.ok++;
      r.box = Math.min(6, r.box + (grade === 2 ? 2 : 1));
      var days = grade === 2 ? 3 : 1;
      r.due = Date.now() + days * r.box * 864e5 * 0.6;
    }
    save();
  }

  function cardsView() {
    var wrap = h('div', 'view');
    var head = h('section', 'unit-head');
    head.innerHTML = '<button class="back" id="back">← الرئيسية</button>' +
      '<div class="u-title"><h2 style="margin:0">🔁 بطاقات المراجعة</h2><span class="mini">' + allWords().length + ' كارت من كل الوحدات</span></div>' +
      '<p class="goal">نظام تكرار متباعد: الكارت الصعب بيرجع بسرعة، والسهل بيرجع بعد أيام. راجع 10 بطاقات يوميًا وخلاص.</p>' +
      '<label class="switchrow"><input type="checkbox" id="typing"' + (ST.typing ? ' checked' : '') + '> <span>تمرين الكتابة: يوريك المعنى العربي وتكتب الكلمة الإنجليزية صح</span></label>';
    wrap.appendChild(head);

    var host = h('section', 'card');
    wrap.appendChild(host);

    var queue = [], pos = 0, stats = { ok: 0, bad: 0, typed: 0, typedOk: 0 };

    function start() {
      var due = dueList();
      if (!due.length) { renderDone(); return; }
      queue = shuffle(due).slice(0, 12);
      pos = 0; stats = { ok: 0, bad: 0, typed: 0, typedOk: 0 };
      drawCard();
    }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

    function drawCard() {
      if (pos >= queue.length) { renderDone(); return; }
      var c = queue[pos];
      var r = deckRec(c.w);
      host.innerHTML = '';
      var bar = h('div', 'qbar');
      bar.innerHTML = '<span>كارت <bdi>' + (pos + 1) + '</bdi> من <bdi>' + queue.length + '</bdi></span>' +
        '<span class="pill lvl">' + c.level + '</span>';
      host.appendChild(bar);
      var prog = h('div', 'qprog'); var fill = h('i'); fill.style.width = (pos / queue.length) * 100 + '%'; prog.appendChild(fill); host.appendChild(prog);
      var jump = h('div', 'jumprow');
      jump.innerHTML = '<span class="mini">روح لكارت رقم</span><input id="jump" type="number" min="1" max="' + allWords().length + '" placeholder="1">' +
        '<button class="btn ghost sm" id="jumpgo">روح</button>' +
        '<span class="mini">من ' + allWords().length + ' كارت (ترتيب المنهج)</span>';
      host.appendChild(jump);
      jump.querySelector('#jumpgo').onclick = function () {
        var n = parseInt(jump.querySelector('#jump').value, 10);
        var all = allWords();
        if (!n || n < 1 || n > all.length) { toast('اكتب رقم من 1 لـ ' + all.length); return; }
        var target = all[n - 1];
        var qi = queue.findIndex(function (c) { return c.w === target.w; });
        if (qi > -1) pos = qi;
        else { queue.splice(pos, 0, target); }
        drawCard();
        toast('روحنا لكارت «' + target.w + '» من وحدة ' + target.unit);
      };
      jump.querySelector('#jump').onkeydown = function (e) { if (e.key === 'Enter') jump.querySelector('#jumpgo').click(); };

      if (ST.typing) {
        var box = h('div', 'cwrite');
        box.innerHTML = '<p class="mini">اكتب الكلمة الإنجليزية اللي معناها:</p>' +
          '<p class="cmeaning">' + c.a + '</p>' +
          '<p class="mini">من وحدة: ' + c.unit + '</p>' +
          '<input id="cw" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type the word">' +
          '<div class="row"><button class="btn primary" id="check">تحقق</button>' +
          '<button class="btn ghost" id="show">أرني الإجابة</button>' +
          '<button class="ib" id="hear" title="اسمع">🔊</button></div>' +
          '<div class="fb"></div>';
        host.appendChild(box);
        var inp = box.querySelector('#cw');
        setTimeout(function () { inp.focus(); }, 50);
        box.querySelector('#hear').onclick = function () { speakWord(c.w); };
        function check() {
          var ok = norm(inp.value) === norm(c.w);
          stats.typed++; if (ok) stats.typedOk++;
          box.querySelector('.fb').innerHTML =
            '<div class="meter ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'صح ✔' : 'مش صح') + '</b><span dir="ltr">' + c.w + '</span></div>' +
            '<p class="ex" dir="ltr">' + c.ex + '</p>';
          inp.disabled = true;
          box.querySelector('#check').disabled = true;
          schedule(c.w, ok ? 1 : 0);
          if (ok) { stats.ok++; addXP(2); } else stats.bad++;
          var nx = h('button', 'btn primary', 'الكارت اللي بعده →');
          nx.onclick = function () { pos++; drawCard(); };
          box.appendChild(nx);
          nx.focus();
        }
        box.querySelector('#check').onclick = check;
        inp.onkeydown = function (e) { if (e.key === 'Enter') check(); };
        box.querySelector('#show').onclick = function () { inp.value = c.w; inp.disabled = true; schedule(c.w, 0); stats.bad++; box.querySelector('.fb').innerHTML = '<div class="meter mid"><b>الإجابة:</b><span dir="ltr">' + c.w + '</span></div><p class="ex" dir="ltr">' + c.ex + '</p>'; var nx = h('button', 'btn primary', 'الكارت اللي بعده →'); nx.onclick = function () { pos++; drawCard(); }; box.appendChild(nx); };
        return;
      }

      /* وضع التعرف: كلمة إنجليزية → اقلب → معنى */
      var card = h('div', 'flip');
      card.innerHTML = '<div class="ffront"><p class="cword" dir="ltr">' + c.w + '</p>' +
        '<div class="row" style="justify-content:center"><button class="ib" id="hear">🔊</button>' +
        '<button class="btn mic sm" id="try">🎤 نطقها</button></div>' +
        '<div class="fb small"></div>' +
        '<button class="btn ghost" id="flip">اقلب الكارت ⇄</button></div>' +
        '<div class="fback" hidden><p class="cmeaning">' + c.a + '</p><p class="ex" dir="ltr">' + c.ex + '</p>' +
        '<p class="mini">من وحدة: ' + c.unit + '</p>' +
        '<div class="row grade"><button class="btn ghost sm" data-g="0">صعبة</button>' +
        '<button class="btn primary sm" data-g="1">كويسة</button>' +
        '<button class="btn ghost sm" data-g="2">سهلة</button></div></div>';
      host.appendChild(card);
      card.querySelector('#hear').onclick = function () { speakWord(c.w); };
      card.querySelector('#try').onclick = function (ev) {
        runMic(ev.currentTarget, card.querySelector('.fb'), c.w, function (res) {
          var wr = wordRec(c.w); wr.tries++; wr.best = Math.max(wr.best, pct(res.score)); save();
        });
      };
      card.querySelector('#flip').onclick = function () {
        card.querySelector('.ffront').hidden = true;
        card.querySelector('.fback').hidden = false;
      };
      card.querySelectorAll('[data-g]').forEach(function (b) {
        b.onclick = function () {
          var g = +b.getAttribute('data-g');
          schedule(c.w, g);
          if (g === 0) stats.bad++; else { stats.ok++; addXP(1); }
          pos++; drawCard();
        };
      });
    }

    function renderDone() {
      var due = dueCount();
      host.innerHTML = '';
      var p = h('div', 'result pass');
      p.innerHTML = '<h3>خلصت الجلسة 👏</h3>' +
        '<p class="big"><bdi>' + stats.ok + ' / ' + (stats.ok + stats.bad) + '</bdi></p>' +
        (ST.typing && stats.typed ? '<p class="mini">الكتابة: <bdi>' + stats.typedOk + ' / ' + stats.typed + '</bdi> صح</p>' : '') +
        '<p class="mini">فاضل <bdi>' + due + '</bdi> كارت مستحق دلوقتي · إجمالي <bdi>' + allWords().length + '</bdi> كارت</p>' +
        '<div class="row"><button class="btn primary" id="more">جلسة تانية</button>' +
        '<button class="btn ghost" id="home">الرئيسية</button></div>';
      host.appendChild(p);
      p.querySelector('#more').onclick = function () { if (dueList().length) start(); else { toast('مفيش كروت مستحقة — ارجع بعدين أو زوّد كروت جديدة.'); } };
      p.querySelector('#home').onclick = function () { go(''); };
    }

    head.querySelector('#back').onclick = function () { go(''); };
    head.querySelector('#typing').onchange = function (e) { ST.typing = e.target.checked; save(); toast(ST.typing ? 'تمرين الكتابة اتفعّل.' : 'رجعنا لوضع التعرف.'); start(); };
    start();

    /* كروت إضافية من كل الوحدات لو مفيش مستحق */
    var legend = h('section', 'card');
    legend.innerHTML = '<h2>إزاي بيشتغل؟</h2><ul class="mini" style="padding-inline-start:18px;display:grid;gap:6px">' +
      '<li><b>صعبة</b> → الكارت يرجع بعد 10 دقايق.</li>' +
      '<li><b>كويسة</b> → يرجع بعد يوم وبيزيد كل مرة تنجح فيها.</li>' +
      '<li><b>سهلة</b> → يرجع بعد ~3 أيام × عدد مرات النجاح.</li>' +
      '<li>كل الكلمات اللي في الوحدات بتدخل الكروت أوتوماتيك — أول ما تضيف وحدة جديدة في <code>units.js</code> هتلاقي كروتها.</li>' +
      '<li>بونص: فعّل «تمرين الكتابة» وهتكتب الكلمة من المعنى — أحسن حاجة للإملاء.</li></ul>';
    wrap.appendChild(legend);
    return wrap;
  }


  /* ============================================================
     آيلتس سبيكينج
     ============================================================ */
  function ieltsView() {
    var D = window.IELTS || { parts: [] };
    var wrap = h('div', 'view');
    var head = h('section', 'unit-head');
    head.innerHTML = '<button class="back" id="back">← الرئيسية</button>' +
      '<div class="u-title"><h2 style="margin:0">🎯 آيلتس سبيكينج</h2><span class="pill lvl">Band 6–7+</span></div>' +
      '<p class="goal">' + (D.intro || '') + '</p>';
    head.querySelector('#back').onclick = function () { go(''); };
    wrap.appendChild(head);

    (D.parts || []).forEach(function (part) {
      var card = h('section', 'card');
      card.appendChild(h('h2', null, part.title));
      card.appendChild(h('p', 'mini', part.en + ' · ' + part.time + ' — ' + part.tip));
      (part.cue || []).forEach(function (cue, i) {
        var box = h('div', 'cue');
        box.innerHTML = '<h3>' + (i + 1) + '. <span dir="ltr">' + cue.title + '</span></h3>' +
          '<ul class="mini bullets">' + cue.bullets.map(function (b) { return '<li dir="ltr">' + b + '</li>'; }).join('') + '</ul>' +
          '<p class="mini"><b>خطة الكلام:</b> ' + cue.plan + '</p>' +
          '<details><summary>نموذج إجابة كامل (2 دقيقة)</summary><p class="sample" dir="ltr">' + cue.sample + '</p></details>' +
          '<div class="row"><button class="btn ghost sm" data-hear>🔊 اسمع النموذج</button>' +
          '<button class="btn mic sm" data-mic>🎤 اتكلم عن الكارت</button></div>' +
          '<div class="feedback small"></div>';
        box.querySelector('[data-hear]').onclick = function () { say(cue.sample, 0.95); };
        box.querySelector('[data-mic]').onclick = function (ev) {
          runMic(ev.currentTarget, box.querySelector('.feedback'), cue.sample, function (res) {
            if (res.score >= 0.7) addXP(8);
          });
        };
        card.appendChild(box);
      });
      (part.questions || []).forEach(function (q) {
        var row = h('div', 'qrow');
        row.innerHTML = '<p class="qq" dir="ltr">' + q.q + '</p>' +
          '<p class="mini">💡 ' + q.steps + '</p>' +
          '<div class="row"><button class="btn ghost sm" data-hear>🔊 اسمع نموذج إجابة</button>' +
          '<button class="btn mic sm" data-mic>🎤 جاوب</button></div>' +
          '<div class="feedback small"></div>';
        row.querySelector('[data-hear]').onclick = function () { say(q.ex, 0.95); };
        row.querySelector('[data-mic]').onclick = function (ev) {
          runMic(ev.currentTarget, row.querySelector('.feedback'), q.ex, function (res) {
            if (res.score >= 0.7) addXP(6);
          });
        };
        card.appendChild(row);
      });
      wrap.appendChild(card);
    });

    var tips = h('section', 'card');
    tips.innerHTML = '<h2>عبارات مستوى 7+</h2><ul class="mini bullets">' +
      (D.band7 || []).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<h3 style="margin-top:12px">تجنّب</h3><ul class="mini bullets">' +
      (D.toAvoid || []).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" id="with-partner">🗣️ جرّب الجزء التالت مع شريك الكلام</button></div>';
    tips.querySelector('#with-partner').onclick = function () { window.PARTNER.open(); };
    wrap.appendChild(tips);
    return wrap;
  }

  /* ============================================================
     اسمع وردّد (مقاطع كاملة)
     ============================================================ */
  function shadowView() {
    var D = window.SHADOW || [];
    var wrap = h('div', 'view');
    var head = h('section', 'unit-head');
    head.innerHTML = '<button class="back" id="back">← الرئيسية</button>' +
      '<div class="u-title"><h2 style="margin:0">🔊 اسمع وردّد</h2><span class="mini">' + D.length + ' مقطع · A1 → C1</span></div>' +
      '<p class="goal">اسمع المقطع كامل الأول بسرعة عادية. بعدين شغّله سطر سطر، وبعد كل سطر سجّل نفسك بنفس السرعة. الشادوينج = أحسن تمرين للنطق والإيقاع.</p>';
    head.querySelector('#back').onclick = function () { go(''); };
    wrap.appendChild(head);

    D.forEach(function (s, si) {
      var card = h('section', 'card');
      card.innerHTML = '<div class="u-title"><span class="pill lvl">' + s.level + '</span><h3 style="margin:0">' + s.title + '</h3>' +
        '<span class="mini">' + s.titleEn + '</span></div>' +
        '<div class="row" style="margin:8px 0 12px"><button class="btn ghost sm" data-all="0.65">🐢 المقطع كله (بطيء)</button>' +
        '<button class="btn ghost sm" data-all="1">🔊 المقطع كله (عادي)</button></div><div class="slines"></div>';
      var lines = card.querySelector('.slines');
      s.lines.forEach(function (sent, i) {
        var row = h('div', 'shadow-row');
        row.innerHTML = '<span class="num">' + (i + 1) + '</span><p dir="ltr" class="sent">' + sent + '</p>' +
          '<div class="row"><button class="ib" data-r="0.65" title="بطيء">🐢</button><button class="ib" data-r="1" title="عادي">🔊</button>' +
          '<button class="btn mic sm" data-mic>🎤 ردد</button></div><div class="feedback small"></div>';
        row.querySelectorAll('[data-r]').forEach(function (b) {
          b.onclick = function () { say(sent, parseFloat(b.getAttribute('data-r'))); };
        });
        row.querySelector('[data-mic]').onclick = function (ev) {
          runMic(ev.currentTarget, row.querySelector('.feedback'), sent, function (res) { if (res.score >= 0.7) addXP(3); });
        };
        lines.appendChild(row);
      });
      card.querySelectorAll('[data-all]').forEach(function (b) {
        b.onclick = function () { say(s.lines.join(' '), parseFloat(b.getAttribute('data-all'))); };
      });
      wrap.appendChild(card);
    });
    return wrap;
  }

  /* ---------- settings ---------- */
  function settingsModal() {
    var m = $('#modal');
    m.innerHTML =
      '<div class="sheet">' +
      '<h2>الإعدادات</h2>' +
      '<label class="lbl">طريقة تقييم النطق</label>' +
      '<div class="seg" id="seg-mode">' +
      '<button data-m="cloud" class="' + (ST.mode === 'cloud' ? 'on' : '') + '">سحابي (دقيق)</button>' +
      '<button data-m="local" class="' + (ST.mode === 'local' ? 'on' : '') + '">محلي (بدون نت)</button>' +
      '</div>' +
      '<p class="mini">السحابي بيحوّل كلامك لنص ويقارن كلمة بكلمة ويحسب النسبة. المحلي بيشتغل أوفلاين ويقيس وضوح الصوت والإيقاع بس (بياناتك مابتطلعش من جهازك).</p>' +
      '<label class="lbl">سرعة الصوت في الاستماع</label>' +
      '<input type="range" id="rate" min="0.5" max="1.2" step="0.1" value="' + ST.rate + '">' +
      '<p class="mini">السرعة الحالية: <b id="ratev">' + ST.rate + '</b></p>' +
      '<div class="row" style="justify-content:space-between">' +
      '<button class="btn ghost" id="reset">مسح التقدم</button>' +
      '<button class="btn primary" id="close">تمام</button></div>' +
      '<p class="mini">التقدم متسجل على جهازك بس (XP: ' + ST.xp + ' · Streak: ' + ST.streak + ' يوم).</p>' +
      '</div>';
    m.classList.add('open');
    m.querySelectorAll('#seg-mode button').forEach(function (b) {
      b.onclick = function () {
        ST.mode = b.getAttribute('data-m'); save();
        m.querySelectorAll('#seg-mode button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); render();
      };
    });
    var rate = m.querySelector('#rate');
    rate.oninput = function () { ST.rate = parseFloat(rate.value); m.querySelector('#ratev').textContent = ST.rate; save(); };
    m.querySelector('#reset').onclick = function () {
      if (confirm('متأكد إنك عايز تمسح كل التقدم؟')) {
        try { localStorage.removeItem(KEY); } catch (e) {}
        ST = load(); m.classList.remove('open'); render();
      }
    };
    m.querySelector('#close').onclick = function () { m.classList.remove('open'); };
    m.onclick = function (e) { if (e.target === m) m.classList.remove('open'); };
  }

  /* ---------- router ---------- */
  function render() {
    var hash = ROUTE;
    try { var hh = (location.hash || '').replace(/^#\/?/, ''); if (hh) hash = hh; } catch (e) {}
    ROUTE = hash;
    var app = $('#app');
    app.innerHTML = '';
    if (hash.indexOf('unit/') === 0) app.appendChild(unitView(hash.split('/')[1]));
    else if (hash === 'cards') app.appendChild(cardsView());
    else if (hash === 'ielts') app.appendChild(ieltsView());
    else if (hash === 'shadow') app.appendChild(shadowView());
    else app.appendChild(home());
    renderHUD();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  window.addEventListener('hashchange', function () { ROUTE = ''; render(); });

  document.addEventListener('DOMContentLoaded', function () {
    touchStreak();
    var yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();
    render();
    $('#btn-settings').onclick = settingsModal;
    $('#brand').onclick = function () { go(''); };
  });
})();
