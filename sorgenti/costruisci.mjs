// Ricostruisce il sito nella cartella principale del repository: npm install, poi node costruisci.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {build} from 'esbuild';
const Q=path.dirname(fileURLToPath(import.meta.url)),SITO=path.join(Q,'..'),L=f=>fs.readFileSync(path.join(Q,f),'utf8'),scrivi=(f,t)=>fs.writeFileSync(path.join(SITO,f),t);
// i pezzi del gioco vivono in un solo modulo: si uniscono in ordine di nome
const gioco=fs.readdirSync(path.join(Q,'gioco')).filter(f=>f.endsWith('.js')).sort().map(f=>L('gioco/'+f)).join('\n');
fs.mkdirSync(path.join(Q,'tmp'),{recursive:true});fs.writeFileSync(path.join(Q,'tmp/main.js'),gioco);fs.writeFileSync(path.join(Q,'tmp/tutto.js'),"import '../pre.js';import './main.js';");
for(const[da,a]of[['sala.js','sala.js'],['adm/conta.js','conta.js'],['adm/conto.js','conto.js'],['adm/admin.js','admin.js']])
 await build({entryPoints:[path.join(Q,da)],outfile:path.join(SITO,a),bundle:true,format:'esm',minify:true,legalComments:'eof',platform:'browser',target:'es2022',define:{global:'globalThis'},absWorkingDir:Q,logLevel:'warning'});
scrivi('admin.html',L('adm/admin.html'));
// il gioco viaggia dentro index.html: cosi pagina e codice sono sempre della stessa versione, anche se un sito intermedio tiene copie vecchie dei file
const g=(await build({entryPoints:[path.join(Q,'tmp/tutto.js')],write:false,bundle:true,format:'esm',minify:true,legalComments:'eof',platform:'browser',target:'es2022',define:{global:'globalThis'},absWorkingDir:Q,logLevel:'warning'})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script').replace(/<!--/g,'<\\!--');
const tag='<script type="module" src="main.js"></script>',pag=L('index.html');if(pag.split(tag).length!=2)throw Error('manca '+tag);scrivi('index.html',pag.replace(tag,()=>'<script type="module">\n'+g+'\n</script>'));// main.js serve a chi riceve ancora una pagina vecchia: prima aggiunge i pezzi di pagina che mancano, poi parte lo stesso gioco
const corpo=pag.slice(pag.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g,''),stile=[...pag.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
scrivi('main.js','{const N=new DOMParser().parseFromString('+JSON.stringify('<!doctype html>'+corpo)+',"text/html");let m=0;for(const e of N.querySelectorAll("[id]")){if(document.getElementById(e.id))continue;const p=e.parentElement,q=p===N.body?document.body:p.id?document.getElementById(p.id):document.getElementById(p.closest("[id]")?.id)?.querySelector(p.className?"."+p.className.split(" ")[0]:p.tagName);if(q){q.append(document.importNode(e,true));m++}}if(m){const s=document.createElement("style");s.textContent='+JSON.stringify(stile)+';document.head.append(s)}}\n'+g);
fs.rmSync(path.join(Q,'tmp'),{recursive:true});console.log('Fatto: controlla index.html e poi carica.');
