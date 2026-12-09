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
const EXP = [
  { v:1.0, ar:'مبتدئ', en:'Beginner', na:'بورتفوليو صغير أو أول شغل', ne:'Small portfolio' },
  { v:1.2, ar:'شغل كويس', en:'Solid', na:'شغل مرضي وعملاء سابقين', ne:'Good work, past clients' },
  { v:1.5, ar:'بورتفوليو قوي', en:'Strong portfolio', na:'نتايج وأعمال واضحة', ne:'Clear results and work' },
  { v:1.8, ar:'متخصص متقدم', en:'Specialist', na:'تخصص نادر وخبرة واضحة', ne:'Niche expertise' },
  { v:2.0, ar:'خبير بسمعة', en:'Expert', na:'سمعة قوية وعملاء بيدوروا عليك', ne:'Strong reputation' }
];
const VALUE = [
  { v:1.0, ar:'عميل صغير', en:'Small client', na:'محل أو مطعم أو مشروع فردي', ne:'Shop, restaurant, solo project' },
  { v:1.3, ar:'شركة متوسطة', en:'Mid company', na:'شركة بتستخدم الشغل في السوق', ne:'A company using the work' },
  { v:1.6, ar:'شركة كبيرة', en:'Big company', na:'براند أو شركة بميزانية واضحة', ne:'Brand with a real budget' },
  { v:2.0, ar:'مشروع حيوي', en:'Critical', na:'الشغل ده بيوقف عليه دخل العميل', ne:'The client income depends on it' }
];

/* ============ EGYPT MARKET DATA (EGP/hour, Dec 2026) ============
   Estimates from published Egyptian market sources (freelance rate guides,
   studio price lists, Upwork Egypt rates converted at ~54 EGP/USD).
   Full research: market-research.md in the repo. */
const MARKET = {
  content:  { min:300, avg:700,  max:1800 },
  webdev:   { min:250, avg:700,  max:2000 },
  design:   { min:250, avg:600,  max:1500 },
  video:    { min:250, avg:600,  max:1500 },
  social:   { min:150, avg:350,  max:800 },
  writing:  { min:200, avg:450,  max:1200 },
  translate:{ min:200, avg:450,  max:1200 },
  photo:    { min:400, avg:900,  max:2000 },
  consult:  { min:600, avg:1200, max:3000 },
  custom:   { min:250, avg:600,  max:2000 }
};
function marketFor() {
  const f = S.field !== null ? FIELDS[S.field] : null;
  return (f && MARKET[f.id]) || MARKET.custom;
}

/* ============ I18N ============ */
const T = {
  ar:{
    brand:'تسعير', topTag:'حاسبة أسعار الفريلانسر', kicker:'للمستقلين والفريلانسرز',
    heroTitle:'اعرف سعر شغلك <span>قبل ما تتفق</span>',
    heroSub:'مش تخمين. اختار مجالك، جاوب على كام سؤال، واطلع برقم مبني على وقتك ومصاريفك وخبرتك وقيمة المشروع عند العميل.',
    s1Title:'اختار مجالك', s1Sub:'كل مجال له أنواع خدمات مختلفة، اختار اللي يناسب شغلك.',
    s2Title:'تفاصيل المشروع', s2Sub:'اختار نوع الخدمة، واكتب هتاخد منك كام ساعة',
    s3Title:'مصاريفك الشهرية', s3Sub:'من هنا بنطلع سعر ساعة شغلك. القيم دي مبدئية، غيّرها بأرقامك.',
    s4Title:'الصعوبة والخبرة والعميل', s4Sub:'التلاتة دول بيرفعوا أو بيقللوا السعر فوق أقل سعر للمشروع.',
    hoursLabel:'الخدمة دي هتاخد منك كام ساعة؟', hoursHint:'اكتب عدد الساعات اللي الخدمة هتاخدها منك فعليًا، على حسب خبرتك وشغلك اللي فات.', hoursRequired:'اكتب عدد الساعات الأول عشان نكمل 👆',
    lblTools:'تكلفة الأدوات والاشتراكات شهريًا (ج.م)',
    lblNet:'الإنترنت شهريًا (ج.م)', lblSpace:'المكتب/الكهربا/مكان الشغل شهريًا (ج.م)',
    lblHours:'ساعات شغل فعلية في الشهر (اللي بتتحاسب عليها)',
    rateLabel:'سعر ساعتك', rateNote:'= (الأدوات + الإنترنت + المكان) ÷ ساعات الشغل الفعلية',
    gComplex:'صعوبة المشروع', gExp:'خبرتك في المجال ده', gValue:'حجم العميل / قيمة المشروع عنده',
    gB:'اختياري: العميل متوقع يكسب كام من المشروع؟',
    bHint:'لو عارف رقم تقريبي، اكتبه وحدد نسبتك العادلة. الطريقة دي بتحسب السعر من قيمة الشغل عند العميل.',
    lblB:'المكسب المتوقع للعميل (ج.م)', lblS:'نسبتك من المكسب (%)',
    resPill:'السعر المقترح', statFloor:'أقل سعر تقبله (تكاليفك)', statRate:'متوسط سعر الساعة في السوق', statHours:'ساعات المشروع',
    mkTitle:'أسعار السوق المصري في مجالك', mkMinLabel:'أقل سعر ساعة في السوق', mkAvgLabel:'متوسط سعر الساعة', mkMaxLabel:'أعلى سعر ساعة',
    mkProj:(h,a,lo,hi)=>`لمشروعك (${h} ساعة): سعر السوق المتوسط ${a} ج.م، والنطاق في السوق من ${lo} إلى ${hi} ج.م.`,
    mkNote:'بناءً على أسعار السوق المصري المنشورة (أدلة أسعار الفريلانسر، قوائم أسعار استوديوهات، وأسعار Upwork مصر) — ديسمبر 2026. أرقام تقديرية بتتغير مع السوق.',
    mkHint:(f,lo,avg,hi)=>`في السوق المصري، سعر ساعة ${f} بيتراوح من ${lo} إلى ${hi} ج.م، والمتوسط ${avg} ج.م.`,
    liCostRate:'سعر ساعتك بناءً على تكاليفك', liCostFloor:'أقل سعر للمشروع بناءً على تكاليفك (الساعات × سعر ساعتك)',
    liMktAvg:'متوسط سعر الساعة في السوق لمجالك', liMktBase:'سعر مشروعك بسعر السوق المتوسط (الساعات × المتوسط)',
    liCostPrice:'سعرك بناءً على تكاليفك بعد المعاملات', liMktPrice:'سعر السوق بعد المعاملات (الصعوبة × الخبرة × العميل)',
    floorGuard:'السعر المقترح مش هينزل عن أقل سعر يغطي تكاليفك.',
    bdTitle:'إزاي طلع الرقم؟', vbTitle:'حساب بالقيمة عند العميل',
    resDisclaimer:'الرقم ده تقدير مبني على أسعار السوق المصري في مجالك، ومتظبط على وقتك ومصاريفك وخبرتك وقيمة المشروع عند العميل، ومش هينزل عن أقل سعر يغطي تكاليفك. الأرقام تقديرية ومش عرض سعر نهائي.',
    copyBtn:'انسخ التسعير', restartBtn:'ابدأ من جديد', back:'رجوع', next:'التالي', showResult:'شوف السعر',
    footNote:'أداة تقدير — الأرقام تقديرية وليست عرض سعر نهائي. كل الحساب بيتم في المتصفح، ومفيش أي بيانات بتتسجل.',
    steps:['المجال','المشروع','مصاريفك','التفاصيل','السعر'],
    cur:'ج.م', hours:'ساعة', copied:'اتنسخ ✓',
    rangeTxt:(a,b)=>`نطاق تفاوض مقترح: ${a} — ${b} ج.م`,
    ctx:(f,t,h)=>`${f} · ${t} · ${h} ساعة`,
    liHourly:'سعر ساعتك', liFloor:'أقل سعر للمشروع (الساعات × سعر الساعة)',
    liComplex:'بعد معامل الصعوبة', liExp:'بعد معامل الخبرة', liValue:'بعد معامل قيمة العميل',
    liValuePrice:'السعر بطريقة القيمة عند العميل', liFinal:'السعر المقترح النهائي',
    vbText:(b,s,p)=>`العميل متوقع يكسب ${b} ج.م، ونسبتك ${s}% = ${p} ج.م.`,
    vbHigher:'الرقم ده أعلى من حساب الوقت، فالسعر المقترح اتبنى عليه.', vbLower:'حساب الوقت أعلى، فالسعر المقترح اتبنى على الوقت.',
    vbOff:'لو عرفت مكسب العميل المتوقع، اكتبه في الخطوة الرابعة وهنقارن.',
    copyTitle:'تسعير مشروع',
    reserve:'احتياطي للمراجعات والتعديلات: لو المتوقع إن الشغل ياخد وقت أكتر، زوّد 15-20% فوق الرقم ده.',
    months:'الشهر', empty:'اختار الأول'
  },
  en:{
    brand:"Tas'eer", topTag:'Freelance pricing calculator', kicker:'For freelancers',
    heroTitle:'Know your price <span>before you agree</span>',
    heroSub:'No guessing. Pick your field, answer a few questions, and get a number built on your time, costs, experience and the value of the work to the client.',
    s1Title:'Pick your field', s1Sub:'Each field has different service types. Pick the one that fits your work.',
    s2Title:'Project details', s2Sub:'Pick the service type, then write how many hours it will take you.',
    s3Title:'Your monthly costs', s3Sub:'This is where your hourly rate comes from. Starting values, change them to yours.',
    s4Title:'Difficulty, experience, client', s4Sub:'These three move the price above the project floor.',
    hoursLabel:'How many hours will this service take you?', hoursHint:'Write the actual hours this service will take you, based on your experience and past work.', hoursRequired:'Write the number of hours first so we can continue 👆',
    lblTools:'Tools and subscriptions per month (EGP)',
    lblNet:'Internet per month (EGP)', lblSpace:'Workspace, power, desk per month (EGP)',
    lblHours:'Billable hours per month',
    rateLabel:'Your hourly rate', rateNote:'= (tools + internet + workspace) ÷ billable hours',
    gComplex:'Project difficulty', gExp:'Your experience in this field', gValue:'Client size / value of the work',
    gB:'Optional: how much will the client gain from this?',
    bHint:'If you know a rough number, enter it with your fair share. This prices the work by its value to the client.',
    lblB:'Expected client gain (EGP)', lblS:'Your share of the gain (%)',
    resPill:'Suggested price', statFloor:'Your floor (your costs)', statRate:'Market average hourly rate', statHours:'Project hours',
    mkTitle:'Egyptian market rates in your field', mkMinLabel:'Lowest hourly rate in the market', mkAvgLabel:'Average hourly rate', mkMaxLabel:'Highest hourly rate',
    mkProj:(h,a,lo,hi)=>`For your project (${h}h): market-average price ${a} EGP, market range ${lo} — ${hi} EGP.`,
    mkNote:'Based on published Egyptian market rates (freelance rate guides, studio price lists, Upwork Egypt rates) — December 2026. Estimates that move with the market.',
    mkHint:(f,lo,avg,hi)=>`In the Egyptian market, ${f} hourly rates range ${lo} — ${hi} EGP, averaging ${avg} EGP.`,
    liCostRate:'Your hourly rate from your costs', liCostFloor:'Your project floor from your costs (hours × your rate)',
    liMktAvg:'Market average hourly rate for your field', liMktBase:'Your project at the market average (hours × average)',
    liCostPrice:'Your cost-based price after the factors', liMktPrice:'Market price after the factors (difficulty × experience × client)',
    floorGuard:'The suggested price never drops below the floor that covers your costs.',
    bdTitle:'How the number was built', vbTitle:'Value-based check',
    resDisclaimer:'This is an estimate anchored to Egyptian market rates in your field, adjusted for your time, costs, experience and the value of the work to the client, and never below the floor that covers your costs. Estimates, not a final quote.',
    copyBtn:'Copy the quote', restartBtn:'Start over', back:'Back', next:'Next', showResult:'See the price',
    footNote:'An estimating tool, not a final quote. Everything runs in your browser; nothing is stored.',
    steps:['Field','Project','Your costs','Details','Price'],
    cur:'EGP', hours:'h', copied:'Copied ✓',
    rangeTxt:(a,b)=>`Suggested negotiating range: ${a} — ${b} EGP`,
    ctx:(f,t,h)=>`${f} · ${t} · ${h}h`,
    liHourly:'Your hourly rate', liFloor:'Project floor (hours × hourly rate)',
    liComplex:'After the difficulty factor', liExp:'After the experience factor', liValue:'After the client-value factor',
    liValuePrice:'Price by the value to the client', liFinal:'Final suggested price',
    vbText:(b,s,p)=>`Client expects ${b} EGP; your ${s}% share = ${p} EGP.`,
    vbHigher:'That is higher than the time-based price, so the suggestion follows it.', vbLower:'The time-based price is higher, so the suggestion follows it.',
    vbOff:'If you know the client expected gain, enter it in step 4 and we will compare.',
    copyTitle:'Quote',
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
  exp: 1,
  value: 0,
  tools: 3000,
  net: 500,
  space: 1500,
  sellHours: 100,
  gain: 0,
  share: 10
};

/* ============ MATH ============ */
function calc() {
  const monthly = (+S.tools || 0) + (+S.net || 0) + (+S.space || 0);
  const sellH = Math.max(1, +S.sellHours || 1);
  const rate = monthly / sellH;                 // user's cost hourly rate
  const hours = Math.max(0, +S.hours || 0);
  const floor = hours * rate;                   // cost floor: never price below this
  const mkt = marketFor();
  const mktBase = hours * mkt.avg;              // project at market average rate
  const mktLowP = hours * mkt.min, mktHighP = hours * mkt.max;
  const C = COMPLEX[S.complex].v, E = EXP[S.exp].v, V = VALUE[S.value].v;
  const mult = C * E * V;
  const afterC = mktBase * C, afterE = afterC * E, base = afterE * V;   // market-anchored price
  const costPrice = floor * mult;               // cost-based price with same factors
  const gain = Math.max(0, +S.gain || 0), share = Math.max(0, +S.share || 0);
  const valuePrice = gain > 0 ? gain * share / 100 : 0;
  const raw = Math.max(base, floor, valuePrice);
  const final = round50(raw);
  const low = Math.max(round50(final * 0.9), Math.min(round50(floor), final));
  return { monthly, sellH, rate, hours, floor, mkt, mktBase, mktLowP, mktHighP, C, E, V, mult, afterC, afterE, base, costPrice, gain, share, valuePrice, final, low, high: round50(final * 1.1) };
}

/* ============ STATIC TEXT ============ */
function applyLang() {
  const L = T[S.lang];
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  $('langBtn').textContent = S.lang === 'ar' ? 'EN' : 'عربي';
  const set = (id, val) => { const el = $(id); if (el) el.textContent = val; };
  set('brandName', L.brand); set('topTag', L.topTag); set('heroKicker', L.kicker);
  document.title = S.lang === 'ar' ? 'تسعير — حاسبة أسعار الفريلانسر' : "Tas'eer — Freelance pricing calculator";
  $('heroTitle').innerHTML = L.heroTitle;
  set('heroSub', L.heroSub);
  set('s1Title', L.s1Title); set('s1Sub', L.s1Sub);
  set('s2Title', L.s2Title); set('s2Sub', L.s2Sub);
  set('s3Title', L.s3Title); set('s3Sub', L.s3Sub);
  set('s4Title', L.s4Title); set('s4Sub', L.s4Sub);
  set('hoursLabel', L.hoursLabel); set('hoursHint', L.hoursHint);
  set('lblTools', L.lblTools); set('lblNet', L.lblNet);
  set('lblSpace', L.lblSpace); set('lblHours', L.lblHours);
  set('rateLabel', L.rateLabel); set('rateNote', L.rateNote);
  set('gComplex', L.gComplex); set('gExp', L.gExp); set('gValue', L.gValue);
  set('gB', L.gB); set('bHint', L.bHint); set('lblB', L.lblB); set('lblS', L.lblS);
  set('resPill', L.resPill); set('statFloorLabel', L.statFloor);
  set('statRateLabel', L.statRate); set('statHoursLabel', L.statHours);
  set('mkTitle', L.mkTitle); set('mkMinLabel', L.mkMinLabel);
  set('mkAvgLabel', L.mkAvgLabel); set('mkMaxLabel', L.mkMaxLabel); set('mkNote', L.mkNote);
  set('bdTitle', L.bdTitle); set('vbTitle', L.vbTitle);
  set('resDisclaimer', L.resDisclaimer);
  set('copyBtn', L.copyBtn); set('restartBtn', L.restartBtn);
  set('backBtn', L.back); set('footNote', L.footNote);
  renderSteps(); renderFields(); renderTypes(); renderChips(); updateRate(); updateNav();
  if (S.step === 'result') renderResult();
}

/* ============ STEPS ============ */
function renderSteps() {
  const L = T[S.lang];
  const nav = $('stepsNav');
  nav.innerHTML = '';
  const order = [1, 2, 3, 4, 'result'];
  order.forEach((n, i) => {
    const el = document.createElement('div');
    const done = S.step === 'result' ? true : (typeof S.step === 'number' && n !== 'result' && n < S.step);
    el.className = 'pseg' + (S.step === n ? ' active' : '') + (done && S.step !== n ? ' done' : '');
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
      if (S.step === 1) setTimeout(() => go(2), 180);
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
  if (mh) { const m = marketFor(); mh.textContent = t('mkHint')(S.lang === 'ar' ? f.ar : f.en, fmt(m.min), fmt(m.avg), fmt(m.max)); }
  f.types.forEach((ty, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt' + (S.type === i ? ' sel' : '');
    b.innerHTML = '<b>' + (S.lang === 'ar' ? ty.ar : ty.en) + '</b>';
    b.onclick = () => {
      S.type = i;
      renderTypes(); updateNav();
      $('hoursInput').focus();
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
function renderChips() {
  chipRow($('complexRow'), COMPLEX, 'complex');
  chipRow($('expRow'), EXP, 'exp');
  chipRow($('valueRow'), VALUE, 'value');
}

/* ============ RATE BOX ============ */
function updateRate() {
  const c = calc();
  $('rateValue').textContent = fmt(c.rate) + ' ' + t('cur');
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
  if (S.step === 3) ok = (+S.sellHours > 0);
  next.disabled = !ok;
}

function go(step, skipScroll) {
  S.step = step;
  document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
  const target = document.querySelector('[data-panel="' + step + '"]');
  if (target) target.classList.remove('hidden');
  if (step === 3) updateRate();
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
  $('statFloor').textContent = fmt(c.floor) + ' ' + L.cur;
  $('statRate').textContent = fmt(c.mkt.avg) + ' ' + L.cur;
  $('statHours').textContent = fmt(c.hours);
  $('mkMin').textContent = fmt(c.mkt.min) + ' ' + L.cur;
  $('mkAvg').textContent = fmt(c.mkt.avg) + ' ' + L.cur;
  $('mkMax').textContent = fmt(c.mkt.max) + ' ' + L.cur;
  $('mkProj').textContent = L.mkProj(fmt(c.hours), fmt(c.mktBase), fmt(c.mktLowP), fmt(c.mktHighP));

  const rows = [
    [L.liCostRate + ' (' + fmt(c.monthly) + ' ÷ ' + fmt(c.sellH) + ')', fmt(c.rate) + ' ' + L.cur],
    [L.liCostFloor + ' (' + fmt(c.hours) + ' × ' + fmt(c.rate) + ')', fmt(c.floor) + ' ' + L.cur],
    [L.liMktAvg, fmt(c.mkt.avg) + ' ' + L.cur],
    [L.liMktBase + ' (' + fmt(c.hours) + ' × ' + fmt(c.mkt.avg) + ')', fmt(c.mktBase) + ' ' + L.cur],
    [L.liComplex + ' (×' + c.C + ')', fmt(c.afterC) + ' ' + L.cur],
    [L.liExp + ' (×' + c.E + ')', fmt(c.afterE) + ' ' + L.cur],
    [L.liValue + ' (×' + c.V + ')', fmt(c.base) + ' ' + L.cur],
    [L.liCostPrice, fmt(c.costPrice) + ' ' + L.cur]
  ];
  if (c.valuePrice > 0) rows.push([L.liValuePrice + ' (' + fmt(c.gain) + ' × ' + c.share + '%)', fmt(c.valuePrice) + ' ' + L.cur]);
  rows.push([L.liFinal, fmt(c.final) + ' ' + L.cur]);
  $('bdList').innerHTML = rows.map(r => '<li><span>' + r[0] + '</span><b>' + r[1] + '</b></li>').join('');

  const vb = $('valueBox');
  vb.classList.remove('hidden');
  $('vbText').textContent = c.valuePrice > 0
    ? L.vbText(fmt(c.gain), c.share, fmt(c.valuePrice)) + ' ' + (c.valuePrice > c.base ? L.vbHigher : L.vbLower)
    : L.vbOff;
}

/* ============ COPY ============ */
function copyQuote() {
  const L = T[S.lang];
  const c = calc();
  const f = S.field !== null ? FIELDS[S.field] : null;
  const ty = f ? f.types[S.type] : null;
  const lines = [
    L.copyTitle + ': ' + (f ? (S.lang === 'ar' ? f.ar : f.en) : '') + ' - ' + (ty ? (S.lang === 'ar' ? ty.ar : ty.en) : ''),
    L.statHours + ': ' + fmt(c.hours),
    L.mkMinLabel + ': ' + fmt(c.mkt.min) + ' ' + L.cur,
    L.mkAvgLabel + ': ' + fmt(c.mkt.avg) + ' ' + L.cur,
    L.mkMaxLabel + ': ' + fmt(c.mkt.max) + ' ' + L.cur,
    L.mkProj(fmt(c.hours), fmt(c.mktBase), fmt(c.mktLowP), fmt(c.mktHighP)),
    L.statFloor + ': ' + fmt(c.floor) + ' ' + L.cur,
    L.resPill + ': ' + fmt(c.final) + ' ' + L.cur,
    L.rangeTxt(fmt(c.low), fmt(c.high)),
    L.reserve
  ];
  const text = lines.join('\n');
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
$('nextBtn').onclick = () => { if (S.step === 4) { go('result'); return; } go(S.step + 1); };
$('backBtn').onclick = () => { if (S.step === 'result') { go(4); return; } if (S.step > 1) go(S.step - 1); };
$('restartBtn').onclick = () => { go(1); };
$('copyBtn').onclick = copyQuote;

$('hoursMinus').onclick = () => { S.hours = Math.max(0, (+S.hours || 0) - 1); $('hoursInput').value = S.hours > 0 ? S.hours : ''; updateNav(); };
$('hoursPlus').onclick = () => { S.hours = (+S.hours || 0) + 1; $('hoursInput').value = S.hours; updateNav(); };
$('hoursInput').oninput = (e) => { S.hours = e.target.value === '' ? 0 : Math.max(0, +e.target.value || 0); updateNav(); };

[['inTools', 'tools'], ['inNet', 'net'], ['inSpace', 'space'], ['inSellHours', 'sellHours'], ['inGain', 'gain'], ['inShare', 'share']].forEach(([id, key]) => {
  const el = $(id);
  const saved = localStorage.getItem('pc_' + key);
  if (saved !== null && saved !== '' && !isNaN(+saved)) S[key] = +saved;
  el.value = S[key];
  el.oninput = (e) => {
    S[key] = +e.target.value || 0;
    localStorage.setItem('pc_' + key, S[key]);
    updateRate(); updateNav();
  };
});

applyLang();
go(1, true);
