'use strict';
/* Metro girişləri: şüşə pavilyon, "M" nişanı və stansiyanın adı olan lövhə.
   Bütün adlar, nişan və qapı şəkli bir atlasda, bütün lövhələr bir meşdədir (bir çəkiliş çağırışı).
   sign() həm buradakı pavilyonlar, həm də bulvar.js-dəki piramidalar üçündür; done() sonda bir dəfə çağırılır. */
window.METRO=K=>{
const {T,SG,LB,cBox,cCir,RS,tex,cv,cityAdd,glow,names}=K;
const BG=0x22272c,CW=1024,CH=96,AW=2048,rows=Math.ceil(names.length/2),IY=rows*CH,AH=IY+320,DW=560,DH=304;
const roundel=(g,x,y,r)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#d8262b';g.lineWidth=r*.15;g.beginPath();g.arc(x,y,r*.86,0,7);g.stroke();g.fillStyle='#d8262b';g.font='900 '+r*1.28+'px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('M',x,y+r*.07)};
const map=tex(cv(AW,AH,g=>{g.clearRect(0,0,AW,AH);
  names.forEach((n,i)=>{const x=(i%2)*CW,y=(i>>1)*CH;g.fillStyle='#22272c';g.fillRect(x,y,CW,CH);const F=s=>'600 '+s+'px "Helvetica Neue",Arial,sans-serif';let s=74;g.font=F(s);let w=g.measureText(n).width;if(w>585){s*=585/w;g.font=F(s);w=585}
    const R=39,gap=22,x0=x+(CW-(R*2+gap+w))/2;roundel(g,x0+R,y+CH/2,R);g.font=F(s);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#f6f4ee';g.fillText(n,x0+R*2+gap,y+CH/2+3)});
  roundel(g,152,IY+156,140);
  /* giriş: işıqlı zal, aşağı enən pilləkən, şüşə qapılar */
  {const X=400,Y=IY+8,h=g.createLinearGradient(0,Y,0,Y+DH);h.addColorStop(0,'#f3e3c0');h.addColorStop(.5,'#cdb488');h.addColorStop(1,'#6d5e48');g.fillStyle=h;g.fillRect(X,Y,DW,DH);
   g.fillStyle='#fff8e4';for(let i=0;i<3;i++){const w=300-i*80;g.fillRect(X+DW/2-w/2,Y+20+i*26,w,8-i*2)}
   for(let i=0;i<9;i++){const t=i/9,w=400-t*170,y=Y+DH-10-t*140;g.fillStyle=i%2?'#8d8374':'#a59a88';g.fillRect(X+DW/2-w/2,y-16,w,17)}
   g.strokeStyle='#3a3f44';g.lineWidth=7;for(const q of[-1,1]){g.beginPath();g.moveTo(X+DW/2+q*212,Y+DH-60);g.lineTo(X+DW/2+q*112,Y+100);g.stroke()}
   g.fillStyle='#a9cbd638';g.fillRect(X,Y,DW,DH);g.fillStyle='#ffffff26';for(let i=0;i<4;i++){const x=X+i*DW/4;g.beginPath();g.moveTo(x+30,Y);g.lineTo(x+78,Y);g.lineTo(x+48,Y+DH);g.lineTo(x,Y+DH);g.fill()}
   g.fillStyle='#4b5359';for(let i=0;i<=4;i++)g.fillRect(X+Math.min(DW-9,Math.max(0,i*DW/4-5)),Y,10,DH);g.fillRect(X,Y,DW,9);g.fillRect(X,Y+DH-12,DW,12);g.fillStyle='#e4e8ea';for(const i of[1,3])for(const q of[-1,1])g.fillRect(X+i*DW/4+q*13-3,Y+130,6,74)}
}));map.anisotropy=8;
const P=[],N=[],U=[],I=[];
const quad=(x,y,z,ry,w,h,u,v,uw,vh)=>{const c=Math.cos(ry),s=Math.sin(ry),k=P.length/3;for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(x+c*a*w/2,y+b*h/2,z-s*a*w/2);N.push(s,0,c);U.push((u+(a+1)/2*uw)/AW,1-(v+(1-b)/2*vh)/AH)}I.push(k,k+1,k+2,k,k+2,k+3)};
/* (x,y,z) lövhənin mərkəzi, ry baxdığı tərəf */
const sign=(name,x,y,z,ry,w,h)=>{const i=names.indexOf(name);if(i<0)return;const px=Math.min(CW,CH*w/h);quad(x,y,z,ry,px*h/CH,h,(i%2)*CW+(CW-px)/2,(i>>1)*CH+1,px,CH-2)};
const icon=(x,y,z,ry,s)=>quad(x,y,z,ry,s,s,8,IY+12,288,288);
const STEEL=0xaeb6bb,GLASS=0x55727f;
/* p: PLACES sətri; mh yolun istiqaməti, (mrx,mrz) yoldan girişə */
const pavilion=p=>{const h=p.mh,c=Math.cos(h),s=Math.sin(h),f=(p.mrx*c-p.mrz*s)>0?-1:1,b=LB(p.x,p.z,h,SG),w=(lx,lz)=>[p.x+lx*c+lz*s,p.z-lx*s+lz*c],name=p.name.replace(' metrosu','');
  b(0,0,0,5.0,.14,7.7,0x9d978d);b(0,.14,0,4.5,.14,7.1,0xbdb6a9);
  b(0,.28,0,3.9,.75,6.4,0xd5ccba);b(0,1.03,0,3.8,1.75,6.3,GLASS);
  for(const x of[-1.9,1.9])for(let i=-3;i<=3;i++){if(x*f>0&&Math.abs(i)<2)continue;b(x,1.03,i*1.05,.12,1.75,.09,STEEL)}
  for(const z of[-3.16,3.16])for(let i=-1.5;i<=1.5;i++)b(i*1.26,1.03,z,.09,1.75,.12,STEEL);
  /* portal və qapılar */
  b(f*2.0,.28,0,.24,2.5,4.7,0x4b5359);{const q=w(f*2.15,0);quad(q[0],1.5,q[1],h+f*Math.PI/2,4.4,2.39,400,IY+8,DW,DH)}
  /* ad lövhəsi: dörd tərəfdən oxunan nazik qurşaq */
  b(f*.2,2.78,0,4.7,.05,7.4,0xc62f2f);b(f*.2,2.83,0,4.7,.76,7.4,BG);b(f*.2,3.59,0,4.9,.1,7.6,0xe9e6de);
  for(const [lx,lz,a,l] of[[f*2.59,0,h+f*Math.PI/2,6.4],[f*-2.19,0,h-f*Math.PI/2,6.4],[f*.2,3.74,h,4.4],[f*.2,-3.74,h+Math.PI,4.4]]){const q=w(lx,lz);sign(name,q[0],3.21,q[1],a,l,.6)}
  /* "M" dirəyi */
  {const q=w(f*3.0,4.5);SG.cyl(q[0],0,q[1],.09,4.1,0x59636a,{n:8,r2:.07});SG.cyl(q[0],0,q[1],.3,.18,0x9d978d,{n:10});for(const a of[0,Math.PI])icon(q[0]+Math.sin(h+a)*.04,4.6,q[1]+Math.cos(h+a)*.04,h+a,1.3);cCir(q[0],q[1],.2)}
  cBox(p.x,p.z,4.8,7.4,h);RS(p.x,p.z,9,11,h,6.5)};
/* e: real çıxış {x,z,h (önün istiqaməti),kind,name}. stair: üstü açıq pilləkən, yasil: yaşıl şüşə çardaq, arx: tağlı şüşə tunel, qapi: bina divarındakı qapı, pav: pavilyon */
const exit=e=>{if(e.kind=='pav')return pavilion({...e,name:e.name+' metrosu'});const {x,z,h,name}=e,c=Math.cos(h),s=Math.sin(h),b=LB(x,z,h,SG),w=(a,d)=>[x+a*c+d*s,z-a*s+d*c],STN=0xc9c0ae,DK=0x8a5548,tile=name=='Ulduz'?0x7a2f28:name=='Nəsimi'?0xb8a68c:STN;
  const down=(W,D)=>{/* aşağı enən pillələr: arxaya doğru tündləşir */const n=9;for(let i=0;i<n;i++){const k=1-i/n*.86,v=Math.round(170*k)<<16|Math.round(163*k)<<8|Math.round(152*k);b(0,.03+.012*(n-i),D/2-(i+.5)*D/n,W,.02,D/n,v)}},
   mast=(a,d,H=4.1)=>{const q=w(a,d);SG.cyl(q[0],0,q[1],.09,H,0x59636a,{n:8,r2:.07});SG.cyl(q[0],0,q[1],.3,.18,0x9d978d,{n:10});for(const t of[0,Math.PI])icon(q[0]+Math.sin(h+t)*.04,H+.5,q[1]+Math.cos(h+t)*.04,h+t,1.3);cCir(q[0],q[1],.2)},
   nm=(y,d,l,q=.6)=>{const p=w(0,d);sign(name,p[0],y,p[1],h,l,q)};
  if(e.kind=='stair'){down(3,7);for(const a of[-1.65,1.65]){b(a,0,0,.32,1.02,7.4,tile);b(a,1.02,0,.46,.1,7.5,0xe0d9ca);for(let i=-3;i<=3;i++)b(a,1.12,i*1.15,.07,.35,.07,0x6d5a3c);b(a,1.45,0,.09,.08,7.2,0x8a7248)}
   b(0,0,-3.55,3.6,1.02,.34,tile);b(0,.62,-2.5,3,.4,2.1,0x4a443d);b(0,1.02,-2.55,3.7,.16,2.3,0xd6cfc0);b(0,1.18,-1.55,3.7,.78,.18,tile==STN?0x55504a:tile);nm(1.57,-1.44,3.5,.62);mast(2.2,3.5);cBox(x,z,3.7,7.5,h)}
  else if(e.kind=='yasil'){down(3.3,7.4);const G1=0x3f8f6a,FR=0x2f4a3e;for(const a of[-1.9,1.9]){b(a,0,0,.4,1.1,8,DK);for(let i=-3;i<=3;i++){const H=2.7+i*.2;b(a,1.1,i*1.25,.11,H-1.1,.11,FR);if(i<3)b(a,1.1,i*1.25+.62,.05,H-1.02,1.12,G1)}}b(0,0,-3.9,4.1,1.1,.4,DK);b(0,1.1,-3.9,3.9,1.1,.06,G1);
   for(let i=0;i<8;i++){const d=-3.6+i*1.08;b(0,2.1+i*.175,d,4.5,.09,1.12,i%2?0x4fa57c:0x46976f)}b(0,3.42,4.1,4.6,.16,.16,FR);b(0,3.55,4.1,3.6,.62,.14,0xf2f0ea);nm(3.86,4.19,3.4,.58);{const q=w(0,4.12);for(const a of[-1,1]){const p=w(a*.62,4.12);icon(p[0],4.75,p[1],h,.95)}}cBox(x,z,4.4,8.2,h)}
  else if(e.kind=='arx'){down(3.6,8);const R=2.3;for(let k=0;k<=8;k+=2)for(let i=0;i<14;i++){const A=i/14*Math.PI,C=(i+1)/14*Math.PI,r=R+.05,f=(t,d)=>{const q=w(Math.cos(t)*r,-4+k+d);return[q[0],.7+Math.sin(t)*r,q[1]]};SG.q(f(A,-.09),f(A,.09),f(C,.09),f(C,-.09),0xdfe4e6,[x,.7,z])}
   const n=7;/* tağın şüşəsi: ensiz lentlər */for(let i=0;i<n*2;i++){const t0=i/(n*2)*Math.PI,t1=(i+1)/(n*2)*Math.PI,P0=w(Math.cos(t0)*R,-4),P1=w(Math.cos(t1)*R,-4),Q0=w(Math.cos(t0)*R,4),Q1=w(Math.cos(t1)*R,4),y0=.7+Math.sin(t0)*R,y1=.7+Math.sin(t1)*R;SG.q([P0[0],y0,P0[1]],[Q0[0],y0,Q0[1]],[Q1[0],y1,Q1[1]],[P1[0],y1,P1[1]],i%2?0x7fa3ad:0x8fb3bc,[x,.7,z])}
   for(const a of[-1,1])b(a*R,0,0,.3,.75,8.2,0xb5ada0);b(0,0,-4,4.6,2.6,.12,GLASS);b(0,2.72,4.05,3.9,.62,.14,BG);nm(3.03,4.14,3.7,.58);mast(3.1,4);cBox(x,z,4.9,8.2,h)}
  else{/* bina divarındakı qapı */b(0,0,0,5,4.1,.7,0xd9cfb9);b(0,0,.2,4,3,.6,0x4b5359);{const q=w(0,.53);quad(q[0],1.55,q[1],h,3.7,2.7,400,IY+8,DW,DH)}b(0,3.05,.25,4.6,.8,.6,BG);nm(3.45,.58,4.2,.68);{const q=w(0,.4);icon(q[0],4.65,q[1],h,1)}cBox(x,z,5,1,h)}
  RS(x,z,6,9,h,4.5)};
const done=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);
  const m=new T.MeshLambertMaterial({map,alphaTest:.5,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.25,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new T.Mesh(g,m);
  o.onBeforeRender=()=>{m.emissiveIntensity=.22+glow().value*.6};cityAdd(o);return o};
return{sign,icon,pavilion,exit,done,BG}};
