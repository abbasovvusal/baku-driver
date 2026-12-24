'use strict';
/* Zabrat – Maştağa və Balaxanı – Zabrat yollarının ətrafı: dəmir yolu, yüksək gərginlik xətləri və Balaxanı neft mədənləri.
   Dəmir yolu və elektrik xətlərinin yeri real xəritədəndir (osm/mastaga-yolu.js, OpenStreetMap, Overture Maps, ODbL).
   Neft quyularının dəqiq yeri xəritədə yoxdur: mancanaqlar real mədən ərazisinə bu layihə üçün düzülüb. Bütün modellər buradakı kodla qurulur.
   game.js çağırır: K = oyunun köməkçiləri, kit = bulvar.js-in qurma alətləri, C = məlumat. */
window.YOLLAR=(K,kit,C)=>{
if(!C.rail)return;
const {T,G,FL,scene,time,near,cBox,cCir,reserved,glowMat,flat,cv,tex,hyp,lerp,touch}=K,{hero,beam}=kit;
let sd=97;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
/* uzaqda çəkilməsin deyə hər şey 500 vahidlik xanalara bölünür */
const cells=new Map,cell=(x,z)=>{const i=Math.floor(x/500),j=Math.floor(z/500),k=i+'|'+j;if(!cells.has(k))cells.set(k,hero(i*500+250,j*500+250,1100));return cells.get(k)};
/* xətt üzrə hər d metrdə nöqtə */
const walk=(P,d)=>{const o=[];let l=0,n=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],L=hyp(b[0]-a[0],b[1]-a[1]);if(L<.01)continue;while(n<=l+L){const t=(n-l)/L;o.push({x:lerp(a[0],b[0],t),z:lerp(a[1],b[1],t),fx:(b[0]-a[0])/L,fz:(b[1]-a[1])/L});n+=d}l+=L}return o};
const roadE=(x,z)=>{const n=near(x,z,1);return n?n.e:99};

/* ---------- dəmir yolu: çınqıl, şpallar, relslər ---------- */
const railT=tr=>tex(cv(256,256,(g,w,h)=>{const W=tr.length>1?11:6.4,px=u=>(u/W+.5)*w;g.fillStyle='#8f887d';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.fillStyle=['#a49c8f66','#6f695f66','#b8b0a266'][i%3];g.fillRect(rn()*w,rn()*h,3,3)}
  for(const c of tr)for(let y=0;y<h;y+=32){g.fillStyle='#6b6257';g.fillRect(px(c-1.35),y+8,px(c+1.35)-px(c-1.35),12);g.fillStyle='#00000033';g.fillRect(px(c-1.35),y+20,px(c+1.35)-px(c-1.35),3)}
  for(const c of tr)for(const s of[-.76,.76]){g.fillStyle='#4a3a30';g.fillRect(px(c+s)-3,0,6,h)}}));
const TRK=[];
for(const r of C.rail){const tr=r.t>1?[-2.5,2.5]:[0],W=r.t>1?5.5:3.2,P=walk(r.p,4),f=new FL;let run=[];TRK.push({P:walk(r.p,1),tr});
  /* yol keçidində çınqıl asfaltın üstünə çıxmır, yalnız relslər keçir; körpünün altında isə davam edir */
  const free=q=>K.inGS(q.x,q.z)||[-W,0,W].every(l=>roadE(q.x-q.fz*l,q.z+q.fx*l)>.3),end=()=>{if(run.length>1)f.strip(run,-W,W,5.2);run=[]};
  for(const q of P){if(free(q))run.push(q);else end()}end();
  if(f.p.length)flat(f.geo(),new T.MeshStandardMaterial({map:railT(tr),side:2,roughness:.95,envMapIntensity:.2}),-15.7);
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],g=cell(a.x,a.z).g('steel');for(const c of tr)for(const s of[-.76,.76]){const l=c+s,y=free(a)&&free(b)?.1:.03;beam(g,[a.x-a.fz*l,y,a.z+a.fx*l],[b.x-b.fz*l,y,b.z+b.fx*l],.12,0x9a9ea3)}}
  /* kontakt şəbəkəsi dirəkləri (qoşa xətt elektrikləşdirilib) */
  if(r.t>1){const Q=walk(r.p,40);for(let i=0;i<Q.length;i++){const q=Q[i],S=[-1,1].map(s=>[q.x-q.fz*s*(W+.9),q.z+q.fx*s*(W+.9)]);if(K.inGS(q.x,q.z,14)||S.some(p=>roadE(...p)<1.5))continue;const g=cell(q.x,q.z).g('stone');for(const p of S){g.cyl(p[0],0,p[1],.2,7.6,0x8c939a,{n:6,r2:.13});cCir(p[0],p[1],.3)}beam(g,[S[0][0],7.2,S[0][1]],[S[1][0],7.2,S[1][1]],.18,0x8c939a)}}
  /* keçid: hər iki tərəfdə dayanma nişanı */
  {let on=false;for(const q of P){const c=!K.inGS(q.x,q.z)&&roadE(q.x,q.z)<0;if(c&&!on){const n=near(q.x,q.z,1),e=n&&n.edge;if(e||n)for(const s of[-1,1]){const x=q.x-q.fz*s*(W+3)-q.fx*3,z=q.z+q.fx*s*(W+3)-q.fz*3;if(roadE(x,z)<.8)continue;const g=cell(x,z).g('stone'),h=Math.atan2(-q.fz*s,q.fx*s);g.cyl(x,0,z,.07,3,0xd8dadc,{n:6});for(const a of[-1,1])beam(g,[x-q.fx*.75,2.65-a*.4,z-q.fz*.75],[x+q.fx*.75,2.65+a*.4,z+q.fz*.75],.17,0xd8262b);cCir(x,z,.25)}}on=c}}
}
/* yük qatarı: qoşa xətdə yavaş gedib-gəlir */
{const t=TRK.find(t=>t.tr.length>1);if(t){const N=9,LC=13.6,m=new G,L=[];/* teplovoz və sisternlər */
  const car=(k)=>{const g=new G;g.box(0,.62,0,2.5,.34,LC-1,0x2c2f34);for(const z of[-4.4,-2.9,2.9,4.4])for(const s of[-1,1])g.wheel(s*.76,.46,z,.44,.14,0x3a3d42,0x777c82);
    if(k){g.box(0,.96,0,2.7,.5,LC-.4,0x23262b);g.box(0,1.46,1.3,2.1,2,8.6,0x2f6b4a);g.box(0,1.46,-4.5,2.8,2.6,3,0x2f6b4a);g.box(0,2.95,-4.5,2.84,.7,2.5,0x1b2630);g.box(0,4.06,-4.5,2.5,.18,2.9,0xc9ced2);g.box(0,1.75,1.3,2.16,.22,8.7,0xe0b030)}
    else{const n=12,R=1.32,y=2.35;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,A=[Math.sin(a)*R,y+Math.cos(a)*R],B=[Math.sin(b)*R,y+Math.cos(b)*R],c=0x4a4e54;g.q([A[0],A[1],-5.9],[B[0],B[1],-5.9],[B[0],B[1],5.9],[A[0],A[1],5.9],c,[0,y,0]);for(const z of[-5.9,5.9])g.q([0,y,z],[A[0],A[1],z],[B[0],B[1],z],[0,y,z],c,[0,y,0])}g.cyl(0,3.5,0,.45,.4,0x3a3d42,{n:10})}return g.geo()};
  const mat=glowMat(.05),lo=new T.Mesh(car(1),mat),tk=new T.InstancedMesh(car(0),mat,N);lo.castShadow=tk.castShadow=true;lo.receiveShadow=tk.receiveShadow=true;tk.frustumCulled=false;scene.add(lo,tk);if(location.hash=='#test')window.__qatar=tk;
  const D=new T.Object3D,LN=t.P.length-1,TL=(N+1)*LC,R0=TL+8,R1=LN-8,V=9,TT=(R1-R0)/V,PA=18,at=(s,l)=>{const i=Math.max(1,Math.min(LN-1,Math.floor(s))),a=t.P[i],b=t.P[i+1],u=s-i;return[lerp(a.x,b.x,u)-a.fz*l,lerp(a.z,b.z,u)+a.fx*l]},
  put=(s)=>{const a=at(s-4,2.5),b=at(s+4,2.5);D.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);D.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);D.updateMatrix();return D.matrix},M=t.P[LN>>1];
  K.each.push((x,z)=>{const v=hyp(x-M.x,z-M.z)<1000;lo.visible=tk.visible=v;if(!v)return;const u=time.value%(2*(TT+PA)),k=u<TT?u/TT:u<TT+PA?1:u<2*TT+PA?1-(u-TT-PA)/TT:0,s=lerp(R0,R1,k*k*(3-2*k));lo.matrixAutoUpdate=false;lo.matrix.copy(put(s-LC/2));lo.matrix.multiply(D.matrix.makeRotationY(Math.PI));lo.matrixWorldNeedsUpdate=true;lo.updateMatrixWorld(true);for(let i=0;i<N;i++)tk.setMatrixAt(i,put(s-LC*(i+1.5)));tk.instanceMatrix.needsUpdate=true})}}

/* ---------- yüksək gərginlik xətləri ---------- */
{const H=21,I=0xa3a9ad,A=[[12.6,3.4],[15.6,4.4],[18.6,3]];
 for(const L of C.hv){const n=L.length,F=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]}),
   pt=(i,l,y)=>[L[i][0]-F[i][1]*l,y,L[i][1]+F[i][0]*l];
  L.forEach((p,i)=>{const g=cell(p[0],p[1]).g('steel'),[fx,fz]=F[i],q=(a,b,y,w)=>[p[0]-fz*a*w+fx*b*w,y,p[1]+fx*a*w+fz*b*w],Y=[0,4.5,8.5,12,H],W=[1.9,1.42,1.02,.66,.16];
   for(let k=0;k<4;k++)for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){beam(g,q(a,b,Y[k],W[k]),q(a,b,Y[k+1],W[k+1]),.17,I);if(k<3){const [c,d]=a==b?[a,-b]:[-a,b];beam(g,q(a,b,Y[k],W[k]),q(c,d,Y[k+1],W[k+1]),.09,I)}}
   for(const [y,l] of A)for(const s of[-1,1]){beam(g,pt(i,0,y+.55),pt(i,s*l,y),.12,I);beam(g,pt(i,0,y-.35),pt(i,s*l,y),.12,I);beam(g,pt(i,s*l,y),pt(i,s*l,y-1.1),.16,0x6b4a3a)}
   cBox(p[0],p[1],3.9,3.9,Math.atan2(fx,fz));reserved.push({x:p[0],z:p[1],r:3.5});
   if(i<n-1){const g2=cell(p[0],p[1]).g('steel'),S=touch?4:6;for(const [y,l] of A)for(const s of[-1,1]){let a=pt(i,s*l,y-1.1);const e=pt(i+1,s*l,y-1.1),d=hyp(e[0]-a[0],e[2]-a[2]),sag=Math.min(4.5,d*d/2600),b0=a;for(let k=1;k<=S;k++){const u=k/S,b=[lerp(b0[0],e[0],u),y-1.1-sag*4*u*(1-u),lerp(b0[2],e[2],u)];beam(g2,a,b,.06,0x4a4f55);a=b}}}})}}

/* ---------- Balaxanı neft mədənləri: mancanaq dəzgahları ---------- */
{const N=C.oil.length;if(N){const B=0x35506b,Y=0xc9942e,R=0x8c4a2f,st=new G,bm=new G,cr=new G;
 /* özül, dirək (ox hündürlüyü 4.6), reduktor və mühərrik, quyu ağzı (z=+3.1) */
 st.box(0,0,-.6,2.2,.3,7.6,0xaaa391);for(const s of[-1,1]){beam(st,[s*.95,.3,1.15],[s*.18,4.5,.1],.2,B);beam(st,[s*.95,.3,-1],[s*.18,4.5,-.1],.2,B)}beam(st,[-.72,1.6,.7],[.72,1.6,.7],.12,B);st.box(0,.3,-2.6,.9,1.25,1.3,B);st.box(0,.3,-3.9,.9,.8,.9,R);st.cyl(0,0,3.1,.42,.35,0x6a6660,{n:10});st.cyl(0,.3,3.1,.16,1.1,R,{n:8});st.box(.42,.75,3.1,.8,.16,.16,R);
 /* balansir: ox (0,0,0), baş z=+3, arxa ucu z=-2.6 */
 beam(bm,[0,.12,-2.7],[0,.12,2.75],.36,Y);for(let i=0;i<5;i++){const a=-.52+i*.26,b=a+.26;beam(bm,[0,Math.sin(a)*3.1+.12,Math.cos(a)*3.1],[0,Math.sin(b)*3.1+.12,Math.cos(b)*3.1],.42,Y)}beam(bm,[0,.12,2.4],[0,-1.4,2.7],.22,Y);beam(bm,[0,.12,2.4],[0,1.6,2.7],.22,Y);
 /* çarxqolu və əks yük: ox (0,0,0) */
 for(const s of[-.62,.62]){beam(cr,[s,-.35,0],[s,1.55,0],.2,B);cr.box(s,-1.35,0,.26,1.05,1.2,0x3a3d42)}
 const mat=glowMat(.03),mk=(g,n)=>{const m=new T.InstancedMesh(g.geo(),mat,n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return m},rod=new G;rod.box(0,-1,0,.07,1,.07,0xc9ced2);const pit=new G;pit.box(0,-1,0,.13,1,.13,B);
 const S=mk(st,N),W=mk(bm,N),Q=mk(cr,N),Rd=mk(rod,N),Pt=mk(pit,N*2),D=new T.Object3D;let cx=0,cz=0;const J=C.oil.map(o=>{cx+=o[0]/N;cz+=o[1]/N;const c=Math.cos(o[2]),s=Math.sin(o[2]);cBox(o[0]-s*.4,o[1]-c*.4,2.4,8,o[2]);reserved.push({x:o[0],z:o[1],r:6});return{x:o[0],z:o[1],h:o[2],c,s,p:rn()*6.28,v:rn()<.18?0:.85+rn()*.5}});
 D.rotation.order='YXZ';J.forEach((j,i)=>{D.position.set(j.x,0,j.z);D.rotation.set(0,j.h,0);D.scale.set(1,1,1);D.updateMatrix();S.setMatrixAt(i,D.matrix)});
 const put=(M,i,j,x,y,z,rx,sy)=>{D.position.set(j.x+j.c*x+j.s*z,y,j.z-j.s*x+j.c*z);D.rotation.set(rx,j.h,0);D.scale.set(1,sy,1);D.updateMatrix();M.setMatrixAt(i,D.matrix)};
 /* sxem: çarxqolunun ucu arxa ucu qaldırıb-endirir, baş quyu ştanqını çəkir */
 const upd=(i)=>{const j=J[i],a=j.p+time.value*j.v,ky=1.75+Math.cos(a)*1.15,kz=-2.6+Math.sin(a)*1.15,tl=.2*Math.cos(a);put(W,i,j,0,4.6,0,tl,1);put(Q,i,j,0,1.75,-2.6,a,1);const ry=4.72+Math.sin(tl)*2.7,rz=-Math.cos(tl)*2.7,hy=4.6-Math.sin(tl)*3+.1;put(Rd,i,j,0,hy,3.1,0,Math.max(.3,hy-1.3));const L=hyp(ry-ky,rz-kz),an=Math.atan2(rz-kz,ry-ky);for(const s of[0,1])put(Pt,i*2+s,j,s?.62:-.62,ry,rz,an,L)};
 for(let i=0;i<N;i++)upd(i);const all=[S,W,Q,Rd,Pt];
 K.each.push((x,z)=>{const v=hyp(x-cx,z-cz)<(touch?900:1200);for(const m of all)m.visible=v;if(!v)return;let ch=false;for(let i=0;i<N;i++)if(J[i].v&&hyp(J[i].x-x,J[i].z-z)<(touch?260:420)){upd(i);ch=true}if(ch)for(const m of[W,Q,Rd,Pt])m.instanceMatrix.needsUpdate=true})}}
for(const o of cells.values())o.end();
};
