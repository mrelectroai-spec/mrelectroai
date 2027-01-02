// مسار التعلّم: الكتاب ← كورس الأسئلة ← التقرير ← المشاريع
// بيقرا تقدّم الكورسات من التلفون (نفس localStorage تبع الكورسات) وبيقرّر إيمتى تنفتح المشاريع.
'use strict';
(function(){
const C={
 course:{tool:'book',q:180,price:'10$',key:'electro-course-v1',book:'الكهرباء بالمختصر المفيد',title:'دورة الكهرباء',icon:'⚡',url:'course/',proj:'panel/',projN:3,total:18},
 classic:{tool:'book2',q:250,price:'',key:'classic-course-v1',book:'Classic Control بالمختصر المفيد',title:'دورة Classic Control',icon:'🎛️',url:'classic/',proj:'panel/',projN:5,total:25},
 solar:{tool:'book3',q:320,price:'',key:'solar-course-v1',book:'الطاقة الشمسية بالمختصر المفيد',title:'دورة الطاقة الشمسية',icon:'☀️',url:'solar/',proj:'sim/#projects',projN:6,total:32},
 knx:{tool:'book4',q:220,price:'29$',key:'knx-course-v1',book:'Home Automation و KNX بالمختصر المفيد',title:'دورة KNX',icon:'🏠',url:'knx/',proj:'knx/lab/',projN:5,total:22}};
const MAX_MISTAKES=15; // تُفتح المشاريع عند إنهاء الدورة بـ15 خطأً أو أقل
const CERT_MAX=5; // الشهادة من أنور: 5 أخطاء أو أقل
const get=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
const set=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
// وضع الأستاذ بلا حساب المدير ما بيمشي
try{if(localStorage.getItem('meaTeacher')==='1'&&!localStorage.getItem('meaAdm')){localStorage.removeItem('meaTeacher');localStorage.removeItem('meaTeacherOk');}}catch(e){}
function status(id){const c=C[id];let S=null;try{S=JSON.parse(get(c.key)||'null');}catch(e){}
 const read=get('meaRead_'+id)==='1';
 const rules=S&&S.rules?S.rules:{};let mistakes=0,answers=0,passed=0;const per=[];
 for(const n in rules){const r=rules[n]||{};mistakes+=r.mistakes||0;answers+=r.answers||0;if(r.passed)passed++;per.push({n:+n,m:r.mistakes||0,a:r.answers||0,p:!!r.passed,missed:r.missed||{}});}
 const finished=!!(S&&S.finishedAt);
 const total=c.total;
 const excellent=finished&&mistakes<=MAX_MISTAKES,cert=finished&&mistakes<=CERT_MAX;
 const teacher=get('meaTeacher')==='1';
 // أضعف القواعد: اللي فيها أكتر غلطات (2 أو أكتر، أو أكتر من 20% من أجوبتها)
 const weak=per.filter(r=>r.m>=2||(r.a&&r.m/r.a>0.2)).sort((a,b)=>b.m-a.m);
 // مرة بينفتحو المشاريع، بيضلّو مفتوحين حتى لو عاد الكورس من الأول
 if(excellent)set('meaUnl_'+id,'1');const unl=excellent||get('meaUnl_'+id)==='1';
 return {id,c,cert,read,started:!!S,passed,total,mistakes,answers,finished,excellent,unlocked:(unl&&owned(id))||teacher,owned:owned(id),teacher,weak,per,current:S?S.current:1};}
// الكتاب مشتري؟ (مفتاح الكتاب انحط عهالتلفون، أو وضع الأستاذ)
function okVal(v){return v==='1'||(!!v&&v.slice(0,6)==='until:'&&v.slice(6)>=new Date().toISOString().slice(0,10));}
function owned(id){if(okVal(get('meaBook_'+id))||get('meaTeacher')==='1')return true;
 // اللي بلّشوا الكورس قبل القفل بيضل مفتوحلن
 try{const S=JSON.parse(get(C[id].key)||'null');if(S&&S.startedAt&&S.startedAt<Date.parse('2026-11-13T00:00:00+02:00')){set('meaBook_'+id,'1');return true;}}catch(e){}return false;}
const SB='https://utjpvjnhffapbwpbkkuc.supabase.co',SK='sb_publishable_wSY0Oa0SmW_Ipgaerw-zCA_CM_PZQvK';
// بصمة الجهاز = بصمة التلفون + رقم عشوائي خاص بهالتثبيت (المفتاح ما بيشتغل إلا عتلفون واحد)
function devId(){let d=get('meaDevId');if(!d){d=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');set('meaDevId',d);}return d;}
// اللابتوب إلو خانتو لحالو بالمفتاح (إذا أنور سمح): منعلّم كودو بـ :pc
const PC=(()=>{const u=navigator.userAgent;return /Windows NT|CrOS|Macintosh|X11/.test(u)&&!/Android|iPhone|iPad|Mobile/.test(u)&&!(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)&&!(/X11/.test(u)&&!/CrOS/.test(u)&&matchMedia('(pointer:coarse)').matches);})();
// آيفون بالمتصفّح: المفتاح والتجربة بيشتغلو بس من الأيقونة يلّي عالشاشة الرئيسية، لأن سفاري والأيقونة كل واحد إلو حفظ لحالو. يلّي مفعّل من قبل بيضل شغّال
const IOSWEB=(()=>{const u=navigator.userAgent;return(/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))&&!(navigator.standalone||matchMedia('(display-mode: standalone)').matches)&&!/MrElectroAIApp/.test(u);})();
const IOSMSG='المفتاح يعمل من الأيقونة على الشاشة الرئيسية، لا من المتصفّح. أضف التطبيق إلى الشاشة الرئيسية، وافتحه منها، ثم أدخل المفتاح.';
async function fp(){const s=[navigator.language,screen.width+'x'+screen.height,new Date().getTimezoneOffset(),navigator.hardwareConcurrency||0].join('|');
 const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)+':'+devId()+(PC?':pc':'');}
async function verify(code,tool){const res=await fetch(SB+'/rest/v1/rpc/verify_license',{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_device:await fp(),p_tool:tool})});return res.json();}
function keep(id,code,r){set('meaBook_'+id,r.expires?'until:'+r.expires:'1');set('meaKey_'+id,code);set('meaPdf_'+id,r.pdf?'1':'0');set('meaChk_'+id,String(Date.now()));}
function drop(id){['meaBook_','meaKey_','meaPdf_','meaChk_'].forEach(k=>{try{localStorage.removeItem(k+id);}catch(e){}});}
const clean=c=>String(c||'').trim().toUpperCase().replace(/\s+/g,'');
// تفعيل مفتاح كتاب: بيرجّع {ok,msg}
async function unlock(id,code){if(IOSWEB)return{ok:false,ios:true,msg:IOSMSG};code=clean(code);if(code.length<8)return{ok:false,msg:'اكتب المفتاح كاملاً.'};
 let r;try{r=await verify(code,C[id].tool);}
 catch(e){return{ok:false,msg:'تعذّر التحقق. تأكد من اتصال الإنترنت وحاول مرة أخرى.'};}
 if(r&&r.ok){keep(id,code,r);acc(code);return{ok:true,name:r.name,expires:r.expires,pdf:!!r.pdf};}return{ok:false,msg:(r&&r.msg)||'المفتاح غير صحيح.'};}
// مفتاح واحد بيفتح كل الكتب يلي فيه: بيرجّع {ok,books:[ids],name,msg}
const SIMS={sim_deye:{t:'محاكي Deye 125 kW',u:'train/deye/'},sim_deye5:{t:'محاكي Deye 5 kW',u:'train/deye5/'},sim_deye16:{t:'محاكي Deye 12-18 kW',u:'train/deye16/'},sim_deye3p:{t:'محاكي Deye 3 فاز',u:'train/deye3p/'},sim_deye110:{t:'محاكي Deye On-Grid 110 kW',u:'train/deye110/'},sim_fel:{t:'محاكي Felicity',u:'train/felicity/'},sim_gro:{t:'محاكي Growatt',u:'train/growatt/'},sim_grog:{t:'محاكي Growatt On-Grid MID',u:'train/growattog/'},sim_sof:{t:'محاكي Sofar HYD-T1',u:'train/sofar/'},sim_sofh:{t:'محاكي Sofar المنزلي',u:'train/sofarh/'},sim_gdw:{t:'محاكي GoodWe ES G2',u:'train/goodwe/'},sim_sgw:{t:'محاكي Sungrow SH-RT',u:'train/sungrow/'},sim_hua:{t:'محاكي Huawei SUN2000',u:'train/huawei/'},sim_sls:{t:'محاكي Solis S6',u:'train/solis/'},sim_vol:{t:'محاكي Voltronic',u:'train/voltronic/'},sim_must:{t:'محاكي MUST',u:'train/must/'},sim_sum:{t:'محاكي Sumry SP-3200',u:'train/sumry/'},sim_par:{t:'محاكي ربط Parallel',u:'train/parallel/'},sim_bat:{t:'محاكي البطاريات',u:'train/battery/'},sim_agri:{t:'محاكي الإنفرترات الزراعية',u:'train/agri/'},sim_dgl:{t:'محاكي الـWi-Fi Dongle',u:'train/dongle/'}};
// الموديلات يلّي بينطبق عليها كل محاكي: [السلسلة، الموديلات، 1 = بينباع كمان بأسماء تانية]. نفس دليل الشركة، وراجعها أنور
const MODELS={sim_deye:['Deye SG02HP3',['SUN-100K GM8','SUN-100K GM10','SUN-125K GM10']],sim_deye5:['Deye SG05LP1',['SUN-3.6K','SUN-5K','SUN-6K','SUN-7K','SUN-7.6K','SUN-8K','SUN-10K']],sim_deye16:["Deye SG01LP1", ["SUN-12K", "SUN-14K", "SUN-16K", "SUN-18K"]],sim_deye3p:["Deye SG05LP3", ["SUN-3K", "SUN-4K", "SUN-5K", "SUN-6K", "SUN-8K", "SUN-10K", "SUN-12K"]],sim_deye110:['Deye G03',['SUN-70K','SUN-75K','SUN-80K','SUN-90K','SUN-100K','SUN-110K']],
 sim_fel:['Felicity IVEM',['IVEM3024','IVEM5048']],sim_gro:['Growatt SPF ES',['SPF 3500 ES','SPF 5000 ES']],sim_grog:['Growatt MID KTL3-X',['MID 10KTL3-X','MID 12KTL3-X','MID 15KTL3-X','MID 17KTL3-X','MID 20KTL3-X','MID 22KTL3-X','MID 25KTL3-X']],sim_sls:["Solis S6-EH1P", ["6K-L-PLUS", "8K-L-PLUS", "9.9K03", "12K03", "14K03", "16K03"]],sim_hua:["Huawei SUN2000", ["SUN2000-2KTL-L1", "SUN2000-3KTL-L1", "SUN2000-3.68KTL-L1", "SUN2000-4KTL-L1", "SUN2000-4.6KTL-L1", "SUN2000-5KTL-L1", "SUN2000-6KTL-L1"]],sim_sgw:["Sungrow SH-RT", ["SH5.0RT", "SH6.0RT", "SH8.0RT", "SH10RT"]],sim_gdw:["GoodWe ES G2", ["GW3000-ES-20", "GW3600-ES-20", "GW5000-ES-20", "GW6000-ES-20"]],sim_sofh:["Sofar LS1", ["HYD-5K-LS1-PRO", "HYD-6K-LS1-PRO", "HYD-8K-LS1-PRO", "HYD-10K-LS1", "HYD-12K-LS1"]],sim_sof:['Sofar HYD-T1',['HYD-40K-T1','HYD-49.9K-T1-A','HYD-50K-T1','HYD-60K-T1']],sim_vol:['Voltronic Axpert VM III',['1500-24','3000-24','5000-48'],1],sim_must:['MUST PH1800 PRO',['PH18-3024 PRO','PH18-5248 PRO']],sim_sum:['Sumry SP',['SP-2200','SP-3200','SP-4200','SP-7000']]};
const POST=(u,b)=>fetch(SB+u,{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());
async function simGet(id,code,head){return POST('/functions/v1/mea-sim',{v:2,code,device:await fp(),sim:id,head:!!head});}
// التجربة صارت بحساب: MEAACC.trial بـ app/acc.js
const acc=c=>{try{window.MEAACC&&window.MEAACC.addKey(c);}catch(e){}};
// طلب مفتاح محاكي: إشعار لأنور ومحفوظ بالسلة عندو
async function askKey(id,name,phone,inapp){return POST('/rest/v1/rpc/buy_request',{p_name:name,p_phone:phone,p_vid:get('mea_vid')||'',p_book:id+(inapp?':ask':':key')});}
async function simReport(id,code,d){return POST('/rest/v1/rpc/sim_report',{p_code:code,p_device:await fp(),p_sim:id,p_lessons:d.lessons,p_total:d.total,p_projects:d.projects,p_mistakes:d.mistakes,p_data:d.data});}
// المفتاح ممكن يكون لكتب أو لمحاكيات الإنفرترات أو للتنين
async function activateAll(code){if(IOSWEB)return{ok:false,ios:true,msg:IOSMSG};const r=await activateBooks(code);code=clean(code);const sims=[];let tools=false;
 // مفتاح «كل الأدوات» (tools/lock.js بيقرا meaBook_tools)
 if(r.ok?r.tools.split(',').includes('all'):/لا يشمل/.test(r.msg||'')){try{const x=await verify(code,'all');if(x&&x.ok){keep('tools',code,x);tools=true;r.name=r.name||x.name;}else if(x&&x.other_device)r.msg=x.msg;}catch(e){}}
 if(r.ok?/sim_/.test(r.tools):/لا يشمل/.test(r.msg||'')){
  // sim_x كامل، sim_x_l دروس وإعدادات، sim_all باكيج الأجهزة (بلا الزراعي)
  const has=id=>!r.ok||r.tools.split(',').some(t=>t===id||t===id+'_l'||(t==='sim_all'&&id!=='sim_agri'&&id!=='sim_dgl'));
  const got=await Promise.all(Object.keys(SIMS).filter(has).map(async id=>{try{const x=await simGet(id,code,true);if(x&&x.ok){set('meaKey_'+id,x.code);r.name=r.name||x.name;return id;}if(x&&x.other_device)r.msg=x.msg;}catch(e){}}));
  sims.push(...got.filter(Boolean));}
 if(!r.ok&&!sims.length&&!tools)return r;acc(code);
 const names=(r.books||[]).map(id=>C[id].book).concat(sims.length>=9?['باكيج المحاكيات ('+sims.length+')']:sims.map(id=>SIMS[id].t)).concat(tools?['كل الأدوات']:[]);
 return{ok:true,books:r.books||[],sims,tools,names,name:r.name};}
async function activateBooks(code){code=clean(code);if(code.length<8)return{ok:false,msg:'اكتب المفتاح كاملاً.'};
 const ids=Object.keys(C);let first;try{first=await verify(code,C[ids[0]].tool);}catch(e){return{ok:false,msg:'تعذّر التحقق. تأكد من اتصال الإنترنت وحاول مرة أخرى.'};}
 const got=[];let r0=first;
 if(first&&first.ok){keep(ids[0],code,first);got.push(ids[0]);}
 const tl=String((first&&first.tools)||'').replace(/\s/g,'').split(',');
 for(const id of ids.slice(1)){if(first&&first.ok&&!tl.includes(C[id].tool))continue;
  try{const r=await verify(code,C[id].tool);if(r&&r.ok){keep(id,code,r);got.push(id);r0=r;}else if(!(first&&first.ok))r0=r;}catch(e){}}
 if(!got.length)return{ok:false,msg:(r0&&r0.msg)||(first&&first.msg)||'المفتاح غير صحيح.'};
 return{ok:true,books:got,tools:String((r0&&r0.tools)||(first&&first.tools)||'').replace(/\s/g,''),name:(r0&&r0.name)||(first&&first.name)};}
// كل يوم منتأكد إنو المفتاح بعدو شغّال عهالتلفون. إذا أنور وقّفو أو انفتح عتلفون تاني، بيتسكّر الكتاب.
async function recheck(force){const out=[];for(const id of Object.keys(C).concat('tools')){const code=get('meaKey_'+id);if(!code)continue;
  const last=+get('meaChk_'+id)||0;if(!force&&Date.now()-last<20*3600e3)continue;
  try{const r=await verify(code,C[id]?C[id].tool:'all');if(r&&r.ok)keep(id,code,r);else if(r&&r.revoked){drop(id);out.push({id,msg:r.msg});}}catch(e){}}
 return out;}
function hasPdf(id){return okVal(get('meaBook_'+id))&&!!get('meaKey_'+id)&&get('meaPdf_'+id)==='1';}
// رابط تنزيل الـPDF (مؤقت، عليه اسم ورقم الشاري)
async function pdf(id,lang){const code=get('meaKey_'+id);if(!code)return{ok:false,msg:'يجب إدخال مفتاح الكتاب أولاً.'};
 try{const res=await fetch(SB+'/functions/v1/mea-book',{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify({code,device:await fp(),book:C[id].tool,lang:lang||'ar'})});
  const j=await res.json();if(j&&j.ok)return j;return{ok:false,msg:(j&&j.msg)||'تعذّر التحميل.'};}
 catch(e){return{ok:false,msg:'تعذّر الاتصال. تأكد من اتصال الإنترنت.'};}}
function markRead(id,v){set('meaRead_'+id,v?'1':'0');}
let RULES=null;
function rules(){if(RULES)return Promise.resolve(RULES);const base=(document.querySelector('script[src*="path.js"]')||{}).src||'';const u=base.replace(/path\.js.*$/,'rules.json');
 return fetch(u).then(r=>r.json()).then(j=>RULES=j).catch(()=>({}));}
const QS={};
function questions(id){if(C[id]&&C[id].noCourse)return Promise.resolve([]);if(QS[id])return Promise.resolve(QS[id]);const base=(document.querySelector('script[src*="path.js"]')||{}).src||'';const u=base.replace(/app\/path\.js.*$/,'')+C[id].url+'questions.js';
 return fetch(u).then(r=>r.text()).then(t=>{let R=[];try{R=new Function(t+';return RULES;')();}catch(e){}return QS[id]=R;}).catch(()=>[]);}
// قفل بصفحة المشاريع: بيرجّع HTML إذا مقفول، أو null إذا مفتوح
function lockHTML(id,root){const s=status(id);if(s.unlocked)return null;root=root||'../';
 const step=!s.owned?(/MrElectroAIApp/.test(navigator.userAgent)?'🔑 أدخل مفتاح الكتاب':'🔑 احصل على الكتاب وأدخل المفتاح'):!s.read?'📖 أنهِ قراءة الكتاب':!s.finished?`🎯 أنهِ دورة الأسئلة (${s.passed}/${s.total} قاعدة)`:`📊 نتيجتك ${s.mistakes} أخطاء: يجب أن تكون ${MAX_MISTAKES} أو أقل`;
 return `<div class="lockc"><div style="font-size:40px">🔒</div><b>تُفتح المشاريع عندما تكون جاهزاً</b><p>${s.c.title}: ${step}.</p><a href="${root}app/#path">اعرض مسارك ←</a></div>`;}
/* إذا خلّص الكورس قبل (محاولة قديمة أو تلفون تاني) بنعرف من السيرفر ومنفتحلو المشاريع */
function srvUnl(){const v=get('mea_vid')||'';let ph='';try{ph=(JSON.parse(get('mea_lead')||'{}')||{}).phone||'';}catch(e){}if(!v&&!ph)return;const CC={course:'electro',classic:'classic',solar:'solar',knx:'knx'};
 Object.keys(C).forEach(id=>{if(!CC[id])return;const s=status(id);if(s.unlocked||!s.owned)return;
  fetch(SB+'/rest/v1/rpc/course_passed',{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify({p_vid:v,p_course:CC[id],p_phone:ph})}).then(r=>r.json()).then(ok=>{if(ok===true){set('meaUnl_'+id,'1');try{window.dispatchEvent(new Event('mea-unl'));}catch(e){}}}).catch(()=>{});});}
setTimeout(srvUnl,800);
window.MEAPATH={IOSWEB,IOSMSG,PC,C,SIMS,MODELS,askKey,simGet,simReport,owned,unlock,activateAll,recheck,hasPdf,pdf,fp,status,markRead,rules,questions,lockHTML,MAX_MISTAKES,CERT_MAX};
})();
