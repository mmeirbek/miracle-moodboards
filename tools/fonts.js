const fs=require('fs'),path=require('path');
const OUT=process.argv[2];fs.mkdirSync(OUT+'/fonts',{recursive:true});
const src=fs.readFileSync(__dirname+'/gen.js','utf8');
const gfs=[...src.matchAll(/id: '(0\d-[a-z-]+)'[\s\S]*?gf: '([^']+)'/g)];
(async()=>{for(const [,id,gf] of gfs){
 const css=await (await fetch('https://fonts.googleapis.com/css2?'+gf+'&display=swap',{headers:{'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}})).text();
 let out=css;const urls=[...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];
 for(const u of urls){const name=u.split('/').pop();const b=Buffer.from(await (await fetch(u)).arrayBuffer());fs.writeFileSync(path.join(OUT,'fonts',name),b);out=out.split(u).join(name);}
 fs.writeFileSync(path.join(OUT,'fonts',id+'.css'),out);console.log(id,urls.length);}})();
