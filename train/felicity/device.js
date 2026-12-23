// Felicity IVEM5048: البرامج، الشاشة، والطاقة. الأرقام من كتاب الجهاز (IVEM3024/IVEM5048)
const FACT={2:50,3:'APL',4:'USb',5:'CSO',6:60,7:30,8:'AGN',9:56.4,10:54,11:42,12:46,13:54,14:'dIS',15:'dIS',16:'dIS',17:'ENA',18:'ENA',19:'ENA'};
const PROG=[0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];
const MN={0:'',2:'OPF',3:'AC ',4:'OPS',5:'CHS',6:'bCC',7:'CHC',8:'bAt',9:'Cu ',10:'FLu',11:'bCu',12:'bUu',13:'bbu',14:'LbP',15:'OLr',16:'Otr',17:'bL ',18:'bFP',19:'bEP'};
const OPT={2:[50,60],3:['APL','UPS'],4:['USb','SUb','SbU'],5:['CSO','SNU','OSO'],8:['AGN','FLd','USE','LIb'],14:['dIS','ENA'],15:['dIS','ENA'],16:['dIS','ENA'],17:['dIS','ENA'],18:['dIS','ENA'],19:['dIS','ENA']};
const RNG={6:[10,100,1],7:[10,100,1],9:[48,60,.1],10:[48,60,.1],11:[42,54,.1],12:[44,54,.1],13:[48,60,.1]};
const UNIT={2:'Hz',6:'A',7:'A',9:'V',10:'V',11:'V',12:'V',13:'V'};
const locked=(P,n)=>(n==9||n==10||n==11)&&P[8]!='LIb'&&P[8]!='USE';
const shift=(n,v,d)=>{ // d: +1 = UP
  if(OPT[n]){const o=OPT[n];return o[(o.indexOf(v)-d+o.length)%o.length]}
  const[a,b,s]=RNG[n];if(n==13&&v=='FUL')return d>0?a:b;
  const x=+(v+d*s).toFixed(1);if(x>b)return n==13?'FUL':b;if(x<a)return n==13?'FUL':a;return x};
const show=(n,v)=>typeof v=='number'?(n==2||n==6||n==7?String(v).padStart(3):v.toFixed(1)):v;
const same=(a,b)=>typeof a=='number'&&typeof b=='number'?Math.abs(a-b)<.05:a===b;

/* ---------- الطاقة ---------- kW، والبطارية 48V / 10 kWh ---------- */
const KWH=10,RC=.03,RD=.015,EFF=.93;
const OC=[[0,41],[5,44],[10,46],[20,47.8],[50,49.8],[80,51.6],[100,53.4]];
const ocv=s=>{for(let i=1;i<OC.length;i++)if(s<=OC[i][0]){const[a,b]=OC[i-1],[c,d]=OC[i];return b+(d-b)*(s-a)/(c-a)}return 53.4};
const newF=(c={},f={})=>({on:true,soc:70,full:false,ac:undefined,sbu:false,down:false,fault:0,warn:0,ov:0,rs:0,ctl:{pv:2,load:1.2,vac:230,grid:true,gen:false,bms:true,...c},...f});
function step(P,f,dt=0,rt=0){
  const c=f.ctl,ld=c.load,o=ocv(f.soc);
  Object.assign(f,{vin:c.grid?c.vac:c.gen?230:0,pv:0,bat:0,grid:0,out:0,line:false,uc:false,pc:false,pl:0,cm:P[8]=='LIb'&&c.bms&&f.on,a:0,U:o,note:''});
  if(!f.on){Object.assign(f,{fault:0,warn:0,ov:0,rs:0,down:false,ac:undefined,sbu:false});f.note='الجهاز مطفي من كبستو. البيت بلا كهربا';return f}
  const ups=P[3]=='UPS',v=f.vin;f.ac=f.ac?v>(ups?170:90)&&v<280:v>=(ups?180:100)&&v<=270;
  const self=!locked(P,9),cv=self?P[9]:P[8]=='FLd'?58.4:56.4,fl=self?P[10]:54,cut=self?P[11]:ld<2.5?43:42;
  if(f.soc>=99.5)f.full=true;else if(f.soc<95)f.full=false;
  const mA=f.full?0:Math.min(P[6],Math.max(0,(cv-o)/RC)),kw=a=>a*Math.min(cv,o+a*RC)/1000,mK=kw(mA),amp=k=>{let u=o;for(let i=0;i<4;i++)u=o+k*1000/u*RC;return k*1000/u};
  const N=[];
  if(f.fault){if(f.fault==10&&P[15]=='ENA'){f.rs+=rt;if(f.rs>=6){f.fault=0;f.rs=0;f.ov=0}}
    if(f.fault){f.warn=0;f.note=f.fault==10?(P[15]=='ENA'?'عطل 10: الحمل زاد وطوّل. رح يرجع يجرّب لحالو':'عطل 10: الحمل زاد وطوّل، والبيت انقطع. خفّف الحمل، وطفّي الجهاز وشغّلو'):'الجهاز واقف على عطل';return f}}
  // مين بيغذّي البيت
  let line=false,U0=f.Ul??o;
  if(f.ac){if(P[4]!='SbU')line=true;else{if(f.sbu){if(P[13]=='FUL'?f.full:U0>=P[13])f.sbu=false}else if(U0<=P[12])f.sbu=true;line=f.sbu;if(P[13]!='FUL'&&P[12]>=P[13]){N.push('برنامج 12 أعلى من 13، فالجهاز عم ينطّ بين الدولة والبطارية')}}
    if(f.down){line=true}
    if(!line&&ld>5.25&&P[14]=='ENA')f.obp=true;if(ld<=5)f.obp=false;if(f.obp){line=true;N.push('الحمل زاد، فنقل البيت عالدولة (برنامج 14)')}}else f.obp=false;
  let pl=0,pc=0,uc=0,d=0;const pv=c.pv<.05?0:c.pv;
  if(line){
    if(P[4]=='SUb'){pl=Math.min(pv,ld);pc=Math.min(pv-pl,mK)}else{pc=Math.min(pv,mK);pl=P[4]=='SbU'?Math.min(pv-pc,ld):0}
    const left=Math.max(0,mA-amp(pc));
    if(P[5]=='SNU'||(P[5]=='CSO'&&!pv))uc=kw(Math.min(P[7],left));
    f.grid=ld-pl+uc/EFF;f.out=v;f.ov=0;
  }else{
    const L=ld/EFF+.04;pl=Math.min(pv,L);d=L-pl;pc=Math.min(pv-pl,mK);f.out=230;
    if(f.down){const u=o+amp(Math.min(pv,mK))*RC;if(u>=Math.max(46,cut+3))f.down=false;else{pc=Math.min(pv,mK);pl=0;d=0;f.out=0;N.push(f.ac?'':'البطارية فضيت والجهاز وقّف. بدها شمس أو دولة أو موتور لترجع')}}
    if(f.out&&ld>5.25){f.ov+=rt;if(f.ov>=(ld>=7.5?5:10)){f.fault=10;f.rs=0;f.out=0;f.warn=0;f.note='عطل 10: الحمل زاد وطوّل، والبيت انقطع';f.Ul=o;return f}}else f.ov=0;
  }
  f.line=line;f.pv=pl+pc;f.bat=d-pc-uc;f.pc=pc>.01;f.uc=uc>.01;f.pl=f.out?pl:0;
  if(f.bat<-.005){f.a=amp(-f.bat);f.U=Math.min(cv,o+f.a*RC)}else if(f.bat>.005){f.a=f.bat*1000/o;f.a=f.bat*1000/(o-f.a*RD);f.U=o-f.a*RD}else f.U=f.full&&(pv||line)?fl:o;
  if(!line&&f.out&&d>.01&&f.U<=cut){f.down=true;f.out=0;f.bat=0;f.pv=0;f.a=0;N.push('البطارية وصلت لحد القطع، والجهاز وقّف')}
  if(line&&f.down&&f.U>=Math.max(46,cut+3))f.down=false;
  const al=Math.max(ld<2.5?45:44,self?cut+1:0),low=!line&&(f.down||(f.bat>.01&&(f.warn==3?f.U<al+2:f.U<=al)));
  f.warn=!line&&f.out&&ld>5.25?2:low?3:0;f.Ul=f.U;
  if(dt)f.soc=Math.max(0,Math.min(100,f.soc-f.bat*dt/KWH*100));
  if((c.grid||c.gen)&&!f.ac)N.push(`${c.grid?'الدولة':'الموتور'} ${v}V، والجهاز رافضها ${v>=270?'لأنها عالية':ups?'لأن برنامج 03 على UPS':'لأنها واطية كتير'}`);
  if(c.gen&&c.grid)N.push('الموتور داير عالفاضي، لأن الـ ATS عالدولة');
  if(f.warn==2)N.push(`تنبيه 02: الحمل فوق 5 kW. بعد ثواني بيقطع`);if(f.warn==3&&!f.down)N.push('تنبيه 03: البطارية واطية');
  if(P[8]=='LIb'&&!c.bms)N.push('ما في Communication مع البطارية، لأن كيبل الـ BMS مفصول');
  if(!N.join('')){const src=c.grid?'الدولة':'الموتور';
    N.push(line?(pl>.05?`الشمس و${src} عم يغذّوا البيت`:`${src} عم ${c.grid?'تغذّي':'يغذّي'} البيت`):d>.03?(pl>.05?'الشمس والبطارية عم يغذّوا البيت':'البطارية لحالها عم تغذّي البيت'):'الشمس عم تغذّي البيت');
    if(f.pc&&f.uc)N.push(`الشمس و${src} عم يشحنوا`);else if(f.pc)N.push('والشمس عم تشحن البطارية');else if(f.uc)N.push(`و${src} عم ${c.grid?'تشحن':'يشحن'} البطارية`);else if(f.full&&line)N.push('البطارية مليانة')}
  f.note=N.filter(Boolean).join('. ');return f}

/* ---------- صفحات القراءة ---------- [يسار، وحدة، كلمة | يمين، وحدة، كلمة] ---------- */
const d3=x=>x>=100?String(Math.round(x)).padStart(3):x.toFixed(1),k3=x=>x.toFixed(2);
const INFO=[
 f=>[d3(f.vin),'V','INPUT',d3(f.out),'V','OUTPUT'], f=>[f.vin?'50.0':'0.0','Hz','INPUT',d3(f.out),'V','OUTPUT'],
 f=>[f.ctl.pv>.05?d3(340+f.ctl.pv*6):'0.0','V','PV',d3(f.out),'V','OUTPUT'], f=>[k3(f.pv),'kW','PV',d3(f.out),'V','OUTPUT'],
 f=>[d3(f.U),'V','BAT',d3(f.out),'V','OUTPUT'], f=>[f.bat<0?String(Math.round(f.a)).padStart(3):'  0','A','BAT',d3(f.out),'V','OUTPUT'],
 (f,P)=>[d3(f.U),'V','BAT',f.out?(f.line?'50.0':P[2].toFixed(1)):'0.0','Hz','OUTPUT'], f=>[d3(f.U),'V','BAT',String(f.out?Math.round(f.ctl.load/5*100):0).padStart(3),'%','LOAD'],
 f=>[d3(f.U),'V','BAT',k3(f.out?f.ctl.load/.95:0),'kVA','LOAD'], f=>[d3(f.U),'V','BAT',k3(f.out?f.ctl.load:0),'kW','LOAD'],
 f=>[d3(f.U),'V','BAT',f.bat>0?String(Math.round(f.a)).padStart(3):'  0','A','BAT'], ()=>['uEr','','','100','','','1']];

/* ---------- رسم الشاشة ---------- */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abfgcd',A:'abcefg',b:'fgecd',C:'afed',d:'bgecd',E:'afged',F:'afge',H:'fbgec',I:'bc',L:'fed',N:'abcef',O:'abcdef',P:'afbge',S:'afgcd',U:'fbcde',r:'eg',t:'fged',u:'fgb','-':'g',' ':''};
const SP={a:'M5 0H31L25 7H11z',b:'M32 2V29L28 32 25 28V9z',c:'M32 35V62L25 55V36L28 32z',d:'M5 64H31L25 57H11z',e:'M4 35V62L11 55V36L8 32z',f:'M4 2V29L8 32 11 28V9z',g:'M9 32 13 28.500H23L27 32 23 35.500H13z'};
const dg=(x,y,ch,k=1)=>`<g transform="translate(${x} ${y}) scale(${k}) skewX(-4)">${'abcdefg'.split('').map(s=>`<path d="${SP[s]}" class="${(SEG[ch]??'').includes(s)?'':'g0'}"/>`).join('')}</g>`;
function num3(x,y,s){s=String(s);let h='',i=0;for(const ch of s){if(ch=='.'){h+=`<rect x="${x+i*44-9}" y="${y+58}" width="7" height="7"/>`;continue}h+=dg(x+i*44,y,ch);i++}return h}
// o: {L:[نص,وحدة,كلمة], R:[..], C:نص, gear, tri, err, on:{pv,mppt,inv,uc,bat,chg,byp,load,tow,mute}, lvl, blink}
function lcdSVG(o){
  const w=(k,b,s,x,y)=>`<text x="${x}" y="${y}" class="${b==s?'':'g0'}">${s}</text>`,
  side=(k,x,a,words)=>`<g data-p="${k}"><rect class="hit" x="${x-8}" y="4" width="172" height="98"/>${words.map((s,i)=>w(k,a[2],s,x+[0,54,92][i]+(k=='R'&&i?12:0),20)).join('')}<g class="${o.blink==k?'bl':''}">${num3(x,28,a[0])}</g>${['kW','kVA','V','A','%','Hz'].filter(u=>u==a[1]||(!a[1]&&u=='V')).map(u=>`<text x="${x+130}" y="${u=='V'||u=='A'||u=='%'?66:u=='Hz'?92:44}" class="un ${a[1]?'':'g0'}">${u}</text>`).join('')}</g>`,
  g=(k,on,x,y,bw,bh,s,cl='')=>`<g data-p="${k}" class="${on?'':'g0'} ${cl}"><rect class="hit" x="${x}" y="${y}" width="${bw}" height="${bh}"/>${s}</g>`, n=o.on;
  const box=(x,fill,t)=>`<rect x="${x}" y="136" width="54" height="38" fill="${fill?'currentColor':'var(--lc)'}" stroke="currentColor" stroke-width="3"/><path d="M${x} 174 ${x+54} 136" stroke="${fill?'var(--lc)':'currentColor'}" stroke-width="2.500"/>${t.map(([a,b,s])=>`<path d="${s=='='?`M${a} ${b}h13m-13 5h13`:`M${a} ${b+2}q3.500-6 7 0t7 0`}" fill="none" stroke="${fill?'var(--lc)':'currentColor'}" stroke-width="2.200"/>`).join('')}`;
  const dash=(on,d)=>`<path d="${d}" class="ds ${on?'':'g0'}"/>`;
  return `<svg viewBox="0 0 560 292" aria-hidden="true">
  ${side('L',24,o.L,['INPUT','BAT','PV'])}
  <g data-p="C"><rect class="hit" x="200" y="16" width="${160}" height="96"/><path class="${o.C?'':'g0'}" d="M232 104H218Q206 104 207 92L211 34Q212 22 224 22H318Q328 22 327 32M318 88 316 104H300" fill="none" stroke="currentColor" stroke-width="7"/><g class="${o.blink=='C'?'bl':''}">${dg(222,31,(o.C||'  ')[0],.95)}${dg(266,31,(o.C||'  ')[1],.95)}</g></g>
  <g data-p="gear" class="${o.gear?'':'g0'}"><circle cx="266" cy="108" r="9" fill="none" stroke="currentColor" stroke-width="2.500"/><path d="m260 113 12-10" stroke="currentColor" stroke-width="3"/></g>
  <g data-p="tri" class="${o.tri?'':'g0'} ${o.blink=='C'?'bl':''}"><path d="M348 56 334 80H362z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M348 64v8M348 75v2" stroke="currentColor" stroke-width="3"/></g>
  <g data-p="err" class="${o.err?'':'g0'}"><rect x="330" y="86" width="42" height="14"/><text x="333" y="97" style="font-size:11px;fill:var(--lc)">ERROR</text></g>
  ${side('R',392,o.R,['OUTPUT','BAT','LOAD'])}
  ${dash(n.pv,'M84 155H116')}${dash(n.mppt,'M182 155H240V190')}${dash(n.d,'M326 155H240V190')}${dash(n.load,'M382 155H416V186')}${dash(n.tow,'M416 155H470')}
  <g class="fd">${(o.fl||[]).map(([d,p])=>`<path d="${d}" data-ph="${p}" fill="none"/>`).join('')}</g>
  ${g('pv',n.pv,16,126,66,58,'<path d="M34 130H80L66 180H20z" fill="currentColor"/><path d="M49 130 35 180M65 130 51 180M30 146H76M25 163H71" stroke="var(--lc)" stroke-width="2.500"/>')}
  ${g('mppt',n.mppt,120,132,62,46,box(124,0,[[130,142,'='],[158,162,'=']]))}
  
  ${g('bat',n.bat,214,190,52,62,`<path d="M234 193h12v5h11v50H223v-50h11z" fill="none" stroke="currentColor" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="228" y="${236-i*11}" width="24" height="8" class="${o.lvl>i?'':'g0'}"/>`).join('')}`)}
  ${[['cm','C',192],['li','Li',219]].map(([k,t,y])=>g(k,n[k],262,y-2,30,26,`<rect x="264" y="${y}" width="25" height="22" rx="3" fill="var(--lc)" stroke="currentColor" stroke-width="2.500"/><text x="276.500" y="${y+16.5}" text-anchor="middle" style="font-size:15px">${t}</text>`)).join('')}
  ${g('chg',n.chg,196,256,90,26,'<text x="240" y="275" text-anchor="middle">CHARGING</text>')}
  ${g('inv',n.inv||n.uc,322,130,62,48,box(326,n.uc,[[332,142,n.uc?'~':'='],[360,162,n.uc?'=':'=']]))}
  
  ${g('load',n.load,394,188,44,78,'<path d="M405 190h22v38h-22zM412 190v38M420 190v38M409 228h14v10h-14zM412 238h8l-1 9h-6z" fill="none" stroke="currentColor" stroke-width="2.600"/>')}
  ${g('byp',n.byp,440,176,72,24,'<rect x="442" y="180" width="66" height="17"/><text x="446" y="194" style="font-size:14px;fill:var(--lc)">BYPASS</text>')}
  ${g('tow',n.tow,472,120,48,56,'<path d="M482 176 493 122h6l11 54M476 138h40M474 152h44M485 160l22 16M507 160l-22 16M489 142l14 10M503 142l-14 10" fill="none" stroke="currentColor" stroke-width="2.800"/>')}
  ${g('mute',n.mute,520,206,36,36,'<rect x="523" y="209" width="29" height="29" rx="3" fill="none" stroke="currentColor" stroke-width="2.500"/><path d="M528 219h6l8-6v21l-8-6h-6zM528 234l20-20" stroke="currentColor" stroke-width="2.500"/>')}
  </svg>`}
