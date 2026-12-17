/* وضع الأستاذ بلا حساب المدير ما بيمشي */
try{if(localStorage.getItem('meaTeacher')==='1'&&!localStorage.getItem('meaAdm')){localStorage.removeItem('meaTeacher');localStorage.removeItem('meaTeacherOk');}}catch(e){}
/* 📲 المحتوى بيفتح بالتطبيق بس: إذا انفتح بمتصفّح أندرويد، منحوّلو عصفحة «افتح بالتطبيق».
   (المفتاح بينربط بالتلفون جوّا التطبيق، والمتصفّح بيعتبر تلفون تاني) */
(function(){try{var ua=navigator.userAgent||'';
 if(/MrElectroAIApp/.test(ua)||!/Android/i.test(ua))return;
 if(/[?&]web=anwar\b/.test(location.search)){localStorage.setItem('meaWeb','1');return;}
 if(localStorage.getItem('meaWeb')==='1'||localStorage.getItem('meaTeacher')==='1')return;
 var p=location.pathname.replace(/^\/mrelectroai\//,'')+location.search+location.hash;
 location.replace('/mrelectroai/open.html?go='+encodeURIComponent(p));
}catch(e){}})();

/* 📴 بلا إنترنت: منسجّل الـ Service Worker، وبيحفظ آخر نسخة من التطبيق والكتب والمختبرات */
(function(){try{
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/mrelectroai/sw.js',{scope:'/mrelectroai/'}).catch(function(){});
 function bar(){var b=document.getElementById('meaOff');
  if(navigator.onLine){if(b)b.remove();return;}
  if(b||!document.body)return;b=document.createElement('div');b.id='meaOff';
  b.textContent='📴 ما في إنترنت: عم تشتغل عالنسخة المحفوظة';
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 78px);z-index:9999;background:#2a2410;color:#f3d27e;border:1px solid #6b5a1e;border-radius:20px;padding:7px 14px;font:600 13px Readex Pro,system-ui,sans-serif;box-shadow:0 6px 20px #0008;pointer-events:none;white-space:nowrap';
  document.body.appendChild(b);}
 addEventListener('online',bar);addEventListener('offline',bar);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
}catch(e){}})();
