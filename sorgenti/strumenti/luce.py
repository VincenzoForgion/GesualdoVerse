import numpy as np
from PIL import Image
from scipy import ndimage as N
OUT='/home/claude/gesualdoverse/'
SD=np.array([[-.7507*.766,.643,.6606*.766],[-.9600*.9877,.1564,.28*.9877]])
def cuoci(n,S):
    M=768;px=S/M
    top=np.fromfile(f'/root/gi/{n}_top.f32',np.float32).reshape(1536,1536);ter=np.fromfile(f'/root/gi/{n}_ter.f32',np.float32).reshape(384,384)
    T=N.zoom(ter,2,order=1,mode='nearest');t4=top.reshape(M,2,M,2);tp=np.median(t4.transpose(0,2,1,3).reshape(M,M,4),-1)
    Z=np.maximum(T,np.where(tp<100,T,tp)).astype(np.float32);print(n,Z.shape,(Z-T).max())
    pad=90;ZP=np.pad(Z,pad,mode='edge');jj,ii=np.mgrid[0:M,0:M].astype(np.float32)
    def tan(h,ux,uz,D):
        mt=np.full((M,M),-9.,np.float32);d=px*.75
        while d<D:
            z=N.map_coordinates(ZP,[jj+pad+uz*d/px,ii+pad+ux*d/px],order=0,mode='nearest');mt=np.maximum(mt,(z-h)/d);d=d*1.13+.25
        return mt
    def pieno(a,ok):
        # dentro le case: il valore del vicino all'aperto
        i=N.distance_transform_edt(~ok,return_distances=False,return_indices=True);return a[tuple(i)]
    res=[]
    for q in(1.2,7.):
        h=T+q;ok=Z<h+.2;A=[];NA=24
        for a in range(NA):
            an=(a+.5)/NA*2*np.pi;ux,uz=np.cos(an),np.sin(an);t=np.maximum(tan(h,ux,uz,70),0);A.append((ux,uz,1-t/np.sqrt(1+t*t)))
        for dx,dz in((1,0),(-1,0),(0,-1),(0,1)):   # est, ovest, nord, sud
            w=[max(0,ux*dx+uz*dz) for ux,uz,_ in A];o=sum(k*v for k,(_,_,v) in zip(w,A))/sum(w);o=pieno(o,ok);res.append(N.gaussian_filter(o,.6))
    G=[]
    for s in SD:
        l=np.hypot(s[0],s[2]);ok=Z<T+.9;t=tan(T+.3,s[0]/l,s[2]/l,110 if s[1]>.3 else 260);v=(t<s[1]/l).astype(np.float32)
        w=N.gaussian_filter(ok.astype(np.float32),2.2/px);g=N.gaussian_filter(v*ok,2.2/px)/np.maximum(w,1e-3);G.append(pieno(g,w>.05))
    c=lambda a:np.clip(a*255,0,255).astype(np.uint8);E,W,No,So,e,w,no,so=map(c,res);d,u=map(c,G)
    I=np.zeros((M*2,M*2,3),np.uint8);I[:M,:M]=np.dstack([E,W,No]);I[:M,M:]=np.dstack([e,w,no]);I[M:,:M]=np.dstack([So,so,d]);I[M:,M:]=np.dstack([u,u,u])
    Image.fromarray(I).save(OUT+f'gi-{n}.webp',quality=84,method=6);Image.fromarray(I).resize((900,900)).save(f'/root/gi/gi_{n}.jpg');print([round(float(a.mean()),2) for a in res+G])
cuoci('ges',1130);cuoci('vil',700)
