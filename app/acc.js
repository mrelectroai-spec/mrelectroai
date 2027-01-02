/* 👤 حساب التطبيق: تسجيل باسم ورقم ورقم سرّي، ودخول، ورجعة لحالها بعد حذف التطبيق.
   - الرقم السرّي ما بينحفظ عالتلفون. بينحفظ بس كود دخول (meaTok)، ونسخة منو بـ Google Block Store (نسخة أندرويد 17 وطالع).
   - كود التلفون (phoneId) بينبعت لحالو، بطلب ما فيه اسم ولا رقم ولا كود دخول: Google Play بتمنع ربطو بمعلومات الشخص.
   - التجربة: مرة وحدة لكل حساب ورقم وتلفون. الفحص كلو عالسيرفر (acc_* و sim_trial2). */
(function(){'use strict';
var SB='https://utjpvjnhffapbwpbkkuc.supabase.co',SK='sb_publishable_wSY0Oa0SmW_Ipgaerw-zCA_CM_PZQvK';
var CAP=window.Capacitor&&typeof window.Capacitor.nativePromise==='function';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return null;}}
function J(k){try{return JSON.parse(ls(k)||'null');}catch(e){return null;}}
function nat(m,o){return CAP?window.Capacitor.nativePromise('AppPrefs',m,o||{}):Promise.reject('web');}
function rpc(f,b){return fetch(SB+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(function(r){if(!r.ok)throw 0;return r.json();});}
function wait(p,ms){return Promise.race([p,new Promise(function(o){setTimeout(function(){o(null);},ms);})]);}
var tok=function(){return ls('meaTok')||'';},me=function(){var l=J('mea_lead');return tok()&&l?l:null;};

/* ---------- كود التلفون ---------- */
// PH بيضلّ ناطر لحتى يردّ أندرويد. الشاشة بتنطر 8 ثواني بالكتير، بس mark بينطر للآخر: تلفون بطيء ما لازم يضيع تسجيلو
var PH;function pid(){if(!PH)PH=nat('phoneId').then(function(r){return r&&/^[0-9a-f]{64}$/.test(r.id||'')?r.id:'';}).catch(function(){return '';});return PH;}
function phoneId(){return wait(pid(),8000).then(function(h){return h||'';});}
function phone(){return pid().then(function(h){return h?rpc('acc_phone',{p_h:h}).catch(function(){return null;}):null;});}
var mkT=0;function mark(n){var m=ls('meaMk');if(!m)return;n=n||0;pid().then(function(h){if(!h||ls('meaMk')!==m)return;rpc('acc_mark',{p_h:h,p_tk:m}).then(function(){if(ls('meaMk')===m)ls('meaMk',null);}).catch(function(){if(n<5){clearTimeout(mkT);mkT=setTimeout(function(){mark(n+1);},3000*(n+1));}});});}

/* ---------- يلّي بيرجع مع الحساب ---------- */
var KEEP=/^((electro|classic|solar|knx)-course-v1|deye125-v1|deye5lp-v1|deye110og-v1|ivem5048-v1|spf5000es-v1|growattog-v1|sofarhyd-v1|sofarls1-v1|deye3p-v1|deye16lp-v1|goodwees-v1|sungrowrt-v1|sun2000-v1|solis6-v1|axvm3-v1|ph18-5248-v1|sum3k-v1|par-v1|bat-v1|agri-v1|dgl-v1|meaFirst|meaProfile|meaOnb|meaAppr|simLang|solarCur|mea(Read|Unl)_.+|knxDone_.+|knxLab_.+|solarDone_.+|panelDone_.+|pjUnl_.+)$/;
function snap(){var o={},n=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!KEEP.test(k))continue;var v=localStorage.getItem(k);if(v&&v.length<120000&&n+v.length<380000){o[k]=v;n+=v.length;}}}catch(e){}return o;}
function sig(o){var s=JSON.stringify(Object.keys(o).sort().map(function(k){return[k,o[k]];})),h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h+':'+s.length;}
/* جهازين عنفس الحساب (تلفون ولابتوب): التقدّم بينجمع، وما حدا بيمحي شغل التاني.
   meaSyncK = شو كان محفوظ آخر مرة عهالجهاز: {المفتاح: startedAt أو 1}. منو منعرف إذا الزبون محى شي أو عاد الدورة من الأول عن قصد. */
function P(s){try{return JSON.parse(s);}catch(e){return undefined;}}
function obj(x){return x&&typeof x==='object'&&!Array.isArray(x);}
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
function rule(a,b){if(!a||!b)return a||b;if(!!a.passed!==!!b.passed)return a.passed?a:b;if(a.passed)return(a.end||0)<=(b.end||0)?a:b;return(b.answers||0)>(a.answers||0)?b:a;}
function mix(a,b,d,k){if(a===undefined||a===null)return b===undefined?a:b;if(b===undefined||b===null)return a;
 if(obj(a)&&obj(b)){var o={};Object.keys(a).concat(Object.keys(b)).forEach(function(x){if(!has(o,x))o[x]=k==='rules'?rule(a[x],b[x]):mix(has(a,x)?a[x]:undefined,has(b,x)?b[x]:undefined,d+1,x);});return o;}
 if(Array.isArray(a)&&Array.isArray(b)){if(a.concat(b).every(function(x){return typeof x!=='object';}))return a.concat(b.filter(function(x){return a.indexOf(x)<0;}));return b.length>a.length?b:a;}
 if(typeof a==='number'&&typeof b==='number')return k==='startedAt'?Math.min(a,b):(k==='t0'||k==='t1')?a||b:Math.max(a,b);
 if(typeof a==='boolean'&&typeof b==='boolean')return d>1?a||b:a;
 return a===''?b:a;}
// ترتيب الحقول ما بيفرق: لحتى ما ينحفظ كل مرة بلا سبب
function canon(x){return JSON.stringify(x,function(k,v){return obj(v)?Object.keys(v).sort().reduce(function(r,i){r[i]=v[i];return r;},{}):Array.isArray(v)&&v.every(function(i){return typeof i!=='object';})?v.slice().sort():v;});}
function st(v){var j=P(v);return obj(j)&&j.startedAt?j.startedAt:1;}
// L = يلّي عهالجهاز، R = يلّي عالسيرفر، K = آخر مرة انحفظ
function join(L,R,K){var o={};Object.keys(L).concat(Object.keys(R)).forEach(function(k){if(has(o,k)||!KEEP.test(k))return;var a=L[k],b=R[k];
  if(a===undefined){if(!has(K,k))o[k]=b;return;}              // انمحى هون عن قصد: ما منرجّعو
  if(b===undefined||a===b){o[k]=a;return;}
  if(k==='meaFirst'){o[k]=Date.parse(b)<Date.parse(a)?b:a;return;}
  var x=P(a),y=P(b);if(!obj(x)||!obj(y)){o[k]=a;return;}
  var sa=x.startedAt||0,sb=y.startedAt||0;
  if(sa!==sb&&K[k]>1){if(K[k]===sb){o[k]=a;return;}if(K[k]===sa){o[k]=b;return;}} // عاد الدورة من الأول على جهاز منن
  var z=mix(x,y,0,k);o[k]=canon(z)===canon(y)?b:JSON.stringify(z);});return o;}
function seen(o){var K={};Object.keys(o).forEach(function(k){K[k]=st(o[k]);});ls('meaSyncK',JSON.stringify(K));}
function pull(R){var L=snap(),M=join(L,R||{},J('meaSyncK')||{}),ch=0;Object.keys(M).forEach(function(k){if(M[k]!==L[k]&&ls(k)===(L[k]===undefined?null:L[k])){ls(k,M[k]);ch++;}});return{m:M,ch:ch};}
var busy=0;function sync(R){if(!tok()||busy||!navigator.onLine)return Promise.resolve(0);var o=snap(),g=sig(o);if(!R&&g===ls('meaSyncSig'))return Promise.resolve(0);busy=1;
 return(R?Promise.resolve({ok:true,data:R}):rpc('acc_session',{p_token:tok()})).then(function(s){if(s&&s.code==='out'){out();return 0;}if(!s||!s.ok)return 0;
  var w=pull(s.data),m=w.m;if(sig(m)===sig(s.data||{})){ls('meaSyncSig',sig(snap()));seen(m);return w.ch;}
  return rpc('acc_save',{p_token:tok(),p_data:m}).then(function(r){if(r&&r.ok){ls('meaSyncSig',sig(snap()));seen(m);}else if(r&&r.code==='out')out();return w.ch;});}).then(function(n){busy=0;return n;},function(){busy=0;return 0;});}
function out(){['meaTok','meaSyncSig','meaSyncK','meaMk'].forEach(function(k){ls(k,null);});nat('keep',{v:''}).catch(function(){});}

// رقم لبنان بينحفظ محلي (03…) متل قبل، لأن باقي التطبيق ووضع الأستاذ بيطابقو الأشخاص على آخر 8 أرقام
function local(p){p=String(p||'');return p.indexOf('961')===0?(p.length===10?'0':'')+p.slice(3):'+'+p;}
function put(r,old){
 ls('meaTok',r.token);if(r.mk)ls('meaMk',r.mk);if(r.vid)ls('mea_vid',r.vid);
 var l={name:r.name,phone:local(r.phone)};ls('mea_lead',JSON.stringify(l));try{window.MEA_VID=r.vid;window.meaLead&&window.meaLead(l);}catch(e){}
 ls('meaSyncK',null);pull(r.data);
 if(r.trial){ls('meaSimTr',r.trial.sim);ls('meaSimTrE',r.trial.ends);}
 nat('keep',{v:r.token}).catch(function(){});mark();
 var K=(r.keys||[]).filter(Boolean),P=window.MEAPATH,bad=[];if(!old||!P||!K.length)return Promise.resolve({keys:0,bad:bad});var n=0;
 return K.reduce(function(p,c){return p.then(function(){return P.activateAll(c).then(function(x){if(x&&x.ok)n++;else bad.push(x&&x.msg);}).catch(function(){});});},Promise.resolve()).then(function(){return{keys:n,bad:bad};});}
function go(f,b,old){return rpc(f,b).then(function(r){if(!r||!r.ok)return r||{ok:false};return put(r,old).then(function(k){r.got=k;try{window.dispatchEvent(new Event('mea-acc'));}catch(e){}return r;});});}
var signup=function(d){return go('acc_signup',{p_name:d.name,p_cc:d.cc,p_num:d.num,p_pin:d.pin,p_vid:ls('mea_vid')||''},0);},login=function(d){return go('acc_login',{p_cc:d.cc,p_num:d.num,p_pin:d.pin},1);};
// بعد حذف التطبيق: كود الدخول بيرجع من Google Block Store إذا الـ Backup شغّال
function restore(){if(tok())return Promise.resolve(null);return wait(nat('kept'),4000).then(function(r){var v=r&&r.v;if(!/^[0-9a-f]{64}$/.test(v||''))return null;return go('acc_session',{p_token:v},1).then(function(x){if(x&&x.ok)return x;nat('keep',{v:''}).catch(function(){});return null;});}).catch(function(){return null;});}
// كل فتحة: الحساب بعدو شغّال؟
function refresh(){if(!tok()||!navigator.onLine)return Promise.resolve(null);return rpc('acc_session',{p_token:tok()}).then(function(r){if(r&&r.code==='out'){out();try{window.dispatchEvent(new Event('mea-acc'));}catch(e){}return r;}if(r&&r.ok){if(r.trial){ls('meaSimTr',r.trial.sim);ls('meaSimTrE',r.trial.ends);}nat('keep',{v:tok()}).catch(function(){});mark();return sync(r.data||{}).then(function(n){if(n)try{window.dispatchEvent(new Event('mea-acc'));}catch(e){}return r;});}return r;}).catch(function(){return null;});}
var logout=function(){var t=tok();return sync().then(function(){out();return rpc('acc_logout',{p_token:t}).catch(function(){});});};
function del(pin){return rpc('acc_delete',{p_token:tok(),p_pin:pin}).then(function(r){if(r&&r.ok){out();try{Object.keys(localStorage).forEach(function(k){if(KEEP.test(k)&&k!=='meaFirst'&&k!=='simLang'||/^(mea_lead|mea_lead_sent|mea_vid)$/.test(k))localStorage.removeItem(k);});}catch(e){}}return r;});}
var setPin=function(a,b){return rpc('acc_pin',{p_token:tok(),p_old:a,p_new:b});},setName=function(n){return rpc('acc_name',{p_token:tok(),p_name:n}).then(function(r){if(r&&r.ok){var l=J('mea_lead')||{};l.name=r.name;ls('mea_lead',JSON.stringify(l));}return r;});},addKey=function(c){if(tok()&&c)rpc('acc_key',{p_token:tok(),p_code:c}).catch(function(){});};

/* ---------- التجربة ---------- */
function trial(sim){if(!tok())return Promise.resolve({ok:false,code:'out'});
 var ask=function(tk){return fetch(SB+'/functions/v1/mea-sim',{method:'POST',headers:{apikey:SK,Authorization:'Bearer '+SK,'Content-Type':'application/json'},body:JSON.stringify({v:2,sim:sim,trial:{token:tok(),app:CAP,tk:tk||''}})}).then(function(r){return r.json();});};
 var end=function(r){if(r&&r.used&&!r.ok)ls('meaSimTr',r.sim||'x');if(r&&r.ok){ls('meaSimTr',sim);ls('meaSimTrE',r.ends);ls('meaTk',null);}if(r&&r.code==='out')out();return r;};
 // أول شي منسأل عن الحساب والرقم، وبعدها منستعمل حق التلفون
 return ask(ls('meaTk')).then(function(r){if(!r||r.code!=='tk')return end(r);
  return phoneId().then(function(h){if(!h)return{ok:false,code:'old'};
   return rpc('acc_trial_ticket',{p_h:h}).then(function(k){if(!k||!k.ok){if(k&&k.used)ls('meaSimTr','x');return k||{ok:false};}ls('meaTk',k.tk);return ask(k.tk).then(end);});});});}

/* ---------- الفورم (أول شاشة بالتطبيق، وصفحة قفل المحاكي) ---------- */
var CC=[['961','🇱🇧','لبنان','Lebanon','Liban'],['963','🇸🇾','سوريا','Syria','Syrie'],['964','🇮🇶','العراق','Iraq','Irak'],['962','🇯🇴','الأردن','Jordan','Jordanie'],['970','🇵🇸','فلسطين','Palestine','Palestine'],['966','🇸🇦','السعودية','Saudi Arabia','Arabie saoudite'],['971','🇦🇪','الإمارات','UAE','Émirats'],['965','🇰🇼','الكويت','Kuwait','Koweït'],['974','🇶🇦','قطر','Qatar','Qatar'],['973','🇧🇭','البحرين','Bahrain','Bahreïn'],['968','🇴🇲','عُمان','Oman','Oman'],['967','🇾🇪','اليمن','Yemen','Yémen'],['20','🇪🇬','مصر','Egypt','Égypte'],['218','🇱🇾','ليبيا','Libya','Libye'],['216','🇹🇳','تونس','Tunisia','Tunisie'],['213','🇩🇿','الجزائر','Algeria','Algérie'],['212','🇲🇦','المغرب','Morocco','Maroc'],['222','🇲🇷','موريتانيا','Mauritania','Mauritanie'],['249','🇸🇩','السودان','Sudan','Soudan'],['90','🇹🇷','تركيا','Turkey','Turquie'],['49','🇩🇪','ألمانيا','Germany','Allemagne'],['33','🇫🇷','فرنسا','France','France'],['46','🇸🇪','السويد','Sweden','Suède'],['31','🇳🇱','هولندا','Netherlands','Pays-Bas'],['32','🇧🇪','بلجيكا','Belgium','Belgique'],['44','🇬🇧','بريطانيا','UK','Royaume-Uni'],['1','🇺🇸','أميركا وكندا','US & Canada','États-Unis et Canada'],['61','🇦🇺','أستراليا','Australia','Australie']];
var TZ={Beirut:'961',Damascus:'963',Baghdad:'964',Amman:'962',Gaza:'970',Hebron:'970',Riyadh:'966',Dubai:'971',Kuwait:'965',Qatar:'974',Bahrain:'973',Muscat:'968',Aden:'967',Cairo:'20',Tripoli:'218',Tunis:'216',Algiers:'213',Casablanca:'212',Nouakchott:'222',Khartoum:'249',Istanbul:'90',Berlin:'49',Paris:'33',Stockholm:'46',Amsterdam:'31',Brussels:'32',London:'44',New_York:'1',Chicago:'1',Los_Angeles:'1',Toronto:'1',Detroit:'1',Montreal:'1',Sydney:'61',Melbourne:'61'};
function cc0(){var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop();}catch(e){}return TZ[z]||'961';}
function split(p){p=String(p||'').trim();var d=p.replace(/\D/g,'');if(/^(\+|00)/.test(p)){d=d.replace(/^00/,'');var c=CC.map(function(x){return x[0];}).filter(function(x){return d.indexOf(x)===0;}).sort(function(a,b){return b.length-a.length;})[0];if(c)return[c,d.slice(c.length)];}return[cc0(),d];}
var IC={n:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="4"/><path d="M4.5 21v-1.5a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5V21"/></svg>',l:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.500" y="10.500" width="15" height="10" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2.500"/></svg>'};
var CSS='.accC{display:flex;gap:8px;direction:ltr}.accC select{flex:0 0 104px;height:52px;border-radius:12px;border:1px solid var(--g-edge2,#20362f);background:var(--g-chip,#0f1c18);color:inherit;font:600 16px Roboto,sans-serif;padding:0 6px;direction:ltr}.accC select option{background:#0f1c18;color:#eef6f2}.accC input{flex:1;min-width:0;margin:0!important;padding:0 14px!important;text-align:left!important;direction:ltr}.accE{position:absolute;inset-inline-end:4px;top:4px;width:44px!important;height:44px;min-height:0!important;border:0!important;background:none!important;color:inherit;opacity:.65;margin:0!important;padding:0!important;font-size:18px!important;cursor:pointer}.accK{letter-spacing:6px;padding-inline-end:50px!important}.accK::placeholder{letter-spacing:0}.acn{font-size:13.5px;line-height:1.7;opacity:.85;margin:10px 0 0!important}.acw{padding:10px 12px;border-radius:12px;border:1px solid rgba(240,190,80,.5);background:rgba(240,190,80,.1);color:#f3d27e;font-size:14px;line-height:1.7;margin:0 0 10px}';
function css(){if(document.getElementById('accCss'))return;var s=document.createElement('style');s.id='accCss';s.textContent=CSS;document.head.appendChild(s);}
/* o: {lg:0|1|2, mode:'new'|'in', reg:هالتلفون مسجّل, lead, done(r,old), go:نص الزر، fc:كلاس الخانة} */
function form(el,o){css();o=o||{};var FI=o.fc||'fi',L=o.lg||0,t=function(){return arguments[L];},p=split(o.lead&&o.lead.phone),V={name:(o.lead&&o.lead.name)||'',cc:p[0],num:p[1]},mode=o.mode||'new',note='';
 function keep(){var q=function(s){return el.querySelector(s);};if(q('[data-a=n]'))V.name=q('[data-a=n]').value;if(q('[data-a=p]')){V.num=q('[data-a=p]').value;V.cc=q('[data-a=c]').value;}}
 function draw(){var blocked=o.reg&&mode==='new';
  el.innerHTML=(note?'<div class="acw">'+note+'</div>':'')+(blocked?'<div class="acw">'+t('هذا الهاتف مسجّل من قبل. ادخل برقمك ورقمك السرّي من «لدي حساب».','This phone is already registered. Use “I have an account” with your number and PIN.','Ce téléphone est déjà enregistré. Utilise « J’ai un compte » avec ton numéro et ton code.')+'</div>':
   (mode==='new'?'<div class="'+FI+'">'+IC.n+'<input data-a="n" autocomplete="name" aria-label="'+t('اسمك','Your name','Ton nom')+'" placeholder="'+t('اسمك','Your name','Ton nom')+'"></div>':'')
   +'<div class="'+FI+' accC"><select data-a="c" aria-label="'+t('البلد','Country','Pays')+'">'+CC.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===V.cc?' selected':'')+' label="'+x[1]+' +'+x[0]+'">'+x[1]+' +'+x[0]+' '+x[2+L]+'</option>';}).join('')+'</select><input data-a="p" type="tel" inputmode="tel" autocomplete="tel-national" aria-label="'+t('رقم الواتساب','WhatsApp number','Numéro WhatsApp')+'" placeholder="'+t('رقم الواتساب','WhatsApp number','Numéro WhatsApp')+'"></div>'
   +'<div class="'+FI+'">'+IC.l+'<input data-a="k" class="accK" dir="ltr" type="password" inputmode="numeric" maxlength="4" autocomplete="'+(mode==='new'?'new-password':'current-password')+'" aria-label="'+t('رقم سرّي من 4 أرقام','4-digit PIN','Code à 4 chiffres')+'" placeholder="'+(mode==='new'?t('اختر رقماً سرّياً من 4 أرقام','Choose a 4-digit PIN','Code à 4 chiffres'):t('رقمك السرّي','Your PIN','Ton code'))+'"><button type="button" class="accE" data-a="e" aria-label="'+t('أظهر الرقم','Show PIN','Afficher le code')+'">👁</button></div>'
   +(mode==='new'?'<p class="acn">'+t('احفظ الرقم السرّي. به تعود إلى حسابك إذا حذفت التطبيق أو غيّرت هاتفك.','Remember your PIN. It brings your account back if you delete the app or change phones.','Garde ton code. Il te rend ton compte si tu supprimes l’appli ou changes de téléphone.')+'</p>':'<p class="acn">'+t('نسيت الرقم السرّي؟ تواصل مع أنور ليعطيك رقماً جديداً.','Forgot your PIN? Contact Anwar for a new one.','Code oublié ? Contacte Anwar pour en avoir un nouveau.')+'</p>')
   +'<div class="er" data-a="x" role="alert"></div><button type="button" class="go" data-a="g">'+(mode==='new'?(o.go||t('ابدأ','Start','Commencer')):t('دخول','Log in','Se connecter'))+'</button>');
  if(blocked)return;var q=function(a){return el.querySelector('[data-a='+a+']');},er=function(m){q('x').textContent=m;};
  if(q('n'))q('n').value=V.name;q('p').value=V.num;q('e').onclick=function(){var i=q('k');i.type=i.type==='password'?'tel':'password';i.focus();};
  q('k').oninput=function(){this.value=this.value.replace(/[٠-٩]/g,function(d){return'٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/\D/g,'');};
  if(q('n'))q('n').onkeydown=function(e){if(e.key==='Enter')q('p').focus();};q('p').onkeydown=function(e){if(e.key==='Enter')q('k').focus();};q('k').onkeydown=function(e){if(e.key==='Enter')q('g').click();};
  q('g').onclick=function(){keep();var d={name:V.name.trim(),cc:V.cc,num:V.num.trim(),pin:q('k').value},g=q('g'),tx=g.textContent;
   if(mode==='new'&&d.name.length<2)return er(t('اكتب اسمك.','Enter your name.','Écris ton nom.'));if(d.num.replace(/\D/g,'').length<6)return er(t('اكتب رقمك كاملاً.','Enter your full number.','Écris ton numéro complet.'));if(d.pin.length!==4)return er(t('الرقم السرّي 4 أرقام.','The PIN is 4 digits.','Le code fait 4 chiffres.'));
   g.disabled=true;g.textContent='⏳';er('');(mode==='new'?(CAP&&!o.any?wait(phone(),8000):Promise.resolve(null)).then(function(p){return p&&p.reg?{reg:1}:signup(d);}):login(d)).then(function(r){if(r&&r.reg)return regd();if(r&&r.ok){o.done&&o.done(r,mode==='in');return;}
    g.disabled=false;g.textContent=tx;var M={exists:t('هذا الرقم مسجّل من قبل. اكتب رقمك السرّي لتدخل.','This number is already registered. Enter your PIN to log in.','Ce numéro est déjà enregistré. Entre ton code pour te connecter.'),none:t('هذا الرقم غير مسجّل. تأكّد من البلد والرقم.','This number is not registered. Check the country and number.','Ce numéro n’est pas enregistré. Vérifie le pays et le numéro.'),pin:t('الرقم السرّي غير صحيح.','Wrong PIN.','Code incorrect.'),locked:t('محاولات كثيرة. حاول لاحقاً، أو تواصل مع أنور.','Too many tries. Try later, or contact Anwar.','Trop d’essais. Réessaie plus tard ou contacte Anwar.'),weak:t('هذا الرقم سهل التخمين. اختر غيره.','That PIN is easy to guess. Choose another.','Ce code est trop facile. Choisis-en un autre.'),phone:t('الرقم غير صحيح. تأكّد من البلد والرقم.','That number is not valid. Check the country and number.','Numéro invalide. Vérifie le pays et le numéro.'),name:t('اكتب اسمك.','Enter your name.','Écris ton nom.')},m=M[r&&r.code]||t('حاول بعد قليل.','Try again shortly.','Réessaie dans un instant.');
    if(r&&r.code==='exists'){mode='in';note=m;o.tab&&o.tab('in');return draw();}er(m);}).catch(function(){g.disabled=false;g.textContent=tx;er(t('لا يوجد اتصال بالإنترنت.','No internet connection.','Pas de connexion Internet.'));});};}
 function regd(){o.reg=true;if(mode==='new'){mode='in';note=t('هذا الهاتف مسجّل من قبل. سجّل دخولك.','This phone is already registered. Log in.','Ce téléphone est déjà enregistré. Connecte-toi.');o.tab&&o.tab('in');}draw();}
 draw();return{set:function(m){keep();mode=m;note='';draw();},say:function(m){note=m;draw();},reg:regd};}

document.addEventListener('visibilitychange',function(){if(document.hidden)sync();});setInterval(function(){sync();},60000);
window.MEAACC={join:join,me:me,app:CAP,signup:signup,login:login,restore:restore,refresh:refresh,logout:logout,del:del,setPin:setPin,setName:setName,addKey:addKey,phone:phone,phoneId:phoneId,trial:trial,sync:sync,form:form,CC:CC,rpc:rpc};
})();
