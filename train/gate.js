/* بوّابة محاكيات الإنفرترات. window.SIMC بييجي من صفحة كل محاكي.
   بلا مفتاح: العينة (t0.js) أو صفحة تعريف | تجربة 24 ساعة أو مفتاح دروس: tier 1 | مفتاح كامل أو باكيج: tier 2
   المحاكي بينزل من Supabase (mea-sim) بعد الفحص، وبينحفظ عالتلفون ليشتغل بلا نت. */
(function(){'use strict';
var C=window.SIMC,ID=C.id,P=window.MEAPATH,ua=navigator.userAgent,INAPP=/MrElectroAIApp/.test(ua),WEB=!INAPP&&/Android/i.test(ua)&&!ls('meaWeb'),WA='96179434479';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return null;}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
// الملفات كبيرة، فبتنحفظ بـ IndexedDB مش بـ localStorage
function db(){return new Promise(function(ok,no){var r=indexedDB.open('meaSims',1);r.onupgradeneeded=function(){r.result.createObjectStore('s');};r.onsuccess=function(){ok(r.result);};r.onerror=no;});}
function idb(m,f){return db().then(function(d){return new Promise(function(ok,no){var t=d.transaction('s',m),q=f(t.objectStore('s'));t.oncomplete=function(){ok(q&&q.result);};t.onerror=no;t.onabort=no;});});}
var load=function(){return idb('readonly',function(s){return s.get(ID);}).catch(function(){return null;});},store=function(r){return idb('readwrite',function(s){return s.put(r,ID);});},drop=function(){return idb('readwrite',function(s){return s.delete(ID);}).catch(function(){});};
var R=null,today=function(){return new Date().toISOString().slice(0,10);};
var alive=function(r){return r&&r.js&&r.v===C.v&&(!r.ends||Date.parse(r.ends)>Date.now())&&(!r.expires||r.expires>=today());};
async function take(r){var o={js:r.js,tier:r.tier||2,code:r.code||'',name:r.name||'',expires:r.expires||'',ends:r.ends||'',v:C.v,at:Date.now()};await store(o);if(o.code)ls('meaKey_'+ID,o.code);return o;}
async function unlock(c){c=String(c||'').trim().toUpperCase().replace(/\s+/g,'');if(c.length<8)return{ok:false,msg:'اكتب المفتاح كاملاً.'};
 try{var r=await P.simGet(ID,c);if(!r||!r.ok||!r.js)return{ok:false,msg:(r&&r.msg)||'المفتاح غير صحيح.'};await take(r);return{ok:true};}
 catch(e){return{ok:false,msg:'لم ينجح ذلك. تحقّق من الإنترنت وحاول مرة أخرى.'};}}
async function trial(n,p){try{var r=await P.simTrial(ID,n,p);if(r&&r.used)ls('meaSimTr',r.sim||'x');if(!r||!r.ok||!r.js)return{ok:false,used:r&&r.used,msg:(r&&r.msg)||'لم ينجح ذلك. حاول بعد قليل.'};ls('meaSimTr',ID);await take(r);return{ok:true};}
 catch(e){return{ok:false,msg:'لم ينجح ذلك. تحقّق من الإنترنت وحاول مرة أخرى.'};}}
var css='#gt{position:fixed;inset:0;z-index:60;overflow:auto;background:#070f0d;color:#eef6f2;font:16px/1.7 "IBM Plex Sans Arabic",Roboto,"Noto Sans Arabic",sans-serif;direction:rtl;text-align:right}#gt.in{position:static;overflow:visible}#gt>div{max-width:560px;margin:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 18px calc(40px + env(safe-area-inset-bottom,0px))}#gt h1{font:700 25px/1.4 "Readex Pro",sans-serif;margin:14px 0 6px}#gt p{margin:6px 0;color:#a3b8b0}#gt ul{list-style:none;margin:14px 0 18px;padding:0}#gt li{padding:7px 28px 7px 0;position:relative}#gt li:before{content:"✓";position:absolute;right:2px;color:#22c79b;font-weight:700}#gt button,#gt a.gb{display:block;width:100%;min-height:52px;border-radius:14px;border:1px solid #20362f;background:#0f1c18;color:#eef6f2;font:600 17px "Readex Pro",sans-serif;text-align:center;text-decoration:none;padding:13px;margin-top:10px;cursor:pointer}#gt button.go,#gt a.go{background:#22c79b;border-color:#22c79b;color:#04211a}#gt button:disabled{opacity:.5}#gt button.x{width:auto;min-height:46px;padding:8px 16px;margin:0;font-size:15px}#gt img.ic{display:block;width:150px;height:150px;border-radius:26px;margin:6px auto 0}#gt input{width:100%;min-height:52px;border-radius:12px;border:1px solid #20362f;background:#0f1c18;color:#eef6f2;font:16px "IBM Plex Sans Arabic",sans-serif;padding:8px 14px;margin-top:10px}#gt input[dir=ltr]{text-align:center}#gt .er{color:#ff8a70;min-height:1.7em}#gt .bx{border:1px solid #20362f;border-radius:18px;padding:14px 16px;margin-top:16px}#gt .bx b{font:600 18px "Readex Pro",sans-serif}#gt :focus-visible{outline:3px solid #22c79b;outline-offset:2px}#gtT{position:fixed;z-index:16;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));background:#22c79b;color:#04211a;border-radius:20px;padding:5px 14px;font:600 14px Roboto,"Noto Sans Arabic",sans-serif;pointer-events:none;box-shadow:0 4px 14px #0008}#wm{position:fixed;inset:-20%;z-index:15;pointer-events:none;display:flex;flex-wrap:wrap;gap:70px 46px;align-content:space-around;justify-content:space-around;transform:rotate(-24deg);opacity:.1;color:#fff;font:600 14px Roboto,"Noto Sans Arabic",sans-serif}#wm span{white-space:nowrap;mix-blend-mode:difference}';
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
var T1={end:'أنهيت الدروس والإعدادات 👏',project:'المشاريع في النسخة الكاملة',fault:'الأعطال في النسخة الكاملة',lesson:'هذا الجزء في النسخة الكاملة'},T0={end:'أنهيت العيّنة 👏',save:'الحفظ يحتاج إلى مفتاح',fault:'الأعطال تحتاج إلى مفتاح',project:'المشاريع تحتاج إلى مفتاح',lesson:'هذا الدرس يحتاج إلى مفتاح'};
// صفحة القفل. جوّا التطبيق: لا سعر ولا شراء ولا واتساب (قوانين Google Play)
function panel(why,land){
 var tr=ls('meaSimTr'),canTry=!R&&!tr,st='';try{var s=window.SIMSTAT&&SIMSTAT();if(why==='over'&&s&&s.lessons)st='أنهيت '+s.lessons+' درساً من '+s.total+'. ';}catch(e){}
 var h=why==='over'?'انتهت تجربتك 👏':land?C.name:(R?T1:T0)[why]||T0.lesson,
  p=why==='over'?st+'تقدّمك محفوظ. أدخل مفتاحك وأكمل من حيث توقفت.':R?'لديك الدروس والإعدادات. وتتضمّن النسخة الكاملة أيضاً:':land?'محاكٍ كامل على الهاتف. أخطئ هنا، ولا تخطئ عند الزبون.':'تتضمّن النسخة الكاملة:',
  t='مرحباً، أريد '+C.name+' كاملاً.';
 return (land?'<a class="bk2" href="../../app/#tools">› التطبيق</a><img class="ic" src="icon.webp" alt="">':why==='over'?'<img class="ic" src="icon.webp" alt="">':'<button type="button" class="x" data-g="x">رجوع</button>')+'<h1>'+h+'</h1><p>'+p+'</p><ul>'+C.get.map(function(x){return'<li>'+x+'</li>';}).join('')+'</ul>'
 +(WEB?'<a class="gb go" href="../../open.html?go='+encodeURIComponent('train/'+C.dir+'/')+'">افتحه في التطبيق</a>':
  (canTry?'<div class="bx"><b>جرّبه 24 ساعة مجاناً</b><p>تُفتح جميع الدروس والإعدادات. لمحاكٍ واحد فقط، ولمرة واحدة، ويبدأ الوقت عند الضغط.</p><div data-g="f" hidden><input data-g="n" placeholder="اسمك" autocomplete="name" aria-label="اسمك"><input data-g="p" dir="ltr" inputmode="tel" placeholder="رقم الواتساب" autocomplete="tel" aria-label="رقم الواتساب"></div><p class="er" data-g="te" hidden></p><button type="button" class="go" data-g="t">ابدأ تجربتي</button></div>':'')
  +'<div class="bx"><b>لديك مفتاح؟</b><input data-g="k" dir="ltr" placeholder="MEA-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="المفتاح"><p class="er" data-g="ke" hidden></p><button type="button" class="'+(canTry?'':'go')+'" data-g="u">افتح</button></div>')
 +(INAPP?'':'<a class="gb" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(t)+'">اسأل أنور عبر واتساب</a>')
 +(why==='over'&&C.t0?'<button type="button" data-g="r">العودة إلى العيّنة</button>':'');}
function wire(o){var q=function(k){return o.querySelector('[data-g='+k+']');},on=function(k,f){var e=q(k);if(e)e.onclick=f;},er=function(k,m){var e=q(k);e.hidden=false;e.textContent=m;};
 on('x',function(){o.remove();document.body.style.overflow='';});on('r',function(){location.reload();});
 on('u',async function(){var b=q('u');b.disabled=true;b.textContent='جارٍ التحقق من المفتاح…';var r=await unlock(q('k').value);if(r.ok){if(R&&!R.ends&&R.tier===1&&(await load()).tier===1)er('ke','هذا المفتاح للدروس والإعدادات فقط.');else return location.reload();}else er('ke',r.msg);b.disabled=false;b.textContent='افتح';});
 on('t',async function(){var f=q('f'),b=q('t');if(f.hidden){f.hidden=false;b.textContent='ابدأ الـ24 ساعة';return q('n').focus();}
  var n=q('n').value.trim(),p=q('p').value.replace(/[٠-٩]/g,function(d){return'٠١٢٣٤٥٦٧٨٩'.indexOf(d);});if(n.length<2)return er('te','اكتب اسمك.');if(p.replace(/\D/g,'').length<7)return er('te','اكتب رقمك كاملاً.');
  b.disabled=true;b.textContent='جارٍ التجهيز…';var r=await trial(n,p);if(r.ok)return location.reload();er('te',r.msg);b.disabled=false;b.textContent='ابدأ الـ24 ساعة';if(r.used)b.hidden=f.hidden=true;});}
function lock(why){var o=document.getElementById('gt');if(o)o.remove();o=document.createElement('div');o.id='gt';o.setAttribute('role','dialog');o.innerHTML='<div>'+panel(why)+'</div>';document.body.appendChild(o);document.body.style.overflow='hidden';wire(o);}
function left(){var m=Math.max(0,Math.ceil((Date.parse(R.ends)-Date.now())/6e4));return Math.floor(m/60)+':'+String(m%60).padStart(2,'0');}
function run(js){var s=document.createElement('script');s.textContent=js;document.body.appendChild(s);}
(async function(){
 var code=ls('meaKey_'+ID)||'';R=await load();var old=R;
 if(!alive(R)){var was=R;R=null;
  // نسخة أجدد، أو مفتاح تفعّل من التطبيق والمحاكي بعدها ما نزل
  if(code||(was&&was.ends&&Date.parse(was.ends)>Date.now())){document.getElementById('app').innerHTML='<p style="text-align:center;margin-top:80px">جارٍ تنزيل المحاكي…</p>';
   var x=null;try{x=code?await P.simGet(ID,code):await P.simTrial(ID,'','');}catch(e){}
   if(x&&x.ok&&x.js)R=await take(x);else if(x&&(x.revoked||x.other_device)){ls('meaKey_'+ID,null);await drop();code='';}
   else if(!x&&was&&was.js&&(!was.ends||Date.parse(was.ends)>Date.now())&&(!was.expires||was.expires>=today()))R=was;}}
 window.GATE={inapp:INAPP,name:R?R.name:'',tier:R?R.tier:0,tag:!R?'عيّنة مجانية':R.ends?'تجربة 24 ساعة':'دروس وإعدادات',lock:lock};
 if(!R){
  if(old&&old.ends&&Date.parse(old.ends)<=Date.now()){ls('meaSimTr',ID);// خلصت التجربة: منحسبلو شو خلّص، وبعدها منمحي النسخة
   try{run(old.js);}catch(e){}await drop();return lock('over');}
  if(C.t0){var s=document.createElement('script');s.src='t0.js?v='+C.v;document.body.appendChild(s);return;}
  var a=document.getElementById('app');a.innerHTML='<div id="gt" class="in"><div>'+panel('',1)+'</div></div>';return wire(a);}
 run(R.js);
 if(R.ends){var t=document.createElement('div');t.id='gtT';document.body.appendChild(t);var tick=function(){if(Date.parse(R.ends)<=Date.now())return location.reload();t.textContent='متبقٍّ '+left();};tick();setInterval(tick,20000);return;}
 var w=document.createElement('div');w.id='wm';w.setAttribute('aria-hidden','true');for(var i=0;i<44;i++){var y=document.createElement('span');y.textContent=(R.name?R.name+' · ':'')+R.code;w.appendChild(y);}document.body.appendChild(w);
 // كل يوم: المفتاح بعدو شغّال؟ وتغيّر شي فيه؟
 if(Date.now()-(R.at||0)>20*36e5)P.simGet(ID,R.code).then(function(r){if(r&&r.ok&&r.js)take(r);else if(r&&(r.revoked||r.other_device)){ls('meaKey_'+ID,null);drop().then(function(){alert(r.msg);location.reload();});}}).catch(function(){});
 // النتيجة بتوصل لأنور لحالها
 var sig=ls('meaSimSig_'+ID)||'';function send(){if(!window.SIMSTAT)return;var d=SIMSTAT(),g=[R.code,d.lessons,d.projects,d.mistakes].join('|');if(g===sig||!(d.lessons+d.projects+d.mistakes))return;
  P.simReport(ID,R.code,d).then(function(r){if(r&&r.ok){sig=g;ls('meaSimSig_'+ID,g);}}).catch(function(){});}
 setInterval(send,20000);document.addEventListener('visibilitychange',function(){if(document.hidden)send();});setTimeout(send,3000);
})();
})();
