'use strict';
/* Şəhər parkları: hovuzlar, fəvvarələr, heykəllər, giriş tağı. Kontur və yerlər OpenStreetMap / Overture Maps-dəndir (osm/parklar.js, ODbL).
   Heykəllərin yeri realdır; siması və ölçüsü sadələşdirilmiş öz modelimizdir (şəkli tapılmayanlarda duruş da təxminidir).
   game.js çağırır: K = oyunun köməkçiləri, kit = bulvar.js-in qurma alətləri, F = park fəvvarələri [x,z,ölçü]. SU.done()-dan əvvəl işləməlidir. */
window.PARKLAR=(K,kit,F)=>{
const {T,G,near,cBox,cCir,reserved,lampP,lampH,cv,tex,hyp,lerp,touch,SU,PL}=K,{M,night,nightM,hero,beam,cen,walls,cap}=kit;
const TAU=Math.PI*2,seg=n=>Math.max(8,Math.round(n*(touch?.65:1)));
let sd=4241;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const loc=(x,z,h)=>{const c=Math.cos(h),s=Math.sin(h);return(a,y,d)=>[x+a*c+d*s,y,z-a*s+d*c]};
/* yaxın obyektlər bir qrupda: uzaqda və ya kadrdan kənarda çəkilmir */const cells=new Map,at=(x,z,big)=>{const c=big?700:300,i=Math.floor(x/c),j=Math.floor(z/c),k=(big||0)+'_'+i+'_'+j;if(!cells.has(k)){const o=hero((i+.5)*c,(j+.5)*c,big?1500:touch?520:760);o.W=[];o.J=[];cells.set(k,o)}return cells.get(k)};
M.brz=nightM({roughness:.44,metalness:.5,envMapIntensity:.75});const BZ=touch?'stone':'brz';

/* ================= HOVUZLAR ================= */
const Z=window.OSMZ||[],fl=k=>Z.flatMap(o=>o[k]||[]),pools=[];
const inP=(L,x,z)=>{let c=false,b=L[L.length-1];for(const a of L){if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;b=a}return c};
/* su səthi: üçbucaqlar bir meshə yığılır; q = [mərkəz x, z, R] (şırnağı olmayan hovuzda köpük düşməsin deyə mərkəz uzağa aparılır, R 0 = təbii gölməçə) */
const water=(o,L,y,q)=>{for(const t of T.ShapeUtils.triangulateShape(L.map(p=>new T.Vector2(p[0],p[1])),[]))for(const i of t)o.W.push([L[i][0],y,L[i][1],q])};
/* şırnaq lentləri (SU.jetM) və damcılar (SU.jet) */
const jet=(o,x,y,z,dx,dz,H,ph,w=.13)=>{SU.jet(x,y,z,dx,dz,dx||dz?H:H*2,ph,dx||dz?6:20);const n=7;for(const [ox,oz] of[[w,0],[0,w]])for(let i=0;i<n;i++){const p=(k,s)=>{const t=k/n;return[x+dx*t+ox*s*(1+t),y+4*H*t*(1-t*(dx||dz?1:.5)),z+dz*t+oz*s*(1+t)]},u=[i/n,(i+1)/n],a=p(i,-1),c=p(i,1),d=p(i+1,1),e=p(i+1,-1);for(const [v,uu,ss] of[[a,u[0],0],[c,u[0],1],[d,u[1],1],[a,u[0],0],[d,u[1],1],[e,u[1],0]])o.J.push([v,ss,uu,ph,y])}};
const rim=(o,L,h,col)=>{const g=o.g('stone'),c=cen(L);let A=0;for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];A+=a[0]*b[1]-b[0]*a[1]}const s=A>0?1:-1,N=L.length,t=.45,O=L.map((p,i)=>{const a=L[(i+N-1)%N],b=L[(i+1)%N],n=(u,v)=>{const l=hyp(v[0]-u[0],v[1]-u[1])||1;return[(v[1]-u[1])/l*s,-(v[0]-u[0])/l*s]},n1=n(a,p),n2=n(p,b),x=n1[0]+n2[0],z=n1[1]+n2[1],q=Math.max(.6,(x*x+z*z)/2);return[p[0]+x/q*t,p[1]+z/q*t]});
  for(let i=0;i<N;i++){const j=(i+1)%N,a=L[i],b=L[j],p=O[i],q=O[j],m=[(a[0]+b[0])/2,-9,(a[1]+b[1])/2];g.q([a[0],h,a[1]],[b[0],h,b[1]],[q[0],h,q[1]],[p[0],h,p[1]],col,m);g.q([p[0],0,p[1]],[q[0],0,q[1]],[q[0],h,q[1]],[p[0],h,p[1]],col,[(a[0]+b[0])/2,h/2,(a[1]+b[1])/2]);g.q([a[0],0,a[1]],[b[0],0,b[1]],[b[0],h,b[1]],[a[0],h,a[1]],col,[(p[0]+q[0])/2,h/2,(p[1]+q[1])/2])}
  /* bordürə toqquşma */let s0=0;for(let i=0;i<N;i++){const a=O[i],b=O[(i+1)%N],l=hyp(b[0]-a[0],b[1]-a[1]);if(l>4){const n=Math.ceil(l/12);for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t);if(near(x,z,1)?.e<1)continue;cBox(x,z,l/n,.6,-Math.atan2(b[1]-a[1],b[0]-a[0]))}s0=0}else for(;s0<l;s0+=2.2){const t=s0/l,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t);if(!(near(x,z,1)?.e<1))cCir(x,z,.5)}s0-=l>4?0:l;if(s0<0)s0=0}};
const FP=PL('fount'),JT=fl('jet');
for(const L of fl('pool')){const c=cen(L),R=Math.max(...L.map(q=>hyp(q[0]-c[0],q[1]-c[1])));if(FP&&hyp(c[0]-FP.x,c[1]-FP.z)<8||near(c[0],c[1],2)?.e<1.5)continue;const o=at(...c),J=JT.filter(q=>inP(L,q[0],q[1])),lake=R>45;
  rim(o,L,lake?.22:.5,lake?0xb9ad97:0xe6dfd0);pools.push({c,R});reserved.push({x:c[0],z:c[1],r:Math.min(R,30)});
  const m=J.length==1?J[0]:c;water(o,L,lake?.1:.36,lake?[0,0,0]:J.length?[m[0],m[1],Math.max(R,.6)]:[c[0]+8000,c[1],1e4]);
  for(const j of J){const r=Math.max(1,Math.min(...L.map((q,i)=>{const b=L[(i+1)%L.length],dx=b[0]-q[0],dz=b[1]-q[1],t=Math.max(0,Math.min(1,((j[0]-q[0])*dx+(j[1]-q[1])*dz)/(dx*dx+dz*dz||1)));return hyp(q[0]+dx*t-j[0],q[1]+dz*t-j[1])}))),H=Math.min(4.2,1+r*.42);jet(o,j[0],.4,j[1],0,0,H,rn()*20,.17);
    if(r>2.2){const n=Math.min(16,Math.round(r*2.6));for(let i=0;i<n;i++){const a=i/n*TAU;jet(o,j[0]+Math.cos(a)*r*.82,.4,j[1]+Math.sin(a)*r*.82,-Math.cos(a)*r*.55,-Math.sin(a)*r*.55,H*.42,i*.9)}SU.mist(j[0],.6,j[1],r,H)}lampP.push(j[0],1,j[1]);lampH.push(0)}}
/* mərtəbəli yuvarlaq fəvvarə (OSM-də yalnız nöqtə kimi verilənlər) */
for(const [x,z,k] of F){const o=at(x,z),g=o.g('stone'),c=0xefe8da,L=[];const n=seg(26);for(let i=0;i<n;i++)L.push([x+Math.cos(i/n*TAU)*4.4*k,z+Math.sin(i/n*TAU)*4.4*k]);rim(o,L,.5,c);water(o,L,.36,[x,z,4.4*k]);
  g.cyl(x,0,z,.95*k,1.5*k,c,{n:14,r2:.6*k});o.srf('stone',n,3,(u,v)=>{const a=u*TAU,r=lerp(.5,2,v)*k;return[x+Math.cos(a)*r,(1.45+v*v*.5)*k,z+Math.sin(a)*r]},c);g.cyl(x,1.5*k,z,.42*k,1.3*k,c,{n:12,r2:.3*k});o.srf('stone',n,3,(u,v)=>{const a=u*TAU,r=lerp(.25,1.05,v)*k;return[x+Math.cos(a)*r,(2.75+v*v*.35)*k,z+Math.sin(a)*r]},c);
  jet(o,x,3*k,z,0,0,1.1*k,x%9,.1);for(let i=0;i<10;i++){const a=i/10*TAU,q=Math.cos(a),s=Math.sin(a);jet(o,x+q*1.9*k,1.9*k,z+s*1.9*k,q*1.3*k,s*1.3*k,.3*k,i*.9,.09)}SU.mist(x,.6,z,3*k,2*k);lampP.push(x,1,z);lampH.push(0)}

/* ================= HEYKƏLLƏR ================= */
/* lövhələr bir atlasda: hər heykəl üçün ayrıca tekstura yaranmasın */const PLT=[],plate=(o,txt,W,y,d,w,h,pv)=>PLT.push({o,txt,P:[W(-w/2,y,d),W(w/2,y,d),W(w/2,y+h,d),W(-w/2,y+h,d)].map(p=>pv?[pv[0]+(p[0]-pv[0])*HK2,p[1],pv[1]+(p[2]-pv[1])*HK2]:p)}),/* heykəllər hər istiqamətdə eyni böyüyür */HK2=K.HY/2;
const prof=(L,v)=>{let i=0;while(i<L.length-2&&L[i+1][0]<v)i++;const a=L[i],b=L[i+1],t=Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]))),s=t*t*(3-2*t);return a.map((q,k)=>lerp(q,b[k],s))};
/* insan fiquru. s = boy, W = yerli koordinat (ön tərəf +d), y = pyedestalın üstü */
const ROBE=[[0,.175,.155,0],[.12,.165,.145,0],[.36,.135,.115,0],[.56,.112,.088,0],[.68,.132,.1,0],[.775,.148,.1,0],[.815,.115,.08,0],[.84,.045,.045,0]],COAT=[[.34,.13,.1,0],[.52,.12,.09,0],[.68,.13,.1,0],[.775,.145,.1,0],[.815,.11,.08,0],[.84,.045,.045,0]],DRESS=[[0,.21,.19,0],[.2,.17,.155,0],[.45,.12,.105,0],[.57,.085,.075,0],[.7,.105,.09,.01],[.775,.12,.085,0],[.815,.09,.07,0],[.84,.04,.04,0]];
const fig=(o,W,y,s,col,q={})=>{const g=o.g(BZ),sit=q.sit,dy=sit?-.27:0,B=q.body=='coat'?COAT:q.body=='dress'?DRESS:ROBE,B2=sit?B.filter(r=>r[0]>.5):B,y0=B2[0][0],p=(a,v,d)=>W(a*s,y+(v+dy)*s,d*s),nu=seg(26),nv=seg(16);
  const am=q.body=='coat'?.004:.013;o.srf(BZ,nu,nv,(u,v)=>{const h=lerp(y0,.84,v),r=prof(B2,h),a=u*TAU,f=1+am/.12*Math.max(0,1-h/.62)*(Math.cos(a*9+h*3)+.5*Math.cos(a*5+1));return p(Math.cos(a)*r[1]*f,h,Math.sin(a)*r[2]*f+r[3])},col);
  const L=(A,B_,t,t2)=>beam(g,p(...A),p(...B_),t*s,col,(t2||t)*s),bl=(a,v,d,r,sy=1)=>{const P=p(a,v,d);g.blob(P[0],P[1],P[2],r*s,col,touch?1:2,sy)};
  L([0,.8,0],[0,.88,.008],.066);bl(0,.915,.012,.058,1.22);bl(0,.93,-.012,.06,1.05);/* üz: burun, qaş */L([0,.925,.066],[0,.9,.078],.014,.02);if(q.beard)bl(0,.875,.04,.04,1.5);
  if(q.hat=='turban'){for(const [v,r] of[[.955,.074],[.975,.066]])bl(0,v,0,r,.55)}else if(q.hat=='papaq'){const P=p(0,.95,0);g.cyl(P[0],P[1],P[2],.062*s,.075*s,col,{n:12,r2:.056*s})}else if(q.hat=='veil')bl(0,.92,-.03,.078,1.25);
  if(q.body=='coat'&&!sit)for(const e of[-1,1]){L([e*.055,.02,0],[e*.052,.42,0],.075,.1);L([e*.055,.018,-.03],[e*.06,.018,.085],.05,.04)}
  if(sit){/* oturacaq, bud, baldır, ətək */const P=W(0,0,-.05*s);g.box(P[0],y,P[2],.34*s,.25*s,.3*s,q.seat||col,{r:q.h});for(const e of[-1,1]){L([e*.075,.55,.0],[e*.085,.545,.25],.135,.115);L([e*.085,.56,.25],[e*.08,.29,.27],.1,.075);L([e*.08,.285,.24],[e*.085,.285,.36],.055,.045)}if(q.body!='coat')o.srf(BZ,nu,5,(u,v)=>{const a=(u*1.2-.1)*Math.PI,r=1+.05*Math.cos(u*34);return p(Math.cos(a)*(.17+.03*(1-v))*r,.58-.29*v,.1+Math.sin(a)*(.17+.03*v)*r)},col)}
  /* qollar: [çiyin], dirsək, əl */const A={rest:[[.185,.64,.02],[.165,.5,.07],[.185,.64,.02],[.165,.5,.07]],book:[[.19,.65,.03],[.05,.6,.15],[.185,.64,.02],[.165,.5,.07]],coat:[[.19,.65,0],[.15,.52,.09],[.185,.66,.03],[.06,.68,.13]],up:[[.26,.79,.05],[.31,.98,.1],[.26,.79,.05],[.31,.97,.1]],raise:[[.24,.86,.03],[.27,1.06,.05],[.185,.64,.02],[.165,.5,.07]],child:[[.19,.66,.08],[.08,.62,.22],[.19,.66,.08],[.08,.62,.22]],lap:[[.185,.66,.05],[.1,.59,.18],[.185,.66,.05],[.09,.59,.2]],think:[[.18,.64,.12],[.05,.84,.085],[.185,.66,.05],[.09,.59,.2]],fold:[[.17,.65,.05],[-.05,.68,.12],[.17,.65,.05],[-.05,.66,.13]],veil:[[.26,.9,.02],[.13,1.05,.03],[.27,.86,.02],[.2,1.02,.04]]}[q.arm||'rest'];
  [1,-1].forEach((e,i)=>{const b=A[i*2],h=A[i*2+1],S=[e*.128,.775,0];bl(S[0],S[1],0,.05);L(S,[e*b[0],b[1],b[2]],.078,.062);bl(e*b[0],b[1],b[2],.032);L([e*b[0],b[1],b[2]],[e*h[0],h[1],h[2]],.06,.042);bl(e*h[0],h[1],h[2],.027)});
  if(q.arm=='book'){const P=p(.03,.6,.17);g.box(P[0],P[1]-.04*s,P[2],.1*s,.13*s,.03*s,col,{r:q.h})}if(q.arm=='child'){L([-.16,.66,.2],[.14,.68,.2],.1,.075);bl(.18,.7,.2,.045)}if(q.arm=='up'&&q.stick)L([.31,.98,.1],[.5,1.05,.16],.012)};
const horse=(o,W,y,s,col)=>{const g=o.g(BZ),p=(a,v,d)=>W(a*s,y+v*s,d*s),L=(A,B,t,u)=>beam(g,p(...A),p(...B),t*s,col,(u||t)*s);o.srf(BZ,seg(18),10,(u,v)=>{const a=u*TAU,t=v*2-1,r=Math.sqrt(Math.max(0,1-t*t))**.7*(1+.1*Math.cos(t*4));return p(Math.cos(a)*.15*r,.62+.1*v+Math.sin(a)*.17*r,t*.42)},col);
  L([0,.74,.3],[0,1.02,.5],.2,.13);L([0,1.04,.47],[0,.92,.68],.13,.07);for(const e of[-1,1])L([e*.03,1.06,.47],[e*.035,1.12,.46],.03,.01);for(let i=0;i<5;i++){const t=i/5;L([0,.86+t*.2,.28+t*.17],[0,.88+t*.2,.2+t*.17],.05,.02)}
  L([0,.68,-.4],[0,.35,-.52],.07,.03);for(const [a,d,b,e,f] of[[.09,-.32,.36,-.4,-.36],[-.09,-.32,.36,-.32,-.28],[.09,.32,.36,.38,.36]]){L([a,.6,d],[a,b,e],.12,.07);L([a,b,e],[a,0,f],.065,.05)}/* qaldırılmış ön ayaq */L([-.09,.62,.32],[-.09,.46,.52],.11,.07);L([-.09,.46,.52],[-.09,.26,.44],.06,.045)};
/* pyedestallar */const ped={round:(o,W,x,z,h,H,r,c)=>{const g=o.g('stone');g.cyl(x,0,z,r*2.3,.18,0xb7aea3,{n:seg(28)});g.cyl(x,.18,z,r*1.9,.18,0xa79c90,{n:seg(28)});g.cyl(x,.36,z,r*1.35,H*.12,c,{n:12});g.cyl(x,.36+H*.12,z,r,H*.8-.36,c,{n:12,r2:r*.86});g.cyl(x,H*.92,z,r*1.02,H*.08,c,{n:12})},
  box:(o,W,x,z,h,H,r,c)=>{const g=o.g('stone');g.box(x,0,z,r*4.2,.16,r*4.2,0xb9b2a6,{r:h});g.box(x,.16,z,r*3.3,.16,r*3.3,0xa9a297,{r:h});g.box(x,.32,z,r*2.1,H-.32,r*2,c,{r:h,w2:r*1.8,d2:r*1.7})},
  rock:(o,W,x,z,h,H,r,c)=>{const g=o.g('stone');g.cyl(x,0,z,r*2,.14,0xb7aea3,{n:20});for(let i=0;i<3;i++)g.cyl(x+(i-1)*.12*r,i*H/3,z+(i%2)*.1*r,r*(1.5-i*.22),H/3,c,{n:7,r2:r*(1.33-i*.25)})}};
const rep=[];
/* x,z real yer; ad; s = fiqurun boyu, H = pyedestal; t = duruş */
const st=(x,z,txt,s,H,q={})=>{/* yol genişliyi oyunda böyükdür: yola və ya divara düşən heykəl ən yaxın boş yerə çəkilir */const ok=(a,b)=>!(near(a,b,3)?.e<3.2)&&!K.hitB(a,b,1.3)&&K.onLand(a,b);let X=x,Y=z,f=ok(x,z);for(let r=1;r<=14&&!f;r+=1)for(let i=0;i<12&&!f;i++){const a=i/12*TAU,b=x+Math.cos(a)*r,c=z+Math.sin(a)*r;if(ok(b,c)){X=b;Y=c;f=1}}if(!f){rep.push([txt,'yer yoxdur']);return}if(X!=x||Y!=z)rep.push([txt,+hyp(X-x,Y-z).toFixed(1)]);
  /* üzü ən yaxın yola */const n=near(X,Y,6);let h=q.h;if(h===undefined){h=0;if(n){const a=n.s,dx=a.bx-a.ax,dz=a.bz-a.az,l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((X-a.ax)*dx+(Y-a.az)*dz)/l));h=Math.atan2(a.ax+dx*t-X,a.az+dz*t-Y)}}
  const o=at(X,Y),W=loc(X,Y,h),r=Math.max(.55,s*.21),c=q.c??0x8a8078,b=q.b??0x453c33;if(txt)plate(o,txt,W,H*.42,(q.p=='rock'?r*1.5:q.p=='round'?r*1.02:r)+.04,r*1.75,r*.6,[X,Y]);o.pv(X,Y,HK2,1,()=>{ped[q.p||'box'](o,W,X,Y,h,H,r,c);
  if(q.horse){horse(o,W,H,s,b);fig(o,W,H+s*.42,s*.74,b,{...q,h,sit:0,body:'coat',arm:'raise'});beam(o.g(BZ),W(.2*s,H+1.2*s,.04*s),W(.26*s,H+1.62*s,.2*s),.03*s,b,.012*s)}else if(q.head){const g=o.g(BZ);g.blob(X,H+s*.55,Y,s*.42,b,2,1.25);const e=W(0,H+s*.5,s*.4);g.blob(...e,s*.09,b,1,1.6);g.cyl(X,H,Y,s*.34,s*.35,b,{n:14,r2:s*.26})}else fig(o,W,H,s,b,{...q,h})});
  cCir(X,Y,r*1.9);reserved.push({x:X,z:Y,r:r*2.6});lampP.push(X,H,Y);lampH.push(0)};
const GR=0x9a9da0,WH=0xe9e4da,PK=0xc9a593,BK_=0x33302e;
st(-840,855.6,'NİZAMİ GƏNCƏVİ',4.2,5.6,{p:'round',c:0x6d4a40,hat:'turban',beard:1,arm:'book'});
st(-1294.8,917.7,'NƏRİMAN NƏRİMANOV',5.2,4.6,{body:'coat',c:BK_,arm:'coat'});
st(-870.5,904,'MİRZƏ ƏLƏKBƏR SABİR',3.4,2.9,{sit:1,body:'coat',hat:'papaq',c:0x2c2a2a,arm:'think'});
st(-751.7,875.4,'XURŞİDBANU NATƏVAN',3.6,2.3,{sit:1,body:'dress',hat:'veil',p:'round',c:0x7d776d,arm:'think'});
st(-542.8,618.7,'İMADƏDDİN NƏSİMİ',3.6,2.4,{p:'rock',c:PK,beard:1,arm:'book'});
st(-1082.5,1111.5,'NİYAZİ',3.3,1.5,{body:'coat',arm:'up',stick:1,c:0x55504a});
st(367.5,179.8,'ŞAH İSMAYIL XƏTAİ',4.4,3,{sit:1,hat:'turban',c:0x7e746a,arm:'think'});
st(-1006.3,339.6,'AZAD QADIN',4.4,3.4,{body:'dress',arm:'veil',c:0x8c8379});
st(-975.9,529.7,'MƏHƏMMƏD FÜZULİ',4,3,{sit:1,hat:'turban',beard:1,c:GR,arm:'lap'});
st(-99.5,354.3,'SƏMƏD VURĞUN',4,3,{body:'coat',c:GR,arm:'coat'});
st(-447.1,410.4,'ÜZEYİR HACIBƏYOV',3.6,2,{sit:1,body:'coat',c:GR,arm:'lap'});
st(-299.8,314.8,'CƏFƏR CABBARLI',3.8,2.8,{body:'coat',c:GR});
st(-529.2,-375.5,'KOROĞLU',4.6,3.4,{horse:1,c:GR,hat:'papaq'});
st(-6.7,545.7,'ALEKSANDR PUŞKİN',2.6,1.6,{body:'coat',c:GR,arm:'coat'});
st(-465.4,368.7,'HEYDƏR ƏLİYEV',3.4,1.6,{body:'coat',c:0x6a5650});
st(-771.7,-248,'MUSTAFA KAMAL ATATÜRK',3,1.7,{body:'coat',c:GR});
st(-1068.2,935.4,'MİRZƏ FƏTƏLİ AXUNDOV',3.6,2.6,{sit:1,hat:'papaq',c:GR,arm:'lap'});
st(-1010.9,1057.9,'H. Z. TAĞIYEV',2.2,1.1,{body:'coat',hat:'papaq',c:GR});
st(-959,1061.5,'ƏLİAĞA VAHİD',2.6,.7,{head:1,p:'rock',c:0x6b5e50});
st(-623,1011.5,'MÜSLÜM MAQOMAYEV',2.4,1,{body:'coat',c:WH,arm:'coat'});
st(-1202,-124.6,'MEHDİ HÜSEYNZADƏ',4,3,{body:'coat',c:GR,arm:'raise'});
st(-133,542,'FİKRƏT ƏMİROV',2.6,1.5,{body:'coat',c:GR});
st(-348.8,575.5,'RƏŞİD BEHBUDOV',2.6,1.4,{body:'coat',c:GR,arm:'coat'});
st(-212,397,'TOFİQ QULİYEV',2.4,1,{sit:1,body:'coat',c:GR,arm:'lap'});
st(-319.8,223.4,'NİKOLA TESLA',2.6,1.3,{body:'coat',c:GR});
st(-536,-256.6,'TARAS ŞEVÇENKO',2.8,1.6,{body:'coat',c:GR});
st(-671.7,-246.2,'AŞIQ ƏLƏSGƏR',2.8,1.6,{hat:'papaq',beard:1,c:GR,arm:'fold'});
st(-743.6,976.8,'ƏZİM ƏZİMZADƏ',2,1,{body:'coat',c:GR});
st(-350.6,-429.2,'DƏDƏ QORQUD',4.4,1.8,{sit:1,hat:'turban',beard:1,p:'rock',c:0xb7a78c,arm:'fold'});
st(276.8,-1147.2,'ALBERT AQARUNOV',2.8,1.6,{body:'coat',c:BK_});
st(802.6,111.3,'XOCALI SOYQIRIMI',4.6,1.8,{body:'dress',hat:'veil',arm:'child',c:BK_});
st(715,143.6,'DMİTRİ MENDELEYEV',2.6,1.5,{body:'coat',beard:1,c:GR});
st(730.3,140.9,'YUSİF MƏMMƏDƏLİYEV',2.6,1.5,{body:'coat',c:GR});
st(-1055.4,308.7,'ZİVƏRBƏY ƏHMƏDBƏYOV',2.4,1.3,{body:'coat',c:GR});
st(-1296,1309,'HƏZİ ASLANOV',2.8,2,{body:'coat',c:GR});
/* Fəvvarələr meydanı: pyedestalsız, insan boyunda qız heykəlləri */
for(const [x,z,um] of[[-742.6,760.3,0],[-725.5,737.9,1]]){if(near(x,z,2)?.e<1.5)continue;const o=at(x,z),W=loc(x,z,2.4);o.pv(x,z,.5,1/K.HY,()=>{fig(o,W,.12,1.75,0x5b4a38,{body:'dress',arm:um?'raise':'fold',h:2.4});o.g('stone').cyl(x,0,z,.6,.12,0x8d867c,{n:14});if(um){const g=o.g(BZ),p=W(.47,1.95,.09);beam(g,W(.47,1.7,.09),W(.47,2.55,.09),.035,0x5b4a38);o.srf(BZ,14,3,(u,v)=>{const a=u*TAU,r=.8*v;return[p[0]+Math.cos(a)*r,2.62-.3*v*v,p[2]+Math.sin(a)*r]},0x5b4a38)}});cCir(x,z,.6)}
/* Bəhram Gur əjdahanı öldürür: hovuzun ortasında */{/* real nöqtə oyunda yolun altına düşür: ən yaxın boş yer */let x=-904.5,z=1362.6,f=0;const ok=(a,b)=>!(near(a,b,4)?.e<8.5)&&!K.hitB(a,b,6);for(let r=0;r<=60&&!f;r+=2)for(let i=0;i<16&&!f;i++){const a=i/16*TAU,b=-904.5+Math.cos(a)*r,c=1362.6+Math.sin(a)*r;if(ok(b,c)){x=b;z=c;f=1}}rep.push(['BƏHRAM GUR',f?+hyp(x+904.5,z-1362.6).toFixed(1):'yer yoxdur',+x.toFixed(1),+z.toFixed(1)]);if(f){const o=at(x,z),g=o.g(BZ),c=0x8b8a84,W=loc(x,z,.6);if(!pools.some(p=>hyp(p.c[0]-x,p.c[1]-z)<p.R)){const L=[],n=seg(32);for(let i=0;i<n;i++)L.push([x+Math.cos(i/n*TAU)*6,z+Math.sin(i/n*TAU)*6]);rim(o,L,.55,0xd9d3c6);water(o,L,.38,[x,z,6]);for(let i=0;i<10;i++){const a=i/10*TAU;jet(o,x+Math.cos(a)*5,.4,z+Math.sin(a)*5,-Math.cos(a)*2.6,-Math.sin(a)*2.6,1.1,i*.8)}}
  o.pv(x,z,HK2,1,()=>{const g=o.g(BZ);o.g('stone').cyl(x,0,z,2.5,1.1,0xbdb6a8,{n:12,r2:2});/* burulmuş gövdə */const P=t=>{const a=t*TAU*2.1,r=1.75-.95*t;return W(Math.cos(a)*r,1.35+t*2.6,Math.sin(a)*r)};let q=P(0);for(let i=1;i<=34;i++){const p=P(i/34);beam(g,q,p,.62-.012*i,c,.6-.012*i);q=p}g.blob(...W(.5,4.1,1),.42,c,2,.8);beam(g,W(.5,4.15,1.2),W(.55,4,1.75),.4,c,.2);fig(o,W,2.3,3.6,c,{body:'coat',arm:'raise',hat:'papaq',h:.6})});cCir(x,z,3)}}
/* Zorge: əyri tünd divar, ortasında yalnız gözlər */{const x=-779.7,z=-302.5,n=near(x,z,8);let h=0;if(n)h=Math.atan2(n.s.bz-n.s.az,-(n.s.bx-n.s.ax));const o=at(x,z);const hh=h,W=loc(x,z,hh);if(!K.hitB(x,z,1)){const g=o.g('stone'),c=0x3c4044;for(let i=0;i<14;i++){const f=t=>[(t-.5)*8,Math.cos((t-.5)*2.2)*-1.4+1.2],a=f(i/14),b=f((i+1)/14);for(const e of[0,.35]){g.q(W(a[0],.7,a[1]-e),W(b[0],.7,b[1]-e),W(b[0],4.3,b[1]-e),W(a[0],4.3,a[1]-e),c,W((a[0]+b[0])/2,2.5,a[1]-.17))}g.q(W(a[0],4.3,a[1]),W(b[0],4.3,b[1]),W(b[0],4.3,b[1]-.35),W(a[0],4.3,a[1]-.35),c,W(a[0],0,a[1]))}
  g.box(x,0,z,10,.7,4,0x2f3235,{r:hh});for(const e of[-1,1]){const s=o.g(BZ);for(const [w,ht,col,d] of[[1.15,.42,0x767b7e,.06],[.8,.24,0x202326,.1],[.26,.22,0x8d9396,.14]]){const q=[];for(let i=0;i<12;i++){const a=i/12*TAU;q.push([e*1.15+Math.cos(a)*w/2,2.75+Math.sin(a)*ht/2])}const m=[e*1.15,2.75];for(let i=0;i<12;i++){const a=q[i],b=q[(i+1)%12];s.q(W(m[0],m[1],-.15+d),W(...a,-.15+d),W(...b,-.15+d),W(...m,-.15+d),col,W(0,2.7,-3))}}beam(s,W(e*.5,3,.02),W(e*1.8,3.2,.05),.16,0x767b7e,.08)}cBox(x,z,10,4,hh);reserved.push({x,z,r:6})}}

/* ================= NİZAMİ GƏNCƏVİ PARKI: üç tağlı daş giriş ================= */
const gate=(x,z,h,txt)=>{const o=at(x,z,1),W=loc(x,z,h),g=o.g('stone'),c=0xdcc397,c2=0xe9d6b0,bx=(a,y,d,w,H,e,k)=>{const p=W(a,y,d);g.box(p[0],y,p[2],w,H,e,k,{r:h})};
  /* düz üstlü daş divar, ortada böyük, yanlarda kiçik tağ (şəkil üzrə) */const D=1.3,H=11.6,A=[[0,6.6,7.6],[-7.4,3.6,5],[7.4,3.6,5]],P=[-11,-9.2,-5.6,-3.3,3.3,5.6,9.2,11];
  for(let i=0;i<8;i+=2){const a=(P[i]+P[i+1])/2,w=P[i+1]-P[i],p=W(a,0,0);bx(a,0,0,w,H,D*2,c);bx(a,0,0,w+.35,.9,D*2+.4,c2);cBox(p[0],p[2],w,D*2,h)}
  for(const [a,w,y] of A){const n=16,u=t=>{const q=-Math.cos(t/n*Math.PI)*w/2;return[a+q,y-w/2+Math.sqrt(Math.max(0,w*w/4-q*q))]};for(let k=0;k<n;k++){const p=u(k),q=u(k+1);for(const e of[-D,D]){g.q(W(p[0],p[1],e),W(q[0],q[1],e),W(q[0],H,e),W(p[0],H,e),c,W(a,H/2,0));/* tağın haşiyəsi */const r=1.12,m=y-w/2,P_=v=>[a+(v[0]-a)*r,m+(v[1]-m)*r];g.q(W(p[0],p[1],e*1.03),W(q[0],q[1],e*1.03),W(...P_(q),e*1.03),W(...P_(p),e*1.03),c2,W(a,H/2,0))}g.q(W(p[0],p[1],-D),W(q[0],q[1],-D),W(q[0],q[1],D),W(p[0],p[1],D),c2,W(a,99,0))}}
  bx(0,H-2.7,0,22.5,.3,D*2+.35,c2);bx(0,H,0,23,.5,D*2+.8,c2);for(const w of[W,loc(x,z,h+Math.PI)]){plate(o,txt,w,H-2.2,D+.06,14,2);PLT[PLT.length-1].dk=1}reserved.push({x,z,r:12})};
/* girişin yeri şəkildən dəqiq bilinmir: cənub prospektinə çıxan cığırın üstündədir */gate(1737.3,369,0,'Nizami Gəncəvi Parkı');
/* Sevgi parkı: qırmızı ürək (parkdakı dəqiq nöqtəsi təxminidir) */{const x=407,z=-119;{const h=1.2,o=at(x,z),W=loc(x,z,h);o.pv(x,z,HK2,1,()=>{const H=t=>{const s=Math.sin(t);return[1.9*s*s*s*1.05,2.6+(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.125]};for(const e of[-1,1])o.srf('white',seg(40),6,(u,v)=>{const p=H(u*TAU),k=Math.cos(v*Math.PI/2);return W(p[0]*k,2.75+(p[1]-2.75)*k,e*Math.sin(v*Math.PI/2)*.62)},0xd01f2e);o.g('stone').box(x,0,z,3.4,.35,1.6,0xe8e2d6,{r:h});beam(o.g('steel'),W(-.4,.3,0),W(-.25,1.1,0),.12,0x888c90);beam(o.g('steel'),W(.4,.3,0),W(.25,1.1,0),.12,0x888c90)});cBox(x,z,3.4,1.4,h)}}

/* Qış, Dədə Qorqud və Mərkəzi parkın xüsusi hissələri: parklar2.js */if(window.PARK2)window.PARK2({K,kit,at,rim,water,jet,loc});

/* ---------- lövhə atlası və qrupların bağlanması ---------- */
if(PLT.length){const n=PLT.length,cols=2,rows=Math.ceil(n/cols),rw=512,rh=Math.floor(2048/rows);const t=tex(cv(1024,rows*rh,(g,w,h)=>{PLT.forEach((p,i)=>{const x=i%cols*rw,y=(i/cols|0)*rh;g.fillStyle=p.dk?'#e3cc9f':'#3a3530';g.fillRect(x,y,rw,rh);g.fillStyle=p.dk?'#5a4020':'#e2c98c';let s=rh*.5;const F='700 ',U='px Georgia,"Times New Roman",serif';g.font=F+s+U;const m=g.measureText(p.txt).width;if(m>rw*.9){s*=rw*.9/m;g.font=F+s+U}g.textAlign='center';g.textBaseline='middle';g.fillText(p.txt,x+rw/2,y+rh/2)})}));
  const by=new Map;PLT.forEach((p,i)=>{if(!by.has(p.o))by.set(p.o,new G);const x=i%cols/cols,y=1-(i/cols|0)/rows,u=[x+.004,y-1/rows+.002,x+1/cols-.004,y-1/rows+.002,x+1/cols-.004,y-.002,x+.004,y-.002],P=p.P;const a=P[0],b=P[1],q=P[3],nx=(b[1]-a[1])*(q[2]-a[2])-(b[2]-a[2])*(q[1]-a[1]),nz=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);by.get(p.o).q(...P,0xffffff,[a[0]-nx*9,a[1],a[2]-nz*9],u)});
  const m=nightM({map:t,roughness:.6,metalness:.1},t,.5);for(const [o,g] of by)o.mesh(g.geo(),m)}
const wm=SU.calm,jm=SU.jetM(.55,1);for(const o of cells.values()){
  if(o.W.length){const g=new T.BufferGeometry,p=[],c=[];for(let i=0;i<o.W.length;i+=3){let [a,b,d]=[o.W[i],o.W[i+1],o.W[i+2]];if((b[0]-a[0])*(d[2]-a[2])-(b[2]-a[2])*(d[0]-a[0])>0)[b,d]=[d,b];for(const q of[a,b,d]){p.push(q[0],q[1],q[2]);c.push(...q[3])}}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aC',new T.Float32BufferAttribute(c,3));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((v,i)=>i%3==1?1:0),3));g.computeBoundingSphere();o.mesh(g,wm)}
  if(o.J.length){const g=new T.BufferGeometry,p=[],u=[],a=[];for(const [v,s,t,ph,y] of o.J){p.push(...v);u.push(s,t);a.push(ph,y)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('aA',new T.Float32BufferAttribute(a,2));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((v,i)=>i%3==1?1:0),3));g.computeBoundingSphere();o.mesh(g,jm).renderOrder=3}
  o.W=o.J=null;o.end()}
return{rep,pools}};
