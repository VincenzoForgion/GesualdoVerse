/* ---------- in due o in tre sullo stesso mezzo, e l'avviso quando qualcuno ti parla ---------- */
// messaggi: va chiedo di salire, vo sali al posto p, vn niente posto, vi ti offro un passaggio. Chi viaggia lo dice nella presenza con su:[chi guida, posto]
const POSTI=[2,2,3,3,0,3,1],prn=n=>n.split(' ')[0],RIS=new Map();let CHIEV=null,passV=0;
const suMe=()=>[...ALTRI].filter(([,o])=>o.su&&o.su[0]==mioId()),postoL=()=>{if(!GU)return 0;const u=new Set(suMe().map(([,o])=>o.su[1]));for(const[k,r]of RIS)if(Date.now()-r.t<7e3)u.add(r.p);else RIS.delete(k);for(let p=1;p<=POSTI[GU.k];p++)if(!u.has(p))return p;return 0},
 occupati=k=>[...ALTRI.values()].filter(o=>o.su&&o.su[0]==k).length+(PASS&&PASS.k==k?1:0),kV=o=>clamp((o.m-1)/10|0,0,6);
const saliCon=k=>{const o=ALTRI.get(k);if(!o||!o.m||PASS||GU)return;const i=Math.random().toString(36).slice(2,8).padEnd(6,'0');CHIEV={k,i};mandaC(k,{t:'va',i});colpo('Chiedo a '+prn(o.n)+' di farti salire.');setTimeout(()=>{if(CHIEV?.i==i){CHIEV=null;colpo(prn(nomeA(k))+' non ha risposto. Forse deve ricaricare la pagina.')}},7e3)};
const imbarca=(k,p)=>{const o=ALTRI.get(k);if(!o||!o.m)return;if(P.fly)volo0();if(LAV)LAV.ruote=1;chiudiB();foglio(null);$('gesti').hidden=true;PASS={k,p,nv:0,x:o.x,y:o.y,v:0,kv:kV(o),pv:0,t0:performance.now()};P.run=false;P.yaw=o.a;P.pitch=-.12;vx=vy=0;document.body.classList.add('passa');colpo('Sei a bordo con '+prn(o.n)+'. Quando si ferma puoi scendere.')};
const scendiP=t=>{const q=PASS;if(!q)return;PASS=null;document.body.classList.remove('passa');const a=q.a||P.yaw;let p=null;for(const s of[1.5,-1.5,2.2,-2.2]){const x=q.x+Math.cos(a)*s,y=q.y+Math.sin(a)*s;if(!blocca(x,y)&&Math.abs(hgt(x,y)-hgt(q.x,q.y))<.9){p=[x,y];break}}if(Math.hypot(P.x-q.x,P.y-q.y)<6)[P.x,P.y]=free(...(p||[q.x,q.y]));if(!P.fly)P.h=hgt(P.x,P.y)+1.68;vx=vy=0;moved=true;if(t)colpo(t)};
VIAGGI=(k,m)=>{const o=ALTRI.get(k);if(!o)return;const n=prn(o.n);
 if(m.t=='va'){const p=RIS.get(k)?.p||postoL();if(!p||Math.abs(GU.v)>4)return void mandaC(k,{t:'vn',i:m.i});RIS.set(k,{p,t:Date.now()});mandaC(k,{t:'vo',i:m.i,p});colpo(n+' sale con te. Aspetta un attimo prima di partire.')}
 else if(m.t=='vo'&&CHIEV?.k==k&&CHIEV.i==m.i&&Number.isInteger(m.p)&&m.p>0&&m.p<4){CHIEV=null;if(!GU&&!PASS&&!GIOCOC()&&!PC&&!TU&&Math.hypot(o.X-P.x,o.Y-P.y)<14)imbarca(k,m.p)}
 else if(m.t=='vn'&&CHIEV?.k==k){CHIEV=null;colpo('Non c’è posto con '+n+', oppure è già ripartito.')}
 else if(m.t=='vi'&&o.m&&!GU&&!PASS&&!GIOCOC()&&!PC&&!TU&&on)chiedi(n+' ti offre un passaggio in '+VEI[kV(o)].n.toLowerCase()+'.','Sali',()=>saliCon(k),20e3)};
let offT=0;PULSV=s=>{if(PASS){const o=ALTRI.get(PASS.k);s(PASS.v>2.4?'Sei con '+prn(o?.n||'')+', scendi quando si ferma':'Scendi',()=>{if(PASS&&PASS.v>2.4)return colpo('Aspetta che si fermi.');scendiP()});return true}
 if(P.fly)return false;if(GU){if(Math.abs(GU.v)>1.5||!postoL())return false;let b=null,m=4.5;for(const[k,o]of ALTRI){if(o.m||o.su||o.f||o.cg)continue;const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<m){m=d;b=[k,o]}}if(!b||Date.now()-offT<6e3)return false;s('Fai salire '+prn(b[1].n),()=>{offT=Date.now();mandaC(b[0],{t:'vi',i:'pass'});colpo('Hai offerto un passaggio a '+prn(b[1].n)+'.')});return true}
 let b=null,m=4;for(const[k,o]of ALTRI){if(!o.m||o.v>2||occupati(k)>=POSTI[kV(o)])continue;const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<m){m=d;b=[k,o]}}if(!b||CHIEV)return false;s('Sali con '+prn(b[1].n),()=>saliCon(b[0]));return true};
// chi viaggia segue il mezzo di chi guida
{const G0=GUIDA;GUIDA=dt=>{const q=PASS;if(!q)return G0(dt);const o=ALTRI.get(q.k),n=performance.now();if(P.fly||GIOCOC()||GU||Math.hypot(P.x-q.x,P.y-q.y)>3){scendiP();return false}
 if(!o||!o.m){q.nv=q.nv||n;if(o||n-q.nv>5e3)scendiP('Sei sceso, la corsa è finita.');return true}q.nv=0;q.a=o.a;q.v=mix(q.v,o.v,.2);q.kv=kV(o);q.x=o.x;q.y=o.y;P.x=o.x;P.y=o.y;P.h=(o.vg?.userData.z??hgt(o.x,o.y))+1.68;vx=vy=0;moved=true;
 if(lk)q.pv=1.6;else if((q.pv-=dt)<0){let k=(o.a-P.yaw)%6.2832;k=k>Math.PI?k-6.2832:k<-Math.PI?k+6.2832:k;P.yaw+=k*(1-Math.exp(-dt*(1.2+q.v*.32)));P.pitch=mix(P.pitch,-.13,1-Math.exp(-dt*2))}return true};
 const C0=CAMG;CAMG=()=>{const q=PASS,o=q&&ALTRI.get(q.k);return o?.vg&&!P.fly&&o.vg.userData.z!=null?camV({k:q.kv,x:o.x,y:o.y,v:q.v,g:o.vg}):C0()}}
// ognuno vede gli altri seduti al loro posto
const mettiP=(g,p,t,av)=>{const u=g.userData,L=u.pas=u.pas||{},s=t+'/'+(av||'');if(L[p]?.s==s)return;if(L[p])levaP(g,p);L[p]={s};pilota(g,t,av,p)},levaP=(g,p)=>{const L=g.userData.pas,q=L?.[p];if(!q)return;if(q.o){q.o.userData.via=1;g.userData.I.remove(q.o)}delete L[p]};
PASSEG=()=>{const M=new Map();for(const[k,o]of ALTRI)if(o.vg)M.set(k,[o.vg,o,new Set()]);if(GU)M.set(mioId(),[GU.g,GU,new Set()]);
 for(const o of ALTRI.values()){const v=o.su&&M.get(o.su[0]);o.tg=o.tg||o.g.children.find(c=>c.isSprite);if(v){const p=o.su[1];v[2].add(p);mettiP(v[0],p,o.t,o.av);o.x=v[1].x;o.y=v[1].y;o.h=hgt(o.x,o.y);o.g.position.set(o.x,o.h,-o.y);const c=o.g.userData.c;if(c)c.parent.visible=false;if(o.tg)o.tg.position.y=2.12+.36*p;o.se=1}else if(o.se){o.se=0;if(o.tg)o.tg.position.y=2.12}}
 if(PASS){const v=M.get(PASS.k);if(v){v[2].add(PASS.p);mettiP(v[0],PASS.p,IO.t,IO.v)}if(IO.g)IO.g.visible=!v}
 for(const[g,,S]of M.values()){const u=g.userData;for(const p in u.pas||{})if(!S.has(+p))levaP(g,+p);if(u.pil?.userData.bz!=null)u.pil.position.z=u.pil.userData.bz-(u.k==0&&S.size?.15:0)}};
// ---- qualcuno vicino ha acceso il microfono: lo si dice col nome, e si risponde da li ----
const PARV=new Set();const chiParla=()=>{const L=[...ALTRI].filter(([k,o])=>o.vic&&o.mic&&!MUTI.has(k));for(const k of PARV)if(!L.some(([q])=>q==k)&&!(ALTRI.get(k)?.mic))PARV.delete(k);const b=$('parlante');
 if(!L.length||CHI||ARR||GIOCOC()||VOLO){b.hidden=true;return}const N=L.filter(([k])=>!PARV.has(k));if(N.length){for(const[k]of N)PARV.add(k);const n=N[0][1].n;if(MIC)colpo(n+' ti sta parlando.');else{chiParla.f=Date.now()+25e3;b.hidden=false;nota(740,.09,0,.14,'triangle');nota(990,.09,.14,.24,'triangle');navigator.vibrate?.(120)}}
 if(MIC||Date.now()>(chiParla.f||0))b.hidden=true;if(!b.hidden){const n=L.map(([,o])=>o.n);$('parlat').textContent=n.length>1?n[0]+(n.length>2?' e altri '+(n.length-1):' e '+n[1])+' ti stanno parlando':n[0]+' ti sta parlando'}};
setInterval(chiParla,400);$('parlasi').onclick=()=>{$('parlante').hidden=true;accendiM()};$('parlano').onclick=()=>{$('parlante').hidden=true;chiParla.f=0};
