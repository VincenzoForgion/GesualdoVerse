/* ---------- luce che si vede nell'aria: coni sotto i lampioni e davanti ai fari. Appena accennati col sereno, forti con pioggia, neve e nebbia ---------- */
const fasci=(()=>{const N=[10,26,34][LIV],g=new T.CylinderGeometry(.03,1,1,LIV?28:16,1,true);g.translate(0,-.5,0);
 const u={t:{value:0},k:{value:0},pio:{value:0},neb:{value:0}},m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,
  vertexShader:`attribute vec4 tin;varying vec3 vN,vP;varying vec4 vT;varying vec2 vU;void main(){mat3 M=mat3(instanceMatrix);vec3 s2=vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2]));vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(M*(normal/s2));
   // la pendenza vera del cono, che nella forma di partenza e uguale per tutti
   float h=sqrt(s2.y),r=sqrt(s2.x);vec3 a=normalize(M[1]),e=normalize(M*vec3(position.x,0.,position.z)/s2);vN=normalize(e*h+a*r);vT=tin;vU=vec2(uv.x,-position.y);gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float t,k,pio,neb;varying vec3 vN,vP;varying vec4 vT;varying vec2 vU;float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}
   void main(){vec3 v=cameraPosition-vP;float d=length(v);v/=d;float e=pow(smoothstep(.02,.95,abs(dot(normalize(vN),v))),1.35),y=vU.y,c=pow(max(0.,1.-y),1.5)*smoothstep(0.,.05,y)*(1.+1.6*exp(-y*9.));
   // banchi di nebbia che passano, e con la pioggia le gocce che attraversano la luce
   float n=mix(1.,.45+1.1*n2(vP.xz*.35+vP.y*.5+vec2(t*.22,-t*.13)),neb);float co=floor(vU.x*420.),yy=vP.y*1.1+t*8.+h1(vec2(co,3.))*9.;float go=step(.955,h1(vec2(co,floor(yy))))*smoothstep(0.,.5,fract(yy))*smoothstep(.5,.1,abs(fract(vU.x*420.)-.5));n*=1.+pio*go*1.7;
   gl_FragColor=vec4(vT.rgb*k*vT.a*e*c*n*smoothstep(.4,2.6,d),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`});
 const I=new T.InstancedMesh(g,m,N+10),tin=new T.InstancedBufferAttribute(new Float32Array((N+10)*4),4);g.setAttribute('tin',tin);I.frustumCulled=false;I.count=0;I.visible=false;I.renderOrder=5;scene.add(I);
 const Mx=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),giu=new T.Vector3(0,-1,0),dr=new T.Vector3();let L=[],ux=1e9,uy=0,LV=null,tu=-1e9;
 const metti=(i,x,y,z,d,H,r,c,a)=>{p.set(x,z,-y);d?q.setFromUnitVectors(giu,d):q.identity();s.set(r,H,r);I.setMatrixAt(i,Mx.compose(p,q,s));tin.setXYZW(i,c[0],c[1],c[2],a)};
 const LA=heads.map(([x,y,z])=>[x,y,z,z-hgt(x,y)]).filter(h=>h[3]>1.8&&h[3]<10);
 return(dt,t)=>{const C0=CIELI[CIE][1],neb=C0.b>.01?1:C0.s?.6:0,w=Math.max(neb*.9,umido*.75,bianco*.5),k=inC(P.x)?0:time=='night'?.07+w*.62:time=='sun'?w*.3:0;u.k.value=mix(u.k.value,k,1-Math.exp(-dt*2));I.visible=u.k.value>.01;if(!I.visible)return;u.t.value=t/1000%1000;u.pio.value=umido;u.neb.value=Math.min(1,w*1.2);
  const v=inV(P.x);if(Math.hypot(P.x-ux,P.y-uy)>5||t-tu>4000){ux=P.x;uy=P.y;tu=t;if(v&&VM&&!LV){LV=[];const f=VM.lumi;for(let i=0;i<f.length;i+=3){const x=f[i]+VX,y=VY-f[i+2],z=f[i+1],h=z-hgt(x,y);if(h>1.8&&h<10)LV.push([x,y,z,h])}}L=(v?LV||[]:LA).map(h=>[Math.hypot(h[0]-P.x,h[1]-P.y),h]).filter(h=>h[0]<75).sort((a,b)=>a[0]-b[0]).slice(0,N)}
  let n=0;for(const[,h]of L){const d=Math.hypot(h[0]-P.x,h[1]-P.y);metti(n++,h[0],h[1],h[2]-.06,null,h[3]*1.02,h[3]*.52,[1,.74,.42],1-ss(50,74,d))}
  // fari: il proprio mezzo, quelli degli altri e le auto di passaggio
  const faro2=(x,y,z,a,l,f)=>{if(n>=N+10)return;dr.set(-Math.sin(a),-.07,-Math.cos(a)).normalize();metti(n++,x-Math.sin(a)*l,y+Math.cos(a)*l,z,dr,15,2.5,[1,.92,.76],f)};
  // il proprio faro no: visto da dietro il cono sembra una striscia, e la strada la illumina gia
  for(const c of AUTO)if(c.g.visible&&Math.hypot(c.x-P.x,c.y-P.y)<60)faro2(c.x,c.y,c.g.position.y+.72,c.g.rotation.y,1.9,.8);
  for(const o of ALTRI.values())if(o.vg&&o.vg.visible&&!o.su&&o.m<41&&Math.hypot(o.x-P.x,o.y-P.y)<60)faro2(o.x,o.y,hgt(o.x,o.y)+.8,o.a,VEI[clamp((o.m-1)/10|0,0,3)].lg/2,.75);
  I.count=n;I.instanceMatrix.needsUpdate=true;tin.needsUpdate=true}})();
/* ---- spruzzi dove i getti della fontana toccano l'acqua ---- */
const spruzzi=(()=>{if(!LIV)return()=>{};const[x,y]=FON.c,z=FON.z,n=120,a=new Float32Array(n*3),b=new Float32Array(n*4);for(let i=0;i<n;i++){const k=i%4,A=k/4*6.2832+.5,r=1.81;a.set([x+Math.cos(A)*r,z+1.1,-(y+Math.sin(A)*r)],i*3);b.set([Math.random()*6.283,.25+Math.random()*.55,.5+Math.random()*.9,Math.random()],i*4)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('v',new T.BufferAttribute(b,4));const u={t:{value:0},l:{value:1},h:{value:1}},m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:`attribute vec4 v;uniform float t,h;varying float o;void main(){float q=fract(t*1.5+v.w),s=q*.66;vec3 p=position+vec3(cos(v.x)*v.y*s,v.z*1.5*s-4.9*s*s,sin(v.x)*v.y*s);o=(1.-q)*step(position.y-.02,p.y);vec4 e=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=clamp(h*(.012+.012*v.w)/-e.z,1.,7.);}`,fragmentShader:`uniform float l;varying float o;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.85,.92,.97)*l,o*.6*smoothstep(.5,.15,d));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),o=new T.Points(g,m);o.frustumCulled=false;scene.add(o);return t=>{o.visible=Math.hypot(P.x-x,P.y-y)<30;if(!o.visible)return;u.t.value=t/1000%1000;u.h.value=R.domElement.height*1.1;u.l.value=time=='night'?.3:time=='sun'?.7:1}})();
