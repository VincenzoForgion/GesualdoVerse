/* ---------- la gente fa cose: chiacchiera, telefona, si siede, entra nei negozi, gioca a pallone, guarda i fuochi ---------- */
// ogni passante ha uno stato (o.st) che prende il posto della camminata: fermo, verso, siede, dentro, insieme, spazza, palla
let FUOCHIORA=()=>null,PORTE=[],tG=0;
const cas=(a,b)=>a+Math.random()*(b-a);let detta='';const uno1=L=>{let k=L[Math.random()*L.length|0];if(k===detta&&L.length>1&&k.length>4)k=L[(L.indexOf(k)+1)%L.length];return detta=k};
const FRASI={sal:['Buongiorno!','Uè, tutto a posto?','Salve!','Ciao, come stai?','Buona giornata!'],sera:['Buonasera!','Bella serata, eh?','Buonasera, state bene?'],pio:['Che tempo!','Mannaggia, l’ombrello buono è a casa.','Piove, statti accorto alle scale.'],nev:['Hai visto la neve?','Attento che si scivola.'],
 anno:['Auguri!','Buona fine e buon principio!','Stasera tutti in piazza!','A mezzanotte ci sono i fuochi.'],nuovo:['Buon anno!','Auguri a te e famiglia!'],
 dritte:['In Piazza Neviera i ragazzi giocano a pallone.','Se hai sete, l’acqua della fontana è gratis.','Los Panchos fa i panini in Piazza Umberto.','All’ippodromo corre il Palio dei Paesi.','Dal castello si vedono tutte le colline.','Al Bar Corso cercano una mano.','Il motorino si prende in piazza.'],
 tel:['Pronto? Sto in piazza.','Sì, sì, arrivo.','Mà, compro io il pane.'],fuo:['Guarda che belli!','Ooh!','Bellissimi!'],gol:['Passa!','Tira!','Gol!','Qua, qua!']};
const saluto=()=>{const c=CIELI[CIE][1],d=new Date(),m=d.getMonth(),g=d.getDate();if(m==11&&g==31&&Math.random()<.5)return uno1(FRASI.anno);if(m==0&&g<7&&Math.random()<.6)return uno1(FRASI.nuovo);if(Math.random()<.3)return uno1(FRASI.dritte);return uno1(c.s?FRASI.nev:c.p?FRASI.pio:time=='day'?FRASI.sal:FRASI.sera)};
const vicinoA=o=>!P.fly&&Math.hypot(o.x-P.x,o.y-P.y),angA=(o,x,y)=>Math.atan2(-(x-o.x),y-o.y);
// posti a sedere: panchine del paese e tavolini dei bar
const BENCHH=.45,SEDU=.47,SEDI=[],TAV=[[-59.7,-71.3,.3],[-59.9,-74.2,1.2]];
for(const[x,y,h,ry]of benches)for(const s of[-.42,.42])SEDI.push({x:x+Math.cos(ry)*s,y:y+Math.sin(ry)*s,a:ry+Math.PI,h:h+BENCHH,ch:null});
{const m=new T.MeshStandardMaterial({color:0x26382f,roughness:.45,metalness:.5}),l=new T.MeshStandardMaterial({color:0x8a5f38,roughness:.7}),B=(g,w,h,d,x,y,z,q)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),q);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;g.add(e)};
 for(const[x,y,a]of TAV){const g=new T.Group(),z=hgt(x,y)+.03,p=new T.Mesh(new T.CylinderGeometry(.36,.36,.03,24),l),s=new T.Mesh(new T.CylinderGeometry(.03,.03,.72,10),m),b=new T.Mesh(new T.CylinderGeometry(.2,.22,.03,18),m);p.position.y=.73;s.position.y=.37;b.position.y=.015;p.castShadow=true;g.add(p,s,b);for(const k of[-1,1]){const c=new T.Group();c.position.x=k*.78;c.rotation.y=k*Math.PI/2;B(c,.42,.04,.42,0,.45,0,l);B(c,.42,.3,.03,0,.78,.2,l);for(const u of[-1,1])for(const v of[-1,1])B(c,.03,.45,.03,u*.18,.22,v*.18,m);for(const u of[-1,1])B(c,.03,.5,.03,u*.18,.68,.2,m);g.add(c);const X=x+Math.cos(a)*k*.74,Y=y+Math.sin(a)*k*.74;SEDI.push({x:X,y:Y,a:a+k*Math.PI/2,h:z+.47,ch:null,bar:1});const t=oggetto('tazza');t.position.set(k*.16,.745,.05);g.add(t)}g.position.set(x,z,-y);g.rotation.y=a;scene.add(g);circ(x,y,.36)}}
// movimento diretto verso un punto, con i muri
const muovi=(o,x,y,v,dt)=>{const dx=x-o.x,dy=y-o.y,m=Math.hypot(dx,dy),z=Math.min(m,v*dt),x0=o.x,y0=o.y;if(m>.01){const[sx,sy,al]=m<.9?[dx,dy,false]:scansa(o,dx,dy,tG),sl=Math.hypot(sx,sy)||1,zz=al?0:z,w=free(o.x+sx/sl*zz,o.y+sy/sl*zz,.28);o.x=w[0];o.y=w[1];verso(o,Math.atan2(-dx,dy),dt*6)}o.v=mix(o.v||0,Math.hypot(o.x-x0,o.y-y0)/Math.max(dt,.001),.2);return m};
const mostra=(o,dt,v,d,parla=0)=>{o.g.visible=d<90;o.g.position.set(o.x,hgt(o.x,o.y),-o.y);o.g.rotation.y=o.a;passi(o.g,v,dt,parla)};
const libera=o=>{if(o.sede){o.sede.ch=null;o.sede=null}if(o.con){const c=o.con;o.con=null;if(c.con===o){c.con=null;c.st=null;c.ge=0;c.g.userData.ge=0}}o.st=null;o.g.userData.ge=0;o.g.userData.mira=null;o.prox=tG+cas(9000,26000)};
const fermati=(o,k,s)=>{o.st='fermo';o.k=k;o.fine1=tG+s*1000;o.g.userData.ge=GE(k)};
const insieme=(o,q,s)=>{for(const[a,b]of[[o,q],[q,o]]){a.st='insieme';a.con=b;a.fine1=tG+s*1000;a.t0=tG;a.dice=0;a.g.userData.ge=0}o.primo=1;q.primo=0};
// gente fissa in piazza: ogni tanto cambia gesto, da sola o mentre parla
const abitudini=(o,d,t)=>{const u=o.g.userData,cc=o.j==8||o.j==9;u.mira=d<7&&!P.fly?[P.x,P.y]:o.coppia?(q=>[q.x,q.y])(GENTE[o.j%2?o.j-1:o.j+1]):null;if(FUOCHIORA()){u.ge=GE(['esu','bat','fot','gua'][(o.j+(t/6000|0))%4]);u.mira=[-108,-2];o.a1=1;return}if(t>(o.camb||0)){o.camb=t+cas(6000,16000);o.gx=d<3?0:Math.random()<.5?0:GE(uno1(cc?['att','gua']:o.coppia?['rid','bev','ta2','rid','mes']:['tel','mes','gio','gua','bev']))}u.ge=d<2.6?0:o.gx||0};
// chi non sta nel giro dei passanti: seduti, ragazzi col pallone, spazzino, chi fa le foto
let PALLA=null;const figuranti=()=>{const N=(i,o={},tin)=>{const g=omino(nz(i),{sole:POCO,tinta:tin});g.visible=false;scene.add(g);const q={g,f:0,v0:1.2,v:0,x:0,y:0,a:0,s:0,d:1,tx:0,ty:1,e:null,solo:1,...o};GENTE.push(q);return q};
 const T1=SEDI.filter(s=>s.bar),pan=SEDI.filter(s=>!s.bar&&Math.hypot(s.x+45,s.y+20)<160);[[0,T1[0]],[15,T1[1]],[13,T1[2]],...(POCO?[]:[[14,T1[3]],[5,pan[0]],[4,pan[3]]])].forEach(([i,s],j)=>{if(!s)return;const o=N(i,{fisso:s},TINTI[j%7]);siedi(o,s,1e12);o.x=s.x;o.y=s.y;o.a=s.a;o.ds=1});
 N(18,{st:'spazza',x:-49,y:-77,casa:[-49,-77],porta:1},[1,1,1]).g.userData.porta='scopa';
 const fo=N(12,{st:'turista',x:-46.8,y:-63,a:0},TINTI[1]);fo.punti=[[-46.8,-63,-51,-70],[-44.5,-46,-46,-20],[-52.5,-77.5,-46,-58]];
 // pallone
 const c=[-15.5,40.5],g=new T.Group(),k=document.createElement('canvas');k.width=128;k.height=64;const x=k.getContext('2d');x.fillStyle='#f6f4ee';x.fillRect(0,0,128,64);x.fillStyle='#1c1c20';for(let j=0;j<4;j++)for(let i=0;i<5;i++){x.beginPath();x.arc(i*26+(j%2)*13+6,8+j*16,4.6,0,7);x.fill()}const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const b=new T.Mesh(new T.SphereGeometry(.13,16,12),new T.MeshStandardMaterial({map:tx,roughness:.5}));b.castShadow=true;g.add(b);g.visible=false;scene.add(g);PALLA={g,b,c,x:c[0],y:c[1],z:0,vx:0,vy:0,vz:0,h:hgt(...c),chi:null,t:0};
 for(const[i,p]of[[16,[-18,41]],[17,[-13,39]]])N(i,{st:'palla',x:p[0],y:p[1],v0:3},[1,1,1]);
 // due coppie a passeggio fianco a fianco
 const L=GENTE.filter(o=>!o.fermo&&!o.solo);for(const[a,b]of[[0,1],[2,3]])if(L[b]){L[b].segue=L[a];L[a].duo=L[b];L[a].v0=L[b].v0=.95}
 GENTE.forEach((o,i)=>{o.prox=cas(5000,20000)+performance.now();if(!o.fermo&&!o.solo)o.wa=['','wa2','wa3','wa4',''][i%5]})};
const siedi=(o,s,ms)=>{o.st='siede';o.sede=s;s.ch=o;o.fine1=tG+ms;o.k=0;o.camb=0;o.ds=0};
const VWA={m:{wa2:.69,wa3:1.35,wa4:1.05},f:{wa2:.93,wa3:1.32,wa4:.88}};
const prepara=(dt,t)=>{tG=t;const piove=CIELI[CIE][1].p||CIELI[CIE][1].s;for(const o of GENTE){const u=o.g.userData;if(o.wa&&u.A&&!o.wok){o.wok=1;const s=SESSO[u.i]?'f':'m';u.mo.prendi(o.wa).then(c=>{const a=u.mx.clipAction(c);a.play();a.setEffectiveWeight(0);u.A.wal.stop();u.A.wal=a;u.vw=VWA[s][o.wa]}).catch(()=>{})}if(!o.fermo&&!o.st||o.st=='insieme'||o.st=='verso')u.br=piove&&(o.omb??=Math.random()<.8)?'omb':o.alTel&&!EP?'tel':0;else if(o.st!='fermo')u.br=0}
 if(PALLA)palla(dt,t)};
// pallone: rotola, rimbalza sui muri; lo calcia anche chi gioca passandoci sopra
const palla=(dt,t)=>{const B=PALLA,d=Math.hypot(B.x-P.x,B.y-P.y),br=CIELI[CIE][1].p||time=='night'||EP==1||EP==2;B.via=br;B.g.visible=d<80&&!br;if(!B.g.visible)return;if(d<.62&&!P.fly&&t-B.t>260){const v=Math.hypot(vx,vy);if(v>.4){B.vx=vx/v*(3+v*1.5);B.vy=vy/v*(3+v*1.5);B.vz=1.2+v*.45;B.t=t}}
 let x=B.x+B.vx*dt,y=B.y+B.vy*dt;const bx=blocca(x,B.y),by=blocca(B.x,y);if(bx){B.vx*=-.55;x=B.x}if(by){B.vy*=-.55;y=B.y}B.vz-=9.8*dt;const f=Math.exp(-dt*(B.z<.02?.95:.15));B.vx*=f;B.vy*=f;const h=suolo(x,y,B.h);if(h-B.h>.3){B.vx*=-.4;B.vy*=-.4;x=B.x;y=B.y}else{B.z+=B.h-h;B.h=h}B.z+=B.vz*dt;if(B.z<0){B.z=0;B.vz=B.vz<-1?-B.vz*.5:0}const m=Math.hypot(x-B.x,y-B.y);if(m>1e-4){q1.setFromAxisAngle(vA.set(-(y-B.y),0,-(x-B.x)).normalize(),-m/.13);B.b.quaternion.premultiply(q1)}B.x=x;B.y=y;if(Math.hypot(x-B.c[0],y-B.c[1])>24){B.x=B.c[0];B.y=B.c[1];B.h=hgt(...B.c);B.vx=B.vy=B.z=B.vz=0}B.g.position.set(B.x,B.h+B.z+.14,-B.y)};
const vive=(o,dt,t)=>{const u=o.g.userData,d=Math.hypot(o.x-P.x,o.y-P.y);
 // chi passeggia con un altro gli sta accanto
 if(o.segue&&!o.st){const q=o.segue;if(!q.g.visible&&q.st!='dentro'){o.g.visible=false;return true}if(q.st=='dentro'){o.x+=0;u.ge=GE('att');mostra(o,dt,0,d);return true}const sx=-Math.sin(q.a),sy=Math.cos(q.a),X=q.x+sy*.72,Y=q.y-sx*.72,m=Math.hypot(X-o.x,Y-o.y);if(m>9||!o.e){o.e=o.e||q.e;o.x=X;o.y=Y;o.a=q.a}else muovi(o,X,Y,Math.min(2.6,q.v+m*1.6),dt);if(m<.35)verso(o,q.st?angA(o,q.x,q.y):q.a,dt*5);const pa=Math.sin(t/3100+o.f*9)>.1;u.mira=pa||q.st?[q.x,q.y]:null;q.g.userData.mira=q.g.userData.mira||(!pa&&!q.st?[o.x,o.y]:null);u.ge=q.st=='fermo'&&o.v<.2?q.k=='fot'?0:GE('ta2'):0;mostra(o,dt,m<.12?Math.min(o.v,q.v+.1):Math.min(o.v,2.6),d);return true}
 if(o.fermo)return false;
 if(!o.st){if(!o.e||d>95)return false;u.mira=d<5&&!P.fly?[P.x,P.y]:null;
  const fu=FUOCHIORA();if(fu&&d<80){fermati(o,uno1(['esu','bat','fot','gua']),cas(4,9));o.fu=1;if(d<14&&Math.random()<.5)dici(o,uno1(FRASI.fuo));return true}
  if(t<o.prox||o.v<.2)return false;o.prox=t+cas(2500,5000);if(CIELI[CIE][1].p)return false;
  // due che si incrociano si fermano a parlare
  if(!o.duo)for(const q of GENTE)if(q!==o&&!q.fermo&&!q.solo&&!q.st&&!q.segue&&!q.duo&&q.e&&t>(q.soc||0)&&Math.hypot(q.x-o.x,q.y-o.y)<4){o.soc=q.soc=t+6e4;insieme(o,q,cas(12,26));return true}
  const r=Math.random();
  if(r<.34){const s=SEDI.filter(s=>!s.ch&&Math.hypot(s.x-o.x,s.y-o.y)<16).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0];if(s&&!o.duo){s.ch=o;o.sede=s;vai(o,s.x-Math.sin(s.a)*.5,s.y+Math.cos(s.a)*.5,()=>siedi(o,s,cas(22e3,6e4)));return true}}
  if(r<.7){const n=PORTE.find(n=>Math.hypot(n.x-o.x,n.y-o.y)<15);if(n){vai(o,n.x,n.y,()=>{if(n.dentro){o.st='dentro';o.fine1=tG+cas(7e3,16e3)}else{fermati(o,'gua',cas(4,7));o.dopo=()=>{u.porta='borsa';fermati(o,'bev',cas(6,10))}}o.nz=n});return true}}
  if(r<.9){fermati(o,uno1(['mes','tel','fot','gua','mes','att']),cas(6,15));if(o.k=='tel'&&d<12)dici(o,uno1(FRASI.tel));return true}
  o.alTel=!o.alTel;return false}
 u.mira=null;
 if(d>110&&!o.solo){libera(o);o.g.visible=false;return false}
 if(o.solo&&d>95){o.g.visible=false;return true}
 if(o.st=='fermo'){if(o.k=='sal'||o.sp)verso(o,angA(o,P.x,P.y),dt*5),u.mira=[P.x,P.y];else if(o.fu)verso(o,angA(o,-108,-2),dt*3);o.v=mix(o.v,0,.2);mostra(o,dt,o.v,d,o.sp&&t>o.t0+2200?1:0);if(o.sp&&t>o.t0+2200)u.ge=0;if(t>o.fine1){const f=o.dopo;o.dopo=null;o.fu=0;o.sp=0;if(f)f();else torna(o)}return true}
 if(o.st=='verso'){const m=muovi(o,o.vx1,o.vy1,o.v0*1.05,dt);mostra(o,dt,Math.min(o.v,2.2),d);if(m<.16){const f=o.arr;o.arr=null;o.st=null;if(f)f()}else if(t>o.lim){libera(o);o.arr=null;strada(o)}return true}
 if(o.st=='siede'){const s=o.sede;if(!s){libera(o);return true}o.ds=Math.min(1,(o.ds||0)+dt*(o.fisso?9:1.6));o.x=mix(o.x,s.x,o.ds);o.y=mix(o.y,s.y,o.ds);verso(o,s.a,dt*7);o.v=0;if(t>(o.camb||0)){o.camb=t+cas(5000,12000);o.k=uno1(['sie','sir','sie','sig'])}u.ge=GE(o.k||'sie');const c=s.bar&&SEDI.find(q=>q!==s&&q.bar&&q.ch&&Math.hypot(q.x-s.x,q.y-s.y)<1.8);u.mira=d<4&&!P.fly?[P.x,P.y]:c?[c.x,c.y]:null;o.g.visible=d<75&&!(CIELI[CIE][1].p);if(o.g.visible){const w=u.gw||0,sg=u.auto;u.auto=1;o.g.position.set(o.x,mix(hgt(o.x,o.y),s.h-SEDU*(u.mo?.taglia||1),o.ds),-o.y);o.g.rotation.y=o.a;passi(o.g,0,dt);u.auto=sg}
  if(t>o.fine1&&!o.fisso){u.ge=0;s.ch=null;o.sede=null;torna(o)}return true}
 if(o.st=='dentro'){o.g.visible=false;if(t>o.fine1){u.porta='borsa';o.st=null;torna(o)}return true}
 if(o.st=='insieme'){const q=o.con;if(!q){libera(o);return true}const m=Math.hypot(q.x-o.x,q.y-o.y),e=t-o.t0;if(m>1.25&&e<6000)muovi(o,q.x,q.y,1.1,dt);else{o.v=mix(o.v,0,.2);if(m<.8&&m>.01)[o.x,o.y]=free(o.x-(q.x-o.x)/m*dt*.6,o.y-(q.y-o.y)/m*dt*.6,.28);verso(o,angA(o,q.x,q.y),dt*5)}u.mira=[q.x,q.y];const mio=((e/4200|0)+(o.primo?0:1))%2;u.ge=m>1.6?0:e<2600&&o.primo||e>1200&&e<3400&&!o.primo?GE('sal'):mio?0:(e/4200|0)%5==3?GE('rid'):0;if(!o.dice&&m<1.6&&d<16&&(o.primo||e>2600)){o.dice=1;dici(o,saluto())}mostra(o,dt,o.v<.12?0:Math.min(o.v,2),d,mio&&m<1.6&&!u.ge?1:0);if(t>o.fine1){const c=o.con;o.con=null;c.con=null;for(const z of[o,c]){z.g.userData.ge=0;z.st=null;torna(z)}}return true}
 if(o.st=='spazza'){o.g.visible=!CIELI[CIE][1].p&&time!='night';if(!o.g.visible)return true;if(!o.meta||t>o.lim){const a=cas(0,6.28),r=cas(1,6);o.meta=free(o.casa[0]+Math.cos(a)*r,o.casa[1]+Math.sin(a)*r,.4);o.lim=t+15e3;o.pul=0}const m=o.pul?0:Math.hypot(o.meta[0]-o.x,o.meta[1]-o.y);if(!o.pul&&m<.3){o.pul=t+cas(7e3,13e3);o.lim=t+3e4}if(o.pul){u.ge=GE('tav');o.v=0;if(t>o.pul){o.meta=null;o.pul=0}}else{u.ge=0;muovi(o,...o.meta,.8,dt)}u.mira=d<4&&!P.fly?[P.x,P.y]:null;mostra(o,dt,o.v,d);return true}
 if(o.st=='turista'){const q=o.punti[o.qp||0];o.g.visible=!CIELI[CIE][1].p;if(!o.g.visible)return true;if(!o.fo){u.ge=0;const m=muovi(o,q[0],q[1],1.15,dt);if(m<.25||t>(o.lim||(o.lim=t+4e4)))o.fo=t+cas(9e3,16e3)}else{o.v=mix(o.v,0,.2);verso(o,angA(o,q[2],q[3]),dt*4);u.ge=GE('fot');if(t>o.fo){o.fo=0;o.lim=0;o.qp=((o.qp||0)+1)%o.punti.length}}mostra(o,dt,o.v,d);return true}
 if(o.st=='palla'){const B=PALLA;o.g.visible=!B.via;if(B.via)return true;const X=B.x-B.vx*.05,Y=B.y-B.vy*.05,m=Math.hypot(X-o.x,Y-o.y),q=GENTE.find(g=>g!==o&&g.st=='palla'),mq=Math.hypot(X-q.x,Y-q.y);u.mira=[B.x,B.y];const io=m<mq+(B.chi===o?.6:0)&&t-(o.cal||0)>900,sp=Math.hypot(B.vx,B.vy);
  if(io){B.chi=o;muovi(o,X,Y,m>1.6?3.1:1.7,dt);if(m<.5&&sp<4){const p=Math.hypot(P.x-B.x,P.y-B.y)<9&&!P.fly&&Math.random()<.35?[P.x,P.y]:Math.hypot(B.x-B.c[0],B.y-B.c[1])>7?B.c:[q.x,q.y],a=Math.atan2(p[1]-B.y,p[0]-B.x)+cas(-.25,.25),f=cas(3.4,5.4);B.vx=Math.cos(a)*f;B.vy=Math.sin(a)*f;B.vz=cas(.4,2.2);o.cal=t;B.t=t;if(d<22&&Math.random()<.3)dici(o,uno1(FRASI.gol))}}
  else{const a=Math.atan2(o.y-B.c[1],o.x-B.c[0])+.3,X2=B.c[0]+Math.cos(a)*4,Y2=B.c[1]+Math.sin(a)*4;if(Math.hypot(X2-o.x,Y2-o.y)>1.2)muovi(o,X2,Y2,1.6,dt);else{o.v=mix(o.v,0,.2);verso(o,angA(o,B.x,B.y),dt*6)}}
  o.v=Math.min(o.v,3.4);mostra(o,dt,o.v<.1?0:o.v,d);return true}
 return false};
// se resta bloccato riparte dalla strada piu vicina
const strada=o=>{let b=1e9;for(const e of GRA.E)for(let s=0;s<=e.L;s+=2){const q=lungo(e,s),d=Math.hypot(q[0]-o.x,q[1]-o.y);if(d<b){b=d;o.e=e;o.s=s}}};
const vai=(o,x,y,f)=>{const s=o.sede;o.st='verso';o.g.userData.ge=0;o.vx1=x;o.vy1=y;o.arr=f;o.lim=tG+22e3;o.sede=s};
// torna sulla strada da dove era venuto
const torna=o=>{o.g.userData.ge=0;o.sede=null;const q=lungo(o.e,o.s);vai(o,q[0]+(o.ty||0)*o.f,q[1]-(o.tx||0)*o.f,()=>{o.st=null;o.prox=tG+cas(9000,28000)})};
// parla con chi hai davanti
const chiVicino=()=>{if(!vivo||P.fly)return null;let b=null,m=2.7;for(const o of GENTE){if(!o.g.visible||o.nuv)continue;const d=Math.hypot(o.x-P.x,o.y-P.y);if(d>m)continue;const f=Math.cos(P.yaw)*(o.y-P.y)-Math.sin(P.yaw)*(o.x-P.x);if(f<-.3)continue;m=d;b=o}return b};
const parlaCon=o=>{const u=o.g.userData,f=(o.st=='palla'?uno1(['Giochi con noi?','Tira!','Passala!']):o.st=='spazza'?uno1(['Tengo la piazza pulita per stasera.','Attento al pallone, là sopra.']):o.st=='turista'?uno1(['Che bel castello! Mi fai una foto?','Sono in vacanza, qui è bellissimo.']):saluto());dici(o,f);if(!o.fermo&&!o.solo&&!o.segue&&(!o.st||o.st=='fermo')){fermati(o,'sal',7);o.sp=1;o.t0=tG}else u.mira=[P.x,P.y];return f};
