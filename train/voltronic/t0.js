window.DEMO={"total":35,"pr":["بطارية ليثيوم جديدة","تخفيف فاتورة كهرباء الدولة","عيادة Backup","مولّد الحيّ والمؤقّت","أفسد فنيّ قبلك كل شيء"],"more":[[0,"خريطة الطاقة"],[0,"بقية الرموز"],[0,"صفحات كهرباء الدولة والشمس"],[0,"صفحات البطارية والبيت"],[0,"الإنتاج والوقت والنسخة"],[3,"02 Max charging current"],[2,"03 AC input range"],[3,"05 Battery type"],[3,"عندما ينقطع كابل الـ BMS"],[5,"06 Overload restart"],[5,"07 Temperature restart"],[2,"09 Output frequency"],[2,"10 Output voltage"],[3,"11 Utility charging current"],[4,"12 Back to utility"],[4,"13 Back to battery"],[2,"16 Charger priority"],[6,"18 و22 الصافرة"],[6,"19 و20 الشاشة"],[5,"23 Overload bypass"],[3,"26 و27 فولت الشحن"],[3,"29 Low DC cut-off"],[3,"30 إلى 36 Equalization"],[6,"25 و37 و93 و94 السجلّ"],[7,"95 إلى 99 الساعة"],[7,"مؤقّت من يغذّي"],[7,"مؤقّت من يشحن"],[7,"قائمة الـ USB"],[8,"التنبيهات"],[8,"أعطال تحلّها بيدك"],[8,"أعطال الصيانة"]],"pitch":"","get":[]};window.NOSAVE=1;
// Voltronic Axpert VM III 5KW: البرامج، الشاشة، والطاقة. الأرقام والرموز من كتاب الجهاز نسخة 1.5
// o0..o2 تايمر مين بيغذّي (USb,SUb,SbU)، c0..c2 تايمر مين بيشحن (CSO,SNU,OSO). 23 = 00 لـ 23 = مش مستعمل
const FACT={1:'USb',2:60,3:'APL',5:'AGn',6:'Lrd',7:'trd',9:50,10:230,11:30,12:46,13:54,16:'SNU',18:'bON',19:'ESP',20:'LON',22:'AON',23:'bYd',25:'FEN',26:56.4,27:54,29:42,30:'EdS',31:58.4,33:60,34:120,35:30,36:'AdS',37:'Nrt',93:'Nrt',94:10,95:0,96:12,97:1,98:1,99:26,o0:23,o1:23,o2:23,c0:23,c1:23,c2:23};
const PROG=[0,1,2,3,5,6,7,9,10,11,12,13,16,18,19,20,22,23,25,26,27,29,30,31,33,34,35,36,37,93,94,95,96,97,98,99];
const MID={11:'UtI',26:'Cv ',27:'FLv',29:'COv',31:'Ev ',95:'nIN',96:'HOU',97:'dAY',98:'nON',99:'YEA'};
const T10=(a,b)=>Array.from({length:(b-a)/10+1},(_,i)=>a+i*10);
const OPT={1:['USb','SUb','SbU'],2:T10(10,80),3:['APL','UPS'],5:['AGn','FLd','USE','PYL'],6:['Lrd','LrE'],7:['trd','trE'],9:[50,60],10:[220,230,240],11:[2,...T10(10,60)],12:[44,45,46,47,48,49,50,51],13:['FUL',48,49,50,51,52,53,54,55,56,57,58],16:['CSO','SNU','OSO'],18:['bON','bOF'],19:['ESP','KEP'],20:['LON','LOF'],22:['AON','AOF'],23:['bYd','bYE'],25:['FEN','FdS'],30:['EEN','EdS'],36:['AEN','AdS'],37:['Nrt','rSt'],93:['Nrt','rSt'],94:[3,5,10,20,30,60]};
const RNG={26:[48,61,.1],27:[48,61,.1],29:[42,48,.1],31:[48,61,.1],33:[5,900,5],34:[5,900,5],35:[0,90,1],95:[0,59,1],96:[0,23,1],97:[1,31,1],98:[1,12,1],99:[17,99,1]};
const UNIT={2:'A',9:'Hz',10:'V',11:'A',12:'V',13:'V',26:'V',27:'V',29:'V',31:'V'};
const TMN={o0:'USb',o1:'SUb',o2:'SbU',c0:'CSO',c1:'SNU',c2:'OSO'};
const K=(P,n)=>n,PN=n=>TMN[n]?'مؤقّت '+TMN[n]:n,usr=P=>P[5]=='USE',isLi=P=>P[5]=='PYL';
const locked=(P,n)=>isLi(P)&&[2,26,27,29].includes(n)?'مع PYL، يُضبط هذا البرنامج تلقائياً':[26,27,29].includes(n)&&!usr(P)?'هذا البرنامج يُفتح عندما يكون 05 على USE':n==30&&P[5]!='FLd'&&!usr(P)?'هذا البرنامج يُفتح عندما يكون 05 على FLd أو USE':n==36&&P[30]!='EEN'?'فعّل برنامج 30 أولاً':'';
const shift=(n,v,d)=>{if(OPT[n]){const o=OPT[n],num=typeof o[o.length-1]=='number',i=o.indexOf(v);return num?o[Math.max(0,Math.min(o.length-1,i+d))]:o[(i-d+o.length)%o.length]}
  const[a,b,s]=RNG[n];return Math.min(b,Math.max(a,+(v+d*s).toFixed(1)))};
const p2=n=>String(n).padStart(2,'0');
const show=(n,v)=>typeof v!='number'?v:TMN[n]?`${p2(v/100|0)} إلى ${p2(v%100)}`:n==35?v+'d':RNG[n]&&UNIT[n]=='V'?v.toFixed(1):String(v);
const same=(a,b)=>typeof a=='number'&&typeof b=='number'?Math.abs(a-b)<.05:a===b;
const inWin=(v,h)=>{const s=v/100|0,e=v%100;return s<=e?h>=s&&h<=e:h>=s||h<=e};
const eff=(P,k,n,h)=>{for(let i=0;i<3;i++){const v=P[k+i];if(v!=23&&inWin(v,h))return[TMN[k+i],1]}return[P[n],0]};

/* ---------- الطاقة ---------- kW، والبطارية 48V / 10 kWh ---------- */
const KWH=10,RC=.03,RD=.015,EFF=.93;
const OC=[[0,41],[5,44],[10,46],[20,47.8],[50,49.8],[80,51.6],[100,53.4]];
const ocv=s=>{for(let i=1;i<OC.length;i++)if(s<=OC[i][0]){const[a,b]=OC[i-1],[c,d]=OC[i];return b+(d-b)*(s-a)/(c-a)}return 53.4};
const newF=(c={},f={})=>({on:true,soc:70,full:false,ac:undefined,sbu:false,down:false,fault:0,warn:0,ov:0,rs:0,lost:0,kwh:3.88,lwh:9.88,ctl:{pv:2,load:1.2,vac:230,grid:true,gen:false,bms:true,clk:720,...c},...f});
function step(P,f,dt=0,rt=0){
  const c=f.ctl,ld=c.load,o=ocv(f.soc),Li=isLi(P),pv=c.pv<.05?0:c.pv,wasU=f.Ul??o;c.clk=(c.clk+dt*60)%1440;const h=c.clk/60|0;
  Object.assign(f,{vin:c.grid?c.vac:c.gen?230:0,pv:0,bat:0,grid:0,out:0,line:false,uc:false,pc:false,pl:0,a:0,ua:0,pa:0,U:o,warn:0,note:''});
  f.live=f.on||f.vin>=90||pv>0;const[op,ot]=eff(P,'o',1,h),[cp,ct]=eff(P,'c',16,h);f.op=op;f.cp=cp;
  const ups=P[3]=='UPS',v=f.vin;f.ac=f.ac?v>(ups?170:90)&&v<280:v>=(ups?180:100)&&v<=270;
  f.lost=Li&&!c.bms&&f.on?f.lost+rt:0;const dead=f.lost>=4;
  f.eq=P[30]=='EEN'&&P[36]=='AEN'&&(P[5]=='FLd'||usr(P));
  const us=usr(P),q=ld/5,cv=f.eq?P[31]:Li?53.2:us?P[26]:P[5]=='FLd'?58.4:56.4,fl=Li?53.2:us?P[27]:54,cut=Li?47:us?P[29]:q<.5?43:42,wl=Math.max(q<.5?46:44,Li||us?cut+.8:0);
  if(f.soc>=99.5||(f.soc>90&&cv-o<.15))f.full=true;else if(f.soc<92)f.full=false;
  const mA=f.full||dead?0:Math.min(P[2],Math.max(0,(cv-o)/RC)),kw=a=>a*Math.min(cv,o+a*RC)/1000,mK=kw(mA),amp=k=>{let u=o;for(let i=0;i<4;i++)u=o+k*1000/u*RC;return k*1000/u},N=[];
  const chg=pc=>f.ac&&(cp=='SNU'||(cp=='CSO'&&!pv))?kw(Math.min(P[11],Math.max(0,mA-amp(pc)))):0;
  const fin=(pc,uc)=>{f.pc=pc>.01;f.uc=uc>.01;if(f.bat<-.005){f.a=amp(-f.bat);f.ua=f.a*uc/(pc+uc);f.pa=f.a-f.ua;f.U=Math.min(cv,o+f.a*RC)}else if(f.bat>.005){f.a=f.bat*1000/(o-f.bat*1000/o*RD);f.U=o-f.a*RD}else f.U=f.full&&(pv||f.ac)?Math.min(fl,cv):o;
    if(dt){f.soc=Math.max(0,Math.min(100,f.soc-f.bat*dt/KWH*100));f.kwh+=f.pv*dt;if(f.out)f.lwh+=ld*dt}};
  if(!f.on){Object.assign(f,{fault:0,ov:0,rs:0,down:false,sbu:false,Ul:o});const pc=Math.min(pv,mK),uc=chg(pc);f.pv=pc;f.grid=uc/EFF;f.bat=-pc-uc;fin(pc,uc);
    f.note=f.live?`الجهاز مطفأ من زرّه، والبيت بلا كهرباء.${f.bat<-.01?' لكنه ما زال يشحن البطارية':''}`:'الجهاز مطفأ، ولا توجد كهرباء دولة ولا شمس، فالشاشة مطفأة';return f}
  if(f.fault){if(f.fault==7&&P[6]=='LrE'){f.rs+=rt;if(f.rs>=6){f.fault=0;f.rs=0;f.ov=0}}
    if(f.fault){f.note=f.fault==7?(P[6]=='LrE'?'عطل F07: زاد الحمل واستمر. سيعيد المحاولة تلقائياً':'عطل F07: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت. خفّف الحمل، وأطفئ الجهاز وشغّله'):'الجهاز متوقّف على عطل';return f}}
  let line=false;
  if(f.ac){if(op!='SbU')line=true;else{if(f.sbu){if(P[13]=='FUL'?f.full:wasU>=P[13])f.sbu=false}else if(wasU<=P[12])f.sbu=true;line=f.sbu;if(P[13]!='FUL'&&P[12]>=P[13])N.push('برنامج 12 ليس أقل من 13، فالجهاز يتنقّل باستمرار بين كهرباء الدولة والبطارية')}
    if(f.down||dead)line=true;
    if(!line&&ld>=5.25&&P[23]=='bYE')f.obp=true;if(ld<=5)f.obp=false;if(f.obp){line=true;N.push('زاد الحمل، فنقل البيت إلى كهرباء الدولة (برنامج 23)')}}else f.obp=false;
  let pl=0,pc=0,uc=0,d=0;
  if(line){
    if(op=='SUb'){pl=Math.min(pv,ld);pc=Math.min(pv-pl,mK)}else{pc=Math.min(pv,mK);pl=op=='SbU'?Math.min(pv-pc,ld):0}
    uc=chg(pc);f.grid=ld-pl+uc/EFF;f.out=v;f.ov=0;
  }else{
    const L=ld/EFF+.04;pl=Math.min(pv,L);d=L-pl;pc=Math.min(pv-pl,mK);f.out=P[10];
    if(dead&&d>.02){pl=0;d=0;pc=0;f.out=0}
    if(f.down){const u=o+amp(Math.min(pv,mK))*RC;if(u>=Math.max(46,cut+2))f.down=false;else{pc=Math.min(pv,mK);pl=0;d=0;f.out=0;N.push('فرغت البطارية وتوقّف الجهاز. تحتاج إلى شمس أو كهرباء دولة أو مولّد لتعود')}}
    if(f.out&&ld>=5.25){f.ov+=rt;if(f.ov>=(ld>=6.5?5:10)){f.fault=7;f.rs=0;f.out=0;f.note='عطل F07: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت';f.Ul=o;return f}}else f.ov=0;
  }
  f.line=line;f.pv=pl+pc;f.bat=d-pc-uc;f.pl=f.out?pl:0;fin(pc,uc);
  if(!line&&f.out&&d>.01&&(f.soc<=0||f.U<=cut)){f.down=true;Object.assign(f,{out:0,bat:0,pv:0,pl:0,a:0});N.push('وصلت البطارية إلى حدّ القطع، وتوقّف الجهاز')}
  if(line&&f.down&&f.U>=Math.max(46,cut+2))f.down=false;
  f.warn=!line&&f.out&&ld>=5.25?7:!line&&(f.down||(f.bat>.01&&f.U<=wl))?4:0;f.Ul=f.U;
  if((c.grid||c.gen)&&!f.ac)N.push(`${c.grid?'كهرباء الدولة':'المولّد'} ${v}V، والجهاز يرفضها ${v>=270?'لأنها مرتفعة':ups?'لأن برنامج 03 على UPS':'لأنها منخفضة جداً'}`);
  if(c.gen&&c.grid)N.push('المولّد يعمل بلا حمل، لأن الـ ATS على كهرباء الدولة');
  if(f.warn==7)N.push('تنبيه 07: الحمل زائد. بعد ثوانٍ يقطع');if(f.warn==4&&!f.down)N.push('تنبيه 04: البطارية منخفضة');
  if(f.lost)N.push(dead?'مرّت 10 دقائق بلا Communication، فأوقف الجهاز شحن البطارية وتفريغها':'لا يوجد Communication مع البطارية. افحص الكابل');
  if(!N.length){const src=c.grid?'كهرباء الدولة':'المولّد',g=c.grid?'ت':'ي';
    N.push(line?(pl>.05?`الشمس و${src} ${g}غذّيان البيت`:`${src} ${g}غذّي البيت`):d>.03?(pl>.05?'الشمس والبطارية تغذّيان البيت':'البطارية وحدها تغذّي البيت'):'الشمس تغذّي البيت');
    if(f.pc&&f.uc)N.push(`الشمس و${src} ${g}شحنان البطارية`);else if(f.pc)N.push('والشمس تشحن البطارية');else if(f.uc)N.push(`و${src} ${g}شحن البطارية`);else if(f.full&&line)N.push('البطارية ممتلئة')}
  if(ot)N.push(`الساعة ${p2(h)}، والمؤقّت مضبوط على ${op}`);if(ct)N.push(`والشحن على ${cp} من المؤقّت`);
  f.note=N.join('. ');return f}

/* ---------- صفحات القراءة: [فوق، نص، وحدة، كلمات، تحت، وحدة، كلمة] ---------- */
const d3=x=>x>=99.95?String(Math.round(x)):x.toFixed(1),k3=x=>x.toFixed(2),pvV=f=>f.ctl.pv>.05?300+f.ctl.pv*8:0;
const OV=f=>[d3(f.out),'V','OUTPUT'],BV=f=>['',d3(f.U),'V','BATT'],wk=(x,a,b)=>x>=.9995?[k3(x),b]:[String(Math.round(x*1000)),a],src=f=>'BATT'+(f.uc?' AC':'')+(f.pc?' PV':''),e3=x=>x>=99.95?String(Math.min(999,Math.round(x))):x>=9.995?x.toFixed(1):x.toFixed(2);
const INFO=[
 f=>['',d3(f.vin),'V','INPUT AC',...OV(f)], f=>['',f.vin?'50.0':'0.0','Hz','INPUT AC',...OV(f)],
 f=>['',d3(pvV(f)),'V','INPUT PV',...OV(f)], f=>['',f.pv>.01?(f.pv*1000/pvV(f)).toFixed(1):'0.0','A','INPUT PV',...OV(f)], f=>['',...wk(f.pv,'W','kW'),'INPUT PV',...OV(f)],
 f=>['',f.bat<-.005?String(Math.round(f.a)):'0','A',src(f),...OV(f)], f=>['',...wk(f.bat<0?-f.bat:0,'W','kW'),src(f),...OV(f)],
 f=>[...BV(f),...OV(f)], (f,P)=>[...BV(f),f.out?(f.line?'50.0':P[9].toFixed(1)):'0.0','Hz','OUTPUT'], f=>[...BV(f),String(f.out?Math.round(f.ctl.load/5*100):0),'%','OUTPUT'],
 f=>[...BV(f),...wk(f.out?f.ctl.load/.95:0,'VA','kVA'),'OUTPUT'], f=>[...BV(f),...wk(f.out?f.ctl.load:0,'W','kW'),'OUTPUT'], f=>[...BV(f),f.bat>.005?String(Math.round(f.a)):'0','A','BATT'],
 f=>['dAY',e3(f.kwh),'kWh','PV',e3(f.lwh),'kWh','OUTPUT'], f=>['nON',e3(f.kwh*30),'kWh','PV',e3(f.lwh*30),'kWh','OUTPUT'], f=>['YEA',e3(f.kwh*.36),'MWh','PV',e3(f.lwh*.36),'MWh','OUTPUT'], f=>['tOL',e3(f.kwh*.9),'MWh','PV',e3(f.lwh*.9),'MWh','OUTPUT'],
 (f,P)=>[p2(P[99]),p2(P[98]),'','',p2(P[97]),'',''], f=>['',p2(f.ctl.clk/60|0),'','',p2(f.ctl.clk%60|0),'',''],
 ()=>['U1','14','','','04','',''], ()=>['U2','03','','','03','',''], ()=>['U3','03','','','03','','']];
const scr=(P,n,v)=>[p2(n)+' ',n?MID[n]||'':'','','',n?show(n,v):'ESC',UNIT[n]||'',n==12||n==13||n==26||n==27||n==29||n==31?'BATT':''];

/* ---------- رسم الشاشة ---------- */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abfgcd',A:'abcefg',b:'fgecd',C:'afed',d:'bgecd',E:'afged',F:'afge',G:'afedc',H:'fbgec',I:'ef',K:'efg',L:'fed',N:'abcef',n:'gec',O:'abcdef',P:'afbge',Q:'abfgc',S:'afgcd',U:'fbcde',Y:'fgbcd',r:'efg',t:'fged',v:'fgb',' ':''};
const SP={a:'M5 0H31L25 7H11z',b:'M32 2V29L28 32 25 28V9z',c:'M32 35V62L25 55V36L28 32z',d:'M5 64H31L25 57H11z',e:'M4 35V62L11 55V36L8 32z',f:'M4 2V29L8 32 11 28V9z',g:'M9 32 13 28.500H23L27 32 23 35.500H13z'};
function num(x,y,s){s=String(s);const ch=[],dot=[];for(const c of s)if(c=='.')dot.push(ch.length-1);else ch.push(c);const pad=3-ch.length;let h='';for(let i=0;i<3;i++){const c=ch[i-pad]??' ';h+=`<g transform="translate(${x+i*46} ${y})">${'abcdefg'.split('').map(k=>`<path d="${SP[k]}" class="${(SEG[c]??'').includes(k)?'':'g0'}"/>`).join('')}${i<2?`<rect x="37" y="57" width="7" height="7" class="${dot.includes(i-pad)?'':'g0'}"/>`:''}</g>`}return h}
const HX={ac:[262,138],acdc:[328,176],pv:[262,214],dcdc:[328,252],bat:[394,214],dcac:[460,176],home:[526,138]};
const hexP=(x,y,r)=>[0,60,120,180,240,300].map(a=>`${(x+r*Math.cos(a*Math.PI/180)).toFixed(1)},${(y+r*Math.sin(a*Math.PI/180)).toFixed(1)}`).join(' ');
const PBY='M262 92H526',PUC='M296 124H350L380 172',PPV='M276 256L302 301H352L380 254',PIN='M406 172L438 124H492';
function lcdSVG(o){
  const n=o.on,W='fill="none" stroke="var(--lc)"';
  const g=(k,on,x,y,w,h,s,cl='')=>`<g data-p="${k}" class="${on?'':'g0'} ${cl}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/>${s}</g>`;
  const hex=(k,on,x,y,r,s,cl)=>g(k,on,x-r*.9,y-r*.86,r*1.8,r*1.72,`<polygon points="${hexP(x,y,r)}"/>${s}`,cl);
  const box=(on,x,y,w,t)=>`<g class="${on?'':'g0'}"><rect x="${x}" y="${y}" width="${w}" height="15"/><text x="${x+w/2}" y="${y+12}" text-anchor="middle" style="fill:var(--lc)">${t}</text></g>`,wd=(on,x,y,t)=>`<text x="${x}" y="${y+12}" class="${on?'':'g0'}">${t}</text>`;
  const row=(k,y,s,u)=>`<g data-p="${k}"><rect class="hit" x="8" y="${y-6}" width="188" height="76"/><g class="${o.blink==k?'bl':''}">${num(14,y,s)}</g><text x="154" y="${y+62}" style="font-size:18px">${u||''}</text></g>`;
  const cyc=(x,y,a,b)=>`<path d="M${x-22} ${y-6}a23 23 0 0 1 40-9M${x+22} ${y+6}a23 23 0 0 1-40 9" ${W} stroke-width="3.500"/><text x="${x-9}" y="${y+1}" text-anchor="middle" style="font-size:14px;fill:var(--lc)">${a}</text><path d="M${x-8} ${y+11}L${x+8} ${y-11}" stroke="var(--lc)" stroke-width="2"/><text x="${x+9}" y="${y+11}" text-anchor="middle" style="font-size:14px;fill:var(--lc)">${b}</text>`;
  const wedge=(y,lv,up,fl)=>[0,1,2,3].map(i=>{const x=402+i*50,h=9+i*6,h2=h+5;return`<path d="${up?`M${x} ${y-h}L${x+44} ${y-h2}V${y}H${x}z`:`M${x} ${y}H${x+44}V${y+h2}L${x} ${y+h}z`}" class="${lv>i?'':fl?'bl':'g0'}"/>`}).join('');
  const ar=(on,x,y,a)=>`<path d="M0-8 14 0 0 8z" transform="translate(${x} ${y}) rotate(${a})" class="${on?'':'g0'}"/>`,ln=(on,d)=>`<path d="${d}" class="ds ${on?'':'g0'}"/>`,w=o.w||'',t=o.t||'';
  return `<svg viewBox="0 0 620 372" aria-hidden="true">
  ${row('r1',14,o.d[0],'')}<path d="M10 92H194M10 220H194" stroke="currentColor" stroke-width="2.500"/>
  ${row('r2',118,o.d[1],o.d[2])}${row('r3',248,o.d[4],o.d[5])}
  <g data-p="src"><rect class="hit" x="8" y="93" width="188" height="20"/>${wd(w.includes('INPUT'),12,97,'INPUT')}${box(w.includes('BATT'),66,97,44,'BATT')}${box(w.includes('AC'),114,97,30,'AC')}${box(w.includes('PV'),148,97,30,'PV')}</g>
  <g data-p="dst"><rect class="hit" x="8" y="221" width="188" height="22"/>${wd(t=='OUTPUT',12,226,'OUTPUT')}${wd(t=='BATT',80,226,'BATT')}${wd(0,126,226,'TEMP')}</g>
  ${hex('tri',o.tri,214,50,21,`<path d="M214 36 201 60h26z" ${W} stroke-width="3"/><path d="M214 45v7M214 55v2" ${W} stroke-width="3"/>`,o.blink=='r1'?'bl':'')}
  ${hex('gear',o.gear,250,30,21,`<circle cx="250" cy="30" r="7" ${W} stroke-width="5"/><path d="M250 17v26M237 30h26M241 21l18 18M259 21l-18 18" ${W} stroke-width="3"/>`)}
  ${hex('clock',o.clock,286,50,21,`<circle cx="286" cy="50" r="12" ${W} stroke-width="3"/><path d="M286 42v9l6 4" ${W} stroke-width="3"/>`)}
  ${hex('usb',o.usb,322,30,21,`<text x="322" y="35" text-anchor="middle" style="font-size:13px;fill:var(--lc)">USB</text>`)}
  ${hex('bt',o.bt,358,50,21,`<path d="m350 42 15 15-7 7V36l7 7-15 15" ${W} stroke-width="2.500"/>`)}
  <g data-p="lbar"><rect class="hit" x="352" y="4" width="250" height="38"/><text x="396" y="20" text-anchor="end">LOAD</text>${wedge(8,o.ll,0)}</g>
  ${g('ovl',n.ovl,566,44,40,32,'<circle cx="592" cy="58" r="9"/><path d="m570 48 32 22" stroke="currentColor" stroke-width="4"/><path d="m584 66 7 11h-14z"/><circle cx="572" cy="50" r="5"/>')}
  ${ln(n.byp,PBY)}${ar(n.byp,526,92,0)}${ln(n.uc,PUC)}${ar(n.uc,378,170,58)}${ln(n.pvl,PPV)}${ar(n.pvl,378,257,-58)}${ln(n.inv,PIN)}${ar(n.inv,488,124,0)}
  <g class="fd">${(o.fl||[]).map(([d,p])=>`<path d="${d}" data-ph="${p}" fill="none"/>`).join('')}</g>
  ${g('byp',n.byp,354,82,80,21,`<rect x="356" y="84" width="76" height="17" rx="5"/><text x="394" y="97" text-anchor="middle" style="fill:var(--lc)">BYPASS</text>`)}
  ${hex('ac',n.ac,...HX.ac,38,`<path d="M243 138q9.500-24 19 0t19 0" ${W} stroke-width="4"/>`)}
  ${hex('acdc',n.uc,...HX.acdc,38,cyc(328,176,'AC','DC'))}
  ${hex('pv',n.pv,...HX.pv,38,`<path d="M240 200h26l-8 28h-26zM249 200l-8 28M257.500 200l-8 28M237 209h27M234 219h27" ${W} stroke-width="2.500"/><circle cx="277" cy="203" r="6" fill="var(--lc)"/><path d="M277 191v3M289 203h-3M286 194l-2 2M286 212l-2-2" ${W} stroke-width="2.500"/>`)}
  ${hex('dcdc',n.pvl,...HX.dcdc,38,cyc(328,252,'DC','DC'))}
  ${hex('bat',n.bat,...HX.bat,38,`<rect x="374" y="203" width="40" height="26" rx="3" ${W} stroke-width="3.500"/><path d="M380 199h8M400 199h8M379 216h10M399 216h10M404 211v10" ${W} stroke-width="3.500"/>`)}
  ${hex('dcac',n.inv,...HX.dcac,38,cyc(460,176,'DC','AC'))}
  ${hex('home',n.home,...HX.home,38,`<rect x="506" y="124" width="40" height="29" rx="5" ${W} stroke-width="3.500"/><path d="M516 135v7M526 131v7M536 135v7" ${W} stroke-width="4"/>`)}
  <text x="238" y="272" class="${n.pvl?'':'g0'}">MPPT</text>
  ${g('chg',n.chg,398,260,104,20,'<text x="402" y="275">CHARGING</text>')}
  ${hex('mute',n.mute,582,232,24,`<path d="M572 226h6l8-7v26l-8-7h-6zM570 246l24-28" ${W} stroke-width="3"/>`)}
  <g data-p="bbar"><rect class="hit" x="300" y="312" width="302" height="46"/><text x="396" y="352" text-anchor="end"><tspan class="${o.low?'':'g0'}">LOW </tspan>BATT</text>${wedge(354,o.lvl,1,n.chg)}</g>
  </svg>`}

;
// n:[مكان عالجهاز، العنوان، الشرح، حالة الشاشة؟]   q: سؤال  {k: اكبس وين | a: برمج | i: صفحة القراءة | c_: اكتب الكود | t: اعمل بالجهاز}
const TW2=(n,...o)=>o.map(([v,t,s])=>['r3',t||v,s,{p:n,v}]);
const LESSONS=[{id:'face',g:0,name:'واجهة الجهاز',
 n:[['lcd','الشاشة','منها تقرأ، ومنها تبرمج. لا تعمل باللمس، فكل العمل بالأزرار.'],
 ['esc','USB / ESC','ضغطة عادية تُخرجك أو تُلغي. و3 ثوانٍ تفتح قائمة الـ USB.'],
 ['tout','مؤقّت البيت','ضغطة 3 ثوانٍ: توقيت من يغذّي البيت.'],
 ['tchg','مؤقّت الشحن','ضغطة 3 ثوانٍ: توقيت من يشحن البطارية.'],
 ['up','UP','السابق. وفي الأرقام يزيد.'],
 ['down','DOWN','التالي. وفي الأرقام ينقص.'],
 ['enter','ENTER','3 ثوانٍ تُدخلك إلى البرمجة. وفي الداخل، ضغطة تفتح البرنامج وضغطة تحفظ.'],
 ['sw','زرّ التشغيل','الزرّ الدائري. بعد العطل، أطفئ وشغّل من هنا.']],
 q:[{k:'enter',q:'ما الزرّ الذي يُدخلك إلى البرمجة؟'},{k:'esc',q:'فتحت برنامجاً بالخطأ، ولا تريد تغيير شيء. ماذا تضغط؟'},{k:'tout',q:'تريد أن يعمل البيت على البطارية ليلاً فقط، بتوقيت. من أين تدخل؟'},{k:'tchg',q:'تريد تحديد الساعة التي تشحن فيها كهرباء الدولة البطارية. من أين تدخل؟'},{k:'sw',q:'توقّف الجهاز على عطل وعالجت السبب. أين تضغط ليعود؟'},{k:'down',q:'أنت في برنامج 05 وتريد 06. ماذا تضغط؟'}]},
{id:'leds',g:0,name:'اللمبات الـ6',
 n:[['set1','اللمبة 1 (يساراً في الأعلى)','مضاءة تعني أن البيت يستهلك من كهرباء الدولة.'],
 ['set2','اللمبة 2 (يساراً في الوسط)','مضاءة تعني أن البيت يستهلك من الشمس.'],
 ['set3','اللمبة 3 (يساراً في الأسفل)','مضاءة تعني أن البيت يستهلك من البطارية.'],
 ['led0','AC / INV','ثابتة تعني أنه على كهرباء الدولة. وميضها يعني أنه على البطارية أو الشمس.'],
 ['led1','CHG','وميضها يعني أن البطارية تُشحن. ثابتة تعني أنها ممتلئة.'],
 ['led2','FAULT','حمراء ثابتة تعني عطلاً وانقطاع الكهرباء عن البيت. وميضها يعني تنبيهاً، والبيت ما زال يعمل.']],
 q:[{k:'set3',q:'كهرباء الدولة مقطوعة وغابت الشمس. أيّ لمبة يسرى يجب أن تُضاء؟'},{k:'set2',q:'أيّ لمبة تؤكّد لك أن الألواح تغذّي البيت مباشرة؟'},{k:'led1',q:'أين تعرف أن البطارية ممتلئة دون أن تقرأ رقماً؟'},{k:'led2',q:'انقطعت الكهرباء عن البيت. أيّ لمبة تخبرك أن السبب عطل؟'},{k:'led0',q:'أيّ لمبة تومض عندما ينتقل البيت إلى البطارية؟'}]},
{id:'enter',g:1,name:'كيف تدخل وتحفظ',
 n:[['enter','ادخل إلى البرمجة','من أيّ صفحة، استمر بالضغط على ENTER لمدة 3 ثوانٍ.',{i:0}],['r1','رقم البرنامج','في الأعلى. يبدأ من 00، وبجانبه يُضاء الترس.',{p:0}],['down','التنقّل','DOWN للبرنامج التالي، وUP للسابق.',{p:3}],['enter','افتح البرنامج','ضغطة ENTER. تبدأ القيمة في الأسفل بالوميض.',{p:1,v:'USb',b:1}],['up','التغيير','UP أو DOWN لتختار. استمر بالضغط ليتحرّك أسرع.',{p:1,v:'SbU',b:1}],['enter','الحفظ','ENTER مرّة ثانية. إذا ضغطت ESC بدلاً منها، فلا يُحفظ شيء.',{p:1,v:'SbU'}],['esc','الخروج','ESC تعيدك إلى صفحات القراءة. وكذلك ENTER على 00.',{p:0}]],
 q:[{m:'set',q:'ادخل إلى البرمجة.'},{pr:5,q:'اذهب إلى برنامج 05، دون أن تفتحه.'},{a:{1:'SbU'},st:'i',q:'ضع برنامج 01 على SbU واحفظ.'},{m:'info',s:{p:3},q:'أنت داخل البرمجة. عُد إلى صفحات القراءة دون أن تغيّر شيئاً.'}]},
{id:'p01',g:2,p:1,name:'01 Output source',n:[['r1','01','من يغذّي البيت أولاً. أهم برنامج في الجهاز.',{p:1,v:'USb'}],...TW2(1,['USb','','كهرباء الدولة أولاً. الشمس والبطارية فقط عند انقطاعها.'],['SUb','','الشمس أولاً، وكهرباء الدولة تكمّل. البطارية فقط عندما تنقطع كهرباء الدولة.'],['SbU','','الشمس، ثم البطارية. كهرباء الدولة فقط عندما تنزل البطارية إلى برنامج 12.'])],
 q:[{a:{1:'SbU'},q:'زبون لديه بطارية كبيرة، ويريد أن يدفع أقل ما يمكن لكهرباء الدولة.'},{a:{1:'SUb'},q:'زبون يريد الاستفادة من الشمس في النهار، لكن أن تبقى البطارية ممتلئة للانقطاع.'},{s:{1:'SbU'},a:{1:'USb'},q:'مختبر لديه كهرباء دولة 24 ساعة مجاناً. لا يريد لمس البطارية إلا في الطوارئ.'}]}];
const GROUPS=['قراءة الجهاز','الدخول','من يغذّي ومن يشحن','البطارية','التنقّل','الحماية','الشاشة والصوت','الوقت والـ USB','الأعطال'];
const PROJECTS=[];

;
var HOLD=3000; // مدّة كبسة ENTER
{
const $=s=>document.querySelector(s),app=$('#app'),WA='96179434479',KEY='axvm3-v1',NAME='محاكي Voltronic Axpert VM III';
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
const HK=['enter','esc','tout','tchg'];
function lcdState(){
  const f=V.f,P=V.P,x=V.ex||{},o={on:{}};
  if(V.demo)return{d:['888','888','kWh','','888','kWh',''],w:'INPUT BATT AC PV',t:'OUTPUT',gear:1,tri:1,clock:1,usb:1,bt:1,lvl:4,ll:4,low:1,on:Object.fromEntries('byp,uc,inv,pvl,ac,home,ovl,pv,bat,chg,mute'.split(',').map(k=>[k,1]))};
  const n=V.p;o.d=INFO[V.i](f,P);o.bt=1;o.clock=V.mode=='info'&&(V.i==17||V.i==18);
  if(V.mode=='set'||V.mode=='edit'){let v=V.v??P[n];if(V.mode=='set'&&!V.nums){if(n==96)v=f.ctl.clk/60|0;if(n==95)v=f.ctl.clk%60|0}o.d=scr(P,n,v);o.gear=1;o.clock=n>=95;if(V.mode=='edit')o.blink='r3'}
  if(V.mode=='tm'){const N=[0,1,2].map(i=>TMN[V.tm+i]);o.gear=1;o.clock=1;if(V.ti==null)o.d=[N[0],N[1],'','',N[2],'',''];else{const v=V.v??P[V.tm+V.ti];o.d=[N[V.ti],p2(v/100|0),'','',p2(v%100),'',''];if(V.ts)o.blink=V.ts=='s'?'r2':'r3'}}
  if(V.mode=='usb'){o.gear=1;o.usb=1;o.d=V.u?['U01','','','','','','']:['UPG','SEt','','','LOG','','']}
  const w=x.w||f.warn,e=x.e||f.fault;if(V.mode=='info'){if(e)o.d[0]='F'+p2(e);else if(w){o.d[0]=p2(w)+' ';o.tri=1;o.blink='r1'}else if(f.eq&&!V.i)o.d[0]='EQ '}
  o.w=o.d[3];o.t=o.d[6];const on=o.on,ch=f.bat<-.005,iv=f.on&&f.out>0&&!f.line&&!e;
  on.ac=f.ac;on.byp=f.line&&!e;on.uc=f.uc;on.pv=f.ctl.pv>.05;on.pvl=f.pv>.01;on.inv=iv||(f.line&&f.pl>.01);on.bat=1;on.chg=ch;on.home=f.out>0&&!e;on.ovl=w==7||e==7;on.mute=P[18]=='bOF';
  if(!e)o.fl=[f.line&&f.out>0&&f.ctl.load-f.pl>.01&&[PBY,0],f.uc&&[PUC,0],f.pv>.01&&[PPV,0],on.inv&&[PIN,0]].filter(Boolean);
  o.lvl=f.soc>=75?4:f.soc>=50?3:f.soc>=25?2:1;o.low=o.lvl==1&&!ch;o.ll=f.out>0?Math.min(4,1+(f.ctl.load/1.25|0)):0;return o}
const LK=[['esc','USB / ESC','<path d="M5 4h6v5H5zM4 9h8v10H4zM8 12v4"/><path d="M15 9a5 5 0 1 1 0 8M15 6v3h3"/>'],['tout','مؤقّت البيت','<path d="M3 5h3v14H3M6 12h4"/><rect x="11" y="7" width="11" height="10" rx="2"/><path d="M14 11v2M17 10v2M20 11v2"/>'],['tchg','مؤقّت الشحن','<path d="M3 5h3v14H3M6 12h4"/><rect x="11" y="8" width="11" height="9"/><path d="M13 6h2M18 6h2M17 9l-2 4h3l-2 3"/>']];
const RK=[['up','UP','<path d="m6 15 6-7 6 7"/>','AC / INV'],['down','DOWN','<path d="m6 9 6 7 6-7"/>','CHG'],['enter','ENTER','<path d="M19 6v7H6M10 9l-4 4 4 4"/>','FAULT']];
const ic=(s,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const device=()=>`<div class="dev"><div class="lcd" data-p="lcd"></div><div class="pn"><div>${LK.map(([k,t,s],i)=>`<div class="kr">${ic(s,'gi')}<button data-key="${k}" data-p="${k}" aria-label="${t}"><u></u></button><i class="ld" data-p="set${i+1}"></i></div>`).join('')}</div><div>${RK.map(([k,t,s,l],i)=>`<div class="kr r"><span>${l}</span><i class="ld" data-p="led${i}"></i><button data-key="${k}" data-p="${k}" aria-label="${t}"><u></u></button>${ic(s,'gi')}</div>`).join('')}</div></div><button class="swt" data-p="sw" id="pwr" aria-label="ON / OFF"><b></b>${ic('<path d="M12 4v8M7 7a7 7 0 1 0 10 0"/>','gi')}</button></div>`;
// النقط الماشية: ساعة وحدة للكل، فما بتقطّش لمّا تنرسم الشاشة
const GAP=52;let DOTS=[];
const dots=()=>{const q=calm?26:performance.now()*.06%GAP;for(const[p,n,ph,cs]of DOTS)cs.forEach((c,i)=>{const d=(q+ph)%GAP+i*GAP,on=d<=n;c.style.display=on?'':'none';if(on){const o=p.getPointAtLength(d);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}})};
const grab=()=>{DOTS=[...document.querySelectorAll('.fd path')].map(p=>{const n=p.getTotalLength(),cs=[];for(let i=0;i*GAP<=n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',6.5);p.parentNode.append(c);cs.push(c)}return[p,n,+p.dataset.ph,cs]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
let last='';
function draw(force){
  const b=$('.lcd');if(!b)return;const f=V.f,o=lcdState(),h=JSON.stringify(o)+V.off+f.live+!!V.demo;
  if(h!==last||force){last=h;b.className='lcd'+(!f.live&&!V.demo?' dead':V.off?' dark':'');b.innerHTML=lcdSVG(o);grab()}
  const q=k=>$('.dev [data-p='+k+']'),x=V.ex||{},w=x.w||f.warn,e=x.e||f.fault,ch=f.bat<-.005,up=f.on&&!e&&f.out>0,S=(k,c)=>{const n=q(k);if(n)n.className='ld '+c};
  S('set1',up&&f.line?'on':'');S('set2',up&&f.pl>.01?'on':'');S('set3',up&&f.bat>.005?'on':'');S('led0',!up?'':f.line?'on':'on fl');S('led1',!f.live||e?'':ch?'on fl':f.full?'on':'');S('led2',e?'on red':w?'on red fl':'');
  $('#pwr')?.classList.toggle('on',f.on);badges()}
// أرقام الشرح فوق مكانها
const box=k=>{const e=$(`.dev [data-p="${k}"]`),r=$('.dev').getBoundingClientRect();if(!e)return null;const q=(e.querySelector(':scope>.hit')||e).getBoundingClientRect();return{x:q.left-r.left,y:q.top-r.top,w:q.width,h:q.height}};
const bg=(x,y,t,on)=>`<span class="n ${on?'on':''}" style="left:${x}px;top:${y}px">${t}</span>`;
function badges(){document.querySelectorAll('.dev>.n').forEach(e=>e.remove());if(!V.nums)return;const l=V.nums,d=$('.dev');
  l.n.forEach((x,i)=>{if(x[3]&&i!=V.sel)return;const b=box(x[0]);if(!b)return;const big=b.w>60;const Z={...(l.demo?{r1:[0,.5,0],r2:[0,.5,0],r3:[0,.5,0]}:{}),src:[0,.5,0],dst:[1,.5,8],tri:[.5,1,0,8],gear:[.5,1,0,8],clock:[.5,1,0,8],usb:[.5,1,0,8],bt:[.5,1,0,8],lbar:[.6,1,0,2],ovl:[.5,1,0,6],byp:[1,.5,8],ac:[0,.2,-2],acdc:[.5,0,0,-3],pv:[0,.8,-2],dcdc:[.5,1,0,5],bat:[.9,.9,6],dcac:[1,.6,4],home:[1,.3,2],chg:[1,.5,6],mute:[.5,0,0,-6],bbar:[0,.8,-2],set1:[1,.5,10],set2:[1,.5,10],set3:[1,.5,10],led0:[0,.5,-10],led1:[0,.5,-10],led2:[0,.5,-10]}[x[0]];d.insertAdjacentHTML('beforeend',Z?bg(b.x+b.w*Z[0]+Z[2],b.y+b.h*Z[1]+(Z[3]||0),i+1,i==V.sel).replace('"n ','"n sm '):bg(x[0]=='lcd'?b.x+14:big?b.x+b.w-4:b.x+b.w/2,x[0]=='lcd'?b.y+12:/^r[1-3]$/.test(x[0])?b.y+b.h*.6:b.y+(big?6:b.h/2),i+1,i==V.sel))})}
const near=(ev,keys)=>{const r=$('.dev').getBoundingClientRect(),X=ev.clientX-r.left,Y=ev.clientY-r.top;let best=null,bd=1e9;for(const k of keys){const b=box(k);if(!b)continue;const o=Math.hypot(Math.max(b.x-X,0,X-b.x-b.w),Math.max(b.y-Y,0,Y-b.y-b.h)),d=o*3+Math.hypot(X-b.x-b.w/2,Y-b.y-b.h/2)*.2+(k=='lcd'?9:0);if(o<34&&d<bd){bd=d;best=k}}return[best,X,Y]};

/* ---------- الصوت ---------- */
let AC;const beep=(ms=100,n=1)=>{if(!D.snd||V.P[18]!='bON')return;try{AC??=new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.value=2700;g.gain.value=0;for(let i=0;i<n;i++){g.gain.setValueAtTime(.03,t+i*.2);g.gain.setValueAtTime(0,t+i*.2+ms/1000)}o.connect(g).connect(AC.destination);o.start(t);o.stop(t+n*.2+ms/1000)}catch{}};

/* ---------- الكبسات ---------- */
function press(k,rep){
  if(!V.f.live)return toast('الشاشة مطفأة. شغّل الجهاز، أو صِل كهرباء الدولة أو الشمس');
  V.idle=0;if(V.off){V.off=false;return draw()}
  if(!rep)beep();const P=V.P,d=k=='up'?1:-1;
  if(V.mode=='info'){if(k=='up'||k=='down')V.i=(V.i-d+22)%22;else if(HOLD>1e3)toast(k=='enter'?'استمر بالضغط على ENTER لمدة 3 ثوانٍ لتدخل إلى البرمجة':'هذا الزرّ يحتاج إلى ضغطة 3 ثوانٍ')}
  else if(V.mode=='usb'){V.u=1;clearTimeout(V.ut);V.ut=setTimeout(()=>{if(V.mode=='usb'){V.mode='info';draw()}},3000);toast('U01: لا توجد ذاكرة USB موصولة')}
  else if(V.mode=='tm'){const key=V.tm+V.ti;
    if(V.ti==null){const i=['esc','tout','tchg'].indexOf(k);if(i>=0)V.ti=i}
    else if(k=='esc'){V.v=null;V.ts='';V.mode='info';V.ti=null}
    else if(k=='tout'||k=='tchg'){V.v=P[key];V.ts=k=='tout'?'s':'e'}
    else if(V.ts&&k=='enter'){if(window.NOSAVE&&V.ro!==0){V.v=null;V.ts='';draw();return noSave()}P[key]=V.v;V.v=null;V.ts='';toast('حُفظ');step(P,V.f);V.flow&&V.flow();V.changed&&V.changed()}
    else if(V.ts){let a=V.v/100|0,b=V.v%100;if(V.ts=='s')a=(a+d+24)%24;else b=(b+d+24)%24;V.v=a*100+b}
    else toast('اختر البداية بمؤقّت البيت، أو النهاية بمؤقّت الشحن')}
  else if(k=='tout'||k=='tchg'){}
  else if(V.mode=='set'){if(k=='esc')V.mode='info';else if(k=='enter'){const L=locked(P,V.p,V.f);if(!V.p)V.mode='info';else if(L)toast(L);else{V.v=V.p==96?V.f.ctl.clk/60|0:V.p==95?V.f.ctl.clk%60|0:P[V.p];V.mode='edit'}}
    else V.p=PROG[(PROG.indexOf(V.p)-d+PROG.length)%PROG.length]}
  else{if(k=='esc'){V.v=null;V.mode='set';toast('لم يُحفظ شيء')}else if(k=='enter'){if(window.NOSAVE&&V.ro!==0&&V.ro!==V.p){V.v=null;V.mode='set';draw();return noSave()}P[V.p]=V.v;const C=V.f.ctl;if(V.p==96)C.clk=V.v*60+C.clk%60;if(V.p==95)C.clk=(C.clk/60|0)*60+V.v;if((V.p==37||V.p==93)&&V.v=='rSt'){P[V.p]='Nrt';if(V.p==37){V.f.kwh=V.f.lwh=0;V.f.rst=1}}V.v=null;V.mode='set';toast('حُفظ');step(P,V.f);V.flow&&V.flow();V.changed&&V.changed()}else V.v=shift(V.p,V.v,d)}
  draw()}
let hold=null;const stop=()=>{if(!hold)return;clearTimeout(hold.t);hold.b.classList.remove('hd','ent');const h=hold;hold=null;if(HK.includes(h.k)&&!h.done)press(h.k)};
const down=(b)=>{const k=b.dataset.key;stop();if(V.block)return;b.classList.add('hd');hold={k,b};
  if(HK.includes(k)){if(V.mode=='info'&&V.f.live){b.style.setProperty('--h',HOLD+'ms');b.classList.add('ent');hold.t=setTimeout(()=>{hold.done=true;b.classList.remove('ent');V.idle=0;V.off=false;if(k=='enter'){V.mode='set';V.p=0}else if(k=='esc'){V.mode='usb';V.u=0}else{V.mode='tm';V.tm=k=='tout'?'o':'c';V.ti=null;V.ts='';V.v=null}beep(300);draw()},HOLD)}return}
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
 <div class="tgs"><button class="tg" data-sw="grid"><span>الشبكة</span><i></i></button><button class="tg" data-sw="gen"><span>المولّد</span><i></i></button><button class="tg" data-sw="bms"><span>كابل BMS</span><i></i></button><button class="tg" data-sw="snd"><span>الصوت</span><i></i></button></div><p id="nt_"></p></section>`;
function power(){
  const c=V.f.ctl;V.live=true;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const[,a,b,u]=KN[k],q=(c[k]-a)/(b-a);e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=(u=='V'?Math.round(c[k]):c[k].toFixed(1))+' '+u;e.setAttribute('aria-valuenow',c[k].toFixed(1))}
    for(const k of['grid','gen','bms','snd']){const e=$(`[data-sw=${k}]`),v=k=='snd'?D.snd:c[k];e.classList.toggle('on',v);e.setAttribute('aria-pressed',v)}};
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
  if(f.fault)beep(900);else if(f.lost>=1)beep(300);else if(f.warn)beep(90,{7:2}[f.warn]||1);
  if(was&&!f.ac&&f.on&&V.P[22]=='AON')beep(500);if(++V.idle==60){if(V.P[20]=='LOF')V.off=true;if(V.P[19]=='ESP'&&!hold){V.mode='info';V.v=null;V.i=0;V.ti=null}}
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
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة Voltronic. البرامج والأرقام والرموز والأعطال من دليل Axpert VM III نسخة 1.5، موديل 5KW. النقاط الزرقاء إضافة للتعليم. كبّرنا الشاشة ووضعنا الأزرار تحتها لتناسب الهاتف. على الجهاز الأصلي، الأزرار على الجانبين. وهذه تقريبية لأن الدليل لا يحدّدها: حركة فولت البطارية، وفولتات PYL، وكيف يتصرّف المؤقّت مع البرنامجين 01 و16. هناك نسخ أحدث فيها أنواع بطاريات إضافية. المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
  power();draw(1);
  $('#start')?.addEventListener('click',()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أولاً')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);save();go(learn,0)});
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-pj]',b=>go(project,+b.dataset.pj));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الدروس مفتوحة':'أغلق وضع المدرّب')}})}
function setEx(x){V.P={...clone(FACT),...(x?.P||{})};V.ex=null;V.mode='info';V.v=null;V.i=0;if(!x)return;if('i'in x)V.i=x.i;if('tm'in x){V.mode='tm';V.tm=x.tm;V.ti=x.ti??null;V.ts=x.ts||'';V.v=x.v??null}if(x.usb){V.mode='usb';V.u=x.u||0}if('p'in x){V.p=x.p;V.mode=x.b?'edit':'set';V.v=x.v??null}if(x.w||x.e){V.ex=x}}
function learn(i){
  const l=LESSONS[i],N=l.n.length;reset();V.block=true;V.demo=!!l.demo;V.nums=l;V.sel=0;
  app.innerHTML=top_(l.name,`${i+1} / ${NL}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">السابق</button><button class="btn" id="nt">التالي</button></div><div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="tryit">جرّبها بنفسك</button></div>`;back();
  V.pick=n=>{V.sel=n;const x=l.n[n];if(x[3]||!l.demo)setEx(x[3]);V.f.on=x[3]?.off?false:true;if(x[3]?.e)Object.assign(V.f,{out:0,line:false,bat:0,pv:0,uc:false});else step(V.P,V.f);draw(1);$('#exp').innerHTML=`<i>${n+1}</i><div><b>${ar(x[1])}</b><small>${n+1} من ${N}</small><p>${ar(x[2])}</p></div>`;$('#pv').disabled=!n;$('#nt').disabled=n==N-1};
  V.pick(0);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=()=>go(free,i);$('#quiz').onclick=()=>go(quiz,i)}
function free(i){const l=LESSONS[i];reset();V.ro=l.p||(l.id=='enter'?1:-1);app.innerHTML=top_(l.name,'جرّب')+panel()+device()+`<div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="b2">ارجع إلى الشرح</button></div>`;back();if(l.p&&l.p<100){V.mode='set';V.p=l.p}power();draw(1);$('#quiz').onclick=()=>go(quiz,i);$('#b2').onclick=()=>go(learn,i)}
const near_=(v,w)=>Array.isArray(w)?v>=w[0]&&v<=w[1]:same(v,w);
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap(o=>o.q.filter(q=>q.a||q.i).map(t=>({t,l:o,rev:1})));
  const qs=[...shuffle(l.q.map(t=>({t,l}))),...shuffle(old).slice(0,i<7?1:2)];let k=0,bad=[];
  const next=()=>{if(k>=qs.length)return end();const it=qs[k],t=it.t,L=it.l;go(()=>{});V.ro=0;
    reset(t.s&&!t.s.p&&!('i'in t.s)?t.s:{},t.c,t.f);if(t.s?.p){V.mode='set';V.p=t.s.p}else V.p=0;if(t.usb){V.mode='usb';V.u=0}if(t.s&&'i'in t.s)V.i=t.s.i;
    if((t.a&&!t.st&&!it.rev&&!Object.keys(t.a).some(k=>TMN[k]))||t.pr)V.mode='set';V.demo=!!(L.demo&&t.k);
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.rev?'<span class="tag">مراجعة من درس قديم</span>':''}<p class="q">${ar(t.q)}</p>`+(t.t?panel():'')+device()+(t.c_?`<div class="row"><input class="tx" id="cd" inputmode="numeric" maxlength="2" placeholder="الكود" aria-label="الكود" dir="ltr"><button class="btn go" id="ck">افحص</button></div>`:t.k?'<p class="dim">اضغط على المكان الصحيح في الجهاز.</p>':'<div class="row"><button class="btn go" id="ck">انتهيت، افحص</button></div>')+'<div id="fb" aria-live="polite"></div>';
    back();if(t.t)power();if(t.c_)V.block=true;draw(1);
    const done=(ok,msg)=>{$('#toast').classList.remove('on');V.block=true;V.live=false;V.tap=V.tap?()=>{}:null;if(!ok){bad.push(t.q);const E=D.err[L.id]??={};E[t.q]=(E[t.q]||0)+1;save()}
      $('#ck')&&($('#ck').disabled=true);$('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(msg)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})};
    if(t.k)V.tap=e=>{const ks=L.n.map(x=>x[0]),[g,X,Y]=near(e,[...new Set(ks)]);if(!g)return toast('اضغط على مكان في الجهاز');const x=L.n.find(x=>x[0]==g),ok=g==t.k;$('.dev').insertAdjacentHTML('beforeend',bg(X,Y,ok?'✓':'✗',!ok));done(ok,ok?`${x[1]}: ${x[2]}`:`ضغطت على ${x[1]}. هذه: ${x[2]}`)};
    else $('#ck').onclick=()=>{
      if(t.c_){const v=$('#cd').value.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!v)return toast('اكتب الكود أولاً');const w=L.n.find(x=>x[1].replace(/^U/,'').startsWith(t.c_));return done(+v==+t.c_,+v==+t.c_?`${w[1]}. ${w[2]}`:'ليس هذا هو الكود. عُد إلى الشرح وانظر لأيّ شيء كل كود')}
      if(t.t){const ok=!!t.t(V.f);return done(ok,ok?V.f.note:t.h)}
      if(V.mode=='edit'||V.mode=='tm'&&V.ts)return toast('ما زالت القيمة تومض. احفظها بـ ENTER أولاً');
      if(t.i){const ok=V.mode=='info'&&t.i.includes(V.i);return done(ok,ok?'وصلت إلى الصفحة الصحيحة':'ليست هذه الصفحة. انظر إلى الوحدة بجانب كل رقم')}
      if(t.m)return done(V.mode==t.m,V.mode==t.m?'تمام':t.m=='set'?'استمر بالضغط على ENTER لمدة 3 ثوانٍ من صفحات القراءة':'ESC تعيدك إلى صفحات القراءة');
      if(t.pr)return done(V.mode!='info'&&V.p==t.pr,V.mode!='info'&&V.p==t.pr?'تمام':'ليس هذا البرنامج. الرقم في الأعلى');
      const w=Object.keys(t.a).filter(n=>!near_(V.P[n],t.a[n])),x={...FACT,...(t.s&&!t.s.p?t.s:{})},ex=Object.keys(FACT).filter(n=>!(n in t.a)&&!same(V.P[n],x[n]));
      const nm=n=>String(n).padStart(2,'0');done(!w.length&&!ex.length,!w.length&&!ex.length?why(t.a):w.length?`برنامج ${w.map(n=>nm(PN(n))).join(' و ')} غير مضبوط. ${tip(PN(w[0]))}`:`غيّرت برنامج ${ex.map(n=>nm(PN(n))).join(' و ')} ولم يكن ذلك مطلوباً`)}};
  const tip=n=>{const o=LESSONS.find(o=>o.p==n);return o?o.n[0][2]:''},why=a=>Object.entries(a).map(([n,v])=>{const o=LESSONS.find(o=>o.p==PN(n)),x=o?.n.find(x=>x[3]&&same(x[3].v,v)&&x[0]=='r3');return `${TMN[n]?'':'برنامج '}${p2(PN(n))} على ${show(+n,v).trim()}${x&&typeof v!='number'?': '+x[2]:''}`}).join(' ');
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
  $('#chk').onclick=()=>{$('#toast').classList.remove('on');if(V.mode=='edit'||V.mode=='tm'&&V.ts)return toast('ما زالت القيمة تومض. احفظها بـ ENTER أولاً');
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
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["over","Overload","over"],["surge","Over current","surge"],["uv","Under voltage","low"],["ov","Over voltage","high"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["bus","بورد الـ DC: فولت مرتفع","bus"],["buslo","بورد الـ DC: فولت منخفض","bus"],["busst","بورد الـ DC لم يقلع","bus"],["blow","فرغت البطارية","blow"],["bhigh","فولت البطارية مرتفع","bhigh"],["pvhi","فولت الألواح مرتفع","pv"],["outhi","خرج البيت مرتفع","high"],["outlo","خرج البيت منخفض","low"],["dcout","DC على خرج البيت","bus"],["sens","حسّاس الأمبير معطّل","sens"],["soft","بورد الـ AC لم يقلع","bus"],["comm","البوردات لا تتواصل","comm"],["derate","خفّض الجهاز قدرته","heat"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
