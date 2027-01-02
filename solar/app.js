/* الطاقة الشمسية بالمختصر المفيد — كورس تفاعلي
   قاعدة قاعدة: كل سؤال غلط بيرجع، وبعدين 5 صح ورا بعض لحتى تنفتح القاعدة يلي بعدها. */
(function () {
  'use strict';

  const INAPP = /MrElectroAIApp/.test(navigator.userAgent);   // داخل التطبيق: لا أسعار ولا شراء (Google Play)
  const WA_NUMBER = '96179434479';           // رقم أنور (واتساب)
  const WA_DISPLAY = '+961 79 434 479';
  const CFG = window.COURSE_CONFIG || {};
  const STREAK_TARGET = CFG.streak || 0;                    // اختبار «صح ورا بعض» انلغى (أنور): القاعدة بتخلص بس يجاوب أسئلتها كلها صح
  const TEACHER = (() => { try { return localStorage.getItem('meaTeacher') === '1'; } catch (e) { return false; } })();
  const REQUEUE_GAP = 3;                      // السؤال الغلط بيرجع بعد كم سؤال
  const KEY = CFG.storageKey || 'solar-course-v1';
  const BOOK = CFG.book || 'الطاقة الشمسية بالمختصر المفيد';
  const LAB = CFG.lab || '../lab/#';
  const CHALLENGE = CFG.challenge === true;   // التحدّي (خصم عالكتاب) مطفي لهالكورس

  // ---------- الشرط: لازم يخلّص كورس الكتاب الأول ----------
  const PRE_KEY = CFG.preKey || 'electro-course-v1';   // نفس مفتاح الكورس الأول (نفس الموقع)
  const PRE_URL = CFG.preUrl || '../course/';
  const PRE_TOTAL = 18;
  const GATE = CFG.gate === true;   // الشرط مطفي: الكورس مفتوح للكل. لترجّعو: window.COURSE_CONFIG = { gate: true }
  const ADVICE_AT = 4;   // من كم غلطة بقاعدة منقلّو يرجع للكورس الأول
  const BASICS = { 1: 'الفولت، الأمبير، والأوم', 2: 'الأسلاك الثلاثة (Phase وNeutral وEarth)', 4: 'مقاطع الأسلاك', 5: 'الـMCB والـRCD',
    8: 'حساب الواط والأمبير', 9: 'الـTimer والـPhotocell', 10: 'الـContactor', 13: 'الـFloat Switch', 14: 'حماية الجهد (Voltage Protector)',
    16: 'ترتيب لوحة التوزيع', 17: 'كيف تجد العطل', 18: 'الأخطاء الستة القاتلة' };
  // كل قاعدة بالطاقة الشمسية، شو بتحتاج من الكتاب الأول
  const NEEDS = { 1: [1, 8], 2: [1, 8], 3: [1], 4: [1], 6: [8], 7: [1, 8], 9: [8], 10: [8], 11: [8], 12: [5, 16], 13: [14], 14: [8],
    15: [16], 16: [16, 10], 17: [2], 20: [13, 10], 21: [16], 22: [16], 23: [5], 24: [4, 1], 25: [5], 26: [14], 27: [2, 5],
    29: [18], 30: [17], 31: [17], 32: [18] };
  const LEAD = (() => { try { return JSON.parse(localStorage.getItem('mea_lead') || 'null') || {}; } catch (e) { return {}; } })();
  function preData() { try { const raw = localStorage.getItem(PRE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function preStatus() {
    const o = preData();
    const passed = o && o.rules ? Object.values(o.rules).filter((r) => r && r.passed).length : 0;
    return { done: !!(o && o.finishedAt), passed, started: !!o, name: o && o.name, phone: o && o.phone };
  }
  function adviceHtml(n) {
    const list = (NEEDS[n] && NEEDS[n].length ? NEEDS[n] : [1, 8]).map((k) => `<li>القاعدة ${k}: ${esc(BASICS[k] || '')}</li>`).join('');
    return `<div class="advice"><b>💡 نصيحة من أنور:</b> أخطاؤك كثيرة في هذه القاعدة. غالبًا لم يثبت الأساس من الكتاب الأول بعد.
      راجِع هذه القواعد في الدورة الأولى، ثم تابِع هنا:<ul>${list}</ul>
      <a class="tool" href="${PRE_URL}" target="_blank" rel="noopener">افتح الدورة الأولى</a></div>`;
  }
  const NEED_KEY = CFG.requireKey !== false;   // الكورس بينفتح بمفتاح الكتاب (أنور: كل شي مقفول إلا العيّنة)
  const OWN_KEY = 'meaBook_solar';
  const owned = () => { try { const v = localStorage.getItem(OWN_KEY); return v === '1' || (!!v && v.slice(0, 6) === 'until:' && v.slice(6) >= new Date().toISOString().slice(0, 10)) || localStorage.getItem('meaTeacher') === '1'; } catch (e) { return false; } };

  // تحدّي الكتاب: يلي بيخلّص بـ 5 غلطات أو أقل بياخد الكتاب بخصم 30%
  const CHALLENGE_MAX = 5;
  const CHALLENGE_PRICE = 7;
  const BOOK_FULL = 10;

  // نفس قاعدة مفاتيح أدوات MrElectroAI (tools/lock.js)
  const SB_URL = 'https://utjpvjnhffapbwpbkkuc.supabase.co';
  const SB_KEY = 'sb_publishable_wSY0Oa0SmW_Ipgaerw-zCA_CM_PZQvK';
  const BOOK_TOOL = 'book3';
  const TOTAL = RULES.length;

  const $app = document.getElementById('app');
  const $who = document.getElementById('who');

  // ---------- storage ----------
  let S = load();
  try { if (S && S.startedAt && S.startedAt < Date.parse('2026-11-13T00:00:00+02:00') && localStorage.getItem(OWN_KEY) !== '1') localStorage.setItem(OWN_KEY, '1'); } catch (e) {}
  // كل يوم: منتأكد إنو المفتاح بعدو شغّال عهالتلفون، وإلا بيتسكّر الكتاب
  setTimeout(async () => { try {
    const k = localStorage.getItem('meaKey_solar'); if (!k || Date.now() - (+localStorage.getItem('meaChk_solar') || 0) < 72e6) return;
    const r = await verifyKey(k);
    if (r.ok) localStorage.setItem('meaChk_solar', String(Date.now()));
    else if (r.revoked) { ['meaBook_', 'meaKey_', 'meaPdf_', 'meaChk_'].forEach((p) => localStorage.removeItem(p + 'solar')); alert(r.msg); location.reload(); }
  } catch (e) {} }, 1500);
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  const COURSE_ID = 'solar';
  const CHALLENGE_ON = CHALLENGE;

  // ---------- بيوصل لأنور لحالو: كل قاعدة بتخلص بتنحفظ بقاعدة البيانات (إضافة بس، ما حدا بيقدر يقرا غير أنور) ----------
  function cid() {
    if (!S.cid) { S.cid = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12)); save(); }
    return S.cid;
  }
  function snapshot() {
    const rules = RULES.map((r) => { const st = S.rules[r.n] || {}; return { n: r.n, t: r.title, m: st.mistakes || 0, a: st.answers || 0, s: st.start || null, e: st.end || null, p: !!st.passed }; });
    const weak = [];
    RULES.forEach((r) => { const st = S.rules[r.n]; if (!st) return; Object.entries(st.missed || {}).forEach(([qi, c]) => { const q = r.q[qi]; if (q) weak.push({ n: r.n, c, q: q.q, a: q.a[0] }); }); });
    weak.sort((x, y) => y.c - x.c);
    const done = rules.filter((r) => r.p).length;
    return { done, m: rules.reduce((s, r) => s + r.m, 0), a: rules.reduce((s, r) => s + r.a, 0), rules, weak: weak.slice(0, 20) };
  }
  let reporting = false;
  async function report() {
    if (TEACHER) return;
    progress(true);
    if (!S || !S.name || reporting) return;
    const x = snapshot();
    const sig = x.done + '|' + (S.finishedAt || 0);
    if (S.repSig === sig) return;
    reporting = true;
    try {
      const res = await fetch(SB_URL + '/rest/v1/course_results', { method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ client_id: cid(), course: COURSE_ID, event: S.finishedAt ? 'finish' : (x.done ? 'rule' : 'start'),
          name: String(S.name).slice(0, 80), phone: String(S.phone).slice(0, 25), rules_done: x.done, total: TOTAL, mistakes: x.m, answers: x.a,
          started_at: S.startedAt ? new Date(S.startedAt).toISOString() : null, finished_at: S.finishedAt ? new Date(S.finishedAt).toISOString() : null,
          data: { rules: x.rules, weak: x.weak, challenge: CHALLENGE_ON ? challengeOk() : null, max: CHALLENGE_ON ? CHALLENGE_MAX : null } }) });
      if (res.ok) { S.repSig = sig; save(); }
    } catch (e) {} finally { reporting = false; }
  }
  window.addEventListener('online', () => report());

  // ---------- وين وصل بالضبط (بيتحدّث مع كل جواب، كل 15 ثانية بالأكتر) ----------
  function where() {
    if (S.finishedAt) return { cur_rule: null, cur_phase: 'done', cur_done: null, cur_of: null };
    const n = S.current, st = S.rules[n], q = RULES[n - 1] ? RULES[n - 1].q.length : 0;
    if (!st || !st.start) return { cur_rule: n, cur_phase: 'new', cur_done: 0, cur_of: q };
    if (st.phase === 'learn') return { cur_rule: n, cur_phase: 'learn', cur_done: Math.max(0, q - st.queue.length), cur_of: q };
    return { cur_rule: n, cur_phase: 'check', cur_done: st.streak || 0, cur_of: STREAK_TARGET };
  }
  let progT = 0, progTimer = null;
  function progress(now) {
    if (!S || !S.name || TEACHER) return;
    clearTimeout(progTimer);
    const wait = now ? 0 : Math.max(0, 15000 - (Date.now() - progT));
    progTimer = setTimeout(() => {
      progT = Date.now();
      const x = snapshot(); let vid = null; try { vid = localStorage.getItem('mea_vid'); } catch (e) {}
      const body = Object.assign({ client_id: cid(), course: COURSE_ID, vid, name: String(S.name).slice(0, 80), phone: String(S.phone).slice(0, 25),
        rules_done: x.done, total: TOTAL, mistakes: x.m, answers: x.a,
        started_at: S.startedAt ? new Date(S.startedAt).toISOString() : null, finished_at: S.finishedAt ? new Date(S.finishedAt).toISOString() : null,
        data: { rules: x.rules, weak: x.weak, challenge: CHALLENGE_ON ? challengeOk() : null, src: (() => { try { return localStorage.getItem('mea_src'); } catch (e) { return null; } })() } }, where());
      fetch(SB_URL + '/rest/v1/rpc/save_progress', { method: 'POST', keepalive: true,
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p: body }) }).catch(() => {});
    }, wait);
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && progTimer) progress(true); });
  function fresh(name, phone) {
    return { v: 1, name, phone, startedAt: Date.now(), current: 1, finishedAt: null, textSent: false, pdfSent: false, rules: {} };
  }
  function R(n) {
    if (!S.rules[n]) {
      S.rules[n] = { start: null, end: null, mistakes: 0, answers: 0, missed: {}, phase: 'learn', queue: shuffle([...Array(RULES[n - 1].q.length).keys()]), streak: 0, last: -1, pending: null, passed: false };
    }
    return S.rules[n];
  }

  // ---------- helpers ----------
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function rule(n) { return RULES[n - 1]; }
  function fmtDate(t) {
    if (!t) return '—';
    const d = new Date(t);
    return d.toLocaleDateString('ar-LB-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' }) + ' — ' + d.toLocaleTimeString('ar-LB-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
  }
  function fmtDur(ms) {
    if (!ms || ms < 0) return '—';
    const m = Math.max(1, Math.round(ms / 60000));
    const h = Math.floor(m / 60), r = m % 60;
    if (h && r) return `${h} س و${r} د`;
    if (h) return `${h} ساعة`;
    return `${r} دقيقة`;
  }
  function header() { $who.textContent = S ? S.name : ''; }
  function top() { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }); }

  // ---------- router ----------
  let view = 'board';
  function render() {
    header();
    if (GATE && !S && !preStatus().done) return gate();
    if (!S) return welcome();
    if (GATE && !S.pre && !preStatus().done) return gate();
    if (NEED_KEY && !S.key && !owned()) return keyOnly();
    if (S.finishedAt) return finalScreen();
    if (view === 'quiz') return quiz();
    return board();
  }

  // ---------- الشرط ----------
  function gate() {
    const p = preStatus();
    const pct = Math.round(100 * p.passed / PRE_TOTAL);
    $app.innerHTML = `
      <img class="cover" src="cover.jpg?v=1121b" alt="غلاف كتاب ${BOOK}">
      <h1>ابدأ بالدورة الأولى</h1>
      <p>دورة الطاقة الشمسية مبنية على الكتاب الأول «الكهرباء بالمختصر المفيد»: الفولت والأمبير، وحساب الواط، والأسلاك، والقواطع، ولوحة التوزيع.
      إن لم تكن هذه ثابتة لديك، فستجد حسابات الطاقة الشمسية صعبة. لذلك تُفتح بعد أن تنهي الدورة الأولى.</p>
      <div class="challenge">${p.started
        ? `<b>${p.name ? esc(p.name.split(' ')[0]) + '، ' : ''}وصلت إلى القاعدة ${Math.min(p.passed + 1, PRE_TOTAL)} من ${PRE_TOTAL} في الدورة الأولى.</b>
           <div class="premeter" aria-hidden="true"><i style="width:${pct}%"></i></div>
           <span class="muted">بقي ${PRE_TOTAL - p.passed} ${PRE_TOTAL - p.passed === 1 ? 'قاعدة' : 'قواعد'}، وبعدها تُفتح لك دورة الطاقة الشمسية تلقائيًا.</span>`
        : `<b>لم تبدأ الدورة الأولى على هذا الهاتف بعد.</b> ${PRE_TOTAL} قاعدة، ومجانية.`}</div>
      <a class="btn volt" href="${PRE_URL}">${p.started ? 'تابِع الدورة الأولى' : 'ابدأ الدورة الأولى'}</a>
      <p class="muted" style="margin-top:16px">أنهيت الدورة الأولى على هاتف آخر؟ يجب إكمال الدورتين على الهاتف نفسه، أو راسِل أنور عبر واتساب <bdi dir="ltr">${WA_DISPLAY}</bdi>.</p>`;
  }

  // ---------- welcome ----------
  function welcome() {
    $app.innerHTML = `
      <img class="cover" src="cover.jpg?v=1121b" alt="غلاف كتاب ${BOOK}">
      <h1>أتقِن الكتاب قاعدةً قاعدة</h1>
      ${CFG.banner ? `<p class="err">${CFG.banner}</p>` : ''}
      <p>سنسألك ${RULES[0].q.length} أسئلة عن كل قاعدة من القواعد الـ${TOTAL}. كل سؤال تخطئ فيه يعود إليك حتى تجيب عنه بشكل صحيح${STREAK_TARGET ? `، وفي النهاية يجب أن تجيب عن ${STREAK_TARGET} أسئلة صحيحة متتالية` : ''}. لا تُفتح القاعدة التالية إلا بعد أن تتقن التي قبلها.</p>
      ${CHALLENGE && !INAPP ? `<div class="challenge"><b>🎁 التحدّي:</b> أنهِ الأسئلة الـ${RULES.length * RULES[0].q.length} بـ${CHALLENGE_MAX} أخطاء أو أقل، واحصل على الكتاب بخصم: <b>${CHALLENGE_PRICE}$</b> بدلًا من ${BOOK_FULL}$.</div>` : `<div class="challenge"><b>${RULES.length * RULES[0].q.length} سؤالًا</b> من 6 أنواع: مفهوم، وموقف، وعطل، وأرقام، ومخطط، وسلامة. وفي كل قاعدة يمكنك فتح رسمتها من الكتاب، وتجربة قطعتها في مختبر القطع.</div>`}
      <p class="muted">في نهاية الدورة ترسل ملخص عملك إلى أنور عبر واتساب، وإذا أنهيتها بـ5 أخطاء أو أقل، يرسل لك أنور شهادة باسمك 🎓</p>
      ${!preStatus().done ? `<p class="muted">جديد في الكهرباء؟ الأفضل أن تبدأ بـ<a href="${PRE_URL}">دورة الكتاب الأول</a> (الفولت والأمبير ولوحة التوزيع)، ويمكنك البدء هنا إن أردت.</p>` : ''}
      <form id="f" novalidate>
        <label for="nm">اسمك الكامل</label>
        <input id="nm" type="text" autocomplete="name" placeholder="مثلًا: محمد علي" required value="${esc(preStatus().name || LEAD.name || '')}">
        <label for="ph">رقم هاتفك (واتساب)</label>
        <input id="ph" type="tel" inputmode="tel" autocomplete="tel" placeholder="مثلًا: 70 123 456" dir="ltr" required value="${esc(preStatus().phone || LEAD.phone || '')}">
        <div class="hint">يُكتب الاسم على الشهادة كما تكتبه هنا.</div>
        ${NEED_KEY && !owned() ? keyField() : ''}
        <div class="err" id="err" role="alert"></div>
        <p class="muted" style="font-size:14px;margin:6px 0 10px">يصل اسمك ورقمك ونتيجتك إلى أنور وحده ليتابع معك، ولا يراها أحد غيره.</p>
        <button class="btn volt" type="submit">ابدأ الدورة</button>
      </form>
      ${NEED_KEY && !owned() ? buyHint() : ''}`;
    document.getElementById('f').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nm').value.trim().replace(/\s+/g, ' ');
      const phone = document.getElementById('ph').value.trim();
      const digits = phone.replace(/\D/g, '');
      const err = document.getElementById('err');
      if (name.length < 3) { err.textContent = 'اكتب اسمك الكامل (3 أحرف على الأقل).'; return; }
      if (digits.length < 7) { err.textContent = 'اكتب رقم هاتفك كاملًا.'; return; }
      if (!NEED_KEY || owned()) { S = fresh(name, phone); S.pre = true; save(); report(); view = 'board'; render(); top(); return; }
      activate(e.submitter || document.querySelector('#f button[type=submit]'), (code) => {
        S = fresh(name, phone); S.key = code; save(); report(); view = 'board'; render(); top();
      });
    });
  }

  // ---------- مفتاح الكتاب ----------
  function keyField() {
    return `<label for="ky">مفتاح الدورة</label>
        <input id="ky" type="text" autocomplete="off" spellcheck="false" placeholder="MEA-XXXX-XXXX" dir="ltr" style="text-transform:uppercase;font-family:'JetBrains Mono',monospace;letter-spacing:2px">
        <div class="hint">${/MrElectroAIApp/.test(navigator.userAgent) ? 'المفتاح يأتي مع الكتاب.' : 'يصلك المفتاح عبر واتساب مع الكتاب.'}</div>`;
  }
  function buyHint() {
    if (/MrElectroAIApp/.test(navigator.userAgent)) return ''; // جوّا التطبيق: ما في شرا برّا Google Play
    return `<p class="muted" style="text-align:center;margin-top:18px">ليس لديك مفتاح؟ <a href="https://wa.me/96179434479" style="color:var(--volt);font-weight:600">اطلب الكتاب عبر واتساب</a> ويصلك المفتاح معه.</p>`;
  }
  // طالب بلّش قبل ما ينحط المفتاح: منطلب المفتاح بس، وتقدّمو بيضل
  function keyOnly() {
    $app.innerHTML = `
      <h1>أدخل مفتاح الدورة</h1>
      <p>أهلًا ${esc(S.name.split(' ')[0])}. أصبحت الدورة لمن لديهم الكتاب، وتقدّمك محفوظ كما هو.</p>
      <form id="f" novalidate>
        ${keyField()}
        <div class="err" id="err" role="alert"></div>
        <button class="btn volt" type="submit">تابِع الدورة</button>
      </form>
      ${buyHint()}`;
    document.getElementById('f').addEventListener('submit', (e) => {
      e.preventDefault();
      activate(document.querySelector('#f button[type=submit]'), (code) => { S.key = code; save(); view = 'board'; render(); top(); });
    });
  }
  async function activate(btn, onOk) {
    const err = document.getElementById('err');
    const code = (document.getElementById('ky').value || '').trim().toUpperCase().replace(/\s+/g, '');
    if (code.length < 8) { err.textContent = 'اكتب مفتاح الدورة كاملًا.'; return; }
    const label = btn.textContent; btn.disabled = true; btn.textContent = 'جارٍ التحقق من المفتاح…';
    const r = iosWeb() ? { ok: false, msg: 'المفتاح يعمل من الأيقونة على الشاشة الرئيسية، لا من المتصفّح. أضف التطبيق إلى الشاشة الرئيسية، وافتحه منها، ثم أدخل المفتاح.' } : await verifyKey(code);
    btn.disabled = false; btn.textContent = label;
    if (!r.ok) { err.textContent = r.msg; return; }
    try { localStorage.setItem(OWN_KEY, r.expires ? 'until:' + r.expires : '1'); localStorage.setItem('meaKey_solar', code); localStorage.setItem('meaPdf_solar', r.pdf ? '1' : '0'); localStorage.setItem('meaChk_solar', String(Date.now())); } catch (e) {}
    onOk(code);
  }
  async function sb(path, opts) {
    const res = await fetch(SB_URL + '/rest/v1/' + path, Object.assign({}, opts, { headers: {
      apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=representation' } }));
    if (!res.ok) throw new Error(await res.text());
    return res.status === 204 ? null : res.json();
  }
  // نفس فحص app/path.js: اللابتوب إلو خانة لحالو بالمفتاح
  function isPc() { const u = navigator.userAgent; return /Windows NT|CrOS|Macintosh|X11/.test(u) && !/Android|iPhone|iPad|Mobile/.test(u) && !(/Macintosh/.test(u) && navigator.maxTouchPoints>1) && !(/X11/.test(u) && !/CrOS/.test(u) && matchMedia('(pointer:coarse)').matches); }
  // آيفون بالمتصفّح: التفعيل بس من الأيقونة يلّي عالشاشة الرئيسية (متل app/path.js)
  function iosWeb() { const u = navigator.userAgent; return (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) && !(navigator.standalone || matchMedia('(display-mode: standalone)').matches); }
  async function fingerprint() {
    // بصمة التلفون + رقم عشوائي خاص بهالتثبيت: المفتاح ما بيشتغل إلا عتلفون واحد
    const s = [navigator.language, screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(), navigator.hardwareConcurrency || 0].join('|');
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    let d = null; try { d = localStorage.getItem('meaDevId'); } catch (e) {}
    if (!d) { d = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('meaDevId', d); } catch (e) {} }
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 24) + ':' + d + (isPc() ? ':pc' : '');
  }
  async function verifyKey(code) {
    const fp = await fingerprint();
    let r;
    try { r = await sb('rpc/verify_license', { method: 'POST', body: JSON.stringify({ p_code: code, p_device: fp, p_tool: BOOK_TOOL }) }); }
    catch (e) { return { ok: false, msg: 'تعذّر التحقق من المفتاح. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.' }; }
    if (r && r.ok) return { ok: true, expires: r.expires || null, pdf: !!r.pdf };
    return { ok: false, revoked: !!(r && r.revoked), msg: (r && r.msg) || 'المفتاح غير صحيح. تحقق منه في الرسالة التي وصلتك.' };
  }

  // ---------- the board (18 breakers) ----------
  function board() {
    const done = Object.values(S.rules).filter((r) => r.passed).length;
    const mods = RULES.map((r) => {
      const st = R(r.n).passed ? 'done' : r.n === S.current ? 'now' : 'locked';
      const label = st === 'done' ? 'مُتقَنة' : st === 'now' ? 'الحالية' : 'مقفلة';
      return `<div class="mod ${st}" ${st === 'now' ? 'role="button" tabindex="0" data-go' : ''} aria-label="القاعدة ${r.n}: ${esc(r.title)} — ${label}">
        <span class="lever"></span><span class="num">${r.n}</span><span class="lbl">${esc(r.title)}</span></div>`;
    }).join('');
    const cur = rule(S.current);
    $app.innerHTML = `
      <h1>${done === 0 ? 'أهلًا ' + esc(S.name.split(' ')[0]) : 'تابِع من حيث توقفت'}</h1>
      <p class="muted">هذه لوحتك: كل قاعدة تتقنها يُرفع الـMCB الخاص بها.</p>
      <section class="board">
        <div class="board-title"><span>لوحتك</span><span>${done} من ${TOTAL}</span></div>
        <div class="rail">${mods}</div>
      </section>
      <button class="btn volt" id="go">ابدأ القاعدة ${cur.n}: ${esc(cur.title)}</button>
      <button class="btn ghost" id="reset">لست ${esc(S.name.split(' ')[0])}؟ ابدأ من جديد</button>`;
    const go = () => { view = 'quiz'; render(); top(); };
    document.getElementById('go').addEventListener('click', go);
    const now = $app.querySelector('[data-go]');
    if (now) { now.addEventListener('click', go); now.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); }
    document.getElementById('reset').addEventListener('click', () => {
      if (confirm('هل أنت متأكد؟ سيُحذف كل التقدم المحفوظ على هذا الهاتف.')) { try { localStorage.removeItem(KEY); } catch (e) {} S = null; render(); top(); }
    });
  }

  // ---------- quiz ----------
  function nextIndex(st) {
    if (st.phase === 'learn') return st.queue[0];
    if (st.pending === null || st.pending === undefined) {
      const len = rule(S.current).q.length;
      let i; do { i = Math.floor(Math.random() * len); } while (len > 1 && i === st.last);
      st.pending = i; save();
    }
    return st.pending;
  }

  function quiz() {
    const n = S.current, r = rule(n), st = R(n);
    if (!st.start) { st.start = Date.now(); save(); progress(); }
    if (st.phase === 'check' && !STREAK_TARGET && !st.passed) { st.passed = true; st.end = Date.now(); save(); return rulePassed(n); }
    const qi = nextIndex(st);
    const item = r.q[qi];
    const correct = item.a[0];
    const opts = shuffle(item.a.slice());
    const GL = window.glossPage ? window.glossPage(esc) : { h: esc, list: () => '' };

    const QN = r.q.length;
    const learned = QN - st.queue.length;
    const progHtml = st.phase === 'learn'
      ? `<div class="meter" aria-hidden="true">${[...Array(QN)].map((_, i) => `<i class="${i < learned ? 'on' : ''}"></i>`).join('')}</div>
         <div class="phase">أجبت عن ${learned} من ${QN} أسئلة بشكل صحيح</div>`
      : `<div class="lamps" aria-hidden="true">${[...Array(STREAK_TARGET)].map((_, i) => `<i class="${i < st.streak ? 'on' : ''}"></i>`).join('')}</div>
         <div class="phase">اختبار الإتقان: ${st.streak} من ${STREAK_TARGET} إجابات صحيحة متتالية. خطأ واحد يطفئ المصابيح.</div>`;

    $app.innerHTML = `
      <div class="rulehead">
        <div class="tag">القاعدة ${n} من ${TOTAL}${r.story ? ' · ' + GL.h(r.story) : ''}</div>
        ${mistakeChip()}
        <h2>${GL.h(r.title)}</h2>
        ${progHtml}
        ${TEACHER ? '<button class="btn ghost" id="tskip" style="margin-top:8px">⏭ تخطَّ القاعدة (وضع الأستاذ)</button>' : ''}
        <div class="tools">
          ${typeof FIGS !== 'undefined' && FIGS[n] ? '<button class="tool" id="figBtn" type="button">📐 اعرض رسمة القاعدة</button>' : ''}
          ${r.lab ? `<a class="tool" href="${LAB}${r.lab}" target="_blank" rel="noopener">🧩 جرّب القطعة في المختبر</a>` : ''}
        </div>
      </div>
      <div class="qcard">
        ${item.t ? `<div class="qtype">${esc(item.t)}</div>` : ''}
        <div class="qtext">${GL.h(item.q)}</div>
        <div id="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${GL.h(o)}</button>`).join('')}</div>
        <div id="fb"></div>
        <div id="gl">${GL.list(false)}</div>
      </div>`;

    const figBtn = document.getElementById('figBtn');
    if (figBtn) figBtn.addEventListener('click', () => openFig(n));
    const btns = [...$app.querySelectorAll('.opt')];
    btns.forEach((b) => b.addEventListener('click', () => answer(b, opts[+b.dataset.i] === correct)));
    const ts = document.getElementById('tskip');
    if (ts) ts.addEventListener('click', () => { st.passed = true; st.end = Date.now(); save(); rulePassed(n); top(); });

    function answer(btn, ok) {
      btns.forEach((b) => { b.disabled = true; });
      if (ok) btn.classList.add('right');   // الغلط ما بيكشف الجواب الصح: الطالب لازم يفكّر
      if (!ok) btn.classList.add('wrong');
      st.answers++;
      let passedNow = false;
      const wasLearn = st.phase === 'learn';
      if (st.phase === 'learn') {
        st.queue.shift();
        if (!ok) { st.mistakes++; st.missed[qi] = (st.missed[qi] || 0) + 1; st.queue.splice(Math.min(REQUEUE_GAP, st.queue.length), 0, qi); }
        if (st.queue.length === 0) { if (STREAK_TARGET) { st.phase = 'check'; st.streak = 0; } else { st.passed = true; st.end = Date.now(); passedNow = true; } }
      } else {
        st.last = qi; st.pending = null;
        if (ok) { st.streak++; if (st.streak >= STREAK_TARGET) { st.passed = true; st.end = Date.now(); passedNow = true; } }
        else { st.mistakes++; st.missed[qi] = (st.missed[qi] || 0) + 1; st.streak = 0; }
      }
      save();   // بينحفظ قبل ما يطلع الشرح: الريفريش ما بيمحي الغلطة
      progress();

      const fb = document.getElementById('fb');
      const enteringCheck = wasLearn && st.phase === 'check';
      fb.innerHTML = ok
        ? `<div class="fb ok"><b>✔ صحيح.</b>${GL.h(item.why)}</div>`
        : `<div class="fb no"><b>✘ خطأ.</b>${st.phase === 'learn' ? 'فكّر فيه جيدًا، سيعود إليك هذا السؤال بعد قليل.' : 'انطفأت المصابيح. ركّز وابدأ العدّ من جديد.'}</div>`;
      if (!ok && st.mistakes >= ADVICE_AT && !st.advised) { st.advised = true; save(); fb.insertAdjacentHTML('beforeend', adviceHtml(n)); }
      const $gl = document.getElementById('gl'); if ($gl) $gl.innerHTML = GL.list(ok);
      const next = document.createElement('button');
      next.className = 'btn';
      next.textContent = passedNow ? 'ارفع الـMCB ⚡' : enteringCheck ? `أجبت عن الأسئلة الـ${r.q.length} بشكل صحيح. إلى اختبار الإتقان` : 'متابعة';
      next.addEventListener('click', () => { passedNow ? rulePassed(n) : quiz(); top(); });
      fb.appendChild(next);
      next.focus({ preventScroll: true });
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    }
  }

  function openFig(n) {
    const f = typeof FIGS !== 'undefined' ? FIGS[n] : null; if (!f) return;
    const d = document.createElement('div');
    d.className = 'figmodal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="figbox"><button class="figx" type="button" aria-label="إغلاق">×</button>
      <div class="figsvg">${f.svg}</div><div class="figcap">${esc(f.cap)}</div></div>`;
    const close = () => { d.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    d.addEventListener('click', (e) => { if (e.target === d) close(); });
    d.querySelector('.figx').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(d);
    d.querySelector('.figx').focus();
  }

  function rulePassed(n) {
    const r = rule(n), st = R(n);
    const last = n === TOTAL;
    if (!last) { S.current = n + 1; } else { S.finishedAt = Date.now(); }
    save();
    report();
    $app.innerHTML = `
      <div class="switch-on">
        <div class="big-lever" aria-hidden="true"></div>
        <h1>أتقنت القاعدة ${n}</h1>
        <p>${esc(r.title)}. ${st.mistakes === 0 ? 'لم تخطئ فيها أي مرة' : 'أخطأت فيها ' + st.mistakes + ' ' + (st.mistakes === 1 ? 'مرة' : 'مرات')}.</p>
        ${last ? '<p>كانت هذه آخر قاعدة. أنهيت الكتاب كله!</p>' : `<p class="muted">فُتحت لك القاعدة ${n + 1}: ${esc(rule(n + 1).title)}.</p>`}
      </div>
      ${st.mistakes >= ADVICE_AT ? adviceHtml(n) : ''}
      <button class="btn volt" id="nx">${last ? 'اعرض نتيجتك' : 'إلى القاعدة ' + (n + 1)}</button>
      ${last ? '' : '<button class="btn ghost" id="bd">اعرض اللوحة</button>'}`;
    document.getElementById('nx').addEventListener('click', () => { view = 'quiz'; render(); top(); });
    const bd = document.getElementById('bd');
    if (bd) bd.addEventListener('click', () => { view = 'board'; render(); top(); });
  }

  // ---------- final: summary PDF + WhatsApp ----------
  let pdfBlob = null;
  const pdfName = () => `ملخص ${S.name} - ${BOOK}.pdf`;

  function totalMistakes() {
    let m = 0; Object.values(S.rules).forEach((st) => { m += st.mistakes || 0; }); return m;
  }
  function challengeOk() { return totalMistakes() <= CHALLENGE_MAX; }
  function mistakeChip() {
    const m = totalMistakes();
    if (!CHALLENGE) return `<div class="chip">أخطاؤك حتى الآن: ${m}</div>`;
    if (m <= CHALLENGE_MAX) return `<div class="chip ${m >= CHALLENGE_MAX - 1 ? 'warn' : ''}">🎁 أخطاؤك: ${m} من ${CHALLENGE_MAX}${m === CHALLENGE_MAX ? ' (لا مزيد من الأخطاء!)' : ''}</div>`;
    return `<div class="chip lost">أخطاؤك: ${m}. فاتك خصم التحدّي، لكن تابِع حتى النهاية 💪</div>`;
  }

  function totals() {
    let mistakes = 0, answers = 0;
    RULES.forEach((r) => { const st = R(r.n); mistakes += st.mistakes; answers += st.answers; });
    return { mistakes, answers, dur: S.finishedAt - S.startedAt };
  }
  function waText() {
    const t = totals();
    const ch = CHALLENGE ? `\n🎁 تحدّي الـ${CHALLENGE_MAX} أخطاء: ${challengeOk() ? 'نجحت ✅' : 'لم أنجح'}` : '';
    return `مرحبًا أستاذ أنور، أنا ${S.name}، ورقمي \u2066${S.phone}\u2069.\nأنهيت دورة «${BOOK}» كاملة: ${TOTAL} قاعدة ✅\nمجموع الأخطاء: ${t.mistakes} من أصل ${t.answers} إجابة.\nالبداية: ${fmtDate(S.startedAt)}\nالنهاية: ${fmtDate(S.finishedAt)}${ch}\nسأرسل لك ملخص PDF الآن.\n\n#دورة_الطاقة_الشمسية`;
  }

  function finalScreen() {
    const t = totals();
    const step2 = S.textSent;
    $app.innerHTML = `
      <div class="switch-on">
        <div class="big-lever" aria-hidden="true"></div>
        <h1>مبروك يا ${esc(S.name.split(' ')[0])}! أتقنت الكتاب كله</h1>
        <p>${TOTAL} قاعدة، و${t.mistakes} خطأ من أصل ${t.answers} إجابة، في ${fmtDur(t.dur)}.</p>
      </div>
      <div class="sendbox">
        <h2>الخطوة الأخيرة: أرسل ملخصك إلى أنور</h2>
        <p class="muted">بعد أن ترسل الملخص، يطّلع أنور على نتيجتك. وإذا كانت أخطاؤك 5 أو أقل، يرسل لك شهادة باسمك 🎓</p>
        <a href="../sim/#projects" style="display:block;margin-top:14px;padding:14px;border-radius:16px;border:1px solid #22c79b88;background:rgba(34,199,155,.1);color:inherit;text-decoration:none;line-height:1.7"><b style="color:#22C79B">🛠️ الخطوة التالية: طبّق بيدك</b><br>6 مشاريع في مختبر الطاقة الشمسية: Off-grid، وتوزيع الألواح، وBMS، وHybrid، والحساب، وكشف الأعطال.</a>
        <button class="btn wa" id="s1">1. افتح محادثة أنور وأرسل الرسالة</button>
        <button class="btn wa" id="s2" ${step2 ? '' : 'disabled'}>2. أرسل ملف الملخص PDF</button>
        <div class="status" id="st">${step2 ? '' : 'ابدأ بالخطوة 1.'}</div>
        <div id="after"></div>
      </div>
      ${challengeBox(t)}`;
    if (S.pdfSent) afterSent();

    document.getElementById('s1').addEventListener('click', () => {
      window.open(`https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(waText())}`, '_blank');
      S.textSent = true; save();
      const s2 = document.getElementById('s2'); s2.disabled = false;
      document.getElementById('st').textContent = 'هل أرسلت الرسالة؟ اضغط الآن الخطوة 2، واختر واتساب ← محادثة أنور (' + WA_DISPLAY + ').';
    });
    document.getElementById('s2').addEventListener('click', sendPdf);

    // نحضّر الـ PDF من هلّق لحتى زر المشاركة يشتغل دغري عالتلفون
    buildPdf().then(() => { if (S.textSent) document.getElementById('st').textContent = 'الملخص جاهز. اضغط الخطوة 2.'; })
      .catch(() => { document.getElementById('st').textContent = 'تعذّر تجهيز الملف. تأكد من اتصالك بالإنترنت وحدّث الصفحة.'; });
  }

  function challengeBox(t) {
    if (!CHALLENGE || INAPP) {
      const msg = `مرحبًا أنور 👋\nأنا ${S.name}، ورقمي \u2066${S.phone}\u2069.\nأنهيت دورة «${BOOK}» وأريد الكتاب.\nكيف أطلبه؟\n\n#طلب_شراء`;
      return `<div class="sendbox">
        <h2>تابِع مع الكتاب والمختبر</h2>
        <p class="muted">في الكتاب كل قاعدة في صفحتين، مع رسمة وأسرار الورشة. وفي المختبر القطع بتقنية 3D.</p>
        ${INAPP ? '' : `<a class="btn volt" href="https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">اطلب الكتاب عبر واتساب</a>`}
        <a class="btn ghost" href="${LAB.replace('#', '')}" target="_blank" rel="noopener">افتح مختبر القطع</a>
      </div>`;
    }
    if (challengeOk()) {
      const msg = `مرحبًا أنور 👋\nأنا ${S.name}، ورقمي \u2066${S.phone}\u2069.\nأنهيت الدورة بـ${t.mistakes} ${t.mistakes === 1 ? 'خطأ' : 'أخطاء'} فقط، وربحت خصم التحدّي 🎁\nأريد كتاب «${BOOK}» بـ${CHALLENGE_PRICE}$.\nكيف أدفع؟\n\n#تحدي_ناجح #طلب_شراء`;
      return `<div class="sendbox win">
        <h2>🎁 ربحت خصم التحدّي!</h2>
        <p>أنهيت بـ${t.mistakes} ${t.mistakes === 1 ? 'خطأ' : 'أخطاء'} فقط. الكتاب لك بـ<b>${CHALLENGE_PRICE}$</b> بدلًا من <s>${BOOK_FULL}$</s> (خصم 30%).</p>
        <a class="btn volt" href="https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">اطلب الكتاب بـ${CHALLENGE_PRICE}$</a>
        <p class="muted" style="margin-top:10px">لديك الكتاب مسبقًا؟ لا عليك، نتيجتك محفوظة.</p>
      </div>`;
    }
    return `<div class="sendbox">
        <h2>اقتربت!</h2>
        <p class="muted">أخطأت ${t.mistakes} مرات، وخصم التحدّي لمن يخطئ ${CHALLENGE_MAX} مرات أو أقل. والكتاب يفيدك في تثبيت ما أخطأت فيه.</p>
        <a class="btn volt" href="../#books">اعرض الكتاب</a>
      </div>`;
  }

  async function sendPdf() {
    const st = document.getElementById('st');
    if (!pdfBlob) { st.textContent = 'جارٍ تجهيز الملخص، لحظة…'; try { await buildPdf(); } catch (e) { st.textContent = 'تعذّر تجهيز الملف. حدّث الصفحة وحاول مرة أخرى.'; return; } }
    const file = new File([pdfBlob], pdfName(), { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'ملخص الدورة', text: `ملخص ${S.name} — ${BOOK}` });
        S.pdfSent = true; save(); afterSent();
      } catch (e) {
        st.textContent = 'لم يُرسَل الملف. اضغط الخطوة 2 مرة أخرى واختر واتساب ← محادثة أنور.';
      }
    } else {
      // كمبيوتر أو متصفح ما بيدعم المشاركة: منزّل الملف ومنفتح المحادثة
      download(pdfBlob, pdfName());
      window.open(`https://wa.me/${WA_NUMBER}`, '_blank');
      st.innerHTML = `نُزّل الملف لديك باسم «${esc(pdfName())}». في محادثة أنور اضغط 📎 وأرفقه.`;
      S.pdfSent = true; save(); afterSent();
    }
  }

  function afterSent() {
    const box = document.getElementById('after');
    if (!box) return;
    box.innerHTML = `<p class="status">✔ تم، وصل الملخص إلى أنور (إن لم يصل، كرّر الخطوة 2).</p>
      <button class="btn volt" id="mine">نزّل ملخص نتيجتك</button>`;
    document.getElementById('mine').addEventListener('click', async () => { if (!pdfBlob) await buildPdf(); download(pdfBlob, pdfName()); });
  }

  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  // ---------- PDF pages ----------
  function pagesHtml() {
    const t = totals();
    const rows = RULES.map((r) => {
      const st = R(r.n);
      return `<tr class="${st.mistakes >= 3 ? 'hot' : ''}"><td>${r.n}</td><td>${esc(r.title)}</td><td>${st.mistakes}</td><td>${st.answers}</td><td>${fmtDur(st.end - st.start)}</td></tr>`;
    }).join('');
    const weak = [];
    RULES.forEach((r) => { const st = R(r.n); Object.entries(st.missed).forEach(([qi, c]) => weak.push({ n: r.n, c, q: r.q[qi] })); });
    weak.sort((a, b) => b.c - a.c);
    const weakHtml = weak.length
      ? `<ol class="weak">${weak.slice(0, 14).map((w) => `<li><b>القاعدة ${w.n}${w.q.t ? ' · ' + esc(w.q.t) : ''} — أخطأ ${w.c} ${w.c === 1 ? 'مرة' : 'مرات'}:</b> ${esc(w.q.q)}<br><span style="color:#0E8F6E">الإجابة الصحيحة: ${esc(w.q.a[0])}</span></li>`).join('')}</ol>`
      : '<p>لا خطأ واحد في الدورة كلها. عمل احترافي!</p>';
    const rev = new Set(); RULES.forEach((r) => { if (R(r.n).mistakes >= ADVICE_AT) (NEEDS[r.n] || []).forEach((k) => rev.add(k)); });
    const revHtml = rev.size ? `<h2 style="margin-top:18px">بيفيدو يراجع من الكتاب الأول</h2><p>${[...rev].sort((a, b) => a - b).map((k) => `القاعدة ${k}: ${esc(BASICS[k] || '')}`).join(' · ')}</p>` : '';
    const foot = (p) => `<div class="foot"><span>${BOOK} — MrElectroAI</span><span>صفحة ${p} من 2</span></div>`;
    return `
      <div class="pg">
        <h2>ملخص عمل الطالب</h2>
        <div class="facts">
          <div><b>الاسم:</b>${esc(S.name)}</div>
          <div><b>الهاتف:</b><bdi dir="ltr">${esc(S.phone)}</bdi></div>
          <div><b>البداية:</b>${fmtDate(S.startedAt)}</div>
          <div><b>النهاية:</b>${fmtDate(S.finishedAt)}</div>
          <div><b>المدة الكاملة:</b>${fmtDur(t.dur)}</div>
          <div><b>الأخطاء:</b>${t.mistakes} من ${t.answers} إجابة</div>
          ${CHALLENGE ? `<div><b>تحدّي الخصم:</b>${challengeOk() ? 'نجح ✅ (' + CHALLENGE_MAX + ' أخطاء أو أقل)' : 'لم ينجح'}</div>` : `<div><b>نسبة الصواب:</b>${t.answers ? Math.round(100 * (t.answers - t.mistakes) / t.answers) : 0}%</div>`}
        </div>
        <table>
          <thead><tr><th>#</th><th>القاعدة</th><th>أخطاء</th><th>إجابات</th><th>الوقت</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p style="font-size:13px;color:#5B6B7D;margin-top:10px">الصفوف الحمراء: قواعد أخطأ فيها 3 مرات أو أكثر. «الوقت» من أول سؤال حتى آخر سؤال في القاعدة، ويشمل الاستراحات.</p>
        ${foot(1)}
      </div>
      <div class="pg">
        <h2>نقاط الضعف: الأسئلة التي أخطأ فيها أكثر من غيرها</h2>
        ${weakHtml}
        ${revHtml}
        ${foot(2)}
      </div>`;
  }

  async function buildPdf() {
    if (pdfBlob) return pdfBlob;
    if (!window.html2canvas || !window.jspdf) throw new Error('libs');
    const stage = document.getElementById('pdfStage');
    stage.innerHTML = pagesHtml();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
    const pages = [...stage.querySelectorAll('.pg')];
    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pages[i], { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
      if (i) pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, 210, 297);
    }
    stage.innerHTML = '';
    pdfBlob = pdf.output('blob');
    return pdfBlob;
  }

  render();
  // 🔁 إذا أنور عمل «إعادة» للكورس، منبلّش من جديد (منخلّي الاسم والرقم)
  (async () => { try {
    if (!S || !S.name || TEACHER) return;
    const r = await fetch(SB_URL + '/rest/v1/rpc/course_reset_check', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_client_id: cid(), p_course: COURSE_ID }) });
    const t = r.ok ? await r.json() : null; const at = t ? Date.parse(t) : 0;
    if (at && at > (S.startedAt || 0) && at > (S.resetSeen || 0)) {
      S = Object.assign(fresh(S.name, S.phone), { resetSeen: at }); save(); view = 'home'; render(); top();
      alert('🔁 فتح لك أنور الدورة من جديد. بالتوفيق! 💪');
    }
  } catch (e) {} })();
  if (S) report();
})();
