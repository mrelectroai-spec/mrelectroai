/* 📲 المحتوى بيفتح بالتطبيق بس: إذا انفتح بمتصفّح أندرويد، منحوّلو عصفحة «افتح بالتطبيق».
   (المفتاح بينربط بالتلفون جوّا التطبيق، والمتصفّح بيعتبر تلفون تاني) */
(function(){try{var ua=navigator.userAgent||'';
 if(/MrElectroAIApp/.test(ua)||!/Android/i.test(ua))return;
 if(/[?&]web=anwar\b/.test(location.search)){localStorage.setItem('meaWeb','1');return;}
 if(localStorage.getItem('meaWeb')==='1'||localStorage.getItem('meaTeacher')==='1')return;
 var p=location.pathname.replace(/^\/mrelectroai\//,'')+location.search+location.hash;
 location.replace('/mrelectroai/open.html?go='+encodeURIComponent(p));
}catch(e){}})();
