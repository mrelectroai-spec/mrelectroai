// علبة مشفّرة AES-256-GCM: node box.js seal in out | node box.js open in out   (المفتاح من /home/claude/.simkey، وما بينطبع)
const fs=require('fs'),C=require('crypto'),[,,m,i,o]=process.argv,K=Buffer.from(fs.readFileSync('/home/claude/.simkey','utf8').trim(),'hex');
if(K.length!==32)throw Error('simkey');const b=fs.readFileSync(i);
if(m==='seal'){const iv=C.randomBytes(12),c=C.createCipheriv('aes-256-gcm',K,iv);fs.writeFileSync(o,Buffer.concat([iv,c.update(b),c.final(),c.getAuthTag()]))}
else{const d=C.createDecipheriv('aes-256-gcm',K,b.subarray(0,12));d.setAuthTag(b.subarray(-16));fs.writeFileSync(o,Buffer.concat([d.update(b.subarray(12,-16)),d.final()]))}
console.log(m,fs.statSync(o).size);
