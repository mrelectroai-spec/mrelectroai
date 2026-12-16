// كتالوج الإنفرترات والبطاريات المتوفّرة بلبنان + جدول التوافق (BMS)
// الأرقام من الـDatasheet الرسمية لكل موديل. شيك الـManual تبع موديلك قبل التركيب.
'use strict';
(function(){
const INV=[
 {id:'deye66',brand:'Deye',model:'SUN-6.6K-OG03LP1-EU-AM2',kw:6.6,type:'offgrid',screen:'deye',lay:'og03',maxVoc:500,startV:125,mppt:[150,425],nMppt:2,imp:18,maxPv:10560,maxCh:140,maxDis:140,acCh:140,sell:false,brk:'DC 200A',
  ports:'BMS 485/CAN (RJ45)',note:'Off-grid من Deye، شاشة لمس وIP65. الأطراف في الأسفل بالترتيب: Parallel، PV، BMS، Function، البطارية، زر ON/OFF، Grid، GEN، Load. يحتاج إلى قاطع DC خارجي 200A للبطارية.'},
 {id:'deye5',lay:'sg',dcsw:true,brand:'Deye',model:'SUN-5K-SG03LP1-EU',kw:5,type:'hybrid',screen:'deye',maxVoc:500,startV:125,mppt:[150,425],nMppt:2,imp:13,maxPv:6500,maxCh:120,maxDis:120,acCh:120,sell:true,
  ports:'CAN · RS485',note:'Hybrid: يبيع للشبكة، وTime Of Use، وZero Export بالـCT.'},
 {id:'deye6',lay:'sg',dcsw:true,brand:'Deye',model:'SUN-6K-SG05LP1-EU',kw:6,type:'hybrid',screen:'deye',maxVoc:500,startV:125,mppt:[150,425],nMppt:2,imp:13,maxPv:7800,maxCh:135,maxDis:135,acCh:135,sell:true,
  ports:'CAN · RS485',note:'الشاشة والإعدادات نفسها كما في الـ5K، وتيار البطارية حتى 135A.'},
 {id:'deye8',lay:'sg',dcsw:true,brand:'Deye',model:'SUN-8K-SG05LP1-EU',kw:8,type:'hybrid',screen:'deye',maxVoc:500,startV:125,mppt:[150,425],nMppt:2,imp:13,maxPv:10400,maxCh:190,maxDis:190,acCh:190,sell:true,
  ports:'CAN · RS485',note:'تيار البطارية حتى 190A: يحتاج إلى كابلات وقاطع أكبر.'},
 {id:'fel5',brand:'Felicity',model:'IVEM5048',kw:5,type:'offgrid',screen:'felicity',maxVoc:500,startV:125,mppt:[120,450],nMppt:1,imp:20,maxPv:6000,maxCh:100,maxDis:115,acCh:100,sell:false,
  ports:'RS485 · CAN',note:'Off-grid: MPPT واحد، لا يبيع للشبكة. تمرّ كهرباء الدولة عبر Bypass.'},
 {id:'fel8',brand:'Felicity',model:'IVEM8048-II',kw:8,type:'offgrid',screen:'felicity',maxVoc:500,startV:100,mppt:[90,450],nMppt:2,imp:20,maxPv:10000,maxCh:150,maxDis:185,acCh:150,sell:false,
  ports:'RS485 · CAN',note:'Off-grid بقدرة 8kW مع اثنين MPPT (20A لكل واحد).'},
 {id:'grw6',brand:'Growatt',model:'SPF 6000ES Plus',kw:6,type:'offgrid',screen:'growatt',maxVoc:500,startV:120,mppt:[120,450],nMppt:2,imp:16,maxPv:8000,maxCh:100,maxDis:140,acCh:100,sell:false,
  ports:'BMS (RS485/CAN)',note:'Off-grid مع اثنين MPPT، يعمل دون بطارية. البرمجة بأرقام البرامج.'},
 {id:'vol8',brand:'Voltronic',model:'Axpert MAX II 8KW',kw:8,type:'offgrid',screen:'voltronic',maxVoc:500,startV:100,mppt:[90,450],nMppt:2,imp:18,maxPv:8000,perMppt:4000,maxCh:150,maxDis:185,acCh:120,sell:false,
  ports:'BMS (RS485/CAN)',note:'Off-grid: كل MPPT حتى 4000W. البرمجة بأرقام البرامج (01، 02، 05…).'},
 {id:'vol11',brand:'Voltronic',model:'Axpert MAX II 11KW',kw:11,type:'offgrid',screen:'voltronic',maxVoc:500,startV:100,mppt:[90,450],nMppt:2,imp:18,maxPv:11000,perMppt:5500,maxCh:150,maxDis:250,acCh:150,sell:false,
  ports:'BMS (RS485/CAN)',note:'كل MPPT حتى 5500W، وشحن من كهرباء الدولة حتى 150A.'},
];
const BAT=[
 {id:'deyeg5',look:'rack',sw:'BREAKER',brand:'Deye',model:'SE-G5.1 Pro-B',ah:100,rec:50,maxCh:100,maxDis:100,comm:['CAN','RS485'],dod:90,par:'حتى 64 على التوازي',note:'بطارية Deye الأصلية، فيها قاطع داخلي.'},
 {id:'dynbx',look:'box',sw:'POWER',brand:'Dyness',model:'BX51100',ah:100,rec:50,maxCh:75,maxDis:75,comm:['CAN','RS485','RS232'],dod:90,par:'حتى 30 على التوازي',note:'تصميم اقتصادي على الأرض أو على الحائط.'},
 {id:'dynb',look:'rack',sw:'POWER',brand:'Dyness',model:'B51100',ah:100,rec:50,maxCh:75,maxDis:75,comm:['CAN','RS485'],dod:90,par:'حتى 40 على التوازي',note:'رف 19 إنش، والاتصال الافتراضي CAN.'},
 {id:'fel100',look:'wall',sw:'ON/OFF',brand:'Felicity',model:'LPBF48100',ah:100,rec:50,maxCh:100,maxDis:100,comm:['CAN','RS485'],dod:95,par:'حتى 6 على التوازي',note:'على الحائط، ويُحدَّد رقم كل بطارية بالـDIP.'},
 {id:'fel200',look:'wall',sw:'ON/OFF',brand:'Felicity',model:'LPBF48200',ah:200,rec:80,maxCh:120,maxDis:120,comm:['CAN','RS485'],dod:95,par:'حتى 6 على التوازي',note:'10kWh في قطعة واحدة.'},
 {id:'bcuu',look:'bc',sw:'ON/OFF',brand:'Blue Carbon',model:'BCT-UU48-200',ah:200,rec:100,maxCh:100,maxDis:100,comm:[],dod:80,par:'—',note:'النسخة العادية: ليس فيها منفذ اتصال، وتعمل على الجهد.'},
 {id:'bcsm',look:'bc',sw:'ON/OFF',brand:'Blue Carbon',model:'SMART-BCT-V-48-200P',ah:200,rec:100,maxCh:100,maxDis:100,comm:['CAN','RS485'],dod:80,par:'Stackable',note:'النسخة الذكية فيها CAN وRS485.'},
];
// إعدادات البطارية لكل نوع شاشة
const PROG={
 growatt:{bat:'05',bopts:['AGM','FLd','USE','LI'],li:o=>o==='LI',proto:'36',popts:['L01','L02','L51','L52']},
 voltronic:{bat:'05',bopts:['AGM','FLd','USE','PYL','LIb','LIC'],li:o=>['PYL','LIb','LIC'].includes(o)},
 felicity:{bat:'08',bopts:['AGM','FLd','USE','LIb','PYL'],li:o=>['LIb','PYL'].includes(o)},
};
// التوافق: lvl ok = معتمد من الشركة، chk = بيشتغل بس تأكّد من الوكيل/السوفتوير، none = بلا اتصال
function compat(inv,bat){
 const sc=inv.screen;
 if(!bat.comm.length){
  const set=sc==='deye'?['Batt Mode: Use Batt V','Absorption V: 56.8V','Float V: 54.0V','Shutdown: 47.0V']
   :[`${PROG[sc].bat} Battery type: USE`,'Bulk 56.8V · Float 54.0V','Low DC cut-off: 47.0V'];
  return{lvl:'none',port:null,code:null,set,txt:`${bat.brand} ${bat.model} ليس فيها منفذ اتصال. يعمل الـInverter على الجهد، وأنت المسؤول عن تيار الشحن (${bat.maxCh}A) والجهود.`};}
 const B=bat.brand,I=inv.brand;
 if(sc==='deye'){
  const lvl=(B==='Deye'||B==='Dyness'||B==='Felicity')?'ok':'chk';
  return{lvl,port:'CAN',code:0,set:['Batt Mode: Lithium','Lithium Mode: 00','كابل CAN من البطارية إلى BMS'],
   txt:lvl==='ok'?`${B} تتواصل مع Deye عبر CAN بالبروتوكول 00 (مثل Pylontech).`:`${B} الذكية فيها CAN، وتعمل عادةً على 00. اسأل الوكيل عن البروتوكول ووضعية الـDIP قبل التركيب.`};}
 if(sc==='growatt'){
  if(B==='Dyness')return{lvl:'ok',port:'RS485',code:'L01',set:['05 Battery type: LI','36 Protocol: L01','كابل RS485 إلى منفذ BMS'],txt:'Dyness موجودة في جدول Growatt على RS485 بالبروتوكول L01.'};
  return{lvl:'chk',port:'CAN',code:'L52',set:['05 Battery type: LI','36 Protocol: L52','كابل CAN إلى منفذ BMS'],txt:`${B} تعمل مع Growatt عبر CAN بالبروتوكول L52 (Pylon) إذا كانت البطارية تدعمه. تأكّد من الوكيل.`};}
 if(sc==='voltronic'){
  const lvl=B==='Dyness'?'ok':'chk';
  return{lvl,port:'RS485',code:'PYL',set:['05 Battery type: PYL','كابل RS485 إلى منفذ BMS'],
   txt:lvl==='ok'?'Dyness تتواصل مع Axpert على PYL (بروتوكول Pylontech نفسه). إذا لم تنجح، فبعض إصدارات البرنامج تحتاج إلى LIC.':`${B} تعمل مع Axpert على PYL إذا كانت البطارية تدعم بروتوكول Pylontech على RS485. تأكّد من الوكيل وإصدار البرنامج.`};}
 if(sc==='felicity'){
  if(B==='Felicity')return{lvl:'ok',port:'RS485',code:'LIb',set:['08 Battery type: LIb','كابل RS485/CAN إلى منفذ BMS'],txt:'Inverter وبطارية من Felicity: الشركة نفسها، يتواصلان مباشرة على LIb.'};
  return{lvl:'chk',port:'CAN',code:'PYL',set:['08 Battery type: PYL','كابل CAN إلى منفذ BMS'],txt:`أجهزة Inverter من Felicity تتواصل عادةً مع بطاريات Felicity فقط. الإصدارات الجديدة من البرنامج فيها PYL لبطاريات أخرى مثل ${B}. إذا كان البرنامج قديمًا، فاعمل على USE بالجهد.`};}
}
function chA(inv,bat,n){return Math.min(bat.maxCh*n,inv.maxCh);}
function disA(inv,bat,n){return Math.min(bat.maxDis*n,inv.maxDis);}
function brkBat(inv){if(inv.brk)return inv.brk;const a=inv.maxDis;return a<=125?'DC 125A':(a<=160?'DC 160A':(a<=200?'DC 200A':'DC 250A'));}
function brkAC(inv){return inv.kw<=6?'2P 32A':(inv.kw<=8?'2P 40A':'2P 63A');}
const PRESETS=[['deye66','deyeg5',1],['deye66','bcuu',1],['deye5','deyeg5',1],['deye5','bcuu',1],['deye6','dynbx',2],['fel5','fel100',1],['fel5','deyeg5',1],['grw6','dynb',2],['vol8','dynbx',2],['vol11','bcsm',1]];
window.CAT={INV,BAT,PROG,compat,chA,disA,brkBat,brkAC,PRESETS,
 inv:id=>INV.find(x=>x.id===id)||INV[1],bat:id=>BAT.find(x=>x.id===id)||BAT[0]};
})();
