'use strict';
/* QAPI: maşına minəndə və düşəndə sürücü qapısı açılıb örtülür.
   Qapı modelin öz səthindən, OUT cizgisi ilə kəsilir (yandan görünüş: hündürlük y, uzunluq z). Kəsilmiş hissələr yalnız qapı hərəkət edərkən görünür,
   örtülü olanda modelin öz bütöv həndəsəsi çəkilir, ona görə maşının görünüşü dəyişmir. */
window.mkQapi=A=>{
const T=A.T,clamp=A.clamp,lerp=A.lerp,V3=T.Vector3,PI=Math.PI,sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
/* [qabaq kənar, arxa kənar]: aşağıdan yuxarı y,z cütləri */
const OUT={
  x_rod:[[.3,.84,.93,.84,.95,.3,1.1,.27,1.17,.2,1.24,.1,1.3,-.03,1.335,-.2],[.3,-.71,1.335,-.73]],
  x_bsuv:[[.42,.98,1.12,.95,1.16,.93,1.32,.74,1.47,.55,1.6,.36,1.655,.1],[.42,-.11,1.1,-.11,1.2,-.15,1.655,-.22]],
  x_spr:[[.28,.82,.94,.82,.955,.5,1.02,.5],[.28,-.62,1.02,-.62]],
  x_ksuv:[[.3,.95,1.08,.95,1.1,.8,1.22,.63,1.32,.5,1.42,.33,1.5,.15,1.55,-.02],[.3,-.2,1.1,-.2,1.55,-.33]],
  x_dus:[[.36,.8,.5,.86,.75,.88,1.08,.88,1.2,.74,1.35,.57,1.47,.36,1.53,.1],[.36,-.12,.85,-.12,1.2,-.17,1.53,-.24]],
  x_ail:[[.45,.7,.6,.77,.95,.82,1.12,.84,1.15,.84,1.26,.65,1.38,.48,1.49,.28,1.545,.1,1.56,-.02],[.45,-.24,.8,-.235,1.16,-.26,1.56,-.29]],
  x_seh:[[.33,.78,.95,.78,1.05,.72,1.08,.7,1.2,.55,1.35,.4,1.47,.28,1.485,.24],[.33,-.2,.8,-.2,1,-.26,1.1,-.29,1.485,-.35]],
  x_el:[[.38,.93,1.03,.93,1.05,.83,1.18,.66,1.3,.5,1.42,.28,1.5,.08,1.535,-.06],[.38,-.24,1.535,-.3]],
  x_uni:[[.32,.87,.5,.9,.8,.895,.92,.87,1.05,.7,1.18,.5,1.28,.3,1.35,.1,1.38,-.05],[.32,-.155,.7,-.165,.98,-.22,1.38,-.31]],
  x_van:[[.42,.95,.7,.97,.8,1.05,.86,1.2,.88,1.42,1.5,1.43,1.6,1.36,1.75,1.22,1.9,1.07,2.02,.92,2.07,.72],[.42,.55,.5,.51,.7,.475,1.1,.405,1.4,.38,2.07,.375]],
  x_pik:[[.65,1.2,1.38,1.2,1.4,1.12,1.8,.9,1.83,.88],[.65,.1,1.83,.14]],
  x_cyb:[[.43,1.31,1.2,1.31,1.25,1.3,1.44,1.3,1.735,.38],[.43,.23,.58,.23,1.2,.195,1.735,.17]],
  v_biz:[[.26,1.08,.55,1.095,.8,1.06,.92,1.01,.95,.97,.96,.83,1.05,.73,1.3,.26,1.34,.08,1.365,-.08],[.26,-.18,1.02,-.16,1.365,-.145]],
  v_sed:[[.24,.985,.55,1,.75,.97,.87,.91,.9,.88,.92,.77,1,.68,1.28,.17,1.32,.02,1.34,-.08],[.24,-.165,.98,-.145,1.34,-.125]],
  v_lim:[[.275,1.43,.6,1.45,.85,1.42,1,1.35,1.04,1.28,1.06,1.15,1.1,1.05,1.2,.9,1.42,.61,1.5,.4,1.53,.2],[.275,.125,1.53,.145]],
  v_off:[[.475,.95,1.09,.95,1.11,.93,1.17,.79,1.72,.46,1.79,.38,1.797,.3],[.475,-.08,1.797,-.075]],
  v_arx:[[.26,.73,.5,.75,.65,.73,.76,.68,.78,.63,.8,.58,.92,.54,1.05,.32,1.17,.1,1.21,-.05,1.225,-.2],[.26,-.56,.75,-.605,.9,-.595,1.05,-.54,1.225,-.48]],
  v_mus:[[.25,.83,.55,.845,.75,.83,.87,.77,.88,.72,.9,.62,1,.54,1.1,.38,1.27,.03,1.31,-.05,1.325,-.2],[.25,-.595,.5,-.62,.83,-.655,1.05,-.62,1.25,-.55,1.325,-.5]],
  v_hat:[[.26,.84,.5,.855,.7,.84,.84,.785,.855,.72,.88,.69,.95,.66,1,.58,1.3,.1,1.35,-.02,1.38,-.12],[.26,-.235,1.38,-.23]],
  v_ret:[[.265,.74,.5,.745,.7,.735,.79,.71,.8,.66,.9,.625,.97,.55,1.38,.03,1.41,-.05],[.265,-.35,1.2,-.335,1.41,-.31]],
  v_elf:[[.255,1.03,.5,1.04,.75,1.02,.86,.965,.87,.9,.93,.86,.99,.8,1.27,.2,1.31,.08,1.335,-.02],[.255,-.105,1.335,-.08]],
  v_sup:[[.235,.875,.4,.885,.55,.86,.67,.845,.72,.78,.83,.74,.87,.66,1,.3,1.045,.12,1.06,0],[.235,-.36,.7,-.42,.86,-.39,1,-.24,1.04,-.16,1.06,-.1]],
  v_pik:[[.485,1.365,1.08,1.365,1.11,1.34,1.17,1.2,1.72,.86,1.79,.78,1.797,.7],[.485,.33,1.797,.33]],
  v_70:[[.255,.81,.55,.82,.75,.805,.85,.76,.86,.7,.88,.67,.95,.655,1.1,.42,1.33,.04,1.37,-.1,1.39,-.2],[.255,-.28,1.39,-.255]],
  taksi:[[.3,1.03,.6,1.02,.95,.98,1.04,.975,1.05,.93,1.1,.82,1.13,.78,1.66,.44,1.705,.36,1.715,.25],[.3,-.095,1.715,-.095]],
  polis:[[.23,.87,.4,.92,.95,.92,.975,.86,1.1,.66,1.2,.47,1.28,.25,1.33,.02,1.335,-.05],[.23,-.205,1.335,-.215]],
  tyard:[[.62,1.5,.8,1.58,.9,1.66,1.3,1.8,1.36,1.82,1.6,1.76,1.7,1.7,1.9,1.54,2,1.42,2.08,1.3,2.14,1.1],[.62,.78,2.14,.78]],
  yuk:[[1.26,3.495,2.9,3.495],[1.26,2.69,2.9,2.69]]};OUT.taksiE=OUT.taksi;
/* avtobusun qabaq qapısı sağdadır, iki taylıdır: [qabaq z, orta z, arxa z] */
const BUS={bus:[5.03,4.385,3.74],busE:[4.67,4.025,3.38]},BY=[.32,2.5];
const key=k=>/^yuk/.test(k)?'yuk':k;
/* maşının hansı hissələri qapıya düşür */
const parts=c=>{const b=c.body.children.filter(m=>m.isMesh&&m.geometry.attributes.position&&m.geometry.attributes.normal);if(c.glb&&A.XG[c.k])return b.slice(0,A.XG[c.k].body.length);if(/^yuk/.test(c.k))return b.slice(0,1);return c.glb&&A.GM[c.k]&&(OUT[c.k]||BUS[c.k])?b.slice(0,1):null};
/* y,z sınıq xəttində y-ə uyğun z */
const at=(L,y)=>{for(let i=2;i<L.length;i+=2)if(y<=L[i]||i==L.length-2){const d=L[i]-L[i-2];return lerp(L[i-1],L[i+1],d>1e-6?clamp((y-L[i-2])/d,0,1):1)}};
/* həndəsəni cizgi üzrə iki yerə bölür: eyni təpə massivləri, iki indeks (gövdə, qapı) */
const cut=(g,F,R,s,xm,mir,xl,belt)=>{const at_=g.attributes,K=Object.keys(at_),P=at_.position.array,n0=at_.position.count,I=g.index?g.index.array:null,nt=(I?I.length:n0)/3,y0=F[0],y1=F[F.length-2],zf=Math.max(...F.filter((_,i)=>i%2)),zr=Math.min(...R.filter((_,i)=>i%2));
  const ys=[...new Set([...F,...R].filter((_,i)=>i%2<1))].sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>1e-4),bs=ys.slice(1).map((y,i)=>[ys[i],y,at(F,ys[i]+1e-6),at(F,y-1e-6),at(R,ys[i]+1e-6),at(R,y-1e-6)]);
  const ex=K.map(()=>[]);let n=n0;const val=(i,v,j)=>{const S=at_[K[i]].itemSize;return v<n0?at_[K[i]].array[v*S+j]:ex[i][(v-n0)*S+j]},mix=(a,b,t)=>{for(let i=0;i<K.length;i++){const S=at_[K[i]].itemSize;for(let j=0;j<S;j++)ex[i].push(lerp(val(i,a,j),val(i,b,j),t))}return n++};
  const pi=K.indexOf('position'),Y=v=>val(pi,v,1),Z=v=>val(pi,v,2),bod=[],dor=[],mr=[],fan=(o,p)=>{for(let i=2;i<p.length;i++)o.push(p[0],p[i-1],p[i])};
  const spl=(p,d)=>{const a=[],b=[],D=p.map(d);for(let i=0;i<p.length;i++){const j=(i+1)%p.length,u=D[i],v=D[j];if(u>=0)a.push(p[i]);if(u<=0)b.push(p[i]);if(u>1e-7&&v<-1e-7||u<-1e-7&&v>1e-7){const q=mix(p[i],p[j],u/(u-v));a.push(q);b.push(q)}}return[a.length>2&&D.some(q=>q>1e-7)?a:null,b.length>2&&D.some(q=>q<-1e-7)?b:null]};
  for(let t=0;t<nt;t++){const a=I?I[t*3]:t*3,b=I?I[t*3+1]:t*3+1,c=I?I[t*3+2]:t*3+2,ya=P[a*3+1],yb=P[b*3+1],yc=P[c*3+1],za=P[a*3+2],zb=P[b*3+2],zc=P[c*3+2],xa=P[a*3]*s,xb=P[b*3]*s,xc=P[c*3]*s;
    if(mir){const m=mir(Math.min(xa,xb,xc),(ya+yb+yc)/3,(za+zb+zc)/3,Math.max(ya,yb,yc)-Math.min(ya,yb,yc),Math.max(za,zb,zc)-Math.min(za,zb,zc));if(m>0){mr.push(a,b,c);continue}if(m<0){bod.push(a,b,c);continue}}
    const cy=(ya+yb+yc)/3;if(cy<belt&&xa+xb+xc<xl*3&&xa+xb+xc>xl*1.1){/* qapının arxasındakı astar açıq qapıda görünməsin */const cz=(za+zb+zc)/3;if(cy>y0&&cz<at(F,cy)&&cz>at(R,cy))continue}
    if(xa+xb+xc<(cy<belt?xl:xm)*3||ya<y0&&yb<y0&&yc<y0||ya>y1&&yb>y1&&yc>y1||za<zr&&zb<zr&&zc<zr||za>zf&&zb>zf&&zc>zf){bod.push(a,b,c);continue}
    let q=[a,b,c],r=spl(q,v=>Y(v)-y0);if(r[1])fan(bod,r[1]);q=r[0];if(!q)continue;
    for(let i=0;i<bs.length&&q;i++){const B=bs[i],h=B[1]-B[0];r=spl(q,v=>B[1]-Y(v));let w=r[0];q=r[1];if(!w)continue;r=spl(w,v=>B[2]+(B[3]-B[2])*(Y(v)-B[0])/h-Z(v));if(r[1])fan(bod,r[1]);w=r[0];if(!w)continue;r=spl(w,v=>Z(v)-B[4]-(B[5]-B[4])*(Y(v)-B[0])/h);if(r[1])fan(bod,r[1]);if(r[0])fan(dor,r[0])}
    if(q)fan(bod,q)}
  const AT={};K.forEach((k,i)=>{const o=at_[k],a=new o.array.constructor(o.array.length+ex[i].length);a.set(o.array);a.set(ex[i],o.array.length);AT[k]=new T.BufferAttribute(a,o.itemSize,o.normalized)});
  const mk=ix=>{const q=new T.BufferGeometry;for(const k in AT)q.setAttribute(k,AT[k]);q.setIndex(new T.BufferAttribute(new Uint32Array(ix),1));return q};return{b:mk(bod),d:mk(dor.concat(mr)),dor,P:AT.position.array}};
/* rəngli kiçik həndəsə: zolaq, səth, qutu */
const Q=()=>{const p=[],c=[],ix=[],col=new T.Color;return{quad(a,b,d,e,h){col.set(h);const o=p.length/3;for(const q of[a,b,d,e]){p.push(...q);c.push(col.r,col.g,col.b)}ix.push(o,o+1,o+2,o,o+2,o+3)},box(x,y,z,w,h,d,hx){const g=new T.BoxGeometry(w,h,d);col.set(hx);const o=p.length/3,a=g.attributes.position.array;for(let i=0;i<a.length;i+=3){p.push(a[i]+x,a[i+1]+y,a[i+2]+z);c.push(col.r,col.g,col.b)}for(const i of g.index.array)ix.push(i+o)},
  geo(){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));return g}}};
const inM=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.8,metalness:0,envMapIntensity:.5});
/* bir qapı (və ya avtobusun bir tayı): kəsik, qapının kənarı və iç üzü */
const leaf=(ms,F,R,s,o)=>{const y0=F[0],y1=F[F.length-2];let sx=0;/* yan səthin ən geniş yeri */
  for(const m of ms){const P=m.geometry.attributes.position.array;for(let i=0;i<P.length;i+=3)if(P[i+1]>y0&&P[i+1]<lerp(y0,y1,.4)&&P[i+2]<at(F,P[i+1])&&P[i+2]>at(R,P[i+1]))sx=Math.max(sx,P[i]*s)}
  let grip=null,mir=null,belt=y1;if(o.car){/* qapıdakı güzgü qapı ilə birlikdə gedir */belt=o.belt;const zb=at(F,belt+.02);mir=(x,y,z,h,l)=>{if(y<belt-.03||y>belt+.42||z>zb+.3||z<zb-.62||h>.4||l>.5)return 0;return x>sx-(y>belt+.06?.13:.015)?1:0}}else if(o.mb)mir=(x,y,z)=>x>sx+.05&&z>F[1]-.12?-1:0;
  const C=ms.map(m=>cut(m.geometry,F,R,s,sx*(o.xm||.5),mir,sx*.8,o.belt||9));
  /* səthin x-i: (y,z) nöqtəsində qapı üçbucaqlarının ən kənarı */const tr=[];for(const c of C)for(let i=0;i<c.dor.length;i+=3){const a=c.dor[i]*3,b=c.dor[i+1]*3,d=c.dor[i+2]*3,P=c.P;tr.push([P[a]*s,P[a+1],P[a+2],P[b]*s,P[b+1],P[b+2],P[d]*s,P[d+1],P[d+2]])}
  const NB=24,bk=Array.from({length:NB},()=>[]),bi=y=>clamp((y-y0)/(y1-y0)*NB|0,0,NB-1);for(const t of tr)for(let i=bi(Math.min(t[1],t[4],t[7])-.01),e=bi(Math.max(t[1],t[4],t[7])+.01);i<=e;i++)bk[i].push(t);
  const skin=(y,z)=>{let m=-1;for(const t of bk[bi(y)]){if(z>t[2]+.01&&z>t[5]+.01&&z>t[8]+.01||z<t[2]-.01&&z<t[5]-.01&&z<t[8]-.01)continue;const d=(t[4]-t[7])*(t[2]-t[8])+(t[8]-t[5])*(t[1]-t[7]);if(Math.abs(d)<1e-9)continue;const u=((t[4]-t[7])*(z-t[8])+(t[8]-t[5])*(y-t[7]))/d,v=((t[7]-t[1])*(z-t[8])+(t[2]-t[8])*(y-t[7]))/d;if(u<-.002||v<-.002||u+v>1.002)continue;m=Math.max(m,u*t[0]+v*t[3]+(1-u-v)*t[6])}return m};
  /* cizgi boyunca nöqtələr */const L=[],add=(y,z)=>{const q=L[L.length-1];if(q){const l=Math.hypot(y-q[0],z-q[1]),n=Math.max(1,Math.ceil(l/.1));for(let i=1;i<=n;i++)L.push([lerp(q[0],y,i/n),lerp(q[1],z,i/n)])}else L.push([y,z])};for(let i=0;i<F.length;i+=2)add(F[i],F[i+1]);for(let i=R.length-2;i>=0;i-=2)add(R[i],R[i+1]);add(F[0],F[1]);
  const cy=(y0+y1)/2,cz=(at(F,cy)+at(R,cy))/2;let lx=sx;const X=L.map(([y,z])=>{let x=-1;for(const e of[.02,.05,.1]){x=skin(y+(cy-y)*e,z+(cz-z)*e);if(x>sx*.45)break}return lx=x>sx*.45?x:lx});X[0]=X[X.length-1]=skin(y0+.03,at(F,y0)-.04)>0?skin(y0+.03,at(F,y0)-.04):X[1];
  const rd=Q(),rb=Q(),W=o.bus?.05:.07,D=0xffffff;for(let i=1;i<L.length;i++){const [ya,za]=L[i-1],[yb,zb]=L[i],a=X[i-1],b=X[i];if(o.open&&ya>belt-.03&&yb>belt-.03)continue;rd.quad([s*(a-.004),ya,za],[s*(b-.004),yb,zb],[s*(b-W),yb,zb],[s*(a-W),ya,za],D);const e=.988,q=(y,z,x)=>[s*x,cy+(y-cy)*1.004,cz+(z-cz)*1.004];rb.quad(q(ya,za,a-.006),q(yb,zb,b-.006),q(yb,zb,b-.17),q(ya,za,a-.17),D)}
  /* iç üz */const ip=Q(),ct=o.ct||{},T0=ct.T0??0x2b2d31,LO=ct.LO??0x222428,B=Math.min(belt-.015,y1),nu=8,nv=7,pt=(u,v)=>{const y=lerp(y0+.012,B,v),z=lerp(at(R,y)+.012,at(F,y)-.012,u);let x=skin(y,z);if(x<sx*.45)x=sx*.97;return[s*(x-W-.012*Math.sin(v*PI)),y,z]};
  if(!o.bus){const g=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)g.push(pt(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ip.quad(g[a],g[a+1],g[a+nu+2],g[a+nu+1],j>nv-3?T0:LO)}
    const zF=at(F,lerp(y0,B,.6)),zR=at(R,lerp(y0,B,.6)),za=lerp(zR,zF,.42),yy=lerp(y0,B,.62),xi=(skin(yy,za)>0?skin(yy,za):sx)-W-.045,w=(zF-zR);grip=[s*(xi-.045),yy+.02,lerp(zR,zF,.2),lerp(zR,zF,.66)];ip.box(s*xi,yy,za,.075,.05,w*.5,ct.st?ct.st.k:0x33353a);ip.box(s*(xi+.02),yy+.12,lerp(zR,zF,.72),.03,.028,.11,0x9a9da2);ip.box(s*(xi+.01),lerp(y0,B,.2),lerp(zR,zF,.55),.06,.13,w*.55,LO)}
  return{C,grip,rd:rd.geo(),rb:rb.geo(),ip:o.bus?null:ip.geo(),sx,h:[s*((skin(lerp(y0,belt,.5),at(F,lerp(y0,belt,.5))-.05)||sx)-.03),Math.max(...F.filter((_,i)=>i%2))-.02],y0,y1,belt,open:o.open,s,zr:at(R,lerp(y0,y1,.3)),zw:at(F,belt+.04)-.04,zt:at(F,y1)}};
const rimM=c=>{if(c.pm&&!/^yuk/.test(c.k))return c.pm;const m=c.qm||(c.qm=new T.MeshStandardMaterial({roughness:.4,metalness:.1,side:2}));if(/^yuk/.test(c.k)){const u=c.body.children[0].material.userData.uP;m.color.copy(u?u.value:m.color)}else m.color.set(c.k=='polis'||c.k=='tyard'?0xe6e8ea:0x16181b);return m};
/* salon: cockpit.js-dəki salonun gövdəsiz və sürücü qapısız hissəsi */
const WL=0x17181b,inner=(k,l,gm)=>{const bus=!!BUS[k],yk=/^yuk/.test(k),s=l.s,y0=l.y0+.025,W=l.sx-(bus?.15:.07),zf=(bus?5.2:l.h[1])-.03,z2=bus?zf:Math.min(zf,l.zw),yb=l.belt-.08,EZ=A.CKP?A.CKP.cabin(k).E[2]+.16:9,zr=bus?2.4:l.zr-(yk?.3:.42),q=Q(),ro=[-W,W],top=l.y1+(bus?.05:.06);
  /* döşəmə və qabaq divar; tək üzlü modellərdə (polis, təcili yardım, avtobus) qalan divarlar və tavan da */q.quad([-W,y0,zr],[W,y0,zr],[W,y0,zf],[-W,y0,zf],WL);const B=l.belt-.05;if(!bus)q.quad([-W,y0,zf],[W,y0,zf],[W,B,zf],[-W,B,zf],WL);if(!l.open){const T1=gm?top:B;q.quad([-W,y0,zr],[W,y0,zr],[W*.8,T1,zr],[-W*.8,T1,zr],WL)}if(gm){const e=-s*W;q.quad([e,y0,zr],[e,y0,zf],[e,B,zf],[e,B,zr],WL);if(bus){q.quad([e,B,zr],[e,B,zf],[e,top,zf],[e,top,zr],0x2a2c30);const f=-e*.8;q.quad([f,y0,zr],[f,y0,l.zr-.02],[f,top,l.zr-.02],[f,top,zr],WL)}const w=bus?W:W*.72,z1=bus?zf:Math.min(l.zt,zf);q.quad([-w,top,zr],[w,top,zr],[w,top,z1],[-w,top,z1],0x55565a)}
  const r={E:null,ms:[[q.geo(),inM]]};
  try{const c=A.CKP&&A.CKP.cabin(k);if(c&&c.ct){const t=c.ct,cu=(mt,a,b,e)=>{const m=c.grp.children.find(q=>q.material===mt);if(!m)return;const I=m.geometry.index.array,P=m.geometry.attributes.position.array.slice(),g=new T.BufferGeometry,l=[];for(const n in m.geometry.attributes)g.setAttribute(n,m.geometry.attributes[n]);
      for(let i=a;i<I.length;i+=3){if(i>=b&&i<e)continue;let o=63;for(let j=0;j<3;j++){const v=I[i+j]*3;o&=(P[v]>W?1:0)|(P[v]<-W?2:0)|(P[v+1]<y0?4:0)|(P[v+2]>zf?8:0)|(P[v+2]<zr?16:0)|(P[v+1]>top-.02||P[v+2]>EZ&&!bus&&P[v+1]>l.belt+.13?32:0)}if(!o)l.push(I[i],I[i+1],I[i+2])}
      for(let i=0;i<P.length;i+=3){P[i]=clamp(P[i],-W,W);P[i+1]=Math.max(P[i+1],y0);P[i+2]=clamp(P[i+2],zr,P[i+1]>yb?z2:zf)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(new T.BufferAttribute(new Uint32Array(l),1));r.ms.push([g,mt])};
    cu(c.soft,t.s0,t.s1,t.s2);cu(c.gloss,t.g0,t.g1,t.g2);r.c=c;r.E=c.E;r.ms.push([t.seat(),c.soft])}}catch(e){console.warn('qapı salonu',e)}return r};
/* hazır kəsiklər: zədəsiz maşın üçün model başına bir dəfə */const DC={};
const make=c=>{const ms=parts(c);if(!ms)return null;const kk=key(c.k),own=!!c.dg;if(!own&&DC[c.k])return DC[c.k];const X=A.XG[c.k],gm=!X&&kk!='yuk',L=[],ck=A.CKP?A.CKP.cabin(c.k):null;
  if(BUS[c.k]){const [a,b,d]=BUS[c.k];for(const [f,r,e] of[[a,b,1],[b,d,-1]]){const q=leaf(L.length?[{geometry:L[0].C[0].b}]:ms,[BY[0],f,BY[1],f],[BY[0],r,BY[1],r],-1,{bus:1,xm:.8});if(e<0)q.h[1]=d+.02;q.e=e;L.push(q)}}
  else{/* şüşənin aşağı kənarı */let belt=kk=='yuk'?1.95:kk=='polis'?.97:1.38;const [F,R]=OUT[kk];if(X){belt=9;X.body.forEach(([n],i)=>{if(n!='glass')return;const P=ms[i].geometry.attributes.position.array;for(let j=0;j<P.length;j+=3)if(P[j]>.3&&P[j+1]>F[0]+.3&&P[j+1]<F[F.length-2]&&P[j+2]<at(F,P[j+1])&&P[j+2]>at(R,P[j+1]))belt=Math.min(belt,P[j+1])});if(c.k=='x_spr'||belt>8)belt=F[F.length-6]+.03}
    L.push(leaf(ms,F,R,1,{car:kk!='yuk',mb:kk=='yuk',xm:kk=='yuk'?.8:.5,ct:ck&&ck.ct?{...ck.ct,st:ck.st}:null,belt,open:c.k=='x_spr'}))}
  const r={L,gm,iq:own&&DC[c.k]?DC[c.k].iq:inner(c.k,L[L.length-1],gm)};if(!own)DC[c.k]=r;return r};
/* ---------- qapını maşına tax / çıxart ---------- */
const can=c=>{if(!c||c.mt||c.gho)return false;const yk=/^yuk/.test(c.k);return!!(yk?OUT.yuk:(OUT[c.k]||BUS[c.k])&&c.glb)&&!!parts(c)};
const put=c=>{if(c.dr)return c.dr;const M=make(c);if(!M)return null;const ms=parts(c),d={M,ms,gs:[],a:0,add:[]},hs=(g,m,p,sh=1)=>{const q=new T.Mesh(g,m);q.castShadow=!!sh;q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q},rm=rimM(c);
  const last=M.L[M.L.length-1];ms.forEach((m,i)=>{m.visible=false;d.add.push(hs(last.C[i].b,m.material,c.body,m.castShadow))});
  for(const l of M.L){const g=new T.Group,n=new T.Group;g.position.set(l.h[0],0,l.h[1]);n.position.set(-l.h[0],0,-l.h[1]);g.add(n);ms.forEach((m,i)=>{const q=l.C[i];hs(q.d,m.material,n,m.castShadow);if(M.gm){/* model tək üzlüdür: içəridən görünən əks üz */if(!q.f){q.f=q.d.clone();const I=q.f.index.array;for(let j=0;j<I.length;j+=3){const e=I[j];I[j]=I[j+1];I[j+1]=e}}hs(q.f,m.material,n,0)}});hs(l.rd,rm,n);if(l.ip)hs(l.ip,inM,n);c.body.add(g);d.gs.push(g);d.add.push(g,hs(l.rb,rm,c.body,0))}
  if(M.iq){const g=new T.Group;for(const [q,m] of M.iq.ms)hs(q,m,g,0);const w=M.iq.c&&M.iq.c.w&&M.iq.c.w.grp;if(w){const W=w.clone(true);W.position.set(...M.iq.c.H);g.add(W)}c.body.add(g);d.add.push(g)}
  c.dr=d;return d};
const off=c=>{const d=c&&c.dr;if(!d)return;for(const m of d.ms)m.visible=true;for(const o of d.add)c.body.remove(o);c.dr=null};
/* a: 0 örtülü .. 1 tam açıq */
const MAX=1.12,set=(c,a)=>{const d=c.dr;if(!d)return;d.a=a;d.M.L.forEach((l,i)=>{const g=d.gs[i],m=(l.e?1.45:MAX)*a;g.rotation.y=-l.s*(l.e||1)*m;g.position.x=l.h[0]+l.s*.045*Math.sin(Math.min(1,a*2)*PI/2)})};
/* ---------- səslər: açılanda dil və həncə, örtüləndə tok zərbə; avtobusda hava ---------- */
const snd=(on,bus)=>{const ac=A.ac;if(!ac||!A.snd)return;try{const t=ac.currentTime+.01,out=ac.createGain();out.gain.value=.6;out.connect(A.wld);const n=(a,d,type,f,v,q=.8)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=A.nb;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(.0001,t+a);g.gain.linearRampToValueAtTime(v,t+a+.003);g.gain.exponentialRampToValueAtTime(.0008,t+a+d);s.connect(b);b.connect(g);g.connect(out);s.start(t+a,Math.random()*.4);s.stop(t+a+d+.02)},
  o=(a,d,f0,f1,v)=>{const s=ac.createOscillator(),g=ac.createGain();s.frequency.setValueAtTime(f0,t+a);s.frequency.exponentialRampToValueAtTime(f1,t+a+d);g.gain.setValueAtTime(.0001,t+a);g.gain.linearRampToValueAtTime(v,t+a+.004);g.gain.exponentialRampToValueAtTime(.0008,t+a+d);s.connect(g);g.connect(out);s.start(t+a);s.stop(t+a+d+.02)};
  if(bus){n(0,.55,'highpass',2600,.12);if(!on){o(.5,.12,95,55,.3);n(.5,.07,'lowpass',900,.25)}else n(.45,.1,'bandpass',500,.12)}
  else if(on){n(0,.03,'bandpass',2300,.32,2);n(.045,.035,'bandpass',1300,.3,1.5);o(.04,.08,150,90,.16);n(.1,.28,'bandpass',420,.035,3)}
  else{o(0,.16,118,52,.62);n(0,.075,'lowpass',1100,.5);n(.022,.03,'bandpass',2100,.24,2);n(.05,.12,'lowpass',420,.14)}}catch(_){}};
/* ---------- minmə və düşmə ---------- */
/* yerli koordinat: x sola, z qabağa (maşının özü kimi); s qapının tərəfi */
let S=null;const E3=new V3,angd=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),hyp=Math.hypot;
const geom=c=>{const M=make(c),bus=!!BUS[c.k],l=M.L[0],e=M.L[M.L.length-1],s=l.s,E=M.iq.E||[.36,1.15,.1],sx=Math.max(...M.L.map(q=>q.sx));
  if(bus){const zm=(l.h[1]+e.h[1])/2;return{M,bus,big:1,s,A:[s*(sx+.75),zm],B:[s*(sx-.45),zm],in:[-s*.15,zm+.1],y:.34}}
  const sz=E[2]-.17,sx1=Math.max(E[0]+.8,sx+.26);return{M,s,sx,A:[sx+.42,Math.min(e.zr-.22,sz-.05)],B:[sx1,sz+.04],in:[E[0],sz],/* alçaq damda baş damdan çıxmasın */y:E[1]-.74-(e.open?0:clamp(E[1]+.171-e.y1,0,.2)),hi:E[1]>1.6,big:E[1]>1.6}};
const w2l=(c,x,z)=>{const h=c.h,dx=x-c.x,dz=z-c.z,f=Math.sin(h),g=Math.cos(h);return[dx*g-dz*f,dx*f+dz*g]},l2w=(c,x,z)=>{const f=Math.sin(c.h),g=Math.cos(c.h);return[c.x+x*g+z*f,c.z-x*f+z*g]};
/* qapının yanı boşdurmu */const free=(c,p)=>{const [x,z]=l2w(c,...p);return!A.block(x,z,c.y||0,c)};
const T0=.42,T1=.4;
/* ---------- qapını əllə çəkib örtmək: gövdə qapıya əyilir, sol əl dəstəyi tutur ---------- */
/* oynaqlar r0 modelinin sükunət fəzasındadır; sıra people/r0.json-dakı sümük sırasıdır */
const JT={lc:[.0702,1.4491,-.028],sp:[-.0003,1.0153,-.0016],s1:[.0039,1.1624,-.0081],s2:[.0006,1.3067,-.019],hd:[.0037,1.5242,.0083],lu:[.2101,1.4277,-.0252],lf:[.4155,1.2292,-.0193],lh:[.5856,1.0458,.0805],ru:[-.2102,1.4277,-.0254],rf:[-.4156,1.2294,-.0193],rh:[-.5862,1.0457,.0805]},
  UP=[1,2,3,4,5,6,7,8,9,14,15,16,17],q0=new T.Quaternion,m0=new T.Matrix4,va=new V3,vb=new V3,vc=new V3,vd=new V3,ve=new V3,vt=new V3,vw=new V3,jp=(M,b,j,o)=>{const e=b*12,[x,y,z]=JT[j];return o.set(M[e]*x+M[e+1]*y+M[e+2]*z+M[e+3],M[e+4]*x+M[e+5]*y+M[e+6]*z+M[e+7],M[e+8]*x+M[e+9]*y+M[e+10]*z+M[e+11])};
/* sümükləri p nöqtəsi ətrafında q qədər döndərir */const rot=(M,L,p,q)=>{const R=m0.makeRotationFromQuaternion(q).elements;for(const b of L){const e=b*12;for(let c=0;c<4;c++){let x=M[e+c],y=M[e+4+c],z=M[e+8+c];if(c==3){x-=p.x;y-=p.y;z-=p.z}M[e+c]=R[0]*x+R[4]*y+R[8]*z+(c==3?p.x:0);M[e+4+c]=R[1]*x+R[5]*y+R[9]*z+(c==3?p.y:0);M[e+8+c]=R[2]*x+R[6]*y+R[10]*z+(c==3?p.z:0)}}};
const eu=new T.Euler;const bend=(M,l)=>{const J=['sp','s1','s2'];/* əvvəl çanaq qapıya tərəf sürüşür, bel oradan əyilir */const h=Math.min(1,l);for(let b=0;b<22;b++){M[b*12+3]+=.1*h;M[b*12+11]+=.05*h}rot(M,UP,va.set(.1*h,.52,.05*h),q0.setFromEuler(eu.set(.2*l,-.05*l,-.3*l,'YXZ')));for(let i=0;i<3;i++){jp(M,i+1,J[i],va);rot(M,UP.slice(i),va,q0.setFromEuler(eu.set(.09*l,-.1*l,-.1*l,'YXZ')))}/* çiyin irəli çıxır */jp(M,6,'lc',va);rot(M,[6,7,8,9],va,q0.setFromEuler(eu.set(0,-.3*h,.12*h,'YXZ')));/* baş düz qalır və qapıya baxır */jp(M,5,'hd',va);rot(M,[5],va,q0.setFromEuler(eu.set(-.25*l,.6*l,.35*l,'YXZ')))};
/* iki sümüklü qol: bilək t-yə çatır, dirsək po tərəfə baxır */const arm=(M,L,t,po)=>{const [u,f,h]=L,S1=u==7?'l':'r';jp(M,u,S1+'u',va);jp(M,f,S1+'f',vb);jp(M,h,S1+'h',vc);const la=va.distanceTo(vb),lb=vb.distanceTo(vc),d=vd.copy(t).sub(va),D=Math.min(d.length(),(la+lb)*.995);d.normalize();const x=(la*la-lb*lb+D*D)/(2*D),y=Math.sqrt(Math.max(0,la*la-x*x));
  ve.copy(po).addScaledVector(d,-po.dot(d)).normalize();const mid=ve.multiplyScalar(y).addScaledVector(d,x).add(va),end=d.multiplyScalar(D).add(va);rot(M,L,va,q0.setFromUnitVectors(vb.sub(va).normalize(),vc.copy(mid).sub(va).normalize()));jp(M,f,S1+'f',va);jp(M,h,S1+'h',vb);rot(M,[f,h],va,q0.setFromUnitVectors(vb.sub(va).normalize(),end.sub(va).normalize()))};
/* k: 0 əl sükandadır .. 1 əl qapıdadır; qapının indiki bucağı üçün bütün sümüklər */
const PM=new Float32Array(264),PL=new V3(.35,-1,-.25),PR=new V3(-.5,-1,-.4),HL=new V3,HR=new V3,GR=new V3;
const reach=(k,D)=>{const {c,g}=S,B=A.hum().bones,l=g.M.L[0],d=c.car.dr;if(!d||!l.grip)return null;const q=d.gs[0],w=q.rotation.y,cs=Math.cos(w),sn=Math.sin(w),x=l.grip[0]-l.h[0],/* dəstəkdə çiyinə ən yaxın yer */gp=u=>{const z=lerp(l.grip[2],l.grip[3],u)-l.h[1];return GR.set(q.position.x+x*cs+z*sn-S.p[0],l.grip[1]-g.y+.5,q.position.z-x*sn+z*cs-S.p[1])};if(S.gu===undefined){PM.set(B);bend(PM,1);jp(PM,7,'lu',va);let m=9;for(let u=0;u<=1.01;u+=.125){const n=gp(u).distanceTo(va);if(n<m){m=n;S.gu=u}}}gp(S.gu);
  jp(B,9,'lh',HL);jp(B,17,'rh',HR);const R0=.535,fit=e=>{PM.set(B);bend(PM,e);jp(PM,7,'lu',va);vt.copy(va).sub(GR);const n=vt.length();vt.multiplyScalar(.1/n).add(GR);return n-.1};let e=0;if(fit(0)>R0){let a=0,b=1.25;for(let i=0;i<9;i++){const m=(a+b)/2;if(fit(m)>R0)a=m;else b=m}e=b}S.far=fit(e)-R0;S.ln=e;if(D)D.push(...[GR.x,GR.y,GR.z,va.x,va.y,va.z,e,S.far].map(v=>+v.toFixed(2)));
  if(k<1){vw.copy(vt);PM.set(B);bend(PM,e*k);vt.copy(vw).sub(HL).multiplyScalar(k).add(HL);vt.y+=.05*Math.sin(k*PI)}arm(PM,[7,8,9],vt,PL);vt.copy(HR);arm(PM,[15,16,17],vt,PR);return PM};
/* çəkmə: əl çatır, qapı çəkilir, sonda çırpılır */const T2=.5,T3=.62,dv=a=>1-(1-a)*(1-a)*(.4+.6*(1-a));
/* c: {car,x,z,y,h,hl}; dönüş: hərəkət başladımı */
const begin=(mode,c,cb)=>{if(S)return false;if(!can(c.car)||!A.hum())return false;const m=A.hum().meta;if(!m.min)return false;let g;try{g=geom(c.car)}catch(e){console.warn('qapı',e);return false}if(!free(c,g.A)||!free(c,g.B)&&!g.bus)return false;
  S={mode,c,g,cb,t:0,a:0,s:mode=='in'?0:1,ph:mode=='in'?'run':'open',lock:true,foot:A.foot,cy:0,v:0,h:0,mt:m};const pl=A.pl;
  if(mode=='in'){const p=w2l(c,pl.x,pl.z),W=(g.sx||1.25)+.42,L=c.hl+.5,Q=[];const sd=p[0]*g.s;S.p=p;S.h=angd(c.h,pl.h);S.v=Math.abs(pl.vf||0);
    if(sd<W-.24){let best=null;for(const e of[1,-1]){const q=[];if(sd<-W+.44){if(Math.abs(p[1])<L)q.push([-g.s*W,e*L])}q.push([g.s*W,e*L]);let d=0,o=p;for(const r of[...q,g.A]){d+=hyp(r[0]-o[0],r[1]-o[1]);o=r}if(!best||d<best.d)best={d,q}}Q.push(...best.q)}S.q=[...Q,g.A];S.lim=S.t+4}
  else{S.p=g.in.slice();S.h=0;put(c.car);set(c.car,0);snd(1,g.bus)}
  pose(0);return true};
const len=(p,q)=>hyp(p[0]-q[0],p[1]-q[1]);
/* nöqtəyə doğru addım; çatanda true */const go=(q,v,dt,last)=>{const d=len(S.p,q),k=Math.min(1,v*dt/(d||1e-6));if(d>.02){const h=Math.atan2(q[0]-S.p[0],q[1]-S.p[1]);S.h+=angd(S.h,h)*(1-Math.exp(-10*dt));S.p=[lerp(S.p[0],q[0],k),lerp(S.p[1],q[1],k)]}S.cy+=Math.min(d,v*dt)/(v>3.6?2.357:1.496);S.v=v;return k>=1||d<.03};
const turn=(h,dt,r=9)=>{S.h+=angd(S.h,h)*(1-Math.exp(-r*dt))};
/* personajı çəkir və oyunçunun yerini qoyur */
const pose=dt=>{const {c,g,mt}=S,[x,z]=l2w(c,S.p[0],S.p[1]),pl=A.pl;let y=A.surf(x,z,c.y||0),ra,rb,t;S.car=c.car;
  if(!g.bus&&S.s>0){const n=mt.min[1],f=S.s*(n-1),i=Math.min(n-2,Math.floor(f));ra=mt.min[0]+i;rb=ra+1;t=f-i;const my=lerp(mt.miny[i],mt.miny[i+1],t);c.car.gr.updateWorldMatrix(true,false);E3.set(S.p[0],g.y-.5,S.p[1]).applyMatrix4(c.car.gr.matrixWorld);y=lerp(y,E3.y,my);/* hündür maşında ayaq əvvəlcə pilləyə qalxır */if(g.hi)y+=Math.sin(my*PI)*.08}
  else if(g.bus&&S.s>0)y+=(g.y)*sm(S.s*2.2);
  A.draw(x,y,z,c.h+S.h,ra,rb,t,S.v,S.cy,S.k>0?reach(sm(S.k)):null);if(S.lock){pl.x=x;pl.z=z;pl.y=A.surf(x,z,c.y||0);pl.vx=pl.vz=pl.vf=0;const f=A.foot;if(f){f.vh=c.h+S.h;f.ph=0;f.lx=undefined;f.cy=S.cy;f.ln=0;f.tr=0}
    /* kamera: qapı görünsün deyə maşına bir az yandan baxır */const p=S.p,sd=p[0]<0?-1:1;let w=c.h-g.s*(S.mode=='in'||g.big?.42:.42*(1-sm(S.e||0)));/* qapını çəkəndə əl görünsün deyə daha yandan */if(S.mode=='in'&&!g.bus&&S.s>.45)w=c.h-.92;if(g.big&&S.mode=='in'&&sd!=g.s){w=c.h-sd*.42}if(g.big&&S.mode=='in'&&S.ph=='run'&&S.q.length>1&&p[1]>c.hl)w=c.h+g.s*PI/2;pl.h=dt?pl.h+angd(pl.h,w)*(1-Math.exp(-3.5*dt)):pl.h;
    /* avtobus və yük maşınında kamera kuzovun içinə düşəcəksə, birbaşa boş tərəfə keçir */if(g.big&&S.mode=='in'&&S.ph!='bus'&&S.ph!='sit'&&Math.abs(angd(pl.h,w))>.03){const a=pl.h-c.h;if([1.5,3,4.3].some(k=>Math.abs(p[0]-Math.sin(a)*k)<c.hw+.25&&Math.abs(p[1]-Math.cos(a)*k)<c.hl+.25)){pl.h=w;A.cut()}}}};
const finish=()=>{if(!S)return;const c=S.c.car;off(c);S=null};
const stop=()=>{if(S){if(S.mode=='in'&&S.ph=='shut')A.hide();off(S.c.car);S=null}};
const step=dt=>{if(!S)return false;const {c,g}=S,car=c.car;if(S.lock&&A.foot!==S.foot||!car.gr.parent){const l=S.lock;stop();return false}S.t+=dt;
  if(S.mode=='in'){
    if(S.ph=='run'){const q=S.q[0],d=S.q.reduce((n,r,i)=>n+len(i?S.q[i-1]:S.p,r),0),v=lerp(S.v,d>1.5?5:2.4,1-Math.exp(-6*dt));if(go(q,v,dt)){S.q.shift()}
      if((d<.7||!S.q.length)&&!car.dr){put(car);snd(1,g.bus);S.o=0}if(car.dr){S.a=Math.min(1,S.a+dt/T0);set(car,sm(S.a))}
      if(!S.q.length||S.t>S.lim){S.p=g.A.slice();S.ph='wait';S.v=0}}
    else if(S.ph=='wait'){S.v=0;S.a=Math.min(1,S.a+dt/T0);set(car,sm(S.a));turn(-g.s*PI/2,dt);if(S.a>=1&&!S.jk){S.jk=1;if(S.cb.open)S.cb.open();S.w=S.cb.open?.3:0}if(S.a>.75&&!((S.w-=dt)>0))S.ph=g.bus?'bus':'walk'}
    else if(S.ph=='walk'){const h=S.h;if(go(g.B,1.9,dt))S.ph='sit';S.h=h;turn(0,dt,6)}
    else if(S.ph=='sit'){S.s=Math.min(1,S.s+dt/(g.hi?1.35:1));S.v=0;turn(0,dt);const n=S.mt.min[1],f=S.s*(n-1),i=Math.min(n-2,Math.floor(f)),k=lerp(S.mt.minx[i],S.mt.minx[i+1],f-i);S.p=[lerp(g.B[0],g.in[0],k),lerp(g.B[1],g.in[1],k)];/* çox açıq qapı bədəndən dəyib bir az geri gəlir ki, əl çatsın */if(S.s>.6&&g.M.L[0].grip&&A.hum().live){if(!S.a1){const p=S.p,o=car.dr.a;S.p=g.in;S.a0=o;let a=o;for(;a>.5;a-=.04){set(car,a);S.gu=undefined;reach(1);if(S.far<.02)break}S.a1=Math.min(o,a);set(car,o);S.p=p}set(car,lerp(S.a0,S.a1,sm((S.s-.6)/.4)))}if(S.s>=1){if(g.M.L[0].grip&&A.hum().live){S.ph='pull';S.k=0;S.gu=undefined;{const o=c.car.dr.a;let p=0,q=1;for(let i=0;i<12;i++){const m=(p+q)/2;if(dv(m)<o)p=m;else q=m}S.a=q}S.rl=!A.gas}else commit()}}
    else if(S.ph=='pull'){/* əlini qapıya atır və çəkir; qaza basılsa, idarə dərhal verilir */S.v=0;turn(0,dt);const gas=A.gas;if(!gas)S.rl=1;if(S.k<1)S.k=Math.min(1,S.k+dt/T2);else{S.a=Math.max(0,S.a-dt/T3);set(car,dv(S.a))}if(gas&&S.rl||S.a<(g.big?.001:.22))commit()}
    else if(S.ph=='bus'){const L=len(g.A,g.in);if(go(g.in,2.2,dt))commit();else S.s=clamp((L-len(S.p,g.in)-.35)/(L-.35),.01,1)}
    else if(S.ph=='shut'){if(shut(dt))return false}}
  else{
    if(S.ph=='open'){S.a=Math.min(1,S.a+dt/T0);set(car,sm(S.a));S.v=0;if(S.a>=1)S.ph=g.bus?'bus':'sit'}
    else if(S.ph=='sit'){S.s=Math.max(0,S.s-dt/(g.hi?1.3:.95));const n=S.mt.min[1],f=S.s*(n-1),i=Math.min(n-2,Math.floor(f)),k=lerp(S.mt.minx[i],S.mt.minx[i+1],f-i);S.p=[lerp(g.B[0],g.in[0],k),lerp(g.B[1],g.in[1],k)];if(S.s<=0){S.ph='walk';S.e0=len(g.B,g.A)}}
    else if(S.ph=='walk'){const k=go([g.A[0]+.12,g.A[1]],1.9,dt);S.h=clamp(S.h,-.2,1.3);S.e=clamp(1-len(S.p,g.A)/(S.e0||1),0,1);if(k)release()}
    else if(S.ph=='bus'){const L=len(g.A,g.in),k=go(g.A,2.2,dt);S.s=clamp((L-len(g.in,S.p)-.1)/L,0,1);S.e=1-S.s;if(k)release()}
    else if(S.ph=='shut'){if(shut(dt))return false}}
  if(!S)return false;if(S.lock||S.mode=='in'&&S.ph=='shut'&&!A.inside)pose(dt);else if(S.mode=='in')A.hide();return S.lock};
/* oturdu: idarə sürücüyə keçir, qapı arxasınca örtülür */
const commit=()=>{S.s=1;S.lock=false;if(S.ph!='pull')S.a=1;S.ph='shut';S.cb.done();pose(0)};
const release=()=>{S.s=0;S.lock=false;S.ph='shut';S.a=1;const pl=A.pl;pl.h=S.c.h+(S.g.big?-S.g.s*.42:.35);if(S.cb&&S.cb.done)S.cb.done()};
const shut=dt=>{const v=S.mode=='in'?hyp(A.pl.vx||0,A.pl.vz||0):0;if(S.k>0&&S.k<1)S.k=Math.min(1,S.k+dt/.2);S.a-=dt/(S.k?T3*.8:T1)*(v>2?1.8:1);const c=S.c.car;if(S.mode=='in'){/* maşın artıq gedə bilər: adam onunla gedir */const p=A.pl;Object.assign(S.c,{x:p.x,z:p.z,y:p.y,h:p.h})}
  if(S.a<=0){snd(0,S.g.bus);if(S.mode=='in')A.hide();finish();return true}/* qapı sonda sürətlənib çırpılır */const a=clamp(S.a,0,1);set(c,dv(a));return false};
/* qabaqcadan hazırla: maşın dayananda kəsik hesablanır ki, düyməyə basanda kadr itməsin */
const prep=c=>{if(S||!can(c)||c.dg||DC[c.k])return;try{make(c)}catch(e){console.warn('qapı',e)}};
return{OUT,BUS,can,put,off,set,make,inner,DC,begin,step,stop,prep,snd,get S(){return S},get lock(){return!!S&&S.lock},get big(){return!!S&&!!S.g.big}};
};
