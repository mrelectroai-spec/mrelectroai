window.DEMO={"total":28,"pr":["بطارية ليثيوم جديدة","تخفيف فاتورة كهرباء الدولة","عيادة Backup","مولّد الحيّ","أفسد فنيّ قبلك كل شيء"],"more":[[0,"بقية الشاشة"],[0,"صفحات القراءة الـ 7"],[2,"02 AC input range"],[2,"03 Output voltage"],[2,"04 Output frequency"],[2,"05 Solar priority"],[5,"06 Overload bypass"],[5,"07 Overload restart"],[5,"08 Temperature restart"],[7,"09 الضخّ إلى الشبكة"],[2,"10 Charger priority"],[3,"11 Max charging current"],[3,"13 Utility charging current"],[3,"14 Battery type"],[3,"17 و18 فولت الشحن"],[3,"19 Low DC cut-off"],[4,"20 Stop discharging"],[4,"21 Back to battery"],[6,"22 و23 الشاشة"],[6,"24 و25 و27 الصوت والسجلّ"],[1,"Reset إلى برمجة المصنع"],[8,"التنبيهات (فوق 60)"],[8,"أعطال تحلّها بيدك"],[8,"أعطال الصيانة"]],"pitch":"","get":[]};window.NOSAVE=1;
// MUST PH18-5248 PRO: البرامج، الشاشة، والطاقة. الأرقام والرموز من كتاب الجهاز
const FACT={1:'SUb',2:'APL',3:230,4:50,5:'bLU',6:'bYE',7:'Lrd',8:'trd',9:'Grd',10:'SNU',11:80,13:30,14:'AGn',17:56.4,18:54,19:40.8,20:46,21:54,22:'PtE',23:'LOF',24:'bON',25:'AOF',27:'FON'};
const PROG=[0,1,2,3,4,5,6,7,8,9,10,11,13,14,17,18,19,20,21,22,23,24,25,27];
const LFT={17:'Cv ',18:'FLv',19:'COv'};
const OPT={1:['SUb','SbU','SOL','UtI'],2:['APL','UPS','vdE','GEN'],3:[220,230,240],4:[50,60],5:['bLU','LbU'],6:['bYd','bYE'],7:['Lrd','LrE'],8:['trd','trE'],9:['Grd','GrE'],10:['CSO','SNU','OSO'],14:['AGn','FLd','GEL','LEA','LI','USE'],22:['PtE','Ptd'],23:['LON','LOF'],24:['bON','bOF'],25:['AON','AOF'],27:['FON','FOF']};
const RNG={11:[1,140,1],13:[1,60,1],17:[48,58.4,.1],18:[48,58.4,.1],19:[40,48,.1],20:[44,58,.1],21:[44,58,.1]};
const UNIT={3:'V',11:'A',13:'A',17:'V',18:'V',19:'V',20:'V',21:'V'};
const TW=()=>false,K=(P,n)=>n,PN=n=>+n,usr=P=>P[14]=='USE'||P[14]=='LI';
const locked=(P,n)=>(n==17||n==18||n==19)&&!usr(P)?'هذا البرنامج يُفتح عندما يكون 14 على LI أو USE':'';
const shift=(n,v,d)=>{if(OPT[n]){const o=OPT[n],i=o.indexOf(v);return typeof v=='number'?o[Math.max(0,Math.min(o.length-1,i+d))]:o[(i-d+o.length)%o.length]}
  const[a,b,s]=RNG[n];return Math.min(b,Math.max(a,+(v+d*s).toFixed(1)))};
const p2=n=>String(n).padStart(2,'0');
const show=(n,v)=>typeof v!='number'?v:n==4||(RNG[n]&&UNIT[n]=='V')?v.toFixed(1):String(v);
const same=(a,b)=>typeof a=='number'&&typeof b=='number'?Math.abs(a-b)<.05:a===b;

/* ---------- الطاقة ---------- kW، والبطارية 48V / 10 kWh ---------- */
const KWH=10,RC=.03,RD=.015,EFF=.93,RATE=5.2;
const OC=[[0,40],[5,43.6],[10,45.8],[20,47.8],[50,49.8],[80,51.6],[100,53.4]];
const ocv=s=>{for(let i=1;i<OC.length;i++)if(s<=OC[i][0]){const[a,b]=OC[i-1],[c,d]=OC[i];return b+(d-b)*(s-a)/(c-a)}return 53.4};
const newF=(c={},f={})=>({on:true,soc:70,full:false,ac:undefined,sbu:false,down:false,fault:0,warn:0,ov:0,rs:0,sun:undefined,ctl:{pv:2,load:1.2,vac:230,grid:true,gen:false,bms:true,...c},...f});
const ACR={APL:[90,100,270,280],GEN:[90,100,270,280],UPS:[170,180,270,280],vdE:[186,196,250,253]};
function step(P,f,dt=0,rt=0){
  const c=f.ctl,ld=c.load,o=ocv(f.soc),pv=c.pv<.05?0:c.pv,wasU=f.Ul??o;
  Object.assign(f,{vin:c.grid?c.vac:c.gen?230:0,pv:0,bat:0,grid:0,exp:0,out:0,line:false,uc:false,pc:false,pl:0,a:0,pa:0,U:o,warn:0,note:''});
  f.live=f.on||f.vin>=90||pv>0;const v=f.vin,R=ACR[P[2]];f.ac=f.ac?v>R[0]&&v<R[3]:v>=R[1]&&v<=R[2];
  const us=usr(P),q=ld/RATE,cv=us?P[17]:P[14]=='FLd'?57.6:56.8,fl=us?P[18]:54.8,cut=us?P[19]:q<.2?42:q<.5?40.8:38.4,wl=us?P[19]+2:q<.2?44:q<.5?42.8:40.4;
  if(f.soc>=99.5||(f.soc>90&&cv-o<.15))f.full=true;else if(f.soc<92)f.full=false;
  const mA=f.full?0:Math.min(P[11],Math.max(0,(cv-o)/RC)),kw=a=>a*Math.min(cv,o+a*RC)/1000,mP=kw(Math.min(80,mA)),amp=k=>{let u=o;for(let i=0;i<4;i++)u=o+k*1000/u*RC;return k*1000/u},N=[];
  const chg=pc=>f.ac&&(P[10]=='SNU'||(P[10]=='CSO'&&!pv))?kw(Math.min(P[13],Math.max(0,mA-amp(pc)))):0;
  const fin=(pc,uc)=>{f.pc=pc>.01;f.uc=uc>.01;f.pa=amp(pc);if(f.bat<-.005){f.a=amp(-f.bat);f.U=Math.min(cv,o+f.a*RC)}else if(f.bat>.005){f.a=f.bat*1000/(o-f.bat*1000/o*RD);f.U=o-f.a*RD}else f.U=f.full&&(pv||f.ac)?Math.min(fl,cv):o;
    if(dt)f.soc=Math.max(0,Math.min(100,f.soc-f.bat*dt/KWH*100))};
  if(!f.on){Object.assign(f,{fault:0,ov:0,rs:0,down:false,sbu:false,sun:undefined,Ul:o});const pc=Math.min(pv,mP),uc=chg(pc);f.pv=pc;f.grid=uc/EFF;f.bat=-pc-uc;fin(pc,uc);
    f.note=f.live?`الجهاز مطفأ من ON / OFF، والبيت بلا كهرباء.${f.bat<-.01?' لكنه ما زال يشحن البطارية':''}`:'الجهاز مطفأ، ولا توجد كهرباء دولة ولا شمس، فالشاشة مطفأة';return f}
  if(f.fault){if(f.fault==7&&P[7]=='LrE'){f.rs+=rt;if(f.rs>=6){f.fault=0;f.rs=0;f.ov=0}}
    if(f.fault){f.note=f.fault==7?(P[7]=='LrE'?'عطل 07: زاد الحمل واستمر. سيعيد المحاولة تلقائياً':'عطل 07: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت. خفّف الحمل، وأطفئ الجهاز وشغّله'):'الجهاز متوقّف على عطل';return f}}
  const by=P[1]=='SbU'||P[1]=='SOL';let line=false;
  if(f.ac){if(!by)line=true;else{if(f.sbu){if(wasU>=P[21]||f.full)f.sbu=false}else if(wasU<=P[20])f.sbu=true;line=f.sbu||(P[1]=='SOL'&&!pv);if(P[20]>=P[21])N.push('برنامج 20 ليس أقل من 21، فالجهاز يتنقّل باستمرار بين كهرباء الدولة والبطارية')}
    if(f.down)line=true;
    if(!line&&ld>=RATE*1.1&&P[6]=='bYE')f.obp=true;if(ld<=RATE)f.obp=false;if(f.obp){line=true;N.push('زاد الحمل، فنقل البيت إلى كهرباء الدولة (برنامج 06)')}}else f.obp=false;
  // عتبة برنامج 05: تحتها الشمس بس تشحن
  const lim=P[5]=='bLU'?P[21]:P[20];if(f.sun){if(wasU<lim-1.5&&!f.full)f.sun=false}else if(wasU>=lim||f.full)f.sun=true;
  let pl=0,pc=0,uc=0,d=0,ex=0;const tie=P[9]=='GrE'&&f.ac&&c.grid;
  if(line){
    if(P[1]=='SUb'&&f.sun){pl=Math.min(pv*EFF,ld,RATE);pc=Math.min(pv-pl/EFF,mP);if(tie)ex=Math.min(pv-pl/EFF-pc,RATE-pl)*EFF}else pc=Math.min(pv,mP);
    uc=ex>.01?0:chg(pc);f.grid=ld-pl+uc/EFF;f.out=v;f.ov=0;f.pv=pl/EFF+pc+ex/EFF;
  }else{
    const L=ld/EFF+.04;let p0=Math.min(pv,L);d=L-p0;pc=Math.min(pv-p0,mP);f.out=P[3];pl=p0;
    if(f.down){const u=o+amp(Math.min(pv,mP))*RC;if(u>=Math.max(46,cut+2))f.down=false;else{pc=Math.min(pv,mP);pl=0;d=0;f.out=0;N.push('فرغت البطارية وتوقّف الجهاز. تحتاج إلى شمس أو كهرباء دولة أو مولّد لتعود')}}
    if(f.out&&ld>=RATE*1.1){f.ov+=rt;if(f.ov>=(q>=1.5?5:10)){f.fault=7;f.rs=0;f.out=0;f.note='عطل 07: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت';f.Ul=o;return f}}else f.ov=0;
    if(tie&&f.out&&f.sun&&P[1]=='SbU'){const sp=pv-pl-pc,room=Math.max(0,RATE-ld),b=Math.min(1,Math.max(0,room-sp*EFF));ex=Math.min(room,sp*EFF+b*EFF);const fromB=Math.max(0,ex/EFF-sp);if(fromB>.01){d+=fromB+pc;ex+=0;pc=0;d=Math.max(0,L+ex/EFF-pv);}f.pv=Math.min(pv,L+ex/EFF)}else f.pv=pl+pc;
  }
  f.exp=ex;f.line=line;f.bat=d-pc-uc;f.pl=f.out?pl:0;fin(pc,uc);
  if(!line&&f.out&&d>.01&&(f.soc<=0||f.U<=cut)){f.down=true;Object.assign(f,{out:0,bat:0,pv:0,pl:0,a:0,exp:0});N.push('وصلت البطارية إلى حدّ القطع، وتوقّف الجهاز')}
  if(line&&f.down&&f.U>=Math.max(46,cut+2))f.down=false;
  f.warn=!line&&f.out&&ld>=RATE*1.1?67:!line&&(f.down||(f.bat>.01&&f.U<=wl))?64:0;f.Ul=f.U;
  if((c.grid||c.gen)&&!f.ac)N.push(`${c.grid?'كهرباء الدولة':'المولّد'} ${v}V، والجهاز يرفضها ${v>=R[3]||v>R[2]?'لأنها مرتفعة':P[2]=='UPS'||P[2]=='vdE'?'لأن برنامج 02 على '+P[2]:'لأنها منخفضة جداً'}`);
  if(c.gen&&c.grid)N.push('المولّد يعمل بلا حمل، لأن الـ ATS على كهرباء الدولة');
  if(f.warn==67)N.push('تنبيه 67: الحمل زائد. بعد ثوانٍ يقطع');if(f.warn==64&&!f.down)N.push('تنبيه 64: البطارية منخفضة');
  if(!N.length){const src=c.grid?'كهرباء الدولة':'المولّد',g=c.grid?'ت':'ي';
    N.push(line?(pl>.05?(f.grid-uc/EFF>.05?`الشمس و${src} ${g}غذّيان البيت`:'الشمس وحدها تغذّي البيت'):`${src} ${g}غذّي البيت`):d>.03?(pl>.05?'الشمس والبطارية تغذّيان البيت':'البطارية وحدها تغذّي البيت'):'الشمس تغذّي البيت');
    if(f.exp>.05)N.push(`و${f.exp.toFixed(1)} kW تُضخّ إلى الشبكة${f.bat>.05?'، حتى من البطارية':''}`);
    if(f.pc&&f.uc)N.push(`الشمس و${src} ${g}شحنان البطارية`);else if(f.pc)N.push('والشمس تشحن البطارية');else if(f.uc)N.push(`و${src} ${g}شحن البطارية`);else if(f.full&&line)N.push('البطارية ممتلئة');
    if(line&&P[1]=='SUb'&&pv&&!f.sun)N.push(`الشمس فقط تشحن، حتى تصل البطارية إلى برنامج ${P[5]=='bLU'?21:20}`)}
  f.note=N.join('. ');return f}

/* ---------- صفحات القراءة: [شمال، وحدة، كلمة، يمين، وحدة، كلمة، DC؟] ---------- */
const d3=x=>x>=99.95?String(Math.round(x)):x.toFixed(1),k3=x=>x.toFixed(2),pvV=f=>f.ctl.pv>.05?340+f.ctl.pv*8:0;
const INFO=[
 f=>[d3(f.U),'V','BATT',d3(f.a),'A','',1], f=>[d3(f.out),'V','',f.out&&(!f.line||f.pl>.01)?d3((f.line?f.pl+f.exp:f.ctl.load+f.exp)*1000/f.out):'0.0','A','INV'],
 f=>[d3(f.vin),'V','',f.vin?d3(Math.abs(f.grid-f.exp)*1000/f.vin):'0.0','A','GRID'], f=>[k3(f.out?f.ctl.load:0),'KW','',k3(f.out?f.ctl.load/.95:0),'KVA','LOAD'],
 (f,P)=>[f.vin?'50.0':'0.0','Hz','INPUT',f.out?(f.line?'50.0':P[4].toFixed(1)):'0.0','Hz','INV'], f=>[d3(pvV(f)),'V','PV',f.pv>.01?(x=>x<9.995?x.toFixed(2):x.toFixed(1))(f.pv*1000/pvV(f)):'0.00','A','',1],
 f=>[d3(pvV(f)),'V','PV',k3(f.pv),'KW','OUTPUT',1]];
const scr=(P,n,v)=>[LFT[n]||'','','',n?show(n,v):'ESC',UNIT[n]||'',''];

/* ---------- رسم الشاشة ---------- */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abfgcd',A:'abcefg',b:'fgecd',C:'afed',d:'bgecd',E:'afged',F:'afge',G:'afedc',H:'fbgec',I:'ef',L:'fed',N:'abcef',n:'gec',O:'abcdef',P:'afbge',S:'afgcd',U:'fbcde',Y:'fgbcd',r:'efg',t:'fged',v:'fgb',' ':''};
const SP={a:'M5 0H31L25 7H11z',b:'M32 2V29L28 32 25 28V9z',c:'M32 35V62L25 55V36L28 32z',d:'M5 64H31L25 57H11z',e:'M4 35V62L11 55V36L8 32z',f:'M4 2V29L8 32 11 28V9z',g:'M9 32 13 28.500H23L27 32 23 35.500H13z'};
function num(x,y,s,n=3,k=1){s=String(s);const ch=[],dot=[];for(const c of s)if(c=='.')dot.push(ch.length-1);else ch.push(c);const pad=n-ch.length;let h='';for(let i=0;i<n;i++){const c=ch[i-pad]??' ';h+=`<g transform="translate(${x+i*45*k} ${y}) scale(${k})">${'abcdefg'.split('').map(q=>`<path d="${SP[q]}" class="${(SEG[c]??'').includes(q)?'':'g0'}"/>`).join('')}${i<n-1&&n>2?`<rect x="36.500" y="57" width="7" height="7" class="${dot.includes(i-pad)?'':'g0'}"/>`:''}</g>`}return h}
const PPV='M88 252V222H190',PLK='M256 208H340',PCH='M256 234H276V276',PUP='M296 276V234H340',PDN='M340 234H296V276',PGI='M524 208H406',PGO='M406 208H524',PIN='M406 234H428V276',PBY='M524 234H452V276';
function lcdSVG(o){
  const n=o.on,W='fill="none" stroke="currentColor"';
  const g=(k,on,x,y,w,h,s,cl='')=>`<g data-p="${k}" class="${on?'':'g0'} ${cl}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/>${s}</g>`;
  const wd=(on,x,y,t)=>`<text x="${x}" y="${y}" class="${on?'':'g0'}">${t}</text>`,tag=(on,x,y,w,t,fs=11)=>`<g class="${on?'':'g0'}"><rect x="${x}" y="${y}" width="${w}" height="15" rx="2"/><text x="${x+w/2}" y="${y+11.500}" text-anchor="middle" style="font-size:${fs}px;fill:var(--lc)">${t}</text></g>`;
  const un=(x,u)=>['KW','VA','V','A','Hz'].map((t,i)=>{const on=t==u||(u=='KVA'&&(t=='VA'))||(u=='KVA'&&t=='KW'&&0);return`<text x="${x+(i==3?16:0)}" y="${[50,66,82,82,99][i]}" class="${on?'':'g0'}">${on&&u=='KVA'?'KVA':t}</text>`}).join('');
  const ln=(on,d)=>`<path d="${d}" class="ds ${on?'':'g0'}"/>`,ar=(on,x,y,a)=>`<path d="M-7-6 6 0-7 6z" transform="translate(${x} ${y}) rotate(${a})" class="${on?'':'g0'}"/>`;
  const cv=(x,a,b)=>`<rect x="${x}" y="196" width="60" height="50" ${W} stroke-width="5"/><path d="M${x} ${a=='DC2'?196:246}L${x+60} ${a=='DC2'?246:196}" ${W} stroke-width="3"/>`;
  return `<svg viewBox="0 0 640 372" aria-hidden="true">
  <g data-p="lw"><rect class="hit" x="8" y="6" width="190" height="20"/>${wd(o.l=='INPUT',12,21,'INPUT')}${wd(o.l=='PV',70,21,'PV')}${wd(o.l=='BATT',98,21,'BATT')}${wd(0,146,21,'TEMP')}</g>
  <g data-p="rw"><rect class="hit" x="408" y="6" width="226" height="20"/>${wd(o.r=='OUTPUT',412,21,'OUTPUT')}${wd(o.r=='GRID',482,21,'GRID')}${wd(o.r=='INV',530,21,'INV')}${wd(o.r=='LOAD',568,21,'LOAD')}</g>
  ${tag(0,6,40,34,'High',10)}${tag(o.dc,6,62,34,'═')}${tag(0,6,84,34,'Low',10)}${tag(o.ac,408,40,30,'∿')}${tag(o.dc,408,84,30,'═')}
  <g data-p="L"><rect class="hit" x="42" y="30" width="180" height="78"/><g class="${o.blink=='L'?'bl':''}">${num(46,36,o.d[0])}</g>${un(184,o.d[1])}</g>
  <g data-p="C"><rect class="hit" x="234" y="28" width="104" height="84"/><path d="M250 34H238V106H250M322 34H334V106H322" ${W} stroke-width="5" class="${o.c?'':'g0'}"/><g class="${o.blink=='C'?'bl':''}">${num(251,44,o.c||'',2,.82)}</g></g>
  ${g('tri',o.tri,346,40,50,42,`<path d="M371 46 352 78H390z" ${W} stroke-width="4" stroke-linejoin="round"/><path d="M371 56v10M371 70v3" ${W} stroke-width="4"/>`,o.blink=='C'?'bl':'')}
  ${g('err',o.err,346,86,52,18,`<rect x="348" y="88" width="48" height="16"/><text x="372" y="100.500" text-anchor="middle" style="font-size:12px;fill:var(--lc)">ERROR</text>`)}
  <g data-p="R"><rect class="hit" x="440" y="30" width="196" height="78"/><g class="${o.blink=='R'?'bl':''}">${num(444,36,o.d[3])}</g>${un(584,o.d[4])}</g>
  <path d="M8 130H632" stroke="currentColor" stroke-width="1" opacity=".25"/>
  ${ln(n.pvl,PPV)}${ar(n.pvl,186,222,0)}${ln(n.lk,PLK)}${ar(n.lk,336,208,0)}${ln(n.pch,PCH)}${ar(n.pch,276,272,90)}${ln(n.up||n.uc,PUP)}${ar(n.up,336,234,0)}${ar(n.uc,296,272,90)}${ln(n.uc||n.ex,PGI)}${ar(n.uc,410,208,180)}${ar(n.ex,520,208,0)}${ln(n.inv,PIN)}${ar(n.inv,428,272,90)}${ln(n.byp,PBY)}${ar(n.byp,452,272,90)}
  <g class="fd">${(o.fl||[]).map(([d,p])=>`<path d="${d}" data-ph="${p}" fill="none"/>`).join('')}</g>
  ${g('sun',n.pv,24,150,62,56,`<circle cx="54" cy="178" r="13"/>${Array.from({length:16},(_,i)=>`<path d="M54 160v-9" transform="rotate(${i*22.5} 54 178)" stroke="currentColor" stroke-width="3"/>`).join('')}`)}
  ${g('pv',n.pv,20,256,112,88,`<path d="M48 260H128L104 338H24z" ${W} stroke-width="4"/>${[0,1].map(r=>[0,1,2].map(c=>`<path d="M${54+c*23-r*11} ${267+r*35}h19l-9 29h-19z"/>`).join('')).join('')}`)}
  ${g('dcdc',n.pvl,192,192,64,58,cv(194,'DC1')+'<text x="198" y="215">DC</text><text x="229" y="240">DC</text>')}
  ${g('dcac',n.inv||n.uc||n.ex,342,192,64,58,cv(344,'DC2')+'<text x="348" y="240">DC</text><text x="378" y="215">AC</text>')}
  ${g('bat',n.bat,260,278,52,72,`<path d="M278 280h16v6h14v62h-44v-62h14z" ${W} stroke-width="4"/>${[0,1,2,3].map(i=>`<rect x="269" y="${334-i*13}" width="34" height="9" class="${o.lvl>i?'':n.ch?'bl':'g0'}"/>`).join('')}`)}
  ${g('sla',n.sla,314,300,34,18,`<rect x="316" y="301" width="30" height="15"/><text x="331" y="313" text-anchor="middle" style="font-size:11px;fill:var(--lc)">SLA</text>`)}
  ${g('li',n.li,314,320,34,18,`<rect x="316" y="321" width="30" height="15"/><text x="331" y="333" text-anchor="middle" style="font-size:11px;fill:var(--lc)">LI</text>`)}
  ${g('home',n.home,418,278,46,72,`<path d="M424 288h32M424 299h32M426 310h28" ${W} stroke-width="8" stroke-linecap="round"/><path d="M432 316h17v14h-3l-2 12h-7l-2-12h-3z"/>`)}
  ${g('byp',n.byp,460,240,62,18,`<rect x="462" y="241" width="58" height="16"/><text x="491" y="253.500" text-anchor="middle" style="font-size:12px;fill:var(--lc)">BYPASS</text>`)}
  ${g('tow',n.tow,526,164,48,124,`<path d="M532 286 545 168h10l13 118M530 182h40M526 200h48M536 246l28 18M564 246l-28 18M540 214l20 14M560 214l-20 14M534 270h32" ${W} stroke-width="3.500"/>`)}
  ${g('mute',n.mute,590,146,34,32,`<rect x="592" y="148" width="28" height="28" rx="4" ${W} stroke-width="2.500"/><path d="M597 158h5l7-6v20l-7-6h-5zM596 172l20-20" ${W} stroke-width="2.200"/>`)}
  ${g('ovl',n.ovl,576,182,60,18,`<rect x="578" y="183" width="56" height="16"/><text x="606" y="195" text-anchor="middle" style="font-size:10.500px;fill:var(--lc)">OverLoad</text>`)}
  <g data-p="lbar"><rect class="hit" x="582" y="206" width="52" height="144"/>${[0,1,2,3].map(i=>{const y=344-i*34,a=5+i*5;return`<path d="M${600} ${y}H${600+a}L${600+a+5} ${y-30}H600z" class="${o.ll>i?'':'g0'}"/>`}).join('')}</g>
  </svg>`}

;
// n:[مكان عالجهاز، العنوان، الشرح، حالة الشاشة؟]   q: سؤال  {k: اكبس وين | a: برمج | i: صفحة القراءة | c_: اكتب الكود | t: اعمل بالجهاز}
const O=(n,...o)=>o.map(([v,t,s,P])=>['R',t||String(v),s,{p:n,v,P}]);
const LESSONS=[{id:'face',g:0,name:'واجهة الجهاز',
 n:[['lcd','الشاشة','منها تقرأ، ومنها تبرمج. لا تعمل باللمس، فكل العمل بالأزرار.'],
 ['led0','لمبة AC / INV','خضراء ثابتة تعني أن البيت على كهرباء الدولة. وميضها يعني أن البيت على البطارية أو الشمس.'],
 ['led1','لمبة CHG','صفراء وتومض: البطارية تُشحن أو تفرغ. أي أنها لا تكفي وحدها، فانظر إلى الأسهم.'],
 ['led2','لمبة FAULT','حمراء ثابتة تعني عطلاً. وميضها يعني تنبيهاً، والبيت ما زال يعمل.'],
 ['esc','MENU','ضغطة تعيدك أو تُلغي. و6 ثوانٍ تفتح الـ Reset.'],
 ['up','UP','السابق. وفي الأرقام يزيد.'],
 ['down','DOWN','التالي. وفي الأرقام ينقص.'],
 ['enter','ENTER','ثانيتان تُدخلانك إلى البرمجة. وفي الداخل، ضغطة تفتح البرنامج وضغطة تحفظ.'],
 ['sw','زرّ ON / OFF','أسفل الجهاز. بعد العطل، أطفئ وشغّل من هنا.']],
 q:[{k:'led0',q:'كهرباء الدولة مقطوعة والبيت يعمل. أيّ لمبة يجب أن تومض بالأخضر؟'},{k:'led2',q:'انقطعت الكهرباء عن البيت. أيّ لمبة تخبرك أن السبب عطل؟'},{k:'led1',q:'أيّ لمبة تومض إذا كانت البطارية تُشحن، وكذلك إذا كانت تفرغ؟'},{k:'enter',q:'ما الزرّ الذي يُدخلك إلى البرمجة؟'},{k:'esc',q:'فتحت برنامجاً بالخطأ، ولا تريد تغيير شيء. ماذا تضغط؟'},{k:'sw',q:'توقّف الجهاز على عطل وعالجت السبب. أين تضغط ليعود؟'},{k:'down',q:'أنت في برنامج 05 وتريد 06. ماذا تضغط؟'}]},
{id:'icons',g:0,name:'خريطة الطاقة',demo:1,
 n:[['sun','الشمس','الألواح فيها فولت.'],
 ['pv','الألواح','موصولة بالجهاز.'],
 ['dcdc','DC / DC','شاحن الشمس يعمل.'],
 ['dcac','DC / AC','الـ Inverter يعمل: يُنتج كهرباء، أو يشحن من كهرباء الدولة، أو يضخّ إلى الشبكة.'],
 ['bat','البطارية','4 خطوط، كل خط ربع.'],
 ['sla','SLA','الجهاز مبرمج على بطارية أسيد.'],
 ['li','LI','الجهاز مبرمج على ليثيوم.'],
 ['home','البيت','توجد كهرباء خارجة إلى البيت.'],
 ['byp','BYPASS','كهرباء الدولة تذهب مباشرة إلى البيت.'],
 ['tow','كهرباء الدولة','توجد كهرباء على مدخل الـ AC، والجهاز يقبلها.']],
 q:[{k:'dcdc',q:'الألواح موصولة، لكن كيف تعرف أن شاحن الشمس يعمل؟'},{k:'byp',q:'أيّ كلمة تخبرك أن البيت يستهلك من كهرباء الدولة مباشرة؟'},{k:'sla',q:'لدى الزبون ليثيوم، والشاشة تقول إن الجهاز ما زال على أسيد. أيّ رمز كشفه؟'},{k:'tow',q:'أين تعرف إن كان الجهاز يقبل كهرباء الدولة؟'},{k:'dcac',q:'كهرباء الدولة مقطوعة. أيّ مربّع يجب أن يكون مضاءً لتوجد كهرباء؟'},{k:'bat',q:'أين ترى كم بقي في البطارية بنظرة واحدة؟'}]},
{id:'enter',g:1,name:'كيف تدخل وتحفظ',
 n:[['enter','ادخل إلى البرمجة','من أيّ صفحة، استمر بالضغط على ENTER لمدة ثانيتين.',{i:0}],['C','رقم البرنامج','في الوسط بين القوسين. يبدأ من 00.',{p:0}],['down','التنقّل','DOWN للبرنامج التالي، وUP للسابق.',{p:3}],['enter','افتح البرنامج','ضغطة ENTER. تبدأ القيمة على اليمين بالوميض.',{p:1,v:'SUb',b:1}],['up','التغيير','UP أو DOWN لتختار. استمر بالضغط ليتحرّك أسرع.',{p:1,v:'SbU',b:1}],['enter','الحفظ','ENTER مرّة ثانية. إذا ضغطت MENU بدلاً منها، فلا يُحفظ شيء.',{p:1,v:'SbU'}],['esc','الخروج','MENU تعيدك إلى صفحات القراءة. وكذلك ENTER على 00.',{p:0}]],
 q:[{m:'set',q:'ادخل إلى البرمجة.'},{pr:5,q:'اذهب إلى برنامج 05، دون أن تفتحه.'},{a:{1:'SbU'},st:'i',q:'ضع برنامج 01 على SbU واحفظ.'},{m:'info',s:{p:4},q:'أنت داخل البرمجة. عُد إلى صفحات القراءة دون أن تغيّر شيئاً.'}]},
{id:'p01',g:2,p:1,name:'01 Output source',n:[['C','01','من يغذّي البيت أولاً. أهم برنامج في الجهاز.',{p:1,v:'SUb'}],...O(1,['SUb','','الشمس أولاً، وكهرباء الدولة تكمّل. البطارية فقط عندما تنقطع كهرباء الدولة. هكذا يأتي من المصنع.'],['SbU','','الشمس والبطارية معاً، نهاراً وليلاً. كهرباء الدولة فقط عندما تنزل البطارية إلى برنامج 20، ويعود إلى البطارية عند 21.'],['SOL','','مثل SbU، لكن يجب أن توجد شمس. ما إن تغيب، يعود إلى كهرباء الدولة.'],['UtI','','كهرباء الدولة أولاً. الشمس والبطارية فقط عند انقطاعها.'])],
 q:[{a:{1:'SbU'},q:'زبون لديه بطارية كبيرة، ويريد أن يعيش عليها ليلاً ونهاراً ويدفع أقل ما يمكن لكهرباء الدولة.'},{s:{1:'SbU'},a:{1:'SUb'},q:'زبون يريد الاستفادة من الشمس في النهار، لكن أن تبقى البطارية ممتلئة للانقطاع.'},{a:{1:'UtI'},q:'مختبر لديه كهرباء دولة 24 ساعة مجاناً. الشمس فقط تشحن البطارية، والبطارية للطوارئ فقط.'},{s:{1:'SbU'},a:{1:'SOL'},q:'يريد أن تغذّي الشمس والبطارية في النهار، لكن ما إن تغيب الشمس يعود إلى كهرباء الدولة تلقائياً.'}]}];
const GROUPS=['قراءة الجهاز','الدخول والـ Reset','من يغذّي ومن يشحن','البطارية','التنقّل','الحماية','الشاشة والصوت','الضخّ إلى الشبكة','الأعطال'];
const PROJECTS=[];

;
var HOLD=3000; // مدّة كبسة ENTER
{
const $=s=>document.querySelector(s),app=$('#app'),WA='96179434479',KEY='ph18-5248-v1',NAME='محاكي MUST PH18-5248 PRO';
const clone=o=>JSON.parse(JSON.stringify(o)),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=s=>esc(s).replace(/(?:‎?-)?[A-Za-z0-9](?:(?:&amp;|[A-Za-z0-9.,:%()\/_+×=@ −-])*[A-Za-z0-9%)])?/g,m=>{const x=m.endsWith(')')&&!m.includes('(')?')':'';return `<bdi dir="ltr">${x?m.slice(0,-1):m}</bdi>${x}`});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const D0=()=>({name:'',phone:'',done:{},err:{},pr:{},coach:false,snd:true});let D=D0();
try{D={...D,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
let tt;const toast=s=>{const t=$('#toast');t.innerHTML=ar(s);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- الجهاز ---------- */
const V={P:clone(FACT),f:newF(),mode:'info',i:0,p:0,v:null,live:false,idle:0,off:false};
const reset=(P={},c={},f={})=>{V.P={...clone(FACT),...clone(P)};V.f=newF(c,f);V.mode='info';V.i=0;V.p=0;V.v=null;V.idle=0;V.off=false;V.ex=null;step(V.P,V.f)};
const HK=['enter','esc'],HT=k=>HOLD*(k=='enter'?2/3:2);
function lcdState(){
  const P=V.P,x=V.ex||{},o={on:{}},f=x.e&&!V.f.fault?{...V.f,pv:0,pl:0,bat:0,a:0,exp:0,grid:0,out:0,pc:false,uc:false,line:false,U:x.e==3?62.4:x.e==4?39.8:x.e==56?0:ocv(V.f.soc)}:V.f;
  if(V.demo)return{d:['888','V','','888','V',''],c:'88',l:'BATT',r:'LOAD',dc:1,ac:1,tri:1,err:1,lvl:4,ll:4,on:Object.fromEntries('pv,pvl,lk,pch,up,uc,ex,inv,byp,bat,sla,li,home,tow,mute,ovl'.split(',').map(k=>[k,1]))};
  const n=V.p;o.d=INFO[V.i](f,P);o.dc=!!o.d[6];o.ac=!o.dc;
  if(V.mode=='set'||V.mode=='edit'){o.d=scr(P,n,V.v??P[n]);o.c=p2(n);o.dc=o.ac=0;if(V.mode=='edit')o.blink='R'}
  if(V.mode=='rs'){o.d=['SEt','','',V.v||'nrt','',''];o.c='dt';o.dc=o.ac=0;o.blink='R'}
  const w=x.w||f.warn,e=x.e||f.fault;if(V.mode=='info'&&(w||e)){o.c=p2(e||w);o.tri=o.err=1;if(!e)o.blink='C'}
  o.l=o.d[2];o.r=o.d[5];const on=o.on,ch=f.bat<-.005,L=f.line,inv=f.on&&f.out>0&&!e&&(!L||f.pl>.01);
  on.pv=f.ctl.pv>.05;on.pvl=f.pv>.01;on.lk=!e&&f.pv>.01&&(f.pl>.01||f.exp>.01);on.pch=f.pc;on.up=f.bat>.005;on.uc=f.uc;on.ex=f.exp>.01;on.inv=inv;on.byp=!e&&L&&f.ctl.load-f.pl>.01;on.bat=1;on.ch=ch;on.li=P[14]=='LI';on.sla=!on.li;on.home=f.out>0&&!e;on.tow=f.ac;on.mute=P[24]=='bOF';on.ovl=w==67||e==7;
  if(!e)o.fl=[on.pvl&&[PPV,0],on.lk&&[PLK,8],f.pc&&[PCH,8],on.up&&[PUP,0],f.uc&&[PGI,0],f.uc&&[PDN,12],on.ex&&[PGO,0],inv&&[PIN,0],on.byp&&[PBY,0]].filter(Boolean);
  o.lvl=f.soc>=75?4:f.soc>=50?3:f.soc>=25?2:1;o.ll=f.out>0?Math.min(4,1+(f.ctl.load/1.3|0)):0;return o}
const LED=['AC / INV','CHG','FAULT'];
const KEYS=[['esc','MENU','<path d="M6 6h5v5H6zM13 6h5v5h-5zM6 13h5v5H6zM13 13h5v5h-5z" fill="currentColor"/>'],['up','UP','<path d="m6 15 6-7 6 7z" fill="currentColor"/>'],['down','DOWN','<path d="m6 9 6 7 6-7z"/>'],['enter','ENTER','<path d="M18 7v6H6M9 10l-3 3 3 3"/>']];
const ic=(s,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const device=()=>`<div class="dev"><div class="lcd" data-p="lcd"></div><div class="lds">${LED.map((s,i)=>`<div data-p="led${i}"><span>${s}</span><i></i></div>`).join('')}</div><div class="kys">${KEYS.map(([k,t,s])=>`<button data-key="${k}" data-p="${k}" aria-label="${t}"><u>${ic(s)}</u><span>${t}</span></button>`).join('')}</div><button class="swt" data-p="sw" id="pwr" aria-label="ON / OFF"><span>ON / OFF</span><b></b></button></div>`;
// النقط الماشية: ساعة وحدة للكل، فما بتقطّش لمّا تنرسم الشاشة
const GAP=52;let DOTS=[];
const dots=()=>{const q=calm?26:performance.now()*.06%GAP;for(const[p,n,ph,cs]of DOTS)cs.forEach((c,i)=>{const d=(q+ph)%GAP+i*GAP,on=d<=n;c.style.display=on?'':'none';if(on){const o=p.getPointAtLength(d);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}})};
const grab=()=>{DOTS=[...document.querySelectorAll('.fd path')].map(p=>{const n=p.getTotalLength(),cs=[];for(let i=0;i*GAP<=n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',6.5);p.parentNode.append(c);cs.push(c)}return[p,n,+p.dataset.ph,cs]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
let last='';
function draw(force){
  const b=$('.lcd');if(!b)return;const f=V.f,o=lcdState(),h=JSON.stringify(o)+V.off+f.live+!!V.demo;
  if(h!==last||force){last=h;b.className='lcd'+(!f.live&&!V.demo?' dead':V.off?' dark':'');b.innerHTML=lcdSVG(o);grab()}
  const L=document.querySelectorAll('.lds i'),x=V.ex||{},w=x.w||f.warn,e=x.e||f.fault,ch=f.bat<-.005;
  if(L.length){L[0].className=!f.on||e||!f.out?'':f.line?'on':'on fl';L[1].className=!f.live||e?'':Math.abs(f.bat)>.005?'on yl fl':'';L[2].className=e?'on red':w?'on red fl':''}
  $('#pwr')?.classList.toggle('on',f.on);badges()}
// أرقام الشرح فوق مكانها
const box=k=>{const e=$(`.dev [data-p="${k}"]`),r=$('.dev').getBoundingClientRect();if(!e)return null;const q=(e.querySelector(':scope>.hit')||e).getBoundingClientRect();return{x:q.left-r.left,y:q.top-r.top,w:q.width,h:q.height}};
const bg=(x,y,t,on)=>`<span class="n ${on?'on':''}" style="left:${x}px;top:${y}px">${t}</span>`;
function badges(){document.querySelectorAll('.dev>.n').forEach(e=>e.remove());if(!V.nums)return;const l=V.nums,d=$('.dev');
  l.n.forEach((x,i)=>{if(x[3]&&i!=V.sel)return;const b=box(x[0]);if(!b)return;const big=b.w>60;const Z={...(l.demo?{L:[0,1,20,4],C:[.5,1,0,8],R:[0,1,20,4]}:{}),lw:[1,.5,8],rw:[0,.5,-8],tri:[1,.3,6],err:[1,.8,6],sun:[1,.5,6],pv:[.5,1,0,4],dcdc:[.5,0,0,-8],dcac:[.5,0,0,-8],bat:[0,.5,-8],sla:[.5,0,8,-10],li:[.5,1,8,10],home:[1,.7,6],byp:[1,.7,6],tow:[0,.1,-6],mute:[0,.5,-8],ovl:[.2,1,-4,4],lbar:[0,.7,2]}[x[0]];d.insertAdjacentHTML('beforeend',Z?bg(b.x+b.w*Z[0]+Z[2],b.y+b.h*Z[1]+(Z[3]||0),i+1,i==V.sel).replace('"n ','"n sm '):bg(x[0]=='lcd'?b.x+14:x[0]=='C'?b.x+4:big?b.x+b.w-8:b.x+b.w+3,x[0]=='lcd'?b.y+12:/^[LCR]$/.test(x[0])&&!l.demo?b.y+b.h+(x[0]=='C'?12:2):b.y+(big?6:b.h/2),i+1,i==V.sel))})}
const near=(ev,keys)=>{const r=$('.dev').getBoundingClientRect(),X=ev.clientX-r.left,Y=ev.clientY-r.top;let best=null,bd=1e9;for(const k of keys){const b=box(k);if(!b)continue;const o=Math.hypot(Math.max(b.x-X,0,X-b.x-b.w),Math.max(b.y-Y,0,Y-b.y-b.h)),d=o*3+Math.hypot(X-b.x-b.w/2,Y-b.y-b.h/2)*.2+(k=='lcd'?9:0);if(o<34&&d<bd){bd=d;best=k}}return[best,X,Y]};

/* ---------- الصوت ---------- */
let AC;const beep=(ms=100,n=1)=>{if(!D.snd||V.P[24]!='bON')return;try{AC??=new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.value=2700;g.gain.value=0;for(let i=0;i<n;i++){g.gain.setValueAtTime(.03,t+i*.2);g.gain.setValueAtTime(0,t+i*.2+ms/1000)}o.connect(g).connect(AC.destination);o.start(t);o.stop(t+n*.2+ms/1000)}catch{}};

/* ---------- الكبسات ---------- */
function press(k,rep){
  if(!V.f.live)return toast('الشاشة مطفأة. شغّل الجهاز، أو صِل كهرباء الدولة أو الشمس');
  V.idle=0;if(V.off){V.off=false;return draw()}
  if(!rep)beep();const P=V.P,d=k=='up'?1:-1;
  if(V.mode=='info'){if(k=='up'||k=='down')V.i=(V.i-d+7)%7;else if(HOLD>1e3)toast(k=='enter'?'استمر بالضغط على ENTER لمدة ثانيتين لتدخل إلى البرمجة':'استمر بالضغط على MENU لمدة 6 ثوانٍ لتدخل إلى الـ Reset')}
  else if(V.mode=='rs'){if(k=='up'||k=='down')V.v=V.v=='rSt'?'nrt':'rSt';else if(k=='esc'){V.v=null;V.mode='info'}else{const y=V.v=='rSt';if(y&&window.NOSAVE&&V.ro!==0){V.v=null;V.mode='info';draw();return noSave()}if(y){V.P=clone(FACT);V.f.rst=1;step(V.P,V.f);toast('عاد الجهاز إلى برمجة المصنع')}V.v=null;V.mode='info';V.flow&&V.flow();y&&V.changed&&V.changed()}}
  else if(V.mode=='set'){if(k=='esc')V.mode='info';else if(k=='enter'){const L=locked(P,V.p);if(!V.p)V.mode='info';else if(L)toast(L);else{V.v=P[V.p];V.mode='edit'}}
    else V.p=PROG[(PROG.indexOf(V.p)-d+PROG.length)%PROG.length]}
  else{if(k=='esc'){V.v=null;V.mode='set';toast('لم يُحفظ شيء')}else if(k=='enter'){if(window.NOSAVE&&V.ro!==0&&V.ro!==V.p){V.v=null;V.mode='set';draw();return noSave()}P[V.p]=V.v;V.v=null;V.mode='set';toast('حُفظ');step(P,V.f);V.flow&&V.flow();V.changed&&V.changed()}else V.v=shift(V.p,V.v,d)}
  draw()}
let hold=null;const stop=()=>{if(!hold)return;clearTimeout(hold.t);hold.b.classList.remove('hd','ent');const h=hold;hold=null;if(HK.includes(h.k)&&!h.done)press(h.k)};
const down=(b)=>{const k=b.dataset.key;stop();if(V.block)return;b.classList.add('hd');hold={k,b};
  if(HK.includes(k)){if(V.mode=='info'&&V.f.live){b.style.setProperty('--h',HT(k)+'ms');b.classList.add('ent');hold.t=setTimeout(()=>{hold.done=true;b.classList.remove('ent');V.idle=0;V.off=false;if(k=='enter'){V.mode='set';V.p=0}else{V.mode='rs';V.v='nrt'}beep(300);draw()},HT(k))}return}
  press(k);if(k!='esc'){let n=0;const r=()=>{press(k,1);n++;hold&&(hold.t=setTimeout(r,V.mode=='edit'&&typeof V.v=='number'&&V.mode=='edit'&&!OPT[V.p]?(n>14?40:80):230))};hold.t=setTimeout(r,500)}};
app.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-key]');if(b&&!V.nums&&!V.tap){e.preventDefault();b.focus({preventScroll:true});down(b)}});
for(const x of['pointerup','pointercancel','blur'])addEventListener(x,stop);
app.addEventListener('keydown',e=>{const b=e.target.closest('[data-key]');if(b&&!V.nums&&!V.tap&&(e.key=='Enter'||e.key==' ')){e.preventDefault();if(!e.repeat)down(b)}});
app.addEventListener('keyup',stop);app.addEventListener('contextmenu',e=>{if(e.target.closest('.dev'))e.preventDefault()});
app.addEventListener('click',e=>{const d=e.target.closest('.dev');if(!d)return;if(V.tap)return V.tap(e);if(V.nums){const l=V.nums,[k]=near(e,l.n.map(x=>x[0]));if(k&&!l.n[0][3])V.pick(l.n.findIndex(x=>x[0]==k));return}
  if(e.target.closest('#pwr')&&!V.block){V.f.on=!V.f.on;V.mode='info';V.v=null;V.i=0;if(V.f.on)beep(400);step(V.P,V.f);V.flow&&V.flow();draw();V.changed&&V.changed()}});

/* ---------- لوحة التحكّم ---------- */
const KN={pv:['الشمس',0,5,'kW',.1],load:['سحب البيت',0,8,'kW',.1],vac:['فولت كهرباء الدولة',80,290,'V',1]};
const panel=()=>`<section class="pan" aria-label="لوحة التحكّم">${Object.entries(KN).map(([k,[t,a,b]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="${a}" aria-valuemax="${b}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}
 <div class="tgs"><button class="tg" data-sw="grid"><span>الشبكة</span><i></i></button><button class="tg" data-sw="gen"><span>المولّد</span><i></i></button><button class="tg" data-sw="snd"><span>الصوت</span><i></i></button></div><p id="nt_"></p></section>`;
function power(){
  const c=V.f.ctl;V.live=true;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const[,a,b,u]=KN[k],q=(c[k]-a)/(b-a);e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=(u=='V'?Math.round(c[k]):c[k].toFixed(1))+' '+u;e.setAttribute('aria-valuenow',c[k].toFixed(1))}
    for(const k of['grid','gen','snd']){const e=$(`[data-sw=${k}]`),v=k=='snd'?D.snd:c[k];e.classList.toggle('on',v);e.setAttribute('aria-pressed',v)}};
  V.flow=()=>{const f=V.f,am=f.vin?f.grid*1000/f.vin:0,lim=V.lim&&am>V.lim?`انتبه: السحب من المولّد ${am.toFixed(1)}A، والاشتراك ${V.lim}A. سيفصل القاطع. `:'';
    const n=$('#nt_');if(n){const h=ar(lim+f.note+(f.on&&!f.fault?`. البطارية ${Math.round(f.soc)}%`:''));if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lim||f.fault||f.warn||!f.on))}ui()};
  const upd=()=>{step(V.P,V.f);V.flow();draw()};
  app.querySelectorAll('.knob').forEach(e=>{const k=e.dataset.kn,[,a,b,,s]=KN[k];let la=0;const an=ev=>{const r=e.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI},set=v=>{c[k]=Math.max(a,Math.min(b,v));upd()};
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);la=an(ev);e.focus({preventScroll:true})};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const n=an(ev);let q=n-la;if(q>180)q-=360;if(q<-180)q+=360;la=n;set(c[k]+q/270*(b-a))};
    e.onpointerup=e.onpointercancel=()=>{c[k]=+(Math.round(c[k]/s)*s).toFixed(1);upd();V.changed&&V.changed()};
    e.onkeydown=ev=>{const q={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[ev.key];if(q){ev.preventDefault();set(+(c[k]+q*s).toFixed(1))}}});
  app.querySelectorAll('[data-sw]').forEach(e=>e.onclick=()=>{const k=e.dataset.sw;if(k=='snd'){D.snd=!D.snd;save();beep()}else c[k]=!c[k];upd();V.changed&&V.changed()});
  upd()}
// كل ثانية = 3 دقايق للبطارية
setInterval(()=>{if(!V.live||document.hidden)return;const f=V.f,was=f.ac;step(V.P,f,.05,1);
  if(f.fault)beep(900);else if(f.warn)beep(90,{67:2}[f.warn]||1);
  if(was&&!f.ac&&f.on&&V.P[25]=='AON')beep(500);if(++V.idle==60){if(V.P[23]=='LOF')V.off=true;if(V.P[22]=='PtE'&&!hold){V.mode='info';V.v=null;V.i=0}}
  V.flow&&V.flow();draw()},1000);

/* ---------- الصفحات ---------- */
const go=(f,...a)=>{stop();Object.assign(V,{live:false,lim:0,tap:null,nums:null,pick:null,changed:null,flow:null,demo:false,ex:null,block:false,ro:-1});$('#pop').innerHTML='';f(...a);scrollTo(0,0)};
const top_=(t,sub)=>`<div class="top"><button class="x" data-h="home" aria-label="رجوع">›</button><h2>${ar(t)}</h2>${sub?`<small>${ar(sub)}</small>`:''}</div>`;
const NL=LESSONS.length,isOpen=i=>(D.coach&&!window.DEMO)||i==0||D.done[LESSONS[i-1].id],nDone=()=>LESSONS.filter(l=>D.done[l.id]).length,pDone=()=>PROJECTS.filter(p=>D.pr[p.id]?.ok).length;
const pOpen=i=>D.coach||(nDone()==NL&&(i==0||D.pr[PROJECTS[i-1].id]?.ok));
const on=(s,f)=>app.querySelectorAll(s).forEach(b=>b.addEventListener('click',()=>f(b))),back=()=>on('[data-h=home]',()=>go(home));

// العينة المجانية: باقي الدروس مش موجودة بالملف أصلاً، بس أساميها
const DM=window.DEMO, LOCK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const lockLi=n=>`<button class="li pay" data-pay="1"><i>${LOCK}</i><b>${ar(n)}</b></button>`;
// العينة: بيتفرّج وبيغيّر، بس الحفظ بالنسخة الكاملة
const noSave=()=>{setTimeout(()=>{const p=$('#pop'),k=window.GATE?.inapp;p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="لم يُحفظ"><h2>لم يُحفظ التعديل</h2><p>${ar(k?'يمكنك مشاهدة كل شيء في الجهاز. الحفظ يحتاج إلى مفتاح.':'يمكنك مشاهدة كل شيء في الجهاز. لتحفظ وتبرمج، يجب أن تكون مشتركاً في النسخة الكاملة.')}</p><div class="row"><button class="btn go" data-c="buy">${k?'لديّ مفتاح':'أريد النسخة الكاملة'}</button><button class="btn" data-c="x">تابع المشاهدة</button></div></div></div>`;p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(c=='buy')return go(pay,'save');if(c=='x'||e.target.classList.contains('sheet'))p.innerHTML=''}},0)};
function pay(why){home();GATE.lock(why||(nDone()==LESSONS.length?'end':'lesson'))}
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);reset();
  app.innerHTML=`${window.GATE?'<a class="bk2" href="../../app/#tools">› التطبيق</a>':''}<h1 id="ttl">${ar(NAME)}</h1>${DM?'<p class="tag" style="margin:0 0 4px">'+GATE.tag+'</p>':''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>اسمك<input class="tx" id="nm" autocomplete="name"></label><label>رقم الواتساب (اختياري)<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">ابدأ التعلّم</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?'تابع: '+ar(LESSONS[nx].name):DM?'افتح النسخة الكاملة':p<5?'تابع المشاريع':'اعرض نتيجتك'}</button></div><div class="row"><button class="btn" id="rep">نتيجتي</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:NL)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>الدروس</b><span>${d} / ${DM?DM.total:NL}</span></summary><div class="in">${GROUPS.map((t,g)=>{const a=LESSONS.map((l,i)=>[l,i]).filter(([l])=>l.g==g),mo=DM?DM.more.filter(m=>m[0]==g):[];return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${a.filter(([l])=>D.done[l.id]).length} / ${a.length+mo.length}</span></summary>${a.map(([l,i])=>`<button class="li ${D.done[l.id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[l.id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`).join('')}${mo.map(m=>lockLi(m[1])).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>المشاريع</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-pj="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):'<p class="dim">تُفتح عندما تُنهي كل الدروس.</p>'}</details>
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة MUST. البرامج والأرقام والرموز والأعطال من دليل PH18-5248 PRO. النقاط الزرقاء إضافة للتعليم. وهذه تقريبية لأن الدليل لا يحدّدها أو يناقض نفسه: حركة فولت البطارية، ومدى برنامج 19، وتنقّلات برنامج 03، وكم تضخّ البطارية إلى الشبكة، ومدّة إضاءة الشاشة. وضعنا الكلمات CV وFLV وCOV على اليسار. المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
  power();draw(1);
  $('#start')?.addEventListener('click',()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أولاً')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);save();go(learn,0)});
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-pj]',b=>go(project,+b.dataset.pj));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الدروس مفتوحة':'أغلق وضع المدرّب')}})}
function setEx(x){V.P={...clone(FACT),...(x?.P||{})};V.ex=null;V.mode='info';V.v=null;V.i=0;if(!x)return;if('i'in x)V.i=x.i;if(x.rs){V.mode='rs';V.v=x.v||'nrt'}if('p'in x){V.p=x.p;V.mode=x.b?'edit':'set';V.v=x.v??null}if(x.w||x.e){V.ex=x}}
function learn(i){
  const l=LESSONS[i],N=l.n.length;reset();V.block=true;V.demo=!!l.demo;V.nums=l;V.sel=0;
  app.innerHTML=top_(l.name,`${i+1} / ${NL}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">السابق</button><button class="btn" id="nt">التالي</button></div><div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="tryit">جرّبها بنفسك</button></div>`;back();
  V.pick=n=>{V.sel=n;const x=l.n[n];if(x[3]||!l.demo)setEx(x[3]);V.f.on=x[3]?.off?false:true;if(x[3]?.e)Object.assign(V.f,{out:0,line:false,bat:0,pv:0,uc:false});else step(V.P,V.f);draw(1);$('#exp').innerHTML=`<i>${n+1}</i><div><b>${ar(x[1])}</b><small>${n+1} من ${N}</small><p>${ar(x[2])}</p></div>`;$('#pv').disabled=!n;$('#nt').disabled=n==N-1};
  V.pick(0);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=()=>go(free,i);$('#quiz').onclick=()=>go(quiz,i)}
function free(i){const l=LESSONS[i];reset();V.ro=l.p||(l.id=='enter'?1:-1);app.innerHTML=top_(l.name,'جرّب')+panel()+device()+`<div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="b2">ارجع إلى الشرح</button></div>`;back();if(l.p){V.mode='set';V.p=l.p}power();draw(1);$('#quiz').onclick=()=>go(quiz,i);$('#b2').onclick=()=>go(learn,i)}
const near_=(v,w)=>Array.isArray(w)?v>=w[0]&&v<=w[1]:same(v,w);
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap(o=>o.q.filter(q=>q.a||q.i).map(t=>({t,l:o,rev:1})));
  const qs=[...shuffle(l.q.map(t=>({t,l}))),...shuffle(old).slice(0,i<7?1:2)];let k=0,bad=[];
  const next=()=>{if(k>=qs.length)return end();const it=qs[k],t=it.t,L=it.l;go(()=>{});V.ro=0;
    reset(t.s&&!t.s.p&&!('i'in t.s)?t.s:{},t.c,t.f);if(t.s?.p){V.mode='set';V.p=t.s.p}else V.p=0;if(t.rs){V.mode='rs';V.v='nrt'}if(t.s&&'i'in t.s)V.i=t.s.i;
    if((t.a&&!t.st&&!it.rev)||t.pr)V.mode='set';V.demo=!!(L.demo&&t.k);
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.rev?'<span class="tag">مراجعة من درس قديم</span>':''}<p class="q">${ar(t.q)}</p>`+(t.t?panel():'')+device()+(t.c_?`<div class="row"><input class="tx" id="cd" inputmode="numeric" maxlength="2" placeholder="الكود" aria-label="الكود" dir="ltr"><button class="btn go" id="ck">افحص</button></div>`:t.k?'<p class="dim">اضغط على المكان الصحيح في الجهاز.</p>':'<div class="row"><button class="btn go" id="ck">انتهيت، افحص</button></div>')+'<div id="fb" aria-live="polite"></div>';
    back();if(t.t)power();if(t.c_)V.block=true;draw(1);
    const done=(ok,msg)=>{$('#toast').classList.remove('on');V.block=true;V.live=false;V.tap=V.tap?()=>{}:null;if(!ok){bad.push(t.q);const E=D.err[L.id]??={};E[t.q]=(E[t.q]||0)+1;save()}
      $('#ck')&&($('#ck').disabled=true);$('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(msg)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})};
    if(t.k)V.tap=e=>{const ks=L.n.map(x=>x[0]),[g,X,Y]=near(e,[...new Set(ks)]);if(!g)return toast('اضغط على مكان في الجهاز');const x=L.n.find(x=>x[0]==g),ok=g==t.k;$('.dev').insertAdjacentHTML('beforeend',bg(X,Y,ok?'✓':'✗',!ok));done(ok,ok?`${x[1]}: ${x[2]}`:`ضغطت على ${x[1]}. هذه: ${x[2]}`)};
    else $('#ck').onclick=()=>{
      if(t.c_){const v=$('#cd').value.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!v)return toast('اكتب الكود أولاً');const w=(L.n.find(x=>x[1].startsWith(t.c_))||L.n.find(x=>x[1].includes(t.c_)));return done(+v==+t.c_,+v==+t.c_?`${w[1]}. ${w[2]}`:'ليس هذا هو الكود. عُد إلى الشرح وانظر لأيّ شيء كل كود')}
      if(t.t){const ok=!!t.t(V.f);return done(ok,ok?V.f.note:t.h)}
      if(V.mode=='edit')return toast('ما زالت القيمة تومض. احفظها بـ ENTER أولاً');
      if(t.i){const ok=V.mode=='info'&&t.i.includes(V.i);return done(ok,ok?'وصلت إلى الصفحة الصحيحة':'ليست هذه الصفحة. انظر إلى الوحدة بجانب كل رقم')}
      if(t.m)return done(V.mode==t.m,V.mode==t.m?'تمام':t.m=='set'?'استمر بالضغط على ENTER لمدة ثانيتين من صفحات القراءة':'MENU تعيدك إلى صفحات القراءة');
      if(t.pr)return done(V.mode!='info'&&V.p==t.pr,V.mode!='info'&&V.p==t.pr?'تمام':'ليس هذا البرنامج. الرقم في الوسط بين القوسين');
      const w=Object.keys(t.a).filter(n=>!near_(V.P[n],t.a[n])),x={...FACT,...(t.s&&!t.s.p?t.s:{})},ex=Object.keys(FACT).filter(n=>!(n in t.a)&&!same(V.P[n],x[n]));
      const nm=n=>String(n).padStart(2,'0');done(!w.length&&!ex.length,!w.length&&!ex.length?why(t.a):w.length?`برنامج ${w.map(n=>nm(PN(n))).join(' و ')} غير مضبوط. ${tip(PN(w[0]))}`:`غيّرت برنامج ${ex.map(n=>nm(PN(n))).join(' و ')} ولم يكن ذلك مطلوباً`)}};
  const tip=n=>{const o=LESSONS.find(o=>o.p==n);return o?o.n[0][2]:''},why=a=>Object.entries(a).map(([n,v])=>{const o=LESSONS.find(o=>o.p==PN(n)),x=o?.n.find(x=>x[3]&&same(x[3].v,v)&&x[0]=='R');return `برنامج ${p2(PN(n))} على ${show(+n,v).trim()}${x&&typeof v!='number'?': '+x[2]:''}`}).join(' ');
  const end=()=>{const ok=!bad.length;D.tries??={};D.tries[l.id]=(D.tries[l.id]||0)+(D.done[l.id]?0:1);if(ok)D.done[l.id]=true;save();
    if(ok){const m=i+1<NL;if(!m&&DM)return go(pay);m?go(learn,i+1):go(project,Math.max(0,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)));return toast(m?'كلها صحيحة. هذا هو الدرس التالي':'أنهيت كل الدروس. ابدأ المشاريع')}
    go(()=>{});app.innerHTML=top_(l.name)+`<h1 style="margin:24px 0 8px">الأخطاء: ${bad.length}</h1><p>يجب أن تكون كلها صحيحة لتنتقل. راجع هذه الأسئلة:</p>${bad.map(b=>`<div class="miss">${ar(b)}</div>`).join('')}<div class="row"><button class="btn go" id="r">ارجع إلى الشرح</button><button class="btn" id="g">أعِد الأسئلة</button></div>`;
    back();$('#r').onclick=()=>go(learn,i);$('#g').onclick=()=>go(quiz,i)};
  next()}
function project(i){
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false},init=()=>reset(q.init,q.c,q.f);init();if(P.S&&!P.ok){V.P=clone(P.S);V.f=newF(P.c,{soc:P.soc,on:P.on})}
  app.innerHTML=top_(q.name,`مشروع ${i+1} / 5`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>المطلوب</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">افحص عملي</button><button class="btn" id="re">من الأول</button></div><div id="res" aria-live="polite"></div>`;
  back();V.lim=q.lim||0;V.changed=()=>{P.S=clone(V.P);P.c=clone(V.f.ctl);P.soc=V.f.soc;P.on=V.f.on;save()};power();draw(1);
  $('#re').onclick=()=>{init();P.S=null;save();power();draw(1);$('#res').innerHTML='';toast('عاد الجهاز كما استلمته')};
  $('#chk').onclick=()=>{$('#toast').classList.remove('on');if(V.mode=='edit')return toast('ما زالت القيمة تومض. احفظها بـ ENTER أولاً');
    const fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!near_(c[0]=='bms'?V.f.ctl.bms:c[0]=='on'?V.f.on:V.P[c[0]],c[1])),I={...FACT,...q.init},ex=Object.keys(FACT).filter(n=>!q.ck.some(c=>c[0]==n)&&!same(V.P[n],I[n]));if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(ex.length)P.extra=(P.extra||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(ex.length?1:0);
    if(!bad){P.ok=true;P.S=null;save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج بشكل صحيح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع التالي':'اعرض نتيجتك وأرسلها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صحيح ${tot-bad} من ${tot}</h2>${names?(ex.length?`<div class="miss"><b>${ar(`غيّرت برنامج ${ex.map(n=>p2(PN(n))).join(' و ')} ولم يكن مطلوباً`)}</b></div>`:'')+fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[2])}</b><span></span></summary><p class="dim">${ar(c[0]=='bms'?'انظر إلى زرّ كابل BMS في الأعلى':c[0]=='on'?'انظر إلى زرّ ON / OFF':'راجع برنامج '+p2(PN(c[0])))}</p></details>`).join(''):'<p>ما زالت هناك أخطاء، وسيعود الزبون للاتصال. ابحث أكثر. بعد 3 محاولات يظهر لك أين.</p>'}`}
    $('#res').scrollIntoView({block:'start'})}}
function reportText(){
  const nm=id=>(LESSONS.find(l=>l.id==id)||{name:id}).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]);
  const L=['نتيجة '+NAME,'الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
  L.push(`الدروس: ${nDone()} من ${NL}`,`المشاريع: ${pDone()} من 5`,`أغلاط الأسئلة: ${E.reduce((a,b)=>a+b[1],0)}`);if(D.coachUsed)L.push('ملاحظة: فُعّل وضع المدرّب');
  if(E.length){L.push('','أكثر الدروس التي أخطأ فيها:');for(const[id,n,o]of E.slice(0,6)){L.push(`- ${nm(id)}: ${n}`);const w=Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0];L.push('  '+(w.length>70?w.slice(0,70)+'…':w))}}
  const pr=PROJECTS.filter(p=>D.pr[p.id]?.tries);if(pr.length){L.push('','المشاريع:');for(const p of pr){const x=D.pr[p.id];L.push(`- ${p.name}: ${x.ok?'منجز':'ليس بعد'}، محاولات ${x.tries}`);const m=Object.entries(x.miss).sort((a,b)=>b[1]-a[1]);if(m.length)L.push('  أخطاء في برنامج: '+m.map(([j])=>p.ck[j][0]=='bms'?'كابل BMS':p.ck[j][0]=='on'?'ON / OFF':p2(PN(p.ck[j][0]))).join('، '));if(x.extra)L.push('  غيّر برامج غير مطلوبة')}}
  return L.join('\n')}
function report(){
  const t=reportText(),all=pDone()==5;app.innerHTML=top_('نتيجتي')+`<h1>${all?'أنهيت المشاريع الـ5':'ما زلت في الطريق'}</h1><p>${all?'أرسل النتيجة إلى أنور ليرى أين كنت تخطئ.':'يمكنك أن ترسل إلى أنور ما وصلت إليه.'}</p><details class="grp"><summary><b>اعرض التفاصيل</b><span></span></summary><pre id="rt"></pre></details><div class="row"></div><a class="btn go" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(t)}">أرسلها عبر واتساب</a><div class="row"><button class="btn" id="cp">انسخها</button><button class="btn" id="rs">ابدأ من جديد</button></div>`;
  $('#rt').innerHTML=ar(t);back();$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(t);toast('نُسخت')}catch{toast('تعذّر النسخ. حدّد النص وانسخه')}};
  let c=0;$('#rs').onclick=e=>{if(!c++){e.target.textContent='متأكّد؟ سيُمحى كل شيء';return}D=D0();save();go(home)}}
addEventListener('resize',badges);if(window.GATE?.name&&!D.name){D.name=GATE.name.slice(0,40);save()}
window.SIMSTAT=()=>({lessons:nDone(),total:NL,projects:pDone(),mistakes:Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0),data:{text:reportText()}});
window.V_=V;
const FXD={};
// [الاسم، الرسمة، الاسم بالإنجليزي، شو صار، شو بتعمل، صيانة؟]
const FXL={};
const FXI=(()=>{const s=(c,b)=>`<svg class="fi ${c}" viewBox="0 0 64 44" aria-hidden="true">${b}</svg>`,sp='<path class="sp" d="M32 6l3 9 9-3-5 8 9 4-9 3 4 8-9-4-3 9-3-9-9 4 5-8-9-3 9-4-5-8 9 3z"/>';
return{
short:s('i-sh',`<g class="wa"><path class="r" d="M2 14H18Q26 14 29 20"/><path class="cu" d="M29 20l3 4"/></g><g class="wb"><path class="b" d="M62 34H46Q38 34 35 28"/><path class="cu" d="M35 28l-3-4"/></g>${sp}`),
over:s('i-ov','<path d="M12 36a20 20 0 1 1 40 0"/><path class="r" d="M45 21a20 20 0 0 1 7 15"/><path class="nd" d="M32 36V20"/><circle cx="32" cy="36" r="3" class="f"/>'),
surge:s('i-su','<path class="dm" d="M4 38H60"/><path class="wv" d="M4 30h14l5-4 6-20 6 28 5-6h20"/>'),
fan:s('i-fa','<rect x="13" y="3" width="38" height="38" rx="5"/><g class="bl"><circle cx="32" cy="22" r="3" class="f"/><path d="M32 19q-7-9 1-13 7 4-1 13M35 22q9-7 13 1-4 7-13-1M32 25q7 9-1 13-7-4 1-13M29 22q-9 7-13-1 4-7 13 1"/></g><path class="x" d="M20 10l24 24M44 10 20 34"/>'),
heat:s('i-he','<path d="M27 26V8a5 5 0 0 1 10 0v18a9 9 0 1 1-10 0z"/><path class="mr" d="M32 33V12"/><circle class="rf" cx="32" cy="33" r="5"/><path class="dm" d="M42 10h6M42 17h6M42 24h6"/>'),
low:s('i-lo','<path class="dm" d="M6 22H58" stroke-dasharray="4 4"/><path class="wl" d="M6 22q6.500-26 13 0t13 0 13 0 13 0"/>'),
high:s('i-hi','<path class="dm" d="M6 22H58" stroke-dasharray="4 4"/><path class="wh" d="M6 22q6.500-14 13 0t13 0 13 0 13 0"/>'),
freq:s('i-fr','<path class="wf" d="M4 22q4-20 8 0t8 0 8 0 8 0 8 0 8 0 8 0"/>'),
blow:s('i-bl','<rect x="10" y="10" width="40" height="24" rx="4"/><path d="M54 18v8"/><path class="lv" d="M15 15v14M22 15v14M29 15v14M36 15v14M43 15v14"/>'),
bhigh:s('i-bh','<rect x="10" y="10" width="40" height="24" rx="4"/><path d="M54 18v8M30 16v12M24 22h12"/><path class="up" d="M10 6l6-4 6 4M42 6l6-4 6 4"/>'),
bcut:s('i-bc','<rect x="4" y="12" width="26" height="20" rx="4"/><path d="M34 18v8"/><path class="r cl" d="M34 22h10"/><path class="r" d="M50 22h12"/><path class="x" d="M44 14l6 16M50 14l-6 16"/>'),
pv:s('i-pv','<path d="M16 8H54L46 34H8zM29 8l-8 26M41 8l-8 26M12 21H50"/><path class="x" d="M50 24l10 14M60 24 50 38"/>'),
iso:s('i-is','<path class="r" d="M4 14H60"/><path class="dr" d="M32 14c-6 8-6 12 0 12s6-4 0-12"/><path d="M22 34h20M26 38h12M30 42h4"/>'),
arc:s('i-ar',`<path class="r" d="M2 22h20M20 16v12M42 22h20M44 16v12"/>${sp}`),
bus:s('i-bu',`<rect x="6" y="6" width="52" height="32" rx="3"/><rect x="24" y="15" width="16" height="14" rx="2"/><path d="M28 15V6M36 15V6M28 29v9M36 29v9M24 22H6M40 22h18"/><circle cx="14" cy="13" r="3"/><circle cx="50" cy="31" r="3"/>${sp}`),
sens:s('i-se','<circle cx="32" cy="22" r="15"/><circle cx="32" cy="22" r="7"/><path class="r" d="M2 22h23M39 22h23"/><path class="x" d="M20 10l24 24M44 10 20 34"/>'),
relay:s('i-re','<rect x="8" y="6" width="48" height="32" rx="3"/><path d="M8 28h14M42 28h14"/><path class="ct" d="M22 28 42 28"/><path d="M26 12h12v6H26z"/>'),
comm:s('i-co','<rect x="2" y="12" width="16" height="20" rx="3"/><rect x="46" y="12" width="16" height="20" rx="3"/><path class="g c1" d="M18 22h9"/><path class="g c2" d="M46 22h-9"/><path class="x" d="M27 15l10 14M37 15 27 29"/>'),
stop:s('i-st','<circle cx="32" cy="22" r="17"/><circle class="rf" cx="32" cy="22" r="10"/>')}})();
/* ---------- قسم الأعطال: كل كبسة بتعمل عطل، وكبسة تانية بتصلّح السبب ---------- */
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["over","Overload","over"],["surge","Over current","surge"],["uv","Under voltage","low"],["ov","Over voltage","high"],["uf","Frequency منخفضة","freq"],["of","Frequency مرتفعة","freq"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["bus","بورد الـ DC: فولت مرتفع","bus"],["buslo","بورد الـ DC: فولت منخفض","bus"],["busst","بورد الـ DC لم يقلع","bus"],["mppt","بورد الشمس معطّل","bus"],["blow","فرغت البطارية","blow"],["bhigh","فولت البطارية مرتفع","bhigh"],["bcut","البطارية مفصولة","bcut"],["pvhi","فولت الألواح مرتفع","pv"],["outhi","خرج البيت مرتفع","high"],["outlo","خرج البيت منخفض","low"],["dcout","DC على خرج البيت","bus"],["relay","الـ Relay معطّل","relay"],["sens","حسّاس الأمبير معطّل","sens"],["soft","بورد الـ AC لم يقلع","bus"],["comm","البوردات لا تتواصل","comm"],["derate","خفّض الجهاز قدرته","heat"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
