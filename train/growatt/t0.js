window.DEMO={"total":34,"pr":["بطارية ليثيوم جديدة","تخفيف فاتورة كهرباء الدولة","عيادة Backup","مولّد الحيّ","أفسد فنيّ قبلك كل شيء"],"more":[[0,"رموز الحالة"],[0,"صفحة الفولت"],[0,"بقية الصفحات"],[3,"02 Max charging current"],[2,"03 AC input range"],[6,"04 Power saving"],[3,"05 Battery type"],[5,"06 Overload restart"],[5,"07 Temperature restart"],[2,"08 Output voltage"],[2,"09 Output frequency"],[3,"10 Batteries in series"],[3,"11 Utility charging current"],[4,"12 Back to utility"],[4,"13 Back to battery"],[2,"14 Charger priority"],[6,"15 و17 الصافرة"],[6,"16 Backlight"],[5,"18 Overload bypass"],[3,"19 Bulk charging voltage"],[3,"20 Floating voltage"],[3,"21 Low DC cut-off"],[5,"23 Parallel"],[7,"37 إلى 42 الساعة"],[7,"49 Utility charging time"],[7,"50 AC output time"],[3,"43 إلى 48 Equalization"],[8,"التنبيهات"],[8,"أعطال تحلّها بيدك"],[8,"أعطال الصيانة"]],"pitch":"","get":[]};window.NOSAVE=1;
// Growatt SPF 5000 ES: البرامج، الشاشة، والطاقة. الأرقام والرموز من كتاب الجهاز
// 62 و63 و71 = برامج 12 و13 و21 بالـ % لمّا البطارية ليثيوم
const FACT={1:'UtI',2:60,3:'APL',4:'dIS',5:'AGM',6:'dIS',7:'dIS',8:230,9:50,10:4,11:30,12:46,13:54,14:'CSO',15:'ON',16:'ON',17:'ON',18:'dIS',19:56.4,20:54,21:42,23:'SIG',37:2026,38:1,39:1,40:12,41:0,42:0,43:'dIS',44:58.4,45:60,46:120,47:30,48:'OFF',49:0,50:0,62:50,63:95,71:20};
const PROG=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,37,38,39,40,41,42,43,44,45,46,47,48,49,50];
const MN={1:'OP.Pr',2:'CHG.I',3:'AC.v',4:'SAvE',5:'bAtt',6:'LdrS',7:'tMrS',8:'OUtv',9:'OUtF',10:'bAtN',11:'AC.I',12:'b2AC',13:'AC2b',14:'CG.Pr',15:'bUZZ',16:'LCdb',17:'ALAM',18:'bYP',19:'C.v.',20:'FLt.v',21:'CUt.v',23:'PrLL',38:'MON',39:'dAY',40:'HOUr',41:'MIN',42:'SEC',43:'EQ',44:'EQ.v',45:'EQ.t',46:'EQ.tO',47:'EQ.I',48:'EQ'};
const YES=['dIS','ENA'],OO=['ON','OFF'];
const OPT={1:['SOL','UtI','SbU','SUb'],3:['APL','UPS','GEN'],4:YES,5:['AGM','FLd','LI','USE','US2'],6:YES,7:YES,8:[230,220,240,208],9:[50,60],14:['CSO','SNU','OSO'],15:OO,16:OO,17:OO,18:YES,23:['SIG','PAL','3P1','3P2','3P3'],43:YES,48:OO};
const RNG={2:[10,100,1],10:[1,10,1],11:[0,80,1],12:[44,51.2,.1],13:[48,58,.1],19:[48,58.4,.1],20:[48,58.4,.1],21:[40,48,.1],37:[2018,2099,1],38:[1,12,1],39:[1,31,1],40:[0,23,1],41:[0,59,1],42:[0,59,1],44:[48,58.4,.1],45:[5,900,5],46:[5,900,5],47:[1,90,1],62:[6,95,1],63:[10,100,1],71:[5,50,1]};
const UNIT={2:'A',11:'A',12:'V',13:'V',19:'V',20:'V',21:'V',44:'V',62:'%',63:'%',71:'%'};
const TW=n=>n==49||n==50, isLi=P=>P[5]=='LI', usr=P=>P[5]=='USE'||P[5]=='US2', K=(P,n)=>isLi(P)&&(n==12||n==13||n==21)?n+50:n, PN=n=>+n>60?n-50:+n;
const locked=(P,n,f)=>(n==8||n==9||n==23)&&f.on?'هذا البرنامج يُفتح فقط والجهاز مطفأ من ON / OFF':n==2&&isLi(P)?'مع LI، يحدّد الـ BMS أمبير الشحن. هذا البرنامج مغلق':(n==19||n==20)&&!usr(P)||n==21&&!usr(P)&&!isLi(P)?'هذا البرنامج يُفتح عندما يكون 05 على USE أو US2':n==43&&P[5]!='FLd'&&P[5]!='USE'?'هذا البرنامج يُفتح عندما يكون 05 على FLd أو USE':n==48&&P[43]!='ENA'?'فعّل برنامج 43 أولاً':'';
const shift=(n,v,d,sub)=>{ // n: المفتاح الحقيقي، d: +1 = UP
  if(OPT[n]){const o=OPT[n];return o[(o.indexOf(v)-d+o.length)%o.length]}
  if(TW(n)){let s=v/100|0,e=v%100;if(sub)e=(e+d+24)%24;else s=(s+d+24)%24;return s*100+e}
  const[a,b,s]=RNG[n];return Math.min(b,Math.max(a,+(v+d*s).toFixed(1)))};
const p2=n=>String(n).padStart(2,'0');
const show=(n,v)=>typeof v!='number'?v:TW(n)?String(v).padStart(4,'0'):n>=38&&n<=42?p2(v):UNIT[n]=='V'?v.toFixed(1):String(v);
const same=(a,b)=>typeof a=='number'&&typeof b=='number'?Math.abs(a-b)<.05:a===b;
const inWin=(v,h)=>{if(!v)return true;const s=v/100|0,e=v%100;return s<=e?h>=s&&h<=e:h>=s||h<=e};

/* ---------- الطاقة ---------- kW، والبطارية 48V / 10 kWh ---------- */
const KWH=10,RC=.03,RD=.015,EFF=.93;
const OC=[[0,40],[5,43.6],[10,45.8],[20,47.8],[50,49.8],[80,51.6],[100,53.4]];
const ocv=s=>{for(let i=1;i<OC.length;i++)if(s<=OC[i][0]){const[a,b]=OC[i-1],[c,d]=OC[i];return b+(d-b)*(s-a)/(c-a)}return 53.4};
const newF=(c={},f={})=>({on:true,soc:70,full:false,ac:undefined,sbu:false,down:false,fault:0,warn:0,ov:0,rs:0,kwh:.2,ctl:{pv:2,load:1.2,vac:230,grid:true,gen:false,bms:true,clk:720,...c},...f});
function step(P,f,dt=0,rt=0){
  const c=f.ctl,ld=c.load,o=ocv(f.soc),Li=isLi(P),pv=c.pv<.05?0:c.pv,wasU=f.Ul??o;c.clk=(c.clk+dt*60)%1440;const h=c.clk/60|0;
  Object.assign(f,{vin:c.grid?c.vac:c.gen?230:0,pv:0,bat:0,grid:0,out:0,line:false,uc:false,pc:false,pl:0,a:0,U:o,st:'',warn:0,eq:false,note:''});
  f.live=f.on||f.vin>=90||pv>0;
  const ups=P[3]=='UPS',v=f.vin;f.ac=f.ac?v>(ups?170:90)&&v<280:v>=(ups?180:100)&&v<=270;
  f.eq=P[43]=='ENA'&&P[48]=='ON'&&(P[5]=='FLd'||P[5]=='USE');
  const us=usr(P),cv=f.eq?P[44]:us?P[19]:P[5]=='FLd'?58.4:56.4,fl=us?P[20]:54,q=ld/5,cut=us?P[21]:q<.2?42:q<.5?40.8:38.4,wl=us?P[21]+2:q<.2?44:q<.5?42.8:40.4;
  if(f.soc>=99.5)f.full=true;else if(f.soc<95)f.full=false;
  const mA=f.full?0:Math.min(Li?100:P[2],Math.max(0,(cv-o)/RC)),kw=a=>a*Math.min(cv,o+a*RC)/1000,mK=kw(mA),amp=k=>{let u=o;for(let i=0;i<4;i++)u=o+k*1000/u*RC;return k*1000/u};
  const acA=Math.min(P[11],P[3]=='GEN'?30:99),acOK=inWin(P[49],h)&&acA>0,N=[];
  const chg=pc=>{const left=Math.max(0,mA-amp(pc));return f.ac&&acOK&&(P[14]=='SNU'||(P[14]=='CSO'&&!pv))?kw(Math.min(acA,left)):0};
  const fin=()=>{f.pc=f.pc||false;if(f.bat<-.005){f.a=amp(-f.bat);f.U=Math.min(cv,o+f.a*RC);f.st=f.U>=cv-.05?'Cv':'CC'}else if(f.bat>.005){f.a=f.bat*1000/(o-f.bat*1000/o*RD);f.U=o-f.a*RD}else{f.U=f.full&&(pv||f.ac)?fl:o;if(f.full&&(pv||f.ac))f.st='FLt'}
    if(dt){f.soc=Math.max(0,Math.min(100,f.soc-f.bat*dt/KWH*100));f.kwh+=f.pv*dt}};
  if(!f.on){Object.assign(f,{fault:0,ov:0,rs:0,down:false,sbu:false,Ul:o});const pc=Math.min(pv,mK),uc=chg(pc);f.pv=pc;f.pc=pc>.01;f.uc=uc>.01;f.grid=uc/EFF;f.bat=-pc-uc;fin();
    f.note=f.live?`الجهاز مطفأ من ON / OFF، والبيت بلا كهرباء.${f.bat<-.01?' لكنه ما زال يشحن البطارية.':''} الآن تُفتح البرامج 08 و09 و23`:'الجهاز مطفأ، ولا توجد كهرباء دولة ولا شمس، فالشاشة مطفأة';return f}
  if(f.fault){if(f.fault==7&&P[6]=='ENA'){f.rs+=rt;if(f.rs>=6){f.fault=0;f.rs=0;f.ov=0}}
    if(f.fault){f.note=f.fault==7?(P[6]=='ENA'?'عطل 07: زاد الحمل واستمر. سيعيد المحاولة تلقائياً':'عطل 07: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت. خفّف الحمل، وأطفئ الجهاز وشغّله'):'الجهاز متوقّف على عطل';return f}}
  // مين بيغذّي البيت. بالليثيوم القرار بالـ %، وبالباقي بالفولت
  const X=Li?f.soc:wasU,lo=Li?P[62]:P[12],hi=Li?P[63]:P[13],by=P[1]=='SbU'||P[1]=='SOL';let line=false;
  if(f.ac){if(!by)line=true;else{if(f.sbu){if(X>=hi)f.sbu=false}else if(X<=lo)f.sbu=true;line=f.sbu||(P[1]=='SOL'&&!pv);if(lo>=hi)N.push('برنامج 12 أعلى من 13، فالجهاز يتنقّل باستمرار بين كهرباء الدولة والبطارية')}
    if(f.down)line=true;
    if(!line&&ld>=5.5&&P[18]=='ENA')f.obp=true;if(ld<=5)f.obp=false;if(f.obp){line=true;N.push('زاد الحمل، فنقل البيت إلى كهرباء الدولة (برنامج 18)')}}else f.obp=false;
  let pl=0,pc=0,uc=0,d=0,quiet=false;const allowed=inWin(P[50],h);
  if(line){
    if(P[1]=='SUb'){pl=Math.min(pv,ld);pc=Math.min(pv-pl,mK)}else{pc=Math.min(pv,mK);pl=by?Math.min(pv-pc,ld):0}
    uc=chg(pc);f.grid=ld-pl+uc/EFF;f.out=v;f.ov=0;
  }else{
    const L=ld/EFF+.04;pl=Math.min(pv,L);d=L-pl;pc=Math.min(pv-pl,mK);f.out=P[8];
    const up=u=>Li?f.soc>=Math.max(30,P[71]+5):u>=Math.max(46,cut+2);
    if(f.down){const u=o+amp(Math.min(pv,mK))*RC;if(up(u))f.down=false;else{pc=Math.min(pv,mK);pl=0;d=0;f.out=0;N.push('فرغت البطارية وتوقّف الجهاز. تحتاج إلى شمس أو كهرباء دولة أو مولّد لتعود')}}
    if(f.out&&P[4]=='ENA'&&ld<.05){quiet=true;f.out=0;d=0;pl=0;pc=Math.min(pv,mK);N.push('Power saving: لا يوجد حمل، فأطفأ الجهاز مخرجه ليوفّر')}
    if(f.out&&ld>=5.5){f.ov+=rt;if(f.ov>=(ld>=7.5?5:10)){f.fault=7;f.rs=0;f.out=0;f.note='عطل 07: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت';f.Ul=o;return f}}else f.ov=0;
  }
  if(!allowed){if(line)f.grid=uc/EFF;else pc=Math.min(pv,mK);pl=0;d=0;f.out=0;N.push(`الساعة ${p2(h)}، خارج وقت برنامج 50. الكهرباء ممنوعة عن البيت`)}
  f.line=line&&allowed;f.pv=pl+pc;f.bat=d-pc-uc;f.pc=pc>.01;f.uc=uc>.01;f.pl=f.out?pl:0;fin();
  if(!line&&f.out&&d>.01&&(f.soc<=0||(Li?f.soc<=P[71]:f.U<=cut))){f.down=true;f.out=0;f.bat=0;f.pv=0;f.pl=0;f.a=0;f.st='';N.push('وصلت البطارية إلى حدّ القطع، وتوقّف الجهاز')}
  if(line&&f.down&&(Li?f.soc>=Math.max(30,P[71]+5):f.U>=Math.max(46,cut+2)))f.down=false;
  const low=!line&&!quiet&&(f.down||(f.bat>.01&&(Li?f.soc<=P[71]+5:f.U<=wl)));
  f.warn=!line&&f.out&&ld>=5.5?7:low?4:Li&&!c.bms?20:0;f.Ul=f.U;
  if((c.grid||c.gen)&&!f.ac)N.push(`${c.grid?'كهرباء الدولة':'المولّد'} ${v}V، والجهاز يرفضها ${v>=270?'لأنها مرتفعة':ups?'لأن برنامج 03 على UPS':'لأنها منخفضة جداً'}`);
  if(c.gen&&c.grid)N.push('المولّد يعمل بلا حمل، لأن الـ ATS على كهرباء الدولة');
  if(f.warn==7)N.push('تنبيه 07: الحمل زائد. بعد ثوانٍ يقطع');if(f.warn==4&&!f.down)N.push('تنبيه 04: البطارية منخفضة');
  if(Li&&!c.bms)N.push('تنبيه 20: لا يوجد Communication مع البطارية. افحص الكابل');
  if(!N.length){const src=c.grid?'كهرباء الدولة':'المولّد',g=c.grid?'ت':'ي';
    N.push(line?(pl>.05?`الشمس و${src} ${g}غذّيان البيت`:`${src} ${g}غذّي البيت`):d>.03?(pl>.05?'الشمس والبطارية تغذّيان البيت':'البطارية وحدها تغذّي البيت'):'الشمس تغذّي البيت');
    if(f.pc&&f.uc)N.push(`الشمس و${src} ${g}شحنان البطارية`);else if(f.pc)N.push('والشمس تشحن البطارية');else if(f.uc)N.push(`و${src} ${g}شحن البطارية`);else if(f.full&&line)N.push('البطارية ممتلئة');
    if(line&&!acOK&&acA>0)N.push(`الساعة ${p2(h)}، والشحن من ${src} ممنوع في هذا الوقت (برنامج 49)`)}
  f.note=N.join('. ');return f}

/* ---------- صفحات القراءة: [رقم، وحدة] ×5 ثم مرحلة الشحن ---------- */
const d3=x=>x>=99.95?String(Math.round(x)):x.toFixed(1),k3=x=>x.toFixed(2),lp=f=>f.out?f.ctl.load/5*100:0,hz=(f,P)=>f.out?(f.line?'50.0':P[9].toFixed(1)):'0.0';
const pvV=f=>f.ctl.pv>.05?340+f.ctl.pv*6:0,soc=f=>f.soc>=99.95?'100':f.soc.toFixed(1),bA=f=>f.bat<-.005?d3(f.a):'0.0',kwh=f=>f.kwh.toFixed(1),St=f=>f.eq&&f.bat<0?'EQ':f.st;
const INFO=[
 f=>[d3(f.vin),'V',d3(f.out),'V',d3(lp(f)),'%',pvV(f).toFixed(1),'V',d3(f.U),'V',St(f)],
 (f,P)=>[f.vin?'50.0':'0.0','Hz',hz(f,P),'Hz',f.out?String(Math.round(f.ctl.load/.95*1000)):'0','VA',kwh(f),'KWh',soc(f),'%',St(f)],
 f=>[f.vin?d3(f.grid*1000/f.vin):'0.0','A',f.out?d3(f.ctl.load/.95*1000/f.out):'0.0','A',d3(lp(f)),'%',f.pv>.01?(f.pv*1000/pvV(f)).toFixed(1):'0.0','A',bA(f),'A',St(f)],
 f=>[k3(f.grid),'KW',d3(f.on?31+f.ctl.load*4:27),'°C',k3(f.out?f.ctl.load:0),'KW',kwh(f),'KWh',soc(f),'%',St(f)],
 ()=>['040','',' 00','','b21','','041','',' 00','','b21'],
 (f,P)=>[p2(f.ctl.clk/60|0),'',p2(f.ctl.clk%60|0),'',p2(P[42]),'',String(P[37]),'',p2(P[38]),'',p2(P[39])]];
// شكل البرنامج عالشاشة: الاسم تحت شمال، القيمة تحت بالنص، والرقم يمين
const scr=(P,n,v)=>{const k=K(P,n);return TW(n)?['CHG,OUP'.split(',')[n-49],'','tIM','','','',show(n,v),'','','','0'+n]:[n==45||n==46?'MIN':n==47?'dAY':'','','','','','',n==37?String(v):MN[n],'',n==37?'':show(k,v),UNIT[k]||'',String(n).padStart(3,'0')]};

/* ---------- رسم الشاشة ---------- */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abfgcd',A:'abcefg',b:'fgecd',C:'afed',d:'bgecd',E:'afged',F:'afge',G:'afedc',H:'fbgec',I:'ef',L:'fed',M:'aec',N:'abcef',O:'abcdef',P:'afbge',Q:'abfgc',S:'afgcd',U:'fbcde',Y:'fgbcd',Z:'abged',r:'aef',t:'fged',v:'fgb','-':'g',' ':''};
const SP={a:'M5 0H31L25 7H11z',b:'M32 2V29L28 32 25 28V9z',c:'M32 35V62L25 55V36L28 32z',d:'M5 64H31L25 57H11z',e:'M4 35V62L11 55V36L8 32z',f:'M4 2V29L8 32 11 28V9z',g:'M9 32 13 28.500H23L27 32 23 35.500H13z'};
// خانات ثابتة العدد، والنص بيتعلّق يمين
function num(x,y,s,n,left){s=String(s);const ch=[],dot=[];for(const c of s)if(c=='.')dot.push(ch.length-1);else ch.push(c);const pad=left?0:n-ch.length;let h='';for(let i=0;i<n;i++){const c=ch[i-pad]??' ';h+=`<g transform="translate(${x+i*37} ${y}) scale(.82)">${'abcdefg'.split('').map(k=>`<path d="${SP[k]}" class="${(SEG[c]??'').includes(k)?'':'g0'}"/>`).join('')}${i<n-1?`<rect x="36" y="58" width="6" height="6" class="${dot.includes(i-pad)?'':'g0'}"/>`:''}</g>`}return h}
const POS={d1:[18,6,3,['KW','V','Hz','A']],d2:[238,6,3,['V','A','Hz','°C']],d3:[446,6,3,['KW','VA','%']],d4:[2,270,4,['KWh','V','A']],d5:[238,270,3,['V','%','A']],d6:[446,270,3,[]]};
const LINE='M104 122H258V84H350V122H484',LOW='M104 142H272',OUTL='M334 142H484',PVL='M98 236H140V166H272',BDN='M282 178V214',BUP='M324 214V178';
function lcdSVG(o){
  const n=o.on,g=(k,on,x,y,w,h,s,cl='')=>`<g data-p="${k}" class="${on?'':'g0'} ${cl}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}"/>${s}</g>`;
  const ds=(on,d)=>`<path d="${d}" class="ds ${on?'':'g0'}"/>`,tr=(on,p)=>`<path d="${p}" class="${on?'':'g0'}"/>`;
  const tag=(x,y,w,t,fs=10)=>`<rect x="${x}" y="${y}" width="${w}" height="13" rx="2"/><text x="${x+w/2}" y="${y+10}" text-anchor="middle" style="font-size:${fs}px;fill:var(--lc)">${t}</text>`;
  const word=(on,t,x,y)=>`<text x="${x}" y="${y}" text-anchor="end" class="${on?'':'g0'}">${t}</text>`;
  return `<svg viewBox="0 0 640 332" aria-hidden="true">
  ${Object.entries(POS).map(([k,[x,y,c,u]],i)=>{const a=o.d[i*2],b=o.d[i*2+1]||'';return `<g data-p="${k}"><rect class="hit" x="${x-4}" y="${y-5}" width="${c*37+(k=='d6'?4:38)}" height="62"/><g class="${o.blink==k?'bl':''}">${num(x,y,a,c,k=='d4'&&o.gear&&!/^\d+$/.test(a))}</g>${u.map((t,j)=>`<text x="${x+c*37+1}" y="${y+12+j*13.500}" class="${t==b?'':'g0'}">${t}</text>`).join('')}</g>`}).join('')}
  ${ds(n.byp,LINE)}${ds(n.low,LOW)}${ds(n.inv,OUTL)}${ds(n.pvl,PVL)}${ds(n.dn,BDN)}${ds(n.up,BUP)}
  ${tr(n.byp,'M176 115 188 122 176 129z')}${tr(n.low,'M176 135 188 142 176 149z')}${tr(n.byp,'M416 115 428 122 416 129z')}${tr(n.inv,'M416 135 428 142 416 149z')}${tr(n.pvl,'M133 200 140 188 147 200z')}${tr(n.dn,'M275 200 282 212 289 200z')}${tr(n.up,'M317 194 324 182 331 194z')}
  <g class="fd">${(o.fl||[]).map(([d,p])=>`<path d="${d}" data-ph="${p}" fill="none"/>`).join('')}</g>
  ${g('plug',n.plug,38,100,64,64,'<circle cx="70" cy="132" r="28" fill="none" stroke="currentColor" stroke-width="4"/><path d="M56 122h28v10q0 13-14 13t-14-13zM61 110h5v12h-5zM74 110h5v12h-5zM67 145h6v14h-6z"/><path d="m71 126-5 7h4l-2 7 6-8h-4l3-6z" fill="var(--lc)"/>')}
  ${g('byp',n.byp,270,70,66,16,tag(272,72,62,'AC BYPASS'))}
  ${g('inv',n.box,270,92,66,84,'<path d="M273 94h60v56h-60zM273 153h60v20h-60z"/><rect x="306" y="158" width="18" height="9" fill="var(--lc)"/>')}
  ${g('home',n.home,488,90,68,56,'<path d="M522 92 490 118h7v26h50v-26h7l-9-7.500V97h-7v7.500z"/><path d="M504 122h11v10h-11zM529 122h11v10h-11zM518 128h8v16h-8z" fill="var(--lc)"/>')}
  ${g('ovl',n.ovl,488,150,68,15,tag(490,151,64,'OVER LOAD'))}${g('sht',n.sht,500,168,46,15,tag(502,169,40,'SHORT'))}
  ${g('pv',n.pv,40,206,58,56,'<path d="M50 236a22 22 0 0 1 34-17L56 252a22 22 0 0 1-6-16zM62 208l3-7 4 6zM49 216l-1-8 7 4zM43 230l-6-5 8-2zM43 246l-7 1 5-7zM76 206l5-6 2 8z"/><path d="M92 217v41H52l12-14h26M78 230v28M64 244v14M78 231h14" fill="none" stroke="currentColor" stroke-width="2.500"/><path d="M92 217v41H52z" opacity=".55"/>')}
  ${g('bat',n.bat,268,214,70,48,`<path d="M280 217h10v5h26v-5h10v5h8v38h-62v-38h8z" fill="none" stroke="currentColor" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="277" y="${251-i*8}" width="52" height="5.500" class="${o.lvl>i?'':'g0'}"/>`).join('')}`)}
  ${g('chg',n.chg,186,196,82,16,word(1,'CHARGING',266,209))}
  <g data-p="chp"><rect class="hit" x="190" y="213" width="76" height="50"/>${word(o.cp=='CSO','SOL',266,223)}${word(0,'UTI',266,235)}${word(o.cp=='SNU','SOL+UTI',266,247)}${word(o.cp=='OSO','Only SOL',266,259)}</g>
  ${g('sla',n.sla,340,232,34,15,tag(342,233,30,'SLA'))}${g('li',n.li,340,248,34,15,tag(342,249,30,'Li'))}
  <g data-p="opp"><rect class="hit" x="406" y="214" width="82" height="48"/>${word(o.op=='SOL'||o.op=='SUb','SOL.FIRST',486,228)}${word(o.op=='SbU','BAT.FIRST',486,243)}${word(o.op=='UtI'||o.op=='SUb','UTI.FIRST',486,258)}</g>
  <path d="M492 198h64v62h-64zM492 260 556 198" fill="none" stroke="currentColor" stroke-width="1.500" opacity=".5"/>
  ${g('alm',n.alm,493,199,32,32,'<path d="M502 218v-5a7 7 0 0 1 14 0v5h3v4h-20v-4zM508 199h2v4h-2zM497 204l2-1 3 3-2 1zM521 204l-2-1-3 3 2 1z"/>')}
  ${g('gear',o.gear,524,230,32,30,'<circle cx="540" cy="245" r="7" fill="none" stroke="currentColor" stroke-width="5"/><path d="M540 233v24M528 245h24M531.500 236.500l17 17M548.500 236.500l-17 17" stroke="currentColor" stroke-width="3.500"/><circle cx="540" cy="245" r="5" fill="var(--lc)"/>')}
  ${g('mute',n.mute,564,212,34,34,'<rect x="567" y="215" width="28" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="2.500"/><path d="M572 225h5l8-6v20l-8-6h-5zM571 239l20-20" stroke="currentColor" stroke-width="2"/>')}
  ${g('tri',o.tri,562,270,38,28,'<path d="M581 273 567 296H595z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M581 281v7M581 291v2" stroke="currentColor" stroke-width="3"/>',o.blink=='d6'&&!o.gear?'bl':'')}
  ${g('err',o.err,560,302,42,15,tag(562,303,38,'ERROR'))}
  </svg>`}

;
// n:[مكان عالجهاز، العنوان، الشرح، حالة الشاشة؟]   q: سؤال  {k: اكبس وين | a: برمج | i: صفحة القراءة | c_: اكتب الكود | t: اعمل بالجهاز}
const YN=(n,off,on)=>[['d5','dIS',off,{p:n,v:'dIS'}],['d5','ENA',on,{p:n,v:'ENA'}]];
const LESSONS=[{id:'face',g:0,name:'واجهة الجهاز',
 n:[['lcd','الشاشة','منها تقرأ، ومنها تبرمج. لا تعمل باللمس، فكل العمل بالأزرار.'],
 ['led0','لمبة AC / INV','ثابتة خضراء تعني أن البيت على كهرباء الدولة. وميضها يعني أن البيت على البطارية أو الشمس.'],
 ['led1','لمبة CHG','وميضها يعني أن البطارية تُشحن. ثابتة تعني أنها ممتلئة.'],
 ['led2','لمبة FAULT','حمراء ثابتة تعني عطلاً وانقطاع الكهرباء عن البيت. وميضها يعني تنبيهاً، والبيت ما زال يعمل.'],
 ['esc','ESC','يُخرجك من البرمجة، أو يُلغي التعديل.'],
 ['up','UP','السابق. وفي الأرقام يزيد.'],
 ['down','DOWN','التالي. وفي الأرقام ينقص.'],
 ['enter','ENTER','3 ثوانٍ تُدخلك إلى البرمجة. وفي الداخل، ضغطة تفتح البرنامج وضغطة تحفظ.'],
 ['sw','زرّ ON / OFF','أسفل الجهاز. بعد العطل، أطفئ وشغّل من هنا. وهناك برامج لا تُفتح إلا والجهاز مطفأ.']],
 q:[{k:'led0',q:'كهرباء الدولة مقطوعة والبيت يعمل. أيّ لمبة يجب أن تومض؟'},{k:'led1',q:'أين تعرف أن البطارية ممتلئة دون أن تقرأ رقماً؟'},{k:'led2',q:'انقطعت الكهرباء عن البيت. أيّ لمبة تخبرك أن السبب عطل؟'},{k:'enter',q:'ما الزرّ الذي يُدخلك إلى البرمجة؟'},{k:'esc',q:'فتحت برنامجاً بالخطأ، ولا تريد تغيير شيء. ماذا تضغط؟'},{k:'sw',q:'توقّف الجهاز على عطل وعالجت السبب. أين تضغط ليعود؟'},{k:'down',q:'أنت في برنامج 05 وتريد 06. ماذا تضغط؟'}]},
{id:'icons',g:0,name:'رموز الكهرباء والبطارية',demo:1,
 n:[['plug','القابس','توجد كهرباء على مدخل الـ AC: كهرباء دولة أو مولّد.'],
 ['byp','AC BYPASS','كهرباء الدولة تذهب مباشرة إلى البيت، ويُضاء الخط العلوي.'],
 ['home','البيت','توجد كهرباء خارجة إلى البيت.'],
 ['ovl','OVER LOAD','الحمل زائد. أمامك ثوانٍ قبل أن يقطع.'],
 ['sht','SHORT','يوجد قصر على خط البيت.'],
 ['pv','الشمس','الألواح موصولة وفيها فولت.'],
 ['bat','البطارية','4 خطوط، كل خط ربع. خط واحد يعني تحت 25%.'],
 ['sla','SLA','الجهاز مبرمج على بطارية أسيد: AGM أو سائلة.'],
 ['li','Li','الجهاز مبرمج على ليثيوم (برنامج 05 على LI).'],
 ['chg','CHARGING','البطارية تُشحن الآن.']],
 q:[{k:'plug',q:'أين تعرف إن كانت هناك كهرباء تصل إلى مدخل كهرباء الدولة؟'},{k:'byp',q:'أيّ كلمة تخبرك أن البيت يستهلك من كهرباء الدولة مباشرة؟'},{k:'ovl',q:'الغسّالة والفرن والمكيّف معاً، وبعد ثوانٍ ستنقطع الكهرباء عن البيت. أيّ كلمة تنبّهك؟'},{k:'sht',q:'سلكان متلاصقان على خط البيت. أيّ كلمة تُضاء؟'},{k:'bat',q:'أين ترى كم بقي في البطارية بنظرة واحدة؟'},{k:'sla',q:'لدى الزبون ليثيوم، لكن الشاشة تقول إن الجهاز ما زال على أسيد. أيّ رمز كشفه؟'},{k:'chg',q:'أيّ كلمة تخبرك أن البطارية تُشحن الآن؟'}]},
{id:'enter',g:1,name:'كيف تدخل وتحفظ',
 n:[['enter','ادخل إلى البرمجة','من أيّ صفحة، استمر بالضغط على ENTER لمدة 3 ثوانٍ.',{i:0}],['d6','رقم البرنامج','في الأسفل يميناً. يبدأ من 001، وفوقه يُضاء الترس.',{p:1}],['d4','اسم البرنامج','كلمة مختصرة. مثل OP.Pr تعني Output priority.',{p:1}],['down','التنقّل','DOWN للبرنامج التالي، وUP للسابق.',{p:3}],['enter','افتح البرنامج','ضغطة ENTER. تبدأ القيمة في الوسط بالوميض.',{p:1,v:'UtI',b:1}],['up','التغيير','UP أو DOWN لتختار. استمر بالضغط ليتحرّك أسرع.',{p:1,v:'SbU',b:1}],['enter','الحفظ','ENTER مرّة ثانية. إذا ضغطت ESC بدلاً منها، فلا يُحفظ شيء.',{p:1,v:'SbU'}],['esc','الخروج','ESC تعيدك إلى صفحات القراءة.',{p:1}],['sw','البرامج المغلقة','08 و09 و23 لا تُفتح إلا والجهاز مطفأ من هنا. تبقى الشاشة مضاءة من كهرباء الدولة أو الشمس.',{p:8,off:1}]],
 q:[{m:'set',q:'ادخل إلى البرمجة.'},{pr:5,q:'اذهب إلى برنامج 05، دون أن تفتحه.'},{a:{1:'SbU'},st:'i',q:'ضع برنامج 01 على SbU واحفظ.'},{m:'info',s:{p:4},q:'أنت داخل البرمجة. عُد إلى صفحات القراءة دون أن تغيّر شيئاً.'},{t:f=>!f.on&&f.live&&V_.mode=='edit'&&V_.p==8,h:'أطفئ الجهاز من ON / OFF أولاً، ثم ادخل إلى البرمجة وافتح 08 بضغطة ENTER.',q:'برنامج 08 مغلق. افتحه، واجعل القيمة تومض.'}]},
{id:'p01',g:2,p:1,name:'01 Output source',n:[['d4','OP.Pr','من يغذّي البيت أولاً. أهم برنامج في الجهاز.',{p:1,v:'UtI'}],['d5','UtI','كهرباء الدولة أولاً. الشمس والبطارية فقط عند انقطاعها، والشمس في هذا الوقت تشحن.',{p:1,v:'UtI'}],['d5','SOL','الشمس أولاً، والبطارية تكمّل. تأتي كهرباء الدولة عندما تغيب الشمس، أو تنزل البطارية إلى برنامج 12.',{p:1,v:'SOL'}],['d5','SbU','الشمس، ثم البطارية، حتى في الليل. كهرباء الدولة فقط عندما تنزل البطارية إلى برنامج 12.',{p:1,v:'SbU'}],['d5','SUb','الشمس أولاً، وكهرباء الدولة تكمّل. البطارية فقط عندما تنقطع كهرباء الدولة.',{p:1,v:'SUb'}]],
 q:[{a:{1:'SbU'},q:'زبون لديه بطارية كبيرة، ويريد أن يعيش عليها ليلاً ونهاراً ويدفع أقل ما يمكن لكهرباء الدولة.'},{a:{1:'SUb'},q:'زبون يريد الاستفادة من الشمس في النهار، لكن أن تبقى البطارية ممتلئة للانقطاع.'},{s:{1:'SbU'},a:{1:'UtI'},q:'مختبر لديه كهرباء دولة 24 ساعة مجاناً. لا يريد لمس البطارية إلا في الطوارئ، والشمس فقط تشحنها.'},{s:{1:'SbU'},a:{1:'SOL'},q:'يريد أن تغذّي الشمس والبطارية في النهار، لكن ما إن تغيب الشمس يعود إلى كهرباء الدولة تلقائياً.'}]}];
const GROUPS=['قراءة الجهاز','الدخول','من يغذّي ومن يشحن','البطارية','التنقّل','الحماية والـ Parallel','الشاشة والصوت','التوقيت','الأعطال'];
// ck: [برنامج، القيمة أو [من، لـ]، شو بيصير إذا غلط]
const PROJECTS=[];

;
var HOLD=3000; // مدّة كبسة ENTER
{
const $=s=>document.querySelector(s),app=$('#app'),WA='96179434479',KEY='spf5000es-v1',NAME='محاكي Growatt SPF 5000 ES';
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
const BP=n=>TW(n)||n==37?'d4':'d5';
function lcdState(){
  const f=V.f,P=V.P,x=V.ex||{},o={on:{}};
  if(V.demo)return{d:['888','V','888','V','888','%','8888','V','888','V','888'],gear:1,tri:1,err:1,lvl:4,cp:'SNU',op:'SUb',on:Object.fromEntries('byp,low,inv,pvl,dn,up,plug,box,home,ovl,sht,pv,bat,chg,sla,li,alm,mute'.split(',').map(k=>[k,1]))};
  const n=V.p,k=K(P,n);o.d=INFO[V.i](f,P);
  if(V.mode!='info'){let v=V.v??P[k];if(V.mode=='set'&&!V.nums){if(n==40)v=f.ctl.clk/60|0;if(n==41)v=f.ctl.clk%60|0}o.d=scr(P,n,v);o.gear=1;if(V.mode=='edit')o.blink=BP(n)}
  const w=x.w||f.warn,e=x.e||f.fault;if(V.mode=='info'&&(w||e)){o.d[10]=p2(e||w);o.tri=!e;o.err=!!e;if(!e)o.blink='d6'}
  const on=o.on,ch=f.bat<-.005,gl=f.line&&f.out>0&&f.ctl.load-f.pl>.01,iv=f.on&&f.out>0&&!f.line&&!e,ed=V.mode=='edit'?V.v:null;
  on.plug=f.vin>=90;on.byp=f.line&&!e;on.low=f.uc;on.inv=iv||(f.line&&f.pl>.01);on.pv=f.ctl.pv>.05;on.pvl=f.pv>.01;on.dn=ch;on.up=f.bat>.005;on.box=1;on.home=f.out>0&&!e;on.ovl=w==7||e==7;on.sht=e==5;on.bat=1;on.chg=ch;on.li=isLi(P);on.sla=!on.li;on.alm=!!(w||e);on.mute=P[15]=='OFF';
  o.cp=n==14&&ed||P[14];o.op=n==1&&ed||P[1];if(V.nums&&V.v!=null){if(n==14)o.cp=V.v;if(n==1)o.op=V.v}
  if(!e)o.fl=[gl&&[LINE,0],f.uc&&[LOW,0],f.uc&&[BDN,24],f.pv>.01&&[PVL,0],f.pc&&!f.uc&&[BDN,4],f.bat>.005&&[BUP,0],on.inv&&[OUTL,18]].filter(Boolean);
  o.lvl=f.soc>=75?4:f.soc>=50?3:f.soc>=25?2:1;return o}
const LED=['AC / INV','CHG','FAULT'];
const KEYS=[['esc','ESC','<path d="M7 7h10v7H7M10 11l-3 3 3 3"/>'],['up','UP','<path d="m6 15 6-7 6 7"/>'],['down','DOWN','<path d="m6 9 6 7 6-7"/>'],['enter','ENTER','<path d="M18 7v6H6M9 10l-3 3 3 3"/>']];
const ic=(s,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const device=()=>`<div class="dev"><div class="lds">${LED.map((s,i)=>`<div data-p="led${i}"><i></i><span>${s}</span></div>`).join('')}</div><div class="lcd" data-p="lcd"></div><div class="kys">${KEYS.map(([k,t,s])=>`<button data-key="${k}" data-p="${k}" aria-label="${t}"><u></u>${ic(s)}<span>${t}</span></button>`).join('')}</div><button class="swt" data-p="sw" id="pwr" aria-label="ON / OFF"><span>ON / OFF</span><b></b></button></div>`;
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
  if(L.length){L[0].className=!f.on||e||!f.out?'':f.line?'on':'on fl';L[1].className=!f.live||e?'':ch?'on fl':f.full?'on':'';L[2].className=e?'on red':w?'on red fl':''}
  $('#pwr')?.classList.toggle('on',f.on);badges()}
// أرقام الشرح فوق مكانها
const box=k=>{const e=$(`.dev [data-p="${k}"]`),r=$('.dev').getBoundingClientRect();if(!e)return null;const q=(e.querySelector(':scope>.hit')||e).getBoundingClientRect();return{x:q.left-r.left,y:q.top-r.top,w:q.width,h:q.height}};
const bg=(x,y,t,on)=>`<span class="n ${on?'on':''}" style="left:${x}px;top:${y}px">${t}</span>`;
function badges(){document.querySelectorAll('.dev>.n').forEach(e=>e.remove());if(!V.nums)return;const l=V.nums,d=$('.dev');
  l.n.forEach((x,i)=>{if(x[3]&&i!=V.sel)return;const b=box(x[0]);if(!b)return;const big=b.w>60;const Z={plug:[0,.5,-6],byp:[1,.5,8],home:[1,.2,4],ovl:[1,.5,8],sht:[0,.5,-8],pv:[0,.5,-6],bat:[.5,1,0,6],sla:[1,0,8],li:[1,1,26,2],chg:[0,.5,-6],chp:[0,.5,-6],opp:[0,.5,-6],alm:[.3,0,0,-6],gear:[.5,1,0,6],mute:[1,.5,8],tri:[1,.3,6],err:[1,1,8,4]}[x[0]];d.insertAdjacentHTML('beforeend',Z?bg(b.x+b.w*Z[0]+Z[2],b.y+b.h*Z[1]+(Z[3]||0),i+1,i==V.sel).replace('"n ','"n sm '):bg(x[0]=='lcd'?b.x+14:big?b.x+b.w-8:b.x+b.w+3,x[0]=='lcd'?b.y+12:/^d[4-6]$/.test(x[0])?b.y+b.h-2:b.y+(big?6:b.h/2),i+1,i==V.sel))})}
const near=(ev,keys)=>{const r=$('.dev').getBoundingClientRect(),X=ev.clientX-r.left,Y=ev.clientY-r.top;let best=null,bd=1e9;for(const k of keys){const b=box(k);if(!b)continue;const o=Math.hypot(Math.max(b.x-X,0,X-b.x-b.w),Math.max(b.y-Y,0,Y-b.y-b.h)),d=o*3+Math.hypot(X-b.x-b.w/2,Y-b.y-b.h/2)*.2+(k=='lcd'?9:0);if(o<34&&d<bd){bd=d;best=k}}return[best,X,Y]};

/* ---------- الصوت ---------- */
let AC;const beep=(ms=100,n=1)=>{if(!D.snd||V.P[15]!='ON')return;try{AC??=new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.value=2700;g.gain.value=0;for(let i=0;i<n;i++){g.gain.setValueAtTime(.03,t+i*.2);g.gain.setValueAtTime(0,t+i*.2+ms/1000)}o.connect(g).connect(AC.destination);o.start(t);o.stop(t+n*.2+ms/1000)}catch{}};

/* ---------- الكبسات ---------- */
function press(k,rep){
  if(!V.f.live)return toast('الشاشة مطفأة. شغّل الجهاز، أو صِل كهرباء الدولة أو الشمس');
  V.idle=0;if(V.off){V.off=false;return draw()}
  if(!rep)beep();const P=V.P,d=k=='up'?1:-1;
  if(V.mode=='info'){if(k=='up'||k=='down')V.i=(V.i-d+6)%6;else if(k=='enter')toast(HOLD>1e3?'استمر بالضغط على ENTER لمدة 3 ثوانٍ لتدخل إلى البرمجة':'');}
  else if(V.mode=='set'){if(k=='esc')V.mode='info';else if(k=='enter'){const L=locked(P,V.p,V.f);if(L)toast(L);else{const q=K(P,V.p);V.v=V.p==40?V.f.ctl.clk/60|0:V.p==41?V.f.ctl.clk%60|0:P[q];V.sub=0;V.mode='edit';if(TW(V.p))toast('ساعة البداية أولاً، وبعد ENTER ساعة النهاية')}}
    else V.p=PROG[(PROG.indexOf(V.p)-d+PROG.length)%PROG.length]}
  else{if(k=='esc'){V.v=null;V.mode='set';toast('لم يُحفظ شيء')}else if(k=='enter'){if(TW(V.p)&&!V.sub){V.sub=1;toast('الآن ساعة النهاية');return draw()}if(window.NOSAVE&&V.ro!==0&&V.ro!==V.p){V.v=null;V.mode='set';draw();return noSave()}P[K(P,V.p)]=V.v;const C=V.f.ctl;if(V.p==40)C.clk=V.v*60+C.clk%60;if(V.p==41)C.clk=(C.clk/60|0)*60+V.v;V.v=null;V.mode='set';toast('حُفظ');step(P,V.f);V.flow&&V.flow();V.changed&&V.changed()}else V.v=shift(K(P,V.p),V.v,d,V.sub)}
  draw()}
let hold=null;const stop=()=>{if(!hold)return;clearTimeout(hold.t);hold.b.classList.remove('hd','ent');const h=hold;hold=null;if(h.k=='enter'&&!h.done)press('enter')};
const down=(b)=>{const k=b.dataset.key;stop();if(V.block)return;b.classList.add('hd');hold={k,b};
  if(k=='enter'){if(V.mode=='info'&&V.f.live){b.style.setProperty('--h',HOLD+'ms');b.classList.add('ent');hold.t=setTimeout(()=>{hold.done=true;b.classList.remove('ent');V.idle=0;V.off=false;V.mode='set';V.p=1;beep(300);draw()},HOLD)}return}
  press(k);if(k!='esc'){let n=0;const r=()=>{press(k,1);n++;hold&&(hold.t=setTimeout(r,V.mode=='edit'&&typeof V.v=='number'&&!OPT[V.p]&&!TW(V.p)?(n>14?40:80):230))};hold.t=setTimeout(r,500)}};
app.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-key]');if(b&&!V.nums&&!V.tap){e.preventDefault();b.focus({preventScroll:true});down(b)}});
for(const x of['pointerup','pointercancel','blur'])addEventListener(x,stop);
app.addEventListener('keydown',e=>{const b=e.target.closest('[data-key]');if(b&&!V.nums&&!V.tap&&(e.key=='Enter'||e.key==' ')){e.preventDefault();if(!e.repeat)down(b)}});
app.addEventListener('keyup',stop);app.addEventListener('contextmenu',e=>{if(e.target.closest('.dev'))e.preventDefault()});
app.addEventListener('click',e=>{const d=e.target.closest('.dev');if(!d)return;if(V.tap)return V.tap(e);if(V.nums){const l=V.nums,[k]=near(e,l.n.map(x=>x[0]));if(k&&!l.n[0][3])V.pick(l.n.findIndex(x=>x[0]==k));return}
  if(e.target.closest('#pwr')&&!V.block){V.f.on=!V.f.on;V.mode='info';V.v=null;V.i=0;if(V.f.on)beep(400);step(V.P,V.f);V.flow&&V.flow();draw();V.changed&&V.changed()}});

/* ---------- لوحة التحكّم ---------- */
const KN={pv:['الشمس',0,6,'kW',.1],load:['سحب البيت',0,8,'kW',.1],vac:['فولت كهرباء الدولة',80,290,'V',1]};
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
  if(f.fault)beep(900);else if(f.warn)beep(90,{1:3,7:2}[f.warn]||1);
  if(was&&!f.ac&&f.on&&V.P[17]=='ON')beep(500);if(++V.idle==60&&V.P[16]=='OFF')V.off=true;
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
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة Growatt. البرامج والأرقام والرموز والأعطال من دليل SPF 5000 ES. النقاط الزرقاء إضافة للتعليم. وهذه تقريبية لأن الدليل لا يحدّدها: شكل الواجهة، وحركة فولت البطارية، ورموز مراحل الشحن CC وFLt، وحدّ Power saving، ومدى برنامج 10، وكيف تتنقّل الساعات في البرنامجين 49 و50. البرنامج 24 (التأريض) و28 (عنوان الجهاز) موجودان في بعض نسخ الجهاز لا كلها، ولم نضعهما. المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
  power();draw(1);
  $('#start')?.addEventListener('click',()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أولاً')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);save();go(learn,0)});
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-pj]',b=>go(project,+b.dataset.pj));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الدروس مفتوحة':'أغلق وضع المدرّب')}})}
function setEx(x){V.P={...clone(FACT),...(x?.P||{})};V.ex=null;V.mode='info';V.v=null;V.i=0;if(!x)return;if('i'in x)V.i=x.i;if('p'in x){V.p=x.p;V.mode=x.b?'edit':'set';V.v=x.v??null}if(x.w||x.e){V.ex=x}}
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
    reset(t.s&&!t.s.p&&!('i'in t.s)?t.s:{},t.c,t.f);if(t.s?.p){V.mode='set';V.p=t.s.p}else V.p=1;if(t.s&&'i'in t.s)V.i=t.s.i;
    if((t.a&&!t.st&&!it.rev)||t.pr)V.mode='set';V.demo=!!(L.demo&&t.k);
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.rev?'<span class="tag">مراجعة من درس قديم</span>':''}<p class="q">${ar(t.q)}</p>`+(t.t?panel():'')+device()+(t.c_?`<div class="row"><input class="tx" id="cd" inputmode="numeric" maxlength="2" placeholder="الكود" aria-label="الكود" dir="ltr"><button class="btn go" id="ck">افحص</button></div>`:t.k?'<p class="dim">اضغط على المكان الصحيح في الجهاز.</p>':'<div class="row"><button class="btn go" id="ck">انتهيت، افحص</button></div>')+'<div id="fb" aria-live="polite"></div>';
    back();if(t.t)power();if(t.c_)V.block=true;draw(1);
    const done=(ok,msg)=>{$('#toast').classList.remove('on');V.block=true;V.live=false;V.tap=V.tap?()=>{}:null;if(!ok){bad.push(t.q);const E=D.err[L.id]??={};E[t.q]=(E[t.q]||0)+1;save()}
      $('#ck')&&($('#ck').disabled=true);$('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(msg)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})};
    if(t.k)V.tap=e=>{const ks=L.n.map(x=>x[0]),[g,X,Y]=near(e,[...new Set(ks)]);if(!g)return toast('اضغط على مكان في الجهاز');const x=L.n.find(x=>x[0]==g),ok=g==t.k;$('.dev').insertAdjacentHTML('beforeend',bg(X,Y,ok?'✓':'✗',!ok));done(ok,ok?`${x[1]}: ${x[2]}`:`ضغطت على ${x[1]}. هذه: ${x[2]}`)};
    else $('#ck').onclick=()=>{
      if(t.c_){const v=$('#cd').value.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!v)return toast('اكتب الكود أولاً');const w=L.n.find(x=>x[1].startsWith(t.c_));return done(+v==+t.c_,+v==+t.c_?`${w[1]}. ${w[2]}`:'ليس هذا هو الكود. عُد إلى الشرح وانظر لأيّ شيء كل كود')}
      if(t.t){const ok=!!t.t(V.f);return done(ok,ok?V.f.note:t.h)}
      if(V.mode=='edit')return toast('ما زالت القيمة تومض. احفظها بـ ENTER أولاً');
      if(t.i){const ok=V.mode=='info'&&t.i.includes(V.i);return done(ok,ok?'وصلت إلى الصفحة الصحيحة':'ليست هذه الصفحة. انظر إلى الوحدة بجانب كل رقم')}
      if(t.m)return done(V.mode==t.m,V.mode==t.m?'تمام':t.m=='set'?'استمر بالضغط على ENTER لمدة 3 ثوانٍ من صفحات القراءة':'ESC تعيدك إلى صفحات القراءة');
      if(t.pr)return done(V.mode!='info'&&V.p==t.pr,V.mode!='info'&&V.p==t.pr?'تمام':'ليس هذا البرنامج. الرقم في الأسفل يميناً');
      const w=Object.keys(t.a).filter(n=>!near_(V.P[n],t.a[n])),x={...FACT,...(t.s&&!t.s.p?t.s:{})},ex=Object.keys(FACT).filter(n=>!(n in t.a)&&!same(V.P[n],x[n]));
      const nm=n=>String(n).padStart(2,'0');done(!w.length&&!ex.length,!w.length&&!ex.length?why(t.a):w.length?`برنامج ${w.map(n=>nm(PN(n))).join(' و ')} غير مضبوط. ${tip(PN(w[0]))}`:`غيّرت برنامج ${ex.map(n=>nm(PN(n))).join(' و ')} ولم يكن ذلك مطلوباً`)}};
  const tip=n=>{const o=LESSONS.find(o=>o.p==n);return o?o.n[0][2]:''},why=a=>Object.entries(a).map(([n,v])=>{const o=LESSONS.find(o=>o.p==PN(n)),x=o?.n.find(x=>x[3]&&same(x[3].v,v)&&x[0]=='d5');return `برنامج ${p2(PN(n))} على ${show(+n,v).trim()}${x&&typeof v!='number'?': '+x[2]:''}`}).join(' ');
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
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["over","Overload","over"],["surge","Over current","surge"],["uv","Under voltage","low"],["ov","Over voltage","high"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["bus","بورد الـ DC: فولت مرتفع","bus"],["buslo","بورد الـ DC: فولت منخفض","bus"],["busst","بورد الـ DC لم يقلع","bus"],["blow","فرغت البطارية","blow"],["bhigh","فولت البطارية مرتفع","bhigh"],["bcut","البطارية مفصولة","bcut"],["bms","انقطع كابل BMS","comm"],["pvhi","فولت الألواح مرتفع","pv"],["outhi","خرج البيت مرتفع","high"],["outlo","خرج البيت منخفض","low"],["sens","حسّاس الأمبير معطّل","sens"],["soft","بورد الـ AC لم يقلع","bus"],["comm","البوردات لا تتواصل","comm"],["can","انفلت كابل الـ Parallel","comm"],["derate","خفّض الجهاز قدرته","heat"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
