'use strict';
/* Universitetlər və qarşısındakı tələbələr.
   Yerlər və konturlar realdır: osm/universitet.js (OpenStreetMap, Overture Maps, ODbL). Fasadların görünüşü təxminidir, bütün modellər bu fayldakı kodla qurulur.
   game.js çağırır: K = oyunun köməkçiləri, kit = bulvar.js-in qurma alətləri. Tələbələr oyunun öz adamlarıdır (peds, p.fr), geyimi də oradan gəlir. */
window.UNIVERSITET=(K,kit)=>{
const {T,G,scene,near,inPoly,cBox,cCir,RS,flat,wL,FL,tPlaza,facade,hyp,clamp,lampP,lampH,seatTree,hitB,put}=K,{hero,cap,slab,solid,sign}=kit,YM=window.YM,MAT=K.MAT,TAU=Math.PI*2;
let sd=4241;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const xz=L=>L.map(q=>({x:q[0],z:q[1]}));
/* fasadlar: sakit, eyvansız dərs binası pəncərələri; bir xana 3,2 m-dir */
const win=(fr,cl)=>(g,x,y)=>{g.fillStyle='#00000016';g.fillRect(x,y+60,64,2);g.fillStyle='#ffffff30';g.fillRect(x,y+57,64,3);g.fillStyle=fr;g.fillRect(x+13,y+8,38,46);g.fillStyle='#0000001e';g.fillRect(x+13,y+8,38,2);g.fillStyle='#33434f';g.fillRect(x+17,y+12,30,38);g.fillStyle='#a9c4d24a';g.beginPath();g.moveTo(x+17,y+42);g.lineTo(x+36,y+12);g.lineTo(x+47,y+12);g.lineTo(x+22,y+50);g.lineTo(x+17,y+50);g.fill();g.fillStyle=cl;g.fillRect(x+31,y+12,2.4,38);g.fillRect(x+17,y+24,30,2.4);g.fillStyle=fr;g.fillRect(x+10,y+52,44,4)},
 kls=(g,x,y,i,j)=>{win('#f6ecd2','#efe4cb')(g,x,y);g.fillStyle='#fff6df66';g.fillRect(x,y,7,64);g.fillStyle='#0000001a';g.fillRect(x+7,y,1.6,64);if(j%2){g.fillStyle='#f8efd8';g.beginPath();g.moveTo(x+9,y+9);g.lineTo(x+32,y+1);g.lineTo(x+55,y+9);g.fill()}},
 yen=(g,x,y,i)=>{g.fillStyle='#0000000e';for(let k=0;k<4;k++)g.fillRect(x,y+k*16,64,1);g.fillStyle='#22394a';g.fillRect(x+(i%2?4:0),y+9,i%2?60:58,43);g.fillStyle='#8fb8cf50';g.beginPath();g.moveTo(x+4,y+44);g.lineTo(x+34,y+9);g.lineTo(x+52,y+9);g.lineTo(x+10,y+52);g.lineTo(x+4,y+52);g.fill();g.fillStyle='#cfd4d6';g.fillRect(x+31,y+9,2,43)};
MAT.unKl=facade('#dfcda0',kls,.4,0);MAT.unSov=facade('#d3cabb',win('#ece6da','#ece6da'),.4,0);MAT.unYeni=facade('#e6dfd0',yen,.5,0);
const TON={kl:['unKl',0xe9dbb6,0xc9b48a,0xf3e8cb],sov:['unSov',0xdcd5c8,0xa9a294,0xece7dc],yeni:['unYeni',0xe8e3d8,0x8f9599,0xf6f5f1]};
const PV=new FL,SITES=[],LC=[0x1e4f8f,0x7a1f2b,0x24563a,0x2b2d33,0xc9a227,0x6a3d7c,0xb5532a,0x4a5a68];
const tri=L=>{for(const t of T.ShapeUtils.triangulateShape(L.map(q=>new T.Vector2(q[0],q[1])),[])){const [a,b,c]=t.map(i=>L[i]);((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0)?PV.tri(a,c,b):PV.tri(a,b,c)}};
/* divar: xana ölçüsü saxlanır ki, pəncərələr dartılmasın */
const wall=(g,P,H,col)=>{let A=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];A+=a[0]*c[1]-c[0]*a[1]}const s=A>0?1:-1;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],l=hyp(c[0]-a[0],c[1]-a[1]);if(l<.05)continue;const n=Math.max(1,Math.round(l/3.2)),u=l<1.8?.03:n/8,nx=(c[1]-a[1])/l*s,nz=-(c[0]-a[0])/l*s;g.q([a[0],0,a[1]],[c[0],0,c[1]],[c[0],H,c[1]],[a[0],H,a[1]],col,[(a[0]+c[0])/2-nx,H/2,(a[1]+c[1])/2-nz],[0,0,u,0,u,H/25.6,0,H/25.6])}};
/* yamacda bina üfüqi qalır: yer hündürlüyünü şeyder əlavə edir, ona görə buradan çıxılır (relyef.js) */
const lvl=(o,m,B)=>{/* yamacda divar yerin altına qədər uzanır */let l=1e9,u=-1e9;for(const g of o.gs)for(let p=g.p,i=m.get(g)||0;i<p.length;i+=3){const y=YM.h(p[i],p[i+2]);if(y<l)l=y;if(y>u)u=y}const bt=u-l>.1?-3:-.25;for(const g of o.gs){const p=g.p;for(let i=m.get(g)||0;i<p.length;i+=3)p[i+1]=p[i+1]<.01?bt:p[i+1]+B-YM.h(p[i],p[i+2])}},mark=o=>new Map([...o.gs].map(g=>[g,g.p.length])),
 own=o=>{const f=o.g;o.gs=new Set;o.g=k=>{const g=f(k);o.gs.add(g);return g};return o};
const flag=(o,W,a,d,h)=>{const p=W(a,0,d),st=o.g('stone');st.cyl(p[0],0,p[2],.32,.4,0xb9b4a8,{n:8});o.g('steel').cyl(p[0],.4,p[2],.07,8.4,0xc9cfd3,{n:6,r2:.045});const w=2.5,n=5;/* Azərbaycan bayrağı: göy, qırmızı, yaşıl */[0x3f9c35,0xe4002b,0x0092bc].forEach((c,j)=>{for(let i=0;i<n;i++){const q=e=>{const v=W(a+.07+e/n*w,0,d+Math.sin(e*1.35)*.16*e/n);return(y)=>[v[0],y-e/n*.12,v[2]]},A=q(i),B=q(i+1),y=7.1+j*.52;st.q(A(y),B(y),B(y+.52),A(y+.52),c);st.q(A(y),A(y+.52),B(y+.52),B(y),c)}});
  /* aypara və səkkizguşəli ulduz, bayrağın hər iki üzündə */
  const P=(u,v,k)=>{const e=u/w*n,z=W(a+.07+u,0,d+Math.sin(e*1.35)*.16*e/n+k*.025);return[z[0],7.88+v-e/n*.12,z[2]]},Q=(a,b,c,d)=>{for(const k of[1,-1]){const f=t=>P(t[0],t[1],k);k>0?st.q(f(a),f(b),f(c),f(d),0xffffff):st.q(f(a),f(d),f(c),f(b),0xffffff)}};
  const cu=1.14,N=8,O=i=>{const t=.62+i/N*(6.283-1.24);return[cu+Math.cos(t)*.2,Math.sin(t)*.2]},I=i=>{const t=.8+i/N*(6.283-1.6);return[cu+.045+Math.cos(t)*.165,Math.sin(t)*.165]};for(let i=0;i<N;i++)Q(O(i),O(i+1),I(i+1),I(i));
  for(let i=0;i<8;i++){const S=(t,r)=>[cu+.27+Math.cos(t)*r,Math.sin(t)*r],t=i*.7854;Q([cu+.27,0],S(t-.3927,.062),S(t,.125),S(t+.3927,.062))}
  cCir(p[0],p[2],.35);return p};
const bench=(o,W,a,d,h)=>{const q=W(a,0,d),b=(x,y,z,w,H,e,c)=>{const p=[q[0]+x*Math.cos(h)+z*Math.sin(h),0,q[2]-x*Math.sin(h)+z*Math.cos(h)];o.g('stone').box(p[0],y,p[2],w,H,e,c,{r:h})};b(0,.42,0,2.2,.07,.5,0x9a6b3f);b(0,.62,-.27,2.2,.42,.06,0x9a6b3f);for(const s of[-.85,.85])b(s,0,0,.1,.44,.46,0x3a3f44);const p=W(a,0,d);cBox(p[0],p[2],2.2,.6,h)};

/* məlumat yarı ölçüdədir, binalar real ölçüdə qurulur */const U2=L=>L.map(q=>[q[0]*2,q[1]*2]),UNR=(window.UNV||[]).map(u=>{const r={...u,d:[u.d[0]*2,u.d[1]*2,u.d[2],u.d[3],u.d[4]*2],q:u.q*2,f:U2(u.f),b:u.b.map(b=>{const c=[b[0]];c.P=U2(b.P);return c})};if(u.g){const [x,z,a,c]=u.g,q=(s,d)=>[x*2+c*s+a*d,z*2-a*s+c*d];r.g=[x*2,z*2,a,c];r.gf=[q(-13,-4),q(13,-4),q(13,4.4),q(-13,4.4)]}return r});
for(const u of UNR){const [cx,cz,nx,nz,L]=u.d,h=Math.atan2(nx,nz),W=(a,y,d)=>[cx+a*nz+d*nx,y,cz-a*nx+d*nz],[fm,c1,c2,c3]=TON[u.k],o=own(hero(cx,cz,1100)),kl=u.k=='kl',sov=u.k=='sov',dep=u.q;
  /* korpuslar */
  if(!u.h)u.b.forEach((b,ix)=>{const P=b.P,H=b[0]*3.2+.6,bs=YM.base(P),B=bs?bs[0]:0,f=mark(o),st=o.g('stone');wall(o.g(fm),P,H,0xffffff);slab(st,kit.off(P,.14),0,1,c2);slab(st,kit.off(P,.5),H,.55,c3,0xa39c8e);
    if(kl)slab(st,kit.off(P,.22),3.75,.28,c3);
    /* damın kənarı və üstündəki otaq */{const c=kit.cen(P),q=[c[0],c[1]];if(inPoly(xz(P),q[0],q[1])){st.box(q[0],H+.5,q[1],5,2.4,4,c1,{r:h});for(const s of[-1,1])st.box(q[0]+s*4.4*nz,H+.5,q[1]-s*4.4*nx,1.5,.9,1.1,0xd4d7d8,{r:h})}}
    lvl(o,f,B);solid(P)});
  /* baş giriş: döşəmə qapının qarşısındakı yerin səviyyəsindədir */
  const f0=u.b[0][0],H=f0*3.2+.6,Bf=YM.h(cx+nx*1.5,cz+nz*1.5),f=mark(o),bx=(k,a,y,d,w,hh,e,c)=>{const p=W(a,0,d);o.g(k).box(p[0],y,p[2],w,hh,e,c,{r:h})},pw=clamp(L*.5,7,20),pd=dep>=9?3.4:dep>=4?2.2:.9;let sy,sw=Math.min(L*.92,Math.max(pw,u.s.length*.55)),sd_=.35;
  /* şüşə: xana 1,6 x 3,2 m, ona görə koordinatı özümüz veririk */const gl=(k,a,y,d,w,hh)=>{const A=W(a-w/2,y,d),B=W(a+w/2,y,d),m=Math.max(1,Math.round(w/1.6))/8,v=Math.max(1,Math.round(hh/3.2))/8;o.g(k).q(A,B,[B[0],y+hh,B[2]],[A[0],y+hh,A[2]],0xffffff,W(a,y,d-3),[0,0,m,0,m,v,0,v])},
    /* ikitaylı qapı */door=(a,y,d)=>{for(const s of[-.62,.62]){bx('stone',a+s,y,d,1.18,2.75,.1,0x4a3a2c);gl('glassW',a+s,y+.3,d+.07,.9,2.2);bx('steel',a+s*.18,y+1,d+.1,.05,.6,.06,0xd9c27a)}};
  if(u.h){/* tarixi bina: yalnız ad lövhəsi */sy=5.2;sd_=1.34;sw=Math.min(L*.6,17);bx('stone',0,4.45,1.02,sw+.6,1.5,.55,c3)}
  else if(kl){/* sütunlu portal */const ph=Math.min(H-.3,Math.max(6.6,Math.min(f0-1,3)*3.2+.6)),n=pw>14?6:4;for(let i=0;i<3;i++)bx('stone',0,0,pd/2+(2-i)*.2,pw+1.4+(2-i)*.6,.17*(i+1),pd+(2-i)*.4,i%2?0xc9c2b2:0xd8d2c4);
    for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*(pw-1.2),p=W(a,0,pd-.55),g=o.g('stone');g.cyl(p[0],.5,p[2],.52,ph-1.5,c3,{n:12,r2:.44});bx('stone',a,.5,pd-.55,1.2,.35,1.2,c1);bx('stone',a,ph-1.05,pd-.55,1.15,.35,1.15,c3)}
    bx('stone',0,ph-.7,pd/2,pw+.8,1.5,pd,c3);bx('stone',0,ph+.8,pd/2,pw+1.3,.25,pd+.4,c1);sy=ph+.05;sw=Math.min(sw,pw+.4);sd_=pd+.06;
    if(ph+3.4<H+2){/* fronton */const a=W(-pw/2-.6,ph+1.05,pd+.15),b=W(pw/2+.6,ph+1.05,pd+.15),t=W(0,ph+1.05+pw*.13,pd+.15),A=W(-pw/2-.6,ph+1.05,0),B=W(pw/2+.6,ph+1.05,0),t2=W(0,ph+1.05+pw*.13,0),g=o.g('stone'),r=W(0,ph,-3);g.q(a,b,t,t,c3,r);g.q(a,t,t2,A,c1,W(0,ph-3,1));g.q(b,t,t2,B,c1,W(0,ph-3,1))}
    for(const a of[-1,0,1]){bx('stone',a*pw*.27,.5,.1,2.6,4.1,.3,c3);if(a)gl('glassB',a*pw*.27,.8,.27,1.9,3.2);else{gl('glassB',0,3.3,.27,2.3,1);door(0,.5,.26)}}}
  else if(sov){/* beton çətir və şaquli qabırğalar */bx('stone',0,0,pd/2,pw+1,.18,pd+.6,0xc6c1b6);bx('stone',0,.18,.1,pw*.88,3.6,.2,0x6f7a80);gl('glassB',0,.3,.22,pw*.86,3.3);for(const s of[-1,1])door(s*Math.min(2.2,pw*.16),.18,.26);const m=Math.max(4,Math.round(pw/2.6));if(f0>2)for(let i=0;i<=m;i++)bx('stone',(i/m-.5)*pw,4.3,.32,.32,H-4.6,.6,c3);bx('stone',0,3.8,pd/2+.1,pw+1.2,.5,pd+.5,c3);if(pd>1.5)for(const s of[-1,1])bx('stone',s*pw*.46,.18,pd-.3,.42,3.65,.42,c1);bx('stone',0,3.78,pd+.36,pw+1.2,.12,.06,0x1f5a94);sy=f0>2?H-.9:4.9;sd_=f0>2?.72:.4;if(f0>2){bx('stone',0,H-1.8,.36,Math.min(L*.96,sw+.8),1.9,.66,c3)}}
  else{/* şüşə vestibül, ağ çərçivə */const ph=Math.min(H-.2,7.2);bx('stone',0,0,pd/2,pw+.8,.14,pd+.8,0xc9ccce);{const e=pd/2+Math.max(.4,pd-.5)/2;bx('stone',0,.14,pd/2-.05,pw,ph-1.6,Math.max(.3,pd-.6),0x6f8792);gl('glassB',0,.14,e,pw,ph-1.6)}bx('white',0,ph-1.5,pd/2+.2,pw+1.4,1.6,pd+.6,0xf3f3f0);for(const s of[-1,1])bx('white',s*(pw/2+.45),.1,pd/2+.2,.5,ph-1.5,pd+.6,0xf3f3f0);const d=pd/2+Math.max(.4,pd-.5)/2;for(const s of[-1.4,1.4])door(s,.14,d+.06);bx('white',0,3,d+.5,6.2,.16,1.1,0xf3f3f0);sy=ph-.7;sd_=pd+.53;sw=Math.min(sw,pw+1.2)}
  lvl(o,f,Bf);
  {const y0=o.ms.length,p=W(0,sy,sd_),sh=Math.min(1.35,sw/u.s.length*2.1);sign(o,u.s,p[0],p[1],p[2],h,sw,sh,sov?'#1f4f86':kl?'#5a4322':'#17508c');for(const m of o.ms.slice(y0))m.position.y+=Bf-YM.h(cx,cz)}
  if(pd>1.5&&!u.h){const p=W(0,0,pd/2);cBox(p[0],p[2],pw,pd,h)}
  /* meydança, skamyalar, bayraqlar, ağaclar */
  tri(u.f);const F=xz(u.f),S={n:u.n,x:cx,z:cz,R:0,spots:[],paths:[]},busy=[],hw=Math.min(L,44)/2,D=clamp(dep+1,3,24),free=(a,d,r)=>{const p=W(a,0,d);if(!inPoly(F,p[0],p[2])||busy.some(q=>hyp(q[0]-p[0],q[1]-p[2])<q[2]+r)||hitB(p[0],p[2],r))return null;const n=near(p[0],p[2],2);return n&&n.e<r+.7?null:p};
  if(D>8){for(const s of[-1,1]){const a=s*(pw/2+1.8);if(free(a,pd+1.4,.4)){const p=flag(o,W,a,pd+1.4,h);busy.push([p[0],p[2],.6])}
      for(let d=pd+4;d<D-2;d+=5.4){const a=s*(hw-1.6);if(free(a,d,1.1)){bench(o,W,a,d,h+(s>0?-1:1)*Math.PI/2);const p=W(a,0,d);busy.push([p[0],p[2],1.2])}const q=free(s*(hw-1.6),d+2.7,.8);if(q){seatTreeU(q[0],q[2]);busy.push([q[0],q[2],.9])}}
      const q=W(s*(pw/2+3),4.2,Math.min(D-2,pd+3));lampP.push(q[0],4.2,q[2]);lampH.push(h);o.g('steel').cyl(q[0],0,q[2],.08,4.2,0x3d4449,{n:6,r2:.06});o.g('lit').blob(q[0],4.4,q[2],.26,0xfff0cf,1);busy.push([q[0],q[2],.5])}}
  S.grp=(W,free,a0,a1,d0,d1,N)=>{/* söhbət edən dəstələr: 2-4 nəfər üzbəüz */for(let t=0,n=0;t<90&&n<N;t++){const a=a0+(a1-a0)*rn(),d=d0+(d1-d0)*rn(),k=d1-d0<1.6?2+(rn()*1.4|0):2+(rn()*2.6|0),r=k==2?.48:.62+.08*(k-2);if(!free(a,d,r+.25))continue;const p=W(a,0,d),t0=k==2?Math.PI/2-h*0+rn()*.5:rn()*TAU;busy.push([p[0],p[2],r+.75]);n++;
      for(let i=0;i<k;i++){const t=t0+i/k*TAU+rn()*.25,x=p[0]+Math.cos(t)*r,z=p[2]+Math.sin(t)*r;S.spots.push({x,z,h:Math.atan2(p[0]-x,p[2]-z)})}}};
  S.grp(W,free,-hw+.8,hw-.8,Math.min(1.1,D/2),D-.6,D>8?9:6);
  /* gedib-gələn tələbələr */{const add=(...L)=>{const Q=L.map(([a,d])=>W(a,0,d)).filter(p=>inPoly(F,p[0],p[2]));if(Q.length>1)S.paths.push(Q.map(p=>[p[0],p[2]]))};if(D>6){add([0,pd+1],[.8,D*.6],[1.5,D-.4]);add([-hw+3.2,D-.7],[-pw*.3,pd+2.2],[-1,pd+1]);add([hw-3.2,D-.7],[pw*.3,pd+2.2],[1,pd+1])}add([-hw+.6,D-.8],[0,D-.7],[hw-.6,D-.8])}
  /* yol kənarında giriş: alçaq divar, universitetin adı, bir dəstə tələbə */
  if(u.g){const [x,z,a,c]=u.g,h2=Math.atan2(a,c),V=(q,y,d)=>[x+q*c+d*a,y,z-q*a+d*c],GF=xz(u.gf),B2=YM.h(x,z),m=mark(o),b2=(k,q,y,d,w,hh,e,cl)=>{const p=V(q,0,d);o.g(k).box(p[0],y,p[2],w,hh,e,cl,{r:h2})};tri(u.gf);b2('stone',0,0,-1.6,12,.35,1.5,c2);b2('stone',0,.35,-1.6,11,1.75,.7,c3);b2('stone',0,2.1,-1.6,11.4,.2,.95,c1);lvl(o,m,B2);const y0=o.ms.length;sign(o,u.s,...V(0,1.25,-1.21),h2,10.4,Math.min(1.1,10.4/u.s.length*2.1),'#1f3f66');for(const q of o.ms.slice(y0))q.position.y+=B2-YM.h(x,z);{const p=V(0,0,-1.6);cBox(p[0],p[2],12,1.5,h2)}
    for(const s of[-1,1]){const p=flag(o,V,s*7.4,-1.8,h2);busy.push([p[0],p[2],.7])}busy.push([x-a*1.6,z-c*1.6,1.2]);const fr=(q,d,r)=>{const p=V(q,0,d);return!inPoly(GF,p[0],p[2])||busy.some(e=>hyp(e[0]-p[0],e[1]-p[2])<e[2]+r)||hitB(p[0],p[2],r)||(near(p[0],p[2],2)||{e:9}).e<r+.7?null:p};
    S.grp(V,fr,-12,12,-.2,3.6,5);S.paths.push([V(-12,0,3.4),V(0,0,3.1),V(12,0,3.4)].map(p=>[p[0],p[2]]));S.g=[x,z]}
  for(const s of S.spots)S.R=Math.max(S.R,hyp(s.x-cx,s.z-cz));
  for(const p of S.paths){p.c=[0];for(let i=1;i<p.length;i++)p.c.push(p.c[i-1]+hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))}
  RS(cx,cz,L,8,h,Math.max(L/2,10));o.end();for(const m of o.ms)m.frustumCulled=true;SITES.push(S)}
if(PV.p.length)flat(PV.geo(),wL(tPlaza,.12),-15.85);
function seatTreeU(x,z){/* meydança ağacsız zonadır (BNB), ağacları özümüz əkirik */const s=.8+rn()*.25,k='tree';put(k,x,0,z,rn()*TAU,s,s,s,new T.Color(1,1,1));cCir(x,z,.27)}

/* ================= TƏLƏBƏLƏR ================= */
/* cavan görünən adamlar (people/rN) */const SH=[10,5,1,12,9,15,0,3,13,2];
/* çanta: hər tələbənin kürəyində bir nümunə, hamısı bir çəkiliş */
const bagG=()=>{const g=new G;g.box(0,1.06,-.215,.27,.37,.14,0xffffff,{w2:.25,d2:.12});g.box(0,1.1,-.295,.2,.17,.05,0xd8d8d8);/* çiyin qayışları yalnız çiynin üstündə */for(const s of[-1,1])g.box(s*.1,1.42,-.12,.04,.025,.12,0x8a8a8a);g.box(0,1.46,-.21,.08,.05,.02,0x9a9a9a);return g.geo()};
const NB=48,bagM=new T.InstancedMesh(bagG(),new T.MeshLambertMaterial({vertexColors:true}),NB);{const c=new T.Color;for(let i=0;i<NB;i++)bagM.setColorAt(i,c.set(0xffffff))}bagM.count=0;bagM.visible=false;bagM.frustumCulled=false;bagM.castShadow=true;bagM.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(bagM);
const dm=new T.Object3D,bc=new T.Color;dm.rotation.order='YXZ';let bn=0;
const dist=(S,pl)=>Math.min(hyp(S.x-pl.x,S.z-pl.z),S.g?hyp(S.g[0]-pl.x,S.g[1]-pl.z):1e9);
const pick=pl=>{let b=null,bd=1e9;for(const S of SITES){const d=dist(S,pl);if(d<bd){bd=d;b=S}}return bd<200?b:null};
const free_=p=>{if(p.us){if(p.us.p===p)p.us.p=null;p.us=null}WK.delete(p);p.up_=null;p.un=null;p.bag=0;if(p.h0!==undefined)p.hc=p.h0;/* yarmarkadakı yeri boşalt */if(p.sp&&p.sp.p===p)p.sp.p=null;p.sp=p.fa=p.ks=p.wp=null};
const at=(w,s)=>{const c=w.c;let i=1;while(i<c.length-1&&s>c[i])i++;const l=c[i]-c[i-1]||1,t=(s-c[i-1])/l,a=w[i-1],b=w[i];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/l,(b[1]-a[1])/l]};
/* yolunda dirək, dibçək və s. olan cığırlar atılır (küçə əşyaları şəhərlə birgə sonradan düzülür, ona görə ilk dəfə lazım olanda yoxlanır) */
const walks=S=>S.ok||(S.ok=S.paths.filter(w=>{const c=w.c.at(-1);if(c<6)return false;for(let s=0;s<=c;s+=.5){const q=at(w,s);if(hitB(q[0],q[1],.65))return false}return true}));
/* boş yer: oyunçuya ən yaxın; gözünün qabağında peyda olmasın */
const seen=(x,z,pl)=>{const dx=x-pl.x,dz=z-pl.z,d=hyp(dx,dz);return d<55&&dx*Math.sin(pl.h)+dz*Math.cos(pl.h)>-4};
/* cığırda yeriyənlər: sağ tərəflə gedir, qabaqdakına girmir */const WK=new Set,LN=.45;
let lastS=null,lastT=-1e9,px=0,pz=0;
return{sites:SITES,walks,
  near:pl=>{const S=pick(pl);return S?dist(S,pl):1e9},free:free_,
  join(p,pl){free_(p);p.on=false;const S=pick(pl);if(!S)return;const now=performance.now();if(S!==lastS||hyp(pl.x-px,pl.z-pz)>25){lastS=S;lastT=now}px=pl.x;pz=pl.z;const fresh=now-lastT<1500,i=p.fr%100;p.run=null;p.hit=0;p.y=p.rx=p.rz=0;p.ha=undefined;p.wait=0;p.ph=Math.random()*6;
    const put_=()=>{p.h0=p.hc;p.hc=SH[i%SH.length];p.bag=i%5!=2?1+i%LC.length:0;p.un=S;p.on=true};
    /* hər cığırda uzunluğuna görə adam; yer yoxdursa, tələbə dayanıb söhbət edir */const w=i%4==1&&walks(S).length?S.ok[(i>>2)%S.ok.length]:null;if(w&&[...WK].filter(e=>e.up_.w==w).length<w.c.at(-1)/3.2){const d=Math.random()<.5?1:-1;let s=0;for(let k=0;k<8;k++){s=Math.random()*w.c.at(-1);if(![...WK].some(e=>e.up_.w==w&&Math.abs(e.up_.s-s)<1.6))break}const q=at(w,s);if(fresh||!seen(q[0],q[1],pl)){p.up_={w,s,d,v:1.05+Math.random()*.4,o:LN*d};WK.add(p);put_();p.wk=1;this.step(p,0,pl)}return}
    let b=null,bd=1e9;for(const s of S.spots){if(s.p||!fresh&&seen(s.x,s.z,pl))continue;const d=hyp(s.x-pl.x,s.z-pl.z);if(d<bd){bd=d;b=s}}if(b){b.p=p;p.us=b;p.x=b.x;p.z=b.z;p.h=b.h;p.wk=0;p.wait=1;put_()}},
  step(p,dt,pl){const S=p.un;if(!S){p.on=false;return}p.rx=p.rz=0;p.y=0;
    if(p.up_){const q=p.up_,c=q.w.c.at(-1),a=at(q.w,q.s),fx=a[2]*q.d,fz=a[3]*q.d,dx=pl.x-p.x,dz=pl.z-p.z;if(dt&&hyp(dx,dz)<4.2&&dx*fx+dz*fz>-.5){p.wait=.5;return}if(p.wait>0)p.wait-=dt;else if(dt&&(q.s<=0&&q.d<0||q.s>=c&&q.d>0)){q.d*=-1;p.wait=1.5+Math.random()*3}else{let v=q.v;for(const e of WK){const u=e.up_;if(e===p||!e.on||u.w!==q.w||u.d!=q.d)continue;const g=(u.s-q.s)*q.d;if(g>0&&g<1.5)v=e.wait>0||g<.9?0:Math.min(v,u.v)}if(dt&&!v){p.wait=.4;return}q.s=clamp(q.s+q.d*v*dt,0,c);q.o+=clamp(LN*q.d-q.o,-dt*.8,dt*.8);p.ph+=dt*v*4.2}
      const r=at(q.w,q.s);p.x=r[0]-r[3]*q.o;p.z=r[1]+r[2]*q.o;const H=Math.atan2(r[2]*q.d,r[3]*q.d);let e=H-(p.ha===undefined?H:p.h);e=Math.atan2(Math.sin(e),Math.cos(e));p.h=H-e*Math.exp(-5*dt);p.ha=1;return}
    const s=p.us;if(!s){p.on=false;return}p.x=s.x;p.z=s.z;p.h=s.h+Math.sin(performance.now()/2300+p.fr*1.7)*.16;p.wait=1;
    /* uzaqda qalan tələbə oyunçuya yaxın boş yerə keçir */const d=hyp(s.x-pl.x,s.z-pl.z);if(d>70&&Math.random()<dt*.5&&S.spots.some(q=>!q.p&&hyp(q.x-pl.x,q.z-pl.z)<d-25))this.join(p,pl)},
  bag0(){bn=0},
  /* o: qalın paltarda çantanın kürəkdən məsafəsi */bag(p,cam,o){if(bn>=NB||p.hit||hyp(p.x-cam.x,p.z-cam.z)>60)return;dm.position.set(p.x,p.y||0,p.z);dm.rotation.set(p.rx||0,p.h,p.rz||0);if(o)dm.translateZ(-o);dm.updateMatrix();bagM.setMatrixAt(bn,dm.matrix);bagM.setColorAt(bn++,bc.setHex(LC[p.bag-1]).convertSRGBToLinear())},
  bag1(){bagM.count=bn;bagM.visible=bn>0;if(bn){bagM.instanceMatrix.needsUpdate=true;bagM.instanceColor.needsUpdate=true}}}};
