/* ══════════════════════════════════════════════════
   MrElectroAI — نظام تفعيل الأدوات
   ──────────────────────────────────────────────────
   طريقة الاستعمال: ضيف هالسطر بأي أداة قبل </body>

   <script src="../lock.js" data-tool="roof"></script>

   data-tool = اسم الأداة (roof · transformer · inverters · load · wirephase)
   الأدوات المجانية ما بتحتاج هالملف أصلاً.
   ══════════════════════════════════════════════════ */
(function(){
  const SB_URL = "https://utjpvjnhffapbwpbkkuc.supabase.co";
  const SB_KEY = "sb_publishable_wSY0Oa0SmW_Ipgaerw-zCA_CM_PZQvK";
  const WA     = "96179434479";
  const SITE   = "https://mrelectroai-spec.github.io/mrelectroai/";

  /* ══ الأسعار — عدّلها من هون ══ */
  const PRICE = {
    roof:        { n:'قياس السطح',        m:10, q:25, y:80,  L:200 },
    load:        { n:'حساب المنظومة',     m:10, q:25, y:80,  L:200 },
    inverters:   { n:'إعدادات الإنفرترات', m:8,  q:20, y:60,  L:150 },
    transformer: { n:'حاسبة المحوّلات',    m:8,  q:20, y:60,  L:150 },
    wirephase:   { n:'توزيع الفازات',      m:5,  q:12, y:35,  L:90  },
    quote:       { n:'عرض السعر',         m:8,  q:20, y:60,  L:150 },
    all:         { n:'كل الأدوات',         m:25, q:60, y:180, L:450 }
  };

  const me   = document.currentScript;
  const TOOL = (me && me.dataset.tool) || 'tool';
  const KEY  = 'mea_lic_' + TOOL;

  /* ── بصمة الجهاز ── */
  async function fingerprint(){
    const s = [navigator.userAgent, navigator.language, screen.width+'x'+screen.height,
               new Date().getTimezoneOffset(), navigator.hardwareConcurrency||0].join('|');
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24);
  }
  async function api(path, opts={}){
    const r = await fetch(SB_URL+'/rest/v1/'+path, { ...opts, headers:{
      apikey:SB_KEY, Authorization:'Bearer '+SB_KEY, 'Content-Type':'application/json',
      Prefer:'return=representation', ...(opts.headers||{}) }});
    if(!r.ok) throw new Error(await r.text());
    return r.status===204 ? null : r.json();
  }

  /* ── واجهة القفل ── */
  const css = `
  #meaLock{position:fixed;inset:0;z-index:99999;background:#081311;
    background-image:radial-gradient(circle at 50% -10%,rgba(34,199,155,.16),transparent 58%);
    display:grid;place-items:center;padding:20px;
    font-family:'Readex Pro',system-ui,sans-serif;direction:rtl}
  #meaLock *{box-sizing:border-box;margin:0;padding:0}
  #meaLock .box{width:100%;max-width:370px;text-align:center;color:#E4F0EC}
  #meaLock .ic{width:74px;height:74px;border-radius:22px;background:#22C79B;color:#04140F;
    display:grid;place-items:center;font-size:36px;margin:0 auto 16px}
  #meaLock h2{font-size:22px;font-weight:700;margin-bottom:5px}
  #meaLock p{font-size:13px;color:#7D948E;line-height:1.8;margin-bottom:20px}
  #meaLock input{width:100%;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);
    color:#fff;text-align:center;font-family:'JetBrains Mono',monospace;font-size:19px;
    letter-spacing:3px;padding:15px;border-radius:13px;text-transform:uppercase}
  #meaLock input:focus{outline:none;border-color:#22C79B;background:rgba(255,255,255,.11)}
  #meaLock .err{font-size:13px;color:#FF8B8B;min-height:22px;margin-top:9px;line-height:1.6}
  #meaLock .ok{color:#7BE8A5}
  #meaLock button,#meaLock a.btn{display:flex;align-items:center;justify-content:center;gap:8px;
    width:100%;padding:15px;border-radius:13px;font-family:inherit;font-size:15px;font-weight:700;
    border:0;cursor:pointer;margin-top:10px;text-decoration:none}
  #meaLock .go{background:#22C79B;color:#04140F}
  #meaLock .wa{background:rgba(255,255,255,.09);color:#E4F0EC;border:1px solid rgba(255,255,255,.18)}
  #meaLock .ft{margin-top:22px;font-size:11.5px;color:#5E7370;line-height:1.9}
  #meaLock .ft a{color:#22C79B;text-decoration:none}
  #meaLock .box{max-height:92vh;overflow-y:auto}
  #meaLock .plans{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:13px}
  #meaLock .pl{position:relative;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.14);
    border-radius:14px;padding:15px 10px;text-decoration:none;color:#E4F0EC;display:block}
  #meaLock .pl .pn{display:block;font-size:13px;color:#7D948E;margin-bottom:3px}
  #meaLock .pl .pp{display:block;font-family:'JetBrains Mono',monospace;font-size:25px;font-weight:700;color:#22C79B}
  #meaLock .pl .ps{display:block;font-size:10.5px;color:#7D948E;margin-top:3px}
  #meaLock .pl.best{border-color:#22C79B;background:rgba(34,199,155,.11)}
  #meaLock .pl.life{grid-column:1/-1;border-color:#E8A33D;background:rgba(232,163,61,.1)}
  #meaLock .pl.life .pp{color:#F0B85C;font-size:29px}
  #meaLock .tagx{position:absolute;top:-9px;inset-inline-start:50%;transform:translateX(50%);
    background:#22C79B;color:#04140F;font-size:9.5px;font-weight:700;border-radius:999px;padding:2px 9px;white-space:nowrap}
  #meaLock .tagx.gold{background:#E8A33D}
  #meaLock .bundle{display:block;background:rgba(34,199,155,.1);border:1.5px dashed #22C79B;
    border-radius:14px;padding:13px;margin-bottom:13px;text-decoration:none;color:#E4F0EC;text-align:center}
  #meaLock .bundle b{display:block;font-size:14.5px;color:#22C79B;margin-bottom:3px}
  #meaLock .bundle span{font-size:12px;color:#7D948E;line-height:1.7}
  #meaLock .bundle span b{display:inline;color:#22C79B;font-size:13px}
  #meaLock .life-feat{background:rgba(232,163,61,.07);border:1px solid rgba(232,163,61,.3);
    border-radius:13px;padding:13px;font-size:12px;color:#C9D6D0;line-height:2;text-align:right;margin-bottom:6px}
  #meaLock .life-feat b{color:#F0B85C}
  #meaLock .or{display:flex;align-items:center;gap:12px;margin:16px 0 4px;color:#5E7370;font-size:12px}
  #meaLock .or:before,#meaLock .or:after{content:'';flex:1;height:1px;background:rgba(255,255,255,.13)}
  #meaLock .tr{background:rgba(232,163,61,.14);color:#F0B85C;border:1px solid rgba(232,163,61,.4)}
  #meaLock .feat{background:rgba(34,199,155,.08);border:1px solid rgba(34,199,155,.3);
    border-radius:13px;padding:13px;margin-bottom:18px;font-size:12.5px;color:#B8D4CB;line-height:1.9;text-align:right}
  `;

  const INAPP = /MrElectroAIApp/.test(navigator.userAgent); // جوّا التطبيق: ما في أسعار ولا دفع برّا Google Play
  function ui(){
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const d = document.createElement('div'); d.id='meaLock';
    d.innerHTML = `<div class="box">
      <div class="ic">🔐</div>
      <h2>أداة للمشتركين</h2>
      <p>هالأداة بتحتاج مفتاح تفعيل.<br>إذا عندك مفتاح، حطّه وبيفتح لعندك للأبد.</p>
      <div class="feat">✅ كل الأدوات بمفتاح واحد<br>✅ تحديثات مجانية<br>✅ دعم مباشر على واتساب</div>
      <input id="meaKey" placeholder="MEA-XXXX-XXXX" autocomplete="off" spellcheck="false">
      <div class="err" id="meaErr"></div>
      <button class="go" id="meaGo">تفعيل</button>
      <div class="or"><span>أو</span></div>
      <button class="tr" id="meaTrial">🎁 جرّبها مجاناً 3 أيام</button>
      ${INAPP ? '' : '<button class="btn wa" id="meaPrice">💵 شوف الأسعار</button>'}
      <div class="ft"><b style="color:#E4F0EC">MrElectroAI</b> — أنور الحسن الجاسم<br>
        <a href="${SITE}" target="_blank">زور موقعنا</a></div>
    </div>`;
    document.body.appendChild(d);
    if(!INAPP) document.getElementById('meaPrice').onclick = priceView;
    document.getElementById('meaTrial').onclick = trialForm;
    const inp = document.getElementById('meaKey');
    inp.addEventListener('keydown', e=>{ if(e.key==='Enter') check(); });
    document.getElementById('meaGo').onclick = check;
    setTimeout(()=>inp.focus(), 300);
  }
  const ask=(pkg,per,price)=>'https://api.whatsapp.com/send?phone='+WA+'&text='+encodeURIComponent(
    'مرحبا أنور 👋\n\nبدي أشترك:\n▸ '+pkg+'\n▸ '+per+'\n▸ '+price+'$\n\nكيف بدفع؟');

  function priceView(){
    const P=PRICE[TOOL]||PRICE.all, ALL=PRICE.all;
    const box=document.querySelector('#meaLock .box');
    box.innerHTML=`
      <div class="ic">💵</div>
      <h2>${P.n}</h2>
      <p>اختار الباقة اللي بتناسبك — والمفتاح بيوصلك بدقايق.</p>

      <div class="plans">
        <a class="pl" target="_blank" href="${ask(P.n,'شهر',P.m)}">
          <span class="pn">شهر</span><span class="pp">${P.m}$</span></a>
        <a class="pl" target="_blank" href="${ask(P.n,'3 شهور',P.q)}">
          <span class="pn">3 شهور</span><span class="pp">${P.q}$</span></a>
        <a class="pl best" target="_blank" href="${ask(P.n,'سنة',P.y)}">
          <span class="tagx">الأكثر طلباً</span>
          <span class="pn">سنة</span><span class="pp">${P.y}$</span>
          <span class="ps">وفّر ${P.m*12-P.y}$</span></a>
        <a class="pl life" target="_blank" href="${ask(P.n,'مدى الحياة',P.L)}">
          <span class="tagx gold">الأوفر</span>
          <span class="pn">💎 مدى الحياة</span><span class="pp">${P.L}$</span>
          <span class="ps">دفعة وحدة وخلص</span></a>
      </div>

      ${TOOL!=='all' ? `<a class="bundle" target="_blank" href="${ask('كل الأدوات','سنة',ALL.y)}">
        <b>🎁 خد كل الأدوات</b>
        <span>5 أدوات بمفتاح واحد — بالسنة <b>${ALL.y}$</b> بدل ${P.y*5}$</span></a>` : ''}

      <div class="life-feat">
        <b>💎 باقة مدى الحياة بتشمل:</b>
        ✅ كل الأدوات الحالية<br>
        ✅ <b>وكل أداة جديدة بتنزل — مجاناً للأبد</b><br>
        ✅ أولوية بالدعم والاستشارات<br>
        ✅ اقتراحاتك بتنفّذ أول<br>
        ✅ سعر ثابت — ما بيتأثر بأي زيادة
      </div>

      <button class="btn wa" id="meaBack2">← رجوع</button>
      <div class="ft">الدفع: OMT · Whish · نقداً<br>
        <b style="color:#E4F0EC">أنور الحسن الجاسم</b> — +961 79 434 479</div>`;
    document.getElementById('meaBack2').onclick=()=>{ reset(); ui(); };
  }
  function reset(){
    const el=document.getElementById('meaLock'); if(el) el.remove();
    document.querySelectorAll('style').forEach(s=>{ if(s.textContent.includes('#meaLock')) s.remove(); });
  }

  function trialForm(){
    document.querySelector('#meaLock .box').innerHTML = `
      <div class="ic">🎁</div>
      <h2>تجربة مجانية</h2>
      <p>٣ أيام كاملة — كل الميزات بدون قيود.<br>بس اسمك ورقمك ومنبلّش.</p>
      <input id="meaTN" placeholder="اسمك" autocomplete="off" style="letter-spacing:0;text-align:right">
      <input id="meaTP" placeholder="رقم موبايلك" inputmode="numeric"
        autocomplete="off" style="letter-spacing:1px;margin-top:10px">
      <div class="err" id="meaErr"></div>
      <button class="go" id="meaTGo">ابدأ التجربة</button>
      <button class="btn wa" id="meaBack">← رجوع</button>
      <div class="ft">رقمك بيوصلني لأتابع معك بس تخلص التجربة — وما بينشارك مع حدا.</div>`;
    document.getElementById('meaTGo').onclick = startTrial;
    document.getElementById('meaBack').onclick = ()=>{ reset(); ui(); };
    setTimeout(()=>document.getElementById('meaTN').focus(),200);
  }

  async function startTrial(){
    const n = document.getElementById('meaTN').value.trim();
    const p = document.getElementById('meaTP').value.replace(/\D/g,'').replace(/^961/,'').replace(/^0/,'');
    if(n.length < 2) return err('اكتب اسمك');
    if(p.length < 7) return err('اكتب رقم موبايل صحيح');
    const btn = document.getElementById('meaTGo');
    btn.disabled = true; btn.textContent = 'لحظة...';
    const fp = await fingerprint();
    /* القاعدة بتقرّر: تجربة وحدة لكل جهاز */
    let r;
    try{ r = await api('rpc/start_trial', { method:'POST',
      body: JSON.stringify({ p_name:n, p_phone:p, p_tool:TOOL, p_device:fp }) }); }
    catch(e){ btn.disabled=false; btn.textContent='ابدأ التجربة'; return err('ما قدرنا نبلّش — تفقّد الإنترنت'); }
    btn.disabled=false; btn.textContent='ابدأ التجربة';
    if(r && r.used) return err('استعملت التجربة المجانية من قبل. تواصل معي لمفتاح كامل 👇');
    if(!r || !r.ok) return err('اكتب اسمك ورقم موبايل صحيح');
    localStorage.setItem(KEY+'_trial', JSON.stringify({ends:r.ends,name:r.name}));
    err(r.existing ? '✅ تجربتك شغّالة — أهلاً '+r.name : '✅ تفضّل — التجربة بلّشت', true);
    setTimeout(()=>location.reload(), 900);
  }

  const err = (m,ok) => { const e=document.getElementById('meaErr');
    e.textContent=m; e.className = ok ? 'err ok' : 'err'; };

  async function check(){
    const code = document.getElementById('meaKey').value.trim().toUpperCase();
    if(code.length < 6) return err('اكتب المفتاح كامل');
    const btn = document.getElementById('meaGo');
    btn.disabled = true; btn.textContent = 'عم نتحقق...';
    const r = await verify(code);
    btn.disabled = false; btn.textContent = 'تفعيل';
    if(r.ok){ err('✅ تم التفعيل — أهلاً '+r.name, true);
      localStorage.setItem(KEY, code); setTimeout(()=>location.reload(), 900); }
    else err(r.msg);
  }

  /* التحقق صار جوّا القاعدة: الزائر ما بيشوف جدول المفاتيح */
  async function verify(code){
    const fp = await fingerprint();
    let r;
    try{ r = await api('rpc/verify_license', { method:'POST',
      body: JSON.stringify({ p_code:code, p_device:fp, p_tool:TOOL }) }); }
    catch(e){ return { ok:false, msg:'ما قدرنا نتحقق — تفقّد الإنترنت' }; }
    if(r && r.ok) return { ok:true, name:r.name };
    return { ok:false, msg:(r && r.msg) || 'المفتاح غير صحيح' };
  }

  /* ── التشغيل ── */
  function trialLeft(){
    try{ const t=JSON.parse(localStorage.getItem(KEY+'_trial')||'null');
      if(!t) return 0;
      const ms = new Date(t.ends) - new Date();
      return ms > 0 ? Math.ceil(ms/864e5) : 0;
    }catch(e){ return 0; }
  }
  function trialBanner(days){
    const b = document.createElement('div');
    b.style.cssText='position:fixed;bottom:0;inset-inline:0;z-index:9998;background:#22C79B;'
      +'color:#04140F;font-family:Readex Pro,sans-serif;font-size:12.5px;font-weight:700;'
      +'padding:9px 14px calc(9px + env(safe-area-inset-bottom));text-align:center;direction:rtl;'
      +'display:flex;align-items:center;justify-content:center;gap:10px';
    const P=PRICE[TOOL]||PRICE.all;
    b.innerHTML='🎁 تجربة مجانية — باقي '+days+' '+(days===1?'يوم':'أيام')
      +(INAPP?'':' <a href="'+ask(P.n,'سنة',P.y)+'" target="_blank" style="background:#04140F;color:#22C79B;'
      +'border-radius:8px;padding:5px 12px;text-decoration:none">اشترك بـ'+P.y+'$</a>');
    document.body.appendChild(b); lift(b);
  }

  /* مجانية دايماً (أنور): الكابلات والجرد وكاميرا القطع. وأدوات الكتب بتنفتح بمفتاح الكتاب من التطبيق */
  const FREE = ['cables','jarde','part','inverters'];
  const BOOK_OF = { wirephase:'course', transformer:'classic', load:'solar', quote:'solar', roof:'solar' };
  function openByBook(){ try{ return localStorage.getItem('meaTeacher')==='1' || valid(localStorage.getItem('meaBook_tools')) || (BOOK_OF[TOOL] && (function(v){ return v==='1' || (!!v && v.slice(0,6)==='until:' && v.slice(6)>=new Date().toISOString().slice(0,10)); })(localStorage.getItem('meaBook_'+BOOK_OF[TOOL]))); }catch(e){ return false; } }
  /* 🎁 أول 3 أيام من أول ما فتح التطبيق: كل الأدوات ببلاش. بعدها: أدوات الكتب مع كتابها، والباقي مع أي كتاب */
  function first(){ try{ let v=localStorage.getItem('meaFirst'); if(!v){ v=new Date().toISOString(); localStorage.setItem('meaFirst',v); } return Date.parse(v)||Date.now(); }catch(e){ return Date.now(); } }
  const FREE_LEFT = Math.ceil(3 - (Date.now()-first())/864e5);
  function valid(v){ return v==='1' || (!!v && v.slice(0,6)==='until:' && v.slice(6)>=new Date().toISOString().slice(0,10)); }
  function anyBook(){ try{ return ['tools','course','classic','solar'].some(function(b){ return valid(localStorage.getItem('meaBook_'+b)); }); }catch(e){ return false; } }
  function freeBanner(d){ const b=document.createElement('div');
    b.style.cssText='position:fixed;bottom:0;inset-inline:0;z-index:9998;background:#22C79B;color:#04140F;font-family:Readex Pro,sans-serif;font-size:12.5px;font-weight:700;padding:9px 14px calc(9px + env(safe-area-inset-bottom));text-align:center;direction:rtl';
    b.textContent='🎁 كل الأدوات مجانية لك · متبقٍّ '+d+' '+(d===1?'يوم':'أيام'); document.body.appendChild(b); lift(b); }
  /* الشريط الأخضر تحت ما يغطّي أزرار الأداة الثابتة تحت (التالي…) ولا زر EN: بنرفعهن فوقه */
  function lift(b){ function go(){ const h=b.offsetHeight; if(!h) return;
      [].forEach.call(document.body.querySelectorAll('*'),function(el){ if(el===b||b.contains(el)||el.dataset.meaLift) return;
        const cs=getComputedStyle(el); if(cs.position!=='fixed'||cs.top==='0px') return; const bt=parseFloat(cs.bottom);
        if(isNaN(bt)||bt>=h) return; el.dataset.meaLift='1'; el.style.bottom=(bt+h)+'px'; });
      if(!document.body.dataset.meaLift){ document.body.dataset.meaLift='1'; document.body.style.paddingBottom=((parseFloat(getComputedStyle(document.body).paddingBottom)||0)+h)+'px'; } }
    requestAnimationFrame(go); window.addEventListener('load',function(){ setTimeout(go,50); }); setTimeout(go,1500); }
  function gate(){ const o=document.createElement('div');o.id='meaGate';
    o.style.cssText='position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(4,12,10,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);direction:rtl;font-family:Readex Pro,sans-serif';
    o.innerHTML='<div style="max-width:340px;width:100%;background:#0E1D19;border:1px solid rgba(34,199,155,.45);border-radius:22px;padding:22px;text-align:center;color:#fff"><div style="font-size:42px">🔒</div><b style="display:block;font-size:18px;margin:8px 0">انتهت الأيام المجانية</b><p style="color:#9FB8B0;line-height:1.8;font-size:14px;margin:0 0 14px">تُفتح هذه الأداة مع '+(BOOK_OF[TOOL]?'كتابها':'أي كتاب')+' من كتب MrElectroAI.</p><a href="'+SITE+'app/#books" style="display:block;padding:12px;border-radius:14px;background:#22C79B;color:#04140F;font-weight:700;text-decoration:none">📚 تصفّح الكتب</a></div>';
    document.body.appendChild(o); }
  async function boot(){
    try{if(localStorage.getItem('meaTeacher')==='1'&&!localStorage.getItem('meaAdm')){localStorage.removeItem('meaTeacher');localStorage.removeItem('meaTeacherOk');}}catch(e){}
    try{ if(localStorage.getItem('meaTeacher')==='1') return; }catch(e){}
    if(FREE.includes(TOOL)) return;
    if(FREE_LEFT>0){ freeBanner(FREE_LEFT); return; }
    if(!BOOK_OF[TOOL]){ if(anyBook()) return; gate(); return; }
    if(openByBook()) return;
    if(INAPP){ gate(); return; }
    const d = trialLeft();
    if(d > 0){ trialBanner(d); return; }
    const saved = localStorage.getItem(KEY);
    if(!saved){ ui(); return; }
    const r = await verify(saved);
    if(r.ok) return;                       /* مفعّل — بيكمّل عادي */
    if(r.msg.includes('نتحقق')) return;    /* ما في إنترنت — بيشتغل مؤقتاً */
    localStorage.removeItem(KEY); ui();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
