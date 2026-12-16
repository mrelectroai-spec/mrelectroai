// 🔧 لقّيط العطل (للأستاذ بس): بيقارن تابلو الطالب بالحل النموذجي، وبيجرّب كل تصليح ممكن عنسخة،
// وبيضلّ بس التصليحات يلي فعلاً بتزبّط بنود بالفحص. هيك أنور بيعرف العطل بالضبط بلا ما يفتّش.
'use strict';
(function(){
const {P,CAP,GAUGES}=window.PARTS;
const clone=o=>JSON.parse(JSON.stringify(o));
function uf(){const p={};const f=k=>{if(p[k]===undefined)p[k]=k;let r=k;while(p[r]!==r)r=p[r];while(p[k]!==r){const n=p[k];p[k]=r;k=n;}return r;};return {f,u:(a,b)=>{a=f(a);b=f(b);if(a!==b)p[a]=b;}};}
const gk=c=>c.type+(c.type==='lamp'?':'+(c.color||''):'')+((c.type==='load'||c.type==='src1')?':'+(c.kind||''):'');
function perms(a,k){if(!k)return [[]];const o=[];a.forEach((x,i)=>{for(const r of perms(a.slice(0,i).concat(a.slice(i+1)),k-1))o.push([x,...r]);});return o;}

function prep(board){const b=clone(board);for(const c of b.comps){c.st={};if(c.type.startsWith('mcb')||c.type==='rcd')c.st.on=true;}return b;}
function score(PJ,board){let r=[];try{r=PJ.check(prep(board));}catch(e){}return {n:r.filter(x=>x.pass).length,t:r.length,pass:r.map(x=>x.pass),txt:r.map(x=>String(x.txt||'').replace(/<[^>]*>/g,''))};}

/* ربط قطع الطالب بقطع الحل: نفس النوع، ومنختار الترتيب يلي بيطابق أكتر شرايط */
function mapComps(ref,B){const R=ref.comps,S=B.comps.filter(c=>!P[c.type].mount);const G={};
 for(const c of R)(G[gk(c)]=G[gk(c)]||{r:[],s:[]}).r.push(c.id);for(const c of S)if(G[gk(c)])G[gk(c)].s.push(c.id);
 const M={};for(const k in G){G[k].r.forEach((id,i)=>{if(G[k].s[i])M[id]=G[k].s[i];});}
 const sn=uf();for(const w of B.wires)sn.u(w.a,w.b);
 const sc=()=>{let n=0;for(const [a,b] of ref.wires){const [ia,ta]=a.split('.'),[ib,tb]=b.split('.');if(M[ia]&&M[ib]&&sn.f(M[ia]+'.'+ta)===sn.f(M[ib]+'.'+tb))n++;}return n;};
 for(let round=0;round<2;round++)for(const k in G){const g=G[k];if(g.r.length<2&&g.s.length<2)continue;const k2=Math.min(g.r.length,g.s.length);let best=null,bs=-1;
  for(const pm of perms(g.s,k2)){for(const id of g.r)delete M[id];g.r.forEach((id,i)=>{if(pm[i])M[id]=pm[i];});const v=sc();if(v>bs){bs=v;best=pm;}}
  for(const id of g.r)delete M[id];g.r.forEach((id,i)=>{if(best[i])M[id]=best[i];});}
 return M;}

function nm(B,k){const [id,t]=k.split('.');const c=B.comps.find(x=>x.id===id);return (c?(c.label||P[c.type].name):id)+'·'+t;}

function candidates(ref,B,M){const inv={};for(const r in M)inv[M[r]]=r;
 const sn=uf();for(const w of B.wires)sn.u(w.a,w.b);const rn=uf();for(const [a,b] of ref.wires)rn.u(a,b);
 const rUsed=new Set(ref.wires.flat().filter(x=>typeof x==='string'));
 const toS=k=>{const [id,t]=k.split('.');return M[id]?M[id]+'.'+t:null;},toR=k=>{const [id,t]=k.split('.');return inv[id]?inv[id]+'.'+t:null;};
 const C=[];const seen=new Set();
 // ناقص: شريط بالحل بين شبكتين منفصلين عند الطالب
 const adds=[];for(const [a,b] of ref.wires){const x=toS(a),y=toS(b);if(!x||!y)continue;const rx=sn.f(x),ry=sn.f(y);if(rx===ry)continue;const key=[rx,ry].sort().join('|');if(seen.has(key))continue;seen.add(key);adds.push({a:x,b:y,mm2:ref.wires.find(w=>w[0]===a&&w[1]===b)[2]});}
 // غلط: شريط عند الطالب بيوصل شي ما لازم يتوصل
 const dels=[];for(const w of B.wires){const ra=toR(w.a),rb=toR(w.b);if(!ra||!rb||!rUsed.has(ra)||!rUsed.has(rb)||rn.f(ra)!==rn.f(rb))dels.push(w);}
 for(const a of adds)C.push({k:'add',add:[a]});
 for(const w of dels)C.push({k:'del',del:[w.id],w});
 for(const w of dels)for(const a of adds)if(a.a===w.a||a.a===w.b||a.b===w.a||a.b===w.b)C.push({k:'move',del:[w.id],add:[a],w});
 if(adds.length>1)C.push({k:'adds',add:adds});
 if(dels.length>1)C.push({k:'dels',del:dels.map(w=>w.id)});
 // إعدادات: قيمة القاطع، ضبط الأوفرلود، التايمر
 for(const rc of ref.comps){const sid=M[rc.id];if(!sid)continue;const c=B.comps.find(x=>x.id===sid);for(const f of ['rating','setA'])if(rc[f]!=null&&c[f]!==rc[f])C.push({k:'set',id:sid,f,v:rc[f],old:c[f]});}
 // الكابلات: كل شريط أرفع من الحل
 const mm=[];for(const [a,b,g] of ref.wires){const x=toS(a),y=toS(b);if(!x||!y)continue;for(const w of B.wires)if(((w.a===x&&w.b===y)||(w.a===y&&w.b===x))&&w.mm2<g)mm.push({id:w.id,v:g,old:w.mm2,w});}
 for(const m of mm)C.push({k:'mm',mm:[m]});if(mm.length>1)C.push({k:'mms',mm});
 const miss=ref.comps.filter(rc=>!M[rc.id]);
 return {C,adds,dels,miss};}

function apply(B,c){const b=clone(B);let n=0;
 if(c.del)b.wires=b.wires.filter(w=>!c.del.includes(w.id));
 if(c.add)for(const a of c.add)b.wires.push({id:'fx'+(++n)+'_'+Math.random().toString(36).slice(2,6),a:a.a,b:a.b,mm2:a.mm2||1.5,color:'rd'});
 if(c.k==='set'){const x=b.comps.find(y=>y.id===c.id);x[c.f]=c.v;}
 if(c.mm)for(const m of c.mm){const w=b.wires.find(y=>y.id===m.id);if(w)w.mm2=m.v;}
 return b;}

function say(B,c){const L=k=>nm(B,k);
 if(c.k==='add')return `➕ سلك ناقص: ${L(c.add[0].a)} ↔ ${L(c.add[0].b)}`;
 if(c.k==='adds')return '➕ أسلاك ناقصة: '+c.add.map(a=>L(a.a)+' ↔ '+L(a.b)).join(' · ');
 if(c.k==='del')return `✂️ سلك خاطئ يجب إزالته: ${L(c.w.a)} ↔ ${L(c.w.b)}`;
 if(c.k==='dels')return '✂️ أسلاك خاطئة: '+c.del.map(id=>{const w=B.wires.find(x=>x.id===id);return L(w.a)+' ↔ '+L(w.b);}).join(' · ');
 if(c.k==='move')return `🔁 السلك ${L(c.w.a)} ↔ ${L(c.w.b)} في مكان خاطئ، ويجب أن يكون ${L(c.add[0].a)} ↔ ${L(c.add[0].b)}`;
 if(c.k==='set'){const x=B.comps.find(y=>y.id===c.id);const n=x.label||P[x.type].name;return c.f==='rating'?`⚙️ ${n} قيمته ${c.old}A، والمطلوب ${c.v}A`:`⚙️ ${n} مضبوط على ${c.old}A، والمطلوب نحو ${c.v}A`;}
 if(c.k==='mm'||c.k==='mms')return '🧵 كابل رفيع: '+c.mm.map(m=>`${L(m.w.a)} ↔ ${L(m.w.b)} (${m.old}mm² → ${m.v}mm²)`).join(' · ');
 return '';}
function marks(c){return {add:(c.add||[]).map(a=>[a.a,a.b]),del:c.del||(c.mm?c.mm.map(m=>m.id):[])};}

/* البحث: كل خطوة منجرّب كل التصليحات عنسخة، ومنختار يلي بيزبّط أكتر، لحتى يصير 100% أو ما في شي بيفيد */
async function find(PJ,board,onProg){const ref=(window.PANEL_REFS||{})[PJ.id];if(!ref)return {none:true};
 let B=clone(board);const start=score(PJ,B);let cur=start;const steps=[];const tick=()=>new Promise(r=>setTimeout(r,0));
 const M=mapComps(ref,B);const first=candidates(ref,B,M);
 for(let it=0;it<8&&cur.n<cur.t;it++){const {C}=candidates(ref,B,mapComps(ref,B));if(!C.length)break;let best=null,bs=cur.n,bc=null;
  for(let i=0;i<C.length;i++){if(i%4===0){onProg&&onProg(it,i,C.length);await tick();}const b2=apply(B,C[i]);const s=score(PJ,b2);
   const sz=(C[i].add||[]).length+(C[i].del||[]).length+(C[i].mm||[]).length;
   if(s.n>bs||(best&&s.n===bs&&s.n>cur.n&&sz<best.sz)){bs=s.n;best={c:C[i],b:b2,s,sz};}if(s.n===s.t&&sz<=1)break;}
  // ولا تصليح لحالو زبّط شي؟ يمكن بدها تنين سوا (متل شريط بمحل غلط + شريط ناقص)
  if(!best){const S1=C.filter(c=>['add','del','move','set','mm'].includes(c.k)).slice(0,14);
   outer:for(let i=0;i<S1.length;i++)for(let j=i+1;j<S1.length;j++){const x=S1[i],y=S1[j];if(x.del&&y.del&&x.del.some(d=>y.del.includes(d)))continue;
    if((i+j)%3===0){onProg&&onProg(it,i,S1.length);await tick();}
    const pc={k:'pair',a:x,b:y,add:(x.add||[]).concat(y.add||[]),del:(x.del||[]).concat(y.del||[]),mm:(x.mm||[]).concat(y.mm||[])};
    const b2=apply(apply(B,x),y);const s=score(PJ,b2);if(s.n>bs){bs=s.n;best={c:pc,b:b2,s,sz:2,two:[x,y]};if(s.n===s.t)break outer;}}}
  if(!best)break;
  const fixed=best.s.txt.filter((t,i)=>best.s.pass[i]&&!cur.pass[i]);steps.push({txt:best.two?best.two.map(x=>say(B,x)).join('\n'):say(B,best.c),fixed,m:marks(best.c),c:best.c});B=best.b;cur=best.s;}
 const leftTxt=cur.txt.filter((t,i)=>!cur.pass[i]);
 return {steps,done:cur.n===cur.t,left:leftTxt,miss:first.miss.map(rc=>P[rc.type].name),raw:{adds:first.adds.map(a=>nm(board,a.a)+' ↔ '+nm(board,a.b)),dels:first.dels.map(w=>nm(board,w.a)+' ↔ '+nm(board,w.b))},start,end:cur};}
window.PANEL_FIX={find};
})();
