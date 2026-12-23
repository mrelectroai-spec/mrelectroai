{
const $=s=>document.querySelector(s), app=$('#app'), WA='96179434479', KEY='deye125-v1';
const clone=o=>JSON.parse(JSON.stringify(o));
const get=(o,k)=>k.split('.').reduce((a,b)=>a[b],o);
const put=(o,k,v)=>{const p=k.split('.'),l=p.pop();p.reduce((a,b)=>a[b],o)[l]=v};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// الكلمات الإنجليزية والأرقام بتنقرا من الشمال لليمين جوّا النص العربي
const ar=s=>esc(s).replace(/(?:‎?-)?[A-Za-z0-9](?:(?:&amp;|[A-Za-z0-9.,:%()\/_+×=@ −-])*[A-Za-z0-9%)])?/g,m=>{const x=m.endsWith(')')&&!m.includes('(')?')':'';return `<bdi dir="ltr">${x?m.slice(0,-1):m}</bdi>${x}`});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let D={name:'',phone:'',done:{},err:{},pr:{},coach:false,t0:0,t1:0};
try{D={...D,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
let tt;const toast=s=>{const t=$('#toast');t.innerHTML=ar(s);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const IC={gear:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',tower:'<path d="M7 22 11 3h2l4 19M8 16h8M5 9h14M7 22l8-9M17 22l-8-9"/>',bat:'<rect x="6" y="4" width="12" height="18" rx="2"/><path d="M10 2h4M9 10h6M9 15h6"/>',switch:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 7v6"/>',x:'<circle cx="12" cy="12" r="10"/><path d="m9 9 6 6M15 9l-6 6"/>',node:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="m6 6 4 4M18 6l-4 4M6 18l4-4M18 18l-4-4"/>',grid4:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><path d="M6.500 14v7M3 17.500h7"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l1-1"/>',net:'<path d="M3 4h18v13h-4v3H7v-3H3zM8 4v5M12 4v5M16 4v5"/>',slide:'<path d="M2 6h20M2 12h20M2 18h20"/><circle cx="7" cy="6" r="2" fill="#1c22d6"/><circle cx="16" cy="12" r="2" fill="#1c22d6"/><circle cx="10" cy="18" r="2" fill="#1c22d6"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h5"/>',lang:'<path d="M3 3h18v15h-7l-2 3-2-3H3zM13 15l3-8 3 8M14 12h4M6 9h4M6 13h4"/>',eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',loop:'<path d="M20 10A8 8 0 0 0 5 7M4 14a8 8 0 0 0 15 3M5 2v5h5M19 22v-5h-5"/>',leaf:'<circle cx="7" cy="7" r="4"/><circle cx="17" cy="7" r="4"/><circle cx="7" cy="17" r="4"/><circle cx="17" cy="17" r="4"/>',conn:'<circle cx="5" cy="19" r="3"/><circle cx="19" cy="5" r="3"/><path d="M7 17 17 7"/>',shield:'<path d="M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5zM13 7l-3 5h4l-3 5"/>',pf:'<path d="M7 12V3h5a3 3 0 0 1 0 6H7M3 18h4l2-3 3 6 3-6 2 3h4"/>',vwq:'<path d="m8 2 4 7 4-7M3 12h18M3 15l2 6 2-5 2 5 2-6"/><circle cx="17" cy="18" r="3"/>',pq:'<path d="M9 9V2h4a2 2 0 0 1 0 4H9M3 12h18"/><circle cx="6" cy="18" r="3"/><path d="M12 21v-6h2M17 21v-6h4"/>',rt:'<circle cx="12" cy="12" r="6"/><path d="M2 16h6L16 8h6"/>',type:'<rect x="1" y="6" width="20" height="12" rx="2"/><path d="M23 10v4M5 10h4M7 10v5M12 10l2 2 2-2M14 12v3"/>',plug:'<rect x="4" y="6" width="9" height="13" rx="1"/><path d="M6 3v3M11 3v3M9 9l-2 4h3l-2 3M13 17c3 4 4 0 4-4s1-6 4-6v14"/>',power:'<path d="M12 2v9M6.500 6a8 8 0 1 0 11 0"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7v.5"/>',tou:'<path d="M5 6a10 10 0 1 0 5-4M5 2v5h5M12 8v5l-2 3"/>',inv:'<rect x="4" y="2" width="16" height="20" rx="1"/><circle cx="12" cy="9" r="3.500"/><path d="M8 17h8"/>',peak:'<path d="M2 20l5-8 2 3 4-12 6 18M2 8h20"/>',fan:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M12 10V3M14 13l6 4M10 13l-6 4"/>',ctc:'<rect x="3" y="4" width="12" height="17" rx="1"/><path d="M6 9h6M6 13h4M7 2v3M11 2v3"/><circle cx="17" cy="15" r="4"/><path d="m20 18 3 3"/>'};

/* ---------- الجهاز ---------- */
const V={S:clone(FACTORY),scr:'main',nums:false,sel:0,tap:null,guide:null,changed:null};
const fmt=k=>{const v=get(V.S,k),l=LIM[k];if(/^tou\..\.p$/.test(k))return v+'W';if(/^tou\..\.[bg]$/.test(k))return v+'%';if(k=='lith')return String(v).padStart(2,'0');return typeof v=='number'?(l&&l[3]?v.toFixed(l[3]):v)+(l?l[2]:''):v};
const at=(x,y,x2='')=>`style="left:${x}px;top:${y}px;${x2}"`;
// الواجهة الرئيسية: 4 عدّادات من 0 لـ125 kW، وخطوط بتتحرّك حسب اتجاه الطاقة
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// النقط بتمشي من ساعة وحدة، فما بتنطّ لمّا تنرسم الشاشة من جديد
let DOTS=[];
const dots=()=>{const q=calm?.5:performance.now()%2400/2400;for(const[c,p,n]of DOTS){const o=p.getPointAtLength(n*q);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}};
const grab=()=>{DOTS=[...document.querySelectorAll('.home .dot')].map(c=>{const p=c.previousElementSibling;return[c,p,p.getTotalLength()]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
function homeSVG(){
  const S=V.S,f=S.flow,pt=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y+r*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
  const arc=(x,y,q,st)=>{const e=122+296*q;return `<path d="M${pt(x,y,58,122)}A58 58 0 ${296*q>180?1:0} 1 ${pt(x,y,58,e)}" stroke="${st}" stroke-width="10" fill="none" stroke-linecap="round"/>`};
  const g=(x,y,v,ic)=>`<circle cx="${x}" cy="${y}" r="53" fill="#c3cdea"/><circle cx="${x}" cy="${y}" r="32" fill="#e2e9f2"/>${arc(x,y,1,'#26343d')}${Math.abs(v)>.4?arc(x,y,Math.min(1,Math.abs(v)/125),'url(#gg)'):''}<g transform="translate(${x} ${y})" stroke="#1d2a30" fill="none" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${ic}</g><text x="${x-36}" y="${y+65}">0</text><text x="${x+35}" y="${y+65}">125</text>`;
  const num=(x,y,v,a,u)=>`<text class="nm" x="${x}" y="${y}" text-anchor="${a}">${v.toFixed(2)}</text><text class="kw" x="${u}" y="${y+20}">kw</text>`;
  const ln=(d,v,rev)=>{const on=Math.abs(v)>.004,go=v>=0?d:rev;return `<path d="${d}" class="ln" />`+(on?`<path d="${go}" class="ln" marker-end="url(#ah)"/><circle r="5.5" fill="#2f62d9" class="dot"/>`:'')};
  const d=S.date.split('-'),wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(d[0],d[1]-1,d[2]).getDay()];
  return `<svg class="home" width="560" height="340" viewBox="0 0 560 340" aria-hidden="true"><defs><linearGradient id="gg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#45c3f3"/><stop offset="1" stop-color="#1f4fe0"/></linearGradient><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 8 4 0 8z" fill="#33507e"/></marker></defs>
  <circle cx="37" cy="22" r="13.5" fill="none" stroke="#26343d" stroke-width="3"/><path d="M37 21v8" stroke="#26343d" stroke-width="4"/><circle cx="37" cy="15" r="2.4" fill="#26343d"/>
  <text x="127" y="28" class="tp">${d[1]} ${d[2]} ${d[0]}</text><text x="212" y="27" class="tp">|</text><text x="267" y="28" class="tp">${S.clock}:55</text><text x="453" y="28" class="tp" font-weight="700">${wd}</text>
  <g transform="translate(522 21)" fill="none" stroke="#26343d" stroke-width="3"><circle r="6"/><circle r="12.5"/><g stroke-width="5">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-13v-3" transform="rotate(${a})"/>`).join('')}</g></g><path d="M28 43H540" stroke="#76838a" stroke-width="1.5"/>
  ${g(88,109,f.pv,'<path d="M-18-12h36l6 21h-48zM-21-2h42M-7-12l-2 21M7-12l2 21M-14 14h28"/>')}${g(473,109,f.gridOn?f.grid:0,'<path d="M-13 23-4-20h8l9 43M-19-12h38M-21-1h42M-10 9 13 23M10 9-13 23M-4-20 8-1M4-20-8-1"/>')}
  ${g(88,260,f.bat,'<rect x="-23" y="-7" width="46" height="21" rx="2"/><path d="M-18-7v-4h9v4M9-7v-4h9v4M-14 2h7M7 2h7M10.500-1.500v7"/>')}${g(473,260,f.load,'<path d="M-23 3 0-17 23 3M-16-2v19h32V-2"/><path d="m3-9-8 13H3l-3 9 8-13H1z" fill="#1d2a30" stroke-width="1"/>')}
  ${ln('M164 110H268Q273 110 273 116V150',f.pv,'')}${ln('M400 110H294Q288 110 288 116V152',f.gridOn?f.grid:0,'M288 152V116Q288 110 294 110H398')}${f.gridOn?'':'<g transform="translate(354 110)"><circle r="8.500" fill="#d3404a"/><path d="m-3.500-3.500 7 7m0-7-7 7" stroke="#fff" stroke-width="2.500"/></g>'}
  ${ln('M164 260H268Q273 260 273 254V218',f.bat,'M273 216V254Q273 260 268 260H166')}${ln('M288 216V254Q288 260 294 260H400',f.load,'')}${ln('M372 186H330',f.gen,'')}
  <rect x="238" y="157" width="87" height="57" rx="13" fill="${f.alarm?'#d3404a':'#1f63ee'}"/><text x="282" y="196" class="on" ${f.code?'style="font-size:25px"':''}>${f.code||(f.alarm?'!':'ON')}</text>
  <g transform="translate(395 186)" stroke="#1d2a30" stroke-width="2.600" fill="none"><rect x="-18" y="-11" width="36" height="20" rx="2"/><path d="M-14 13h28M-15-18h8M7-18h8"/><path d="m2-8-7 8h5l-2 7 7-8H0z" fill="#1d2a30" stroke="none"/></g>
  ${num(154,138,f.pv,'start',185)}${num(406,138,f.gridOn?f.grid:0,'end',382)}${num(155,287,f.bat,'start',185)}${num(407,287,f.load,'end',382)}<text class="nm sm2" x="397" y="217" text-anchor="middle">${f.gen.toFixed(2)}</text><text class="kw" x="399" y="232">kw</text>
  <text x="34" y="337">${Math.round(f.soc)}%</text><text x="154" y="337">${Math.round(f.soc)}%</text></svg>`}
function elHTML(e,i){
  const a=e.key?`data-k="${e.key}"`:'',st=(w,h)=>`${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}`,on=e.key&&e.key[0]!='_'?get(V.S,e.key):e.key=='_lock'&&V.S.lock;
  switch(e.k){
  case't':return `<div class="e ${e.m?'m':''} ${e.c?'v':''} ${e.cl||''}" ${at(e.x,e.y,(e.z?`font-size:${e.z}px;`:'')+(e.w?`font-weight:${e.w};`:''))}>${esc(e.s)}</div>`;
  case'c':return `<button class="e c hit ${on?'on':''}" ${a} data-t="c" ${at(e.x,e.y)} aria-label="${esc(e.s||e.key)}"><span class="bx ${e.o?'rd':''}"></span><span>${esc(e.s||'')}</span></button>`;
  case'r':return `<button class="e c hit ${on===e.v?'on':''}" ${a} data-t="r" data-v="${esc(e.v)}" ${at(e.x,e.y,e.bar?`width:${e.bar}px;height:44px;background:#f3f2de;border-radius:22px;padding-left:8px`:'')}><span class="bx rd"></span><span>${esc(e.s)}</span></button>`;
  case'b':return `<button class="e b ${e.r?'r':''} ${e.sm?'sm':''} ${on?'on':''}" ${a} data-t="c" ${at(e.x,e.y,st(e.w,e.h))}><span class="bx"></span><span>${esc(e.s)}</span></button>`;
  case'f':return `<button class="e f ${e.col?'col':''} ${e.nb?'nb':''} ${e.ctr?'ctr':''} ${e.sm?'sm':''}" ${a} data-t="${e.cyc?'cyc':'f'}" ${e.cyc?`data-c="${e.cyc}"`:''} ${at(e.x,e.y,st(e.w,e.h))} aria-label="${esc(e.s||e.key)}">${e.s?`<span>${esc(e.s)}</span>`:''}<span class="v">${esc(fmt(e.key))}${e.sel?'  ⌄':''}</span>${e.k2?`<span class="v hit" data-k="${e.k2}" data-t="f" style="position:relative">${esc(fmt(e.k2))}</span>`:''}</button>`;
  case'i':return `<button class="e i" data-go="${e.go}" ${at(e.x,e.y)}><svg viewBox="0 0 24 24">${IC[e.ic]}</svg>${esc(e.s)}</button>`;
  case'p':return `<div class="p" ${at(e.x,e.y,st(e.w,e.h))}></div>`;
  case'gear':return `<button class="e i hit" data-go="${e.go}" ${at(e.x+14,e.y+22,'width:44px;margin-left:-22px')} aria-label="Setting"><svg style="width:42px;height:42px;padding:8px" viewBox="0 0 24 24">${IC.gear}</svg></button>`;
  case'n':return `<button class="p node ${e.go?'go':''} ${e.big?'big1':''}" ${e.go?`data-go="${e.go}"`:'data-ro="1"'} ${at(e.x,e.y,st(e.w,e.h)+'border:0;font-family:inherit')}><b>${esc(e.s)}</b><span class="${e.big?'v':'v'}">${esc(e.v)}</span></button>`;
  case'pill':return `<div class="e m pill" ${at(e.x,e.y)}>${e.s}</div>`;
  case'chart':return `<div class="e" ${at(e.x,e.y)}><svg width="42" height="36" viewBox="0 0 42 36" fill="none" stroke="#3a3fd0" stroke-width="3"><path d="M2 2v30h38M12 27V15M20 27v-8M28 27V12M36 27V7"/></svg></div>`;
  case'clock':return `<button class="e f ctr" data-k="clock" data-t="f" ${at(e.x,e.y,st(e.w,70))}><span class="v big">${V.S.clock.replace(':',' : ')} : 54</span></button>`;
  case'bright':return `<button class="e" data-k="bright" data-t="f" ${at(e.x,e.y,st(e.w,70))}><span class="v">Brightness</span><span style="display:block;height:18px;border-radius:9px;background:#c5cbd0;margin:4px 0"><span style="display:block;height:18px;border-radius:9px;background:#1c22d6;width:${V.S.bright}%"></span></span><span style="display:flex;justify-content:space-between"><span>0%</span><span>${V.S.bright}%</span></span></button>`;
  case'std':return `<button class="e f" data-k="gstd" data-t="f" ${at(e.x,e.y,st(e.w,96)+'flex-direction:column;justify-content:center;gap:12px')}><span class="v" style="font-size:29px;font-weight:700">${V.S.gstd?'Standard '+V.S.gstd:'General Standard'}</span><span>${V.S.gstd}/37</span></button>`;
  case'bar':return `<div class="e barx" ${at(e.x,e.y,st(e.w,e.h))}></div>`;
  case'hr':return `<div class="e" ${at(e.x,e.y,'width:530px;height:2px;background:#8b9196')}></div>`;
  case'slave':return `<div class="p" ${at(e.x,e.y-28,st(e.w,56))}></div><button class="e v hit" data-k="role" data-t="f" ${at(e.x+50,e.y,'font-size:29px;font-weight:700;width:220px')}>${V.S.role}</button><button class="e v hit" data-k="addr" data-t="f" ${at(e.x+390,e.y,'font-size:29px;font-weight:700;width:70px')}>${String(V.S.addr).padStart(2,'0')}</button>`;
  case'meter':return `<button class="e f col" data-k="meter" data-t="f" ${at(e.x,e.y,st(e.w,76))}><span>Meter Select</span><span class="v" style="text-align:center;font-weight:700">${V.S.meter}</span></button>`;
  case'btn':return `<button class="e f ctr" data-act="${e.act}" ${at(e.x,e.y,st(e.w,40))}><span class="v" style="font-weight:600;font-size:20px">${e.s}</span></button>`;
  case'home':return homeSVG();
  case'h':return `<button class="hs" ${e.go?`data-go="${e.go}"`:`data-msg="${esc(e.msg)}"`} style="left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px" aria-label="${e.s}"></button>`;
  case'curve':return `<div class="p" ${at(e.x,e.y,st(e.w,e.h))}><svg width="440" height="220" fill="none" stroke="#1c22d6" stroke-width="3"><path stroke="#777" stroke-width="2" d="M40 15v175h380"/><path d="M50 185Q200 170 270 90T400 30"/></svg></div><div class="e" ${at(68,86)}>I/A</div><div class="e" ${at(452,276)}>U/V</div>`}
  return''}
const badge=(x,y,n)=>`<button class="n ${V.sel===n?'on':''}" data-n="${n}" style="left:${x}px;top:${y}px" aria-label="${n}">${n}</button>`;
function badgePos(e){if(e.b)return e.b;if(e.k=='i')return[e.x+30,e.y-27];if(e.k=='gear')return[e.x-14,e.y];if(e.k=='n')return[e.x+13,e.y+13];if(e.k=='t')return e.m?[e.x,e.y-(e.s.includes('\n')?34:21)]:[Math.max(13,e.x-15),e.y-(e.x<30?11:0)];if(e.k=='pill')return[e.x-46,e.y];if(e.k=='chart')return[e.x+20,e.y-28];
  if(e.k=='c')return[e.x+3,e.y-15];if(e.k=='r')return[e.x+(e.bar?6:3),e.y-16];if(e.k=='b')return[e.x+2,e.y-14];if(e.k=='slave')return[e.x+4,e.y-20];if(e.k=='clock'||e.k=='std'||e.k=='meter'||e.k=='bright')return[e.x+3,e.y-30];return[e.x+1,e.y-(e.h||38)/2+(e.s?9:3)]}
function draw(){
  const box=$('.lcd');if(!box)return;const s=SCREENS[V.scr],els=s.el(V.S);
  box.className='lcd'+(V.nums?' num':'');
  let h=s.title?`<div class="e ttl">${esc(s.title)}${s.sub?`<em> | ${esc(s.sub)}</em>`:''}</div><button class="e bk" data-back="1" aria-label="Back">&lt;</button>`:'';
  h+=els.map(elHTML).join('');
  if(s.tabs)h+=`<div class="tabs">${s.tabs.map(([t,id])=>`<button data-go="${id}" data-tab="1" class="${id==V.scr?'on':''}">${esc(t)}</button>`).join('')}</div>`;
  if(V.nums){h+=els.filter(e=>e.n>0).map(e=>badge(...badgePos(e),e.n)).join('')}
  box.innerHTML=h;grab();
  if(V.nums&&s.tn){const r=box.getBoundingClientRect(),k=r.width/560;box.querySelectorAll('.tabs button').forEach((b,i)=>{if(!s.tn[i])return;const q=b.getBoundingClientRect();box.insertAdjacentHTML('beforeend',badge((q.left-r.left)/k+q.width/k/2,(q.top-r.top)/k-1,s.tn[i]))})}
  leds();
}
function leds(){const L=document.querySelectorAll('.leds i'),f=V.S.flow;if(L.length){L[0].className=f.pv>0?'on':'';L[1].className=f.gridOn?'on':'';L[2].className=f.alarm?'':'on';L[3].className=f.alarm?'red':''}}
const device=()=>`<div class="dev"><div class="leds">${['DC','AC','Normal','Alarm'].map(x=>`<span><i></i>${x}</span>`).join('')}</div><div class="fit"><div class="lcd"></div></div><div class="keys">${['Esc','Up','Down','Enter'].map(x=>`<button data-key="${x}">${x}</button>`).join('')}</div></div>`;
const fitRO=new ResizeObserver(es=>{for(const e of es){const w=e.contentRect.width,l=e.target.firstElementChild;l.style.transform=`scale(${w/560})`}draw()});
function mount(){fitRO.disconnect();const f=$('.fit');if(!f)return;f.style.aspectRatio='560/340';const w=f.clientWidth;f.firstElementChild.style.transform=`scale(${w/560})`;fitRO.observe(f)}
const nav=id=>{V.scr=id;draw();V.onNav&&V.onNav(id)};
const setv=(k,v)=>{if(window.DEMO)return noSave();if(V.S.lock&&k!='lock')return toast('التعديل مقفول. بتفكّو من صفحة Reset');put(V.S,k,v);V.live&&V.flow();draw();V.changed&&V.changed()};
// ربط الأزرار
app.addEventListener('click',ev=>{
  const t=ev.target,box=t.closest('.lcd'),key=t.closest('[data-key]');
  if(key){if(V.nums||(V.tap&&!V.find))return;const s=SCREENS[V.scr],k=key.dataset.key;
    if(k=='Esc')s.back&&nav(s.back);else if(k=='Enter')toast('محفوظ');
    else if(V.scr=='gtype'){const d=k=='Up'?1:-1;setv('gstd',(V.S.gstd+d+38)%38)}
    else if(s.tabs){const i=s.tabs.findIndex(x=>x[1]==V.scr)+(k=='Up'?-1:1);s.tabs[i]&&nav(s.tabs[i][1])}return}
  if(!box)return;
  if(V.tap&&!(V.find&&t.closest('[data-go],[data-back]'))){const r=box.getBoundingClientRect(),k=r.width/560;return V.tap((ev.clientX-r.left)/k,(ev.clientY-r.top)/k,t)}
  const n=t.closest('.n');if(n)return V.pick&&V.pick(+n.dataset.n);
  if(V.nums){const r=box.getBoundingClientRect(),k=r.width/560,m=nearest((ev.clientX-r.left)/k,(ev.clientY-r.top)/k,t);return m&&V.pick&&V.pick(m)}
  if(t.closest('[data-back]'))return nav(SCREENS[V.scr].back);
  const g=t.closest('[data-go]');if(g)return nav(g.dataset.go);
  const ms=t.closest('[data-msg]');if(ms)return toast(ms.dataset.msg);
  if(t.closest('[data-ro]'))return toast('هيدي قراءة بس');
  if(t.closest('[data-act]')){V.S.ctdone=true;V.S.ctcheck=true;return draw()}
  const f=t.closest('[data-k]');if(!f)return;const k=f.dataset.k,ty=f.dataset.t;
  if(k=='_reset')return keypad('كلمة سر Factory Reset','',v=>{if(v!='9999')return'كلمة السر غلط';if(window.DEMO)return void noSave();const fl=V.S.flow,fa=V.S.faults;V.S=clone(FACTORY);V.S.flow=fl;V.S.faults=fa;V.live&&V.flow();draw();V.changed&&V.changed();toast('رجع لإعدادات المصنع')});
  if(k=='_lock')return keypad('كلمة سر القفل','',v=>{if(v!='7777')return'كلمة السر غلط';if(window.DEMO)return void noSave();V.S.lock=!V.S.lock;draw();V.changed&&V.changed();toast(V.S.lock?'انقفل التعديل':'انفكّ القفل')});
  if(ty=='c')return setv(k,!get(V.S,k));if(ty=='r')return setv(k,f.dataset.v);
  if(ty=='cyc'){const c=f.dataset.c.split(',');return setv(k,c[(c.indexOf(get(V.S,k))+1)%c.length])}
  if(CYCLE[k]){const c=CYCLE[k];return setv(k,c[(c.indexOf(get(V.S,k))+1)%c.length])}
  if(V.S.lock)return toast('التعديل مقفول. بتفكّو من صفحة Reset');
  if(k=='date')return toast('التاريخ مظبوط');
  if(k=='clock'||/\.t$/.test(k))return keypad('الوقت: 4 أرقام، ساعة ودقيقة',get(V.S,k).replace(':',''),v=>{if(!/^([01]\d|2[0-3])[0-5]\d$/.test(v))return'اكتب 4 أرقام، متل 1420';setv(k,v.slice(0,2)+':'+v.slice(2))});
  if(['ip','mask','gw'].includes(k))return keypad(k=='ip'?'IP Address':k=='mask'?'Subnet Mask':'Gateway',get(V.S,k),v=>{if(!/^(\d{1,3}\.){3}\d{1,3}$/.test(v)||v.split('.').some(x=>x>255))return'العنوان مش مظبوط';setv(k,v)},1);
  const l=/^tou\..\.p$/.test(k)?[0,137500,'W']:/^tou/.test(k)?[0,100,'%']:LIM[k];if(!l)return;
  keypad(`من ${l[0]} لـ ${l[1]}${l[2]}`,String(get(V.S,k)),v=>{const x=+v;if(v===''||isNaN(x)||x<l[0]||x>l[1])return`لازم بين ${l[0]} و ${l[1]}`;setv(k,+x.toFixed(l[3]||0))},1);
});
function nearest(x,y,t){const s=SCREENS[V.scr];if(s.tn&&y>284&&s.tabs){const b=$('.lcd').getBoundingClientRect(),i=[...document.querySelectorAll('.lcd .tabs button')].findIndex(q=>{const r=q.getBoundingClientRect(),X=b.left+x*b.width/560;return X>=r.left&&X<=r.right});if(y>297)return s.tn[i]||0}
  let best=0,bd=1e9;for(const e of hits(s))if(x>=e.x0&&x<=e.x1&&y>=e.y0&&y<=e.y1){const d=Math.hypot(x-(e.x0+e.x1)/2,y-(e.y0+e.y1)/2);if(d<bd){bd=d;best=e.n}}
  if(!best)for(const e of hits(s)){const d=Math.hypot(Math.max(e.x0-x,0,x-e.x1),Math.max(e.y0-y,0,y-e.y1));if(d<60&&d<bd){bd=d;best=e.n}}return best}
// مساحة كل خانة مرقّمة، من العناصر المرسومة نفسها
function hits(s){const box=$('.lcd'),r=box.getBoundingClientRect(),k=r.width/560,out=[];const add=(el,n)=>{const q=el.getBoundingClientRect(),m=8;out.push({n,x0:(q.left-r.left)/k-20,x1:(q.right-r.left)/k+m,y0:(q.top-r.top)/k-20,y1:(q.bottom-r.top)/k+m})};
  const kids=[...box.children].slice(s.title?2:0);let j=0;for(const e of s.el(V.S)){if(e.n&&e.k!='p')add(kids[j],Math.abs(e.n));j+=e.k=='slave'||e.k=='curve'?3:1}
  if(V.scr=='tou'){const X=[[2,8,92],[3,98,206],[4,212,284],[5,290,372],[6,392,432],[7,454,494],[8,514,554]];for(const[n,a,b]of X)out.push({n,x0:a,x1:b,y0:92,y1:334})}
  return out}
function keypad(title,val,ok,dot){
  let v='',first=val;const p=$('#pop');const show=()=>{p.querySelector('.disp').textContent=v||first||' '};
  p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="لوحة الأرقام"><div class="top"><h2>${ar(title)}</h2><button class="x" data-c="x" aria-label="سكّر">×</button></div><div class="disp"></div><p class="why" id="kerr" hidden></p><div class="pad">${[1,2,3,4,5,6,7,8,9,dot?'.':'',0,'⌫'].map(x=>x===''?'<span></span>':`<button data-c="${x}">${x}</button>`).join('')}</div><div class="row"><button class="btn go" data-c="ok">OK</button></div></div></div>`;
  show();p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(e.target.classList.contains('sheet')||c=='x'){p.innerHTML='';return}if(!c)return;
    if(c=='ok'){const r=ok(v||first);if(r){const k=$('#kerr');k.hidden=false;k.innerHTML=ar(r);v='';first='';show()}else p.innerHTML='';return}
    if(c=='⌫'){v=v?v.slice(0,-1):String(first).slice(0,-1);first=''}else if(v.length<15)v+=c;show()}}

/* ---------- لوحة التحكّم: شمس، بيت، دولة، موتور ---------- */
const KN={pv:['الشمس',137],load:['سحب البيت',125]};
const panel=()=>`<section class="pan" aria-label="لوحة التحكّم">${Object.entries(KN).map(([k,[t,m]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="0" aria-valuemax="${m}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}
  <div class="kb"><button class="tg" data-sw="grid"><i></i><b></b></button><span>الدولة</span></div><div class="kb"><button class="tg" data-sw="gen"><i></i><b></b></button><span>الموتور</span></div><p id="nt_"></p></section>`;
function power(){
  const S=V.S,f=S.flow;f.ctl??={pv:f.pv,load:f.load,grid:f.gridOn,gen:f.gen>0};const c=f.ctl;V.live=true;V.force=S.force;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const q=c[k]/KN[k][1];e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=Math.round(c[k])+' kW';e.setAttribute('aria-valuenow',Math.round(c[k]))}
    for(const k of['grid','gen']){const e=$(`[data-sw=${k}]`);e.classList.toggle('on',c[k]);e.setAttribute('aria-pressed',c[k]);e.querySelector('b').textContent=k=='grid'?(c[k]?'موجودة':'مقطوعة'):(c[k]?'داير':'واقف')}};
  const sig=o=>[o.pv,o.load,o.bat,o.grid,o.gen].map(v=>v.toFixed(2)).join()+Math.round(f.soc)+o.gridOn+o.code+o.alarm;
  V.flow=(dt=0)=>{const S=V.S;
    if(S.force!==V.force){c.gen=S.force;V.auto=false;V.force=S.force}
    if(!c.grid&&S.genSignal&&S.genPort=='Generator Input'&&!S.genOnGrid&&S.batt!='No Battery'){const r=curRow(S),stop=Math.min(S.genStop,r?r.g-1:100);if(f.soc>S.genStart)V.noAuto=false;if(!c.gen&&!V.noAuto&&f.soc<=S.genStart){c.gen=true;V.auto=true}else if(c.gen&&V.auto&&f.soc>=stop){c.gen=false;V.auto=false}}
    else if(V.auto&&c.gen){c.gen=false;V.auto=false}
    const o=energy(S,c,f);
    if(o.code&&f.code!=o.code)S.faults.unshift([o.code,'BAT1_VoltLow_Fault',S.date.slice(5)+' '+S.clock]);
    if(dt&&S.batt!='No Battery')f.soc=Math.max(0,Math.min(100,f.soc-o.bat*dt/BAT_KWH*100));
    Object.assign(f,o);const lim=V.lim&&f.grid>V.lim?`انتبه: السحب ${f.grid.toFixed(1)} kW، والاشتراك بيحمل ${V.lim}. الديجنتير رح ينزل. `:'';
    const n=$('#nt_');if(n){const h=ar(lim+(V.auto&&c.gen?`الجهاز شغّل الموتور لحالو عند ${S.genStart}%. `:'')+o.note);if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lim||o.alarm))}
    ui();const s=sig(o);if(s!==V.sig){V.sig=s;if(['main','batread','grid','fault'].includes(V.scr)&&!V.down)draw();else leds()}};
  app.querySelectorAll('.knob').forEach(e=>{const k=e.dataset.kn,m=KN[k][1];let la=0;const an=ev=>{const r=e.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI};
    const set=v=>{c[k]=Math.max(0,Math.min(m,v));V.flow()};
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);la=an(ev);e.focus({preventScroll:true})};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const n=an(ev);let dA=n-la;if(dA>180)dA-=360;if(dA<-180)dA+=360;la=n;set(c[k]+dA/270*m)};
    e.onpointerup=e.onpointercancel=()=>{c[k]=Math.round(c[k]);V.flow();V.changed&&V.changed()};
    e.onkeydown=ev=>{const s={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[ev.key];if(s){ev.preventDefault();set(Math.round(c[k])+s)}}});
  app.querySelectorAll('[data-sw]').forEach(e=>e.onclick=()=>{const k=e.dataset.sw;c[k]=!c[k];if(k=='gen'){V.auto=false;V.noAuto=!c.gen}V.flow();V.changed&&V.changed()});
  V.sig='';V.flow();
}
app.addEventListener('pointerdown',e=>{if(e.target.closest('.lcd'))V.down=true});
for(const x of['pointerup','pointercancel'])addEventListener(x,()=>setTimeout(()=>{V.down=false},60));
// كل ثانية = 3 دقايق حقيقية للبطارية
setInterval(()=>{if(V.live&&!document.hidden)V.flow(.05)},1000);

/* ---------- الصفحات ---------- */
const go=(f,...a)=>{V.live=false;V.lim=0;V.auto=V.noAuto=false;V.tap=null;V.find=false;V.nums=false;V.sel=0;V.pick=null;V.changed=null;V.onNav=null;$('#pop').innerHTML='';f(...a);scrollTo(0,0)};
const top_=(t,sub)=>`<div class="top"><button class="x" data-h="home" aria-label="رجوع">›</button><h2>${ar(t)}</h2>${sub?`<small>${ar(sub)}</small>`:''}</div>`;
const isOpen=i=>(D.coach&&!window.DEMO)||i==0||D.done[LESSONS[i-1].id];
const nDone=()=>LESSONS.filter(l=>D.done[l.id]).length, pDone=()=>PROJECTS.filter(p=>D.pr[p.id]?.ok).length;
const pOpen=i=>D.coach||(nDone()==LESSONS.length&&(i==0||D.pr[PROJECTS[i-1].id]?.ok));
function on(sel,f){app.querySelectorAll(sel).forEach(b=>b.addEventListener('click',()=>f(b)))}
function back(){on('[data-h=home]',()=>go(home))}

// العينة المجانية: باقي الدروس مش موجودة بالملف أصلاً، بس أساميها
const DM=window.DEMO, LOCK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const lockLi=n=>`<button class="li pay" data-pay="1"><i>${LOCK}</i><b>${ar(n)}</b></button>`;
// العينة: بيتفرّج وبيغيّر، بس الحفظ بالنسخة الكاملة
const noSave=()=>{setTimeout(()=>{const p=$('#pop'),k=window.GATE?.inapp;p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="ما انحفظ"><h2>ما انحفظ التعديل</h2><p>${ar(k?'فيك تتفرّج عكل شي بالجهاز. الحفظ بدّو مفتاح.':'فيك تتفرّج عكل شي بالجهاز. لتحفظ وتبرمج، لازم تكون مشترك بالنسخة الكاملة.')}</p><div class="row"><button class="btn go" data-c="buy">${k?'معي مفتاح':'بدي النسخة الكاملة'}</button><button class="btn" data-c="x">كمّل تفرّج</button></div></div></div>`;p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(c=='buy')return go(pay,'save');if(c=='x'||e.target.classList.contains('sheet'))p.innerHTML=''}},0)};
function pay(why){
  const all=nDone()==LESSONS.length,er=Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0);
  const t=`مرحبا، ${D.name?'أنا '+D.name+'. ':''}${all?'خلّصت':'جرّبت'} عينة تعلّم برمجة Deye 125 kW (${nDone()} من ${LESSONS.length}، أغلاط ${er}) وبدي النسخة الكاملة.`;
  const G=window.GATE,buy=`<a class="btn go" id="buy" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(t)}">بدي النسخة الكاملة</a><p class="dim" style="text-align:center">بيفتح واتساب مع أنور.</p>`,
    key=!G?'':G.web?`<a class="btn" href="${G.openUrl}">معك مفتاح؟ افتحو بالتطبيق</a>`:`<label>معك مفتاح؟ حطّو هون<input class="tx" id="ky" dir="ltr" placeholder="MEA-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-align:center"></label><p id="kyE" class="miss" style="border:0" hidden></p><div class="row"><button class="btn go" id="kyG">افتح النسخة الكاملة</button></div>`;
  // جوّا التطبيق: ما في شراء ولا روابط دفع (Google Play)
  app.innerHTML=top_('النسخة الكاملة')+`<h1 style="margin:18px 0 8px">${why=='save'?(G?.inapp?'الحفظ بدّو مفتاح':'الحفظ بالنسخة المدفوعة'):all?'خلّصت العينة':G?.inapp?'هيدا الدرس بدّو مفتاح':'هيدا الدرس بالنسخة المدفوعة'}</h1><p>${ar(DM.pitch)}</p><ul class="pl">${DM.get.map(x=>`<li>${ar(x)}</li>`).join('')}</ul>${G?.inapp?'':buy}${key}${all?'':'<div class="row"><button class="btn" id="cn">كمّل العينة</button></div>'}`;
  $('#kyG')?.addEventListener('click',async()=>{const b=$('#kyG'),e=$('#kyE');b.disabled=true;b.textContent='عم نفحص المفتاح…';const x=await G.unlock($('#ky').value);if(x.ok)return location.reload();b.disabled=false;b.textContent='افتح النسخة الكاملة';e.hidden=false;e.innerHTML=ar(x.msg)});
  back();$('#cn')?.addEventListener('click',()=>go(learn,LESSONS.findIndex(l=>!D.done[l.id])))}
const GROUPS=[['الواجهة',['main','batread','grid','setting']],['Basic Setup',['basic','time','lang','display','reset']],['Grid Setup',['gridsetup','gtype','connect','reconnect','ip','ipf','fw','fwu','vw','vq','pq','ppf','lvrt']],['Battery Setup',['battery','battype','batparam','charge','chparam','shutdown']],['System Mode',['system','limited','tou','sysmode']],['المولّد والأعطال والشبكة',['gen','quick','fault','net']],['Advance',['advance','multi','pshave','wind','ct']]];
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);V.S=clone(FACTORY);V.scr='main';
  app.innerHTML=`${window.GATE?'<a class="bk2" href="../../app/#tools">› التطبيق</a>':''}<h1 id="ttl" style="margin:8px 0 10px">${ar('تعلّم برمجة Deye 125 kW')}</h1>${DM?'<p class="tag" style="margin:0 0 4px">عينة مجانية</p>':''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>اسمك<input class="tx" id="nm" autocomplete="name"></label><label>رقم الواتساب (إذا بدّك)<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">بلّش التعلّم</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?'كمّل: '+ar(LESSONS[nx].name):DM?'افتح النسخة الكاملة':p<5?'كمّل المشاريع':'شوف نتيجتك'}</button></div><div class="row"><button class="btn" id="rep">نتيجتي</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:LESSONS.length)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>الصفحات</b><span>${d} / ${DM?DM.total:LESSONS.length}</span></summary><div class="in">${GROUPS.map(([t,ids])=>{const n=ids.filter(x=>D.done[x]).length;return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${n} / ${ids.length}</span></summary>${ids.map(id=>{const i=LESSONS.findIndex(l=>l.id==id),l=LESSONS[i];return i<0?lockLi(DM.more[id]):`<button class="li ${D.done[id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`}).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>المشاريع</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-p="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):'<p class="dim">بيفتحوا لمّا تخلّص كل الصفحات.</p>'}</details>
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكي للتدريب من MrElectroAI، مش من شركة Deye. الأرقام بالمشاريع للتمرين. عند الزبون، خود الأرقام من كتاب الجهاز والبطارية. وفي 8 صفحات شكلها تقريبي من كتاب الجهاز.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفتوح</p>':''}`;
  mount();power();
  const st=()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أول')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);D.t0=Date.now();save();go(learn,0)};
  $('#start')?.addEventListener('click',st);
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-p]',b=>go(project,+b.dataset.p));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الصفحات مفتوحة':'سكّر وضع المدرّب')}});
}
function learn(i){
  const l=LESSONS[i],N=l.n.length;V.S=clone(FACTORY);V.scr=l.id;V.nums=true;
  app.innerHTML=top_(l.name,`${i+1} / ${LESSONS.length}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">يلّي قبل</button><button class="btn" id="nt">يلّي بعد</button></div><div class="row"><button class="btn go" id="quiz">هات الأسئلة</button><button class="btn" id="tryit">جرّبها بإيدك</button></div>`;
  mount();back();
  V.pick=n=>{V.sel=n;draw();const x=l.n[n-1];$('#exp').innerHTML=`<i>${n}</i><div><b>${ar(x[0])}</b><small>${n} من ${N}</small><p>${ar(x[1])}</p></div>`;$('#pv').disabled=n==1;$('#nt').disabled=n==N};
  V.pick(1);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=e=>{V.nums=!V.nums;V.scr=l.id;e.target.textContent=V.nums?'جرّبها بإيدك':'رجّع الأرقام';$('#pv').disabled=$('#nt').disabled=!V.nums;if(V.nums)V.pick(V.sel);else draw()};
  $('#quiz').onclick=()=>go(quiz,i);
}
// أسئلة الصفحة + مراجعة: بيبلّش من الواجهة وبيفتّش عن خانة من صفحة قديمة
const REVIEW=LESSONS.map(l=>l.id=='main'?[]:l.tap.filter(t=>t[2]!==0&&!(SCREENS[l.id].tn||[]).includes(t[0])&&!SCREENS[l.id].el(FACTORY).some(e=>e.n===t[0]&&(e.go||e.k=='chart'))));
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap((o,j)=>REVIEW[j].map(t=>({t,l:o,find:true})));
  const qs=[...shuffle(l.tap.map(t=>({t,l}))),...shuffle(old).slice(0,i<6?1:2)];let k=0,bad=[];
  const next=()=>{V.tap=null;V.find=false;if(k>=qs.length)return end();const it=qs[k],[want,label]=it.t;
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.find?'<span class="tag">مراجعة: فوت من الواجهة ولاقي الخانة</span>':''}<p class="q">${ar(label)}</p>`+device()+'<div id="fb"></div>';
    back();scrollTo(0,0);V.S=clone(FACTORY);V.scr=it.find?'main':l.id;V.nums=false;V.find=!!it.find;mount();
    V.tap=(x,y,t)=>{if(it.find&&V.scr=='main')return toast('فوت عالصفحة الصح أول');const n=nearest(x,y,t);if(!n)return toast('اكبس عخانة من الشاشة');
      const cur=LESSONS.find(o=>o.id==V.scr);if(!cur)return toast('هيدي مش الصفحة. فتّش بغير محل');
      const ok=V.scr==it.l.id&&n===want,x_=cur.n[n-1];V.tap=()=>{};V.find=false;V.sel=n;$('.lcd').insertAdjacentHTML('beforeend',badge(x,y,ok?'✓':'✗'));
      if(!ok){bad.push(label);const E=D.err[it.l.id]??={};E[label]=(E[label]||0)+1;save()}
      $('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صح':'غلط'}</b><br>${ar(ok?`${x_[0]}: ${x_[1]}`:`كبست على ${x_[0]}${it.find?' بصفحة '+cur.name:''}. هيدي: ${x_[1]}`)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'يلّي بعدو':'خلّصت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})}};
  const end=()=>{const ok=!bad.length;D.tries??={};D.tries[l.id]=(D.tries[l.id]||0)+(D.done[l.id]?0:1);if(ok)D.done[l.id]=true;save();
    if(ok){const m=i+1<LESSONS.length;if(!m&&DM)return go(pay);m?go(learn,i+1):go(project,Math.max(0,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)));return toast(m?'كلها صح. هيدي الصفحة يلّي بعدها':'خلّصت كل الصفحات. بلّشوا المشاريع')}
    app.innerHTML=top_(l.name)+`<h1 style="margin:24px 0 8px">في ${bad.length} غلط</h1><p>لازم كلها صح لتنتقل. راجع الشرح لهالأسئلة:</p>${bad.map(b=>`<div class="miss">${ar(b)}</div>`).join('')}<div class="row"><button class="btn go" id="r">ارجع للشرح</button><button class="btn" id="g">عيد الأسئلة</button></div>`;
    back();$('#r')?.addEventListener('click',()=>go(learn,i));$('#g')?.addEventListener('click',()=>go(quiz,i));scrollTo(0,0)};
  next();
}
const initP=q=>({...clone(FACTORY),...clone(q.init)});
function project(i){
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false};V.S=P.S&&!P.ok?clone(P.S):initP(q);V.scr='main';
  app.innerHTML=top_(q.name,`مشروع ${i+1} / 5`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>المطلوب وورقة الجهاز</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">افحص شغلي</button><button class="btn" id="re">من الأول</button></div><div id="res" aria-live="polite"></div>`;
  mount();back();V.changed=()=>{P.S=clone(V.S);save()};V.lim=q.lim||0;power();
  $('#re').onclick=()=>{V.S=initP(q);V.scr='main';P.S=null;save();V.auto=false;power();draw();$('#res').innerHTML='';toast('رجع الجهاز متل ما استلمتو')};
  $('#chk').onclick=()=>{const S=V.S,fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!c[0](S)),I=initP(q),g=GUARD.filter(k=>S[k]!==I[k]);if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(g.length)P.guard=(P.guard||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(g.length?1:0);
    if(!bad){P.ok=true;P.S=null;if(pDone()==5&&!D.t1)D.t1=Date.now();save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج صح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع يلّي بعدو':'شوف نتيجتك وابعتها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صح ${tot-bad} من ${tot}</h2>${g.length?`<div class="miss"><b>غيّرت حماية ممنوع تنلمس.</b> ${ar('كبسة «من الأول» بترجّعها.')}</div>`:''}${names?fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[1])}</b><span></span></summary><p class="dim">راجع صفحة: ${ar(LESSONS.find(l=>l.id==c[2]).name)}</p></details>`).join(''):`<p>${ar('بعد في أغلاط، والزبون رح يرجع يتصل. فتّش أكتر. بعد 3 محاولات بيطلعلك وين.')}</p>`}`}
    $('#res').scrollIntoView({block:'start'})};
}
function reportText(){
  const name=id=>LESSONS.find(l=>l.id==id).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]),tot=E.reduce((a,b)=>a+b[1],0);
  const L=['نتيجة تعلّم برمجة Deye 125 kW','الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
  L.push(`الصفحات: ${nDone()} من ${LESSONS.length}`,`المشاريع: ${pDone()} من 5`,`أغلاط الأسئلة: ${tot}`);if(D.coachUsed)L.push('ملاحظة: انفتح وضع المدرّب');
  if(E.length){L.push('','أكتر صفحات خربط فيها:');for(const[id,n,o]of E.slice(0,6)){L.push(`- ${name(id)}: ${n}`);const w=Object.entries(o).sort((a,b)=>b[1]-a[1])[0];L.push('  '+(w[0].length>70?w[0].slice(0,70)+'…':w[0]))}}
  const pr=PROJECTS.filter(p=>D.pr[p.id]?.tries);if(pr.length){L.push('','المشاريع:');for(const p of pr){const x=D.pr[p.id];L.push(`- ${p.name}: ${x.ok?'خلص':'بعدو'} بعد ${x.tries} محاولة`);const m=Object.entries(x.miss).sort((a,b)=>b[1]-a[1]);if(m.length)L.push('  غلط بـ: '+[...new Set(m.map(([j])=>name(p.ck[j][2])))].join('، '));if(x.guard)L.push('  لمس حماية ممنوعة')}}
  return L.join('\n')}
function report(){
  const t=reportText(),all=pDone()==5;
  app.innerHTML=top_('نتيجتي')+`<h1>${all?'خلّصت المشاريع الـ5':'بعدك بالطريق'}</h1><p>${all?'ابعت النتيجة لأنور ليشوف وين كنت تغلط.':'فيك تبعت لأنور لوين وصلت.'}</p><details class="grp"><summary><b>شوف التفاصيل</b><span></span></summary><pre id="rt"></pre></details><div class="row"></div><a class="btn go" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(t)}">ابعتها عالواتساب</a><div class="row"><button class="btn" id="cp">انسخها</button><button class="btn" id="rs">ابدأ من جديد</button></div>`;
  $('#rt').innerHTML=ar(t);back();
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(t);toast('انتسخت')}catch{toast('ما زبط النسخ. علّم النص وانسخو')}};
  let c=0;$('#rs').onclick=e=>{if(!c++){e.target.textContent='أكيد؟ بيمحي كل شي';return}D={name:'',phone:'',done:{},err:{},pr:{},coach:false,t0:0,t1:0};save();go(home)};
}
if(window.GATE?.name&&!D.name){D.name=GATE.name.slice(0,40);save()}
window.SIMSTAT=()=>({lessons:nDone(),total:LESSONS.length,projects:pDone(),mistakes:Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0),data:{text:reportText()}});
document.fonts?.ready.then(draw);
home();
}
