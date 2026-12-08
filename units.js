/* ============================================================
   SpeakSteps — منهج "إنجليزي من الصفر" (A0 → A2)
   بيانات الوحدات فقط. المحتوى أصلي ومكتوب من جديد.
   ============================================================ */
window.UNITS = [
  {
    id: 'u1', level: 'A0', title: 'الحروف والأصوات', titleEn: 'Letters & sounds',
    goal: 'تتعرف على الحروف الـ26 وتنطق الحروف اللي بتتعب فيها المصريين: P / B، V / F، TH، والأصوات القصيرة والطويلة.',
    vocab: [
      { w: 'pen', a: 'قلم', ex: 'This is my pen.' },
      { w: 'bank', a: 'بنك', ex: 'The bank is open.' },
      { w: 'van', a: 'عربية نقل صغيرة', ex: 'My father has a van.' },
      { w: 'fan', a: 'مروحة', ex: 'Please turn on the fan.' },
      { w: 'three', a: 'تلاتة', ex: 'I have three books.' },
      { w: 'tree', a: 'شجرة', ex: 'The tree is tall.' },
      { w: 'ship', a: 'سفينة', ex: 'The ship is big.' },
      { w: 'sheep', a: 'خروف', ex: 'The sheep is white.' }
    ],
    grammar: {
      title: 'الفرق اللي بيفرق',
      rule: 'فيه أصوات مش موجودة في العربي بنطقها غلط دايمًا. أهم 4: /p/ (بشفايف مقفولة ودفعة هوا) مقابل /b/، و/f/ (سنان فوق الشفة) مقابل /v/ (بتهتز)، و/θ/ (السان بين السنان) في three، و/i:/ طويل (ship قصير / sheep طويل).',
      good: 'pen = /pen/ — الشفايف بتقفل وتطلع هوا، مش "بن".',
      bad: 'bank = "بانك" بـ /p/ غلط. bank فيها /b/ بس، بنك زي بنك مصر.',
      tip: 'جرّب: حط إيدك قدام بقك وقول "pen" — لازم تحس بدفعة هوا. لو ماحسستش، إنت بتقول "ben".'
    },
    shadow: ['This is my pen.', 'My father has a van.', 'I have three books.', 'The ship is big.'],
    quiz: [
      { q: 'أنهي كلمة فيها صوت /p/؟', o: ['bank', 'pen', 'van'], c: 1 },
      { q: 'كلمة van بتبدأ بصوت زي:', o: ['f', 'v (فايبريت)', 'b'], c: 1 },
      { q: 'three بتبدأ بـ:', o: ['t عادي', 'th (السان بين السنان)', 's'], c: 1 },
      { q: 'أنهي كلمة فيها /i:/ طويل؟', o: ['ship', 'sheep', 'sit'], c: 1 },
      { q: 'fan بتبدأ بـ:', o: ['/f/', '/v/', '/p/'], c: 0 },
      { q: 'قول "This is my pen" — pen تنطق:', o: ['ben', 'pen بهوا', 'ban'], c: 1 },
      { q: 'bank فيها صوت /p/؟', o: ['أيوه', 'لا، فيها /b/', 'فيها /v/'], c: 1 },
      { q: 'sheep معناها:', o: ['سفينة', 'خروف', 'شجرة'], c: 1 }
    ]
  },
  {
    id: 'u2', level: 'A0', title: 'التحيات والتعريف بنفسك', titleEn: 'Greetings & introducing yourself',
    goal: 'تسلّم وتعرّف نفسك وتقول اسمك منين وبتحب إيه، في 6 جمل بس.',
    vocab: [
      { w: 'Hello', a: 'أهلاً', ex: 'Hello, my name is Ali.' },
      { w: 'Good morning', a: 'صباح الخير', ex: 'Good morning, teacher.' },
      { w: 'My name is', a: 'اسمي', ex: 'My name is Sara.' },
      { w: 'I am from', a: 'أنا من', ex: 'I am from Egypt.' },
      { w: 'Nice to meet you', a: 'تشرفنا', ex: 'Nice to meet you, Sara.' },
      { w: 'I live in', a: 'أنا ساكن في', ex: 'I live in Giza.' },
      { w: 'How are you?', a: 'إزيك؟', ex: 'Hello, how are you?' },
      { w: 'I am fine', a: 'أنا بخير', ex: 'I am fine, thank you.' }
    ],
    grammar: {
      title: 'I am / You are',
      rule: 'في الإنجليزي لازم يبقى فيه فعل دايماً. مع أنا بنقول am، مع إنت/إنتي/إنتم بنقول are، مع هو/هي/هو(جمع) بنقول is. الجملة من غير فعل مابتقفش.',
      good: 'I am a student.  ·  You are my friend.  ·  She is a doctor.',
      bad: 'I student. (ناقص am)  ·  I am student. (ناقص a قبل الوظيفة)',
      tip: 'مع الوظائف بنحط a أو an: I am a teacher. She is an engineer.'
    },
    shadow: ['Hello, my name is Ali.', 'Nice to meet you.', 'I am from Egypt.', 'How are you today?'],
    quiz: [
      { q: 'اختر: I ___ a student.', o: ['is', 'am', 'are'], c: 1 },
      { q: 'اختر: She ___ a doctor.', o: ['is', 'am', 'are'], c: 0 },
      { q: 'انت بتقول اسمك إزاي؟', o: ['I name is Ali', 'My name is Ali', 'Me name Ali'], c: 1 },
      { q: 'اختر: You ___ my friend.', o: ['is', 'am', 'are'], c: 2 },
      { q: 'معنى "Nice to meet you":', o: ['تصبح على خير', 'تشرفنا', 'مع السلامة'], c: 1 },
      { q: 'الصح: I am ___ teacher.', o: ['a', 'an', '—'], c: 0 },
      { q: 'إزاي تقول "أنا من مصر"؟', o: ['I from Egypt', 'I am from Egypt', 'I is Egypt'], c: 1 },
      { q: 'رد على "How are you?"', o: ['Yes, I am', 'I am fine, thank you', 'My name is Ali'], c: 1 }
    ]
  },
  {
    id: 'u3', level: 'A1', title: 'العيلة والأرقام', titleEn: 'Family & numbers',
    goal: 'تتكلم عن عيلتك وتعدّ من 1 لـ 100، وتوصف حد بأبسط شكل.',
    vocab: [
      { w: 'mother', a: 'أم', ex: 'My mother is kind.' },
      { w: 'father', a: 'أب', ex: 'My father works in a bank.' },
      { w: 'brother', a: 'أخ', ex: 'I have one brother.' },
      { w: 'sister', a: 'أخت', ex: 'My sister is ten years old.' },
      { w: 'son', a: 'ابن', ex: 'My son is a student.' },
      { w: 'daughter', a: 'بنت (ابنة)', ex: 'His daughter is small.' },
      { w: 'family', a: 'عيلة', ex: 'We are a family of five.' },
      { w: 'years old', a: 'سنة (في العمر)', ex: 'I am twenty years old.' }
    ],
    grammar: {
      title: 'الملكية: my / your / his / her',
      rule: 'بنقول الحاجة بتاعت مين بكلمة قبل الاسم، مش بنضيف حرف. my (بتاعي)، your (بتاعك)، his (بتاعه)، her (بتاعها)، our (بتاعنا)، their (بتاعهم).',
      good: 'My brother is tall.  ·  Her name is Mona.  ·  Their house is big.',
      bad: 'The brother of me is tall. (طويل وعربي زيادة)  ·  Her name is Mona = اسمها منى (لكن "هو" نستخدم his)',
      tip: 'خد بالك: his = بتاعه (راجل) / her = بتاعها (ست) — ده أشهر غلط للمبتدئين.'
    },
    shadow: ['My mother is kind.', 'I have one brother.', 'My sister is ten years old.', 'We are a family of five.'],
    quiz: [
      { q: 'أختي = ___ sister.', o: ['his', 'my', 'her'], c: 1 },
      { q: 'اسمها منى = ___ name is Mona.', o: ['his', 'her', 'my'], c: 1 },
      { q: 'اختر: My brother ___ tall.', o: ['is', 'are', 'a'], c: 0 },
      { q: 'بنت الابن (daughter) معناها:', o: ['ابن', 'أخت', 'بنت'], c: 2 },
      { q: 'عندي أخ واحد = I ___ one brother.', o: ['have', 'has', 'am'], c: 0 },
      { q: 'أبوه = ___ father.', o: ['her', 'his', 'our'], c: 1 },
      { q: 'Five + two =', o: ['six', 'seven', 'eight'], c: 1 },
      { q: 'عمرها 10 سنين = She is ten years ___.', o: ['age', 'old', 'years'], c: 1 }
    ]
  },
  {
    id: 'u4', level: 'A1', title: 'الحياة اليومية والعادات', titleEn: 'Daily life & habits',
    goal: 'تحكي روتينك اليومي بجمل قصيرة وتستخدم المضارع البسيط صح.',
    vocab: [
      { w: 'wake up', a: 'أصحى', ex: 'I wake up at seven.' },
      { w: 'breakfast', a: 'فطار', ex: 'I eat breakfast at eight.' },
      { w: 'work', a: 'شغل', ex: 'He goes to work by bus.' },
      { w: 'always', a: 'دايماً', ex: 'I always drink coffee.' },
      { w: 'usually', a: 'عادةً', ex: 'We usually walk at night.' },
      { w: 'sometimes', a: 'أحيانًا', ex: 'Sometimes I study late.' },
      { w: 'never', a: 'عمره ما', ex: 'She never eats fast food.' },
      { w: 'go to bed', a: 'أنام', ex: 'I go to bed at eleven.' }
    ],
    grammar: {
      title: 'المضارع البسيط + قاعدة الـ s',
      rule: 'لما تحكي عن حاجة بتعملها كل يوم: I/you/we/they + الفعل زي ما هو. لكن he/she/it بنضيف s للفعل. ودائماً ظرف التكرار (always/usually/sometimes/never) بييجي قبل الفعل.',
      good: 'I wake up at seven.  ·  He goes to work by bus.  ·  She never eats fast food.',
      bad: 'He go to work. (ناقص s)  ·  I always am late. (الترتيب غلط: I am always late)',
      tip: 'مع he/she/it: go → goes، do → does، watch → watches، study → studies.'
    },
    shadow: ['I wake up at seven.', 'He goes to work by bus.', 'She never eats fast food.', 'We usually walk at night.'],
    quiz: [
      { q: 'اختر: He ___ to work by bus.', o: ['go', 'goes', 'going'], c: 1 },
      { q: 'اختر: She ___ eats fast food.', o: ['never', 'not never', 'no'], c: 0 },
      { q: 'أنا أصحى الساعة 7 = I ___ up at seven.', o: ['wake', 'wakes', 'woke'], c: 0 },
      { q: 'study مع he بتبقى:', o: ['studys', 'studies', 'study'], c: 1 },
      { q: 'always معناها:', o: ['عمره ما', 'أحيانًا', 'دايماً'], c: 2 },
      { q: 'أنا عادةً بمشي بالليل = We ___ walk at night.', o: ['usual', 'usually', 'always'], c: 1 },
      { q: 'الصح: She ___ a doctor.', o: ['is', 'are', 'am'], c: 0 },
      { q: 'breakfast =', o: ['عشا', 'فطار', 'غدا'], c: 1 }
    ]
  },
  {
    id: 'u5', level: 'A1', title: 'السؤال والطلب بلطف', titleEn: 'Questions & polite requests',
    goal: 'تسأل وتطلب بلطف، وتفهم الفرق بين do و are في السؤال.',
    vocab: [
      { w: 'Where', a: 'فين', ex: 'Where are you from?' },
      { w: 'What', a: 'إيه', ex: 'What is your name?' },
      { w: 'When', a: 'إمتى', ex: 'When do you study?' },
      { w: 'Could you', a: 'ممكن حضرتك', ex: 'Could you help me?' },
      { w: 'Excuse me', a: 'لو سمحت (لجذب الانتباه)', ex: 'Excuse me, where is the bank?' },
      { w: 'Sorry', a: 'آسف', ex: 'Sorry, I am late.' },
      { w: 'Thank you', a: 'شكرًا', ex: 'Thank you very much.' },
      { w: 'Please', a: 'من فضلك', ex: 'Please sit down.' }
    ],
    grammar: {
      title: 'سؤال بـ do ولا are؟',
      rule: 'لو السؤال فيه فعل عادي (بتعمل حاجة) بنسأل بـ do/does. لو مفيش فعل (بتوصف حد أو حاجة) بنسأل بـ is/are/am. وبنقلب الفعل قبل الفاعل.',
      good: 'Do you work here?  ·  Are you a doctor?  ·  Where do you live?',
      bad: 'You work here? (سؤال بدون do)  ·  Do you a doctor? (المفروض Are you a doctor)',
      tip: 'طلب مؤدب: Could you ... please? أو Would you ... please? أحسن من Give me.'
    },
    shadow: ['Excuse me, where is the bank?', 'Could you help me, please?', 'What is your name?', 'Where do you live?'],
    quiz: [
      { q: 'اختر: ___ you a doctor?', o: ['Do', 'Are', 'Is'], c: 1 },
      { q: 'اختر: ___ you work here?', o: ['Do', 'Are', 'Is'], c: 0 },
      { q: 'طلب مؤدب:', o: ['Give me water', 'Could you give me some water, please?', 'Water!'], c: 1 },
      { q: 'Where معناها:', o: ['إمتى', 'فين', 'ليه'], c: 1 },
      { q: 'اختر: Where ___ you live?', o: ['do', 'are', 'is'], c: 0 },
      { q: 'Excuse me بتتقال:', o: ['لما تفتح كلام مع حد', 'لما تشكره', 'لما تمشي'], c: 0 },
      { q: 'الصح: ___ your name?', o: ['What is', 'What do', 'What are'], c: 0 },
      { q: 'لما تكون اتأخرت تقول:', o: ['Sorry, I am late.', 'Thank you, I am late.', 'Excuse me late.'], c: 0 }
    ]
  },
  {
    id: 'u6', level: 'A1', title: 'الماضي البسيط', titleEn: 'Past simple',
    goal: 'تحكي عن حاجة حصلت امبارح أو السنة اللي فاتت، وتستخدم الأفعال المنتظمة والشاذة.',
    vocab: [
      { w: 'yesterday', a: 'امبارح', ex: 'I was at home yesterday.' },
      { w: 'went', a: 'رحت (ماضي go)', ex: 'We went to the beach.' },
      { w: 'had', a: 'كان معايا (ماضي have)', ex: 'I had a good day.' },
      { w: 'saw', a: 'شفت (ماضي see)', ex: 'I saw my friend.' },
      { w: 'bought', a: 'اشتريت (ماضي buy)', ex: 'She bought a new phone.' },
      { w: 'last week', a: 'الأسبوع اللي فات', ex: 'I studied English last week.' },
      { w: 'was / were', a: 'كان/كانوا', ex: 'They were tired.' },
      { w: 'did', a: 'عمل (للسؤال والنفي)', ex: 'Did you call me?' }
    ],
    grammar: {
      title: 'الفعل + ed، والأفعال الشاذة',
      rule: 'الأفعال العادية بنضيف لها ed: work → worked، play → played، study → studied. لكن فيه أفعال شاذة بتتغير شكلها: go → went، have → had، buy → bought. والسؤال بالنفي بـ did + الفعل الأصلي (بدون ed).',
      good: 'I worked late.  ·  We went to the beach.  ·  I did not call him.',
      bad: 'I workeded.  ·  Did you went? (المفروض Did you go)  ·  I go yesterday.',
      tip: 'مع did الفعل بيرجع لأصله: Did you go? — مش Did you went.'
    },
    shadow: ['I was at home yesterday.', 'We went to the beach.', 'She bought a new phone.', 'Did you call me?'],
    quiz: [
      { q: 'ماضي go:', o: ['goed', 'went', 'gone'], c: 1 },
      { q: 'ماضي buy:', o: ['buyed', 'bought', 'buys'], c: 1 },
      { q: 'اختر: Did you ___ to the party?', o: ['went', 'go', 'going'], c: 1 },
      { q: 'اختر: They ___ tired last night.', o: ['was', 'were', 'are'], c: 1 },
      { q: 'ماضي study:', o: ['studyed', 'studied', 'studies'], c: 1 },
      { q: 'yesterday معناها:', o: ['بكرة', 'امبارح', 'النهاردة'], c: 1 },
      { q: 'نفي: I ___ not call him.', o: ['did', 'was', 'do'], c: 0 },
      { q: 'اختر: I ___ a good day yesterday.', o: ['have', 'had', 'has'], c: 1 }
    ]
  },
  {
    id: 'u7', level: 'A2', title: 'الشغل والمقابلة', titleEn: 'Work & interviews',
    goal: 'تعرف توصف شغلك وتتكلم عن خبرتك في مقابلة بسيطة، وتستخدم I have + الصفة.',
    vocab: [
      { w: 'experience', a: 'خبرة', ex: 'I have five years of experience.' },
      { w: 'manager', a: 'مدير', ex: 'She is the sales manager.' },
      { w: 'team', a: 'فريق', ex: 'I work in a great team.' },
      { w: 'customer', a: 'عميل', ex: 'I talk to customers every day.' },
      { w: 'skill', a: 'مهارة', ex: 'My main skill is communication.' },
      { w: 'salary', a: 'راتب', ex: 'The salary is good.' },
      { w: 'interview', a: 'مقابلة', ex: 'I have an interview tomorrow.' },
      { w: 'responsible for', a: 'مسؤول عن', ex: 'I am responsible for the reports.' }
    ],
    grammar: {
      title: 'I have + خبرة، و I am responsible for',
      rule: 'لما توصف خبرتك: I have + عدد + years of experience + in + مجال. ولما تقول إنت مسؤول عن إيه: I am responsible for + اسم/فعل+ing.',
      good: 'I have three years of experience in sales.  ·  I am responsible for training new staff.',
      bad: 'I have experience 3 years.  ·  I responsible for reports. (ناقص am)',
      tip: 'في المقابلة، الجملة الذهبية: "I have X years of experience in Y, and I am good at Z."'
    },
    shadow: ['I have five years of experience in sales.', 'I work in a great team.', 'I am responsible for the reports.', 'I talk to customers every day.'],
    quiz: [
      { q: 'I have three years ___ experience.', o: ['from', 'of', 'in'], c: 1 },
      { q: 'مسؤول عن = responsible ___', o: ['of', 'for', 'to'], c: 1 },
      { q: 'اختر: I ___ responsible for the reports.', o: ['am', 'is', 'have'], c: 0 },
      { q: 'customer معناها:', o: ['مدير', 'عميل', 'فريق'], c: 1 },
      { q: 'خبرة =', o: ['skill', 'experience', 'salary'], c: 1 },
      { q: 'أنا بشتغل في فريق = I work ___ a team.', o: ['on', 'in', 'at'], c: 1 },
      { q: 'مقابلة =', o: ['interview', 'internet', 'interest'], c: 0 },
      { q: 'أحسن جملة تعريف بنفسك:', o: ['I am Ali, I have 3 years of experience in sales.', 'Me Ali work sales.', 'I Ali experience sales 3.'], c: 0 }
    ]
  },
  {
    id: 'u8', level: 'A2', title: 'السفر والمطار', titleEn: 'Travel & the airport',
    goal: 'تحجز وتسأل عن الطريق في المطار والفندق من غير ما تتوه.',
    vocab: [
      { w: 'ticket', a: 'تذكرة', ex: 'I booked a ticket online.' },
      { w: 'gate', a: 'بوابة', ex: 'Your gate is number 12.' },
      { w: 'luggage', a: 'شنط السفر', ex: 'My luggage is heavy.' },
      { w: 'passport', a: 'باسبور', ex: 'Please show your passport.' },
      { w: 'delay', a: 'تأخير', ex: 'There is a two-hour delay.' },
      { w: 'How much', a: 'بكام', ex: 'How much is a taxi to the city?' },
      { w: 'book (verb)', a: 'يحجز', ex: 'I want to book a room.' },
      { w: 'one way', a: 'ذهاب فقط', ex: 'One way to Cairo, please.' }
    ],
    grammar: {
      title: 'الطلب والسؤال في السفر',
      rule: 'في السفر بنستخدم صيغ ثابتة: "I would like to ..." (أنا عايز)، "How much is ...?" (بكام)، "Where is ...?" (فين). و I would like أرقى من I want.',
      good: 'I would like to book a room.  ·  How much is a ticket to Cairo?  ·  Where is gate 12?',
      bad: 'I want book room.  ·  How much a ticket? (ناقص is)',
      tip: 'I would like = I’d like. أسهل وأسرع في الكلام: "I’d like a coffee, please."'
    },
    shadow: ['I would like to book a room.', 'How much is a ticket to Cairo?', 'Where is gate twelve?', 'My luggage is heavy.'],
    quiz: [
      { q: 'احجز =', o: ['book', 'look', 'cook'], c: 0 },
      { q: 'أنا عايز =', o: ['I want', 'I would like', 'I would like to have'], c: 1 },
      { q: 'اختر: How much ___ a ticket?', o: ['is', 'are', 'do'], c: 0 },
      { q: 'luggage معناها:', o: ['تذكرة', 'شنط', 'باسبور'], c: 1 },
      { q: 'الطيران اتأخر:', o: ['There is a delay.', 'There is a gate.', 'There is a ticket.'], c: 0 },
      { q: 'فين بوابة 12؟', o: ['Where is gate twelve?', 'What is gate 12?', 'Who gate 12?'], c: 0 },
      { q: 'one way معناها:', o: ['ذهاب وعودة', 'ذهاب فقط', 'مجانًا'], c: 1 },
      { q: 'اختر: I ___ like a coffee, please.', o: ['would', 'will', 'am'], c: 0 }
    ]
  },
  {
    id: 'u9', level: 'A2', title: 'الأكيامن والملاحظات', titleEn: 'Opinions & making plans',
    goal: 'تقول رأيك وتتفق مع حد أو تختلف بلطف، وتخطط لحاجة.',
    vocab: [
      { w: 'I think', a: 'أنا شايف/بفكر', ex: 'I think it is a good idea.' },
      { w: 'in my opinion', a: 'في رأيي', ex: 'In my opinion, this is better.' },
      { w: 'agree', a: 'أتفق', ex: 'I agree with you.' },
      { w: 'disagree', a: 'مختلف', ex: 'I am afraid I disagree.' },
      { w: 'maybe', a: 'ممكن', ex: 'Maybe we can meet later.' },
      { w: 'Let’s', a: 'خلينا', ex: 'Let’s go for a walk.' },
      { w: 'How about', a: 'إيه رأيك في', ex: 'How about Friday?' },
      { w: 'sounds good', a: 'فكرة حلوة', ex: 'Sounds good to me.' }
    ],
    grammar: {
      title: 'I agree with / I disagree, والاقتراح',
      rule: 'للرأي: I think (that) + جملة كاملة. للاتفاق: I agree with + شخص/فكرة. للاقتراح: Let’s + فعل أصلي، أو How about + فعل+ing.',
      good: 'I agree with you.  ·  Let’s meet at six.  ·  How about meeting at six?',
      bad: 'I agree you. (ناقص with)  ·  Let’s to meet. (بدون to)  ·  How about meet? (المفروض meeting)',
      tip: 'لو عايز تختلف بلطف: "I see your point, but ..." بدل "No, you are wrong."'
    },
    shadow: ['I think it is a good idea.', 'In my opinion, this is better.', 'Let’s meet at six.', 'Sounds good to me.'],
    quiz: [
      { q: 'أتفق معاك = I agree ___ you.', o: ['to', 'with', 'for'], c: 1 },
      { q: 'خلينا نروح = Let’s ___ .', o: ['to go', 'go', 'going'], c: 1 },
      { q: 'How about ___ at six?', o: ['meet', 'meeting', 'to meet'], c: 1 },
      { q: 'In my opinion معناها:', o: ['في رأيي', 'بصراحة', 'أنا مش متأكد'], c: 0 },
      { q: 'اختلاف بلطف:', o: ['You are wrong.', 'I see your point, but ...', 'No!'], c: 1 },
      { q: 'Sounds good =', o: ['فكرة وحشة', 'فكرة حلوة', 'مش فاهم'], c: 1 },
      { q: 'maybe معناها:', o: ['أكيد', 'ممكن', 'عمره ما'], c: 1 },
      { q: 'اختر: I think it ___ a good idea.', o: ['is', 'are', 'be'], c: 0 }
    ]
  },
  {
    id: 'u10', level: 'A2', title: 'المستقبل والخطط', titleEn: 'Future & plans',
    goal: 'تتكلم عن بكرة والأسبوع الجاي، وتفرّق بين going to (خطة) و will (قرار لحظي).',
    vocab: [
      { w: 'tomorrow', a: 'بكرة', ex: 'I will call you tomorrow.' },
      { w: 'next month', a: 'الشهر الجاي', ex: 'We are going to travel next month.' },
      { w: 'going to', a: 'ناوي/هيعمل', ex: 'I am going to study tonight.' },
      { w: 'will', a: 'هـ (للمستقبل)', ex: 'I will help you.' },
      { w: 'plan', a: 'خطة', ex: 'What is your plan for the weekend?' },
      { w: 'hope', a: 'أتمنى', ex: 'I hope to see you soon.' },
      { w: 'soon', a: 'قريب', ex: 'She will arrive soon.' },
      { w: 'probably', a: 'غالبًا', ex: 'I will probably stay home.' }
    ],
    grammar: {
      title: 'going to (خطة) مقابل will (قرار)',
      rule: 'لو الخطة متفق عليها أو ناوي عليها: am/is/are going to + فعل. لو قرار لحظي أو وعد: will + فعل. والاتنين بيجوا قبل الفعل الأصلي مباشرة.',
      good: 'I am going to study tonight. (خطة)  ·  I will help you. (وعد/قرار)  ·  It will rain. (توقع)',
      bad: 'I going to study. (ناقص am)  ·  I will to help you. (بدون to)  ·  She will goes.',
      tip: 'مش مهم تختار الصح 100% — المهم تتكلم. لكن "I’m going to" أكتر طبيعية للخطط.'
    },
    shadow: ['I am going to study tonight.', 'I will call you tomorrow.', 'We are going to travel next month.', 'I hope to see you soon.'],
    quiz: [
      { q: 'خطة: I ___ going to study.', o: ['am', 'is', 'will'], c: 0 },
      { q: 'وعد: I ___ help you.', o: ['will', 'am', 'going'], c: 0 },
      { q: 'اختر: She ___ arrives soon.', o: ['will', 'is', 'going'], c: 0 },
      { q: 'tomorrow معناها:', o: ['امبارح', 'بكرة', 'النهاردة'], c: 1 },
      { q: 'الصح: They are going ___ travel.', o: ['to', 'for', '—'], c: 0 },
      { q: 'hope معناها:', o: ['أتمنى', 'أكره', 'أنسى'], c: 0 },
      { q: 'probably =', o: ['أكيد', 'غالبًا', 'عمره ما'], c: 1 },
      { q: 'أي جملة غلط؟', o: ['She will goes.', 'She will go.', 'She is going to go.'], c: 0 }
    ]
  }
];
