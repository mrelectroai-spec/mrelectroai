// مختبر التابلو: المشاريع + الفحص الأوتوماتيكي
// كل مشروع: setup (القطع اللي بتكون جاهزة)، brief، goals، hints، check(board) → [{pass,txt,hint}]
'use strict';
(function(){
const {P,motorI,CAP}=window.PARTS;
const clone=o=>JSON.parse(JSON.stringify(o));
const fmt=n=>(Math.round(n*10)/10).toString();
const all=(b,t,f)=>b.comps.filter(c=>c.type===t&&(!f||f(c)));

// بيشغّل سيناريو على نسخة من التابلو (ما بيغيّر شغل الطالب)
function sandbox(board){
 const b=clone({comps:board.comps,wires:board.wires});b.on=true;b.blown=false;LASTS=b;
 for(const c of b.comps){c.st={};if(c.type==='mcb1'||c.type==='mcb3'||c.type==='rcd')c.st.on=true;}
 const E=window.PENGINE(b);const ev=[];const maxI={};const prot={};if(SBX)SBX.push({maxI,prot});
 const rec=()=>{for(const w of b.wires){if((w.I||0)>(maxI[w.id]||0))maxI[w.id]=w.I;if(w.I>0.05){const p=E.protector(w);if(p&&(!prot[w.id]||p.A>prot[w.id].A))prot[w.id]={A:p.A,c:p.c.label};}}};
 const run=ms=>{for(let t=0;t<ms;t+=50){E.tick(0.05,ev);rec();}};
 const get=id=>b.comps.find(c=>c.id===id);
 const press=(id,ms)=>{get(id).st.p=true;run(ms||400);get(id).st.p=false;run(ms||400);};
 const name=k=>{const [id,t]=k.split('.');const c=get(id);return (c&&(c.label||P[c.type].name))+'·'+t;};
 // الكابلات: سخنت؟ والحماية فوقها أكبر من تحمّلها؟
 function cables(){const hot=[],weak=[];for(const w of b.wires){const cap=CAP[w.mm2]||0;if((maxI[w.id]||0)>cap+0.01)hot.push(w);const p=prot[w.id];if(p&&p.A>cap+0.01)weak.push([w,p]);}return {hot,weak};}
 const fault=()=>{const e=ev.find(x=>x.k==='blown'||(x.k==='trip'&&(x.why==='short'||x.why==='cross')));if(e)return e.why==='cross'||e.cross?'ربطت مصدرين معًا! يجب أن يكون كل مصدر معزولًا عن الآخر.':'حدث Short Circuit وفصل '+(e.c?'القاطع '+e.c.label:'الـFuse الرئيسي')+': أصلحه أولًا.';
  const bu=ev.find(x=>x.k==='burn');if(bu)return (bu.c.label||'قطعة')+' وُصلت على 400V فاحترقت: الـCoil والمصباح يحتاجان إلى Phase وNeutral.';return null;};
 return {b,E,ev,run,get,press,name,cables,fault,maxI};
}
let SBX=null;
/* 🧵 فحص الشرايط: منشغّل فحص المشروع على نسخة ومنجمع أعلى تيار والحماية فوق كل شريط */
function wireReport(board,check){SBX=[];try{check(board);}catch(e){}const L=SBX;SBX=null;const maxI={},prot={};
 for(const x of L){for(const k in x.maxI)maxI[k]=Math.max(maxI[k]||0,x.maxI[k]);for(const k in x.prot)if(!prot[k]||x.prot[k].A>prot[k].A)prot[k]=x.prot[k];}return {maxI,prot};}
/* 👨‍🏫 للأستاذ: حالة كل قطعة لحظة كل بند بالفحص (مين ساحب، الموتور شو عم يعمل…) */
let LASTS=null;
function snap(b){if(!b)return '';const M={off:'متوقف',run:'يعمل',hum:'يطنّ (Phase مفقود)',star:'Star',delta:'Delta'},o=[];
 for(const c of b.comps){const n=c.label||P[c.type].name,s=c.st||{};
  if(c.type==='kc'||c.type==='relay')o.push(n+(s.burnt?' محترق':s.e?' جاذب':' متحرر'));
  else if(c.type==='tmr')o.push(n+(s.done?' انتهى':s.e?' يعدّ':' مطفأ'));
  else if(c.type==='motor'||c.type==='motor6')o.push(n+' '+(M[s.m]||'متوقف'));
  else if(c.type==='lamp'||c.type==='bulb'||c.type==='siren'||c.type==='load')o.push(n+(s.on?' مضاء/يعمل':' مطفأ'));
  else if((c.type.startsWith('mcb')||c.type==='rcd')&&s.trip)o.push(n+' مفصول');
  else if(c.type==='ol'&&s.trip)o.push(n+' مفصول');}
 if(b.blown)o.push('الـFuse الرئيسي محترق');return o.join(' · ');}
function R(){const out=[];const ok=(pass,txt,hint)=>out.push({pass:!!pass,txt,hint:hint||'',snap:window.PANEL_TRACE&&!pass?snap(LASTS):''});LASTS=null;return {out,ok};}
// فحص الكابلات والحماية والأرضي (مشترك)
function common(S,ok,opts){
 const f=S.fault();ok(!f,'لا يوجد Short Circuit ولا قطعة محترقة',f||'');
 const {hot,weak}=S.cables();
 ok(!hot.length,'كل سلك يتحمل التيار المار فيه',hot.length?`يوجد ${hot.length} سلك رفيع بالنسبة إلى تياره، مثل ${S.name(hot[0].a)} ← ${S.name(hot[0].b)} (${hot[0].mm2}mm² ويمر فيه ${fmt(S.maxI[hot[0].id])}A). فكّر: كم يجب أن يكون المقطع؟`:'');
 ok(!weak.length,'القواطع أصغر من قدرة تحمّل الكابلات التي تحميها',weak.length?`السلك ${S.name(weak[0][0].a)} ← ${S.name(weak[0][0].b)} (${weak[0][0].mm2}mm²) محمي بـ${weak[0][1].c} على ${weak[0][1].A}A، والكابل لا يتحمل قيمة القاطع. فكّر: إما أن تكبّر الكابل أو تصغّر القاطع.`:'');
 if(opts&&opts.pe)for(const [id,lab] of opts.pe){const has=S.b.wires.some(w=>w.a===id+'.PE'||w.b===id+'.PE');ok(has,`${lab} موصول بالأرضي (PE)`,`وصّل PE الخاص بـ${lab} بـPE المصدر بسلك أخضر/أصفر.`);}
}

const PROJECTS=[
 /* ===================== كورس الكلاسيك كنترول ===================== */
 {id:'dol',n:1,course:'classic',title:'تشغيل المحرك وإيقافه (Start/Stop)',icon:'⚙️',
  brief:'لديك محرك Three Phase بقدرة 7.5kW على 400V. ركّب له دارة تشغيل مباشر: زر أخضر يشغّل، وزر أحمر يوقف، ويبقى المحرك يعمل بعد أن تترك الزر الأخضر.',
  goals:['قاطع 3P للمحرك، وقاطع 1P لدارة التحكم','Contactor + Overload مضبوط على تيار المحرك','زر تشغيل أخضر (NO) وزر إيقاف أحمر (NC)','تثبيت (Self-hold) بالـContact المساعد 13-14','مصباح أخضر عند التشغيل، ومصباح أحمر عند فصل الـOverload','كابلات القدرة والتحكم بالمقطع الصحيح، والأرضي للمحرك'],
  hints:['ابدأ بدارة القدرة: L1 L2 L3 ← قاطع 3P ← Contactor 1-3-5 ← من 2-4-6 إلى الـOverload 1-3-5 ← من 2-4-6 إلى المحرك U1 V1 W1.',
   'دارة التحكم: L1 بعد القاطع 3P ← قاطع 1P ← Overload 95-96 ← زر الإيقاف 11-12 ← زر التشغيل 13-14 ← Contactor A1، وA2 على N.',
   'التثبيت: ضع 13-14 الخاصة بالـContactor على التوازي مع الزر الأخضر (على الطرفين نفسيهما).',
   'تيار المحرك نحو 14.5A: الكابل 1.5mm² يتحمل 14A فقط، فتحتاج إلى 2.5mm². القاطع 16A، والـOverload من 14.5 إلى 15.5A.',
   'المصباح الأخضر على التوازي مع Coil الـContactor (A1-A2). المصباح الأحمر: من 97 ← المصباح ← N، و97 يأخذ من الطرف نفسه الداخل إلى 95.'],
  setup(add){add('src',380,70);const m=add('motor',700,860);m.kw=7.5;},
  check(board){const {out,ok}=R();
   const m=all(board,'motor')[0],I=m?motorI(m.kw):0;
   const kcs=all(board,'kc'),ols=all(board,'ol'),m3=all(board,'mcb3'),m1=all(board,'mcb1');
   const g=all(board,'pbg'),r=all(board,'pbr').concat(all(board,'es'));
   const lg=all(board,'lamp',c=>c.color==='g'),lr=all(board,'lamp',c=>c.color==='r');
   ok(m&&kcs.length&&ols.length&&m3.length&&m1.length&&g.length&&r.length,'كل القطع موجودة','المطلوب: قاطع 3P، وقاطع 1P، وContactor، وOverload، وزر أخضر، وزر أحمر.');
   if(!m||!g.length||!r.length||!ols.length)return out;
   const S=sandbox(board);const mm=()=>S.get(m.id).st;const lamp=arr=>arr.some(l=>S.get(l.id).st.on);const why=h=>S.fault()||h;
   S.run(400);ok(mm().m==='off'&&!S.b.blown,'المحرك متوقف عند تشغيل الكهرباء',why('اشتغل المحرك وحده: يجب أن يكون الزر الأخضر NO.'));
   S.get(g[0].id).st.p=true;S.run(500);const on1=mm().m,gl=lamp(lg);
   ok(on1==='run','عند الضغط على الأخضر: يعمل المحرك',why(on1==='hum'?'المحرك يطنّ: يوجد Phase مفقود في دارة القدرة.':'لم يعمل: تحقّق من دارة التحكم من L1 إلى A1، وA2 على N، ودارة قدرة المحرك.'));
   S.get(g[0].id).st.p=false;S.run(600);
   ok(mm().m==='run','عند ترك الزر: يبقى المحرك يعمل (تثبيت)',why('توقف عندما تركت الزر: ضع 13-14 الخاصة بالـContactor على التوازي مع الزر الأخضر.'));
   ok(lg.length&&gl,'المصباح الأخضر يضيء أثناء التشغيل',why('ضع مصباحًا أخضر على التوازي مع Coil الـContactor.'));
   S.get(r[0].id).st.p=true;S.run(500);const s1=mm().m;S.get(r[0].id).st.p=false;S.run(500);
   ok(s1==='off'&&mm().m==='off','الزر الأحمر يوقف، ويبقى المحرك متوقفًا بعده',why('يجب أن يكون الأحمر NC (11-12) على التوالي قبل الأخضر والتثبيت.'));
   S.press(g[0].id);const ol=ols[0];S.get(ol.id).st.trip=true;S.run(600);
   ok(mm().m==='off','إذا فصل الـOverload يتوقف المحرك',why('وصّل 95-96 الخاصة بالـOverload على التوالي في دارة التحكم.'));
   ok(lr.length&&lamp(lr),'المصباح الأحمر يضيء عند فصل الـOverload',why('ضع مصباحًا أحمر على 97-98 الخاصة بالـOverload.'));
   S.get(ol.id).st.trip=false;S.get(ol.id).st.heat=0;S.run(300);S.press(g[0].id);S.run(20000);
   const olt=S.ev.find(e=>e.k==='oltrip'),brk=S.ev.find(e=>e.k==='trip'&&e.why==='over');
   ok(mm().m==='run'&&!olt&&!brk,'يبقى يعمل 20 ثانية دون أن يفصل شيء',why(olt?`فصل الـOverload وحده: اضبطه على تيار المحرك (${fmt(I)}A تقريبًا).`:brk?'فصل القاطع: صغير بالنسبة إلى تيار المحرك.':'توقف المحرك وحده. تحقّق من التثبيت والحماية.'));
   ok(ol.setA>=I*0.98&&ol.setA<=I*1.1,'الـOverload مضبوط بشكل صحيح',`اضبط الـOverload بين ${fmt(I)} و${fmt(I*1.1)}A (اضغط على قرص الضبط الأزرق).`);
   ok(m3.length&&m3[0].rating>=I,'قاطع المحرك أكبر من تيار المحرك',`تيار المحرك ${fmt(I)}A: يجب أن يكون القاطع أكبر منه (16A).`);
   common(S,ok,{pe:[[m.id,'المحرك']]});return out;}},

 {id:'rev',n:2,course:'classic',title:'عكس اتجاه المحرك',icon:'🔄',
  brief:'محرك 5.5kW يجب أن يدور إلى الأمام وإلى الخلف (مثل باب مرآب أو رافعة). زر أخضر للأمام، وزر أخضر آخر للخلف، وزر أحمر للإيقاف. ممنوع أن يجذب الـContactor الاثنان معًا!',
  goals:['Contactor للأمام (KM1) وContactor للخلف (KM2)','KM2 يبدّل اثنين من الـPhases (L1 مع L3) على المحرك','حماية Interlock: نقطة NC من كل Contactor في دارة الآخر','تثبيت لكل اتجاه، وزر إيقاف مشترك','Overload وقواطع وكابلات صحيحة، وأرضي للمحرك'],
  hints:['دارة القدرة: قاطع 3P ← KM1 1-3-5 وKM2 1-3-5 من المخارج نفسها. من KM1 2-4-6 مباشرة إلى الـOverload. من KM2 2-4-6 إلى الـOverload لكن بعد التبديل: KM2·2 ← Overload·5، وKM2·6 ← Overload·1.',
   'التحكم: قاطع 1P ← 95-96 ← زر الإيقاف ← بعده يتفرع إلى خطين: واحد لزر الأمام وآخر لزر الخلف.',
   'خط الأمام: زر أخضر 13-14 ← KM2 21-22 (NC) ← KM1 A1. وخط الخلف: زر أخضر آخر ← KM1 21-22 ← KM2 A1. وA2 لكليهما على N.',
   'التثبيت: KM1 13-14 على التوازي مع زر الأمام، وKM2 13-14 على التوازي مع زر الخلف.',
   'محرك 5.5kW تياره 10.6A: كابل 2.5mm² مع قاطع 16A، والـOverload من 10.6 إلى 11.6A.'],
  setup(add){add('src',380,70);const m=add('motor',700,860);m.kw=5.5;},
  check(board){const {out,ok}=R();
   const m=all(board,'motor')[0],I=m?motorI(m.kw):0,kcs=all(board,'kc'),ols=all(board,'ol'),g=all(board,'pbg'),r=all(board,'pbr').concat(all(board,'es'));
   ok(m&&kcs.length>=2&&ols.length&&g.length>=2&&r.length&&all(board,'mcb3').length&&all(board,'mcb1').length,'كل القطع موجودة','المطلوب: قاطع 3P، وقاطع 1P، واثنان Contactor، وOverload، وزران أخضران، وزر أحمر.');
   if(!m||g.length<2||!r.length)return out;
   const S=sandbox(board);const mm=()=>S.get(m.id).st;const why=h=>S.fault()||h;
   S.run(300);ok(mm().m==='off','المحرك متوقف في البداية',why('اشتغل المحرك وحده.'));
   S.press(g[0].id);const d1=mm().m==='run'?mm().dir:0;
   ok(d1,'الزر الأول يشغّل المحرك ويبقى يعمل',why(mm().m==='hum'?'يوجد Phase مفقود في دارة القدرة.':'لم يعمل أو لم يثبت: تحقّق من التثبيت 13-14 والـInterlock.'));
   S.press(g[1].id);ok(mm().m==='run'&&mm().dir===d1&&!S.fault(),'أثناء التشغيل، لا يفعل زر الاتجاه الآخر شيئًا (Interlock)',why('عند الضغط على الاتجاه الآخر حدث خطأ: يجب أن تمنع نقطة NC في الـContactor العامل الآخرَ من الجذب.'));
   S.press(r[0].id);ok(mm().m==='off','الزر الأحمر يوقف',why('الأحمر NC على التوالي قبل الخطين.'));
   S.press(g[1].id);const d2=mm().m==='run'?mm().dir:0;
   ok(d2&&d2===-d1,'الزر الثاني يشغّله بالعكس',why(d2===d1?'دار في الاتجاه نفسه: يجب أن يبدّل KM2 اثنين من الـPhases (L1 مع L3) قبل المحرك.':'لم يعمل بالعكس: تحقّق من خط الزر الثاني وKM2.'));
   S.press(r[0].id);const b2=sandbox(board);b2.run(300);const k1=b2.get(g[0].id),k2=b2.get(g[1].id);k1.st.p=true;k2.st.p=true;b2.run(500);k1.st.p=false;k2.st.p=false;b2.run(300);
   ok(!b2.fault(),'حتى لو ضغطت الزرين معًا، لا يحدث Short Circuit',b2.fault()?'ضغطت الزرين معًا فحدث Short Circuit: الـInterlock ناقص. ضع KM2 21-22 في خط KM1، وKM1 21-22 في خط KM2.':'');
   S.press(g[0].id);S.run(15000);const olt=S.ev.find(e=>e.k==='oltrip');
   ok(mm().m==='run'&&!olt,'يبقى يعمل 15 ثانية دون أن يفصل',why(olt?`فصل الـOverload: اضبطه على ${fmt(I)}A تقريبًا.`:'توقف وحده.'));
   const ol=ols[0];ok(ol&&ol.setA>=I*0.98&&ol.setA<=I*1.1,'الـOverload مضبوط بشكل صحيح',`اضبط الـOverload بين ${fmt(I)} و${fmt(I*1.1)}A.`);
   common(S,ok,{pe:[[m.id,'المحرك']]});return out;}},

 {id:'yd',n:3,course:'classic',title:'Star-Delta مع Timer',icon:'⭐',
  brief:'محرك كبير 11kW، إذا شُغّل مباشرة يسحب تيارًا كبيرًا. شغّله Star أولًا، وبعد الـTimer ينتقل إلى Delta تلقائيًا. ممنوع أن يجذب Star وDelta معًا!',
  goals:['KM1 رئيسي، وKM2 للـStar، وKM3 للـDelta، وTimer من نوع On-delay','عند الضغط على التشغيل: KM1 + KM2 (Star)، وبعد الوقت: KM1 + KM3 (Delta)','Interlock بين KM2 وKM3','الـOverload بعد KM1 مضبوط على 0.58 × تيار المحرك','زر إيقاف، وكابلات وقواطع صحيحة، وأرضي'],
  hints:['دارة القدرة: قاطع 3P ← KM1 1-3-5 وKM3 1-3-5. KM1 2-4-6 ← Overload 1-3-5 ← المحرك U1 V1 W1.',
   'Delta: KM3 2-4-6 ← المحرك W2 V2... بالترتيب: KM3·2 ← W2، وKM3·4 ← U2، وKM3·6 ← V2.',
   'Star: KM2 1-3-5 ← المحرك U2 V2 W2، واربط KM2 2 مع 4 مع 6 (نقطة الـStar).',
   'التحكم: 95-96 ← إيقاف ← تشغيل ← KM1 A1 (وتثبيت KM1 13-14). بعد التثبيت: الـTimer A1، وKT 15-16 ← KM3 21-22 ← KM2 A1، وKT 15-18 ← KM2 21-22 ← KM3 A1.',
   'محرك 11kW تياره 21A: القاطع 25A مع كابل 4mm² للخط الرئيسي. يمر في كابلات المحرك 0.58 من التيار (12.3A)، والـOverload على 12.3A.'],
  setup(add){add('src',380,70);const m=add('motor6',720,840);m.kw=11;},
  check(board){const {out,ok}=R();
   const m=all(board,'motor6')[0],I=m?motorI(m.kw):0,kcs=all(board,'kc'),t=all(board,'tmr'),g=all(board,'pbg'),r=all(board,'pbr').concat(all(board,'es')),ols=all(board,'ol');
   ok(m&&kcs.length>=3&&t.length&&g.length&&r.length&&ols.length&&all(board,'mcb3').length,'كل القطع موجودة','المطلوب: قاطع 3P، وقاطع 1P، و3 Contactors، وTimer، وOverload، وزر أخضر وزر أحمر.');
   if(!m||!t.length||!g.length||!r.length)return out;
   const S=sandbox(board);const mm=()=>S.get(m.id).st;const why=h=>S.fault()||h;const T=S.get(t[0].id).sec;
   S.run(300);ok(mm().m==='off','المحرك متوقف في البداية',why('اشتغل وحده.'));
   const kcs2=all(board,'kc');S.get(g[0].id).st.p=true;S.run(300);const onStar=kcs2.filter(k=>S.get(k.id).st.e).map(k=>k.id);const pStar={};for(const k of kcs2)pStar[k.id]=S.E.path(k.id+'.A1');S.get(g[0].id).st.p=false;S.run(300);const st1=mm().m;
   ok(st1==='star','عند الضغط على التشغيل: يبدأ Star',why(st1==='delta'?'بدأ Delta مباشرة: يجب أن يجذب KM2 (Star) أولًا ثم يحوّله الـTimer.':st1==='hum'?'يطنّ: الـStar أو دارة القدرة ناقصة.':'لم يبدأ: تحقّق من KM1 وKM2 والتثبيت.'));
   S.run((T+1.2)*1000);const st2=mm().m;
   ok(st2==='delta','بعد الـTimer ينتقل إلى Delta تلقائيًا',why(st2==='star'?'بقي Star: يجب أن يشغّل KT 15-18 الـKM3، وأن يفصل KT 15-16 الـKM2.':'لم ينتقل إلى Delta بشكل صحيح: تحقّق من توصيل KM3 بالمحرك W2 U2 V2.'));
   ok(!S.ev.find(e=>e.k==='trip'),'لم يحدث Short Circuit أثناء التحويل (لم يجذب Star وDelta معًا)',why('في لحظة ما جذب KM2 وKM3 معًا: ضع نقطة NC من كل منهما في دارة الآخر.'));
   {const onDelta=kcs2.filter(k=>S.get(k.id).st.e).map(k=>k.id);const star=onStar.find(x=>!onDelta.includes(x)),delta=onDelta.find(x=>!onStar.includes(x));
    const nc=(p,id)=>p.some(e=>e==='c:'+id+':21'||e==='c:'+id+':31');
    const ok1=star&&delta&&nc(pStar[star]||[],delta)&&nc(S.E.path(delta+'.A1'),star);
    ok(ok1,'Interlock بين الـStar والـDelta (نقطة NC من كل منهما في دارة الآخر)','ضع 21-22 الخاصة بـContactor الـDelta على خط Coil الـStar، و21-22 الخاصة بالـStar على خط Coil الـDelta. بذلك يستحيل أن يجذبا معًا.');}
   ok(m&&mm().dir,'المحرك يدور',why(''));
   S.press(r[0].id);ok(mm().m==='off','الزر الأحمر يوقف',why('الأحمر NC على التوالي.'));
   S.press(g[0].id,300);S.run((T+1)*1000+12000);const olt=S.ev.find(e=>e.k==='oltrip');
   ok(mm().m==='delta'&&!olt,'يبقى يعمل Delta دون أن يفصل',why(olt?`فصل الـOverload: إذا كان بعد KM1، فاضبطه على ${fmt(I*0.58)}A (0.58 × ${fmt(I)}A).`:'توقف وحده.'));
   const ol=ols[0];ok(ol&&ol.setA>=I*0.55&&ol.setA<=I*0.65,'الـOverload مضبوط على تيار الملف (0.58 × I)',`الـOverload بعد KM1 يقيس تيار الملف: اضبطه على ${fmt(I*0.58)}A تقريبًا.`);
   common(S,ok,{pe:[[m.id,'المحرك']]});return out;}},

 {id:'ats',n:4,course:'classic',title:'ATS بثلاثة مصادر: كهرباء الدولة، والمولّد، والـInverter',icon:'🔀',
  brief:'منزل حمله 5kW. الأولوية لكهرباء الدولة، وإذا انقطعت يأخذ من المولّد، وإذا انقطع المولّد أيضًا يأخذ من الـInverter. وعند عودة كهرباء الدولة يعود إليها تلقائيًا. ممنوع أن يلتقي مصدران!',
  goals:['Contactor لكل مصدر (يقطع L وN)','Relay لكهرباء الدولة وRelay للمولّد يحددان الأولوية','Interlock: في دارة كل Contactor نقطة NC من الآخرَين','قاطع لكل مصدر، وكابلات تتحمل 21.7A'],
  hints:['كل مصدر: L ← قاطع ← Contactor 1 (L)، وN ← Contactor 3 (N). المخارج 2 لكل الـContactors معًا إلى L المنزل، و4 معًا إلى N المنزل.',
   'Relay كهرباء الدولة KA1: ملفه على كهرباء الدولة نفسها (بعد قاطعها). وRelay المولّد KA2 على المولّد.',
   'KM1 (كهرباء الدولة): L الدولة ← KA1 11-14 ← KM2 21-22 ← KM3 21-22 ← KM1 A1، وA2 على N الدولة.',
   'KM2 (المولّد): L المولّد ← KA1 21-22 (أي أن كهرباء الدولة مقطوعة) ← KM1 21-22 ← KM3 31-32 ← KM2 A1، وA2 على N المولّد.',
   'KM3 (الـInverter): L الـInverter ← KA1 31-32 ← KA2 21-22 ← KM1 31-32 ← KM2 31-32 ← KM3 A1. المنزل 21.7A: كابل 4mm² وقاطع 25A.'],
  setup(add){const a=add('src1',140,60);a.kind='grid';const b=add('src1',600,60);b.kind='gen';const c=add('src1',1060,60);c.kind='inv';const h=add('load',760,900);h.kind='house';h.watt=5000;},
  check(board){const {out,ok}=R();
   const src=k=>all(board,'src1',c=>c.kind===k)[0];const G=src('grid'),M=src('gen'),V=src('inv'),H=all(board,'load',c=>c.kind==='house')[0];
   ok(G&&M&&V&&H&&all(board,'kc').length>=3,'كل القطع موجودة','المطلوب: 3 مصادر، والمنزل، و3 Contactors على الأقل.');
   if(!G||!M||!V||!H)return out;
   const S=sandbox(board);const set=(g,m,v)=>{S.get(G.id).st.off=!g;S.get(M.id).st.off=!m;S.get(V.id).st.off=!v;S.run(700);};
   const from=()=>{const h=S.get(H.id);if(!h.st.on)return null;const l=S.E.liveSrc(H.id+'.L');return l?{[G.id]:'grid',[M.id]:'gen',[V.id]:'inv'}[l.s]:null;};
   const nm={grid:'كهرباء الدولة',gen:'المولّد',inv:'الـInverter'};const why=h=>S.fault()||h;
   const step=(g,m,v,exp,txt)=>{set(g,m,v);const f=from();ok(f===exp,txt,why(f?`أخذ المنزل من ${nm[f]} بدلًا من ${nm[exp]||'لا شيء'}.`:(exp?`لم يأخذ المنزل كهرباء. يجب أن يأخذ من ${nm[exp]}.`:'')));};
   step(1,1,1,'grid','كل المصادر موجودة: المنزل على كهرباء الدولة');
   step(0,1,1,'gen','انقطعت كهرباء الدولة: المنزل على المولّد');
   step(0,0,1,'inv','كهرباء الدولة والمولّد مقطوعان: المنزل على الـInverter');
   step(0,1,1,'gen','عاد المولّد: يعود المنزل إلى المولّد');
   step(1,1,1,'grid','عادت كهرباء الدولة: يعود المنزل إليها تلقائيًا');
   step(1,0,1,'grid','انقطع المولّد وكهرباء الدولة موجودة: يبقى على كهرباء الدولة');
   set(0,0,0);ok(!S.get(H.id).st.on,'كل المصادر مقطوعة: لا كهرباء في المنزل',why(''));
   set(1,1,1);S.run(20000);
   ok(!S.ev.find(e=>e.k==='trip'&&e.why==='over')&&from()==='grid','يبقى 20 ثانية على الحمل دون أن يفصل شيء',why('فصل قاطع: صغير بالنسبة إلى حمل المنزل (21.7A) أو إلى الكابل.'));
   common(S,ok,{pe:[[H.id,'المنزل']]});return out;}},

 {id:'fire',n:5,course:'classic',title:'إنذار الحريق ومراوح الشفط',icon:'🔥',
  brief:'في مطعم: في الوضع الطبيعي يعمل المكيّف. إذا استشعر الحساس دخانًا: يرنّ الجرس، وتعمل مروحة الشفط، وينقطع المكيّف. ويبقى الإنذار قائمًا حتى يضغط أحدهم Reset، حتى لو زال الدخان.',
  goals:['Relay إنذار (KA) يثبّت نفسه (تثبيت)','زر Reset أحمر يلغي الإنذار','الجرس والمروحة يعملان مع الإنذار','المكيّف على Contactor، وينقطع أثناء الإنذار','قواطع وكابلات صحيحة للمكيّف والمروحة'],
  hints:['الحساس: L (بعد قاطع التحكم) ← الحساس C ← NO ← KA A1، وA2 على N.',
   'التثبيت: من L نفسه ← زر Reset 11-12 ← KA 11-14 ← KA A1.',
   'الإنذار: L ← KA 21-24 ← الجرس X1 وCoil الـContactor الخاص بالمروحة A1. وX2 وA2 على N.',
   'المكيّف: L ← KA 31-32 (NC) ← Coil الـContactor الخاص بالمكيّف A1. أي أنه يعمل في الوضع الطبيعي، ويتوقف أثناء الإنذار.',
   'المكيّف 2.6kW = 11.3A: قاطع 16A وكابل 2.5mm². المروحة 0.75kW = 3.3A: قاطع 6A أو 10A وكابل 1.5mm².'],
  setup(add){const g=add('src1',160,60);g.kind='grid';add('smoke',1180,300);add('siren',1360,300);const f=add('load',1120,900);f.kind='fan';f.watt=750;const a=add('load',1320,900);a.kind='ac';a.watt=2600;},
  check(board){const {out,ok}=R();
   const sm=all(board,'smoke')[0],sr=all(board,'siren')[0],fan=all(board,'load',c=>c.kind==='fan')[0],ac=all(board,'load',c=>c.kind==='ac')[0],ka=all(board,'relay'),rs=all(board,'pbr');
   ok(sm&&sr&&fan&&ac&&ka.length&&rs.length&&all(board,'kc').length>=2,'كل القطع موجودة','المطلوب: Relay KA، وزر Reset أحمر، واثنان Contactor (للمروحة والمكيّف).');
   if(!sm||!sr||!fan||!ac||!rs.length)return out;
   const S=sandbox(board);const on=x=>S.get(x.id).st.on;const why=h=>S.fault()||h;
   S.run(600);ok(on(ac)&&!on(fan)&&!on(sr),'في الوضع الطبيعي: المكيّف يعمل، والمروحة والجرس مطفآن',why(!on(ac)?'يجب أن يعمل المكيّف في الوضع الطبيعي: غذّه عبر نقطة NC الخاصة بـKA.':'الجرس أو المروحة يعملان دون دخان.'));
   S.get(sm.id).st.smoke=true;S.run(700);
   ok(on(sr),'عند وجود دخان: يرنّ الجرس',why('يجب أن يعمل الجرس من KA 21-24.'));
   ok(on(fan),'عند وجود دخان: تعمل مروحة الشفط',why('يجب أن يجذب Contactor المروحة من KA.'));
   ok(!on(ac),'عند وجود دخان: ينقطع المكيّف',why('يجب أن يتوقف المكيّف: ملفه عبر KA 31-32 (NC).'));
   S.get(sm.id).st.smoke=false;S.run(700);
   ok(on(sr)&&on(fan),'زال الدخان: يبقى الإنذار قائمًا',why('توقف الإنذار وحده: يجب أن يثبّت KA نفسه بـ11-14 عبر زر Reset.'));
   S.press(rs[0].id,400);S.run(500);
   ok(!on(sr)&&!on(fan)&&on(ac),'عند الضغط على Reset: يعود كل شيء إلى الوضع الطبيعي',why('يجب أن يقطع Reset (11-12) خط التثبيت الخاص بـKA.'));
   S.run(20000);ok(on(ac)&&!S.ev.find(e=>e.k==='trip'),'يبقى المكيّف يعمل 20 ثانية دون أن يفصل شيء',why('فصل القاطع: صغير بالنسبة إلى المكيّف (11.3A).'));
   S.get(sm.id).st.smoke=true;S.run(15000);ok(on(fan)&&!S.ev.find(e=>e.k==='trip'),'تبقى المروحة تعمل أثناء الإنذار',why('فصل شيء أثناء الإنذار.'));
   common(S,ok,{pe:[[ac.id,'المكيّف'],[fan.id,'المروحة']]});return out;}},

 /* ===================== كورس الكهربا ===================== */
 {id:'room',n:1,course:'electro',title:'غرفة: إنارة بمفتاحَي Two-way + مقبس',icon:'💡',
  brief:'غرفة نوم: مصباح سقف يُضاء ويُطفأ من مفتاحين (واحد عند الباب وآخر بجانب السرير)، ومقبس. كلٌّ منهما على قاطع مستقل.',
  goals:['قاطع للإنارة 10A وقاطع للمقبس 16A','مفتاحا Two-way: تتغير الإنارة من أي منهما','في المقبس L وN وأرضي PE','الكابلات: 1.5mm² للإنارة، و2.5mm² للمقبس'],
  hints:['الإنارة: L ← قاطع 10A ← مفتاح Two-way الأول (C).','بين المفتاحين: L1 مع L1، وL2 مع L2 (هذه هي الـtravellers).','مفتاح Two-way الثاني (C) ← المصباح L، والمصباح N ← N.','المقبس: L ← قاطع 16A ← المقبس L، والمقبس N ← N، والمقبس PE ← PE. كلها 2.5mm².'],
  setup(add){const g=add('src1',160,60);g.kind='grid';add('bulb',900,300);add('sw2',700,560);add('sw2',1100,560);add('socket',1300,860);},
  check(board){const {out,ok}=R();
   const bu=all(board,'bulb')[0],sws=all(board,'sw2'),so=all(board,'socket')[0];
   ok(bu&&sws.length>=2&&so&&all(board,'mcb1').length>=2,'كل القطع موجودة','المطلوب: قاطعان 1P (للإنارة والمقبس).');
   if(!bu||sws.length<2||!so)return out;
   const S=sandbox(board);const why=h=>S.fault()||h;const res=[];
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){S.get(sws[0].id).st.on=!!a;S.get(sws[1].id).st.on=!!b;S.run(300);res.push(S.get(bu.id).st.on);}
   const changes=[0,1,2].filter(i=>res[i]!==res[i+1]).length+(res[3]!==res[0]?1:0);
   ok(changes===4,'تتغير الإنارة من أي مفتاح',why(res.every(x=>!x)?'لم يضئ المصباح أبدًا: تحقّق من L ← المفتاح الأول C، والمفتاح الثاني C ← المصباح، وN المصباح.':'توجد أوضاع لا تتغير فيها: وصّل L1 مع L1 وL2 مع L2 بين المفتاحين.'));
   S.run(300);ok(S.get(so.id).st.v,'في المقبس 230V بين L وN',why('وصّل L وN للمقبس.'));
   const pe=S.b.wires.some(w=>w.a===so.id+'.PE'||w.b===so.id+'.PE');ok(pe,'المقبس موصول بالأرضي',"وصّل PE المقبس بـPE المصدر.");
   const brk=p=>{for(const e of p){const m=/^c:([^:]+):/.exec(e);if(m){const c=S.get(m[1]);if(c&&c.type==='mcb1')return c;}}return null;};
   {const i=res.indexOf(true);const cmb=[[0,0],[1,0],[1,1],[0,1]][i<0?0:i];S.get(sws[0].id).st.on=!!cmb[0];S.get(sws[1].id).st.on=!!cmb[1];S.run(200);}const qb=brk(S.E.path(bu.id+'.L')),qs=brk(S.E.path(so.id+'.L'));
   ok(qb&&qs&&qb.id!==qs.id,'الإنارة والمقبس كلٌّ على قاطع مستقل',why(qb&&qs?'الإنارة والمقبس على القاطع نفسه: افصلهما.':'توجد دارة دون قاطع.'));
   ok(qs&&qs.rating===16,'قاطع المقبس 16A',qs?`قاطع المقبس ${qs.rating}A: المقبس يتحمل 16A، فيكون القاطع 16A.`:'ضع قاطعًا للمقبس.');
   ok(qb&&qb.rating<=10,'قاطع الإنارة 10A أو أقل',qb?`قاطع الإنارة ${qb.rating}A: كبير على دارة إنارة بسلك 1.5mm².`:'ضع قاطعًا للإنارة.');
   const thin=S.b.wires.filter(w=>(w.a.startsWith(so.id+'.')||w.b.startsWith(so.id+'.'))&&!/\.PE$/.test(w.a+w.b)&&w.mm2<2.5);
   ok(!thin.length,'أسلاك المقبس 2.5mm²','أسلاك المقبس رفيعة بالنسبة إلى قاطع 16A. فكّر في المقطع الذي يتحمله.');
   common(S,ok);return out;}},

 {id:'flat',n:2,course:'electro',title:'لوحة توزيع شقة مع RCD',icon:'🏠',
  brief:'لوحة توزيع شقة صغيرة: RCD بقيمة 30mA يحمي الشقة كلها، وتحته 3 قواطع: الإنارة، والمقابس، وسخان 3kW. إذا حدث تسرّب إلى الأرض، يفصل الـRCD.',
  goals:['RCD 2P 30mA في بداية اللوحة (L وN)','3 دارات، كلٌّ على قاطع: الإنارة، والمقبس، والسخان','كل خطوط الـN تعود من تحت الـRCD','السخان 13A: قاطع 16A وكابل 2.5mm²','الأرضي للسخان والمقبس'],
  hints:['L كهرباء الدولة ← RCD 1، وN كهرباء الدولة ← RCD N1.','تحت الـRCD: 2 ← القواطع الثلاثة (من الأعلى)، وN2 ← N كل الدارات.','أي N يعود مباشرة إلى كهرباء الدولة دون المرور بالـRCD يجعله يفصل وحده!','السخان: قاطع 16A ← L السخان بسلك 2.5mm²، وN من N2، وPE على PE.'],
  setup(add){const g=add('src1',160,60);g.kind='grid';add('bulb',820,860);add('socket',1040,860);const h=add('load',1240,860);h.kind='heater';h.watt=3000;},
  check(board){const {out,ok}=R();
   const rc=all(board,'rcd')[0],bu=all(board,'bulb')[0],so=all(board,'socket')[0],he=all(board,'load',c=>c.kind==='heater')[0];
   ok(rc&&bu&&so&&he&&all(board,'mcb1').length>=3,'كل القطع موجودة','المطلوب: RCD و3 قواطع 1P.');
   if(!rc||!bu||!so||!he)return out;
   const S=sandbox(board);const why=h=>S.fault()||h;S.run(800);
   ok(S.get(bu.id).st.on&&S.get(so.id).st.v&&S.get(he.id).st.on,'في الإنارة والمقبس والسخان كهرباء',why(S.ev.find(e=>e.k==='rcd')?'فصل الـRCD وحده: يوجد N عائد من خارجه. يجب أن تكون كل خطوط الـN من N2.':'توجد دارة دون كهرباء.'));
   const thru=S.E.path(he.id+'.L').some(e=>e.startsWith('c:'+rc.id+':'))&&S.E.path(so.id+'.L').some(e=>e.startsWith('c:'+rc.id+':'))&&S.E.path(bu.id+'.L').some(e=>e.startsWith('c:'+rc.id+':'));
   ok(thru,'كل الدارات تحت الـRCD',why('توجد دارة لا تأخذ من تحت الـRCD.'));
   S.run(15000);ok(!S.ev.find(e=>e.k==='rcd'||e.k==='trip'),'يعمل 15 ثانية دون أن يفصل شيء',why(S.ev.find(e=>e.k==='rcd')?'فصل الـRCD: يوجد N عائد من خارجه.':'فصل قاطع: صغير بالنسبة إلى الحمل.'));
   S.get(he.id).st.leak=true;S.run(500);ok(S.ev.find(e=>e.k==='rcd')&&!S.get(he.id).st.on,'تسرّب في السخان: يفصل الـRCD',why('لم يفصل: يجب أن يكون السخان تحت الـRCD وموصولًا بالأرضي.'));
   const B2=sandbox(board);B2.run(300);B2.get(rc.id).st.trip=true;B2.run(300);ok(!B2.get(bu.id).st.on&&!B2.get(he.id).st.on&&!B2.get(so.id).st.v,'زر TEST في الـRCD يقطع الكهرباء عن الشقة كلها','توجد دارة لم تنقطع: يجب أن تكون كلها من تحت الـRCD.');
   common(S,ok,{pe:[[he.id,'السخان'],[so.id,'المقبس']]});return out;}},

 {id:'load',n:3,course:'electro',title:'سخان ومكيّف: حساب الحمل',icon:'🧮',
  brief:'تريد تركيب سخان 3kW ومكيّف 2.6kW في المنزل نفسه. احسب تيار كلٍّ منهما، واختر القاطع والكابل، وضع قاطعًا رئيسيًا يتحملهما معًا.',
  goals:['كل جهاز على قاطع مستقل','السخان 13A والمكيّف 11.3A: قاطع 16A وكابل 2.5mm² لكلٍّ منهما','قاطع رئيسي على المجموع (24.3A): 25A مع كابل 4mm²','يعمل الاثنان دقيقة دون أن يفصل شيء','الأرضي لكليهما'],
  hints:['التيار = القدرة ÷ 230. السخان 3000÷230 = 13A، والمكيّف 2600÷230 = 11.3A.','المجموع 24.3A: القاطع الرئيسي 25A، والكابل من كهرباء الدولة إلى الرئيسي ومنه إلى القواطع 4mm² (يتحمل 26A).','إذا وضعت الاثنين على قاطع 16A واحد، فسيفصل بعد قليل!'],
  setup(add){const g=add('src1',160,60);g.kind='grid';const h=add('load',900,860);h.kind='heater';h.watt=3000;const a=add('load',1180,860);a.kind='ac';a.watt=2600;},
  check(board){const {out,ok}=R();
   const he=all(board,'load',c=>c.kind==='heater')[0],ac=all(board,'load',c=>c.kind==='ac')[0];
   ok(he&&ac&&all(board,'mcb1').length>=3,'كل القطع موجودة','المطلوب: 3 قواطع: رئيسي، وللسخان، وللمكيّف.');
   if(!he||!ac)return out;
   const S=sandbox(board);const why=h=>S.fault()||h;S.run(600);
   ok(S.get(he.id).st.on&&S.get(ac.id).st.on,'في السخان والمكيّف كهرباء',why('يوجد جهاز دون كهرباء.'));
   const brk=p=>p.map(e=>/^c:([^:]+):/.exec(e)).filter(Boolean).map(m=>S.get(m[1])).filter(c=>c&&c.type==='mcb1');
   const bh=brk(S.E.path(he.id+'.L')),ba=brk(S.E.path(ac.id+'.L'));
   ok(bh.length&&ba.length&&bh[0].id!==ba[0].id,'كل جهاز على قاطع مستقل',why('السخان والمكيّف على القاطع نفسه.'));
   const main=bh.find(c=>ba.some(x=>x.id===c.id));
   ok(main,'يوجد قاطع رئيسي فوق الاثنين',why('ضع قاطعًا رئيسيًا بين كهرباء الدولة وقواطع الأجهزة.'));
   ok(main&&main.rating>=25,'القاطع الرئيسي يتحمل المجموع (24.3A)',main?`الرئيسي ${main.rating}A أصغر من المجموع 24.3A: اجعله 25A.`:'');
   S.run(60000);ok(!S.ev.find(e=>e.k==='trip'),'يعملان دقيقة كاملة دون أن يفصل شيء',why('فصل قاطع: ابحث عن القاطع الصغير بالنسبة إلى تياره.'));
   common(S,ok,{pe:[[he.id,'السخان'],[ac.id,'المكيّف']]});return out;}},
];
window.PROJECTS=PROJECTS;window.PSANDBOX=sandbox;window.WIRE_REPORT=wireReport;
})();
