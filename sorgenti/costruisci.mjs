// Ricostruisce il sito nella cartella principale del repository: npm install, poi node costruisci.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {build} from 'esbuild';
const Q=path.dirname(fileURLToPath(import.meta.url)),SITO=path.join(Q,'..'),L=f=>fs.readFileSync(path.join(Q,f),'utf8'),scrivi=(f,t)=>fs.writeFileSync(path.join(SITO,f),t);
// i pezzi del gioco vivono in un solo modulo: si uniscono in ordine di nome
const gioco=fs.readdirSync(path.join(Q,'gioco')).filter(f=>f.endsWith('.js')).sort().map(f=>L('gioco/'+f)).join('\n');
fs.mkdirSync(path.join(Q,'tmp'),{recursive:true});fs.writeFileSync(path.join(Q,'tmp/main.js'),gioco);fs.writeFileSync(path.join(Q,'tmp/tutto.js'),"import '../pre.js';import './main.js';");
for(const[da,a]of[['sala.js','sala.js'],['tmp/tutto.js','main.js'],['adm/conta.js','conta.js'],['adm/conto.js','conto.js'],['adm/admin.js','admin.js']])
 await build({entryPoints:[path.join(Q,da)],outfile:path.join(SITO,a),bundle:true,format:'esm',minify:true,legalComments:'eof',platform:'browser',target:'es2022',define:{global:'globalThis'},absWorkingDir:Q,logLevel:'warning'});
scrivi('admin.html',L('adm/admin.html'));scrivi('index.html',L('index.html'));fs.rmSync(path.join(Q,'tmp'),{recursive:true});console.log('Fatto: controlla index.html e poi carica.');
