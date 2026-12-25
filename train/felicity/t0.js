window.DEMO={"total":27,"pr":["بطارية ليثيوم جديدة","تخفيف فاتورة كهرباء الدولة","عيادة Backup","اشتراك مولّد 10A","الجهاز المضطرب"],"more":[[0,"قراءة كهرباء الدولة والشمس"],[0,"قراءة البطارية"],[0,"قراءة سحب البيت"],[2,"02 Output frequency"],[2,"03 Utility range"],[2,"05 Charger priority"],[3,"06 Max charging current"],[3,"07 Utility charging current"],[3,"08 Battery type"],[3,"09 Bulk charging voltage"],[3,"10 Floating voltage"],[3,"11 Low DC cut-off"],[4,"12 Back to utility"],[4,"13 Back to battery"],[4,"14 Overload bypass"],[4,"15 Overload restart"],[4,"16 Temperature restart"],[5,"17 Backlight"],[5,"18 Return to first page"],[5,"19 Buzzer"],[6,"التنبيهات 01 و02 و03"],[6,"أعطال تحلّها بيدك"],[6,"أعطال الحرارة والصيانة"]],"pitch":"","get":[]};window.NOSAVE=1;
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
  if(!f.on){Object.assign(f,{fault:0,warn:0,ov:0,rs:0,down:false,ac:undefined,sbu:false});f.note='الجهاز مطفأ من زرّه. البيت بلا كهرباء';return f}
  const ups=P[3]=='UPS',v=f.vin;f.ac=f.ac?v>(ups?170:90)&&v<280:v>=(ups?180:100)&&v<=270;
  const self=!locked(P,9),cv=self?P[9]:P[8]=='FLd'?58.4:56.4,fl=self?P[10]:54,cut=self?P[11]:ld<2.5?43:42;
  if(f.soc>=99.5)f.full=true;else if(f.soc<95)f.full=false;
  const mA=f.full?0:Math.min(P[6],Math.max(0,(cv-o)/RC)),kw=a=>a*Math.min(cv,o+a*RC)/1000,mK=kw(mA),amp=k=>{let u=o;for(let i=0;i<4;i++)u=o+k*1000/u*RC;return k*1000/u};
  const N=[];
  if(f.fault){if(f.fault==10&&P[15]=='ENA'){f.rs+=rt;if(f.rs>=6){f.fault=0;f.rs=0;f.ov=0}}
    if(f.fault){f.warn=0;f.note=f.fault==10?(P[15]=='ENA'?'عطل 10: زاد الحمل واستمر. سيعيد المحاولة تلقائياً':'عطل 10: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت. خفّف الحمل، وأطفئ الجهاز وشغّله'):'الجهاز متوقّف على عطل';return f}}
  // مين بيغذّي البيت
  let line=false,U0=f.Ul??o;
  if(f.ac){if(P[4]!='SbU')line=true;else{if(f.sbu){if(P[13]=='FUL'?f.full:U0>=P[13])f.sbu=false}else if(U0<=P[12])f.sbu=true;line=f.sbu;if(P[13]!='FUL'&&P[12]>=P[13]){N.push('برنامج 12 أعلى من 13، فالجهاز يتنقّل باستمرار بين كهرباء الدولة والبطارية')}}
    if(f.down){line=true}
    if(!line&&ld>5.25&&P[14]=='ENA')f.obp=true;if(ld<=5)f.obp=false;if(f.obp){line=true;N.push('زاد الحمل، فنقل البيت إلى كهرباء الدولة (برنامج 14)')}}else f.obp=false;
  let pl=0,pc=0,uc=0,d=0;const pv=c.pv<.05?0:c.pv;
  if(line){
    if(P[4]=='SUb'){pl=Math.min(pv,ld);pc=Math.min(pv-pl,mK)}else{pc=Math.min(pv,mK);pl=P[4]=='SbU'?Math.min(pv-pc,ld):0}
    const left=Math.max(0,mA-amp(pc));
    if(P[5]=='SNU'||(P[5]=='CSO'&&!pv))uc=kw(Math.min(P[7],left));
    f.grid=ld-pl+uc/EFF;f.out=v;f.ov=0;
  }else{
    const L=ld/EFF+.04;pl=Math.min(pv,L);d=L-pl;pc=Math.min(pv-pl,mK);f.out=230;
    if(f.down){const u=o+amp(Math.min(pv,mK))*RC;if(u>=Math.max(46,cut+3))f.down=false;else{pc=Math.min(pv,mK);pl=0;d=0;f.out=0;N.push(f.ac?'':'فرغت البطارية وتوقّف الجهاز. تحتاج إلى شمس أو كهرباء دولة أو مولّد لتعود')}}
    if(f.out&&ld>5.25){f.ov+=rt;if(f.ov>=(ld>=7.5?5:10)){f.fault=10;f.rs=0;f.out=0;f.warn=0;f.note='عطل 10: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت';f.Ul=o;return f}}else f.ov=0;
  }
  f.line=line;f.pv=pl+pc;f.bat=d-pc-uc;f.pc=pc>.01;f.uc=uc>.01;f.pl=f.out?pl:0;
  if(f.bat<-.005){f.a=amp(-f.bat);f.U=Math.min(cv,o+f.a*RC)}else if(f.bat>.005){f.a=f.bat*1000/o;f.a=f.bat*1000/(o-f.a*RD);f.U=o-f.a*RD}else f.U=f.full&&(pv||line)?fl:o;
  if(!line&&f.out&&d>.01&&f.U<=cut){f.down=true;f.out=0;f.bat=0;f.pv=0;f.a=0;N.push('وصلت البطارية إلى حدّ القطع، وتوقّف الجهاز')}
  if(line&&f.down&&f.U>=Math.max(46,cut+3))f.down=false;
  const al=Math.max(ld<2.5?45:44,self?cut+1:0),low=!line&&(f.down||(f.bat>.01&&(f.warn==3?f.U<al+2:f.U<=al)));
  f.warn=!line&&f.out&&ld>5.25?2:low?3:0;f.Ul=f.U;
  if(dt)f.soc=Math.max(0,Math.min(100,f.soc-f.bat*dt/KWH*100));
  if((c.grid||c.gen)&&!f.ac)N.push(`${c.grid?'كهرباء الدولة':'المولّد'} ${v}V، والجهاز يرفضها ${v>=270?'لأنها مرتفعة':ups?'لأن برنامج 03 على UPS':'لأنها منخفضة جداً'}`);
  if(c.gen&&c.grid)N.push('المولّد يعمل بلا حمل، لأن الـ ATS على كهرباء الدولة');
  if(f.warn==2)N.push(`تنبيه 02: الحمل فوق 5 kW. بعد ثوانٍ يقطع`);if(f.warn==3&&!f.down)N.push('تنبيه 03: البطارية منخفضة');
  if(P[8]=='LIb'&&!c.bms)N.push('لا يوجد Communication مع البطارية، لأن كابل الـ BMS مفصول');
  if(!N.join('')){const src=c.grid?'كهرباء الدولة':'المولّد';
    N.push(line?(pl>.05?`الشمس و${src} ${c.grid?'ت':'ي'}غذّيان البيت`:`${src} ${c.grid?'تغذّي':'يغذّي'} البيت`):d>.03?(pl>.05?'الشمس والبطارية تغذّيان البيت':'البطارية وحدها تغذّي البيت'):'الشمس تغذّي البيت');
    if(f.pc&&f.uc)N.push(`الشمس و${src} ${c.grid?'ت':'ي'}شحنان البطارية`);else if(f.pc)N.push('والشمس تشحن البطارية');else if(f.uc)N.push(`و${src} ${c.grid?'تشحن':'يشحن'} البطارية`);else if(f.full&&line)N.push('البطارية ممتلئة')}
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

;
// n:[مكان عالجهاز، العنوان، الشرح، حالة الشاشة؟]   q: سؤال  {k: اكبس وين | a: برمج | i: صفحة القراءة | c: اكتب الكود | t: اعمل بالجهاز}
const YN=(n,off,on)=>[['R','dIS',off,{p:n,v:'dIS'}],['R','ENA',on,{p:n,v:'ENA'}]];
const LESSONS=[{id:'face',g:0,name:'واجهة الجهاز',
 n:[['lcd','الشاشة','منها تقرأ، ومنها تبرمج. لا تعمل باللمس، فكل العمل بالأزرار.'],
 ['led0','لمبة البطارية','وميضها يعني أنها تُشحن. مضاءة ثابتة تعني أنها ممتلئة. مطفأة تعني أنها لا تُشحن.'],
 ['led1','لمبة كهرباء الدولة','مضاءة تعني أن البيت يستهلك من مدخل الـ AC (كهرباء الدولة أو المولّد).'],
 ['led2','لمبة الـ Inverter','مضاءة تعني أن البيت يعمل من الجهاز نفسه: شمس وبطارية.'],
 ['led3','لمبة العطل','ثابتة تعني عطلاً وانقطاع الكهرباء عن البيت. وميضها يعني تنبيهاً، والبيت ما زال يعمل.'],
 ['esc','ESC','يُخرجك من البرمجة، أو يُلغي التعديل.'],
 ['up','UP','السابق. وفي الأرقام يزيد.'],
 ['down','DOWN','التالي. وفي الأرقام ينقص.'],
 ['enter','ENTER','3 ثوانٍ تُدخلك إلى البرمجة. وفي الداخل، ضغطة تفتح البرنامج وضغطة تحفظ.'],
 ['sw','زرّ ON / OFF','بجانب الجهاز. بعد العطل، أطفئ وشغّل من هنا.']],
 q:[{k:'led3',q:'انقطعت الكهرباء عن البيت. أيّ لمبة تخبرك أن السبب عطل؟'},{k:'led0',q:'أين تعرف أن البطارية ممتلئة دون أن تقرأ رقماً؟'},{k:'led2',q:'كهرباء الدولة مقطوعة والبيت يعمل. أيّ لمبة يجب أن تكون مضاءة؟'},{k:'led1',q:'المولّد يغذّي البيت. أيّ لمبة تُضاء؟'},{k:'enter',q:'ما الزرّ الذي يُدخلك إلى البرمجة؟'},{k:'esc',q:'فتحت برنامجاً بالخطأ، ولا تريد تغيير شيء. ماذا تضغط؟'},{k:'sw',q:'توقّف الجهاز على عطل وعالجت السبب. أين تضغط ليعود؟'},{k:'down',q:'أنت في برنامج 05 وتريد 06. ماذا تضغط؟'}]},
{id:'icons',g:0,name:'رموز الشاشة',demo:1,
 n:[['L','الرقم الأيسر','ما الداخل: فولت كهرباء الدولة، أو الشمس، أو البطارية. الكلمة فوقه تخبرك لمن.'],
 ['C','الرقم الأوسط','رقم البرنامج أثناء البرمجة. وعند العطل يصبح كود العطل.'],
 ['tri','المثلث','مع رقم يومض: تنبيه. مع ERROR: عطل.'],
 ['R','الرقم الأيمن','ما الخارج: فولت البيت، أو سحبه، أو أمبير التفريغ.'],
 ['pv','الألواح','الألواح موصولة وفيها فولت.'],
 ['mppt','شاحن الشمس','الـ MPPT يعمل، أي أن الشمس تعطي.'],
 ['bat','البطارية','4 خطوط، كل خط ربع. خط واحد يعني تحت 25%.'],
 ['li','Li','البطارية ليثيوم. يظهر عندما يكون برنامج 08 على LIb.'],
 ['cm','C','يوجد Communication بين الجهاز والبطارية. إذا لم يظهر، افحص كابل الـ BMS.'],
 ['chg','CHARGING','البطارية تُشحن الآن.'],
 ['inv','الـ Inverter','الجهاز يعمل. وإذا أصبح المربّع داكناً، فهذا يعني أن كهرباء الدولة تشحن البطارية.'],
 ['load','البيت','توجد كهرباء خارجة إلى البيت.'],
 ['byp','BYPASS','كهرباء الدولة تذهب مباشرة إلى البيت.'],
 ['tow','كهرباء الدولة','توجد كهرباء على مدخل الـ AC، والجهاز يقبلها.'],
 ['mute','الصافرة مغلقة','برنامج 19 مطفأ، ولن تسمع تنبيهاً.']],
 q:[{k:'mute',q:'يقول الزبون: «لم يُطلق صافرة أبداً قبل أن ينطفئ». عن أيّ رمز تبحث؟'},{k:'byp',q:'أيّ كلمة تخبرك أن البيت يستهلك من كهرباء الدولة مباشرة؟'},{k:'mppt',q:'الألواح موصولة، لكن كيف تعرف أن شاحن الشمس يعمل؟'},{k:'bat',q:'أين ترى كم بقي في البطارية بنظرة واحدة؟'},{k:'C',q:'يوجد عطل. أين يظهر الكود؟'},{k:'cm',q:'وصلت كابل الـ BMS. أيّ رمز يؤكّد لك أن البطارية والجهاز يتواصلان؟'},{k:'li',q:'أيّ رمز يخبرك أن الجهاز مبرمج على بطارية ليثيوم؟'},{k:'inv',q:'أيّ مربّع يصبح داكناً عندما تشحن كهرباء الدولة البطارية؟'},{k:'tow',q:'الجيران لديهم كهرباء دولة. أين تعرف إن كان الجهاز يقبلها؟'},{k:'R',q:'أين تقرأ سحب البيت؟'}]},
{id:'enter',g:1,name:'كيف تدخل وتحفظ',
 n:[['enter','ادخل إلى البرمجة','من أيّ صفحة، استمر بالضغط على ENTER لمدة 3 ثوانٍ.',{i:0}],['C','رقم البرنامج','يبدأ من 00. تحته ترس صغير يعني أنك في البرمجة.',{p:0}],['down','التنقّل','DOWN للبرنامج التالي، وUP للسابق.',{p:4}],['enter','افتح البرنامج','ضغطة ENTER. تبدأ القيمة على اليمين بالوميض.',{p:4,v:'USb',b:1}],['up','التغيير','UP أو DOWN لتختار. استمر بالضغط ليتحرّك أسرع.',{p:4,v:'SbU',b:1}],['enter','الحفظ','ENTER مرّة ثانية. إذا ضغطت ESC بدلاً منها، فلا يُحفظ شيء.',{p:4,v:'SbU'}],['esc','الخروج','ESC تعيدك إلى صفحات القراءة. وكذلك ENTER على 00.',{p:0}]],
 q:[{m:'set',q:'ادخل إلى البرمجة.'},{pr:8,q:'اذهب إلى برنامج 08، دون أن تفتحه.'},{a:{4:'SbU'},st:'i',q:'ضع برنامج 04 على SbU واحفظ.'},{m:'info',s:{p:4},q:'أنت داخل البرمجة. عُد إلى صفحات القراءة دون أن تغيّر شيئاً.'}]},
{id:'p04',g:2,p:4,name:'04 Output source',n:[['L','OPS','من يغذّي البيت أولاً. أهم برنامج في الجهاز.',{p:4,v:'USb'}],['R','USb','كهرباء الدولة أولاً. الشمس والبطارية فقط عند انقطاعها.',{p:4,v:'USb'}],['R','SUb','الشمس أولاً، وكهرباء الدولة تكمّل. البطارية فقط عندما تنقطع كهرباء الدولة.',{p:4,v:'SUb'}],['R','SbU','الشمس، ثم البطارية. كهرباء الدولة فقط عندما تنزل البطارية إلى برنامج 12.',{p:4,v:'SbU'}]],
 q:[{a:{4:'SbU'},q:'زبون لديه بطارية ليثيوم كبيرة، ويريد أن يدفع أقل ما يمكن لكهرباء الدولة.'},{a:{4:'SUb'},q:'زبون يريد الاستفادة من الشمس في النهار، لكن أن تبقى البطارية ممتلئة للانقطاع.'},{s:{4:'SbU'},a:{4:'USb'},q:'مختبر لديه كهرباء دولة 24 ساعة مجاناً. لا يريد لمس البطارية إلا في الطوارئ، والشمس فقط تشحنها.'}]}];
const GROUPS=['قراءة الجهاز','الدخول','من يغذّي ومن يشحن','البطارية','التنقّل والحماية','الشاشة والصوت','الأعطال'];
// ck: [برنامج، القيمة أو [من، لـ]، شو بيصير إذا غلط]
const PROJECTS=[];

;
var HOLD=3000; // مدّة كبسة ENTER
{
const $=s=>document.querySelector(s),app=$('#app'),WA='96179434479',KEY='ivem5048-v1',NAME='محاكي Felicity IVEM5048';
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
function lcdState(){
  const f=V.f,P=V.P,x=V.ex||{};let L,R,C='',o={on:{}};
  if(V.demo)return{L:['88.8','kW','INPUT'],R:['88.8','kW','LOAD'],C:'88',gear:1,tri:1,err:1,lvl:4,on:Object.fromEntries('pv,mppt,d,inv,bat,li,cm,chg,byp,load,tow,mute'.split(',').map(k=>[k,1]))};
  const i=INFO[V.i](f,P);L=i.slice(0,3);R=i.slice(3,6);if(i[6])C=' '+i[6];
  if(V.mode!='info'){const n=V.p;C=String(n).padStart(2,'0');o.gear=1;L=[MN[n],'',''];const v=V.v??P[n];R=n?[show(n,v),typeof v=='number'?UNIT[n]:'','']:['ESC','',''];if(V.mode=='edit')o.blink='R'}
  const w=x.w||f.warn,e=x.e||f.fault;if(V.mode=='info'&&(w||e)){C=String(e||w).padStart(2,'0');o.tri=1;o.err=!!e;if(!e)o.blink='C'}
  const on=o.on,ch=f.bat<-.005;on.pv=f.ctl.pv>.05;on.mppt=f.pv>.01;on.bat=1;on.chg=ch;on.inv=f.on&&!f.fault;on.uc=f.uc;on.d=on.inv;on.load=f.out>0;on.tow=f.ac;on.byp=f.line;on.mute=P[19]=='dIS';on.li=P[8]=='LIb'||(!!V.nums&&V.v=='LIb');on.cm=f.cm;
  if(f.on&&!e){const gp=f.pl>.01?34:22,gl=f.line&&f.out>0&&f.ctl.load-f.pl>.01;o.fl=[f.pc&&['M84 155H240V190',0],f.pl>.01&&['M84 155H416V186',0],f.bat>.01&&['M240 190V155H416V186',35],gl&&['M470 155H416V186',gp],f.uc&&['M470 155H240V190',gp]].filter(Boolean)}
  o.lvl=f.soc>=75?4:f.soc>=50?3:f.soc>=25?2:1;return{...o,L,R,C}}
const LED=['<rect x="7" y="5" width="10" height="16" rx="1.500"/><path d="M10 3h4M13 8l-3 5h4l-3 5"/>','<path d="M8 21 11 3h2l3 18M7 8h10M6 13h12M9 16l6 5M15 16l-6 5"/>','<rect x="4" y="4" width="16" height="16"/><path d="M4 20 20 4M6 8h5M13 16q1.500-2.500 3 0t2.500 0"/>','<path d="M12 4 3 20h18zM12 10v5M12 17v1"/>'];
const KEYS=[['esc','ESC','<path d="M7 7h10v7H7M10 11l-3 3 3 3"/>'],['up','UP','<path d="m6 15 6-7 6 7"/>'],['down','DOWN','<path d="m6 9 6 7 6-7"/>'],['enter','ENTER','<path d="M18 7v6H6M9 10l-3 3 3 3"/>']];
const ic=(s,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const device=()=>`<div class="dev"><div class="lds">${LED.map((s,i)=>`<div data-p="led${i}">${ic(s)}<i></i></div>`).join('')}</div><div class="lcd" data-p="lcd"></div><div class="kys">${KEYS.map(([k,t,s])=>`<button data-key="${k}" data-p="${k}" aria-label="${t}"><u></u>${ic(s)}<span>${t}</span></button>`).join('')}</div><button class="swt" data-p="sw" id="pwr" aria-label="ON / OFF"><span>ON / OFF</span><b></b></button></div>`;
// النقط الماشية: ساعة وحدة للكل، فما بتقطّش لمّا تنرسم الشاشة
const GAP=52;let DOTS=[];
const dots=()=>{const q=calm?26:performance.now()*.06%GAP;for(const[p,n,ph,cs]of DOTS)cs.forEach((c,i)=>{const d=(q+ph)%GAP+i*GAP,on=d<=n;c.style.display=on?'':'none';if(on){const o=p.getPointAtLength(d);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}})};
const grab=()=>{DOTS=[...document.querySelectorAll('.fd path')].map(p=>{const n=p.getTotalLength(),cs=[];for(let i=0;i*GAP<=n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',6.5);p.parentNode.append(c);cs.push(c)}return[p,n,+p.dataset.ph,cs]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
let last='';
function draw(force){
  const b=$('.lcd');if(!b)return;const f=V.f,o=lcdState(),h=JSON.stringify(o)+V.off+f.on+!!V.demo;
  if(h!==last||force){last=h;b.className='lcd'+(!f.on&&!V.demo?' dead':V.off?' dark':'');b.innerHTML=lcdSVG(o);grab()}
  const L=document.querySelectorAll('.lds i'),x=V.ex||{},w=x.w||f.warn,e=x.e||f.fault,ch=f.bat<-.005;
  if(L.length){L[0].className=!f.on?'':ch?'on fl':f.full&&f.bat<=.005?'on':'';L[1].className=f.line?'on':'';L[2].className=f.on&&!f.line&&f.out>0?'on':'';L[3].className=e?'on red':w?'on red fl':''}
  $('#pwr')?.classList.toggle('on',f.on);badges()}
// أرقام الشرح فوق مكانها
const box=k=>{const e=$(`.dev [data-p="${k}"]`),r=$('.dev').getBoundingClientRect();if(!e)return null;const q=(e.querySelector(':scope>.hit')||e).getBoundingClientRect();return{x:q.left-r.left,y:q.top-r.top,w:q.width,h:q.height}};
const bg=(x,y,t,on)=>`<span class="n ${on?'on':''}" style="left:${x}px;top:${y}px">${t}</span>`;
function badges(){document.querySelectorAll('.dev>.n').forEach(e=>e.remove());if(!V.nums)return;const l=V.nums,d=$('.dev');
  l.n.forEach((x,i)=>{if(x[3]&&i!=V.sel)return;const b=box(x[0]);if(!b)return;const big=b.w>60;d.insertAdjacentHTML('beforeend',bg(b.x+(x[0]=='lcd'?14:big?b.w-10:/^led/.test(x[0])?b.w:x[0]=='cm'||x[0]=='li'?b.w+10:x[0]=='bat'?0:b.w/2),b.y+(x[0]=='lcd'?12:x[0]=='cm'?1:x[0]=='li'?b.h-1:big?10:Math.min(10,b.h/2)),i+1,i==V.sel))})}
const near=(ev,keys)=>{const r=$('.dev').getBoundingClientRect(),X=ev.clientX-r.left,Y=ev.clientY-r.top;let best=null,bd=1e9;for(const k of keys){const b=box(k);if(!b)continue;const o=Math.hypot(Math.max(b.x-X,0,X-b.x-b.w),Math.max(b.y-Y,0,Y-b.y-b.h)),d=o*3+Math.hypot(X-b.x-b.w/2,Y-b.y-b.h/2)*.2+(k=='lcd'?9:0);if(o<34&&d<bd){bd=d;best=k}}return[best,X,Y]};

/* ---------- الصوت ---------- */
let AC;const beep=(ms=100,n=1)=>{if(!D.snd||V.P[19]!='ENA')return;try{AC??=new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.value=2700;g.gain.value=0;for(let i=0;i<n;i++){g.gain.setValueAtTime(.03,t+i*.2);g.gain.setValueAtTime(0,t+i*.2+ms/1000)}o.connect(g).connect(AC.destination);o.start(t);o.stop(t+n*.2+ms/1000)}catch{}};

/* ---------- الكبسات ---------- */
function press(k,rep){
  if(!V.f.on)return toast('الجهاز مطفأ. شغّله من ON / OFF');
  V.idle=0;if(V.off){V.off=false;return draw()}
  if(!rep)beep();const P=V.P,d=k=='up'?1:-1;
  if(V.mode=='info'){if(k=='up'||k=='down')V.i=(V.i-d+12)%12;else if(k=='enter')toast(HOLD>1e3?'استمر بالضغط على ENTER لمدة 3 ثوانٍ لتدخل إلى البرمجة':'');}
  else if(V.mode=='set'){if(k=='esc')V.mode='info';else if(k=='enter'){if(!V.p)V.mode='info';else if(locked(P,V.p))toast('هذا البرنامج مغلق. يُفتح عندما يكون برنامج 08 على USE أو LIb');else{V.v=P[V.p];V.mode='edit'}}
    else V.p=PROG[(PROG.indexOf(V.p)-d+PROG.length)%PROG.length]}
  else{if(k=='esc'){V.v=null;V.mode='set';toast('لم يُحفظ شيء')}else if(k=='enter'){if(window.NOSAVE&&V.ro!==0&&V.ro!==V.p){V.v=null;V.mode='set';draw();return noSave()}P[V.p]=V.v;V.v=null;V.mode='set';toast('حُفظ');step(P,V.f);V.flow&&V.flow();V.changed&&V.changed()}else V.v=shift(V.p,V.v,d)}
  draw()}
let hold=null;const stop=()=>{if(!hold)return;clearTimeout(hold.t);hold.b.classList.remove('hd','ent');const h=hold;hold=null;if(h.k=='enter'&&!h.done)press('enter')};
const down=(b)=>{const k=b.dataset.key;stop();if(V.block)return;b.classList.add('hd');hold={k,b};
  if(k=='enter'){if(V.mode=='info'&&V.f.on){b.style.setProperty('--h',HOLD+'ms');b.classList.add('ent');hold.t=setTimeout(()=>{hold.done=true;b.classList.remove('ent');V.idle=0;V.off=false;V.mode='set';V.p=0;beep(300);draw()},HOLD)}return}
  press(k);if(k!='esc'){let n=0;const r=()=>{press(k,1);n++;hold&&(hold.t=setTimeout(r,V.mode=='edit'&&typeof V.v=='number'?(n>14?40:80):230))};hold.t=setTimeout(r,500)}};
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
setInterval(()=>{if(!V.live||document.hidden)return;const f=V.f;step(V.P,f,.05,1);
  if(f.fault)beep(900);else if(f.warn)beep(90,{1:3,2:2,3:1}[f.warn]);
  if(++V.idle==60){if(V.P[17]=='dIS')V.off=true;if(V.P[18]=='ENA'&&!hold){V.mode='info';V.v=null;V.i=0}}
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
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة Felicity. البرامج والأرقام والأعطال من دليل IVEM5048. ورمزا Li وC من دليل IVEM5048-LV. النقاط الزرقاء إضافة للتعليم، وليست على الجهاز الأصلي. شكل الواجهة وحركة فولت البطارية تقريبيان، والمشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية. هناك نسخ أحدث فيها برامج إضافية بعد 19.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
  power();draw(1);
  $('#start')?.addEventListener('click',()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أولاً')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);save();go(learn,0)});
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-pj]',b=>go(project,+b.dataset.pj));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الدروس مفتوحة':'أغلق وضع المدرّب')}})}
function setEx(x){V.ex=null;V.mode='info';V.v=null;V.i=0;if(!x)return;if('i'in x)V.i=x.i;if('p'in x){V.p=x.p;V.mode=x.b?'edit':'set';V.v=x.v??null}if(x.w||x.e){V.ex=x}}
function learn(i){
  const l=LESSONS[i],N=l.n.length;reset();V.block=true;V.demo=!!l.demo;V.nums=l;V.sel=0;
  app.innerHTML=top_(l.name,`${i+1} / ${NL}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">السابق</button><button class="btn" id="nt">التالي</button></div><div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="tryit">جرّبها بنفسك</button></div>`;back();
  V.pick=n=>{V.sel=n;const x=l.n[n];if(x[3]||!l.demo)setEx(x[3]);if(x[3]?.e)Object.assign(V.f,{out:0,line:false,bat:0,pv:0,uc:false});else if(l.n.some(y=>y[3]?.e))step(V.P,V.f);draw(1);$('#exp').innerHTML=`<i>${n+1}</i><div><b>${ar(x[1])}</b><small>${n+1} من ${N}</small><p>${ar(x[2])}</p></div>`;$('#pv').disabled=!n;$('#nt').disabled=n==N-1};
  V.pick(0);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=()=>go(free,i);$('#quiz').onclick=()=>go(quiz,i)}
function free(i){const l=LESSONS[i];reset();V.ro=l.p||(l.id=='enter'?4:-1);app.innerHTML=top_(l.name,'جرّب')+panel()+device()+`<div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="b2">ارجع إلى الشرح</button></div>`;back();if(l.p){V.mode='set';V.p=l.p}power();draw(1);$('#quiz').onclick=()=>go(quiz,i);$('#b2').onclick=()=>go(learn,i)}
const near_=(v,w)=>Array.isArray(w)?v>=w[0]&&v<=w[1]:same(v,w);
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap(o=>o.q.filter(q=>q.a||q.i).map(t=>({t,l:o,rev:1})));
  const qs=[...shuffle(l.q.map(t=>({t,l}))),...shuffle(old).slice(0,i<7?1:2)];let k=0,bad=[];
  const next=()=>{if(k>=qs.length)return end();const it=qs[k],t=it.t,L=it.l;go(()=>{});V.ro=0;
    reset(t.s&&!t.s.p&&!('i'in t.s)?t.s:{},t.c,t.f);if(t.s?.p){V.mode='set';V.p=t.s.p}if(t.s&&'i'in t.s)V.i=t.s.i;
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
      if(t.i){const ok=V.mode=='info'&&t.i.includes(V.i);return done(ok,ok?'وصلت إلى الصفحة الصحيحة':'ليست هذه الصفحة. انظر إلى الكلمة فوق الرقم والوحدة بجانبه')}
      if(t.m)return done(V.mode==t.m,V.mode==t.m?'تمام':t.m=='set'?'استمر بالضغط على ENTER لمدة 3 ثوانٍ من صفحات القراءة':'ESC تعيدك إلى صفحات القراءة');
      if(t.pr)return done(V.mode!='info'&&V.p==t.pr,V.mode!='info'&&V.p==t.pr?'تمام':'ليس هذا البرنامج. الرقم في الوسط');
      const w=Object.keys(t.a).filter(n=>!near_(V.P[n],t.a[n])),x={...FACT,...(t.s&&!t.s.p?t.s:{})},ex=Object.keys(FACT).filter(n=>!(n in t.a)&&!same(V.P[n],x[n]));
      const nm=n=>String(n).padStart(2,'0');done(!w.length&&!ex.length,!w.length&&!ex.length?why(t.a):w.length?`برنامج ${w.map(nm).join(' و ')} غير مضبوط. ${tip(w[0])}`:`غيّرت برنامج ${ex.map(nm).join(' و ')} ولم يكن ذلك مطلوباً`)}};
  const tip=n=>{const o=LESSONS.find(o=>o.p==n);return o?o.n[0][2]:''},why=a=>Object.entries(a).map(([n,v])=>{const o=LESSONS.find(o=>o.p==n),x=o?.n.find(x=>x[3]&&same(x[3].v,v)&&x[0]=='R');return `برنامج ${n.padStart(2,'0')} على ${show(+n,v).trim()}${x&&typeof v!='number'?': '+x[2]:''}`}).join(' ');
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
    const fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!near_(c[0]=='bms'?V.f.ctl.bms:V.P[c[0]],c[1])),I={...FACT,...q.init},ex=Object.keys(FACT).filter(n=>!q.ck.some(c=>c[0]==n)&&!same(V.P[n],I[n]));if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(ex.length)P.extra=(P.extra||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(ex.length?1:0);
    if(!bad){P.ok=true;P.S=null;save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج بشكل صحيح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع التالي':'اعرض نتيجتك وأرسلها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صحيح ${tot-bad} من ${tot}</h2>${names?(ex.length?`<div class="miss"><b>${ar(`غيّرت برنامج ${ex.map(n=>n.padStart(2,'0')).join(' و ')} ولم يكن مطلوباً`)}</b></div>`:'')+fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[2])}</b><span></span></summary><p class="dim">${ar(c[0]=='bms'?'انظر إلى زرّ كابل BMS في الأعلى':'راجع برنامج '+String(c[0]).padStart(2,'0'))}</p></details>`).join(''):'<p>ما زالت هناك أخطاء، وسيعود الزبون للاتصال. ابحث أكثر. بعد 3 محاولات يظهر لك أين.</p>'}`}
    $('#res').scrollIntoView({block:'start'})}}
function reportText(){
  const nm=id=>(LESSONS.find(l=>l.id==id)||{name:id}).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]);
  const L=['نتيجة '+NAME,'الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
  L.push(`الدروس: ${nDone()} من ${NL}`,`المشاريع: ${pDone()} من 5`,`أغلاط الأسئلة: ${E.reduce((a,b)=>a+b[1],0)}`);if(D.coachUsed)L.push('ملاحظة: فُعّل وضع المدرّب');
  if(E.length){L.push('','أكثر الدروس التي أخطأ فيها:');for(const[id,n,o]of E.slice(0,6)){L.push(`- ${nm(id)}: ${n}`);const w=Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0];L.push('  '+(w.length>70?w.slice(0,70)+'…':w))}}
  const pr=PROJECTS.filter(p=>D.pr[p.id]?.tries);if(pr.length){L.push('','المشاريع:');for(const p of pr){const x=D.pr[p.id];L.push(`- ${p.name}: ${x.ok?'منجز':'ليس بعد'}، محاولات ${x.tries}`);const m=Object.entries(x.miss).sort((a,b)=>b[1]-a[1]);if(m.length)L.push('  أخطاء في برنامج: '+m.map(([j])=>p.ck[j][0]=='bms'?'كابل BMS':String(p.ck[j][0]).padStart(2,'0')).join('، '));if(x.extra)L.push('  غيّر برامج غير مطلوبة')}}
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
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["over","Overload","over"],["uv","Under voltage","low"],["ov","Over voltage","high"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["bus","بورد الـ DC: فولت مرتفع","bus"],["buslo","بورد الـ DC: فولت منخفض","bus"],["busst","بورد الـ DC لم يقلع","bus"],["blow","فرغت البطارية","blow"],["bhigh","فولت البطارية مرتفع","bhigh"],["pvhi","فولت الألواح مرتفع","pv"],["pvshort","قصر على الألواح","arc"],["pvpw","قدرة الألواح زائدة","pv"],["pvoc","أمبير الألواح مرتفع","surge"],["outhi","خرج البيت مرتفع","high"],["outlo","خرج البيت منخفض","low"],["sens","حسّاس الأمبير معطّل","sens"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
