global.window=global;window.SS=[];window.ADD=a=>window.SS.push(...a);
const fs=require('fs');for(const f of process.argv.slice(2))eval(fs.readFileSync(f,'utf8'));
let err=0;const ids=new Set();
const sents=t=>t.match(/[^.!?]+[.!?]+["“]?/g).map(x=>x.trim());
for(const s of SS){const e=m=>{console.log(s.id,m);err++};
 if(ids.has(s.id))e('dup');ids.add(s.id);
 for(const k of['t','st','g','v','gr','h','w','d','q2','q3'])if(!s[k])e('missing '+k);
 if(s.v.length<10)e('vocab '+s.v.length);s.v.forEach(v=>{if(v.length!==4)e('vocab len '+v[0])});
 if(s.gr.dr.some(d=>!d[0].includes('___')))e('drill no gap');
 if(s.gr.ex.length<4)e('ex');
 [...s.q2,...s.q3,...s.h.q].forEach(q=>{if(!(q[2]>=0&&q[2]<q[1].length))e('ans '+q[0])});
 if(s.q2.length<5||s.q3.length<5)e('quiz len');
 const nd=sents(s.h.tx).filter(x=>{const n=x.split(' ').length;return n>=5&&n<=13}).length;if(nd<3)e('dict sentences '+nd);
 s.w.k.forEach(k=>{try{new RegExp(k[1],'i')}catch(x){e('regex '+k[1])}});
 if(!s.w.m.match(/\S+/g)||s.w.k.filter(k=>new RegExp(k[1],'i').test(s.w.m)).length<s.w.k.length)e('model misses checks: '+s.w.k.filter(k=>!new RegExp(k[1],'i').test(s.w.m)).map(k=>k[0]).join('; '));
 const gaps=s.d.l.filter(l=>/\{/.test(l[1])).length;if(gaps<5)e('gaps '+gaps);
 if(s.v.filter(v=>/^(der|die|das) /.test(v[0])&&!/Pl\./.test(v[1])).length<3)e('few nouns');
}
console.log(SS.length,'sessions',err,'errors');
