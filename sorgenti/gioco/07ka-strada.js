/* ---------- la strada vera fra Gesualdo e Villamaina: si percorre a piedi o in auto, senza schermate ----------
 I due paesi stanno lontani nel mondo del gioco. La strada e una sola, costruita due volte uguale: la prima meta attaccata
 a Gesualdo, la seconda a Villamaina. A meta, dentro una trincea fra gli alberi dove si vede soltanto la strada, chi passa
 viene spostato dall'una all'altra: intorno e tutto identico e non si nota. */
const STR428=(()=>{const g=Math.PI/180,LU=500,MEZ=250,VIS=125,ST=4,E0=USCITE[0],r0=Math.atan2(E0.dy,E0.dx)/g;
 const AN=[[0,r0],[45,r0],[140,-22],[168,-22],[332,-112],[350,-112],[455,-49.4],[500,-49.4]];
 const ang=s=>{for(let i=1;i<AN.length;i++)if(s<=AN[i][0]){const[a,p]=AN[i-1],[b,q]=AN[i];return mix(p,q,ss(a,b,s))*g}return AN[AN.length-1][1]*g};
 // pendenze: si scende dal paese, si attraversa il fondovalle, si risale
 const ZK=[[0,0],[60,-1.2],[120,-3],[180,-5],[250,-10.5],[335,-13.5],[410,-9],[470,-2],[500,0]];const zr=s=>{for(let i=1;i<ZK.length;i++)if(s<=ZK[i][0]){const[a,p]=ZK[i-1],[b,q]=ZK[i],t=(s-a)/(b-a),h=b-a,m=j=>{const A=ZK[Math.max(0,j-1)],B=ZK[Math.min(ZK.length-1,j+1)];return j==0||j==ZK.length-1?-.03*(j?-1:1):(B[1]-A[1])/(B[0]-A[0])},t2=t*t,t3=t2*t;return p*(2*t3-3*t2+1)+h*m(i-1)*(t3-2*t2+t)+q*(-2*t3+3*t2)+h*m(i)*(t3-t2)}return 0};
 const Q=[];{let x=E0.x,y=E0.y;const d=.5;for(let s=0;s<=LU;s+=d){if(Math.round(s/d)%4==0){const a=ang(s);Q.push({x,y,s,dx:Math.cos(a),dy:Math.sin(a)})}const a=ang(s+d/2);x+=Math.cos(a)*d;y+=Math.sin(a)*d}}
 const Z0=hgt(E0.x-E0.dx*.5,E0.y-E0.dy*.5),F=Q[Q.length-1],S0=[176,-26],V0=pV(...S0),OV=[V0[0]-F.x,V0[1]-F.y],hw=s=>mix(E0.w/2,3.05,ss(20,140,s)),lim=s=>hw(s)+1.25;
 const B={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};for(const q of Q){B.x0=Math.min(B.x0,q.x-50);B.x1=Math.max(B.x1,q.x+50);B.y0=Math.min(B.y0,q.y-50);B.y1=Math.max(B.y1,q.y+50)}
 // dove siamo lungo la strada: s metri da Gesualdo, l metri a sinistra dell'asse
 const dove=(x,y)=>{const v=inV(x);if(v){x-=OV[0];y-=OV[1]}if(x<B.x0||x>B.x1||y<B.y0||y>B.y1)return null;let b=0,bd=1e9;for(let i=0;i<Q.length;i+=6){const d=(Q[i].x-x)**2+(Q[i].y-y)**2;if(d<bd){bd=d;b=i}}for(let i=Math.max(0,b-6);i<=Math.min(Q.length-1,b+6);i++){const d=(Q[i].x-x)**2+(Q[i].y-y)**2;if(d<bd){bd=d;b=i}}const q=Q[b],X=x-q.x,Y=y-q.y;return{v,s:q.s+X*q.dx+Y*q.dy,l:-X*q.dy+Y*q.dx,q}};
 const punto=(s,l,v)=>{s=clamp(s,0,LU);const i=Math.min(Q.length-1,Math.round(s/2)),q=Q[i],e=s-q.s;return[q.x+q.dx*e-q.dy*l+(v?OV[0]:0),q.y+q.dy*e+q.dx*l+(v?OV[1]:0)]};
 const COL=[-48,-38,-30,-24,-19,-15,-12,-9.5,-7.6,-6.2,-5.3,-4.4,-3.05,-1.5,0,1.5,3.05,4.4,5.3,6.2,7.6,9.5,12,15,19,24,30,38,48],NC=COL.length,T2=[null,null];
 // sezione della strada: piano, cunetta, scarpata alta in mezzo al percorso, poi si raccorda al terreno che c'e
 const col=(s,c)=>{const a=Math.abs(c),h=hw(s);return a<=3.05?c/3.05*h:Math.sign(c)*(a-3.05+h)};
 const sez=(s,c,ter)=>{const a=Math.abs(c)-3.05,z=zr(s);if(a<=.01)return z-.035*Math.abs(c)/3;const H=ss(45,125,s)*ss(LU-45,LU-125,s),n=fbm(s*.05+(c>0?9:40),c*.07+3)-.5,w=ss(0,26,Math.min(s,LU-s));
  let b=z+(a<1.5?-.05-.3*ss(.4,1.3,a)*H:-.35*H+ss(1.5,9.5,a)*(8.2+4*n)*H+ss(9,20,a)*1.6*H);const t=ter-.25,k=ss(mix(1.4,21,H),mix(12,44,H),a);return mix(mix(t,b,Math.max(w,ss(3,0,a))),t,k)};
 const griglia=(v,da,a,base)=>{const R=[];for(let s=da;s<=a+.01;s+=ST){const r=[];for(let j=0;j<NC;j++){const l=col(s,COL[j]),p=punto(s,l,v);r.push(sez(s,COL[j],base(...p)-(v?ZV:Z0)))}R.push({s,r})}return{da,a,R}};
 const zeta=[()=>Z0,()=>VM.quota(...S0)];let ZV=0;
 // quota in un punto: la stessa griglia della superficie disegnata
 const quota=(x,y)=>{const d=dove(x,y);if(!d)return null;const G=T2[d.v?1:0];if(!G||d.s<=0||d.s>=LU||d.s<G.da||d.s>G.a)return null;const h=hw(d.s),A=Math.abs(d.l),c=A<=h?d.l/h*3.05:Math.sign(d.l)*(A-h+3.05);if(Math.abs(c)>=47)return null;let j=0;while(j<NC-2&&COL[j+1]<c)j++;const f=(c-COL[j])/(COL[j+1]-COL[j]),u=(d.s-G.da)/ST,i=Math.min(G.R.length-2,Math.floor(u)),e=u-i,a=G.R[i].r,b=G.R[i+1].r;return mix(mix(a[j],a[j+1],f),mix(b[j],b[j+1],f),e)+(d.v?ZV:Z0)};
 // corsia d'ingresso di Villamaina, dal bordo della strada nuova fino alla zona gia percorribile
 const corsia=(x,y,r)=>{let b=null,bd=1e9;for(const a of VM.ST_V.q.slice(0,34)){const p=pV(a.x,a.y),d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=p}}const m=VM.ST_V.q?4.1-Math.min(r,1):3;if(bd>12)return null;return bd<=m?[x,y]:[b[0]+(x-b[0])*m/bd,b[1]+(y-b[1])*m/bd]};
 const libero=(x,y,r)=>{const d=dove(x,y);if(!d)return null;const v=d.v;if(!v&&d.s<=0||v&&!T2[1])return null;if(v&&d.s>=LU)return VM.zona(...inMappa(x,y))?null:corsia(x,y,r);const m=lim(d.s)-Math.min(r,1.1)+.38,A=Math.abs(d.l);if(A>m+4&&(v?LU-d.s:d.s)<34)return null;const s=v?Math.max(d.s,MEZ-60):Math.min(d.s,MEZ+(VM&&VM.pronta?60:8));return A<=m&&s==d.s?[x,y]:punto(s,clamp(d.l,-m,m),v)};
 /* ---- disegno ---- */
 const mE=new T.MeshStandardMaterial({map:X.grass,normalMap:X.grass_n,vertexColors:true,roughness:.96}),mS=new T.MeshStandardMaterial({map:X.asph,normalMap:X.asph_n,vertexColors:true,roughness:.95});for(const m of[mE,mS]){m.onBeforeCompile=luce;conMeteo(m)}
 const pezzo=(v,da,a)=>{const G=T2[v],zb=v?ZV:Z0,g=new T.Group(),geo=(j0,j1,uv,cl,alz=0)=>{const p=[],u=[],c=[],I=[],n=j1-j0+1;G.R.forEach(({s,r},i)=>{for(let j=j0;j<=j1;j++){const l=col(s,COL[j]),q=punto(s,l,v);p.push(q[0]-(v?VX:0),r[j]+zb+alz,-q[1]+(v?VY:0));u.push(...uv(s,l));c.push(...cl(s,COL[j],r[j]));if(i&&j>j0){const o=p.length/3-1;I.push(o-1,o-n,o-n-1,o-1,o,o-n)}}});const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('uv',new T.Float32BufferAttribute(u,2));q.setAttribute('color',new T.Float32BufferAttribute(c,3));q.setIndex(I);q.computeVertexNormals();return q};
  const agg=(q,m,o)=>{const e=new T.Mesh(q,m);e.receiveShadow=true;e.castShadow=!!o;g.add(e)};const iA=COL.indexOf(-3.05),iB=COL.indexOf(3.05);
  const erba=(s,c)=>{const a=Math.abs(c)-3.05,n=fbm(s*.06,c*.11+20),t=ss(.2,1.2,a),e=v?1:mix(.8,1,ss(0,120,s));const k=(.95+1.25*n)*e,te=ss(.56,.7,fbm(s*.09+50,c*.2))*ss(1.5,4,a)*ss(14,8,a);return[mix(mix(1.15,k*.88,t),1.5,te*.7),mix(mix(1.05,k*.98,t),1.2,te*.7),mix(mix(.85,k*.9,t),.9,te*.7)]};
  agg(geo(0,iA,(s,l)=>[l*.3,s*.3],erba),mE,1);agg(geo(iB,NC-1,(s,l)=>[l*.3,s*.3],erba),mE,1);
  agg(geo(iA,iB,(s,l)=>[l*.25,s*.25],(s,c)=>{const e=Math.abs(c)/3.05,k=1.22-.12*Math.exp(-(((e-.5)/.17)**2))-.16*ss(.86,1,e)+.1*(fbm(s*.11,c*.3)-.5);return[k*1.03,k,k*.95]},.012),mS);
  // strisce ai bordi e mezzeria tratteggiata
  {const M2=new Mesher(),R=(s0,s1,l,w)=>{const N=Math.max(1,Math.ceil((s1-s0)/2));for(let i=0;i<N;i++){const a=s0+(s1-s0)*i/N,b=s0+(s1-s0)*(i+1)/N,q=(s,e)=>{const k=punto(s,e,v);return[k[0]-(v?VX:0),k[1]-(v?VY:0),hgt(...k)+.035]},L=s=>typeof l=='function'?l(s):l;M2.face([q(a,L(a)+w),q(a,L(a)-w),q(b,L(b)-w),q(b,L(b)+w)],[[0,0],[1,0],[1,1],[0,1]],[.60,.60,.57])}};
   const a0=Math.max(da,v?da:3),b0=Math.min(a,v?LU-.5:a);for(const k of[-1,1])for(let s=a0;s<b0-1;s+=10)R(s,Math.min(b0,s+10),s=>k*(hw(s)-.28),.06);for(let s=Math.ceil(a0/9)*9;s+4<b0;s+=9)R(s,s+4,0,.06);agg(M2.geo(),M.paint)}
  // guardrail sul lato esterno delle curve, delineatori
  {const M2=new Mesher(),B2=(s,l,z,w,d,h,c)=>{const q=punto(s,l,v),k=Q[Math.min(Q.length-1,Math.round(s/2))];M2.box(q[0]-(v?VX:0),q[1]-(v?VY:0),hgt(...q)+z,w,d,h,c,k.dx,k.dy)},zn=[.50,.51,.52],
    tratti=[[58,136,-1],[182,318,1],[362,446,-1]];for(const[p,q,l]of tratti)for(let s=Math.max(p,da);s<Math.min(q,a)-.1;s+=2){const e=hw(s)+.75;B2(s+1,l*e,.44,2.04,.05,.3,zn);B2(s+1,l*(e-.03),.56,2.04,.03,.05,[.38,.39,.4]);if(s%4<2)B2(s,l*(e+.08),-.2,.1,.1,.9,[.34,.35,.36])}
   for(let s=Math.ceil(Math.max(da,20)/25)*25;s<Math.min(a,LU-15);s+=25)for(const l of[-1,1]){if(tratti.some(([p,q,k])=>k==l&&s>p-3&&s<q+3))continue;const e=hw(s)+.7;B2(s,l*e,-.1,.1,.1,.95,[.85,.85,.82]);B2(s,l*e,.62,.11,.11,.16,[.06,.06,.06]);B2(s,l*(e-.02),.67,.05,.12,.06,l<0?[.9,.25,.05]:[.8,.8,.8])}agg(M2.geo(),M.flat,1)}
  g.position.set(v?VX:0,0,v?-VY:0);g.updateMatrixWorld(true);return g};
 // alberi sulle scarpate: gli stessi, agli stessi posti, nelle due meta
 const pianta=(v,da,a)=>{for(const L of trees)for(let i=L.length-1;i>=0;i--){const t=L[i];if(inV(t[0])!=!!v)continue;const d=dove(t[0],t[1]);if(d&&d.s>da-2&&d.s<a&&(d.s>0||!v)&&Math.abs(d.l)<hw(d.s)+12)L.splice(i,1)}
  const c=caso(428);for(let s=14;s<LU-14;s+=3.1)for(const k of[-1,1]){const r=[c(),c(),c(),c(),c(),c()],H=ss(45,125,s)*ss(LU-45,LU-125,s);if(r[0]>.35+.65*H)continue;const e=mix(9+r[1]*30,5.5+r[1]**1.5*17,H),S=s+r[2]*3;if(S<da||S>a)continue;const p=punto(S,k*(hw(S)+e),v),i=r[3]<.55?0:r[3]<.72?1:2;trees[i].push([p[0],p[1],hgt(...p)-.15,r[4]*6.28,.72+r[5]*.55]);if(r[1]<.5&&H>.3){const q=punto(S+1.4,k*(hw(S)+2.6+r[4]*2),v);trees[3].push([q[0],q[1],hgt(...q)-.1,r[5]*6.28,.5+r[2]*.5])}}lastR=[1e9,0]};
 const lontano=(x,y)=>y>-541?Math.max(hgt(x,y),LONTANO.h(x,y)):LONTANO.h(x,y);
 const A=griglia(0,0,MEZ+VIS+1,lontano);T2[0]=A;TRK={quota,libero,dove,in:false};scene.add(pezzo(0,0,A.a));pianta(0,0,A.a);
 {const q=Q[14],p=punto(28,-(hw(28)+1.5),0);cartello(p[0],p[1],Math.atan2(-q.dx,q.dy),[['Villamaina 6',1],['Strada statale 428',0]]);const q2=Q[6],p2=punto(12,hw(12)+1.5,0);cartello(p2[0],p2[1],Math.atan2(q2.dx,-q2.dy),[['Gesualdo',0]])}
 const attacca=()=>{ZV=VM.quota(...S0)-zr(LU);const b=(x,y)=>VM.quota(...inMappa(x,y)),G=griglia(1,MEZ-VIS+1,LU,b);T2[1]=G;scene.add(TRK.g=pezzo(1,G.da,LU));pianta(1,G.da,LU);const q=Q[236],p=punto(472,-(hw(472)+1.5),1);cartello(p[0],p[1],Math.atan2(-q.dx,q.dy),[['Villamaina',0]]);const r=Q[243],e=punto(486,hw(486)+1.5,1);cartello(e[0],e[1],Math.atan2(r.dx,-r.dy),[['Gesualdo 6',1],['Strada statale 428',0]])};
 // da una meta all'altra, senza che si veda
 const salta=k=>{const dx=OV[0]*k,dy=OV[1]*k,dz=(ZV-Z0)*k;P.x+=dx;P.y+=dy;P.h+=dz;if(GU){GU.x+=dx;GU.y+=dy;GU.g.userData.z+=dz;GU.g.position.x+=dx;GU.g.position.y+=dz;GU.g.position.z-=dy}if(IO.g){IO.g.position.x+=dx;IO.g.position.y+=dz;IO.g.position.z-=dy}gx+=dx;gy+=dy;ox+=dx;oy+=dy;omL=[1e9,0];lastR=[1e9,0];moved=true;if(k>0&&!BO.vv){BO.vv=1;cambia(20,'Prima visita a Villamaina')}ultimo=''};
 let chiesto=0;const passo=t=>{const d=dove(P.x,P.y),v=inV(P.x);TRK.in=!!d&&(v?d.s<LU+45:d.s>0)&&Math.abs(d.l)<47&&!inC(P.x);if(!v&&!VM&&t>chiesto&&Math.hypot(P.x-E0.x,P.y-E0.y)<380){chiesto=t+8000;caricaV().catch(()=>{})}
  if(!d||!TRK.in)return;if(P.fly&&(v?LU-d.s:d.s)>25){volo0();colpo('Lungo la strada si va a piedi o in auto.')}if(!v&&d.s>MEZ+3&&d.s<MEZ+VIS&&VM?.pronta)salta(1);else if(!v&&d.s>MEZ-25&&!VM?.pronta&&t>avviso){avviso=t+9000;colpo('Un attimo, Villamaina sta arrivando.')}else if(v&&d.s<MEZ-3)salta(-1)};
 return{passo,attacca,dove,punto,LU,MEZ,Q,zr,lontano,OV}})();
