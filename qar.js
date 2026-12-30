'use strict';
/* QIŞ YOLLARI: yol kənarına yığılmış qar təpəcikləri, qar kürüyən maşının bıçağı və qara qum/duz səpəni, səpilən dənələr və arxada qalan iz.
   game.js çağırır: K = oyunun köməkçiləri. Örtüyün özü (asfaltdakı nazik qar, kənardakı ağ zolaq) fesil.js-dəki kölgələndiricidədir. */
window.QAR=K=>{
const {T,scene,edges,roads,along,near,inJ,gsLen,surfY,scJT,clamp,hyp,touch,nvBox,nvS,nvJoin,wxMat,wxMesh,MR}=K,Q=touch?.6:1;

/* ---------- maşının hissələri: bıçaq qarı sağa (səkiyə) itələyir, ona görə sağ ucu geridədir ---------- */
const paint=(g,c,a)=>{const n=g.attributes.position.count,q=new T.Color(c).convertSRGBToLinear(),C=new Float32Array(n*3);for(let i=0;i<n;i++)C.set([q.r,q.g,q.b],i*3);g.setAttribute('color',new T.BufferAttribute(C,3));g.deleteAttribute('uv');return nvS(g,()=>a)};
const blade=()=>{const B=[],P=[.17,.08,.02,0,.03,.1];/* əyri bıçaq: üst-üstə zolaqlar */
  P.forEach((z,i)=>B.push([-1.55,.16+i*.15,z,1.55,.16+(i+1)*.15+.004,z+.06,i==5?0xf2f2ee:0xf8c24d,30]));
  B.push([-1.55,.05,.19,1.55,.17,.23,0x17181a,55]);for(const x of[-1.5,-.75,0,.75,1.45])B.push([x,.2,-.09,x+.06,.98,.02,0x2c3035,40]);
  for(const s of[-1,1])B.push([s*1.52-.025,.95,.1,s*1.52+.025,1.55,.14,0xf2f2ee,30],[s*1.52-.027,1.15,.098,s*1.52+.027,1.35,.142,0xc8201c,30]);
  return nvBox(B)};
const parts=X=>{const m=new T.Matrix4().makeRotationY(-.3);m.setPosition(0,0,4.32);
  const heap=new T.SphereGeometry(1,14,6,0,Math.PI*2,0,Math.PI/2);{const p=heap.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i);p.setXYZ(i,clamp(x*1.35,-1.1,1.1),y*(.62+.1*Math.sin(x*7+z*5)),clamp(z*2.9,-2.6,2.6))}heap.computeVertexNormals()}
  const disc=new T.CylinderGeometry(.36,.36,.06,14),B=[[-.4,.45,3.6,.4,.62,4.3,0x26292d,40],[-.62,.5,3.7,-.5,.95,4.2,0x26292d,40],[.5,.5,3.7,.62,.95,4.2,0x26292d,40],
    [-.95,.95,-4.12,.95,1.5,-3.8,0xf8c24d,30],[-.3,.5,-4.2,.3,.96,-3.86,0x3a3f45,60],[-.03,.42,-4.24,.03,.5,-4.18,0x17181a,50]];
  for(let i=0;i<8;i++)B.push([-.95+i*.2375,1.52,-3.86,-.95+(i+1)*.2375,1.72,-3.82,i%2?0xf2f2ee:0xc8201c,28]);
  return nvJoin([[X.tip],[paint(heap,0x1d1a17,62),new T.Matrix4().makeTranslation(0,K.heapY||1.95,-.8)],[nvBox(B)],[blade(),m],[paint(disc,0x8b9299,96),new T.Matrix4().makeTranslation(0,.4,-4.2)]])};

/* ---------- yol kənarındakı qar təpəcikləri: hər küçə üçün bir dəfə hesablanır, yalnız oyunçunun ətrafında çəkilir ---------- */
const NB=touch?700:1500,RB=touch?80:125,uK={value:0};
const mound=(()=>{const g0=new T.IcosahedronGeometry(1,1),P0=g0.attributes.position.array,U=[];for(let i=0;i<P0.length;i+=9)if(Math.max(P0[i+1],P0[i+4],P0[i+7])>.05)for(let j=0;j<9;j++)U.push(P0[i+j]);const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(U,3)),p=g.attributes.position;const h=(x,y,z)=>{const s=Math.sin(x*12.9+y*78.2+z*37.7)*43758.5;return s-Math.floor(s)};const C=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const r=.74+.4*h(x.toFixed(2)*1,y.toFixed(2)*1,z.toFixed(2)*1);x*=r;z*=r;y=Math.max(-.02,y*r);p.setXYZ(i,x,y,z);const k=.62+.38*clamp(y*2.4,0,1);C.set([k*.98,k,k*1.05],i*3)}
  g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();/* kənarlar hamar görünsün */const N=g.attributes.normal,M={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();const a=M[k]||(M[k]=[0,0,0]);a[0]+=N.getX(i);a[1]+=N.getY(i);a[2]+=N.getZ(i)}
  for(let i=0;i<p.count;i++){const a=M[[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join()],l=Math.hypot(...a)||1;N.setXYZ(i,a[0]/l*.8+N.getX(i)*.2,a[1]/l*.8+N.getY(i)*.2,a[2]/l*.8+N.getZ(i)*.2)}return g})();
const mM=new T.MeshLambertMaterial({color:new T.Color(.56,.6,.66),vertexColors:true});mM.onBeforeCompile=q=>{q.uniforms.uK=uK;q.vertexShader='uniform float uK;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.y*=uK;transformed.xz*=.55+.45*uK;')};
const bank=new T.InstancedMesh(mound,mM,NB);bank.frustumCulled=false;bank.receiveShadow=true;bank.count=0;bank.visible=false;scene.add(bank);
const EC=160,eH=new Map;for(const e of edges)for(let s=0;s<=e.len+20;s+=40){const o=along(e,Math.min(s,e.len),{}),k=Math.floor(o.x/EC)*4096+Math.floor(o.z/EC);let L=eH.get(k);if(!L)eH.set(k,L=new Set);L.add(e)}
const o1={},mk=e=>{const r=roads[e.road],A=[];if(r.rmp||e.half<2.4)return new Float32Array(0);let sd=(e.id||1)*7919%233280;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(const sg of[-1,1])for(let s=(scJT(e,-1)||1)+2;s<e.len-(scJT(e,1)||1)-2;s+=1.7+rn()*1.1){if(rn()<.1)continue;const o=along(e,s,o1),of=(e.half-.2+rn()*.42)*sg,x=o.x-o.fz*of,z=o.z+o.fx*of;if(inJ(x,z)||gsLen(x,z)||Math.abs(surfY(x,z,0))>.04)continue;const n=near(x,z,1);if(n&&n.e<-.75)continue;
    A.push(x,z,Math.atan2(o.fx,o.fz)+(rn()-.5)*.4,.36+rn()*.3,.13+rn()*rn()*.4,1.15+rn()*.8)}
  return new Float32Array(A)};
const dm=new T.Object3D;let bx=1e9,bz=1e9,pend=null;
const bankPut=(x,z)=>{if(!pend&&hyp(x-bx,z-bz)<22)return;if(!pend){const S=new Set;for(let i=Math.floor((x-RB)/EC);i<=Math.floor((x+RB)/EC);i++)for(let j=Math.floor((z-RB)/EC);j<=Math.floor((z+RB)/EC);j++)for(const e of eH.get(i*4096+j)||[])S.add(e);pend=[...S]}
  /* yeni küçələr hissə-hissə hesablanır ki, kadr ilişməsin */
  const t=performance.now();for(const e of pend)if(!e.qb){e.qb=mk(e);if(performance.now()-t>1.5)return}
  let n=0;const D=[];for(const e of pend){const A=e.qb;for(let i=0;i<A.length;i+=6){const d=(A[i]-x)**2+(A[i+1]-z)**2;if(d<RB*RB)D.push([d,A,i])}}if(D.length>NB){D.sort((a,b)=>a[0]-b[0]);D.length=NB}
  for(const [d,A,i] of D){dm.position.set(A[i],.02,A[i+1]);dm.rotation.set(0,A[i+2],0);const f=1-clamp((Math.sqrt(d)/RB-.8)*5,0,1);dm.scale.set(A[i+3],A[i+4]*(.15+.85*f),A[i+5]);dm.updateMatrix();bank.setMatrixAt(n++,dm.matrix)}
  bank.count=n;bank.instanceMatrix.needsUpdate=true;bx=x;bz=z;pend=null};

/* ---------- arxada qalan iz: açılmış asfalt və üstünə səpilmiş dənələr ---------- */
const NT=Math.round(260*Q),TL=75,tq=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);tq.setAttribute('aB',new T.InstancedBufferAttribute(new Float32Array(NT),1).setUsage(T.DynamicDrawUsage));
const uT={value:0},tM=new T.MeshLambertMaterial({color:0xffffff,blending:T.CustomBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
tM.onBeforeCompile=q=>{q.uniforms.uT=uT;q.vertexShader='attribute float aB;uniform float uT;varying float vF;varying vec2 vP;varying vec2 vL;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vL=position.xz;vP=(instanceMatrix*vec4(position,1.)).xz;float ag=uT-aB;vF=smoothstep(0.,1.1,ag)*(1.-smoothstep(${(TL*.55).toFixed(1)},${TL.toFixed(1)},ag));`);
q.fragmentShader='varying float vF;varying vec2 vP;varying vec2 vL;float qh(vec2 p){p=fract(p*vec2(.1031,.1197));p+=dot(p,p.yx+33.3);return fract(p.x*p.y*7.);}\n'+q.fragmentShader.replace('#include <color_fragment>',`
vec2 g=vP*17.;float fw=max(fwidth(g.x),fwidth(g.y)),h=qh(floor(g)),ed=1.-smoothstep(.3,.5,abs(vL.x)),r=length(fract(g)-.5),sp=step(1.-.42*ed,h)*(1.-smoothstep(.3,.45,r));sp=mix(sp,.17*ed,smoothstep(.5,1.4,fw));
float w=(1.-smoothstep(.2,.36,abs(vL.x)))*.32;float hs=qh(floor(g)+7.);vec3 gc=hs>.8?vec3(.5):vec3(.022,.019,.016);diffuseColor=vec4(mix(vec3(.05,.052,.056),gc,sp),max(w,sp)*vF);`)};
const trl=new T.InstancedMesh(tq,tM,NT);trl.frustumCulled=false;trl.receiveShadow=true;trl.renderOrder=-9.7;trl.count=0;trl.visible=false;scene.add(trl);const tP=[];let tI=0;
const trail=(x,z,h,y,t)=>{const i=tI;tI=(tI+1)%NT;dm.position.set(x,y+.03,z);dm.rotation.set(0,h,0);dm.scale.set(5,1,2.3);dm.updateMatrix();trl.setMatrixAt(i,dm.matrix);tq.attributes.aB.array[i]=t;tq.attributes.aB.needsUpdate=true;trl.instanceMatrix.needsUpdate=true;trl.count=Math.max(trl.count,i+1);tP[i]=[x,z,t]};

/* ---------- uçan dənələr (qara qum, duz) və bıçaqdan sovrulan qar ---------- */
const NG=Math.round(800*Q),gP=new Float32Array(NG*4),gC=new Float32Array(NG*2),gV=new Float32Array(NG*4),gg=new T.InstancedBufferGeometry;let gI=0;
gg.setIndex([0,1,2,0,2,3]);gg.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));gg.setAttribute('aP',new T.InstancedBufferAttribute(gP,4).setUsage(T.DynamicDrawUsage));gg.setAttribute('aC',new T.InstancedBufferAttribute(gC,2).setUsage(T.DynamicDrawUsage));gg.instanceCount=NG;
const gU={uCol:{value:new T.Color(1,1,1)}},gM=wxMesh(gg,wxMat(gU,`attribute vec4 aP;attribute vec2 aC;varying vec2 vQ;varying vec2 vC;
void main(){vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vQ=position.xy;vC=aC;float d=length(cameraPosition-aP.xyz),s=max(aP.w,step(aP.w,.1)*d*.0014);
gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+(rt*position.x+up*position.y)*s,1.);if(aC.y<.004)gl_Position=vec4(2.,2.,2.,1.);}`,`uniform vec3 uCol;varying vec2 vQ;varying vec2 vC;
void main(){float r=dot(vQ,vQ);gl_FragColor=vec4(uCol*vC.x,vC.y*max(0.,1.-r));`),5);gM.visible=false;
let any=false;const grain=(x,y,z,vx,vy,vz,s,c,a,l)=>{any=true;const i=gI,b=i*4;gI=(gI+1)%NG;gP.set([x,y,z,s],b);gV.set([vx,vy,vz,l],b);gC[i*2]=c;gC[i*2+1]=a};
const grStep=dt=>{if(!any&&!gM.visible)return;any=false;for(let i=0;i<NG;i++){const b=i*4;if(gV[b+3]<=0)continue;any=true;const sn=gP[b+3]>.1;gV[b+3]-=dt;if(gV[b+3]<=0){gC[i*2+1]=0;continue}gV[b+1]-=(sn?5:9.8)*dt;for(let j=0;j<3;j++)gP[b+j]+=gV[b+j]*dt;if(sn){gP[b+3]+=dt*.9;gC[i*2+1]=Math.min(gC[i*2+1],gV[b+3]*.6)}
    if(gP[b+1]<.05&&gV[b+1]<0){gP[b+1]=.05;gV[b]*=.4;gV[b+1]=0;gV[b+2]*=.4}}gg.attributes.aP.needsUpdate=gg.attributes.aC.needsUpdate=true;gM.visible=any};
const cnt=n=>{const m=n|0;return m+(Math.random()<n-m?1:0)};
/* işləyən maşın: c = {x,z,h,v,y} */
const work=(c,dt,sn,cx,cz,t)=>{const fx=Math.sin(c.h),fz=Math.cos(c.h),y=c.y||0;if(c.v<1.2)return;if(c.qx===undefined||hyp(c.x-c.qx,c.z-c.qz)>=2){c.qx=c.x;c.qz=c.z;trail(c.x-fx*4.6,c.z-fz*4.6,c.h,y,t)}
  if(Math.abs(c.x-cx)>75||Math.abs(c.z-cz)>75)return;const bx_=c.x-fx*4.25,bz_=c.z-fz*4.25;
  for(let n=cnt(230*Q*dt);n--;){const a=MR(-1.35,1.35),v=MR(1.5,4.6),dx=-fx*Math.cos(a)+fz*Math.sin(a),dz=-fz*Math.cos(a)-fx*Math.sin(a);grain(bx_+dx*.3,y+.45,bz_+dz*.3,dx*v+fx*c.v*.25,MR(.2,1.6),dz*v+fz*c.v*.25,MR(.018,.042),Math.random()<.3?.8:.06,1,MR(.6,1.1))}
  /* bıçağın sağ ucundan qar */if(sn>.25){const rx=-fz,rz=fx;for(let n=cnt(130*Q*Math.min(1.4,c.v/6)*sn*dt);n--;){const l=MR(.5,1.5),f=4.45-l*.31;grain(c.x+fx*f+rx*l,y+MR(.15,.6),c.z+fz*f+rz*l,rx*MR(1.2,3.6)+fx*c.v*.45,MR(.8,3.2),rz*MR(1.2,3.6)+fz*c.v*.45,MR(.14,.36),1,.75,MR(.6,1.2))}}};
return{parts,bank,trl,work,
  step(dt,x,z,rc,run,fc,gl){mM.color.setRGB(.56*(1-.2*gl),.6*(1-.3*gl),.66*(1-.54*gl));uK.value=clamp((rc-.12)/.5,0,1.15);bank.visible=uK.value>.03;if(bank.visible)bankPut(x,z);if(run){uT.value+=dt;grStep(dt)}gU.uCol.value.copy(fc).multiplyScalar(1.15);trl.visible=trl.count>0;if(trl.visible&&!tP.some(q=>uT.value-q[2]<TL)){trl.count=0;tI=0;tP.length=0}},
  get t(){return uT.value},
  /* (x,z) təzə səpilmiş yerdədirsə 1 */
  grit:(x,z)=>{for(const q of tP)if(Math.abs(q[0]-x)<2.2&&Math.abs(q[1]-z)<2.2&&uT.value-q[2]<TL*.8)return 1;return 0},
  clear(){bx=1e9;pend=null}}};
