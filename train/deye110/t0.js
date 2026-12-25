window.DEMO={"total":27,"pr":["مصنع ممنوع من البيع","بيع محدود","كهرباء دولة ضعيفة","شمس مع مولّد","أفسد فنيّ قبلك كل شيء"],"more":{"gridr":"صفحة كهرباء الدولة","ver":"الإصدار والتواصل","meterr":"قراءة العدّاد","stat":"Statistics","testd":"Test Data","fault":"Fault Record","onoff":"ON / OFF","setup":"Setup","sys":"System Param","run1":"Run Param (1)","run2":"Run Param (2)","meter":"برمجة العدّاد","ofd":"تخفيف حسب الـ Frequency","qu":"Q(U)","vrt":"Voltage Ride Through","prot":"Protect Param","volt":"حدود الفولت","freqp":"حدود الـ Frequency","misc":"أرقام العودة","comm":"Comm. Param","codes1":"أعطال كهرباء الدولة والألواح","codes2":"أعطال التركيب","codes3":"أعطال الصيانة"},"pitch":"","get":[]};window.NOSAVE=1;
// Deye SUN-110K-G03: شاشة 256×128 نقطة، مرسومة 512×256. الشاشات من كتاب الجهاز (آب 2024) وكتاب Run Param للشاشة الكبيرة (نيسان 2025)
const FACTORY={date:'2026-12-24',clock:'09:15',lang:'English',bright:'Keep',delay:5,on:true,
  activeP:100,qmode:'OFF',reactP:0,pf:1,iso:'ON',rcd:'ON',selfc:60,island:'ON',meter:'OFF',limiter:'OFF',feed:0,mppt:6,
  arc:'OFF',ofd:'OFF',ufu:'OFF',pu:'OFF',wgra:20,wgras:20,vref:230,drm:'OFF',sun:'OFF',
  exp:'AVG',ct:1,mfr:'AUTO',shunt:'OFF',sqty:3,gen:'OFF',gct:1,gmfr:'AUTO',gpout:0,gcap:200,
  oS:50.5,oE:51.5,oR:50.1,oG:1,oD:0,oP:0,hvrt:'OFF',hs:0,he:0,lvrt:'OFF',ls:0,le:0,zvrt:'OFF',
  quS:30,quE:20,quT:2,quN:4,quU:'OFF',qv1:80,qv2:90,qv3:110,qv4:120,qv5:120,qv6:120,qq1:-25,qq2:0,qq3:0,qq4:25,qq5:25,qq6:25,
  std:'Custom',ov3:253,ov2:253,ov1:253,uv1:195.5,uv2:195.5,uv3:195.5,tov3:1000,tov2:1000,tov1:1000,tuv1:1000,tuv2:1000,tuv3:1000,
  of3:52,of2:52,of1:52,uf1:48,uf2:48,uf3:48,tof3:1000,tof2:1000,tof1:1000,tuf1:1000,tuf2:1000,tuf3:1000,
  vrh:250,vrl:200,frh:51.5,frl:48.5,vgrid:'230/400V',ov10:'OFF',uov:0,wad:1,rad:1,func:'485',baud:'9600',
  flow:{pv:75,load:50,grid:-23.9,gen:0,out:73.9,pvin:75,va:230,vac:230,live:true,src:'grid',state:'Normal',wait:0,faults:[['F35','2026-12-20 18:47'],['F35','2026-12-18 17:54'],['F56','2026-12-15 06:12'],['F35','2026-12-11 08:37']]}};
const STD=['Brazil','EN50549-1-PL','EN50549-1','IEC61727','Custom','VDE4105','VDE0126','Spain','CEI 0 21','G98','G99','NBT32004-B','Australia-A','Australia-B','Australia-C','New Zealand','MEA','PEA','Norway','Switerland','R25','CEI-016'];
const OO=['OFF','ON'],OPT={lang:['Chinese','English','Polski'],bright:['Keep','Delay'],qmode:['OFF','QP','PFP','QU','PF','PER'],arc:['OFF','ON','CLR'],exp:['AVG','MIN'],mfr:['AUTO','CHNT','EASTRON'],gmfr:['AUTO','CHNT','EASTRON'],shunt:['OFF','Master','Slave'],vgrid:['127/220V','220/380V','230/400V'],func:['485','Meter'],baud:['9600','115200'],std:STD};
for(const k of'iso rcd island meter limiter ofd ufu pu drm sun gen hvrt lvrt zvrt quU ov10'.split(' '))OPT[k]=OO;
// [أقل، أعلى، خطوة، وحدة، منازل]
const LIM={delay:[5,99,5,'S'],activeP:[0,110,1,'%'],reactP:[-100,100,1,'%',1],pf:[-1,1,.01,'',3],selfc:[0,1000,10,'S'],feed:[0,100,1,'%'],mppt:[1,6,1,''],wgra:[.1,50,.5,'%',1],wgras:[.1,50,.5,'%',1],vref:[80,260,1,'V',1],ct:[1,1000,1,''],gct:[1,1000,1,''],sqty:[1,16,1,''],gpout:[0,110,1,'%'],gcap:[1,999,1,' KW',1],oS:[45,65,.1,'Hz',2],oE:[45,65,.1,'Hz',2],oR:[45,65,.1,'Hz',2],oG:[.3,300,.1,'%',2],oD:[0,1000,1,'S'],oP:[0,2000,1,'S',1],quS:[0,130,1,'%',1],quE:[0,130,1,'%',1],quT:[0,1000,1,'s'],quN:[2,6,1,''],vrh:[0,300,.5,'V',1],vrl:[0,300,.5,'V',1],frh:[45,65,.1,'Hz',1],frl:[45,65,.1,'Hz',1],uov:[0,20,.1,'%',1],wad:[1,99,1,''],rad:[1,99,1,'']};
const ks=(s,l)=>s.split(' ').forEach(k=>LIM[k]=l);
ks('hs he ls le',[0,150,1,'%',1]);ks('qv1 qv2 qv3 qv4 qv5 qv6',[0,120,1,'%',1]);ks('qq1 qq2 qq3 qq4 qq5 qq6',[-60,60,1,'%',1]);ks('ov3 ov2 ov1 uv1 uv2 uv3',[100,300,.5,'V',1]);ks('tov3 tov2 tov1 tuv1 tuv2 tuv3 tof3 tof2 tof1 tuf1 tuf2 tuf3',[0,10000,50,'ms']);ks('of3 of2 of1 uf1 uf2 uf3',[45,65,.1,'Hz',2]);
/* it = خانات بتوصلها بالكبس. mk: 'c' إشارة 《 ، 'u' خط تحت */
const T=(x,y,s,o={})=>({x,y,s,...o}),I=(x,y,s,o={})=>({x,y,s,...o}),Q=(x,y,s,key,vx,n,o={})=>({x,y,s,key,vx,n,...o});
const OKC=(y,x1=100,x2=290,n=[])=>[I(x1,y,'OK',{act:'ok',n:n[0]}),I(x2,y,'Cancel',{act:'x',n:n[1]})],BK=(x,y,n)=>I(x,y,'Back',{act:'x',keep:1,n});
const kw=v=>v.toFixed(1),bars=(x,y,w,h,a)=>({k:'bars',x,y,w,h,a}),DAY=[0,0,0,0,0,0,1,2,3,4,8,12,14,17,18,17,18,18,15,13,10,8,3,1,0,0,0,0].map(v=>v/18);
const sub=(p,a,b)=>[a,b].flatMap((c,j)=>c.map((r,i)=>r));
const homeEl=S=>{const f=S.flow;return[T(36,18,kw(f.out)+'Kw',{n:1}),T(146,18,'SN-01'),T(252,18,S.date),T(402,18,S.clock+':00',{n:2}),{k:'hr',y:31,x:32,w:448},T(32,56,'Power:'),T(232,56,f.out.toFixed(2)+'Kw',{r:1,n:3}),T(32,90,'Day   :'),T(232,90,'295kWh',{r:1,n:4}),T(32,124,'Total :'),T(232,124,'25 MWh',{r:1,n:5}),T(32,158,'State  :',{n:6}),T(32,192,f.state||'Normal',{n:-6}),T(246,44,'P - 110 Kw',{z:17}),bars(246,62,230,114,DAY),...[0,6,12,18,24].map((s,i)=>T(243+i*54,192,String(s),{z:16})),T(32,236,'ID:2612240110',{n:7}),T(210,236,'PF:'+(f.out>.1?S.pf.toFixed(3):'0.000'),{n:8}),T(400,236,'Flash')]};
const RUN='MENU》Setup》Run  Param';
const SCREENS={
 face:{train:1,el:homeEl},
 home:{dn:'input',up:'meterr',ent:'menu',el:homeEl},
 input:{dn:'gridr',up:'home',ent:'menu',back:'home',el:S=>{const p=S.flow.pvin||0;return[T(32,18,'RUN'),T(480,18,'Input',{r:1}),{k:'hr',y:31,x:32,w:448},...[1,2,3,4,5,6].flatMap((i,j)=>{const w=j<S.mppt?p/6:0,v=p>.3?612-j*3:0,y=54+j*33;return[T(32,y,'PV'+i,{n:j?-1:1}),T(100,y,'V : '+v.toFixed(1)+'V',{n:j?-2:2}),T(240,y,'I : '+(v?w*1000/v:0).toFixed(1)+'A',{n:j?-3:3}),T(356,y,'P : '+w.toFixed(1)+'KW',{n:j?-4:4})]})]}},
 gridr:{dn:'ver',up:'input',ent:'menu',back:'home',el:S=>{const f=S.flow,a=f.out*1000/3/(f.va||230);return[T(32,18,'RUN'),T(480,18,'Grid',{r:1}),{k:'hr',y:31,x:32,w:448},...['a','b','c'].flatMap((p,j)=>[T(32,58+j*30,`U${p} : ${(f.va||0).toFixed(1)}V`,{n:j?-1:1}),T(480,58+j*30,`I${p} : ${a.toFixed(1)}A`,{r:1,n:j?-2:2})]),T(32,166,'Grid Freq : '+(f.va?'50.00':'0.00')+'Hz',{n:3}),T(32,196,'PF : '+(f.out>.1?S.pf.toFixed(3):'0.000'),{n:4})]}},
 ver:{dn:'meterr',up:'gridr',ent:'menu',back:'home',el:S=>[T(32,18,'RUN'),{k:'hr',y:31,x:32,w:448},T(184,108,'Total DC Power:'),T(336,148,Math.round((S.flow.pvin||0)*1000)+'W',{r:1,n:1}),{k:'hr',y:208,x:32,w:448},T(32,224,'Lcd0196',{n:2}),T(140,224,'Inv1400',{n:3}),{k:'dot',x:432,y:224,n:4},{k:'dot',x:460,y:224,n:5}]},
 meterr:{dn:'home',up:'ver',ent:'menu',back:'home',el:S=>{const f=S.flow,m=S.meter=='ON';return[T(32,18,'PARAMETR'),T(480,18,'Meter',{r:1}),{k:'hr',y:31,x:32,w:448},T(480,48,'SN: '+(m?1:0),{r:1,n:1}),T(32,66,'Meter Power:',{n:2}),T(224,66,(m?Math.round((f.grid||0)*1000):0)+'W',{n:-2}),T(32,96,'Load  Power:',{n:3}),T(224,96,(m?Math.round((f.load||0)*1000):0)+'W',{n:-3}),T(144,128,'Day'),T(410,128,'Total'),...[['ImpEp','12.50','810.4'],['ExpEp','0.00','36.2'],['LoadEp','298.1','9420']].flatMap(([s,a,b],j)=>[T(32,158+j*31,s+' :',{n:4+j}),T(130,158+j*31,(m?a:'0.00')+'kWh',{n:-4-j}),T(466,158+j*31,(m?b:'0.00')+'kWh',{r:1,n:-4-j})])]}},
 menu:{back:'home',mk:'c',title:'MENU',it:()=>[I(148,62,'Statistics',{go:'stat',n:1}),I(148,96,'Fault Record',{go:'fault',n:2}),I(148,130,'ON/OFF',{go:'onoff',n:3}),I(148,164,'Setup',{go:'setup',n:4})]},
 stat:{back:'menu',mk:'c',title:'MENU》Statistics',it:()=>[I(32,60,'E-Day',{go:'eday',n:1}),I(32,94,'E-Month',{go:'emonth',n:2}),I(32,128,'E-Year',{go:'eyear',n:3}),I(314,60,'E-History',{go:'ehist',n:4}),I(314,94,'Test Data',{go:'testd',n:5})]},
 eday:{back:'stat',title:'MENU》Statistics》E-Day',el:S=>[T(184,50,`<${S.date}>`),T(98,86,'110Kw'),bars(132,100,232,116,DAY),...[0,6,12,18,24].map((s,i)=>T(130+i*55,234,String(s),{z:17}))]},
 emonth:{back:'stat',title:'MENU》Statistics》E-Month',el:()=>[T(120,50,'2026-12  1-10  20  31 <>'),T(32,86,'1MWh'),bars(50,100,430,116,[.9,.42,.25,.18,.84,.7,.8,.73,.55,.18]),...[...Array(10).keys()].map(i=>T(62+i*42,234,String(i+1).padStart(2,'0'),{z:16}))]},
 eyear:{back:'stat',title:'MENU》Statistics》E-Year',el:()=>[T(210,50,'<2026>'),T(32,86,'20MWh'),bars(50,100,430,116,[.4,.5,.65,.8,.95,1,1,.95,.8,.6,.45,.35]),...[...Array(12).keys()].map(i=>T(56+i*36,234,String(i+1).padStart(2,'0'),{z:15}))]},
 ehist:{back:'stat',title:'MENU》Statistics》E-History',el:()=>[T(196,50,'<2021-2030>'),T(32,86,'200MWh'),bars(50,100,430,116,[0,0,0,.1,.8,.75,0,0,0,0]),...[...Array(10).keys()].map(i=>T(62+i*42,234,String(21+i),{z:16}))]},
 testd:{back:'stat',el:()=>[...[['PV1','19186'],['PV2','19198'],['HV','24362'],['GFD','9119'],['DiL','36'],['AVL','-2'],['126','287'],['1k2','6'],['146','0']].flatMap(([a,b],i)=>[T(22,18+i*27,a+' :',{z:17,n:a=='DiL'?1:0}),T(164,18+i*27,b,{r:1,z:17,n:a=='DiL'?-1:0})]),...[['1k3','11126'],['1k4','11140'],['1k5','16666'],['1k6','2927'],['vHV','24362'],['BSn','12218'],['ofA','2065'],['ofB','2653'],['148','0']].flatMap(([a,b],i)=>[T(190,18+i*27,a+' :',{z:17,n:a=='vHV'?2:0}),T(332,18+i*27,b,{r:1,z:17,n:a=='vHV'?-2:0})]),...[['ofC','2057'],['137','2145'],['138','2248'],['139','1497'],['140','0'],['141','0'],['142','0'],['143','0'],['144','0']].flatMap(([a,b],i)=>[T(358,18+i*27,a+' :',{z:17}),T(498,18+i*27,b,{r:1,z:17})])]},
 fault:{back:'menu',title:'MENU》Fault Record',el:S=>{const f=S.flow;return[T(32,58,'Fault     :',{n:1}),T(206,58,f.code?f.code+' '+S.date+' '+S.clock:'',{n:-1}),T(32,94,'History :',{n:2}),...f.faults.slice(0,4).flatMap((r,i)=>[T(152,94+i*35,String(i+1),{n:-2}),T(206,94+i*35,r[0],{n:i?-3:3}),T(256,94+i*35,r[1],{n:i?-4:4})])]}},
 onoff:{back:'menu',mk:'c',title:'MENU》ON/OFF',it:()=>[I(172,80,'Turn   ON',{go:'ton',n:1}),I(172,132,'Turn   OFF',{go:'toff',n:2})]},
 ton:{back:'onoff',mk:'c',title:'MENU》ON/OFF》Turn ON',el:()=>[T(82,130,'Turn   ON')],it:()=>[I(226,98,'OK',{act:'on',n:1}),I(226,164,'Cancel',{act:'x',n:2})]},
 toff:{back:'onoff',mk:'c',title:'MENU》ON/OFF》Turn OFF',el:()=>[T(82,130,'Turn   OFF')],it:()=>[I(226,98,'OK',{act:'off',n:1}),I(226,164,'Cancel',{act:'x',n:2})]},
 setup:{back:'menu',mk:'c',title:'MENU》Setup',it:()=>[I(158,66,'System   Param',{go:'sys',n:1}),I(158,106,'Run        Param',{go:'run1',pw:1,n:2}),I(158,146,'Protect  Param',{go:'prot',pw:1,n:3}),I(158,186,'Comm.  Param',{go:'comm',n:4})]},
 sys:{back:'setup',mk:'c',title:'MENU》Setup 》System   Param',it:()=>[I(158,58,'Time Set',{go:'time',n:1}),I(158,96,'Language Set',{go:'lang',n:2}),I(158,136,'Display Set',{go:'disp',n:3}),I(158,176,'Factory data reset',{go:'freset',pw:1,n:4}),I(158,214,'Setting Restore',{go:'srest',pw:1,n:5})]},
 time:{back:'sys',mk:'u',title:'Time Set',el:()=>[T(166,104,'-'),T(206,104,'-'),T(306,104,':'),T(346,104,':00')],it:S=>{const p=S.date.split('-').concat(S.clock.split(':'));return[...[112,176,216,276,316].map((x,i)=>I(x,104,p[i],{part:i,n:i<3?(i?-1:1):i==3?2:-2})),I(90,188,'OK',{act:'ok',n:3}),I(384,188,'Cancel',{act:'x',n:4})]}},
 lang:{back:'sys',mk:'c',title:'Lauguage Set',it:()=>['Chinese','English','Polski'].map((s,i)=>I(60,100+i*42,s=='Chinese'?'简体中文':s,{set:['lang',s],n:i?-1:1}))},
 disp:{back:'sys',mk:'u',title:'Display Set',it:()=>[Q(52,74,'Brightness','bright',230,1),Q(52,110,'Delay time','delay',230,2),...OKC(178,52,310)]},
 freset:{back:'sys',mk:'c',title:'Factory data reset',it:()=>[I(52,82,'Confirm to reset',{act:'reset',n:1}),I(52,140,'Cancel',{act:'x',n:2})]},
 srest:{back:'sys',mk:'c',title:'Setting Restore',it:()=>[I(52,82,'Confirm to restore',{act:'reset',n:1}),I(52,140,'Cancel',{act:'x',n:2})]},
 run1:{back:'setup',mk:'u',grp:'run',nx:'run2',title:RUN,it:()=>[['ActiveP','activeP'],['QMode','qmode','qu'],['ReactP','reactP'],['PF','pf'],['Fun_ISO','iso','-'],['Fun_RCD','rcd','-']].map(([s,k,lg],i)=>Q(32,56+i*29,s,k,194,i+1,{lg})).concat([['SelfCheck','selfc'],['Island','island'],['Meter','meter','meter'],['Limiter','limiter'],['Feed_In','feed'],['MPPT Num','mppt']].map(([s,k,lg],i)=>Q(236,56+i*29,s,k,414,i+7,{lg})),OKC(236,100,266,[13,14]))},
 run2:{back:'setup',mk:'u',grp:'run',pv:'run1',title:RUN,it:()=>[['ARC','arc','-'],['OFDerate','ofd','ofd'],['UFUprate','ufu','-'],['PU','pu','-'],['WGra','wgra'],['WGraStr','wgras']].map(([s,k,lg],i)=>Q(32,56+i*29,s,k,194,i+1,{lg})).concat(Q(236,56,'Vref','vref',414,7),I(236,85,'PowerLimit',{lg:'-',n:8}),I(236,114,'VoltageRT',{lg:'vrt',n:9}),Q(236,143,'DRM','drm',414,10),Q(236,172,'Sunspec','sun',414,11),OKC(236,100,266))},
 meter:{back:'run1',mk:'u',grp:'run',title:'MENU Setting',it:()=>[['Exp_Mode','exp'],['CT_Ratio','ct'],['MFR','mfr'],['FeedIn','feed'],['Shunt','shunt'],['ShuntQTY','sqty']].map(([s,k],i)=>Q(32,58+i*29,s,k,204,i+1)).concat([['Generator','gen'],['G.CT','gct'],['G.MFR','gmfr'],['G.Pout','gpout'],['G.Cap','gcap']].map(([s,k],i)=>Q(236,58+i*29,s,k,424,i+7)),BK(102,236,12))},
 ofd:{back:'run2',mk:'u',grp:'run',title:'OverFrequenceDerate',it:()=>[['StartPoint','oS'],['StopPoint','oE'],['RecoverPoint','oR'],['RecoverGradient','oG'],['RecoverDelay','oD'],['ResponseDelay','oP']].map(([s,k],i)=>Q(32,58+i*29,s,k,300,i+1)).concat(BK(102,236))},
 vrt:{back:'run2',mk:'u',grp:'run',title:'Voltage Ride Through',it:()=>[['HVRT','hvrt',1],['Vstart','hs',2],['Vstop','he',-2]].map(([s,k,n],i)=>Q(32,58+i*30,s,k,224,n)).concat([['LVRT','lvrt',3],['Vstart','ls',4],['Vstop','le',-4],['ZVRT','zvrt',5]].map(([s,k,n],i)=>Q(248,58+i*30,s,k,414,n)),OKC(232,100,262))},
 qu:{back:'run1',mk:'u',grp:'run',title:'QU Setting',it:()=>[Q(32,58,'Start','quS',194,1),Q(32,90,'RmpTime','quT',194,2),I(32,122,'Curve',{go:'quc',n:3}),Q(254,58,'Stop','quE',414,4),Q(254,90,'PtUsed','quN',414,5),Q(254,122,'Uref','quU',414,6),BK(102,224)]},
 quc:{back:'qu',mk:'u',grp:'run',title:'QU Setting',it:()=>[1,2,3,4,5,6].map(i=>Q(32,30+i*28,'V'+i,'qv'+i,194,i>1?-1:1)).concat([1,2,3,4,5,6].map(i=>Q(254,30+i*28,'Q'+i,'qq'+i,414,i>1?-2:2)),BK(102,236))},
 prot:{back:'setup',mk:'c',title:'MENU》Setup》Protect Param',it:()=>[I(32,58,'GridStandard',{go:'std',n:1}),I(32,90,'Advanced',{go:'volt',n:2})]},
 std:{back:'prot',mk:'c',grp:'std',title:'Standard',win:6,it:S=>STD.map((s,i)=>I(62,58+i*28,s,{set:['std',s],rad:1,n:i?-1:1})).concat(OKC(230,100,294,[2,3]))},
 volt:{back:'prot',mk:'u',grp:'adv',nx:'freqp',title:'- VoltageTriping',tr:1,it:()=>['ov3','ov2','ov1','uv1','uv2','uv3'].map((k,i)=>Q(48,56+i*28,k.toUpperCase().slice(0,2)+'_'+k[2],k,224,i<3?(i?-1:1):i>3?-2:2)).concat(['tov3','tov2','tov1','tuv1','tuv2','tuv3'].map((k,i)=>Q(270,56+i*28,'T'+k.slice(1,3)+'_'+k[3],k,470,i?-3:3)),OKC(236,100,294))},
 freqp:{back:'prot',mk:'u',grp:'adv',pv:'volt',nx:'misc',title:'- FrequencyTriping',tr:1,it:()=>['of3','of2','of1','uf1','uf2','uf3'].map((k,i)=>Q(48,56+i*28,k.toUpperCase().slice(0,2)+'_'+k[2],k,224,i<3?(i?-1:1):i>3?-2:2)).concat(['tof3','tof2','tof1','tuf1','tuf2','tuf3'].map((k,i)=>Q(270,56+i*28,'T'+k.slice(1,3)+'_'+k[3],k,470,i?-3:3)),OKC(236,100,294))},
 misc:{back:'prot',mk:'u',grp:'adv',pv:'freqp',title:'- Miscellaneous',tr:1,it:()=>[['Vrc_H','vrh',1],['Vrc_L','vrl',2],['Frc_H','frh',3],['Frc_L','frl',-3],['VGrid','vgrid',4],['OV10Min','ov10',5]].map(([s,k,n],i)=>Q(48,56+i*28,s,k,238,n)).concat(Q(270,56,'Uov','uov',440,6),OKC(236,100,294))},
 comm:{back:'setup',mk:'u',title:'MENU》Setup》Comm.Param',el:()=>[T(30,66,'WIFI-SET'),T(290,66,'485-SET')],it:()=>[Q(32,112,'Address :','wad',170,1),Q(246,112,'Address :','rad',416,2),Q(292,164,'Func :','func',416,3),Q(292,212,'Baud :','baud',444,4)]},
 pass:{title:'',el:()=>[T(256,86,'PassWord',{m:1,z:26})],it:()=>[]},
 codes1:{train:1,el:()=>codeEl(0,9)},codes2:{train:1,el:()=>codeEl(9,18)},codes3:{train:1,el:()=>codeEl(18,27)}
};
const CODES=['F35 No AC grid','F41 AC over voltage','F42 AC low voltage','F47 AC over frequency','F48 AC lower frequency','F24 DC insulation failure','F16 AC leakage (300mA)','F56 DC busbar too low','F55 DC busbar too high','F01 DC polarity reverse','F02 DC insulation permanent','F04 Ground fault GFDI','F13 Phase loss','F20 DC over current','F23 AC leakage (sudden 30mA)','F63 ARC fault','F64 Heat sink high temp','F22 Crash stop','F05 Read memory error','F10 12V supply failure','F15 AC firmware over current','F18 AC over current HW','F26 DC busbar unbalanced','F30 AC main contactor','F31 Relay open circuit','F39 AC over current','F06 Write memory error'];
const codeEl=(a,b)=>[T(20,16,'Fault Record',{z:18}),{k:'hr',y:29,x:16,w:480},...CODES.slice(a,b).map((s,i)=>T(44,44+i*24.4,s,{n:i+1,z:19}))];

;
// On-Grid: بلا دولة أو موتور ما بيعطي شي. كلو بالـ kW
const PN=110;
function energy(S,c,f,sec=0){
  const o={pvin:0,out:0,load:c.load,grid:0,gen:0,code:'',alarm:false,bad:false,note:'',state:'Normal',va:0,live:false,src:''},N=[],pv=c.dc?c.pv:0;
  o.live=pv>.3;const src=c.grid?'grid':c.gen?'gen':'';o.src=src;o.va=src=='grid'?c.vac:src?230:0;
  const lo=Math.max(S.uv1,S.uv2,S.uv3),hi=Math.min(S.ov1,S.ov2,S.ov3),v=o.va;
  let ok=src&&v>lo&&v<hi;if(ok&&f.trip&&(v>S.vrh||v<S.vrl))ok=false;
  if(!src)o.code='F35';else if(!ok)o.code=v>=hi||v>S.vrh?'F41':'F42';
  if(!o.live)o.code='';if(!ok&&o.live)f.trip=!!src&&(v<=lo||v>=hi)||(f.trip&&!!src);if(ok)f.trip=false;
  const run=ok&&o.live&&S.on;
  if(!run)f.wait=S.selfc;else if(f.wait>0){f.wait=Math.max(0,f.wait-sec*20)}
  const go=run&&!(f.wait>0);
  if(go){let p=Math.min(pv*.985,PN*S.activeP/100);const max=p,ze=S.meter=='ON'||S.limiter=='ON';
    if(src=='grid'){if(ze)p=Math.min(p,c.load+PN*S.feed/100);o.grid=c.load-p;
      N.push(p>=c.load+.5?`الشمس تغطّي السحب كلّه، و${(p-c.load).toFixed(1)} kW تُباع لكهرباء الدولة`:p>=c.load-.5?'الشمس تغطّي السحب كلّه':'الشمس وكهرباء الدولة تغذّيان معاً');
      if(ze&&max-p>1)N.push('هناك شمس فائضة، والجهاز يخفّضها ليبقى ضمن البيع المسموح');else if(pv*.985-max>1)N.push(`ActiveP يحدّد الجهاز على ${S.activeP}%`)}
    else{const g=S.meter=='ON'&&S.gen=='ON';if(g)p=Math.min(p,Math.max(0,c.load-S.gcap*S.gpout/100));o.gen=c.load-p;
      if(o.gen<-.5){o.bad=true;N.push(`خطر: ${(-o.gen).toFixed(1)} kW تعود إلى المولّد! يجب Meter وGenerator على ON`)}else{N.push('الشمس والمولّد يغذّيان معاً');if(!g){o.bad=true;N.push('انتبه: Generator OFF، فالمولّد غير محمي إذا انخفض السحب')}else if(max-p>1)N.push(`الشمس مخفّضة ليبقى المولّد على ${Math.min(c.load,S.gcap*S.gpout/100).toFixed(0)} kW على الأقل`)}}
    o.out=p;o.pvin=p/.985}
  else{o.pvin=0;if(src=='grid'||src=='gen'){o[src]=c.load}else o.load=0;
    o.state=!o.live?'':!S.on?'OFF':o.code?'FAULT '+o.code:`Checking ${Math.ceil(f.wait)}S`;
    N.push(!o.live?(!c.dc?'الـ DC Switch مطفأ، فالشاشة مطفأة':'لا توجد شمس، فالشاشة مطفأة كما في كل ليلة'):!src?'كهرباء الدولة مقطوعة. الـ On-Grid لا يعمل وحده، مع وجود الشمس. المصنع مطفأ':!S.on?'الجهاز مطفأ من ON/OFF':o.code=='F41'?`فولت ${v}V مرتفع، وفصل الجهاز`:o.code=='F42'?`فولت ${v}V منخفض، وفصل الجهاز`:'الجهاز يفحص نفسه قبل أن يتّصل');
    if(!o.live||src)src&&N.push(src=='grid'?'المصنع على كهرباء الدولة':'المصنع على المولّد')}
  if(c.gen&&c.grid)N.push('المولّد يعمل بلا حمل');
  if(S.island=='OFF'&&o.live){o.bad=true;N.push('خطر: حماية Island مطفأة')}
  o.alarm=!!o.code;o.note=N.join('. ');return o}

;
const LESSONS=[{id:'face',name:'واجهة الجهاز والأزرار',
 n:[['لمبة DC','هناك شمس تصل من الألواح.'],['لمبة AC','كهرباء الدولة موجودة وموصولة.'],['لمبة Normal','الجهاز يعطي. هذه هي التي يجب أن تكون مضاءة في النهار.'],['لمبة Alarm','حمراء: يوجد عطل. انظر الكود على الشاشة.'],['الشاشة','ليست شاشة لمس. ومن دون شمس تنطفئ، وهذا طبيعي.'],['Up','إلى الأعلى، أو يزيد الرقم.'],['Down','إلى الأسفل، أو ينقص الرقم.'],['Esc','تعود إلى الخلف.'],['Enter','تدخل وتثبّت. واستمر بالضغط عليها في بعض الخانات لتفتح صفحة داخلية.']],
 tap:[[3,'أيّ لمبة تخبرك أن الجهاز يعطي الآن؟'],[2,'كهرباء الدولة مقطوعة. أيّ لمبة خضراء تنطفئ بسبب الانقطاع نفسه؟'],[4,'فصل الجهاز بسبب فولت كهرباء الدولة. أيّ لمبة تُضاء؟'],[1,'في الصباح الباكر، تريد أن تعرف إن بدأت الألواح تعطي. أيّ لمبة؟'],[9,'بأيّ زرّ تدخل إلى صفحة العدّاد الداخلية إذا استمررت بالضغط؟'],[8,'دخلت صفحة بالخطأ. بأيّ زرّ تخرج؟'],[5,'الزبون: «الشاشة مطفأة ليلاً، لقد تعطّلت!». أين تشير له وتخبره أن هذا طبيعي؟']]},
{id:'home',name:'الصفحة الرئيسية',
 n:[['القدرة في الأعلى','كم يعطي الجهاز الآن.'],['الساعة','وقت الجهاز. إحصاءات الأيام تعمل وفقه.'],['Power','القدرة نفسها برقمين بعد الفاصلة.'],['Day','إنتاج اليوم.'],['Total','كل الإنتاج منذ أول يوم.'],['State','حالة الجهاز: يعمل، أو متوقّف، أو كود العطل.'],['ID','رقم الجهاز. للكفالة والمراقبة.'],['PF','الـ Power Factor.']],
 tap:[[6,'الجهاز لا يعطي مع وجود الشمس. أيّ سطر يخبرك بالسبب؟'],[4,'يسأل الزبون كم أعطى اليوم. أين؟'],[5,'تريد معرفة كم أعطى الجهاز منذ تركيبه. أين؟'],[7,'طلبت الشركة رقم الجهاز. أين؟'],[3,'أين ترى كم يعطي الآن؟'],[8,'سألت شركة الكهرباء عن الـ Power Factor. أين؟'],[2,'الإنتاج مكتوب على يوم خاطئ. ماذا تفحص هنا؟']]},
{id:'input',name:'صفحة الألواح',
 n:[['PV1 إلى PV6','6 MPPT. على كل واحد حتى 4 String.'],['V','فولت الـ String. الحدّ الأعلى 1000V. الأفضل بين 550 و850.'],['I','الأمبير. الحدّ الأعلى 40A لكل MPPT.'],['P','قدرة كل MPPT.']],
 tap:[[1,'هناك String مفصول. أين تعرف أيّ MPPT؟'],[2,'تخشى أن تكون قد ركّبت ألواحاً زائدة على الـ Series. أيّ رقم تفحص؟'],[3,'فيوز String محروق. الفولت طبيعي، لكن أيّ رقم سيكون أقل من غيره؟'],[4,'أين قدرة كل MPPT على حدة؟']]},
{id:'menu',name:'القائمة',
 n:[['Statistics','رسوم الإنتاج.'],['Fault Record','آخر 4 أعطال.'],['ON/OFF','التشغيل والإيقاف من الشاشة.'],['Setup','كل البرمجة.']],
 tap:[[2,'فصل الجهاز أمس. أين ترى السبب؟'],[3,'تريد إيقاف الجهاز قبل الصيانة. أين؟'],[4,'تريد برمجة العدّاد. أين تدخل؟'],[1,'يريد الزبون رؤية رسم الشهر. أين؟']]}];
const PROJECTS=[];
const GUARD='iso rcd island ov1 ov2 ov3 of1 of2 of3 uf1 uf2 uf3 std'.split(' ');

;

;
{
const $=s=>document.querySelector(s), app=$('#app'), WA='96179434479', KEY='deye110og-v1';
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
/* ---------- الجهاز: مش لمس، 4 كبسات ---------- */
const V={S:null,A:null,scr:'home',c:0,ed:null,nums:false,sel:0,tap:null,changed:null,dirty:false,free:false,pw:false,pin:null};window.V_=V;
const load=S=>{V.S=S;V.A=clone({...S,flow:null});V.dirty=false;V.ed=null;V.c=0;V.pin=null};
const revert=()=>{const f=V.S.flow;V.S=clone(V.A);V.S.flow=f;V.dirty=false};
const commit=m=>{if(window.NOSAVE&&!V.free){revert();noSave();return false}V.A=clone({...V.S,flow:null});V.dirty=false;toast(m||'حُفظ');V.live&&V.flow();V.changed&&V.changed();return true};
const fv=(k,v)=>{const l=LIM[k];if(k=='wad'||k=='rad')return String(v).padStart(2,'0');return l?v.toFixed(l[4]||0)+l[3]:v};
const at=(x,y,z='')=>`style="left:${x}px;top:${y}px;${z}"`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let DOTS=[];const dots=()=>{const q=calm?.5:performance.now()%2200/2200;for(const[c,p,n]of DOTS){const o=p.getPointAtLength(n*q);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}};
const grab=()=>{DOTS=[...document.querySelectorAll('.flw .dot')].map(c=>{const p=c.previousElementSibling;return[c,p,p.getTotalLength()]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
const items=()=>SCREENS[V.scr].it?.(V.S)||[];
const N=e=>e.n?`data-n="${Math.abs(e.n)}"${e.n>0?' data-b="1"':''}`:'';
function draw(){
  const box=$('.lcd');if(!box)return;const s=SCREENS[V.scr],f=V.S.flow,dead=V.live&&f.live===false;box.className='lcd'+(dead?' dead':'');
  let h='';const tx=e=>`<div class="e ${e.m?'m':e.r?'r':''}" ${N(e)} ${at(e.x,e.y,e.z?`font-size:${e.z}px`:'')}>${esc(e.s)}</div>`;
  if(!dead){
    if(s.title)h+=s.tr?tx(T(250,18,s.title))+`<i class="hr" ${at(32,31,'width:448px')}></i>`:tx(T(32,18,s.title))+`<i class="hr" ${at(32,31,'width:448px')}></i>`;
    for(const e of s.el?.(V.S)||[])h+=e.k=='hr'?`<i class="hr" ${at(e.x,e.y,`width:${e.w}px`)}></i>`:e.k=='dot'?`<i class="dt" ${N(e)} ${at(e.x,e.y)}></i>`:e.k=='bars'?`<svg class="br" ${at(e.x,e.y,`width:${e.w}px;height:${e.h}px`)} viewBox="0 0 ${e.w} ${e.h}"><path d="M10 0H1V${e.h-1}H${e.w}M1 ${e.h*.25}h9M1 ${e.h*.5}h9M1 ${e.h*.75}h9" fill="none" stroke="#11181c" stroke-width="2"/>${e.a.map((v,i)=>{const w=(e.w-8)/e.a.length,b=e.a.length>20?w-1.5:12;return`<rect x="${6+i*w+(w-b)/2}" y="${e.h-1-v*(e.h-8)}" width="${b}" height="${v*(e.h-8)}"/>`}).join('')}</svg>`:tx(e);
    if(V.scr=='pass')h+=(V.pin||[0]).concat([0,0,0]).slice(0,4).map((d,i)=>{const k=(V.pin||[0]).length-1;return`<div class="e m pd ${i==k?'inv':''}" ${at(196+i*40,136)}>${i==k?d:'*'}</div>`}).join('');
    let it=items(),off=0;if(s.win){const c=V.c<STD.length?V.c:STD.length-1;off=Math.floor(c/s.win)*s.win}
    it.forEach((e,i)=>{let y=e.y;if(s.win&&i<STD.length){if(i<off||i>=off+s.win)return;y-=off*28}
      const cur=i==V.c&&!V.nums&&!V.tap,ed=cur&&V.ed;const val=e.key?fv(e.key,ed?V.ed.v:V.S[e.key]):'';const lab=ed&&'part'in e?String(V.ed.v).padStart(e.part?2:4,'0'):e.s;
      const w=e.vx?e.vx-e.x:0,n=s.win&&i<STD.length?`data-n="1"${i==off?' data-b="1"':''}`:N(e);
      h+=`<div class="it ${cur&&s.mk=='u'?'u':''} ${s.mk=='c'&&i<99?'cu':''}" ${n} ${at(e.x,y,w?`width:${w}px`:'')}>${e.rad?`<i class="rd ${V.S[e.set[0]]==e.set[1]?'on':''}"></i>`:''}<span class="${ed&&'part'in e?'inv':''}">${esc(lab)}</span>${e.key?`<b class="${ed?'inv':''}">${esc(val)}</b>`:''}${cur&&s.mk=='c'?'<em>《</em>':''}</div>`})}
  box.innerHTML=h;
  const d=$('.dev');d.querySelectorAll(':scope>.n').forEach(x=>x.remove());for(const e of d.querySelectorAll('[data-f]')){if(V.scr=='face'){e.dataset.n=e.dataset.f;e.dataset.b=1}else{delete e.dataset.n;delete e.dataset.b}}
  if(V.nums)d.insertAdjacentHTML('beforeend',rects().filter(r=>r.e.dataset.b).map(r=>badge(r.e.dataset.f==5?r.x0+8:r.e.className=='dt'?(r.n==4?r.x0-11:r.x1+11):r.x0-(r.e.dataset.f?-4:12),r.e.dataset.f?r.y0+6:r.e.className=='dt'?(r.y0+r.y1)/2:(r.y0+r.y1)/2,r.n)).join(''));
  leds()}
const badge=(x,y,n)=>`<button class="n ${V.sel===n?'on':''}" data-nb="${n}" style="left:${Math.max(12,x)}px;top:${y}px" aria-label="${n}">${n}</button>`;
const rects=()=>{const b=$('.dev').getBoundingClientRect();return[...document.querySelectorAll('.dev [data-n]')].filter(e=>!(V.scr=='face'&&!e.dataset.f)).map(e=>{const r=e.getBoundingClientRect();return{e,n:+e.dataset.n,x0:r.left-b.left,x1:r.right-b.left,y0:r.top-b.top,y1:r.bottom-b.top}})};
function nearest(x,y){let best=0,bd=30,ba=1e9;for(const r of rects()){const d=Math.hypot(Math.max(r.x0-x,0,x-r.x1),Math.max(r.y0-y,0,y-r.y1)),a=(r.x1-r.x0)*(r.y1-r.y0);if(d<bd-.01||(d<=bd+.01&&a<ba&&d<30)){bd=d;ba=a;best=r.n}}return best}
function leds(){const L=document.querySelectorAll('.leds i'),f=V.S.flow,z=!V.live;if(!L.length)return;const a=z||f.live,n=z||(a&&!f.code&&f.state=='Normal');L[0].className=a?'on':'';L[1].className=a&&(z||f.src&&!f.code)?'on':'';L[2].className=n?'on':'';L[3].className=a&&f.code&&!z?'red':''}
const KY=[['Up','<path d="M12 5 20 18H4z"/>'],['Esc','<path d="M18 4 6 12l12 8"/>'],['Enter','<path d="M5 5h11v14H5zM8 11l3 4 8-10"/>'],['Down','<path d="M12 19 4 6h16z"/>']];
const device=()=>`<div class="dev"><div class="leds">${['DC','AC','Normal','Alarm'].map((x,i)=>`<span data-f="${i+1}"><i></i>${x}</span>`).join('')}</div><div class="fit" data-f="5"><div class="lcd"></div></div><div class="pad4">${KY.map(([k,p],i)=>`<button class="k${k}" data-key="${k}" data-f="${[6,8,9,7][i]}" aria-label="${k}"><svg viewBox="0 0 24 24">${p}</svg><span>${k}</span></button>`).join('')}</div></div>`;
const fitRO=new ResizeObserver(es=>{for(const e of es)e.target.firstElementChild.style.transform=`scale(${e.contentRect.width/512})`;draw()});
function mount(){fitRO.disconnect();const f=$('.fit');if(!f)return;f.style.aspectRatio='512/256';f.firstElementChild.style.transform=`scale(${f.clientWidth/512})`;draw();fitRO.observe(f)}
/* ---------- الكبس ---------- */
const nav=(id,c=0)=>{const a=SCREENS[V.scr],b=SCREENS[id];if(V.dirty&&!(a.grp&&a.grp==b.grp)){revert();toast('خرجت بلا OK، فلم يُحفظ التعديل')}V.scr=id;V.c=c;V.ed=null;if(id=='home')V.pw=false;draw()};
const step=(k,v,d,m=1)=>{if(OPT[k]){const o=OPT[k];return o[(o.indexOf(v)+d+o.length)%o.length]}const[a,b,s,,z]=LIM[k];let x=v+d*s*m;x=Math.min(b,Math.max(a,x));if(k=='pf'&&Math.abs(x)<.795)x=d>0?(v<0?.8:x):(v>0?-.8:x);return+x.toFixed(z||0)};
const LG={'-':'هذه الصفحة الداخلية غير موجودة في المحاكي'};
function press(k,long,m=1){
  if(V.live&&V.S.flow.live===false)return toast('الشاشة مطفأة. تحتاج إلى شمس، وأن يكون الـ DC Switch مفعّلاً');
  const s=SCREENS[V.scr],it=items(),e=it[V.c],d=k=='Up'?1:-1;
  if(V.scr=='pass'){const p=V.pin;if(k=='Esc'){if(p.length>1){p.pop();return draw()}V.scr='setup';V.c=0;return nav(V.pfrom)}
    if(k!='Enter'){p[p.length-1]=(p[p.length-1]+d+10)%10;return draw()}if(p.length<4){p.push(0);return draw()}
    if(p.join('')=='1234'){V.pw=true;V.scr=V.pfrom;return nav(V.pto)}V.pin=[0];draw();return toast('كلمة السر خاطئة')}
  if(V.ed){const pt='part'in e;if(k=='Esc'){V.ed=null;return draw()}
    if(k=='Enter'){if(pt){const p=V.S.date.split('-').concat(V.S.clock.split(':')).map(Number);p[e.part]=V.ed.v;p[2]=Math.min(p[2],new Date(p[0],p[1],0).getDate());const z=n=>String(n).padStart(2,'0');V.S.date=`${p[0]}-${z(p[1])}-${z(p[2])}`;V.S.clock=z(p[3])+':'+z(p[4])}else V.S[e.key]=V.ed.v;V.dirty=true;V.ed=null;if(V.scr=='comm')commit();return draw()}
    if(pt){const lo=[2020,1,1,0,0][e.part],hi=[2099,12,31,23,59][e.part];V.ed.v=V.ed.v+d>hi?lo:V.ed.v+d<lo?hi:V.ed.v+d}else V.ed.v=step(e.key,V.ed.v,d,m);return draw()}
  if(k=='Esc'){if(!s.back)return;const p=SCREENS[s.back],i=p.it?p.it(V.S).findIndex(x=>x.go==V.scr||x.lg==V.scr):0;return nav(s.back,Math.max(0,i))}
  if(k!='Enter'){if(!s.it){const g=k=='Up'?s.up:s.dn;return g&&nav(g)}
    if(k=='Down'){if(V.c<it.length-1)V.c++;else if(s.nx)return nav(s.nx);else V.c=0}else{if(V.c)V.c--;else if(s.pv)return nav(s.pv,SCREENS[s.pv].it(V.S).length-1);else V.c=it.length-1}return draw()}
  if(!s.it)return s.ent&&nav(s.ent);
  if(e.lg&&(long||!e.key)){if(!long)return toast('استمر بالضغط على Enter لتدخل');if(e.lg=='-')return toast(LG['-']);if(e.lg=='qu'&&V.S.qmode!='QU')return toast('اختر QU أولاً، ثم استمر بالضغط على Enter');return nav(e.lg)}
  if(e.go){if(e.pw&&!V.pw){V.pfrom=V.scr;V.pto=e.go;V.pin=[0];V.scr='pass';return draw()}return nav(e.go)}
  if(e.act){const back=()=>{const q=s.grp?(s.grp=='run'?'setup':'prot'):s.back;V.dirty=false;nav(q)};
    if(e.act=='x'){if(e.keep){const p=SCREENS[s.back];return nav(s.back,Math.max(0,p.it(V.S).findIndex(x=>x.go==V.scr||x.lg==V.scr)))}const w=V.dirty;revert();back();return w&&toast('أُلغي التغيير')}
    if(e.act=='ok'){if(!V.dirty)toast('لم يتغيّر شيء');else commit();return back()}
    if(e.act=='on'||e.act=='off'){V.S.on=e.act=='on';commit(V.S.on?'اشتغل الجهاز':'انطفأ الجهاز');return nav('onoff')}
    if(e.act=='reset'){const f=V.S.flow;V.S={...clone(FACTORY),flow:f};commit('عاد الجهاز إلى إعدادات المصنع');return nav('sys')}}
  if(e.set){V.S[e.set[0]]=e.set[1];V.dirty=true;if(!s.grp){commit();return nav(s.back)}return draw()}
  if('part'in e){V.ed={v:+e.s};return draw()}
  if(e.key){V.ed={v:V.S[e.key]};draw()}}
let hold=null;const stop=()=>{if(!hold)return;clearTimeout(hold.t);clearInterval(hold.i);const h=hold;hold=null;h.b.classList.remove('dn');if(!h.b.disabled&&h.k=='Enter'&&!h.done)press('Enter')};
const HOLD=()=>window.HOLDMS||1200;
app.addEventListener('pointerdown',ev=>{const b=ev.target.closest('[data-key]');if(!b||V.nums||(V.tap&&!V.find))return;ev.preventDefault();const k=b.dataset.key;b.classList.add('dn');hold={b,k,n:0};const h=hold;
  if(k=='Enter')h.t=setTimeout(()=>{h.done=true;const e=items()[V.c];if(V.ed||!e?.lg)press('Enter');else press('Enter',true)},HOLD());
  else{press(k);if(k!='Esc')h.t=setTimeout(()=>{h.i=setInterval(()=>{h.n++;if(V.ed&&LIM[items()[V.c]?.key]){const[a,z,s]=LIM[items()[V.c].key];press(k,false,h.n>14&&(z-a)/s>90?10:1)}else if(h.n%3==0)press(k)},75)},420)}});
for(const x of['pointerup','pointercancel','blur'])addEventListener(x,stop);
app.addEventListener('contextmenu',e=>e.target.closest('.dev')&&e.preventDefault());
app.addEventListener('keydown',e=>{const b=e.target.closest?.('[data-key]');if(b&&(e.key=='Enter'||e.key==' ')&&!V.nums&&!V.tap){e.preventDefault();press(b.dataset.key,e.shiftKey)}});
app.addEventListener('click',ev=>{const t=ev.target,d=t.closest('.dev');if(!d)return;const r=d.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
  if(V.tap&&!(V.find&&t.closest('[data-key]')))return V.tap(x,y);
  if(V.nums){const b=t.closest('.n'),m=b?+b.dataset.nb:nearest(x,y);return m&&V.pick(m)}
  if(t.closest('.lcd'))toast('هذه الشاشة ليست شاشة لمس. استعمل الأزرار')});
/* ---------- لوحة التحكّم ---------- */
const KN={pv:['الشمس',0,150,v=>Math.round(v)+' kW',1],load:['سحب المصنع',0,150,v=>Math.round(v)+' kW',1],vac:['فولت كهرباء الدولة',170,280,v=>Math.round(v)+' V',1]};
const SW={grid:'كهرباء الدولة',gen:'المولّد',dc:'DC Switch'};
const panel=()=>`<section class="pan" aria-label="لوحة التحكّم">${Object.entries(KN).map(([k,[t,a,m]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="${a}" aria-valuemax="${m}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}${Object.entries(SW).map(([k,t])=>`<button class="tg" data-sw="${k}"><span dir="auto">${t}</span><i></i></button>`).join('')}<div class="flw"></div><p id="nt_"></p></section>`;
function flowSVG(){const f=V.S.flow,c=f.ctl,G='#22c79b',nd=(x,y,on,ic)=>`<g transform="translate(${x} ${y})" opacity="${on?1:.35}"><circle r="21" fill="#0f1c18" stroke="${on?G:'#3a4b45'}" stroke-width="2"/><g fill="none" stroke="#eef6f2" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ic}</g></g>`,
  ln=(d,v,r)=>`<path d="${d}" stroke="#2b443c" stroke-width="3" fill="none"/>`+(Math.abs(v)>.3?`<path d="${v>0?d:r}" fill="none"/><circle r="4.500" fill="#4aa8ff" class="dot"/>`:''),tx=(x,y,v)=>`<text x="${x}" y="${y}">${Math.abs(v).toFixed(0)} kW</text>`;
  const s=f.src=='gen'?f.gen:f.grid,sg=f.src=='gen';
  return`<svg viewBox="0 0 360 96" aria-hidden="true">${ln('M53 32H115',f.pvin||0,'M115 32H53')}${ln('M161 32H222',f.out,'')}${ln('M306 32H268',s,'M268 32H306')}
  ${nd(30,32,c.pv>.3&&c.dc,'<path d="M-9-8H9l3 13h-24zM-11-2h22M-3-8l-1 13M3-8l1 13M0 5v5"/>')}${nd(138,32,f.state=='Normal'&&f.live,'<rect x="-9" y="-11" width="18" height="22" rx="2"/><path d="M-5-6H5v5H-5zM-5 5q2.500-5 5 0t5 0"/>')}${nd(245,32,f.load>.3,'<path d="M-11 0 0-11 11 0M-8-2V10H8V-2M-2 10V3h4v7"/>')}${nd(329,32,!!f.src,sg?'<rect x="-11" y="-7" width="22" height="14" rx="2"/><path d="M1-5-4 1h4l-2 5 6-7H0z"/>':'<path d="M-7 12-2-12h4L7 12M-9-5H9M-8 2H8M-5 5 7 12M5 5-7 12"/>')}
  <g>${tx(84,22,f.pvin||0)}${tx(191,22,f.out)}${tx(287,22,s)}<text x="30" y="72">الشمس</text><text x="138" y="72">الجهاز</text><text x="245" y="72">المصنع</text><text x="329" y="72">${sg?'المولّد':'كهرباء الدولة'}</text></g></svg>`}
function power(){
  const f=V.S.flow;f.ctl={pv:f.pv,load:f.load,vac:f.vac||230,grid:true,gen:false,dc:true,...f.ctl};const c=f.ctl;V.live=true;f.wait??=0;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const[,a,m,sh]=KN[k],q=(c[k]-a)/(m-a);e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=sh(c[k]);e.setAttribute('aria-valuenow',Math.round(c[k]))}
    for(const k in SW){const e=$(`[data-sw=${k}]`);e.classList.toggle('on',c[k]);e.setAttribute('aria-pressed',c[k])}};
  V.flow=(sec=0)=>{const S=V.A,o=energy(S,c,f,sec);
    if(o.code&&f.code!=o.code&&f.code!==undefined)f.faults.unshift([o.code,S.date+' '+S.clock]);f.faults.length=Math.min(4,f.faults.length);
    Object.assign(f,o);const lm=V.lim&&f.grid>V.lim+.3?`السحب ${f.grid.toFixed(0)} kW فوق الاشتراك. `:'';const n=$('#nt_');if(n){const h=ar(lm+o.note);if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lm||o.alarm||o.bad))}
    ui();const s=JSON.stringify([o.out,o.grid,o.gen,o.load,o.src,o.state,o.code,o.live,o.va,c]);if(s!==V.sig){V.sig=s;const w=$('.flw');if(w){w.innerHTML=flowSVG();grab()}if(!V.ed)draw();else leds()}};
  app.querySelectorAll('.knob').forEach(e=>{const k=e.dataset.kn,[,a,m,,sp]=KN[k];let la=0;const an=ev=>{const r=e.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI};
    const rd=v=>Math.round(v/sp)*sp,set=v=>{c[k]=Math.max(a,Math.min(m,v));V.flow()};
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);la=an(ev);e.focus({preventScroll:true})};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const n=an(ev);let d=n-la;if(d>180)d-=360;if(d<-180)d+=360;la=n;set(c[k]+d/270*(m-a))};
    e.onpointerup=e.onpointercancel=()=>{c[k]=rd(c[k]);V.flow();V.changed&&V.changed()};
    e.onkeydown=ev=>{const s={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[ev.key];if(s){ev.preventDefault();set(rd(c[k]+s*sp))}}});
  app.querySelectorAll('[data-sw]').forEach(e=>e.onclick=()=>{const k=e.dataset.sw;c[k]=!c[k];V.flow();V.changed&&V.changed()});
  V.sig='';V.flow()}
setInterval(()=>{if(V.live&&!document.hidden)V.flow(1)},1000);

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
const GROUPS=[['واجهة الجهاز والقراءة',['face','home','input','gridr','ver','meterr']],['القائمة',['menu','stat','testd','fault','onoff','setup','sys','comm']],['Run Param',['run1','run2','meter','ofd','vrt','qu']],['Protect Param',['prot','volt','freqp','misc']],['الأعطال',['codes1','codes2','codes3']]];
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);load(clone(FACTORY));V.scr='home';
  app.innerHTML=`${window.GATE?'<a class="bk2" href="../../app/#tools">› التطبيق</a>':''}<h1 id="ttl" style="margin:8px 0 10px">${ar('محاكي Deye On-Grid 110 kW')}</h1>${DM?'<p class="tag" style="margin:0 0 4px">'+GATE.tag+'</p>':''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>اسمك<input class="tx" id="nm" autocomplete="name"></label><label>رقم الواتساب (اختياري)<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">ابدأ التعلّم</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?'تابع: '+ar(LESSONS[nx].name):DM?'افتح النسخة الكاملة':p<5?'تابع المشاريع':'اعرض نتيجتك'}</button></div><div class="row"><button class="btn" id="rep">نتيجتي</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:LESSONS.length)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>الصفحات</b><span>${d} / ${DM?DM.total:LESSONS.length}</span></summary><div class="in">${GROUPS.map(([t,ids])=>{const n=ids.filter(x=>D.done[x]).length;return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${n} / ${ids.length}</span></summary>${ids.map(id=>{const i=LESSONS.findIndex(l=>l.id==id),l=LESSONS[i];return i<0?lockLi(DM.more[id]):`<button class="li ${D.done[id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`}).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>المشاريع</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-p="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):'<p class="dim">تُفتح عندما تُنهي كل الصفحات.</p>'}</details>
  <details class="grp"><summary><b>عن المحاكي</b><span></span></summary><p class="dim">${ar('محاكٍ للتدريب من MrElectroAI، وليس من شركة Deye. أرقام المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية. الشاشات والأزرار والأكواد من دليل SUN-70/110K-G03 (آب 2024) ومن دليل Run Param الخاص بـ Deye. النقاط الزرقاء ورسم الطاقة إضافة للتعليم. وهذه تقريبية لأن الدليل لا يحدّدها: أرقام الحماية التي يبدأ بها (أرقام صور الدليل لا تجعل الجهاز يعمل)، وطريقة تغيير الرقم بالضغط، ومدّة الضغطة الطويلة، وحساب أقل حمل على المولّد، وكلمة State أثناء العمل. وقت الفحص مسرّع. وليست كل الصفحات الداخلية موجودة (ISO وRCD وARC وPU وPowerLimit).')}</p></details>${D.coach?'<p class="tag">وضع المدرّب مفعّل</p>':''}`;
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
  V.pw=!!l.pw;mount();back();
  V.pick=n=>{V.sel=n;draw();const x=l.n[n-1];$('#exp').innerHTML=`<i>${n}</i><div><b>${ar(x[0])}</b><small>${n} من ${N}</small><p>${ar(x[1])}</p></div>`;$('#pv').disabled=n==1;$('#nt').disabled=n==N};
  V.pick(1);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=e=>{V.nums=!V.nums;load({...clone(FACTORY),...l.s});V.scr=l.id;e.target.textContent=V.nums?'جرّبها بنفسك':'أعِد الأرقام';$('#pv').disabled=$('#nt').disabled=!V.nums;if(V.nums)V.pick(V.sel);else draw()};
  $('#quiz').onclick=()=>go(quiz,i);
}
// أسئلة الصفحة + مراجعة: بيبلّش من الواجهة وبيفتّش عن خانة من صفحة قديمة
const REVIEW=LESSONS.map(l=>l.id=='home'||l.id=='face'?[]:l.tap.filter(t=>t[2]!==0&&!l.s&&!SCREENS[l.id].train&&!l.s&&!(SCREENS[l.id].it?.(FACTORY)||[]).some(e=>e.n===t[0]&&(e.go||e.act||e.set))));
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap((o,j)=>REVIEW[j].map(t=>({t,l:o,find:true})));
  const qs=[...shuffle(l.tap.map(t=>({t,l}))),...(l.go||[]).map(t=>({t,l,act:1})),...shuffle(old).slice(0,i<6?1:2)];let k=0,bad=[];
  const next=()=>{V.tap=null;V.find=false;if(k>=qs.length)return end();const it=qs[k];if(it.act)return act(it.t);const [want,label]=it.t;
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.find?'<span class="tag">مراجعة: ادخل بالأزرار وجِد الخانة، واضغط عليها</span>':''}<p class="q">${ar(label)}</p>`+device()+'<div id="fb"></div>';
    back();scrollTo(0,0);load({...clone(FACTORY),...it.l.s});V.scr=it.find?'home':l.id;V.nums=false;V.find=!!it.find;mount();
    V.tap=(x,y,t)=>{if(it.find&&V.scr=='home')return toast('ادخل إلى الصفحة الصحيحة أولاً');const n=nearest(x,y);if(!n)return toast(l.id=='face'?'اضغط على مكان في الجهاز':'اضغط على خانة من الشاشة');
      const cur=LESSONS.find(o=>o.id==V.scr);if(!cur)return toast('هذه ليست الصفحة. ابحث في مكان آخر');
      const ok=V.scr==it.l.id&&n===want,x_=cur.n[n-1];V.tap=()=>{};V.find=false;V.sel=n;$('.dev').insertAdjacentHTML('beforeend',badge(x,y,ok?'✓':'✗'));
      if(!ok){bad.push(label);const E=D.err[it.l.id]??={};E[label]=(E[label]||0)+1;save()}
      $('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?'صحيح':'خطأ'}</b><br>${ar(ok?`${x_[0]}: ${x_[1]}`:`ضغطت على ${x_[0]}${it.find?' في صفحة '+cur.name:''}. هذه: ${x_[1]}`)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?'التالي':'انتهيت'}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})}};
  // برمجة فعلية: بيبلّش من الواجهة، ولازم ✓
  const act=t=>{const S0={...clone(FACTORY),...clone(l.s||{}),...clone(t.s||{})};load(clone(S0));V.scr='home';V.free=true;V.pw=false;
    app.innerHTML=top_(l.name,`سؤال ${k+1} / ${qs.length}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div><span class="tag">برمج على الجهاز</span><p class="q">${ar(t.q)}</p>`+device()+'<div class="row"><button class="btn go" id="ck">انتهيت، افحص</button></div><div id="fb"></div>';
    back();scrollTo(0,0);V.nums=false;mount();
    $('#ck').onclick=()=>{if(V.dirty)return toast('ما زال هناك تغيير لم يُحفظ. اذهب إلى OK واضغط Enter');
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
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false};load(P.S&&!P.ok?clone(P.S):initP(q));V.scr='home';
  app.innerHTML=top_(q.name,`مشروع ${i+1} / 5`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>المطلوب ومواصفات الجهاز</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">افحص عملي</button><button class="btn" id="re">من الأول</button></div><div id="res" aria-live="polite"></div>`;
  mount();back();V.changed=()=>{P.S=clone({...V.A,flow:V.S.flow});save()};V.lim=q.lim||0;power();
  $('#re').onclick=()=>{load(initP(q));V.scr='home';P.S=null;save();V.auto=false;power();draw();$('#res').innerHTML='';toast('عاد الجهاز كما استلمته')};
  $('#chk').onclick=()=>{if(V.dirty)return toast('ما زال هناك تغيير لم يُحفظ. اذهب إلى OK واضغط Enter');const S=V.A,fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!c[0](S)),I=initP(q),g=GUARD.filter(k=>S[k]!==I[k]&&S[k]!==FACTORY[k]);if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(g.length)P.guard=(P.guard||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(g.length?1:0);
    if(!bad){P.ok=true;P.S=null;if(pDone()==5&&!D.t1)D.t1=Date.now();save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">الجهاز مبرمج بشكل صحيح</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?'المشروع التالي':'اعرض نتيجتك وأرسلها'}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">صحيح ${tot-bad} من ${tot}</h2>${g.length?`<div class="miss"><b>غيّرت حماية يُمنع لمسها.</b> ${ar('زرّ «من الأول» يعيدها.')}</div>`:''}${names?fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[1])}</b><span></span></summary><p class="dim">راجع صفحة: ${ar(LESSONS.find(l=>l.id==c[2]).name)}</p></details>`).join(''):`<p>${ar('ما زالت هناك أخطاء، وسيعاود الزبون الاتصال. ابحث أكثر. بعد 3 محاولات يظهر لك مكانها.')}</p>`}`}
    $('#res').scrollIntoView({block:'start'})};
}
function reportText(){
  const name=id=>(LESSONS.find(l=>l.id==id)||{name:id}).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]),tot=E.reduce((a,b)=>a+b[1],0);
  const L=['نتيجة محاكي Deye On-Grid 110 kW','الاسم: '+D.name];if(D.phone)L.push('الرقم: '+D.phone);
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
const FX=(()=>{const L=[["short","قصر: سلكان متلامسان","short"],["load","سحب مرتفع في المصنع","over"],["surge","Over current","surge"],["uv","Under voltage","low"],["ov","Over voltage","high"],["uf","Frequency منخفضة","freq"],["of","Frequency مرتفعة","freq"],["phase","فاز ناقص","low"],["fan","توقّفت المروحة","fan"],["heat","الجهاز ساخن","heat"],["bus","بورد الـ DC: فولت مرتفع","bus"],["buslo","بورد الـ DC: فولت منخفض","bus"],["busun","بورد الـ DC غير متوازن","bus"],["dcoc","بورد الـ DC: أمبير مرتفع","bus"],["pvpol","الألواح مقلوبة + و−","pv"],["iso","عزل الألواح ضعيف","iso"],["leak","تسريب إلى الأرض","iso"],["leak2","قفزة مفاجئة في التسريب","iso"],["arc","شرارة على الألواح","arc"],["cont","الـ Contactor لم يُغلق","relay"],["relay","الـ Relay معطّل","relay"],["sens","حسّاس الأمبير معطّل","sens"],["psu","انقطعت تغذية الـ 12V","bus"],["mem","الذاكرة معطّلة","bus"],["estop","زرّ الطوارئ","stop"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="الأعطال"><div class="flh"><h2>الأعطال <small>في النسخة الكاملة</small></h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
