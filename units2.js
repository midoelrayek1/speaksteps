/* ============================================================
   SpeakSteps — وحدات B1 → C1
   نفس شكل وحدات A0-A2 بالظبط، عشان المحرّك يقرأها زي ما هي.
   ============================================================ */
window.UNITS2 = [
  /* ---------------- B1 ---------------- */
  {
    id: 'u11', level: 'B1', title: 'المضارع التام', titleEn: 'Present perfect',
    goal: 'تحكي عن حاجة بدأت في الماضي ولسه مستمرة أو نتيجتها باينة دلوقتي، وتفرّق بين since و for.',
    vocab: [
      { w: 'so far', a: 'حتى الآن', ex: 'I have read three books so far.' },
      { w: 'since', a: 'من (وقت محدد)', ex: 'I have lived here since 2019.' },
      { w: 'for ages', a: 'من زمان', ex: 'I have not seen him for ages.' },
      { w: 'have been to', a: 'زرت (ورحت ورجعت)', ex: 'She has been to Paris twice.' },
      { w: 'just', a: 'لسه حالًا', ex: 'I have just finished my work.' },
      { w: 'already', a: 'بالفعل', ex: 'He has already left.' },
      { w: 'yet', a: 'لسه (في النفي والسؤال)', ex: 'Have you eaten yet?' },
      { w: 'recently', a: 'مؤخرًا', ex: 'We have recently moved house.' }
    ],
    grammar: {
      title: 'have/has + التصريف التالت',
      rule: 'لما الحاجة ليها علاقة بالحاضر (لسه مخلص، أو بدأت واستمرت) بنقول have/has + الفعل في تصريفه التالت: I have worked / She has gone. الـ since بيجي مع نقطة بداية (since 2020)، والـ for مع مدة (for three years).',
      good: 'I have lived here for five years. · She has just arrived. · Have you finished yet?',
      bad: 'I live here since five years. · I have went there. · I have finished yesterday. (الماضي البسيط: I finished yesterday)',
      tip: 'لو فيه وقت محدد خلص (yesterday / last week) → ماضي بسيط. لو مفيش وقت محدد أو النتيجة مهمة → مضارع تام.'
    },
    shadow: ['I have lived here for five years.', 'She has just arrived.', 'Have you finished yet?', 'I have not seen him for ages.'],
    quiz: [
      { q: 'اختر: I ___ lived here for five years.', o: ['have', 'am', 'did'], c: 0 },
      { q: 'اختر: She ___ just arrived.', o: ['have', 'has', 'is'], c: 1 },
      { q: 'since بتستخدم مع:', o: ['مدة (for 3 years)', 'نقطة بداية (2019)', 'أي حاجة'], c: 1 },
      { q: 'الصح مع yesterday:', o: ['I have finished yesterday.', 'I finished yesterday.', 'I finish yesterday.'], c: 1 },
      { q: 'so far معناها:', o: ['قريب', 'حتى الآن', 'من زمان'], c: 1 },
      { q: 'تصريف go التالت:', o: ['went', 'gone', 'goed'], c: 1 },
      { q: 'سؤال: ___ you eaten yet?', o: ['Have', 'Are', 'Do'], c: 0 },
      { q: 'already + نفي؟', o: ['مايصحش — نستخدم yet', 'عادي', 'بيبقى never'], c: 0 }
    ]
  },
  {
    id: 'u12', level: 'B1', title: 'الشرط الأول والاحتمالات', titleEn: 'First conditional',
    goal: 'تتكلم عن حاجة ممكن تحصل في المستقبل لو حاجة تانية حصلت.',
    vocab: [
      { w: 'unless', a: 'إلا لو', ex: 'I will not go unless you come.' },
      { w: 'as soon as', a: 'أول ما', ex: 'Call me as soon as you arrive.' },
      { w: 'in case', a: 'في حالة إن', ex: 'Take an umbrella in case it rains.' },
      { w: 'otherwise', a: 'وإلا', ex: 'Hurry up, otherwise we will be late.' },
      { w: 'provide that', a: 'بشرط إن', ex: 'You can go provided that you finish.' },
      { w: 'depend on', a: 'يعتمد على', ex: 'It depends on the weather.' },
      { w: 'guarantee', a: 'يضمن', ex: 'I cannot guarantee the result.' },
      { w: 'likely', a: 'محتمل/متوقع', ex: 'It is likely to rain tomorrow.' }
    ],
    grammar: {
      title: 'If + مضارع، هيحصل كذا',
      rule: 'الشرط الأول: If + مضارع بسيط في الجملة الشرطية، وبعدين will / can / may + فعل في الجملة التانية. مهم: مابنحطش will بعد if.',
      good: 'If it rains, I will stay home. · Unless you study, you will fail. · As soon as he arrives, we will start.',
      bad: 'If it will rain, I will stay home. · Unless you will study, you fail.',
      tip: 'unless = if not. "Unless you come" = "If you do not come".'
    },
    shadow: ['If it rains, I will stay home.', 'Call me as soon as you arrive.', 'I will not go unless you come.', 'Take an umbrella in case it rains.'],
    quiz: [
      { q: 'اختر: If it ___ , I will stay home.', o: ['rains', 'will rain', 'rained'], c: 0 },
      { q: 'اختر: I ___ call you as soon as I arrive.', o: ['will', 'am', 'have'], c: 0 },
      { q: 'unless معناها:', o: ['لو', 'إلا لو', 'لأن'], c: 1 },
      { q: 'الصح بعد if:', o: ['will + فعل', 'مضارع بسيط', 'in + فعل'], c: 1 },
      { q: 'otherwise معناها:', o: ['وإلا', 'أيضًا', 'مع ذلك'], c: 0 },
      { q: 'It depends ___ the weather.', o: ['of', 'on', 'in'], c: 1 },
      { q: 'in case it rains =', o: ['لو مطرت', 'في حالة إنها تمطر', 'بعد المطر'], c: 1 },
      { q: 'likely معناها:', o: ['مستحيل', 'متوقع', 'مؤكد'], c: 1 }
    ]
  },
  {
    id: 'u13', level: 'B1', title: 'الشرط التاني والأمنيات', titleEn: 'Second conditional & wishes',
    goal: 'تتكلم عن موقف خيالي أو غير واقعي، وتتمنى حاجة مش موجودة.',
    vocab: [
      { w: 'imaginary', a: 'خيالي', ex: 'It is an imaginary situation.' },
      { w: 'wealthy', a: 'غني', ex: 'If I were wealthy, I would travel.' },
      { w: 'abroad', a: 'بره البلد', ex: 'I would love to study abroad.' },
      { w: 'opportunity', a: 'فرصة', ex: 'If I had the opportunity, I would take it.' },
      { w: 'regret', a: 'يندم على', ex: 'I regret not studying harder.' },
      { w: 'prefer', a: 'يفضّل', ex: 'I prefer tea to coffee.' },
      { w: 'would rather', a: 'أفضّل إن', ex: 'I would rather stay at home.' },
      { w: 'wish', a: 'أتمنى', ex: 'I wish I had more time.' }
    ],
    grammar: {
      title: 'If + ماضي، would + فعل',
      rule: 'الشرط التاني (غير واقعي): If + ماضي بسيط، والجملة التانية would/could + فعل أصلي. مع I/he/she/it بنستخدم were مش was في الحالات الرسمية: If I were you...',
      good: 'If I were rich, I would travel the world. · If I had more time, I could learn guitar.',
      bad: 'If I would be rich, I will travel. · If I was you, I will apologise.',
      tip: 'الأمنيات: I wish + ماضي (I wish I knew) للحاضر، و I wish + had + تصريف تالت (I wish I had known) للماضي.'
    },
    shadow: ['If I were rich, I would travel the world.', 'I wish I had more time.', 'If I had the opportunity, I would take it.', 'I would rather stay at home.'],
    quiz: [
      { q: 'اختر: If I ___ rich, I would travel.', o: ['were', 'am', 'will be'], c: 0 },
      { q: 'اختر: If I had time, I ___ learn guitar.', o: ['would', 'will', 'am'], c: 0 },
      { q: 'I wish I ___ more time.', o: ['have', 'had', 'will have'], c: 1 },
      { q: 'abroad معناها:', o: ['بره البلد', 'في البيت', 'قريب'], c: 0 },
      { q: 'would rather معناها:', o: ['أفضل', 'أرفض', 'لازم'], c: 0 },
      { q: 'الصح: If I ___ you, I would apologise.', o: ['were', 'am', 'will be'], c: 0 },
      { q: 'regret معناها:', o: ['يندم', 'يفرح', 'ينسى'], c: 0 },
      { q: 'wealthy =', o: ['غني', 'فقير', 'مشغول'], c: 0 }
    ]
  },
  {
    id: 'u14', level: 'B1', title: 'المقارنة والتفضيل', titleEn: 'Comparatives & superlatives',
    goal: 'تقارن بين حاجتين أو أكتر بدقة، وتقول الفرق كبير ولا صغير.',
    vocab: [
      { w: 'much better', a: 'أحسن بكتير', ex: 'This one is much better.' },
      { w: 'slightly', a: 'شوية/بسيط', ex: 'The second one is slightly cheaper.' },
      { w: 'as good as', a: 'زي... بالظبط', ex: 'It is as good as the original.' },
      { w: 'not as ... as', a: 'مش زي', ex: 'This is not as fast as that.' },
      { w: 'the most', a: 'الأكتر', ex: 'It is the most useful app.' },
      { w: 'the least', a: 'الأقل', ex: 'That is the least expensive option.' },
      { w: 'twice as', a: 'ضعف', ex: 'It is twice as big as mine.' },
      { w: 'far more', a: 'أكتر بمراحل', ex: 'This is far more interesting.' }
    ],
    grammar: {
      title: 'er / more + much / slightly',
      rule: 'الصفة القصيرة + er (cheaper)، والطويلة بـ more (more expensive). وعشان تحدد حجم الفرق: slightly / a bit (شوية) · much / far (كتير) · by far (الأكتر بمراحل). المقارنة المتساوية: as + صفة + as.',
      good: 'It is slightly cheaper. · She is far more experienced than me. · This is as good as that.',
      bad: 'It is more cheaper. · He is more tall than me. · This is so good as that.',
      tip: 'ماتجمعش بين er و more في نفس الكلمة: "cheaper" بس، أو "more expensive" بس.'
    },
    shadow: ['This one is much better.', 'She is far more experienced than me.', 'It is as good as the original.', 'This is not as fast as that.'],
    quiz: [
      { q: 'الصح:', o: ['more cheaper', 'cheaper', 'cheapest than'], c: 1 },
      { q: 'اختر: She is ___ more experienced than me.', o: ['much', 'more', 'most'], c: 0 },
      { q: 'المقارنة المتساوية:', o: ['as good as', 'so good as', 'more good'], c: 0 },
      { q: 'slightly معناها:', o: ['كتير', 'شوية', 'خالص'], c: 1 },
      { q: 'الأكتر =', o: ['the most', 'the more', 'most of'], c: 0 },
      { q: 'اختر: It is twice as big ___ mine.', o: ['as', 'than', 'like'], c: 0 },
      { q: 'الصح:', o: ['He is more tall than me.', 'He is taller than me.', 'He is tallest than me.'], c: 1 },
      { q: 'the least =', o: ['الأقل', 'الأكتر', 'الوسط'], c: 0 }
    ]
  },

  /* ---------------- B2 ---------------- */
  {
    id: 'u15', level: 'B2', title: 'المبني للمجهول', titleEn: 'The passive voice',
    goal: 'تحكي عن حاجة من غير ما تقول مين عملها — أسلوب مهم جدًا في الشغل والكتابة الرسمية.',
    vocab: [
      { w: 'be made of', a: 'مصنوع من (مادة)', ex: 'The table is made of wood.' },
      { w: 'be located', a: 'موجود/واقع في', ex: 'The office is located downtown.' },
      { w: 'be based on', a: 'مبني على', ex: 'The film is based on a true story.' },
      { w: 'be expected to', a: 'متوقع إنه', ex: 'Prices are expected to rise.' },
      { w: 'be supposed to', a: 'المفروض إنه', ex: 'You are supposed to wear a mask.' },
      { w: 'be known for', a: 'معروف بـ', ex: 'Egypt is known for its history.' },
      { w: 'be allowed to', a: 'مسموح له', ex: 'Phones are not allowed here.' },
      { w: 'be required', a: 'مطلوب', ex: 'A passport is required.' }
    ],
    grammar: {
      title: 'be + التصريف التالت',
      rule: 'المجهول = be (في نفس زمن الجملة) + التصريف التالت. لو عايزين نقول مين عملها نضيف by: "The book was written by Naguib Mahfouz". في الشغل والأخبار المجهول أكتر رسمية.',
      good: 'The report was written by Sara. · English is spoken here. · The results will be announced tomorrow.',
      bad: 'The report was wrote. · English speaks here. · The house built in 1990.',
      tip: 'لو مفيش فايدة من ذكر الفاعل (كلنا عارفينه أو مش مهم)، استخدم المجهول — أسرع وأنضف.'
    },
    shadow: ['The report was written by Sara.', 'English is spoken here.', 'The results will be announced tomorrow.', 'Prices are expected to rise.'],
    quiz: [
      { q: 'اختر: The report ___ written by Sara.', o: ['was', 'did', 'is write'], c: 0 },
      { q: 'اختر: English ___ spoken here.', o: ['is', 'was', 'do'], c: 0 },
      { q: 'المجهول = ضمير الكينونة +', o: ['فعل + ing', 'التصريف التالت', 'الفعل الأصلي'], c: 1 },
      { q: 'be known for =', o: ['معروف بـ', 'متوقع', 'مسموح'], c: 0 },
      { q: 'الصح:', o: ['The house built in 1990.', 'The house was built in 1990.', 'The house is build in 1990.'], c: 1 },
      { q: 'be supposed to =', o: ['المفروض', 'ممنوع', 'مستحيل'], c: 0 },
      { q: 'اختر: The results ___ announced tomorrow.', o: ['will be', 'will', 'are announce'], c: 0 },
      { q: 'عشان نقول مين عملها نستخدم:', o: ['by', 'with', 'from'], c: 0 }
    ]
  },
  {
    id: 'u16', level: 'B2', title: 'الاستنتاج: must / might / can’t', titleEn: 'Modals of deduction',
    goal: 'تستنتج حاجة من الأدلة: متأكد، محتمل، أو مستحيل.',
    vocab: [
      { w: 'must be', a: 'أكيد (استنتاج قوي)', ex: 'He must be tired after that trip.' },
      { w: 'might be', a: 'ممكن يكون', ex: 'She might be at home.' },
      { w: "can't be", a: 'مستحيل يكون', ex: 'That can’t be true.' },
      { w: 'probably', a: 'غالبًا', ex: 'They have probably left.' },
      { w: 'apparently', a: 'على ما يبدو', ex: 'Apparently, he changed his mind.' },
      { w: 'it seems', a: 'يبدو إن', ex: 'It seems that she is right.' },
      { w: 'unlikely', a: 'غير محتمل', ex: 'It is unlikely to happen.' },
      { w: 'must have', a: 'أكيد كان (للماضي)', ex: 'She must have forgotten.' }
    ],
    grammar: {
      title: 'الاستنتاج في الحاضر والماضي',
      rule: 'الحاضر: must be (أكيد) / might be (محتمل) / can’t be (مستحيل). الماضي: must have + تصريف تالت (أكيد حصل) / might have (ممكن كان) / can’t have (مستحيل كان).',
      good: 'She must be tired. · He might have missed the bus. · They can’t have finished already.',
      bad: 'He must be gone yesterday. · She can’t be have forgotten.',
      tip: 'خد بالك: must في الاستنتاج مش إجبار. الإجبار = have to / must + فعل (You must wear a seatbelt).'
    },
    shadow: ['He must be tired after that trip.', 'She must have forgotten.', 'That can’t be true.', 'It seems that she is right.'],
    quiz: [
      { q: 'استنتاج قوي:', o: ['must be', 'might be', 'can’t be'], c: 0 },
      { q: 'مستحيل:', o: ['must be', "can't be", 'might be'], c: 1 },
      { q: 'اختر: She ___ have forgotten. (أكيد)', o: ['must', 'might', 'can'], c: 0 },
      { q: 'apparently معناها:', o: ['على ما يبدو', 'أكيد', 'مستحيل'], c: 0 },
      { q: 'unlikely =', o: ['غير محتمل', 'مؤكد', 'سريع'], c: 0 },
      { q: 'اختر: He might ___ missed the bus.', o: ['have', 'has', 'be'], c: 0 },
      { q: 'it seems =', o: ['يبدو إن', 'المفروض', 'ممنوع'], c: 0 },
      { q: 'احتمال متوسط:', o: ['must be', 'might be', 'can’t be'], c: 1 }
    ]
  },
  {
    id: 'u17', level: 'B2', title: 'الكلام غير المباشر', titleEn: 'Reported speech',
    goal: 'تنقل كلام حد تاني من غير ما تقتبسه حرفيًا — مهارة أساسية في الشغل.',
    vocab: [
      { w: 'asked me if', a: 'سألني لو', ex: 'She asked me if I was ready.' },
      { w: 'told me to', a: 'قال لي (أمر)', ex: 'He told me to wait.' },
      { w: 'wondered', a: 'تساءل', ex: 'I wondered why he left.' },
      { w: 'explained that', a: 'وضّح إن', ex: 'She explained that it was late.' },
      { w: 'mentioned', a: 'ذكر إن', ex: 'He mentioned that he was busy.' },
      { w: 'claimed', a: 'ادّعى', ex: 'They claimed it was free.' },
      { w: 'admitted', a: 'اعترف', ex: 'He admitted making a mistake.' },
      { w: 'refused', a: 'رفض', ex: 'She refused to sign.' }
    ],
    grammar: {
      title: 'نرجّع الزمن خطوة لورا',
      rule: 'لما تنقل كلام حد: الفعل بيرجع زمن لورا (am → was، will → would، have → had)، والضمائر بتتغير، والسؤال بيبقى جملة عادية (بدون do/does وبترتيب الفاعل قبل الفعل).',
      good: 'She said she was tired. · He asked me where I lived. · They told us to wait.',
      bad: 'She said she is tired. · He asked me where did I live. · They said us to wait.',
      tip: 'told لازم بعدها شخص (told me)، لكن said مش بعدها شخص مباشرة (said that...).'
    },
    shadow: ['She asked me if I was ready.', 'He told me to wait.', 'She explained that it was late.', 'He admitted making a mistake.'],
    quiz: [
      { q: 'اختر: She said she ___ tired.', o: ['was', 'is', 'will be'], c: 0 },
      { q: 'الصح:', o: ['He asked me where did I live.', 'He asked me where I lived.', 'He asked me where I live?'], c: 1 },
      { q: 'told لازم بعدها:', o: ['شخص', 'جملة كاملة', 'فعل + ing'], c: 0 },
      { q: 'refused معناها:', o: ['رفض', 'وافق', 'طلب'], c: 0 },
      { q: 'admitted =', o: ['اعترف', 'أنكر', 'سأل'], c: 0 },
      { q: 'اختر: They ___ us to wait.', o: ['told', 'said', 'asked to'], c: 0 },
      { q: 'wondered =', o: ['تساءل', 'أجاب', 'وعد'], c: 0 },
      { q: 'will في الكلام غير المباشر بتبقى:', o: ['would', 'will', 'was'], c: 0 }
    ]
  },
  {
    id: 'u18', level: 'B2', title: 'الشرط التالت والندم', titleEn: 'Third conditional & regrets',
    goal: 'تحكي عن حاجة كان ممكن تحصل في الماضي بس ماحصلتش، وتتعلم تعبّر عن الندم.',
    vocab: [
      { w: 'if I had known', a: 'لو كنت عرفت', ex: 'If I had known, I would have called.' },
      { w: 'should have', a: 'كان المفروض', ex: 'You should have told me.' },
      { w: 'would have', a: 'كان هيعمل', ex: 'I would have helped you.' },
      { w: 'regret', a: 'ندم', ex: 'My only regret is not travelling more.' },
      { w: 'blame', a: 'يلوم', ex: 'Do not blame yourself.' },
      { w: 'turn out', a: 'يطلع/يظهر في الآخر', ex: 'It turned out to be a mistake.' },
      { w: 'in hindsight', a: 'بعد ما فكرت/لو رجعنا لورا', ex: 'In hindsight, I should have waited.' },
      { w: 'make up for', a: 'يعوّض', ex: 'I will make up for the lost time.' }
    ],
    grammar: {
      title: 'If + had + p.p ، would have + p.p',
      rule: 'الشرط التالت للماضي المستحيل تغييره: If + had + التصريف التالت، بعدين would have + التصريف التالت. والندم البسيط: should have + تصريف تالت (كان المفروض).',
      good: 'If I had studied, I would have passed. · You should have called me. · I would have come if I had known.',
      bad: 'If I would have studied, I would pass. · You should called me. · If I had knew...',
      tip: 'اختصار الكلام: "I’d have called" = I would have called. مهم تسمعها صح في الأفلام.'
    },
    shadow: ['If I had known, I would have called.', 'You should have told me.', 'It turned out to be a mistake.', 'I will make up for the lost time.'],
    quiz: [
      { q: 'اختر: If I ___ known, I would have called.', o: ['had', 'have', 'would'], c: 0 },
      { q: 'اختر: You ___ have told me.', o: ['should', 'would', 'must'], c: 0 },
      { q: 'in hindsight =', o: ['بعد التفكير', 'في المستقبل', 'بسرعة'], c: 0 },
      { q: 'الصح:', o: ['If I would have studied, I passed.', 'If I had studied, I would have passed.', 'If I studied, I would have passed.'], c: 1 },
      { q: 'turn out =', o: ['يطلع/ينتهي بـ', 'يتحول لـ', 'يرجع'], c: 0 },
      { q: 'make up for =', o: ['يعوّض', 'يصنع', 'يمنع'], c: 0 },
      { q: 'blame =', o: ['يلوم', 'يسامح', 'يشكر'], c: 0 },
      { q: 'would have بعده:', o: ['تصريف تالت', 'فعل أصلي', 'فعل + ing'], c: 0 }
    ]
  },

  /* ---------------- C1 ---------------- */
  {
    id: 'u19', level: 'C1', title: 'التعبيرات والكولوكيشن', titleEn: 'Collocations & idioms',
    goal: 'تتكلم بتعبيرات طبيعية زي أهل اللغة، مش ترجمة حرفية من العربي.',
    vocab: [
      { w: 'take into account', a: 'يأخذ في الاعتبار', ex: 'We must take costs into account.' },
      { w: 'bear in mind', a: 'خلي في بالك', ex: 'Bear in mind that it is temporary.' },
      { w: 'draw a conclusion', a: 'يستنتج', ex: 'It is too early to draw a conclusion.' },
      { w: 'a double-edged sword', a: 'سلاح ذو حدين', ex: 'Social media is a double-edged sword.' },
      { w: 'get the hang of', a: 'يتمكن من/يتقن بالخبرة', ex: 'You will get the hang of it soon.' },
      { w: 'cut corners', a: 'يختصر ويقلل الجودة', ex: 'Do not cut corners on safety.' },
      { w: 'on the whole', a: 'بشكل عام', ex: 'On the whole, it was a success.' },
      { w: 'in the long run', a: 'على المدى الطويل', ex: 'It pays off in the long run.' }
    ],
    grammar: {
      title: 'الكولوكيشن: الكلمة الصح مع الكلمة الصح',
      rule: 'في الإنجليزي كلمات بتيجي مع بعض ثابتة: take a decision (مش do a decision)، make a mistake (مش do)، heavy rain، strong argument. مفيش قاعدة — بس Exposure. والتعبيرات (idioms) معناها مش من كلماتها.',
      good: 'make a decision · take responsibility · heavy traffic · draw a conclusion',
      bad: 'do a decision · take a mistake · strong rain · make a conclusion',
      tip: 'أحسن طريقة تحفظ كولوكيشن: احفظ الجملة كاملة زي ما سمعتها، مش الكلمة لوحدها.'
    },
    shadow: ['We must take costs into account.', 'It is too early to draw a conclusion.', 'You will get the hang of it soon.', 'It pays off in the long run.'],
    quiz: [
      { q: 'اختر الصح:', o: ['do a decision', 'make a decision', 'take a decision'], c: 1 },
      { q: 'اختر: ___ a mistake.', o: ['do', 'make', 'take'], c: 1 },
      { q: 'a double-edged sword =', o: ['سلاح ذو حدين', 'سيف حاد', 'خطر كبير'], c: 0 },
      { q: 'cut corners =', o: ['يختصر ويقلل الجودة', 'يقطع الطريق', 'يسرع'], c: 0 },
      { q: 'in the long run =', o: ['على المدى الطويل', 'بسرعة', 'في الماراثون'], c: 0 },
      { q: 'bear in mind =', o: ['خلي في بالك', 'انسَ', 'اكتب'], c: 0 },
      { q: 'on the whole =', o: ['بشكل عام', 'بالكامل', 'أبدًا'], c: 0 },
      { q: 'اختر: heavy ___', o: ['rain', 'sun', 'windy'], c: 0 }
    ]
  },
  {
    id: 'u20', level: 'C1', title: 'التوكيد والقلب', titleEn: 'Inversion & emphasis',
    goal: 'توكّد على كلامك بأسلوب راقي — ده اللي بيفرق بين B2 و C1 في الكلام والكتابة.',
    vocab: [
      { w: 'Not only ... but also', a: 'مش بس... كمان', ex: 'Not only did he call, but he also came.' },
      { w: 'Rarely', a: 'نادرًا', ex: 'Rarely have I seen such effort.' },
      { w: 'Under no circumstances', a: 'تحت أي ظرف', ex: 'Under no circumstances should you share it.' },
      { w: 'Little did I know', a: 'ماكنتش أعرف', ex: 'Little did I know what was coming.' },
      { w: 'It was ... that', a: 'كان ... هو اللي', ex: 'It was Ali that solved the problem.' },
      { w: 'What I mean is', a: 'اللي أقصده', ex: 'What I mean is that timing matters.' },
      { w: 'above all', a: 'قبل كل حاجة', ex: 'Above all, stay calm.' },
      { w: 'no sooner ... than', a: 'أول ما ... إلا', ex: 'No sooner had he left than it rained.' }
    ],
    grammar: {
      title: 'لما تبدأ بأداة نفي، اقلب الفعل',
      rule: 'لو بدأت الجملة بأداة نفي أو شبه نفي (Never, Rarely, Not only, Under no circumstances)، لازم تقلب: الفعل المساعد قبل الفاعل. "Never have I seen..." مش "Never I have seen".',
      good: 'Never have I felt so confident. · Not only did she pass, but she also got top marks.',
      bad: 'Never I have felt so confident. · Not only she passed, but also she got top marks.',
      tip: 'استخدمها في الكتابة الرسمية أو لما تحب توكّد. في الكلام العادي ممكن تبان تقيلة لو زوّدتها.'
    },
    shadow: ['Not only did he call, but he also came.', 'Under no circumstances should you share it.', 'Little did I know what was coming.', 'What I mean is that timing matters.'],
    quiz: [
      { q: 'اختر: Never ___ I felt so confident.', o: ['have', 'I have', 'did have'], c: 0 },
      { q: 'اختر: Not only did she pass, but she ___ got top marks.', o: ['also', 'too', 'as well'], c: 0 },
      { q: 'Little did I know =', o: ['ماكنتش أعرف', 'عرفت كويس', 'كنت متأكد'], c: 0 },
      { q: 'Under no circumstances =', o: ['تحت أي ظرف', 'في كل الحالات', 'ممكن'], c: 0 },
      { q: 'above all =', o: ['قبل كل حاجة', 'فوق الكل', 'بعدين'], c: 0 },
      { q: 'It was Ali ___ solved it.', o: ['that', 'who is', 'which'], c: 0 },
      { q: 'no sooner had he left ___ it rained.', o: ['than', 'then', 'that'], c: 0 },
      { q: 'What I mean is =', o: ['اللي أقصد', 'اللي قلته', 'مش مهم'], c: 0 }
    ]
  },
  {
    id: 'u21', level: 'C1', title: 'الأسلوب الأكاديمي والتحفّظ', titleEn: 'Hedging & academic register',
    goal: 'تتكلم وتكتب بأسلوب محترف: تقول رأيك من غير جزم، وتربط الأفكار بشكل متقدم (مهم جدًا في آيلتس 7+).',
    vocab: [
      { w: 'tend to', a: 'يميل لـ', ex: 'People tend to overestimate risk.' },
      { w: 'arguably', a: 'يمكن القول إن', ex: 'It is arguably the best solution.' },
      { w: 'to some extent', a: 'إلى حد ما', ex: 'I agree to some extent.' },
      { w: 'it is likely that', a: 'من المحتمل إن', ex: 'It is likely that demand will grow.' },
      { w: 'evidence suggests', a: 'الأدلة بتقول', ex: 'Evidence suggests a strong link.' },
      { w: 'a great deal of', a: 'قدر كبير من', ex: 'It requires a great deal of effort.' },
      { w: 'consequently', a: 'وبالتالي', ex: 'Costs rose; consequently, profits fell.' },
      { w: 'nevertheless', a: 'ومع ذلك', ex: 'It is hard; nevertheless, it is possible.' }
    ],
    grammar: {
      title: 'التحفّظ (Hedging) والربط الرسمي',
      rule: 'بدل الجزم (This proves...) استخدم تحفّظ: This suggests / It appears that / tends to / arguably. والربط الرسمي: furthermore، nevertheless، consequently، whereas — دي بترفع درجة الكتابة والكلام الأكاديمي.',
      good: 'The data suggest a clear trend. · It appears that the policy has worked. · Costs rose; consequently, prices increased.',
      bad: 'The data proves everything 100%. · Because costs rose, so consequently profits fell and also prices increased too.',
      tip: 'في آيلتس سبيكينج: "I’d argue that..." و "To some extent, yes, but..." بيدّوا انطباع C1 فورًا.'
    },
    shadow: ['People tend to overestimate risk.', 'I agree to some extent.', 'Evidence suggests a strong link.', 'It is hard; nevertheless, it is possible.'],
    quiz: [
      { q: 'أسلوب متحفّظ:', o: ['This proves X.', 'This suggests X.', 'This is 100% X.'], c: 1 },
      { q: 'consequently =', o: ['وبالتالي', 'رغم ذلك', 'أولًا'], c: 0 },
      { q: 'nevertheless =', o: ['ومع ذلك', 'لذلك', 'أيضًا'], c: 0 },
      { q: 'tend to =', o: ['يميل لـ', 'يرفض', 'ينتهي'], c: 0 },
      { q: 'arguably =', o: ['يمكن القول إن', 'أكيد', 'مستحيل'], c: 0 },
      { q: 'to some extent =', o: ['إلى حد ما', 'بالكامل', 'أبدًا'], c: 0 },
      { q: 'a great deal of +', o: ['اسم غير معدود', 'اسم معدود جمع', 'فعل'], c: 0 },
      { q: 'أي ربط رسمي؟', o: ['furthermore', 'and also too', 'plus'], c: 0 }
    ]
  }
];
