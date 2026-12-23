// بيبني محاكي إنفرتر: عينة مفتوحة + دروس كاملة مشفّرة. الشرح بـ train/README.md
// SIMS_KEY=<hex> node train/build.js <مجلد المصدر> <اسم المجلد بالموقع> <النسخة>
//   مجلد المصدر: index.html app.js device.js lessons.js demo.json   (المصدر ما بينرفع عـ GitHub أبداً)
//   demo.json: {"id":"sim_xxx","title":"تعلّم برمجة ...","keep":["face","icons","enter","p01"],"pitch":"...","get":["..."]}
// فكّ محاكي موجود لتشوف شكل الدروس:  SIMS_KEY=<hex> node train/build.js --open felicity > /tmp/lessons.js
const fs=require('fs'),C=require('crypto'),path=require('path'),K=Buffer.from(process.env.SIMS_KEY||'','hex'),[,,a,b,V='1']=process.argv;
if(K.length!==32)throw Error('SIMS_KEY ناقص (app_secrets بـ Supabase)');
if(a==='--open'){const f=fs.readFileSync(path.join(__dirname,b,'full.bin')),d=C.createDecipheriv('aes-256-gcm',K,f.subarray(0,12));d.setAuthTag(f.subarray(-16));process.stdout.write(Buffer.concat([d.update(f.subarray(12,-16)),d.final()]));process.exit()}
const J=JSON.stringify,ser=o=>typeof o=='function'?o.toString():Array.isArray(o)?'['+o.map(x=>ser(x)??'null').join()+']':o&&typeof o=='object'?'{'+Object.entries(o).map(([k,v])=>J(k)+':'+ser(v)).join()+'}':J(o);
const S=f=>fs.readFileSync(path.join(a,f),'utf8'),cf=JSON.parse(S('demo.json')),o=path.join(__dirname,b),full=S('lessons.js');
const x=new Function('window',S('device.js')+'\n'+full+';return{LESSONS,PROJECTS,GROUPS}')({}),kept=x.LESSONS.filter(l=>cf.keep.includes(l.id)),rest=x.LESSONS.filter(l=>!cf.keep.includes(l.id));
fs.mkdirSync(o,{recursive:true});for(const f of['app.js','device.js'])fs.writeFileSync(path.join(o,f),S(f));
fs.writeFileSync(path.join(o,'demo.js'),`window.DEMO=${J({total:x.LESSONS.length,more:rest.map(l=>[l.g,l.name]),pr:x.PROJECTS.map(p=>p.name),pitch:cf.pitch,get:cf.get})};\nconst LESSONS=${ser(kept)};\nconst PROJECTS=[];const GROUPS=${J(x.GROUPS)};`);
const iv=C.randomBytes(12),c=C.createCipheriv('aes-256-gcm',K,iv);fs.writeFileSync(path.join(o,'full.bin'),Buffer.concat([iv,c.update(full,'utf8'),c.final(),c.getAuthTag()]));
fs.writeFileSync(path.join(o,'index.html'),S('index.html').replace(/\?v=[\w.]+"/g,`?v=${V}"`).replace(/window\.SIMV='[^']*'/,`window.SIMV='${V}'`));
console.log(b,'العينة',kept.length,'المدفوع',rest.length,'أسئلة',x.LESSONS.reduce((n,l)=>n+l.q.length,0));
