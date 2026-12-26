import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root='dist';
const required=['index.html','blog/index.html','topics/index.html','projects/index.html','about/index.html','privacy/index.html','404.html','rss.xml','robots.txt','sitemap-index.xml','images/gideon-gontor.jpg'];
for(const f of required) assert((await stat(path.join(root,f))).isFile(), 'missing '+f);
async function walk(dir){const items=await readdir(dir,{withFileTypes:true});return (await Promise.all(items.map(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]))).flat();}
const files=(await walk(root)).filter(f=>f.endsWith('.html'));
let links=0;
for(const f of files){
 const html=await readFile(f,'utf8');
 assert(html.includes('<title>'), f+' missing title');
 for(const m of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#? ]*)"/g)){
  const link=m[1];const target=path.join(root,link);
  let ok=false;for(const candidate of [target,path.join(target,'index.html')]){try{if((await stat(candidate)).isFile()){ok=true;break;}}catch{}}
  assert(ok, f+' broken local link: '+link);links++;
 }
}
console.log('Verified '+files.length+' HTML pages and '+links+' local links.');
