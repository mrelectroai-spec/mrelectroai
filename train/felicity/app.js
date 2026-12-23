var HOLD=3000; // مدّة كبسة ENTER
{
const $=s=>document.querySelector(s),app=$('#app'),WA='96179434479',KEY='ivem5048-v1',NAME='تعلّم برمجة Felicity IVEM5048';
const clone=o=>JSON.parse(JSON.stringify(o)),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=s=>esc(s).replace(/(?:‎?-)?[A-Za-z0-9](?:(?:&amp;|[A-Za-z0-9.,:%()\/_+×=@ −-])*[A-Za-z0-9%)])?/g,m=>{const x=m.endsWith(')')&&!m.includes('(')?')':'';return `<bdi dir="ltr">${x?m.slice(0,-1):m}</bdi>${x}`});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const D0=()=>({name:'',phone:'',done:{},err:{},pr:{},coach:false,snd:true});let D=D0();
try{D={...D,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
let tt;const toast=s=>{const t=$('#toast');t.innerHTML=ar(s);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- الجهاز ---------- */
const V={P:clone(FACT),f:newF(),mode:'info',i:0,p:0,v:null,live:false,idle:0,off:false};
const reset=(P={},c={},f={})=>{V.P={...clone(FACT),...clone(P)};V.f=newF(c,f);V.mode='info';V.i=0;V.p=0;V.v=null;V.idle=0;V.off=false;V.ex=null;step(V.P,V.f)};
function lcdState(){
  const f=V.f,P=V.P,x=V.ex||{};let L,R,C='',o={on:{}};
  if(V.demo)return{L:['88.8','kW','INPUT'],R:['88.8','kW','LOAD'],C:'88',gear:1,tri:1,err:1,lvl:4,on:Object.fromEntries('pv,mppt,d,inv,bat,li,cm,chg,byp,load,tow,mute'.split(',').map(k=>[k,1]))};
  const i=INFO[V.i](f,P);L=i.slice(0,3);R=i.slice(3,6);if(i[6])C=' '+i[6];
  if(V.mode!='info'){const n=V.p;C=String(n).padStart(2,'0');o.gear=1;L=[MN[n],'',''];const v=V.v??P[n];R=n?[show(n,v),typeof v=='number'?UNIT[n]:'','']:['ESC','',''];if(V.mode=='edit')o.blink='R'}
  const w=x.w||f.warn,e=x.e||f.fault;if(V.mode=='info'&&(w||e)){C=String(e||w).padStart(2,'0');o.tri=1;o.err=!!e;if(!e)o.blink='C'}
  const on=o.on,ch=f.bat<-.005;on.pv=f.ctl.pv>.05;on.mppt=f.pv>.01;on.bat=1;on.chg=ch;on.inv=f.on&&!f.fault;on.uc=f.uc;on.d=on.inv;on.load=f.out>0;on.tow=f.ac;on.byp=f.line;on.mute=P[19]=='dIS';on.li=P[8]=='LIb'||(!!V.nums&&V.v=='LIb');on.cm=f.cm;
  if(f.on&&!e){const gp=f.pl>.01?34:22,gl=f.line&&f.out>0&&f.ctl.load-f.pl>.01;o.fl=[f.pc&&['M84 155H240V190',0],f.pl>.01&&['M84 155H416V186',0],f.bat>.01&&['M240 190V155H416V186',35],gl&&['M470 155H416V186',gp],f.uc&&['M470 155H240V190',gp]].filter(Boolean)}
  o.lvl=f.soc>=75?4:f.soc>=50?3:f.soc>=25?2:1;return{...o,L,R,C}}
const LED=['<rect x="7" y="5" width="10" height="16" rx="1.500"/><path d="M10 3h4M13 8l-3 5h4l-3 5"/>','<path d="M8 21 11 3h2l3 18M7 8h10M6 13h12M9 16l6 5M15 16l-6 5"/>','<rect x="4" y="4" width="16" height="16"/><path d="M4 20 20 4M6 8h5M13 16q1.500-2.500 3 0t2.500 0"/>','<path d="M12 4 3 20h18zM12 10v5M12 17v1"/>'];
const KEYS=[['esc','ESC','<path d="M7 7h10v7H7M10 11l-3 3 3 3"/>'],['up','UP','<path d="m6 15 6-7 6 7"/>'],['down','DOWN','<path d="m6 9 6 7 6-7"/>'],['enter','ENTER','<path d="M18 7v6H6M9 10l-3 3 3 3"/>']];
const ic=(s,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const device=()=>`<div class="dev"><div class="lds">${LED.map((s,i)=>`<div data-p="led${i}">${ic(s)}<i></i></div>`).join('')}</div><div class="lcd" data-p="lcd"></div><div class="kys">${KEYS.map(([k,t,s])=>`<button data-key="${k}" data-p="${k}" aria-label="${t}"><u></u>${ic(s)}<span>${t}</span></button>`).join('')}</div><button class="swt" data-p="sw" id="pwr" aria-label="ON / OFF"><span>ON / OFF</span><b></b></button></div>`;
// النقط الماشية: ساعة وحدة للكل، فما بتقطّش لمّا تنرسم الشاشة
const GAP=52;let DOTS=[];
const dots=()=>{const q=calm?26:performance.now()*.06%GAP;for(const[p,n,ph,cs]of DOTS)cs.forEach((c,i)=>{const d=(q+ph)%GAP+i*GAP,on=d<=n;c.style.display=on?'':'none';if(on){const o=p.getPointAtLength(d);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}})};
const grab=()=>{DOTS=[...document.querySelectorAll('.fd path')].map(p=>{const n=p.getTotalLength(),cs=[];for(let i=0;i*GAP<=n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',6.5);p.parentNode.append(c);cs.push(c)}return[p,n,+p.dataset.ph,cs]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
let last='';
function draw(force){
  const b=$('.lcd');if(!b)return;const f=V.f,o=lcdState(),h=JSON.stringify(o)+V.off+f.on+!!V.demo;
  if(h!==last||force){last=h;b.className='lcd'+(!f.on&&!V.demo?' dead':V.off?' dark':'');b.innerHTML=lcdSVG(o);grab()}
  const L=document.querySelectorAll('.lds i'),x=V.ex||{},w=x.w||f.warn,e=x.e||f.fault,ch=f.bat<-.005;
  if(L.length){L[0].className=!f.on?'':ch?'on fl':f.full&&f.bat<=.005?'on':'';L[1].className=f.line?'on':'';L[2].className=f.on&&!f.line&&f.out>0?'on':'';L[3].className=e?'on red':w?'on red fl':''}
  $('#pwr')?.classList.toggle('on',f.on);badges()}
// أرقام الشرح فوق مكانها
const box=k=>{const e=$(`.dev [data-p="${k}"]`),r=$('.dev').getBoundingClientRect();if(!e)return null;const q=(e.querySelector(':scope>.hit')||e).getBoundingClientRect();return{x:q.left-r.left,y:q.top-r.top,w:q.width,h:q.height}};
const bg=(x,y,t,on)=>`<span class="n ${on?'on':''}" style="left:${x}px;top:${y}px">${t}</span>`;
function badges(){document.querySelectorAll('.dev>.n').forEach(e=>e.remove());if(!V.nums)return;const l=V.nums,d=$('.dev');
  l.n.forEach((x,i)=>{if(x[3]&&i!=V.sel)return;const b=box(x[0]);if(!b)return;const big=b.w>60;d.insertAdjacentHTML('beforeend',bg(b.x+(x[0]=='lcd'?14:big?b.w-10:/^led/.test(x[0])?b.w:x[0]=='cm'||x[0]=='li'?b.w+10:x[0]=='bat'?0:b.w/2),b.y+(x[0]=='lcd'?12:x[0]=='cm'?1:x[0]=='li'?b.h-1:big?10:Math.min(10,b.h/2)),i+1,i==V.sel))})}
const near=(ev,keys)=>{const r=$('.dev').getBoundingClientRect(),X=ev.clientX-r.left,Y=ev.clientY-r.top;let best=null,bd=1e9;for(const k of keys){const b=box(k);if(!b)continue;const o=Math.hypot(Math.max(b.x-X,0,X-b.x-b.w),Math.max(b.y-Y,0,Y-b.y-b.h)),d=o*3+Math.hypot(X-b.x-b.w/2,Y-b.y-b.h/2)*.2+(k=='lcd'?9:0);if(o<34&&d<bd){bd=d;best=k}}return[best,X,Y]};

/* ---------- الصوت ---------- */
let AC;const beep=(ms=100,n=1)=>{if(!D.snd||V.P[19]!='ENA')return;try{AC??=new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.value=2700;g.gain.value=0;for(let i=0;i<n;i++){g.gain.setValueAtTime(.03,t+i*.2);g.gain.setValueAtTime(0,t+i*.2+ms/1000)}o.connect(g).connect(AC.destination);o.start(t);o.stop(t+n*.2+ms/1000)}catch{}};

/* ---------- الكبسات ---------- */
function press(k,rep){
  if(!V.f.on)return toast('الجهاز مطفي. شغّلو من ON / OFF');
  V.idle=0;if(V.off){V.off=false;return draw()}
  if(!rep)beep();const P=V.P,d=k=='up'?1:-1;
  if(V.mode=='info'){if(k=='up'||k=='down')V.i=(V.i-d+12)%12;else if(k=='enter')toast(HOLD>1e3?'ضلّ كابس ENTER 3 ثواني لتفوت عالبرمجة':'');}
  else if(V.mode=='set'){if(k=='esc')V.mode='info';else if(k=='enter'){if(!V.p)V.mode='info';else if(locked(P,V.p))toast('هالبرنامج مسكّر. بينفتح لمّا برنامج 08 يكون USE أو LIb');else{V.v=P[V.p];V.mode='edit'}}
    else V.p=PROG[(PROG.indexOf(V.p)-d+PROG.length)%PROG.length]}
  else{if(k=='esc'){V.v=null;V.mode='set';toast('ما انحفظ شي')}else if(k=='enter'){if(window.DEMO&&V.ro!==0&&V.ro!==V.p){V.v=null;V.mode='set';draw();return noSave()}P[V.p]=V.v;V.v=null;V.mode='set';toast('انحفظ');step(P,V.f);V.flow&&V.flow();V.changed&&V.changed()}else V.v=shift(V.p,V.v,d)}
  draw()}
let hold=null;const stop=()=>{if(!hold)return;clearTimeout(hold.t);hold.b.classList.remove('hd','ent');const h=hold;hold=null;if(h.k=='enter'&&!h.done)press('enter')};
const down=(b)=>{const k=b.dataset.key;stop();if(V.block)return;b.classList.add('hd');hold={k,b};
  if(k=='enter'){if(V.mode=='info'&&V.f.on){b.style.setProperty('--h',HOLD+'ms');b.classList.add('ent');hold.t=setTimeout(()=>{hold.done=true;b.classList.remove('ent');V.idle=0;V.off=false;V.mode='set';V.p=0;beep(300);draw()},HOLD)}return}
  press(k);if(k!='esc'){let n=0;const r=()=>{press(k,1);n++;hold&&(hold.t=setTimeout(r,V.mode=='edit'&&typeof V.v=='number'?(n>14?40:80):230))};hold.t=setTimeout(r,500)}};
app.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-key]');if(b&&!V.nums&&!V.tap){e.preventDefault();b.focus({preventScroll:true});down(b)}});
for(const x of['pointerup','pointercancel','blur'])addEventListener(x,stop);
app.addEventListener('keydown',e=>{const b=e.target.closest('[data-key]');if(b&&!V.nums&&!V.tap&&(e.key=='Enter'||e.key==' ')){e.preventDefault();if(!e.repeat)down(b)}});
app.addEventListener('keyup',stop);app.addEventListener('contextmenu',e=>{if(e.target.closest('.dev'))e.preventDefault()});
app.addEventListener('click',e=>{const d=e.target.closest('.dev');if(!d)return;if(V.tap)return V.tap(e);if(V.nums){const l=V.nums,[k]=near(e,l.n.map(x=>x[0]));if(k&&!l.n[0][3])V.pick(l.n.findIndex(x=>x[0]==k));return}
  if(e.target.closest('#pwr')&&!V.block){V.f.on=!V.f.on;V.mode='info';V.v=null;V.i=0;if(V.f.on)beep(400);step(V.P,V.f);V.flow&&V.flow();draw();V.changed&&V.changed()}});

/* ---------- لوحة التحكّم ---------- */
const KN={pv:['الشمس',0,6,'kW',.1],load:['سحب البيت',0,8,'kW',.1],vac:['فولت الدولة',80,290,'V',1]};
const panel=()=>`<section class="pan" aria-label="لوحة التحكّم">${Object.entries(KN).map(([k,[t,a,b]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="${a}" aria-valuemax="${b}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}
 <div class="tgs"><button class="tg" data-sw="grid"><span>الدولة</span><i></i></button><button class="tg" data-sw="gen"><span>الموتور</span><i></i></button><button class="tg" data-sw="bms"><span>كيبل BMS</span><i></i></button><button class="tg" data-sw="snd"><span>الصوت</span><i></i></button></div><p id="nt_"></p></section>`;
function power(){
  const c=V.f.ctl;V.live=true;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const[,a,b,u]=KN[k],q=(c[k]-a)/(b-a);e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=(u=='V'?Math.round(c[k]):c[k].toFixed(1))+' '+u;e.setAttribute('aria-valuenow',c[k].toFixed(1))}
    for(const k of['grid','gen','bms','snd']){const e=$(`[data-sw=${k}]`),v=k=='snd'?D.snd:c[k];e.classList.toggle('on',v);e.setAttribute('aria-pressed',v)}};
  V.flow=()=>{const f=V.f,am=f.vin?f.grid*1000/f.vin:0,lim=V.lim&&am>V.lim?`انتبه: السحب من الموتور ${am.toFixed(1)}A، والاشتراك ${V.lim}A. الديجنتير رح ينزل. `:'';
    const n=$('#nt_');if(n){const h=ar(lim+f.note+(f.on&&!f.fault?`. البطارية ${Math.round(f.soc)}%`:''));if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lim||f.fault||f.warn||!f.on))}ui()};
  const upd=()=>{step(V.P,V.f);V.flow();draw()};
  app.querySelectorAll('.knob').forEach(e=>{const k=e.dataset.kn,[,a,b,,s]=KN[k];let la=0;const an=ev=>{const r=e.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI},set=v=>{c[k]=Math.max(a,Math.min(b,v));upd()};
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);la=an(ev);e.focus({preventScroll:true})};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const n=an(ev);let q=n-la;if(q>180)q-=360;if(q<-180)q+=360;la=n;set(c[k]+q/270*(b-a))};
    e.onpointerup=e.onpointercancel=()=>{c[k]=+(Math.round(c[k]/s)*s).toFixed(1);upd();V.changed&&V.changed()};
    e.onkeydown=ev=>{const q={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[ev.key];if(q){ev.preventDefault();set(+(c[k]+q*s).toFixed(1))}}});
  app.querySelectorAll('[data-sw]').forEach(e=>e.onclick=()=>{const k=e.dataset.sw;if(k=='snd'){D.snd=!D.snd;save();beep()}else c[k]=!c[k];upd();V.changed&&V.changed()});
  upd()}
// كل ثانية = 3 دقايق للبطارية
setInterval(()=>{if(!V.live||document.hidden)return;const f=V.f;step(V.P,f,.05,1);
  if(f.fault)beep(900);else if(f.warn)beep(90,{1:3,2:2,3:1}[f.warn]);
  if(++V.idle==60){if(V.P[17]=='dIS')V.off=true;if(V.P[18]=='ENA'&&!hold){V.mode='info';V.v=null;V.i=0}}
  V.flow&&V.flow();draw()},1000);

/* ---------- الصفحات ---------- */
const go=(f,...a)=>{stop();Object.assign(V,{live:false,lim:0,tap:null,nums:null,pick:null,changed:null,flow:null,demo:false,ex:null,block:false,ro:-1});$('#pop').innerHTML='';f(...a);scrollTo(0,0)};
const top_=(t,sub)=>`<div class="top"><button class="x" data-h="home" aria-label="رجوع">›</button><h2>${ar(t)}</h2>${sub?`<small>${ar(sub)}</small>`:''}</div>`;
const NL=LESSONS.length,isOpen=i=>(D.coach&&!window.DEMO)||i==0||D.done[LESSONS[i-1].id],nDone=()=>LESSONS.filter(l=>D.done[l.id]).length,pDone=()=>PROJECTS.filter(p=>D.pr[p.id]?.ok).length;
const pOpen=i=>D.coach||(nDone()==NL&&(i==0||D.pr[PROJECTS[i-1].id]?.ok));
const on=(s,f)=>app.querySelectorAll(s).forEach(b=>b.addEventListener('click',()=>f(b))),back=()=>on('[data-h=home]',()=>go(home));

// العينة المجانية: باقي الدروس مش موجودة بالملف أصلاً، بس أساميها
const DM=window.DEMO, LOCK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const lockLi=n=>`<button class="li pay" data-pay="1"><i>${LOCK}</i><b>${ar(n)}</b></button>`;
// العينة: بيتفرّج وبيغيّر، بس الحفظ بالنسخة الكاملة
const noSave=()=>{setTimeout(()=>{const p=$('#pop'),k=window.GATE?.inapp;p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="ما انحفظ"><h2>ما انحفظ التعديل</h2><p>${ar(k?'فيك تتفرّج عكل شي بالجهاز. الحفظ بدّو مفتاح.':'فيك تتفرّج عكل شي بالجهاز. لتحفظ وتبرمج، لازم تكون مشترك بالنسخة الكاملة.')}</p><div class="row"><button class="btn go" data-c="buy">${k?'معي مفتاح':'بدي النسخة الكاملة'}</button><button class="btn" data-c="x">كمّل تفرّج</button></div></div></div>`;p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(c=='buy')return go(pay,'save');if(c=='x'||e.target.classList.contains('sheet'))p.innerHTML=''}},0)};
function pay(why){
  const all=nDone()==LESSONS.length,er=Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0);
  const t=`مرحبا، ${D.name?'أنا '+D.name+'. ':''}${all?'خلّصت':'جرّبت'} عينة ${NAME} (${nDone()} من ${LESSONS.length}، أغلاط ${er}) وبدي النسخة الكاملة.`;
  const G=window.GATE,buy=`<a class="btn go" id="buy" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(t)}">بدي النسخة الكاملة</a><p class="dim" style="text-align:center">بيفتح واتساب مع أنور.</p>`,
    key=!G?'':G.web?`<a class="btn" href="${G.openUrl}">معك مفتاح؟ افتحو بالتطبيق</a>`:`<label>معك مفتاح؟ حطّو هون<input class="tx" id="ky" dir="ltr" placeholder="MEA-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-align:center"></label><p id="kyE" class="miss" style="border:0" hidden></p><div class="row"><button class="btn go" id="kyG">افتح النسخة الكاملة</button></div>`;
  // جوّا التطبيق: ما في شراء ولا روابط دفع (Google Play)
  app.innerHTML=top_('النسخة الكاملة')+`<h1 style="margin:18px 0 8px">${why=='save'?(G?.inapp?'الحفظ بدّو مفتاح':'الحفظ بالنسخة المدفوعة'):all?'خلّصت العينة':G?.inapp?'هيدا الدرس بدّو مفتاح':'هيدا الدرس بالنسخة المدفوعة'}</h1><p>${ar(DM.pitch)}</p><ul class="pl">${DM.get.map(x=>`<li>${ar(x)}</li>`).join('')}</ul>${G?.inapp?'':buy}${key}${all?'':'<div class="row"><button class="btn" id="cn">كمّل العينة</button></div>'}`;
  $('#kyG')?.addEventListener('click',async()=>{const b=$('#kyG'),e=$('#kyE');b.disabled=true;b.textContent='عم نفحص المفتاح…';const x=await G.unlock($('#ky').value);if(x.ok)return location.reload();b.disabled=false;b.textContent='افتح النسخة الكاملة';e.hidden=false;e.innerHTML=ar(x.msg)});
  back();$('#cn')?.addEventListener('click',()=>go(learn,LESSONS.findIndex(l=>!D.done[l.id])))}
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);reset();
  app.innerHTML=`${window.GATE?'<a class="bk2" href="../../app/#tools">› التطبيق</a>':''}<h1 id="ttl">${ar(NAME)}</h1>${DM?'<p class="tag" style="margin:0 0 4px">عينة مجانية</p>':''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>اسمك<input class="tx" id="nm" autocomplete="name"></label><label>رقم الواتساب (إذا بدّك)<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">بلّش التعلّم</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?'كمّل: '+ar(LESSONS[nx].name):DM?'افتح النسخة الكاملة':p<5?'كمّل المشاريع':'شوف نتيجتك'}</button></div><div class="row"><button class="btn" id="rep">نتيجتي</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:NL)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>الدروس</b><span>${d} / ${DM?DM.total:NL}</span></summary><div class="in">${GROUPS.map((t,g)=>{const a=LESSONS.map((l,i)=>[l,i]).filter(([l])=>l.g==g),mo=DM?DM.more.filter(m=>m[0]==g):[];return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${a.filter(([l])=>D.done[l.id]).length} / ${a.length+mo.length}</span></summary>${a.map(([l,i])=>`<button class="li ${D.done[l.id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[l.id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`).join('')}${mo.map(m=>lockLi(m[1])).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>المشاريع</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-pj="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):'<p class="dim">بيفتحوا لمّا تخلّص كل الدروس.</p>'}</details>
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكي للتدريب من MrElectroAI، مش من شركة Felicity. البرامج والأرقام والأعطال من كتاب IVEM5048. رموز Li وC من كتاب IVEM5048-LV. النقط الزرق زيادة للتعليم، مش عالجهاز الأصلي. شكل الوجّ وحركة فولت البطارية تقريبيين، والمشاريع للتمرين. عند الزبون، خود الأرقام من كتاب الجهاز والبطارية. في نسخ أجدد فيها برامج زيادة بعد 19.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفتوح</p>':''}`;
  power();draw(1);
  $('#start')?.addEventListener('click',()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أول')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);save();go(learn,0)});
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-pj]',b=>go(project,+b.dataset.pj));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الدروس مفتوحة':'سكّر وضع المدرّب')}})}
function setEx(x){V.ex=null;V.mode='info';V.v=null;V.i=0;if(!x)return;if('i'in x)V.i=x.i;if('p'in x){V.p=x.p;V.mode=x.b?'edit':'set';V.v=x.v??null}if(x.w||x.e){V.ex=x}}
function learn(i){
  const l=LESSONS[i],N=l.n.length;reset();V.block=true;V.demo=!!l.demo;V.nums=l;V.sel=0;
  app.innerHTML=top_(l.name,`${i+1} / ${NL}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">يلّي قبل</button><button class="btn" id="nt">يلّي بعد</button></div><div class="row"><button class="btn go" id="quiz">هات الأسئلة</button><button class="btn" id="tryit">جرّبها بإيدك</button></div>`;back();
  V.pick=n=>{V.sel=n;const x=l.n[n];if(x[3]||!l.demo)setEx(x[3]);if(x[3]?.e)Object.assign(V.f,{out:0,line:false,bat:0,pv:0,uc:false});else if(l.n.some(y=>y[3]?.e))step(V.P,V.f);draw(1);$('#exp').innerHTML=`<i>${n+1}</i><div><b>${ar(x[1])}</b><small>${n+1} من ${N}</small><p>${ar(x[2])}</p></div>`;$('#pv').disabled=!n;$('#nt').disabled=n==N-1};
  V.pick(0);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=()=>go(free,i);$('#quiz').onclick=()=>go(quiz,i)}
function free(i){const l=LESSONS[i];reset();V.ro=l.p||(l.id=='enter'?4:-1);app.innerHTML=top_(l.name,'جرّب')+panel()+device()+`<div class="row"><button class="btn go" id="quiz">هات الأسئلة</button><button class="btn" id="b2">ارجع للشرح</button></div>`;back();if(l.p){V.mode='set';V.p=l.p}power();draw(1);$('#quiz').onclick=()=>go(quiz,i);$('#b2').onclick=()=>go(learn,i)}
const near_=(v,w)=>Array.isArray(w)?v>=w[0]&&v<=w[1]:same(v,w);
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap(o=>o.q.filter(q=>q.a||q.i).map(t=>({t,l:o,rev:1})));
  const qs=[...shuffle(l.q.map(t=>({t,l}))),...shuffle(old).slice(0,i<7?1:2)];let k=0,bad=[];
  const next=()=>{if(k>=qs.length)return end();const it=qs[k],t=it.t,L=it.l;go(()=>{});V.ro=0;
    reset(t.s&&!t.s.p&&!('i'in t.s)?t.s:{},t.c,t.f);if(t.s?.p){V.mode='set';V.p=t.s.p}if(t.s&&'i'in t.s)V.i=t.s.i;
    if((t.a&&!t.st&&!it.rev)||t.pr)V.mode='set';V.demo=!!(L.demo&&t.k);
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.rev?'<span class="tag">مراجعة من درس قديم</span>':''}<p class="q">${ar(t.q)}</p>`+(t.t?panel():'')+device()+(t.c_?`<div class="row"><input class="tx" id="cd" inputmode="numeric" maxlength="2" placeholder="الكود" aria-label="الكود" dir="ltr"><button class="btn go" id="ck">افحص</button></div>`:t.k?'<p class="dim">اكبس عالمحل الصح بالجهاز.</p>':'<div class="row"><button class="btn go" id="ck">خلص، افحص</button></div>')+'<div id="fb" aria-live="polite"></div>';
    back();if(t.t)power();if(t.c_)V.block=true;draw(1);
    const done=(ok,msg)=>{$('#toast').classList.remove('on');V.block=true;V.live=false;V.tap=V.tap?()=>{}:null;if(!ok){bad.push(t.q);const E=D.err[L.id]??={};E[t.q]=(E[t.q]||0)+1;save()}
      $('#ck')&&($('#ck').disabled=true);$('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صح':'غلط'}</b><br>${ar(msg)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'يلّي بعدو':'خلّصت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})};
    if(t.k)V.tap=e=>{const ks=L.n.map(x=>x[0]),[g,X,Y]=near(e,[...new Set(ks)]);if(!g)return toast('اكبس عمحل بالجهاز');const x=L.n.find(x=>x[0]==g),ok=g==t.k;$('.dev').insertAdjacentHTML('beforeend',bg(X,Y,ok?'✓':'✗',!ok));done(ok,ok?`${x[1]}: ${x[2]}`:`كبست على ${x[1]}. هيدي: ${x[2]}`)};
    else $('#ck').onclick=()=>{
      if(t.c_){const v=$('#cd').value.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!v)return toast('اكتب الكود أول');const w=L.n.find(x=>x[1].startsWith(t.c_));return done(+v==+t.c_,+v==+t.c_?`${w[1]}. ${w[2]}`:'مش هيدا الكود. ارجع للشرح وشوف كل كود لشو')}
      if(t.t){const ok=!!t.t(V.f);return done(ok,ok?V.f.note:t.h)}
      if(V.mode=='edit')return toast('القيمة بعدها عم ترفّ. احفظها بـ ENTER أول');
      if(t.i){const ok=V.mode=='info'&&t.i.includes(V.i);return done(ok,ok?'وصلت عالصفحة الصح':'مش هيدي الصفحة. شوف الكلمة فوق الرقم والوحدة جنبو')}
      if(t.m)return done(V.mode==t.m,V.mode==t.m?'تمام':t.m=='set'?'ضلّ كابس ENTER 3 ثواني من صفحات القراءة':'ESC بترجّعك لصفحات القراءة');
      if(t.pr)return done(V.mode!='info'&&V.p==t.pr,V.mode!='info'&&V.p==t.pr?'تمام':'مش هيدا البرنامج. الرقم بالنص');
      const w=Object.keys(t.a).filter(n=>!near_(V.P[n],t.a[n])),x={...FACT,...(t.s&&!t.s.p?t.s:{})},ex=Object.keys(FACT).filter(n=>!(n in t.a)&&!same(V.P[n],x[n]));
      const nm=n=>String(n).padStart(2,'0');done(!w.length&&!ex.length,!w.length&&!ex.length?why(t.a):w.length?`برنامج ${w.map(nm).join(' و ')} مش مظبوط. ${tip(w[0])}`:`غيّرت برنامج ${ex.map(nm).join(' و ')} وما كان لازم`)}};
  const tip=n=>{const o=LESSONS.find(o=>o.p==n);return o?o.n[0][2]:''},why=a=>Object.entries(a).map(([n,v])=>{const o=LESSONS.find(o=>o.p==n),x=o?.n.find(x=>x[3]&&same(x[3].v,v)&&x[0]=='R');return `برنامج ${n.padStart(2,'0')} على ${show(+n,v).trim()}${x&&typeof v!='number'?': '+x[2]:''}`}).join(' ');
  const end=()=>{const ok=!bad.length;D.tries??={};D.tries[l.id]=(D.tries[l.id]||0)+(D.done[l.id]?0:1);if(ok)D.done[l.id]=true;save();
    if(ok){const m=i+1<NL;if(!m&&DM)return go(pay);m?go(learn,i+1):go(project,Math.max(0,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)));return toast(m?'كلها صح. هيدا الدرس يلّي بعدو':'خلّصت كل الدروس. بلّشوا المشاريع')}
    go(()=>{});app.innerHTML=top_(l.name)+`<h1 style="margin:24px 0 8px">في ${bad.length} غلط</h1><p>لازم كلها صح لتنتقل. راجع هالأسئلة:</p>${bad.map(b=>`<div class="miss">${ar(b)}</div>`).join('')}<div class="row"><button class="btn go" id="r">ارجع للشرح</button><button class="btn" id="g">عيد الأسئلة</button></div>`;
    back();$('#r').onclick=()=>go(learn,i);$('#g').onclick=()=>go(quiz,i)};
  next()}
function project(i){
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false},init=()=>reset(q.init,q.c,q.f);init();if(P.S&&!P.ok){V.P=clone(P.S);V.f=newF(P.c,{soc:P.soc,on:P.on})}
  app.innerHTML=top_(q.name,`مشروع ${i+1} / 5`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>المطلوب</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">افحص شغلي</button><button class="btn" id="re">من الأول</button></div><div id="res" aria-live="polite"></div>`;
  back();V.lim=q.lim||0;V.changed=()=>{P.S=clone(V.P);P.c=clone(V.f.ctl);P.soc=V.f.soc;P.on=V.f.on;save()};power();draw(1);
  $('#re').onclick=()=>{init();P.S=null;save();power();draw(1);$('#res').innerHTML='';toast('رجع الجهاز متل ما استلمتو')};
  $('#chk').onclick=()=>{$('#toast').classList.remove('on');if(V.mode=='edit')return toast('القيمة بعدها عم ترفّ. احفظها بـ ENTER أول');
    const fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!near_(c[0]=='bms'?V.f.ctl.bms:V.P[c[0]],c[1])),I={...FACT,...q.init},ex=Object.keys(FACT).filter(n=>!q.ck.some(c=>c[0]==n)&&!same(V.P[n],I[n]));if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(ex.length)P.extra=(P.extra||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(ex.length?1:0);
    if(!bad){P.ok=true;P.S=null;save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج صح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع يلّي بعدو':'شوف نتيجتك وابعتها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صح ${tot-bad} من ${tot}</h2>${names?(ex.length?`<div class="miss"><b>${ar(`غيّرت برنامج ${ex.map(n=>n.padStart(2,'0')).join(' و ')} وما كان مطلوب`)}</b></div>`:'')+fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[2])}</b><span></span></summary><p class="dim">${ar(c[0]=='bms'?'شوف كبسة كيبل BMS من فوق':'راجع برنامج '+String(c[0]).padStart(2,'0'))}</p></details>`).join(''):'<p>بعد في أغلاط، والزبون رح يرجع يتصل. فتّش أكتر. بعد 3 محاولات بيطلعلك وين.</p>'}`}
    $('#res').scrollIntoView({block:'start'})}}
function reportText(){
  const nm=id=>LESSONS.find(l=>l.id==id).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]);
  const L=['نتيجة '+NAME,'الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
  L.push(`الدروس: ${nDone()} من ${NL}`,`المشاريع: ${pDone()} من 5`,`أغلاط الأسئلة: ${E.reduce((a,b)=>a+b[1],0)}`);if(D.coachUsed)L.push('ملاحظة: انفتح وضع المدرّب');
  if(E.length){L.push('','أكتر دروس خربط فيها:');for(const[id,n,o]of E.slice(0,6)){L.push(`- ${nm(id)}: ${n}`);const w=Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0];L.push('  '+(w.length>70?w.slice(0,70)+'…':w))}}
  const pr=PROJECTS.filter(p=>D.pr[p.id]?.tries);if(pr.length){L.push('','المشاريع:');for(const p of pr){const x=D.pr[p.id];L.push(`- ${p.name}: ${x.ok?'خلص':'بعدو'}، محاولات ${x.tries}`);const m=Object.entries(x.miss).sort((a,b)=>b[1]-a[1]);if(m.length)L.push('  غلط ببرنامج: '+m.map(([j])=>p.ck[j][0]=='bms'?'كيبل BMS':String(p.ck[j][0]).padStart(2,'0')).join('، '));if(x.extra)L.push('  غيّر برامج مش مطلوبة')}}
  return L.join('\n')}
function report(){
  const t=reportText(),all=pDone()==5;app.innerHTML=top_('نتيجتي')+`<h1>${all?'خلّصت المشاريع الـ5':'بعدك بالطريق'}</h1><p>${all?'ابعت النتيجة لأنور ليشوف وين كنت تغلط.':'فيك تبعت لأنور لوين وصلت.'}</p><details class="grp"><summary><b>شوف التفاصيل</b><span></span></summary><pre id="rt"></pre></details><div class="row"></div><a class="btn go" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(t)}">ابعتها عالواتساب</a><div class="row"><button class="btn" id="cp">انسخها</button><button class="btn" id="rs">ابدأ من جديد</button></div>`;
  $('#rt').innerHTML=ar(t);back();$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(t);toast('انتسخت')}catch{toast('ما زبط النسخ. علّم النص وانسخو')}};
  let c=0;$('#rs').onclick=e=>{if(!c++){e.target.textContent='أكيد؟ بيمحي كل شي';return}D=D0();save();go(home)}}
addEventListener('resize',badges);if(window.GATE?.name&&!D.name){D.name=GATE.name.slice(0,40);save()}
window.SIMSTAT=()=>({lessons:nDone(),total:NL,projects:pDone(),mistakes:Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0),data:{text:reportText()}});
window.V_=V;
home();
}
