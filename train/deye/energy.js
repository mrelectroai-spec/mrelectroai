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
      note.push(g>lim+.1?`السحب فوق حد ${lim} kW، لأن الشمس والبطارية ما كفّوا`:`السحب محدود عند ${lim} kW`)}
    const extra=pvA-pvL-b, may=S.mode=='Selling First'||S.solarSell||(row&&row.sell), sell=may?Math.min(extra,S.maxSell/1000):0;
    if(!may&&g<S.zeroW/1000){const z=Math.min(S.zeroW/1000-g,pvL);pvL-=z;g+=z}
    o.pv=pvL+b+sell;o.grid=sell>.01?-sell:g;
    if(sell>.01)note.push(`عم يبيع ${sell.toFixed(1)} kW للدولة`);else if(extra>.5)note.push('في شمس زيادة، والجهاز مخفّفها لأنو ممنوع يصدّر');
    if(x>.01)note.push(`البطارية عم تشحن ${x.toFixed(1)} kW من الدولة`);
    if(b>.01&&g>1&&S.prio=='Batt First')note.push('الشمس رايحة عالبطارية أول، والدولة عم تعبّي للبيت');
    if(c.gen)note.push('الموتور داير بس مش شابك، لأن الدولة موجودة');
  }else{
    const wired=S.genPort=='Generator Input'&&!S.genOnGrid, run=c.gen&&wired;
    if(c.gen&&!wired)note.push('الموتور داير، بس مدخل الـ GEN مش مضبوط لموتور');
    if(has&&!f.out&&f.soc<=S.shut+.01){f.out=S.shut<1?'F56':'shut'}
    if(f.out&&f.soc>=(f.out=='F56'?Math.max(5,S.restart):Math.max(S.restart,S.shut+1)))f.out='';
    const cap=run?(S.genShave?Math.min(MOTOR,S.genW/1000):MOTOR):0;
    pvL=f.out&&!run?0:Math.min(pvA,L);const need=(f.out&&!run?0:L)-pvL;
    let g=Math.min(need,cap);if(!f.out)d=Math.min(need-g,f.soc>S.shut?dm:0);
    b=Math.min(pvA-pvL,ch);
    if(run&&S.genCharge&&(!row||row.gen)&&f.soc<S.genStop&&d<.01)x=Math.max(0,Math.min(kw(S.genA),ch-b,cap-g));
    const short=need-g-d, max=Math.min(pvA,L)+cap+(f.out?0:dm);
    if(f.out&&!run){o.load=0;o.alarm=true;if(f.out=='F56'){o.code='F56';note.push('البطارية فضيت عالآخر وطفي البيت. ما في حماية Shut Down')}else note.push(`البطارية وصلت لـ Shut Down (${S.shut}%). البيت مطفي لحد ما ترجع لـ ${S.restart}%`)}
    else if(short>.05){o.load=0;o.alarm=true;pvL=0;d=0;g=0;b=Math.min(pvA,ch);note.push(has?`البيت طالب ${c.load.toFixed(0)} kW، والنظام أكتر شي بيعطي ${(max-LOSS).toFixed(0)}. انقطعت الكهربا، خفّف السحب`:'ما في بطارية ولا دولة، والشمس لحالها ما كفّت')}
    o.pv=pvL+b;o.gen=run?g+x:0;
    if(run&&!note.length)note.push(g+x<.01?'الموتور داير على الفاضي، لأن الشمس مكفّية':x>.01?`الموتور عم يغذّي البيت ويشحن ${x.toFixed(1)} kW`:S.genCharge&&(!row||row.gen)?'الموتور عم يغذّي البيت':'الموتور عم يغذّي البيت بس، والشحن منو مش مسموح');
    if(!o.alarm&&has&&d>.01&&f.soc<=S.low)note.push('البطارية واطية، والصفّارة عم تزمّر');
  }
  o.bat=d-b-x;f.dis=d>.01;
  if(!note.length)note.push(d>1?(pvL>1?'الشمس والبطارية عم يغذّوا البيت':'البطارية لحالها عم تغذّي البيت'):b>.5?'الشمس عم تغذّي البيت وتشحن البطارية':c.grid&&o.grid>1?'الدولة عم تغذّي البيت':'الشمس عم تغذّي البيت');
  o.note=note.join('. ');
  return o;
}
