'use strict';
/* Real xəritədən əlavə edilən yerlər (konturlar: osm/elave.js, Overture Maps / OpenStreetMap, ODbL): qəbiristanlıqlar, idman meydançaları, Bakı Ekspo, Xocəsən metrosu.
   Konturlar və yerlər realdır; hasar, qəbirlər, tribunalar və fasadlar sadələşdirilib və təxminidir. game.js çağırır. each: hər kadrda (x,z) kameranın yeri ilə çağırılan siyahı */
window.YERLER=(K,kit,k2,k3,B,MTH)=>{
const {T,G,FL,scene,near,cBox,cCir,hyp,flat,wL,tGrass,cv,tex,hitB,touch,mtr,each}=K,{M,hero,beam,walls,cap,slab,off,solid,sign}=kit,{loc,bxr,band}=k2,{sides,rowf}=k3;
/* qəbiristanlıq və meydançalar real ölçüdə, Ekspo və Xocəsən yarı ölçülü koordinatlarda qurulur */{const {near,cBox,cCir,flat,scene,hitB}=K.raw;
const TAU=Math.PI*2,rnd=(a,b)=>{const t=Math.sin(a*12.9898+b*78.233)*43758.5453;return t-Math.floor(t)},mat=new T.MeshLambertMaterial({vertexColors:true}),dm=new T.Object3D,col=new T.Color;
/* uzaqda çəkilməyən təkrar hissələr: yalnız yaxındakılar bir çəkiliş çağırışında. Sətir: [x, z, istiqamət, en miqyası, hündürlük miqyası, rəng] */
const L0=[],inst=(geo,cap,R,step,get,mt=mat)=>{const m=new T.InstancedMesh(geo,mt,cap);m.count=0;m.visible=false;m.frustumCulled=false;m.receiveShadow=true;m.setColorAt(0,col.setHex(0xffffff));scene.add(m);L0.push({m,cap,R,step,get,x:1e9,z:1e9})};
const C=64,bucket=l=>{const H=new Map;for(const q of l){const k=Math.floor(q[0]/C)*4096+Math.floor(q[1]/C);if(!H.has(k))H.set(k,[]);H.get(k).push(q)}
  return(x,z,R,f)=>{for(let i=Math.floor((x-R)/C);i<=Math.floor((x+R)/C);i++)for(let j=Math.floor((z-R)/C);j<=Math.floor((z+R)/C);j++)for(const q of H.get(i*4096+j)||[])if(hyp(q[0]-x,q[1]-z)<R)f(q)}};
each.push((x,z)=>{for(const o of L0){if(hyp(x-o.x,z-o.z)<o.step)continue;o.x=x;o.z=z;const l=[];o.get(x,z,o.R,q=>l.push(q));if(l.length>o.cap){for(const q of l)q.d=hyp(q[0]-x,q[1]-z);l.sort((a,b)=>a.d-b.d);l.length=o.cap}
  l.forEach((q,i)=>{dm.position.set(q[0],q[6]||0,q[1]);dm.rotation.set(0,q[2],0);dm.scale.set(q[3]||1,q[4]||1,1);dm.updateMatrix();o.m.setMatrixAt(i,dm.matrix);o.m.setColorAt(i,col.setHex(q[5]||0xffffff))});
  o.m.count=l.length;o.m.visible=l.length>0;if(l.length){o.m.instanceMatrix.needsUpdate=true;o.m.instanceColor.needsUpdate=true}}});

/* ================= QƏBİRİSTANLIQLAR ================= */
const Q=(window.QBR||[]).map(p=>{const P=[];for(let i=0;i<p.length;i+=2)P.push([p[i]*2,p[i+1]*2]);const X=P.map(q=>q[0]),Z=P.map(q=>q[1]);return{P,x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z)}});
const inP=(L,x,z)=>{let c=false,b=L[L.length-1];for(const a of L){if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;b=a}return c};
if(Q.length){const g=new FL,F=[],GP=[];
 for(const q of Q){for(const t of T.ShapeUtils.triangulateShape(q.P.map(c=>new T.Vector2(c[0],c[1])),[]))g.tri(...t.map(i=>q.P[i]));
  /* daş hasar; yola ən yaxın yerdə darvaza */const S=[];for(let i=0;i<q.P.length;i++){const a=q.P[i],b=q.P[(i+1)%q.P.length],l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/6)),h=-Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,r=near(x,z,1);S.push({x,z,h,l:l/n,e:r?r.e:99})}}
  let gt=null;for(const s of S)if(s.l>3&&s.e>3&&(!gt||s.e<gt.e))gt=s;
  for(const s of S){if(s===gt){GP.push([s.x,s.z,s.h,s.l/6]);const c=Math.cos(s.h)*s.l/2,d=-Math.sin(s.h)*s.l/2;for(const e of[-1,1])cCir(s.x+c*e,s.z+d*e,.45);continue}if(s.e<2.4||s.l<.3)continue;F.push([s.x,s.z,s.h,s.l/6]);cBox(s.x,s.z,s.l,.4,s.h)}}
 flat(g.geo(),wL(tGrass,.09,0xd9cfb0),-15.89);
 /* hasar: 6 vahidlik bənd, sütun və daş örtük */{const f=new G;f.box(0,0,0,6,1.25,.3,0xcdbf9f);f.box(0,1.25,0,6.05,.14,.44,0xb3a587);f.box(-3,0,0,.5,1.6,.5,0xbfb08e);inst(f.geo(),touch?260:600,touch?190:300,14,bucket(F))}
 {const f=new G;for(const e of[-1,1]){f.box(e*3,0,0,.8,3.3,.8,0xcdbf9f);f.box(e*3,3.3,0,1.05,.25,1.05,0xa89a7c)}f.box(0,3.05,0,5.6,.35,.35,0x8d8268);inst(f.geo(),40,320,30,bucket(GP))}
 /* qəbir: daş haşiyə, sinə daşı, dik baş daşı. Yerlər şəbəkədən hesablanır, siyahı saxlanmır */
 {/* yamacda hər qəbir öz yerində düz durur: hündürlük bir nöqtədən götürülür, altına özül qoyulur */const lm=new T.MeshLambertMaterial({vertexColors:true});lm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',T.ShaderChunk.project_vertex.replace('yH(yW.xz)','yH((modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz)'))};lm.customProgramCacheKey=()=>'qebir';const YG=(X,Z)=>{const Y=window.YM,c=Y.h(X,Z);return Y.on?Math.max(0,Y.h(X+.6,Z+1.1)-c,Y.h(X-.6,Z+1.1)-c,Y.h(X+.6,Z-1.1)-c,Y.h(X-.6,Z-1.1)-c):0},f=new G;if(window.YM.on)f.box(0,-1.2,0,1.35,1.2,2.4,0xa9a294);f.box(0,0,0,1.25,.22,2.3,0xffffff);f.box(0,.22,.12,.8,.16,1.7,0xdedede);f.box(0,.22,-.95,.85,1.25,.14,0xf4f4f4,{w2:.72});
  const DX=touch?4.6:3.8,DZ=touch?5.8:4.8,CO=[0x4a4d50,0x5d6063,0x8f9294,0xb9b5ab,0xc9bfa8,0xd6d2c8,0x6d655c];
  inst(f.geo(),touch?700:1900,touch?82:125,10,(x,z,R,put)=>{for(const q of Q){if(x+R<q.x0||x-R>q.x1||z+R<q.z0||z-R>q.z1)continue;
   for(let i=Math.ceil(Math.max(q.x0,x-R)/DX);i*DX<=Math.min(q.x1,x+R);i++)for(let j=Math.ceil(Math.max(q.z0,z-R)/DZ);j*DZ<=Math.min(q.z1,z+R);j++){const a=rnd(i,j);if(a<.16||i%9==0||j%14==0)continue;const X=i*DX+(a-.5)*.9,Z=j*DZ+(rnd(j,i)-.5)*.8,d=hyp(X-x,Z-z);if(d>R)continue;
    if(!inP(q.P,X,Z)||!inP(q.P,X+1.6,Z)||!inP(q.P,X-1.6,Z)||!inP(q.P,X,Z+1.9)||!inP(q.P,X,Z-1.9)||hitB(X,Z,4))continue;
    /* görünmə sərhədində tədricən yüksəlir */put([X,Z,(a-.5)*.14,.85+a*.3,Math.min(1,(R-d)/14)*(.75+rnd(i+7,j)*.6),CO[Math.floor(rnd(i,j+3)*CO.length)],YG(X,Z)])}}},lm)}}

/* ================= İDMAN MEYDANÇALARI ================= sətir: [x, z, uzunluq, en, istiqamət, tribuna tərəfi] */
const MY=(window.MEY||[]).map(q=>[q[0]*2,q[1]*2,q[2]*2,q[3]*2,...q.slice(4)]);
if(MY.length){const P=[],U=[],GO=[],TR=[];
 for(const [x,z,L,W,h,t] of MY){const u=[Math.sin(h),Math.cos(h)],f=(a,b)=>[x+u[0]*a*L/2+u[1]*b*W/2,0,z+u[1]*a*L/2-u[0]*b*W/2],q=[f(-1,-1),f(1,-1),f(1,1),f(-1,1)],uv=[[0,0],[0,1],[1,1],[1,0]];
  const s=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0;for(const i of s?[0,2,1,0,3,2]:[0,1,2,0,2,3]){P.push(...q[i]);U.push(...uv[i])}
  const g=Math.min(1,W/24);if(W>11)for(const e of[-1,1]){const p=f(e*.985,0);GO.push([p[0],p[2],h+(e<0?Math.PI:0),.55+g*.45,.7+g*.3])}
  if(t){const l=Math.min(L*.62,44),d=W/2+5.2,X=x+u[1]*t*d,Z=z-u[0]*t*d;TR.push([X,Z,Math.atan2(u[1]*t,-u[0]*t),l/20]);cBox(X,Z,l,5.4,Math.atan2(u[1]*t,-u[0]*t))}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3==1?1:0),3));
 const tx=tex(cv(256,384,(c,w,H)=>{for(let i=0;i<12;i++){c.fillStyle=i%2?'#3f6a33':'#47753a';c.fillRect(0,i*H/12,w,H/12+1)}c.strokeStyle='#cfd6ca';c.lineWidth=3;const m=9;c.strokeRect(m,m,w-2*m,H-2*m);c.beginPath();c.moveTo(m,H/2);c.lineTo(w-m,H/2);c.stroke();c.beginPath();c.arc(w/2,H/2,34,0,TAU);c.stroke();for(const e of[0,1]){const y=e?H-m:m,s=e?-1:1;c.strokeRect(w*.22,e?y-56:y,w*.56,56);c.strokeRect(w*.36,e?y-20:y,w*.28,20);c.beginPath();c.arc(w/2,y+s*38,26,e?Math.PI*1.22:Math.PI*.22,e?Math.PI*1.78:Math.PI*.78);c.stroke()}}));
 flat(g,new T.MeshLambertMaterial({map:tx}),-15.83);
 {const f=new G;for(const e of[-1,1]){f.box(e*2.6,0,0,.12,2.2,.12,0xf4f4f2);f.box(e*2.6,0,1.3,.08,1.1,.08,0xd5d8d8)}f.box(0,2.12,0,5.3,.12,.12,0xf4f4f2);f.box(0,0,1.3,5.2,.08,.08,0xd5d8d8);for(let i=-4;i<=4;i++)f.box(i*.58,0,1.3,.03,1.1,.03,0xe6e8e8);inst(f.geo(),60,touch?200:320,20,bucket(GO))}
 {const f=new G;for(let i=0;i<5;i++){f.box(0,0,-2.2+i*1.1,20,.55+i*.5,1.1,0xb7b4ac);f.box(0,.55+i*.5,-2.05+i*1.1,19.6,.22,.42,i%2?0x2f6fb0:0xd9dde0)}f.box(0,2.5,2.62,20,1.3,.12,0x9aa3a8);inst(f.geo(),12,520,30,bucket(TR))}}

}
/* ================= BAKI EKSPO MƏRKƏZİ ================= real kontur; fasad şəkilsiz, təxmini işlənib */
if(B.expo){const L=B.expo,x=7584,z=-3068,H=19,o=hero(x,z,3200),w=0xe9ecee;slab(o.g('stone'),off(L,1.8),0,.35,0xaaa9a4);walls(o.g('stone'),L,.35,H,w);cap(o.g('stone'),L,H,0xc7cbce);band(o.g('stone'),L,H-1.1,.7,1.5,0xf6f7f7);band(o.g('stone'),L,.35,.25,.9,0x6f767b);
 sides(L,20,(W,l,h)=>{const b=bxr(o,W,h),fr=Math.cos(h-Math.atan2(38,71))>.9;/* prospektə baxan tərəf */
  rowf(l,8.4,a=>{if(fr&&Math.abs(a)<21)return;b('glassB',a,3.2,.05,6.6,11.6,.18,0xffffff);b('steel',a+4.2,.35,.25,.5,H-1.5,.6,0xaeb6bb)},1);
  for(const y of[7.6,12])b('stone',0,y,.16,l,.35,.24,0xd3d8da);
  if(fr){b('glassB',0,.35,.6,40,15.6,1.1,0xffffff);for(let i=-10;i<=10;i++)b('steel',i*2,.35,1.2,.16,15.6,.2,0xc9ced1);for(const y of[4.6,8.6,12.6])b('steel',0,y,1.2,40,.16,.2,0xc9ced1);b('stone',0,15.9,3.4,46,1.1,8,0xf6f7f7);for(const e of[-21,-10.5,10.5,21])o.g('steel').cyl(...W(e,.35,6.4),.35,15.6,0xd5dadc,{n:10});
   b('stone',0,.35,1.3,17,3.6,.5,0x3a4147);for(let i=-3;i<=3;i++)b('glassD',i*2.3,.35,1.62,2.05,3.2,.12,0xffffff);sign(o,'BAKI EKSPO MƏRKƏZİ',...W(0,H+1.3,3.6),h,30,3,'#ffffff','#1d4f86');b('stone',0,.02,7,30,.3,6,0xbdbbb5)}});solid(off(L,.5));o.end();
 if(B.expo2){const S=B.expo2,q=hero(7600,-3028,2200);walls(q.g('stone'),S,0,7,0xdfe3e5);cap(q.g('stone'),S,7,0xb9bec1);band(q.g('stone'),S,6.4,.4,.8,0xf2f4f4);sides(S,12,(W,l,h)=>{const b=bxr(q,W,h);const D=l>23&&Math.cos(h-Math.atan2(38,71))>.8;rowf(l,6,a=>{if(D&&Math.abs(a)<4)return;b('glassB',a,1,.05,4.8,4.2,.16,0xffffff)},1);if(D){b('stone',0,0,.2,8.6,5.4,.5,0x3a4147);for(let i=-1;i<=1;i++)b('glassD',i*2.5,.05,.5,2.3,4,.12,0xffffff);b('stone',0,5.2,1.8,10,.35,3.8,0xf2f4f4)}});solid(off(S,.3));q.end()}}

/* ================= XOCƏSƏN METROSU ================= yerüstü stansiya: küçə tərəfdə giriş binası, dəmir yolunun o tayında platforma binası; konturlar real, fasad təxmini */
if(B.xoc1&&MTH['Xocəsən']){const L=B.xoc1,S=B.xoc2,[x,z,h]=MTH['Xocəsən'],o=hero(x,z,1500),W=loc(x,z,h),b=bxr(o,W,h),w=0xeff0ec,H=5.6;
 slab(o.g('stone'),off(L,1.2),0,.25,0xa9a69f);walls(o.g('stone'),L,.25,H,w);sides(L,6,(V,l,q)=>{const v=bxr(o,V,q);rowf(l,3,a=>{const p=V(a,0,0);if(hyp(p[0]-x,p[2]-z)<7.5&&Math.cos(q-h)>.8)return;v('glassB',a,1,.05,2.5,3.4,.14,0xffffff)},.6)});slab(o.g('stone'),off(L,1.1),H,.5,0xf7f7f5,0xc3c6c7);
 b('stone',0,4,.9,13,4.6,2.4,0x4b565e);for(const e of[-1,1])b('stone',e*5.4,.25,.35,2.2,4,.9,0x4b565e);b('glassD',0,.25,.7,8.6,3.4,.4,0xffffff);for(let i=-4;i<=4;i++)b('steel',i*1.07,.25,.95,.1,3.4,.1,0xc3cacd);b('steel',0,2.7,.96,8.6,.1,.1,0xc3cacd);b('stone',0,4.05,2.6,14,.35,4.2,0xf7f7f5);for(const e of[-6.4,6.4])o.g('steel').cyl(...W(e,0,4.2),.16,4.1,0xb9c0c4,{n:8});b('stone',0,.02,2.6,11,.2,3.2,0xb9b6ae);
 mtr.sign('Xocəsən',...W(0,6.5,2.16),h,10,1.55);solid(off(L,.3));
 if(S){walls(o.g('stone'),S,.2,4.8,w);slab(o.g('stone'),off(S,1.4),4.8,.4,0xf7f7f5,0xc3c6c7);sides(S,6,(V,l,q)=>rowf(l,3.4,a=>bxr(o,V,q)('glassB',a,1,.05,2.7,2.9,.14,0xffffff),.6));solid(off(S,.3))}
 /* iki binanın arasında iki yol xətti */{const c=[-3243.6,-2019.7],r=Math.atan2(-.536,.844),R=loc(c[0],c[1],r),q=bxr(o,R,r);q('stone',0,.02,0,10.5,.16,74,0x8d877d);for(const e of[-2.6,2.6]){for(const s of[-.76,.76])q('steel',e+s,.2,0,.09,.16,74,0xb4babd);for(let i=-36;i<=36;i+=1.5)q('stone',e,.17,i,2.5,.09,.3,0xb8b4ab)}}
 o.end()}
};
