/* ============ DATA ============ */
const FIELDS = [
  { id:'content', svg:'<svg viewBox="0 0 24 24"><path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/></svg>', ar:'محتوى وتسويق', en:'Content & Marketing',
    shortAr:'بوستات، حملات، استراتيجية', shortEn:'Posts, campaigns, strategy',
    types:[{ar:'بوست/تصميم محتوى واحد',en:'Single post'},{ar:'خطة محتوى شهرية',en:'Monthly content plan'},{ar:'حملة إعلانية كاملة',en:'Full ad campaign'},{ar:'إدارة محتوى شهرية',en:'Monthly content management'}]},
  { id:'webdev', svg:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/><path d="M9.5 12.5 7.5 14.5l2 2"/><path d="M14.5 12.5l2 2-2 2"/></svg>', ar:'تطوير مواقع', en:'Web Development',
    shortAr:'لاندنج، متجر، نظام', shortEn:'Landing, store, system',
    types:[{ar:'صفحة تعريفية (لاندنج)',en:'Landing page'},{ar:'موقع شركة 5-8 صفحات',en:'Company site, 5-8 pages'},{ar:'متجر إلكتروني',en:'Online store'},{ar:'نظام أو لوحة تحكم',en:'System / dashboard'}]},
  { id:'design', svg:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="11" height="11" rx="2.5"/><circle cx="15" cy="15" r="5.5"/></svg>', ar:'تصميم وهوية', en:'Design & Branding',
    shortAr:'هوية، سوشيال، واجهات', shortEn:'Identity, social, UI',
    types:[{ar:'تصميم واحد (بوست/بانر)',en:'Single design'},{ar:'هوية بصرية كاملة',en:'Full visual identity'},{ar:'تصميم واجهة تطبيق/موقع',en:'App or site UI'},{ar:'بروشور أو كتالوج',en:'Brochure / catalog'}]},
  { id:'video', svg:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10.5 9.5l4.5 2.5-4.5 2.5z"/></svg>', ar:'مونتاج فيديو', en:'Video Editing',
    shortAr:'ريلز، إعلانات، كورسات', shortEn:'Reels, ads, courses',
    types:[{ar:'ريل 30-60 ثانية',en:'Reel, 30-60s'},{ar:'فيديو إعلاني قصير',en:'Short ad video'},{ar:'فيديو يوتيوب طويل',en:'Long YouTube video'},{ar:'كورس أو سلسلة فيديوهات',en:'Course / series'}]},
  { id:'social', svg:'<svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/></svg>', ar:'سوشيال ميديا', en:'Social Media',
    shortAr:'إدارة حسابات ونمو', shortEn:'Account management',
    types:[{ar:'خطة سوشيال شهرية',en:'Monthly social plan'},{ar:'إدارة حساب شهريًا',en:'Monthly account management'},{ar:'إدارة + تصوير وتصميم',en:'Management + photo & design'},{ar:'حملة نمو وتفاعل',en:'Growth campaign'}]},
  { id:'writing', svg:'<svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"/><path d="M14 3.5v4h4"/><path d="M9 13h6"/><path d="M9 16.5h4"/></svg>', ar:'كتابة ومحتوى نصي', en:'Writing & Copy',
    shortAr:'مقالات، لاندنج، إعلانات', shortEn:'Articles, landing, ads',
    types:[{ar:'مقال SEO',en:'SEO article'},{ar:'نصوص صفحة هبوط',en:'Landing page copy'},{ar:'سلسلة مقالات شهرية',en:'Monthly article series'},{ar:'نصوص إعلانات وسوشيال',en:'Ad & social copy'}]},
  { id:'translate', svg:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><ellipse cx="12" cy="12" rx="4" ry="8.5"/></svg>', ar:'ترجمة', en:'Translation',
    shortAr:'مستندات، مواقع، محتوى', shortEn:'Docs, sites, content',
    types:[{ar:'مقال أو صفحة قصيرة',en:'Short article or page'},{ar:'مستند قانوني/رسمي',en:'Legal document'},{ar:'ترجمة موقع كامل',en:'Full website'},{ar:'ترجمة مستمرة شهرية',en:'Monthly ongoing'}]},
  { id:'photo', svg:'<svg viewBox="0 0 24 24"><path d="M4 8.5h3L8.5 6h7L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>', ar:'تصوير', en:'Photography',
    shortAr:'منتجات، بورتريه، أحداث', shortEn:'Products, portraits, events',
    types:[{ar:'جلسة شخصية',en:'Portrait session'},{ar:'تصوير منتجات',en:'Product shoot'},{ar:'تغطية حدث',en:'Event coverage'},{ar:'باكدج شهري للشركات',en:'Monthly business package'}]},
  { id:'consult', svg:'<svg viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.4 10.9c.5.4.9 1.1.9 1.8V16h5v-.3c0-.7.4-1.4.9-1.8A6 6 0 0 0 12 3z"/></svg>', ar:'استشارات', en:'Consulting',
    shortAr:'جلسات، خطط، مراجعة', shortEn:'Sessions, plans, audits',
    types:[{ar:'جلسة استشارية (ساعة)',en:'Single session (1h)'},{ar:'خطة تسويق أو نمو',en:'Marketing / growth plan'},{ar:'مراجعة شاملة للمشروع',en:'Full project audit'},{ar:'متابعة شهرية مستمرة',en:'Monthly retainer'}]},
  { id:'custom', svg:'<svg viewBox="0 0 24 24"><path d="M4 7.5h9"/><path d="M18 7.5h2"/><circle cx="15.5" cy="7.5" r="2.5"/><path d="M4 16.5h3"/><path d="M12 16.5h8"/><circle cx="9.5" cy="16.5" r="2.5"/></svg>', ar:'مجال تاني', en:'Another field',
    shortAr:'اكتب شغلك بنفسك', shortEn:'Your own work',
    types:[{ar:'مشروع صغير',en:'Small project'},{ar:'مشروع متوسط',en:'Medium project'},{ar:'مشروع كبير',en:'Big project'},{ar:'مشروع ضخم',en:'Very big project'}]}
];

const COMPLEX = [
  { v:1.0, ar:'بسيط', en:'Simple', na:'شغل واضح ومتكرر، متطلبات محددة', ne:'Clear, repeatable work' },
  { v:1.3, ar:'متوسط', en:'Medium', na:'محتاج تخطيط ومراجعات وتعديلات', ne:'Needs planning and revisions' },
  { v:1.6, ar:'معقد', en:'Complex', na:'تفاصيل كتير ومتطلبات بتتغير', ne:'Many details, shifting scope' },
  { v:2.0, ar:'معقد جدًا', en:'Very complex', na:'مسؤولية كبيرة وتنسيق مع أكتر من طرف', ne:'High responsibility, many stakeholders' }
];
/* Experience tiers: picking a tier selects the market band used for pricing.
   The tier average already reflects experience, so there is no extra
   experience multiplier (that would double-count it). */
const TIERS = [
  { id:'beginner', ar:'مبتدئ', en:'Beginner', na:'لسه بيبدأ، بورتفوليو صغير', ne:'Just starting, small portfolio' },
  { id:'mid', ar:'متوسط', en:'Mid-level', na:'شغل ثابت وعملاء سابقين', ne:'Steady work, past clients' },
  { id:'expert', ar:'خبير', en:'Expert', na:'سمعة قوية وتخصص واضح', ne:'Strong reputation, clear specialty' }
];
const VALUE = [
  { v:1.0, ar:'عميل صغير', en:'Small client', na:'محل أو مطعم أو مشروع فردي', ne:'Shop, restaurant, solo project' },
  { v:1.3, ar:'شركة متوسطة', en:'Mid company', na:'شركة بتستخدم الشغل في السوق', ne:'A company using the work' },
  { v:1.6, ar:'شركة كبيرة', en:'Big company', na:'براند أو شركة بميزانية واضحة', ne:'Brand with a real budget' },
  { v:2.0, ar:'مشروع حيوي', en:'Critical', na:'الشغل ده بيوقف عليه دخل العميل', ne:'The client income depends on it' }
];

/* ============ EGYPT MARKET DATA BY EXPERIENCE TIER (EGP/hour, Dec 2026) ============
   Each field has three tighter bands (beginner / mid / expert) split from the
   published Egyptian ranges: where a source already published per-level bands
   (DrJobPro 2026 guide, software-cost study) those bands are used directly;
   otherwise the overall range was split into lower/middle/upper bands.
   `min` is kept for internal math only and is never displayed — the UI shows
   the tier average and highest only. Full research: market-research.md. */
const MARKET = {
  content:  { beginner:{min:300,avg:400,max:500},   mid:{min:500,avg:750,max:1000},   expert:{min:1000,avg:1400,max:1800} },
  webdev:   { beginner:{min:250,avg:350,max:450},   mid:{min:500,avg:700,max:900},    expert:{min:1000,avg:1500,max:2000} },
  design:   { beginner:{min:250,avg:325,max:400},   mid:{min:400,avg:600,max:800},    expert:{min:800,avg:1150,max:1500} },
  video:    { beginner:{min:300,avg:400,max:500},   mid:{min:500,avg:700,max:900},    expert:{min:900,avg:1200,max:1500} },
  social:   { beginner:{min:150,avg:200,max:250},   mid:{min:250,avg:350,max:450},    expert:{min:450,avg:600,max:800} },
  writing:  { beginner:{min:200,avg:275,max:350},   mid:{min:350,avg:500,max:700},    expert:{min:700,avg:950,max:1200} },
  translate:{ beginner:{min:250,avg:325,max:400},   mid:{min:400,avg:550,max:700},    expert:{min:700,avg:950,max:1200} },
  photo:    { beginner:{min:400,avg:500,max:600},   mid:{min:600,avg:850,max:1100},   expert:{min:1100,avg:1500,max:2000} },
  consult:  { beginner:{min:600,avg:750,max:900},   mid:{min:900,avg:1250,max:1600},  expert:{min:1600,avg:2300,max:3000} },
  custom:   { beginner:{min:250,avg:325,max:400},   mid:{min:400,avg:600,max:800},    expert:{min:800,avg:1400,max:2000} }
};
function tierFor() { return TIERS[S.tier] || TIERS[1]; }
function marketFor() {
  const f = S.field !== null ? FIELDS[S.field] : null;
  const bands = (f && MARKET[f.id]) || MARKET.custom;
  return bands[tierFor().id] || bands.mid;
}

/* Flow order: field -> project -> experience/details -> RESULT -> costs check (last, optional). */
const STEP_ORDER = [1, 2, 3, 4, 'result'];

/* ============ I18N ============ */
const T = {
  ar:{
    brand:'ساعتي', topTag:'سعّر ساعتك بثقة', kicker:'للمستقلين والفريلانسرز',
    heroTitle:'اعرف سعر ساعتك <span>قبل ما تتفق</span>',
    heroSub:'مش تخمين. اختار مجالك، جاوب على كام سؤال، واطلع برقم مبني على وقتك ومصاريفك وخبرتك وقيمة المشروع عند العميل.',
    s1Title:'اختار مجالك', s1Sub:'كل مجال له أنواع خدمات مختلفة، اختار اللي يناسب شغلك.',
    s2Title:'تفاصيل المشروع', s2Sub:'اختار نوع الخدمة، واكتب هتاخد منك كام ساعة',
    s3Title:'مستوى خبرتك وتفاصيل المشروع', s3Sub:'مستوى الخبرة بيحدد نطاق سعر السوق اللي هنحسب عليه، والصعوبة وحجم العميل بيظبطوا سعر ساعتك.',
    s5Title:'اكتب تكاليفك بنفسك', s5Sub:'اكتب مصاريفك الشهرية الحقيقية بإيدك وهنحسب أقل سعر يغطيها قبل ما نطلع السعر النهائي. لو السعر المقترح مش بيغطي تكاليفك هنرفعه.',
    gTier:'مستوى خبرتك في المجال ده',
    hoursLabel:'الخدمة دي هتاخد منك كام ساعة؟', hoursHint:'اكتب عدد الساعات اللي الخدمة هتاخدها منك فعليًا، على حسب خبرتك وشغلك اللي فات.', hoursRequired:'اكتب عدد الساعات الأول عشان نكمل 👆',
    lblTools:'تكلفة الأدوات والاشتراكات شهريًا (ج.م)',
    lblNet:'الإنترنت شهريًا (ج.م)', lblSpace:'المكتب/الكهربا/مكان الشغل شهريًا (ج.م)',
    lblHours:'ساعات الشغل اللي بتبيعها فعليًا في الشهر', lblHoursHint:'مش كل وقت قعدتك على المكتب بيتباع — اكتب بس الساعات اللي بتشتغلها بإيدك على مشاريع العملاء وبتتحاسب عليها. مثال: بتقعد 200 ساعة في الشهر واللي بيتباع منهم 100 ← اكتب 100',
    rateLabel:'سعر ساعة تكاليفك', rateNote:'= (الأدوات + الإنترنت + المكان) ÷ ساعات الشغل الفعلية',
    gComplex:'صعوبة المشروع', gValue:'حجم العميل / قيمة المشروع عنده',
    gB:'اختياري: العميل متوقع يكسب كام من المشروع؟',
    bHint:'لو عارف رقم تقريبي، اكتبه وحدد نسبتك العادلة. الطريقة دي بتحسب السعر من قيمة الشغل عند العميل.',
    lblB:'المكسب المتوقع للعميل (ج.م)', lblS:'نسبتك من المكسب (%)',
    resPill:'السعر المقترح', statFloor:'أقل سعر يغطي تكاليفك', statRate:'سعر ساعتك الفعلي', statHours:'ساعات المشروع',
    floorPending:'لسه ما اتحسبتش',
    mkTitle:(f,tier)=>`سعر ساعة ${f} في السوق المصري لمستوى ${tier}`, mkAvgLabel:'متوسط سعر الساعة', mkMaxLabel:'أعلى سعر ساعة',
    mkProj:(h,avgP,maxP)=>`لمشروعك (${h} ساعة): بسعر السوق المتوسط ${avgP} ج.م، وبأعلى سعر ساعة يوصل ${maxP} ج.م.`,
    mkNote:'بناءً على أسعار السوق المصري المنشورة حسب مستوى الخبرة (أدلة أسعار الفريلانسر، قوائم أسعار استوديوهات، وأسعار Upwork مصر) — ديسمبر 2026. أرقام تقديرية بتتغير مع السوق.',
    mkHint:'في الخطوة الجاية هتختار مستوى خبرتك، وعلى أساسه هنطلع سعر ساعة السوق المناسب ليك.',
    effHourly:(h)=>`سعر ساعتك الفعلي ${h} ج.م/ساعة`,
    splitLine:(h,tools,net)=>`سعر ساعتك ${h} ج.م شامل أدوات واشتراكات بقيمة ${tools} ج.م/ساعة، والصافي ${net} ج.م/ساعة.`,
    splitPending:'تفصيلة الأدوات والصافي هتظهر بعد خطوة التأكد من التكاليف.',
    splitWarn:'تنبيه: الأدوات والاشتراكات لوحدها بتاكل سعر ساعتك أو بتعديه — راجع مصاريفك أو ارفع سعرك.',
    totalSplit:(tools,net)=>`من إجمالي السعر: أدوات واشتراكات ${tools} ج.م، وصافي ليك ${net} ج.م.`,
    floorRaised:(f)=>`السعر اترفع لأقل سعر يغطي تكاليفك (${f} ج.م) لأن سعر السوق كان أقل منه.`,
    floorOk:(f)=>`السعر المقترح بيغطي تكاليفك (أقل سعر يغطيها ${f} ج.م).`,
    costsBtn:'عدّل تكاليفك', backToResult:'شوف السعر النهائي',
    verdictTitle:'نتيجة التأكد من التكاليف',
    vCostRate:'سعر ساعة تكاليفك', vFloor:'أقل سعر يغطي تكاليفك', vSuggested:'السعر المقترح من السوق', vFinal:'السعر النهائي بعد التأكد',
    liTierAvg:(tier)=>`متوسط سعر الساعة في السوق لمستوى ${tier}`, liMktBase:'سعر مشروعك بمتوسط السوق (الساعات × المتوسط)',
    liEffHourly:'سعر ساعتك الفعلي (المتوسط × الصعوبة × العميل)',
    liToolsPerHour:'نصيب الأدوات والاشتراكات من الساعة', liNetPerHour:'صافي ساعتك بعد الأدوات',
    liToolsTotal:'نصيب الأدوات والاشتراكات من إجمالي السعر', liNetTotal:'الصافي ليك من إجمالي السعر',
    liCostRate:'سعر ساعة تكاليفك', liCostFloor:'أقل سعر يغطي تكاليفك (الساعات × سعر ساعة التكاليف)',
    floorGuard:'السعر المقترح مش هينزل عن أقل سعر يغطي تكاليفك.',
    bdTitle:'إزاي طلع الرقم؟', vbTitle:'حساب بالقيمة عند العميل',
    resDisclaimer:'الرقم ده تقدير مبني على أسعار السوق المصري لمستوى خبرتك، ومتظبط على وقتك وصعوبة المشروع وحجم العميل وقيمة المشروع عنده. بعد خطوة التكاليف، السعر مش هينزل عن أقل سعر يغطي تكاليفك. الأرقام تقديرية ومش عرض سعر نهائي.',
    copyBtn:'انسخ التسعير', restartBtn:'ابدأ من جديد', back:'رجوع', next:'التالي', showResult:'شوف السعر',
    footNote:'أداة تقدير — الأرقام تقديرية وليست عرض سعر نهائي. كل الحساب بيتم في المتصفح، ومفيش أي بيانات بتتسجل.',
    heroCta:'احسب سعر ساعتك دلوقتي', heroNote:'مجانًا • من غير تسجيل • النتيجة في دقيقة', heroChips:['📊 مبني على السوق المصري','🎯 حسب مستوى خبرتك','🧾 بيغطي تكاليفك'], footBrand:'ساعتي — سعّر ساعتك بثقة',
    nxTitle:'الشركة المنتجة', nxSub:'Nexlova — حلول ذكاء اصطناعي للأعمال', nxFb:'صفحة فيسبوك', nxWeb:'الموقع الرسمي',
    steps:['المجال','المشروع','الخبرة والتفاصيل','تكاليفك','السعر'],
    cur:'ج.م', hours:'ساعة', copied:'اتنسخ ✓',
    rangeTxt:(a,b)=>`نطاق تفاوض مقترح: ${a} — ${b} ج.م`,
    ctx:(f,t,h)=>`${f} · ${t} · ${h} ساعة`,
    liComplex:'بعد معامل الصعوبة', liValue:'بعد معامل قيمة العميل',
    liValuePrice:'السعر بطريقة القيمة عند العميل', liFinal:'السعر المقترح النهائي',
    vbText:(b,s,p)=>`العميل متوقع يكسب ${b} ج.م، ونسبتك ${s}% = ${p} ج.م.`,
    vbHigher:'الرقم ده أعلى من حساب السوق، فالسعر المقترح اتبنى عليه.', vbLower:'حساب السوق أعلى، فالسعر المقترح اتبنى على السوق.',
    vbOff:'لو عرفت مكسب العميل المتوقع، اكتبه في خطوة الخبرة والتفاصيل وهنقارن.',
    copyTitle:'عرض سعر — ساعتي',
    reserve:'احتياطي للمراجعات والتعديلات: لو المتوقع إن الشغل ياخد وقت أكتر، زوّد 15-20% فوق الرقم ده.',
    months:'الشهر', empty:'اختار الأول'
  },
  en:{
    brand:"Sa3ty", topTag:'Price your hour with confidence', kicker:'For freelancers',
    heroTitle:'Know your hourly rate <span>before you agree</span>',
    heroSub:'No guessing. Pick your field, answer a few questions, and get a number built on your time, costs, experience and the value of the work to the client.',
    s1Title:'Pick your field', s1Sub:'Each field has different service types. Pick the one that fits your work.',
    s2Title:'Project details', s2Sub:'Pick the service type, then write how many hours it will take you.',
    s3Title:'Your experience level & project details', s3Sub:'Your experience level picks the market band we price from; difficulty and client size tune your hourly rate.',
    s5Title:'Enter your own costs', s5Sub:'Type your real monthly costs yourself and we compute the lowest price that covers them before showing the final price. If the suggested price does not cover your costs, we raise it.',
    gTier:'Your experience level in this field',
    hoursLabel:'How many hours will this service take you?', hoursHint:'Write the actual hours this service will take you, based on your experience and past work.', hoursRequired:'Write the number of hours first so we can continue 👆',
    lblTools:'Tools and subscriptions per month (EGP)',
    lblNet:'Internet per month (EGP)', lblSpace:'Workspace, power, desk per month (EGP)',
    lblHours:'Hours you actually sell per month', lblHoursHint:'Not all desk time is billable — count only the hours you spend hands-on on client projects. Example: 200 desk hours a month, 100 of them billable → enter 100',
    rateLabel:'Your cost hourly rate', rateNote:'= (tools + internet + workspace) ÷ billable hours',
    gComplex:'Project difficulty', gValue:'Client size / value of the work',
    gB:'Optional: how much will the client gain from this?',
    bHint:'If you know a rough number, enter it with your fair share. This prices the work by its value to the client.',
    lblB:'Expected client gain (EGP)', lblS:'Your share of the gain (%)',
    resPill:'Suggested price', statFloor:'Lowest price covering your costs', statRate:'Your effective hourly rate', statHours:'Project hours',
    floorPending:'Not checked yet',
    mkTitle:(f,tier)=>`${f} hourly rates in the Egyptian market for the ${tier} level`, mkAvgLabel:'Average hourly rate', mkMaxLabel:'Highest hourly rate',
    mkProj:(h,avgP,maxP)=>`For your project (${h}h): at the market average ${avgP} EGP; at the highest hourly rate it reaches ${maxP} EGP.`,
    mkNote:'Based on published Egyptian market rates by experience level (freelance rate guides, studio price lists, Upwork Egypt rates) — December 2026. Estimates that move with the market.',
    mkHint:'Next you will pick your experience level, and we will pull the market hourly rate that fits it.',
    effHourly:(h)=>`Your effective hourly rate is ${h} EGP/h`,
    splitLine:(h,tools,net)=>`Your hourly rate of ${h} EGP includes tools & subscriptions worth ${tools} EGP/h; your net is ${net} EGP/h.`,
    splitPending:'The tools/net split appears after the costs-check step.',
    splitWarn:'Warning: tools & subscriptions alone eat your whole hourly rate or more — review your costs or raise your price.',
    totalSplit:(tools,net)=>`Of the total price: tools & subscriptions ${tools} EGP, your net ${net} EGP.`,
    floorRaised:(f)=>`The price was raised to the lowest price covering your costs (${f} EGP) because the market price was below it.`,
    floorOk:(f)=>`The suggested price covers your costs (lowest covering price ${f} EGP).`,
    costsBtn:'Edit your costs', backToResult:'See the final price',
    verdictTitle:'Costs-check result',
    vCostRate:'Your cost hourly rate', vFloor:'Lowest price covering your costs', vSuggested:'Market suggested price', vFinal:'Final price after the check',
    liTierAvg:(tier)=>`Market average hourly rate for the ${tier} level`, liMktBase:'Your project at the market average (hours × average)',
    liEffHourly:'Your effective hourly rate (average × difficulty × client)',
    liToolsPerHour:'Tools & subscriptions share of the hour', liNetPerHour:'Your net per hour after tools',
    liToolsTotal:'Tools & subscriptions share of the total price', liNetTotal:'Your net from the total price',
    liCostRate:'Your cost hourly rate', liCostFloor:'Lowest price covering your costs (hours × cost rate)',
    floorGuard:'The suggested price never drops below the floor that covers your costs.',
    bdTitle:'How the number was built', vbTitle:'Value-based check',
    resDisclaimer:'This is an estimate anchored to Egyptian market rates for your experience level, adjusted for your time, project difficulty, client size and the value of the work to the client. After the costs check, the price never drops below the lowest price covering your costs. Estimates, not a final quote.',
    copyBtn:'Copy the quote', restartBtn:'Start over', back:'Back', next:'Next', showResult:'See the price',
    footNote:'An estimating tool, not a final quote. Everything runs in your browser; nothing is stored.',
    heroCta:'Calculate your hourly rate now', heroNote:'Free • No sign-up • Result in a minute', heroChips:['📊 Based on the Egyptian market','🎯 By your experience level','🧾 Covers your costs'], footBrand:'Sa3ty — Price your hour with confidence',
    nxTitle:'Produced by', nxSub:'Nexlova — AI solutions for business', nxFb:'Facebook Page', nxWeb:'Official Website',
    steps:['Field','Project','Experience & details','Your costs','Price'],
    cur:'EGP', hours:'h', copied:'Copied ✓',
    rangeTxt:(a,b)=>`Suggested negotiating range: ${a} — ${b} EGP`,
    ctx:(f,t,h)=>`${f} · ${t} · ${h}h`,
    liComplex:'After the difficulty factor', liValue:'After the client-value factor',
    liValuePrice:'Price by the value to the client', liFinal:'Final suggested price',
    vbText:(b,s,p)=>`Client expects ${b} EGP; your ${s}% share = ${p} EGP.`,
    vbHigher:'That is higher than the market-based price, so the suggestion follows it.', vbLower:'The market-based price is higher, so the suggestion follows it.',
    vbOff:'If you know the client expected gain, enter it in the experience & details step and we will compare.',
    copyTitle:'Quote — Sa3ty',
    reserve:'Revisions buffer: if the work may take longer than expected, add 15-20% on top.',
    months:'month', empty:'Pick first'
  }
};

/* ============ STATE ============ */
const $ = (id) => document.getElementById(id);
const fmt = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(n || 0));
const round50 = (n) => Math.round(n / 50) * 50;
const t = (k) => T[S.lang][k];

const S = {
  lang: (localStorage.getItem('pc_lang') || 'ar'),
  step: 1,
  field: null,
  type: 0,
  hours: 0,
  complex: 1,
  tier: 1,
  value: 0,
  costsChecked: false,
  tools: 0,
  net: 0,
  space: 0,
  sellHours: 0,
  gain: 0,
  share: 10
};

/* ============ MATH ============ */
function calc() {
  const hours = Math.max(0, +S.hours || 0);
  const mkt = marketFor();                       // chosen tier band {min,avg,max}
  const C = COMPLEX[S.complex].v, V = VALUE[S.value].v;
  const mult = C * V;
  // Effective hourly rate: tier average tuned by difficulty and client size.
  // It is INCLUSIVE of tools; the tools/net split is derived in the costs step.
  const effHourly = mkt.avg * mult;
  const mktBase = hours * mkt.avg;               // project at tier average, before factors
  const mktMaxP = hours * mkt.max;               // project at the tier's highest hourly rate
  const afterC = mktBase * C;
  const marketPrice = hours * effHourly;         // = afterC * V
  const gain = Math.max(0, +S.gain || 0), share = Math.max(0, +S.share || 0);
  const valuePrice = gain > 0 ? gain * share / 100 : 0;
  const preFloor = Math.max(marketPrice, valuePrice);

  // Costs (final optional step): cost hourly rate, floor, tools split.
  const monthly = (+S.tools || 0) + (+S.net || 0) + (+S.space || 0);
  const sellH = Math.max(1, +S.sellHours || 1);
  const costRate = monthly / sellH;
  const floor = hours * costRate;
  const toolsPerHour = (+S.tools || 0) / sellH;
  const netPerHour = Math.max(0, effHourly - toolsPerHour);
  const toolsEatRate = toolsPerHour >= effHourly && effHourly > 0;

  const floorRaised = S.costsChecked && floor > preFloor;
  const raw = S.costsChecked ? Math.max(preFloor, floor) : preFloor;
  const final = round50(raw);
  let low = round50(final * 0.9);
  if (S.costsChecked) low = Math.max(low, Math.min(round50(floor), final));
  const high = round50(final * 1.1);
  // Split the suggested total into tools share vs net (tools are per-hour × hours).
  const toolsTotal = Math.min(final, toolsPerHour * hours);
  const netTotal = Math.max(0, final - toolsTotal);
  return { hours, mkt, tier: tierFor(), C, V, mult, effHourly, mktBase, mktMaxP, afterC, marketPrice,
    gain, share, valuePrice, preFloor, monthly, sellH, costRate, floor, toolsPerHour, netPerHour,
    toolsEatRate, floorRaised, final, low, high, toolsTotal, netTotal };
}

/* ============ STATIC TEXT ============ */
function applyLang() {
  const L = T[S.lang];
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  $('langBtn').textContent = S.lang === 'ar' ? 'EN' : 'عربي';
  const set = (id, val) => { const el = $(id); if (el) el.textContent = val; };
  set('brandName', L.brand); set('topTag', L.topTag); set('heroKicker', L.kicker);
  document.title = S.lang === 'ar' ? 'ساعتي — سعّر ساعتك بثقة' : 'Sa3ty — Price your hour with confidence';
  $('heroTitle').innerHTML = L.heroTitle;
  set('heroSub', L.heroSub);
  set('s1Title', L.s1Title); set('s1Sub', L.s1Sub);
  set('s2Title', L.s2Title); set('s2Sub', L.s2Sub);
  set('s3Title', L.s3Title); set('s3Sub', L.s3Sub);
  set('s5Title', L.s5Title); set('s5Sub', L.s5Sub);
  set('hoursLabel', L.hoursLabel); set('hoursHint', L.hoursHint);
  set('lblTools', L.lblTools); set('lblNet', L.lblNet);
  set('lblSpace', L.lblSpace); set('lblHours', L.lblHours); set('lblHoursHint', L.lblHoursHint);
  set('rateLabel', L.rateLabel); set('rateNote', L.rateNote);
  set('gTier', L.gTier); set('gComplex', L.gComplex); set('gValue', L.gValue);
  set('gB', L.gB); set('bHint', L.bHint); set('lblB', L.lblB); set('lblS', L.lblS);
  set('resPill', L.resPill); set('statFloorLabel', L.statFloor);
  set('statRateLabel', L.statRate); set('statHoursLabel', L.statHours);
  set('mkAvgLabel', L.mkAvgLabel); set('mkMaxLabel', L.mkMaxLabel); set('mkNote', L.mkNote);
  set('costsBtn', L.costsBtn);
  set('verdictTitle', L.verdictTitle); set('vCostRateLabel', L.vCostRate);
  set('vFloorLabel', L.vFloor); set('vSuggestedLabel', L.vSuggested); set('vFinalLabel', L.vFinal);
  set('bdTitle', L.bdTitle); set('vbTitle', L.vbTitle);
  set('resDisclaimer', L.resDisclaimer);
  set('copyBtn', L.copyBtn); set('restartBtn', L.restartBtn);
  set('backBtn', L.back); set('footNote', L.footNote); set('heroCta', L.heroCta); set('heroNote', L.heroNote); set('footBrand', L.footBrand);
  set('nxTitle', L.nxTitle); set('nxSub', L.nxSub); set('nxFb', L.nxFb); set('nxWeb', L.nxWeb);
  var hc=$('heroChips'); if(hc&&L.heroChips) hc.innerHTML=L.heroChips.map(function(c){return '<li>'+c+'</li>';}).join('');
  renderSteps(); renderFields(); renderTypes(); renderChips(); updateRate(); updateNav();
  if (S.step === 'result') renderResult();
}

/* ============ STEPS ============ */
function renderSteps() {
  const L = T[S.lang];
  const nav = $('stepsNav');
  nav.innerHTML = '';
  const order = STEP_ORDER;
  const curIdx = order.indexOf(S.step);
  order.forEach((n, i) => {
    const el = document.createElement('div');
    const done = i < curIdx;
    el.className = 'pseg' + (S.step === n ? ' active' : '') + (done ? ' done' : '');
    el.innerHTML = '<i></i><div class="prow"><b>0' + (i + 1) + '</b><span>' + L.steps[i] + '</span></div>';
    nav.appendChild(el);
  });
}

/* ============ FIELD CARDS ============ */
function renderFields() {
  const grid = $('fieldGrid');
  grid.innerHTML = '';
  FIELDS.forEach((f, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'field' + (S.field === i ? ' sel' : '');
    b.innerHTML = '<span class="ico">' + f.svg + '</span><b>' + (S.lang === 'ar' ? f.ar : f.en) + '</b><small>' +
      (S.lang === 'ar' ? f.shortAr : f.shortEn) + '</small>';
    b.onclick = () => {
      S.field = i; S.type = 0;
      renderFields(); renderTypes(); updateNav();
      /* No auto-advance: the user moves on only by pressing «التالي». */
    };
    grid.appendChild(b);
  });
}

/* ============ PROJECT TYPES ============ */
function renderTypes() {
  const grid = $('typeGrid');
  grid.innerHTML = '';
  const mh = $('marketHint');
  if (S.field === null) { grid.innerHTML = '<p class="hint">' + t('empty') + '</p>'; if (mh) mh.textContent = ''; return; }
  const f = FIELDS[S.field];
  if (mh) mh.textContent = t('mkHint');
  f.types.forEach((ty, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt' + (S.type === i ? ' sel' : '');
    b.innerHTML = '<b>' + (S.lang === 'ar' ? ty.ar : ty.en) + '</b>';
    b.onclick = () => {
      S.type = i;
      renderTypes(); updateNav();
      /* No auto-focus: focusing the hours input on mobile opens the keyboard and zooms/jumps the page. */
    };
    grid.appendChild(b);
  });
}

/* ============ CHIP ROWS ============ */
function chipRow(el, list, key) {
  el.innerHTML = '';
  list.forEach((item, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (S[key] === i ? ' sel' : '');
    b.innerHTML = '<b>' + (S.lang === 'ar' ? item.ar : item.en) + '</b><small>' +
      (S.lang === 'ar' ? item.na : item.ne) + ' · ×' + item.v + '</small>';
    b.onclick = () => { S[key] = i; renderChips(); updateNav(); };
    el.appendChild(b);
  });
}
function renderTierChips() {
  const el = $('tierRow');
  el.innerHTML = '';
  TIERS.forEach((tier, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (S.tier === i ? ' sel' : '');
    b.innerHTML = '<b>' + (S.lang === 'ar' ? tier.ar : tier.en) + '</b><small>' +
      (S.lang === 'ar' ? tier.na : tier.ne) + '</small>';
    b.onclick = () => { S.tier = i; renderChips(); updateNav(); };
    el.appendChild(b);
  });
}
function renderChips() {
  renderTierChips();
  chipRow($('complexRow'), COMPLEX, 'complex');
  chipRow($('valueRow'), VALUE, 'value');
}

/* ============ RATE BOX ============ */
function updateRate() {
  const c = calc();
  $('rateValue').textContent = c.monthly > 0 ? fmt(c.costRate) + ' ' + t('cur') : '—';
  updateVerdict(c);
}
function updateVerdict(c) {
  c = c || calc();
  const set = (id, val) => { const el = $(id); if (el) el.textContent = val; };
  set('vCostRate', fmt(c.costRate) + ' ' + t('cur'));
  set('vFloor', fmt(c.floor) + ' ' + t('cur'));
  set('vSuggested', fmt(round50(c.preFloor)) + ' ' + t('cur'));
  set('vFinal', fmt(c.final) + ' ' + t('cur'));
  const note = $('verdictNote');
  if (note) {
    note.textContent = c.floorRaised ? t('floorRaised')(fmt(c.floor)) : t('floorOk')(fmt(c.floor));
    note.classList.toggle('warn', !!c.floorRaised);
  }
  const split = $('verdictSplit');
  if (split) {
    split.textContent = t('splitLine')(fmt(c.effHourly), fmt(c.toolsPerHour), fmt(c.netPerHour)) +
      ' ' + t('totalSplit')(fmt(c.toolsTotal), fmt(c.netTotal)) +
      (c.toolsEatRate ? ' ' + t('splitWarn') : '');
    split.classList.toggle('warn', !!c.toolsEatRate);
  }
}

/* ============ NAV ============ */
function updateNav() {
  const next = $('nextBtn');
  const back = $('backBtn');
  const nb = $('navBtns');
  nb.classList.toggle('hidden', S.step === 'result');
  back.disabled = S.step === 1;
  next.textContent = S.step === 4 ? t('showResult') : t('next');
  let ok = true;
  if (S.step === 1) ok = S.field !== null;
  if (S.step === 2) ok = S.field !== null && (+S.hours > 0);
  const hh = $('hoursHint');
  if (hh) {
    const hoursOk = +S.hours > 0;
    hh.textContent = hoursOk ? t('hoursHint') : t('hoursRequired');
    hh.classList.toggle('warn', !hoursOk);
  }
  if (S.step === 4) ok = (+S.sellHours > 0);
  next.disabled = !ok;
}

function go(step, skipScroll) {
  S.step = step;
  if (step === 4) S.costsChecked = true;   // opening the costs step activates floor + tools split
  document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
  const target = document.querySelector('[data-panel="' + step + '"]');
  if (target) target.classList.remove('hidden');
  if (step === 4) updateRate();
  if (step === 'result') renderResult();
  renderSteps(); updateNav();
  if (!skipScroll) {
    const top = document.querySelector('.steps').getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

/* ============ RESULT ============ */
function renderResult() {
  const L = T[S.lang];
  const c = calc();
  const f = S.field !== null ? FIELDS[S.field] : null;
  const ty = f ? f.types[S.type] : null;
  if (f && ty) $('resContext').textContent = L.ctx(S.lang === 'ar' ? f.ar : f.en, S.lang === 'ar' ? ty.ar : ty.en, fmt(c.hours));
  $('resPrice').textContent = fmt(c.final);
  $('resCur').textContent = L.cur;
  $('resRange').textContent = L.rangeTxt(fmt(c.low), fmt(c.high));
  $('statFloor').textContent = S.costsChecked ? fmt(c.floor) + ' ' + L.cur : L.floorPending;
  $('statRate').textContent = fmt(c.effHourly) + ' ' + L.cur;
  $('statHours').textContent = fmt(c.hours);
  const tierName = S.lang === 'ar' ? c.tier.ar : c.tier.en;
  $('mkTitle').textContent = L.mkTitle(S.lang === 'ar' ? f.ar : f.en, tierName);
  $('mkAvg').textContent = fmt(c.mkt.avg) + ' ' + L.cur;
  $('mkMax').textContent = fmt(c.mkt.max) + ' ' + L.cur;
  $('mkProj').textContent = L.mkProj(fmt(c.hours), fmt(c.mktBase), fmt(c.mktMaxP));

  const hs = $('hourlySplit');
  if (hs) {
    hs.textContent = S.costsChecked
      ? L.splitLine(fmt(c.effHourly), fmt(c.toolsPerHour), fmt(c.netPerHour)) + ' ' + L.totalSplit(fmt(c.toolsTotal), fmt(c.netTotal)) + (c.toolsEatRate ? ' ' + L.splitWarn : '')
      : L.effHourly(fmt(c.effHourly)) + ' — ' + L.splitPending;
    hs.classList.toggle('warn', S.costsChecked && !!c.toolsEatRate);
  }
  const fn = $('floorNote');
  if (fn) {
    fn.textContent = !S.costsChecked ? '' : (c.floorRaised ? L.floorRaised(fmt(c.floor)) : L.floorOk(fmt(c.floor)));
    fn.classList.toggle('hidden', !S.costsChecked);
    fn.classList.toggle('warn', !!c.floorRaised);
  }

  const rows = [
    [L.liTierAvg(tierName), fmt(c.mkt.avg) + ' ' + L.cur],
    [L.liMktBase + ' (' + fmt(c.hours) + ' × ' + fmt(c.mkt.avg) + ')', fmt(c.mktBase) + ' ' + L.cur],
    [L.liComplex + ' (×' + c.C + ')', fmt(c.afterC) + ' ' + L.cur],
    [L.liValue + ' (×' + c.V + ')', fmt(c.marketPrice) + ' ' + L.cur],
    [L.liEffHourly + ' (' + fmt(c.mkt.avg) + ' × ' + c.C + ' × ' + c.V + ')', fmt(c.effHourly) + ' ' + L.cur]
  ];
  if (c.valuePrice > 0) rows.push([L.liValuePrice + ' (' + fmt(c.gain) + ' × ' + c.share + '%)', fmt(c.valuePrice) + ' ' + L.cur]);
  if (S.costsChecked) {
    rows.push([L.liToolsPerHour, fmt(c.toolsPerHour) + ' ' + L.cur]);
    rows.push([L.liNetPerHour, fmt(c.netPerHour) + ' ' + L.cur]);
    rows.push([L.liToolsTotal, fmt(c.toolsTotal) + ' ' + L.cur]);
    rows.push([L.liNetTotal, fmt(c.netTotal) + ' ' + L.cur]);
    rows.push([L.liCostRate + ' (' + fmt(c.monthly) + ' ÷ ' + fmt(c.sellH) + ')', fmt(c.costRate) + ' ' + L.cur]);
    rows.push([L.liCostFloor + ' (' + fmt(c.hours) + ' × ' + fmt(c.costRate) + ')', fmt(c.floor) + ' ' + L.cur]);
  }
  rows.push([L.liFinal, fmt(c.final) + ' ' + L.cur]);
  $('bdList').innerHTML = rows.map(r => '<li><span>' + r[0] + '</span><b>' + r[1] + '</b></li>').join('');

  const vb = $('valueBox');
  vb.classList.remove('hidden');
  $('vbText').textContent = c.valuePrice > 0
    ? L.vbText(fmt(c.gain), c.share, fmt(c.valuePrice)) + ' ' + (c.valuePrice > c.marketPrice ? L.vbHigher : L.vbLower)
    : L.vbOff;
}

/* ============ COPY ============ */
function buildQuoteText() {
  const L = T[S.lang];
  const c = calc();
  const f = S.field !== null ? FIELDS[S.field] : null;
  const ty = f ? f.types[S.type] : null;
  const tierName = S.lang === 'ar' ? c.tier.ar : c.tier.en;
  const lines = [
    L.copyTitle + ': ' + (f ? (S.lang === 'ar' ? f.ar : f.en) : '') + ' - ' + (ty ? (S.lang === 'ar' ? ty.ar : ty.en) : ''),
    (S.lang === 'ar' ? 'مستوى الخبرة' : 'Experience level') + ': ' + tierName,
    L.statHours + ': ' + fmt(c.hours),
    L.mkAvgLabel + ': ' + fmt(c.mkt.avg) + ' ' + L.cur,
    L.mkMaxLabel + ': ' + fmt(c.mkt.max) + ' ' + L.cur,
    L.mkProj(fmt(c.hours), fmt(c.mktBase), fmt(c.mktMaxP)),
    L.effHourly(fmt(c.effHourly))
  ];
  if (S.costsChecked) {
    lines.push(L.splitLine(fmt(c.effHourly), fmt(c.toolsPerHour), fmt(c.netPerHour)));
    lines.push(L.totalSplit(fmt(c.toolsTotal), fmt(c.netTotal)));
    lines.push(L.statFloor + ': ' + fmt(c.floor) + ' ' + L.cur);
    if (c.floorRaised) lines.push(L.floorRaised(fmt(c.floor)));
  }
  lines.push(L.resPill + ': ' + fmt(c.final) + ' ' + L.cur);
  lines.push(L.rangeTxt(fmt(c.low), fmt(c.high)));
  lines.push(L.reserve);
  return lines.join('\n');
}
function copyQuote() {
  const L = T[S.lang];
  const text = buildQuoteText();
  const done = () => { const b = $('copyBtn'); const old = b.textContent; b.textContent = L.copied; setTimeout(() => { b.textContent = old; }, 1600); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
  } else fallback(text, done);
}
function fallback(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); } catch (e) {}
  document.body.removeChild(ta);
}

/* ============ EVENTS ============ */
$('langBtn').onclick = () => {
  S.lang = S.lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('pc_lang', S.lang);
  applyLang();
};
$('nextBtn').onclick = () => {
  if (S.step === 4) { go('result'); return; }
  go(S.step + 1);
};
$('backBtn').onclick = () => {
  if (S.step === 'result') { go(4); return; }
  if (S.step > 1) go(S.step - 1);
};
$('costsBtn').onclick = () => go(4);
$('restartBtn').onclick = () => { go(1); };
$('copyBtn').onclick = copyQuote;

$('hoursMinus').onclick = () => { S.hours = Math.max(0, (+S.hours || 0) - 1); $('hoursInput').value = S.hours > 0 ? S.hours : ''; updateNav(); };
$('hoursPlus').onclick = () => { S.hours = (+S.hours || 0) + 1; $('hoursInput').value = S.hours; updateNav(); };
$('hoursInput').oninput = (e) => { S.hours = e.target.value === '' ? 0 : Math.max(0, +e.target.value || 0); updateNav(); };

[['inTools', 'tools'], ['inNet', 'net'], ['inSpace', 'space'], ['inSellHours', 'sellHours'], ['inGain', 'gain'], ['inShare', 'share']].forEach(([id, key]) => {
  const el = $(id);
  const saved = localStorage.getItem('pc_' + key);
  if (saved !== null && saved !== '' && !isNaN(+saved)) S[key] = +saved;
  el.value = S[key] ? S[key] : '';
  el.oninput = (e) => {
    S[key] = +e.target.value || 0;
    localStorage.setItem('pc_' + key, S[key]);
    updateRate(); updateNav();
  };
});

applyLang();
go(1, true);
