// بيبني محاكيات الـ Inverter من ملفات HTML الأصلية (صفحة وحدة لكل محاكي). الشرح بـ train/README.md
// SIMS_KEY=<hex> ACORN=<مسار acorn> node train/build.js <مجلد الملفات الأصلية> <النسخة> [اسم محاكي واحد]
//   الملفات الأصلية ما بتنرفع عـ GitHub أبداً: المستودع مفتوح للكل.
// فكّ ملف مشفّر:  SIMS_KEY=<hex> node train/build.js --open deye/t2.bin
// اللغة: gate.js وكل محاكي بيقروا simLang (يلّي اختارو الزبون بأول شاشة أو بالإعدادات)، وإلا لغة التلفون
// t2.bin = كامل (ومنو التجربة 24 ساعة من 28 كانون الأول 2026) | t1.bin = دروس وإعدادات | tt.bin = التجربة القديمة (الواجهة بس)، ما عاد مستعمل
const fs=require('fs'),C=require('crypto'),path=require('path'),K=Buffer.from(process.env.SIMS_KEY||'','hex'),[,,SRC,V='1',ONLY]=process.argv;
if(K.length!==32)throw Error('SIMS_KEY ناقص (app_secrets بـ Supabase)');
if(SRC==='--open'){const f=fs.readFileSync(path.join(__dirname,V)),d=C.createDecipheriv('aes-256-gcm',K,f.subarray(0,12));d.setAuthTag(f.subarray(-16));process.stdout.write(Buffer.concat([d.update(f.subarray(12,-16)),d.final()]));process.exit()}
const A=require(process.env.ACORN||'acorn'),J=JSON.stringify;
const seal=t=>{const iv=C.randomBytes(12),c=C.createCipheriv('aes-256-gcm',K,iv);return Buffer.concat([iv,c.update(t,'utf8'),c.final(),c.getAuthTag()])};
// كل نص بتلات لغات: [عربي، إنجليزي، فرنسي]
const RES=['تصل نتيجتك إلى أنور ليرى أين تخطئ','Your results reach Anwar, so he sees where you go wrong','Tes résultats arrivent à Anwar : il voit où tu te trompes'];
const PAR=[['التوصيل والبرمجة وترتيب التشغيل لـ3 ماركات','Wiring, programming and power-up order for 3 brands','Câblage, programmation et ordre de mise en marche pour 3 marques'],['15 مشروعاً: Single-phase وThree-phase وحالات معقّدة','15 projects: single phase, three phase and messy jobs to fix','15 projets : monophasé, triphasé et installations à corriger'],RES],
 BAT=[['High Voltage وLow Voltage: التوصيل والـBMS والبرمجة','High Voltage and Low Voltage: wiring, BMS and programming','High Voltage et Low Voltage : câblage, BMS et programmation'],['15 مشروع بطاريات من البداية حتى النهاية','15 battery projects from start to finish','15 projets de batteries, du début à la fin'],RES],
 AGR=[['3 أجهزة للمضخّات، لكلٍّ منها أزراره وبرامجه','3 pump inverters, each with its own keys and parameters','3 variateurs de pompage, chacun avec ses touches et ses paramètres'],['جميع الأعطال: ضغطة تُحدث العطل، وضغطة تُصلحه','Every fault: one tap breaks it, one tap fixes it','Tous les défauts : un appui pour la panne, un appui pour réparer'],['15 مشروعاً لدى المزارعين','15 farm projects','15 projets agricoles'],['بالعربية والفرنسية والإنجليزية','Arabic, French and English','Arabe, français et anglais']];
const DGL=[['16 تطبيق مراقبة: SOLARMAN وDeye Cloud وShinePhone وFsolar وSmartESS وFusionSolar وغيرها','16 monitoring apps: SOLARMAN, Deye Cloud, ShinePhone, Fsolar, SmartESS, FusionSolar and more','16 applis de suivi : SOLARMAN, Deye Cloud, ShinePhone, Fsolar, SmartESS, FusionSolar et d’autres'],['من بريد الزبون حتى تصير المحطة Online، خطوة خطوة','From the customer’s email to a plant that is Online, step by step','De l’e-mail du client à la centrale Online, étape par étape'],['لمبات كل Dongle: ماذا تعني، وأين العطل','Every dongle’s LEDs: what they mean and where the fault is','Les voyants de chaque dongle : ce qu’ils disent et où est la panne'],['5 مشاريع زبائن لكل تطبيق','5 customer projects for each app','5 projets clients pour chaque appli'],RES],
 DGT=[['التطبيقات الـ16 كلها: بريد الزبون، وتركيب الـDongle، ووصل الـWi-Fi، واللمبات، والأعطال، والمشاريع، مفتوحة لمدة 24 ساعة. لمحاكٍ واحد فقط، ولمرة واحدة.','All 16 apps: the customer’s email, fitting the dongle, Wi-Fi setup, LEDs, faults and projects, open for 24 hours. One simulator, one time only.','Les 16 applications : l’e-mail du client, le montage du dongle, le Wi-Fi, les voyants, les pannes et les projets, ouverts pendant 24 heures. Un seul simulateur, une seule fois.'],['أنت في التجربة الكاملة لمدة 24 ساعة. وبعدها تحتاج إلى مفتاح لتكمل في:','You are on the full 24-hour trial. After it, you need a key to keep using:','Tu es en essai complet de 24 heures. Ensuite, il te faut une clé pour continuer :']];
// tr = دروس التجربة (الواجهة والقراءة بس، بلا برمجة) | flt = دروس الأعطال (بالنسخة الكاملة بس)
// الدرجات: 2 كامل (t2.bin) | 1 دروس وإعدادات (t1.bin) | 3 تجربة 24 ساعة (tt.bin). بلا حساب ما بيفتح شي
const S={
 deye125:{id:'sim_deye',dir:'deye',n:'Deye 125 kW',tr:['main','batread','grid','setting'],flt:['fault']},
 deye5:{id:'sim_deye5',dir:'deye5',n:'Deye 5 kW',tr:['main','solar','gridr','batt','setup'],flt:['info','codes1','codes2']},
 deye16:{id:'sim_deye16',dir:'deye16',n:'Deye 12-18 kW',tr:['main', 'solar', 'gridr', 'batt', 'setup'],flt:['info', 'codes1', 'codes2']},
 deye3p:{id:'sim_deye3p',dir:'deye3p',n:'Deye 3 فاز',en:'Deye 3-phase simulator',fr:'Simulateur Deye triphasé',tr:['main', 'solar', 'invr', 'gridr', 'batt', 'setup'],flt:['ver', 'flog', 'codes1', 'codes2', 'codes3']},
 deye110:{id:'sim_deye110',dir:'deye110',n:'Deye On-Grid 110 kW',tr:['face','home','input','gridr','menu'],flt:['codes1','codes2','codes3']},
 growattog:{id:'sim_grog',dir:'growattog',n:'Growatt On-Grid MID',tr:['face','leds','ports','info'],flt:['w1','w2','w3','e1','e2','e3']},
 sofar:{id:'sim_sof',dir:'sofar',n:'Sofar HYD-T1',tr:['face','home','main','real','evt'],flt:['e1','e2','e3','e4']},
 solis:{id:'sim_sls',dir:'solis',n:'Solis S6',tr:['face', 'home', 'menu', 'plant', 'alarm'],flt:['e1', 'e2', 'e3', 'e4']},
 huawei:{id:'sim_hua',dir:'huawei',n:'Huawei SUN2000',tr:['face', 'conn', 'hmp', 'devm', 'alarm'],flt:['ledx', 'e1', 'e2', 'e3']},
 sungrow:{id:'sim_sgw',dir:'sungrow',n:'Sungrow SH-RT',tr:['face', 'conn', 'hmp', 'run', 'alarm'],flt:['ledx', 'e1', 'e2', 'e3']},
 goodwe:{id:'sim_gdw',dir:'goodwe',n:'GoodWe ES G2',tr:['face', 'conn', 'hmp', 'data', 'alarm'],flt:['ledx', 'e1', 'e2', 'e3']},
 sofarh:{id:'sim_sofh',dir:'sofarh',n:'Sofar المنزلي',en:'Sofar home inverter simulator',fr:'Simulateur onduleur Sofar maison',tr:['face', 'home', 'main', 'real', 'evt'],flt:['e1', 'e2', 'e3', 'e4']},
 felicity:{id:'sim_fel',dir:'felicity',n:'Felicity 5 kW',tr:['face','icons','rac','rbat','rload'],flt:['warn','flt1','flt2']},
 growatt:{id:'sim_gro',dir:'growatt',n:'Growatt 5 kW',tr:['face','icons','icons2','rv','rother'],flt:['warn','flt1','flt2']},
 voltronic:{id:'sim_vol',dir:'voltronic',n:'Voltronic 5 kW',tr:['face','leds','icons','icons2','rin','rbat','rmore'],flt:['warn','flt1','flt2']},
 must:{id:'sim_must',dir:'must',n:'MUST 5 kW',tr:['face','icons','icons2','read'],flt:['warn','flt1','flt2']},
 sumry:{id:'sim_sum',dir:'sumry',n:'Sumry 3 kW',tr:['face','leds','icons','icons2','rin','rbat'],flt:['warn','flt1','flt2']},
 parallel:{id:'sim_par',dir:'parallel',n:'ربط Parallel',en:'Parallel connection simulator',fr:'Simulateur de mise en parallèle',multi:1,tr:['pre','bat'],get:PAR},
 battery:{id:'sim_bat',dir:'battery',n:'البطاريات',en:'Battery simulator',fr:'Simulateur de batteries',multi:1,tr:['what','box','front'],get:BAT},
 agri:{id:'sim_agri',dir:'agri',n:'الإنفرترات الزراعية',en:'Solar pump inverter simulator',fr:'Simulateur de variateurs de pompage solaire',multi:1,tr:['face','leds','mon'],get:AGR},
 dongle:{id:'sim_dgl',dir:'dongle',n:'الـWi-Fi Dongle',en:'Wi-Fi dongle simulator',fr:'Simulateur de dongle Wi-Fi',dgl:1,get:DGL,tryT:DGT}};
const parse=js=>{const T={},go=b=>{for(const n of b){if(n.type=='VariableDeclaration')for(const d of n.declarations)if(d.id.name)T[d.id.name]??=[n,d];if(n.type=='FunctionDeclaration')T[n.id.name]??=[n,n];if(n.type=='BlockStatement')go(n.body)}};go(A.parse(js,{ecmaVersion:'latest'}).body);return T};
const edit=(js,E)=>{for(const[a,b,t]of E.sort((x,y)=>y[0]-x[0]))js=js.slice(0,a)+t+js.slice(b);return js};
const must=(js,a,b,min=1)=>{const n=typeof a=='string'?js.split(a).length-1:(js.match(a)||[]).length;if(n<min)throw Error('ما لقيت: '+a);return typeof a=='string'?js.split(a).join(b):js.replace(a,b)};
// قائمة الأعطال مقفولة: الاسم والصورة بس، بلا كود ولا شرح
// صفحات اللغات (artifacts بعد الترجمة): كل نص صار _t(رقم) من جدول _L. منعلّم الأرقام لنرجّع نكتبها كود
const MK=s=>s.replace(/\\u0001(\d+)\\u0001/g,'"+_t($1)+"').replace(/(?<![\\\w])""\+(_t\(\d+\))/g,'$1').replace(/(_t\(\d+\))\+""/g,'$1');
const ev=t=>new Function('_t','_f','LG','return '+t)(i=>'\u0001'+i+'\u0001',()=>{throw Error('_f')},0);
// كل ملف بياخد نصوصو بس: نصوص الدروس المقفولة ما بتطلع بالعينة
const prune=js=>{const T=parse(js);if(!T._L)return js;const n=T._L[1].init,L=JSON.parse(js.slice(n.start,n.end)),U=new Set([...js.matchAll(/_[tf]\((\d+)/g)].map(m=>+m[1]));return js.slice(0,n.start)+J(L.map(a=>a.map((x,i)=>U.has(i)?x:''))).replace(/<\//g,'<\\/')+js.slice(n.end)};
const LFX=L=>`const FX=(()=>{const L=${MK(J(L))},h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="'+['الأعطال','Faults','Défauts'][LG]+'"><div class="flh"><h2>'+['الأعطال <small>في النسخة الكاملة</small>','Faults <small>in the full version</small>','Défauts <small>dans la version complète</small>'][LG]+'</h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();`;
function device(js,c,tier){
 js=js.replace(/LESSONS\.find\(l=>l\.id==id\)\.name/g,'(LESSONS.find(l=>l.id==id)||{name:id}).name');
 js=must(js,/window\.DEMO(?=(\)return (void )?noSave|&&!V\.free|&&V\.ro))/g,'window.NOSAVE');
 let T=parse(js);const el=a=>T[a][1].init.elements,id=e=>e.properties.find(p=>p.key.name=='id').value.value,nm=e=>{const v=e.properties.find(p=>p.key.name=='name').value;return ev(js0.slice(v.start,v.end))},js0=js,g=e=>e.properties.find(p=>p.key.name=='g')?.value.value;
 const all=el('LESSONS'),pj=el('PROJECTS'),val=n=>ev(js0.slice(T[n][1].init.start,T[n][1].init.end));
 for(const x of[...c.tr,...c.flt])if(!all.some(e=>id(e)==x))throw Error(c.dir+': ما في درس '+x);
 const FXL=val('FXL'),FXD=val('FXD');c.info={les:all.length,flt:FXD.list.length};
 const a=all.length,f=FXD.list.length;c.get=[[`${a} درساً في جميع إعدادات الجهاز`,`${a} lessons on every setting of the inverter`,`${a} leçons sur tous les réglages de l'onduleur`],[`${f} عطلاً: ضغطة تُحدث العطل، وضغطة تُصلحه`,`${f} faults: one tap breaks it, one tap fixes it`,`${f} défauts : un appui pour la panne, un appui pour réparer`],['5 مشاريع زبائن تبرمجها بنفسك','5 customer projects you program yourself','5 projets clients à programmer toi-même'],RES];
 const E=[[T.pay[0].start,T.pay[0].end,`function pay(why){home();GATE.lock(why||(nDone()==LESSONS.length?'end':'lesson'))}`]];
 if(tier==2)return edit(js,E);
 const keep=all.filter(e=>tier==1?!c.flt.includes(id(e)):c.tr.includes(id(e))),rest=all.filter(e=>!keep.includes(e)),seg=g(all[0])!==undefined;
 const put=(n,t)=>E.push([T[n][1].init.start,T[n][1].init.end,t]);
 put('LESSONS','['+keep.map(e=>js.slice(e.start,e.end)).join(',\n')+']');put('PROJECTS','[]');
 put('FXL','{}');put('FXD','{}');E.push([T.FX[0].start,T.FX[0].end,LFX(FXD.list.map(([i])=>[i,FXL[i][0],FXL[i][1]]))]);
 if(tier==3){put('SHD','{}');put('SHT','{}');if(T.BLIB)put('BLIB','null')}
 const K=JSON.parse(js.slice(T._L[1].init.start,T._L[1].init.end))[0],tg=K.indexOf('عينة مجانية');if(tg<0)throw Error('عينة مجانية');
 js=edit(js,E);js=must(js,`_t(${tg})`,'GATE.tag');
 const D={total:all.length,pr:pj.map(nm),more:seg?rest.map(e=>[g(e),nm(e)]):Object.fromEntries(rest.map(e=>[id(e),nm(e)])),pitch:'',get:[]};
 const at=parse(js)._AR[0].end;return js.slice(0,at)+`;window.DEMO=${MK(J(D))};window.NOSAVE=${tier==3?1:0};\n`+js.slice(at)}
function multi(js,c,tier,k){
 if(k=='agri'){js=must(js,'<button class="bc" data-b="${b.k}">${unit(b.k)}','<button class="bc" data-b="${b.k}"><img src="d-${b.k}.webp" alt="" width="200" height="200" style="width:100%;height:auto;border-radius:14px;display:block">');
  js=must(js,'app.innerHTML=`<h1 id="ttl">','app.innerHTML=`<a class="bk2" href="../../app/#tools" data-raw>${GATE.back}</a><h1 id="ttl">');
  js=must(js,'lang();pick();\n','lang();const b0=location.hash.slice(1);if(BR[b0]){use(b0);go(home)}else pick();\n');
  js=must(js,'window.T_={',"if(GATE.name&&!ST.name){ST.name=GATE.name.slice(0,40);save()}window.SIMSTAT=()=>{const k0=B?.k,r={lessons:0,total:0,projects:0,mistakes:0,data:{text:''}};for(const b of Object.values(BR)){use(b.k);const e=Object.values(D.err||{}).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0);r.total+=LS.length;r.lessons+=nDone();r.projects+=pDone();r.mistakes+=e;if(nDone()||pDone()||e)r.data.text+=reportText()+'\\n\\n'}k0&&use(k0);r.data.text=r.data.text.slice(0,6000);return r};window.T_={")}
 else js=must(js,'window.T_={',"if(GATE.name&&!D.name){D.name=GATE.name.slice(0,40);save()}window.SIMSTAT=()=>{const r={lessons:0,total:0,projects:0,mistakes:0,data:{text:''}};for(const b of Object.keys(BR)){let L;try{L=les(b)}catch{continue}const e=Object.values(B(b).err||{}).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0);r.total+=L.length;r.lessons+=nD(b);r.projects+=pD(b);r.mistakes+=e;if(nD(b)||pD(b)||e)r.data.text+=_AR(()=>repText(b))+'\\n\\n'}r.data.text=r.data.text.slice(0,6000);return r};window.T_={");
 if(tier==2)return js;
 // دروس وإعدادات: المشاريع (والأعطال بالزراعي) مقفولة
 js=must(js,/function project\((b,i|i)\)\{/,m=>m+"if(1){"+(k=='agri'?'home()':'brand(b)')+";return GATE.lock('project')}");
 js=must(js,/pOpen=(\(b,i\)|i)=>/,m=>m+'true||');
 if(k=='agri'){js=must(js,'LS=lessonsOf(B)','LS=lessonsOf(B).filter(l=>!l.lk&&l.g!=5),LKD=lessonsOf(B).filter(l=>l.lk||l.g==5)');js=must(js,'mo=[]/*LKD*/','mo=LKD.filter(l=>l.g==g)');js=must(js,'LKN=0/*LKN*/','LKN=LKD.length');
  js=must(js,"on('[data-l]',b=>go(learn,+b.dataset.l))",`on('[data-lk]',()=>GATE.lock('${tier==1?'fault':'lesson'}'));on('[data-l]',b=>go(learn,+b.dataset.l))`);js=must(js,"on('[data-fx]',b=>tog(F.find(x=>x[0]==b.dataset.fx)))","on('[data-fx]',()=>GATE.lock('fault'))")}
 if(tier==3)js=trialMulti(js,c,k);
 return js}
// التجربة بالمحاكيات المتعدّدة: دروس الواجهة بس. الباقي بيبقى منو الاسم (مقفول)، ونصوصو ما بتطلع بالملف
function trialMulti(js,c,k){
 const E=[],pn=p=>p.key.name||p.key.value,walk=n=>{if(!n||typeof n.type!='string')return;
  if(n.type=='ObjectExpression'){const P=Object.fromEntries(n.properties.filter(p=>p.key).map(p=>[pn(p),p]));
   if(P.id&&P.name&&P.n&&P.q&&P.id.value.type=='Literal'){if(!c.tr.includes(P.id.value.value))E.push([n.start,n.end,`{id:${js.slice(P.id.value.start,P.id.value.end)},name:${js.slice(P.name.value.start,P.name.value.end)}${P.g?',g:'+js.slice(P.g.value.start,P.g.value.end):''},lk:1,n:[],q:[]}`]);return}}
  for(const x in n){if(x=='type'||x=='start'||x=='end')continue;const v=n[x];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type=='string')walk(v)}};
 walk(A.parse(js,{ecmaVersion:'latest'}));if(E.length<6)throw Error(k+': ما لقيت الدروس');js=edit(js,E);
 if(k=='agri'){js=must(js,'function saveVal(){',"function saveVal(){if(1){V.L=2;V.v=null;draw();return GATE.lock('save')}");}
 else{js=must(js,'les=b=>LL[b]??=LS(b)','lkd=b=>LS(b).filter(l=>l.lk),les=b=>LL[b]??=LS(b).filter(l=>!l.lk)');
  js=must(js,'const lk=[]/*LKD*/','const lk=lkd(b)');
  js=must(js,/\$\('#fr'\)\.onclick=\(\)=>go\(play,b[^)]*\)/,"on('[data-lk]',()=>GATE.lock('lesson'));$('#fr').onclick=()=>GATE.lock('lesson')");}
 return js}
// محاكي الـDongle: كل الكود جوّا (()=>{…})(). منحطّ الدرجة بـ TIER، ومنمحي المحتوى يلّي برّا الدرجة (مش بس منقفلو)
function dongle(js,c,tier){
 const all=A.parse(js,{ecmaVersion:'latest'}).body.filter(n=>n.expression?.callee?.body?.type=='BlockStatement').map(n=>n.expression.callee.body).sort((a,b)=>(b.end-b.start)-(a.end-a.start)),body=()=>A.parse(js,{ecmaVersion:'latest'}).body.filter(n=>n.expression?.callee?.body?.type=='BlockStatement').map(n=>n.expression.callee.body).sort((a,b)=>(b.end-b.start)-(a.end-a.start))[0].body;
 if(!all.length)throw Error('dongle: IIFE');
 js=must(js,'window.T_={',"if(window.GATE?.name&&!D.name){D.name=GATE.name.slice(0,40);save()}window.SIMSTAT=()=>{const r={lessons:0,total:0,projects:0,mistakes:0,data:{text:''}},l0=LG;for(const b of KS){const e=Object.values(B(b).err||{}).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0);r.total+=les(b).length;r.lessons+=nD(b);r.projects+=pD(b);r.mistakes+=e;if(nD(b)>1||pD(b)||e){LG=0;try{r.data.text+=repText(b)+'\\n\\n'}finally{LG=l0}}}r.data.text=r.data.text.slice(0,6000);return r};window.T_={");
 if(tier==2)return js;
 js=must(js,'const TIER=2/*TIER*/;',`const TIER=${tier};`);
 const decl=()=>{const T={};for(const n of body())if(n.type=='VariableDeclaration')for(const d of n.declarations)T[d.id.name]=[n,d];return T},pn=p=>p.key.name??p.key.value,E=[];let T=decl();
 const blank=(n,t)=>{if(!T[n])throw Error('dongle: '+n);E.push([T[n][1].init.start,T[n][1].init.end,t])},props=(o,keep)=>{const k=o.properties.filter(p=>p.type=='SpreadElement'||keep(pn(p)));E.push([o.start,o.end,'{'+k.map(p=>js.slice(p.start,p.end)).join(',\n')+'}'])};
 const pj=T.PJ[1].init.body;E.push([pj.start,pj.end,'['+pj.elements.map(e=>'{'+e.properties.filter(p=>['id','name'].includes(pn(p))).map(p=>js.slice(p.start,p.end)).join(',')+'}').join(',')+']']);
 blank('GOAL','[]');blank('FLT_','()=>[]');
 const M=T.Q[1].init.body.body.flatMap(n=>n.declarations||[]).find(d=>d.id.name=='M').init;
 if(tier==1){props(M,k=>k!='flt');for(const p of T.QX[1].init.properties)if(p.value.properties.some(q=>pn(q)=='flt'))props(p.value,k=>k!='flt')}
 else{props(M,k=>k=='mail'||k=='dev');for(const n of['LEDS_','LSY'])blank(n,'()=>[]');for(const n of['LX','QX','FL','SMN','WEB','RS2'])blank(n,'{}');for(const n of['vol','NET'])blank(n,'()=>({})');props(T.FLD[1].init,k=>k[0]=='g'&&k!='gcd');props(T.HW[1].init,k=>k!='rst');
  for(const n of body()){const x=n.expression,l=x?.type=='AssignmentExpression'&&x.left.type=='MemberExpression'&&x.left.object.name;if(l&&['A','FL','TK'].includes(l))E.push([n.start,n.end,''])}}
 js=edit(js,E);
 // يلّي ما بقى إلو استعمال بيطلع من الملف
 for(let go=1;go;){go=0;const X=[],cnt=new Map();for(const m of js.matchAll(/[A-Za-z_$][\w$]*/g))cnt.set(m[0],(cnt.get(m[0])||0)+1);
  for(const n of body()){if(n.type=='FunctionDeclaration'&&cnt.get(n.id.name)==1)X.push([n.start,n.end,'']);
   if(n.type=='VariableDeclaration'&&n.kind=='const'){const k=n.declarations.filter(d=>!d.id.name||cnt.get(d.id.name)>1);if(k.length<n.declarations.length)X.push([n.start,n.end,k.length?'const '+k.map(d=>js.slice(d.start,d.end)).join(',')+';':''])}}
  if(X.length){js=edit(js,X);go=1}}
 T=decl();const d=T.DIC[1].init,O=JSON.parse(js.slice(d.start,d.end)),rest=js.slice(0,d.start)+js.slice(d.end);
 js=js.slice(0,d.start)+J(Object.fromEntries(Object.entries(O).filter(([k])=>rest.includes(k))))+js.slice(d.end);
 return js}
// صور الـDongles والبطاقات مش محتوى مدفوع: ملفات webp جنب الصفحة
function dongleHead(h,hd,o){const w=(n,b)=>{fs.writeFileSync(path.join(o,n),Buffer.from(b,'base64'));return n};
 hd=hd.replace(/(\.im-([a-z]+)|\.hero::before)\{background-image:url\(data:image\/webp;base64,([^)]+)\)/g,(m,s,n,b)=>`${s}{background-image:url(${w('c-'+(n||'hero')+'.webp',b)})`);
 const body=h.slice(h.indexOf('<body>')+6,h.indexOf('<main')).replace(/id="g-([a-z0-9]+)"([^>]*?)href="data:image\/webp;base64,([^"]+)"/g,(m,n,x,b)=>`id="g-${n}"${x}href="${w('d-'+n+'.webp',b)}"`);
 if(/data:image/.test(hd+body))throw Error('dongle: صورة ما طلعت لملف');return[hd,body]}
// الفصحى: train/fusha.bin مشفّر: [قديم,جديد] = السلسلة كلها، [قديم,جديد,'s'] = جزء جوّا سلسلة.
// بيبدّل بس النص جوّا السلاسل والـ template والـ regex (مش التعليقات ولا الكود)، ومفاتيح الترجمة (اللاتيني والأرقام = #) كمان.
const TK=/[A-Za-z0-9]+(?:[.,:\/_-][A-Za-z0-9]+)*%?/g,nrm=x=>x.trim().replace(TK,'#');
const FU=fs.existsSync(path.join(__dirname,'fusha.bin'))?(f=>{const d=C.createDecipheriv('aes-256-gcm',K,f.subarray(0,12));d.setAuthTag(f.subarray(-16));return JSON.parse(Buffer.concat([d.update(f.subarray(12,-16)),d.final()]))})(fs.readFileSync(path.join(__dirname,'fusha.bin'))):{};
// fusha.bin: {"اسم المحاكي":[...], "*":[...لكل المحاكيات]}. كل محاكي لائحتو لحالو، لحتى ما يتغيّر محاكي ما انجرّب.
function fusha(src,k){const P=[...(FU['*']||[]),...(FU[k]||[])];if(!P.length)return src;const ed=[];
 const FW=new Map(),FS=[];for(const[a,b,f]of P){const add=(x,y)=>f=='s'?FS.push([x,y]):FW.set(x,y);add(a,b);if(nrm(a)!=a)add(nrm(a),nrm(b))}FS.sort((x,y)=>y[0].length-x[0].length);
 const seg=(s,e,raw,whole)=>{if(FW.has(raw)){if(FW.get(raw)!=raw)ed.push([s,e,FW.get(raw)]);return true}if(whole)return false;let t=raw;for(const[a,b]of FS)if(t.includes(a))t=t.split(a).join(b);if(t!=raw)ed.push([s,e,t]);return false};
 const walk=n=>{if(!n||typeof n.type!='string')return;
  if(n.type=='TemplateLiteral'&&seg(n.start+1,n.end-1,src.slice(n.start+1,n.end-1),true))return;
  if(n.type=='TemplateElement')return void seg(n.start,n.end,src.slice(n.start,n.end));
  if(n.type=='Literal'&&typeof n.value=='string')return void seg(n.start+1,n.end-1,src.slice(n.start+1,n.end-1));
  if(n.type=='Literal'&&n.regex)return void seg(n.start,n.end,n.raw);
  for(const k in n){if(k=='type'||k=='start'||k=='end')continue;const v=n[k];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type=='string')walk(v)}};
 walk(A.parse(src,{ecmaVersion:'latest'}));ed.sort((x,y)=>y[0]-x[0]);
 for(let i=1;i<ed.length;i++)if(ed[i][1]>ed[i-1][0])throw Error('fusha: تداخل');
 for(const[s,e,t]of ed)src=src.slice(0,s)+t+src.slice(e);A.parse(src,{ecmaVersion:'latest'});return src}
// المصدر يلّي فيه <meta name="mea" content="fusha"> صار بالفصحى وبالتلات لغات: ما منلمسو
for(const[k,c]of Object.entries(S)){if(ONLY&&ONLY!=k)continue;
 const h=fs.readFileSync(path.join(SRC,k+'.html'),'utf8'),j0=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n;\n'),js=/name="mea" content="fusha"/.test(h)?j0:fusha(j0,k),o=path.join(__dirname,c.dir);
 fs.mkdirSync(o,{recursive:true});const mk=t=>prune(c.dgl?dongle(js,c,t):c.multi?multi(js,c,t,k):device(js,c,t)),t2=mk(2),t1=mk(1),tt=mk(3);
 for(const x of[t1,t2,tt])A.parse(x,{ecmaVersion:'latest'});
 fs.writeFileSync(path.join(o,'t2.bin'),seal(t2));fs.writeFileSync(path.join(o,'t1.bin'),seal(t1));fs.writeFileSync(path.join(o,'tt.bin'),seal(tt));
 fs.rmSync(path.join(o,'t0.js'),{force:true});
 let hd=h.match(/<head>([\s\S]*?)<\/head>/)?.[1]||h.slice(0,h.indexOf('<body>')).replace(/^[\s\S]*?<head>/,'');
 hd=hd.replace(/<title>[\s\S]*?<\/title>/,`<title>محاكي ${c.n} | MrElectroAI</title><link rel="icon" href="icon.webp">`);
 let bd='';if(c.dgl)[hd,bd]=dongleHead(h,hd,o);
 const IMG=path.join(__dirname,'img');fs.mkdirSync(IMG,{recursive:true});hd=hd.replace(/\.im-([a-z0-9_]+)\{background-image:url\(data:image\/webp;base64,([^)]+)\)/g,(m,n,b)=>{if(n.startsWith('i_'))return `.im-${n}{background-image:url(../${S[n.slice(2)].dir}/icon.webp)`;fs.writeFileSync(path.join(IMG,n+'.webp'),Buffer.from(b,'base64'));return `.im-${n}{background-image:url(../img/${n}.webp)`});
 if(!/viewport/.test(hd))throw Error(k+' viewport');
 const W={id:c.id,dir:c.dir,name:['محاكي '+c.n,c.en||c.n+' simulator',c.fr||'Simulateur '+c.n],get:c.get,...(c.tryT?{tryT:c.tryT}:{}),v:V};
 fs.writeFileSync(path.join(o,'index.html'),`<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head>${hd}</head><body>${bd}<main id="app"></main><div id="toast" role="status"></div><div id="pop"></div><script>window.SIMC=${J(W)}</script><script src="../../app/path.js?v=${V}"></script><script src="../../app/acc.js?v=${V}"></script><script src="../gate.js?v=${V}"></script></body></html>\n`);
 console.log(k,'tt',tt.length,'t1',t1.length,'t2',t2.length,c.info||'')}
