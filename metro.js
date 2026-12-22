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
const done=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);
  const m=new T.MeshLambertMaterial({map,alphaTest:.5,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.25,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new T.Mesh(g,m);
  o.onBeforeRender=()=>{m.emissiveIntensity=.22+glow().value*.6};cityAdd(o);return o};
return{sign,icon,pavilion,done,BG}};
