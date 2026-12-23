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
    {k:'h',x:18,y:6,w:40,h:34,msg:'الكتاب ما بيشرح هالأيقونة',s:'Info',n:9,b:[60,14]},{k:'h',x:74,y:6,w:232,h:34,msg:'الوقت بيتغيّر من Basic Setup',s:'Time',n:1,b:[192,22]},{k:'h',x:500,y:2,w:46,h:42,go:'setting',s:'Setting',n:2,b:[496,34]},
    {k:'h',x:22,y:48,w:200,h:128,msg:'هيدي قراءة بس',s:'PV',n:3,b:[34,62]},{k:'h',x:338,y:48,w:202,h:112,go:'grid',s:'Grid',n:4,b:[528,62]},
    {k:'h',x:238,y:156,w:88,h:58,msg:'ON يعني شغّال تمام',s:'Inverter',n:5,b:[240,160]},{k:'h',x:22,y:200,w:200,h:120,go:'batread',s:'Battery',n:6,b:[34,214]},
    {k:'h',x:340,y:164,w:86,h:72,msg:'هيدي قراءة بس',s:'Generator',n:7,b:[366,196]},{k:'h',x:340,y:240,w:200,h:90,msg:'هيدي قراءة بس',s:'Load',n:8,b:[528,214]},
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
  conother:{ title:'Grid', sub:'Connect', back:'gridsetup', approx:1, tabs:TABS.con, el:()=>[T(280,170,'الكتاب ما بيشرح هالصفحة',{m:1,z:20})]},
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
  smart:{ title:'Smart Link', back:'setting', approx:1, el:()=>[T(280,160,'ناقصة: كتاب الجهاز ما بيشرحها',{m:1,z:20}),T(280,196,'فما منخمّن شو شغلتها',{m:1,z:18})]},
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
