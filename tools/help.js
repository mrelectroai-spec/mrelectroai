/* ❓ «كيف أستخدمها؟» لكل أداة.
   الأداة بتحط قبل هالملف:
   window.HELP={id:'اسم', at:'محدّد العنصر يلّي بيجي الزر بعدو',
     ar:{t:'العنوان', s:[['🔢','خطوة','شرح'],...], ex:'مثال'}, en:{...نفس الشي بالإنجليزي},
     demo:function(){...بيعبّي مثال جاهز (اختياري)}};
   الشرح بيطلع لحالو أول مرّة بس، وبعدين من الزر. نصّو مكتوب بالإيد بالعربي والإنجليزي (translate=no). */
(function(){'use strict';
var H=window.HELP;if(!H||!H.id)return;
var EN=false;try{EN=localStorage.getItem('siteLang')==='en';}catch(e){}
var L=EN?(H.en||H.ar):H.ar,K='meaHelp_'+H.id,O=null;
var css='.hlpB{display:inline-flex;align-items:center;gap:6px;margin:6px 0 14px;padding:9px 16px;border-radius:999px;border:1px solid rgba(34,199,155,.55);background:rgba(34,199,155,.12);color:#22C79B;font:700 14px "Readex Pro",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}'
+'.hlpB.fx{position:fixed;top:max(12px,env(safe-area-inset-top));inset-inline-end:12px;margin:0;z-index:9990;background:rgba(7,15,13,.9)}'
+'.hlpO{position:fixed;inset:0;z-index:2147483600;background:rgba(2,8,6,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;font-family:"Readex Pro",system-ui,sans-serif;animation:hlpF .2s ease}'
+'.hlpS{width:100%;max-width:520px;max-height:92vh;overflow:auto;background:#0F1D1A;color:#E4F0EC;border:1px solid rgba(34,199,155,.35);border-bottom:0;border-radius:24px 24px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));animation:hlpU .26s cubic-bezier(.2,.8,.2,1)}'
+'.hlpH{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}'
+'.hlpH b{font-size:18px;line-height:1.5}'
+'.hlpX{flex:0 0 auto;width:40px;height:40px;border-radius:12px;border:1px solid #223B36;background:#152724;color:#E4F0EC;font-size:18px;cursor:pointer}'
+'.hlpL{list-style:none;margin:0;padding:0;display:grid;gap:10px}'
+'.hlpL li{display:flex;gap:12px;align-items:flex-start;background:#152724;border:1px solid #223B36;border-radius:16px;padding:12px}'
+'.hlpL i{flex:0 0 auto;font-style:normal;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:rgba(34,199,155,.14)}'
+'.hlpL li b{display:block;font-size:15px;line-height:1.5}'
+'.hlpL li span{display:block;font-size:13.5px;line-height:1.75;color:#B8D0C8}'
+'.hlpN{font:700 12px "Readex Pro",sans-serif;color:#22C79B}'
+'.hlpE{margin-top:12px;border-inline-start:3px solid #22C79B;background:rgba(34,199,155,.08);border-radius:12px;padding:11px 13px;font-size:13.5px;line-height:1.75;color:#D4E8E1}'
+'.hlpE b{color:#22C79B}'
+'.hlpF{display:flex;gap:10px;margin-top:16px}'
+'.hlpF button{flex:1 1 0;min-height:48px;border-radius:14px;font:700 15px "Readex Pro",sans-serif;cursor:pointer;padding:0 12px}'
+'.hlpG{background:#22C79B;color:#04140F;border:0}'
+'.hlpD{background:transparent;color:#22C79B;border:1px solid rgba(34,199,155,.55)}'
+'@keyframes hlpF{from{opacity:0}}@keyframes hlpU{from{transform:translateY(40px);opacity:.4}}'
+'@media(prefers-reduced-motion:reduce){.hlpO,.hlpS{animation:none}}';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function seen(){try{localStorage.setItem(K,'1');}catch(e){}}
function close(fromPop){if(!O)return;O.remove();O=null;seen();document.documentElement.style.overflow='';if(!fromPop&&history.state&&history.state.hlp)history.back();}
function open(){if(O)return;
 O=el('div','hlpO notranslate');O.setAttribute('translate','no');O.setAttribute('role','dialog');O.setAttribute('aria-modal','true');O.dir=EN?'ltr':'rtl';O.lang=EN?'en':'ar';
 var S=el('div','hlpS'),hd=el('div','hlpH'),x=el('button','hlpX','✕');x.type='button';x.setAttribute('aria-label',EN?'Close':'إغلاق');
 hd.appendChild(el('b',null,'❓ '+L.t));hd.appendChild(x);S.appendChild(hd);
 var ol=el('ol','hlpL');L.s.forEach(function(r,i){var li=el('li'),d=el('div');li.appendChild(el('i',null,r[0]));
  var n=el('span','hlpN',(EN?'Step ':'الخطوة ')+(i+1));d.appendChild(n);d.appendChild(el('b',null,r[1]));d.appendChild(el('span',null,r[2]));li.appendChild(d);ol.appendChild(li);});
 S.appendChild(ol);
 if(L.ex){var e=el('div','hlpE');e.appendChild(el('b',null,(EN?'Example: ':'مثال: ')));e.appendChild(document.createTextNode(L.ex));S.appendChild(e);}
 var f=el('div','hlpF'),g=el('button','hlpG',EN?'Got it, let’s start':'فهمت، لنبدأ');g.type='button';f.appendChild(g);
 if(typeof H.demo==='function'){var dm=el('button','hlpD',EN?'▶ Try the example':'▶ جرّب المثال');dm.type='button';dm.onclick=function(){close();setTimeout(function(){try{H.demo();}catch(e){}},60);};f.appendChild(dm);}
 S.appendChild(f);O.appendChild(S);
 O.onclick=function(ev){if(ev.target===O)close();};x.onclick=function(){close();};g.onclick=function(){close();};
 document.body.appendChild(O);document.documentElement.style.overflow='hidden';
 try{history.pushState({hlp:1},'');}catch(e){}
 setTimeout(function(){g.focus();},50);}
window.addEventListener('popstate',function(){if(O)close(true);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&O)close();});
function boot(){var st=el('style');st.textContent=css;document.head.appendChild(st);
 var b=el('button','hlpB notranslate',EN?'❓ How to use it':'❓ كيف أستخدمها؟');b.type='button';b.setAttribute('translate','no');b.onclick=open;
 var a=H.at&&document.querySelector(H.at);if(a)a.insertAdjacentElement('afterend',b);else{b.classList.add('fx');document.body.appendChild(b);}
 window.MEAHELP={open:open,close:close};
 var s=null;try{s=localStorage.getItem(K);}catch(e){}
 if(!s)setTimeout(function(){if(!document.getElementById('meaLock')&&!document.getElementById('meaGate')&&!O)open();},700);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
