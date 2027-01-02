'use strict';
/* Şəhərin xüsusi binaları (Bulvardan kənar): Heydər Əliyev Mərkəzi, Alov qüllələri, Qız qalası, SOCAR, teleqüllə, stadionlar və s.
   Real konturlar: osm/binalar.js (OpenStreetMap, Overture Maps, ODbL). Bütün 3D modellər bu fayldakı kodla qurulur, kənar model faylı yoxdur.
   game.js çağırır: K = oyunun köməkçiləri, kit = bulvar.js-in qurma alətləri, B = konturlar, OS = window.OSMR, P = koordinat çevirici. */
window.BINALAR=(K,kit,B,OS,P)=>{
const {T,G,scene,time,glow,near,onLand,inPoly,cBox,cCir,RS,reserved,free2,lampP,lampH,seatTree,flat,wL,FL,cv,tex,hyp,lerp,clamp,PL,touch}=K;
const {M,night,nightM,hero,beam,cen,scl,off,walls,cap,slab,solid,axis,sign}=kit;
const TAU=Math.PI*2,LQ=touch?.6:1,seg=n=>Math.max(6,Math.round(n*LQ));
let sd=977;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
/* yerli koordinat: a = en, d = dərinlik (G.box-un r bucağı ilə eyni) */
const loc=(x,z,h)=>{const c=Math.cos(h),s=Math.sin(h);return(a,y,d)=>[x+a*c+d*s,y,z-a*s+d*c]};
const bxr=(o,W,h)=>(k,a,y,d,w,hh,e,col,q={})=>{const p=W(a,y,d);o.g(k).box(p[0],y,p[2],w,hh,e,col,{...q,r:h})};
const inP2=(L,x,z)=>{let c=false,b=L[L.length-1];for(const a of L){if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;b=a}return c};
const xz=L=>L.map(q=>[q[0],q[2]]);
/* nöqtələrdən keçən hamar əyri (Hermite) */
const curve=L=>x=>{const n=L.length;if(x<=L[0][0])return L[0][1];if(x>=L[n-1][0])return L[n-1][1];let i=0;while(L[i+1][0]<x)i++;const s=j=>j<=0||j>=n-1?(j<=0?(L[1][1]-L[0][1])/(L[1][0]-L[0][0]):(L[n-1][1]-L[n-2][1])/(L[n-1][0]-L[n-2][0])):(L[j+1][1]-L[j-1][1])/(L[j+1][0]-L[j-1][0]),h=L[i+1][0]-L[i][0],t=(x-L[i][0])/h,t2=t*t,t3=t2*t;
  return(2*t3-3*t2+1)*L[i][1]+(t3-2*t2+t)*h*s(i)+(3*t2-2*t3)*L[i+1][1]+(t3-t2)*h*s(i+1)};
/* mərkəzdən t bucağında kontura qədər məsafə */
const radial=(L,c)=>t=>{const dx=Math.cos(t),dz=Math.sin(t);let m=0;for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],ex=b[0]-a[0],ez=b[1]-a[1],den=dx*ez-dz*ex;if(Math.abs(den)<1e-9)continue;const ax=a[0]-c[0],az=a[1]-c[1],r=(ax*ez-az*ex)/den,s=(ax*dz-az*dx)/den;if(r>0&&s>=-1e-6&&s<=1+1e-6)m=Math.max(m,r)}return m};
/* mərtəbə qurşağı: divardan m qədər çıxan üfüqi zolaq */
const band=(g,L,y,h,m,col)=>{const Q=off(L,m);walls(g,Q,y,y+h,col);const c=cen(L);for(let i=0;i<L.length;i++){const j=(i+1)%L.length;for(const [Y,s] of[[y,-1],[y+h,1]])g.q([L[i][0],Y,L[i][1]],[L[j][0],Y,L[j][1]],[Q[j][0],Y,Q[j][1]],[Q[i][0],Y,Q[i][1]],col,[(L[i][0]+Q[j][0])/2,Y-s*5,(L[i][1]+Q[j][1])/2])}};
/* sivri (şərq) və ya yarımdairə tağ: W(a,y,d) müstəvisində dolu fiqur */
const arch=(o,k,W,a,y,d,w,h,col,pt=1,sd=1)=>{const g=o.g(k),sp=pt?.58:.0,hw=w/2,Y0=y+(pt?h*.58:Math.max(0,h-hw)),n=5,L=[[-hw,y],[-hw,Y0]];for(let i=1;i<=n;i++){const t=i/n;L.push(pt?[-hw*(1-Math.pow(t,1.5)),Y0+(y+h-Y0)*Math.sin(t*Math.PI/2*.92)/Math.sin(Math.PI/2*.92)]:[-hw*Math.cos(t*Math.PI/2),Y0+(y+h-Y0)*Math.sin(t*Math.PI/2)])}
  const N=L.length,R=L.slice(0,-1).reverse().map(q=>[-q[0],q[1]]),A=[...L,...R],m=(N-1),ref=W(a,y+h/2,d-sd);for(let i=0;i<m;i++){const p=A[i],q=A[i+1],p2=A[A.length-1-i],q2=A[A.length-2-i];g.q(W(a+p[0],p[1],d),W(a+q[0],q[1],d),W(a+q2[0],q2[1],d),W(a+p2[0],p2[1],d),col,ref)}};
const dome=(o,k,x,y,z,r,h,col,{ribs=0,rc=0xffffff,onion=0}={})=>{const pr=v=>onion?r*(Math.cos(v*Math.PI/2)**.8)*(1+.22*Math.sin(v*Math.PI)):r*Math.cos(v*Math.PI/2);o.srf(k,seg(24),10,(u,v)=>{const a=u*TAU,q=pr(v);return[x+Math.cos(a)*q,y+Math.sin(v*Math.PI/2)*h,z+Math.sin(a)*q]},col);
  for(let i=0;i<ribs;i++){const a=i/ribs*TAU;let p=null;for(let j=0;j<=6;j++){const v=j/6,q=pr(v)*1.012+.02,b=[x+Math.cos(a)*q,y+Math.sin(v*Math.PI/2)*h,z+Math.sin(a)*q];if(p)beam(o.g('stone'),p,b,.16,rc);p=b}}};
const crescent=(o,x,y,z,s)=>{const g=o.g('steel'),c=0xe8c04a;g.cyl(x,y,z,.09*s,1.5*s,c,{n:6});for(const q of[.35,.75])g.blob(x,y+q*s,z,.24*s,c,1);for(let i=0;i<9;i++){const a=-2.2+i/9*4.4+Math.PI/2*3,b=-2.2+(i+1)/9*4.4+Math.PI/2*3;beam(g,[x+Math.cos(a)*.55*s,y+2.1*s+Math.sin(a)*.55*s,z],[x+Math.cos(b)*.55*s,y+2.1*s+Math.sin(b)*.55*s,z],.16*s,c)}};
const lampG=(x,y,z,h=0)=>{lampP.push(x,y,z);lampH.push(h)};
const clip=(L,m=4.5)=>L.map(q=>{let [x,z]=q;const c=cen(L);for(let i=0;i<20;i++){const n=near(x,z,1);if(!n||n.e>=m)break;const dx=c[0]-x,dz=c[1]-z,l=hyp(dx,dz)||1;x+=dx/l*1.2;z+=dz/l*1.2}return[x,z]});

/* ---------- materiallar ---------- */
/* ağ panel (GRC) örtük: nazik tikişlər, hər panel azca fərqli */
const panelT=tex(cv(512,512,(g,w,h)=>{g.fillStyle='#dfe2e4';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<4;i++){const x=i*128+(j%2)*64,y=j*64,c=212+rn()*20|0;for(const X of[x,x-512]){g.fillStyle=`rgb(${c},${c+1},${c+2})`;g.fillRect(X+1.5,y+1.5,125,61)}}g.strokeStyle='#8f999f';g.lineWidth=2.5;for(let j=0;j<8;j++){g.beginPath();g.moveTo(0,j*64);g.lineTo(w,j*64);g.stroke();for(let i=0;i<4;i++){const x=i*128+(j%2)*64;g.beginPath();g.moveTo(x,j*64);g.lineTo(x,j*64+64);g.stroke()}}}));
M.panel=new T.MeshStandardMaterial({map:panelT,vertexColors:true,side:2,roughness:.36,metalness:.02,envMapIntensity:.95,emissive:0xdfe6f4,emissiveIntensity:0});M.panel.userData.k=.26;night.push(M.panel);
/* hündür şüşə vitraj: gündüz göy, gecə içəridən isti işıqlı */
{const pane=(lit)=>(g,w,h)=>{g.fillStyle=lit?'#000':'#dfe4e6';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*128+4,y=j*128+4,q=g.createLinearGradient(x,y,x+60,y+120);if(lit){q.addColorStop(0,'#c98f4e');q.addColorStop(.5,'#ffe2ac');q.addColorStop(1,'#d8a565')}else{q.addColorStop(0,'#2c4a5c');q.addColorStop(.5,'#6d98ab');q.addColorStop(1,'#34566a')}g.fillStyle=q;g.fillRect(x,y,120,120);if(!lit){g.fillStyle='#ffffff18';g.beginPath();g.moveTo(x,y+90);g.lineTo(x+80,y);g.lineTo(x+104,y);g.lineTo(x,y+118);g.fill()}}};
 M.vitraj=nightM({map:tex(cv(512,512,pane(0))),roughness:.08,metalness:.5,envMapIntensity:1.5},tex(cv(512,512,pane(1))),.8)}
/* əhəngdaşı hörgü */
{const t=tex(cv(512,512,(g,w,h)=>{g.fillStyle='#d9c79f';g.fillRect(0,0,w,h);for(let j=0;j<16;j++){let x=-(j%2)*22;while(x<w){const l=34+rn()*34,c=rn();g.fillStyle=c<.33?'#e3d2ab':c<.66?'#cfba8e':'#d6c396';g.fillRect(x+1,j*32+1,l-2,30);g.fillStyle='#00000012';for(let k=0;k<4;k++)g.fillRect(x+rn()*l,j*32+rn()*28,2+rn()*5,2);x+=l}g.fillStyle='#8d7a5650';g.fillRect(0,j*32,w,1.5)}}));M.lime=nightM({map:t,roughness:.92,metalness:0,envMapIntensity:.35},t,.24)}
/* futbol meydançası */
const pitchT=tex(cv(1024,640,(g,w,h)=>{for(let i=0;i<14;i++){g.fillStyle=i%2?'#4f9440':'#438537';g.fillRect(i*w/14,0,w/14+1,h)}g.strokeStyle='#f4f8f2';g.lineWidth=5;const m=26;g.strokeRect(m,m,w-2*m,h-2*m);g.beginPath();g.moveTo(w/2,m);g.lineTo(w/2,h-m);g.stroke();g.beginPath();g.arc(w/2,h/2,82,0,TAU);g.stroke();for(const s of[0,1]){const X=s?w-m:m,q=s?-1:1;g.strokeRect(Math.min(X,X+q*150),h/2-185,150,370);g.strokeRect(Math.min(X,X+q*50),h/2-84,50,168)}}));
M.pitch=nightM({map:pitchT,roughness:.95,metalness:0},pitchT,.4);
const SU=K.SU,wMat=SU.calm;
const paveT=tex(cv(256,256,(g,w,h)=>{g.fillStyle='#dcdbd6';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=-1;x<3;x++){const c=206+rn()*22|0;g.fillStyle=`rgb(${c},${c},${c-4})`;g.fillRect(x*128+(y%2)*64+1,y*64+1,126,62)}for(let i=0;i<500;i++){g.fillStyle=rn()<.5?'#ffffff20':'#00000012';g.fillRect(rn()*w,rn()*h,2,2)}}));
const paveM=wL(paveT,.1,0xc9c8c4),pave=(L,ord)=>{const f=new FL;for(const t of T.ShapeUtils.triangulateShape(L.map(q=>new T.Vector2(q[0],q[1])),[])){const [a,b,c]=t.map(i=>L[i]);((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0)?f.tri(a,c,b):f.tri(a,b,c)}flat(f.geo(),paveM,ord||-17.1)};
const ell=(x,z,a,b,h=0,n=40)=>{const L=[],W=loc(x,z,h);for(let i=0;i<n;i++){const t=i/n*TAU,p=W(Math.cos(t)*a,0,Math.sin(t)*b);L.push([p[0],p[2]])}return L};
const pool=(o,L)=>{const st=o.g('stone');band(st,L,0,.42,.55,0xe9e7e1);const f=new FL,c=cen(L);for(let i=0;i<L.length;i++)f.tri(c,L[(i+1)%L.length],L[i]);const m=o.mesh(SU.ring(f.geo(),c[0],c[1],Math.max(...L.map(q=>Math.hypot(q[0]-c[0],q[1]-c[1])))),wMat);m.position.y=.3;for(let i=0;i<L.length;i+=4)cCir(L[i][0],L[i][1],1)};

/* ================= HEYDƏR ƏLİYEV MƏRKƏZİ (Zaha Hadid, 2012) =================
   Real kontur (OpenStreetMap). Örtük bir hündürlük sahəsidir: cənubda əsas dalğa (muzey və foye), şimal-qərbdə iti kitabxana zirvəsi, şərqdə zalın alçaq qabarığı.
   Kontur iki düz xətlə "kəsilib" (şimal-qərb və cənub), orada örtüyün altı hündür vitrajdır; qalan kənarlarda örtük hamar yerə enir. Hündürlüklər şəkillərdən təxmin edilib. */
if(B.hac){const o=hero(530,-615,2600),L=B.hac,N=L.length,iA=20,A=L[iA],A2=L[iA+1],W0=L[1],N0=L[0];
  const seg2=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=hyp(dx,dz),t=((x-a[0])*dx+(z-a[1])*dz)/l;return[t,((x-a[0])*dz-(z-a[1])*dx)/l,l]};
  const dS=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);return[hyp(x-a[0]-dx*t,z-a[1]-dz*t),a[0]+dx*t,a[1]+dz*t]};
  /* kəsilməyən kənarlara məsafə */const eD=(x,z)=>{let d=1e9;for(let i=1;i<N;i++){if(i==iA)continue;d=Math.min(d,dS(x,z,L[i],L[(i+1)%N])[0])}return d};
  const rnd_=(d,l)=>Math.sqrt(Math.max(0,1-(1-Math.min(1,d/l))**2)),SL=seg2(A2[0],A2[1],A,A2)[0]+5,
  H=(x,z)=>{const d=eD(x,z),[s,q]=seg2(x,z,A,A2),[t,r]=seg2(x,z,W0,N0),sD=Math.abs(q),nD=Math.abs(r),u=clamp(s/SL,0,1),P=u<.60?Math.sin(Math.PI/2*u/.60)**1.75:Math.sqrt(Math.max(0,1-((u-.60)/.40)**2)),f=rnd_(d,7),k=clamp((x-505)/45,0,1),
    base=lerp(9,23,k*k*(3-2*k))*rnd_(d,24),main=43*P*Math.exp(-((sD/25)**1.55))*f,lib=51*(1+((t-47)/10)**2)**-1.05*Math.exp(-((nD/17)**1.35))*f;return[Math.cbrt(base**3+main**3+lib**3),main,lib,sD,nD]};
  const nS=(()=>{const l=hyp(A2[0]-A[0],A2[1]-A[1]);return[-(A2[1]-A[1])/l,(A2[0]-A[0])/l]})(),nN=(()=>{const l=hyp(N0[0]-W0[0],N0[1]-W0[1]);return[(N0[1]-W0[1])/l,-(N0[0]-W0[0])/l]})();
  /* dalğa irəli əyilir: kəsik kənarlara yaxın nöqtələr hündürlüyə görə çölə sürüşür */
  const V=(x,z)=>{const h=H(x,z),a=Math.max(0,1-h[3]/13)**1.5*5.5*h[1]/43,b=Math.max(0,1-h[4]/8)**1.5*2.2*h[2]/51;return[x+nS[0]*a+nN[0]*b,h[0],z+nS[1]*a+nN[1]*b]};
  {const st=touch?2.5:1.6,x0=474,z0=-666,nx=Math.ceil(113/st),nz=Math.ceil(96/st),id=new Map,P=[],U=[],I=[];
   const ins=(i,j)=>inP2(L,x0+i*st,z0+j*st);const vt=(i,j)=>{const k=i*1000+j;if(id.has(k))return id.get(k);let x=x0+i*st,z=z0+j*st;if(!ins(i,j)){let b=[1e9];for(let n=0;n<N;n++){const q=dS(x,z,L[n],L[(n+1)%N]);if(q[0]<b[0])b=q}x=b[1];z=b[2]}const p=V(x,z);id.set(k,P.length/3);P.push(...p);U.push((x+z*.35)/12,(p[1]*.9-z)/12);return id.get(k)};
   const ar=(a,b,c)=>Math.abs((P[b*3]-P[a*3])*(P[c*3+2]-P[a*3+2])-(P[b*3+2]-P[a*3+2])*(P[c*3]-P[a*3]))>1e-4;
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){if(!(ins(i,j)||ins(i+1,j)||ins(i,j+1)||ins(i+1,j+1)))continue;const a=vt(i,j),b=vt(i+1,j),c=vt(i+1,j+1),d=vt(i,j+1);if((i+j)%2){if(ar(a,c,b))I.push(a,c,b);if(ar(a,d,c))I.push(a,d,c)}else{if(ar(a,d,b))I.push(a,d,b);if(ar(b,d,c))I.push(b,d,c)}}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(P.length).fill(1),3));g.setIndex(I);g.computeVertexNormals();o.mesh(g,M.panel,true)}
  /* kəsiklər: qalın ağ dodaq, soffit və vitraj */
  const cut=(a,b,out,ins_)=>{const l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/(touch?2.4:1.5)),st=o.g('steel'),F=i=>{const t=i/n,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t),p=V(x,z),h=p[1],th=Math.min(1.9,h*.3),gx=x-out[0]*ins_*Math.min(1,h/12),gz=z-out[1]*ins_*Math.min(1,h/12);return{p,q:[p[0]-out[0]*.25,Math.max(0,h-th),p[2]-out[1]*.25],g:[gx,Math.max(0,h-th-.5),gz],b:[gx,0,gz],s:t*l}};
    const Q=[];for(let i=0;i<=n;i++)Q.push(F(i));const R=(k,A_,B_,col,uv)=>o.srf(k,n,1,(u,v)=>{const q=Q[Math.round(u*n)];return v<.5?A_(q):B_(q)},col,uv);
    R('panel',q=>q.p,q=>q.q,0xf7f8f9,(u,v)=>[u*l/12,v*.15]);R('panel',q=>q.q,q=>q.g,0xdfe3e6,(u,v)=>[u*l/12,v*.4]);R('vitraj',q=>q.g,q=>q.b,0xffffff,(u,v)=>{const q=Q[Math.round(u*n)];return[q.s/15,v<.5?q.g[1]/17:0]});
    const at=s=>{const i=Math.min(n-1,Math.floor(s/l*n)),t=s/l*n-i;return[0,1,2].map(k=>lerp(Q[i].g[k],Q[i+1].g[k],t))};
    for(let s=1.9;s<l;s+=3.8){const g=at(s);if(g[1]>2)beam(st,[g[0]+out[0]*.1,0,g[2]+out[1]*.1],[g[0]+out[0]*.1,g[1],g[2]+out[1]*.1],.2,0xeef1f3,.3)}
    for(const y of[4.3,8.6,12.9,17.2,21.5,25.8,30.1,34.4,38.7])for(let s=0;s<l-1;s+=1.9){const g=at(s),h=at(Math.min(l,s+1.9));if(g[1]>y&&h[1]>y)beam(st,[g[0]+out[0]*.08,y,g[2]+out[1]*.08],[h[0]+out[0]*.08,y,h[2]+out[1]*.08],.16,0xeef1f3,.16)}
    let p=null;for(let i=0;i<=n;i++){const q=Q[i],r=[q.g[0]+out[0]*.5,q.g[1]-.05,q.g[2]+out[1]*.5];if(q.g[1]>3){if(p)beam(o.g('lit'),p,r,.14,0xfff0cc,.14);p=r}else p=null}};
  cut(A,[L[iA+2][0],L[iA+2][1]],nS,2.4);cut(W0,N0,nN,1.3);
  /* meydan, real çəmən zolaqları, hovuzlar və prospekt boyunca kəsilmiş sərvlər (OpenStreetMap) */
  pave(B.hacp);const Q_=window.HACL||{g:[],p:[],t:[]},tri2=(f,P)=>{for(const t of T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(q[0],q[1])),[])){const [a,b,c]=t.map(i=>P[i]);((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0)?f.tri(a,c,b):f.tri(a,b,c)}};
  {const f=new FL;for(const P of Q_.g)tri2(f,P);flat(f.geo(),wL(K.tGrass,.11),-16.9)}
  for(const P of Q_.p){band(o.g('stone'),P,0,.3,.4,0xe3e2dd);const f=new FL,c=cen(P);tri2(f,P);const m=o.mesh(SU.ring(f.geo(),c[0]+8000,c[1],1e4),wMat);m.position.y=.2}
  for(const R of Q_.t)for(let i=0;i<R.length-1;i++){const a=R[i],b=R[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.round(l/5);for(let k=0;k<n;k++){const x=lerp(a[0],b[0],(k+.5)/n),z=lerp(a[1],b[1],(k+.5)/n),r=near(x,z,2);if(r&&r.e<2||K.hitB&&K.hitB(x,z,1))continue;if(hyp(x-600,z+583)<13)continue;/* lövhənin qabağı açıq qalsın */const q=.86+.2*rn();K.put('cypress',x,0,z,rn()*6.28,q,q*(.95+.15*rn()),q,null);cCir(x,z,.7)}}
  for(const [x,z,s,c,sn] of[[533,-547,1.1,0xe0457b,0],[527,-549,.9,0x3fa7dd,1],[566,-553,1,0xf2b41c,0],[478,-540,1,0x7bc043,1],[447,-560,1.1,0xf26b2a,0]]){const g=o.g('stone');/* parkdakı rəngli dovşan və ilbiz heykəlləri */
    if(sn){g.blob(x,1.9*s,z,1.25*s,c,2,.95);g.blob(x+1.1*s,1.15*s,z,.75*s,c,1,.6);g.blob(x+1.9*s,1.6*s,z,.5*s,c,1);for(const q of[-.2,.2])g.cyl(x+2.1*s,1.9*s,z+q*s,.06,.8*s,c,{n:5})}
    else{g.blob(x,1.8*s,z,1.1*s,c,2,1.15);g.blob(x+.75*s,3.1*s,z,.68*s,c,2);for(const q of[-.28,.28]){g.blob(x+.6*s,4.3*s,z+q*s,.24*s,c,1,3.4);g.blob(x+.7*s,1*s,z+q*2.3*s,.42*s,c,1)}}cCir(x,z,1.2*s)}
  {const W=loc(600,-583,-1.2),b=bxr(o,W,-1.2);b('stone',0,0,0,13.8,.35,1.7,0xbdb9b0);b('white',0,0,0,13,2.6,.8,0xf4f4f2);const p=W(0,0,.44);sign(o,'HEYDƏR ƏLİYEV MƏRKƏZİ',p[0],1.35,p[2],-1.2,12,1.3,'#3a4650');{const q=W(0,0,-.44);sign(o,'HEYDƏR ƏLİYEV MƏRKƏZİ',q[0],1.35,q[2],-1.2+Math.PI,12,1.3,'#3a4650')}cBox(600,-583,13,.8,-1.2)}
  solid(B.hac);cBox(501,-602,24,22,0);cBox(553,-609,42,26,0);o.end()}
/* Bakı Konqres Mərkəzi: Mərkəzin yanındakı ağ, qat-qat əyri bina */
if(B.kongres){const L=B.kongres,c=cen(L),o=hero(c[0],c[1],1500);pave(off(L,9));slab(o.g('stone'),off(L,2.5),0,.45,0xd9d8d3);walls(o.g('vitraj'),off(L,-1.5),.45,15,0xffffff,20);
  const r=radial(L,c);for(const [y,m,h,ph] of[[4.6,.6,1.3,0],[8.6,1.6,1.5,1.4],[12.8,3.2,2.4,2.6]])o.srf('panel',seg(72),4,(u,v)=>{const t=u*TAU,q=r(t)+m+1.1*Math.sin(t*3+ph)-1.6*Math.cos(v*TAU)*(.5),Y=y+1.3*Math.sin(t*2+ph)+(v<.5?v*2:2-v*2)*h;return[c[0]+Math.cos(t)*q*(1-(v>.5?(v-.5)*.03:0)),Y,c[1]+Math.sin(t)*q*(1-(v>.5?(v-.5)*.03:0))]},0xffffff,(u,v)=>[u*22,v]);
  o.srf('panel',seg(72),8,(u,v)=>{const t=u*TAU,q=(r(t)+2.6+1.1*Math.sin(t*3+2.6))*(1-v);return[c[0]+Math.cos(t)*q,15+1.3*Math.sin(t*2+2.6)*(1-v)+Math.sin(v*Math.PI/2)*5.5,c[1]+Math.sin(t)*q]},0xf6f7f7,(u,v)=>[u*16,v*5]);solid(off(L,1));o.end()}

/* ================= ALOV QÜLLƏLƏRİ (2012): real üç kontur, 182 / 165 / 161 m ================= */
{const fm=new T.MeshStandardMaterial({color:0x93aab6,metalness:.74,roughness:.16,side:2,envMapIntensity:1.35,vertexColors:true});
 fm.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:time,uG:glow});s.vertexShader='varying vec2 vF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvF=uv;');
  s.fragmentShader='uniform float uT,uG;varying vec2 vF;\nfloat fh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
  vec2 cel=vec2(vF.x*46.,vF.y*39.),fc0=fract(cel);float dF=length(cameraPosition-vWP)*.0022,gl=mix(step(.12,fc0.y)*step(.08,fc0.x),.86,clamp(dF,0.,1.)),pn=fh(floor(cel));
  diffuseColor.rgb*=(.5+.5*gl)*(.86+.24*pn)*(1.-.72*smoothstep(.874,.878,vF.y)*(1.-smoothstep(.893,.897,vF.y)));
  float w=sin(vF.x*25.+sin(vF.y*9.-uT*2.)*1.6)*.12+sin(vF.x*50.-uT*3.)*.05,fl=smoothstep(1.,.12,vF.y+w+.14*sin(uT*.9));
  vec3 fire=mix(vec3(.75,.04,.01),vec3(1.,.55,.08),fl*fl)*fl;
  float wy=vF.y+.02*sin(vF.x*18.-uT*2.4);vec3 flg=wy>.62?vec3(.0,.42,.8):wy>.34?vec3(.85,.02,.08):vec3(.0,.55,.2);
  vec3 wat=vec3(.05,.35,.9)*(.35+.65*smoothstep(.35,.9,fract(vF.y*2.+uT*.35+sin(vF.x*12.)*.08)));
  float ph=mod(uT,48.),a=smoothstep(24.,26.,ph)*(1.-smoothstep(36.,38.,ph)),b=smoothstep(36.,38.,ph)*(1.-smoothstep(46.,48.,ph));
  totalEmissiveRadiance+=mix(mix(fire,flg*.8,a),wat,b)*uG*1.5*gl;`).replace('void main() {','varying vec3 vWP;\nvoid main() {');
  s.vertexShader='varying vec3 vWP;\n'+s.vertexShader.replace('vF=uv;','vF=uv;vWP=(modelMatrix*vec4(transformed,1.)).xyz;')};M.alov=fm}
if(B.fl1){const pd=clip(B.flp,4),pc=cen(pd),o=hero(pc[0],pc[1],9000),big=[[B.fl1,131],[B.fl2,119],[B.fl3,116]];
  slab(o.g('stone'),off(pd,.8),0,.6,0xc9c1b2);walls(o.g('glassD'),off(pd,-1.2),.6,8,0xffffff);for(const y of[4.1,7.6])band(o.g('white'),off(pd,-1.2),y,.55,1.5,0xefebe1);cap(o.g('stone'),off(pd,-1.1),8.1,0xbfb6a4);
  for(const [L,H] of big){const c=cen(L),r=radial(L,c);let far=L[0],bd=0;for(const q of L){const d=hyp(q[0]-pc[0],q[1]-pc[1]);if(d>bd){bd=d;far=q}}const l=hyp(far[0]-c[0],far[1]-c[1])||1,dx=(far[0]-c[0])/l,dz=(far[1]-c[1])/l,tA=Math.atan2(dz,dx),RA=r(tA),
    /* şəkillər üzrə siluet: çöl tərəf demək olar düz qalxır, iç tərəf yuxarıda ona tərəf əyilir; uc küt və çəp kəsilib */
    K0=[[0,.97],[.18,1.05],[.38,1.07],[.56,1],[.72,.84],[.85,.63],[.94,.43],[1,.24]],s=v=>{let i=0;while(i<K0.length-2&&K0[i+1][0]<v)i++;const a=K0[i],b=K0[i+1],p=K0[Math.max(0,i-1)],q=K0[Math.min(K0.length-1,i+2)],t=(v-a[0])/(b[0]-a[0]),m0=(b[1]-p[1])/(b[0]-p[0])*(b[0]-a[0]),m1=(q[1]-a[1])/(q[0]-a[0])*(b[0]-a[0]);return(2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*m0+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*m1},
    of=v=>RA*(1.02-s(v))*.92-.05*RA*Math.sin(v*Math.PI),pt=(t,v,m=0)=>{const q=r(t)*s(v)+m,C=Math.cos(t-tA);return[c[0]+Math.cos(t)*q+dx*of(v),.6+v*H-(v>.8?(v-.8)/.2:0)*6*(1-C)/2*(v*v),c[1]+Math.sin(t)*q+dz*of(v)]};
    o.srf('alov',seg(56),seg(44),(u,v)=>pt(tA+u*TAU,v),0xffffff,(u,v)=>[u,v]);
    /* ucun qapağı */o.srf('alov',seg(28),2,(u,v)=>{const p=pt(tA+u*TAU,1),q=pt(0,1),w=pt(Math.PI,1),m=[0,1,2].map(i=>(q[i]+w[i])/2);return[0,1,2].map(i=>lerp(p[i],m[i],v)+(i==1?v*.6:0))},0xb9c6cc,(u,v)=>[u,.995]);
    /* şüşə pərdələrin birləşdiyi kənarlar: nazik açıq metal qabırğa */
    for(const t of[tA+Math.PI*.80,tA-Math.PI*.80]){let p=null;for(let i=0;i<=26;i++){const q=pt(t,i/26,.1);if(p)beam(o.g('white'),p,q,.35,0xcfd9de,.35);p=q}}
    solid(off(L,.6))}
  solid(pd);RS(pc[0],pc[1],52,96,0,40);o.end()}

/* köhnə boz-qəhvəyi hörgü: xırda, qeyri-bərabər daşlar, ləkələr */
{const t=tex(cv(512,512,(g,w,h)=>{g.fillStyle='#8f8672';g.fillRect(0,0,w,h);for(let j=0;j<20;j++){const y=j*25.6;let x=-(j%2)*12;while(x<w){const l=16+rn()*26,c=['#b3a78d','#a59a82','#bdb196','#9a8f78','#ada084'][rn()*5|0];g.fillStyle=c;g.fillRect(x+1,y+1.2,l-1.6,23.4);g.fillStyle=rn()<.5?'#ffffff12':'#00000016';g.fillRect(x+1,y+1+rn()*12,l-2,8);g.fillStyle='#0000001c';for(let k=0;k<4;k++)g.fillRect(x+rn()*l,y+rn()*22,1+rn()*3,1.5);x+=l}}for(let i=0;i<16;i++){const x=rn()*w,y=rn()*h,r=30+rn()*60,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,rn()<.5?'#4f483a2e':'#d9cba82a');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}}));M.qiz=nightM({map:t,roughness:.95,metalness:0,envMapIntensity:.3},t,.36);M.qiz.emissive.set(0xffcf94)}
/* ================= QIZ QALASI (XII əsr) =================
   Şəkillər və real kontur üzrə: diametri 16.5 m olan silindr, şərqə uzanan və qüllədən bir az hündür, ucu yuvarlaq dayaq; yuxarı hissə qabırğalı, aşağı hissə hamar hörgüdür;
   dayağın qabağında alçaq yuvarlaq bürc. Üstü düzdür (dişli divar yoxdur). */
{const p=PL('maiden'),x=p.x,z=p.z,o=hero(x,z,1600),g=o.g('qiz'),R0=7.4,ta=.2,H=27.5,HB=30.2,bw=2.7,bl=14,n=seg(64),C0=0xf0e6d4,C1=0xdccfb9;
  const ca=Math.cos(ta),sa=Math.sin(ta),pt=(a,y,d)=>[x+a*ca-d*sa,y,z+a*sa+d*ca];
  /* hörgü sırası: kontur L (yerli), y0..y1, m = çıxıntı */
  const ring=(L,y0,y1,m0,m1,col,ref,clo=1)=>{let U=0;for(let i=0;i<L.length-(clo?0:1);i++){const a=L[i],b=L[(i+1)%L.length],l=hyp(b[0]-a[0],b[1]-a[1]),f=(q,y,m)=>pt(q[0]+q[2]*m,y,q[1]+q[3]*m);g.q(f(a,y0,m0),f(b,y0,m0),f(b,y1,m1),f(a,y1,m1),col,ref,[U/9,y0/9,(U+l)/9,y0/9,(U+l)/9,y1/9,U/9,y1/9]);U+=l}};
  /* silindr (dayağa girən hissə də daxil) */const cy=[];for(let i=0;i<n;i++){const t=i/n*TAU;cy.push([Math.cos(t)*R0,Math.sin(t)*R0,Math.cos(t),Math.sin(t)])}
  /* dayaq: iki paralel divar, ucu yarımdairə; divarlar silindrin yanından toxunan kimi başlayır */const bt=[[1,-R0*.93,0,-1],[6,-bw-1.6,.35,-.94],[bl-bw,-bw,0,-1]];for(let i=1;i<10;i++){const t=-Math.PI/2+i/10*Math.PI;bt.push([bl-bw+Math.cos(t)*bw,Math.sin(t)*bw,Math.cos(t),Math.sin(t)])}bt.push([bl-bw,bw,0,1],[6,bw+1.6,.35,.94],[1,R0*.93,0,1]);
  const c0=pt(0,0,0),c1=pt(6,0,0),rf=(c,y)=>[c[0],y,c[2]],mix=(a,b,t)=>{const k=new T.Color(a);return k.lerp(new T.Color(b),t)};
  const tower=(L,top,yr,ref,clo,pc)=>{/* hamar hissə */let y=0;const hs=1.15;while(y<yr-.01){const y1=Math.min(yr,y+hs*4);ring(L,y,y1,.34*(1-y/yr),.34*(1-y1/yr),mix(C0,C1,rn()*.5),rf(ref,y),clo);y=y1}
    /* qabırğalı hissə: bir sıra çıxır, bir sıra batır */const k=Math.round((top-yr)/pc),s=(top-yr)/k;for(let i=0;i<k;i++){const a=yr+i*s,m=a+s*.52,b=a+s,c=mix(0xe6dbc6,0xc2b59e,rn());ring(L,a,m,.2,.24,c,rf(ref,a),clo);ring(L,m,m+.01,.24,0,0xf4ead6,rf(ref,m-4),clo);ring(L,m,b,0,0,0x8c8271,rf(ref,m),clo);ring(L,b-.01,b,0,.2,0x5d5547,rf(ref,b+4),clo)}};
  tower(cy,H,12.2,c0,1,touch?1.05:.78);tower(bt,HB,15.6,c1,0,touch?1.05:.78);
  /* üstlər */{const k=o.g('qiz');for(let i=0;i<n;i++){const a=cy[i],b=cy[(i+1)%n];k.q(pt(0,H,0),pt(a[0],H,a[1]),pt(b[0],H,b[1]),pt(0,H,0),0xcfc2ab,rf(c0,H-5))}const m=bt.length;for(let i=0;i<m/2-1;i++){const a=bt[i],b=bt[i+1],c=bt[m-2-i],d=bt[m-1-i];k.q(pt(a[0],HB,a[1]),pt(b[0],HB,b[1]),pt(c[0],HB,c[1]),pt(d[0],HB,d[1]),0xcfc2ab,rf(c1,HB-5))}
   /* dayağın arxası (qüllənin üstündə görünən kiçik divar) */k.q(pt(1,H-.5,-R0*.93),pt(1,H-.5,R0*.93),pt(1,HB,R0*.93),pt(1,HB,-R0*.93),C1,pt(5,H,0))}
  ring(cy,H,H+.55,.12,.12,0xe8dcc6,rf(c0,H));{const g2=o.g('steel');/* seyr meydançasının məhəccəri və hava göstəricisi */for(let i=0;i<20;i++){const a=i/20*TAU,b=(i+1)/20*TAU,r=R0-.7;if(Math.cos(a)>.4&&Math.cos(b)>.4)continue;beam(g2,pt(Math.cos(a)*r,H+1.6,Math.sin(a)*r),pt(Math.cos(b)*r,H+1.6,Math.sin(b)*r),.06,0x5a5f63,.06);beam(g2,pt(Math.cos(a)*r,H,Math.sin(a)*r),pt(Math.cos(a)*r,H+1.6,Math.sin(a)*r),.06,0x5a5f63,.06)}const q=pt(-1,0,0);g2.cyl(q[0],H,q[2],.05,3.4,0x4a4f52,{n:5});beam(g2,[q[0]-1,H+3,q[2]],[q[0]+1,H+3,q[2]],.06,0x4a4f52,.06)}
  /* alçaq yuvarlaq bürc və onu dayağa bağlayan divar */{const c=pt(bl+.9,0,-4.7),r=3.3,h=12.6,m=seg(28);let U=0;for(let i=0;i<m;i++){const a=i/m*TAU,b=(i+1)/m*TAU,l=TAU*r/m,f=(t,y,q)=>[c[0]+Math.cos(t)*q,y,c[2]+Math.sin(t)*q];g.q(f(a,0,r+.35),f(b,0,r+.35),f(b,h,r),f(a,h,r),0xeadfca,[c[0],0,c[2]],[U/9,0,(U+l)/9,0,(U+l)/9,h/9,U/9,h/9]);U+=l;g.q([c[0],h,c[2]],f(a,h,r),f(b,h,r),[c[0],h,c[2]],0xcfc2ab,[c[0],0,c[2]])}
   const a=pt(bl-4,0,-1.5),l=hyp(a[0]-c[0],a[2]-c[2]);g.box((a[0]+c[0])/2,0,(a[2]+c[2])/2,4.2,11.9,l,0xd8cbb4,{r:Math.atan2(a[0]-c[0],a[2]-c[2])});cCir(c[0],c[2],r+.3)}
  /* dar pəncərələr, qapı */{const sl=(t,y,w,h)=>{const W=loc(pt(Math.cos(t)*(R0+.27),0,Math.sin(t)*(R0+.27))[0],pt(Math.cos(t)*(R0+.27),0,Math.sin(t)*(R0+.27))[2],-(t+ta)+Math.PI/2);arch(o,'stone',W,0,y,.02,w,h,0x241c14,0)};for(const [t,y,w,h] of[[1.5,13.5,.9,1.9],[1.55,18.6,.35,1.5],[1.6,22.8,.35,1.5],[2.5,20.6,.35,1.4],[3.4,23.2,.35,1.4],[3.3,17,.35,1.4],[4.4,21.5,.35,1.4],[4.75,15,.4,1.5],[5.3,23.5,.35,1.4]])sl(t,y,w,h);
   const t=Math.PI-.3,q=pt(Math.cos(t)*(R0+.38),0,Math.sin(t)*(R0+.38)),W=loc(q[0],q[2],-(t+ta)+Math.PI/2);arch(o,'qiz',W,0,.3,.12,3,4.2,0xf2e8d4,0);arch(o,'stone',W,0,.3,.2,1.9,3.3,0x3b2a1b,0);const b=bxr(o,W,-(t+ta)+Math.PI/2);for(let i=0;i<3;i++)b('qiz',0,0,1+i*.5,4,.42-i*.14,.6,0xe8dcc6)}
  /* ətrafda qazıntı qalıqları: alçaq tağlı divar */for(let i=0;i<9;i++){const t=ta+1.1+i*.16,r=R0+5.2,c=[x+Math.cos(t)*r,z+Math.sin(t)*r],nr=near(c[0],c[1],1);if(nr&&nr.e<2)continue;g.box(c[0],0,c[1],.8,2.2+(i%3)*.5,.7,0xeadfca,{r:-t});g.box(c[0],2.2+(i%3)*.5,c[1],1.5,.4,.8,0xeadfca,{r:-t+Math.PI/2})}
  /* gecə aşağıdan işıq */for(const t of[0,2,4])lampG(x+Math.cos(t)*9,3,z+Math.sin(t)*9);cCir(x,z,8);for(const d of[9,12])cCir(x+ca*d,z+sa*d,2.8);o.end()}

/* ================= SOCAR QÜLLƏSİ (209 m, 40 mərtəbə) =================
   Vusalın göndərdiyi şəkil üzrə: yaşılımtıl tünd şüşə, dörd künc, nazik bel, yuxarıda pilləli genişlənən "alov", üstündə açıq metal tac.
   Kontur və yandakı qövs formalı alçaq bina OpenStreetMap-dəndir; arxa tərəflər təxminidir. */
if(B.socar){const A=axis(B.socar),o=hero(A.x,A.z,9000),H=146,a0=A.L/2,b0=A.W/2,
  s=curve([[0,1],[.25,.935],[.45,.825],[.53,.785],[.61,.81],[.7,.885],[.745,.89],[.8,.77],[.87,.53],[.93,.29],[1,.1]]),tw=curve([[0,0],[.5,.06],[.66,-.04],[.8,-.36],[1,-.5]]),bow=curve([[0,.05],[.5,.02],[.66,-.05],[.78,-.17],[1,-.1]]);
  {const im=lit=>tex(cv(512,512,(g,w,h)=>{let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;g.fillStyle=lit?'#000':'#14323a';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<16;i++){const x=i*32,y=j*64,k=r();if(lit){if(k<.34){g.fillStyle=['#ffe2a8','#fff0d0','#e6bd78'][r()*3|0];g.fillRect(x+2,y+22,28,26)}continue}g.fillStyle=['#1f4a52','#1a424b','#235059','#1c3f4c'][r()*4|0];g.fillRect(x+1,y+1,30,62);g.fillStyle=k<.25?'#1d4650':['#5d9a97','#6fa9a4','#4d8a8a','#7cb5ad'][r()*4|0];g.fillRect(x+2,y+22,28,26)}if(!lit)for(let j=0;j<8;j++){g.fillStyle='#8fb0ae';g.fillRect(0,j*64,w,2)}}));M.neft=nightM({map:im(0),roughness:.14,metalness:.55,envMapIntensity:1.25},im(1),.75)}
  /* u: 0..4 (hər tam ədəd bir künc), v: 0..1 hündürlük, m: çölə çıxıntı */
  const pt=(u,v,m=0)=>{u=(u+4)%4;const k=Math.floor(u),w=(u-k)*2-1,q=s(v),n=1+bow(v)*(1-w*w),a=(k<2?1:-1)*n,X=a0*q+m,Z=b0*q+m,P=k%2?[(k==1?-w:w)*X,a*Z]:[a*X,(k?-w:w)*Z];return loc(A.x,A.z,A.h+tw(v))(P[0],.4+v*H,P[1])};
  const V1=.7,V2=.932,NF=13,N=seg(40);o.srf('neft',N,seg(44),(u,v)=>pt(u*4,v*V1),0xffffff,(u,v)=>[u*8,v*V1*H/27.5]);
  /* yuxarı hissə: hər mərtəbə bir az irəli çıxan pillə, kənarında ağ xətt */
  for(let i=0;i<NF;i++){const a=V1+(V2-V1)*i/NF,b=V1+(V2-V1)*(i+1)/NF,e=Math.min(1,i/3);o.srf('neft',N,1,(u,v)=>v<.5?pt(u*4,a,-.35*e):pt(u*4,b,.75*e+.1),0xe4efee,(u,v)=>[u*8,(i+v)/8]);o.srf('stone',N,1,(u,v)=>pt(u*4,b,v<.5?.75*e+.1:-.35),0x39545a);
    const S=touch?20:36;for(let k=0;k<S;k++)beam(o.g('white'),pt(k/S*4,b,.8*e+.12),pt((k+1)/S*4,b,.8*e+.12),.28,0xdfe8e8,.34)}
  /* künclərdən enən iki ağ əyri xətt */
  const w2=curve([[0,.1],[.25,.14],[.5,.07],[.6,.14],[.66,.34]]),ln=(f,a,b,n,w)=>{let p=null;for(let i=0;i<=n;i++){const v=lerp(a,b,i/n),q=pt(f(v),v,.16);if(p)beam(o.g('white'),p,q,w,0xe3eaea,w);p=q}};
  for(let k=0;k<4;k++){ln(()=>k,0,V2,seg(30),.5);ln(v=>k-w2(v),0,.66,seg(22),.4)}
  /* tac: künc qabırğaları, çəp tillər, dirək */
  {const g=o.g('steel'),C=0xc9d2d3,D=0x3d4a50,cr=(k,m,L=.975)=>{let p=null;const R=[];for(let i=0;i<=7;i++){const v=lerp(V2-.004,L,i/7),q=pt(k,v,m);if(p)beam(g,p,q,.5,C,.5);R.push(q);p=q}return R},X=[cr(0,.3),cr(1,.3,.955),cr(2,.3,.95),cr(3,.3)];for(let i=1;i<7;i++)beam(g,X[0][i],X[3][i],.22,C,.22);for(let i=1;i<5;i++)beam(g,X[1][i],X[2][i],.2,C,.2);
   const y=V2*H;o.srf('stone',N,1,(u,v)=>v<.5?pt(u*4,V2):[A.x,y,A.z],0x59676b);const W=loc(A.x,A.z,A.h-.5);beam(g,W(0,y,0),W(1.2,y+6.5,.4),1.5,D,1.5);beam(g,W(1.2,y+6.5,.4),W(3,y+10,1),.9,D,.9);beam(g,W(-1.6,y,-1),W(1,y+5.5,0),.7,D,.7);beam(g,W(1.6,y,1.4),W(1.6,y+5,.4),.6,D,.6);beam(g,W(2.3,y+8.8,.8),W(4,y+8,1.3),.5,D,.5)}
  slab(o.g('stone'),off(B.socar,1.6),0,.4,0xbfc0ba);solid(off(B.socar,.6));
  /* alçaq bina: qövs, şüşə divar, boz dam; qabaq ucu çölə çıxan ağ çərçivə */
  {const Q=[[1196.2,-1148.3],[1195.1,-1142.5],[1195.2,-1137.3],[1196.1,-1132.6],[1198,-1129],[1199.7,-1125.8],[1203,-1122.5],[1207.2,-1119.9],[1204.6,-1107.4],[1208.6,-1106.5],[1208.6,-1093.7],[1205.1,-1094.9],[1200.2,-1097.9],[1195,-1102.3],[1188.6,-1110.5],[1185.9,-1115.5],[1184.7,-1119.7],[1183.7,-1125.8],[1184.1,-1131.2],[1184.6,-1136.1],[1186.8,-1141.4],[1188.5,-1144.8],[1191.6,-1148.9]],yT=z=>10+5.5*clamp((z+1149)/50,0,1),g=o.g('white');
   Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length],l=hyp(b[0]-a[0],b[1]-a[1]),ya=yT(a[1]),yb=yT(b[1]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l,f=inP2(Q,mx+nx*.4,mz+nz*.4)?1:-1,rf=[mx+nx*f*4,6,mz+nz*f*4];o.g('neft').q([a[0],.4,a[1]],[b[0],.4,b[1]],[b[0],yb,b[1]],[a[0],ya,a[1]],0xffffff,rf,[0,0,l/10,0,l/10,yb/16,0,ya/16]);const e=.7*-f;g.q([a[0]+nx*e,ya-.3,a[1]+nz*e],[b[0]+nx*e,yb-.3,b[1]+nz*e],[b[0]+nx*e,yb+1.5,b[1]+nz*e],[a[0]+nx*e,ya+1.5,a[1]+nz*e],0xc3c8c9,rf);if(l>3)beam(o.g('steel'),[a[0]+nx*e*.3,.4,a[1]+nz*e*.3],[a[0]+nx*e*.3,ya,a[1]+nz*e*.3],.35,0xaeb9bb,.35)});
   for(const t of T.ShapeUtils.triangulateShape(Q.map(q=>new T.Vector2(q[0],q[1])),[])){const [a,b,d]=t.map(i=>[Q[i][0],yT(Q[i][1])+1.2,Q[i][1]]);o.g('stone').q(a,b,d,a,0xa9afb0,[a[0],0,a[2]])}
   /* çərçivə (şərqə açıq) */const x0=1198,x1=1216.5,z0=-1107.2,z1=-1092,y0=8.2,y1=17.6,xm=(x0+x1)/2,zm=(z0+z1)/2,w=x1-x0,d=z1-z0,K0=0xd6dadb;g.box(xm,y0,zm,w,1.1,d,K0);g.box(xm,y1-1.1,zm,w,1.1,d,K0);g.box(xm,y0+1.1,z0+.55,w,y1-y0-2.2,1.1,K0);g.box(xm,y0+1.1,z1-.55,w,y1-y0-2.2,1.1,K0);
   const fq=(xa,xb,ya,yb,za,zb,col)=>o.g('neft').q([xb,ya,za],[xb,ya,zb],[xa,yb,zb],[xa,yb,za],col,[xa-9,ya,(za+zb)/2],[0,0,1.6,0,1.6,.6,0,.6]);fq(x1-2.6,x1-2.6,y0+1.1,y1-1.1,z0+1.1,z1-1.1,0xd3e6ea);fq(x1-1.6,1209.2,.4,y0,z0+1.4,z1-1.2,0xa9c6cf);for(let i=1;i<4;i++)beam(o.g('steel'),[x1-2.5,y0+1,lerp(z0,z1,i/4)],[x1-2.5,y1-1,lerp(z0,z1,i/4)],.25,0xb9c4c6,.25);
   solid(Q);cBox(1207,-1099.5,14,13,0);
   /* girişin talvarları (alçaq bina ilə qüllə arasında) */for(const [x,z,y] of[[1213,-1113.6,4.4],[1217,-1110.4,3.7],[1220.6,-1107.4,3]]){o.g('white').box(x,y,z,7.5,.5,4.2,0xe2e5e4,{r:.6});for(const q of[-2.6,2.6])o.g('steel').cyl(x+q*Math.cos(.6),0,z-q*Math.sin(.6),.14,y,0x9aa4a7,{n:6})}}
  /* meydan: açıq daş döşəmə və qırmızımtıl gəzinti yolu */
  pave(ell(1215,-1121,29,27),-15.9);{const f=new FL,W=(t,r)=>[1215+Math.cos(t)*r,-1121+Math.sin(t)*r*.93],n=40;for(let i=0;i<n;i++){const a=-.9+i/n*3.1,b=-.9+(i+1)/n*3.1,p=W(a,23),q=W(b,23),r=W(b,25.6),e=W(a,25.6);f.tri(p,r,q);f.tri(p,e,r)}flat(f.geo(),wL(paveT,.1,0xc98f80),-15.85)}
  sign(o,window.APP?'NEFT':'SOCAR',1207,11.6,-1091.85,0,9,2.1,'#ffffff','#1b63ac');
  lampG(1222,3,-1112);lampG(1200,3,-1086);RS(A.x,A.z,46,42,A.h,26);o.end()}

/* ================= TELEQÜLLƏ (310 m) ================= */
{const p=PL('tv'),x=p.x,z=p.z,o=hero(x,z,9000),g=o.g('white'),r=curve([[0,9.5],[10,6.4],[26,4.6],[70,3.4],[118,2.5]]);if(onLand(x,z)){
  o.srf('white',seg(28),24,(u,v)=>{const a=u*TAU,y=v*122,q=r(y)*(1+.06*Math.cos(a*6)*(1-v));return[x+Math.cos(a)*q,y,z+Math.sin(a)*q]},0xe2dfd8);for(let k=0;k<6;k++){const a=k/6*TAU;beam(g,[x+Math.cos(a)*13,0,z+Math.sin(a)*13],[x+Math.cos(a)*4.6,25,z+Math.sin(a)*4.6],2.1,0xd6d2c9,.9)}
  o.g('stone').cyl(x,0,z,15,1.2,0xc9c1b2,{n:28});o.g('glassD').cyl(x,1.2,z,11,5,0xffffff,{n:20});g.cyl(x,6.2,z,12,.7,0xf1efe9,{n:24});
  /* fırlanan restoranlı "göz" və xidmət eyvanları */g.cyl(x,112,z,3,5.5,0xd5dadd,{n:28,r2:9.6});o.g('glassB').cyl(x,117.5,z,9.6,4,0xffffff,{n:28,r2:10.2});g.cyl(x,121.5,z,10.7,.8,0xf4f5f5,{n:28});o.g('glassD').cyl(x,122.3,z,8.4,3,0xffffff,{n:28});g.cyl(x,125.3,z,8.9,3.4,0xe6eaec,{n:28,r2:3.2});for(const y of[133,141]){g.cyl(x,y,z,5,.5,0xdfe3e5,{n:18});for(let i=0;i<6;i++){const a=i/6*TAU;o.g('stone').cyl(x+Math.cos(a)*4,y+.5,z+Math.sin(a)*4,.8,1.6,0xf0f0ee,{n:8})}}
  g.cyl(x,128,z,2.6,18,0xd9d6cf,{n:12,r2:2.1});
  /* qırmızı-ağ şəbəkə antenna */for(let i=0;i<14;i++){const y0=146+i*5.4,y1=y0+5.4,w0=1.9-i*.12,w1=1.9-(i+1)*.12,c=(i>>1)%2?0xf3f3f1:0xd0332a,s=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let k=0;k<4;k++){const a=s[k],b=s[(k+1)%4];beam(o.g('steel'),[x+a[0]*w0,y0,z+a[1]*w0],[x+a[0]*w1,y1,z+a[1]*w1],.42,c);beam(o.g('steel'),[x+a[0]*w0,y0,z+a[1]*w0],[x+b[0]*w1,y1,z+b[1]*w1],.24,c)}}o.g('steel').cyl(x,221,z,.3,10,0xd0332a,{n:6,r2:.05});
  for(const y of[60,90,111,122.2])for(let i=0;i<18;i++){const a=i/18*TAU,b=(i+1)/18*TAU,q=y>120?10.8:r(Math.min(y,118))*1.04+.15;beam(o.g('lit'),[x+Math.cos(a)*q,y,z+Math.sin(a)*q],[x+Math.cos(b)*q,y,z+Math.sin(b)*q],.34,y>100?0xff5a4a:0x7fc4ff)}cCir(x,z,13)}o.end()}

/* ================= PORT BAKU: iki əyri şüşə qüllə, ticarət pasajı, yaşayış korpusları ================= */
{const tw=(L0,H,nm)=>{const L=clip(L0,4),c=cen(L),o=hero(c[0],c[1],2600),n=touch?8:12;slab(o.g('stone'),off(L,2.6),0,.45,0xcfc9bd);
   /* künclər yumşaldılır (Chaikin) */let S=L;for(let k=0;k<2;k++)S=S.flatMap((a,i)=>{const b=S[(i+1)%S.length];return[[lerp(a[0],b[0],.25),lerp(a[1],b[1],.25)],[lerp(a[0],b[0],.75),lerp(a[1],b[1],.75)]]});
   walls(o.g('glassD'),off(S,.8),.45,7,0xffffff);slab(o.g('white'),off(S,2),7,.7,0xf1efe9);walls(o.g('glassB'),S,7.7,H,0xffffff);for(let y=11.2;y<H-2;y+=touch?7:3.5)band(o.g('white'),S,y,.42,.55,0xe9eef0);
   for(let i=0;i<S.length;i+=4)beam(o.g('steel'),[S[i][0],7.7,S[i][1]],[S[i][0],H,S[i][1]],.34,0xdfe6ea);
   /* maili tac */const A=axis(L);const h=q=>H+3+7*((q[0]-A.x)*A.ux+(q[1]-A.z)*A.uz)/A.L;for(let i=0;i<S.length;i++){const a=S[i],b=S[(i+1)%S.length];o.g('glassW').q([a[0],H,a[1]],[b[0],H,b[1]],[b[0],h(b),b[1]],[a[0],h(a),a[1]],0xffffff,[c[0],H,c[1]],[i*.3,0,i*.3+.3,0,i*.3+.3,.3,i*.3,.3]);beam(o.g('white'),[a[0],h(a),a[1]],[b[0],h(b),b[1]],.7,0xf4f6f7)}
   slab(o.g('stone'),scl(S,.7),H,2.4,0x9aa3a8);sign(o,nm,...(()=>{const n=near(c[0],c[1],3),l=hyp(n.x-c[0],n.z-c[1])||1,nx=(n.x-c[0])/l,nz=(n.z-c[1])/l,q=radial(S,c)(Math.atan2(nz,nx));return[c[0]+nx*(q+2.4),9.2,c[1]+nz*(q+2.4),Math.atan2(nx,nz)]})(),12,2.1,'#ffffff');solid(off(L,1.2));o.end()};
 if(B.pbt1){{const L=clip(B.pbmall,4),c=cen(L),o=hero(c[0],c[1],1200);slab(o.g('stone'),off(L,1.6),0,.4,0xcfc6b4);walls(o.g('vitraj'),L,.4,13,0xffffff,18);for(const y of[4.6,8.9])band(o.g('white'),L,y,.7,.7,0xf1ede4);slab(o.g('white'),off(L,1.3),13,.9,0xf4f1ea,0xb9b4a9);const A=axis(L);o.srf('vitraj',10,6,(u,v)=>A.at((u-.5)*A.L*.6,13.9+Math.sin(v*Math.PI)*3.4,(v-.5)*11),0xffffff,(u,v)=>[u*4,v]);solid(off(L,.8));o.end()}
  tw(B.pbt1,78,'PORT BAKU');tw(B.pbt2,92,'PORT BAKU');
  const L=clip(B.pbres,4),A=axis(L),c=cen(L),o=hero(c[0],c[1],1400);slab(o.g('stone'),off(L,1.4),0,.4,0xcfc6b4);walls(o.g('glassD'),L,.4,8,0xffffff);slab(o.g('white'),off(L,1),8,.7,0xefe9dc,0x8d9a6e);
  const nB=5,st=A.L/nB;for(let i=0;i<nB;i++){const a=(i-(nB-1)/2)*st,Q=xz([A.at(a-st*.33,0,-A.W*.4),A.at(a+st*.33,0,-A.W*.4),A.at(a+st*.33,0,A.W*.38),A.at(a-st*.33,0,A.W*.38)]).map(q=>{const P_=L.map(p=>({x:p[0],z:p[1]}));let [x,z]=q;for(let k=0;k<24&&!inPoly(P_,x,z);k++){x=lerp(x,c[0],.05);z=lerp(z,c[1],.05)}return[x,z]}),h=44+(i%2)*5;walls(o.g('glassW'),Q,8.7,h,0xffffff);for(let y=12;y<h;y+=touch?7:3.6)band(o.g('stone'),Q,y,.5,.5,0xd8bf98);slab(o.g('stone'),off(Q,.7),h,1,0xe9dcc2,0xa59b8a)}solid(off(L,.8));o.end()}}

/* ================= DƏMİR YOLU VAĞZALI (Sabunçu vağzalı, 1926): şərq üslubu, iki qüllə ================= */
if(B.vagzal){const A=axis(B.vagzal),o=hero(A.x,A.z,1400),L=A.L-3,D=A.W-4;let sd_=1;{const n=near(A.x,A.z,4);if(n&&((n.x-A.x)*-A.uz+(n.z-A.z)*A.ux)<0)sd_=-1}
  const h=A.h+(sd_<0?Math.PI:0),W=loc(A.x,A.z,h),b=bxr(o,W,h),s1=0xf0dfb8,s2=0xfaf0d6,s3=0xd8bf8c;
  b('stone',0,0,0,L+5,.6,D+5,0xbfb49e);b('lime',0,.6,0,L,11.4,D,s1,{t:8});b('stone',0,12,0,L+1,.7,D+1,s2);for(let a=-L/2+.5;a<=L/2;a+=1.5)for(const e of[-1,1]){b('stone',a,12.7,e*(D/2+.2),.9,1.1,.45,s2);b('stone',a,13.8,e*(D/2+.2),.45,.5,.45,s2)}
  for(const e of[-1,1]){const F=(a,y,d)=>W(a*e,y,e*(D/2+d));for(let a=-L/2+3.2;a<L/2-2;a+=4.3){if(Math.abs(a)<7.4||Math.abs(Math.abs(a)-L*.36)<4.2)continue;arch(o,'stone',F,a,1.2,.12,3.1,6.6,s2);arch(o,'glassD',F,a,1.4,.2,2.4,5.8,0xffffff);b('stone',a*e,8.4,e*(D/2+.1),3,.3,.4,s3);for(const q of[-.75,.75]){arch(o,'stone',F,a+q,9,.14,1.1,2.3,s2);arch(o,'stone',F,a+q,9.1,.2,.75,2,0x33404a)}}}
  /* baş portal (eyvan) */b('lime',0,.6,D/2+.8,13,16.4,2.6,s2,{t:8});b('stone',0,17,D/2+.8,13.8,.8,3.2,s3);for(let a=-6;a<=6;a+=1.5)b('stone',a,17.8,D/2+2.1,.9,1.2,.5,s2);arch(o,'stone',W,0,.8,D/2+2.16,9.6,14.6,s3);arch(o,'glassD',W,0,.9,D/2+2.24,8.2,13.2,0xffffff);for(const a of[-2.7,0,2.7])b('stone',a,.9,D/2+2.3,.28,9,.2,s2);b('stone',0,5.6,D/2+2.3,8,.35,.25,s2);
  /* iki qüllə: səkkizguşə bel, stalaktit karniz, qabırğalı günbəz */
  for(const q of[-1,1]){const a=q*L*.36,p=W(a,0,D/2-1.6);b('lime',a,.6,D/2-1.6,7.2,17.4,7.2,s2,{t:8});arch(o,'stone',W,a,1.4,D/2+2.08,4,8.4,s3);arch(o,'glassD',W,a,1.5,D/2+2.16,3.1,7.4,0xffffff);arch(o,'stone',W,a,11,D/2+2.08,3,5.4,s3);arch(o,'stone',W,a,11.1,D/2+2.16,2.3,4.8,0x33404a);b('stone',a,18,D/2-1.6,8.2,.8,8.2,s3);
    const g=o.g('lime'),f=o.g('stone');g.cyl(p[0],18.8,p[2],3.2,8.4,s1,{n:8});for(let i=0;i<8;i++){const t=(i+.5)/8*TAU,w=loc(p[0]+Math.cos(t)*3,p[2]+Math.sin(t)*3,-t+Math.PI/2);arch(o,'stone',w,0,20,.08,1.7,5.6,s2);arch(o,'glassD',w,0,20.2,.16,1.2,4.9,0xffffff)}f.cyl(p[0],27.2,p[2],3.3,.8,s3,{n:16,r2:4.1});f.cyl(p[0],28,p[2],4.1,.5,s2,{n:16});dome(o,'stone',p[0],28.5,p[2],3.1,4.6,0x4f8f8a,{ribs:12,rc:0xd9c08a,onion:1});crescent(o,p[0],33,p[2],.7)}
  dome(o,'stone',...W(0,17.8,-2),4.4,4.4,0x4f8f8a,{ribs:14,rc:0xd9c08a});b('stone',0,12.7,-2,9.6,5.1,9.6,s1);
  {const p=W(0,0,D/2+2.5);sign(o,'BAKI DƏMİRYOL VAĞZALI',p[0],15.9,p[2],h,11.4,1.05,'#7a3b1e')}
  /* arxada perron: şüşə çardaq */if(B.vagzal2){const Q=clip(B.vagzal2,4);slab(o.g('stone'),Q,0,.5,0xb9b2a5);walls(o.g('vitraj'),off(Q,-1),.5,7,0xffffff,18);slab(o.g('white'),off(Q,.6),7,.6,0xe9ecee);solid(Q)}
  for(const a of[-20,-8,8,20]){const p=W(a,0,D/2+5);lampG(p[0],3,p[2])}solid(xz([W(-L/2-1,0,-D/2-1),W(L/2+1,0,-D/2-1),W(L/2+1,0,D/2+2.4),W(-L/2-1,0,D/2+2.4)]));o.end()}

/* ================= GƏNCLİK MALL ================= */
if(B.gmall){const L=clip(B.gmall,5),c=cen(L),o=hero(c[0],c[1],1500),H=25;slab(o.g('stone'),off(L,2),0,.4,0xcfc9bd);walls(o.g('vitraj'),L,.4,8,0xffffff,18);band(o.g('white'),L,8,1.2,1.8,0xf4f5f5);
  /* yuxarı mərtəbələr: ağ perforasiyalı panellər arasında rəngli şaquli lamellər */walls(o.g('panel'),off(L,.7),9.2,H,0xffffff,12);const cs=[0xe2574c,0xf2a33a,0x3aa6a0,0x4f7fc0,0xe9e6df];const Q=off(L,1.1);for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],l=hyp(b[0]-a[0],b[1]-a[1]);if(l<6)continue;const n=Math.floor(l/2.6),r=-Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=1;k<n;k++){const q=(k*7+i*3)%11;if(q>6)continue;const y=9.8+(q%3)*4.2,hh=5+(q%4)*2.4;o.g('stone').box(lerp(a[0],b[0],k/n),y,lerp(a[1],b[1],k/n),.5,Math.min(hh,H-y-.4),.8,cs[(k+q)%5],{r})}}
  band(o.g('white'),off(L,.7),H,1.1,.8,0xe9ecee);cap(o.g('stone'),off(L,.7),H+.6,0xaeb2b2);
  {const A=axis(L);o.srf('vitraj',14,10,(u,v)=>{const t=v*Math.PI;return A.at((u-.5)*A.L*.55,H+.5+Math.sin(t)*6,Math.cos(t)*A.W*.17)},0xffffff,(u,v)=>[u*4,v*2]);for(let i=0;i<=10;i++){let p=null;for(let k=0;k<=8;k++){const t=k/8*Math.PI,q=A.at((i/10-.5)*A.L*.55,H+.6+Math.sin(t)*6,Math.cos(t)*A.W*.17);if(p)beam(o.g('steel'),p,q,.28,0xeef1f3);p=q}}}
  /* yola baxan giriş: dəyirmi şüşə baraban və yazı */{let bi=0,bd=1e9;for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],l=hyp(b[0]-a[0],b[1]-a[1]),n=near((a[0]+b[0])/2,(a[1]+b[1])/2,3);if(l>28&&n&&n.e<bd){bd=n.e;bi=i}}const a=L[bi],b=L[(bi+1)%L.length],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,l=hyp(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l;if((mx-c[0])*nx+(mz-c[1])*nz<0){nx=-nx;nz=-nz}const h=Math.atan2(nx,nz);
    o.srf('vitraj',28,1,(u,v)=>{const t=u*TAU;return[mx-nx*4+Math.cos(t)*7.4,.4+v*(H+2),mz-nz*4+Math.sin(t)*7.4]},0xffffff,(u,v)=>[u*5,v*3]);for(const y of[8.4,14,19.6,H+2.2])o.g('white').cyl(mx-nx*4,y,mz-nz*4,7.8,.7,0xf6f7f7,{n:28});sign(o,'GƏNCLİK MALL',mx+nx*4.3,11.4,mz+nz*4.3,h,17,2.7,'#ffffff','#c8262b');for(const s of[-9,9])lampG(mx+nx*3+Math.cos(h)*s,4,mz+nz*3-Math.sin(h)*s)}
  solid(off(L,1.2));o.end()}

/* ================= STADİONLAR ================= */
const bowl=(o,c,r,k,H,cols,n)=>{/* tribunalar: üç yarus, sektorlar arası pilləkən */const g=o.g('stone');for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+.88)/n*TAU,e=(i+1)/n*TAU;for(const [q0,y0,q1,y1,ci] of[[k,.9,k+(1-k)*.42,H*.36,0],[k+(1-k)*.45,H*.44,k+(1-k)*.93,H*.94,1]]){const p=(t,q,y)=>[c[0]+Math.cos(t)*r(t)*q,y,c[1]+Math.sin(t)*r(t)*q],ref=[c[0],-60,c[1]],m=touch?2:5;
    for(let j=0;j<m;j++){const f=j/m,f1=(j+1)/m,Q0=lerp(q0,q1,f),Q1=lerp(q0,q1,f1),Y0=lerp(y0,y1,f),Y1=lerp(y0,y1,f1),col=cols[(Math.floor(i/4)+ci*2+(j>m*.6?1:0))%cols.length];g.q(p(a,Q0,Y0),p(b,Q0,Y0),p(b,Q1,Y1),p(a,Q1,Y1),col,ref)}g.q(p(b,q0,y0),p(e,q0,y0),p(e,q1,y1),p(b,q1,y1),0xcfcfca,ref);g.q(p(a,q0,0),p(e,q0,0),p(e,q0,y0),p(a,q0,y0),0xe9e9e4,[c[0]+Math.cos(a)*999,0,c[1]+Math.sin(a)*999])}}};
const field=(o,c,h,L,D,track)=>{const W=loc(c[0],c[1],h),g=o.g('pitch'),q=(a,d,y)=>W(a,y,d);if(track){const f=o.g('stone'),E=(t,m)=>{const n=8,ca=Math.cos(t),sa=Math.sin(t);return W(Math.sign(ca)*Math.pow(Math.abs(ca),.7)*(L/2+m),.18,Math.sign(sa)*Math.pow(Math.abs(sa),.7)*(D/2+m))};for(let i=0;i<48;i++){const a=i/48*TAU,b=(i+1)/48*TAU;f.q(E(a,1),E(b,1),E(b,8),E(a,8),0xb5523a,[c[0],-9,c[1]])}}
  g.q(q(-L/2,-D/2,.22),q(L/2,-D/2,.22),q(L/2,D/2,.22),q(-L/2,D/2,.22),0xffffff,[c[0],-5,c[1]],[0,0,1,0,1,1,0,1]);for(const s of[-1,1]){for(const d of[-1.8,1.8])beam(o.g('white'),W(s*L/2*.95,.2,d),W(s*L/2*.95,1.6,d),.14,0xffffff);beam(o.g('white'),W(s*L/2*.95,1.6,-1.8),W(s*L/2*.95,1.6,1.8),.14,0xffffff)}};
const mast=(o,x,z,c,H)=>{const l=hyp(c[0]-x,c[1]-z)||1,dx=(c[0]-x)/l,dz=(c[1]-z)/l,h=Math.atan2(dx,dz);beam(o.g('steel'),[x,0,z],[x+dx*3,H,z+dz*3],1.1,0xd5dadd,.7);o.g('steel').box(x+dx*3.2,H-2,z+dz*3.2,7.5,4.6,.5,0x59636a,{r:h});for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)o.g('lit').box(x+dx*3.5+Math.cos(h)*i*1.4,H-1.7+j*1.45,z+dz*3.5-Math.sin(h)*i*1.4,1.05,1.05,.2,0xfdfbf0,{r:h});cCir(x,z,1)};
/* Tofiq Bəhramov adına Respublika stadionu (1951): daş arkadalı fasad, ağ yarımçardaq */
if(B.stad1){const L=B.stad1,c=[-112,-692],r=radial(L,c),o=hero(c[0],c[1],2000),A=axis(L.filter(q=>q[1]>-742)),n=seg(56),H=14,g=o.g('lime'),pt=(t,q,y)=>[c[0]+Math.cos(t)*r(t)*q,y,c[1]+Math.sin(t)*r(t)*q];slab(o.g('stone'),off(L,3),0,.35,0xcfc6b4);
  for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,p=pt(a,1,0),q=pt(b,1,0),l=hyp(q[0]-p[0],q[2]-p[2]);g.q(pt(a,1,.3),pt(b,1,.3),pt(b,1,H),pt(a,1,H),0xf6ead0,[c[0],6,c[1]],[0,0,l/8,0,l/8,H/8,0,H/8]);g.q(pt(a,1,H),pt(b,1,H),pt(b,.93,H),pt(a,.93,H),0xe9dcc2,[c[0],0,c[1]]);
    const nx=(q[2]-p[2])/l,nz=-(q[0]-p[0])/l,sg=(p[0]-c[0])*nx+(p[2]-c[1])*nz>0?1:-1,h=Math.atan2(nx*sg,nz*sg),W=loc((p[0]+q[0])/2,(p[2]+q[2])/2,h),w=Math.min(l*.62,4.2);arch(o,'stone',W,0,.6,.12,w*1.2,7.6,0xfbf3df,0);arch(o,'glassD',W,0,.6,.2,w,6.9,0xffffff,0);o.g('glassD').box(...W(0,9.6,.05),w*.8,2.1,.25,0xffffff,{r:h,t:25.6});o.g('stone').box(p[0]+nx*sg*.25,.3,p[2]+nz*sg*.25,1,H-.6,.9,0xfbf3df,{r:h});o.g('stone').box((p[0]+q[0])/2+nx*sg*.4,H-.7,(p[2]+q[2])/2+nz*sg*.4,l+.6,.9,1.2,0xfff8e8,{r:h});o.g('stone').box((p[0]+q[0])/2+nx*sg*.2,8.6,(p[2]+q[2])/2+nz*sg*.2,l+.3,.4,.8,0xe2d2ab,{r:h})}
  bowl(o,c,t=>Math.min(r(t),62),.60,H*.92,[0x2d6fb5,0x3f86cc,0xdfe5e8],seg(44));field(o,c,A.h,56,35,1);
  /* çardaq: uzun iki tərəfdə */for(const s of[0,1]){const t0=Math.atan2(A.ux,-A.uz)+s*Math.PI;o.srf('panel',seg(28),3,(u,v)=>{const t=t0+(u-.5)*1.9,q=lerp(1.02,.72,v);return[c[0]+Math.cos(t)*Math.min(r(t),64)*q,H+7-v*1.2+Math.sin(v*Math.PI)*1.2,c[1]+Math.sin(t)*Math.min(r(t),64)*q]},0xffffff,(u,v)=>[u*8,v*2]);for(let i=0;i<=10;i++){const t=t0+(i/10-.5)*1.9,R=Math.min(r(t),64),p=(q,y)=>[c[0]+Math.cos(t)*R*q,y,c[1]+Math.sin(t)*R*q];beam(o.g('steel'),p(.97,H-1),p(1,H+7),.4,0xe9edef);beam(o.g('steel'),p(.95,H),p(.74,H+5.9),.22,0xe9edef)}}
  for(const t of[.75,2.4,3.9,5.5]){const q=r(t)+4;mast(o,c[0]+Math.cos(t)*q,c[1]+Math.sin(t)*q,c,36)}
  solid(off(L,1.4));RS(c[0],c[1],130,112,0,62);o.end()}
/* Bakı Olimpiya Stadionu (2015): dairəvi, işıqlanan mavi-ağ üçbucaq panellər */
if(B.stad2){const L=B.stad2,c=[2736,-2495],R=74.5,r=()=>R,o=hero(c[0],c[1],3600),n=seg(72),H=37,pt=(i,q,y)=>{const a=i/n*TAU;return[c[0]+Math.cos(a)*R*q,y,c[1]+Math.sin(a)*R*q]},ref=[c[0],15,c[1]],cs=[0xf3f7fa,0x9fd0ea,0x4fa3d8,0xdcecf5,0x2f7fc0,0xc4e2f2];pave(ell(c[0],c[1],R+20,R+20,0,56));slab(o.g('stone'),ell(c[0],c[1],R+5,R+5,0,48),0,.5,0xd3cfc6);
  walls(o.g('vitraj'),ell(c[0],c[1],R*.95,R*.95,0,48),.5,8,0xffffff,18);for(let i=0;i<n;i+=2)beam(o.g('white'),pt(i,1.03,.5),pt(i,1,8.5),.8,0xf1f3f4);
  const rows=[[8,1.0],[15.5,1.03],[23,1.045],[30.5,1.035],[H,1.0]];for(let j=0;j<4;j++)for(let i=0;i<n;i++){const [y0,q0]=rows[j],[y1,q1]=rows[j+1],o0=j%2*.5,A=pt(i+o0,q0,y0),C=pt(i+1+o0,q0,y0),D=pt(i+.5+o0,q1,y1),E=pt(i+1.5+o0,q1,y1),w=(a)=>Math.floor((.5+.5*Math.sin(a*.37+j*1.3)+rn()*.6)*3.4)%6,g=(i+j)%4==0?o.g('lit'):o.g('stone');g.q(A,C,D,D,cs[w(i)],ref);g.q(C,E,D,D,cs[w(i+7)],ref);if(!touch){beam(o.g('white'),A,D,.24,0xffffff);beam(o.g('white'),C,D,.24,0xffffff)}}
  o.srf('panel',n,4,(u,v)=>{const a=u*TAU,q=lerp(1.0,.68,v);return[c[0]+Math.cos(a)*R*q,H-v*2.5+Math.sin(v*Math.PI)*2.2,c[1]+Math.sin(a)*R*q]},0xffffff,(u,v)=>[u*26,v*3]);for(let i=0;i<n;i+=2){beam(o.g('steel'),pt(i,1,H+.4),pt(i,.68,H-2),.4,0xeef1f3);beam(o.g('steel'),pt(i,.97,H-6),pt(i,.78,H-1.6),.3,0xdfe4e7)}for(let i=0;i<n;i++)beam(o.g('lit'),pt(i,.69,H-2.9),pt(i+1,.69,H-2.9),.4,0xfdfbf0);
  bowl(o,c,()=>R,.62,H*.84,[0x1f6fc0,0x2f82cf,0x3a93dc,0x1f6fc0,0xc23a3f,0x35a058],seg(56));field(o,c,1.4,58,37,1);solid(ell(c[0],c[1],R+2,R+2,0,28));for(let i=0;i<8;i++){const a=i/8*TAU;lampG(c[0]+Math.cos(a)*(R+9),4,c[1]+Math.sin(a)*(R+9))}RS(c[0],c[1],170,170,0,R+10);o.end()}

/* ================= MİLLİ ELMLƏR AKADEMİYASI ================= */
if(B.acad){const L=B.acad,A=axis(L),c=cen(L),o=hero(A.x,A.z,1500),H=20,s1=0xf0dcae,s2=0xfbeecd;let f=1;{const n=near(A.x,A.z,4);if(n&&((n.x-A.x)*-A.uz+(n.z-A.z)*A.ux)<0)f=-1}const h=A.h+(f<0?Math.PI:0),W=loc(A.x,A.z,h),b=bxr(o,W,h);
  slab(o.g('stone'),off(L,2),0,.8,0xbfb49e);walls(o.g('bvgov'),L,.8,H,0xffffff,25.6);band(o.g('stone'),L,6.6,.5,.5,s2);slab(o.g('stone'),off(L,1.1),H,1.1,s2,0x8a5646);
  const Q=off(L,.45);for(let i=0;i<Q.length;i++){const a=Q[i],e=Q[(i+1)%Q.length],l=hyp(e[0]-a[0],e[1]-a[1]),n=Math.max(1,Math.round(l/3.6)),r=-Math.atan2(e[1]-a[1],e[0]-a[0]);for(let k=0;k<=n;k++)o.g('stone').box(lerp(a[0],e[0],k/n),.8,lerp(a[1],e[1],k/n),.7,H-1,.6,s2,{r})}
  /* mərkəzi portal, tağlar və qüllə */const D=A.W*.18;b('lime',0,.8,D,17,H+4.4,8,s2,{t:8});b('stone',0,H+5.2,D,18,.9,9,0xe2cd9c);for(const a of[-5.4,0,5.4]){arch(o,'stone',W,a,1.2,D+4.06,4.6,14.6,0xe2cd9c);arch(o,'glassD',W,a,1.3,D+4.14,3.6,13.4,0xffffff)}for(let a=-8;a<=8;a+=2)b('stone',a,H+6.1,D+4.1,1.1,1.4,.5,s2);for(let i=0;i<5;i++)b('stone',0,0,D+5+i*.7,18-i*.2,.8-i*.16,.8,0xcfc6b4);
  const p=W(0,0,D-1),g=o.g('lime');g.box(p[0],H+6.1,p[2],9,5,9,s1,{r:h});g.cyl(p[0],H+11.1,p[2],3.9,8,s2,{n:8});for(let i=0;i<8;i++){const t=(i+.5)/8*TAU+0,w=loc(p[0]+Math.cos(t)*3.62,p[2]+Math.sin(t)*3.62,-t+Math.PI/2);arch(o,'glassD',w,0,H+12.3,.1,1.7,5.6,0xffffff)}o.g('stone').cyl(p[0],H+19.1,p[2],4.1,.8,0xe2cd9c,{n:16,r2:4.6});dome(o,'stone',p[0],H+19.9,p[2],3.7,5,0x3f8c93,{ribs:12,rc:0xe9d49a});o.g('steel').cyl(p[0],H+24.8,p[2],.22,4.5,0xe8c04a,{n:6,r2:.04});
  {const q=W(0,0,D+4.5);sign(o,'ELMLƏR AKADEMİYASI',q[0],H+3.6,q[2],h,15,1.4,'#6b4426')}solid(off(L,1.2));o.end()}

/* ================= BEYNƏLXALQ AVTOVAĞZAL ================= */
{const p=PL('bus'),x=p.x,z=p.z,n=near(x,z,6);let h=.5;if(n){const a=Math.atan2(n.x-x,n.z-z);h=a}const o=hero(x,z,1800),W=loc(x,z,h),b=bxr(o,W,h);b('stone',0,0,0,62,.4,34,0xc4beb2);
  const wall=(k,a0,a1,d0,d1,y0,y1,t)=>walls(o.g(k),xz([W(a0,0,d0),W(a1,0,d0),W(a1,0,d1),W(a0,0,d1)]),y0,y1,0xffffff,t||18);
  wall('vitraj',-27,27,-9,10,.4,14);for(const y of[4.6,9.2])b('white',0,y,.5,55.4,.6,20.4,0xf1f3f4);
  /* dalğavari dam */o.srf('panel',seg(40),3,(u,v)=>W((u-.5)*62,15.2+2.6*Math.sin(u*Math.PI*3+.4)+v*1.6,lerp(-11,14.5,v)),0xffffff,(u,v)=>[u*12,v*5]);o.srf('panel',seg(40),1,(u,v)=>W((u-.5)*62,15.2+2.6*Math.sin(u*Math.PI*3+.4)+1.6-v*.9,14.5),0xe9edef);for(let i=0;i<=8;i++){const a=(i/8-.5)*52,y=16.6+2.6*Math.sin((a/62+.5)*Math.PI*3+.4);beam(o.g('white'),W(a,.4,13),W(a,y,13),.6,0xf4f6f7,.45)}
  /* mehmanxana korpusu */wall('glassB',-9,9,-11,3,16,52,25.6);for(let y=19.4;y<52;y+=touch?7:3.6)b('white',0,y,-4,18.8,.45,14.8,0xeaf0f3);b('white',0,52,-4,19.6,1.1,15.6,0xf4f6f7);b('glassD',0,53.1,-4,11,3,8,0xffffff,{t:25.6});for(const a of[-9.2,9.2])b('white',a,16,-4,.9,37,14.9,0xf4f6f7);
  {const q=W(0,0,10.6);sign(o,'BAKI BEYNƏLXALQ AVTOVAĞZAL',q[0],11.6,q[2],h,30,2.2,'#ffffff','#1b4f8f')}for(const a of[-22,-8,8,22]){const q=W(a,0,16);lampG(q[0],4,q[2])}
  solid(xz([W(-28,0,-12),W(28,0,-12),W(28,0,13.6),W(-28,0,13.6)]));o.end()}

/* ================= HAVA LİMANI (Heydər Əliyev terminalı, 2014): üçbucağa yaxın hamar gövdə, taxta "barama"lar ================= */
{const c=P(.4712,1.043),x=c.x,z=c.z,h=-.35,o=hero(x,z,2600),W=loc(x,z,h),b=bxr(o,W,h),HL=54,HD=27;
  /* konkav fasadlı yumru üçbucaq kontur */const C=[];for(let i=0;i<72;i++){const t=i/72*TAU,ca=Math.cos(t),sa=Math.sin(t),q=Math.pow(Math.abs(ca)**3+Math.abs(sa)**3,-1/3);let a=ca*q*HL,d=sa*q*HD;d-=sa>0?5*Math.cos(a/HL*Math.PI/2):0;const p=W(a,0,d);C.push([p[0],p[2]])}
  slab(o.g('stone'),off(C,5),0,.4,0xcfcdc7);walls(o.g('vitraj'),C,.4,15,0xffffff,22);for(let i=0;i<72;i+=2){const p=off(C,.5)[i];beam(o.g('white'),[p[0],.4,p[1]],[p[0],15.4,p[1]],.45,0xf4f6f7)}
  /* dam: qabarıq ağ örtük, enli çıxıntı */{const E=off(C,5.5),m=[x,z];o.srf('panel',72,10,(u,v)=>{const i=Math.round(u*72)%72,p=E[i],q=1-v;return[lerp(m[0],p[0],q),15.4+7*Math.sin(v*Math.PI/2)+(v<.01?.0:0),lerp(m[1],p[1],q)]},0xffffff,(u,v)=>[u*26,v*8]);o.srf('panel',72,1,(u,v)=>{const i=Math.round(u*72)%72,p=v?C[i]:E[i];return[p[0],v?14.6:15.4,p[1]]},0xdfe4e8);
    for(const [a,d] of[[-24,-4],[0,-9],[24,-4],[-12,4],[12,4]]){const p=W(a,0,d);o.srf('vitraj',16,3,(u,v)=>{const t=u*TAU,r=5*Math.cos(v*Math.PI/2);return[p[0]+Math.cos(t)*r,20.3+Math.sin(v*Math.PI/2)*2.6+(1-hyp(a,d)/40)*1.6,p[2]+Math.sin(t)*r]},0xffffff,(u,v)=>[u*3,v])}}
  /* içəridə görünən palıd baramalar */for(const [a,s] of[[-34,1],[-20,.8],[-4,1.1],[14,.85],[30,1]]){const p=W(a,0,13.5);o.srf('stone',14,6,(u,v)=>{const t=u*TAU,y=v*10*s,r=4.4*s*Math.sin(Math.PI*(.18+.7*v));return[p[0]+Math.cos(t)*r,.5+y,p[2]+Math.sin(t)*r]},0xb0753e)}
  /* giriş çardağı və estakada */b('stone',0,0,36,100,.3,14,0xc4c2bb);b('white',0,7,37,92,.6,8,0xf4f6f7);for(let i=-4;i<=4;i++)b('white',i*11,.3,39.6,.5,6.7,.5,0xe9edef);
  {const q=W(0,0,41.1);sign(o,'HEYDƏR ƏLİYEV BEYNƏLXALQ HAVA LİMANI',q[0],8.9,q[2],h,46,2.4,'#ffffff','#1b4f8f')}for(const a of[-36,-12,12,36]){const q=W(a,0,41);lampG(q[0],5,q[2])}
  solid(off(C,2));
  /* uçuş idarəetmə qülləsi */{const q=W(75,0,0),g=o.g('white');o.srf('panel',seg(24),12,(u,v)=>{const t=u*TAU,r=4.6-2*Math.sin(v*Math.PI*.6)+v*v*1.2;return[q[0]+Math.cos(t)*r,v*42,q[2]+Math.sin(t)*r]},0xffffff,(u,v)=>[u*5,v*7]);g.cyl(q[0],42,q[2],3.8,3,0xdfe4e7,{n:20,r2:6.6});o.g('glassD').cyl(q[0],45,q[2],6,4.4,0xffffff,{n:20,r2:7});g.cyl(q[0],49.4,q[2],7.5,.8,0xf4f6f7,{n:20});o.g('steel').cyl(q[0],50.2,q[2],.3,7,0xc0392b,{n:6,r2:.08});cCir(q[0],q[2],5);RS(q[0],q[2],12,12,0,9)}
  /* perronda dayanan təyyarələr: yumru gövdə, ox qanadlar, mühərriklər */
  const Q=P(.4745,1.04),plane=(px,pz,a,col)=>{const w=loc(px,pz,a),R=1.95,Y=3.6;o.srf('white',seg(18),20,(u,v)=>{const t=u*TAU,k=v<.13?Math.sqrt(1-((.13-v)/.13)**2):v>.68?1-Math.pow((v-.68)/.32,1.6)*.93:1,y=Y+(v>.68?Math.pow((v-.68)/.32,1.5)*1.4:0);return w(Math.cos(t)*R*k,y+Math.sin(t)*R*k,19-v*38)},0xf6f7f8);
    const g=o.g('stone');for(const s of[-1,1]){const t=(p0,p1,p2,p3,th,c)=>{for(const e of[0,th])g.q(w(p0[0]*s,p0[1]+e,p0[2]),w(p1[0]*s,p1[1]+e,p1[2]),w(p2[0]*s,p2[1]+e,p2[2]),w(p3[0]*s,p3[1]+e,p3[2]),c,w(p0[0]*s,p0[1]+(e?-3:3),p0[2]));for(const [A_,B_] of[[p0,p1],[p2,p3],[p1,p2]])g.q(w(A_[0]*s,A_[1],A_[2]),w(B_[0]*s,B_[1],B_[2]),w(B_[0]*s,B_[1]+th,B_[2]),w(A_[0]*s,A_[1]+th,A_[2]),c,w(A_[0]*s*.6,A_[1],A_[2]-1))};
      t([1.2,2.6,5],[17.5,3.6,-5.5],[17.5,3.6,-7.4],[1.2,2.6,-3.2],.42,0xdfe4e8);t([17.4,3.7,-5.6],[18,5.6,-7],[18,5.6,-7.8],[17.4,3.7,-7.3],.12,col);t([.5,5,-14.5],[6.6,5.5,-18],[6.6,5.5,-19.2],[.5,5,-17.6],.25,0xdfe4e8);
      o.srf('steel',14,5,(u,v)=>{const q=u*TAU,r=.95*(1-.3*v*v);return w(s*6+Math.cos(q)*r,1.85+Math.sin(q)*r,4.6-v*3.6)},0xe9edef);const e=w(s*6,1.85,4.5);g.blob(e[0],e[1],e[2],.6,0x23282c,1);for(const q of[1.2]){const k=w(s*2.4,0,-1);g.cyl(k[0],0,k[2],.45,2.4,0x2a2c30,{n:8})}}
    const q=(y0,z0,y1,z1)=>w(0,y0,z0);for(const e of[-.18,.18])g.q(w(e,5.2,-12.5),w(e,5.2,-18.6),w(e,12,-20.2),w(e,12,-17.6),col,w(-e*30,8,-16));g.q(w(-.18,5.2,-12.5),w(.18,5.2,-12.5),w(.18,12,-17.6),w(-.18,12,-17.6),col,w(0,8,-20));for(const e of[-1,1]){for(let i=0;i<14;i++)o.g('glassD').box(...w(e*1.93,4.0,13-i*1.75),.06,.42,.42,0x2a3a46,{r:a});o.g('glassD').box(...w(e*.75,4.35,17.6),.9,.5,.5,0x2a3a46,{r:a+e*.5})}const k=w(0,0,13);g.cyl(k[0],0,k[2],.35,2,0x2a2c30,{n:8});cCir(px,pz,3);for(const d of[10,-10]){const m=w(0,0,d);cCir(m[0],m[2],2)}};
  plane(Q.x-40,Q.z+30,1.2,0x1e4f9c);plane(Q.x+30,Q.z-45,.9,0xc0392b);plane(Q.x+50,Q.z+40,1.6,0x1e4f9c);o.end()}

/* ================= HEYDƏR ƏLİYEV SARAYI (1972): real kontur, ağ dirəklər, şüşə foye ================= */
if(OS.pal){const p=OS.pal,c=p.c,o=hero(c[0],c[1],1300),H=21;slab(o.g('stone'),p.pod,0,.65,0xcfc6b4);slab(o.g('stone'),off(p.pod,-1),.65,.65,0xe2dacb);walls(o.g('vitraj'),p.core,1.3,H-1.6,0xffffff,20);for(let f=1;f<4;f++)band(o.g('white'),p.core,1.3+f*(H-3)/4-.3,.6,.7,0xf1eee6);
  const b=p.base;for(let i=0;i<b.length;i++){const a=b[i],e=b[(i+1)%b.length],l=hyp(e[0]-a[0],e[1]-a[1]),n=Math.max(2,Math.round(l/2.4)),r=-Math.atan2(e[1]-a[1],e[0]-a[0]);for(let k=0;k<=n;k++){const x=lerp(a[0],e[0],k/n),z=lerp(a[1],e[1],k/n);o.g('white').box(x,1.3,z,.5,H-4.6,1,0xf8f6f0,{r});/* dirəyin yelpik başlığı */o.g('white').box(x,H-3.3,z,.5,1.8,1,0xf8f6f0,{r,w2:2.1,d2:1.7})}}
  slab(o.g('white'),p.roof,H-1.6,1.7,0xfaf8f3,0xd6d2c8);band(o.g('stone'),p.roof,H-.9,.35,.25,0xd9c59a);{const S=scl(p.core,.55);slab(o.g('stone'),S,H+.1,3,0xe6e1d6,0xcfccc4);band(o.g('white'),S,H+2.6,.5,.6,0xf6f4ee)}
  {const n=near(c[0],c[1],5);if(n){const l=hyp(n.x-c[0],n.z-c[1])||1,nx=(n.x-c[0])/l,nz=(n.z-c[1])/l;let best=null;for(let i=0;i<p.roof.length;i++){const a=p.roof[i],e=p.roof[(i+1)%p.roof.length],m=hyp(e[0]-a[0],e[1]-a[1]),mx=(a[0]+e[0])/2,mz=(a[1]+e[1])/2;let ex=(e[1]-a[1])/m,ez=-(e[0]-a[0])/m;if((mx-c[0])*ex+(mz-c[1])*ez<0){ex=-ex;ez=-ez}const s=(ex*nx+ez*nz)*Math.min(m,30);if(m>12&&(!best||s>best[0]))best=[s,mx,mz,ex,ez]}if(best)sign(o,'HEYDƏR ƏLİYEV SARAYI',best[1]+best[3]*1.6,H+1.4,best[2]+best[4]*1.6,Math.atan2(best[3],best[4]),17,1.6,'#8a6a2c')}}
  cBox(c[0],c[1],p.box[0],p.box[1],p.box[2]);o.end()}

/* ================= ŞƏHİDLƏR XİYABANI: səkkizguşə türbə, əbədi məşəl, məzarlar ================= */
let fire=null;
{const p=PL('shx'),x=p.x,z=p.z,o=hero(x,z,1300),g=o.g('stone'),li=o.g('lime'),s1=0xf6edd8;for(let i=0;i<4;i++)g.cyl(x,i*.3,z,14-i*1.3,.3,i%2?0xd8d0c0:0xc9c0ae,{n:8});
  for(let i=0;i<8;i++){const t=(i+.5)/8*TAU,a=i/8*TAU,h=-t+Math.PI/2,W=loc(x+Math.cos(t)*6.3,z+Math.sin(t)*6.3,h);li.box(x+Math.cos(a)*7,1.2,z+Math.sin(a)*7,1.5,14,1.5,s1,{r:-a});/* tağın yuxarısı: iki tərəfdən dolu, ortası açıq */{const f=k=>[2.1*Math.cos(k/10*Math.PI/2)**.8,8+5.4*Math.sin(k/10*Math.PI/2)];for(const e of[-1,1])for(let k=0;k<10;k++){const A=f(k),C=f(k+1);for(const d of[-.5,.5])li.q(W(e*A[0],A[1],d),W(e*2.7,A[1],d),W(e*2.7,C[1],d),W(e*C[0],C[1],d),s1,W(0,10,0));li.q(W(e*A[0],A[1],-.5),W(e*A[0],A[1],.5),W(e*C[0],C[1],.5),W(e*C[0],C[1],-.5),0xe2d2ab,W(e*4,12,0))}}const q=W(0,0,0);li.box(q[0],13.4,q[2],5.4,1.9,1.1,s1,{r:h});li.box(q[0],15.2,q[2],6,.6,1.7,0xe2d2ab,{r:h})}
  for(let i=0;i<8;i++){const a=i/8*TAU;g.box(x+Math.cos(a)*6.6,15.8,z+Math.sin(a)*6.6,.8,1.6,.8,0xe2d2ab,{r:-a,w2:.1,d2:.1})}li.cyl(x,15.8,z,5.4,2.6,s1,{n:8});dome(o,'glassW',x,18.4,z,5.1,5.4,0xffffff,{ribs:8,rc:0xe0b45e});crescent(o,x,23.6,z,.9);
  /* səkkizguşəli ulduz altlıq və alov */for(const r of[0,Math.PI/4])g.box(x,1.2,z,3.6,.7,3.6,0x2a2c30,{r});o.g('steel').cyl(x,1.9,z,1.1,.5,0xd8b25a,{n:16,r2:1.4});{const f=new G;for(const r of[0,1.05,2.1])f.q([x-Math.cos(r)*.75,2.3,z-Math.sin(r)*.75],[x+Math.cos(r)*.75,2.3,z+Math.sin(r)*.75],[x,4.9,z],[x,4.9,z],0xffffff,0,[0,0,1,0,.5,1,.5,1]);
    fire=new T.Mesh(f.geo(),new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:T.AdditiveBlending,uniforms:{t:time},vertexShader:'varying vec2 u;uniform float t;void main(){u=uv;vec3 p=position;p.xz+=vec2(sin(t*6.+uv.y*4.),cos(t*5.+uv.y*3.))*.14*uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying vec2 u;uniform float t;void main(){vec2 q=clamp(u,0.,1.);float n=.75+.25*sin(q.y*14.-t*11.+q.x*6.);vec3 c=mix(vec3(1.,.75,.25),vec3(1.,.25,.03),q.y);gl_FragColor=vec4(c*n,(1.-q.y)*.95);}'}));scene.add(fire);o.ms.push(fire)}lampG(x,4,z);
  /* xiyaban: qara mərmər məzarlar yoldan əks tərəfdə */{const n=near(x,z,4);let dx=x-n.x,dz=z-n.z;const l=hyp(dx,dz)||1;dx/=l;dz/=l;const h=Math.atan2(dx,dz);for(const s of[-1,1])for(let i=2;i<10;i++){const gx=x+dx*i*8-dz*s*6,gz=z+dz*i*8+dx*s*6;if(near(gx,gz,1)?.e<3||!onLand(gx,gz))continue;const b=bxr(o,loc(gx,gz,h),h);b('stone',0,0,0,3.4,.35,2,0x6b2f2f);b('stone',0,.35,0,3,.3,1.6,0x23262a);b('stone',s*1.3,.65,0,.22,1.5,1.3,0x15171a);b('stone',-s*.6,.65,0,.9,.18,.5,0xd8263b)}
    pave(xz([loc(x,z,h)(-3,0,12),loc(x,z,h)(3,0,12),loc(x,z,h)(3,0,76),loc(x,z,h)(-3,0,76)]));RS(x+dx*40,z+dz*40,24,68,h,32)}cCir(x,z,8);reserved.push({x,z,r:15});o.end()}

/* ================= ZABRAT MƏSCİDİ ================= */
{const p=PL('zab'),x=p.x+8,z=p.z-10,h=.3,o=hero(x,z,1200),W=loc(x,z,h),b=bxr(o,W,h),s1=0xf4e6c6,s2=0xfdf4de,tq=0x2f8f9f;b('stone',0,0,0,23,.5,23,0xcfc6b4);b('lime',0,.5,0,18,9,18,s1,{t:8});b('stone',0,9.5,0,19,.7,19,s2);
  for(let k=0;k<4;k++){const w=loc(x,z,h+k*Math.PI/2);for(const a of[-6,0,6]){if(!k&&!a)continue;arch(o,'stone',w,a,1.2,9.08,3.8,6.8,s2);arch(o,'glassD',w,a,1.4,9.16,2.9,6,0xffffff)}}
  /* mavi kaşılı portal */b('lime',0,.5,9.4,8,12,2,s2,{t:8});arch(o,'stone',W,0,.6,10.46,6.4,10.6,tq);arch(o,'stone',W,0,.6,10.54,5.2,9.4,s2);arch(o,'stone',W,0,.6,10.62,3,5.2,0x4a2f1c);b('stone',0,12.5,9.4,8.6,.6,2.5,tq);
  for(let i=0;i<8;i++){const t=(i+.5)/8*TAU;arch(o,'glassD',loc(x+Math.cos(t)*5.72,z+Math.sin(t)*5.72,-t+Math.PI/2),0,10.8,.1,1.5,2.6,0xffffff)}o.g('lime').cyl(x,10.2,z,6.1,3.8,s2,{n:8});o.g('stone').cyl(x,14,z,6.2,.6,tq,{n:24});dome(o,'white',x,14.6,z,5.8,7.4,tq,{ribs:16,rc:0xe9d49a,onion:1});crescent(o,x,21.9,z,1);
  for(const s of[-1,1]){const q=W(s*12,0,8),g=o.g('lime');g.cyl(q[0],0,q[2],1.7,5,s1,{n:8});g.cyl(q[0],5,q[2],1.25,17,s2,{n:14,r2:1.1});for(const y of[9,14,19])o.g('stone').cyl(q[0],y,q[2],1.35,.5,tq,{n:14});o.g('stone').cyl(q[0],22,q[2],1.2,1,s2,{n:14,r2:2});o.g('stone').cyl(q[0],23,q[2],2.1,.9,0xe2d2ab,{n:14,open:1});for(let i=0;i<6;i++){const t=i/6*TAU;g.cyl(q[0]+Math.cos(t)*.95,23,q[2]+Math.sin(t)*.95,.14,3.2,s2,{n:5})}o.g('stone').cyl(q[0],26.2,q[2],1.4,.4,tq,{n:14});dome(o,'white',q[0],26.6,q[2],1.15,2.6,tq,{onion:1});crescent(o,q[0],29.1,q[2],.45);cCir(q[0],q[2],1.7)}
  lampG(...W(0,4,13));cBox(x,z,19,21,h);RS(x,z,26,26,h,17);o.end()}

/* ================= BİBİHEYBƏT MƏSCİDİ: Vusalın iki şəkli (yol və dəniz tərəf) və OSM konturu üzrə. Real ölçü: 1 vahid = 1 m =================
   a = dəniz tərəfə (+), d = cənuba (+). Hündürlüklər şəkildəki adamlara görə hesablanıb (təxmini). Oyunda yol bir az enlidir, ona görə bina real yerindən 3.5 m dəniz tərəfə çəkilib. */
{const R=K.raw,p=PL('bibi'),x=p.x*2,z=p.z*2,h=-.219,o=kit.heroR(x,z,2400),W=loc(x,z,h),b=bxr(o,W,h),C1=0xeadfce,C2=0xcdba96,C3=0xb9a680,C4=0xa38f6b,DKM=0x2f3136,H=12.5,wp=(a,d)=>{const q=W(a,0,d);return[q[0],q[2]]};
  /* materiallar: yonulmuş açıq daş, oyma naxış, bütöv pəncərə (qəhvəyi çərçivə) */
  {const t=tex(cv(256,256,(g,w,q)=>{g.fillStyle='#e6d9c0';g.fillRect(0,0,w,q);for(let r=0;r<8;r++)for(let c=-1;c<3;c++){const v=rn()*12-6|0;g.fillStyle=`rgb(${229+v},${216+v},${191+v})`;g.fillRect(c*128+(r%2)*64,r*32,127,31)}for(let k=0;k<500;k++){g.fillStyle=rn()<.5?'#ffffff12':'#8a6a3a10';g.fillRect(rn()*w,rn()*q,3,2)}}));M.msd=nightM({map:t,roughness:.9,metalness:0,envMapIntensity:.4},t,.2);
   const orn=tex(cv(256,256,(g,w,q)=>{g.fillStyle='#c0aa84';g.fillRect(0,0,w,q);g.lineCap='round';for(const [dx,c,lw] of[[2,'#92805f',9],[0,'#dfcfae',7]]){g.strokeStyle=c;g.lineWidth=lw;for(let m=0;m<2;m++)for(let n=0;n<2;n++){const X=m*128+64+dx,Y=n*128+64+dx;for(let k=0;k<4;k++){const t=k*Math.PI/2+(m+n)%2*Math.PI/4;g.beginPath();for(let s=0;s<=16;s++){const r=6+s*3.3,f=t+s*.17;g[s?'lineTo':'moveTo'](X+Math.cos(f)*r,Y+Math.sin(f)*r)}g.stroke();g.beginPath();g.arc(X+Math.cos(t+.5)*40,Y+Math.sin(t+.5)*40,11,t,t+4.4);g.stroke()}g.beginPath();g.arc(X,Y,9,0,TAU);g.stroke()}for(const v of[0,128,256]){g.beginPath();g.moveTo(v+dx,0);g.lineTo(v+dx,q);g.moveTo(0,v+dx);g.lineTo(w,v+dx);g.stroke()}}}));M.msn=nightM({map:orn,roughness:.95,metalness:0,envMapIntensity:.3},orn,.2);
   const win=l=>(g,w,q)=>{const gr=g.createLinearGradient(0,0,0,q);if(l){gr.addColorStop(0,'#c98a3c');gr.addColorStop(.6,'#ffd58a');gr.addColorStop(1,'#e0a552')}else{gr.addColorStop(0,'#3f74a4');gr.addColorStop(.45,'#7fa9c6');gr.addColorStop(.75,'#8fa9b4');gr.addColorStop(1,'#3b4a52')}g.fillStyle=gr;g.fillRect(0,0,w,q);g.strokeStyle=l?'#1c0e05':'#6a3d1f';g.lineWidth=6;g.strokeRect(2,0,w-4,q-2);g.lineWidth=5;g.beginPath();for(const f of[.27,.5,.73]){g.moveTo(w*f,q*.235);g.lineTo(w*f,q)}for(const f of[.235,.365,.5,.64,.79]){g.moveTo(0,q*f);g.lineTo(w,q*f)}g.stroke();g.beginPath();g.moveTo(w*.22,q*.235);g.quadraticCurveTo(w*.24,q*.13,w*.5,q*.07);g.quadraticCurveTo(w*.76,q*.13,w*.78,q*.235);g.moveTo(w*.5,q*.07);g.lineTo(w*.34,0);g.moveTo(w*.5,q*.07);g.lineTo(w*.66,0);g.stroke();g.fillStyle=l?'#1c0e05':'#6a3d1f';g.fillRect(0,q*.955,w,q)};
   M.msw=nightM({map:tex(cv(128,512,win(0))),roughness:.12,metalness:.4,envMapIntensity:1.3},tex(cv(128,512,win(1))),.8)}
  const ms=o.g('msd'),mn=o.g('msn'),mw=o.g('msw'),st=o.g('stone'),sl=o.g('steel'),LQ2=touch?1:0;
  /* divar müstəvisi: (a,d) mərkəz, t = xarici normalın bucağı (a oxundan d-yə) -> f(s,y,n) */
  const pl=(a,d,t)=>{const c=Math.cos(t),s=Math.sin(t);return(u,y,n)=>W(a+c*n-s*u,y,d+s*n+c*u)};
  /* sivri tağ profili */const prof=(w,y,hh,n=6)=>{const hw=w/2,ys=y+hh-w*.78,L=[[-hw,y],[-hw,ys]];for(let i=1;i<=n;i++){const t=i/n;L.push([-hw*(1-Math.pow(t,1.55)),ys+(y+hh-ys)*Math.sin(t*1.445)/Math.sin(1.445)])}return[...L,...L.slice(0,-1).reverse().map(q=>[-q[0],q[1]])]};
  /* tağa uyğun nöqtəli düzbucaqlı */const rect=(w,y,hh,A)=>{const hw=w/2,ys=A[1][1],T_=y+hh-ys,Q=A.map((q,i)=>{if(i==0||i==A.length-1)return[Math.sign(q[0])*hw,y];const dx=q[0],dy=q[1]-ys;const k=Math.min(Math.abs(dx)>1e-6?hw/Math.abs(dx):1e9,dy>1e-6?T_/dy:1e9);return[dx*k,ys+dy*k]});for(const s of[-1,1]){let bi=0,bd=1e9;Q.forEach((q,i)=>{const e=hyp(q[0]-s*hw,q[1]-y-hh);if(e<bd&&i>1&&i<Q.length-2){bd=e;bi=i}});Q[bi]=[s*hw,y+hh]}return Q};
  const face=(g,F,A,na,B,nb,col,k=4)=>{for(let i=0;i<A.length-1;i++){const a=A[i],e=A[i+1],c=B[i+1],q=B[i];g.q(F(a[0],a[1],na),F(e[0],e[1],na),F(c[0],c[1],nb),F(q[0],q[1],nb),col,F(a[0],a[1],Math.min(na,nb)-6),[a[0]/k,a[1]/k,e[0]/k,e[1]/k,c[0]/k,c[1]/k,q[0]/k,q[1]/k])}};
  /* dərinlik üzü: inn=1 pəncərəyə baxır, 0 çölə */const rev=(g,F,A,n0,n1,col,inn)=>{const cy=(A[0][1]+A[A.length>>1][1])/2;for(let i=0;i<A.length-1;i++){const a=A[i],e=A[i+1],mx=(a[0]+e[0])/2,my=(a[1]+e[1])/2,r=inn?F(mx*2,my*2-cy,(n0+n1)/2):F(0,cy,(n0+n1)/2);g.q(F(a[0],a[1],n0),F(e[0],e[1],n0),F(e[0],e[1],n1),F(a[0],a[1],n1),col,r)}};
  const glassP=(F,w,y,hh,n)=>{const A=prof(w,y,hh),N=A.length,uv=q=>[q[0]/w+.5,(q[1]-y)/hh];for(let i=0;i<N>>1;i++){const a=A[i],e=A[i+1],c=A[N-2-i],q=A[N-1-i];mw.q(F(a[0],a[1],n),F(e[0],e[1],n),F(c[0],c[1],n),F(q[0],q[1],n),C1,F(0,y+hh/2,n-5),[...uv(a),...uv(e),...uv(c),...uv(q)])}};
  /* pəncərə: daş haşiyə, dərinlik, şüşə */const wind=(F,s,y,w,hh,fr=.42)=>{const G_=(u,v,n)=>F(s+u,v,n),I=prof(w,y,hh),O=prof(w+fr*2,y,hh+fr*1.3);rev(st,G_,O,0,.22,C3,0);face(ms,G_,O,.22,I,.22,C1);rev(st,G_,I,.22,.03,C4,1);glassP(G_,w,y,hh,.03)};

  /* ---- gövdə: yol tərəfdə orta günbəzin altında çıxıntı, cənub-qərb küncü kəsik */
  const PO=[[8.5,-24.4],[8.5,24.4],[-4.6,24.4],[-8,21],[-8,8],[-10.5,5],[-10.5,-.4],[-7.6,-.4],[-7.6,-24.4]],PW=PO.map(q=>wp(...q));
  walls(ms,PW,0,H,C1,5);{/* kürsü: dəniz tərəfdə pəncərələr yerə qədər enir, orada yoxdur */const e=off(PW,.3);for(let i=1;i<PW.length;i++){const a=e[i],c=e[(i+1)%e.length],u=PW[i],v=PW[(i+1)%e.length],rf=[x,-3,z];st.q([a[0],0,a[1]],[c[0],0,c[1]],[c[0],1.1,c[1]],[a[0],1.1,a[1]],C3,[x,.5,z]);st.q([a[0],1.1,a[1]],[c[0],1.1,c[1]],[v[0],1.1,v[1]],[u[0],1.1,u[1]],C2,rf)}}
  {const a=off(PW,.45),e=off(PW,.2);walls(st,a,H-.75,H-.15,C2);cap(st,a,H-.75,C3,1);walls(st,e,H-.15,H+.25,C2);cap(st,a,H-.15,C2);cap(st,e,H+.25,0xb8a582)}
  /* karniz altında mukarnas dişləri */const teeth=(P,y,sp)=>{for(let i=0;i<P.length;i++){const a=P[i],e=P[(i+1)%P.length],l=hyp(e[0]-a[0],e[1]-a[1]),n=Math.max(1,Math.round(l/sp)),r=-Math.atan2(e[1]-a[1],e[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n;st.box(lerp(a[0],e[0],t),y,lerp(a[1],e[1],t),l/n*.3,.85,.2,C3,{r,w2:l/n*.72,d2:.66})}}};
  teeth(off(PW,.06),H-1.6,LQ2?1.25:.8);

  /* ---- dəniz fasadı: portalın hər yanında üç hündür pəncərə */const E=pl(8.5,0,0);for(const d of[9.6,14.5,19.4,-11.6,-16.2,-20.8])wind(E,d,.35,2.7,9.3,.3);
  {/* PORTAL: düz haşiyə, oyma lövhə, iç-içə üç tağ, qapılı pəncərə */const n0=2.3,PD=-1,F=pl(8.5+n0,PD,0),y=.3,A1=prof(8.5,y,12.6,8),A2=prof(6.3,y,10.7,8),A3=prof(4.5,y,9.2,8),A4=prof(3.5,y,8.5,8),R0=rect(13,0,16.2,A1),R1=rect(10.7,y,14.9,A1);
    face(ms,F,R0,0,R1,0,C1);rev(st,F,R1,0,-.18,C4,1);face(mn,F,R1,-.18,A1,-.18,C1,2.6);
    {/* lövhənin iç haşiyəsi */const r2=rect(9.3,y,13.8,A1);for(let i=1;i<r2.length-2;i++)beam(st,F(...r2[i],-.12),F(...r2[i+1],-.12),.16,C2)}
    for(const [A,B,n,m] of[[A1,A2,-.18,-.95],[A2,A3,-.95,-1.6]]){rev(st,F,A,n,m,C2,1);face(mn,F,A,m,B,m,C1,2.2);for(let i=0;i<A.length-1;i++)beam(st,F(...A[i],n+.05),F(...A[i+1],n+.05),.2,0xd3bd90)}
    rev(st,F,A3,-1.6,-2.15,C2,1);for(let i=0;i<A3.length-1;i++)beam(st,F(...A3[i],-1.55),F(...A3[i+1],-1.55),.18,0xd3bd90);face(ms,F,A3,-2.15,A4,-2.15,C1);glassP(F,3.5,y,8.5,-2.12);
    for(const s of[-1,1]){b('stone',8.5+n0-.3,.0,PD+s*4.78,.36,1.2,1.14,C2);/* yarımsütunlar */const q=F(s*2.72,0,-1.15);st.box(q[0],.2,q[2],.95,.5,.95,C2,{r:h,w2:.6,d2:.6});st.cyl(q[0],.7,q[2],.27,4.1,C2,{n:10});st.box(q[0],4.8,q[2],.55,.6,.55,C2,{r:h,w2:1.05,d2:1.05});mn.box(q[0],5.4,q[2],1,1.1,1,C1,{r:h,t:2});
      /* yan üzlər */ms.q(F(s*6.5,0,0),F(s*6.5,0,-n0-3),F(s*6.5,16.2,-n0-3),F(s*6.5,16.2,0),C1,F(0,8,-2),[0,0,1.3,0,1.3,3.2,0,3.2])}
    ms.q(F(-6.5,H,-n0-3),F(6.5,H,-n0-3),F(6.5,16.2,-n0-3),F(-6.5,16.2,-n0-3),C1,F(0,14,0),[0,0,2.6,0,2.6,.8,0,.8]);st.q(F(-6.5,16.2,0),F(6.5,16.2,0),F(6.5,16.2,-n0-3),F(-6.5,16.2,-n0-3),C2,F(0,0,-2));
    b('stone',8.5+n0+.9,0,PD,2.4,.16,15,0xb9a988);b('stone',8.5+n0+.4,.16,PD,1.5,.14,14,0xc4b492)}

  /* ---- yol fasadı: şimalda altı pəncərə, çıxıntıda iki, cənubda üç, kəsik küncdə bir */
  {const y=2.3,hh=7.2;let F=pl(-7.6,0,Math.PI);for(let i=0;i<6;i++)wind(F,3.1+i*3.75,y,2,hh);
    wind(pl(-10.5,2.3,Math.PI),0,y,2.1,hh);wind(pl(-9.25,6.5,Math.atan2(2.5,-3)),0,y,2.2,hh);
    F=pl(-8,14.5,Math.PI);for(const s of[-4.2,0,4.2])wind(F,s,y,2.1,hh);wind(pl(-6.3,22.7,Math.atan2(3.4,-3.4)),0,y,2.1,hh);
    /* pəncərələrarası nazik yarımsütunlar */for(const d of[-1.3,-4.97,-8.72,-12.47,-16.22,-19.97,-23.6])b('stone',-7.72,1.1,d,.3,5.6,.45,C2);for(const d of[9.3,12.4,16.6,19.9])b('stone',-8.12,1.1,d,.3,5.6,.5,C2)}

  /* ---- dilimli günbəzlər: barabanda kiçik tağlı pəncərələr */
  const rib=(a,y,d,r,hh,n,nv)=>{const pr=curve([[0,.955],[.14,1],[.34,.965],[.55,.83],[.72,.63],[.86,.37],[.95,.14],[1,.02]]),q=W(a,0,d);o.srf('stone',n*3,nv,(u,v)=>{const i=Math.round(u*n*3),t=u*TAU,k=r*pr(v)*(1-(i%3?0:.085)*Math.min(1,(1-v)*5));return[q[0]+Math.cos(t)*k,y+hh*v,q[2]+Math.sin(t)*k]},0xc9b999)};
  for(const [a,d,up] of[[-1.6,15.6,0],[-3,4,1.3],[0,-9.2,0]]){const q=W(a,0,d),r=4.9,y=H+.2+up;if(up)st.cyl(q[0],H,q[2],6.3,1.6,C2,{n:8});
    ms.cyl(q[0],y,q[2],r,2.5,0xdccdb0,{n:24});const nw=20;for(let i=0;i<nw;i++){const t=i/nw*TAU,w=loc(q[0]+Math.cos(t)*r,q[2]+Math.sin(t)*r,-t+Math.PI/2);arch(o,'stone',w,0,y+.3,.05,1.02,1.75,C4);arch(o,'glassD',w,0,y+.4,.09,.68,1.45,0xffffff)}
    st.cyl(q[0],y+2.35,q[2],r+.12,.3,C3,{n:28,r2:r+.38});st.cyl(q[0],y+2.65,q[2],r+.38,.3,C2,{n:28});st.cyl(q[0],y+2.95,q[2],r+.02,.5,C2,{n:28});rib(a,y+3.4,d,r+.08,5.9,touch?26:34,11);st.cyl(q[0],y+9.2,q[2],.2,.5,C2,{n:8});st.cyl(q[0],y+9.7,q[2],.13,.9,C2,{n:6,r2:.02})}

  /* ---- minarələr: kvadrat dayaq, kəsik piramida, nazilən gövdə, mukarnaslı eyvan, dilimli papaq */
  for(const s of[-1,1]){const a=7.2,d=s*26.9,q=W(a,0,d),B=4.9,e=B/2,Q=[[a-e,d-e],[a+e,d-e],[a+e,d+e],[a-e,d+e]].map(k=>wp(...k));walls(ms,Q,0,H,C1,5);walls(st,off(Q,.25),0,1,C3);cap(st,off(Q,.25),1,C2);teeth(off(Q,.06),H-1.6,LQ2?1.25:.8);
    walls(st,off(Q,.42),H-.75,H+.1,C2);cap(st,off(Q,.42),H-.75,C3,1);cap(st,off(Q,.42),H+.1,C2);
    /* kvadratdan dairəyə keçid */o.srf('stone',24,4,(u,v)=>{const t=u*TAU,c=Math.cos(t),S=Math.sin(t),k=Math.max(Math.abs(c),Math.abs(S)),r=lerp(e/k,1.85,Math.pow(v,.8)),m=W(a+c*r,0,d+S*r);return[m[0],H+.1+v*2.7,m[2]]},C2);
    const Y=H+2.8;teeth(Array.from({length:10},(_,i)=>wp(a+Math.cos(i/10*TAU)*1.82,d+Math.sin(i/10*TAU)*1.82)),Y+.1,1.2);st.cyl(q[0],Y,q[2],1.9,.2,C2,{n:20});ms.cyl(q[0],Y+.2,q[2],1.72,1.1,C2,{n:20});st.cyl(q[0],Y+1.1,q[2],1.84,.18,C2,{n:20});
    o.srf('msd',touch?16:24,6,(u,v)=>{const t=u*TAU,r=lerp(1.7,1.46,v);return[q[0]+Math.cos(t)*r,Y+1.2+v*11.4,q[2]+Math.sin(t)*r]},C1,(u,v)=>[u*2.5,v*2.3]);
    st.cyl(q[0],Y+10.2,q[2],1.56,.45,C4,{n:20});
    for(const [t,y] of[[.2,Y+3],[-.35,Y+6],[.5,Y+8.6],[3.3,Y+5],[3,Y+8.4]]){const r=1.7;arch(o,'glassD',loc(...[q[0]+Math.cos(t)*r,q[2]+Math.sin(t)*r],-t+Math.PI/2),0,y,-.02,.42,1.1,0xffffff)}
    /* eyvanın altı: üç pilləli genişlənmə */for(const [y,r,r2] of[[11.4,1.5,1.72],[12.1,1.72,2.02],[12.8,2.02,2.36]]){st.cyl(q[0],Y+y,q[2],r,.5,C2,{n:20,r2});st.cyl(q[0],Y+y+.5,q[2],r2,.2,C3,{n:20})}
    teeth(Array.from({length:12},(_,i)=>wp(a+Math.cos(i/12*TAU)*1.72,d+Math.sin(i/12*TAU)*1.72)),Y+11.5,.6);st.cyl(q[0],Y+13.5,q[2],2.45,.22,C2,{n:24});
    for(let i=0;i<20;i++){const t=i/20*TAU,t2=(i+1)/20*TAU,k=(t,y)=>[q[0]+Math.cos(t)*2.34,Y+y,q[2]+Math.sin(t)*2.34];beam(sl,k(t,13.7),k(t,14.9),.06,DKM);for(const y of[13.9,14.9])beam(sl,k(t,y),k(t2,y),y>14?.1:.06,DKM)}
    st.cyl(q[0],Y+13.7,q[2],1.36,3.7,C2,{n:16,r2:1.28});for(let i=0;i<8;i++){const t=i/8*TAU,w=loc(q[0]+Math.cos(t)*1.34,q[2]+Math.sin(t)*1.34,-t+Math.PI/2);arch(o,i%4?'stone':'glassD',w,0,Y+13.9,.03,.72,2.9,i%4?C4:0xffffff)}
    st.cyl(q[0],Y+17.3,q[2],1.36,.35,C3,{n:20,r2:1.6});st.cyl(q[0],Y+17.65,q[2],1.6,.2,C2,{n:20});rib(a,Y+17.85,d,1.5,1.75,16,7);st.cyl(q[0],Y+19.5,q[2],.07,.7,C2,{n:6,r2:.02});
    /* dayağın ön üzündə dar pəncərə */arch(o,'glassD',pl(a+e,d,0),0,8,.03,.5,1.5,0xffffff);R.cBox(q[0],q[2],B,B,h)}

  /* ---- həyət: qəhvəyi döşəmə, daş məhəccər, çadır və günbəzli kiçik tikili (şəkildəki yerdə) */
  {const Z=(B.bibip||[]).map(q=>[q[0]*2,q[1]*2]),c=cen(Z),L=Z.map(q=>{let [X,Y]=q;for(let i=0;i<24;i++){const n=R.near(X,Y,1);if(!n||n.e>=4)break;const dx=c[0]-X,dz=c[1]-Y,l=hyp(dx,dz);X+=dx/l*1.2;Y+=dz/l*1.2}return[X,Y]}),f=new FL;for(const t of T.ShapeUtils.triangulateShape(L.map(q=>new T.Vector2(q[0],q[1])),[])){const [a,e,g]=t.map(i=>L[i]);f.tri(a,e,g)}R.flat(f.geo(),wL(paveT,.16,0x8c7468),-15.85);
    /* məhəccər yalnız dəniz və cənub tərəfdə; cənub kənarında 9 m giriş */for(const i of[0,1,2,3,4]){const a=L[i],e=L[i+1],l=hyp(e[0]-a[0],e[1]-a[1]),n=Math.ceil(l/3.2),r=-Math.atan2(e[1]-a[1],e[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n,X=lerp(a[0],e[0],t),Y=lerp(a[1],e[1],t);if(i==4&&Math.abs(t-.35)<4.8/l)continue;if(hyp(X-x,Y-z)<20)continue;st.box(X,0,Y,l/n,.28,.5,C3,{r});mn.box(X,.28,Y,l/n-.5,.5,.16,C1,{r,t:1.2});st.box(X,.78,Y,l/n,.16,.42,C2,{r});const m=(l/n-.05)/2;st.box(X-Math.cos(r)*m,0,Y+Math.sin(r)*m,.5,1.15,.5,C2,{r});R.cBox(X,Y,l/n,.5,r)}}
    for(const [a,d] of[[17,-20],[22,2],[24,24],[20,-10]]){const q=W(a,0,d);sl.cyl(q[0],0,q[2],.09,4.2,DKM,{n:6});o.g('lit').blob(q[0],4.4,q[2],.3,0xfff1d0);R.lampP.push(q[0],4.4,q[2]);lampH.push(0);R.cCir(q[0],q[2],.2)}
    {const q=W(-1,0,33.5);for(const i of[-1,1])for(const j of[-1,1])b('stone',-1+i*1.6,0,33.5+j*1.6,.16,2.3,.16,0xe9e6dc);b('stone',-1,0,31.95,3.2,2.3,.1,0xe4e0d4);b('glassD',-1,.9,35.1,1.5,1,.08,0xffffff);b('stone',-1,2.3,33.5,3.9,1.5,3.9,0xf3f1ea,{w2:.3,d2:.3});R.cBox(q[0],q[2],3.4,3.4,h)}
    {const q=W(9,0,36);ms.cyl(q[0],0,q[2],1.7,2.5,C1,{n:8});st.cyl(q[0],2.5,q[2],1.85,.25,C2,{n:8});dome(o,'stone',q[0],2.75,q[2],1.55,1.5,0xc9b999);arch(o,'glassD',pl(9,36+1.58,Math.PI/2),0,.05,.03,.95,2,0xffffff);R.cCir(q[0],q[2],1.8)}}
  /* yol tərəfdə alçaq daş bünövrəli tünd hasar */{const F=[[-10,-27],[-10,-2.6],[-12.3,-1.6],[-12.3,5.8],[-10.2,8.6],[-10.2,22],[-6,27.5],[1.5,31]].map(q=>wp(...q));for(let i=0;i<F.length-1;i++){const a=F[i],e=F[i+1],l=hyp(e[0]-a[0],e[1]-a[1]),n=Math.ceil(l/2.6),r=-Math.atan2(e[1]-a[1],e[0]-a[0]),X=(a[0]+e[0])/2,Y=(a[1]+e[1])/2;st.box(X,0,Y,l,.45,.35,C3,{r});for(const y of[.6,1.35])beam(sl,[a[0],y,a[1]],[e[0],y,e[1]],.06,DKM);for(let k=0;k<n*(LQ2?3:5);k++){const t=k/(n*(LQ2?3:5));sl.box(lerp(a[0],e[0],t),.45,lerp(a[1],e[1],t),.04,k%(LQ2?3:5)?.95:1.2,.04,DKM,{r})}R.cBox(X,Y,l,.35,r)}}
  /* toqquşma və yer */kit.solidR(PW);{const q=W(9.7,0,-1);R.cBox(q[0],q[2],2.4,13,h)}R.RS(x,z,34,66,h,44);o.end()}

/* ================= SU İDMANI SARAYI (2015): real oval kontur, ağ lövhəli örtük, altında şüşə qurşaq ================= */
{const p=PL('suid'),x=p.x,z=p.z,h=.1,A=31,B2=46,o=hero(x,z,2200),W=loc(x,z,h),E=(u,k)=>{const t=u*TAU;return[Math.cos(t)*A*k,Math.sin(t)*B2*k]};
  o.srf('stone',48,1,(u,v)=>{const e=E(u,lerp(1.1,1.1,v));return W(e[0],v*.6,e[1])},0xc7c4bc);o.srf('stone',48,1,(u,v)=>{const e=E(u,lerp(1.1,.5,v));return W(e[0],.6,e[1])},0xd4d1c9);
  o.srf('glassB',48,2,(u,v)=>{const e=E(u,lerp(.9,.97,v));return W(e[0],.6+v*8.4,e[1])},0xffffff,(u,v)=>[u*24,v*2]);
  const N=26,roof=(u,v)=>{const q=Math.cos(v*Math.PI/2),e=E(u,q*1.04),y=9+Math.sin(v*Math.PI/2)*13+1.2*q*Math.sin(u*TAU*2+.6);return W(e[0],y,e[1])};o.srf('white',64,12,roof,0xf2f3f3);
  /* örtüyün kənarı və qabırğalar */o.srf('white',64,1,(u,v)=>{const e=E(u,lerp(1.04,.95,v)),y=9+1.2*Math.sin(u*TAU*2+.6)-v*1.1;return W(e[0],y,e[1])},0xdfe2e4);
  for(let i=0;i<N;i++){const u=i/N;let q=null;for(let k=0;k<=7;k++){const c=roof(u,k/7*.93);c[1]+=.12;if(q)beam(o.g('steel'),q,c,.34,0xb9c2c8);q=c}const e=E(u,.99);const a=W(e[0],.6,e[1]),c=W(e[0]*1.03,9+1.2*Math.sin(u*TAU*2+.6),e[1]*1.03);beam(o.g('white'),a,c,.6,0xf4f4f4)}
  sign(o,'SU İDMANI SARAYI',...W(-A*1.02,6.2,0),h-Math.PI/2,24,2.4,'#ffffff','#1f6fa8');const L=[];for(let i=0;i<20;i++){const e=E(i/20,1),q=W(e[0],0,e[1]);L.push([q[0],q[2]])}solid(L);for(const s of[-1,1])lampG(...W(-A*1.2,5,s*20));RS(x,z,70,100,h,24);o.end()}

/* ================= BAYIL QƏSRİ (Səbail qalası, XIII əsr): sudakı adada divar qalıqları, real yeri ================= */
{const x=-586,z=1777,o=hero(x,z,1400),h=.35,W=loc(x,z,h),Q=ell(x,z,24,40,h,26),g=o.g('lime'),c=0xc2ab7c;slab(o.g('stone'),Q,-3,3.6,0x9b8f78,0xb5a98d);const S=[[-15,-31],[15,-31],[18,0],[15,31],[-15,31],[-18,0]];
  for(let i=0;i<6;i++){const a=S[i],e=S[(i+1)%6],l=hyp(e[0]-a[0],e[1]-a[1]),n=Math.round(l/3),t=Math.atan2(e[0]-a[0],e[1]-a[1]);for(let k=0;k<n;k++){const u=(k+.5)/n,H=.7+rn()*1.9,q=W(lerp(a[0],e[0],u),0,lerp(a[1],e[1],u));if(rn()<.14)continue;g.box(q[0],.6,q[2],1.5,H,l/n+.05,c,{r:h+t})}const q=W(a[0],0,a[1]);g.cyl(q[0],.6,q[2],2.6,1.6+rn()*2,0xcdb789,{n:14,r2:2.4})}
  {const q=W(0,0,3);g.box(q[0],.6,q[2],7,2.2,7,c,{r:h});g.box(q[0],2.8,q[2],5.6,1.4,5.6,0xcdb789,{r:h})}o.end()}

/* ================= 20 YANVAR ABİDƏSİ və FƏVVARƏLƏR MEYDANI ================= */
{const p=PL('m20'),x=p.x,z=p.z,o=hero(x,z,900),g=o.g('stone');for(let i=0;i<3;i++)g.cyl(x,i*.3,z,6-i*.8,.3,i%2?0xbdb4a4:0xcfc6b4,{n:24});/* üç "alov" ləçəyi: qırmızı qranit */for(let k=0;k<3;k++){const a=k/3*TAU;o.srf('white',6,14,(u,v)=>{const s=(u-.5)*2.6*(1-v*.86)*(1+.5*Math.sin(v*3)),q=2.5*(1-v)**1.4+.25,t=a+v*.9;return[x+Math.cos(t)*q-Math.sin(t)*s,.9+v*17,z+Math.sin(t)*q+Math.cos(t)*s]},k%2?0x8e2a28:0xa33330)}g.box(x,.9,z,2.1,17.5,2.1,0x5f1f1f,{w2:.5,d2:.5,r:.5});for(let i=0;i<8;i++){const a=i/8*TAU;g.cyl(x+Math.cos(a)*4.9,.6,z+Math.sin(a)*4.9,.3,.5,0xd8263b,{n:8})}lampG(x,3,z);cBox(x,z,9,9);o.end()}
{/* Fəvvarələr meydanı: pilləli konus fəvvarə, bordürün ətrafında kiçik heykəllər (real şəkil üzrə) */const p=PL('fount'),x=p.x,z=p.z,o=hero(x,z,900),c=0xdcc69c,R=6.4,n=9;pool(o,ell(x,z,R,R,0,40));o.g('stone').cyl(x,.3,z,4.1,.25,0xcdb68c,{n:30});for(let i=0;i<n;i++)o.g('stone').cyl(x,.5+i*.34,z,3.7-i*.37,.34,i%2?0xd3bb8f:c,{n:30,r2:3.55-i*.37});o.g('stone').blob(x,.5+n*.34,z,.34,c,1,.7);
  /* pillədən-pilləyə axan su və zirvədəki şırnaq */const f=new G;for(let i=0;i<26;i++){const a=i/26*TAU,w=.045;for(let k=0;k<n;k++){const r=3.74-k*.37,q=(R_,y,e)=>[x+Math.cos(a+e*w)*R_,y,z+Math.sin(a+e*w)*R_],t=1-k/n,s=1-(k+1)/n;f.q(q(r,.5+k*.34,-1),q(r,.5+k*.34,1),q(r-.13,.86+k*.34,1),q(r-.13,.86+k*.34,-1),0xffffff,0,[0,t*.7,1,t*.7,1,s*.7,0,s*.7])}}
  for(let i=0;i<4;i++){const a=i/4*Math.PI,q=(u,y)=>[x+Math.cos(a)*u,y,z+Math.sin(a)*u];f.q(q(-.2,3.5),q(.2,3.5),q(.36,5),q(-.36,5),0xffffff,0,[0,0,1,0,1,.9,0,.9])}SU.jet(x,3.6,z,0,0,2.4,1,34);SU.mist(x,.8,z,4,2);const m=o.mesh(f.geo(),SU.jetM(.4));m.renderOrder=3;
  for(let i=0;i<12;i++){const a=i/12*TAU,b=[x+Math.cos(a)*(R+1.1),z+Math.sin(a)*(R+1.1)];o.g('stone').blob(b[0],.28,b[1],.34,0xb9a884,1,.8);o.g('stone').blob(b[0]+Math.cos(a)*.3,.5,b[1]+Math.sin(a)*.3,.17,0xb9a884,1)}
  lampG(x,1,z);cCir(x,z,R+.6);reserved.push({x,z,r:R+3});o.end()}
return{kit:{loc,bxr,arch,dome,crescent,band,radial,ell,clip,lampG,pave},get fire(){return fire}}};
