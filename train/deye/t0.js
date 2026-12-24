window.DEMO={"total":41,"pr":["برمجة بطارية جديدة","تخفيف السحب عن الزبون","نظام Backup","مولّد مع بطارية","الجهاز المضطرب"],"more":{"basic":"Basic Setup","time":"الساعة والتاريخ","lang":"اللغة","display":"الشاشة والصافرة","reset":"Reset والقفل","gridsetup":"Grid Setup","gtype":"Grid Type","connect":"Connect","reconnect":"Reconnect After Trip","ip":"حدود الفولت (IP)","ipf":"حدود التردد (IP)","fw":"F(W) تردد مرتفع","fwu":"F(W) تردد منخفض","vw":"V(W) حسب الفولت","vq":"V(Q)","pq":"P(Q)","ppf":"P(PF)","lvrt":"LVRT / HVRT","battery":"Battery Setup","battype":"Battery Type","batparam":"حدود أمبير البطارية","charge":"Battery Charge","chparam":"وقت المولّد","shutdown":"Shut Down","system":"System Mode","limited":"System Limited","tou":"جدول الأوقات TOU","sysmode":"الأيام وحدّ التصدير","gen":"مدخل الـ GEN","quick":"Quick Control","fault":"الأعطال","net":"Network","advance":"Advance","multi":"Multi-Inverter","pshave":"P-Shave","wind":"Wind Turbine","ct":"CT Check"},"pitch":"","get":[]};window.NOSAVE=1;
// شاشات الجهاز على لوحة 560×340، بنفس أماكن الخانات عالجهاز
const FACTORY = {
  clock:'09:37', date:'2026-12-23', h24:true, sync:true, lang:'English', bright:100, sleep:true, beeper:true, beepOver:true, lock:false,
  gstd:0, freq:'50Hz', phase:'0/120/240', invV:'LN:230VAC LL:400VAC', ramp:10, reramp:10, retime:60,
  ov10:260, hv1:265, hv1t:.1, hv2:265, hv2t:.1, hv3:265, lv1:185, lv1t:.1, lv2:185, lv2t:.1, lv3:185,
  hf1:51.5, hf1t:.1, hf2:51.5, hf2t:.1, hf3:51.5, lf1:48, lf1t:.1, lf2:48, lf2t:.1, lf3:48,
  phf:false, plf:false, pn:true, droop:40, sf:50.2, sd:0, ef:50.2, ed:0, droopU:40, sfU:49.8, sdU:0, efU:49.8, edU:0,
  cosphi:1, pu:false, puT:6553.5, v1:109, v2:110, v3:111, v4:111, p1:100, p2:20, p3:20, p4:20,
  qu:false, quT:6553.5, qv1:0, qv2:0, qv3:0, qv4:0, qq1:0, qq2:0, qq3:0, qq4:0,
  fixQ:0, qpT:6553.5, qp:false, a1:655, a2:655, a3:655, a4:655, b1:0, b2:0, b3:0, b4:0,
  pf1:0, pf2:0, pf3:0, pf4:0, pp1:0, pp2:0, pp3:0, pp4:0, lockin:0, lockout:0,
  lvrt:false, hvrt:false, zero:true, r1:0, r2:0, r3:0, r4:0, r5:0, s1:0, s2:0, s3:0, s4:0, s5:0,
  batt:'Lithium', offbat:false, parbat:true, force:true, cap:200, maxCh:100, maxDis:100,
  genStart:20, genStop:95, genA:100, gridStart:95, gridStop:100, gridA:100, genCharge:true, genSignal:true, gridCharge:true, gridSS:false, cutoff:false,
  runMax:24, down:0, lith:0, shut:0, low:0, restart:0,
  mode:'Zero Export To Load', solarSell:false, prio:'Batt First', zeroW:150, maxPV:137500, maxSell:100, shave:true, shaveW:125000,
  useTimer:true, tou:['01:00','05:00','09:00','13:00','17:00','21:00'].map((t,i)=>({t,p:125000,b:20,g:i%5?80:100,grid:false,gen:false,sell:false})),
  days:[true,true,true,true,true,true,true], soft:true, softP:.1, hard:false, hardP:10.5,
  genPort:'Generator Input', genShave:true, genOnGrid:false, genW:60610, acGrid:true, acLoad:true,
  dhcp:'Manual', ip:'10.10.10.200', mask:'255.255.255.0', gw:'10.10.10.1',
  parallel:false, role:'Slave', addr:1, baud:'115200', exmeter:false, meter:'No Meter', meter2:false, mppt:false,
  arc:false, arcClr:false, self:false, drm:true, nbond:false, asym:false, cei:false, island:true, ups:'normal', ct:6000, varcomp:false, fiber:false,
  wind:Array(10).fill(false), ctcheck:false, ctph:['A','B','C'], ctpol:['+','+','+'], ctdone:false,
  faults:[['F56','BAT1_VoltLow_Fault','12-23 09:30'],['F56','BAT1_VoltLow_Fault','12-23 01:39'],['F56','BAT1_VoltLow_Fault','12-23 01:35'],['F56','BAT1_VoltLow_Fault','12-21 18:10'],['W03','Grid_phase_warn','12-21 11:39'],['F56','BAT1_VoltLow_Fault','12-20 23:45']],
  flow:{pv:30.97,load:38.6,bat:7.78,grid:0,gen:0,soc:62,u:498,gridOn:false}
};
// حدود كل رقم: [أقل، أعلى، الوحدة، منازل عشرية]
const LIM = {
  bright:[0,100,'%'], gstd:[0,37,''], ramp:[0,999,' S'], reramp:[0,999,' S'], retime:[0,999,' S'], droop:[0,100,' %Pmom/Hz'], droopU:[0,100,' %Pmom/Hz'],
  cap:[0,9999,' Ah'], maxCh:[0,200,' A'], maxDis:[0,200,' A'], genStart:[0,100,'%'], genStop:[0,100,'%'], genA:[0,200,' A'], gridStart:[0,100,'%'], gridStop:[0,100,'%'], gridA:[0,200,' A'],
  runMax:[0,24,' h',1], down:[0,24,' h',1], lith:[0,99,''], shut:[0,100,' %'], low:[0,100,' %'], restart:[0,100,' %'],
  zeroW:[0,1000,'W'], maxPV:[0,200000,' W'], maxSell:[0,137500,' W'], shaveW:[0,137500,'W'], softP:[0,110,'%Pmax',1], hardP:[0,110,'%Pmax',1], genW:[0,137500,' W'],
  addr:[1,99,''], ct:[1,9999,':1'], cosphi:[0,1,'',3], fixQ:[0,100,'%',1], lockin:[0,100,'%',1], lockout:[0,100,'%',1]
};
for (const k of ['ov10','hv1','hv2','hv3','lv1','lv2','lv3']) LIM[k]=[0,400,'V',1];
for (const k of ['hv1t','hv2t','lv1t','lv2t','hf1t','hf2t','lf1t','lf2t','s1','s2','s3','s4','s5']) LIM[k]=[0,100,'s',2];
for (const k of ['hf1','hf2','hf3','lf1','lf2','lf3','sf','ef','sfU','efU']) LIM[k]=[0,65,' Hz',2];
for (const k of ['sd','ed','sdU','edU']) LIM[k]=[0,100,' s',2];
for (const k of ['v1','v2','v3','v4','qv1','qv2','qv3','qv4']) LIM[k]=[0,150,' %Un',1];
for (const k of ['p1','p2','p3','p4','qq1','qq2','qq3','qq4','a1','a2','a3','a4','b1','b2','b3','b4','r1','r2','r3','r4','r5','pp1','pp2','pp3','pp4']) LIM[k]=[0,655,' %'];
for (const k of ['pf1','pf2','pf3','pf4']) LIM[k]=[0,1,'',3];
for (const k of ['puT','quT','qpT']) LIM[k]=[0,6553.5,'s',1];
const CYCLE = { freq:['50Hz','60Hz'], phase:['0/120/240','0/240/120'], invV:['LN:220VAC LL:380VAC','LN:230VAC LL:400VAC'], dhcp:['Manual','DHCP'], role:['Slave','Master'], meter:['No Meter','Meter 1'], baud:['9600','115200'] };

// أنواع الخانات: x و y بالنص العمودي، n = رقم الشرح
const T=(x,y,s,o={})=>({k:'t',x,y,s,...o});
const C=(x,y,key,s,n,o={})=>({k:'c',x,y,key,s,n,...o});            // مربّع
const R=(x,y,key,s,n,o={})=>({k:'r',x,y,key,s,n,v:o.v||s,...o});    // دائرة اختيار
const B=(x,y,w,key,s,n,o={})=>({k:'b',x,y,w,key,s,n,...o});         // شريط فيه مربّع
const F=(x,y,w,s,key,n,o={})=>({k:'f',x,y,w,h:o.h||38,s,key,n,...o}); // خانة رقم بسطر
const G=(x,y,w,s,key,n,o={})=>F(x,y,w,s,key,n,{h:58,col:1,...o});   // خانة بسطرين
const I=(x,y,ic,s,go,n)=>({k:'i',x,y,ic,s,go,n});

const tb=(...a)=>a;
const TABS={
  type:tb(['Mode','gtype'],['Frequency','gfreq'],['Type','gphase'],['INV Output Voltage','ginv']),
  con:tb(['Nominal Connect','connect'],['Reconnect After Trip','reconnect'],['Other','conother']),
  ip:tb(['Voltage','ip'],['Frequency','ipf']), fw:tb(['Over Frequency','fw'],['Under Frequency','fwu']),
  vw:tb(['V(W)','vw'],['V(Q)','vq']), pq:tb(['P(Q)','pq'],['P(PF)','ppf']),
  bt:tb(['Type Options','battype'],['Parameters','batparam']), bc:tb(['Gen/Grid','charge'],['Parameters','chparam']),
  tm:tb(['Time','time'],['Date','date']), wd:tb(['DC','wind'],['V/I','windvi'])
};
const SCREENS = {
  main:{ title:'', el:()=>[{k:'home'},
    {k:'h',x:18,y:6,w:40,h:34,msg:'الدليل لا يشرح هذه الأيقونة',s:'Info',n:9,b:[60,14]},{k:'h',x:74,y:6,w:232,h:34,msg:'يُغيَّر الوقت من Basic Setup',s:'Time',n:1,b:[192,22]},{k:'h',x:500,y:2,w:46,h:42,go:'setting',s:'Setting',n:2,b:[496,34]},
    {k:'h',x:22,y:48,w:200,h:128,msg:'هذه قراءة فقط',s:'PV',n:3,b:[34,62]},{k:'h',x:338,y:48,w:202,h:112,go:'grid',s:'Grid',n:4,b:[528,62]},
    {k:'h',x:238,y:156,w:88,h:58,msg:'ON يعني أنه يعمل جيداً',s:'Inverter',n:5,b:[240,160]},{k:'h',x:22,y:200,w:200,h:120,go:'batread',s:'Battery',n:6,b:[34,214]},
    {k:'h',x:340,y:164,w:86,h:72,msg:'هذه قراءة فقط',s:'Generator',n:7,b:[366,196]},{k:'h',x:340,y:240,w:200,h:90,msg:'هذه قراءة فقط',s:'Load',n:8,b:[528,214]},
    {k:'h',x:12,y:322,w:166,h:18,go:'batread',s:'SOC',n:10,b:[94,324]}]},
  batread:{ title:'Battery', back:'main', approx:1, el:S=>[
    T(40,84,'Battery 1',{w:700,z:20}), T(40,122,S.flow.bat<0?'Charging':S.flow.bat>0?'Discharging':'Stand by',{n:1,c:1}), T(40,160,'SOC:  '+Math.round(S.flow.soc)+' %',{n:2,c:1}),
    T(40,198,'U:  '+S.flow.u+' V',{n:3,c:1}), T(40,236,'I:  '+(S.flow.bat*1000/S.flow.u).toFixed(1)+' A',{n:4,c:1}), T(40,274,'Power:  '+Math.round(S.flow.bat*1000)+' W',{n:5,c:1}),
    T(300,122,'Temp:  25.0 C',{n:6,c:1}), {k:'n',x:300,y:160,w:200,h:90,s:'BMS',v:'Li-BMS',n:7} ]},
  grid:{ title:'Grid', back:'main', el:S=>{const on=S.flow.gridOn,p=S.flow.grid*1000;return [
    {k:'p',x:18,y:52,w:250,h:96},{k:'p',x:284,y:52,w:236,h:204},{k:'p',x:18,y:158,w:250,h:98},{k:'p',x:18,y:264,w:424,h:60},
    T(30,74,'Fre:',{n:1}),T(134,74,on?'50.0 Hz':'0.0 Hz',{c:1}),T(30,122,'Power:',{n:2}),T(156,122,(on?p:0)+'W',{c:1}),
    ...[1,2,3].map((i,j)=>T(30,175+j*27,`CT${i}:`,{n:j?-3:3})),...[1,2,3].map((i,j)=>T(84,175+j*27,(on?Math.round(p/3):0)+'W',{c:1})),
    ...[1,2,3].map((i,j)=>T(150,175+j*27,`LD${i}:`,{n:j?-4:4})),...[1,2,3].map((i,j)=>T(204,175+j*27,(on?Math.round(p/3):0)+'W',{c:1})),
    {k:'pill',x:404,y:80,s:'BUY',n:5},T(310,110,'Today',{n:-5}),T(394,110,'23 KWh',{c:1,n:-5}),T(310,134,'Total',{n:-5}),T(394,134,'57 KWH',{c:1,n:-5}),
    {k:'pill',x:404,y:167,s:'SELL',n:6},T(310,195,'Today',{n:-6}),T(394,195,'57 KWh',{c:1,n:-6}),T(310,222,'Total',{n:-6}),T(394,222,'143 KWH',{c:1,n:-6}),
    ...[1,2,3].flatMap((i,j)=>[T(30+j*134,290,`L${i}:`,{n:j?-7:7}),T(60+j*134,277,on?'229V':'0V',{c:1}),T(60+j*134,302,on?Math.abs(p/3/229).toFixed(1)+'A':'0.0A',{c:1})]),
    {k:'chart',x:478,y:272,n:8} ]}},
  setting:{ title:'Setting', back:'main', el:()=>[
    I(88,112,'gear','Basic\nSetup','basic',1),I(180,112,'tower','Grid\nSetup','gridsetup',2),I(276,112,'bat','Battery\nSetup','battery',3),I(370,112,'switch','Quick\nControl','quick',4),I(464,112,'x','Fault\nCode','fault',5),
    I(88,236,'node','Aux\nLoad','gen',6),I(180,236,'grid4','System\nMode','system',7),I(276,236,'link','Smart\nLink','smart',8),I(370,236,'net','Net','net',9),I(464,236,'slide','Advance','advance',10)]},
  basic:{ title:'Basic Setup', back:'setting', el:()=>[I(118,160,'clock','Time\nDate','time',1),I(220,160,'lang','Language','lang',2),I(322,160,'eye','Display','display',3),I(424,160,'loop','Reset','reset',4)]},
  time:{ title:'Basic Setup', sub:'Time & Date', back:'basic', tabs:TABS.tm, el:S=>[
    T(140,88,'Hours',{m:1}),T(290,88,'Minutes',{m:1}),T(408,88,'Seconds',{m:1}),{k:'clock',x:88,y:150,w:386,key:'clock',n:1},
    T(270,222,'Use Side To Select A Number',{m:1,z:14,w:700}),C(136,254,'h24','24-Hour',2),C(310,254,'sync','Time Syncs',3)]},
  date:{ title:'Basic Setup', sub:'Time & Date', back:'basic', approx:1, tabs:TABS.tm, el:S=>[F(100,150,360,'Date','date',1,{h:60})]},
  lang:{ title:'Basic Setup', sub:'Language', back:'basic', el:()=>[...['English','French','Spanish','Portuguese'].map((l,i)=>R(172,110+i*53,'lang',l,i?-1:1,{bar:240})),T(280,316,'Select your default Language',{m:1,n:2,z:16})]},
  display:{ title:'Basic Setup', sub:'Display', back:'basic', el:S=>[{k:'bright',x:72,y:104,w:406,key:'bright',n:1},B(76,198,404,'sleep','LCD Auto Sleep Mode',2,{r:1}),B(76,254,404,'beeper','Beeper',3,{r:1})]},
  reset:{ title:'Basic Setup', sub:'Reset', back:'basic', el:()=>[B(102,136,360,'_reset','Factory Reset',1,{r:1}),B(102,196,360,'_lock','Lock All Changes',2,{r:1})]},
  gridsetup:{ title:'Grid Setup', back:'setting', el:()=>[
    I(168,120,'leaf','Type','gtype',1),I(290,120,'conn','Connect','connect',2),I(410,120,'shield','IP','ip',3),
    I(104,234,'pf','F(W)','fw',4),I(222,234,'vwq','V(W)\nV(Q)','vw',5),I(344,234,'pq','P(Q)\nP(PF)','pq',6),I(458,234,'rt','H/LVRT','lvrt',7)]},
  gtype:{ title:'Grid', sub:'Type', back:'gridsetup', tabs:TABS.type, tn:[2,3,4,5], el:S=>[T(280,102,'Press UP or DOWN button to switch option.',{m:1,z:17}),
    {k:'std',x:50,y:158,w:466,key:'gstd',n:1}]},
  gfreq:{ title:'Grid', sub:'Frequency', back:'gridsetup', approx:1, tabs:TABS.type, el:()=>[R(170,130,'freq','50Hz',1,{bar:220}),R(170,190,'freq','60Hz',2,{bar:220})]},
  gphase:{ title:'Grid', sub:'Type', back:'gridsetup', approx:1, tabs:TABS.type, el:()=>[R(170,130,'phase','0/120/240',1,{bar:220}),R(170,190,'phase','0/240/120',2,{bar:220})]},
  ginv:{ title:'Grid', sub:'INV Output Voltage', back:'gridsetup', approx:1, tabs:TABS.type, el:()=>[R(120,130,'invV','LN:220VAC LL:380VAC',1,{bar:330}),R(120,190,'invV','LN:230VAC LL:400VAC',2,{bar:330})]},
  connect:{ title:'Grid', sub:'Connect', back:'gridsetup', tabs:TABS.con, tn:[2,3,4], el:()=>[G(20,176,510,'Normal Ramp rate','ramp',1)]},
  reconnect:{ title:'Grid', sub:'Connect', back:'gridsetup', approx:1, tabs:TABS.con, el:()=>[G(20,120,510,'Reconnect Ramp rate','reramp',1),G(20,190,510,'Reconnection Time','retime',2)]},
  conother:{ title:'Grid', sub:'Connect', back:'gridsetup', approx:1, tabs:TABS.con, el:()=>[T(280,170,'الدليل لا يشرح هذه الصفحة',{m:1,z:20})]},
  ip:{ title:'Grid', sub:'IP', back:'gridsetup', tabs:TABS.ip, tn:[0,5], el:()=>[
    F(36,96,482,'Over Voltage U (10min, running mean)','ov10',1),
    ...[1,2].flatMap((i,j)=>[F(36,146+j*52,232,'HV'+i,'hv'+i,j?-2:2,{k2:`hv${i}t`}),F(286,146+j*52,232,'LV'+i,'lv'+i,j?-3:3,{k2:`lv${i}t`})]),F(36,250,232,'HV3','hv3',4),F(286,250,232,'LV3','lv3',-4)]},
  ipf:{ title:'Grid', sub:'IP', back:'gridsetup', approx:1, tabs:TABS.ip, el:()=>[
    ...[1,2].flatMap((i,j)=>[F(36,116+j*56,232,'HF'+i,'hf'+i,j?-1:1,{k2:`hf${i}t`}),F(286,116+j*56,232,'LF'+i,'lf'+i,j?-2:2,{k2:`lf${i}t`})]),F(36,228,232,'HF3','hf3',-1),F(286,228,232,'LF3','lf3',-2)]},
  fw:{ title:'Grid', sub:'F(W)', back:'gridsetup', tabs:TABS.fw, tn:[0,9], el:()=>[C(24,70,'phf','P(Hf)',1),C(176,70,'plf','P(Lf)',2),C(336,70,'pn','Pn/Pmax',3),
    G(22,130,250,'Droop F','droop',4),G(22,194,250,'Start Frequency F','sf',5),G(284,194,250,'Start Delay F','sd',6),G(22,258,250,'Stop Frequency F','ef',7),G(284,258,250,'Stop Delay F','ed',8)]},
  fwu:{ title:'Grid', sub:'F(W)', back:'gridsetup', approx:1, tabs:TABS.fw, el:()=>[C(24,70,'phf','P(Hf)'),C(176,70,'plf','P(Lf)'),C(336,70,'pn','Pn/Pmax'),
    G(22,130,250,'Droop U','droopU',1),G(22,194,250,'Start Frequency U','sfU',2),G(284,194,250,'Start Delay U','sdU',0),G(22,258,250,'Stop Frequency U','efU',3),G(284,258,250,'Stop Delay U','edU',0)]},
  vw:{ title:'Grid', sub:'V(W) V(Q)', back:'gridsetup', tabs:TABS.vw, tn:[0,6], el:()=>[F(236,34,196,'Mincosphi','cosphi',1,{h:32}),C(36,88,'pu','P(U)',2),F(312,88,220,'R.T(3Tau)','puT',3),
    ...[1,2,3,4].flatMap((i,j)=>[F(36,134+j*47,246,'V'+i,'v'+i,j?-4:4),F(292,134+j*47,240,'P'+i,'p'+i,j?-5:5)])]},
  vq:{ title:'Grid', sub:'V(W) V(Q)', back:'gridsetup', approx:1, tabs:TABS.vw, el:()=>[C(36,88,'qu','Q(U)',1),F(312,88,220,'R.T(3Tau)','quT',0),
    ...[1,2,3,4].flatMap((i,j)=>[F(36,134+j*47,246,'V'+i,'qv'+i,j?-2:2),F(292,134+j*47,240,'Q'+i,'qq'+i,j?-3:3)])]},
  pq:{ title:'Grid', sub:'P(Q)P(PF)', back:'gridsetup', tabs:TABS.pq, tn:[0,6], el:()=>[F(30,78,164,'Fixed Q','fixQ',1),F(202,78,206,'R.T(3Tau)','qpT',2,{sm:1}),C(420,78,'qp','Q(P)',3),
    ...[1,2,3,4].flatMap((i,j)=>[F(30,132+j*47,226,'P'+i,'a'+i,j?-4:4),F(272,132+j*47,226,'Q'+i,'b'+i,j?-5:5)])]},
  ppf:{ title:'Grid', sub:'P(Q)P(PF)', back:'gridsetup', approx:1, tabs:TABS.pq, el:()=>[F(30,78,226,'Lock-in/Pn','lockin',1),F(272,78,226,'Lock-out/Pn','lockout',2),
    ...[1,2,3,4].flatMap((i,j)=>[F(30,132+j*47,226,'P'+i,'pp'+i,j?-3:3),F(272,132+j*47,226,'PF'+i,'pf'+i,j?-4:4)])]},
  lvrt:{ title:'Grid', sub:'LVRT', back:'gridsetup', el:()=>[C(20,82,'lvrt','LVRT',1),C(194,82,'hvrt','HVRT',2),C(356,82,'zero','Zero I enable',3),
    ...['HV3','HV2','HV1','LV1','LV2'].flatMap((s,j)=>[F(20,130+j*44,240,s,'r'+(j+1),j<3?(j?-4:4):j==3?6:-6),F(276,130+j*44,240,s+'_T','s'+(j+1),j?-5:5)])]},
  battery:{ title:'Battery Setup', back:'setting', el:()=>[I(142,138,'type','Battery\nType','battype',1),I(282,138,'plug','Battery\nCharge','charge',2),I(422,138,'power','Shut\nDown','shutdown',3)]},
  battype:{ title:'Battery', sub:'Type', back:'battery', tabs:TABS.bt, tn:[0,7], el:()=>[{k:'p',x:58,y:76,w:204,h:132},R(64,100,'batt','No Battery',1),R(64,140,'batt','Lithium',2),R(64,180,'batt','Use Batt V',3),
    C(302,100,'offbat','Off INV off battery',4),C(302,142,'parbat','Parallel bat1&bat2',5),C(302,184,'force','Gen Force',6)]},
  batparam:{ title:'Battery', sub:'Type', back:'battery', approx:1, tabs:TABS.bt, el:()=>[G(40,110,480,'Battery Capacity','cap',1),G(40,178,480,'Max A Charge','maxCh',2),G(40,246,480,'Max A Discharge','maxDis',3)]},
  charge:{ title:'Battery', sub:'Charge', back:'battery', tabs:TABS.bc, tn:[0,10], el:()=>[
    T(18,72,'Gen Start'),T(142,72,'Stop'),F(14,112,112,'','genStart',1),F(140,112,96,'','genStop',2),F(14,152,112,'','genA',3),
    T(14,194,'Grid start'),T(142,194,'Stop'),F(14,230,112,'','gridStart',4),F(140,230,96,'','gridStop',-4),F(14,270,112,'','gridA',5),
    B(246,102,300,'genCharge','Gen Charge',6,{r:1}),B(246,150,300,'genSignal','Gen Signal',7,{r:1}),B(246,200,300,'gridCharge','Grid Charge',8,{r:1}),B(246,240,300,'gridSS','Enable Grid Start &Stop Value',9,{r:1,sm:1,h:36}),B(246,278,300,'cutoff','Cut off Grid @SOC>Stop',-9,{r:1,sm:1,h:36})]},
  chparam:{ title:'Battery', sub:'Charge', back:'battery', approx:1, tabs:TABS.bc, el:()=>[G(40,130,480,'Gen Max Run Time','runMax',1),G(40,206,480,'Gen Down Time','down',2)]},
  shutdown:{ title:'Battery', sub:'Shut Down', back:'battery', el:()=>[G(38,96,226,'Lithium Mode','lith',1,{pad:2}),G(286,96,226,'Shut Down','shut',2),G(38,172,226,'Low Battery','low',3),G(286,172,226,'Restart','restart',4),
    T(48,262,'this will totally discharge battery,',{w:600,z:19,cl:'warn',n:5}),T(48,290,"and have risk let battery cann't recover!!!",{w:600,z:19,cl:'warn'})]},
  system:{ title:'System Mode', back:'setting', el:()=>[I(156,160,'info','System\nLimited','limited',1),I(284,160,'tou','System\nTOU','tou',2),I(406,160,'grid4','System\nMode','sysmode',3)]},
  limited:{ title:'System', sub:'Limited', back:'system', el:()=>[{k:'p',x:14,y:70,w:296,h:148},{k:'p',x:14,y:232,w:236,h:90},
    R(18,90,'mode','Selling First',1),R(18,128,'mode','Zero Export To Load',2),R(18,166,'mode','Zero Export To CT',3),C(46,202,'solarSell','Solar Sell',4),
    R(26,256,'prio','Batt First',5),R(26,298,'prio','Load First',6),
    F(318,84,220,'Zero Export Power','zeroW',7,{h:54,col:1}),F(318,142,220,'Max Solar Power','maxPV',8,{h:54,col:1}),F(318,200,220,'Max Sell Power','maxSell',9,{h:54,col:1}),
    {k:'p',x:266,y:236,w:274,h:88},C(276,262,'shave','Grid Peak Shaving',10),F(400,302,138,'','shaveW',11,{h:32,nb:1})]},
  tou:{ title:'System', sub:'TOU', back:'system', el:S=>[C(12,70,'useTimer','Use Timer',1),
    ...[['Time',52,2],['Power',152,3],['Batt',246,4],['Gen',332,5],['Grid',412,6],['Gen',474,7],['Sell',534,8]].map(([s,x,n])=>T(x,103,s,{m:1,n,z:16})),
    ...S.tou.flatMap((r,i)=>{const y=132+i*36.4,p=`tou.${i}.`;return [F(8,y,84,'',p+'t',0,{h:32,ctr:1}),F(98,y,108,'',p+'p',0,{h:32,ctr:1}),F(212,y,72,'',p+'b',0,{h:32,ctr:1}),F(290,y,82,'',p+'g',0,{h:32,ctr:1}),C(398,y,p+'grid',''),C(460,y,p+'gen',''),C(520,y,p+'sell','')]})]},
  sysmode:{ title:'System', sub:'Mode', back:'system', el:()=>[...['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].flatMap((d,i)=>[T(74+i*61,92,d,{m:1,n:i?-1:1,z:16}),C(60+i*61,118,'days.'+i,'',-1)]),
    C(58,168,'soft','Soft export control set',2),F(56,204,310,'P','softP',3),C(58,244,'hard','Hard export control set',4),F(56,280,310,'P','hardP',-3)]},
  gen:{ title:'Gen & Aux Load', back:'setting', el:()=>[R(12,114,'genPort','Generator Input',1,{bar:240}),R(12,164,'genPort','SmartLoad Output',2,{bar:240}),R(12,212,'genPort','ON-Grid Inverter',3,{bar:240}),
    {k:'p',x:276,y:62,w:272,h:262},C(286,86,'genShave','Gen Peak Shaving',4),C(286,128,'genOnGrid','GEN connect to Grid input',5),T(290,166,'Rated Power',{n:6}),F(410,192,134,'','genW',-6,{h:32,nb:1}),
    C(286,230,'acGrid','AC Couple On Grid Side',7,{o:1}),C(286,270,'acLoad','AC Couple On Load Side',8,{o:1})]},
  quick:{ title:'Quick Control', back:'setting', el:()=>[B(80,138,392,'force','Force Generator',1),B(80,190,392,'beepOver','Beeper Override',2),B(80,240,392,'sleep','LCD Auto Sleep Mode (5 mins)',3)]},
  fault:{ title:'Info & Fault Code', back:'setting', el:S=>[{k:'p',x:6,y:54,w:232,h:94},{k:'p',x:242,y:54,w:170,h:94},{k:'p',x:418,y:54,w:132,h:94},
    T(12,72,'ID: ••••••••••',{n:1,z:16}),T(12,100,'COMM:0002-200C-C03D',{n:-1,z:15}),T(12,130,'MCU:3501-1053-0F11',{n:-1,z:15}),T(248,72,'ARC:0000',{n:2,z:16}),T(248,102,'Grid Standard: '+S.gstd,{n:-2,z:16}),T(424,72,'BMS1: 6107',{n:3,z:16}),T(424,102,'BMS2:',{n:-3,z:16}),
    {k:'bar',x:6,y:168,w:546,h:32},T(78,168,'Fault Code',{z:19,cl:'wh',n:4}),T(386,168,'Occurred',{z:19,cl:'wh',n:5}),
    ...S.faults.slice(0,6).flatMap((f,i)=>[T(8,198+i*25,f[0],{n:-4,z:16}),T(78,198+i*25,f[1],{n:-4,z:16}),T(386,198+i*25,'2026-'+f[2],{n:-5,z:16})])]},
  net:{ title:'Network', back:'setting', el:()=>[F(60,112,436,'','dhcp',1,{h:46,sel:1}),F(60,180,436,'IP Address','ip',2,{h:42}),F(60,228,436,'Subnet Mask','mask',3,{h:42}),F(60,274,436,'Gateway','gw',4,{h:42})]},
  smart:{ title:'Smart Link', back:'setting', approx:1, el:()=>[T(280,160,'ناقصة: دليل الجهاز لا يشرحها',{m:1,z:20}),T(280,196,'فلا نخمّن وظيفتها',{m:1,z:18})]},
  advance:{ title:'Advance', back:'setting', el:()=>[I(106,164,'inv','Multi-\nInverter','multi',1),I(216,164,'peak','P-Shave','pshave',2),I(334,164,'fan','Wind\nTurbine','wind',3),I(448,164,'ctc','CT\nCheck','ct',4)]},
  multi:{ title:'Advance', sub:'Multi-Inverter', back:'advance', el:S=>[C(62,92,'parallel','Parallel',1),F(292,88,222,'Baud Rate','baud',2,{h:46}),
    {k:'slave',x:38,y:148,w:478,n:3},{k:'hr',x:10,y:188},C(62,216,'exmeter','Ex_Meter for CT',4),{k:'meter',x:52,y:272,w:236,n:5},C(304,254,'meter2','Grid Tie Meter2',6),C(304,298,'mppt','MPPT_Scan',7)]},
  pshave:{ title:'Advance', sub:'P-Shave', back:'advance', el:()=>[{k:'p',x:16,y:66,w:222,h:78},{k:'p',x:270,y:62,w:276,h:84},
    C(28,86,'arc','Solar Arc Fault ON',1),C(42,122,'arcClr','Clear Arc_Fault',2),C(22,166,'self','System Selfcheck',3),C(22,204,'drm','DRM',4),C(22,242,'nbond','Neutral to earth bonding',5),C(22,280,'asym','Asymmetric phase feeding',6),C(22,319,'cei','CEI Report',7),
    C(202,319,'island','Island Enable',8),T(280,78,'UPS delay',{n:9}),R(284,115,'ups','0ms\nSwitch',-9,{v:'0ms'}),R(414,115,'ups','normal',-9),F(270,196,276,'CT Ratio','ct',10),C(336,242,'varcomp','Grid Var Comp',11),C(336,284,'fiber','fiber for parallel',12)]},
  wind:{ title:'Advance', sub:'Wind Turbine', back:'advance', tabs:TABS.wd, tn:[0,2], el:()=>[...Array(10).keys()].map(i=>C(i<5?20:290,100+(i%5)*42,'wind.'+i,`DC${i+1} for Wind Turbine`,i?-1:1))},
  windvi:{ title:'Advance', sub:'Wind Turbine', back:'advance', approx:1, tabs:TABS.wd, el:()=>[{k:'curve',x:60,y:70,w:440,h:220}]},
  ct:{ title:'Advance', sub:'CT Check', back:'advance', el:S=>[C(34,72,'ctcheck','CT Check',1),{k:'btn',x:380,y:72,w:130,s:'Start',act:'ct',n:2},T(186,152,'CT Phase',{m:1,n:3}),T(306,152,'Polarity',{m:1,n:4}),T(464,142,'Check\nResult Information',{m:1,n:5}),
    ...['A','B','C'].flatMap((p,i)=>[T(20,194+i*58,p+' Phase -'),F(114,192+i*58,136,'','ctph.'+i,-3,{ctr:1,cyc:['A','B','C'],h:44}),F(284,192+i*58,44,'','ctpol.'+i,-4,{ctr:1,cyc:['+','-'],h:40}),S.ctdone?T(464,192+i*58,'OK',{m:1,c:1}):T(464,192+i*58,'')])]}
};

;
// كيف بيوزّع الجهاز الطاقة حسب إعداداتو. كلو بالـ kW. البطارية: موجب تفريغ، سالب شحن
// c = اللوحة: {pv, load, grid, gen} | S = إعدادات الجهاز | f = الحالة (soc, full, out...)
const BAT_KWH=100, MOTOR=80, LOSS=.15;
function curRow(S){
  const t=S.clock, day=new Date(+S.date.slice(0,4),+S.date.slice(5,7)-1,+S.date.slice(8)).getDay();
  if(!S.useTimer||!S.days[(day+6)%7])return null;
  let r=S.tou[5];for(const x of S.tou)if(x.t<=t)r=x;return r;
}
function energy(S,c,f){
  const has=S.batt!='No Battery', u=f.u||500, kw=a=>a*u/1000, row=curRow(S), L=c.load+LOSS;
  if(f.soc>=100)f.full=true;else if(f.soc<96)f.full=false;
  const pvA=Math.min(c.pv,S.maxPV/1000), ch=has&&!f.full?kw(S.maxCh):0, dm=has?kw(S.maxDis):0;
  const o={pv:0,load:c.load,bat:0,grid:0,gen:0,gridOn:c.grid,code:'',alarm:false,note:''};
  let b=0,d=0,x=0,pvL=0,note=[];
  if(c.grid){
    f.out='';
    const floor=Math.max(S.low,row?row.b:0), above=f.soc>floor+(f.dis?0:.6);
    if(S.prio=='Batt First'){b=Math.min(pvA,ch);pvL=Math.min(pvA-b,L)}else{pvL=Math.min(pvA,L);b=Math.min(pvA-pvL,ch)}
    const need=L-pvL; if(b<.01&&above)d=Math.min(need,dm);
    if(S.gridCharge&&(!row||row.grid)&&f.soc<(row?row.b:100)&&d<.01)x=Math.max(0,Math.min(kw(S.gridA),ch)-b);
    let g=need-d+x;const lim=S.shaveW/1000;
    if(S.shave&&g>lim){let v=Math.min(g-lim,x);x-=v;g-=v;v=Math.min(g-lim,b);b-=v;pvL+=v;g-=v;if(above&&b<.01){v=Math.min(g-lim,dm-d);d+=v;g-=v}
      note.push(g>lim+.1?`السحب فوق حدّ ${lim} kW، لأن الشمس والبطارية لم تكفيا`:`السحب محدود عند ${lim} kW`)}
    const extra=pvA-pvL-b, may=S.mode=='Selling First'||S.solarSell||(row&&row.sell), sell=may?Math.min(extra,S.maxSell/1000):0;
    if(!may&&g<S.zeroW/1000){const z=Math.min(S.zeroW/1000-g,pvL);pvL-=z;g+=z}
    o.pv=pvL+b+sell;o.grid=sell>.01?-sell:g;
    if(sell>.01)note.push(`يبيع ${sell.toFixed(1)} kW لكهرباء الدولة`);else if(extra>.5)note.push('هناك شمس فائضة، والجهاز يخفّضها لأن التصدير ممنوع');
    if(x>.01)note.push(`البطارية تشحن ${x.toFixed(1)} kW من كهرباء الدولة`);
    if(b>.01&&g>1&&S.prio=='Batt First')note.push('الشمس تذهب إلى البطارية أولاً، وكهرباء الدولة تغذّي البيت');
    if(c.gen)note.push('المولّد يعمل لكنه غير متّصل، لأن كهرباء الدولة موجودة');
  }else{
    const wired=S.genPort=='Generator Input'&&!S.genOnGrid, run=c.gen&&wired;
    if(c.gen&&!wired)note.push('المولّد يعمل، لكن مدخل الـ GEN غير مضبوط لمولّد');
    if(has&&!f.out&&f.soc<=S.shut+.01){f.out=S.shut<1?'F56':'shut'}
    if(f.out&&f.soc>=(f.out=='F56'?Math.max(5,S.restart):Math.max(S.restart,S.shut+1)))f.out='';
    const cap=run?(S.genShave?Math.min(MOTOR,S.genW/1000):MOTOR):0;
    pvL=f.out&&!run?0:Math.min(pvA,L);const need=(f.out&&!run?0:L)-pvL;
    let g=Math.min(need,cap);if(!f.out)d=Math.min(need-g,f.soc>S.shut?dm:0);
    b=Math.min(pvA-pvL,ch);
    if(run&&S.genCharge&&(!row||row.gen)&&f.soc<S.genStop&&d<.01)x=Math.max(0,Math.min(kw(S.genA),ch-b,cap-g));
    const short=need-g-d, max=Math.min(pvA,L)+cap+(f.out?0:dm);
    if(f.out&&!run){o.load=0;o.alarm=true;if(f.out=='F56'){o.code='F56';note.push('فرغت البطارية تماماً وانطفأ البيت. لا توجد حماية Shut Down')}else note.push(`وصلت البطارية إلى Shut Down (${S.shut}%). البيت مطفأ حتى تعود إلى ${S.restart}%`)}
    else if(short>.05){o.load=0;o.alarm=true;pvL=0;d=0;g=0;b=Math.min(pvA,ch);note.push(has?`البيت يطلب ${c.load.toFixed(0)} kW، وأقصى ما يعطيه النظام ${(max-LOSS).toFixed(0)}. انقطعت الكهرباء، خفّف السحب`:'لا بطارية ولا كهرباء دولة، والشمس وحدها لم تكفِ')}
    o.pv=pvL+b;o.gen=run?g+x:0;
    if(run&&!note.length)note.push(g+x<.01?'المولّد يعمل بلا حمل، لأن الشمس كافية':x>.01?`المولّد يغذّي البيت ويشحن ${x.toFixed(1)} kW`:S.genCharge&&(!row||row.gen)?'المولّد يغذّي البيت':'المولّد يغذّي البيت فقط، والشحن منه غير مسموح');
    if(!o.alarm&&has&&d>.01&&f.soc<=S.low)note.push('البطارية منخفضة، والصافرة تُطلق إنذاراً');
  }
  o.bat=d-b-x;f.dis=d>.01;
  if(!note.length)note.push(d>1?(pvL>1?'الشمس والبطارية تغذّيان البيت':'البطارية وحدها تغذّي البيت'):b>.5?'الشمس تغذّي البيت وتشحن البطارية':c.grid&&o.grid>1?'كهرباء الدولة تغذّي البيت':'الشمس تغذّي البيت');
  o.note=note.join('. ');
  return o;
}

;
// كل درس: n = شرح الأرقام، tap = [رقم الخانة، السؤال، 0 إذا ما بينفع للمراجعة]
const LESSONS = [{id:"main",name:"الشاشة الرئيسية",
 n:[["التاريخ والساعة","وقت الجهاز. جدول TOU كلّه يعمل وفقه، فإذا أخطأ الوقت أخطأ الجدول."],
  ["زر الإعدادات","يُدخلك إلى Setting، ومنها إلى كل الصفحات."],
  ["PV","قدرة الألواح الآن، وهي موجبة دائماً. الدائرة من 0 إلى 125 kW، وتتلوّن بقدر القدرة."],
  ["Grid","الشبكة. الموجب يعني أنك تسحب منها، والسالب يعني أنك تصدّر. تظهر X حمراء على الخط حين تكون الشبكة غير موصولة. الضغط يفتح التفاصيل."],
  ["Inverter","ON يعني أنه يعمل جيداً. إذا وُجد عطل، يظهر مكانها كود العطل."],
  ["Battery","قدرة البطارية. الموجب يعني أنها تفرّغ، والسالب يعني أنها تشحن. والنقطة على الخط تتحرّك في الاتجاه نفسه."],
  ["Generator","القدرة الداخلة من المولّد."],
  ["Load","سحب الزبون الآن."],
  ["أيقونة i","موجودة على الشاشة، لكن الدليل لا يشرحها، فلا نخمّن."],
  ["النسبتان","نسبة شحن البطارية. الأرجح أن إحداهما لـ BAT1 والأخرى لـ BAT2. الدليل لا يشرحهما."]],
 tap:[[5,"انطفأ النظام عند الزبون. أين يظهر كود العطل على الواجهة؟"],
  [4,"أين ترى كم يسحب الزبون من كهرباء الدولة؟"],
  [6,"أين تعرف إن كانت البطارية تشحن أم تفرّغ؟"],
  [8,"أين ترى كم يستهلك البيت الآن؟"],
  [3,"الشمس قويّة. أين ترى كم تعطي الألواح؟"],
  [7,"شغّلت المولّد. أين تتأكّد أنه يعطي؟"],
  [10,"أين تعرف كم بقي في البطارية؟"],
  [2,"تريد تغيير إعداد. من أين تدخل؟"],
  [1,"أين تتأكّد أن وقت الجهاز صحيح؟"]]},
{id:"batread",name:"قراءة البطارية",
 n:[["الحالة","Charging شحن، وDischarging تفريغ، وStand by متوقّفة."],
  ["SOC","نسبة الشحن."],
  ["U","فولت البطارية. هذا الجهاز High Voltage، من 160 إلى 1000 فولت."],
  ["I","الأمبير. السالب شحن."],
  ["Power","القدرة: الفولت مضروباً في الأمبير."],
  ["Temp","حرارة البطارية."],
  ["Li-BMS","يفتح قراءات البطارية نفسها. إذا كانت كلها أصفاراً، فلا يوجد تواصل مع الـ BMS."]],
 tap:[[2,"أين تُكتب نسبة الشحن؟"],
  [3,"تريد مقارنة فولت البطارية بقراءة الأفوميتر. أين؟"],
  [4,"أين ترى كم أمبير يمرّ في كابل البطارية؟"],
  [6,"تخشى أن تكون البطارية ساخنة. أين ترى ذلك؟"],
  [7,"أين تتأكّد من وجود تواصل مع الـ BMS؟"],
  [1,"أين يُكتب إن كانت تشحن أم متوقّفة؟"],
  [5,"أين القدرة بالواط؟"]]},
{id:"grid",name:"قراءة الشبكة",
 n:[["Fre","تردد الشبكة. الصفر يعني أن الشبكة مقطوعة أو غير موصولة."],
  ["Power","القدرة الكاملة من الشبكة أو إليها."],
  ["CT","قراءة الـ CT أو الـ Meter الموجود خارج الجهاز."],
  ["LD","قراءة الحسّاسات الموجودة داخل الجهاز."],
  ["BUY","ما اشتراه الزبون من الشبكة: اليوم والمجموع."],
  ["SELL","ما صُدِّر إلى الشبكة."],
  ["L1 / L2 / L3","فولت وأمبير كل فاز."],
  ["الرسم البياني","يفتح رسم اليوم والشهر والسنة."]],
 tap:[[5,"أين ترى كم اشترى من كهرباء الدولة اليوم؟"],
  [6,"قالت شركة الكهرباء إنه يصدّر. أين تتأكّد؟"],
  [7,"تشكّ في أن فازاً مقطوع. أين ترى ذلك؟"],
  [1,"المولّد على مدخل الشبكة وسرعته غير ثابتة. أيّ رقم تراقب؟"],
  [3,"ركّبت CT خارج الجهاز. أين ترى قراءته؟"],
  [4,"أين قراءة الحسّاس الموجود داخل الجهاز؟"],
  [8,"تريد رسم السحب خلال الشهر. أين تضغط؟"],
  [2,"أين مجموع السحب من كهرباء الدولة الآن بالواط؟"]]},
{id:"setting",name:"قائمة Setting",
 n:[["Basic Setup","الساعة واللغة والشاشة والـ Reset."],
  ["Grid Setup","معيار الشبكة وحدود الفولت والتردد."],
  ["Battery Setup","نوع البطارية وشحنها وحماية التفريغ."],
  ["Quick Control","3 أزرار سريعة."],
  ["Fault Code","الأعطال وتواريخها."],
  ["Aux Load","ما الموصول على مدخل الـ GEN."],
  ["System Mode","البيع والأولوية وجدول الأوقات."],
  ["Smart Link","دليل الجهاز لا يشرحها، فلا نخمّن."],
  ["Net","عنوان الشبكة (IP)."],
  ["Advance","ربط أكثر من جهاز، والـ CT، وإعدادات خاصة."]],
 tap:[[5,"انطفأ النظام أمس ليلاً. أين ترى السبب؟"],
  [3,"البطارية تفرغ تماماً. أين تدخل؟"],
  [7,"يريد الزبون إيقاف التصدير إلى الشبكة. أين تدخل؟"],
  [6,"ركّبت مولّداً على مدخل الـ GEN. أين تعرّفه؟"],
  [1,"ساعة الجهاز خاطئة. أين تدخل؟"],
  [2,"الجهاز يفصل كلما انخفض الفولت. أين الحدود؟"],
  [10,"تريد ربط جهازين معاً. أين تدخل؟"],
  [9,"تريد تغيير عنوان الـ IP. أين تدخل؟"],
  [4,"تريد تجربة المولّد بسرعة، بأقل عدد من الضغطات. أين؟"]]}];

;
// المشاريع: init = شو متغيّر عن وضع المصنع، ck = الفحوصات [الشرط، شو بيصير هيك، الصفحة]
const every=(S,f)=>S.tou.every(f);
const PROJECTS=[];
// حمايات ما لازم تتغيّر بأي مشروع
const GUARD=['gstd','freq','ov10','hv1','hv1t','hv2','hv2t','hv3','lv1','lv1t','lv2','lv2t','lv3','hf1','hf1t','hf2','hf2t','hf3','lf1','lf1t','lf2','lf2t','lf3','nbond','self'];

;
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
const setv=(k,v)=>{if(window.NOSAVE)return noSave();if(V.S.lock&&k!='lock')return toast('التعديل مقفل. تفتحه من صفحة Reset');put(V.S,k,v);V.live&&V.flow();draw();V.changed&&V.changed()};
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
  if(t.closest('[data-ro]'))return toast('هذه قراءة فقط');
  if(t.closest('[data-act]')){V.S.ctdone=true;V.S.ctcheck=true;return draw()}
  const f=t.closest('[data-k]');if(!f)return;const k=f.dataset.k,ty=f.dataset.t;
  if(k=='_reset')return keypad('كلمة سر Factory Reset','',v=>{if(v!='9999')return'كلمة السر خاطئة';if(window.NOSAVE)return void noSave();const fl=V.S.flow,fa=V.S.faults;V.S=clone(FACTORY);V.S.flow=fl;V.S.faults=fa;V.live&&V.flow();draw();V.changed&&V.changed();toast('عاد إلى إعدادات المصنع')});
  if(k=='_lock')return keypad('كلمة سر القفل','',v=>{if(v!='7777')return'كلمة السر خاطئة';if(window.NOSAVE)return void noSave();V.S.lock=!V.S.lock;draw();V.changed&&V.changed();toast(V.S.lock?'قُفل التعديل':'فُتح القفل')});
  if(ty=='c')return setv(k,!get(V.S,k));if(ty=='r')return setv(k,f.dataset.v);
  if(ty=='cyc'){const c=f.dataset.c.split(',');return setv(k,c[(c.indexOf(get(V.S,k))+1)%c.length])}
  if(CYCLE[k]){const c=CYCLE[k];return setv(k,c[(c.indexOf(get(V.S,k))+1)%c.length])}
  if(V.S.lock)return toast('التعديل مقفل. تفتحه من صفحة Reset');
  if(k=='date')return toast('التاريخ مضبوط');
  if(k=='clock'||/\.t$/.test(k))return keypad('الوقت: 4 أرقام، ساعة ودقيقة',get(V.S,k).replace(':',''),v=>{if(!/^([01]\d|2[0-3])[0-5]\d$/.test(v))return'اكتب 4 أرقام، مثل 1420';setv(k,v.slice(0,2)+':'+v.slice(2))});
  if(['ip','mask','gw'].includes(k))return keypad(k=='ip'?'IP Address':k=='mask'?'Subnet Mask':'Gateway',get(V.S,k),v=>{if(!/^(\d{1,3}\.){3}\d{1,3}$/.test(v)||v.split('.').some(x=>x>255))return'العنوان غير مضبوط';setv(k,v)},1);
  const l=/^tou\..\.p$/.test(k)?[0,137500,'W']:/^tou/.test(k)?[0,100,'%']:LIM[k];if(!l)return;
  keypad(`من ${l[0]} إلى ${l[1]}${l[2]}`,String(get(V.S,k)),v=>{const x=+v;if(v===''||isNaN(x)||x<l[0]||x>l[1])return`يجب أن يكون بين ${l[0]} و ${l[1]}`;setv(k,+x.toFixed(l[3]||0))},1);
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
  p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="لوحة الأرقام"><div class="top"><h2>${ar(title)}</h2><button class="x" data-c="x" aria-label="إغلاق">×</button></div><div class="disp"></div><p class="why" id="kerr" hidden></p><div class="pad">${[1,2,3,4,5,6,7,8,9,dot?'.':'',0,'⌫'].map(x=>x===''?'<span></span>':`<button data-c="${x}">${x}</button>`).join('')}</div><div class="row"><button class="btn go" data-c="ok">OK</button></div></div></div>`;
  show();p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(e.target.classList.contains('sheet')||c=='x'){p.innerHTML='';return}if(!c)return;
    if(c=='ok'){const r=ok(v||first);if(r){const k=$('#kerr');k.hidden=false;k.innerHTML=ar(r);v='';first='';show()}else p.innerHTML='';return}
    if(c=='⌫'){v=v?v.slice(0,-1):String(first).slice(0,-1);first=''}else if(v.length<15)v+=c;show()}}

/* ---------- لوحة التحكّم: شمس، بيت، دولة، موتور ---------- */
const KN={pv:['الشمس',137],load:['سحب البيت',125]};
const panel=()=>`<section class="pan" aria-label="لوحة التحكّم">${Object.entries(KN).map(([k,[t,m]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="0" aria-valuemax="${m}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}
  <div class="kb"><button class="tg" data-sw="grid"><i></i><b></b></button><span>الشبكة</span></div><div class="kb"><button class="tg" data-sw="gen"><i></i><b></b></button><span>المولّد</span></div><p id="nt_"></p></section>`;
function power(){
  const S=V.S,f=S.flow;f.ctl??={pv:f.pv,load:f.load,grid:f.gridOn,gen:f.gen>0};const c=f.ctl;V.live=true;V.force=S.force;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const q=c[k]/KN[k][1];e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=Math.round(c[k])+' kW';e.setAttribute('aria-valuenow',Math.round(c[k]))}
    for(const k of['grid','gen']){const e=$(`[data-sw=${k}]`);e.classList.toggle('on',c[k]);e.setAttribute('aria-pressed',c[k]);e.querySelector('b').textContent=k=='grid'?(c[k]?'موجودة':'مقطوعة'):(c[k]?'يعمل':'متوقّف')}};
  const sig=o=>[o.pv,o.load,o.bat,o.grid,o.gen].map(v=>v.toFixed(2)).join()+Math.round(f.soc)+o.gridOn+o.code+o.alarm;
  V.flow=(dt=0)=>{const S=V.S;
    if(S.force!==V.force){c.gen=S.force;V.auto=false;V.force=S.force}
    if(!c.grid&&S.genSignal&&S.genPort=='Generator Input'&&!S.genOnGrid&&S.batt!='No Battery'){const r=curRow(S),stop=Math.min(S.genStop,r?r.g-1:100);if(f.soc>S.genStart)V.noAuto=false;if(!c.gen&&!V.noAuto&&f.soc<=S.genStart){c.gen=true;V.auto=true}else if(c.gen&&V.auto&&f.soc>=stop){c.gen=false;V.auto=false}}
    else if(V.auto&&c.gen){c.gen=false;V.auto=false}
    const o=energy(S,c,f);
    if(o.code&&f.code!=o.code)S.faults.unshift([o.code,'BAT1_VoltLow_Fault',S.date.slice(5)+' '+S.clock]);
    if(dt&&S.batt!='No Battery')f.soc=Math.max(0,Math.min(100,f.soc-o.bat*dt/BAT_KWH*100));
    Object.assign(f,o);const lim=V.lim&&f.grid>V.lim?`انتبه: السحب ${f.grid.toFixed(1)} kW، والاشتراك يحمل ${V.lim}. سيفصل القاطع. `:'';
    const n=$('#nt_');if(n){const h=ar(lim+(V.auto&&c.gen?`شغّل الجهاز المولّد تلقائياً عند ${S.genStart}%. `:'')+o.note);if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lim||o.alarm))}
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
const noSave=()=>{setTimeout(()=>{const p=$('#pop'),k=window.GATE?.inapp;p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="لم يُحفظ"><h2>لم يُحفظ التعديل</h2><p>${ar(k?'يمكنك مشاهدة كل شيء في الجهاز. الحفظ يحتاج إلى مفتاح.':'يمكنك مشاهدة كل شيء في الجهاز. لتحفظ وتبرمج، يجب أن تكون مشتركاً في النسخة الكاملة.')}</p><div class="row"><button class="btn go" data-c="buy">${k?'لديّ مفتاح':'أريد النسخة الكاملة'}</button><button class="btn" data-c="x">تابع المشاهدة</button></div></div></div>`;p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(c=='buy')return go(pay,'save');if(c=='x'||e.target.classList.contains('sheet'))p.innerHTML=''}},0)};
function pay(why){home();GATE.lock(why||(nDone()==LESSONS.length?'end':'lesson'))}
const GROUPS=[['الواجهة',['main','batread','grid','setting']],['Basic Setup',['basic','time','lang','display','reset']],['Grid Setup',['gridsetup','gtype','connect','reconnect','ip','ipf','fw','fwu','vw','vq','pq','ppf','lvrt']],['Battery Setup',['battery','battype','batparam','charge','chparam','shutdown']],['System Mode',['system','limited','tou','sysmode']],['المولّد والأعطال والشبكة',['gen','quick','fault','net']],['Advance',['advance','multi','pshave','wind','ct']]];
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);V.S=clone(FACTORY);V.scr='main';
  app.innerHTML=`${window.GATE?'<a class="bk2" href="../../app/#tools">› التطبيق</a>':''}<h1 id="ttl" style="margin:8px 0 10px">${ar('محاكي Deye 125 kW')}</h1>${DM?'<p class="tag" style="margin:0 0 4px">'+GATE.tag+'</p>':''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>اسمك<input class="tx" id="nm" autocomplete="name"></label><label>رقم الواتساب (اختياري)<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">ابدأ التعلّم</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?'تابع: '+ar(LESSONS[nx].name):DM?'افتح النسخة الكاملة':p<5?'تابع المشاريع':'اعرض نتيجتك'}</button></div><div class="row"><button class="btn" id="rep">نتيجتي</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:LESSONS.length)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>الصفحات</b><span>${d} / ${DM?DM.total:LESSONS.length}</span></summary><div class="in">${GROUPS.map(([t,ids])=>{const n=ids.filter(x=>D.done[x]).length;return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${n} / ${ids.length}</span></summary>${ids.map(id=>{const i=LESSONS.findIndex(l=>l.id==id),l=LESSONS[i];return i<0?lockLi(DM.more[id]):`<button class="li ${D.done[id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`}).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>المشاريع</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-p="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):'<p class="dim">تُفتح عندما تُنهي كل الصفحات.</p>'}</details>
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة Deye. أرقام المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية. وهناك 8 صفحات شكلها تقريبي من دليل الجهاز.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
  mount();power();
  const st=()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أولاً')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);D.t0=Date.now();save();go(learn,0)};
  $('#start')?.addEventListener('click',st);
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-p]',b=>go(project,+b.dataset.p));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الصفحات مفتوحة':'أغلق وضع المدرّب')}});
}
function learn(i){
  const l=LESSONS[i],N=l.n.length;V.S=clone(FACTORY);V.scr=l.id;V.nums=true;
  app.innerHTML=top_(l.name,`${i+1} / ${LESSONS.length}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">السابق</button><button class="btn" id="nt">التالي</button></div><div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="tryit">جرّبها بنفسك</button></div>`;
  mount();back();
  V.pick=n=>{V.sel=n;draw();const x=l.n[n-1];$('#exp').innerHTML=`<i>${n}</i><div><b>${ar(x[0])}</b><small>${n} من ${N}</small><p>${ar(x[1])}</p></div>`;$('#pv').disabled=n==1;$('#nt').disabled=n==N};
  V.pick(1);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=e=>{V.nums=!V.nums;V.scr=l.id;e.target.textContent=V.nums?'جرّبها بنفسك':'أعِد الأرقام';$('#pv').disabled=$('#nt').disabled=!V.nums;if(V.nums)V.pick(V.sel);else draw()};
  $('#quiz').onclick=()=>go(quiz,i);
}
// أسئلة الصفحة + مراجعة: بيبلّش من الواجهة وبيفتّش عن خانة من صفحة قديمة
const REVIEW=LESSONS.map(l=>l.id=='main'?[]:l.tap.filter(t=>t[2]!==0&&!(SCREENS[l.id].tn||[]).includes(t[0])&&!SCREENS[l.id].el(FACTORY).some(e=>e.n===t[0]&&(e.go||e.k=='chart'))));
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap((o,j)=>REVIEW[j].map(t=>({t,l:o,find:true})));
  const qs=[...shuffle(l.tap.map(t=>({t,l}))),...shuffle(old).slice(0,i<6?1:2)];let k=0,bad=[];
  const next=()=>{V.tap=null;V.find=false;if(k>=qs.length)return end();const it=qs[k],[want,label]=it.t;
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.find?'<span class="tag">مراجعة: ادخل من الواجهة وابحث عن الخانة</span>':''}<p class="q">${ar(label)}</p>`+device()+'<div id="fb"></div>';
    back();scrollTo(0,0);V.S=clone(FACTORY);V.scr=it.find?'main':l.id;V.nums=false;V.find=!!it.find;mount();
    V.tap=(x,y,t)=>{if(it.find&&V.scr=='main')return toast('ادخل إلى الصفحة الصحيحة أولاً');const n=nearest(x,y,t);if(!n)return toast('اضغط على خانة من الشاشة');
      const cur=LESSONS.find(o=>o.id==V.scr);if(!cur)return toast('هذه ليست الصفحة. ابحث في مكان آخر');
      const ok=V.scr==it.l.id&&n===want,x_=cur.n[n-1];V.tap=()=>{};V.find=false;V.sel=n;$('.lcd').insertAdjacentHTML('beforeend',badge(x,y,ok?'✓':'✗'));
      if(!ok){bad.push(label);const E=D.err[it.l.id]??={};E[label]=(E[label]||0)+1;save()}
      $('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(ok?`${x_[0]}: ${x_[1]}`:`ضغطت على ${x_[0]}${it.find?' في صفحة '+cur.name:''}. هذه: ${x_[1]}`)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})}};
  const end=()=>{const ok=!bad.length;D.tries??={};D.tries[l.id]=(D.tries[l.id]||0)+(D.done[l.id]?0:1);if(ok)D.done[l.id]=true;save();
    if(ok){const m=i+1<LESSONS.length;if(!m&&DM)return go(pay);m?go(learn,i+1):go(project,Math.max(0,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)));return toast(m?'كلها صحيحة. هذه الصفحة التالية':'أنهيت كل الصفحات. ابدأ المشاريع')}
    app.innerHTML=top_(l.name)+`<h1 style="margin:24px 0 8px">الأخطاء: ${bad.length}</h1><p>يجب أن تكون كلها صحيحة لتنتقل. راجع الشرح لهذه الأسئلة:</p>${bad.map(b=>`<div class="miss">${ar(b)}</div>`).join('')}<div class="row"><button class="btn go" id="r">ارجع إلى الشرح</button><button class="btn" id="g">أعِد الأسئلة</button></div>`;
    back();$('#r')?.addEventListener('click',()=>go(learn,i));$('#g')?.addEventListener('click',()=>go(quiz,i));scrollTo(0,0)};
  next();
}
const initP=q=>({...clone(FACTORY),...clone(q.init)});
function project(i){
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false};V.S=P.S&&!P.ok?clone(P.S):initP(q);V.scr='main';
  app.innerHTML=top_(q.name,`مشروع ${i+1} / 5`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>المطلوب ومواصفات الجهاز</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">افحص عملي</button><button class="btn" id="re">من الأول</button></div><div id="res" aria-live="polite"></div>`;
  mount();back();V.changed=()=>{P.S=clone(V.S);save()};V.lim=q.lim||0;power();
  $('#re').onclick=()=>{V.S=initP(q);V.scr='main';P.S=null;save();V.auto=false;power();draw();$('#res').innerHTML='';toast('عاد الجهاز كما استلمته')};
  $('#chk').onclick=()=>{const S=V.S,fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!c[0](S)),I=initP(q),g=GUARD.filter(k=>S[k]!==I[k]);if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(g.length)P.guard=(P.guard||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(g.length?1:0);
    if(!bad){P.ok=true;P.S=null;if(pDone()==5&&!D.t1)D.t1=Date.now();save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج بشكل صحيح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع التالي':'اعرض نتيجتك وأرسلها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صحيح ${tot-bad} من ${tot}</h2>${g.length?`<div class="miss"><b>غيّرت حماية يُمنع لمسها.</b> ${ar('زرّ «من الأول» يعيدها.')}</div>`:''}${names?fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[1])}</b><span></span></summary><p class="dim">راجع صفحة: ${ar(LESSONS.find(l=>l.id==c[2]).name)}</p></details>`).join(''):`<p>${ar('ما زالت هناك أخطاء، وسيعاود الزبون الاتصال. ابحث أكثر. بعد 3 محاولات يظهر لك مكانها.')}</p>`}`}
    $('#res').scrollIntoView({block:'start'})};
}
function reportText(){
  const name=id=>(LESSONS.find(l=>l.id==id)||{name:id}).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]),tot=E.reduce((a,b)=>a+b[1],0);
  const L=['نتيجة محاكي Deye 125 kW','الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
  L.push(`الصفحات: ${nDone()} من ${LESSONS.length}`,`المشاريع: ${pDone()} من 5`,`أغلاط الأسئلة: ${tot}`);if(D.coachUsed)L.push('ملاحظة: فُعّل وضع المدرّب');
  if(E.length){L.push('','أكثر الصفحات التي أخطأ فيها:');for(const[id,n,o]of E.slice(0,6)){L.push(`- ${name(id)}: ${n}`);const w=Object.entries(o).sort((a,b)=>b[1]-a[1])[0];L.push('  '+(w[0].length>70?w[0].slice(0,70)+'…':w[0]))}}
  const pr=PROJECTS.filter(p=>D.pr[p.id]?.tries);if(pr.length){L.push('','المشاريع:');for(const p of pr){const x=D.pr[p.id];L.push(`- ${p.name}: ${x.ok?'منجز':'ليس بعد'} بعد ${x.tries} محاولة`);const m=Object.entries(x.miss).sort((a,b)=>b[1]-a[1]);if(m.length)L.push('  أخطأ في: '+[...new Set(m.map(([j])=>name(p.ck[j][2])))].join('، '));if(x.guard)L.push('  لمس حماية ممنوعة')}}
  return L.join('\n')}
function report(){
  const t=reportText(),all=pDone()==5;
  app.innerHTML=top_('نتيجتي')+`<h1>${all?'أنهيت المشاريع الـ5':'ما زلت في الطريق'}</h1><p>${all?'أرسل النتيجة إلى أنور ليرى أين كنت تخطئ.':'يمكنك أن ترسل إلى أنور ما وصلت إليه.'}</p><details class="grp"><summary><b>اعرض التفاصيل</b><span></span></summary><pre id="rt"></pre></details><div class="row"></div><a class="btn go" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(t)}">أرسلها عبر واتساب</a><div class="row"><button class="btn" id="cp">انسخها</button><button class="btn" id="rs">ابدأ من جديد</button></div>`;
  $('#rt').innerHTML=ar(t);back();
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(t);toast('نُسخت')}catch{toast('تعذّر النسخ. حدّد النص وانسخه')}};
  let c=0;$('#rs').onclick=e=>{if(!c++){e.target.textContent='متأكّد؟ سيُمحى كل شيء';return}D={name:'',phone:'',done:{},err:{},pr:{},coach:false,t0:0,t1:0};save();go(home)};
}
if(window.GATE?.name&&!D.name){D.name=GATE.name.slice(0,40);save()}
window.SIMSTAT=()=>({lessons:nDone(),total:LESSONS.length,projects:pDone(),mistakes:Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0),data:{text:reportText()}});
document.fonts?.ready.then(draw);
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
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["over","Overload","over"],["surge","Over current","surge"],["of","Frequency مرتفعة","freq"],["uf","Frequency منخفضة","freq"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["bus","بورد الـ DC: فولت مرتفع","bus"],["buslo","بورد الـ DC: فولت منخفض","bus"],["busst","بورد الـ DC لم يقلع","bus"],["busun","بورد الـ DC غير متوازن","bus"],["dcoc","بورد الـ DC: أمبير مرتفع","bus"],["blow","فرغت البطارية","blow"],["bhigh","فولت البطارية مرتفع","bhigh"],["bms","انقطع كابل BMS","comm"],["pvpol","الألواح مقلوبة + و−","pv"],["iso","عزل الألواح ضعيف","iso"],["leak","تسريب إلى الأرض","iso"],["leak2","قفزة مفاجئة في التسريب","iso"],["arc","شرارة على الألواح","arc"],["can","انفلت كابل الـ Parallel","comm"],["par","انطفأ جهاز Parallel","stop"],["estop","زرّ الطوارئ","stop"],["mode","غيّر الجهاز وضعه","stop"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
