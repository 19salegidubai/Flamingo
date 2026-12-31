import { Lesson } from '../types/flamingo';

export const LESSONS: Lesson[] = [
  // ================= A1 FREE =================
  {
    id: 'a1-vocab-daily',
    level: 'A1',
    chapterFa: 'فصل ۱ · شروع گفتگو',
    titleFa: 'واژگان کلیدی زندگی روزمره',
    titleEn: 'Everyday Essentials',
    category: 'vocabulary',
    durationMin: 6,
    xpReward: 25,
    tier: 'free',
    summaryFa: 'شش واژه پرکاربرد روزانه همراه با تلفظ صوتی، مثال کاربردی و مرور هوشمند.',
    vocabIds: ['v-a1-1', 'v-a1-2', 'v-a1-3', 'v-a1-4', 'v-a1-5', 'v-a1-6'],
    quiz: [
      {
        id: 'q-a1-v1',
        promptFa: 'کدام واژه به معنای «عادت» است؟',
        options: ['quiet', 'habit', 'borrow', 'morning'],
        correctIndex: 1,
        explanationFa: 'کلمه habit یعنی عادت یا روتین روزانه؛ مثل a good habit.',
      },
      {
        id: 'q-a1-v2',
        promptFa: 'متضاد واژه friendly چیست؟',
        options: ['quiet', 'healthy', 'unfriendly', 'early'],
        correctIndex: 2,
        explanationFa: 'پیشوند un- در unfriendly معنای صفت را منفی می‌کند (ناصمیمی).',
      },
      {
        id: 'q-a1-v3',
        promptFa: 'جمله را کامل کنید: Can I ___ your book?',
        options: ['borrow', 'quiet', 'morning', 'healthy'],
        correctIndex: 0,
        explanationFa: 'برای «قرض گرفتن» از borrow و برای «قرض دادن» از lend استفاده می‌کنیم.',
      },
    ],
  },
  {
    id: 'a1-grammar-pronouns-be',
    level: 'A1',
    chapterFa: 'فصل ۱ · شروع گفتگو',
    titleFa: 'ضمایر شخصی و فعل بودن (to be)',
    titleEn: 'Personal Pronouns & Verb to be',
    category: 'grammar',
    durationMin: 7,
    xpReward: 25,
    tier: 'free',
    summaryFa: 'آموزش پایه‌ترین ساختار زبان انگلیسی برای معرفی خود و دیگران.',
    grammarSections: [
      {
        titleFa: '۱. ضمایر شخصی فاعلی (Personal Pronouns)',
        explanationFa:
          'ضمایر فاعلی جایگزین اسم شخص یا شیء در ابتدای جمله می‌شوند. توجه کنید که pronoun «I» همیشه با حرف بزرگ نوشته می‌شود.',
        formula: 'I (من) · You (تو/شما) · He/She/It (او/آن) · We (ما) · They (آن‌ها)',
        examples: [
          { en: 'I am a student.', fa: 'من دانشجو هستم.' },
          { en: 'She is my sister.', fa: 'او خواهر من است.' },
          { en: 'They are from Tehran.', fa: 'آن‌ها اهل تهران هستند.' },
        ],
      },
      {
        titleFa: '۲. صرف فعل بودن (am / is / are)',
        explanationFa:
          'فعل to be در زمان حال به سه شکل می‌آید. برای ساختن جمله منفی کافی است not را بعد از فعل بیاورید.',
        formula: 'I → am · He/She/It → is · You/We/They → are',
        examples: [
          { en: 'He is not busy today.', fa: 'او امروز سرش شلوغ نیست.', noteFa: 'فرم کوتاه: isn’t' },
          { en: 'Are you ready?', fa: 'آیا آماده‌ای؟', noteFa: 'برای سوالی، فعل قبل از فاعل می‌آید.' },
          { en: 'We are happy to be here.', fa: 'خوشحالیم که اینجا هستیم.' },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-a1-g1',
        promptFa: 'کدام فعل برای فاعل We درست است؟',
        options: ['am', 'is', 'are', 'be'],
        correctIndex: 2,
        explanationFa: 'برای ضمایر جمع (we, you, they) همیشه از are استفاده می‌کنیم.',
      },
      {
        id: 'q-a1-g2',
        promptFa: 'شکل سوالی جمله She is a doctor کدام است؟',
        options: ['She is a doctor?', 'Is she a doctor?', 'Are she a doctor?', 'Does she a doctor?'],
        correctIndex: 1,
        explanationFa: 'در جملات دارای فعل to be، برای سوالی کردن جای فاعل و فعل عوض می‌شود.',
      },
    ],
  },
  {
    id: 'a1-grammar-present-simple',
    level: 'A1',
    chapterFa: 'فصل ۲ · عادت‌های روزانه',
    titleFa: 'زمان حال ساده (Present Simple)',
    titleEn: 'Present Simple & Daily Routines',
    category: 'grammar',
    durationMin: 8,
    xpReward: 30,
    tier: 'free',
    summaryFa: 'بیان عادت‌ها، واقعیت‌های علمی و برنامه‌های تکراری همراه با کاربرد s سوم‌شخص.',
    grammarSections: [
      {
        titleFa: 'ساختار جمله مثبت',
        explanationFa:
          'برای همه ضمایر از شکل ساده فعل استفاده می‌کنیم، به جز سوم‌شخص مفرد (he, she, it) که فعل پسوند s یا es می‌گیرد.',
        formula: 'Subject + Base Verb (+ s/es for he/she/it)',
        examples: [
          { en: 'I study English every night.', fa: 'من هر شب انگلیسی می‌خوانم.' },
          { en: 'Ali works at a quiet café.', fa: 'علی در یک کافه آرام کار می‌کند.' },
        ],
      },
      {
        titleFa: 'منفی و سوالی با do / does',
        explanationFa:
          'وقتی does وارد جمله می‌شود، s سوم‌شخص از انتهای فعل اصلی برداشته می‌شود.',
        formula: 'Do/Does + Subject + Base Verb?',
        examples: [
          { en: 'She does not drink coffee.', fa: 'او قهوه نمی‌نوشد.' },
          { en: 'Do you live near the park?', fa: 'آیا نزدیک پارک زندگی می‌کنی؟' },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-a1-ps1',
        promptFa: 'جمله درست کدام است؟',
        options: [
          'He work in a hospital.',
          'He works in a hospital.',
          'He does works in a hospital.',
          'He working in a hospital.',
        ],
        correctIndex: 1,
        explanationFa: 'برای فاعل سوم‌شخص مفرد (He) در حال ساده، فعل اصلی باید s بگیرد.',
      },
      {
        id: 'q-a1-ps2',
        promptFa: 'فرم منفی جمله She likes tea کدام است؟',
        options: [
          'She don’t like tea.',
          'She doesn’t likes tea.',
          'She doesn’t like tea.',
          'She isn’t like tea.',
        ],
        correctIndex: 2,
        explanationFa: 'بعد از doesn’t فعل همیشه به شکل ساده (like) بدون s برمی‌گردد.',
      },
    ],
  },
  {
    id: 'a1-listening-cafe',
    level: 'A1',
    chapterFa: 'فصل ۲ · عادت‌های روزانه',
    titleFa: 'درک شنیداری: سفارش در کافه',
    titleEn: 'At the Coffee Shop',
    category: 'listening',
    durationMin: 5,
    xpReward: 25,
    tier: 'free',
    summaryFa: 'مکالمه کوتاه صوتی با سرعت عادی و آرام برای تقویت گوش.',
    listeningTitleFa: 'گفتگوی مینا با باریستا',
    listeningScriptEn:
      'Good morning! Can I have a medium latte and one fresh croissant, please? Sure, would you like it hot or iced? Hot, please. That will be six dollars. Thank you, have a lovely morning!',
    quiz: [
      {
        id: 'q-a1-l1',
        promptFa: 'مشتری چه نوشیدنی سفارش می‌دهد؟',
        options: ['چای سبز', 'لاته متوسط گرم', 'آب پرتقال سرد', 'اسپرسو دوبل'],
        correctIndex: 1,
        explanationFa: 'در مکالمه می‌گوید: a medium latte و سپس Hot, please.',
      },
      {
        id: 'q-a1-l2',
        promptFa: 'مبلغ کل سفارش چقدر است؟',
        options: ['چهار دلار', 'پنج دلار', 'شش دلار', 'هشت دلار'],
        correctIndex: 2,
        explanationFa: 'فروشنده می‌گوید: That will be six dollars.',
      },
    ],
  },
  {
    id: 'a1-reading-morning',
    level: 'A1',
    chapterFa: 'فصل ۳ · خواندن و نوشتن',
    titleFa: 'خواندن: صبح آرام سارا',
    titleEn: 'Sara’s Calm Morning',
    category: 'reading',
    durationMin: 6,
    xpReward: 25,
    tier: 'free',
    summaryFa: 'یک متن کوتاه سطح A1 همراه با ترجمه فارسی و سوال درک مطلب.',
    readingPassageEn:
      'Sara wakes up at seven o’clock every morning. First, she opens the window and drinks a glass of water. Then she makes breakfast and listens to quiet music. Before leaving home, she reviews five English words. This simple habit helps her feel calm and ready for the day.',
    readingTranslationFa:
      'سارا هر صبح ساعت هفت بیدار می‌شود. ابتدا پنجره را باز می‌کند و یک لیوان آب می‌نوشد. سپس صبحانه درست می‌کند و به موسیقی آرام گوش می‌دهد. قبل از خروج از خانه، پنج واژه انگلیسی مرور می‌کند. این عادت ساده به او کمک می‌کند آرام و آماده روزش باشد.',
    quiz: [
      {
        id: 'q-a1-r1',
        promptFa: 'سارا هر صبح قبل از خروج از خانه چه کاری انجام می‌دهد؟',
        options: [
          'به باشگاه می‌رود',
          'پنج واژه انگلیسی مرور می‌کند',
          'با دوستش تماس می‌گیرد',
          'تلویزیون تماشا می‌کند',
        ],
        correctIndex: 1,
        explanationFa: 'در متن آمده: Before leaving home, she reviews five English words.',
      },
    ],
  },
  {
    id: 'a1-writing-intro',
    level: 'A1',
    chapterFa: 'فصل ۳ · خواندن و نوشتن',
    titleFa: 'نوشتن: معرفی کوتاه خودت',
    titleEn: 'Write a Short Self-Introduction',
    category: 'writing',
    durationMin: 7,
    xpReward: 30,
    tier: 'free',
    summaryFa: 'با کمک بانک واژگان، سه جمله انگلیسی دقیق برای معرفی خودتان بنویسید.',
    writingPromptFa:
      'در ۳ جمله کوتاه به انگلیسی خودتان را معرفی کنید: نام، شهر محل زندگی و یک عادت یا علاقه روزانه.',
    writingChecklistFa: [
      'استفاده صحیح از فعل am برای معرفی نام',
      'نوشتن ضمیر I با حرف بزرگ در همه جملات',
      'پایان دادن به هر جمله با نقطه (.)',
    ],
    writingWordBank: ['Hello', 'My name is', 'I live in', 'I enjoy', 'every morning', 'friendly'],
    writingModelAnswerEn:
      'Hello! My name is Amir. I live in Shiraz and I work as a designer. Every morning, I enjoy drinking tea and learning English.',
    quiz: [
      {
        id: 'q-a1-w1',
        promptFa: 'کدام جمله برای معرفی شهر زندگی درست است؟',
        options: ['I am live in Tabriz.', 'I live in Tabriz.', 'Me live in Tabriz.', 'I lives in Tabriz.'],
        correctIndex: 1,
        explanationFa: 'برای حال ساده با فاعل I به فعل am نیازی نیست: I live in Tabriz.',
      },
    ],
  },

  // ================= A2 FREE =================
  {
    id: 'a2-grammar-continuous-past',
    level: 'A2',
    chapterFa: 'فصل ۱ · زمان‌های کاربردی',
    titleFa: 'حال استمراری و گذشته ساده',
    titleEn: 'Present Continuous & Past Simple',
    category: 'grammar',
    durationMin: 9,
    xpReward: 35,
    tier: 'free',
    summaryFa: 'تفاوت کارهایی که همین حالا در حال انجام است با اتفاق‌های تمام‌شده در گذشته.',
    grammarSections: [
      {
        titleFa: '۱. حال استمراری (Present Continuous)',
        explanationFa:
          'برای کارهایی که دقیقاً در لحظه صحبت یا در این بازه موقت در حال انجام است استفاده می‌شود.',
        formula: 'am / is / are + verb-ing',
        examples: [
          { en: 'I am reading a great article right now.', fa: 'همین الان مشغول خواندن یک مقاله عالی هستم.' },
          { en: 'They are planning a weekend trip.', fa: 'آن‌ها در حال برنامه‌ریزی برای یک سفر آخر هفته هستند.' },
        ],
      },
      {
        titleFa: '۲. گذشته ساده (Past Simple)',
        explanationFa:
          'برای بیان کارهای تمام‌شده در زمان مشخصی از گذشته. افعال باقاعده ed می‌گیرند و افعال بی‌قاعده شکل مخصوص دارند.',
        formula: 'Subject + Past Verb (V2) · Did + Subject + Base Verb?',
        examples: [
          { en: 'We visited Mashhad last summer.', fa: 'تابستان گذشته به مشهد سفر کردیم.' },
          { en: 'Did you finish the lesson yesterday?', fa: 'آیا دیروز درس را تمام کردی؟' },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-a2-g1',
        promptFa: 'کدام گزینه برای قید زمانی right now درست است؟',
        options: ['She writes', 'She wrote', 'She is writing', 'She write'],
        correctIndex: 2,
        explanationFa: 'قید right now نشان‌دهنده کاری است که همین حالا در حال انجام است (حال استمراری).',
      },
      {
        id: 'q-a2-g2',
        promptFa: 'شکل سوالی جمله They went home کدام است؟',
        options: ['Did they went home?', 'Did they go home?', 'Do they went home?', 'Were they go home?'],
        correctIndex: 1,
        explanationFa: 'پس از فعل کمکی Did همیشه فعل اصلی به صورت ساده (go) می‌آید.',
      },
    ],
  },
  {
    id: 'a2-vocab-travel',
    level: 'A2',
    chapterFa: 'فصل ۱ · زمان‌های کاربردی',
    titleFa: 'واژگان سفر و تصمیم‌گیری',
    titleEn: 'Travel & Everyday Decisions',
    category: 'vocabulary',
    durationMin: 6,
    xpReward: 30,
    tier: 'free',
    summaryFa: 'لغات ضروری برای توصیف مسیرها، برنامه‌ریزی و ویژگی‌های رفتاری.',
    vocabIds: ['v-a2-1', 'v-a2-2', 'v-a2-3', 'v-a2-4', 'v-a2-5', 'v-a2-6'],
    quiz: [
      {
        id: 'q-a2-v1',
        promptFa: 'معنای دقیق واژه schedule چیست؟',
        options: ['تصمیم', 'برنامه زمانی', 'سفر دریایی', 'مکان شلوغ'],
        correctIndex: 1,
        explanationFa: 'schedule یعنی برنامه زمانی یا جدول ساعت کارها و جلسات.',
      },
      {
        id: 'q-a2-v2',
        promptFa: 'متضاد واژه crowded کدام است؟',
        options: ['noisy', 'empty', 'busy', 'fast'],
        correctIndex: 1,
        explanationFa: 'crowded یعنی شلوغ؛ متضاد آن empty (خالی) یا spacious (جادار) است.',
      },
    ],
  },
  {
    id: 'a2-grammar-future-articles-prep',
    level: 'A2',
    chapterFa: 'فصل ۲ · دقت در ساختار',
    titleFa: 'زمان‌های آینده، حروف تعریف و حروف اضافه',
    titleEn: 'Future Forms, Articles & Prepositions',
    category: 'grammar',
    durationMin: 10,
    xpReward: 35,
    tier: 'free',
    summaryFa: 'مرور تفاوت will و going to، کاربرد a/an/the و حروف اضافه زمان و مکان (in/on/at).',
    grammarSections: [
      {
        titleFa: '۱. آینده با will و be going to',
        explanationFa:
          'برای تصمیم‌های آنی و وعده‌ها از will و برای برنامه‌های از پیش‌تعیین‌شده از be going to استفاده کنید.',
        formula: 'will + V1 · am/is/are + going to + V1',
        examples: [
          { en: 'I will call you back in ten minutes.', fa: 'ده دقیقه دیگر با تو تماس می‌گیرم.' },
          { en: 'We are going to start a new course next week.', fa: 'هفته آینده قصد داریم دوره جدیدی شروع کنیم.' },
        ],
      },
      {
        titleFa: '۲. حروف تعریف (Articles: a / an / the)',
        explanationFa:
          'برای اسم‌های مفرد ناشناخته از a/an (بر اساس صدای اول کلمه) و برای چیزهای مشخص یا یکتا از the استفاده می‌کنیم.',
        examples: [
          { en: 'I bought an umbrella. The umbrella is blue.', fa: 'یک چتر خریدم. آن چتر آبی است.' },
        ],
      },
      {
        titleFa: '۳. حروف اضافه زمان (Prepositions: in / on / at)',
        explanationFa:
          'برای ساعت دقیق at، برای روز و تاریخ on، و برای ماه، فصل و سال از in استفاده کنید.',
        formula: 'at 8:00 · on Monday · in April / in 2026',
        examples: [
          { en: 'Our English class starts at 6 PM on Tuesday.', fa: 'کلاس انگلیسی ما سه‌شنبه ساعت ۶ عصر شروع می‌شود.' },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-a2-f1',
        promptFa: 'کدام حرف اضافه برای ساعت ۷ صبح درست است؟',
        options: ['in', 'on', 'at', 'to'],
        correctIndex: 2,
        explanationFa: 'برای زمان‌های دقیق و ساعت‌ها همیشه از at استفاده می‌کنیم.',
      },
      {
        id: 'q-a2-f2',
        promptFa: 'قبل از کلمه hour کدام حرف تعریف می‌آید؟',
        options: ['a', 'an', 'the', 'هیچ‌کدام'],
        correctIndex: 1,
        explanationFa: 'حرف h در hour بی‌صداست و واژه با صدای مصوت شروع می‌شود؛ پس an hour درست است.',
      },
    ],
  },

  // ================= B1 PRO =================
  {
    id: 'b1-grammar-modals-structure',
    level: 'B1',
    chapterFa: 'فصل ۱ · مهارت ارتباط حرفه‌ای',
    titleFa: 'افعال کمکی ناقص و ساختارهای جمله',
    titleEn: 'Modal Verbs & Sentence Structures',
    category: 'grammar',
    durationMin: 10,
    xpReward: 40,
    tier: 'pro',
    summaryFa: 'تسلط بر should، must، might، could و ترکیب جملات با ربط‌دهنده‌های منطقی.',
    grammarSections: [
      {
        titleFa: 'افعال کمکی ناقص (Modal Verbs)',
        explanationFa:
          'این افعال همیشه با شکل ساده فعل بدون to همراه می‌شوند و برای توصیه، اجبار، توانایی و احتمال کاربرد دارند.',
        formula: 'should (توصیه) · must (اجبار) · might (احتمال) · could (توانایی/درخواست محترمانه)',
        examples: [
          { en: 'You should review older words every week.', fa: 'بهتر است هر هفته واژگان قدیمی‌تر را مرور کنی.' },
          { en: 'It might rain later this evening.', fa: 'ممکن است امشب کمی باران ببارد.' },
        ],
      },
      {
        titleFa: 'ساختارهای جمله مرکب و پیچیده',
        explanationFa:
          'برای اتصال ایده‌ها از although (هرچند)، because (زیرا) و however (با این حال) استفاده کنید.',
        examples: [
          { en: 'Although he was tired, he finished his daily mission.', fa: 'هرچند خسته بود، مأموریت روزانه‌اش را تمام کرد.' },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-b1-m1',
        promptFa: 'کدام جمله از نظر گرامری صحیح است؟',
        options: ['She must to leave early.', 'She musts leave early.', 'She must leave early.', 'She must leaving early.'],
        correctIndex: 2,
        explanationFa: 'افعال کمکی ناقص (modal verbs) هرگز s نمی‌گیرند و فعل بعد از آن‌ها ساده است.',
      },
    ],
  },
  {
    id: 'b1-vocab-growth',
    level: 'B1',
    chapterFa: 'فصل ۱ · مهارت ارتباط حرفه‌ای',
    titleFa: 'واژگان رشد فردی و محیط کار',
    titleEn: 'Career & Consistency Vocabulary',
    category: 'vocabulary',
    durationMin: 7,
    xpReward: 35,
    tier: 'pro',
    summaryFa: 'لغات کلیدی برای بیان هدف، تعهد، اعتماد و موفقیت در سطح متوسط.',
    vocabIds: ['v-b1-1', 'v-b1-2', 'v-b1-3', 'v-b1-4', 'v-b1-5'],
    quiz: [
      {
        id: 'q-b1-v1',
        promptFa: 'معنای واژه consistent چیست؟',
        options: ['موقت', 'پیوسته و منظم', 'تصادفی', 'مبهم'],
        correctIndex: 1,
        explanationFa: 'consistent به معنای استمرار و ثبات در انجام یک کار یا کیفیت است.',
      },
    ],
  },

  // ================= B2 PRO =================
  {
    id: 'b2-vocab-critical',
    level: 'B2',
    chapterFa: 'فصل ۱ · تفکر و گفت‌وگوی عمیق',
    titleFa: 'واژگان تحلیل و مذاکره',
    titleEn: 'Critical Thinking & Clarity',
    category: 'vocabulary',
    durationMin: 8,
    xpReward: 45,
    tier: 'pro',
    summaryFa: 'لغات دقیق برای ارائه استدلال، بیان دیدگاه و شفاف‌سازی در محیط‌های حرفه‌ای.',
    vocabIds: ['v-b2-1', 'v-b2-2', 'v-b2-3', 'v-b2-4'],
    quiz: [
      {
        id: 'q-b2-v1',
        promptFa: 'کدام واژه به معنای «تاب‌آور» است؟',
        options: ['inevitable', 'resilient', 'clarify', 'crowded'],
        correctIndex: 1,
        explanationFa: 'resilient یعنی فرد یا سیستمی که پس از سختی سریع خود را بازسازی می‌کند.',
      },
    ],
  },
  {
    id: 'b2-listening-work',
    level: 'B2',
    chapterFa: 'فصل ۱ · تفکر و گفت‌وگوی عمیق',
    titleFa: 'درک شنیداری: بازخورد تیمی',
    titleEn: 'Constructive Team Feedback',
    category: 'listening',
    durationMin: 7,
    xpReward: 45,
    tier: 'pro',
    summaryFa: 'گوش دادن به یک گفت‌وگوی کوتاه کاری و تشخیص نکته اصلی و لحن گوینده.',
    listeningTitleFa: 'جمع‌بندی جلسه طراحی',
    listeningScriptEn:
      'Thank you for sharing the updated layout. From a user perspective, the navigation feels much cleaner now. Could you clarify how we plan to handle offline notifications? Once that detail is settled, we will be ready to move forward.',
    quiz: [
      {
        id: 'q-b2-l1',
        promptFa: 'گوینده درباره چه بخشی درخواست توضیح شفاف دارد؟',
        options: ['رنگ دکمه‌ها', 'مدیریت اعلان‌های آفلاین', 'قیمت اشتراک', 'سرعت بارگذاری عکس‌ها'],
        correctIndex: 1,
        explanationFa: 'در متن صوتی می‌گوید: Could you clarify how we plan to handle offline notifications?',
      },
    ],
  },

  // ================= C1 PRO =================
  {
    id: 'c1-grammar-advanced',
    level: 'C1',
    chapterFa: 'فصل ۱ · گرامر پیشرفته و سبک',
    titleFa: 'گرامر پیشرفته: وارونگی و تأکید',
    titleEn: 'Inversion & Emphatic Structures',
    category: 'grammar',
    durationMin: 12,
    xpReward: 55,
    tier: 'pro',
    summaryFa: 'کاربرد ساختارهای تاکیدی رسمی مانند Never have I و Not only در نوشتار و سخنرانی حرفه‌ای.',
    grammarSections: [
      {
        titleFa: 'وارونگی منفی (Negative Inversion)',
        explanationFa:
          'وقتی قیدهای منفی یا محدودکننده در ابتدای جمله قرار می‌گیرند، جای فاعل و فعل کمکی برای ایجاد تأکید رسمی عوض می‌شود.',
        formula: 'Never / Seldom / Not only + Auxiliary Verb + Subject + Main Verb',
        examples: [
          {
            en: 'Never have I seen such a lucid explanation.',
            fa: 'هرگز چنین توضیح روشن و دقیقی ندیده بودم.',
          },
          {
            en: 'Not only did she lead the project, but she also mentored new hires.',
            fa: 'او نه‌تنها پروژه را هدایت کرد، بلکه به نیروهای جدید هم راهنمایی داد.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q-c1-g1',
        promptFa: 'کدام گزینه ساختار وارونگی صحیح دارد؟',
        options: [
          'Seldom he arrives late.',
          'Seldom does he arrive late.',
          'Seldom he does arrive late.',
          'Seldom arrives he late.',
        ],
        correctIndex: 1,
        explanationFa: 'با شروع جمله با قید منفی Seldom، فعل کمکی does قبل از فاعل قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'c1-vocab-nuance',
    level: 'C1',
    chapterFa: 'فصل ۱ · گرامر پیشرفته و سبک',
    titleFa: 'واژگان بیان شیوا و ظریف',
    titleEn: 'Nuance & Eloquence',
    category: 'vocabulary',
    durationMin: 8,
    xpReward: 50,
    tier: 'pro',
    summaryFa: 'ارتقای دقت واژگانی در نوشتار تحلیلی و سخنرانی‌های حرفه‌ای.',
    vocabIds: ['v-c1-1', 'v-c1-2', 'v-c1-3'],
    quiz: [
      {
        id: 'q-c1-v1',
        promptFa: 'معنای دقیق واژه pragmatic چیست؟',
        options: ['خیال‌پرداز', 'عمل‌گرا و واقع‌بین', 'مردد', 'پیچیده'],
        correctIndex: 1,
        explanationFa: 'pragmatic یعنی رویکرد عملی و متناسب با شرایط واقعی.',
      },
    ],
  },

  // ================= C2 PRO =================
  {
    id: 'c2-reading-proficiency',
    level: 'C2',
    chapterFa: 'فصل ۱ · تسلط و تحلیل متن',
    titleFa: 'خواندن و واژگان سطح تسلط',
    titleEn: 'Clarity in an Age of Noise',
    category: 'reading',
    durationMin: 11,
    xpReward: 60,
    tier: 'pro',
    summaryFa: 'تحلیل نثر ادبی و واژگان دقیق سطح C2 برای درک عمیق‌تر متون پیچیده.',
    vocabIds: ['v-c2-1', 'v-c2-2'],
    readingPassageEn:
      'In an era where rapid commentary is ubiquitous, lucid thinking has become a rare advantage. Fluency is not measured by the volume of ornate words one remembers, but by the precision with which a speaker matches thought to language without losing nuance.',
    readingTranslationFa:
      'در دورانی که اظهارنظرهای شتاب‌زده همه‌جا حاضر است، تفکر زلال و روشن به مزیتی کمیاب تبدیل شده است. تسلط زبانی با تعداد واژه‌های پرطمطراقی که به یاد می‌سپاریم سنجیده نمی‌شود، بلکه با دقتی است که گوینده اندیشه را بدون از دست دادن ظرافت معنایی به زبان پیوند می‌دهد.',
    quiz: [
      {
        id: 'q-c2-r1',
        promptFa: 'پیام اصلی متن درباره معیار تسلط زبانی چیست؟',
        options: [
          'استفاده از جملات بسیار طولانی',
          'حفظ کردن واژه‌های پیچیده و نادر',
          'دقت در انتقال اندیشه همراه با حفظ ظرافت معنایی',
          'صحبت کردن با سرعت بالا',
        ],
        correctIndex: 2,
        explanationFa: 'نویسنده تاکید می‌کند تسلط واقعی در پیوند دقیق فکر با زبان بدون حذف ظرافت‌هاست.',
      },
    ],
  },
];
