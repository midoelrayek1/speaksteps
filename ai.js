/* ============================================================
   SpeakSteps — شريك الكلام بالذكاء الاصطناعي
   محادثة حرة: بيسألك، بيسمعك، بيرد بصوت، ويصحّح جملتك فورًا.
   المفتاح بيتحفظ على جهازك بس (localStorage) ومابيتبعتش لأي حد
   غير مزوّد الخدمة اللي إنت اخترته.
   ============================================================ */
window.AIP = (function () {
  'use strict';

  var KEY = 'speaksteps.ai.v1';
  var MKEY = 'speaksteps.ai.msgs';
  var CFG = load();
  var el = null, msgs = [], busy = false, sysLevel = 'B1', sysTopic = 'free talk', turns = 0;

  var PROVIDERS = {
    openai: { name: 'OpenAI', model: 'gpt-4o-mini', base: 'https://api.openai.com/v1', keysPage: 'https://platform.openai.com/api-keys', hint: 'sk-...', kind: 'openai' },
    groq: { name: 'Groq (سريع ومجاني تقريبًا)', model: 'llama-3.3-70b-versatile', base: 'https://api.groq.com/openai/v1', keysPage: 'https://console.groq.com/keys', hint: 'gsk_...', kind: 'openai' },
    gemini: { name: 'Google Gemini', model: 'gemini-2.0-flash', base: 'https://generativelanguage.googleapis.com/v1beta', keysPage: 'https://aistudio.google.com/apikey', hint: 'AIza...', kind: 'gemini' },
    openrouter: { name: 'OpenRouter', model: 'meta-llama/llama-3.3-70b-instruct:free', base: 'https://openrouter.ai/api/v1', keysPage: 'https://openrouter.ai/keys', hint: 'sk-or-...', kind: 'openai' },
    custom: { name: 'سيرفر خاص / Proxy', model: '', base: 'http://localhost:8787/v1', keysPage: '', hint: 'أي مفتاح', kind: 'openai' }
  };

  function load() {
    try { return Object.assign({ provider: 'groq', key: '', model: '', level: 'B1', topic: 'free talk' }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { return { provider: 'groq', key: '', model: '', level: 'B1', topic: 'free talk' }; }
  }
  function saveCfg() { try { localStorage.setItem(KEY, JSON.stringify(CFG)); } catch (e) {} }
  function $ (s, r) { return (r || el || document).querySelector(s); }

  var TOPICS = [
    { id: 'free talk', ar: 'كلام حر' },
    { id: 'daily life and routines', ar: 'الحياة اليومية' },
    { id: 'travel and holidays', ar: 'السفر' },
    { id: 'work and job interviews', ar: 'الشغل والمقابلات' },
    { id: 'technology and social media', ar: 'التكنولوجيا' },
    { id: 'IELTS speaking practice', ar: 'آيلتس سبيكينج' },
    { id: 'food and restaurants', ar: 'الأكل والمطاعم' },
    { id: 'education and learning', ar: 'التعليم' }
  ];

  /* ---------------- UI ---------------- */
  function build() {
    el = document.createElement('div');
    el.className = 'pmodal ai';
    el.innerHTML =
      '<div class="psheet">' +
      '<header class="phead"><div class="pavatar">🤖</div>' +
      '<div class="pinfo"><b>شريك AI</b><small id="ai-role">محادثة حرة · بذكاء اصطناعي</small></div>' +
      '<button class="iconbtn" id="ai-cog" title="الإعدادات">⚙️</button>' +
      '<button class="iconbtn" id="ai-close" aria-label="اقفل">✕</button></header>' +
      '<div class="aibar" id="aibar"></div>' +
      '<div class="pchat" id="ai-chat"></div>' +
      '<div class="pmini" id="ai-note"></div>' +
      '<footer class="pfoot">' +
      '<button class="btn ghost sm" id="ai-ex">📄 نموذج رد</button>' +
      '<button class="btn ghost sm" id="ai-sum">📊 ملخص الجلسة</button>' +
      '<button class="btn ghost sm" id="ai-reset">↺ جلسة جديدة</button>' +
      '<button class="btn mic" id="ai-mic">🎤 اتكلم</button>' +
      '</footer>' +
      '<form class="aiinput" id="ai-form"><input id="ai-text" dir="ltr" autocomplete="off" placeholder="أو اكتب هنا بالإنجليزي... (Enter يرسل)">' +
      '<button class="btn primary sm" type="submit">إرسال</button></form>' +
      '</div>';
    document.body.appendChild(el);
    $('#ai-close', el).onclick = close;
    el.onclick = function (e) { if (e.target === el) close(); };
    $('#ai-cog', el).onclick = showSetup;
    $('#ai-mic', el).onclick = micTurn;
    $('#ai-ex', el).onclick = exampleTurn;
    $('#ai-sum', el).onclick = summary;
    $('#ai-reset', el).onclick = function () { msgs = []; turns = 0; saveMsgs(); renderChat(); bubble('جلسة جديدة. إحنا هنبدأ من الأول — قولي إيه أخبارك النهاردة؟', 'bot'); speak('New session. How are you today?'); };
    $('#ai-form', el).onsubmit = function (e) {
      e.preventDefault();
      var t = $('#ai-text', el).value.trim();
      if (!t) return;
      $('#ai-text', el).value = '';
      userTurn(t);
    };
    return el;
  }

  function showSetup() {
    var p = PROVIDERS[CFG.provider] || PROVIDERS.groq;
    var box = $('#aibar', el);
    box.className = 'aibar setup';
    box.innerHTML =
      '<div class="aigrid">' +
      '<label class="lbl">المزوّد</label>' +
      '<select id="ai-prov">' + Object.keys(PROVIDERS).map(function (k) {
        return '<option value="' + k + '"' + (k === CFG.provider ? ' selected' : '') + '>' + PROVIDERS[k].name + '</option>';
      }).join('') + '</select>' +
      '<label class="lbl">مفتاح الـ API</label>' +
      '<input id="ai-key" type="password" dir="ltr" placeholder="' + p.hint + '" value="' + (CFG.key ? CFG.key : '') + '" autocomplete="off">' +
      '<label class="lbl">الموديل</label>' +
      '<input id="ai-model" dir="ltr" placeholder="' + p.model + '" value="' + (CFG.model || '') + '">' +
      '<label class="lbl">العنوان (Base URL)</label>' +
      '<input id="ai-base" dir="ltr" value="' + (CFG.base || p.base) + '">' +
      '<div class="row" style="grid-column:1/-1;justify-content:space-between">' +
      '<span class="mini">' + (p.keysPage ? 'هات مفتاح من <a href="' + p.keysPage + '" target="_blank" rel="noopener">' + p.keysPage.replace(/^https:\/\//, '') + '</a>' : '') + '</span>' +
      '<span class="row"><button class="btn ghost sm" id="ai-cancel">إلغاء</button>' +
      '<button class="btn ghost sm" id="ai-test">اختبار الاتصال</button>' +
      '<button class="btn primary sm" id="ai-save">حفظ وابدأ</button></span>' +
      '</div></div>' +
      '<p class="mini">🔒 المفتاح بيتحفظ على جهازك بس. لو هتنشر التطبيق للناس، استخدم الـ proxy اللي في <code>ai-proxy.js</code> وماتحطش مفتاحك في المتصفح.</p>';
    $('#ai-prov', box).onchange = function () {
      var k = this.value;
      $('#ai-key', box).placeholder = PROVIDERS[k].hint;
      $('#ai-model', box).placeholder = PROVIDERS[k].model;
      $('#ai-base', box).value = PROVIDERS[k].base;
    };
    $('#ai-cancel', box).onclick = function () { renderChat(); };
    $('#ai-test', box).onclick = function () {
      var bt = this;
      CFG.provider = $('#ai-prov', box).value;
      CFG.key = $('#ai-key', box).value.trim();
      CFG.model = $('#ai-model', box).value.trim();
      CFG.base = $('#ai-base', box).value.trim() || PROVIDERS[CFG.provider].base;
      if (!CFG.key) { toast('حط المفتاح الأول.'); return; }
      var old = msgs; msgs = [{ role: 'user', content: 'Say OK' }];
      bt.disabled = true; bt.textContent = 'بختبر...';
      callAI('Reply with exactly: OK').then(function () {
        bt.textContent = '✔ شغال'; toast('الاتصال تمام — اضغط «حفظ وابدأ».');
      }).catch(function (e) {
        bt.disabled = false; bt.textContent = 'اختبار الاتصال';
        toast(e.message || 'فشل الاختبار', 6000);
      }).then(function () { msgs = old; });
    };
    $('#ai-save', box).onclick = function () {
      CFG.provider = $('#ai-prov', box).value;
      CFG.key = $('#ai-key', box).value.trim();
      CFG.model = $('#ai-model', box).value.trim();
      CFG.base = $('#ai-base', box).value.trim() || PROVIDERS[CFG.provider].base;
      saveCfg();
      if (!CFG.key) { toast('محتاج مفتاح عشان الشريك يشتغل.'); return; }
      renderChat();
      startSession();
    };
    $('#ai-chat', el).innerHTML = '';
    $('#ai-note', el).textContent = 'اختار المزوّد وحط المفتاح مرة واحدة — هيتحفظ على جهازك.';
  }

  function renderChat() {
    var box = $('#aibar', el);
    box.className = 'aibar';
    box.innerHTML =
      '<div class="row">' +
      '<select id="ai-level" title="مستواك">' + ['A1', 'A2', 'B1', 'B2', 'C1'].map(function (l) {
        return '<option' + (l === CFG.level ? ' selected' : '') + '>' + l + '</option>';
      }).join('') + '</select>' +
      '<select id="ai-topic" title="الموضوع">' + TOPICS.map(function (t) {
        return '<option value="' + t.id + '"' + (t.id === CFG.topic ? ' selected' : '') + '>' + t.ar + '</option>';
      }).join('') + '</select>' +
      '<span class="pill lvl" id="ai-engine">' + (PROVIDERS[CFG.provider] ? PROVIDERS[CFG.provider].name : '') + '</span>' +
      '<span class="mini" id="ai-turns">0 دور</span>' +
      '</div>';
    $('#ai-level', box).onchange = function () { CFG.level = this.value; saveCfg(); restartHint(); };
    $('#ai-topic', box).onchange = function () { CFG.topic = this.value; saveCfg(); restartHint(); };
    $('#ai-note', el).textContent = window.SS.mode() === 'local'
      ? 'وضع محلي: الشريك بيرد عليك، والمايك بيقيس وضوح صوتك بس. غيّر للتقييم السحابي عشان يتعرف على كلامك.'
      : 'دوس 🎤 واتكلم، أو اكتب. الشريك هيصحّح جملتك ويقترح صياغة أحسن.';
  }
  function restartHint() { bubble('اخترت مستوى ' + CFG.level + ' وموضوع «' + CFG.topic + '». قولي حاجة وخلينا نبدأ.', 'bot'); }

  function speak(t) { window.SS.say(t, 0.95); }

  function bubble(html, who) {
    var chat = $('#ai-chat', el);
    var row = document.createElement('div');
    row.className = 'prow ' + who;
    row.innerHTML = (who === 'bot' ? '<span class="pav">🤖</span>' : '') + '<div class="pbub">' + html + '</div>';
    chat.appendChild(row);
    chat.scrollTop = chat.scrollHeight;
    return row;
  }

  function typing(on) {
    var t = $('#ai-typing', el);
    if (on && !t) {
      var chat = $('#ai-chat', el);
      var row = document.createElement('div');
      row.className = 'prow bot'; row.id = 'ai-typing';
      row.innerHTML = '<span class="pav">🤖</span><div class="pbub typing"><i></i><i></i><i></i></div>';
      chat.appendChild(row); chat.scrollTop = chat.scrollHeight;
    } else if (!on && t) t.remove();
  }

  /* ---------------- AI call ---------------- */
  function saveMsgs() { try { localStorage.setItem(MKEY, JSON.stringify(msgs.slice(-40))); } catch (e) {} }
  function loadMsgs() { try { var m = JSON.parse(localStorage.getItem(MKEY) || '[]'); return Array.isArray(m) ? m : []; } catch (e) { return []; } }

  function model() { return CFG.model || (PROVIDERS[CFG.provider] || {}).model || 'gpt-4o-mini'; }
  function base() { return (CFG.base || (PROVIDERS[CFG.provider] || {}).base || '').replace(/\/$/, ''); }

  function systemPrompt() {
    return 'You are "Nour", a warm, patient English speaking partner for an Egyptian learner whose CEFR level is ' + CFG.level + '. ' +
      'Topic of this session: ' + CFG.topic + '. ' +
      'Rules: (1) Reply in simple natural English adapted to ' + CFG.level + '. (2) Keep the reply to 1-3 short sentences and ALWAYS end with exactly one question. ' +
      '(3) Never switch to Arabic in "reply". (4) Correct the learner\'s LAST message: give the fixed sentence and a short reason in Egyptian Arabic. ' +
      '(5) If the learner\'s sentence is already fine, set correction to null. ' +
      '(6) Also give a more natural version of what they said ("better"). ' +
      '(7) Pick up to 2 useful English words/phrases from YOUR reply and give their Arabic meaning. ' +
      'Return ONLY minified JSON, no markdown: {"reply":"...","correction":{"original":"...","fixed":"...","why":"..."}|null,"better":"...","words":[{"w":"...","ar":"..."}]}';
  }
  function summaryPrompt() {
    return 'You are an English teacher. Read this conversation with an Egyptian learner (level ' + CFG.level + '). ' +
      'Write a short session report in EGYPTIAN ARABIC (3-5 short lines, no markdown): what they did well, 3 recurring mistakes with the fix, and 4 words to review. Keep it concrete and encouraging.';
  }

  function callAI(extraSystem) {
    var p = PROVIDERS[CFG.provider] || PROVIDERS.openai;
    var url, body, headers = { 'Content-Type': 'application/json' };

    if (p.kind === 'gemini') {
      url = base() + '/models/' + model() + ':generateContent?key=' + encodeURIComponent(CFG.key);
      body = {
        systemInstruction: { parts: [{ text: extraSystem || systemPrompt() }] },
        contents: msgs.map(function (m) { return { role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }; }),
        generationConfig: { temperature: 0.8, maxOutputTokens: 600, responseMimeType: 'application/json' }
      };
    } else {
      url = base() + '/chat/completions';
      headers['Authorization'] = 'Bearer ' + CFG.key;
      if (CFG.provider === 'openrouter') { headers['HTTP-Referer'] = location.origin || 'https://localhost'; headers['X-Title'] = 'SpeakSteps'; }
      body = {
        model: model(), temperature: 0.8, max_tokens: 600,
        messages: [{ role: 'system', content: extraSystem || systemPrompt() }].concat(msgs),
        response_format: { type: 'json_object' }
      };
      if (CFG.provider === 'custom' || CFG.provider === 'groq' || CFG.provider === 'openrouter') delete body.response_format;
    }

    return fetch(url, { method: 'POST', headers: headers, body: JSON.stringify(body) })
      .then(function (r) {
        if (!r.ok) return r.text().then(function (t) {
          var msg = 'خطأ ' + r.status;
          if (r.status === 401 || r.status === 403) msg = 'المفتاح غلط أو منتهي — دوس ⚙️ وحط مفتاح صح.';
          else if (r.status === 429) msg = 'وصلت للحد المسموح مؤقتًا (rate limit). استنى شوية وجرب.';
          else if (r.status === 404) msg = 'الموديل مش موجود عند المزوّد ده — غيّره من ⚙️.';
          else if (t) msg += ' — ' + t.slice(0, 140);
          throw new Error(msg);
        });
        return r.json();
      })
      .then(function (j) {
        var text = '';
        if (p.kind === 'gemini') {
          text = (((j.candidates || [])[0] || {}).content || {}).parts ? j.candidates[0].content.parts.map(function (x) { return x.text; }).join('') : '';
        } else {
          text = ((((j.choices || [])[0] || {}).message) || {}).content || '';
        }
        if (!text) throw new Error('رد فاضي من الموديل — جرّب موديل تاني من ⚙️.');
        return text;
      });
  }

  function parseJSON(text) {
    var s = String(text).trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim();
    var a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a > -1 && b > a) s = s.slice(a, b + 1);
    try { return JSON.parse(s); } catch (e) { return { reply: String(text).trim(), correction: null, better: '', words: [] }; }
  }

  /* ---------------- turns ---------------- */
  function startSession() {
    msgs = []; turns = 0; saveMsgs(); renderChat();
    var opener = {
      reply: 'Hi! I’m Nour, your English partner. We’re going to talk about ' + CFG.topic + '. How are you today?',
      correction: null, better: '', words: []
    };
    msgs.push({ role: 'assistant', content: opener.reply });
    saveMsgs();
    paintReply(opener, true);
  }

  function userTurn(txt, res) {
    if (busy) return;
    busy = true;
    bubble(txt, 'me');
    msgs.push({ role: 'user', content: txt });
    turns++; saveMsgs();
    var tn = $('#ai-turns', el); if (tn) tn.textContent = turns + ' دور';
    typing(true);
    $('#ai-mic', el).disabled = true;

    callAI().then(function (raw) {
      typing(false);
      busy = false; $('#ai-mic', el).disabled = false;
      var obj = parseJSON(raw);
      var reply = obj.reply || '...';
      msgs.push({ role: 'assistant', content: reply });
      saveMsgs();
      paintReply(obj);
      speak(reply);
    }).catch(function (err) {
      typing(false);
      busy = false; $('#ai-mic', el).disabled = false;
      bubble('<span class="pwarn">' + (err && err.message ? err.message : 'مشكلة في الاتصال') + '</span><br>' +
        '<span class="mini">اتأكد إن النت شغال والمفتاح صح. لو المزوّد رافض طلبات المتصفح (CORS)، شغّل <code>node ai-proxy.js</code> واستخدم «سيرفر خاص».</span>', 'bot');
    });
  }

  function paintReply(obj, isOpener) {
    var html = '<div dir="ltr">' + obj.reply + '</div>';
    html += '<button class="ib play" data-play title="اسمع">🔊</button>';
    bubble(html, 'bot');
    var chat = $('#ai-chat', el);
    chat.querySelectorAll('[data-play]').forEach(function (b) {
      if (b._wired) return; b._wired = 1;
      b.onclick = function () { speak(b.parentNode.parentNode.querySelector('div').textContent); };
    });
    if (obj.correction && !isOpener) {
      var c = obj.correction;
      bubble('<div class="corr"><div class="corr-line"><span class="wrong" dir="ltr">' + c.original + '</span>' +
        '<span class="arrow">→</span><span class="right" dir="ltr">' + c.fixed + '</span></div>' +
        (c.why ? '<p class="mini">' + c.why + '</p>' : '') + '</div>', 'bot');
    } else if (!isOpener) {
      bubble('<div class="corr ok"><b>✔ جملتك سليمة</b></div>', 'bot');
    }
    if (obj.better && !isOpener) bubble('<div class="corr"><b>صياغة أحسن:</b> <span dir="ltr">' + obj.better + '</span></div>', 'bot');
    if (obj.words && obj.words.length) {
      bubble('<div class="wchips"><b>كلمات من الرد:</b> ' + obj.words.map(function (w, i) {
        return '<span class="wc" data-i="' + i + '"><b dir="ltr">' + w.w + '</b> ' + w.ar + '</span>';
      }).join('') + '</div><button class="btn ghost sm" id="ai-addall">➕ ضيفهم لبطاقات المراجعة</button>', 'bot');
      var add = $('#ai-addall', el);
      if (add) add.onclick = function () {
        obj.words.forEach(function (w) { window.SS.addCard(w.w, w.ar, obj.reply); });
        add.disabled = true; add.textContent = '✔ اتضافوا';
        window.SS.addXP(2);
      };
    }
  }

  /* ---------------- mic ---------------- */
  function micTurn() {
    if (busy) return;
    if (window.SS.mode() === 'local') {
      var btn = $('#ai-mic', el);
      btn.classList.add('rec'); btn.textContent = '🎙️ سجّل 6 ثواني...';
      window.SS.recordLocal(function (a) {
        btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم';
        if (a.voiceSec < 0.3) { bubble('<span class="pwarn">ماسمعتش صوت واضح — قرّب من المايك.</span>', 'me'); return; }
        bubble('<span class="mini">سجلت ' + a.voiceSec.toFixed(1) + ' ثانية · وضوح ' + Math.round(Math.min(1, a.peak / 0.12) * 100) + '%</span>' +
          '<p class="mini">الوضع المحلي مابيحوّلش الكلام لنص. اكتب إجابتك هنا، أو فعّل التقييم السحابي من ⚙️ عشان الشريك يسمعك.</p>', 'me');
        $('#ai-text', el).focus();
      }, function (m) { btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم'; bubble('<span class="pwarn">' + m + '</span>', 'me'); });
      return;
    }
    var b = $('#ai-mic', el);
    b.classList.add('rec'); b.textContent = '🎙️ بيسمع...';
    var live = bubble('<span class="live" dir="ltr">...</span>', 'me');
    window.SS.cloudListen(function (txt, interim) {
      live.querySelector('.pbub').innerHTML = '<span dir="ltr">' + (txt || '...') + '</span>';
      if (interim) return;
      b.classList.remove('rec'); b.textContent = '🎤 اتكلم';
      if (!txt) { live.querySelector('.pbub').innerHTML = '<span class="pwarn">ماسمعتش كلام — دوس تاني واتكلم على طول.</span>'; return; }
      live.remove(); // نضيفه كرسالة حقيقية
      userTurn(txt);
    }, function (m) {
      b.classList.remove('rec'); b.textContent = '🎤 اتكلم';
      live.querySelector('.pbub').innerHTML = '<span class="pwarn">' + m + '</span>';
    }, function () {
      b.classList.remove('rec'); b.textContent = '🎤 اتكلم';
    }, true);
  }

  function exampleTurn() {
    var tip = msgs.length > 1 ? 'حاول ترد بجملة كاملة فيها سبب أو مثال.' : 'ابدأ بجملة بسيطة: I’m fine, thanks. And you?';
    bubble('<b>نموذج رد:</b> <span dir="ltr">' + (msgs.length > 1 ? 'I’ve been quite busy this week, but I’m learning English every day.' : 'I’m fine, thank you. How about you?') + '</span>' +
      '<p class="mini">' + tip + '</p>', 'bot');
  }

  function summary() {
    if (!msgs.length) { toast('اتكلم الأول شوية وبعدين اطلب ملخص.'); $('#ai-text', el).focus(); return; }
    if (busy) return;
    busy = true; typing(true);
    callAI(summaryPrompt()).then(function (raw) {
      typing(false); busy = false;
      var txt;
      try { var o = parseJSON(raw); txt = o.summary || o.reply || raw; } catch (e) { txt = raw; }
      bubble('<div class="summary"><b>📊 ملخص الجلسة</b><br>' + String(txt).replace(/\n/g, '<br>') + '</div>', 'bot');
      window.SS.addXP(15);
    }).catch(function (e) {
      typing(false); busy = false;
      bubble('<span class="pwarn">' + (e.message || 'مشكلة') + '</span>', 'bot');
    });
  }

  /* ---------------- open / close ---------------- */
  function open() {
    if (!el) build();
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (!CFG.key) showSetup();
    else {
      renderChat();
      if (!msgs.length) msgs = loadMsgs();
      if (!msgs.length) startSession();
      else { $('#ai-chat', el).innerHTML = ''; paintRestore(); }
    }
  }
  function paintRestore() {
    var chat = $('#ai-chat', el);
    msgs.forEach(function (m) {
      var b = bubble('<div dir="ltr">' + m.content + '</div>', m.role === 'assistant' ? 'bot' : 'me');
      if (m.role === 'assistant') { var p = document.createElement('button'); p.className = 'ib play'; p.textContent = '🔊'; p.onclick = function () { speak(m.content); }; b.querySelector('.pbub').appendChild(p); }
    });
  }
  function close() {
    if (!el) return;
    el.classList.remove('open');
    document.body.style.overflow = '';
    try { speechSynthesis.cancel(); } catch (e) {}
  }
  function toast(t) { if (window.SS && window.SS.toast) window.SS.toast(t); }

  return { open: open, close: close, providers: PROVIDERS, config: function () { return CFG; } };
})();
