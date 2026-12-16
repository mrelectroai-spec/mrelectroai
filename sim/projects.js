// مشاريع كورس الطاقة الشمسية: بمختبر الطاقة (وضع التوصيل)
// كل مشروع بيختار الإنفرتر والبطارية، بيحضّر اللوحة، وبيفحص التوصيل والإعدادات لحالو.
'use strict';
(function(){
const PANEL_W=550;
const fmt=n=>(Math.round(n*10)/10).toString();
const unwire=r=>{r.wires=[];};
const SP=[
 {id:'s1',n:1,title:'منظومة Off-grid صغيرة',icon:'⛰️',inv:'deye66',bat:'deyeg5',nb:1,base:'offgrid',prep:unwire,
  brief:'شاليه دون كهرباء الدولة: Inverter من Deye بقدرة 6.6kW، وبطارية Deye 5kWh، و6 ألواح 550W. وصّل كل شيء من الصفر، ثم شغّل واضبط الإعدادات.',
  goals:['الألواح String واحد عبر العازل إلى PV1','البطارية عبر قاطع DC، مع كابل الاتصال BMS','مخرج الـInverter عبر قاطع AC إلى لوحة المنزل','الأرضي للـInverter وللمنزل','إعدادات البطارية كلها ✓'],
  hints:['الألواح: − كل لوح على + اللوح الذي يليه. أول + وآخر − على العازل (من الأعلى)، ومن أسفل العازل إلى PV1+ وPV1−.','البطارية: + و− على القاطع DC من الأعلى، ومن الأسفل إلى BAT+ وBAT− في الـInverter. وكابل CAN من البطارية إلى BMS.','AC OUT L وN على القاطع AC، ومن الأسفل إلى لوحة المنزل. PE الـInverter والمنزل إلى قضيب الأرضي.','على الشاشة: Batt Mode = Lithium، وLithium Mode = 00.'],
  checks:['pv1','bat','comm','load','pe','set','run']},
 {id:'s2',n:2,title:'توزيع الألواح على الـMPPT',icon:'☀️',inv:'grw6',bat:'dynb',nb:2,base:'two',prep:unwire,
  brief:'Inverter من Growatt بقدرة 6kW فيه اثنان MPPT، ولديك 12 لوحًا 550W. وزّعها بحيث لا يتجاوز الجهد في البرد الحد، ولا ينخفض في الحر تحت الـMPPT، مع استخدام كل الألواح.',
  goals:['اثنان String: واحد لكل MPPT','Voc في البرد ≤ 500V لكل String','Vmp في الحر ≥ 120V لكل String','لا String على التوازي على الـMPPT نفسه (حد التيار 16A)','كل الألواح الـ12 موصولة'],
  hints:['لوح 550W: Voc 49.6V، وفي البرد (−10°C) يصل إلى نحو 53V. أي 9 ألواح كحد أقصى في الـString.','في الحر (65°C) ينخفض Vmp اللوح إلى نحو 37.4V. أي 4 ألواح على الأقل للوصول إلى 120V.','12 لوحًا: 6 على PV1 و6 على PV2. كل String: 318V في البرد و224V في الحر. ممتاز.'],
  checks:['pv12','all12']},
 {id:'s3',n:3,title:'بطاريتان وBMS مع Felicity',icon:'🔋',inv:'fel5',bat:'dynbx',nb:2,base:'home',prep:r=>{r.wires=r.wires.filter(w=>!/bat|bdc|bms/.test(w.a+w.b));},
  brief:'Inverter من Felicity بقدرة 5kW مع بطاريتين Dyness على التوازي. وصّل البطاريات وكابل الاتصال، واختر نوع البطارية وتيار الشحن الصحيح من الشاشة.',
  goals:['البطارية عبر قاطع DC','كابل الاتصال BMS','Battery type (08) حسب جدول التوافق','Max charging current ≤ حد البطاريتين والـInverter'],
  hints:['Felicity مع Dyness: عادةً PYL إذا كان البرنامج حديثًا. راجع بطاقة «الإعدادات المهمة» في الأسفل.','بطاريتان Dyness BX: كل واحدة 75A، أي 150A، لكن حد الـInverter هو 100A. اجعل الشحن 100A أو أقل.','على الشاشة: SETUP ← 08 للبطارية، و02 لتيار الشحن.'],
  checks:['bat','comm','set','run']},
 {id:'s4',n:4,title:'Hybrid مع كهرباء الدولة',icon:'🏙️',inv:'deye5',bat:'deyeg5',nb:1,base:'home',prep:r=>{r.wires=r.wires.filter(w=>!/sup|bac|house|inv\.g|inv\.l|eb/.test(w.a+w.b));},
  brief:'Deye 5kW Hybrid في منزل فيه كهرباء الدولة. الألواح والبطارية موصولة. وصّل كهرباء الدولة إلى GRID والمنزل إلى LOAD، كلًّا عبر قاطعه، وانتبه: لا تلتقي كهرباء الدولة أبدًا مع مخرج الـInverter.',
  goals:['عدّاد كهرباء الدولة ← قاطع AC ← GRID','LOAD ← قاطع AC ← لوحة المنزل','ألا تكون كهرباء الدولة موصولة على LOAD','الأرضي للعدّاد والـInverter والمنزل','الإعدادات ✓'],
  hints:['كهرباء الدولة L وN ← القاطع AC الأول ← GRID L وN في الـInverter.','LOAD L وN ← القاطع AC الثاني ← المنزل. إذا وصّلت كهرباء الدولة مباشرة إلى المنزل والمنزل إلى LOAD، يلتقي المصدران ويحترق الـInverter.','PE العدّاد والـInverter والمنزل كلها إلى قضيب الأرضي.'],
  checks:['grid','load','nogl','pe','set','run']},
 {id:'s5',n:5,title:'حساب منظومة منزل',icon:'🧮',calc:true,
  brief:'منزل يحتاج إلى منظومة. الأحمال في الأسفل. احسب الاستهلاك اليومي، وقدرة الـInverter، والبطارية لليل، وعدد الألواح.',
  goals:['الاستهلاك اليومي (kWh)','قدرة الـInverter (kW) على أكبر حمل متزامن × 1.25','البطارية (kWh) لاستهلاك الليل ÷ 0.9','عدد الألواح 550W (5 ساعات شمس، وفقد 20%)'],
  hints:['الاستهلاك = القدرة × الساعات لكل جهاز، ثم تجمعها.','أكبر حمل متزامن = مجموع القدرات كلها (قد تعمل كلها معًا) × 1.25.','الألواح = الاستهلاك اليومي ÷ (0.55 × 5 × 0.8)، ثم تقرّب إلى الأعلى.']},
 {id:'s6',n:6,title:'كشف عطل',icon:'🛠️',inv:'deye66',bat:'deyeg5',nb:1,base:'offgrid',
  prep:r=>{r.wires=r.wires.filter(w=>!(w.a==='bat.can'||w.b==='inv.bms'));for(const w of r.wires){if(w.b==='inv.pv1p')w.b='inv.pv1n';else if(w.b==='inv.pv1n')w.b='inv.pv1p';}r.wires=r.wires.filter(w=>!(w.a==='house.PE'||w.b==='house.PE'));},
  setS:{battMode:'Use Batt V',maxCh:140},
  brief:'اتصل زبون: «المنظومة لا تشحن من الألواح، والبطارية تعطي إنذارًا، واللوحة تكهربني». ركّبها فني قبلك. اعثر على كل الأعطال وأصلحها.',
  goals:['اعثر على العطل في الألواح','اعثر على العطل في البطارية','اعثر على العطل في الأمان','اعثر على الإعدادات الخاطئة'],
  hints:['راجع أطراف PV1 على الـInverter: يجب أن يكون الأحمر على +.','بطارية الليثيوم دون كابل اتصال لا تستطيع التواصل مع الـInverter.','«اللوحة تكهربني»: ما الناقص في المنزل؟','على الشاشة: Batt Mode وMax A Charge. البطارية 5kWh تتحمل 100A فقط.'],
  checks:['pv1','bat','comm','load','pe','set','run']},
];
const LOADS=[['🧊','براد',200,24],['💡','إنارة',150,6],['📺','تلفاز',120,5],['🌀','مروحة',75,8],['💧','مضخة ماء',750,1],['❄️','مكيّف',1100,6]];
const NIGHT=[['🧊','براد',200,12],['💡','إنارة',150,5],['📺','تلفاز',120,3],['🌀','مروحة',75,6]];

const done=id=>{try{return localStorage.getItem('solarDone_'+id)==='1';}catch(e){return false;}};
const setDone=id=>{try{localStorage.setItem('solarDone_'+id,'1');}catch(e){}};
let cur=null;try{cur=localStorage.getItem('solarCur')||null;}catch(e){}

function card(){let el=document.getElementById('spj');if(el)return el;
 el=document.createElement('div');el.className='card';el.id='spj';const ks=document.getElementById('keyset');ks.parentNode.insertBefore(el,ks);return el;}
/* 🔒 المشاريع: كلّن بيبيّنو. مشروع 1 مفتوح للكل يجرّب فيه. الباقي بينفتحو بعد كورس الطاقة الشمسية، وواحد ورا التاني */
const TEA=()=>{try{return localStorage.getItem('meaTeacher')==='1';}catch(e){return false;}};
const UNL=()=>{const M=window.MEAPATH;return !M||M.status('solar').unlocked;};
function lockOf(p){if(TEA()||p.n===1)return null;if(!UNL())return {t:'course'};const q=SP.find(x=>x.n===p.n-1);return q&&!done(q.id)?{t:'seq',q}:null;}
function render(){const el=card();const M=window.MEAPATH;
 if(cur&&lockOf(SP.find(p=>p.id===cur)||{n:1}))cur=null;
 const P=SP.find(p=>p.id===cur);
 let h=`<h2>🎓 مشاريع الطاقة الشمسية · ${SP.filter(p=>done(p.id)).length}/${SP.length} ✓</h2>`;
 h+=`<div class="spl">${SP.map(p=>{const L=lockOf(p);return `<button type="button" class="spb${p.id===cur?' on':''}${done(p.id)?' ok':''}${L?' lk':''}" data-sp="${p.id}"><span>${L?'🔒':p.icon}</span><b>${p.n}. ${p.title}</b>${done(p.id)?'<i>✓</i>':p.n===1&&!UNL()&&!TEA()?'<i style="font-size:11px">مجاني</i>':''}</button>`;}).join('')}</div>`;
 if(P){h+=`<div class="spd"><p>${P.brief}</p><ul>${P.goals.map(g=>`<li>${g}</li>`).join('')}</ul>`;
  if(P.calc)h+=calcHTML();
  h+=`<div class="spr"><button type="button" class="btn" id="spCheck">✓ افحص مشروعي</button><button type="button" class="btn alt" id="spHint">💡 تلميح</button>${P.calc?'':'<button type="button" class="btn alt" id="spReset">↺ من البداية</button>'}</div><div id="spRes"></div></div>`;}
 else h+=`<p class="muted" style="margin-top:8px">${UNL()||TEA()?'اختر مشروعًا للبدء.':'المشروع 1 مفتوح لك مجانًا، جرّبه براحتك 🛠️ وتُفتح البقية عند إنهاء كورس الطاقة الشمسية.'}</p>`;
 el.innerHTML=h;}
function calcHTML(){const row=r=>`<tr><td>${r[0]} ${r[1]}</td><td dir="ltr">${r[2]}W</td><td dir="ltr">${r[3]}h</td></tr>`;
 return `<div class="spt"><b>أحمال النهار والليل (24 ساعة):</b><table>${LOADS.map(row).join('')}</table><b>منها في الليل (على البطارية):</b><table>${NIGHT.map(row).join('')}</table></div>
 <div class="spf"><label>الاستهلاك اليومي (kWh)<input id="cE" inputmode="decimal" dir="ltr"></label><label>قدرة الـInverter (kW)<input id="cI" inputmode="decimal" dir="ltr"></label>
 <label>البطارية (kWh)<input id="cB" inputmode="decimal" dir="ltr"></label><label>عدد الألواح<input id="cP" inputmode="numeric" dir="ltr"></label></div>`;}

function start(id){const P=SP.find(p=>p.id===id);cur=id;try{localStorage.setItem('solarCur',id);}catch(e){}
 if(P.calc){render();return;}
 if(typeof setMode==='function'&&MODE!=='wire')setMode('wire');
 PROJ={inv:P.inv,bat:P.bat,n:P.nb};ls.set('simProj',JSON.stringify(PROJ));if(typeof closePicker==='function')closePicker();applyProject(true);
 if(P.setS){Object.assign(S,P.setS);save();}
 WIRE.loadBoard(P.base,P.prep);draw();render();
 ev('o','مشروع: '+P.title+'. '+P.brief,'',0);
 setTimeout(()=>document.getElementById('board').scrollIntoView({behavior:'smooth',block:'start'}),80);}

function check(){const P=SP.find(p=>p.id===cur);if(!P)return;const out=[];const ok=(pass,txt,hint)=>out.push({pass:!!pass,txt,hint:hint||''});
 if(P.calc){const E=LOADS.reduce((a,r)=>a+r[2]*r[3],0)/1000,peak=LOADS.reduce((a,r)=>a+r[2],0)*1.25/1000,night=NIGHT.reduce((a,r)=>a+r[2]*r[3],0)/1000,bat=night/0.9,pn=Math.ceil(E/(0.55*5*0.8));
  const v=id=>parseFloat((document.getElementById(id).value||'').replace(',','.'));const near=(x,y,t)=>isFinite(x)&&Math.abs(x-y)<=y*t;
  ok(near(v('cE'),E,0.06),'الاستهلاك اليومي',`اجمع القدرة × الساعات لكل جهاز. الجواب نحو ${fmt(E)}kWh.`);
  ok(isFinite(v('cI'))&&v('cI')>=peak*0.95&&v('cI')<=peak*2,'قدرة الـInverter',`مجموع الأحمال ${fmt(peak/1.25)}kW × 1.25 = ${fmt(peak)}kW، أي Inverter بقدرة ${Math.ceil(peak)}kW أو أكبر قليلًا.`);
  ok(near(v('cB'),bat,0.12),'البطارية لليل',`استهلاك الليل ${fmt(night)}kWh ÷ 0.9 = ${fmt(bat)}kWh تقريبًا.`);
  ok(v('cP')>=pn&&v('cP')<=pn+2,'عدد الألواح',`${fmt(E)} ÷ (0.55 × 5 × 0.8) = ${fmt(E/2.2)}، أي ${pn} لوحًا.`);
  return out;}
 const W=WIRE.peek(),I=W.PI(),B=W.PB();const op=W.analyze(W.allOn());
 const C=W.C,ids=t=>Object.values(C).filter(c=>c.type===t).map(c=>c.id);
 const through=(type,brokenWhenOff)=>ids(type).some(id=>brokenWhenOff(W.analyze(W.offOne(id))));
 const pvOk=k=>{const p=op.pv[k];if(!p||!p.n||p.rev||p.short||p.open||p.none)return null;const v=W.pvV(p.n);return {n:p.n,par:p.par,voc:v.voc,vmp:v.vmp};};
 const pvMsg=k=>{const p=op.pv[k];return !p||p.none?`لا توجد ألواح على PV${k+1}.`:p.rev?`الـString على PV${k+1} معكوس: الـ+ على السالب.`:p.short?`يوجد Short في الـString على PV${k+1}.`:p.open?`الـString على PV${k+1} مقطوع في المنتصف.`:'';};
 for(const c of P.checks){
  if(c==='pv1'){const s=pvOk(0);ok(s&&s.voc<=I.maxVoc&&s.vmp>=I.mppt[0],'الألواح موصولة بشكل صحيح على PV1',s?`الجهد ${Math.round(s.voc)}V أو ${Math.round(s.vmp)}V خارج حدود الـInverter.`:pvMsg(0));
   ok(s&&through('iso',x=>!x.pv[0].n||x.pv[0].open||x.pv[0].none),'الألواح تمرّ عبر العازل DC','وصّل الألواح إلى العازل أولًا، ومن العازل إلى الـInverter.');}
  if(c==='pv12'){for(const k of [0,1]){const s=pvOk(k);
    ok(s&&!s.par,`الـString على PV${k+1} موصول`,s?`يوجد اثنان String على التوازي على PV${k+1}: التيار 26A أكبر من حد الـMPPT (${I.imp}A).`:pvMsg(k));
    if(s){ok(s.voc<=I.maxVoc,`PV${k+1}: الجهد في البرد ${Math.round(s.voc)}V ≤ ${I.maxVoc}V`,`${s.n} ألواح عدد كبير: في البرد تصل إلى ${Math.round(s.voc)}V. خفّض إلى 9 أو أقل.`);
     ok(s.vmp>=I.mppt[0],`PV${k+1}: الجهد في الحر ${Math.round(s.vmp)}V ≥ ${I.mppt[0]}V`,`${s.n} ألواح عدد قليل: في الحر ينخفض الجهد إلى ${Math.round(s.vmp)}V، تحت الـMPPT.`);}}}
  if(c==='all12'){const n=(op.pv[0].n||0)+(op.pv[1].n||0);ok(n===12,'كل الألواح الـ12 مستخدمة',`موصول ${n} لوحًا فقط من 12.`);}
  if(c==='bat'){ok(op.batt==='ok'&&!op.batShort,'البطارية موصولة بشكل صحيح على الـInverter',op.batt==='rev'?'القطبية معكوسة! + على السالب.':op.batShort?'يوجد Short على البطارية!':'البطارية غير موصولة بالكامل (+ و−).');
   ok(op.batt==='ok'&&through('bdc',x=>x.batt!=='ok'),'البطارية تمرّ عبر قاطع DC','ضع قاطع DC بين البطارية والـInverter.');}
  if(c==='comm'){ok(op.comm,'كابل الاتصال BMS موصول',B.comm.length?'وصّل CAN البطارية إلى BMS الـInverter.':'');}
  if(c==='load'){ok(op.house==='inv'&&!op.loadShort,'المنزل يتغذّى من مخرج الـInverter',op.house==='invswap'?'L وN معكوسان على المنزل.':'وصّل مخرج الـInverter (AC OUT/LOAD) إلى المنزل.');
   ok(op.house==='inv'&&through('bac',x=>x.house!=='inv'),'مخرج الـInverter يمرّ عبر قاطع AC','ضع قاطع AC بين الـInverter والمنزل.');}
  if(c==='grid'){ok(op.grid==='ok'&&!op.acShort,'كهرباء الدولة موصولة على GRID',op.grid==='swap'?'L وN الخاصان بكهرباء الدولة معكوسان.':'وصّل عدّاد كهرباء الدولة إلى GRID L وN.');
   ok(op.grid==='ok'&&through('bac',x=>x.grid!=='ok'),'كهرباء الدولة تمرّ عبر قاطع AC','ضع قاطع AC بين العدّاد والـInverter.');}
  if(c==='nogl')ok(!op.gridToLoad,'كهرباء الدولة غير موصولة على مخرج الـInverter','كهرباء الدولة موصولة على LOAD: بذلك يلتقي المصدران ويحترق الـInverter.');
  if(c==='pe'){ok(op.invPE,'الـInverter موصول بالأرضي','وصّل PE الـInverter إلى قضيب الأرضي.');ok(op.housePE,'لوحة المنزل موصولة بالأرضي','وصّل PE المنزل إلى قضيب الأرضي. دون أرضي، أي تسريب يسبّب صعقة.');if(W.C.sup)ok(op.supPE,'العدّاد موصول بالأرضي','وصّل PE العدّاد إلى قضيب الأرضي.');}
  if(c==='set'){const rows=ksRows();for(const r of rows)ok(r[3],`الإعداد ${r[0]} = ${r[2]}`,`حاليًا ${r[1]}، والمطلوب ${r[2]}. (${r[4]})`);}
  if(c==='run'){ok(!op.mix.length&&!W.st.dmg,'لا خلط بين DC وAC ولا شيء محترق',W.st.dmg?'احترق الـInverter: أصلح الخطأ واضغط «Inverter جديد».':'يوجد سلك يخلط DC مع AC أو PE.');}
 }
 return out;}
function showRes(r){const n=r.filter(x=>x.pass).length,all=n===r.length;if(all){setDone(cur);try{window.meaTrack&&window.meaTrack('done_'+cur);}catch(e){}}
 document.getElementById('spRes').innerHTML=`<div class="res ${all?'pass':'fail'}">${all?'🎉 مشروعك صحيح! ':''}${n} / ${r.length}</div><ul class="spres">${r.map(x=>`<li><i>${x.pass?'✅':'❌'}</i><div>${x.txt}${x.pass?'':`<small>${x.hint}</small>`}</div></li>`).join('')}</ul>`;
 if(all)render(),document.getElementById('spRes').innerHTML=`<div class="res pass">🎉 مشروعك صحيح! ${n} / ${r.length}</div>`;}
let hi=0;
document.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(b){const P=SP.find(p=>p.id===b.dataset.sp),L=lockOf(P);
  if(L){const el=card();let m=el.querySelector('.spd');if(!m){m=document.createElement('div');m.className='spd';el.appendChild(m);}
   m.innerHTML=L.t==='seq'?`<div class="res" style="border:1px solid var(--warn)">🔒 يُفتح المشروع ${P.n} عند إنهاء <b>المشروع ${L.q.n}: ${L.q.title}</b> بنجاح.</div>`:`<div class="res" style="border:1px solid var(--warn)">🔒 يُفتح هذا المشروع عند إنهاء <b>كورس أسئلة الطاقة الشمسية</b>. المشروع 1 مفتوح لك الآن، جرّبه 💪</div>`;return;}
  hi=0;start(b.dataset.sp);return;}
 if(e.target.id==='spCheck'){if(typeof UI!=='undefined'&&UI.draft){document.getElementById('spRes').innerHTML='<div class="res fail">هناك إعدادات غيّرتها على الشاشة ولم تحفظها. اضغط ✓ الخضراء على الشاشة أولًا.</div>';return;}showRes(check());}
 if(e.target.id==='spHint'){const P=SP.find(p=>p.id===cur);if(!P)return;document.getElementById('spRes').innerHTML=`<div class="res" style="border:1px solid var(--warn)">💡 ${P.hints[hi%P.hints.length]}</div>`;hi++;}
 if(e.target.id==='spReset'){start(cur);}});
const st=document.createElement('style');st.textContent=`
#spj h2{margin-bottom:10px}.spl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.spb{display:flex;align-items:center;gap:8px;padding:10px;border-radius:14px;border:1px solid var(--line);background:var(--panel-2,#14241F);color:var(--text);font:inherit;font-size:13.5px;text-align:start;cursor:pointer;transition:transform .14s}
.spb:active{transform:scale(.96)}.spb.lk{opacity:.55}.spb span{font-size:20px}.spb.on{border-color:var(--volt);box-shadow:inset 0 0 0 1px var(--volt)}.spb.ok i{margin-inline-start:auto;color:var(--volt);font-style:normal}
.spd{margin-top:12px}.spd p{line-height:1.8}.spd ul{margin:6px 20px 8px 0;line-height:1.8;color:var(--muted);font-size:14px}
.spr{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.spr .btn.alt{background:transparent;border:1px solid var(--line);color:var(--text)}.spr .btn{flex:1;min-width:120px}
.spres{list-style:none;margin-top:8px}.spres li{display:flex;gap:8px;padding:8px 2px;border-top:1px solid var(--line);font-size:14px;line-height:1.6}.spres small{display:block;color:var(--muted);font-size:12.5px}.spres i{font-style:normal}
.spt table{width:100%;border-collapse:collapse;margin:6px 0 10px;font-size:14px}.spt td{padding:5px;border-bottom:1px solid var(--line)}
.spf{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spf label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:4px}
.spf input{height:44px;border-radius:12px;border:1px solid var(--line);background:var(--void,#070F0D);color:var(--text);padding:0 10px;font:inherit;font-size:16px}`;
document.head.appendChild(st);
render();
if(location.hash==='#projects'||cur){if(typeof setMode==='function'&&MODE!=='wire'&&location.hash==='#projects')setMode('wire');setTimeout(()=>{if(location.hash==='#projects'){if(typeof closePicker==='function')closePicker();card().scrollIntoView({behavior:'smooth',block:'start'});}},300);}
window.SOLARP={SP,check,start};
})();
