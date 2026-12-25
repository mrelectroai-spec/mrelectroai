window.DEMO={"total":28,"pr":["بطارية ليثيوم جديدة","أقل فاتورة كهرباء دولة","كهرباء دولة ضعيفة في القرية","مولّد تلقائي وسخّان","أفسد فنيّ قبلك كل شيء"],"more":{"batt":"قراءة البطارية","bms":"صفحة الـ BMS","basic":"Basic Setting وزر الحفظ","bat1":"نوع البطارية","bat2":"الشحن من المولّد وكهرباء الدولة","bat3":"حماية الليثيوم","bat3b":"فولت بطاريات الأسيد","work1":"System Work Mode","work2":"جدول الأوقات","work4":"أيام الجدول","g1":"Grid Setting","g2":"متى يتّصل بكهرباء الدولة","g3":"متى يفصل كهرباء الدولة","g4":"F(W)","g5":"V(W) وV(Q)","g6":"P(Q) وP(PF)","port1":"مدخل الـ GEN","fn1":"Advanced Function","wind2":"Wind Turbine","par3":"ربط أكثر من جهاز","fn4":"حدود كهرباء الدولة والتوفير","info":"Device Info","codes1":"الأعطال التي تحلّها","codes2":"بقية الأعطال"},"pitch":"","get":[]};window.NOSAVE=1;
// Deye SUN-5K-SG05LP1: شاشات الجهاز على لوحة 560×374. الأماكن والأرقام من كتاب آذار 2026
const FACTORY={
  clock:'09:15',date:'2026-12-24',sync:true,beep:true,dim:true,h24:true,lock:false,unlk:false,
  batt:'Lithium',cap:400,maxCh:40,maxDis:40,act:false,nofl:false,
  genStart:30,genStartV:48,genA:40,genCharge:false,genSignal:false,gridStart:30,gridStartV:48,gridA:40,gridCharge:false,gridSig:false,force:false,
  lith:0,shut:10,low:20,restart:40,shutV:46,lowV:47.5,restartV:52,floatV:53.6,absV:57.6,eqV:57.6,eqD:30,eqH:3,temp:-5,res:25,
  mode:'Zero Export To Load',maxPV:5000,solarSell:true,maxSell:5000,zeroW:20,prio:'BattFirst',shave:true,shaveW:5000,
  useTimer:true,tou:[['01:00',80,1],['05:00',40],['08:00',40],['10:00',80],['15:00',40],['18:00',35]].map(([t,b,g],i)=>({t,p:5000,b,v:[49,50.2,50.9,51.4,47.1,49][i],grid:!!g,gen:false})),days:[true,true,true,true,true,true,false],
  gstd:0,freq:'50HZ',inv:'240V',phase:'Single Phase',
  nramp:60,nlf:48,nhf:51.5,nlv:185,nhv:265,rramp:60,rlf:48.2,rhf:51.3,rlv:187,rhv:263,retime:60,pf:1,
  ov10:260,hv3:265,hv2:265,hv2t:.1,hv1:265,hv1t:.1,lv1:185,lv1t:.1,lv2:185,lv2t:.1,lv3:185,hf3:51.5,hf2:51.5,hf2t:.1,hf1:51.5,hf1t:.1,lf1:48,lf1t:.1,lf2:48,lf2t:.1,lf3:48,
  fw:false,od:40,os:50.2,oe:50.2,osd:0,oed:0,ud:40,us:49.8,ue:49.8,usd:0,ued:0,
  vw:false,wv1:109,wv2:110,wv3:111,wv4:111,wp1:100,wp2:20,wp3:20,wp4:20,vq:false,qli:5,qlo:20,qv1:90,qv2:95.7,qv3:104.3,qv4:112.2,qq1:44,qq2:0,qq3:0,qq4:-60,
  pq:false,ap1:0,ap2:0,ap3:0,ap4:0,aq1:0,aq2:0,aq3:0,aq4:0,ppf:false,fli:50,flo:50,bp1:0,bp2:0,bp3:0,bp4:0,bf1:-2.4,bf2:0,bf3:0,bf4:6,lhvr:false,rhv1:115,rlv1:50,
  port:'Generator Input',genW:5000,slW:500,slOn:100,slOff:95,acGrid:false,acLoad:false,genOnGrid:false,onAlways:false,offNow:false,acF:52,
  arc:false,arcClr:false,self:false,drm:false,island:false,bmsErr:false,delay:0,genShave:false,ct:2000,cei:false,
  w1:false,w2:false,wV:[90,110,130,150,170,190,210,230,250,270,290,310],wA:[0,1.5,3,4.5,6,7.5,9,10.5,12,13.5,15,16.5],
  par:false,role:'Slave',sn:0,ph:'A Phase',exm:false,mp:'',meter:'CHNT-3P',meter2:false,
  ats:false,exL:5000,imL:5000,noise:false,lpm:false,scan:false,
  flow:{pv:2.6,load:1,bat:-1.54,grid:0,gen:0,soc:62,u:51.4,gridOn:true,faults:[['F64 Heatsink_HighTemp_Fault','2026-08-11 15:56'],['F42 AC_V_LowVolt_Fault','2026-08-08 19:46'],['F56 DC_VoltLow_Fault','2026-08-07 02:45']]}
};
const GMODES=['General Standard','UL1741 & IEEE1547','CPUC RULE21','SRD-UL-1741','CEI 0-21','EN50549_CZ','Australia_A','Australia_B','Australia_C','NewZealand','VDE4105','OVE_Directive_R25','EN50549_CZ_PPDS_L16A','NRS097','G98/G99','G98/G99_NI','ESB Networks(Ireland)'];
// [أقل، أعلى، الوحدة، منازل]
const LIM={cap:[0,2000,'Ah'],maxCh:[0,120,'A'],maxDis:[0,120,'A'],genStart:[0,100,'%'],gridStart:[0,100,'%'],genStartV:[40,60,'V',1],gridStartV:[40,60,'V',1],genA:[0,120,'A'],gridA:[0,120,'A'],
  lith:[0,99,''],shut:[0,100,'%'],low:[0,100,'%'],restart:[0,100,'%'],shutV:[40,60,'V',1],lowV:[40,60,'V',1],restartV:[40,60,'V',1],floatV:[40,60,'V',1],absV:[40,60,'V',1],eqV:[40,60,'V',1],eqD:[0,90,' days'],eqH:[0,10,' hours',1],temp:[-9,0,''],res:[0,999,'mOhms'],
  maxPV:[0,6500,''],maxSell:[0,5500,''],zeroW:[0,500,''],shaveW:[0,8000,''],nramp:[0,999,'s'],rramp:[0,999,'s'],retime:[0,999,'s'],pf:[.8,1,'',3],
  genW:[0,8000,'W'],slW:[0,8000,'W'],slOn:[0,100,'%'],slOff:[0,100,'%'],acF:[50,65,'Hz',2],delay:[0,9999,'ms'],ct:[1,9999,': 1'],sn:[0,99,''],exL:[0,8820,'W'],imL:[0,8820,'W']};
const st=(ks,l)=>ks.split(' ').forEach(k=>LIM[k]=l);
st('ov10 hv3 hv2 hv1 lv1 lv2 lv3 nlv nhv rlv rhv',[100,300,'V',1]);st('hf3 hf2 hf1 lf1 lf2 lf3 nlf nhf rlf rhf os oe us ue',[45,65,'Hz',2]);st('hv2t hv1t lv1t lv2t hf2t hf1t lf1t lf2t osd oed usd ued',[0,100,'s',2]);st('od ud',[0,100,'%PE/Hz']);
st('wv1 wv2 wv3 wv4 qv1 qv2 qv3 qv4',[80,120,'%',1]);st('wp1 wp2 wp3 wp4 qli qlo fli flo ap1 ap2 ap3 ap4 bp1 bp2 bp3 bp4 rhv1 rlv1',[0,150,'%']);st('qq1 qq2 qq3 qq4 aq1 aq2 aq3 aq4',[-60,60,'%']);st('bf1 bf2 bf3 bf4',[-10,10,'',3]);
const lim=k=>{const m=k.match(/^tou\.\d\.(.)$/);if(m)return{p:[0,5000,''],b:[0,100,'%'],v:[40,60,'V',1]}[m[1]];if(/^wV/.test(k))return[80,500,'V'];if(/^wA/.test(k))return[0,16.5,'A',1];return LIM[k]};
// صفحات الشبكة ما بتتغيّر إلا بعد Unlock Grid Setting
const GRID='gstd freq inv phase nramp nlf nhf nlv nhv rramp rlf rhf rlv rhv retime pf ov10 hv3 hv2 hv2t hv1 hv1t lv1 lv1t lv2 lv2t lv3 hf3 hf2 hf2t hf1 hf1t lf1 lf1t lf2 lf2t lf3 fw od os oe osd oed ud us ue usd ued vw wv1 wv2 wv3 wv4 wp1 wp2 wp3 wp4 vq qli qlo qv1 qv2 qv3 qv4 qq1 qq2 qq3 qq4 pq ap1 ap2 ap3 ap4 aq1 aq2 aq3 aq4 ppf fli flo bp1 bp2 bp3 bp4 bf1 bf2 bf3 bf4 lhvr rhv1 rlv1'.split(' ');
/* ---------- الخانات: n سالب = تابع لنفس الرقم ---------- */
const T=(x,y,s,o={})=>({k:'t',x,y,s,...o});
const C=(x,y,key,s,n,o={})=>({k:'c',x,y,key,s,n,...o});
const R=(x,y,key,s,n,o={})=>({k:'r',x,y,key,s,n,v:o.v||s,...o});
const F=(x,y,w,key,n,o={})=>({k:'f',x,y,w,h:o.h||34,key,n,...o});
const L=(x,y,s,bx,w,key,n,o={})=>[T(x,y,s,{n:n?-Math.abs(n):0,z:o.z}),F(bx,y,w,key,n,o)];
const P=(x,y,w,h)=>({k:'p',x,y,w,h});
const M=(x,y,w,h,s,go,n)=>({k:'m',x,y,w,h,s,go,n});
const LS=(x,y,w,h,key,opts,n)=>({k:'ls',x,y,w,h,key,opts,n});
const rail=(s,up,dn,a=[])=>[{k:'up',go:up,n:a[0]},T(521,138,s,{m:1,z:16}),{k:'dn',go:dn,n:a[1]},{k:'x',n:a[2]},{k:'ok',n:a[3]}];
const vm=S=>S.batt=='Use Batt V',b3=S=>S.batt=='Lithium'?'bat3':'bat3b';
const kw=v=>Math.round(v*1000)+'W';
const SCREENS={
 main:{title:'',el:S=>[{k:'home'},...(S.flow.gen>0||S.flow.ctl?.gen?[{k:'h',s:'Generator',x:252,y:304,w:76,h:66,go:'genr'}]:[]),...[['Time',150,8,260,34,,1,[142,24]],['System Setup',486,4,66,60,'setup',2,[482,20]],['Solar',36,66,146,132,'solar',3,[52,82]],['Grid',398,66,146,132,'gridr',4,[526,82]],['Inverter',252,180,74,74,'invr',5,[250,190]],['Battery',36,226,146,140,'batt',6,[52,244]],['Load',398,226,146,140,'loadr',7,[526,244]]].map(([s,x,y,w,h,go,n,b])=>({k:'h',s,x,y,w,h,go,n,b,msg:'يُغيَّر الوقت من Basic Setting'}))]},
 solar:{title:'Solar',back:'main',el:S=>{const f=S.flow,p=f.pv/2,v=f.pv>.02?362:0;return[P(18,56,152,40),T(28,76,'Power: '+kw(f.pv),{n:1}),P(256,56,228,40),T(266,76,'Grid Tie Power: 0W',{n:2}),P(18,106,264,106),...[0,1].flatMap(i=>[T(28+i*128,126,`PV${i+1}-V: ${v}V`,{n:i?-3:3}),T(28+i*128,158,`PV${i+1}-I: ${(v?p*1000/v:0).toFixed(1)}A`,{n:-3}),T(28+i*128,190,`P${i+1}: ${kw(p)}`,{n:-3})]),P(168,270,190,72),T(178,290,'Today=8.3 KWH',{n:4}),T(178,322,'Total =390 KWH',{n:-4}),{k:'en',s:'Energy',go:'curve',n:5}]}},
 invr:{title:'Inverter',back:'main',el:S=>{const f=S.flow,p=f.load+Math.max(0,-f.grid);return[P(18,66,234,40),T(74,86,'Power: '+kw(p),{n:1}),P(18,114,234,120),T(108,136,S.freq=='60HZ'?'60.0Hz':'50.0Hz',{n:2}),T(90,176,'L1:  '+S.inv,{n:-2}),T(100,216,'I1:'+(p*1000/parseInt(S.inv)).toFixed(1)+'A',{n:-2}),P(302,66,186,74),T(334,86,'DC-T:52.6C',{n:3}),T(334,120,'AC-T:41.0C',{n:-3})]}},
 loadr:{title:'Load',back:'main',el:S=>[P(22,60,232,40),T(76,80,'Power:  '+kw(S.flow.load),{n:1}),P(22,108,232,50),T(120,133,'L:  '+(S.flow.load?S.inv:'0V'),{n:2}),P(308,60,202,86),T(334,80,'Today=6.1 KWH',{n:3}),T(334,122,'Total =214 KWH',{n:-3}),{k:'en',s:'Energy',go:'curve',n:4}]},
 gridr:{title:'Grid',back:'main',el:S=>{const f=S.flow,on=f.gridOn,g=on?f.grid:0;return[P(16,60,244,116),T(86,80,!on?'Stand-by':g>.01?'BUY':g<-.01?'SELL':'Stand-by',{n:1}),T(68,116,'Power: '+kw(g),{n:-1}),T(118,152,on?'50.0Hz':'0.0Hz',{n:-1,cl:'or'}),P(16,184,244,116),T(26,208,on?(f.ctl?.vac??230)+'V':'0V',{n:2}),T(162,208,(Math.abs(g)*1000/230).toFixed(1)+'A',{n:-2}),T(26,244,'CT:   '+kw(g),{n:3}),T(26,280,'LD:   '+kw(g),{n:4}),P(308,60,186,204),T(328,82,'BUY',{n:5}),T(318,110,'Today=2.2KWH',{n:-5}),T(318,142,'Total =11.6KWH',{n:-5}),T(318,176,'SELL',{n:6}),T(318,212,'Today=0.0KWH',{n:-6}),T(318,244,'Total =8.6KWH',{n:-6}),{k:'en',s:'Energy',go:'curve',n:7}]}},
 batt:{title:'Batt',back:'main',el:S=>{const f=S.flow;return[T(78,84,f.bat<-.01?'Charge':f.bat>.01?'Discharge':'Stand-by',{n:1}),T(78,130,'SOC:  '+Math.round(f.soc)+'%',{n:2}),T(78,176,'U:'+f.u.toFixed(2)+'V',{n:3}),T(78,222,'I:'+(f.bat*1000/f.u).toFixed(2)+'A',{n:4}),T(54,268,'Power:  '+kw(f.bat),{n:5}),T(68,314,'Temp:25.0C',{n:6}),{k:'en',s:'Li-BMS',go:'bms',n:7}]}},
 bms:{title:'Li-BMS',back:'batt',el:S=>{const f=S.flow,ok=S.batt=='Lithium'&&f.ctl?.bms!==false,z=(a,b)=>ok?a:b;return[T(12,84,'Mean Voltage:'+z(f.u.toFixed(2),'0.00')+'V',{n:1,z:17}),T(12,120,'Total Current:'+z((-f.bat*1000/f.u).toFixed(2),'0.00')+'A',{n:-1,z:17}),T(12,156,'Mean Temp :'+z('23.5','0.0')+'C',{n:2,z:17}),T(12,192,'Total SOC :'+z(Math.round(f.soc),0)+'%',{n:3,z:17}),T(12,228,'Dump Energy:'+z(Math.round(f.soc*2),0)+'Ah',{n:-3,z:17}),T(238,84,'Charging Voltage :'+z('56.0','0.0')+'V',{n:4,z:17}),T(238,120,'Discharging Voltage :'+z('47.0','0.0')+'V',{n:5,z:17}),T(238,156,'Charging current :'+z('100','0')+'A',{n:-4,z:17}),T(238,192,'Discharging current :'+z('100','0')+'A',{n:-5,z:17}),T(12,300,'Request Force Charge',{n:6,z:17}),M(486,82,66,120,'Sum\nData','',0),M(486,212,66,124,'Details\nData','',7)]}},
 curve:{title:'Solar Power Production:Day',back:'solar',el:()=>[{k:'chart',x:56,y:58,w:400,h:206,n:1},...['CANCEL','Day','Month','Year','Total'].map((s,i)=>({k:'bt',x:20+i*106,y:304,w:94,h:54,s,go:i?'':'solar',n:[2,3,-3,-3,-3][i]}))]},
 genr:{title:'Generator',back:'main',el:S=>[T(56,86,'Power:  '+kw(S.flow.gen),{n:1}),T(74,184,'L1:  '+(S.flow.gen>0?'228V':'0V'),{n:2}),T(18,280,'Freq:'+(S.flow.gen>0?'50.0Hz':'0.0Hz'),{n:3}),T(338,86,'Today=0.0 KWH',{n:4}),T(348,122,'Total =2.20 KWH',{n:-4})]},
 setup:{title:'System Setup',back:'main',el:()=>[M(18,88,134,158,'Battery\nSetting','bat1',1),M(168,88,374,72,'System Work Mode','work1',2),M(168,176,176,70,'Grid Setting','g1',3),M(366,176,176,70,'Gen Port\nUse','port1',4),M(18,262,134,72,'Basic\nSetting','basic',5),M(168,262,176,72,'Advanced\nFunction','fn1',6),M(366,262,176,72,'Device Info.','info',7)]},
 basic:{title:'Basic Setting',back:'setup',el:()=>[C(10,84,'sync','Time Syncs',1),C(186,84,'beep','Beep',2),C(298,84,'dim','Auto Dim',3),...['Year','Month','Day'].flatMap((s,i)=>[T(82+i*162,126,s,{m:1,z:20}),{k:'pm',x:22+i*162,y:163,part:i,n:i?-4:4}]),T(244,230,'Hour',{m:1,z:20}),T(406,230,'Minute',{m:1,z:20}),{k:'pm',x:184,y:267,part:3,n:5},{k:'pm',x:346,y:267,part:4,n:-5},C(26,267,'h24','24-Hour',6),C(26,330,'_reset','Factory Reset',7),C(240,330,'_lock','Lock out all changes',8),...rail('Basic\nSet','basic','basic',[0,0,9,10])]},
 bat1:{title:'Battery Setting',back:'setup',el:()=>[T(16,72,'Batt Mode'),R(16,112,'batt','Lithium',1),R(16,157,'batt','Use Batt V',2),R(16,202,'batt','Use Batt %',3),R(16,247,'batt','No Batt',4),...L(224,112,'Batt Capacity',384,88,'cap',5),...L(224,160,'Max A Charge',384,88,'maxCh',6),...L(224,208,'Max A Discharge',384,88,'maxDis',7),C(16,300,'act','Activate Battery',8),C(240,300,'nofl','Disable Float Charge',9),...rail('Batt\nMode','bat1','bat2',[0,10])]},
 bat2:{title:'Battery Setting',back:'setup',el:S=>{const v=vm(S)?'V':'';return[P(22,58,184,218),P(218,58,190,218),P(22,282,386,72),T(34,88,'Start',{n:-1}),F(116,88,82,'genStart'+v,1),T(34,140,'A',{n:-2}),F(116,140,82,'genA',2),C(40,192,'genCharge','Gen Charge',3),C(40,246,'genSignal','Gen Signal',4),F(272,88,82,'gridStart'+v,5),F(272,140,82,'gridA',6),C(230,192,'gridCharge','Grid Charge',7),C(230,246,'gridSig','Grid Signal',8),C(40,318,'force','Gen Force',9),...rail('Batt\nSet2','bat1',b3(S))]}},
 bat3:{title:'Battery Setting',back:'setup',el:()=>[...L(18,98,'Lithium Mode',186,86,'lith',1),...L(18,156,'Shutdown',186,86,'shut',2),...L(18,214,'Low Batt',186,86,'low',3),...L(18,272,'Restart',186,86,'restart',4),...rail('Batt\nSet3','bat2','bat3')]},
 bat3b:{title:'Battery Setting',back:'setup',el:S=>{const v=vm(S)?'V':'';return[P(4,54,244,312),P(254,54,228,120),P(254,180,228,186),...[['Float V','floatV',1],['Absorption V','absV',2],['Equalization V','eqV',3],['Equalization Days','eqD',4],['Equalization Hours','eqH',-4]].flatMap(([s,k,n],i)=>L(10,80+i*58,s,158,86,k,n,{z:16})),...L(262,76,'Shutdown',392,84,'shut'+v,5),...L(262,114,'Low Batt',392,84,'low'+v,-5),...L(262,152,'Restart',392,84,'restart'+v,-5),T(262,202,'TEMPCO(mV/C/Cell)',{z:16,n:-6}),F(392,238,84,'temp',6),T(300,288,'Batt Resistance',{z:16,n:-7}),F(318,326,140,'res',7),...rail('Batt\nSet3','bat2','bat3b')]}},
 work1:{title:'System Work Mode',back:'setup',el:()=>[R(12,82,'mode','Selling First',1),F(250,82,74,'maxPV',2),T(330,82,'Max Solar Power',{n:-2}),R(12,130,'mode','Zero Export To Load',3),C(290,130,'solarSell','Solar Sell',4),R(12,178,'mode','Zero Export To CT',5),C(290,178,'solarSell','Solar Sell',-4),...L(8,230,'Max Sell Power',146,72,'maxSell',6),...L(232,230,'Zero-export Power',400,72,'zeroW',7),T(8,282,'Energy pattern'),C(154,282,'prio','BattFirst',8,{v:'BattFirst'}),C(310,282,'prio','LoadFirst',9,{v:'LoadFirst'}),C(8,334,'shave','Grid Peak Shaving',10),F(222,334,78,'shaveW',11),T(310,334,'Power',{n:-11}),...rail('Work\nMode1','work1','work2')]},
 work2:{title:'System Work Mode',back:'setup',el:S=>[T(46,86,'Grid\nCharge',{m:1,n:2,z:17}),T(112,98,'Gen',{m:1,n:3,z:17}),C(206,72,'useTimer','Time Of Use',1),T(238,114,'Time',{m:1,n:4,z:17}),T(352,114,'Power',{m:1,n:5,z:17}),T(436,114,'Batt',{m:1,n:6,z:17}),...S.tou.flatMap((r,i)=>{const y=146+i*41,p=`tou.${i}.`;return[C(30,y,p+'grid','',-2),C(97,y,p+'gen','',-3),F(168,y,68,p+'t',-4),{k:'ro',x:240,y,w:68,h:34,s:S.tou[(i+1)%6].t,n:-4},F(316,y,72,p+'p',-5),F(396,y,82,p+(vm(S)?'v':'b'),-6)]}),...rail('Work\nMode2','work1','work4')]},
 work4:{title:'System Work Mode',back:'setup',el:()=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].flatMap((d,i)=>[T(38+i*66,92,d,{m:1,n:-1}),C(23+i*66,128,'days.'+i,'',i?-1:1)]).concat(rail('Work\nMode4','work2','work4'))},
 g1:{title:'Grid Setting',back:'setup',el:S=>[C(12,70,'_unlk','Unlock Grid Setting',1),T(12,112,'Grid Mode',{n:-2}),{k:'gm',x:140,y:112,w:270,n:2},T(424,112,S.gstd+'/16',{n:-2}),T(12,156,'Grid Frequency',{n:-3}),R(170,156,'freq','50HZ',3),R(170,200,'freq','60HZ',-3),T(312,150,'INV Output Voltage',{n:-4,z:17}),LS(320,166,140,116,'inv',['240V','220V','230V','200V'],4),T(12,250,'Grid Type',{n:-5}),R(120,250,'phase','Single Phase',5),R(120,300,'phase','120/240V Split Phase',-5),R(120,344,'phase','120/208V 3 Phase',-5),...rail('Grid\nSet1','g1','g2')]},
 g2:{title:'Grid Setting/Connect',back:'setup',el:()=>[T(10,74,'Normal connect'),...L(236,74,'Normal Ramp rate',396,84,'nramp',1,{z:16}),...L(10,118,'Low frequency',142,84,'nlf',2,{z:16}),...L(258,118,'High frequency',396,84,'nhf',-2,{z:16}),...L(10,160,'Low voltage',142,84,'nlv',3,{z:16}),...L(258,160,'High voltage',396,84,'nhv',4,{z:16}),{k:'hr',x:6,y:184},T(10,208,'Reconnect after trip',{z:16}),...L(214,208,'Reconnect Ramp rate',396,84,'rramp',5,{z:16}),...L(10,252,'Low frequency',142,84,'rlf',6,{z:16}),...L(258,252,'High frequency',396,84,'rhf',-6,{z:16}),...L(10,294,'Low voltage',142,84,'rlv',7,{z:16}),...L(258,294,'High voltage',396,84,'rhv',-7,{z:16}),{k:'hr',x:6,y:318},...L(10,344,'Reconnection Time',176,84,'retime',8,{z:16}),...L(340,344,'PF',396,84,'pf',9,{z:16}),...rail('Grid\nSet2','g1','g3')]},
 g3:{title:'Grid Setting/IP Protection',back:'setup',el:()=>[...L(76,76,'Over voltage U>(10 min. running mean)',400,78,'ov10',1,{z:16}),...['hv3','hv2','hv1','lv1','lv2','lv3'].flatMap((k,i)=>{const y=126+i*44,t=/3/.test(k),h=k.replace('v','f'),n=k[0]=='h'?[2,4]:[3,5],a=i==0||i==3;return[T(10,y,k.toUpperCase(),{z:16,n:-n[0]}),F(54,y,78,k,a?n[0]:-n[0]),...(t?[]:[F(146,y,70,k+'t',i==1?6:-6)]),T(250,y,h.toUpperCase(),{z:16,n:-n[1]}),F(292,y,86,h,a?n[1]:-n[1]),...(t?[]:[F(392,y,70,h+'t',-6)])]}),...rail('Grid\nSet3','g2','g4')]},
 g4:{title:'Grid Setting/F(W)',back:'setup',el:()=>[C(130,70,'fw','F(W)',1),P(4,90,478,136),P(4,232,478,138),T(12,112,'Over frequency',{n:2}),...L(258,112,'Droop f',384,94,'od',3,{z:16}),...L(12,158,'Start freq f',138,88,'os',4,{z:16}),...L(258,158,'Stop freq f',390,88,'oe',5,{z:16}),...L(12,202,'Start delay f',138,88,'osd',6,{z:16}),...L(258,202,'Stop delay f',390,88,'oed',-6,{z:16}),T(12,254,'Under frequency',{n:7}),...L(258,254,'Droop f',384,94,'ud',-7,{z:16}),...L(12,300,'Start freq f',138,88,'us',-7,{z:16}),...L(258,300,'Stop freq f',390,88,'ue',-7,{z:16}),...L(12,346,'Start delay f',138,88,'usd',-7,{z:16}),...L(258,346,'Stop delay f',390,88,'ued',-7,{z:16}),...rail('Grid\nSet4','g3','g5')]},
 g5:{title:'Grid Setting/V(W) V(Q)',back:'setup',el:()=>[C(80,70,'vw','V(W)',1),C(330,70,'vq','V(Q)',2),P(4,92,236,274),P(248,92,234,274),T(310,108,'Lock-in/Pn',{m:1,z:15,n:-5}),T(428,108,'Lock-out/Pn',{m:1,z:15,n:-6}),F(276,136,70,'qli',5),F(394,136,70,'qlo',6),...[1,2,3,4].flatMap((i,j)=>{const y=188+j*46;return[T(8,y,'V'+i,{z:16}),F(34,y,80,'wv'+i,j?-3:3),T(126,y,'P'+i,{z:16}),F(152,y,76,'wp'+i,j?-4:4),T(254,y,'V'+i,{z:16}),F(280,y,80,'qv'+i,j?-7:7),T(368,y,'Q'+i,{z:16}),F(396,y,76,'qq'+i,j?-8:8)]}),...rail('Grid\nSet5','g4','g6')]},
 g6:{title:'Grid Setting/P(Q)  P(F)',back:'setup',el:()=>[C(80,70,'pq','P(Q)',1),C(330,70,'ppf','P(PF)',2),P(4,92,236,274),P(248,92,234,274),T(310,108,'Lock-in/Pn',{m:1,z:15,n:-4}),T(428,108,'Lock-out/Pn',{m:1,z:15,n:-5}),F(276,136,70,'fli',4),F(394,136,70,'flo',5),...[1,2,3,4].flatMap((i,j)=>{const y=188+j*46;return[T(8,y,'P'+i,{z:16}),F(34,y,80,'ap'+i,j?-3:3),T(126,y,'Q'+i,{z:16}),F(152,y,76,'aq'+i,-3),T(254,y,'P'+i,{z:16}),F(280,y,72,'bp'+i,j?-6:6),T(360,y,'PF'+i,{z:16}),F(394,y,80,'bf'+i,-6)]}),...rail('Grid\nSet6','g5','g7')]},
 g7:{title:'Grid Setting/LVRT',back:'setup',el:()=>[C(106,74,'lhvr','L/HVR',1),P(6,104,234,264),...L(14,158,'HV1',64,82,'rhv1',2),...L(14,244,'LV1',64,82,'rlv1',-2),...rail('Grid\nSet7','g6','g7')]},
 port1:{title:'GEN PORT USE',back:'setup',el:()=>[T(88,64,'Mode',{m:1}),R(12,96,'port','Generator Input',1),T(44,122,'Rated Power',{n:-2,z:16}),F(56,152,90,'genW',2),R(12,200,'port','SmartLoad Output',3),T(60,226,'Power',{n:-4,z:16}),F(56,256,90,'slW',4,{g:1}),R(12,302,'port','Micro Inv Input',5),T(10,344,'ON',{n:-6}),F(44,344,78,'slOn',6,{g:1}),T(132,344,'OFF',{n:-7}),F(172,344,76,'slOff',7,{g:1}),C(246,70,'acGrid','AC couple on grid side',8,{z:16}),C(246,112,'acLoad','AC couple on load side',9,{z:16}),C(222,156,'genOnGrid','GEN connect to Grid input',10,{z:16}),C(246,200,'onAlways','On Grid always on',11,{z:16}),C(222,246,'offNow','off grid immediately off',12,{z:16}),T(400,306,'AC Couple Fre High',{m:1,z:16,n:-13}),F(350,344,100,'acF',13),...rail('PORT\nSet1','port1','port1')]},
 fn1:{title:'Advanced Function',back:'setup',el:()=>[C(14,78,'arc','Solar Arc Fault ON',1),C(44,128,'arcClr','Clear Arc_Fault',2),C(14,180,'_self','System selfcheck',3),C(14,232,'drm','DRM',4),C(14,284,'island','Signal ISLAND MODE',5),C(14,336,'bmsErr','BMS_Err_Stop',6),T(300,78,'Backup Delay',{n:-7}),F(300,114,96,'delay',7),C(272,180,'genShave','Gen peak-shaving',8),T(284,228,'CT Ratio',{n:-9}),F(284,264,104,'ct',9),C(272,330,'cei','CEI 0-21 Report',10),...rail('Func\nSet1','fn1','wind2')]},
 wind2:{title:'Advanced Function',back:'setup',approx:0,el:()=>[C(10,72,'w1','DC 1 for WindTurbine',1,{z:16}),C(246,72,'w2','DC 2 for WindTurbine',-1,{z:16}),...[...Array(12).keys()].flatMap(i=>{const x=i<6?0:240,y=122+(i%6)*44;return[T(x+10,y,'V'+(i+1),{z:16}),F(x+52,y,82,'wV.'+i,i?-2:2),F(x+142,y,82,'wA.'+i,i?-3:3)]}),...rail('Wind\nSet2','fn1','par3')]},
 par3:{title:'Advanced Function',back:'setup',el:S=>[C(12,72,'par','Parallel',1),R(12,112,'role','Master',2),R(12,152,'role','Slave',-2),T(180,66,'Modbus SN',{n:-3,z:17}),F(188,104,80,'sn',3),...['A Phase','B Phase','C Phase'].map((s,i)=>R(330,70+i*42,'ph',s,i?-4:4)),{k:'hr',x:6,y:178},C(12,206,'exm','Ex_Meter For CT',5),...['A Phase','B Phase','C Phase'].map((s,i)=>C(34,250+i*42,'mp',s,i?-6:6,{v:s})),T(258,204,'Meter Select',{n:-7,z:17}),LS(236,220,176,92,'meter',['CHNT-3P','CHNT-1P','Eastron-3P','Eastron-1P'],7),T(424,236,['CHNT-3P','CHNT-1P','Eastron-3P','Eastron-1P'].indexOf(S.meter)+'/4',{n:-7}),C(222,342,'meter2','Grid Side INV Meter2',8,{z:16}),...rail('Paral.\nSet3','wind2','fn4')]},
 fn4:{title:'Advanced Function',back:'setup',el:()=>[C(14,78,'ats','ATS',1),{k:'ro',x:108,y:78,w:74,h:34,s:'ON',n:-1},F(16,130,92,'exL',2),T(16,164,'Export power limiter',{n:-2,z:16}),F(258,130,92,'imL',3),T(258,164,'Import power limiter',{n:-3,z:16}),{k:'hr',x:6,y:186},C(14,218,'noise','Low Noise Mode',4),C(14,264,'lpm','Low Power Mode<Low Batt',5),C(14,310,'scan','MPPT Multi-Point Scanning',6),...rail('Func\nSet4','par3','fn4')]},
 info:{title:'Device Info.',back:'setup',el:S=>[T(152,60,'Inverter ID: 2612240001',{n:1,z:17}),T(432,60,'Flash',{z:17}),T(64,84,'HMI: Ver0302',{n:2,z:17}),T(270,84,'MAIN:Ver 0-5213-0717',{n:3,z:17}),{k:'hr',x:6,y:102},T(34,122,'Alarms Code',{n:4,z:17}),T(306,122,'Occurred',{n:5,z:17}),...S.flow.faults.slice(0,7).flatMap((f,i)=>[T(16,152+i*31,f[0],{n:-4,z:16}),T(306,152+i*31,f[1],{n:-5,z:16})]),...rail('Device\nInfo','info','info')]},
 // صفحتين للتدريب عالأكواد، نفس شكل Device Info
 codes1:{title:'Device Info.',back:'setup',train:1,el:()=>codeEl(CODES.slice(0,9))},
 codes2:{title:'Device Info.',back:'setup',train:1,el:()=>codeEl(CODES.slice(9))}
};
const CODES=['F56 DC busbar voltage low','F58 BMS communication','F42 AC line low voltage','F35 No AC grid','F34 AC Overcurrent','F24 DC insulation impedance','F64 Heat sink high temp','F47 AC over frequency','F48 AC lower frequency','F08 GFDI relay','F13 Working mode change','F18 AC over current (HW)','F20 DC over current (HW)','F22 AC leakage current','F23 Emergency stop','F26 DC busbar unbalanced','F29 Parallel CAN bus','F41 Parallel system stop','F63 ARC fault'];
const codeEl=a=>[T(34,64,'Alarms Code',{z:17}),{k:'hr',x:6,y:80},...a.map((s,i)=>T(30,100+i*(a.length>9?28:31),s,{n:i+1,z:18})),...rail('Device\nInfo','info','info')];

;
// توزيع الطاقة حسب البرمجة، بالـ kW. البطارية: موجب تفريغ، سالب شحن. c = اللوحة
const BAT_KWH=10,MOTOR=6,LOSS=.06,RATE=5,SMART=1;
const OC=[[0,44],[10,47.5],[20,49],[40,50.4],[60,51.3],[80,52.3],[100,54]];
const ocv=s=>{for(let i=1;i<OC.length;i++)if(s<=OC[i][0]){const[a,b]=OC[i-1],[c,d]=OC[i];return b+(d-b)*(s-a)/(c-a)}return 54};
const vmode=S=>S.batt=='Use Batt V';
function curRow(S){const t=S.clock,day=new Date(+S.date.slice(0,4),+S.date.slice(5,7)-1,+S.date.slice(8)).getDay();if(!S.useTimer||!S.days[(day+6)%7])return null;
  const w=[...S.tou].sort((a,b)=>a.t<b.t?-1:1);let r=w[5];for(const x of w)if(x.t<=t)r=x;return r}
function gridOK(S,c,f){const v=c.vac;if(!c.grid){f.gok=false;f.trip=false;return false}
  if(f.gok)f.gok=v>Math.max(S.lv1,S.lv2,S.lv3)&&v<Math.min(S.hv1,S.hv2,S.hv3,S.ov10),f.trip=!f.gok;
  else f.gok=(f.trip?v>=S.rlv&&v<=S.rhv:v>=S.nlv&&v<=S.nhv)&&v>Math.max(S.lv1,S.lv2,S.lv3)&&v<Math.min(S.hv1,S.hv2,S.hv3,S.ov10);
  return f.gok}
function energy(S,c,f,sec=0){
  const has=S.batt!='No Batt',V=vmode(S);f.u=ocv(f.soc);const u=f.u,kw=a=>a*u/1000,row=curRow(S),lv=V?u:f.soc,th=k=>V?S[k+'V']:S[k],on=gridOK(S,c,f),rb=row?(V?row.v:row.b):0,g1=V?.05:.6;
  if(f.soc>=99.8)f.full=true;else if(f.soc<96)f.full=false;
  const pvA=Math.min(c.pv,S.maxPV/1000),ch=has&&!f.full?kw(S.maxCh):0;let dm=has?Math.min(kw(S.maxDis),row?row.p/1000:9):0;
  const o={pv:0,load:c.load,bat:0,grid:0,gen:0,gridOn:on,code:'',alarm:false,note:''},note=[];
  const off=(code,t)=>{Object.assign(o,{code,alarm:true,load:0,note:t});f.dis=false;return o};
  if(S.batt=='Lithium'&&!c.bms){if(S.bmsErr)return off('F58','عطل F58: انقطع كابل الـ BMS، وBMS_Err_Stop مفعّل، فتوقّف الجهاز');note.push('لا يوجد تواصل مع البطارية، والجهاز يتابع العمل بلا BMS')}
  if(f.over)return off('F34','عطل F34: زاد الحمل واستمر. خفّف السحب، فيعود تلقائياً');
  // Smart Load
  const SL=S.port=='SmartLoad Output';if(!SL)f.sl=false;else if((S.onAlways&&on))f.sl=true;else if(S.offNow&&!on)f.sl=false;else if(f.sl)f.sl=f.soc>=S.slOff&&pvA*1000>=S.slW;else f.sl=f.soc>=S.slOn-.3&&pvA*1000>S.slW;
  const L=c.load+LOSS+(f.sl?SMART:0);let b=0,d=0,x=0,pl=0;
  if(on){f.out='';f.ovt=0;
    const floor=Math.max(th('low'),rb),above=lv>floor+(f.dis?0:g1),timer=!!row,sellF=S.mode=='Selling First',may=sellF||S.solarSell,cap=Math.min(S.maxSell,S.exL)/1000;
    if(S.prio=='BattFirst'){b=Math.min(pvA,ch);pl=Math.min(pvA-b,L)}else{pl=Math.min(pvA,L);b=Math.min(pvA-pl,ch)}
    const need=L-pl;if(b<.01&&above)d=Math.min(need,dm,RATE);
    if(S.gridCharge&&(!row||row.grid)&&(!row||lv<rb)&&d<.01)x=Math.max(0,Math.min(kw(S.gridA),ch-b));
    let g=need-d+x;const lim=(S.shave?S.shaveW:9e4)/1000;
    if(g>lim){let v=Math.min(g-lim,x);x-=v;g-=v;v=Math.min(g-lim,b);b-=v;pl+=v;g-=v;if(lv>th('low')&&b<.01){v=Math.min(g-lim,Math.max(0,Math.min(kw(S.maxDis),RATE)-d));d+=v;g-=v}note.push(g>lim+.05?`السحب فوق حدّ ${lim} kW، لأن الشمس والبطارية لم تكفيا`:`السحب من كهرباء الدولة محدود عند ${lim} kW`)}
    const extra=pvA-pl-b;let sell=may?Math.min(extra,cap,RATE):0;
    if(sellF&&timer&&above&&b<.01){const v=Math.max(0,Math.min(cap-sell,dm-d,RATE-pl-d-sell));if(v>.05){d+=v;sell+=v;note.push('البطارية أيضاً تُباع لكهرباء الدولة')}}
    if(!may&&g<S.zeroW/1000){const z=Math.min(S.zeroW/1000-g,pl);pl-=z;g+=z}
    o.pv=pl+b+Math.min(sell,extra);o.grid=sell>.01?g-sell:g;
    if(sell>.01)note.push(`يبيع ${sell.toFixed(1)} kW لكهرباء الدولة`);else if(extra>.2)note.push('هناك شمس فائضة، والجهاز يخفّضها لأن التصدير ممنوع');
    if(x>.01)note.push(`كهرباء الدولة تشحن البطارية ${x.toFixed(1)} kW`);
    if(b>.01&&g>.3&&S.prio=='BattFirst'&&!x)note.push('الشمس تذهب إلى البطارية أولاً، وكهرباء الدولة تغذّي البيت');
    if(c.gen)note.push('المولّد يعمل لكنه غير متّصل، لأن كهرباء الدولة موجودة');
  }else{
    if(c.grid)note.push(`كهرباء الدولة ${c.vac}V، والجهاز يرفضها لأنها ${c.vac>240?'مرتفعة':'منخفضة'}`);
    const wired=S.port=='Generator Input'&&!S.genOnGrid,run=c.gen&&wired;if(c.gen&&!wired)note.push('المولّد يعمل، لكن مدخل الـ GEN غير مبرمج عليه');
    if(has&&!f.out&&lv<=th('shut')+.01)f.out=f.soc<1?'F56':'shut';if(f.out&&lv>=th('restart'))f.out='';
    const cap=run?(S.genShave?Math.min(MOTOR,S.genW/1000):MOTOR):0;
    if(!f.out||run){const inv=run?9:RATE*1.1;if(!run&&L>inv+.05&&(pvA>.1||dm)){f.ovt=(f.ovt||0)+sec;note.push(`الحمل فوق 5.5 kW. بعد ${Math.max(0,10-Math.floor(f.ovt))} ثوانٍ يقطع`);if(f.ovt>=10||L>10){f.over=true;return off('F34','عطل F34: زاد الحمل واستمر، وانقطعت الكهرباء عن البيت')}}else f.ovt=0;pl=Math.min(pvA,L);const need=L-pl;let g=Math.min(need,cap);
      if(!f.out)d=Math.min(need-g,lv>th('shut')?kw(S.maxDis)*(L>inv?2:1):0);b=Math.min(pvA-pl,ch);
      if(run&&S.genCharge&&(!row||row.gen)&&f.soc<95&&d<.01)x=Math.max(0,Math.min(kw(S.genA),ch-b,cap-g));
      const short=need-g-d;
      if(short>.05){o.alarm=true;o.load=0;const m=pl+g+d;pl=d=g=0;b=Math.min(pvA,ch);note.push(has?`البيت يطلب ${c.load.toFixed(1)} kW، وأقصى ما يعطيه النظام ${Math.max(0,m-LOSS).toFixed(1)}. انقطعت الكهرباء`:'لا بطارية ولا كهرباء دولة، والشمس وحدها لم تكفِ')}
      o.gen=run?g+x:0;if(run&&!o.alarm)note.push(g+x<.05?'المولّد يعمل بلا حمل، لأن الشمس كافية':x>.01?`المولّد يغذّي ويشحن ${x.toFixed(1)} kW`:S.genCharge&&(!row||row.gen)?'المولّد يغذّي البيت':'المولّد يغذّي البيت فقط. والشحن منه غير مسموح')}
    else{o.load=0;o.alarm=true;b=Math.min(pvA,ch);if(f.out=='F56'){o.code='F56';note.push('عطل F56: فرغت البطارية تماماً، وانطفأ البيت')}else note.push(`وصلت البطارية إلى Shutdown (${th('shut')}${V?'V':'%'}). البيت مطفأ حتى تعود إلى ${th('restart')}${V?'V':'%'}`)}
    o.pv=pl+b;if(!o.alarm&&has&&d>.01&&lv<=th('low'))note.push('البطارية منخفضة، والجهاز يُطلق إنذاراً');
  }
  if(f.sl)note.push('الـ Smart Load يعمل');
  o.bat=d-b-x;f.dis=d>.01;
  if(!note.length||(note.length==1&&/BMS$/.test(note[0])))note.push(d>.1?(pl>.1?'الشمس والبطارية تغذّيان البيت':'البطارية وحدها تغذّي البيت'):b>.05&&pl>.01?'الشمس تغذّي البيت وتشحن البطارية':b>.05?'الشمس تشحن البطارية':on&&o.grid>.1?(pl>.1?'الشمس وكهرباء الدولة تغذّيان البيت':'كهرباء الدولة تغذّي البيت'):'الشمس تغذّي البيت');
  o.note=note.join('. ');return o}

;
// n = شرح الأرقام | tap = [رقم الخانة، السؤال، 0 إذا ما بينفع للمراجعة] | go = برمجة فعلية {q، a: المطلوب، s: وضع البداية}
const LESSONS=[{id:'main',name:'الشاشة الرئيسية',
 n:[['الوقت','وقت الجهاز. جدول Time Of Use كلّه يعمل وفقه، فإذا أخطأ الوقت أخطأ الجدول.'],['زر الإعدادات','يُدخلك إلى System Setup، ومنها إلى كل البرمجة.'],['Solar','قدرة الألواح الآن بالـ kW، وهي موجبة دائماً. الدائرة حتى 7، وعندما تقترب من آخرها تصبح حمراء.'],['Grid','كهرباء الدولة. الموجب يعني أنك تسحب منها، والسالب يعني أنك تبيعها.'],['ON','يعمل جيداً. إذا وُجد عطل، يظهر مكانها الكود مثل F56.'],['Battery','النسبة والقدرة. السالب يعني أنها تشحن، والموجب يعني أنها تفرغ.'],['Load','سحب البيت الآن.']],
 tap:[[5,'انطفأ البيت. أين يظهر كود العطل؟'],[4,'أين تعرف إن كان الزبون يبيع لكهرباء الدولة أم يشتري منها؟'],[6,'الرقم سالب، أي أنها تشحن. أين هذا؟'],[7,'أين ترى كم يسحب البيت؟'],[3,'الشمس قويّة. أين ترى ما تعطيه الألواح؟'],[2,'تريد برمجة الجهاز. من أين تدخل؟'],[1,'أين تتأكّد أن الجدول سيعمل في الوقت الصحيح؟']]},
{id:'solar',name:'قراءة الألواح',
 n:[['Power','مجموع الألواح بالواط.'],['Grid Tie Power','قدرة Inverter آخر On-Grid مركّب في البيت، إذا كان عليه Meter.'],['PV1 / PV2','فولت وأمبير وقدرة كل MPPT على حدة. في هذا الجهاز اثنان.'],['Today / Total','إنتاج اليوم والمجموع.'],['Energy','يفتح الرسم البياني.']],
 tap:[[3,'أحد الـ Stringين لا يعطي. أين تعرف أيّهما؟'],[4,'يسأل الزبون كم أعطت الشمس اليوم. أين؟'],[2,'يوجد Inverter آخر On-Grid في البيت، وعليه Meter. أين ترى قدرته؟'],[1,'أين مجموع الاثنين معاً؟'],[5,'تريد رؤية رسم اليوم. أين تضغط؟']]},
{id:'gridr',name:'قراءة كهرباء الدولة',
 n:[['الحالة','BUY أو SELL، والقدرة والـ Frequency. Stand-by و0.0Hz يعني أن كهرباء الدولة مقطوعة.'],['الفولت والأمبير','فولت كهرباء الدولة على مدخل الجهاز.'],['CT','قراءة الـ CT الموجود خارج الجهاز، على خط كهرباء الدولة الرئيسي.'],['LD','قراءة الحسّاس الموجود داخل الجهاز.'],['BUY','ما اشتراه الزبون.'],['SELL','ما باعه.'],['Energy','الرسم البياني.']],
 tap:[[2,'كهرباء الدولة ضعيفة والجهاز يفصلها. أين تقرأ فولتها؟'],[3,'ركّبت CT في الخارج وتريد التأكّد من أنه يقرأ. أين؟'],[4,'أين قراءة الحسّاس الموجود في الداخل؟'],[6,'أرسلت شركة الكهرباء إنذار تصدير. أين تتأكّد؟'],[5,'كم اشترى الزبون من كهرباء الدولة اليوم؟'],[1,'أين تُكتب الـ Frequency؟'],[7,'تريد رسم كهرباء الدولة. أين؟']]},
{id:'setup',name:'قائمة System Setup',
 n:[['Battery Setting','نوع البطارية والشحن والحماية.'],['System Work Mode','البيع والأولوية وجدول الأوقات. أهم صفحة.'],['Grid Setting','فولت كهرباء الدولة والـ Frequency، ومتى يفصلها.'],['Gen Port Use','ما الموصول على مدخل الـ GEN: مولّد أو سخّان أو Inverter.'],['Basic Setting','الوقت والصوت والقفل والـ Reset.'],['Advanced Function','ربط أكثر من جهاز، والـ CT، والـ BMS.'],['Device Info','أكواد الأعطال وتواريخها.']],
 tap:[[7,'انطفأ النظام أمس ليلاً. أين تعرف السبب؟'],[3,'كهرباء الدولة 175V والجهاز يرفضها. أين تدخل؟'],[2,'يريد الزبون الشحن من كهرباء الدولة ليلاً فقط. أين جدول الأوقات؟'],[4,'ركّبت مولّداً على مدخل الـ GEN. أين تعرّفه؟'],[1,'غيّرت البطارية من جل إلى ليثيوم. أين؟'],[6,'تريد ربط جهازين معاً. أين؟'],[5,'تريد قفل البرمجة أمام الزبون. أين؟']]}];

;
const every=(S,f)=>S.tou.every(f);
const PROJECTS=[];
// حمايات ما لازم تتغيّر بأي مشروع
const GUARD='gstd phase ov10 hv1 hv2 hv3 hv1t hv2t hf1 hf2 hf3 lf1 lf2 lf3 acLoad acGrid'.split(' ');

;
{
const $=s=>document.querySelector(s), app=$('#app'), WA='96179434479', KEY='deye5lp-v1';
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
/* ---------- الجهاز ---------- */
const V={S:null,A:null,scr:'main',nums:false,sel:0,tap:null,changed:null,dirty:false,free:false};
// V.S يلّي عالشاشة، وV.A يلّي انحفظ بـ ✓. الطاقة والفحص بيمشوا عـ V.A
const load=S=>{V.S=S;V.A=clone({...S,flow:null});V.dirty=false};
const revert=()=>{const f=V.S.flow;V.S=clone(V.A);V.S.flow=f;V.dirty=false};
const commit=()=>{if(window.NOSAVE&&!V.free){revert();draw();noSave();return false}V.A=clone({...V.S,flow:null});V.dirty=false;toast('حُفظ');V.live&&V.flow();draw();V.changed&&V.changed();return true};
const fmt=k=>{const v=get(V.S,k),l=lim(k);if(k=='lith'||k=='sn')return String(v).padStart(2,'0');return typeof v=='number'?(l&&l[3]?v.toFixed(l[3]):v)+(l?l[2]:''):v};
const at=(x,y,x2='')=>`style="left:${x}px;top:${y}px;${x2}"`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let DOTS=[];const dots=()=>{const q=calm?.5:performance.now()%2200/2200;for(const[c,p,n]of DOTS){const o=p.getPointAtLength(n*q);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}};
const grab=()=>{DOTS=[...document.querySelectorAll('.home .dot')].map(c=>{const p=c.previousElementSibling;return[c,p,p.getTotalLength()]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
function homeSVG(){
  const S=V.S,f=S.flow,pt=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y+r*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
  const arc=(x,y,q,s)=>`<path d="M${pt(x,y,54,137)}A54 54 0 ${266*q>180?1:0} 1 ${pt(x,y,54,137+266*q)}" stroke="${s}" stroke-width="16" fill="none"/>`;
  const g=(x,y,v,m,ic,val)=>{const q=Math.min(1,Math.abs(v)/m),c=q>.85?'#e8452f':q>.65?'#f0a020':'#6abf3a';return arc(x,y,1,'#15181b')+(q>.01?arc(x,y,q,c):'')+`<g transform="translate(${x} ${y})">${ic}</g><text x="${x-54}" y="${y+61}">0</text><text x="${x+54}" y="${y+61}">${m}</text><text class="nm" x="${x}" y="${y+61}">${val.toFixed(2)}</text><text class="kw" x="${x}" y="${y+72}">KW</text>`};
  const ln=(d,v,rev,a1,a2)=>{const on=Math.abs(v)>.004;return`<path d="${d}" class="ln"/>`+(on?`<path d="${v>=0?d:rev}" fill="none"/><circle r="6.5" fill="#6abf3a" class="dot"/><path d="M-9-9 9 0-9 9-5 0z" fill="#15181b" transform="${v>=0?a1:a2}"/>`:'')};
  const d=S.date.split('-'),wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(d[0],d[1]-1,d[2]).getDay()],K='fill="none" stroke="#15181b" stroke-width="3" stroke-linejoin="round"',r=f.gridOn?f.grid:0,gr=f.gen>0||f.ctl?.gen;
  return`<svg class="home" width="560" height="374" viewBox="0 0 560 374" aria-hidden="true"><rect width="560" height="374" fill="#fff"/>
  <text x="280" y="32" class="tp">${d[1]}/${d[2]}/${d[0]}  ${S.clock}:00   ${wd}</text>
  <g transform="translate(519 34)" stroke="#15181b" fill="none"><circle r="9" stroke-width="5"/><circle r="17" stroke-width="6"/><g stroke-width="9">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-19v-5" transform="rotate(${a})"/>`).join('')}</g></g>
  ${ln('M172 124H214V206H250',f.pv,'','translate(247 206)','')}${ln('M388 124H350V206H326',r,'M326 206H350V124H384','translate(329 206) rotate(180)','translate(388 124)')}
  ${ln('M172 288H214V224H252',f.bat,'M252 224H214V288H178','translate(256 224)','translate(181 288) rotate(180)')}${ln('M324 224H350V288H386',f.load,'','translate(392 288)','')}
  ${f.gridOn?'':'<g transform="translate(368 124)"><circle r="10" fill="#d3404a"/><path d="m-4-4 8 8m0-8-8 8" stroke="#fff" stroke-width="3"/></g>'}
  ${g(108,136,f.pv,7,`<circle cx="-20" cy="-22" r="13" fill="#555b60"/><path d="M-20-22m-19 0h-5m24-19v-5m-14 10-4-4m32 4 4-4" stroke="#555b60" stroke-width="4"/><path d="M-14-14h40l6 28h-46zM-14 0h43M-1-14v28M13-14l2 28M7 14v10M-6 26h28" fill="#fff" stroke="#15181b" stroke-width="3.500"/>`,f.pv)}
  ${g(470,136,r,5,`<path d="M-15 32-4-32h8l11 64M-32-12h64l-10-9h-44zM-24 6h48l-8-8h-32zM-10 14l22 18M10 14l-22 18" ${K}/>`,r)}
  ${g(108,302,f.bat,5,`<text class="soc" y="-12">${Math.round(f.soc)}%</text><rect x="-27" y="-4" width="50" height="32" rx="5" ${K} style="stroke-width:4"/><path d="M23 6h7v12h-7" ${K} style="stroke-width:4"/><path d="M8-1-14 14h10l-6 12 20-15H0z" fill="#15181b"/>`,f.bat)}
  ${g(470,302,f.load,5,`<path d="M0-34 32-8h-6v36h-52V-8h-6z" fill="#15181b"/><path d="M-9-2h7v16h-7zM3-2h7v16H3z" fill="#fff"/><path d="M-30 32h60" stroke="#15181b" stroke-width="5"/>`,f.load)}
  <circle cx="288" cy="215" r="29" fill="#fff" stroke="${f.alarm?'#d3404a':'#1f8a4d'}" stroke-width="4"/><text x="288" y="${f.code?222:223}" class="on" fill="${f.alarm?'#d3404a':'#1f8a4d'}">${f.code||(f.alarm?'OFF':'ON')}</text>
  ${gr?`<g transform="translate(288 336)" fill="#15181b"><path d="M-25-14h34v-8h10v8h8v26h-52z"/><circle cx="-15" cy="17" r="6"/><circle cx="17" cy="17" r="6"/><path d="m-8-8 -8 9h7l-3 8 11-11H-8z" fill="#fff"/></g>${f.gen>.004?'<path d="M288 312V258" class="ln" style="stroke-width:7"/><path d="M288 312V258" fill="none"/><circle r="6.5" fill="#6abf3a" class="dot"/>':''}<text x="246" y="292" style="font-size:13px">Signal</text><text x="246" y="307" style="font-size:13px">on</text>`:''}</svg>`}
const GEAR='<path d="M0 -14V14M-14 0H14" stroke="#fff" stroke-width="8"/>';
function elHTML(e){
  const a=e.key?`data-k="${e.key}"`:'',N=e.n?`data-n="${Math.abs(e.n)}"${e.n>0?' data-b="1"':''}`:'',s=(w,h)=>`${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}`;
  const val=e.key?(e.key=='_unlk'?V.S.unlk:e.key=='_lock'?V.S.lock:e.key[0]=='_'?false:get(V.S,e.key)):null;
  switch(e.k){
  case't':return`<div class="e ${e.m?'m':''} ${e.cl||''}" ${N} ${at(e.x,e.y,e.z?`font-size:${e.z}px`:'')}>${esc(e.s)}</div>`;
  case'c':case'r':{const v='v'in e,on=v?val===e.v:val;return`<button class="e c ${on?'on':''}" ${a} ${N} data-t="${v?'r':'c'}" ${v?`data-v="${esc(e.v)}"`:''} ${at(e.x,e.y,e.z?`font-size:${e.z}px`:'')} aria-label="${esc(e.s||e.key)}"><span class="bx ${e.k=='r'?'rd':''}"></span>${e.s?`<span>${esc(e.s)}</span>`:''}</button>`}
  case'f':return`<button class="e f ${e.g?'gy':''}" ${a} ${N} data-t="f" ${at(e.x,e.y,s(e.w,e.h))} aria-label="${e.key}">${esc(fmt(e.key))}</button>`;
  case'ro':return`<div class="e f" ${N} ${at(e.x,e.y,s(e.w,e.h))}>${esc(e.s)}</div>`;
  case'p':return`<div class="p" ${at(e.x,e.y,s(e.w,e.h))}></div>`;
  case'hr':return`<div class="p" ${at(e.x,e.y,'width:474px;height:0;border-radius:0')}></div>`;
  case'm':return`<button class="mm" ${N} ${e.go?`data-go="${e.go}"`:'data-msg="تعرض هذه الصفحة أرقام كل بطارية على حدة"'} ${at(e.x,e.y,s(e.w,e.h))}>${esc(e.s)}</button>`;
  case'ls':return`<div class="ls" ${N} ${at(e.x,e.y,s(e.w,e.h))}>${e.opts.map(o=>`<button data-k="${e.key}" data-t="r" data-v="${o}" class="${val==o?'on':''}">${o}</button>`).join('')}</div>`;
  case'gm':return`<button class="e f" data-k="gstd" data-t="gm" ${N} ${at(e.x,e.y,s(e.w,34))}>${esc(GMODES[V.S.gstd])}</button>`;
  case'pm':{const p=V.S.date.split('-'),c=V.S.clock.split(':'),v=[p[0],p[1],p[2],c[0],c[1]][e.part];return`<div class="e pm" ${N} ${at(e.x,e.y)}><button data-pm="${e.part}" data-d="1" aria-label="+">+</button><button class="v" data-pmv="${e.part}">${v}</button><button data-pm="${e.part}" data-d="-1" aria-label="-">−</button></div>`}
  case'up':case'dn':return`<button class="ra" ${N} data-go="${e.go}" ${at(490,e.k=='up'?54:166,'width:62px;height:62px')} aria-label="${e.k}"><svg viewBox="0 0 40 40"><path d="M20 5 35 21H26V35H14V21H5z" ${e.k=='dn'?'transform="rotate(180 20 20)"':''} fill="#fff"/></svg></button>`;
  case'x':case'ok':return`<button class="ra" ${N} data-act="${e.k}" ${at(490,e.k=='x'?244:308,'width:62px;height:58px')} aria-label="${e.k}"><svg viewBox="0 0 40 40" fill="none" stroke="#fff" stroke-width="9"><path d="${e.k=='x'?'M8 8 32 32M32 8 8 32':'M5 21 16 32 36 10'}"/></svg></button>`;
  case'en':return`<button class="en" ${N} data-go="${e.go}" ${at(446,262,'width:114px;height:112px')}>${e.s}</button>`;
  case'bt':return`<button class="bt" ${N} ${e.go?`data-go="${e.go}"`:'data-msg="هنا تختار يوماً أو شهراً أو سنة"'} ${at(e.x,e.y,s(e.w,e.h))}>${e.s}</button>`;
  case'chart':return`<div class="e" ${N} ${at(e.x,e.y+e.h/2)}><svg width="${e.w}" height="${e.h}" stroke="#dff">${[0,1,2,3,4].map(i=>`<path d="M30 ${20+i*34}H${e.w}"/>`).join('')}${Array.from({length:44},(_,i)=>{const h=135*Math.exp(-(((i-22)/9)**2))*(.8+.2*Math.sin(i*7));return`<path stroke="#5fd0ea" stroke-width="4" d="M${60+i*7} 190v-${Math.max(1,h).toFixed(0)}"/>`}).join('')}<path d="M30 10v180H${e.w}" fill="none" stroke-width="2"/></svg></div>`;
  case'home':return homeSVG();
  case'h':return`<button class="hs" ${N} ${e.go?`data-go="${e.go}"`:`data-msg="${esc(e.msg)}"`} ${at(e.x,e.y,s(e.w,e.h))} data-bx="${e.b}" aria-label="${e.s}"></button>`}
  return''}
const badge=(x,y,n)=>`<button class="n ${V.sel===n?'on':''}" data-nb="${n}" style="left:${x}px;top:${y}px" aria-label="${n}">${n}</button>`;
const rects=()=>{const b=$('.lcd').getBoundingClientRect(),k=b.width/560;return[...document.querySelectorAll('.lcd [data-n]')].map(e=>{const r=e.getBoundingClientRect();return{e,n:+e.dataset.n,x0:(r.left-b.left)/k,x1:(r.right-b.left)/k,y0:(r.top-b.top)/k,y1:(r.bottom-b.top)/k}})};
function draw(){
  const box=$('.lcd');if(!box)return;const s=SCREENS[V.scr],els=s.el(V.S);box.className='lcd'+(V.nums?' num':'')+(V.scr=='main'?' hm':'');
  box.innerHTML=(s.title?`<div class="ttl">${esc(s.title)}</div>`:'')+els.map(elHTML).join('');grab();
  if(V.nums)box.insertAdjacentHTML('beforeend',rects().filter(r=>r.e.dataset.b).map(r=>{const c=r.e.classList,h=(r.y1-r.y0)/2,bx=r.e.dataset.bx;if(bx)return badge(...bx.split(','),r.n);
    if(c.contains('m'))return badge((r.x0+r.x1)/2,r.y0-6,r.n);if(c.contains('c'))return badge(r.x0+3,r.y0+3,r.n);if(c.contains('mm')||c.contains('ra')||c.contains('ls')||c.contains('bt'))return badge(r.x0+6,r.y0+6,r.n);if(c.contains('en'))return badge(r.x0+40,r.y0+24,r.n);if(c.contains('f')||c.contains('pm'))return badge(r.x0+1,r.y0+1,r.n);return badge(r.x0<27?r.x0+4:r.x0-15,r.x0<27?r.y0-4:r.y0+h,r.n)}).join(''));
  leds()}
function leds(){const L=document.querySelectorAll('.leds i'),f=V.S.flow;if(L.length){L[0].className=f.pv>0?'on':'';L[1].className=f.gridOn?'on':'';L[2].className=f.alarm?'':'on';L[3].className=f.alarm?'red':''}}
const device=()=>`<div class="dev"><div class="leds">${['DC','AC','Normal','Alarm'].map(x=>`<span><i></i>${x}</span>`).join('')}</div><div class="fit"><div class="lcd"></div></div><div class="keys">${['Esc','Up','Down','Enter'].map(x=>`<button data-key="${x}">${x}</button>`).join('')}</div></div>`;
const fitRO=new ResizeObserver(es=>{for(const e of es)e.target.firstElementChild.style.transform=`scale(${e.contentRect.width/560})`;draw()});
function mount(){fitRO.disconnect();const f=$('.fit');if(!f)return;f.style.aspectRatio='560/374';f.firstElementChild.style.transform=`scale(${f.clientWidth/560})`;draw();fitRO.observe(f)}
const nav=id=>{if(V.dirty){revert();toast('خرجت بلا ✓، فلم يُحفظ التعديل')}V.scr=id;draw()};
const setv=(k,v)=>{if(V.S.lock)return toast('كل شيء مقفل. افتحه من Basic Setting');if(GRID.includes(k)&&!V.S.unlk)return toast('صفحات الشبكة مقفلة. حدّد Unlock Grid Setting أولاً');put(V.S,k,v);V.dirty=true;draw()};
const pass=(t,p,f)=>keypad(t,'',v=>{if(v!=p)return'كلمة السر خاطئة';f()});
const okk=()=>V.dirty?commit():toast('لم يتغيّر شيء');
app.addEventListener('click',ev=>{
  const t=ev.target,box=t.closest('.lcd'),key=t.closest('[data-key]'),s=SCREENS[V.scr];
  if(key){if(V.nums||(V.tap&&!V.find))return;const k=key.dataset.key,g=x=>{const e=s.el(V.S).find(e=>e.k==x);e&&e.go!=V.scr&&nav(e.go)};
    if(k=='Esc')s.back&&nav(s.back);else if(k=='Enter')s.back=='setup'&&okk();else g(k=='Up'?'up':'dn');return}
  if(!box)return;
  if(V.tap&&!(V.find&&t.closest('[data-go]'))){const r=box.getBoundingClientRect(),k=r.width/560;return V.tap((ev.clientX-r.left)/k,(ev.clientY-r.top)/k)}
  if(V.nums){const b=t.closest('.n');if(b)return V.pick(+b.dataset.nb);const r=box.getBoundingClientRect(),k=r.width/560,m=nearest((ev.clientX-r.left)/k,(ev.clientY-r.top)/k);return m&&V.pick(m)}
  const g=t.closest('[data-go]');if(g)return g.dataset.go==V.scr?toast('هذه آخر صفحة'):nav(g.dataset.go);
  const ms=t.closest('[data-msg]');if(ms)return toast(ms.dataset.msg);
  const ac=t.closest('[data-act]');if(ac){if(ac.dataset.act=='ok')return okk();const d=V.dirty;revert();V.scr=s.back;draw();return d&&toast('أُلغي التغيير')}
  const pm=t.closest('[data-pm]')||t.closest('[data-pmv]');if(pm){const i=+(pm.dataset.pm??pm.dataset.pmv),p=V.S.date.split('-').map(Number).concat(V.S.clock.split(':').map(Number)),lo=[2020,1,1,0,0][i],hi=[2099,12,new Date(p[0],p[1],0).getDate(),23,59][i],z=n=>String(n).padStart(2,'0'),
      w=v=>{p[i]=v;p[2]=Math.min(p[2],new Date(p[0],p[1],0).getDate());i<3?setv('date',`${p[0]}-${z(p[1])}-${z(p[2])}`):setv('clock',`${z(p[3])}:${z(p[4])}`)};
    if(V.S.lock)return setv('date');if(pm.dataset.pm)return w(p[i]+ +pm.dataset.d>hi?lo:p[i]+ +pm.dataset.d<lo?hi:p[i]+ +pm.dataset.d);return keypad(`من ${lo} إلى ${hi}`,String(p[i]),v=>{if(v===''||+v<lo||+v>hi)return`يجب أن يكون بين ${lo} و ${hi}`;w(+v)})}
  const f=t.closest('[data-k]');if(!f)return t.closest('[data-n]')&&toast('هذه قراءة فقط');const k=f.dataset.k,ty=f.dataset.t;
  if(k=='_lock')return pass('كلمة سر Lock out all changes','7777',()=>{V.S.lock=!V.S.lock;V.dirty=true;draw()});
  if(V.S.lock)return setv(k);
  if(k=='_unlk')return V.S.unlk?(V.S.unlk=V.A.unlk=false,draw()):pass('كلمة سر Unlock Grid Setting','7777',()=>{V.S.unlk=V.A.unlk=true;draw();toast('فُتحت صفحات الشبكة')});
  if(k=='_reset')return pass('كلمة سر Factory Reset','9999',()=>{const fl=V.S.flow;V.S={...clone(FACTORY),flow:fl,rst:1};V.dirty=true;commit()&&toast('عاد الجهاز إلى إعدادات المصنع')});
  if(k=='_self')return toast('هذه للمصنع فقط، وتحتاج إلى كلمة سر');
  if(ty=='c')return setv(k,!get(V.S,k));if(ty=='r')return setv(k,k=='mp'&&V.S.mp==f.dataset.v?'':f.dataset.v);
  if(ty=='gm')return setv(k,(V.S.gstd+1)%GMODES.length);
  if(GRID.includes(k)&&!V.S.unlk)return setv(k);
  if(/\.t$/.test(k))return keypad('الوقت: 4 أرقام، ساعة ودقيقة',get(V.S,k).replace(':',''),v=>{if(!/^([01]\d|2[0-4])[0-5]\d$/.test(v))return'اكتب 4 أرقام، مثل 1420';setv(k,v.slice(0,2)+':'+v.slice(2))});
  const l=lim(k);if(!l)return;keypad(`من ${l[0]} إلى ${l[1]}${l[2]}`,String(get(V.S,k)),v=>{const x=+v;if(v===''||isNaN(x)||x<l[0]||x>l[1])return`يجب أن يكون بين ${l[0]} و ${l[1]}`;setv(k,+x.toFixed(l[3]||0))},1);
});
// أقرب خانة للكبسة: جوّاها أول، وإلا الأقرب
function nearest(x,y){let best=0,bd=46,ba=1e9;for(const r of rects()){const d=Math.hypot(Math.max(r.x0-x,0,x-r.x1),Math.max(r.y0-y,0,y-r.y1)),a=(r.x1-r.x0)*(r.y1-r.y0);if(d<bd-.01||(d<=bd+.01&&a<ba&&d<46)){bd=d;ba=a;best=r.n}}return best}
function keypad(title,val,ok,dot){
  let v='',first=val;const p=$('#pop');const show=()=>{p.querySelector('.disp').textContent=v||first||' '};
  p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="لوحة الأرقام"><div class="top"><h2>${ar(title)}</h2><button class="x" data-c="x" aria-label="إغلاق">×</button></div><div class="disp"></div><p class="why" id="kerr" hidden></p><div class="pad">${[1,2,3,4,5,6,7,8,9,dot?'.':'',0,'⌫'].map(x=>x===''?'<span></span>':`<button data-c="${x}">${x}</button>`).join('')}</div><div class="row"><button class="btn go" data-c="ok">OK</button></div></div></div>`;
  show();p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(e.target.classList.contains('sheet')||c=='x'){p.innerHTML='';return}if(!c)return;
    if(c=='ok'){const r=ok(v||first);if(r){const k=$('#kerr');k.hidden=false;k.innerHTML=ar(r);v='';first='';show()}else p.innerHTML='';return}
    if(c=='⌫'){v=v?v.slice(0,-1):String(first).slice(0,-1);first=''}else if(v.length<15)v+=c;show()}}

/* ---------- لوحة التحكّم ---------- */
const KN={pv:['الشمس',0,6.5,v=>v.toFixed(1)+' kW',.1],load:['سحب البيت',0,8,v=>v.toFixed(1)+' kW',.1],vac:['فولت كهرباء الدولة',150,280,v=>Math.round(v)+' V',1]};
const SW={grid:'كهرباء الدولة',gen:'المولّد',bms:'كابل BMS'};
const panel=()=>`<section class="pan" aria-label="لوحة التحكّم">${Object.entries(KN).map(([k,[t,a,m]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="${a}" aria-valuemax="${m}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}${Object.entries(SW).map(([k,t])=>`<button class="tg" data-sw="${k}"><span>${t}</span><i></i></button>`).join('')}<p id="nt_"></p></section>`;
function power(){
  const f=V.S.flow;f.ctl={pv:f.pv,load:f.load,grid:f.gridOn,gen:false,bms:true,vac:230,...f.ctl};const c=f.ctl;V.live=true;V.force=V.A.force;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const[,a,m,sh]=KN[k],q=(c[k]-a)/(m-a);e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=sh(c[k]);e.setAttribute('aria-valuenow',c[k].toFixed(1))}
    for(const k in SW){const e=$(`[data-sw=${k}]`);e.classList.toggle('on',c[k]);e.setAttribute('aria-pressed',c[k])}};
  const sig=o=>[o.pv,o.load,o.bat,o.grid,o.gen].map(v=>v.toFixed(2)).join()+Math.round(f.soc)+o.gridOn+o.code+o.alarm+c.gen+c.vac+c.bms;
  V.flow=(dt=0,sec=0)=>{const S=V.A;
    if(S.force!==V.force){c.gen=S.force;V.auto=false;V.force=S.force}
    f.u=ocv(f.soc);const lv=vmode(S)?f.u:f.soc,go_=vmode(S)?S.genStartV:S.genStart;
    if(!f.gridOn&&S.genSignal&&S.port=='Generator Input'&&!S.genOnGrid&&S.batt!='No Batt'){if(lv>go_)V.noAuto=false;if(!c.gen&&!V.noAuto&&lv<=go_){c.gen=true;V.auto=true}else if(c.gen&&V.auto&&f.soc>=95){c.gen=false;V.auto=false}}
    else if(V.auto&&c.gen){c.gen=false;V.auto=false}
    if(f.over&&c.load<=5.3){f.over=false;f.ovt=0}
    const o=energy(S,c,f,sec);
    if(o.code&&f.code!=o.code)f.faults.unshift([{F56:'F56 DC_VoltLow_Fault',F58:'F58 BMS_Comm_Fault',F34:'F34 AC_OverCurr_Fault'}[o.code],S.date+' '+S.clock]);
    if(dt&&S.batt!='No Batt')f.soc=Math.max(0,Math.min(100,f.soc-o.bat*dt/BAT_KWH*100));
    Object.assign(f,o);const lm=V.lim&&Math.max(f.grid,f.gen)>V.lim+.03?`انتبه: السحب ${Math.max(f.grid,f.gen).toFixed(1)} kW، والاشتراك يحمل ${V.lim}. سيفصل القاطع. `:'';
    const n=$('#nt_');if(n){const h=ar(lm+(V.auto&&c.gen?'شغّل الجهاز المولّد تلقائياً. ':'')+o.note+`. البطارية ${Math.round(f.soc)}%`);if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lm||o.alarm))}
    ui();const s=sig(o);if(s!==V.sig){V.sig=s;if(/^(main|batt|bms|solar|gridr|loadr|invr|genr|info)$/.test(V.scr)&&!V.down)draw();else leds()}};
  app.querySelectorAll('.knob').forEach(e=>{const k=e.dataset.kn,[,a,m,,sp]=KN[k];let la=0;const an=ev=>{const r=e.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI};
    const rd=v=>+(Math.round(v/sp)*sp).toFixed(1),set=v=>{c[k]=Math.max(a,Math.min(m,v));V.flow()};
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);la=an(ev);e.focus({preventScroll:true})};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const n=an(ev);let d=n-la;if(d>180)d-=360;if(d<-180)d+=360;la=n;set(c[k]+d/270*(m-a))};
    e.onpointerup=e.onpointercancel=()=>{c[k]=rd(c[k]);V.flow();V.changed&&V.changed()};
    e.onkeydown=ev=>{const s={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[ev.key];if(s){ev.preventDefault();set(rd(c[k]+s*sp))}}});
  app.querySelectorAll('[data-sw]').forEach(e=>e.onclick=()=>{const k=e.dataset.sw;c[k]=!c[k];if(k=='gen'){V.auto=false;V.noAuto=!c.gen}V.flow();V.changed&&V.changed()});
  V.sig='';V.flow()}
app.addEventListener('pointerdown',e=>{if(e.target.closest('.lcd'))V.down=true});
for(const x of['pointerup','pointercancel'])addEventListener(x,()=>setTimeout(()=>{V.down=false},60));
// كل ثانية = 3 دقايق حقيقية للبطارية
setInterval(()=>{if(V.live&&!document.hidden)V.flow(.05,1)},1000);

/* ---------- الصفحات ---------- */
const go=(f,...a)=>{V.live=false;V.free=false;V.dirty=false;V.lim=0;V.auto=V.noAuto=false;V.tap=null;V.find=false;V.nums=false;V.sel=0;V.pick=null;V.changed=null;V.onNav=null;$('#pop').innerHTML='';f(...a);scrollTo(0,0)};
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
const GROUPS=[['القراءة',['main','solar','gridr','batt','bms']],['الوقت والقفل',['setup','basic']],['البطارية',['bat1','bat2','bat3','bat3b']],['System Work Mode',['work1','work2','work4']],['Grid Setting',['g1','g2','g3','g4','g5','g6']],['مدخل الـ GEN',['port1']],['Advanced Function',['fn1','wind2','par3','fn4']],['الأعطال',['info','codes1','codes2']]];
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);load(clone(FACTORY));V.scr='main';
  app.innerHTML=`${window.GATE?'<a class="bk2" href="../../app/#tools">› التطبيق</a>':''}<h1 id="ttl" style="margin:8px 0 10px">${ar('محاكي Deye 5 kW LP1')}</h1>${DM?'<p class="tag" style="margin:0 0 4px">'+GATE.tag+'</p>':''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>اسمك<input class="tx" id="nm" autocomplete="name"></label><label>رقم الواتساب (اختياري)<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">ابدأ التعلّم</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?'تابع: '+ar(LESSONS[nx].name):DM?'افتح النسخة الكاملة':p<5?'تابع المشاريع':'اعرض نتيجتك'}</button></div><div class="row"><button class="btn" id="rep">نتيجتي</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:LESSONS.length)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>الصفحات</b><span>${d} / ${DM?DM.total:LESSONS.length}</span></summary><div class="in">${GROUPS.map(([t,ids])=>{const n=ids.filter(x=>D.done[x]).length;return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${n} / ${ids.length}</span></summary>${ids.map(id=>{const i=LESSONS.findIndex(l=>l.id==id),l=LESSONS[i];return i<0?lockLi(DM.more[id]):`<button class="li ${D.done[id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`}).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>المشاريع</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-p="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):'<p class="dim">تُفتح عندما تُنهي كل الصفحات.</p>'}</details>
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة Deye. أرقام المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية. الأماكن والأرقام والأكواد من دليل SUN-5K-SG05LP1-EU، نسخة آذار 2026، وأرقام البداية من صور الدليل. وهذه تقريبية لأن الدليل لا يحدّدها: حركة فولت البطارية، وإيقاف المولّد عند 95%، والتفريغ حتى Low Batt حين يكون الجدول مطفأً، وأرقام Shutdown بالفولت، وحدّ الـ Export والـ Import، وما يحدث إذا خرجت بلا ✓. وزرّ Enter مثل ✓. صفحة Work Mode3 غير موجودة في الدليل. وLVRT محجوزة، فلم نعمل لها درساً.')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
  mount();power();
  const st=()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast('اكتب اسمك أولاً')}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);D.t0=Date.now();save();go(learn,0)};
  $('#start')?.addEventListener('click',st);
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-p]',b=>go(project,+b.dataset.p));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name='المدرّب';save();go(home);toast(D.coach?'وضع المدرّب: كل الصفحات مفتوحة':'أغلق وضع المدرّب')}});
}
function learn(i){
  const l=LESSONS[i],N=l.n.length;load({...clone(FACTORY),...l.s});V.scr=l.id;V.nums=true;
  app.innerHTML=top_(l.name,`${i+1} / ${LESSONS.length}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">السابق</button><button class="btn" id="nt">التالي</button></div><div class="row"><button class="btn go" id="quiz">اعرض الأسئلة</button><button class="btn" id="tryit">جرّبها بنفسك</button></div>`;
  mount();back();
  V.pick=n=>{V.sel=n;draw();const x=l.n[n-1];$('#exp').innerHTML=`<i>${n}</i><div><b>${ar(x[0])}</b><small>${n} من ${N}</small><p>${ar(x[1])}</p></div>`;$('#pv').disabled=n==1;$('#nt').disabled=n==N};
  V.pick(1);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=e=>{V.nums=!V.nums;load({...clone(FACTORY),...l.s});V.scr=l.id;e.target.textContent=V.nums?'جرّبها بنفسك':'أعِد الأرقام';$('#pv').disabled=$('#nt').disabled=!V.nums;if(V.nums)V.pick(V.sel);else draw()};
  $('#quiz').onclick=()=>go(quiz,i);
}
// أسئلة الصفحة + مراجعة: بيبلّش من الواجهة وبيفتّش عن خانة من صفحة قديمة
const REVIEW=LESSONS.map(l=>l.id=='main'?[]:l.tap.filter(t=>t[2]!==0&&!l.s&&!SCREENS[l.id].train&&!SCREENS[l.id].el(FACTORY).some(e=>e.n===t[0]&&(e.go||e.k=='chart'))));
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap((o,j)=>REVIEW[j].map(t=>({t,l:o,find:true})));
  const qs=[...shuffle(l.tap.map(t=>({t,l}))),...(l.go||[]).map(t=>({t,l,act:1})),...shuffle(old).slice(0,i<6?1:2)];let k=0,bad=[];
  const next=()=>{V.tap=null;V.find=false;if(k>=qs.length)return end();const it=qs[k];if(it.act)return act(it.t);const [want,label]=it.t;
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.find?'<span class="tag">مراجعة: ادخل من الواجهة وابحث عن الخانة</span>':''}<p class="q">${ar(label)}</p>`+device()+'<div id="fb"></div>';
    back();scrollTo(0,0);load({...clone(FACTORY),...it.l.s});V.scr=it.find?'main':l.id;V.nums=false;V.find=!!it.find;mount();
    V.tap=(x,y,t)=>{if(it.find&&V.scr=='main')return toast('ادخل إلى الصفحة الصحيحة أولاً');const n=nearest(x,y);if(!n)return toast('اضغط على خانة من الشاشة');
      const cur=LESSONS.find(o=>o.id==V.scr);if(!cur)return toast('هذه ليست الصفحة. ابحث في مكان آخر');
      const ok=V.scr==it.l.id&&n===want,x_=cur.n[n-1];V.tap=()=>{};V.find=false;V.sel=n;$('.lcd').insertAdjacentHTML('beforeend',badge(x,y,ok?'✓':'✗'));
      if(!ok){bad.push(label);const E=D.err[it.l.id]??={};E[label]=(E[label]||0)+1;save()}
      $('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(ok?`${x_[0]}: ${x_[1]}`:`ضغطت على ${x_[0]}${it.find?' في صفحة '+cur.name:''}. هذه: ${x_[1]}`)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})}};
  // برمجة فعلية: بيبلّش من الواجهة، ولازم ✓
  const act=t=>{const S0={...clone(FACTORY),...clone(l.s||{}),...clone(t.s||{})};load(clone(S0));V.scr=t.page?l.id:'main';V.free=true;
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div><span class="tag">برمج على الجهاز</span><p class="q">${ar(t.q)}</p>`+device()+'<div class="row"><button class="btn go" id="ck">انتهيت، افحص</button></div><div id="fb"></div>';
    back();scrollTo(0,0);V.nums=false;mount();
    $('#ck').onclick=()=>{if(V.dirty)return toast('ما زال هناك تغيير لم يُحفظ. اضغط ✓ على الجهاز أولاً');
      const A=V.A,eq=(v,w)=>Array.isArray(w)?v>=w[0]&&v<=w[1]:v===w,miss=Object.keys(t.a).filter(q=>!eq(get(A,q),t.a[q])),flat=S=>{const o={};for(const q in S)if(!['flow','unlk','rst'].includes(q)){if(q=='tou')S.tou.forEach((x,i)=>{for(const z in x)o[`tou.${i}.${z}`]=x[z]});else if(Array.isArray(S[q]))S[q].forEach((x,i)=>o[q+'.'+i]=x);else o[q]=S[q]}return o},a=flat(A),b=flat(S0),
        extra=Object.keys(a).filter(q=>a[q]!==b[q]&&!(q in t.a)&&!(t.opt||[]).includes(q)),ok=!miss.length&&!extra.length;
      if(!ok){bad.push(t.q);const E=D.err[l.id]??={};E[t.q]=(E[t.q]||0)+1;save()}
      V.free=false;V.tap=()=>{};$('#ck').parentNode.remove();$('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(ok?'الجهاز مبرمج كما هو مطلوب.':miss.length?`ما زال هناك ${miss.length} لا يطابق المطلوب.${extra.length?' وغيّرت شيئاً غير مطلوب.':''} ${t.hint||''}`:'المطلوب صحيح، لكنك غيّرت شيئاً غير مطلوب.')}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})}};
  const end=()=>{const ok=!bad.length;D.tries??={};D.tries[l.id]=(D.tries[l.id]||0)+(D.done[l.id]?0:1);if(ok)D.done[l.id]=true;save();
    if(ok){const m=i+1<LESSONS.length;if(!m&&DM)return go(pay);m?go(learn,i+1):go(project,Math.max(0,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)));return toast(m?'كلها صحيحة. هذه الصفحة التالية':'أنهيت كل الصفحات. ابدأ المشاريع')}
    app.innerHTML=top_(l.name)+`<h1 style="margin:24px 0 8px">الأخطاء: ${bad.length}</h1><p>يجب أن تكون كلها صحيحة لتنتقل. راجع الشرح لهذه الأسئلة:</p>${bad.map(b=>`<div class="miss">${ar(b)}</div>`).join('')}<div class="row"><button class="btn go" id="r">ارجع إلى الشرح</button><button class="btn" id="g">أعِد الأسئلة</button></div>`;
    back();$('#r')?.addEventListener('click',()=>go(learn,i));$('#g')?.addEventListener('click',()=>go(quiz,i));scrollTo(0,0)};
  next();
}
const initP=q=>({...clone(FACTORY),...clone(q.init),flow:{...clone(FACTORY.flow),...clone(q.init.flow)}});
function project(i){
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false};load(P.S&&!P.ok?clone(P.S):initP(q));V.scr='main';
  app.innerHTML=top_(q.name,`مشروع ${i+1} / 5`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>المطلوب ومواصفات الجهاز</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">افحص عملي</button><button class="btn" id="re">من الأول</button></div><div id="res" aria-live="polite"></div>`;
  mount();back();V.changed=()=>{P.S=clone({...V.A,flow:V.S.flow});save()};V.lim=q.lim||0;power();
  $('#re').onclick=()=>{load(initP(q));V.scr='main';P.S=null;save();V.auto=false;power();draw();$('#res').innerHTML='';toast('عاد الجهاز كما استلمته')};
  $('#chk').onclick=()=>{if(V.dirty)return toast('ما زال هناك تغيير لم يُحفظ. اضغط ✓ على الجهاز أولاً');const S=V.A,fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!c[0](S)),I=initP(q),g=GUARD.filter(k=>S[k]!==I[k]);if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(g.length)P.guard=(P.guard||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(g.length?1:0);
    if(!bad){P.ok=true;P.S=null;if(pDone()==5&&!D.t1)D.t1=Date.now();save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج بشكل صحيح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع التالي':'اعرض نتيجتك وأرسلها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صحيح ${tot-bad} من ${tot}</h2>${g.length?`<div class="miss"><b>غيّرت حماية يُمنع لمسها.</b> ${ar('زرّ «من الأول» يعيدها.')}</div>`:''}${names?fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[1])}</b><span></span></summary><p class="dim">راجع صفحة: ${ar(LESSONS.find(l=>l.id==c[2]).name)}</p></details>`).join(''):`<p>${ar('ما زالت هناك أخطاء، وسيعاود الزبون الاتصال. ابحث أكثر. بعد 3 محاولات يظهر لك مكانها.')}</p>`}`}
    $('#res').scrollIntoView({block:'start'})};
}
function reportText(){
  const name=id=>(LESSONS.find(l=>l.id==id)||{name:id}).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]),tot=E.reduce((a,b)=>a+b[1],0);
  const L=['نتيجة محاكي Deye 5 kW LP1','الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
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
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["over","Overload","over"],["surge","Over current","surge"],["uv","Under voltage","low"],["ov","Over voltage","high"],["uf","Frequency منخفضة","freq"],["of","Frequency مرتفعة","freq"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["busun","بورد الـ DC غير متوازن","bus"],["blow","فرغت البطارية","blow"],["bms","انقطع كابل BMS","comm"],["iso","عزل الألواح ضعيف","iso"],["leak","تسريب إلى الأرض","iso"],["arc","شرارة على الألواح","arc"],["can","انفلت كابل الـ Parallel","comm"],["par","انطفأ جهاز Parallel","stop"],["estop","زرّ الطوارئ","stop"],["mode","غيّر الجهاز وضعه","stop"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
