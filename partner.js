/* ============================================================
   SpeakSteps — "شريك الكلام"
   شريك بيسألك بصوت، بيسمعك، بيرد عليك، وبيقيّم إجابتك كلمة بكلمة.
   ملاحظة: الشريك بيتكلم بصوت الجهاز (Text-to-Speech) وبيسمعك
   بتحويل الكلام لنص في المتصفح. المحادثة محلية — مفيش سيرفر.
   ============================================================ */
window.PARTNER = (function () {
  'use strict';

  var SESSIONS = [
    {
      id: 'c1', level: 'A1', title: 'تعارف', titleEn: 'First meeting', who: 'Maryam', emoji: '👩',
      intro: 'Hi! I’m Maryam. Let’s practise a simple introduction.',
      ex: 'My name is Ahmed. I’m from Giza. I’m twenty-five years old. I work as an accountant. There are four people in my family.',
      lines: [
        { q: 'Hello! What’s your name?', ar: 'أهلاً! اسمك إيه؟', hint: 'قول: My name is ...', keys: [["name"]], follow: 'Nice to meet you! Where are you from?' },
        { q: 'Where are you from?', ar: 'إنت منين؟', hint: 'قول: I am from ...', keys: [["from", "live", "city", "cairo", "giza", "egypt"]], follow: 'That’s interesting. How old are you?' },
        { q: 'How old are you?', ar: 'عندك كام سنة؟', hint: 'قول: I am ... years old.', keys: [["year", "old", "age"]], follow: 'Great. Do you work or study?' },
        { q: 'Do you work or study?', ar: 'بتشتغل ولا بتدرس؟', hint: 'قول: I work as ... / I am a student.', keys: [["work", "study", "student", "job"]], follow: 'Nice. Tell me about your family.' },
        { q: 'Tell me about your family.', ar: 'احكي لي عن عيلتك.', hint: 'قول: There are ... people in my family.', keys: [["family", "brother", "sister", "mother", "father", "son", "daughter"]], follow: 'Good job! That’s all for now.' }
      ],
      outro: 'Well done! You introduced yourself clearly. Keep practising a little every day. 👏'
    },
    {
      id: 'c2', level: 'A2', title: 'في المطعم', titleEn: 'At a restaurant', who: 'Adam', emoji: '👨',
      intro: 'Welcome! I’ll be your waiter today. Ready to order?',
      ex: 'Yes, I have a reservation. A table for two, please. I’d like some water. I would like the chicken, please. Yes, everything is delicious. Yes, the bill, please.',
      lines: [
        { q: 'Good evening. Do you have a reservation?', ar: 'مساء الخير. عندك حجز؟', hint: 'قول: Yes, I have ... / No, I don’t.', keys: [["yes", "no", "reservation", "table", "book"]], follow: 'No problem. A table for how many people?' },
        { q: 'A table for how many people?', ar: 'طربيزة لكام فرد؟', hint: 'قول: A table for two, please.', keys: [["table", "two", "three", "four", "people", "person", "one", "five"]], follow: 'Perfect. Would you like to see the menu?' },
        { q: 'What would you like to drink?', ar: 'تحب تشرب إيه؟', hint: 'قول: I’d like ... please.', keys: [["water", "juice", "coffee", "tea", "cola", "coke", "drink", "please"]], follow: 'Good choice. And what would you like to eat?' },
        { q: 'What would you like to eat?', ar: 'تحب تاكل إيه؟', hint: 'قول: I would like the chicken, please.', keys: [["chicken", "rice", "meat", "fish", "salad", "pasta", "burger", "order", "like", "eat"]], follow: 'Excellent. Anything else?' },
        { q: 'Is everything okay with your meal?', ar: 'الاكل تمام؟', hint: 'قول: Yes, it’s delicious, thank you.', keys: [["yes", "good", "delicious", "fine", "okay", "no", "great"]], follow: 'Great. Would you like anything else?' },
        { q: 'Would you like the bill now?', ar: 'تحب الحساب دلوقتي؟', hint: 'قول: Yes, please. / No, not yet.', keys: [["yes", "no", "bill", "please", "thanks", "thank", "not"]], follow: 'Here you are. Thank you, have a nice evening!' }
      ],
      outro: 'Your ordering was clear and polite. Next time, try using "Could I have ...?" too. 👍'
    },
    {
      id: 'c3', level: 'B1', title: 'مقابلة عمل', titleEn: 'Job interview', who: 'Yousef', emoji: '🧔',
      intro: 'Thanks for coming in. This will be a short, friendly interview.',
      ex: 'My name is Ali and I have five years of experience in sales. I want to work with you because I would learn a lot. My main strength is communication. I sometimes take on too much, but I am improving by delegating. I stay calm by planning my day. Could you tell me more about the team?',
      lines: [
        { q: 'Tell me a little about yourself.', ar: 'احكي لي عن نفسك.', hint: 'اسمك + شغلك الحالي + نقطة قوة', keys: [["i am", "i work", "my name", "year", "experience", "job"]], followed: true, follow: 'Thanks. Why do you want to work with us?' },
        { q: 'Why do you want to work with us?', ar: 'ليه عايز تشتغل معانا؟', hint: 'قول: I want to work here because ...', keys: [["because", "grow", "learn", "company", "opportunity", "interested", "like", "team"]], follow: 'Good. What would you say is your greatest strength?' },
        { q: 'What is your greatest strength?', ar: 'إيه أهم نقطة قوة عندك؟', hint: 'قول: I am good at ... / My main strength is ...', keys: [["good at", "strength", "communicat", "team", "hard", "organis", "organiz", "learn", "patient"]], follow: 'And what about a weakness you are working on?' },
        { q: 'What is a weakness you are working on?', ar: 'وإيه نقطة ضعف بتشتغل عليها؟', hint: 'قول: I sometimes ... but I am improving by ...', keys: [["sometimes", "working", "improve", "weak", "learn", "perfect", "delegat", "improving"]], follow: 'That’s honest. How do you handle stress?' },
        { q: 'How do you handle stress at work?', ar: 'بتتعامل مع الضغط إزاي؟', hint: 'قول: I stay calm by ... / I usually ...', keys: [["calm", "plan", "breath", "priorit", "exercis", "talk", "organis", "organiz", "break", "team"]], follow: 'Last question: do you have any questions for me?' },
        { q: 'Do you have any questions for me?', ar: 'عندك أسئلة ليّا؟', hint: 'قول: Could you tell me more about the team?', keys: [["could", "can", "tell", "what", "how", "no", "yes", "question", "team", "more"]], follow: 'Good question. We’ll be in touch soon. Thank you!' }
      ],
      outro: 'That was a solid interview. Try to add one concrete example for each answer next time. 💼'
    },
    {
      id: 'c4', level: 'B2', title: 'الآيلتس سبيكينج', titleEn: 'IELTS speaking practice', who: 'Lina', emoji: '👩‍🏫',
      intro: 'Hello. Let’s do a short IELTS-style speaking practice. Please answer in full sentences.',
      ex: 'I like my hometown because of the people and the food. It has changed a lot in recent years; there are many new buildings. Yes, I think people spend too much time on their phones. Schools should teach practical skills. I prefer travelling with others because it is safer.',
      lines: [
        { q: 'Let’s talk about your hometown. What do you like most about it?', ar: 'إيه أكتر حاجة بتحبها في مدينتك؟', hint: 'نقطة + سبب + مثال', keys: [["like", "because", "love", "especially", "people", "food", "quiet", "history"]], follow: 'Thanks. How has your hometown changed in recent years?' },
        { q: 'How has your hometown changed in recent years?', ar: 'مدينتك اتغيرت إزاي في السنوات الأخيرة؟', hint: 'تغيير + مثال + رأيك', keys: [["change", "now", "more", "build", "crowd", "year", "grow", "new"]], follow: 'Interesting. Now let’s move on to technology.' },
        { q: 'Do you think people spend too much time on their phones?', ar: 'بتشوف إن الناس بتضيع وقت كتير على الموبايل؟', hint: 'رأي + تفسير + الجانب الآخر', keys: [["yes", "no", "think", "because", "agree", "however", "time", "much", "spend"]], follow: 'Good. Let’s move to the topic of education.' },
        { q: 'What do you think is the most important thing schools should teach?', ar: 'إيه أهم حاجة المدارس المفروض تعلّمها؟', hint: 'نقطة + ليه + مثال', keys: [["teach", "important", "school", "think", "because", "skill", "children", "student"]], follow: 'Thank you. One final question.' },
        { q: 'In your opinion, is it better to travel alone or with others?', ar: 'السفر لوحدك أحسن ولا مع ناس؟', hint: 'مقارنة + شروط', keys: [["alone", "with", "prefer", "because", "better", "friend", "family", "think"]], follow: 'That’s the end of the practice. Well done.' }
      ],
      outro: 'Nicely done. To reach band 7, add one specific example to every answer and use linking words such as "that said" and "consequently". 🎯'
    }
  ];

  /* تقييم إجابة حرّة: بيتأكد إنك ردّيت على السؤال مش بس نطقت كلام */
  function answerScore(l, txt, base) {
    var said = window.SS.norm(txt);
    var hits = 0, n = 0;
    (l.keys || []).forEach(function (group) {
      n++;
      for (var i = 0; i < group.length; i++) { if (said.indexOf(group[i]) > -1) { hits++; break; } }
    });
    var content = n ? hits / n : Math.min(1, said.split(' ').length / 5);
    return 0.3 * base + 0.7 * content;
  }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = null, cur = null, idx = 0, listening = false, results = [];

  function build() {
    el = document.createElement('div');
    el.className = 'pmodal';
    el.innerHTML =
      '<div class="psheet" role="dialog" aria-modal="true" aria-label="شريك الكلام">' +
      '<header class="phead"><div class="pavatar" id="p-av">👩</div>' +
      '<div class="pinfo"><b id="p-name">Maryam</b><small id="p-role">A1 · تعارف</small></div>' +
      '<button class="iconbtn" id="p-close" aria-label="اقفل">✕</button></header>' +
      '<div class="pchips" id="p-chips"></div>' +
      '<div class="pchat" id="p-chat"></div>' +
      '<p class="pmini" id="p-mode"></p>' +
      '<footer class="pfoot">' +
      '<button class="btn mic" id="p-mic">🎤 اتكلم</button>' +
      '<button class="btn ghost sm" id="p-hear">🔊 اسمع تاني</button>' +
      '<button class="btn ghost sm" id="p-ex">📄 نموذج إجابة</button>' +
      '<button class="btn ghost sm" id="p-skip">السؤال اللي بعده →</button>' +
      '</footer></div>';
    document.body.appendChild(el);

    $('#p-close', el).onclick = close;
    el.onclick = function (e) { if (e.target === el) close(); };
    $('#p-mic', el).onclick = onMic;
    $('#p-hear', el).onclick = sayCurrent;
    $('#p-skip', el).onclick = function () { next(false); };
    $('#p-ex', el).onclick = function () {
      if (!cur) return;
      var l = cur.lines[idx];
      var txt = (l && l.ex) || cur.ex || '';
      if (!txt) { window.SS.toast('مفيش نموذج للسؤال ده — اسمع الرد وعيد.'); return; }
      bubble('<b>نموذج إجابة:</b><br><span dir="ltr">' + txt + '</span><br><button class="btn ghost sm" id="p-ex-hear" style="margin-top:6px">🔊 اسمع النموذج</button>', 'bot');
      var b2 = document.getElementById('p-ex-hear');
      if (b2) b2.onclick = function () { window.SS.say(txt, 0.95); };
    };
    return el;
  }

  function chips() {
    var box = $('#p-chips', el);
    box.innerHTML = '';
    SESSIONS.forEach(function (s) {
      var b = document.createElement('button');
      b.className = 'pchip' + (cur && cur.id === s.id ? ' on' : '');
      b.innerHTML = '<span>' + s.emoji + '</span> ' + s.level + ' · ' + s.title;
      b.onclick = function () { start(s.id); };
      box.appendChild(b);
    });
  }

  function bubble(txt, who, extra) {
    var chat = $('#p-chat', el);
    var row = document.createElement('div');
    row.className = 'prow ' + who;
    row.innerHTML = (who === 'bot' ? '<span class="pav">' + (cur ? cur.emoji : '👩') + '</span>' : '') +
      '<div class="pbub">' + txt + (extra || '') + '</div>';
    chat.appendChild(row);
    chat.scrollTop = chat.scrollHeight;
    return row;
  }

  function sayCurrent() {
    var l = cur && cur.lines[idx];
    if (!l) return;
    window.SS.say(l.q, 0.95);
  }

  function ask() {
    var l = cur.lines[idx];
    if (!l) return finish();
    bubble(l.q, 'bot');
    sayCurrent();
    bubble('<span class="par">' + l.ar + '</span><span class="phint">💡 ' + l.hint + '</span>', 'bot', '');
    $('#p-mic', el).disabled = false;
    $('#p-skip', el).disabled = false;
  }

  function start(sid) {
    cur = SESSIONS.filter(function (s) { return s.id === sid; })[0] || SESSIONS[0];
    idx = 0; results = []; listening = false;
    $('#p-av', el).textContent = cur.emoji;
    $('#p-name', el).textContent = cur.who;
    $('#p-role', el).textContent = cur.level + ' · ' + cur.titleEn;
    $('#p-chat', el).innerHTML = '';
    chips();
    $('#p-mode', el).textContent = window.SS.mode() === 'local'
      ? 'وضع محلي: الشريك بيقرا السؤال بصوت، والتسجيل بيقيس وضوح صوتك بس. للتقييم كلمة بكلمة غيّر للتقييم السحابي من ⚙️.'
      : 'الشريك بيسمعك بتحويل الكلام لنص. أول مرة المتصفح هيطلب إذن المايك.';
    bubble(cur.intro, 'bot');
    window.SS.say(cur.intro, 0.95);
    ask();
  }

  function next(wasAnswered) {
    if (!cur) return;
    var l = cur.lines[idx];
    if (wasAnswered && l && l.follow) { /* الرد موجود جوه التقييم */ }
    idx++;
    if (idx >= cur.lines.length) { finish(); return; }
    setTimeout(ask, 350);
  }

  function finish() {
    var weak = results.filter(function (r) { return r < 0.7; }).length;
    bubble(cur.outro + (results.length ? '<br><small>إجابات اتقيّمت: ' + results.length + ' · محتاجة تدريب: ' + weak + '</small>' : ''), 'bot');
    window.SS.say(cur.outro, 0.95);
    $('#p-mic', el).disabled = true;
    $('#p-skip', el).disabled = true;
    window.SS.addXP(20);
  }

  function onMic() {
    if (listening) return;
    $('#p-chat', el).querySelectorAll('.prow.live').forEach(function (n) { n.remove(); });
    if (window.SS.mode() === 'local') return localTurn();
    listening = true;
    var btn = $('#p-mic', el);
    btn.classList.add('rec'); btn.textContent = '🎙️ بيسمع...';
    var l = cur.lines[idx];
    var liveRow = bubble('<span class="live" dir="ltr">...</span>', 'me');
    window.SS.cloudListen(function (txt, interim) {
      liveRow.querySelector('.pbub').innerHTML = '<span dir="ltr">' + (txt || '...') + '</span>';
      if (interim) return;
      listening = false;
      btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم';
      if (!txt) {
        bubble('Sorry, I didn’t catch that. Could you say it again?', 'bot');
        window.SS.say('Sorry, I did not catch that. Could you say it again?', 0.95);
        return;
      }
      window.SS.addXP(3);
      var res = window.SS.scoreAttempt(l.q, txt);
      res.score = answerScore(l, txt, res.score);
      results.push(res.score);
      var v = window.SS.verdict(res.score);
      var fb = '<div class="pfb"><div class="meter ' + v.cls + '"><b>' + v.label + '</b><span>' + v.msg + '</span></div>';
      fb += '<p class="mini">إجابتك: <b>' + txt + '</b></p>';
      fb += '<p class="pkeys">' + (l.keys || []).map(function (g) {
        var ok = g.some(function (k) { return window.SS.norm(txt).indexOf(k) > -1; });
        return '<span class="pkey ' + (ok ? 'ok' : '') + '">' + (ok ? '✔ ' : '• ') + g[0] + '</span>';
      }).join(' ') + '</p>';
      var gtips = res.tips.filter(function (t) { return /^«/.test(t); }).slice(0, 2);
      if (gtips.length) fb += '<ul class="tips">' + gtips.map(function (t) { return '<li>' + t.replace(/\n/g, ' — ') + '</li>'; }).join('') + '</ul>';
      fb += '</div>';
      bubble(fb, 'me');
      if (res.score >= 0.75) window.SS.addXP(4);
      var praise = res.score >= 0.75 ? 'Great, that was clear!' : res.score >= 0.45 ? 'Good. Let me check that answer.' : 'Let’s try that once more — speak a little more slowly.';
      bubble(praise + (l.follow ? '<br><b dir="ltr">' + l.follow + '</b>' : ''), 'bot');
      window.SS.say(praise + ' ' + (l.follow || ''), 0.95);
      setTimeout(function () { next(true); }, 900);
    }, function (msg) {
      listening = false;
      btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم';
      bubble('<span class="pwarn">' + msg + '</span>', 'me');
    }, function () {
      listening = false;
      btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم';
    }, true);
  }

  function localTurn() {
    var btn = $('#p-mic', el);
    btn.classList.add('rec'); btn.textContent = '🎙️ سجّل 5 ثواني...';
    window.SS.recordLocal(function (a) {
      btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم';
      var ok = a.voiceSec > 0.3;
      results.push(ok ? Math.min(1, a.voiceSec / 2.2) : 0.1);
      bubble('<div class="pfb"><div class="meter ' + (ok ? 'mid' : 'bad') + '"><b>' + (ok ? 'سمعتك ✔' : 'ماسمعتش صوت') + '</b><span>' +
        (ok ? 'مدة الكلام: ' + a.voiceSec.toFixed(1) + ' ثانية · وضوح: ' + Math.round(Math.min(1, a.peak / 0.12) * 100) + '%' : 'قرّب من المايك واتكلم أطول شوية.') +
        '</span></div></div>', 'me');
      var l = cur.lines[idx];
      if (ok) { bubble('Good. ' + (l.follow || ''), 'bot'); window.SS.say(l.follow || 'Good.', 0.95); setTimeout(function () { next(true); }, 700); }
    }, function (msg) {
      btn.classList.remove('rec'); btn.textContent = '🎤 اتكلم';
      bubble('<span class="pwarn">' + msg + '</span>', 'me');
    });
  }

  function open() {
    if (!el) build();
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (!cur) start(SESSIONS[0].id);
  }
  function close() {
    if (!el) return;
    el.classList.remove('open');
    document.body.style.overflow = '';
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  return { open: open, close: close, sessions: SESSIONS };
})();
