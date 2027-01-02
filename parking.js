/* AZPARKING: yol kənarında ödənişli dayanacaq cibləri, zona lövhələri və dayanmış maşınlar.
   Qiymətlər və saatlar: Nazirlər Kabinetinin 25.06.2023, 213 nömrəli qərarı (mərkəz 1,00; I 0,70; II 0,40; III 0,30 ₼/saat; 22:00-07:00 və bazar günü pulsuz).
   Zonaların sərhədi və doluluq faizləri təxminidir. */
window.PARKING=K=>{
const {T,G,FL,hyp,clamp,lerp,cv,tex}=K;
const P=13.4,ISL=1.6,BL=(P-ISL)/2,OUT=2.2;/* ada (ağac/fənər) + 2 yer; yerin eni bordürdən 2,2 m */
const hash=(a,b)=>{const t=Math.sin(a*12.9898+b*78.233)*43758.5453;return t-Math.floor(t)};
/* avtobus zolağı, tramvay və ya yüksək sürət olan yollarda kənarda dayanmaq olmaz */
/* yeni zonalarda (lt) dayanacaq yalnız Yasamaldadır: hər yer yaddaş tutur */const okRoad=r=>(!r.lt||r.w>=8&&r.pts[0].x>-2700&&r.pts[0].x<-700&&r.pts[0].z>-1700)&&!r.ru&&!r.ring&&!r.ow&&!K.BUS(r)&&r.w>=6&&r.w<=23&&!/yolu$|şossesi|körpü|tunel/i.test(r.name||'');
const ZN=[['Mərkəz','1.00'],['Zona I','0.70'],['Zona II','0.40'],['Zona III','0.30']];
const zone=(x,z)=>(d=>d<3600&&K.inOZ(x,z)?0:d<2000?1:d<3600?2:3)(hyp(x-K.C0.x,z-K.C0.z))/* qəsəbələr mərkəz tarifində deyil */;
/* saat üzrə doluluq: mərkəz iş saatlarında dolu, axşam seyrəlir; yaşayış yerlərində gecə dolu olur */
const OC=[[[0,.5],[6,.45],[8,.62],[10,.93],[13,.95],[18,.94],[20,.84],[22,.68],[24,.5]],
 [[0,.7],[6,.68],[8,.66],[10,.84],[13,.86],[18,.86],[20,.82],[22,.76],[24,.7]],
 [[0,.8],[6,.8],[8,.62],[10,.56],[13,.56],[18,.68],[20,.78],[22,.8],[24,.8]],
 [[0,.66],[6,.66],[8,.48],[10,.4],[13,.4],[18,.52],[20,.62],[22,.66],[24,.66]]];
const occ=(z,h)=>{const L=OC[z];for(let i=1;i<L.length;i++)if(h<=L[i][0]){const a=L[i-1],b=L[i];return lerp(a[1],b[1],(h-a[0])/(b[0]-a[0]))}return L[0][1]};
/* f = yerin istiqaməti, r = sağ tərəfi (h-dən hesablanır) */class Bay{constructor(x,z,e,d,s,h,zn,hs,hr,dis,id){this.x=x;this.z=z;this.e=e;this.d=d;this.s=s;this.h=h;this.zn=zn;this.hs=hs;this.hr=hr;this.dis=dis;this.id=id;this.st=0;this.slot=null;this.dead=0;this.pk=0;this.pv=0}get f(){return[Math.sin(this.h),Math.cos(this.h)]}get r(){return[-Math.cos(this.h),Math.sin(this.h)]}}
const bays=[],cell=new Map,CS=40,key=(x,z)=>Math.floor(x/CS)*4096+Math.floor(z/CS);

/* ---- yerlərin düzülüşü və çəkilişi ---- */
const layout=()=>{
 const N=K.nodeE,pave=new Map,o={},byRoad=new Map;for(const e of K.edges){if(!byRoad.has(e.road))byRoad.set(e.road,[]);byRoad.get(e.road).push(e)}
 /* zona lövhələri: mavi P, altında Azparking zonası və qiymət */
 const st=tex(cv(512,256,g=>{ZN.forEach(([n,p],i)=>{const x=i*128;g.fillStyle='#1257b0';g.fillRect(x,0,128,128);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(x+6,6,116,116);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 100px Arial,sans-serif';g.fillText('P',x+64,70);
  g.fillStyle='#f6f7f8';g.fillRect(x,128,128,128);g.fillStyle='#1257b0';g.fillRect(x,128,128,32);g.fillStyle='#fff';g.font='800 21px Arial,sans-serif';g.fillText(window.APP?'PARKİNQ':'AZPARKING',x+64,145);g.fillStyle='#14233a';g.font='800 23px Arial,sans-serif';g.fillText(n,x+64,176);g.font='800 30px Arial,sans-serif';g.fillText(p+' ₼',x+64,206);g.font='700 17px Arial,sans-serif';g.fillText('saat  07–22',x+64,236)})})),sm=new T.MeshLambertMaterial({map:st,vertexColors:true,side:2});
 for(let i=0;i<4;i++){const g=new G,q=(x0,y0,x1,y1,z,v0,v1,s)=>g.q([x0*s,y0,z],[x1*s,y0,z],[x1*s,y1,z],[x0*s,y1,z],0xffffff,[0,2,z-s],[i/4+.002,v0,(i+1)/4-.002,v0,(i+1)/4-.002,v1,i/4+.002,v1]);
  g.box(0,0,0,.07,2.95,.07,0x9aa1a8);for(let k=0;k<g.u.length;k+=2){g.u[k]=.01;g.u[k+1]=.05}q(-.3,2.3,.3,2.9,.05,.5,1,1);q(-.3,1.68,.3,2.28,.05,0,.5,1);const b0=g.u.length;g.box(0,1.68,.02,.6,1.22,.03,0x9aa1a8);for(let k=b0;k<g.u.length;k+=2){g.u[k]=.01;g.u[k+1]=.05}K.TY['azp'+i]={geo:g.geo(),m:sm}}
 K.roads.forEach((r,ri)=>{if(!okRoad(r))return;K.roadAt(r,0,o);const E=(byRoad.get(ri)||[]).map(e=>({e,s0:r.o.cum[r.pts.indexOf(r.pts.find(p=>{const q=e.bt<0?e.pts.at(-1):e.pts[0];return p.x==q.x&&p.z==q.z}))]||0}));
  for(const sd of[-1,1]){let run=0,lastSign=-1e9;for(let k=0;12+k*P+P<r.len;k++)for(let j=0;j<2;j++){const s=12+k*P+ISL/2+BL*(j+.5);let e=null;for(const q of E)if(s>=q.s0&&s<=q.s0+q.e.len)e=q;let ok=!!e;
    if(ok){const es=e.e.bt<0?e.e.len-(s-e.s0):s-e.s0,lim=(kk,d)=>{const J=(K.JT[kk]||[]).find(q=>q.e===e.e&&q.d===d),w=N[kk].length>2?Math.max(...N[kk].map(a=>a[0].half))+10.5:N[kk].length<2?6:3;return Math.max(w,J?J.t+8:0)};if(es<lim(e.e.a,1)+BL/2||e.e.len-es<lim(e.e.b,-1)+BL/2)ok=false}
    K.roadAt(r,s,o);const fx=o.fx,fz=o.fz,rx=-fz*sd,rz=fx*sd,h=r.w/2,at=(u,v)=>[o.x+rx*u+fx*v,o.z+rz*u+fz*v];
    if(ok)for(const v of[-BL/2,0,BL/2]){for(const u of[h+.4,h+OUT+.5]){const [x,z]=at(u,v),n=K.near(x,z,1);if(!n||n.s.road!==ri&&n.e<4||n.e<u-h-.35||K.inJ(x,z)||!K.onLand(x,z)){ok=false;break}}if(!ok)break}
    if(ok&&(K.inGS(...at(h+1,0),14)||K.trackD(...at(h+1,0))<2.5||K.menuClear(...at(h+1,0))))ok=false;
    if(ok)for(const v of[-2,0,2])if(K.hit(...at(h+1.05,v),.95)){ok=false;break}
    const hs=hash(ri*7.3+k*3.1+j,sd*5.7+s*.01);/* həyət girişləri boş qalır */if(ok&&hash(ri+k*1.7,sd*3.3)<.07)ok=false;
    if(!ok){run=0;continue}
    const [x,z]=at(h+1.02,0),dis=run==0&&hs<.16,dd=e.e.bt<0?-sd:sd,b=new Bay(x,z,e.e,dd,sd>0?s-e.s0:e.e.len-(s-e.s0),Math.atan2(fx*sd,fz*sd),zone(x,z),hs,hash(ri*3.7,1.3),dis,bays.length);/* birtərəfli küçənin sol kənarındakı maşın da hərəkət istiqamətinə baxır */b.fl=e.e.bt&&dd<0?Math.PI:0;bays.push(b);const c=key(x,z);if(!cell.has(c))cell.set(c,[]);cell.get(c).push(b);
    /* asfalt və ağ xətlər: yolun kənar xəttinin üstünü örtür, xaricində bordür */
    const A=K.roadAt(r,s-BL/2,{}),B=K.roadAt(r,s+BL/2,{}),pt=(q,u)=>[q.x-q.fz*sd*u,q.z+q.fx*sd*u],u0=dis?.5:0,p0=pt(A,h-.34),p1=pt(A,h+OUT+.12),p2=pt(B,h+OUT+.12),p3=pt(B,h-.34);const pk=Math.floor(x/700)*4096+Math.floor(z/700);if(!pave.has(pk))pave.set(pk,new FL);const pv=pave.get(pk);b.pk=pk;b.pv=pv.p.length/3;const T3=(a,b,c,i,j,k)=>sd>0?pv.tri(a,b,c,i,j,k):pv.tri(a,c,b,i,k,j);T3(p0,p1,p2,[u0,0],[u0+.5,0],[u0+.5,1]);T3(p0,p2,p3,[u0,0],[u0+.5,1],[u0,1]);
    /* lövhə: hər cərgənin əvvəlində, uzun cərgədə ~80 m-dən bir, gələn sürücüyə baxır */
    if(run==0&&Math.abs(s-lastSign)>45||run&&Math.abs(s-lastSign)>80){const v=(j?BL/2+ISL/2:-BL/2-ISL/2)*1,[sx,sz]=at(h+1.75,v),n=K.near(sx,sz,1);if(n&&n.e>1.2&&!K.inJ(sx,sz)&&!K.hit(sx,sz,.25)){K.prop('azp'+b.zn,sx,sz,b.h+Math.PI,{r:.12,m:.12,brk:3.2,pole:1,kind:'metal'});lastSign=s}}
    run++}}});
 const t=tex(cv(512,256,(g,a,b)=>{for(let q=0;q<2;q++){const x=q*256,px=u=>u/(OUT+.46)*256;g.fillStyle='#625f67';g.fillRect(x,0,256,b);for(let i=0;i<5200;i++){g.fillStyle=Math.random()<.5?'#ffffff0d':'#0000001f';g.fillRect(x+Math.random()*254,Math.random()*b,2,2)}
   /* yağ ləkəsi */const og=g.createRadialGradient(x+px(1.4),b*.62,2,x+px(1.4),b*.62,34);og.addColorStop(0,'#00000030');og.addColorStop(1,'#0000');g.fillStyle=og;g.fillRect(x+30,b*.62-40,200,80);
   if(q){g.fillStyle='#1f5fb4';g.fillRect(x+px(.55),b*.05,px(1.72),b*.9);g.strokeStyle=g.fillStyle='#f3f3ee';g.save();g.translate(x+px(1.4),b*.5);g.scale(1,b/256*256/BL/(256/(OUT+.46)));g.rotate(Math.PI/2);g.lineWidth=9;g.beginPath();g.arc(-6,-34,9,0,7);g.fill();g.beginPath();g.moveTo(-6,-22);g.lineTo(-4,8);g.lineTo(20,8);g.lineTo(30,34);g.stroke();g.beginPath();g.arc(-2,16,24,.5,3.9);g.stroke();g.restore()}
   g.fillStyle='#efece4';g.fillRect(x+px(.34),0,px(.13),b);const w=.12/BL*b/2;g.fillRect(x+px(.34),0,px(OUT-.1),w);g.fillRect(x+px(.34),b-w,px(OUT-.1),w);
   g.fillStyle='#a39a8b';g.fillRect(x+256-px(.2),0,px(.2),b);g.fillStyle='#00000040';g.fillRect(x+256-px(.24),0,px(.05),b)}}));t.wrapS=T.ClampToEdgeWrapping;
 if(pave.size){const m=new T.MeshStandardMaterial({map:t,side:2,roughness:.9,metalness:0,envMapIntensity:.22});K.ROADM.push(m);for(const [k,f] of pave){PM.set(k,K.flat(f.geo(),m,-14.9))}}
 return bays.length};

/* binanın real konturu (toqquşma qutusu konturdan kiçik ola bilir) yerə girirsə yer ləğv olunur: maşın dayanmır, nişanı da silinir */
const PM=new Map,wall=(C,m=0)=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const c of C){x0=Math.min(x0,c[0]);x1=Math.max(x1,c[0]);z0=Math.min(z0,c[1]);z1=Math.max(z1,c[1])}
 for(let i=Math.floor((x0-4)/CS);i<=Math.floor((x1+4)/CS);i++)for(let j=Math.floor((z0-4)/CS);j<=Math.floor((z1+4)/CS);j++)for(const b of cell.get(i*4096+j)||[]){if(b.dead||b.x<x0-4||b.x>x1+4||b.z<z0-4||b.z>z1+4)continue;
  /* yerin öz oxlarında: u yana, v boyuna; karniz üçün 0.35 m ehtiyat, tarixi binalarda sütunlara görə daha çox (m) */const U=1.45+m,V=BL/2+.1+m,L=C.map(c=>[(c[0]-b.x)*b.r[0]+(c[1]-b.z)*b.r[1],(c[0]-b.x)*b.f[0]+(c[1]-b.z)*b.f[1]]);let hit=false,inn=false;
  for(let q=0,w=L.length-1;q<L.length&&!hit;w=q++){const A=L[w],B=L[q];if((A[1]>0)!=(B[1]>0)&&0<(B[0]-A[0])*-A[1]/(B[1]-A[1])+A[0])inn=!inn;let t0=0,t1=1;for(const [p,d,m] of[[A[0]+U,B[0]-A[0],U],[A[1]+V,B[1]-A[1],V]]){if(Math.abs(d)<1e-9){if(p<0||p>2*m)t1=-1}else{let a=-p/d,c=(2*m-p)/d;if(a>c)[a,c]=[c,a];t0=Math.max(t0,a);t1=Math.min(t1,c)}}if(t0<=t1)hit=true}
  if(!hit&&!inn)continue;b.dead=1;if(b.slot)free(b.slot);if(b.st>0){b.st=0;act=act.filter(q=>q!==b)}q0=1;const g=PM.get(b.pk);if(g){const P_=g.geometry.attributes.position;for(let k=1;k<6;k++)P_.setXYZ(b.pv+k,P_.getX(b.pv),P_.getY(b.pv),P_.getZ(b.pv));P_.needsUpdate=true}}};

/* ---- dayanmış maşınlar ---- */
let D=null,sao=null,act=[],lx=1e9,lz=1e9,lh=0,lt=0,q0=0;const dm=new T.Object3D;
/* model bölgüsü: şəhər trafikindəki modellər */const MIX=[['x_uni',.17,0],['x_ail',.17,0],['x_rod',.02,0],['x_ksuv',.13,2],['x_bsuv',.11,2],['x_dus',.12,2],['x_seh',.11,5],['x_el',.08,5],['taksi',.03,3],['taksiE',.02,3],['x_van',.03,7],['x_pik',.02,6]];
const pick=b=>{let q=hash(b.id*1.37,b.hr*9.1+b.gen*2.3);/* model hələ yüklənməyibsə yüklənmişlərdən seç (yaxından tam model görünsün) */let M=MIX.filter(o=>D.XI[o[0]]||D.GIM[o[0]]);if(!M.length)M=MIX;q*=M.reduce((s,o)=>s+o[1],0);let m=M[0];for(const o of M){if((q-=o[1])<0){m=o;break}}const pc=D.PAINT[Math.floor(hash(b.id*2.11,4.7+b.gen)*D.PAINT.length)];b.gk=m[0];b.t=m[2];b.col=new T.Color(m[2]==3?D.SPEC[m[0]].cols[0]:pc);b.dx=(hash(b.id,7.7)-.5)*.22;b.dz=(hash(b.id,8.8)-.5)*.7;b.da=(hash(b.id,9.9)-.5)*.045};
/* yüngül surətlər: parked/lod2.json (azparking/tools/ext.js + lod2.mjs real modelləri ~1800 üçbucağa endirir). aC = rəng (kök) + material: 0 boya, 1 şüşə, 2 metal, 3 tutqun, 4 işıq, 5 teksturalı */
const LODS={},CAP=160;let lodOK=false;
const lodLoad=()=>{const mt=new T.MeshStandardMaterial({roughness:1,metalness:1,envMapIntensity:1.25,side:2});mt.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aC;varying vec4 vC;').replace('#include <begin_vertex>','#include <begin_vertex>\nvC=vec4(aC.rgb*aC.rgb,aC.w*255.);');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vC;').replace('#include <color_fragment>',`float kd=floor(vC.w+.5);diffuseColor.rgb=vC.rgb;
#ifdef USE_COLOR
if(kd<.5)diffuseColor.rgb=vColor;
#endif
if(kd==1.)diffuseColor.rgb=vec3(.0035,.0056,.009);`).replace('#include <roughnessmap_fragment>','float roughnessFactor=kd<.5?.2:kd==1.?.04:kd==2.?.25:kd==5.?.35:.6;').replace('#include <metalnessmap_fragment>','float metalnessFactor=kd<.5?.45:kd==1.?.1:kd==2.?.9:kd==5.?.2:.05;').replace('#include <emissivemap_fragment>','if(kd==4.)totalEmissiveRadiance+=vC.rgb*.6;')};mt.customProgramCacheKey=()=>'azpl2';K.soft(mt);
 const mk=(k,g)=>{const m=new T.InstancedMesh(g,mt,CAP);m.frustumCulled=false;m.setColorAt(0,new T.Color(1,1,1));m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.instanceColor.setUsage(T.DynamicDrawUsage);m.castShadow=!K.touch;m.receiveShadow=true;m.count=0;m.visible=false;K.scene.add(m);return LODS[k]={m,n:0}};
 /* şeyder "Sür"dən əvvəl hazır olsun deyə boş nümunə */const g0=new T.BufferGeometry;for(const [n,c] of[['position',3],['normal',3],['aC',4]])g0.setAttribute(n,new T.BufferAttribute(new Float32Array(3*c),c));for(const m of MIX){mk(m[0],g0);mk(m[0]+'~',g0)}
 const un=(b,A)=>{const q=atob(b),u=new Uint8Array(q.length);for(let i=0;i<q.length;i++)u[i]=q.charCodeAt(i);return new A(u.buffer)};return fetch('parked/lod2.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(J=>{
  for(const m of MIX){const o=J[m[0]];if(!o)continue;const g=new T.BufferGeometry,p=Float32Array.from(un(o.p,Int16Array),v=>v/2000);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(un(o.n,Int8Array),v=>v/127),3));g.setAttribute('aC',new T.BufferAttribute(un(o.c,Uint8Array),4,true));g.setIndex(new T.BufferAttribute(un(o.i,Uint16Array),1));LODS[m[0]].m.geometry=g;/* 52 m-dən uzaqda eyni nöqtələr, ~450 üçbucaq */const f=g.clone();for(const a in g.attributes)f.setAttribute(a,g.attributes[a]);if(o.j)f.setIndex(new T.BufferAttribute(un(o.j,Uint16Array),1));LODS[m[0]+'~'].m.geometry=f}
  lodOK=true;q0=1}).catch(e=>console.warn('azparking',e))};
const Rg=()=>K.touch?125:190,Dt=()=>K.touch?17:34;
const run=d=>{D=d;sao=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),D.aoMat,420);sao.frustumCulled=false;sao.renderOrder=-9.6;sao.count=0;sao.instanceMatrix.setUsage(T.DynamicDrawUsage);K.scene.add(sao);return lodLoad()};
const cars=()=>D.tr.filter(c=>c.park);let slots=null;
const free=c=>{if(c.bay){c.bay.slot=null;c.bay=null}c.on=false};
const reset=()=>{for(const b of act)b.st=0;act=[];lx=1e9;if(slots)for(const c of slots)free(c);for(const k in LODS)K.instN(LODS[k].m,0);if(sao)K.instN(sao,0)};
const bind=(c,b)=>{const S=D.SPEC[b.gk],T_=D.TT[b.t];c.bay=b;b.slot=c;Object.assign(c,{t:b.t,gk:b.gk,m:T_.m,hw:S?S.hw:T_.hw,hl:S?S.hl:T_.l/2,hw0:1,e:b.e,d:b.d,s:b.s,ln:0,off:b.e.half+1.02,co:b.e.half+1.02,nxt:null,tb:null,blk:0,bt:0,v:0,vm:0,h:b.ch,x:b.cx,z:b.cz,vx:0,vz:0,w:0,free:0,yl:0,on:true,wait:0,y:0,dk:0,gsl:0,haz:0,age:1});c.col.copy(b.col)};
/* yer boş qalır? */const empty=(b,h)=>b.dead||hash(b.id*.77,b.gen*1.9+3.1)>clamp(occ(b.zn,h)+(b.hr-.5)*.16,0,.98)*(b.dis?.35:1)||D.parked.some(q=>hyp(q.x-b.x,q.z-b.z)<5)||[-1.9,0,1.9].some(v=>K.hit(b.x+b.f[0]*v,b.z+b.f[1]*v,.75)),rest=b=>{b.cx=b.x+b.r[0]*b.dx+b.f[0]*b.dz;b.cz=b.z+b.r[1]*b.dx+b.f[1]*b.dz;b.ch=b.h+b.da+(b.fl||0)};
/* çəkiliş; at/one yalnız təkrar baxışda verilir: maşının yazılmış yeri və yaxın maşının tam modeli */const draw=(cam,act,at,one)=>{const RR=Rg(),dt=Dt(),yaw=Math.atan2(cam.matrixWorld.elements[8],cam.matrixWorld.elements[10]),cp=cam.position,dx=-Math.sin(yaw),dz=-Math.cos(yaw);for(const k in LODS)LODS[k].n=0;let na=0;
 for(const b of act){if(b.st<1)continue;const w=at&&at(b),X=w?w.x:b.cx,Z=w?w.z:b.cz,H=w?w.h:b.ch,ex=X-cp.x,ez=Z-cp.z,r=hyp(ex,ez);const dt_=(r<dt||!lodOK)&&(D.XI[b.gk]||D.GIM[b.gk]);if(!at)b.det=b.slot&&(b.mv||dt_)?1:0;if(!at&&b.mv||r>RR+8||r>16&&ex*dx+ez*dz<r*.25)continue;
  dm.position.set(X,.04,Z);dm.rotation.set(0,H,0);const S=D.SPEC[b.gk]||{hw:.9,hl:2.3};if(na<420&&(at||!b.slot)){dm.scale.set(S.hw*2+.7,1,S.hl*2+1.1);dm.updateMatrix();sao.setMatrixAt(na++,dm.matrix)}
  if(at?dt_:b.det){if(at)one({t:b.t,gk:b.gk,col:b.col,x:X,z:Z,h:H});continue}const q=LODS[r>52?b.gk+'~':b.gk];if(!lodOK||q.n>=CAP)continue;dm.position.y=0;dm.scale.set(1,1,1);dm.updateMatrix();q.m.setMatrixAt(q.n,dm.matrix);q.m.setColorAt(q.n++,b.col)}
 K.instN(sao,na);for(const k in LODS)K.instN(LODS[k].m,LODS[k].n)};
/* hər kadr çağırılır; siyahı yalnız oyunçu 3 m gedəndə, kamera dönəndə və ya 0,5 s-dən bir yenilənir */
const step=(pl,cam,yaris,clock)=>{if(!D)return;if(yaris){if(lx<1e8)reset();return}slots=slots||cars();
 for(const c of slots)if(c.bay){const b=c.bay;if(!c.on){/* oyunçu mindi: yer boşaldı */b.st=-1;b.slot=null;c.bay=null;q0=1}else if(!b.mv&&(c.free>0||Math.abs(c.x-b.cx)+Math.abs(c.z-b.cz)>.05)){b.mv=1;q0=1}}
 const yaw=Math.atan2(cam.matrixWorld.elements[8],cam.matrixWorld.elements[10]);let dy=Math.abs(yaw-lh)%6.2832;dy=Math.min(dy,6.2832-dy);
 const far=hyp(pl.x-lx,pl.z-lz);if(!q0&&far<3&&dy<.2&&clock-lt<.5&&clock>=lt)return;
 const jump=far>60;lx=pl.x;lz=pl.z;lh=yaw;lt=clock;q0=0;const RR=Rg(),h=D.hour();
 /* sahəyə girən yerin dolu olub-olmadığı bir dəfə müəyyən edilir ki, gözün qabağında maşın yox olmasın */
 for(let i=act.length;i--;){const b=act[i];if(hyp(b.x-pl.x,b.z-pl.z)>RR+25&&(!b.slot||hyp(b.slot.x-pl.x,b.slot.z-pl.z)>RR+25)){if(b.slot)free(b.slot);b.st=0;b.mv=0;act.splice(i,1)}}
 const n=Math.ceil((RR+10)/CS),cx=Math.floor(pl.x/CS),cz=Math.floor(pl.z/CS);
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const b of cell.get((cx+i)*4096+cz+j)||[]){if(b.st||hyp(b.x-pl.x,b.z-pl.z)>RR+10)continue;act.push(b);b.mv=0;b.gen=Math.floor(clock/240);
  if(empty(b,h)||hyp(pl.x-b.x,pl.z-b.z)<6){b.st=-1;continue}
  b.st=1;pick(b);rest(b)}
 /* ən yaxın dolu yerlər fiziki maşın olur: toqquşma, minmək, itələmək */
 const px=pl.x+(pl.vx||0)*.45,pz=pl.z+(pl.vz||0)*.45,L=act.filter(b=>b.st>0).map(b=>(b.q=b.mv?-1:hyp(b.cx-px,b.cz-pz),b)).sort((a,b)=>a.q-b.q).slice(0,slots.length),set=new Set(L);
 for(const c of slots)if(c.bay&&!set.has(c.bay))free(c);const fr=slots.filter(c=>!c.bay);for(const b of L)if(!b.slot)bind(fr.pop(),b);
 draw(cam,act)};
/* foto rejimi və təkrar baxış (foto.js): yerlərin vəziyyətini dəyişmədən çəkir. rp=yazılmış yer funksiyası; oyunçunun 20 saniyə əvvəl keçdiyi küçənin maşınları eyni düsturla yenidən tapılır */
let rL=[],rx=1e9,rz=0;const show=(cam,pl,rp,one)=>{if(!D||lx>1e8)return;q0=1;if(!rp){rx=1e9;return draw(cam,act)}
 if(hyp(pl.x-rx,pl.z-rz)>12){rx=pl.x;rz=pl.z;rL=[];const RR=Rg()+12,h=D.hour(),n=Math.ceil(RR/CS),cx=Math.floor(rx/CS),cz=Math.floor(rz/CS),gen=Math.floor(lt/240);
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const b0 of cell.get((cx+i)*4096+cz+j)||[]){if(b0.st<0||hyp(b0.x-rx,b0.z-rz)>RR)continue;if(b0.st){rL.push(b0);continue}
   /* Bay sinfi saxlanır: f və r onun hesablanan sahələridir */const b=Object.assign(Object.create(Bay.prototype),b0,{slot:null,mv:0,gen,st:1});if(empty(b,h))continue;pick(b);rest(b);rL.push(b)}}
 draw(cam,rL,rp,one)};
return{P,okRoad,layout,wall,run,step,show,reset,bays,get act(){return act},LODS,occ,zone}};
