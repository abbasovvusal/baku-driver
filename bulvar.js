'use strict';
/* Dənizkənarı Bulvar və metro piramidaları.
   Yerlər və konturlar: osm/bulvar.js (OpenStreetMap, Overture Maps, ODbL). Bütün 3D modellər bu fayldakı kodla qurulur, kənar model faylı yoxdur.
   game.js bu funksiyanı səhnə qurulanda çağırır; K = oyunun köməkçi funksiyaları. Qaytarılan update(dt) hər kadrda çağırılır. */
window.BULVAR=K=>{
const {SU,T,G,scene,D,MAT,glow,time,near,coastD,onLand,inPoly,trackD,cBox,cCir,RS,reserved,free2,prop,put,TY,lampP,lampH,seatTree,menuClear,flat,wL,tGrass,tPlaza,FL,cv,tex,glowMat,facade,hyp,lerp,clamp,PL,PLACES,inJ,raceHide,RBS,hitCol}=K;
let sd=4242;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+rn()*(b-a);
const TAU=Math.PI*2,V=(x,y,z)=>[x,y,z],b=D.b;

/* ---------- materiallar ---------- */
const cell=(w,h,f)=>{const c=cv(w,h,f);const t=tex(c);return t};
const nightM=(o,em,k)=>{const m=new T.MeshStandardMaterial({vertexColors:true,side:2,...o});if(em){m.emissive=new T.Color(0xffffff);m.emissiveMap=em;m.emissiveIntensity=0;m.userData.k=k||1;night.push(m)}return m},night=[];
/* şüşə fasad: 8 x 8 xana, bir xana 1.6 m x 3.2 m; gecə bəzi pəncərələr yanır */
const mkGlass=(tone,frame,band)=>{const lit=[];const c=cv(512,512,(g,w,h)=>{lit.length=0;g.fillStyle=frame;g.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=i*64,y=j*64,q=g.createLinearGradient(x,y,x+20,y+64),t=tone[(i*3+j*5)%tone.length];q.addColorStop(0,t[0]);q.addColorStop(1,t[1]);g.fillStyle=q;g.fillRect(x+3,y+(band?14:3),58,band?47:58);g.fillStyle='#ffffff1c';g.beginPath();g.moveTo(x+3,y+50);g.lineTo(x+40,y+(band?14:3));g.lineTo(x+54,y+(band?14:3));g.lineTo(x+14,y+61);g.lineTo(x+3,y+61);g.fill();if(rn()<.42)lit.push([x,y,rn()])}}),
  e=cv(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(const [x,y,r] of lit){g.fillStyle=r<.7?`rgba(255,${200+r*40|0},${130+r*70|0},${.45+r*.4})`:'rgba(190,220,255,.5)';g.fillRect(x+3,y+(band?14:3),58,band?47:58)}});
  return nightM({map:tex(c),roughness:.14,metalness:.55,envMapIntensity:1.25},tex(e),.85)};
const M={
  stone:glowMat(.10,{side:2}), lit:glowMat(.85,{side:2}), steel:nightM({roughness:.35,metalness:.75,envMapIntensity:1.1}),
  white:nightM({roughness:.38,metalness:.05,envMapIntensity:.85}),
  glassB:mkGlass([['#3d6f8c','#6fa3bb'],['#467a96','#7fb0c4'],['#2f5f7c','#5f94ae']],'#c9d3d8',0),
  glassW:mkGlass([['#4d7c90','#86b2c0'],['#5b8da2','#94bfca']],'#efeee9',1),
  glassD:mkGlass([['#20323f','#4a6b7c'],['#2a3f4d','#557789']],'#3a4148',0),
};
MAT.bvgov=facade('#e6cd98',K.wStalin,.45,0);/* Hökumət evinin fasadı: mağaza lövhəsiz */
/* şəffaf şüşə (metro piramidaları, kafe): işıq əks etdirir, içi görünür */
const clear=new T.MeshStandardMaterial({color:0x8cc4d8,transparent:true,opacity:.4,roughness:.04,metalness:.35,envMapIntensity:1.9,side:2,depthWrite:false});
/* xalça: Azərbaycan xalçasının ümumi üslubunda orijinal naxış */
const carpetT=cell(1024,1024,(g,w,h)=>{const C=['#c79a3e','#7c2f22','#e9d3a0','#2e3a55','#a9782a','#5b2018'];g.fillStyle=C[0];g.fillRect(0,0,w,h);
  const dia=(x,y,a,bb,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-bb);g.lineTo(x+a,y);g.lineTo(x,y+bb);g.lineTo(x-a,y);g.fill()},step=(x,y,s,c)=>{g.fillStyle=c;for(let k=0;k<5;k++)g.fillRect(x-s*(5-k)/5,y-s*(k+1)/5,s*2*(5-k)/5,s*2*(k+1)/5)};
  for(let y=0;y<h;y+=256)for(let x=0;x<w;x+=256){const X=x+128,Y=y+128;step(X,Y,112,C[1]);step(X,Y,92,C[2]);step(X,Y,78,C[3]);dia(X,Y,58,58,C[2]);dia(X,Y,44,44,C[1]);dia(X,Y,24,24,C[0]);dia(X,Y,10,10,C[2]);
    for(const [a,q] of[[0,0],[256,0],[0,256],[256,256]]){dia(x+a,y+q,46,46,C[5]);dia(x+a,y+q,30,30,C[2]);dia(x+a,y+q,14,14,C[3])}
    for(let k=0;k<8;k++){const t=k/8*TAU;dia(X+Math.cos(t)*88,Y+Math.sin(t)*88,8,8,C[k%2?0:2])}}
  for(const X of[0,w-96]){g.fillStyle=C[1];g.fillRect(X,0,96,h);g.fillStyle=C[2];g.fillRect(X+8,0,6,h);g.fillRect(X+82,0,6,h);for(let y=0;y<h;y+=64){dia(X+48,y+32,28,28,C[4]);dia(X+48,y+32,18,18,C[2]);dia(X+48,y+32,9,9,C[3])}}
  for(let i=0;i<9000;i++){g.fillStyle=rn()<.5?'#ffffff0c':'#00000014';g.fillRect(rn()*w,rn()*h,3,1)}});
M.carpet=new T.MeshStandardMaterial({map:carpetT,vertexColors:true,side:2,roughness:.55,metalness:.18,envMapIntensity:.7,emissive:0xffffff,emissiveMap:carpetT,emissiveIntensity:0});M.carpet.userData.k=.28;night.push(M.carpet);

/* ---------- həndəsə yığıcısı ---------- */
/* hər abidə öz qrupudur: material üzrə bir mesh; uzaqda və ya kadrdan kənarda çəkilmir */
/* telefonda az çəkiliş çağırışı: teksturasız materiallar bir meshdə birləşir */const mk=k=>K.touch&&(k=='steel'||k=='white'||k=='lit')?'stone':k;
const heroes=[];
/* rl = 1: real ölçülü koordinatlar (metro piramidaları, prospekt); yoxsa yarı ölçülü, HG qrupu böyüdür */
const PV=(g,x,z,k,ky)=>{const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){p[i]=x+(p[i]-x)*k;p[i+1]*=ky;p[i+2]=z+(p[i+2]-z)*k}return g};
const hero=(x,z,far,rl)=>{const m={},S=[],o={x,z,rl:rl?1:2,far:far||900,ms:[],
  /* f-in qurduğu hissələr (x,z) ətrafında kiçildilir: heykəl və skamya bina kimi iki dəfə böyüməsin. k=HY/2, ky=1: 1.43 dəfə böyük; k=.5, ky=1/HY: olduğu ölçüdə */
  pv(x,z,k,ky,f){const m0={...m},s0=S.splice(0);for(const q in m)delete m[q];const r=f(),add=[...Object.keys(m).map(q=>[q,m[q].geo()]),...S].map(([q,g])=>[q,PV(g,x,z,k,ky)]);for(const q in m)delete m[q];Object.assign(m,m0);S.length=0;S.push(...s0,...add);return r},
  g:k=>{k=mk(k);return m[k]||(m[k]=new G)},
  /* hamar səth: f(u,v)->[x,y,z] */
  srf(k,nu,nv,f,col,uv){k=mk(k);const P=[],U=[],C=[],I=[],c=new T.Color(col);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv;P.push(...f(u,v));const q=uv?uv(u,v):[0,0];U.push(q[0],q[1]);C.push(c.r,c.g,c.b)}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,d=a+nu+1;I.push(a,a+1,d+1,a,d+1,d)}
    const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();S.push([k,g.toNonIndexed()])},
  mesh(geo,mat,shadow,ins){/* oyunun fasad materialları (MAT) yalnız InstancedMesh ilə işləyir */const q=ins?new T.InstancedMesh(geo,mat,1):new T.Mesh(geo,mat);if(ins){q.setMatrixAt(0,new T.Matrix4);q.setColorAt(0,new T.Color(1,1,1));q.frustumCulled=false}q.castShadow=!!shadow;q.receiveShadow=!!shadow;(rl?K.raw:K).scene.add(q);o.ms.push(q);return q},
  end(){const by={};for(const k in m)by[k]=[m[k].geo()];for(const [k,g] of S)(by[k]=by[k]||[]).push(g);
    for(const k in by){const L=by[k],geo=new T.BufferGeometry;for(const a of['position','normal','color','uv']){let n=0;for(const g of L)n+=g.attributes[a].array.length;const A=new Float32Array(n);let i=0;for(const g of L){A.set(g.attributes[a].array,i);i+=g.attributes[a].array.length}geo.setAttribute(a,new T.BufferAttribute(A,a=='uv'?2:3))}
      geo.computeBoundingSphere();geo.userData.G=1;const q=o.mesh(geo,k=='clear'?clear:M[k]||MAT[k],k!='clear'&&k!='lit',k!='clear'&&!M[k]);if(k=='clear')q.renderOrder=2}
    /* yığılmış həndəsə artıq meshdədir: aralıq massivlər yaddaşda qalmasın */for(const k in m)delete m[k];S.length=0;heroes.push(o);return o}};return o};
/* A-dan B-yə dördbucaq kəsikli tir */
const beam=(g,A,B,t,col,t2)=>{let dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2];const l=hyp(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;let ux,uy,uz;if(Math.abs(dy)>.95){ux=1;uy=0;uz=0}else{ux=dz;uy=0;uz=-dx;const q=hyp(ux,uz)||1;ux/=q;uz/=q}
  const vx=dy*uz-dz*uy,vy=dz*ux-dx*uz,vz=dx*uy-dy*ux,h=t/2,h2=(t2??t)/2,p=(Q,a,c,k)=>[Q[0]+(ux*a+vx*c)*k,Q[1]+(uy*a+vy*c)*k,Q[2]+(uz*a+vz*c)*k],mid=[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2],C=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let i=0;i<4;i++){const a=C[i],c=C[(i+1)%4];g.q(p(A,a[0],a[1],h),p(A,c[0],c[1],h),p(B,c[0],c[1],h2),p(B,a[0],a[1],h2),col,mid)}};
const cen=P=>{let x=0,z=0;for(const q of P){x+=q[0];z+=q[1]}return[x/P.length,z/P.length]};
const scl=(P,k,c=cen(P))=>P.map(q=>[c[0]+(q[0]-c[0])*k,c[1]+(q[1]-c[1])*k]);
/* konturu m metr çölə (mənfi: içəri) çək */
const off=(P,m)=>{let A=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];A+=a[0]*c[1]-c[0]*a[1]}const s=A>0?1:-1;return P.map((p,i)=>{const a=P[(i-1+P.length)%P.length],c=P[(i+1)%P.length];let x1=p[0]-a[0],z1=p[1]-a[1],x2=c[0]-p[0],z2=c[1]-p[1];const l1=hyp(x1,z1)||1,l2=hyp(x2,z2)||1;x1/=l1;z1/=l1;x2/=l2;z2/=l2;let nx=z1+z2,nz=-(x1+x2);const l=hyp(nx,nz)||1;nx/=l;nz/=l;const d=Math.max(.5,nx*z1-nz*x1);return[p[0]+nx*s*m/d,p[1]+nz*s*m/d]})};
const walls=(g,P,y0,y1,col,t)=>{let U=0;let A=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];A+=a[0]*c[1]-c[0]*a[1]}const s=A>0?1:-1;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],l=hyp(c[0]-a[0],c[1]-a[1]);if(l<.02)continue;const nx=(c[1]-a[1])/l*s,nz=-(c[0]-a[0])/l*s,ref=[(a[0]+c[0])/2-nx,(y0+y1)/2,(a[1]+c[1])/2-nz],k=t||25.6;g.q([a[0],y0,a[1]],[c[0],y0,c[1]],[c[0],y1,c[1]],[a[0],y1,a[1]],col,ref,[U/k*2,y0/k,(U+l)/k*2,y0/k,(U+l)/k*2,y1/k,U/k*2,y1/k]);U+=l}};
const cap=(g,P,y,col,dn)=>{for(const [i,j,k] of T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(q[0],q[1])),[])){const A=P[i],B=P[j],C=P[k];g.q([A[0],y,A[1]],[B[0],y,B[1]],[C[0],y,C[1]],[C[0],y,C[1]],col,[(A[0]+B[0]+C[0])/3,y+(dn?5:-5),(A[1]+B[1]+C[1])/3])}};
const slab=(g,P,y,h,col,top)=>{walls(g,P,y,y+h,col);cap(g,P,y+h,top||col);if(y>.3)cap(g,P,y,col,1)};
/* binanın divarları maşın üçün real maneədir: konturun hər tərəfi nazik qutu */
const mkS=({near,cBox,reserved})=>P=>{for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],l=hyp(c[0]-a[0],c[1]-a[1]);if(l<.3)continue;const n=Math.ceil(l/24);for(let k=0;k<n;k++){const t=(k+.5)/n,sx=lerp(a[0],c[0],t),sz=lerp(a[1],c[1],t),nr=near(sx,sz,1);if(nr&&nr.e<1)continue;cBox(sx,sz,l/n+.6,1.4,-Math.atan2(c[1]-a[1],c[0]-a[0]))}}const m=cen(P);let R=0;for(const q of P)R=Math.max(R,hyp(q[0]-m[0],q[1]-m[1]));reserved.push({x:m[0],z:m[1],r:R*.92})},solid=mkS(K);
/* ən uzun tərəfin istiqaməti və ox boyunca ölçülər */
const axis=P=>{let bl=0,ux=1,uz=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],l=hyp(c[0]-a[0],c[1]-a[1]);if(l>bl){bl=l;ux=(c[0]-a[0])/l;uz=(c[1]-a[1])/l}}let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const q of P){const a=q[0]*ux+q[1]*uz,d=-q[0]*uz+q[1]*ux;a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,d);b1=Math.max(b1,d)}const m=(a0+a1)/2,n=(b0+b1)/2;return{ux,uz,L:a1-a0,W:b1-b0,x:m*ux-n*uz,z:m*uz+n*ux,at:(a,y,d)=>[m*ux-n*uz+a*ux-d*uz,y,m*uz+n*ux+a*uz+d*ux],h:-Math.atan2(uz,ux)}};
/* L: bütün lövhələrin yeri (game.js qabaqlarını tutan ağacları silir) */const sign=(o,txt,x,y,z,h,W,H,fg,bg)=>{const c=cv(1024,Math.round(1024*H/W),(g,w,q)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,q)}else g.clearRect(0,0,w,q);g.fillStyle=fg||'#fff';let s=q*.78;const F='800 ';g.font=F+s+'px "Arial Narrow",Arial,sans-serif';const m=g.measureText(txt).width;if(m>w*.94){s*=w*.94/m;g.font=F+s+'px "Arial Narrow",Arial,sans-serif'}g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,q/2+s*.04)}),t=tex(c),
  m=new T.MeshLambertMaterial({map:t,transparent:!bg,alphaTest:bg?0:.35,side:2,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.35}),q=o.mesh(new T.PlaneGeometry(W,H),m);q.position.set(x,y,z);q.rotation.y=h;{const s=o.rl||1,v=s>1?K.HY:1;sign.L.push([x*s,y*v,z*s,h,W*s,H*v])}return q};sign.L=[];

/* ---------- METRO: şüşə piramida girişlər ---------- */
const mSign=tex(cv(256,256,g=>{g.fillStyle='#fff';g.beginPath();g.arc(128,128,124,0,TAU);g.fill();g.strokeStyle='#d8262b';g.lineWidth=16;g.beginPath();g.arc(128,128,110,0,TAU);g.stroke();g.fillStyle='#d8262b';g.font='900 168px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('M',128,136)}));
const mSignM=new T.MeshLambertMaterial({map:mSign,transparent:true,alphaTest:.5,emissive:0xffffff,emissiveMap:mSign,emissiveIntensity:.4});
/* (x,z) mərkəz, h yol istiqaməti, f=±1 giriş tərəfi (lokal x), W oturacaq, H hündürlük */
/* piramidalar real ölçüdədir */{const {near,onLand,cBox,cCir,RS,reserved,lampP,inJ,free2,hitCol}=K.raw;const pyramid=(name,x,z,h,f,W,H)=>{const o=hero(x,z,1100,1),c=Math.cos(h),s=Math.sin(h),w=(lx,y,lz)=>[x+lx*f*c+lz*s,y,z-lx*f*s+lz*c],st=o.g('stone'),fe=o.g('steel'),li=o.g('lit'),
    bx=(g,lx,y,lz,a,hh,d,col,q={})=>{const p=w(lx,y,lz);g.box(p[0],y,p[2],a,hh,d,col,{...q,r:h})},Y=.62,R=W/2,N=W>12?8:6;
  /* qranit pilləli kürsü */
  bx(st,0,0,0,W+3.4,.21,W+3.4,0x9d978d);bx(st,0,.21,0,W+2.4,.21,W+2.4,0xaea89d);bx(st,0,.42,0,W+1.4,.2,W+1.4,0xc2bcb0,{top:0xcfc9bd});
  const P=(face,u,v)=>{/* face 0..3, u∈[-1,1], v 0..1 */const r=R*(1-v),a=u*r,y=Y+H*v;return face==0?w(r,y,a):face==1?w(-r,y,-a):face==2?w(a,y,r):w(-a,y,-r)};
  const dw=2.3,dh=3.1,uD=dw/R,vD=dh/H;/* giriş portalının eni və hündürlüyü */
  for(let q=0;q<4;q++){
    /* şüşə panellər (giriş üzündə portalın yeri boş) */
    const g=o.g('clear');const Q=(u0,v0,u1,v1,u2,v2,u3,v3)=>g.q(P(q,u0,v0),P(q,u1,v1),P(q,u2,v2),P(q,u3,v3),0xffffff,w(0,Y+1,0));
    if(q)Q(-1,0,1,0,1,1,-1,1);else{const k=uD/(1-vD);Q(-1,0,-uD,0,-k,vD,-1,vD);Q(uD,0,1,0,1,vD,k,vD);Q(-1,vD,1,vD,1,1,-1,1)}
    /* polad karkas: romb şəbəkə, üfüqi qurşaqlar */
    const inD=(p)=>{const lx=((p[0]-x)*c-(p[2]-z)*s)*f,lz=(p[0]-x)*s+(p[2]-z)*c;return q==0&&lx>0&&Math.abs(lz)<dw+.05&&p[1]<Y+dh-.05};
    const seg=(A,B,t,col)=>{const n=8;let a=null;for(let k=0;k<=n;k++){const p=[lerp(A[0],B[0],k/n),lerp(A[1],B[1],k/n),lerp(A[2],B[2],k/n)],ok=!inD(p);if(ok&&!a)a=p;if(a&&(!ok||k==n)){const e=ok?p:[lerp(A[0],B[0],(k-1)/n),lerp(A[1],B[1],(k-1)/n),lerp(A[2],B[2],(k-1)/n)];if(hyp(e[0]-a[0],e[1]-a[1],e[2]-a[2])>.05)beam(fe,a,e,t,col);a=null}}};
    for(let i=1;i<N;i++){const t=i/N;seg(P(q,-1,t),P(q,1,t),.1,0xe6ebee);/* tillərə paralel çubuqlar: oturacaqdakı nöqtədən qonşu tilə */
      const u=-1+2*t;seg(P(q,u,0),P(q,1,t),.1,0xe6ebee);seg(P(q,u,0),P(q,-1,1-t),.1,0xe6ebee)}
    beam(fe,P(q,-1,0),P(q,1,0),.24,0xb9c1c6);beam(fe,P(q,1,0),P(q,1,1),.2,0xcfd6da,.1)}
  beam(fe,w(0,Y+H-.2,0),w(0,Y+H+.9,0),.16,0xe9eef0,.03);
  /* portal: polad çərçivə, daş yan divarlar, şüşə qapılar, saçaq */
  const ox=R+.55,ix=R*(1-vD)-.1,md=(ox+ix)/2,ln=ox-ix;for(const q of[-1,1]){bx(fe,md,Y,q*dw,ln,dh,.18,0x8d979d);bx(fe,ox,Y,q*dw,.3,dh,.34,0x59636a)}
  bx(fe,md+.35,Y+dh,0,ln+1.3,.26,dw*2+.9,0x59636a);bx(li,md+.35,Y+dh-.05,0,ln+.7,.05,dw*2-.4,0xfff0cf);
  for(let k=-2;k<2;k++){const lz=(k+.5)*dw*.5;bx(fe,ox-.35,Y,k*dw*.5,.07,dh-.5,.07,0x3d474e);const g=o.g('clear'),A=w(ox-.35,Y+.05,lz-dw*.24),B=w(ox-.35,Y+.05,lz+dw*.24),y1=Y+dh-.55;g.q(A,B,[B[0],y1,B[2]],[A[0],y1,A[2]],0xffffff,w(0,1,0));bx(fe,ox-.3,Y+.95,lz+(k%2?.35:-.35),.05,.7,.05,0xd9dde0)}
  /* içəri: qranit döşəmə, iki eskalator və aşağı enən işıqlı şaxta */
  bx(st,0,Y-.02,0,W-.5,.05,W-.5,0x8f959b);
  const e0=R*.30,e1=-R*.62,eL=e0-e1;for(const q of[-1,0,1])bx(st,(e0+e1)/2,Y,q*1.5,eL,.95,.2,0x7a848b);
  for(const q of[-.75,.75]){const n=9;for(let k=0;k<n;k++)bx(st,e0-(k+.5)*eL/n,Y+.03+.62*(1-(k+1)/n),q,eL/n,.03,1.2,k%2?0x2b3034:0x3a4147);for(const r of[-.62,.62])bx(fe,(e0+e1)/2,Y+.95,q+r*1.02,eL,.09,.11,0x15181a)}
  bx(st,e1-.12,Y,0,.2,1.9,3.2,0xd9d2c4);bx(li,e1+.02,Y+1.05,0,.05,.6,2.6,0xffedc4);
  for(const q of[-1,1])for(const r of[-1,1]){bx(st,R*.42*r,Y,R*.5*q,.5,.42,1.7,0x6b4a35)}
  for(const q of[-1,1])bx(li,-R*.1,Y+H*.36,q*R*.28,R*.7,.08,.16,0xfff3d6);beam(fe,w(-R*.6,Y+H*.37,0),w(R*.6,Y+H*.37,0),.1,0xaab3b8);
  /* yazı və "M" dirəyi */
  {const p=w(md+.35+(ln+1.3)/2+.03,Y+dh+.62,0),ry=h+f*Math.PI/2;bx(st,md+.1+ln/2+.4,Y+dh+.24,0,.16,.86,dw*2+.7,K.mtr.BG);K.mtr.sign(name,p[0]+c*f*.12,Y+dh+.67,p[2]-s*f*.12,ry,dw*2+.5,.7)}
  {const p=w(R+2.2,0,R+.6);fe.cyl(p[0],0,p[2],.13,5.2,0x59636a,{n:10,r2:.09});st.cyl(p[0],0,p[2],.5,.3,0x9d978d,{n:12});for(const a of[0,Math.PI]){const q=o.mesh(new T.PlaneGeometry(1.9,1.9),mSignM);q.position.set(p[0]+Math.sin(h+a)*.05,5.9,p[2]+Math.cos(h+a)*.05);q.rotation.y=h+a}cCir(p[0],p[2],.3)}
  for(const q of[-1,1]){const p=w(R+1.1,0,q*(dw+1.5));st.cyl(p[0],0,p[2],.75,.75,0xb9b2a5,{n:14,r2:.9});st.blob(p[0],1.25,p[2],.75,0x4c7a3a,1,.9,.2)}
  lampP.push(...w(0,Y+H*.45,0));lampH.push(h);lampP.push(...w(R+1.5,Y+dh,0));lampH.push(h+f*Math.PI/2);
  cBox(x,z,W+1,W+1,h);RS(x,z,W+6,W+6,h,W*.8);o.end()};
for(const p of PLACES)if(p.pyr&&!p.nomt){const c=Math.cos(p.mh),s=Math.sin(p.mh),f=(p.mrx*c-p.mrz*s)>0?-1:1;pyramid(p.name.replace(' metrosu',''),p.x,p.z,p.mh,f,p.pyr[0],p.pyr[1]);
  /* Avtovağzal: ikinci piramida. Əvvəl yolun o biri tərəfi, yer yoxdursa eyni tərəfdə yol boyu */
  if(p.pyr[2]){const W=p.pyr[0],n=near(p.x,p.z,3),fx=s,fz=c,name=p.name.replace(' metrosu','');
    const ok=(x,z)=>{const q=near(x,z,2);return q&&q.e>W*.72+3.4&&onLand(x,z)&&!inJ(x,z)&&free2(x,z,W*.7)&&!hitCol(x,z,W*.72)&&RBS.every(r=>hyp(r.x-x,r.z-z)>r.R+W)};
    const L=n?[[2*n.x-p.x,2*n.z-p.z,-f]]:[];for(let d=22;d<=70;d+=4)for(const g of[1,-1]){L.push([p.x+fx*d*g,p.z+fz*d*g,f]);if(n)L.push([2*n.x-p.x+fx*d*g,2*n.z-p.z+fz*d*g,-f])}
    const e=L.find(q=>ok(q[0],q[1]));if(e)pyramid(name,e[0],e[1],p.mh,e[2],W,p.pyr[1]);p.pyr2=e||null}}}

/* ---------- BULVAR BİNALARI ---------- */
/* oyunda yollar realdan enlidir: konturun yola düşən nöqtələri yolun kənarından 4.5 vahid içəri çəkilir */
for(const k in b)if(k!='flagsq')b[k]=b[k].map(q=>{let [x,z]=q;for(let i=0;i<14;i++){const n=near(x,z,1);if(!n||n.e>=4.5)break;const c=cen(b[k]);let dx=c[0]-x,dz=c[1]-z;const m=hyp(dx,dz)||1;x+=dx/m*1.2;z+=dz/m*1.2}return[x,z]});
/* Xalça muzeyi (Franz Janz): bükülmüş xalça, bir ucu açılıb yerə sərilib */
{const A=axis(b.carpet),o=hero(A.x,A.z),L=A.L-2,R=8.6,cy=R+.7,cx=3,sgn=1;
  /* en kəsiyi: açılmış uc (yerdə) → aşağıdan yuxarı bir dövrə → içəri spiral */
  const prof=[];for(let i=0;i<=8;i++){const t=i/8;prof.push([-13.5+t*(cx+13.5),.35+Math.pow(1-t,2.2)*2.6])}for(let i=1;i<=34;i++){const t=i/34*TAU*1.12,r=R-Math.max(0,t-TAU*.86)*2.1;prof.push([cx+Math.sin(t)*r,cy-Math.cos(t)*r])}
  const len=[0];for(let i=1;i<prof.length;i++)len.push(len[i-1]+hyp(prof[i][0]-prof[i-1][0],prof[i][1]-prof[i-1][1]));const at=(v,k)=>{const q=v*(prof.length-1),i=Math.min(prof.length-2,q|0),t=q-i;return[lerp(prof[i][0],prof[i+1][0],t),lerp(prof[i][1],prof[i+1][1],t),lerp(len[i],len[i+1],t)]};
  const n=prof.length-1,inner=v=>{const p=at(v),q=at(Math.min(1,v+.004)),r=at(Math.max(0,v-.004));let dx=q[0]-r[0],dy=q[1]-r[1];const l=hyp(dx,dy)||1;return[p[0]-dy/l*.75,p[1]+dx/l*.75]};
  o.srf('carpet',12,n,(u,v)=>{const p=at(v);return A.at((u-.5)*L,p[1],p[0]*sgn)},0xffffff,(u,v)=>[u*2,at(v)[2]/28]);
  o.srf('stone',2,n,(u,v)=>{const p=inner(v);return A.at((u-.5)*L,Math.max(.3,p[1]),p[0]*sgn)},0x8a6a3a);
  for(const e of[-1,1]){const g=o.g('steel');for(let i=0;i<n;i++){const v=i/n,w=(i+1)/n,p=at(v),q=at(w),r=inner(v),s=inner(w),E=(a)=>A.at(e*L/2,Math.max(.3,a[1]),a[0]*sgn);g.q(E(p),E(q),E(s),E(r),0xd8b25a,A.at(0,cy,cx))}
    /* uc fasad: şüşə disk, mərtəbə qurşaqları */const gl=o.g('glassD');for(let i=0;i<28;i++){const a=i/28*TAU,d=(i+1)/28*TAU,k=R-.8,p=t=>A.at(e*(L/2-1.6),cy+Math.sin(t)*k,(cx+Math.cos(t)*k)*sgn),uv=t=>[Math.cos(t)*k/12.8,Math.sin(t)*k/25.6];gl.q(A.at(e*(L/2-1.6),cy,cx*sgn),p(a),p(d),p(d),0xffffff,A.at(0,cy,cx*sgn),[0,0,...uv(a),...uv(d),...uv(d)])}
    for(const y of[-4,0,4]){const k=Math.sqrt((R-.8)**2-y*y);beam(o.g('steel'),A.at(e*(L/2-1.4),cy+y,(cx-k)*sgn),A.at(e*(L/2-1.4),cy+y,(cx+k)*sgn),.35,0xcaa24c)}}
  /* giriş: şüşə blok və pilləkən */{const g=o.g('glassD'),P=[A.at(-8,0,cx+R-1),A.at(8,0,cx+R-1),A.at(8,0,cx+R+3),A.at(-8,0,cx+R+3)].map(q=>[q[0],q[2]]);walls(g,P,.3,4.6,0xffffff);cap(o.g('stone'),P,4.6,0xd8b25a);for(let i=0;i<3;i++){const p=A.at(0,0,cx+R+3+i*.5);o.g('stone').box(p[0],.0,p[2],17,.36-i*.12,1,0xcfc6b4,{r:A.h})}}
  {const p=A.at(0,0,0);o.g('stone').box(p[0],0,p[2],L+3,.3,A.W+5,0xc9bfac,{r:A.h})}
  {const p=A.at(0,0,cx+R+3.2);sign(o,'XALÇA MUZEYİ',p[0],5.4,p[2],A.h,11,1.3,'#f3dca0')}
  solid([A.at(-L/2,0,-13),A.at(L/2,0,-13),A.at(L/2,0,cx+R),A.at(-L/2,0,cx+R)].map(q=>[q[0],q[2]]));o.end()}
/* Muğam Mərkəzi: tar formalı əyri şüşə bina, qızılı-qəhvəyi "çanaq" damlar */
{const P=b.mugam.slice(0,28),A=axis(P),c=cen(P),o=hero(c[0],c[1]),st=o.g('stone'),H=11.4;slab(st,off(P,2.4),0,.45,0xcfc6b4);walls(o.g('glassW'),off(P,-.4),.45,H,0xffffff);
  for(const [y,m] of[[4,.9],[7.6,1.1],[H,1.9]])slab(o.g('white'),off(P,m),y,.45,0xf1ede4);
  const Q=off(P,1.5);for(let i=0;i<Q.length;i++){const a=Q[i],d=Q[(i+1)%Q.length],l=hyp(d[0]-a[0],d[1]-a[1]),n=Math.max(1,Math.round(l/1.7));for(let k=0;k<n;k++){const x=lerp(a[0],d[0],k/n),z=lerp(a[1],d[1],k/n);beam(o.g('steel'),[x,.45,z],[x,H,z],.2,0xb98a4a)}}
  const zs=P.map(q=>q[1]),z0=Math.min(...zs),z1=Math.max(...zs),xm=c[0];for(const [t,rx,rz,h] of[[.24,7.4,7.2,5.2],[.68,9,9.6,7]]){const zc=lerp(z0,z1,t);o.srf('steel',28,8,(u,v)=>{const a=u*TAU,r=Math.cos(v*Math.PI/2);return[xm+Math.cos(a)*rx*r,H+.4+Math.sin(v*Math.PI/2)*h,zc+Math.sin(a)*rz*r]},0x9a6430);
    for(let k=0;k<12;k++){const a=k/12*TAU;let p=null;for(let i=0;i<=6;i++){const v=i/6,r=Math.cos(v*Math.PI/2)*1.02,q=[xm+Math.cos(a)*rx*r,H+.45+Math.sin(v*Math.PI/2)*h,zc+Math.sin(a)*rz*r];if(p)beam(o.g('steel'),p,q,.16,0xe0b45e);p=q}}}
  solid(off(P,1));o.end()}
/* Dəniz Mall, real şəkillər üzrə (Wikimedia Commons): tünd boz postament ("ayaqlar" ləçəklərin arasına uzanır, aralarında basıq tağlı vitrinlər), 8 ağ ləçək dam,
   altında çölə əyilmiş üfüqi zolaqlı şüşə, ləçəklərin arasında ağ dayaqlar, ortada qırmızı lövhəli şüşə qüllə. Kontur OSM-dəndir, hündürlüklər şəkillərdən ölçülüb (təxmini) */
{const P=b.mall,c=cen(P),o=hero(c[0],c[1],1500),n=P.length,TC=K.touch;
  {/* şüşə: uzun üfüqi lövhələr, gecə içəridən isti işıq */const row=(g,w,h,f)=>{for(let y=0;y<8;y++)for(let x=0;x<2;x++)f(x*128,y*32,y+x*2)},c1=cv(256,256,(g,w,h)=>{g.fillStyle='#c3cdca';g.fillRect(0,0,w,h);row(g,w,h,(x,y,k)=>{const q=g.createLinearGradient(0,y,0,y+32);q.addColorStop(0,['#7d9a95','#8aa69f','#718d8a'][k%3]);q.addColorStop(1,['#56726f','#617c78','#4d6767'][k%3]);g.fillStyle=q;g.fillRect(x+1,y+3,126,29)})}),
    c2=cv(256,256,(g,w,h)=>{g.fillStyle='#6b4519';g.fillRect(0,0,w,h);for(let k=0;k<150;k++){const y=rn()*8|0,x=rn()*w,a=rn();g.fillStyle=a<.85?`rgba(255,${165+rn()*60|0},${80+rn()*60|0},${.12+rn()*.4})`:'rgba(220,235,255,.6)';g.fillRect(x,y*32+4,8+rn()*34,26)}g.fillStyle='#1a120a';for(let y=0;y<8;y++)g.fillRect(0,y*32,w,3)});
    M.mallG=nightM({map:tex(c1),roughness:.2,metalness:.25,envMapIntensity:1},tex(c2),.72)}
  /* ləçəklərin istiqaməti: konturda mərkəzdən ən uzaq 8 uc */
  let sx=0,sy=0;for(let i=0;i<n;i++){const d=hyp(P[i][0]-c[0],P[i][1]-c[1]);if(d>41){const a=Math.atan2(P[i][1]-c[1],P[i][0]-c[0])*8;sx+=Math.cos(a);sy+=Math.sin(a)}}
  const A0=Math.atan2(sy,sx)/8,HF=TAU/16,RT=45,RV=32,w=(a,r,y)=>[c[0]+Math.cos(a)*r,y,c[1]+Math.sin(a)*r],ctr=y=>[c[0],y,c[1]],
    rim=s=>RV+(RT-RV)*(1-Math.pow(Math.abs(s),1.12)),/* ləçəyin plan konturu */
    ridge=v=>17+11*Math.sin(v*Math.PI*.6),val=v=>17-1.6*v,
    top=(a,s,v)=>{const r=lerp(6.5,rim(s),v);return w(a+s*HF,r,lerp(val(v),ridge(v),1-s*s))};
  slab(o.g('stone'),off(P,1),0,.4,0xa39d91);
  const DK=0x3c3e41,DK2=0x3f4348,WH=0xf3f2ee,nS=TC?14:18,st=o.g('stone'),wh=o.g('white'),li=o.g('lit');
  for(let k=0;k<8;k++){const a=A0+k*TAU/8,an=(s)=>a+s*HF;
    /* ---- dam ləçəyi: üst üz, qalın kənar, alt üz */
    o.srf('white',nS,10,(u,v)=>top(a,u*2-1,v),WH);
    o.srf('white',nS,1,(u,v)=>{const q=top(a,u*2-1,1);return v?[q[0],q[1]-1,q[2]]:q},0xe2e1dc);
    o.srf('stone',nS,3,(u,v)=>{const s=u*2-1,q=top(a,s,lerp(.72,1,v));return[q[0],q[1]-1,q[2]]},0xb9bab8);
    /* ---- çölə əyilmiş əyri şüşə divar */
    const gb=s=>w(an(s),31.5-1.5*s*s,7),gt=s=>{const q=top(a,s,.87);return[q[0],q[1]-.7,q[2]]};
    o.srf('mallG',12,6,(u,v)=>{const s=(u*2-1)*.97,A=gb(s),B=gt(s),m=Math.sin(v*Math.PI)*.5;return[lerp(A[0],B[0],v)+Math.cos(an(s))*m,lerp(A[1],B[1],v),lerp(A[2],B[2],v)+Math.sin(an(s))*m]},0xffffff,(u,v)=>[u*3,v*2]);
    /* şüşənin iki maili dirəyi */for(const s of[-.42,.42]){const A=gb(s),B=gt(s),x=Math.cos(an(s))*.35,z=Math.sin(an(s))*.35;beam(wh,[A[0]+x,A[1],A[2]+z],[B[0]+x,B[1],B[2]+z],.34,0xc9cdcd)}
    /* ---- ləçəklərin arasındakı ağ dayaq: yuxarıda ensiz, beldə enli, altı haçalı */
    {const b_=a+HF,t=(d,y,r)=>{const q=w(b_,r,y);return[q[0]-Math.sin(b_)*d,y,q[2]+Math.cos(b_)*d]},rf=ctr(9),R=y=>lerp(31.6,32.6,(y-7)/9),hw=[[7,3.5],[11.2,2.9],[13,3.3],[15.6,.9]];
      for(let i=0;i<3;i++){const [y0,h0]=hw[i],[y1,h1]=hw[i+1],r0=R(y0),r1=R(y1);wh.q(t(-h0,y0,r0),t(h0,y0,r0),t(h1,y1,r1),t(-h1,y1,r1),i==1?0xe9e7e1:0xdedcd5,rf);
        for(const e of[-1,1])wh.q(t(e*h0,y0,r0),t(e*h0,y0,r0-5),t(e*h1,y1,r1-5),t(e*h1,y1,r1),0xc7c5bf,t(0,y0,r0-2))}
      const e=.06;/* tünd altıbucaqlı göz */st.q(t(-1.1,10.9,R(10.9)+e),t(1.1,10.9,R(10.9)+e),t(1.8,12.2,R(12.2)+e),t(-1.8,12.2,R(12.2)+e),DK2,rf);st.q(t(-1.8,12.2,R(12.2)+e),t(1.8,12.2,R(12.2)+e),t(.9,13.6,R(13.6)+e),t(-.9,13.6,R(13.6)+e),DK2,rf);
      st.q(t(-1.9,7,R(7)+e),t(1.9,7,R(7)+e),t(1.3,9.2,R(9.2)+e),t(-1.3,9.2,R(9.2)+e),DK,rf);
      for(const d of[-1,1])beam(li,t(d*2.3,7.5,R(7.5)+.2),t(d*1.7,9.8,R(9.8)+.2),.24,0xffdca6)}
    /* ---- postament: tünd maili üzlük, ləçəyin altında basıq tağ, arxasında vitrin */
    const yb=s=>Math.max(.35,5.3*(1-(s/.74)**2)),rb=s=>36+7.5*Math.pow(Math.abs(s),3);
    o.srf('stone',20,2,(u,v)=>{const s=u*2-1;return w(an(s),lerp(33,rb(s),v),lerp(7.4+.5*s*s,yb(s),v))},k%2?DK:0x424448);
    o.srf('mallG',12,1,(u,v)=>{const s=(u*2-1)*.76;return w(an(s),34.2,.3+v*5.6)},0xffffff,(u,v)=>[u*3,v*.5]);
    {let p=null;for(let i=0;i<=12;i++){const s=(i/6-1)*.74,q=w(an(s),rb(s)+.05,yb(s)+.1);if(p)beam(li,p,q,.3,0xffe3b8);p=q}}
    /* postamentin üstü: dar terras və məhəccər */
    o.srf('stone',8,1,(u,v)=>{const s=u*2-1;return w(an(s),lerp(28,33,v),7+v*(.4+.5*s*s))},0x6a6e72);
    /* ayağın üstündəki pilləkən yarığı */{const q=(s,d)=>{const m=w(a+HF,lerp(33,43.5,s),lerp(7.9,.35,s)+.12);return[m[0]-Math.sin(a+HF)*d,m[1],m[2]+Math.cos(a+HF)*d]};st.q(q(.3,-.7),q(.3,.7),q(.92,1.1),q(.92,-1.1),0x2a2e33,ctr(0))}}
  /* ---- ortadakı qüllə: şüşə öz, spiral qırmızı lövhələr, ağ qabırğalar, kəsik konus tac */
  const fr=t=>{const L=[[0,7.4],[.25,8.5],[.45,8.3],[.65,7.3],[.8,5.8],[.9,3.9],[1,2.7]];let i=0;while(i<5&&t>L[i+1][0])i++;const k=(t-L[i][0])/(L[i+1][0]-L[i][0]);return lerp(L[i][1],L[i+1][1],k)},Y0=15.5,YH=27,fy=t=>Y0+t*YH;
  o.srf('glassB',TC?20:28,14,(u,v)=>w(u*TAU+.3,fr(v)-.75,fy(v)),0xffffff,(u,v)=>[u*3,v*1.5]);cap(st,Array.from({length:12},(_,i)=>{const q=w(i/12*TAU,1.6,0);return[q[0],q[2]]}),fy(1),0x59636a);
  /* döşəmə halqaları: lövhələrin arasından görünür */for(const t of[.14,.27,.4,.53]){let p=null;for(let i=0;i<=20;i++){const q=w(i/20*TAU,fr(t)-.5,fy(t));if(p)beam(wh,p,q,.4,0xe8e9e6);p=q}}
  for(let j=0;j<4;j++){const aR=j*TAU/4+.55,TP=.76,nC=10,
      /* sağ kənar sıldırım, sol kənar spiral: zirvə sağ tərəfdə */ang=(p,t)=>{const q=t/TP;return lerp(aR-1.42+1.27*Math.pow(q,3.4)+q*.5,aR+.5*q,p)},pt=(p,t,d)=>w(ang(p,t),fr(t)+.15+d,fy(t));
    for(let i=0;i<nC;i++)o.srf('stone',1,7,(u,v)=>pt((i+u)/nC,v*TP,0),i%2?0x7e4137:0x6c362e);
    for(const p of[0,1]){let q=null;for(let i=0;i<=7;i++){const m=pt(p,i/7*TP,.1);if(q)beam(wh,q,m,.34,0x94584c);q=m}}
    /* zirvədən taca qalxan ağ şəbəkəli qabırğa */let q=null,q2=null;for(let i=0;i<=7;i++){const t=lerp(.3,.9,i/7),g=aR+lerp(.14,.95,i/7),m=w(g,fr(t)+.5,fy(t)),m2=w(g+.16,fr(t)+.25,fy(t));if(q){beam(wh,q,m,.3,0xe6e8e6);beam(wh,q2,m2,.3,0xe6e8e6);beam(wh,q,m2,.2,0xd5d9d8)}q=m;q2=m2}}
  for(let i=0;i<12;i++){const g=i/12*TAU;beam(wh,w(g,fr(.86)-.5,fy(.86)),w(g,2.35,fy(1)+.5),.22,0xdfe5e6)}
  /* dəniz tərəfdəki qırmızı çətirli terras */{const a=A0+Math.round((Math.PI/4-A0)/(TAU/8))*TAU/8;for(const [r,d] of[[39,0],[43,0],[39,-5.4],[39,5.4],[43,-5.4],[43,5.4]]){const q=w(a,r,0),x=q[0]-Math.sin(a)*d,z=q[2]+Math.cos(a)*d;st.box(x,.4,z,.14,2.5,.14,0xdedad0,{r:-a});o.srf('stone',4,2,(u,v)=>{const X=(v-.5)*3.6,Z=(u-.5)*5,y=2.9+.55*Math.sin(v*Math.PI);return[x+Math.cos(a)*X-Math.sin(a)*Z,y,z+Math.sin(a)*X+Math.cos(a)*Z]},0xc62a2c)}}
  /* lövhə: şəhər tərəfdəki ləçəyin şüşəsində */{const a=A0+Math.round((Math.PI-A0)/(TAU/8))*TAU/8,q=w(a,36.3,0);sign(o,window.APP?'MALL':'DƏNİZ MALL',q[0],9.6,q[2],Math.PI/2-a,11,2,'#ffffff')}
  /* toqquşma: postamentin ayaqları da daxil olmaqla 16 uclu kontur *//* şəkillərdəki en/hündürlük nisbəti */solid(Array.from({length:16},(_,i)=>{const a=A0+i*HF,q=w(a,i%2?42:36,0);return[q[0],q[2]]}));const SG=new Set(o.ms);o.end();for(const m of o.ms)if(!SG.has(m))m.geometry.scale(1,.85,1)}
/* Kristal zal: üçbucaqlı "kristal" üzlər, gecə işıqlanan fasad */
{const P=b.crystal,c=cen(P),o=hero(c[0],c[1],1500),g=o.g('white'),l=o.g('lit'),n=40,H=19;const ring=(t)=>{/* konturla şüanın kəsişməsi */const dx=Math.cos(t),dz=Math.sin(t);let m=0;for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length],ex=d[0]-a[0],ez=d[1]-a[1],k=dx*ez-dz*ex;if(Math.abs(k)<1e-6)continue;const s=((a[0]-c[0])*ez-(a[1]-c[1])*ex)/k,u=((a[0]-c[0])*dz-(a[1]-c[1])*dx)/k;if(s>0&&u>=0&&u<=1)m=Math.max(m,s)}return m};
  slab(o.g('stone'),off(P,5),0,.5,0xd3ccbf);const pt=(i,k,y)=>{const t=i/n*TAU,r=ring(t)*k;return[c[0]+Math.cos(t)*r,y,c[1]+Math.sin(t)*r]},rf=[c[0],0,c[1]];
  /* hər kristal: aşağıda iti uc, ortada enli bel, yuxarıda zirvə; aralarında bənövşəyi giriş üçbucaqları (şəkil üzrə) */const N=12,q=(t,k,y)=>{const a=t/N*TAU,r=ring(a)*k;return[c[0]+Math.cos(a)*r,y,c[1]+Math.sin(a)*r]},dk=[0x2b333d,0x343e49,0x222a33,0x3b4652],up=(A,B,t)=>A.map((v,i)=>lerp(v,B[i],t));
  for(let i=0;i<N;i++){const hh=H+3+(i%2?3.5:0),T_=q(i,.70,hh),F_=q(i,1.03,.5),L_=q(i-.5,.99,8.6),R_=q(i+.5,.99,8.6),C_=q(i,1.0,9.4),F2=q(i+1,1.03,.5);
    [[T_,L_,C_],[T_,R_,C_],[F_,L_,C_],[F_,R_,C_]].forEach((f,m)=>{g.q(f[0],f[1],f[2],f[2],dk[(i+m)%4],rf);/* panel tikişləri və ağ işıq nöqtələri */const A=f[0],B=f[1],D=f[2],s=m<2?4:3;for(let u=1;u<=s;u++){const a=up(A,B,u/s),b=up(A,D,u/s),O=v=>[v[0]+(v[0]-c[0])*.004,v[1]+.05,v[2]+(v[2]-c[1])*.004];beam(o.g('white'),O(a),O(b),.1,0x8e99a5);for(let w=0;w<=u;w++){const e=O(up(a,b,w/u));l.blob(e[0],e[1],e[2],.16,0xe8f2ff,0)}}});
    for(const e of[L_,R_])beam(o.g('white'),T_,e,.28,0x77828e);for(const e of[L_,R_])beam(o.g('white'),F_,e,.28,0x77828e);
    /* giriş üçbucağı: içəri çəkilmiş şüşə, bənövşəyi haşiyə */l.q(F_,R_,F2,F2,0x5a4a9e,rf);const m0=up(F_,F2,.5),z0=[m0[0]+(m0[0]-c[0])*.006,.5,m0[2]+(m0[2]-c[1])*.006],k0=v=>{const p=up(z0,v,.6);return[p[0]+(p[0]-c[0])*.006,p[1],p[2]+(p[2]-c[1])*.006]};o.g('glassD').q(k0(F_),k0(R_),k0(F2),k0(F2),0xffffff,rf);
    /* dam: zirvədən mərkəzi yaylaya enən tünd üzlər */const P0=q(i,.42,H-1.5),P1=q(i+1,.42,H-1.5),T2=q(i+1,.70,H+3+((i+1)%N%2?3.5:0));g.q(T_,R_,P0,P0,dk[(i+2)%4],rf);g.q(R_,P1,P0,P0,dk[(i+1)%4],rf);g.q(R_,T2,P1,P1,dk[(i+3)%4],rf);g.q(P0,P1,[c[0],H,c[1]],[c[0],H,c[1]],i%2?0x4a5662:0x414c58,rf)}
  solid(off(P,1.5));o.end()}
/* Park Bulvar: dənizə baxan şüşə fasad, krem qurşaqlar, yuvarlaq künc */
{const P=b.pbul,A=axis(P),c=cen(P),o=hero(c[0],c[1]),H=20;slab(o.g('stone'),off(P,2),0,.35,0xcfc6b4);walls(o.g('glassB'),P,.35,H,0xffffff);for(let y=4.3;y<H;y+=4)slab(o.g('white'),off(P,.55),y,.7,0xefe5d2);slab(o.g('white'),off(P,1.5),H,.9,0xf4ecdc,0xb9b2a6);
  const Q=scl(P,.62);slab(o.g('glassW'),Q,H+.9,4,0xffffff,0xa9a49b);slab(o.g('white'),off(Q,.7),H+4.9,.4,0xefe5d2);
  /* giriş portalı dənizə tərəf */let bi=0,bl=0;for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length],l=hyp(d[0]-a[0],d[1]-a[1]);if(l>bl&&(a[1]+d[1])/2>c[1]){bl=l;bi=i}}const a=P[bi],d=P[(bi+1)%P.length],mx=(a[0]+d[0])/2,mz=(a[1]+d[1])/2;let nx=(d[1]-a[1])/bl,nz=-(d[0]-a[0])/bl;if(nx*(mx-c[0])+nz*(mz-c[1])<0){nx=-nx;nz=-nz}const h=Math.atan2(nx,nz);
  o.g('white').box(mx+nx*2.2,5.2,mz+nz*2.2,18,.5,5.4,0xf4ecdc,{r:h});for(const s of[-8,8])o.g('steel').box(mx+nx*4.4+Math.cos(h)*s,.3,mz+nz*4.4-Math.sin(h)*s,.4,4.9,.4,0xd9dde0,{r:h});o.g('lit').box(mx+nx*2.2,5.1,mz+nz*2.2,16,.1,4.6,0xfff0cf,{r:h});
  sign(o,'PARK BULVAR',mx+nx*1.8,H-2,mz+nz*1.8,h,26,3.2,'#ffffff');solid(off(P,.6));o.end()}
/* Bakı Biznes Mərkəzi: oval şüşə bina, qabaqda dirəklər */
{const P=b.bbc,c=cen(P),o=hero(c[0],c[1]),H=13.6;slab(o.g('stone'),off(P,2.2),0,.5,0xd3ccbf);walls(o.g('glassD'),P,.5,H,0xffffff);for(let y=3.9;y<H;y+=3.3)slab(o.g('white'),off(P,.5),y,.8,0xe9e6df);slab(o.g('white'),off(P,2.1),H,.8,0xf4f2ec,0xc4beb3);const Q=off(P,1.6);for(let i=0;i<Q.length;i++){const a=Q[i],d=Q[(i+1)%Q.length],l=hyp(a[0]-d[0],a[1]-d[1]),n=Math.max(1,Math.round(l/5));for(let k=0;k<n;k++){const x=lerp(a[0],d[0],k/n),z=lerp(a[1],d[1],k/n);o.g('white').cyl(x,.5,z,.34,H-.5,0xf4f2ec,{n:10})}}
  const S=scl(P,.5);slab(o.g('glassW'),S,H+.8,3,0xffffff,0xb7b1a6);solid(off(P,1.4));o.end()}
/* Kukla Teatrı (1910, fransız renessansı): tağlı qalereya, sütunlar, mansard dam, künc qüllələri */
{const P=b.kukla,A=axis(P),o=hero(A.x,A.z),st=o.g('stone'),at=(a,d)=>A.at(a,0,d),L=A.L*.96,W=A.W*.92,H=8.6,bx=(a,y,d,w,h,e,col,q={},k='stone')=>{const p=at(a,d);o.g(k).box(p[0],y,p[2],w,h,e,col,{...q,r:A.h})};
  bx(0,0,0,L+2.4,.8,W+2.4,0xbfb5a1);bx(0,.8,0,L,H-.8,W,0xe9d9b6);bx(0,H,0,L+1.1,.55,W+1.1,0xf5ead2);bx(0,4.6,0,L+.5,.35,W+.5,0xf5ead2);
  bx(0,H+.55,0,L-.4,3.2,W-.4,0x59636b,{w2:L-4,d2:W-4});bx(0,H+3.75,0,L-4.4,.3,W-4.4,0xd9c79f);
  for(const s of[-1,1])for(const e of[-1,1]){bx(s*(L/2-1.4),.8,e*(W/2-1.4),3.6,H+.8,3.6,0xefe0bf);bx(s*(L/2-1.4),H+1.6,e*(W/2-1.4),4.1,.4,4.1,0xf7edd6);bx(s*(L/2-1.4),H+2,e*(W/2-1.4),3.5,3.6,3.5,0x4f5961,{w2:.5,d2:.5});bx(s*(L/2-1.4),H+5.5,e*(W/2-1.4),.14,1.4,.14,0xd8b25a)}
  const arch=(a,y,d,w,h,side)=>{/* tağlı pəncərə */const T0=side?[0,1]:[1,0],q=d;for(const [k,m,col,kk] of[[1.22,.05,0xf7edd6,'stone'],[1,.12,0x2f3f4b,'glassD']]){const g=o.g(kk),hw=w/2*k,sg=Math.sign(q),D_=Math.abs(q)+m,p=(u,v)=>side?A.at(sg*D_,v,a+u):A.at(a+u,v,sg*D_),rf=A.at(0,y,0),yy=y+h-hw;g.q(p(-hw,y),p(hw,y),p(hw,yy),p(-hw,yy),col,rf,[0,0,.12,0,.12,.12,0,.12]);for(let i=0;i<8;i++){const t=i/8*Math.PI,e=(i+1)/8*Math.PI;g.q(p(0,yy),p(Math.cos(t)*hw,yy+Math.sin(t)*hw),p(Math.cos(e)*hw,yy+Math.sin(e)*hw),p(Math.cos(e)*hw,yy+Math.sin(e)*hw),col,rf,[.06,.06,.1,.06,.1,.1,.1,.1])}}};
  for(const s of[-1,1]){for(let a=-L/2+4.6;a<L/2-3.6;a+=2.5){arch(a,1.1,s*W/2,1.5,3.1);arch(a,5.2,s*W/2,1.3,2.8)}for(let d=-W/2+4.4;d<W/2-3.4;d+=2.5){arch(d,1.1,s*L/2,1.5,3.1,1);arch(d,5.2,s*L/2,1.3,2.8,1)}for(let a=-L/2+3.4;a<=L/2-3.2;a+=2.5){const p=at(a,s*(W/2+.3));st.cyl(p[0],.8,p[2],.2,3.7,0xfbf3e0,{n:8,r2:.16});st.cyl(p[0],5,p[2],.17,3.4,0xfbf3e0,{n:8,r2:.14})}}
  solid([at(-L/2-1,-W/2-1),at(L/2+1,-W/2-1),at(L/2+1,W/2+1),at(-L/2-1,W/2+1)].map(q=>[q[0],q[2]]));o.end()}
/* Mirvari kafesi (1962): divarsız nazik beton qabıq, çiçək kimi açılan 8 tağ */
{const c=cen(b.mirvari),o=hero(c[0],c[1],700),R=7.2,y=(r,t)=>{const s=Math.pow(Math.abs(Math.cos(4*t)),1.6),k=r/R;return lerp(3.5,s*.35+(1-s)*5.7,k*k)};
  const cN=64;for(const d of[0,.16])o.srf('white',cN,8,(u,v)=>{const t=u*TAU,r=v*(R+(1-Math.pow(Math.abs(Math.cos(4*t)),1.6))*1.5);return[c[0]+Math.cos(t)*r,y(Math.min(r,R*1.12),t)+.55+d,c[1]+Math.sin(t)*r]},d?0xffffff:0xe6e2d8);
  o.g('stone').cyl(c[0],0,c[1],10.5,.3,0xd6cdbb,{n:40});o.g('stone').cyl(c[0],.3,c[1],9.4,.25,0xc9bfac,{n:40});o.g('clear').cyl(c[0],.55,c[1],3.6,3.1,0xffffff,{n:16,open:1});o.g('steel').cyl(c[0],.55,c[1],1.5,2.8,0xb08a5a,{n:12});
  for(let i=0;i<8;i++){const t=(i+.5)/8*TAU,x=c[0]+Math.cos(t)*5.4,z=c[1]+Math.sin(t)*5.4;o.g('stone').cyl(x,.55,z,.08,.72,0x55504a,{n:6});o.g('stone').cyl(x,1.25,z,.55,.06,0xf4f1ea,{n:12});for(let k=0;k<3;k++){const q=k/3*TAU+t;o.g('stone').box(x+Math.cos(q)*.95,.55,z+Math.sin(q)*.95,.42,.45,.42,0xc0603a,{r:-q})}}
  lampP.push(c[0],3.4,c[1]);lampH.push(0);cCir(c[0],c[1],9);reserved.push({x:c[0],z:c[1],r:12});o.end()}
/* Hökumət evi (1952): tağlı qalereyalar, pilləli qüllələr */
{const P=b.gov,A=axis(P),o=hero(A.x,A.z,1300),H=26,wl=0xead09a,w2=0xf6e2b8,bx=(a,y,d,w,h,e,col,q={},k='stone')=>{const p=A.at(a,0,d);o.g(k).box(p[0],y,p[2],w,h,e,col,{...q,r:A.h})};
  slab(o.g('stone'),off(P,2.2),0,1,0xbfb49e);slab(o.g('stone'),off(P,.7),1,.5,0xd8c49a);walls(o.g('bvgov'),P,1.5,H,0xffffff,25.6);slab(o.g('stone'),off(P,1.1),H,1,w2,0xb7a98c);slab(o.g('stone'),off(P,.5),16.5,.6,w2);
  /* künc qüllələri: konturun kəskin çıxıntıları */const L=A.L,W=A.W;for(const s of[-1,1])for(const e of[-1,1]){const a=s*(L/2-7),d=e*(W/2-7);if(!inPoly(P.map(q=>({x:q[0],z:q[1]})),A.at(a,0,d)[0],A.at(a,0,d)[2]))continue;bx(a,H+1,d,11,6,11,wl);bx(a,H+7,d,12,.8,12,w2);bx(a,H+7.8,d,7.5,5,7.5,wl);bx(a,H+12.8,d,8.4,.6,8.4,w2);bx(a,H+13.4,d,5,3,5,w2,{w2:.4,d2:.4});for(const q of[-1,1])for(let k=-1;k<=1;k++){bx(a+k*3,H+1.6,d+q*5.55,1.6,4.4,.2,0x4a4034);bx(a+q*5.55,H+1.6,d+k*3,.2,4.4,1.6,0x4a4034)}}
  /* tağlı sütun sırası */for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length],l=hyp(d[0]-a[0],d[1]-a[1]);if(l<8)continue;const n=Math.round(l/3.2),Q=off(P,.9);for(let k=0;k<=n;k++){const x=lerp(Q[i][0],Q[(i+1)%Q.length][0],k/n),z=lerp(Q[i][1],Q[(i+1)%Q.length][1],k/n);o.g('stone').cyl(x,1.5,z,.42,14.4,w2,{n:8,r2:.36})}}
  solid(off(P,1.2));o.end()}
/* Hilton, Park Inn, Marriott Abşeron: şüşə və daş hotel qüllələri (loqosuz) */
const tower=(P,H,k,o2={})=>{const c=cen(P),o=hero(c[0],c[1],1500);slab(o.g('stone'),off(P,3),0,.5,0xcfc6b4);walls(o.g('glassD'),off(P,1.6),.5,6.5,0xffffff);slab(o.g('white'),off(P,2.4),6.5,.6,0xefece4,0xb7b1a6);walls(o.g(k),P,7,H,0xffffff);for(let y=7+(o2.st||12.8);y<H-3;y+=o2.st||12.8)slab(o.g('white'),off(P,.35),y,.5,0xeeeae0);slab(o.g('white'),off(P,.8),H,1.2,0xf1eee6,0xa8a296);
  if(o2.crown){const q=o2.crown===1?c:o2.crown,R=9.5;o.g('glassD').cyl(q[0],H+1.2,q[1],R*.72,3,0xffffff,{n:28});o.g('white').cyl(q[0],H+4.2,q[1],R,.6,0xf4f2ec,{n:32});for(let i=0;i<32;i++){const a=i/32*TAU,d=(i+1)/32*TAU,p=(t,r,y)=>[q[0]+Math.cos(t)*r,y,q[1]+Math.sin(t)*r];o.g('glassB').q(p(a,R*.94,H+4.8),p(d,R*.94,H+4.8),p(d,R,H+8.4),p(a,R,H+8.4),0xffffff,[q[0],H+6,q[1]],[i/12,0,(i+1)/12,0,(i+1)/12,.14,i/12,.14])}o.g('lit').cyl(q[0],H+8.4,q[1],R+.3,.35,0xffe2a8,{n:32});o.g('white').cyl(q[0],H+8.75,q[1],R*.5,1.6,0xe6e2d8,{n:20,r2:R*.3})}
  else{const S=scl(P,.55);slab(o.g('white'),S,H+1.2,3,0xe3ded3,0x9c968b)}solid(off(P,1.6));o.end()};
tower(b.hilton,80,'glassB',{crown:1});tower(b.parkinn,30,'glassW');tower(b.marr,64,'glassW',{st:16});
/* Əl Oyunları Sarayı, Dalğa Plaza, Dəniz Vağzalı, Crescent Mall */
{const P=b.elo,c=cen(P),o=hero(c[0],c[1]);slab(o.g('stone'),off(P,2),0,.5,0xcfc6b4);walls(o.g('glassD'),P,.5,13,0xffffff);const A=axis(P);o.srf('white',16,2,(u,v)=>A.at((u-.5)*(A.L+3),13.2+Math.sin(u*Math.PI)*4.2,(v-.5)*(A.W+3)),0xe9ecee);for(const e of[-1,1])o.srf('glassW',16,1,(u,v)=>A.at((u-.5)*A.L,13+v*Math.sin(u*Math.PI)*4,e*A.W/2),0xffffff,(u,v)=>[u*3,v*.16]);for(let i=0;i<=12;i++)for(const e of[-1,1]){const p=A.at((i/12-.5)*A.L,0,e*(A.W/2+.6));o.g('white').box(p[0],.5,p[2],.6,12.7,1,0xf1eee6,{r:A.h})}solid(off(P,1));o.end()}
{const P=b.dalga,A=axis(P),o=hero(A.x,A.z);const H=38;/* dalğavari qüllə */for(const e of[-1,1])o.srf('glassB',4,24,(u,v)=>A.at((u-.5)*A.L,.4+v*H,e*(A.W/2)+Math.sin(v*TAU*1.1)*1.7),0xffffff,(u,v)=>[u*A.L/12.8,v*H/25.6]);for(const e of[-1,1])o.srf('white',2,24,(u,v)=>A.at(e*A.L/2,.4+v*H,(u-.5)*A.W+Math.sin(v*TAU*1.1)*1.7),0xefece4);const p=A.at(0,0,Math.sin(TAU*1.1)*1.7);o.g('white').box(p[0],H+.3,p[2],A.L+1,.8,A.W+1,0xf4f2ec,{r:A.h});solid(off(P,.8));o.end()}
{const P=b.ferry,A=axis(P),o=hero(A.x,A.z);slab(o.g('stone'),off(P,2),0,.4,0xcfc6b4);walls(o.g('glassW'),P,.4,8.4,0xffffff);slab(o.g('white'),off(P,2),8.4,.7,0xf3f1ea,0xc9c4b9);const S=scl(P,.4);slab(o.g('glassB'),S,9.1,6,0xffffff,0xd9d5cb);slab(o.g('white'),off(S,1),15.1,.5,0xf3f1ea);const p=A.at(0,0,A.W/2+1.2);sign(o,'DƏNİZ VAĞZALI',p[0],7.2,p[2],A.h,18,1.8,'#1d4f86');solid(off(P,1));o.end()}
/* Crescent Mall: altda vitrin, yuxarıda bej daş lövhələr, tünd jalüzlər və kərpic rəngli giriş (şəkil üzrə) */
{const P=b.cmall,c=cen(P),o=hero(c[0],c[1]),H=17;slab(o.g('stone'),off(P,1.6),0,.4,0xbdb5a6);walls(o.g('glassD'),off(P,-1.3),.4,5,0xffffff);walls(o.g('stone'),P,5,H,0xa79d90);cap(o.g('stone'),P,5,0x6d675f,1);cap(o.g('stone'),P,H,0x8d877e);slab(o.g('white'),off(P,.5),H,.5,0xc9c2b6,0x8d877e);
  let A_=0;for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length];A_+=a[0]*d[1]-d[0]*a[1]}const s=A_>0?1:-1;let best=-1,bn=1e9;P.forEach((a,i)=>{const d=P[(i+1)%P.length],l=hyp(d[0]-a[0],d[1]-a[1]),r=near((a[0]+d[0])/2,(a[1]+d[1])/2,2);if(l>30&&r&&r.e<bn){bn=r.e;best=i}});
  for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length],l=hyp(d[0]-a[0],d[1]-a[1]);if(l<6)continue;const h=Math.atan2((d[1]-a[1])/l*s,-(d[0]-a[0])/l*s),C=Math.cos(h),S=Math.sin(h),mx=(a[0]+d[0])/2,mz=(a[1]+d[1])/2,bx=(k,q,y,e,w,H_,t,col)=>o.g(k).box(mx+q*C+e*S,y,mz-q*S+e*C,w,H_,t,col,{r:h});
    const n=Math.floor(l/4.2),w=l/n;for(let j=0;j<n;j++){const q=(j-(n-1)/2)*w,m=(j*7+i*3)%5;if(i==best&&Math.abs(q)<5.5)continue;if(m==1){for(let k=0;k<5;k++)bx('stone',q+(k-2)*w/5,5.2,.14,w/9,H-5.5,.3,0x4d4f52)}else if(m==3)bx('glassD',q,6.4,.05,w*.8,8.2,.16,0xffffff);else{bx('stone',q,5.3,.05,w-.14,5.7,.14,m==4?0xb6ac9f:0xaea496);bx('stone',q,11.1,.05,w-.14,5.6,.14,m?0xb6ac9f:0xaea496)}bx('stone',q-w/2,0,-.9,.5,5,.5,0x5d5953)}
    if(i==best){bx('stone',0,5,.2,10.4,H-4.4,.9,0x9a5238);for(let k=0;k<5;k++)bx('stone',(k-2)*1.5,5.2,.75,.22,5.6,.3,0x5b5f63);bx('steel',0,5,1.6,11,.35,2.6,0x8f979b);sign(o,window.APP?'MALL':'CRESCENT MALL',mx+S*.7,13.4,mz+C*.7,h,8,1.5,'#e9e6e0')}}
  solid(off(P,.8));o.end()}
const seg_=n=>Math.max(8,Math.round(n*(K.touch?.65:1)));
/* Crescent City qülləsi (real 210 m): düz şüşə gövdə, yanları bir az qabarıq, təpəsi çəpinə kəsilib */
{const im=lit=>tex(cv(512,512,(g,w,h)=>{g.fillStyle=lit?'#000':'#93a0a8';g.fillRect(0,0,w,h);let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let j=0;j<8;j++)for(let i=0;i<8;i++){const k=r(),x=i*64,y=j*64;if(lit){if(k<.3){g.fillStyle=['#ffdf9f','#ffe9c4','#e9b76a'][r()*3|0];g.fillRect(x+3,y+12,58,48)}continue}g.fillStyle=['#4a5f6d','#526876','#435764','#5a717f'][k*4|0];g.fillRect(x+2.5,y+2.5,59,59);g.fillStyle='#26353f55';g.fillRect(x+2.5,y+2.5,59,9)}}));M.hil=nightM({map:im(0),roughness:.16,metalness:.6,envMapIntensity:1.15},im(1),.5)}
{const P=b.ctower,A=axis(P),c=[A.x,A.z],o=hero(c[0],c[1],2200),H=132,a0=12.4,b0=8.6,f=v=>.95+.09*Math.sin(Math.min(1,v*1.02)*Math.PI*.62),top=a=>{const q=(a/a0+1)/2;return H-13*q*q},pt=(t,v)=>{const s=f(v),C=Math.cos(t),S=Math.sin(t),e=.62,a=Math.sign(C)*Math.abs(C)**e*a0*s,d=Math.sign(S)*Math.abs(S)**e*b0*s*(1+.1*(1-C*C));return A.at(a,.4+v*(top(a)-.4),d)};
  o.srf('hil',40,26,(u,v)=>pt(u*TAU,v),0xffffff,(u,v)=>[u*9,v*H/13]);o.srf('hil',40,2,(u,v)=>{const p=pt(u*TAU,1),q=A.at(0,top(0)-3.5,0);return[0,1,2].map(i=>lerp(p[i],q[i],v))},0x8d979c);
  {let p=null;for(let i=0;i<=40;i++){const q=pt(i/40*TAU,1);if(p)beam(o.g('white'),p,q,.5,0xe6ebed,.5);p=q}}for(const t of[.62,Math.PI-.62,Math.PI+.62,-.62]){let p=null;for(let i=0;i<=16;i++){const q=pt(t,i/16);if(p)beam(o.g('white'),p,q,.3,0xd5dde1,.3);p=q}}
  slab(o.g('stone'),off(P,2.5),0,.5,0xcfc6b4);solid(off(P,1));o.end()}
/* Crescent Hotel (real 166 m, 33 mərtəbə): yerə toxunan aypara. Üz tərəfi yuxarıda çox qalın, aşağıda nazilən aypara, oyuğun iki yanında mavi şüşə gövdələr, altda qat-qat oval podium */
{const P=b.chotel,A=axis(P),o=hero(A.x,A.z,2600),n=K.touch?44:64,Y0=8.4,OA=44,OC=39,OB=53,IA=25,IB=36,IC=27,t0=-Math.asin((OC-Y0)/OB),i0=-Math.asin((IC-Y0)/IB);
  const pt=k=>{const t=lerp(t0,Math.PI-t0,k/n),u=lerp(i0,Math.PI-i0,k/n);return{o:[Math.cos(t)*OA,OC+Math.sin(t)*OB],i:[Math.cos(u)*IA,IC+Math.sin(u)*IB]}},
  /* en kəsik: içəridə enli, çölə doğru yuvarlaqlaşan */SB=[[0,7.6],[.3,8.3],[.62,7.9],[.86,6.4],[1,4.2]],gl=o.g('hil');
  for(let k=0;k<n;k++){const a=pt(k),d=pt(k+1),m=(p,s)=>[lerp(p.i[0],p.o[0],s),lerp(p.i[1],p.o[1],s)],uv=q=>[q[0]/8.5,q[1]/13],mid=A.at((a.o[0]+a.i[0])/2,(a.o[1]+a.i[1])/2,0);
    for(const e of[-1,1]){for(let j=0;j<SB.length-1;j++){const [s0,w0]=SB[j],[s1,w1]=SB[j+1],q=[m(a,s0),m(d,s0),m(d,s1),m(a,s1)],w=[w0,w0,w1,w1];gl.q(...q.map((p,i)=>A.at(p[0],p[1],e*w[i])),0xffffff,mid,q.flatMap(uv))}
      beam(o.g('white'),A.at(a.i[0],a.i[1],e*7.7),A.at(d.i[0],d.i[1],e*7.7),.55,0xe3e9ec,.55)}
    const S=(p,w)=>A.at(p[0],p[1],w),uy=k/n*18;gl.q(S(a.o,-4.2),S(a.o,4.2),S(d.o,4.2),S(d.o,-4.2),0xffffff,mid,[0,uy,1,uy,1,uy+18/n,0,uy+18/n]);const mo=A.at((a.o[0]+a.i[0])/2,(a.o[1]+a.i[1])/2,0);o.g('white').q(S(a.i,-7.6),S(a.i,7.6),S(d.i,7.6),S(d.i,-7.6),0xaebcc4,mo)}
  /* oyuğun yanlarındakı gövdələr */for(const e of[-1,1]){o.srf('glassB',seg_(24),10,(u,v)=>{const t=u*TAU,y=lerp(Y0-1,48,v);return A.at(e*(20.5+.9*Math.sin(v*2.4))+Math.cos(t)*6.2,y,Math.sin(t)*6.6)},0xffffff,(u,v)=>[u*5,v*3])}
  /* podium: dəniz kənarında dalğalı teraslar */const ov=(a,d,w,ph)=>{const L=[],N=seg_(56);for(let i=0;i<N;i++){const t=i/N*TAU,c=Math.cos(t),s=Math.sin(t),k=1+w*Math.cos(t*4+ph),p=A.at(Math.sign(c)*Math.abs(c)**.8*a*k,0,Math.sign(s)*Math.abs(s)**.8*d*k);L.push([p[0],p[2]])}return L};
  slab(o.g('stone'),ov(53,18.5,.015,0),0,.7,0xcfc8ba);let y=.7;for(const [a,d,w,ph,h] of[[49.5,15.6,.02,0,2.6],[47.6,14.4,.03,.8,2.4]]){walls(o.g('glassD'),ov(a-1.6,d-1.6,w,ph),y,y+h,0xffffff,12);slab(o.g('white'),ov(a,d,w,ph),y+h,.75,0xe9ebeb,0xcfd3d4);y+=h+.75}
  walls(o.g('glassW'),ov(39,10.6,.03,1.6),y,y+1.9,0xffffff,12);slab(o.g('white'),ov(41,12,.03,1.6),y+1.9,.5,0xeff1f1,0xd3d7d8);
  o.srf('glassW',seg_(24),6,(u,v)=>{const t=u*TAU,q=Math.cos(v*Math.PI/2);return A.at(Math.cos(t)*10*q,Y0+1+Math.sin(v*Math.PI/2)*3.2,Math.sin(t)*8*q)},0xffffff,(u,v)=>[u*4,v]);
  {const p=A.at(0,0,0);cBox(p[0],p[2],98,27,A.h)}reserved.push({x:A.x,z:A.z,r:50});o.end()}
/* Paraşüt qülləsi (1936): dəmir şəbəkə qüllə, saat tablosu */
let clkC,clkT,clkO;
{const p=PL('para'),o=hero(p.x,p.z,1200),g=o.g('steel'),N=11,H=5,w=i=>lerp(8.4,2.6,Math.pow(i/N,.8))/2,c=(i,k)=>{const q=w(i),s=[[-1,-1],[1,-1],[1,1],[-1,1]][k%4];return[p.x+s[0]*q,.6+i*H,p.z+s[1]*q]},L=0xb8c0c6;o.g('stone').box(p.x,0,p.z,12,.6,12,0xcfc6b4);
  for(let i=0;i<N;i++)for(let k=0;k<4;k++){beam(g,c(i,k),c(i+1,k),.34-.015*i,L);beam(g,c(i,k),c(i+1,k+1),.13,L);beam(g,c(i,k+1),c(i+1,k),.13,L);beam(g,c(i+1,k),c(i+1,k+1),.18,L)}
  const T0=.6+N*H;o.g('steel').box(p.x,T0,p.z,5.4,.3,5.4,0x8b959c);for(let k=0;k<4;k++){const s=[[-1,-1],[1,-1],[1,1],[-1,1]],a=s[k],d=s[(k+1)%4];beam(g,[p.x+a[0]*2.6,T0+1.2,p.z+a[1]*2.6],[p.x+d[0]*2.6,T0+1.2,p.z+d[1]*2.6],.08,L);beam(g,[p.x+a[0]*2.6,T0,p.z+a[1]*2.6],[p.x+a[0]*2.6,T0+1.2,p.z+a[1]*2.6],.08,L)}
  g.cyl(p.x,T0,p.z,.5,9,0xc9d0d5,{n:8,r2:.12});beam(g,[p.x-6,T0+4.4,p.z],[p.x+6,T0+4.4,p.z],.3,L);for(let i=0;i<20;i++){const a=i/20*TAU,d=(i+1)/20*TAU;beam(g,[p.x+6+Math.cos(a)*2,T0+3.2,p.z+Math.sin(a)*2],[p.x+6+Math.cos(d)*2,T0+3.2,p.z+Math.sin(d)*2],.1,0xc0392b)}o.g('lit').blob(p.x,T0+9.2,p.z,.35,0xff4a3a,1);
  clkC=cv(256,128,()=>{if(clkC)clkDraw(clkL)});clkT=(clkC._st=0,tex(clkC));/* saat hər dəqiqə yenidən çəkilir */const cm=new T.MeshBasicMaterial({map:clkT});for(let k=0;k<4;k++){const a=k*Math.PI/2,q=o.mesh(new T.PlaneGeometry(4.6,2.3),cm);q.position.set(p.x+Math.sin(a)*2.35,T0-8,p.z+Math.cos(a)*2.35);q.rotation.y=a}o.g('stone').box(p.x,T0-9.3,p.z,4.65,2.6,4.65,0x15181a);clkO=o;
  cBox(p.x,p.z,9.4,9.4,0);RS(p.x,p.z,12,12,0,8);o.end()}
let clkL=12;const clkDraw=(h)=>{clkL=h;const g=clkC.getContext('2d'),H=Math.floor(h)%24,m=Math.floor(h%1*60);g.fillStyle='#0a0d0b';g.fillRect(0,0,256,128);g.fillStyle='#ffb02e';g.font='700 92px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(String(H).padStart(2,'0')+':'+String(m).padStart(2,'0'),128,70);clkT.needsUpdate=true};clkDraw(12);

/* Bakı gözü: 60 m çarx, 30 kabina; kabinalar fırlananda düz qalır (şeyderdə) */
let wheelG,cabM;
{const p=PL('wheel'),ry=1.37,R=20.5,cy=24,o=hero(p.x,p.z,1600),g=new G,n=30,w=0xf4f6f7;const P=(a,r,z)=>[Math.cos(a)*r,Math.sin(a)*r,z];
  for(let i=0;i<60;i++){const a=i/60*TAU,d=(i+1)/60*TAU;for(const z of[-1.1,1.1]){beam(g,P(a,R,z),P(d,R,z),.26,w);beam(g,P(a,R-1.7,z),P(d,R-1.7,z),.18,w);beam(g,P(a,R,z),P(i%2?d:a,R-1.7,z),.1,w)}beam(g,P(a,R,-1.1),P(a,R,1.1),.1,w);beam(g,P(a,R-1.7,i%2?-1.1:1.1),P(d,R-1.7,i%2?1.1:-1.1),.09,w)}
  for(let i=0;i<n;i++){const a=i/n*TAU;for(const z of[-1,1])beam(g,P(a,1.1,z*1.6),P(a+(i%2?.06:-.06),R-1.7,z*1.1),.06,0xe6eaec)}g.cyl(0,0,0,.1,.1,w);for(let i=0;i<16;i++){const a=i/16*TAU,d=(i+1)/16*TAU;for(const z of[-1.9,1.9])g.q(P(a,1.5,z),P(d,1.5,z),[0,0,z*1.2],[0,0,z*1.2],w,[0,0,0]);g.q(P(a,1.5,-1.9),P(d,1.5,-1.9),P(d,1.5,1.9),P(a,1.5,1.9),0xdfe4e7,[0,0,0])}
  wheelG=new T.Mesh(g.geo(),glowMat(.55,{side:2}));wheelG.position.set(p.x,cy,p.z);wheelG.rotation.y=ry;wheelG.castShadow=true;scene.add(wheelG);o.ms.push(wheelG);
  /* kabinalar */const cg=new G;cg.box(0,-1.5,0,1.7,.3,1.9,0x2f7fc0,{w2:2,d2:2.2});cg.box(0,-1.2,0,2,1.5,2.2,0x8fc6dd);for(const x of[-1,1])for(const z of[-1.1,1.1])cg.box(x,-1.2,z,.1,1.5,.1,w);cg.box(0,.3,0,2.1,.35,2.3,w,{w2:1.4,d2:1.6});cg.box(0,.6,0,.14,.5,2.6,0xaab3b8);
  const g0=cg.geo(),cnt=g0.attributes.position.count,PA=[],NA=[],CA=[],AA=[];for(let i=0;i<n;i++){PA.push(...g0.attributes.position.array);NA.push(...g0.attributes.normal.array);CA.push(...g0.attributes.color.array);for(let k=0;k<cnt;k++)AA.push(i/n*TAU)}
  const gg=new T.BufferGeometry;gg.setAttribute('position',new T.Float32BufferAttribute(PA,3));gg.setAttribute('normal',new T.Float32BufferAttribute(NA,3));gg.setAttribute('color',new T.Float32BufferAttribute(CA,3));gg.setAttribute('aA',new T.Float32BufferAttribute(AA,1));gg.boundingSphere=new T.Sphere(new T.Vector3,R+3);
  const cmt=new T.MeshLambertMaterial({vertexColors:true});cmt.onBeforeCompile=s=>{s.uniforms.uT=time;s.uniforms.uG=glow;s.vertexShader='attribute float aA;uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat wa=aA+uT*.05;transformed.xy+=vec2(cos(wa),sin(wa))*'+(R+.9).toFixed(2)+';');s.fragmentShader='uniform float uG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*uG*.7;')};cmt.customProgramCacheKey=()=>'bvcab';
  cabM=new T.Mesh(gg,cmt);cabM.position.copy(wheelG.position);cabM.rotation.y=ry;scene.add(cabM);o.ms.push(cabM);
  /* dayaq ayaqları və platforma */const c=Math.cos(ry),s=Math.sin(ry),W=(x,y,z)=>[p.x+x*c+z*s,y,p.z-x*s+z*c];for(const z of[-1,1])for(const x of[-1,1])beam(o.g('steel'),W(x*10,.3,z*6.2),W(x*.5,cy,z*2),1.1,0xeef1f3,.6);for(const z of[-1,1])beam(o.g('steel'),W(-5.2,cy*.5,z*4.1),W(5.2,cy*.5,z*4.1),.4,0xeef1f3);
  o.g('stone').box(p.x,0,p.z,25,.35,17,0xcfc8ba,{r:ry});o.g('stone').box(p.x,.35,p.z,13,.7,5,0x2f7fc0,{r:ry});{const q=W(0,0,-7);o.g('glassD').box(q[0],.35,q[2],8,3,3,0xffffff,{r:ry,t:25.6});o.g('white').box(q[0],3.35,q[2],9.4,.35,4.4,0xf4f2ec,{r:ry});const e=W(0,0,-9.3);sign(o,'BAKI GÖZÜ',e[0],4.4,e[2],ry+Math.PI,7,1.2,'#2f7fc0','#ffffff')}
  for(const z of[-1,1])for(const x of[-1,1]){const q=W(x*10,0,z*6.2);cCir(q[0],q[2],1.1)}cBox(p.x,p.z,13,5,ry);reserved.push({x:p.x,z:p.z,r:15});o.end()}
/* Karusel */
let carG;{const c=cen(b.carousel),o=hero(c[0],c[1],420),g=new G,R=4;g.cyl(0,.25,0,R,.25,0xd9a441,{n:24});g.cyl(0,.5,0,.7,3.6,0xf4e3b8,{n:12});for(let i=0;i<16;i++){const a=i/16*TAU,d=(i+1)/16*TAU,p=(t,r,y)=>[Math.cos(t)*r,y,Math.sin(t)*r],k=i%2?0xc0392b:0xf7f0df;g.q(p(a,R+.3,4.1),p(d,R+.3,4.1),[0,6.2,0],[0,6.2,0],k,[0,0,0]);g.q(p(a,R+.3,3.5),p(d,R+.3,3.5),p(d,R+.3,4.1),p(a,R+.3,4.1),i%2?0xf7f0df:0xc0392b,[0,4,0])}
  for(let i=0;i<10;i++){const a=i/10*TAU,r=R*.76,x=Math.cos(a)*r,z=Math.sin(a)*r,y=1.2+(i%2)*.35,q=-a+Math.PI/2+Math.PI/2,C=[0xffffff,0x8a5a34,0x2f2a28][i%3];g.cyl(x,.5,z,.04,3.4,0xe0b45e,{n:6});g.box(x,y,z,.32,.42,1.15,C,{r:-a});const dx=-Math.sin(a),dz=Math.cos(a);g.box(x+dx*.6,y+.25,z+dz*.6,.2,.65,.28,C,{r:-a});g.box(x+dx*.78,y+.75,z+dz*.78,.2,.22,.5,C,{r:-a});for(const e of[-.42,.42])g.box(x+dx*e,y-.5,z+dz*e,.24,.5,.12,C,{r:-a});g.box(x,y+.42,z,.36,.1,.4,0xc0392b,{r:-a})}
  carG=o.mesh(g.geo(),M.lit,1);carG.position.set(c[0],0,c[1]);o.g('stone').cyl(c[0],0,c[1],R+1.2,.25,0xcfc6b4,{n:24});cCir(c[0],c[1],R+.6);reserved.push({x:c[0],z:c[1],r:7});o.end()}

/* ---------- PARK: səki, çəmənlər, bordürlər ---------- */
const triP=(f,q,skip)=>{const v=a=>a.map(p=>new T.Vector2(p[0],p[1])),E=v(q.e),H=q.h.map(v),A=[...q.e,...q.h.flat()];for(const t of T.ShapeUtils.triangulateShape(E,H)){const [a,d,e]=t.map(i=>A[i]);((d[0]-a[0])*(e[1]-a[1])-(d[1]-a[1])*(e[0]-a[0])>0)?f.tri(a,e,d):f.tri(a,d,e)}};
{const f=new FL;for(const q of D.pave)triP(f,{e:q.e,h:[]});flat(f.geo(),wL(tPlaza,.12),-17)}
{const f=new FL;for(const q of D.grass)triP(f,q);flat(f.geo(),wL(tGrass,.11),-16.5)}
/* gəzinti yolu (dəniz kənarı, naxışlı daş) və velosiped yolu */
const PR=D.prom.map(q=>({x:q[0],z:q[1]})),pr={pts:PR,cum:[0]};for(let i=1;i<PR.length;i++)pr.cum.push(pr.cum[i-1]+hyp(PR[i].x-PR[i-1].x,PR[i].z-PR[i-1].z));pr.len=pr.cum.at(-1);
/* geniş strip üçün hamar xətt */const smooth=(()=>{const c=new T.CatmullRomCurve3(PR.filter((q,i)=>![7,8,11,12,13].includes(i)).map(p=>new T.Vector3(p.x,0,p.z)),false,'centripetal');return c.getSpacedPoints(120).map(p=>({x:p.x,z:p.z}))})();
{const t=tex(cv(256,256,(g,w,h)=>{g.fillStyle='#d8ccb6';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){g.fillStyle=rn()<.5?'#ffffff14':'#00000012';g.fillRect(rn()*w,rn()*h,3,3)}g.fillStyle='#9c5a43';for(const x of[10,w-26])g.fillRect(x,0,16,h);g.fillStyle='#8a8478';const d=(x,y,a)=>{g.beginPath();g.moveTo(x,y-a);g.lineTo(x+a,y);g.lineTo(x,y+a);g.lineTo(x-a,y);g.fill()};for(const y of[64,192]){g.fillStyle='#9c5a43';d(128,y,56);g.fillStyle='#e9dfca';d(128,y,42);g.fillStyle='#6f7f86';d(128,y,26);g.fillStyle='#e9dfca';d(128,y,12)}g.fillStyle='#6f7f86';for(const y of[0,128,256]){d(60,y,16);d(196,y,16)}g.strokeStyle='#0000001c';for(let y=0;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}));
 const f=new FL;f.strip(smooth,-10.6,-2.2,8.4);flat(f.geo(),new T.MeshLambertMaterial({map:t,side:2}),-16.4);
 const k=new FL;k.strip(smooth,-14.2,-11.6,6);const t2=tex(cv(64,256,(g,w,h)=>{g.fillStyle='#8f3f36';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='#ffffff0e';g.fillRect(rn()*w,rn()*h,2,2)}g.fillStyle='#f1ece2';g.fillRect(2,0,4,h);g.fillRect(w-6,0,4,h);g.fillRect(w/2-2,0,4,h*.5)}));flat(k.geo(),new T.MeshLambertMaterial({map:t2,side:2}),-16.4)}
/* xırda hissələr hissə-hissə (200 vahidlik kvadrat) birləşdirilir */
const CK=new Map,ck=(x,z)=>{const k=Math.floor(x/220)+'|'+Math.floor(z/220);let g=CK.get(k);if(!g){g={g:new G,x:(Math.floor(x/220)+.5)*220,z:(Math.floor(z/220)+.5)*220};CK.set(k,g);/* xırda hissələr (bordür, məhəccər, skamya) real ölçüdə qalır, yalnız uzunluq iki dəfə artır */const b=g.g.box.bind(g.g),c=g.g.cyl.bind(g.g),l=g.g.blob.bind(g.g),Y=K.HY;g.g.box=(x,y,z,w,h,d,col,q)=>b(x,y/Y,z,w>2.4?w:w/2,h/Y,d>2.4?d:d/2,col,q&&{...q,...(q.w2?{w2:w>2.4?q.w2:q.w2/2}:0),...(q.d2?{d2:d>2.4?q.d2:q.d2/2}:0)});g.g.cyl=(x,y,z,r,h,col,q)=>r>1?c(x,y,z,r,h,col,q):c(x,y/Y,z,r/2,h/Y,col,q&&q.r2!==undefined?{...q,r2:q.r2/2}:q);g.g.blob=(x,y,z,r,...a)=>l(x,y/Y,z,r/1.7,...a)}return g.g};
const PIER=D.pier.map(p=>p.e.map(q=>({x:q[0],z:q[1]}))),pierAt=(x,z)=>PIER.some(P=>inPoly(P,x,z)),
  pierGate=(x,z)=>{for(const r of[5,11])for(let i=0;i<10;i++){const a=i*TAU/10;if(pierAt(x+Math.cos(a)*r,z+Math.sin(a)*r))return true}return false};/* körpü ağzı: maşın keçsin deyə boş qalır */
const clearOf=(x,z,m)=>{const n=near(x,z,1);return(!n||n.e>m)&&trackD(x,z)>4&&!inJ(x,z)&&!pierGate(x,z)};
const heroP=Object.entries(b).filter(([k])=>k!='flagsq').map(([k,P])=>off(P,2).map(q=>({x:q[0],z:q[1]}))),inHero=(x,z)=>heroP.some(P=>inPoly(P,x,z));
const lawns=D.grass.map(q=>({P:q.e.map(p=>({x:p[0],z:p[1]})),e:q.e,A:Math.abs(q.e.reduce((s,a,i)=>{const c=q.e[(i+1)%q.e.length];return s+a[0]*c[1]-c[0]*a[1]},0)/2)}));
for(const l of lawns)for(let i=0;i<l.e.length;i++){const a=l.e[i],c=l.e[(i+1)%l.e.length],L=hyp(c[0]-a[0],c[1]-a[1]);if(L<.4)continue;const n=Math.ceil(L/12),h=-Math.atan2(c[1]-a[1],c[0]-a[0]);for(let k=0;k<n;k++){const x=lerp(a[0],c[0],(k+.5)/n),z=lerp(a[1],c[1],(k+.5)/n);if(!clearOf(x,z,5.3)||coastD(x,z)<1)continue;ck(x,z).box(x,0,z,L/n+.1,.16,.24,0xcfc7b6,{r:h});
  /* böyük çəmənlərin bəzi tərəflərində kolluq çəpər */if(l.A>420&&L>9&&(i*7+l.e.length)%3==0&&!inHero(x,z)){const nx=Math.sin(h),nz=Math.cos(h);let X=x+nx*1.1,Z=z+nz*1.1;if(!inPoly(l.P,X,Z)){X=x-nx*1.1;Z=z-nz*1.1}if(inPoly(l.P,X,Z)){const W=L/n-.8,m=Math.ceil(W/.85);for(let u=0;u<m;u++){const o=((u+.5)/m-.5)*W,q=.78+((u*7+k*3)%5)*.05;put('bush',X+Math.cos(h)*o,0,Z-Math.sin(h)*o,u*2.4+k,q,q*.85,q,new T.Color().setHSL(.25,.2,.82+(u%3)*.05))}}}}}
/* ağaclar: çəmən sahəsinə görə, zeytun/şam/enliyarpaq qarışıq; sahil boyu palmalar */
for(const l of lawns){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of l.P){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z)}const n=Math.min(K.touch?60:90,l.A/48),got=[];for(let i=0,t=0;i<n&&t<n*8+6;t++){const x=rr(x0,x1),z=rr(z0,z1);if(!inPoly(l.P,x,z)||!clearOf(x,z,6)||inHero(x,z)||got.some(q=>hyp(q[0]-x,q[1]-z)<3.4))continue;got.push([x,z]);i++;const r=rn(),c=coastD(x,z);seatTree(x,z,c<24&&r<.6||r<.12?'palm':r<.5?'pine':'tree')}
  /* kollar */{let bs=Math.floor(l.A*7)%9973+3;const br=()=>(bs=(bs*16807)%2147483647)/2147483647;for(let i=0;i<Math.min(70,l.A/45);i++){const x=x0+br()*(x1-x0),z=z0+br()*(z1-z0);if(!inPoly(l.P,x,z)||!clearOf(x,z,4)||inHero(x,z)||!free2(x,z,1)||menuClear(x,z)||trackD(x,z)<6)continue;const n=1+(br()*3|0);for(let k=0;k<n;k++){const q=.75+br()*.5;put('bush',x+k*.9*Math.cos(i),0,z+k*.9*Math.sin(i),br()*6.28,q,q*(.85+br()*.3),q,new T.Color().setHSL(.22+br()*.08,.22,.8+br()*.16))}}}
  /* gül ləkləri */if(l.A>90&&got.length){const m=cen(l.e);if(inPoly(l.P,m[0],m[1])&&clearOf(m[0],m[1],6)&&!inHero(m[0],m[1])&&free2(m[0],m[1],2)&&got.every(q=>hyp(q[0]-m[0],q[1]-m[1])>3)){const R=Math.min(3.2,Math.sqrt(l.A)*.13),g=ck(m[0],m[1]),cs=[[0xd8263b,0xf4f4f2],[0xf2b632,0xe85d9c],[0x8e5bb5,0xf4f4f2],[0xe8622c,0xf2b632]][rn()*4|0];g.cyl(m[0],0,m[1],R,.14,0x5a3d22,{n:18});for(let i=0;i<R*R*5;i++){const a=i*2.4,q=Math.sqrt(i/(R*R*5))*R*.93;g.blob(m[0]+Math.cos(a)*q,.28,m[1]+Math.sin(a)*q,.24,cs[q>R*.55?1:0],0,.8)}}}}
/* sahil bəndi: daş sütunlar və metal məhəccər; ikili şar fənərlər, skamyalar */
{const l=new G;l.cyl(0,0,0,.26,.5,0x23302b,{n:10,r2:.17});l.cyl(0,.5,0,.09,3.7,0x23302b,{n:8,r2:.06});l.box(0,4.1,0,1.5,.07,.07,0x23302b);l.cyl(0,4.2,0,.05,.5,0x23302b,{n:6});for(const [x,y] of[[-.72,4.25],[.72,4.25],[0,4.85]])l.blob(x,y,0,.25,0xfff0cc,1);TY.bfener={geo:l.geo(),m:glowMat(.95)}}
const lampB=(x,z,h)=>{if(inJ(x,z)||menuClear(x,z)||trackD(x,z)<3||inHero(x,z))return;const e=prop('bfener',x,z,h,{r:.2,m:.25,brk:6,pole:1,kind:'metal'});e.lamp=lampP.length/3;e.ly=4.6;lampP.push(x,4.6,z);lampH.push(h);if(trackD(x,z)<17)raceHide.push(e)};
const CO=D.coast.map(q=>({x:q[0],z:q[1]})),co={pts:CO,cum:[0]};for(let i=1;i<CO.length;i++)co.cum.push(co.cum[i-1]+hyp(CO[i].x-CO[i-1].x,CO[i].z-CO[i-1].z));const coL=co.cum.at(-1);
const q={},alongP=K.along;
for(let i=1;i<CO.length;i++){const A=CO[i-1],B=CO[i],L=hyp(B.x-A.x,B.z-A.z);if(L<.6||A.z>2420)continue;const n=Math.max(1,Math.round(L/4.4)),h=-Math.atan2(B.z-A.z,B.x-A.x),fx=(B.x-A.x)/L,fz=(B.z-A.z)/L;for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(A.x,B.x,t),z=lerp(A.z,B.z,t),g=ck(x,z),l=L/n;
    const gate=[.8,2.5,4.5,6.5].some(d=>pierAt(x-fz*d,z+fx*d));g.box(x+fz*.1,gate?-1.1:-.9,z-fx*.1,l+.15,1.16,1.1,0xb7ad9a,{r:h,top:0xd2c9b7});const X=x+fz*.45,Z=z-fx*.45;if(gate)continue;
    g.box(X-fx*l/2,.26,Z-fz*l/2,.42,.95,.42,0xd9d0be,{r:h});g.box(X-fx*l/2,1.21,Z-fz*l/2,.54,.12,.54,0xe6decd,{r:h});for(const y of[.5,.78,1.04])g.box(X,y,Z,l-.3,.05,.05,0x2c3438,{r:h})}}
for(let s=10,i=0;s<coL;s+=8,i++){alongP(co,s,q);if(q.z>2420)continue;const x=q.x+q.fz*11,z=q.z-q.fx*11,h=Math.atan2(q.fx,q.fz);if(!onLand(x,z)||!clearOf(x,z,5.5))continue;if(i%2==0)lampB(x,z,h);else if(!menuClear(x,z)&&free2(x,z,1.2)&&!inHero(x,z))prop('bench',x,z,Math.atan2(q.fz,-q.fx)+Math.PI/2,{r:.6,m:.12,brk:2,kind:'soft'});
  if(i%4==1){const X=q.x+q.fz*16,Z=q.z-q.fx*16;if(!inHero(X,Z)&&clearOf(X,Z,6))seatTree(X,Z,'palm')}}
/* parkın içində fənərlər: hər böyük çəmənin kənarında */
for(const l of lawns)if(l.A>260){const a=l.e[0],c=l.e[l.e.length>>1];for(const p of[a,c]){const m=cen(l.e),d=hyp(p[0]-m[0],p[1]-m[1])||1,x=p[0]+(p[0]-m[0])/d*1.1,z=p[1]+(p[1]-m[1])/d*1.1;if(clearOf(x,z,5.8)&&coastD(x,z)>13&&onLand(x,z)&&!lawns.some(o=>inPoly(o.P,x,z)))lampB(x,z,rn()*6)}}

/* ---------- FƏVVARƏLƏR ---------- */
const JP=[],JU=[],JA=[];const jet=(x,y,z,dx,dz,H,ph,w=.16)=>{SU.jet(x,y,z,dx,dz,dx||dz?H:H*2,ph,dx||dz?9:26);/* parabola lent; aA = (faza, hündürlük) */const n=8;for(const [ox,oz] of[[w,0],[0,w]])for(let i=0;i<n;i++){const p=(k,s)=>{const t=k/n;return[x+dx*t+ox*s*(1+t),y+4*H*t*(1-t*(dx||dz?1:.5)),z+dz*t+oz*s*(1+t)]},u=[i/n,(i+1)/n],a=p(i,-1),c=p(i,1),d=p(i+1,1),e=p(i+1,-1);for(const [v,uu,ss] of[[a,u[0],0],[c,u[0],1],[d,u[1],1],[a,u[0],0],[d,u[1],1],[e,u[1],0]]){JP.push(...v);JU.push(ss,uu);JA.push(ph,y)}}};
const fountain=(x,z,R)=>{const g=ck(x,z);g.cyl(x,0,z,R+.35,.55,0xd9cfbd,{n:24,open:1});g.cyl(x,.55,z,R+.45,.08,0xe9e1d0,{n:24,r2:R+.35,open:1});for(let i=0;i<24;i++){const a=i/24*TAU,d=(i+1)/24*TAU;g.q([x+Math.cos(a)*(R+.45),.6,z+Math.sin(a)*(R+.45)],[x+Math.cos(d)*(R+.45),.6,z+Math.sin(d)*(R+.45)],[x+Math.cos(d)*R,.6,z+Math.sin(d)*R],[x+Math.cos(a)*R,.6,z+Math.sin(a)*R],0xe9e1d0,[x,0,z])}
  water.push([x,z,R]);const n=Math.max(6,Math.round(R*3));for(let i=0;i<n;i++){const a=i/n*TAU;jet(x+Math.cos(a)*R*.86,.45,z+Math.sin(a)*R*.86,-Math.cos(a)*R*.62,-Math.sin(a)*R*.62,R*.5+.6,i*.4)}jet(x,.45,z,0,0,R*.42+.8,0,.2);for(let i=0;i<6;i++){const a=i/6*TAU;jet(x,.45,z,Math.cos(a)*R*.4,Math.sin(a)*R*.4,R*.6+1,i,.12)}
  cCir(x,z,R+.5);reserved.push({x,z,r:R+1});lampP.push(x,.9,z);lampH.push(0)},water=[];
{const done=[];for(const f of D.fount){const poly=f.e,c=poly?cen(poly):f[0],R=poly?3.4:2.6;if(done.some(q=>hyp(q[0]-c[0],q[1]-c[1])<(poly?6:7))||!clearOf(c[0],c[1],8)||inHero(c[0],c[1])||coastD(c[0],c[1])<5||!onLand(c[0],c[1]))continue;done.push(c);fountain(c[0],c[1],R)}
  /* gəzinti yolu boyu iki böyük rəqs edən fəvvarə */for(const s of[330,640]){alongP(pr,s,q);for(const m of[27,34,42]){const x=q.x+q.fz*m,z=q.z-q.fx*m;if(clearOf(x,z,12)&&free2(x,z,7)&&!inHero(x,z)&&!menuClear(x,z)&&!done.some(d=>hyp(d[0]-x,d[1]-z)<18)){done.push([x,z]);fountain(x,z,6);break}}}}
const wMat=SU.calm;
{const f=new FL,A=[];for(const [x,z,R] of water){const n=f.p.length;f.disc(x,z,R);for(let i=n;i<f.p.length;i+=3)A.push(x,z,R);SU.mist(x,.6,z,R,R*.6)}const g=f.geo();g.setAttribute('aC',new T.Float32BufferAttribute(A,3));const m=new T.Mesh(g,wMat);m.position.y=.45;scene.add(m)}
if(JP.length){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(JP,3));g.setAttribute('uv',new T.Float32BufferAttribute(JU,2));g.setAttribute('aA',new T.Float32BufferAttribute(JA,2));g.computeBoundingSphere();
  const m=new T.Mesh(g,SU.jetM(.55,1));m.renderOrder=3;scene.add(m)}

/* ---------- KİÇİK VENESİYA: real kanal və adalar ---------- */
const gond=[];
if(D.canal[0]){const C=D.canal[0],c=cen(C.e),o=hero(c[0],c[1],520),st=o.g('stone');{const f=new FL;triP(f,C);const m=o.mesh(f.geo(),wMat);m.position.y=.05;m.renderOrder=-12}
  const kerb=P=>{for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length],l=hyp(d[0]-a[0],d[1]-a[1]);if(l<.2)continue;const x=(a[0]+d[0])/2,z=(a[1]+d[1])/2;st.box(x,0,z,l+.4,.42,.5,0xd6ccb8,{r:-Math.atan2(d[1]-a[1],d[0]-a[0])});cBox(x,z,l,.5,-Math.atan2(d[1]-a[1],d[0]-a[0]))}};kerb(C.e);
  const ringD=(P,x,z)=>{let bd=1e9,bx=0,bz=0;for(let i=0;i<P.length;i++){const a=P[i],d=P[(i+1)%P.length],dx=d[0]-a[0],dz=d[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1),X=a[0]+dx*t,Z=a[1]+dz*t,q=hyp(X-x,Z-z);if(q<bd){bd=q;bx=X;bz=Z}}return[bd,bx,bz]};
  C.h.forEach((I,i)=>{kerb(I);const m=cen(I),[bd,bx,bz]=ringD(C.e,m[0],m[1]),[,ix,iz]=ringD(I,bx,bz),L=hyp(bx-ix,bz-iz);
    /* tağlı taxta körpü */if(L<16&&L>1.5){const n=8,h=-Math.atan2(bz-iz,bx-ix),dx=(bx-ix)/L,dz=(bz-iz)/L,Y=t=>.45+Math.sin(t*Math.PI)*1.5,P=t=>[lerp(ix-dx*1.4,bx+dx*1.4,t),Y(t),lerp(iz-dz*1.4,bz+dz*1.4,t)];for(let k=0;k<n;k++){const a=P(k/n),d=P((k+1)/n),w=1.25,A=[a[0]-dz*w,a[1],a[2]+dx*w],B=[a[0]+dz*w,a[1],a[2]-dx*w],E=[d[0]+dz*w,d[1],d[2]-dx*w],F=[d[0]-dz*w,d[1],d[2]+dx*w];st.q(A,B,E,F,k%2?0xb0753e:0xa2693a,[a[0],-9,a[2]]);for(const s of[-1,1]){const p=(v,u)=>[v[0]-dz*w*s,v[1]+u,v[2]+dx*w*s];beam(st,p(a,.9),p(d,.9),.1,0xf1e9d8);beam(st,p(a,0),p(a,.9),.08,0xf1e9d8);st.q(p(a,-.35),p(d,-.35),p(d,.02),p(a,.02),0xd6ccb8,[m[0],0,m[1]])}}}
    let A=0;for(let k=0;k<I.length;k++){const a=I[k],d=I[(k+1)%I.length];A+=a[0]*d[1]-d[0]*a[1]}A=Math.abs(A/2);
    /* adada balaca köşk və ya ağac */if(A>45&&i%2==0){const w=Math.min(5,Math.sqrt(A)*.55);st.box(m[0],0,m[1],w,3.1,w,0xf1e3c4);st.box(m[0],3.1,m[1],w+1,1.7,w+1,0xb5532f,{w2:.4,d2:.4});for(let k=0;k<4;k++){const a=k*Math.PI/2;o.g('glassD').box(m[0]+Math.sin(a)*w/2,.9,m[1]+Math.cos(a)*w/2,k%2?.12:w*.55,1.5,k%2?w*.55:.12,0xffffff,{t:25.6})}cBox(m[0],m[1],w,w,0)}else if(A>8){st.cyl(m[0],.05,m[1],Math.min(1.6,Math.sqrt(A)*.25),.4,0x5c8a3c,{n:10});seatTree(m[0],m[1],i%3?'palm':'tree')}});
  /* qondolalar: kanal boyu yavaş üzür */const gg=new G;for(let i=0;i<10;i++){const a=i/10*2-1,d=(i+1)/10*2-1,w=t=>.62*Math.sqrt(Math.max(0,1-t*t))+.03,y=t=>.35+Math.pow(Math.abs(t),4)*.9;for(const s of[-1,1])gg.q([s*w(a),y(a),a*3.4],[s*w(d),y(d),d*3.4],[s*w(d)*.55,.02,d*3],[s*w(a)*.55,.02,a*3],0x1d1a1c,[0,.2,0]);gg.q([-w(a),y(a)-.14,a*3.4],[w(a),y(a)-.14,a*3.4],[w(d),y(d)-.14,d*3.4],[-w(d),y(d)-.14,d*3.4],0x6b3f24,[0,-3,0])}for(const z of[-1,.6])gg.box(0,.28,z,.95,.18,.4,0xa8232b);const geo=gg.geo(),IN=[...C.h],rt=C.e;
  /* orta xətt: xarici konturdan 1.7 içəri nöqtələr */const pth=off(rt,-2).filter(p=>!IN.some(I=>inPoly(off(I,1).map(q=>({x:q[0],z:q[1]})),p[0],p[1])));for(let i=0;i<3;i++){const m=o.mesh(geo,M.stone,1);const p=pth[Math.floor(i*pth.length/3)]||pth[0];m.position.set(p[0],.05,p[1]);m.rotation.y=i*2;gond.push(m)}
  reserved.push({x:c[0],z:c[1],r:24});o.end()}

/* ---------- KÖRPÜLƏR (iskələlər), YAXTALAR ---------- */
{for(const p of D.pier){const c=cen(p.e),o=hero(c[0],c[1],900),g=o.g('stone');{const v=p.e.map(q=>new T.Vector2(q[0],q[1])),H=p.h.map(h=>h.map(q=>new T.Vector2(q[0],q[1]))),A=[...p.e,...p.h.flat()];for(const t of T.ShapeUtils.triangulateShape(v,H)){const [a,d,e]=t.map(i=>A[i]);g.q([a[0],.14,a[1]],[d[0],.14,d[1]],[e[0],.14,e[1]],[e[0],.14,e[1]],0xa98458,[a[0],-9,a[1]])}}
    for(const R of[p.e,...p.h]){for(let i=0;i<R.length;i++){const a=R[i],d=R[(i+1)%R.length],L=hyp(d[0]-a[0],d[1]-a[1]);if(L<.5)continue;const n=Math.max(1,Math.round(L/3.2)),h=-Math.atan2(d[1]-a[1],d[0]-a[0]);g.box((a[0]+d[0])/2,-.7,(a[1]+d[1])/2,L+.2,.86,.3,0x7d5f3e,{r:h});for(let k=0;k<n;k++){const x=lerp(a[0],d[0],(k+.5)/n),z=lerp(a[1],d[1],(k+.5)/n),l=L/n;if(onLand(x,z)&&!K.onPier(x,z,1)||coastD(x,z)<2.5)continue;g.box(x-(d[0]-a[0])/L*l/2,.1,z-(d[1]-a[1])/L*l/2,.16,1.1,.16,0xf0ede6,{r:h});for(const y of[.6,1.12])g.box(x,y,z,l,.07,.07,0xf0ede6,{r:h})}}}
    o.end()}
  /* böyük iskələnin ucunda pavilyon */const e=[-122,1092],o=hero(...e,900);for(let i=0;i<12;i++){const a=i/12*TAU;o.g('white').cyl(e[0]+Math.cos(a)*7,.14,e[1]+Math.sin(a)*7,.24,4.4,0xf4f2ec,{n:8})}o.g('white').cyl(e[0],4.5,e[1],8.4,.5,0xf4f2ec,{n:32});o.srf('white',32,8,(u,v)=>{const a=u*TAU,r=Math.cos(v*Math.PI/2)*7.6;return[e[0]+Math.cos(a)*r,5+Math.sin(v*Math.PI/2)*3.4,e[1]+Math.sin(a)*r]},0x4f93b5);o.g('clear').cyl(e[0],.14,e[1],5.6,4.3,0xffffff,{n:20,open:1});o.g('lit').cyl(e[0],4.35,e[1],7.6,.14,0xffe9c0,{n:32});cCir(e[0],e[1],6);lampP.push(e[0],4,e[1]);lampH.push(0);o.end()}
/* yaxta modelləri */
const boatG=(k)=>{const g=new G,hull=(L,B,H,c1,c2)=>{const n=12,w=t=>B/2*(t<.35?.86+.14*t/.35:Math.sqrt(Math.max(0,1-Math.pow((t-.35)/.65,2.2)))),sh=t=>H*(.9+.35*t*t);for(let i=0;i<n;i++){const a=i/n,d=(i+1)/n,za=(a-.5)*L,zd=(d-.5)*L;for(const s of[-1,1]){g.q([s*w(a),sh(a),za],[s*w(d),sh(d),zd],[s*w(d)*.8,H*.35,zd],[s*w(a)*.8,H*.35,za],c1,[0,H*.4,0]);g.q([s*w(a)*.8,H*.35,za],[s*w(d)*.8,H*.35,zd],[s*w(d)*.5,-.3,zd*.96],[s*w(a)*.5,-.3,za*.96],c2,[0,H*.4,0])}g.q([-w(a),sh(a),za],[w(a),sh(a),za],[w(d),sh(d),zd],[-w(d),sh(d),zd],0xc79a63,[0,-9,0])}g.q([-w(0),sh(0),-L/2],[w(0),sh(0),-L/2],[w(0)*.5,-.3,-L/2],[-w(0)*.5,-.3,-L/2],c1,[0,0,0])};
  if(k=='sail'){hull(9.5,2.9,1.1,0xf7f7f4,0x1f4e79);g.box(0,1.05,-.6,1.7,.55,3.4,0xf0efe9,{w2:1.3,d2:2.8});g.box(0,1.2,-.6,1.74,.22,2.6,0x26333c);g.cyl(0,1,.6,.08,11,0xe3e6e8,{n:6,r2:.05});g.box(0,2.3,-1.9,.1,.1,4.8,0xe3e6e8);g.box(0,2.42,-1.9,.3,.3,4.5,0x1f4e79);beam(g,[0,11.8,.6],[0,1.3,4.6],.03,0x8d979d);beam(g,[0,11.8,.6],[0,1.2,-4.6],.03,0x8d979d);for(const s of[-1,1])beam(g,[0,9,.6],[s*1.35,1.1,.4],.03,0x8d979d)}
  else if(k=='sailup'){hull(9.5,2.9,1.1,0xf7f7f4,0xa8232b);g.box(0,1.05,-.6,1.7,.55,3.4,0xf0efe9);g.cyl(0,1,.6,.08,11,0xe3e6e8,{n:6,r2:.05});for(let i=0;i<8;i++){const a=i/8,d=(i+1)/8,y=t=>2.2+t*9.3,l=t=>4.9*(1-t)+.1,bl=(t)=>.7*Math.sin(t*Math.PI);g.q([0,y(a),.5],[bl(a),y(a),.5-l(a)*.5],[bl(d),y(d),.5-l(d)*.5],[0,y(d),.5],0xffffff,[-9,y(a),0]);g.q([bl(a),y(a),.5-l(a)*.5],[.1,y(a),.5-l(a)],[.1,y(d),.5-l(d)],[bl(d),y(d),.5-l(d)*.5],0xfafafa,[-9,y(a),0]);g.q([0,1.6+a*8,.9+3.6*(1-a)],[.4*Math.sin(a*3.1),1.6+a*8,.9+1.8*(1-a)],[.4*Math.sin(d*3.1),1.6+d*8,.9+1.8*(1-d)],[0,1.6+d*8,.9+3.6*(1-d)],0xf4f4f4,[-9,5,2]);g.q([.4*Math.sin(a*3.1),1.6+a*8,.9+1.8*(1-a)],[0,1.6+a*8,.8],[0,1.6+d*8,.8],[.4*Math.sin(d*3.1),1.6+d*8,.9+1.8*(1-d)],0xf4f4f4,[-9,5,2])}}
  else if(k=='motor'){hull(12,3.6,1.6,0xfafaf8,0x22303a);g.box(0,1.5,-.8,2.8,1.1,6.4,0xf4f4f2,{w2:2.4,d2:5});g.box(0,1.75,-.7,2.76,.55,6,0x1d2830,{w2:2.55,d2:5.3});g.box(0,2.6,-1.4,2.3,.16,4,0xfafaf8);g.box(0,2.76,-.6,1.6,.7,.12,0x9fc3d4,{d2:.05});g.box(0,2.76,-3,2,.9,.12,0xf4f4f2);g.box(0,3.6,-3,2.2,.12,.6,0xf4f4f2)}
  else{/* gəzinti gəmisi */hull(24,6,2,0xf8f8f6,0x1e5aa8);g.box(0,1.9,-1,4.9,2.3,16,0xf4f4f2,{d2:15});g.box(0,2.5,-1,4.96,1.1,15.2,0x24404f,{d2:14.6});g.box(0,4.2,-1,5.3,.2,17,0xe9ecef);for(const s of[-1,1]){g.box(s*2.5,4.4,-1,.07,1,16,0xdfe3e6);for(let z=-8;z<=7;z+=2.5)g.box(s*2.5,4.4,z,.09,2.6,.09,0xdfe3e6)}g.box(0,7,-2,5.2,.16,13,0x1e5aa8);g.box(0,4.4,5,3.4,2.2,2.6,0xf8f8f6,{d2:2});g.box(0,5.2,5.4,3.45,.9,2,0x24404f);g.cyl(0,7.1,3,.08,3,0xdfe3e6,{n:6});for(let z=-7;z<=3;z+=1.8)g.box(0,4.4,z,3.6,.45,.5,0xc0603a)}
  return g.geo()};
const wdM=glowMat(.18,{side:2}),moor={sail:[],motor:[]};
/* yaxt klubu: real iskələnin barmaqları arasında lövbərdə */
{const Y=D.pier.reduce((a,p)=>Math.abs(cen(p.e)[0]+656)<30?p:a,D.pier[0]),P=Y.e.map(q=>({x:q[0],z:q[1]}));let k=0;for(let x=-738;x<-600;x+=5.2)for(let z=1262;z<1382;z+=11.5){const X=x+rr(-.4,.4),Z=z+rr(-.5,.5);if(onLand(X,Z)||coastD(X,Z)<6)continue;let c=true,nr=1e9;for(const [a,d] of[[0,0],[2.2,0],[-2.2,0],[0,5.6],[0,-5.6],[2,5],[-2,5],[2,-5],[-2,-5]])if(inPoly(P,X+a,Z+d))c=false;for(const q of P)nr=Math.min(nr,hyp(q.x-X,q.z-Z));if(!c||nr>13)continue;(k++%3==1?moor.motor:moor.sail).push([X,Z,rn()<.5?0:Math.PI])}
  const c=[-624,1274],o=hero(...c,900);/* klub binası */o.g('stone').box(c[0],.1,c[1],15,.4,13,0xd6ccb8,{r:.1});o.g('glassB').box(c[0],.5,c[1],12,3.4,10,0xffffff,{r:.1,t:25.6});o.g('white').box(c[0],3.9,c[1],14.5,.4,12.5,0xf4f2ec,{r:.1});o.g('glassW').box(c[0],4.3,c[1],7.5,3,6.5,0xffffff,{r:.1,t:25.6});o.g('white').box(c[0],7.3,c[1],9.5,.35,8.5,0xf4f2ec,{r:.1});o.g('steel').cyl(c[0]+5,4.3,c[1]-4,.1,8,0xe9ecee,{n:6});sign(o,'YAXT KLUBU',c[0],5,c[1]+6.6,.1,8,1,'#1d4f86');cBox(c[0],c[1],13,11,.1);o.end()}
const boats=[];{const mk=(k,L)=>{if(!L.length)return;const m=new T.InstancedMesh(boatG(k),wdM,L.length),d=new T.Object3D;L.forEach((p,i)=>{d.position.set(p[0],0,p[1]);d.rotation.set(0,p[2],0);d.updateMatrix();m.setMatrixAt(i,d.matrix)});let x=0,z=0;for(const p of L){x+=p[0]/L.length;z+=p[1]/L.length}m.frustumCulled=false;scene.add(m);heroes.push({x,z,far:900,ms:[m]})};mk('sail',moor.sail);mk('motor',moor.motor);
  /* hərəkət edən gəmilər: körfəzdə qapalı ellips */const mv=(k,cx,cz,a,c,v,ph)=>{const m=new T.Mesh(boatG(k),wdM);m.castShadow=false;scene.add(m);SU.wake(m,k=='tour'?64:30,k=='tour'?17:8,k=='tour'?-11:-3);boats.push({m,cx,cz,a,c,v,ph})};mv('tour',-440,1420,150,230,.012,0);mv('tour',60,1150,150,190,.01,2.5);const su=boatG('sailup');for(const q of[[-560,1640,70,110,.016,1],[-300,1330,60,90,.02,3],[-420,1230,55,50,.02,5],[-80,1330,120,80,.013,.6]]){const m=new T.Mesh(su,wdM);scene.add(m);boats.push({m,cx:q[0],cz:q[1],a:q[2],c:q[3],v:q[4],ph:q[5]})}}

/* ---------- KAFELƏR, KÖŞKLƏR, HEYKƏLLƏR ---------- */
D.small.forEach((P,i)=>{const A=axis(P),x=A.x,z=A.z;if(A.L*A.W<8||!clearOf(x,z,Math.max(A.L,A.W)/2+4)||inHero(x,z)||menuClear(x,z)||!onLand(x,z)||!free2(x,z,2))return;const g=ck(x,z),H=A.L*A.W>140?6.2:3.3,col=[0xf1e6cf,0xe9e4d8,0xd9c7a4,0xf4f1ea][i%4],aw=A.L*A.W>140?0xc9c2b4:[0xa8593c,0x4a7186,0x5a7d5e,0x8a5a56][(i*5)%4],B=(a,y,d,w,h,e,c,q={})=>{const p=A.at(a,0,d);g.box(p[0],y,p[2],w,h,e,c,{...q,r:A.h})};
  B(0,0,0,A.L+.5,.25,A.W+.5,0xb9b0a0);B(0,.25,0,A.L,H,A.W,col);B(0,H+.25,0,A.L+1,.3,A.W+1,aw);if(H>4)B(0,H*.5,0,A.L+.3,.3,A.W+.3,0xfaf5e8);for(const e of[-1,1]){const n=Math.max(1,Math.round(A.L/2.6));for(let k=0;k<n;k++)for(let y=.6;y<H-1;y+=3){B((k+.5)/n*A.L-A.L/2,y,e*(A.W/2+.03),A.L/n*.72,2,.08,0x31485a)}B(0,2.75,e*(A.W/2+.75),A.L*.92,.12,1.5,aw,{})}
  if(i%3==0&&A.L>4)for(let k=0;k<3;k++){const p=A.at((k-1)*2.8,0,A.W/2+3.4);if(!clearOf(p[0],p[2],6)||coastD(p[0],p[2])<11)continue;g.cyl(p[0],0,p[2],.05,2.5,0xe9e6df,{n:6});g.cyl(p[0],2.2,p[2],1.5,.6,k%2?0xf4f1ea:aw,{n:8,r2:.05});g.cyl(p[0],.72,p[2],.5,.05,0xf4f1ea,{n:10})}
  cBox(x,z,A.L+.4,A.W+.4,A.h);reserved.push({x,z,r:Math.max(A.L,A.W)*.6})});
for(const [n,x,z] of D.art){if(!onLand(x,z)||!clearOf(x,z,6))continue;const o=hero(x,z,420),br=o.g('steel'),st=o.g('stone');
  if(n=='Captain'){st.box(x,0,z,1.8,.8,1.8,0xb7ad9a);for(const s of[-.18,.18])br.cyl(x+s,.8,z,.15,.95,0x6b4e2c,{n:8});br.cyl(x,1.7,z,.36,.95,0x7a5a34,{n:10,r2:.42});for(const s of[-1,1])beam(br,[x+s*.42,2.5,z],[x+s*.5,1.75,z+.25],.17,0x7a5a34);br.blob(x,2.92,z,.24,0x8a6840,1);br.cyl(x,3.05,z,.3,.12,0x5a4226,{n:12});br.cyl(x,3.17,z,.22,.14,0x6b4e2c,{n:12});cCir(x,z,1.1)}
  else if(n=='Love Baku'){const h=2.5;st.box(x,0,z,10,.6,1.8,0xcfc6b4,{r:h});sign(o,'I ♥ BAKU',x,1.9,z,h,9,2.5,'#e02a3a');sign(o,'I ♥ BAKU',x+Math.sin(h)*.14,1.9,z+Math.cos(h)*.14,h,9,2.5,'#ff5a62');cBox(x,z,10,1.8,h)}
  else if(n=='Hand'){st.cyl(x,0,z,1.6,.5,0xb7ad9a,{n:16});br.cyl(x,.5,z,.5,1.5,0xb98a4a,{n:10,r2:.62});br.box(x,1.9,z,1.5,1.3,.55,0xc09250);for(let k=0;k<4;k++)beam(br,[x-.55+k*.37,3.1,z],[x-.72+k*.48,4.3+(k%3?.25:0),z],.3,0xc99b58,.2);beam(br,[x+.7,2.3,z],[x+1.4,3.2,z],.32,0xc99b58,.22);cCir(x,z,1.7)}o.end()}

/* toplanmış xırda hissələr */
for(const o of CK.values()){const g=o.g.geo();g.computeBoundingSphere();const m=new T.Mesh(g,M.stone);m.receiveShadow=true;scene.add(m);heroes.push({x:g.boundingSphere.center.x,z:g.boundingSphere.center.z,far:420,ms:[m],r:g.boundingSphere.radius})}

/* ---------- hər kadr ---------- */
let fr=0,clkM=-1;
return{get wheelG(){return wheelG},heroes,kit:{M,night,nightM,mkGlass,hero,heroR:(x,z,far)=>hero(x,z,far,1),solidR:mkS(K.raw),beam,cen,scl,off,walls,cap,slab,solid,axis,sign,clear},
 update(dt,cam,hour,race,fogFar,touch){fr++;const t=time.value;
  if(fr%15==1){for(const h of heroes){const s=h.rl||2,d=hyp(h.x*s-cam.x,h.z*s-cam.z)-(h.r||60)*s,lim=Math.min(h.far*(s>1?1.4:1)*(K.touch?.6:1)*(race?1.42:1),fogFar+80),on=race?true:d<lim;for(const m of h.ms)m.visible=on}
    for(const m of night)m.emissiveIntensity=glow.value*(m.userData.k||1);mSignM.emissiveIntensity=.35+glow.value*.6;const mm=Math.floor(hour*60/5);if(mm!=clkM&&clkO.ms[0]?.visible){clkM=mm;clkDraw(hour)}}
  if(wheelG)wheelG.rotation.z=t*.05;if(carG)carG.rotation.y=t*.5;
  if(!race){for(const q of boats){const a=q.ph+t*q.v;q.m.position.set(q.cx+Math.cos(a)*q.a,Math.sin(t*1.1+q.ph)*.08,q.cz+Math.sin(a)*q.c);q.m.rotation.set(Math.sin(t*.9+q.ph)*.02,Math.atan2(-Math.sin(a)*q.a,Math.cos(a)*q.c),Math.sin(t*.7+q.ph)*.035)}for(const q of boats)q.m.visible=true}else for(const q of boats)q.m.visible=false;
  gond.forEach((m,i)=>{m.position.y=.05+Math.sin(t*1.3+i)*.03;m.rotation.z=Math.sin(t*.8+i)*.03})}};
};
