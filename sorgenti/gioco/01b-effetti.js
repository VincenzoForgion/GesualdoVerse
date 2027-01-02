/* ---------- effetti: ombra negli angoli, ombre di contatto, bagliori, raggi di sole, foschia, colore ---------- */
// la scena si disegna prima su un foglio nascosto (colore + distanza), poi un solo passaggio finale unisce tutto.
// LIV 0: niente, si disegna diretto. LIV 1: angoli, bagliori, foschia e colore. LIV 2: anche contatto, raggi e riflessi sul bagnato
EFF=(()=>{if(!LIV)return null;const gl=R.getContext();if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
 const H=T.HalfFloatType,rt=(o={})=>new T.WebGLRenderTarget(4,4,{type:H,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,...o}),dt=new T.DepthTexture(4,4,T.FloatType);dt.minFilter=dt.magFilter=T.NearestFilter;
 const A=rt({depthBuffer:true,samples:LIV>1?4:2,depthTexture:dt}),O1=rt({type:T.UnsignedByteType}),O2=rt({type:T.UnsignedByteType}),RG=rt(),NB=LIV>1?5:4,BL=[...Array(NB)].map(()=>rt()),
 C=new T.OrthographicCamera(-1,1,1,-1,0,1),S=new T.Scene(),Q=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),null);Q.frustumCulled=false;S.add(Q);
 const U={tC:{value:A.texture},tD:{value:dt},tO:{value:O2.texture},tB:{value:BL[0].texture},tR:{value:RG.texture},t:{value:null},px:{value:new T.Vector2()},pj:{value:new T.Matrix4()},ip:{value:new T.Matrix4()},cw:{value:new T.Matrix4()},so:{value:V3(0,1,0)},su:{value:new T.Vector3()},sc:{value:new T.Color()},fo:{value:new T.Color()},fk:{value:0},k:{value:new T.Vector4()},am:{value:1},so2:{value:1},bg:{value:0},di:{value:new T.Vector2()},bk:{value:1}};
 const V='varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
 testa=`precision highp float;varying vec2 u;uniform sampler2D tC,tO,tB,tR,t;uniform highp sampler2D tD;uniform vec2 px,di;uniform mat4 pj,ip,cw;uniform vec3 so,su,sc,fo;uniform vec4 k;uniform float fk,am,so2,bg,bk;
 float z0(vec2 p){return texture2D(tD,p).x;}vec3 pos(vec2 p){vec4 q=ip*vec4(vec3(p,z0(p))*2.-1.,1.);return q.xyz/q.w;}
 float ign(vec2 p){return fract(52.9829*fract(dot(p,vec2(.06711,.00584))));}`,
 mat=(f,o={})=>new T.ShaderMaterial({vertexShader:V,fragmentShader:testa+f,uniforms:U,depthTest:false,depthWrite:false,toneMapped:false,...o});
 const N=LIV>1?16:8;
 const mO=mat(`vec3 nor(vec2 p,vec3 c){vec3 a=pos(p+vec2(px.x,0.))-c,b=c-pos(p-vec2(px.x,0.)),d=pos(p+vec2(0.,px.y))-c,e=c-pos(p-vec2(0.,px.y));return normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(d.z)<abs(e.z)?d:e));}
 void main(){if(z0(u)>=.9999999){gl_FragColor=vec4(1.);return;}vec3 c=pos(u),n=nor(u,c);float d=-c.z,j=ign(gl_FragCoord.xy),o=0.,w=0.;
 // due scale insieme: fessure e gradini da vicino, cornicioni e balconi da lontano
 for(int i=0;i<${N};i++){float f=(float(i)+j)/${N}.,a=float(i)*2.39996+j*6.2832,r=mix(.09,1.9,f*f);vec2 q=u+vec2(cos(a),sin(a))*r*vec2(pj[0][0],pj[1][1])*.5/max(d,.4);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=pos(q)-c;float l=dot(v,v),h=max(0.,dot(v,n)-.012-d*.0016)/sqrt(l+1e-4);o+=h*smoothstep(r*r*5.+.05,r*r*.6,l);w+=1.;}
 o=w>0.?1.-clamp(o/w*2.1,0.,1.):1.;o=mix(o,1.,smoothstep(90.,260.,d));
 float s=1.;${LIV>1?`// ombra di contatto: un raggio corto verso il sole
 float nl=dot(n,so);if(nl>.02&&d<45.&&so2>0.){float L=.16+d*.018;vec3 p=c+n*(.008+d*.0012);for(int i=0;i<9;i++){vec3 q=p+so*L*(float(i)+j)/9.;vec4 h=pj*vec4(q,1.);vec2 t=h.xy/h.w*.5+.5;if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)break;float g=pos(t).z-q.z;if(g>.006+d*.0015&&g<.14+d*.01){s=float(i)/9.*.5;break;}}s=mix(s,1.,smoothstep(25.,45.,d));}`:''}
 gl_FragColor=vec4(o,s,clamp(d/255.,0.,1.),1.);}`);
 const mS=mat(`void main(){vec4 c=texture2D(t,u);float w=1.;vec2 s=c.rg;float z=pos(u).z;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){if(i==0&&j==0)continue;vec2 q=u+vec2(float(i),float(j))*di;float g=exp(-abs(pos(q).z-z)*6./(1.-z*.12));s+=texture2D(t,q).rg*g;w+=g;}gl_FragColor=vec4(s/w,1.,1.);}`);
 const mT=mat(`void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)*di;vec3 c=min(texture2D(t,u+o).rgb,vec3(14.));if(z0(u+o)>=.9999999)c*=k.w;float l=max(c.r,max(c.g,c.b)),g=max(0.,l-k.x)/max(l,1e-3);c*=g;float q=1./(1.+l);s+=c*q;w+=q;}gl_FragColor=vec4(s/w,1.);}`);
 const mG=mat(`void main(){vec3 c=texture2D(t,u).rgb*4.;c+=texture2D(t,u+di).rgb+texture2D(t,u-di).rgb+texture2D(t,u+vec2(di.x,-di.y)).rgb+texture2D(t,u+vec2(-di.x,di.y)).rgb;gl_FragColor=vec4(c/8.,1.);}`);
 const mA=mat(`void main(){vec3 c=(texture2D(t,u+vec2(di.x*2.,0.)).rgb+texture2D(t,u-vec2(di.x*2.,0.)).rgb+texture2D(t,u+vec2(0.,di.y*2.)).rgb+texture2D(t,u-vec2(0.,di.y*2.)).rgb)+2.*(texture2D(t,u+di).rgb+texture2D(t,u-di).rgb+texture2D(t,u+vec2(di.x,-di.y)).rgb+texture2D(t,u+vec2(-di.x,di.y)).rgb);gl_FragColor=vec4(c/12.*bk,1.);}`,{blending:T.AdditiveBlending,transparent:true});
 // raggi: dal punto verso il sole, quanto cielo si vede lungo la strada
 const mR=mat(`void main(){vec2 d=(su.xy-u)/22.,q=u+d*ign(gl_FragCoord.xy);float s=0.,w=1.,tt=0.;for(int i=0;i<22;i++){if(q.x>=0.&&q.y>=0.&&q.x<=1.&&q.y<=1.){vec2 e=(q-su.xy)*vec2(px.y/px.x,1.);s+=w*step(.9999999,z0(q))*exp(-dot(e,e)*5.);}tt+=w;w*=.965;q+=d;}gl_FragColor=vec4(vec3(s/tt)*su.z,1.);}`);
 const mF=mat(`vec3 tinta(vec3 c){c=toneMapping(c);float l=dot(c,vec3(.2126,.7152,.0722));
 // ombre un filo piu fredde, luci un filo piu calde, curva dolce
 c*=mix(vec3(.955,.99,1.06),vec3(1.025,1.,.965),smoothstep(.02,.55,l));c=mix(c,c*c*(3.-2.*c),.24);return mix(vec3(l),c,1.07);}
 void main(){float z=z0(u);vec3 c=texture2D(tC,u).rgb,p=pos(u),rd=normalize(mat3(cw)*p);bool ci=z>=.9999999;float l0=max(c.r,max(c.g,c.b));
 float vs=max(0.,dot(rd,so)),d=length(p);// filo di nitidezza
 ${LIV>1?'if(!ci){vec3 m=(texture2D(tC,u+vec2(px.x,0.)).rgb+texture2D(tC,u-vec2(px.x,0.)).rgb+texture2D(tC,u+vec2(0.,px.y)).rgb+texture2D(tC,u-vec2(0.,px.y)).rgb)*.25;c=max(vec3(0.),c+clamp((c-m)*.26*smoothstep(90.,25.,d),-.1,.1));}':''}
 
 if(!ci){vec2 o=texture2D(tO,u).rg;float lu=smoothstep(.15,1.1,l0);o.x=mix(1.,o.x,am);vec3 oc=mix(vec3(o.x),pow(vec3(o.x),vec3(.82,.9,1.)),.6);c*=mix(oc,vec3(1.),lu*.42);c*=mix(1.,o.y,.62*so2*smoothstep(.05,.3,l0));
 // riflessi sul bagnato: solo sui piani orizzontali
 ${LIV>1?`if(bg>.02&&d<70.){vec3 q=pos(u+vec2(px.x,0.)*2.)-p,e=pos(u+vec2(0.,px.y)*2.)-p,n=normalize(cross(q,e)),nw=mat3(cw)*n;float ho=smoothstep(.9,.985,nw.y);if(ho>0.){vec3 up=normalize((vec4(0.,1.,0.,0.)*cw).xyz),v=normalize(p),r=reflect(v,up);float fr=.04+.96*pow(1.-max(0.,dot(-v,up)),4.),st=.35,j=ign(gl_FragCoord.xy);vec3 s=p+r*(st*j+.1),rc=fo;float pw=(cw*vec4(p,1.)).x*1.7,pz=(cw*vec4(p,1.)).z*1.7,po=smoothstep(.35,.75,.5+.25*(sin(pw)*cos(pz*.83)+sin(pw*.37+pz*.61)));for(int i=0;i<26;i++){vec4 h=pj*vec4(s,1.);vec2 t=h.xy/h.w*.5+.5;if(h.w<0.||t.x<0.||t.y<0.||t.x>1.||t.y>1.)break;float g=pos(t).z-s.z;if(z0(t)>=.9999999&&i>20){rc=texture2D(tC,t).rgb;break;}if(g>0.&&g<st*2.5){rc=texture2D(tC,t+vec2(0.,(j-.5)*.008)).rgb;break;}s+=r*st;st*=1.16;}c=mix(c*mix(1.,.72,bg*ho),rc,clamp(fr*ho*bg*mix(.25,1.,po),0.,.85)*smoothstep(70.,45.,d));}}`:''}
 // aria: lontano si schiarisce, e verso il sole prende il suo colore
 float f=(1.-exp(-d*fk));c=mix(c,fo*(1.+.15*vs),f*.55);c+=sc*pow(vs,7.)*(1.-exp(-d*fk*2.2))*k.z;}
 else c+=sc*pow(vs,24.)*.05*k.z;
 vec3 b=texture2D(tB,u).rgb*k.y;${LIV>1?'b+=sc*texture2D(tR,u).r;':''}
 if(ci){c=mix(c,c*c*(3.-2.*c),.12);c=1.-(1.-min(c,vec3(1.)))*(1.-min(b*.55,vec3(1.)));}else c=tinta(c+b);
 vec2 e=(u-.5)*vec2(1.,.9);c*=1.-.3*smoothstep(.12,.62,dot(e,e)*1.25);c+=(ign(gl_FragCoord.xy+7.)-.5)/255.;gl_FragColor=vec4(max(c,vec3(0.)),1.);
 #include <colorspace_fragment>
 }`,{toneMapped:true});
 const fa=(m,dst)=>{Q.material=m;R.setRenderTarget(dst);R.render(S,C)},dim=new T.Vector2(),v=new T.Vector3();let w=0,h=0;
 const E={on:true,pioggia:0,mats:{mO,mS,mT,mG,mA,mR,mF},
  disegna(){R.getDrawingBufferSize(dim);if(dim.x!=w||dim.y!=h){w=dim.x;h=dim.y;A.setSize(w,h);const q=LIV>1?2:2.5;for(const r of[O1,O2])r.setSize(Math.ceil(w/q),Math.ceil(h/q));RG.setSize(Math.ceil(w/4),Math.ceil(h/4));BL.forEach((b,i)=>b.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)));U.px.value.set(1/w,1/h)}
   const sh=R.shadowMap.needsUpdate;R.setRenderTarget(A);R.clear();R.render(scene,cam);const inf={...R.info.render};const au=R.shadowMap.enabled;R.shadowMap.enabled=false;
   U.pj.value.copy(cam.projectionMatrix);U.ip.value.copy(cam.projectionMatrixInverse);U.cw.value.copy(cam.matrixWorld);const g=time=='night',t=time=='sun';
   U.sc.value.copy(sun.color).multiplyScalar(g?.05:t?.85:.5);U.fo.value.copy(scene.fog.color);
   U.fk.value=g?.0003:t?.00042:.00036;U.am.value=g?.75:1;U.so2.value=g?0:sun.intensity>1?1:0;U.bg.value=E.pioggia;
   U.k.value.set(g?1.5:t?1.15:1.9,g?.3:t?.34:.24,g?0:t?.38:.3,g?.6:0);U.bk.value=.72;
   // il sole nello spazio della camera (ombre) e sullo schermo (raggi)
   v.copy(sd).transformDirection(cam.matrixWorldInverse);const vista=v.z<0;
   U.so.value.copy(v);fa(mO,O1);U.t.value=O1.texture;U.di.value.set(1/O1.width,1/O1.height);fa(mS,O2);
   U.so.value.copy(sd);if(LIV>1){const sopra=vista&&!g&&sun.intensity>1;if(sopra){const p=v.clone().multiplyScalar(100).applyMatrix4(cam.projectionMatrix);U.su.value.set(p.x*.5+.5,p.y*.5+.5,(t?.62:.3)*Math.min(1,-v.z*1.6));fa(mR,RG)}else{R.setRenderTarget(RG);R.clear()}}
   U.t.value=A.texture;U.di.value.set(2/w,2/h);fa(mT,BL[0]);for(let i=1;i<NB;i++){U.t.value=BL[i-1].texture;U.di.value.set(1/BL[i-1].width,1/BL[i-1].height);fa(mG,BL[i])}
   const ac=R.autoClear;R.autoClear=false;for(let i=NB-1;i>0;i--){U.t.value=BL[i].texture;U.di.value.set(.5/BL[i].width,.5/BL[i].height);fa(mA,BL[i-1])}R.autoClear=ac;
   fa(mF,null);R.shadowMap.enabled=au;E.inf=inf}};
 return E})();
