'use strict';
/* Heydər Əliyev prospekti: orta zolaqdakı qoşa fənərlər, şam zolağı, Keşlə dəmir yolu, Koroğlunun asma körpüsü və prospektin qüllələri.
   Konturlar: osm/avenue.js (OpenStreetMap, Overture Maps, ODbL). Bütün modellər bu fayldakı kodla qurulur.
   game.js çağırır: K = oyunun köməkçiləri, kit = bulvar.js-in qurma alətləri, C = konturlar. */
window.PROSPEKT=(K,kit,C)=>{
const {T,G,FL,scene,time,near,inJ,inGS,GS,gsHs,cBox,cCir,reserved,lampP,lampH,put,TY,prop,seatTree,glowMat,flat,cv,tex,hyp,lerp,clamp,touch,road,roadAt}=K;
const {hero,beam,cen,off,walls,cap,slab,solid,axis}=kit,TAU=Math.PI*2,LQ=touch?.6:1,seg=n=>Math.max(6,Math.round(n*LQ));
let sd=313;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;

/* ---------- qoşa fənərlər ---------- */
{const g=new G,I=0x23262b;g.cyl(0,0,0,.62,.5,I,{n:8,r2:.5});g.cyl(0,.5,0,.4,.9,I,{n:8,r2:.3});g.cyl(0,1.4,0,.2,.35,0x9a7b3a,{n:8,r2:.2});g.cyl(0,1.75,0,.17,6.3,I,{n:8,r2:.1});g.blob(0,8.15,0,.24,I,1);g.cyl(0,8.2,0,.07,1.1,I,{n:6,r2:.02});
 for(const s of[-1,1]){let p=null;for(let i=0;i<=7;i++){const a=i/7*Math.PI,q=[s*(1.05-Math.cos(a)*1.05),7.55+Math.sin(a)*1.05,0];if(p)beam(g,p,q,.1,I);p=q}p=null;for(let i=0;i<=5;i++){const a=i/5*4.4,r=.42-i*.05,q=[s*(.62+Math.cos(a)*r),7.7+Math.sin(a)*r,0];if(p)beam(g,p,q,.06,I);p=q}
  g.cyl(s*2.1,7.2,0,.3,.36,I,{n:8,r2:.1});g.cyl(s*2.1,6.78,0,.42,.42,0xfff0c8,{n:8,r2:.3})}
 TY.avf={geo:g.geo(),m:glowMat(.8)}}
const q={},L=roadAt(road,0,q)&&road.len||road.len;
for(let s=14;s<L-10;s+=31){roadAt(road,s,q);if(inJ(q.x,q.z)||inGS(q.x,q.z,3))continue;const h=Math.atan2(q.fx,q.fz),e=prop('avf',q.x,q.z,h,{r:.4,m:.5,brk:9,pole:1,kind:'metal'});e.lamp=lampP.length/3;e.ly=7;
  for(const l of[-7,7]){lampP.push(q.x-q.fz*l,7.2,q.z+q.fx*l);lampH.push(h+(l>0?-1:1)*Math.PI/2)}}
/* prospektlə köməkçi yol arasında (və səkinin kənarında) həmişəyaşıl zolaq */
for(const sg of[-1,1])for(let s=8;s<L-6;s+=touch?9:6.5){roadAt(road,s,q);if(q.x>5320)break;const l=sg*(road.w/2+2.05),x=q.x-q.fz*l,z=q.z+q.fx*l,n=near(x,z,1);if(inJ(x,z)||n&&n.e<1.5||rn()<.1)continue;seatTree(x,z,rn()<.62?'pine':'bush',new T.Color(.42,.62,.56))}

/* ---------- Keşlə: dəmir yolu prospektin üstündən ---------- */
{const X=2282,Z=-1964,fx=.52,fz=.8542,rx=-fz,rz=fx,at=(s,l=0)=>({x:X+fx*s+rx*l,z:Z+fz*s+rz*l}),S0=-180,S1=250,tr=[-7.5,-2.5,2.5,7.5],st0=[];
 const t=tex(cv(512,256,(g,w,h)=>{g.fillStyle='#8f887d';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=['#a49c8f66','#6f695f66','#b8b0a266'][i%3];g.fillRect(rn()*w,rn()*h,3,3)}const px=u=>(u/22+.5)*w;for(const c of tr)for(let y=0;y<h;y+=32){g.fillStyle='#6b6257';g.fillRect(px(c-1.35),y+6,px(c+1.35)-px(c-1.35),12);g.fillStyle='#00000033';g.fillRect(px(c-1.35),y+18,px(c+1.35)-px(c-1.35),3)}for(const c of tr)for(const s of[-.76,.76]){g.fillStyle='#4a3a30';g.fillRect(px(c+s)-3,0,6,h);g.fillStyle='#d5d8da';g.fillRect(px(c+s)-1.2,0,2.4,h)}}));
 const f=new FL,pts=[];for(let s=S0;s<=S1;s+=10)pts.push(at(s));f.strip(pts,-11,11,5.2);const b=new FL;b.strip([at(-20),at(0),at(20)],-14.2,28.2,5);
 flat(b.geo(),new T.MeshLambertMaterial({color:0xa59c8d,side:2}),-14.6);flat(f.geo(),new T.MeshStandardMaterial({map:t,side:2,roughness:.95,envMapIntensity:.2}),-14.5);
 /* Xalıq Abbasov küçəsi də tunelin üstündən keçir: səki və asfalt örtüyün üstündə yenidən çəkilir */
 {const e=K.edges.find(e=>e.a=='xab'&&e.b=='g379'||e.a=='g379'&&e.b=='xab');if(e){const c=e.pts.map((p,i)=>i).filter(i=>Math.abs((e.pts[i].x-X)*fx+(e.pts[i].z-Z)*fz)<21),P=e.pts.slice(Math.max(0,c[0]-1),c.at(-1)+2),sw=new FL,as=new FL;sw.strip(P,-e.half-2,e.half+2,5);as.strip(P,-e.half,e.half,12);flat(sw.geo(),K.wL(K.tPlaza,.2),-14.58);flat(as.geo(),K.rgM[e.half*2],-14.56);
  /* yol ilə relslər arasında hasar tunelin üstündə də davam edir */for(const s of[-18,-6,6,18]){const p=at(s,11.4);st0.push([p,s])}}}
 const o=hero(X,Z,900),st=o.g('stone'),se=o.g('steel'),h=Math.atan2(fx,fz);
 /* relslər */for(const c of tr)for(const s of[-.76,.76]){const a=at(S0,c+s),e=at(S1,c+s);beam(se,[a.x,.1,a.z],[e.x,.1,e.z],.13,0x9a9ea3)}
 for(const [p,s] of st0){st.box(p.x,0,p.z,.22,1.5,11.7,0xcfc6b4,{r:h});cBox(p.x,p.z,.6,12,h)}
 /* hasar: maşın yolun üstünə çıxmır */for(const sg of[-1,1])for(let s=S0;s<S1;s+=12){const p=at(s+6,sg*11.4);if(Math.abs(s+6)<24)continue;st.box(p.x,0,p.z,.22,1.5,11.7,0xcfc6b4,{r:h});for(const e of[-1,1]){const q2=at(s+6+e*5.9,sg*11.4);st.box(q2.x,0,q2.z,.4,1.9,.4,0xb9ae99,{r:h})}cBox(p.x,p.z,.6,12,h)}
 for(const s of[S0,S1]){const p=at(s);st.box(p.x,0,p.z,23,1.5,.4,0xcfc6b4,{r:h});cBox(p.x,p.z,23,1,h);for(const c of tr){const q2=at(s-Math.sign(s)*3,c);st.box(q2.x,0,q2.z,2.4,1.2,.7,0xb3262a,{r:h})}}
 /* kontakt şəbəkəsi */for(let s=S0+14;s<S1;s+=44){if(Math.abs(s)<16)continue;const a=at(s,-10.6),e=at(s,10.6);for(const p of[a,e])st.cyl(p.x,0,p.z,.22,8.4,0x8c939a,{n:6,r2:.14});beam(st,[a.x,8,a.z],[e.x,8,e.z],.2,0x8c939a)}
 for(const c of tr){const a=at(S0+14,c),e=at(S1-6,c);beam(se,[a.x,6.6,a.z],[e.x,6.6,e.z],.05,0x3b3f45);beam(se,[a.x,7.7,a.z],[e.x,7.7,e.z],.05,0x3b3f45)}
 for(let s=S0;s<=S1;s+=22)reserved.push({x:at(s).x,z:at(s).z,r:13});o.end();
 /* elektrik qatarı: qıraqdan-qırağa gedir, axırda dayanır */
 const m=new G,gl=new G,N=5,LC=21;for(let i=0;i<N;i++){const z=(i-(N-1)/2)*(LC+.7),W=0xeef0f1,B=0x1d4f9c;m.box(0,.55,z,2.5,.5,LC-1.5,0x2c2f34);m.box(0,1.05,z,2.9,.75,LC,B);m.box(0,1.8,z,2.9,.18,LC,0xd8262b);m.box(0,1.98,z,2.9,1.75,LC,W,{w2:2.8});m.box(0,3.73,z,2.8,.42,LC,0xc9ced2,{w2:1.9});
   for(const sx of[-1,1]){gl.box(sx*1.42,2.25,z,.08,.85,LC-2.6,0x2b3a46);for(const dz of[-6,0,6])m.box(sx*1.45,1.15,z+dz,.06,2.3,1.3,0xb9c4cc)}for(const w of[-7.4,-5.2,5.2,7.4])for(const sx of[-1,1])m.wheel(sx*.76,.52,z+w,.46,.14,0x3a3d42,0x777c82);if(i%2==0){beam(m,[0,4.1,z-1.4],[0,5.3,z+.2],.08,0x444a50);beam(m,[0,5.3,z+.2],[0,6.5,z-1],.08,0x444a50);m.box(0,6.48,z-1,1.7,.06,.2,0x444a50)}}
 for(const s of[-1,1]){const z=s*(N*(LC+.7)/2-.3);gl.box(0,2.35,z,2.5,1.05,.12,0x1b2630);for(const sx of[-.95,.95])gl.box(sx,1.25,z+s*.03,.36,.22,.12,0xfff1c4)}
 const tg=new T.Group,a=new T.Mesh(m.geo(),glowMat(.05)),w=new T.Mesh(gl.geo(),glowMat(.9));a.castShadow=true;a.receiveShadow=true;tg.add(a,w);scene.add(tg);tg.rotation.y=h;
 const R0=S0+62,R1=S1-60,P_=30,D_=14,pos=()=>{const u=time.value%(2*(P_+D_)),v=u<P_?u/P_:u<P_+D_?1:u<2*P_+D_?1-(u-P_-D_)/P_:0,e=v*v*(3-2*v),p=at(lerp(R0,R1,e),2.5);tg.position.set(p.x,0,p.z)};pos();
 K.each.push((x,z)=>{const v=hyp(x-X,z-Z)<900;tg.visible=v;if(v)pos()})}

/* ---------- Koroğlu: 98 metrlik pilonlu asma körpü (52 kanat) ---------- */
{const g=GS.find(g=>g.k=='kor');if(g){const P=g.p,i0=P.findIndex(p=>p.s>=0),sg=hyp(P[i0+12].x-5490,P[i0+12].z+3970)<hyp(P[i0-12].x-5490,P[i0-12].z+3970)?1:-1;
 const at=s=>{const i=clamp((s-P[0].s)/3,0,P.length-1.001),k=i|0,t=i-k,a=P[k],b=P[k+1];return{x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),rx:a.rx,rz:a.rz,fx:a.fx,fz:a.fz}},S=sg*74,c=at(S),H=98,W=0xf4f5f5,o=hero(c.x,c.z,3200),w=o.g('white'),pt=(l,y)=>[c.x+c.rx*l,y,c.z+c.rz*l],h=Math.atan2(c.fx,c.fz);
 for(const s of[-1,1]){const f=pt(s*17,0);o.g('stone').box(f[0],0,f[2],4.6,1.1,5,0xc9c4b8,{r:h});cCir(f[0],f[2],2.7);beam(w,pt(s*17,.6),pt(s*9.6,33),3.4,W,2.9);beam(w,pt(s*9.6,33),pt(s*1.2,62),2.9,W,2.4);reserved.push({x:f[0],z:f[2],r:5})}
 beam(w,pt(0,59.5),pt(0,H),3.7,W,1.9);/* alt tir yalnız döşəmənin altına sığanda: 1:1 xəritədə pilon enişdədir, orada tir yolun üstündən keçirdi */if(gsHs(g,S)>5.5)beam(w,pt(-14.6,4.4),pt(14.6,4.4),1.6,W);beam(w,pt(-6.1,46),pt(6.1,46),1.7,W);o.g('lit').box(pt(0,0)[0],H,pt(0,0)[2],1.1,.8,1.1,0xff5a4a,{r:h});
 for(let i=0;i<13;i++)for(const e of[-1,1])for(const s of[-1,1]){const u=S+e*(14+i*12);if(Math.abs(u)>g.D-3)continue;const a=at(u),y=gsHs(g,u)+.9,l=s*(g.dw+.05);beam(w,[a.x+a.rx*l,y,a.z+a.rz*l],pt(s*.7,64+i*2.5),.17,0xffffff)}
 o.end()}}

/* qüllələr yarı ölçülü koordinatlardadır: K.H çevirir */{const {near,cBox,cCir,reserved,lampP,scene}=K.H,{hero,solid}=K.kitH;
/* ---------- qüllələr (hündürlük SOCAR qülləsi kimi real ölçünün ~0.7-si) ---------- */
const roofP=(g,P,ys,col)=>{for(const [i,j,k] of T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(q[0],q[1])),[])){const v=n=>[P[n][0],ys[n],P[n][1]],A=v(i),B=v(j),D=v(k);g.q(A,B,D,D,col,[(A[0]+B[0]+D[0])/3,-50,(A[2]+B[2]+D[2])/3])}};
const base=(o,P,m,h)=>{const Q=off(P,m);slab(o.g('stone'),off(Q,1.2),0,.35,0xc8c2b6);walls(o.g('glassW'),Q,.35,h,0xffffff);slab(o.g('white'),off(Q,.6),h,.6,0xf0f0ee,0xb4b2ac);solid(Q)};
/* İqtisadiyyat Nazirliyi: tac və burma şpil */
if(C.eco){const P=C.eco,A=axis(P),o=hero(A.x,A.z,6000),w=o.g('white'),H=98;base(o,P,3,7);walls(o.g('glassW'),off(P,-.6),7.6,H,0xf3f1ea);for(const p of off(P,.1))w.box(p[0],7.6,p[1],2.2,H-7.6,2.2,0xe9e6dc,{r:A.h});for(let y=20;y<H;y+=13)slab(w,off(P,.35),y,.5,0xe9e6dc);
 for(let i=0;i<4;i++)slab(w,off(P,.6+i*1),H+i*2.3,2.3,i%2?0xdcd8cc:0xece9e0,0xa9a69c);slab(o.g('glassB'),off(P,1),H+9.2,2.5,0xffffff,0x9aa0a4);
 let p=null;for(let i=0;i<=70;i++){const t=i/70,r=7.4*Math.pow(1-t,1.35)+.25,a=t*TAU*5,q=[A.x+Math.cos(a)*r,H+11.7+t*20,A.z+Math.sin(a)*r];if(p)beam(o.g('steel'),p,q,.45,0xd9dee2);p=q}for(let i=0;i<6;i++){const a=i/6*TAU;beam(o.g('steel'),[A.x+Math.cos(a)*7.6,H+11.7,A.z+Math.sin(a)*7.6],[A.x,H+33,A.z],.3,0xd9dee2,.12)}beam(o.g('steel'),[A.x,H+11,A.z],[A.x,H+44,A.z],.5,0xe6eaed,.1);o.end()}
/* Vergi idarəsi: bir-birinə nəzərən burulmuş şüşə kublar */
if(C.tax){const c=[1731,-1521],o=hero(...c,6000),P=C.tax;slab(o.g('glassW'),P,0,8,0xffffff,0xb4b2ac);solid(P);const sq=(r,a)=>[0,1,2,3].map(i=>{const t=a+i*Math.PI/2+Math.PI/4;return[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r]});let y=8;for(let i=0;i<5;i++){const Q=sq(12.2,.65+i*.21),R=sq(8.6,.65+i*.21);walls(o.g('glassD'),R,y,y+2.2,0xffffff);y+=2.2;slab(o.g('white'),off(Q,.2),y,.5,0xe8ecee,0xaab0b4);walls(o.g('glassB'),Q,y+.5,y+12,0xf0f6fa);slab(o.g('white'),off(Q,.2),y+12,.5,0xe8ecee,0xaab0b4);y+=12.5}solid(sq(12,.65));o.end()}
/* ağ çərçivəli mavi qüllə */
if(C.t252){const P=C.t252,A=axis(P),o=hero(A.x,A.z,6000),w=o.g('white'),H=112;base(o,P,3,8);walls(o.g('glassB'),off(P,-.7),8,H-9,0xe8f4fb);cap(o.g('stone'),off(P,-.7),H-9,0x8f979c);const F=off(P,.3);F.forEach((p,i)=>{const n=F[(i+1)%F.length];beam(w,[p[0],8,p[1]],[p[0],H,p[1]],1.9,0xf3f4f4);beam(w,[p[0],H,p[1]],[n[0],H,n[1]],1.9,0xf3f4f4);for(let k=1;k<3;k++){const x=lerp(p[0],n[0],k/3),z=lerp(p[1],n[1],k/3);beam(w,[x,8,z],[x,H,z],.55,0xf3f4f4)}});for(let y=34;y<H-9;y+=26)slab(w,off(P,-.2),y,1.6,0x4b5a64);beam(o.g('steel'),[A.x,H-9,A.z],[A.x,H+14,A.z],.8,0xdfe5e8,.15);o.end()}
/* Azərsu: burulan oval */
if(C.azersu){const c=cen(C.azersu),o=hero(...c,6000),H=78,pt=(u,v,m=0)=>{const t=u*TAU,k=1-.2*Math.sin(v*Math.PI)+.06*v,a=(13.5*k+m)*Math.cos(t),d=(9*k+m)*Math.sin(t),r=.62+v*1.15,ca=Math.cos(r),s=Math.sin(r);return[c[0]+a*ca-d*s,6+v*(H-6)+(v>.86?(v-.86)/.14*Math.cos(t)*5:0),c[1]+a*s+d*ca]};
 o.srf('glassB',seg(44),seg(36),(u,v)=>pt(u,v),0xe6f3fa,(u,v)=>[u*4,v*H/25.6]);for(let i=0;i<=16;i++){let p=null;for(let k=0;k<=28;k++){const q=pt(k/28,i/16,.12);if(p)beam(o.g('white'),p,q,i==16?1:.35,0xf1f4f5);p=q}}o.srf('white',seg(44),2,(u,v)=>{const p=pt(u,1);return[lerp(p[0],c[0],v),lerp(p[1],H-1.5,v),lerp(p[2],c[1],v)]},0xc4ccd1);
 const Q=[];for(let i=0;i<20;i++){const a=i/20*TAU;Q.push([c[0]+Math.cos(a+.62)*15+0,c[1]+Math.sin(a+.62)*13])}slab(o.g('glassW'),Q,0,6,0xffffff,0xb4b8ba);solid(Q);o.end()}
/* Property Tower */
if(C.prop){const P=C.prop,A=axis(P),o=hero(A.x,A.z,6000),H=88;base(o,P,9,8);walls(o.g('glassB'),P,8,H,0xdfeef5);cap(o.g('stone'),P,H,0x8f979c);for(const [m,y,h] of[[.25,30,.7],[.25,52,.7],[.25,74,.7],[.5,H,1.6]])slab(o.g('white'),off(P,m),y,h,0xeef1f2);const F=off(P,.2);for(const p of F)beam(o.g('white'),[p[0],8,p[1]],[p[0],H+5,p[1]],.8,0xeef1f2);beam(o.g('steel'),[A.x,H,A.z],[A.x,H+13,A.z],.6,0xdfe5e8,.12);o.end()}
/* Mərkəzi Bank qülləsi: aşağıda genişlənən, ortası nazik, damı çəpinə kəsilmiş şüşə gövdə (şəkil üzrə) */
if(C.cba){const P=C.cba,A=axis(P),o=hero(A.x,A.z,6000),H=118,c=cen(P),L=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/5));for(let k=0;k<n;k++)L.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n),k?0:1])}const N=L.length,pr=L.map(q=>q[0]*.86-q[1]*.5),d0=Math.min(...pr),d1=Math.max(...pr),s=v=>.80+.34*Math.pow(1-v,2.6)+.06*v*v,pt=(i,v)=>{const q=L[i%N],y=6.5+v*(H-20*(pr[i%N]-d0)/(d1-d0)-6.5);return[c[0]+(q[0]-c[0])*s(v),y,c[1]+(q[1]-c[1])*s(v)]};base(o,P,2.5,6.5);
 o.srf('glassB',N,18,(u,v)=>pt(Math.round(u*N),v),0xa9c4cf,(u,v)=>[u*N*5/12.8,v*H/18]);for(let i=0;i<N;i++){const k=L[i][2],g=o.g('white');if(k)for(let j=0;j<12;j++)beam(g,pt(i,j/12),pt(i,(j+1)/12),.35,0xd5dee2,.35);beam(g,pt(i,1),pt(i+1,1),.6,0xdfe8ec,.6)}
 o.srf('stone',N,1,(u,v)=>{const q=pt(Math.round(u*N),1);return[lerp(q[0],c[0],v),lerp(q[1],H-10,v)-.3,lerp(q[2],c[1],v)]},0x7d8f98);o.end()}
/* SOFAZ: dairəvi qüllə */
if(C.sofaz){const c=cen(C.sofaz),o=hero(...c,6000),H=96,R=t=>12.6-1.6*Math.pow(t,3),ci=(r,n=28)=>{const L=[];for(let i=0;i<n;i++){const a=i/n*TAU;L.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r])}return L};slab(o.g('stone'),ci(17.5),0,.4,0xc8c2b6);slab(o.g('glassW'),ci(15.5),.4,7,0xffffff,0xb4b2ac);o.srf('glassB',seg(40),12,(u,v)=>{const a=u*TAU,r=R(v);return[c[0]+Math.cos(a)*r,7+v*(H-7),c[1]+Math.sin(a)*r]},0xe2f0f8,(u,v)=>[u*4,v*H/25.6]);
 for(let i=1;i<=9;i++){const r=R(i/9)+.25;slab(o.g('white'),ci(r),7+(H-7)*i/9-.5,.6,0xf0f2f2,0x9da5a9)}for(let i=0;i<20;i++){const a=i/20*TAU;beam(o.g('white'),[c[0]+Math.cos(a)*12.8,7,c[1]+Math.sin(a)*12.8],[c[0]+Math.cos(a)*11.3,H+5,c[1]+Math.sin(a)*11.3],.35,0xf0f2f2)}o.g('steel').cyl(c[0],H,c[1],5,3.5,0xc6cdd1,{n:20});solid(ci(15.5,14));o.end()}
/* Milli Gimnastika Arenası: dalğalı lentli fasad, basıq günbəz */
if(C.gym){const P=C.gym,c=cen(P),o=hero(...c,4000),n=P.length;solid(P);const N=96,rp=u=>{const f=u*n,i=Math.floor(f)%n,t=f-Math.floor(f),a=P[i],b=P[(i+1)%n];return[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]};
 o.srf('white',seg(N),4,(u,v)=>{const p=rp(u%1),k=1+.035*Math.sin(u*TAU*24)*(.4+v),y=v*(17+3*Math.sin(u*TAU*3));return[c[0]+(p[0]-c[0])*k,y,c[1]+(p[1]-c[1])*k]},0xe9edf2);o.srf('steel',seg(48),6,(u,v)=>{const p=rp(u%1),r=Math.cos(v*Math.PI/2),y0=17+3*Math.sin(u*TAU*3)*(1-v);return[c[0]+(p[0]-c[0])*r,y0-.3+Math.sin(v*Math.PI/2)*9,c[1]+(p[1]-c[1])*r]},0xcdd5dc);
 for(let i=0;i<48;i++){const u=i/48,p=rp(u),k=1.045,y=17+3*Math.sin(u*TAU*3);o.g('lit').box(c[0]+(p[0]-c[0])*k,.6,c[1]+(p[1]-c[1])*k,.5,y-2,.5,[0xd9508a,0x3f8fd6,0x56b46b,0xe7a63a][i%4])}o.end()}
}};
