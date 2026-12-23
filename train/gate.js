/* محاكيات الإنفرترات: العينة بتفتح للكل، والدروس الكاملة بتنزل من Supabase بعد فحص المفتاح.
   (full.bin مشفّر: ما بينقرا من GitHub) */
(function(){'use strict';
var ID=window.SIM,P=window.MEAPATH,ua=navigator.userAgent,INAPP=/MrElectroAIApp/.test(ua);
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return null;}}
var js=ls('meaSimJs_'+ID),code=ls('meaKey_'+ID),exp=ls('meaSimExp_'+ID);
if(exp&&exp<new Date().toISOString().slice(0,10))js=null;
function drop(){['meaSimJs_','meaKey_','meaSimExp_','meaSimNm_','meaChk_'].forEach(function(k){ls(k+ID,null);});}
function keep(r){ls('meaKey_'+ID,r.code);ls('meaSimNm_'+ID,r.name||'');ls('meaSimExp_'+ID,r.expires||null);ls('meaChk_'+ID,String(Date.now()));if(r.js)ls('meaSimJs_'+ID,r.js);}
async function unlock(c){c=String(c||'').trim().toUpperCase().replace(/\s+/g,'');if(c.length<8)return{ok:false,msg:'اكتب المفتاح كامل.'};
 try{var r=await P.simGet(ID,c);if(!r||!r.ok||!r.js)return{ok:false,msg:(r&&r.msg)||'المفتاح مش صحيح.'};keep(r);return ls('meaSimJs_'+ID)?{ok:true}:{ok:false,msg:'ذاكرة التلفون مليانة. فضّي شوي وجرّب.'};}
 catch(e){return{ok:false,msg:'ما في إنترنت. شيك عالنت وجرّب.'};}}
window.GATE={inapp:INAPP,web:!INAPP&&/Android/i.test(ua),openUrl:'../../open.html?go='+encodeURIComponent('train/'+window.SIMDIR+'/'),unlock:unlock,code:js?code:'',name:js?(ls('meaSimNm_'+ID)||''):''};
if(js){var s=document.createElement('script');s.textContent=js;document.head.appendChild(s);}
else document.write('<script src="demo.js?v='+(window.SIMV||1)+'"><\/script>');
// معو مفتاح (تفعّل من التطبيق) والدروس بعدها ما نزلت
if(code&&!js)unlock(code).then(function(r){if(r.ok)location.reload();});
addEventListener('load',function(){if(!js||!code)return;
 // اسم الزبون ومفتاحو عالشاشة
 var w=document.createElement('div');w.id='wm';w.setAttribute('aria-hidden','true');for(var i=0;i<44;i++){var x=document.createElement('span');x.textContent=(GATE.name?GATE.name+' · ':'')+code;w.appendChild(x);}document.body.appendChild(w);
 // كل يوم: المفتاح بعدو شغّال؟ وفي دروس أجدد؟
 if(Date.now()-(+ls('meaChk_'+ID)||0)>20*36e5)P.simGet(ID,code).then(function(r){if(r&&r.ok)keep(r);else if(r&&(r.revoked||r.other_device)){drop();alert(r.msg);location.reload();}}).catch(function(){});
 // النتيجة بتوصل لأنور لحالها
 var sig=ls('meaSimSig_'+ID)||'';function send(){if(!window.SIMSTAT)return;var d=SIMSTAT(),g=[code,d.lessons,d.projects,d.mistakes].join('|');if(g===sig||!(d.lessons+d.projects+d.mistakes))return;
  P.simReport(ID,code,d).then(function(r){if(r&&r.ok){sig=g;ls('meaSimSig_'+ID,g);}}).catch(function(){});}
 setInterval(send,20000);document.addEventListener('visibilitychange',function(){if(document.hidden)send();});setTimeout(send,3000);});
})();
