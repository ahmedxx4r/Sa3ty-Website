const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync('/home/hatch/workspace/taseer-site/app.js', 'utf8');
const html = fs.readFileSync('/home/hatch/workspace/taseer-site/index.html', 'utf8');

function makeEl() {
  const el = {
    children: [], style: {}, dataset: {}, value: '', textContent: '', innerHTML: '', disabled: false,
    classList: { _s: new Set(), add(c){this._s.add(c)}, remove(c){this._s.delete(c)}, toggle(c,f){ f?this._s.add(c):this._s.delete(c)}, contains(c){return this._s.has(c)} },
    appendChild(c){ this.children.push(c); return c; },
    focus(){}, click(){ if(this.onclick) this.onclick(); },
    setAttribute(){}, getBoundingClientRect(){ return {top:0}; }, select(){}
  };
  return el;
}
const els = {};
const sandbox = {
  console, Intl, Math, JSON, setTimeout: (f)=>0,
  localStorage: { _d:{}, getItem(k){return this._d[k]??null}, setItem(k,v){this._d[k]=String(v)} },
  document: {
    documentElement: {},
    getElementById(id){ return els[id] || (els[id]=makeEl()); },
    createElement(){ return makeEl(); },
    querySelector(){ return makeEl(); },
    querySelectorAll(){ return []; },
    title: ''
  },
  window: { scrollY: 0, scrollTo(){} },
  navigator: {}
};
sandbox.window.document = sandbox.document;
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const run = (code) => vm.runInContext(code, sandbox);
let pass = 0, fail = 0;
const ok = (name, cond, extra='') => { if (cond) { pass++; console.log('PASS', name); } else { fail++; console.log('FAIL', name, extra); } };

ok('STEP_ORDER costs last', JSON.stringify(run('STEP_ORDER')) === JSON.stringify([1,2,3,'result',5]));

run(`S.field=1; S.type=0; S.hours=10; S.tier=1; S.complex=1; S.value=0; S.gain=0; S.costsChecked=false;`);
let c = run('calc()');
ok('mid tier avg 700', c.mkt.avg===700, JSON.stringify(c.mkt));
ok('effective hourly = avg*C*V = 910', c.effHourly===910, c.effHourly);
ok('suggested uses tier avg: 9100', c.final===9100, c.final);
ok('market max price = hours x tier max 9000', c.mktMaxP===9000, c.mktMaxP);
ok('no floor before costs check', c.floorRaised===false);

run('S.tier=0;'); c = run('calc()');
ok('beginner avg 350', c.mkt.avg===350 && c.effHourly===455, JSON.stringify([c.mkt.avg,c.effHourly]));
run('S.tier=2;'); c = run('calc()');
ok('expert avg 1500', c.mkt.avg===1500 && c.effHourly===1950, JSON.stringify([c.mkt.avg,c.effHourly]));

run(`S.tier=1; S.costsChecked=true; S.tools=3000; S.net=500; S.space=1500; S.sellHours=100;`);
c = run('calc()');
ok('toolsPerHour 30', c.toolsPerHour===30, c.toolsPerHour);
ok('netPerHour 880', c.netPerHour===880, c.netPerHour);
ok('toolsTotal 300, netTotal 8800', c.toolsTotal===300 && c.netTotal===8800, JSON.stringify([c.toolsTotal,c.netTotal]));
ok('floor 500 not raised', c.floor===500 && c.floorRaised===false && c.final===9100, JSON.stringify([c.floor,c.final]));

run(`S.tools=80000; S.net=10000; S.space=10000; S.sellHours=100;`);
c = run('calc()');
ok('costRate 1000 floor 10000', c.costRate===1000 && c.floor===10000, JSON.stringify([c.costRate,c.floor]));
ok('floor raises final to 10000', c.floorRaised===true && c.final===10000, JSON.stringify([c.floorRaised,c.final]));
ok('low range protected at floor', c.low===10000, c.low);
ok('toolsPerHour 800 net 110', c.toolsPerHour===800 && c.netPerHour===110, JSON.stringify([c.toolsPerHour,c.netPerHour]));

run(`S.tools=120000; S.net=0; S.space=0;`);
c = run('calc()');
ok('toolsEatRate true, net 0', c.toolsEatRate===true && c.netPerHour===0, JSON.stringify([c.toolsEatRate,c.netPerHour]));

run(`S.tools=3000; S.net=500; S.space=1500; S.sellHours=100; S.lang='ar';`);
const q = run('buildQuoteText()');
ok('quote has avg+max', q.includes('متوسط سعر الساعة') && q.includes('أعلى سعر ساعة'));
ok('quote has no min line', !q.includes('أقل سعر ساعة'));
ok('quote has split', q.includes('شامل أدوات واشتراكات') && q.includes('الصافي'));
ok('quote has tier', q.includes('متوسط'));

ok('no income field in source', !/lblIncome|inIncome|S\.income/.test(src));
ok('no preset hours in types', !/types:\[\{[^}]*\bh:/.test(src));
ok('no min display in HTML', !/mkMin|أقل سعر ساعة/.test(html));
ok('manual hours required logic', src.includes('hoursRequired'));
run('S.hours=0; S.costsChecked=false;'); c = run('calc()');
ok('zero hours -> zero price', c.final===0, c.final);

const tiersOk = run(`Object.values(MARKET).every(b => ['beginner','mid','expert'].every(k => b[k] && b[k].min < b[k].avg && b[k].avg < b[k].max)) && Object.keys(MARKET).length===10`);
ok('all 10 fields tiered, avg inside band', tiersOk===true);

/* ===== UX fixes: no auto-advance, no mobile zoom ===== */
const css = fs.readFileSync('/home/hatch/workspace/taseer-site/styles.css', 'utf8');
ok('no auto-advance timer in source', !/setTimeout\(\(\)\s*=>\s*go\(/.test(src));
ok('no programmatic focus() in source', !/\.focus\(\)/.test(src));
ok('touch-action manipulation in CSS', /touch-action:\s*manipulation/.test(css));
ok('user-select none on controls', /user-select:\s*none/.test(css));
const inpFont = css.match(/\.inp input\{[^}]*font-size:\s*(\d+)px/);
ok('.inp input font-size >= 16px', !!inpFont && +inpFont[1] >= 16, inpFont && inpFont[1]);
const hrsFont = css.match(/\.hours-ctrl input\{[^}]*font-size:\s*(\d+)px/);
ok('hours input font-size >= 16px', !!hrsFont && +hrsFont[1] >= 16, hrsFont && hrsFont[1]);
ok('global input font-size guard 16px', /(^|\n)input,select,textarea\{font-size:16px\}/.test(css));
const htmlBtns = html.match(/<button[^>]*>/g) || [];
ok('all HTML buttons type=button', htmlBtns.length > 0 && htmlBtns.every(b => b.includes('type="button"')), htmlBtns.join(' '));
ok('dynamic buttons set type=button', (src.match(/b\.type = 'button'/g) || []).length >= 4);

/* Behavioral: selecting options highlights only; Next is the only way forward. */
run('S.step=1; S.field=null; renderFields(); updateNav();');
const nFields = run('FIELDS.length');
const fieldBtns = els['fieldGrid'].children.slice(-nFields); /* stub keeps old children; take the latest render */
ok('field buttons rendered', fieldBtns.length === nFields, fieldBtns.length);
fieldBtns[1].click();
ok('field select does not advance', run('S.step') === 1 && run('S.field') === 1, run('S.step'));
ok('next enabled after field select', els['nextBtn'].disabled === false);
els['nextBtn'].click();
ok('next advances to step 2', run('S.step') === 2, run('S.step'));
const typeBtns = els['typeGrid'].children.slice(-run('FIELDS[S.field].types.length'));
typeBtns[1].click();
ok('type select does not advance', run('S.step') === 2 && run('S.type') === 1, run('S.step'));
run('S.hours=5; updateNav();');
els['nextBtn'].click();
ok('next advances to step 3', run('S.step') === 3, run('S.step'));
els['tierRow'].children[2].click();
ok('tier select does not advance', run('S.step') === 3 && run('S.tier') === 2, run('S.step'));
els['complexRow'].children[0].click();
ok('complexity select does not advance', run('S.step') === 3, run('S.step'));
els['valueRow'].children[1].click();
ok('value select does not advance', run('S.step') === 3, run('S.step'));
els['nextBtn'].click();
ok('next from step 3 shows result', run('S.step') === 'result', run('S.step'));

/* ===== Font (Almarai) + dark mode ===== */
ok('Almarai font link in HTML', /family=Almarai:wght@300;400;700;800/.test(html));
ok('Almarai in CSS font stack', /font-family:"Almarai"/.test(css));
ok('no Cairo left', !/Cairo/.test(html) && !/Cairo/.test(css));
ok('dark theme styles in CSS', /\[data-theme="dark"\]/.test(css) && /--bg:#0B1220/.test(css));
ok('theme toggle button in HTML', /id="themeBtn"/.test(html) && /الوضع الليلي/.test(html));
ok('theme persists via localStorage + system default', /sa3ty-theme/.test(html) && /prefers-color-scheme: dark/.test(html));

/* ===== Tier cards: NO price at all — price appears only in the result step ===== */
ok('tierAvgNote removed from source', !/tierAvgNote/.test(src));
const tierBtns = els['tierRow'].children.slice(-3);
ok('tier cards rendered (3)', tierBtns.length === 3, tierBtns.length);
ok('tier cards show name + description only, no price', tierBtns.every(b => /<b>.+<\/b><small>.+<\/small>/.test(b.innerHTML) && !/ج\.م\/ساعة|EGP\/h|متوسط السوق|Market average|\d/.test(b.innerHTML)), tierBtns.map(b=>b.innerHTML).join(' | '));
ok('result still shows effective hourly (AR)', run(`T.ar.effHourly('700')`).includes('700 ج.م/ساعة'), run(`T.ar.effHourly('700')`));
ok('result still shows effective hourly (EN)', run(`T.en.effHourly('700')`).includes('700 EGP/h'), run(`T.en.effHourly('700')`));

/* ===== Footer legal lines ===== */
ok('footer copyright line in English LTR', /<div class="foot-legal" dir="ltr" lang="en">[\s\S]*© 2026 Nexlova\. All rights reserved\./.test(html));
ok('footer creator line in English', html.includes('Created by Ahmed Atef'));
ok('footer Facebook link opens in new tab', /href="https:\/\/www\.facebook\.com\/nexlova" target="_blank" rel="noopener"/.test(html) && html.includes('Nexlova on Facebook'));
ok('footer Nexlova website link opens in new tab', /href="https:\/\/nexlova\.space" target="_blank" rel="noopener"/.test(html) && html.includes('nexlova.space'));
ok('in-page Nexlova strip under hero with icon buttons', /<aside class="nx-strip"[\s\S]*?<\/section>[\s\S]*?nx-strip/.test(html) || html.includes('class="nx-strip"'));
ok('strip Facebook button has f icon + link', /class="nx-btn" href="https:\/\/www\.facebook\.com\/nexlova" target="_blank" rel="noopener"><svg/.test(html));
ok('strip website button has globe icon + link', /class="nx-btn" href="https:\/\/nexlova\.space" target="_blank" rel="noopener"><svg/.test(html));
ok('strip texts translated AR/EN', run(`T.ar.nxTitle`)==='الشركة المنتجة' && run(`T.ar.nxSub`)==='Nexlova — حلول ذكاء اصطناعي للأعمال' && run(`T.en.nxTitle`)==='Produced by' && run(`T.en.nxSub`)==='Nexlova — AI solutions for business' && run(`T.en.nxFb`).includes('Facebook'));
ok('strip producer label in static HTML', html.includes('<b id="nxTitle">الشركة المنتجة</b>') && html.includes('Nexlova — حلول ذكاء اصطناعي للأعمال'));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
