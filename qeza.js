/* QƏZA: skuter və motosikl sürücüsü zərbədən sonra nəqliyyat vasitəsindən ayrılır, oynaqlı bədən kimi yıxılıb sürüklənir,
   sonra qalxıb qaçaraq qayıdır, nəqliyyat vasitəsini əlləri ilə qaldırır və minir. Qalxma, yeriş və qaçış real insan
   hərəkətinin yazısıdır (moto/hereket.json, CMU Graphics Lab Motion Capture Database). Bədən 13 nöqtədir (Verlet), dərisi CPU-da 11 hissəyə bağlanır; eyni anda ən çox 5 nəfər. */
window.mkQeza=A=>{
const {T,scene,clamp,hyp}=A,HL=0,HR=1,SL=2,SR=3,HD=4,EL=5,ER=6,WL=7,WR=8,KL=9,KR=10,FL=11,FR=12,NP=13,MAX=5;
const RAD=[.13,.13,.13,.13,.13,.06,.06,.045,.045,.075,.075,.07,.07],MASS=[3,3,3,3,1.6,.8,.8,.5,.5,1.4,1.4,.9,.9];
/* sərt bağlar */const LINK=[[HL,HR],[SL,SR],[HL,SL],[HR,SR],[HL,SR],[HR,SL],[HD,SL],[HD,SR],[SL,EL],[SR,ER],[EL,WL],[ER,WR],[HL,KL],[HR,KR],[KL,FL],[KR,FR]];
/* ən az məsafə (uzunluğun payı): oynaq tam qatlanmır, baş sinəyə girmir */const MIN=[[HD,HL,.93],[HD,HR,.93],[SL,WL,.45],[SR,WR,.45],[HL,FL,.5],[HR,FR,.5],[KL,KR,0,.16],[FL,FR,0,.14],[WL,HL,0,.17],[WR,HR,0,.17],[EL,HL,0,.2],[ER,HR,0,.2],[KL,SL,0,.42],[KR,SR,0,.42]];
const V=()=>new T.Vector3,Qn=()=>new T.Quaternion,a=V(),b=V(),c=V(),m4=new T.Matrix4,qi=Qn();
const g3=(P,i,v)=>v.set(P[i*3],P[i*3+1],P[i*3+2]);

/* ---------- MODELLƏR: həndəsə + oynaqlar ---------- */
const MD={},IDS=[];let D=null;
const frame=()=>({q:Array.from({length:11},Qn),o:Array.from({length:11},V)});
/* nöqtələrdən 11 hissənin dönməsi və dayaq nöqtəsi; ref verilibsə, dönmə ona nisbətəndir */
const basis=(x,y,q)=>{x.normalize();y.addScaledVector(x,-y.dot(x)).normalize();c.crossVectors(x,y);return q.setFromRotationMatrix(m4.makeBasis(x,y,c))};
const LIMB=[[3,SL,EL,1],[4,EL,WL,3],[5,SR,ER,1],[6,ER,WR,5],[7,HL,KL,0],[8,KL,FL,7],[9,HR,KR,0],[10,KR,FR,9]],mh=V(),ms=V(),u=V(),w=V();
const solve=(P,F,R)=>{g3(P,HL,a);g3(P,HR,b);mh.addVectors(a,b).multiplyScalar(.5);u.subVectors(a,b);g3(P,SL,a);g3(P,SR,b);ms.addVectors(a,b).multiplyScalar(.5);w.subVectors(a,b);
  basis(u,a.subVectors(ms,mh),F.q[0]);basis(w,a.subVectors(ms,mh),F.q[1]);F.o[0].copy(mh);F.o[1].copy(ms);if(R){F.q[0].multiply(qi.copy(R.q[0]).invert());F.q[1].multiply(qi.copy(R.q[1]).invert())}else return;
  const min=(i,p,from,to)=>{a.copy(R.d[i]).applyQuaternion(F.q[p]);b.subVectors(to,from).normalize();F.q[i].setFromUnitVectors(a,b).multiply(F.q[p])};
  g3(P,HD,u);min(2,1,ms,u);F.o[2].copy(u);for(const [i,p,e,pr] of LIMB){g3(P,p,u);g3(P,e,w);min(i,pr,u,w);F.o[i].copy(u)}};
const refOf=J=>{const R=frame();R.d=Array.from({length:11},V);solve(J,R,null);const s=V(),t=V();g3(J,HD,t);R.d[2].subVectors(t,R.o[1]).normalize();R.o[2].copy(t);for(const [i,p,e] of LIMB){g3(J,p,s);g3(J,e,t);R.d[i].subVectors(t,s).normalize();R.o[i].copy(s)}return R};
const add=(id,m)=>{m.ref=refOf(m.J);m.id=IDS.length;IDS.push(id);MD[id]=m;return m};
/* baş nöqtəsi oynaqdan yuxarı, kəllənin ortasındadır */const headUp=J=>{const x=(J[6]+J[9])/2,y=(J[7]+J[10])/2,z=(J[8]+J[11])/2,dx=J[12]-x,dy=J[13]-y,dz=J[14]-z,l=Math.hypot(dx,dy,dz)||1;J[12]+=dx/l*.1;J[13]+=dy/l*.1;J[14]+=dz/l*.1;return J};
const b64=(s,C)=>{const t=atob(s),r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return new C(r.buffer)};
/* hərəkət yazıları: hər kadrda 12 istiqamət vektoru + omba mərkəzi (ayaq uzunluğu ilə ölçülür) */
let G=null;const loadG=()=>fetch('moto/hereket.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const o={};for(const k in j)if(j[k].n)o[k]={...j[k],u:b64(j[k].u,Int8Array),h:b64(j[k].h,Int16Array)};G=o}).catch(e=>console.warn('qeza',e));
const load=()=>loadG()&&fetch('moto/dus.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const n=j.n,q=b64(j.p,Uint16Array),nr=b64(j.nr,Int8Array),P=new Float32Array(n*3),N=new Float32Array(n*3);for(let i=0;i<n*3;i++){P[i]=j.mn[i%3]+q[i]/65535*(j.mx[i%3]-j.mn[i%3]);N[i]=nr[i]/127}
  D={n,P,N,cl:b64(j.cl,Uint8Array),tg:b64(j.tg,Uint8Array),si:b64(j.si,Uint8Array),sw:b64(j.sw,Uint8Array),ix:b64(j.ix,Uint16Array),J:{},c:j.c,ref:headUp([...j.j['street-motorcycle']]),mat:new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:0,envMapIntensity:.8})};for(const k in j.j)D.J[k]=headUp([...j.j[k]]);
  warm(moto('street-motorcycle'))}).catch(e=>console.warn('qeza',e));
/* motosikl sürücüsü: hər motosiklin öz dəbilqə və gödəkçə rəngi, öz oturuş pozası */
const moto=f=>{const id='m:'+f;if(MD[id])return MD[id];if(!D||!D.J[f])return null;const C=new Float32Array(D.n*3),t=new T.Color,[h,j]=D.c[f];for(let i=0;i<D.n;i++){const g=D.tg[i],s=g==1?j:g==2?h:[D.cl[i*3],D.cl[i*3+1],D.cl[i*3+2]];t.setRGB(s[0]/255,s[1]/255,s[2]/255).convertSRGBToLinear().toArray(C,i*3)}
  return add(id,{n:D.n,P:D.P,N:D.N,si:D.si,sw:D.sw,ix:D.ix,col:C,mat:D.mat,J:D.ref,S:D.J[f]})};
/* skuter sürücüsü: HUM modeli sürüş pozasında; oynaqlar iki hissənin birləşdiyi təpələrin ortasıdır */
const BS=[0,1,1,1,2,2,1,3,4,4,7,8,8,8,1,5,6,6,9,10,10,10];
const man=(k,H)=>{const id='h:'+k;if(MD[id]!==undefined)return MD[id];const r=H&&H.rg;if(!r)return null;const n=r.P.length/3,si=new Uint8Array(n*2),sw=new Uint8Array(n),X={};
  for(let i=0;i<n;i++){const W={};for(let q=0;q<4;q++)if(r.bw[i*4+q])W[BS[r.bi[i*4+q]]]=(W[BS[r.bi[i*4+q]]]||0)+r.bw[i*4+q];const s=Object.keys(W).map(Number).sort((p,q)=>W[q]-W[p]),e=s[1]??s[0],t=W[s[0]]+(s.length>1?W[e]:0);si[i*2]=s[0];si[i*2+1]=e;sw[i]=Math.round(255*W[s[0]]/t);
    if(s.length>1){const key=Math.min(s[0],e)+'-'+Math.max(s[0],e),z=X[key]=X[key]||[0,0,0,0],g=W[s[0]]*W[e];z[0]+=g;for(let j=0;j<3;j++)z[j+1]+=g*r.P[i*3+j]}}
  /* ovuc və pəncə: qolun və baldırın ən ucu */const far=(s,o)=>{const L=[];for(let i=0;i<n;i++)if(si[i*2]==s&&sw[i]>250)L.push([hyp(hyp(r.P[i*3]-o[0],r.P[i*3+1]-o[1]),r.P[i*3+2]-o[2]),i]);L.sort((p,q)=>q[0]-p[0]);const m=L.slice(0,Math.max(6,L.length>>2));return[0,1,2].map(j=>m.reduce((t,[,i])=>t+r.P[i*3+j],0)/m.length)};
  const J=[],pts=[['0-7'],['0-9'],['1-3'],['1-5'],['1-2'],['3-4'],['5-6'],null,null,['7-8'],['9-10'],null,null];for(const p of pts){if(!p){J.push(0,0,0);continue}const z=X[p[0]];if(!z)return MD[id]=null;J.push(z[1]/z[0],z[2]/z[0],z[3]/z[0])}
  for(const [e,s,o] of[[WL,4,EL],[WR,6,ER],[FL,8,KL],[FR,10,KR]]){const f=far(s,J.slice(o*3,o*3+3));for(let j=0;j<3;j++)J[e*3+j]=f[j];if(e>=FL)J[e*3+2]-=.05}
  headUp(J);return add(id,{n,P:r.P,N:r.N,si,sw,ix:H.geo.index.array,uv:H.geo.attributes.uv,mat:H.rgm||(H.rgm=new T.MeshLambertMaterial({map:H.mat.map,alphaTest:.45})),J,S:J})};
const MS={};
/* paltar dəyişəndə (game.js, humWear): köhnə modelin hazır məlumatı silinir */
const busy=k=>L.some(r=>r.m.id!==undefined&&IDS[r.m.id]=='h:'+k),forget=k=>{const id='h:'+k;for(let i=L.length;i--;)if(IDS[L[i].m.id]==id){const r=L[i];if(r.drop)r.drop(r);free(r)}for(const q of MS[id]||[]){scene.remove(q.o);q.o.geometry.dispose()}delete MS[id];delete MD[id]};
const mesh=(m,slot)=>{const id=IDS[m.id],L=MS[id]=MS[id]||[];let q=L.find(q=>!q.u);if(!q){const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(m.P),3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(m.N),3).setUsage(T.DynamicDrawUsage));if(m.col)g.setAttribute('color',new T.BufferAttribute(m.col,3));if(m.uv)g.setAttribute('uv',m.uv);g.setIndex(new T.BufferAttribute(m.ix,1));const o=new T.Mesh(g,m.mat);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;scene.add(o);q={o,u:0};L.push(q)}q.u=1;return q};
/* şeyder qəza anında yox, yüklənmədə hazırlansın: bir kadr yerin altında çəkilir */
const warm=m=>{if(!m)return;const q=mesh(m);q.o.position.y=-60;q.o.visible=true;warmQ.push([q,3])},warmQ=[];
/* dəri: hər təpə iki hissənin çevirməsi ilə */
const FR_=frame(),K=new Float32Array(11*12),PL=new Float32Array(39),skin=(m,P,q)=>{/* mərkəzə nisbətən hesablanır ki, uzaq koordinatlarda titrəməsin */const X=P[0],Y=P[1],Z=P[2];for(let i=0;i<39;i+=3){PL[i]=P[i]-X;PL[i+1]=P[i+1]-Y;PL[i+2]=P[i+2]-Z}solve(PL,FR_,m.ref);for(let s=0;s<11;s++){m4.makeRotationFromQuaternion(FR_.q[s]);const e=m4.elements,r=m.ref.o[s],o=FR_.o[s],k=s*12;for(let i=0;i<3;i++){K[k+i]=e[i];K[k+3+i]=e[4+i];K[k+6+i]=e[8+i]}K[k+9]=o.x-(e[0]*r.x+e[4]*r.y+e[8]*r.z);K[k+10]=o.y-(e[1]*r.x+e[5]*r.y+e[9]*r.z);K[k+11]=o.z-(e[2]*r.x+e[6]*r.y+e[10]*r.z)}
  const g=q.o.geometry,O=g.attributes.position.array,N=g.attributes.normal.array,p=m.P,n=m.N,si=m.si,sw=m.sw;
  for(let i=0;i<m.n;i++){const j=i*3,x=p[j],y=p[j+1],z=p[j+2],nx=n[j],ny=n[j+1],nz=n[j+2];let A_=si[i*2]*12,w_=sw[i]/255;const B_=si[i*2+1]*12,v_=1-w_;for(let r=0;r<3;r++){let t=(K[A_+r]*x+K[A_+3+r]*y+K[A_+6+r]*z+K[A_+9+r])*w_,h=(K[A_+r]*nx+K[A_+3+r]*ny+K[A_+6+r]*nz)*w_;if(v_>0){t+=(K[B_+r]*x+K[B_+3+r]*y+K[B_+6+r]*z+K[B_+9+r])*v_;h+=(K[B_+r]*nx+K[B_+3+r]*ny+K[B_+6+r]*nz)*v_}O[j+r]=t;N[j+r]=h}}
  q.o.position.set(X,Y,Z);g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true};

/* ---------- BƏDƏN ---------- */
const L=[],of=o=>{for(const r of L)if(r.o===o)return r;return null};
const free=r=>{const i=L.indexOf(r);if(i>=0)L.splice(i,1);if(r.q){r.q.u=0;r.q.o.visible=false;r.q=null}};
/* oturuş pozası dünya koordinatlarında: M = nəqliyyat vasitəsinin matrisi */
const seat=(m,M,P)=>{for(let i=0;i<NP;i++){g3(m.S,i,a).applyMatrix4(M).toArray(P,i*3)}return P};
const spawn=(o,m,M,vx,vy,vz,ex={})=>{if(!m||!G||of(o))return null;if(L.length>=MAX){const old=L.find(r=>r.o!==A.pl)||L[0];old.drop(old);free(old)}
  const P=seat(m,M,new Float32Array(39)),r={o,m,P,V:new Float32Array(39),len:[],min:[],ph:0,t:0,T:0,g:o.y||0,cx:M.elements[12],cz:M.elements[14],rate:1,lie:4,cy:0,v:2.2,lk:1,drop(){},done(){},home:null,...ex,q:mesh(m)};
  for(const [i,j] of LINK)r.len.push(hyp(hyp(P[i*3]-P[j*3],P[i*3+1]-P[j*3+1]),P[i*3+2]-P[j*3+2]));const dJ=(i,j)=>P0(m.J,i,j),mdl={[WL]:EL,[WR]:ER,[FL]:KL,[FR]:KR};for(const [i,j,k,d] of MIN)r.min.push(k?i==HD?k*dJ(i,j):k*(dJ(i,mdl[j])+dJ(mdl[j],j)):d);
  /* başı irəli aşan fırlanma + kiçik təsadüfi yayınma */const sp=hyp(vx,vz),y0=P[1],rx=(Math.random()-.35)*2.2,ry=(Math.random()-.5)*3.4;for(let i=0;i<NP;i++){const k=clamp((P[i*3+1]-y0)*.3,-.2,.24),dx=P[i*3]-P[0],dz=P[i*3+2]-P[2];r.V[i*3]=vx*(1+k)+dz*ry+(Math.random()-.5)*1.4;r.V[i*3+1]=vy+rx*(dx*vz-dz*vx)/(sp||1)+(Math.random()-.5)*1.4;r.V[i*3+2]=vz*(1+k)-dx*ry+(Math.random()-.5)*1.4}
  /* qorunma refleksi: dizlər yığılır, əllər başı qoruyur. Məsafələr yumşaq çəkilir, hərəkət miqdarı dəyişmir */const e=r.len,arm=e[8]+e[10],leg=e[12]+e[14],tr=dJ(HL,SL),q=Math.random();r.tk=[[SL,KL,(tr+e[12])*(.5+q*.16)],[SR,KR,(tr+e[13])*(.66-q*.16)],[HL,FL,leg*(.66+q*.16)],[HR,FR,leg*(.82-q*.16)],[SL,WL,arm*.66],[SR,WR,arm*.6],[WL,HD,arm*.62],[WR,HD,arm*.55],[EL,ER,e[1]*1.25]];r.tl=dJ(HL,SL);
  L.push(r);r.q.o.visible=true;skin(m,P,r.q);return r};
const tuck=(r,k)=>{const P=r.P;for(const [i,j,l] of r.tk){const p=i*3,q=j*3,x=P[p]-P[q],y=P[p+1]-P[q+1],z=P[p+2]-P[q+2],d=Math.sqrt(x*x+y*y+z*z)||1e-4,e=clamp((d-l)/d*k,-.02,.02)/(MASS[i]+MASS[j]),wi=e*MASS[j],wj=e*MASS[i];P[p]-=x*wi;P[p+1]-=y*wi;P[p+2]-=z*wi;P[q]+=x*wj;P[q+1]+=y*wj;P[q+2]+=z*wj}};
const fix=(r,n)=>{const P=r.P;for(let it=0;it<n;it++){for(let k=0;k<LINK.length+MIN.length;k++){const mn=k>=LINK.length,[i,j]=mn?MIN[k-LINK.length]:LINK[k],l=mn?r.min[k-LINK.length]:r.len[k],p=i*3,q=j*3;let x=P[p]-P[q],y=P[p+1]-P[q+1],z=P[p+2]-P[q+2];const d=Math.sqrt(x*x+y*y+z*z)||1e-4;if(mn&&d>=l)continue;const e=(d-l)/d/(MASS[i]+MASS[j]),wi=e*MASS[j],wj=e*MASS[i];P[p]-=x*wi;P[p+1]-=y*wi;P[p+2]-=z*wi;P[q]+=x*wj;P[q+1]+=y*wj;P[q+2]+=z*wj}
  /* diz irəli qatlanır */for(const [h,k,f] of[[HL,KL,FL],[HR,KR,FR]]){g3(P,HL,a);g3(P,HR,b);u.subVectors(a,b);g3(P,SL,a).add(g3(P,SR,b)).multiplyScalar(.5);w.set((P[0]+P[3])/2,(P[1]+P[4])/2,(P[2]+P[5])/2);a.sub(w);c.crossVectors(u,a).normalize();const dx=P[k*3]-(P[h*3]+P[f*3])/2,dy=P[k*3+1]-(P[h*3+1]+P[f*3+1])/2,dz=P[k*3+2]-(P[h*3+2]+P[f*3+2])/2,s=dx*c.x+dy*c.y+dz*c.z;if(s<.02){const g=(.02-s)*.4;P[k*3]+=c.x*g;P[k*3+1]+=c.y*g;P[k*3+2]+=c.z*g;P[f*3]-=c.x*g*.7;P[f*3+1]-=c.y*g*.7;P[f*3+2]-=c.z*g*.7}}}};
/* nöqtəni maşının/divarın içindən ən yaxın üzə çıxarır */
const box=(B,i,P,R,V,g0)=>{const X=P[i],Z=P[i+2];const dx=P[i]-B.x,dz=P[i+2]-B.z,f=Math.sin(B.h),g=Math.cos(B.h),s=dx*g-dz*f,l=dx*f+dz*g,es=B.hw+R-Math.abs(s),el=B.hl+R-Math.abs(l);if(es<=0||el<=0)return;/* maşının üstü: kapot, baqaj və dam; bədən onların üstündən diyirlənir */if(g0!==undefined){const up=g0+(B.nm?.7:Math.abs(l+B.hl*.12)<B.hl*.5?1.42:.92)+R-P[i+1];if(up<=0)return;if(up<Math.min(es,el)+.12){P[i+1]+=Math.min(up,.06);if(V[i+1]<0)V[i+1]*=-.12;const k=.955;V[i]=(B.vx||0)+(V[i]-(B.vx||0))*k;V[i+2]=(B.vz||0)+(V[i+2]-(B.vz||0))*k;return}}if(es<el){const k=es*(s<0?-1:1);P[i]+=g*k;P[i+2]-=f*k}else{const k=el*(l<0?-1:1);P[i]+=f*k;P[i+2]+=g*k}/* zərbə: səthə doğru sürət sönür, maşın öz sürətini verir */let nx=P[i]-X,nz=P[i+2]-Z;const n=hyp(nx,nz)||1;nx/=n;nz/=n;const vx=V[i]-(B.vx||0),vz=V[i+2]-(B.vz||0),vn=vx*nx+vz*nz;if(vn<0){V[i]-=nx*vn*1.12+vx*.06;V[i+2]-=nz*vn*1.12+vz*.06}};
const old=new Float32Array(39),phys=(r,dt)=>{const P=r.P,V=r.V;old.set(P);for(let i=0;i<NP;i++){V[i*3+1]-=9.81*dt;for(let j=0;j<3;j++)P[i*3+j]+=V[i*3+j]*dt}
  tuck(r,.05*clamp(((r.sp??9)-1.2)/2.5,0,1)*clamp(2.6-r.t,0,1));fix(r,5);for(let i=0;i<NP;i++)for(let j=0;j<3;j++)V[i*3+j]=(P[i*3+j]-old[i*3+j])/dt;const cars=A.cars(P[0],P[2],r.o),sol=A.solids(P[0],P[2]);
  for(let i=0;i<NP;i++){const k=i*3,R=RAD[i];for(const c_ of cars)if(c_.big){if(P[k+1]-r.g<2.9)box(c_,k,P,R*.7,V)}else box(c_,k,P,R*.8,V,c_.y||0);for(const o of sol){if(o.b)box(o.b,k,P,R,V);else{const dx=P[k]-o.x,dz=P[k+2]-o.z,d=hyp(dx,dz),e=o.r+R-d;if(e>0&&d>1e-3){P[k]+=dx/d*e;P[k+2]+=dz/d*e;const vn=(V[k]*dx+V[k+2]*dz)/d;if(vn<0){V[k]-=dx/d*vn*1.15;V[k+2]-=dz/d*vn*1.15}}}}
    
    /* yer: sürtünmə bədəni tədricən dayandırır */if(P[k+1]<r.g+R){P[k+1]=r.g+R;if(V[k+1]<0)V[k+1]*=V[k+1]<-2.5?-.22:0;const s=hyp(V[k],V[k+2]),f=i<=HD?8.6:7,q=s>0?Math.max(0,s-f*dt*(A.wet()?.75:1))/s:0;V[k]*=q;V[k+2]*=q;if(s<.35){V[k]*=.8;V[k+2]*=.8}}}
  /* oynaqların sürtünməsi: sürətlər bir-birinə yaxınlaşır, titrəmə olmur */let sx=0,sy=0,sz=0,M=0;for(let i=0;i<NP;i++){sx+=V[i*3]*MASS[i];sy+=V[i*3+1]*MASS[i];sz+=V[i*3+2]*MASS[i];M+=MASS[i]}sx/=M;sy/=M;sz/=M;const e=1-Math.exp(-1.6*dt);let mx=0;for(let i=0;i<NP;i++){const k=i*3;V[k]+=(sx-V[k])*e;V[k+1]+=(sy-V[k+1])*e*.4;V[k+2]+=(sz-V[k+2])*e;/* bədən real insandan sürətli fırlanmır */{const x=V[k]-sx,y=V[k+1]-sy,z=V[k+2]-sz,q=Math.sqrt(x*x+y*y+z*z);if(q>5){const w_=5/q;V[k]=sx+x*w_;V[k+1]=sy+y*w_;V[k+2]=sz+z*w_}}for(let j=0;j<3;j++)V[k+j]=clamp(V[k+j],-45,45);mx=Math.max(mx,Math.abs(V[k])+Math.abs(V[k+1])+Math.abs(V[k+2]))}r.sp=hyp(sx,sz);r.mx=mx};
/* ---------- QALXMA, QAÇIŞ, QALDIRMA, MİNMƏ ---------- */
const P0=(J,i,j)=>hyp(hyp(J[i*3]-J[j*3],J[i*3+1]-J[j*3+1]),J[i*3+2]-J[j*3+2]);
const ease=t=>t*t*(3-2*t),e01=(t,p,q)=>ease(clamp((t-p)/(q-p),0,1)),mid=r=>[(r.P[0]+r.P[3])/2,(r.P[2]+r.P[5])/2];
const TG=new Float32Array(39),U=new Float32Array(36),U2=new Float32Array(36);
/* bədən ölçüləri (modelin öz uzunluqları) */
const dim=r=>{if(r.D)return r.D;const e=r.len,J=r.m.J,c_=(i,j,k)=>(J[i*3+k]+J[j*3+k])/2,d=[0,1,2].map(k=>c_(SL,SR,k)-c_(HL,HR,k));return r.D={hw:e[0]/2,sw:e[1]/2,tr:hyp(hyp(d[0],d[1]),d[2]),hd:hyp(J[13]-c_(SL,SR,1),J[14]-c_(SL,SR,2)),ua:(e[8]+e[9])/2,la:(e[10]+e[11])/2,th:(e[12]+e[13])/2,sh:(e[14]+e[15])/2,leg:(e[12]+e[13]+e[14]+e[15])/2}};
/* yazıdan kadr (kəsr ola bilər); lp = dövrə */
const HC=[0,0,0],smp=(g,f,lp,O)=>{const i=Math.floor(f),t=f-i,a_=lp?i%g.n:Math.min(i,g.n-1),b_=lp?(i+1)%g.n:Math.min(i+1,g.n-1);for(let k=0;k<36;k++)O[k]=(g.u[a_*36+k]*(1-t)+g.u[b_*36+k]*t)/127;for(let k=0;k<3;k++)HC[k]=(g.h[a_*3+k]*(1-t)+g.h[b_*3+k]*t)/4000;return O};
/* istiqamətlərdən 13 nöqtə: x,z = omba mərkəzi, h = istiqamət, cl = ən alçaq nöqtənin yerdən hündürlüyü */
const UL=[[SL,EL,4,'ua'],[EL,WL,5,'la'],[SR,ER,6,'ua'],[ER,WR,7,'la'],[HL,KL,8,'th'],[KL,FL,9,'sh'],[HR,KR,10,'th'],[KR,FR,11,'sh']];
const build=(r,O,x,y,z,h,cl)=>{const d=dim(r),s=Math.sin(h),g=Math.cos(h),add=(p,q,k,l)=>{const X=O[k*3],Y=O[k*3+1],Z=O[k*3+2],m=l/(Math.sqrt(X*X+Y*Y+Z*Z)||1);TG[q*3]=TG[p*3]+(X*g+Z*s)*m;TG[q*3+1]=TG[p*3+1]+Y*m;TG[q*3+2]=TG[p*3+2]+(Z*g-X*s)*m};
  /* HD müvəqqəti mərkəz kimi işlənir */TG[HD*3]=x;TG[HD*3+1]=0;TG[HD*3+2]=z;add(HD,HL,0,d.hw);add(HD,HR,0,-d.hw);add(HD,HD,1,d.tr);add(HD,SL,2,d.sw);add(HD,SR,2,-d.sw);add(HD,HD,3,d.hd);for(const [p,q,k,n] of UL)add(p,q,k,d[n]);
  let lo=9;for(let i=0;i<NP;i++)lo=Math.min(lo,TG[i*3+1]-RAD[i]);for(let i=0;i<NP;i++)TG[i*3+1]+=y+cl-lo;return TG};
/* sakit dayanma */const ST0=[1,0,0, 0,1,.05, 1,0,0, 0,1,.1, .13,-1,-.06, .02,-1,.3, -.13,-1,-.06, -.02,-1,.3, .07,-1,.09, .03,-1,-.08, -.07,-1,.05, -.03,-1,-.1];
/* yeriş, yüngül qaçış və qaçış eyni fazada qarışdırılır: addım uzunluğu sürətə uyğundur, ayaq sürüşmür */
const GT=[['yeri',1.25],['yort',2.9],['qac',4.2]];
const gait=(r,x,y,z,h,v)=>{const l=dim(r).leg;let i=v>GT[1][1]?1:0;const A_=G[GT[i][0]],B_=G[GT[i+1][0]],t=clamp((v-GT[i][1])/(GT[i+1][1]-GT[i][1]),0,1),k=clamp(v/1.1,0,1);r.dst=(A_.d+(B_.d-A_.d)*t)*l*(.55+.45*k)*(1-.14*clamp((v-1.3)/1.4,0,1));
  smp(A_,r.cy*A_.n,1,U);const c0=HC[1];smp(B_,r.cy*B_.n,1,U2);const cl=(c0+(HC[1]-c0)*t)*l*k;for(let j=0;j<36;j++)U[j]=(U[j]*(1-t)+U2[j]*t)*k+ST0[j]*(1-k);if(r.t<.4&&r.DF)turn(r,U,ease(r.t/.4));return build(r,U,x,y,z,h,cl)};
/* iki sümüklü əza: A kökü, W hədəf, po dirsək/diz istiqaməti */
const ik=(A_,W,l1,l2,po,mi,en)=>{let x=W[0]-A_[0],y=W[1]-A_[1],z=W[2]-A_[2];const D_=Math.sqrt(x*x+y*y+z*z)||1e-4,d=clamp(D_,Math.abs(l1-l2)+.12,(l1+l2)*.995);x/=D_;y/=D_;z/=D_;const k=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-k*k)),q=po[0]*x+po[1]*y+po[2]*z;let a_=po[0]-x*q,b_=po[1]-y*q,c_=po[2]-z*q;const n=Math.sqrt(a_*a_+b_*b_+c_*c_)||1;a_/=n;b_/=n;c_/=n;
  TG[mi*3]=A_[0]+x*k+a_*h;TG[mi*3+1]=A_[1]+y*k+b_*h;TG[mi*3+2]=A_[2]+z*k+c_*h;TG[en*3]=A_[0]+x*d;TG[en*3+1]=A_[1]+y*d;TG[en*3+2]=A_[2]+z*d};
/* əl və ayaq hədəflərinə görə poza (dünya koordinatı): H = omba mərkəzi, h = istiqamət, ln = qabağa əyilmə */
const reach=(r,H,h,ln,wl,wr,fl,fr)=>{const d=dim(r),s=Math.sin(h),g=Math.cos(h),pt=(i,q,Y,Z)=>{TG[i*3]=H[0]+q*g+Z*s;TG[i*3+1]=H[1]+Y;TG[i*3+2]=H[2]-q*s+Z*g;return[TG[i*3],TG[i*3+1],TG[i*3+2]]},w_=(q,Y,Z)=>[q*g+Z*s,Y,Z*g-q*s],Y=d.tr*Math.cos(ln),Z=d.tr*Math.sin(ln),hl=pt(HL,d.hw,0,0),hr=pt(HR,-d.hw,0,0),sl=pt(SL,d.sw,Y,Z),sr=pt(SR,-d.sw,Y,Z);pt(HD,0,Y+d.hd*Math.cos(ln*.7),Z+d.hd*Math.sin(ln*.7));
  ik(sl,wl,d.ua,d.la,w_(.7,-.8,-.5),EL,WL);ik(sr,wr,d.ua,d.la,w_(-.7,-.8,-.5),ER,WR);ik(hl,fl,d.th,d.sh,w_(.28,.15,1),KL,FL);ik(hr,fr,d.th,d.sh,w_(-.28,.15,1),KR,FR);return TG};
/* fazanın əvvəlində köhnə pozadan yumşaq keçid; köhnə poza bədənlə birgə irəliləyir */
const keep=r=>{r.F=r.P.slice();r.Fx=r.x;r.Fz=r.z},blend=(r,S,T_)=>{const t=T_>0?ease(Math.min(1,r.t/T_)):1;if(t>=1||!r.F){r.P.set(S);return}const X=r.x-r.Fx,Z=r.z-r.Fz;for(let i=0;i<39;i+=3){const a_=r.F[i]+X,c_=r.F[i+2]+Z;r.P[i]=a_+(S[i]-a_)*t;r.P[i+1]=r.F[i+1]+(S[i+1]-r.F[i+1])*t;r.P[i+2]=c_+(S[i+2]-c_)*t}fix(r,3);for(let i=0;i<NP;i++)r.P[i*3+1]=Math.max(r.P[i*3+1],r.g+RAD[i]*.8)};
/* böyük fərqli pozalar arasında keçid: mövqelər yox, istiqamətlər fırladılır, ona görə əzalar qısalmır və sıçramır */
const PR=[[HR,HL],[-1,-2],[SR,SL],[-2,HD],[SL,EL],[EL,WL],[SR,ER],[ER,WR],[HL,KL],[KL,FL],[HR,KR],[KR,FR]],ps=(P,i,v)=>i==-1?g3(P,HL,v).add(g3(P,HR,c)).multiplyScalar(.5):i==-2?g3(P,SL,v).add(g3(P,SR,c)).multiplyScalar(.5):g3(P,i,v);
const dirs=(P,h)=>{const O=new Float32Array(36),s=Math.sin(h),g=Math.cos(h);PR.forEach(([p,q],k)=>{ps(P,q,a);ps(P,p,b);a.sub(b).normalize();O[k*3]=a.x*g-a.z*s;O[k*3+1]=a.y;O[k*3+2]=a.x*s+a.z*g});return O};
/* hər kadrda qalan bucağın payı qədər: hədəf hərəkət etsə də istiqamət qəfil çevrilmir */const turn=(r,O,K_)=>{const k=clamp((K_-r.dk)/(1-r.dk||1),0,1);r.dk=K_;for(let i=0;i<36;i+=3){a.set(r.DF[i],r.DF[i+1],r.DF[i+2]);b.set(O[i],O[i+1],O[i+2]).normalize();let w_=Math.acos(clamp(a.dot(b),-1,1));if(w_<1e-3||k>=1)continue;/* 180 dərəcəyə yaxın: aralıq istiqamət sabit seçilir */if(w_>3){c.set(-a.z,.3,a.x);b.addScaledVector(c,.25).normalize();w_=Math.acos(clamp(a.dot(b),-1,1))}const S=Math.sin(w_),p=Math.sin((1-k)*w_)/S,q=Math.sin(k*w_)/S;O[i]=a.x*p+b.x*q;O[i+1]=a.y*p+b.y*q;O[i+2]=a.z*p+b.z*q}r.DF.set(O);return O};
/* qayıdış yolu: düz xətti kəsən maşın və ya divarın küncündən dolanır */
const cut=(B,m,x,z,X,Z)=>{const f=Math.sin(B.h),g=Math.cos(B.h),L_=(x,z)=>{const dx=x-B.x,dz=z-B.z;return[dx*g-dz*f,dx*f+dz*g]},p=L_(x,z),q=L_(X,Z),w_=B.hw+m,l_=B.hl+m;let t0=0,t1=1;for(const [k,e] of[[0,w_],[1,l_]]){const d=q[k]-p[k];if(Math.abs(d)<1e-6){if(Math.abs(p[k])>=e)return null;continue}let a_=(-e-p[k])/d,b_=(e-p[k])/d;if(a_>b_)[a_,b_]=[b_,a_];t0=Math.max(t0,a_);t1=Math.min(t1,b_);if(t0>=t1)return null}
  return{t:t0,p,q,w:w_,l:l_,W:(a_,b_)=>[B.x+a_*g+b_*f,B.z-a_*f+b_*g]}};
const way=(r,X,Z,own)=>{const bs=[];for(const c_ of A.cars(r.x,r.z,own))bs.push(c_);for(const o of A.solids(r.x,r.z))if(o.b)bs.push(o.b);let best=null;for(const B of bs){const k=cut(B,.36,r.x,r.z,X,Z);if(k&&(!best||k.t<best.t)&&!(Math.abs(k.q[0])<k.w&&Math.abs(k.q[1])<k.l)){best=k;best.B=B}}
  if(!best)return[X,Z];const {p,q,W}=best,w_=best.w+.16,l_=best.l+.16;let bd=1e9,o=[X,Z];for(const a_ of[-w_,w_])for(const b_ of[-l_,l_]){const h1=cut(best.B,.3,r.x,r.z,...W(a_,b_)),h2=cut(best.B,.3,...W(a_,b_),X,Z),d1=hyp(p[0]-a_,p[1]-b_);let d=d1+hyp(q[0]-a_,q[1]-b_)+(h1?50:0)+(h2?3:0);for(const B of bs)if(B!==best.B&&cut(B,.3,r.x,r.z,...W(a_,b_)))d+=8;if(d1<.3)d+=20;if(d<bd){bd=d;o=W(a_,b_)}}return o};
const out=(r,own,mx)=>{const X0=r.x,Z0=r.z;const V_=[0,0,0],Q=[r.x,0,r.z];for(const c_ of A.cars(r.x,r.z,own))box(c_,0,Q,.3,V_);for(const o of A.solids(r.x,r.z)){if(o.b)box(o.b,0,Q,.3,V_);else{const dx=Q[0]-o.x,dz=Q[2]-o.z,d=hyp(dx,dz),e=o.r+.3-d;if(e>0&&d>1e-3){/* dirəyin yanından sürüşür */Q[0]+=dx/d*e-dz/d*e*.6;Q[2]+=dz/d*e+dx/d*e*.6}}}const ex=Q[0]-X0,ez=Q[2]-Z0,q=hyp(ex,ez),k=q>mx?mx/q:1;r.x+=ex*k;r.z+=ez*k};
const M0=new T.Matrix4,tv=V(),wp=(M,x,y,z)=>{tv.set(x,y,z).applyMatrix4(M);return[tv.x,tv.y,tv.z]},lr=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t),SP=new Float32Array(39);
/* yanında durulan nöqtə: s = tərəf (1 sol), q = ondan məsafə, l = qabağa */const side=(h,s,q,l)=>[h.x+Math.cos(h.h)*s*q+Math.sin(h.h)*l,h.z-Math.sin(h.h)*s*q+Math.cos(h.h)*l];

/* hansı tərəfdən qaldırsın: yıxıldığı tərəfdə maşın və ya divar varsa, o biri tərəfə keçir */
const dst=(r,s)=>{const h=r.home();return s==(h.f>0?-1:1)?r.m.S[WL*3+1]+.3:.5},pick=r=>{const h=r.home(),s0=h.f>0?-1:1,occ=s=>{const [X,Z]=side(h,s,dst(r,s),.12),f=B=>{const g=Math.cos(B.h),n=Math.sin(B.h),x=X-B.x,z=Z-B.z;return Math.abs(x*g-z*n)<B.hw+.22&&Math.abs(x*n+z*g)<B.hl+.22};return A.cars(X,Z,r.o).some(f)||A.solids(X,Z).some(o=>o.b?f(o.b):hyp(o.x-X,o.z-Z)<o.r+.2)};r.sd=occ(s0)&&!occ(-s0)?-s0:s0};
const step=dt=>{for(const r of[...L]){r.T+=dt;r.t+=dt;const [x,z]=mid(r);r.cx=x;r.cz=z;if(!r.alive()||!r.o.on&&r.o!==A.pl||r.o!==A.pl&&hyp(x-A.pl.x,z-A.pl.z)>260){r.drop(r);free(r);continue}const me=r.o===A.pl;
    if(r.ph==0){r.g=A.surf(x,z,r.g);let slp=r.zz>.6;if(!slp){/* sahildən və körpünün kənarından o yana düşmür */if(r.ld===undefined)r.ld=A.land(r.o.x,r.o.z);if((r.ld&&!A.land(x,z)||r.g<(r.o.y||0)-1.3)&&!(r.bk>r.T)){const dx=r.o.x-x,dz=r.o.z-z,d=hyp(dx,dz)||1;for(let i=0;i<39;i+=3){r.V[i]=r.V[i]*-.1+dx/d*1.8;r.V[i+2]=r.V[i+2]*-.1+dz/d*1.8}r.bk=r.T+.15}const n=Math.max(1,Math.ceil(dt*120-.01));for(let i=0;i<n;i++)phys(r,dt/n);r.zz=r.mx<.5?(r.zz||0)+dt:0}else for(const c_ of A.cars(x,z,r.o))if(Math.abs(c_.vx||0)+Math.abs(c_.vz||0)>1&&hyp(c_.x-x,c_.z-z)<c_.hl+1.6){r.zz=0;break}
      /* maşının üstündə qalıbsa, yanına sürüşüb düşür */let lo=9;for(let i=1;i<39;i+=3)lo=Math.min(lo,r.P[i]-r.g);if(lo>.3&&r.mx<2.5&&r.t>.6&&r.t<r.lie+4){let B=null,bd=9;for(const c_ of A.cars(x,z,null)){const d=hyp(c_.x-x,c_.z-z)-c_.hl;if(d<bd){bd=d;B=c_}}if(B){const g=Math.cos(B.h),f=Math.sin(B.h),q=(x-B.x)*g-(z-B.z)*f<0?-1:1;for(let i=0;i<39;i+=3){r.V[i]=(B.vx||0)+g*q*2.6;r.V[i+2]=(B.vz||0)-f*q*2.6}r.zz=0}}
      if(r.t>r.lie&&(lo<.3||r.t>r.lie+4)&&(r.zz>(me?.1:.6)||r.t>r.lie+2.4)){/* üzü yuxarı, yoxsa aşağı uzanıb: uyğun qalxma seçilir */const P=r.P;g3(P,SL,a).sub(g3(P,SR,b));g3(P,SL,u).add(g3(P,SR,b)).multiplyScalar(.5);g3(P,HL,w).add(g3(P,HR,b)).multiplyScalar(.5);b.subVectors(u,w);c.crossVectors(a,b);r.gc=c.y>0?'arxa':'uz';r.h=Math.atan2(b.x,b.z);r.x=x;r.z=z;r.x0=x;r.z0=z;r.ph=1;r.t=0;r.yo=Math.max(0,lo-.1);r.dk=0;r.DF=dirs(P,r.h)}}
    else if(r.ph==1){/* yazılmış real qalxma */const g=G[r.gc],l=dim(r).leg,f=Math.max(0,r.t-.12)*g.f*r.rate;smp(g,f,0,U);const X=HC[0]*l,Z=HC[2]*l,s=Math.sin(r.h),q=Math.cos(r.h);r.x=r.x0+X*q+Z*s;r.z=r.z0-X*s+Z*q;{const x1=r.x,z1=r.z;out(r,r.o,1.6*dt);r.x0+=r.x-x1;r.z0+=r.z-z1}r.g=A.surf(r.x,r.z,r.g);if(r.t<.65)turn(r,U,ease(r.t/.65));r.P.set(build(r,U,r.x,r.g+r.yo*(1-e01(r.t,0,.4)),r.z,r.h,HC[1]*l));
      if(f>=g.n-1){r.ph=2;r.t=0;r.h+=g.e;r.vl=0;r.cy=0;r.nd=1e9;r.nt=0;r.dk=0;r.DF=dirs(r.P,r.h);pick(r)}}
    else if(r.ph==2){const h=r.home(),D_=dst(r,r.sd),[X,Z]=side(h,r.sd,D_,.12),fc=h.h-r.sd*Math.PI/2,d=hyp(X-r.x,Z-r.z);
      const [wx,wz]=r.thr?[X,Z]:way(r,X,Z,r.o),da=A.angd(r.h,Math.atan2(wx-r.x,wz-r.z)),mv=d>.15;let want=Math.min(me?5:3.3,Math.sqrt(2*3.4*d)+.3);if(d<3)want=Math.min(want,.9+d*1.2);/* əvvəl dönür, sonra sürətlənir */if(d>1)want*=clamp(1.25-Math.abs(da)/1.9,.12,1);r.vl+=clamp(want-r.vl,-9*dt,(me?6:3)*dt);
      if(mv){const v=Math.min(r.vl,d/dt);r.h+=clamp(da,-1,1)*(1-Math.exp(-(d<1?12:7)*dt));const sx=Math.sin(r.h),sz=Math.cos(r.h),k=d<1?1:0,ux=(X-r.x)/d,uz=(Z-r.z)/d;r.x+=(sx*(1-k)+ux*k)*v*dt;r.z+=(sz*(1-k)+uz*k)*v*dt;if(!r.thr)out(r,r.o,6*dt)}else{r.vl=Math.max(0,r.vl-8*dt)}
      if(d<.9)r.h+=A.angd(r.h,fc)*(1-Math.exp(-9*dt));r.g=A.surf(r.x,r.z,r.g);const S=gait(r,r.x,r.g,r.z,r.h,r.vl);r.cy=(r.cy+r.vl*dt/r.dst)%1;r.P.set(S);/* yol bağlıdırsa: yaxındadırsa qaldırmağa başlayır, uzaqdadırsa maneəni nəzərə almır */if(d<r.nd-.08){r.nd=d;r.nt=0}else if((r.nt+=dt)>2)r.thr=1;
      if(d<2.2&&r.nt>.6&&!r.pk){r.pk=1;const o=r.sd;pick(r);if(r.sd!=o){r.nd=1e9;r.nt=0;continue}}
      if(d<2.2&&r.nt>.6||!mv&&Math.abs(A.angd(r.h,fc))<.9||r.t>(me?12:22)){r.ph=3;r.w0=Math.min(.7,Math.max(0,d-.15)*.3);r.t=-r.w0;r.ax=r.x;r.az=r.z;r.ah=r.h;r.FL=[r.P[FL*3],r.P[FL*3+1],r.P[FL*3+2]];r.FR=[r.P[FR*3],r.P[FR*3+1],r.P[FR*3+2]];keep(r)}}
    else if(r.ph==3){/* sükanın yaxın dəstəyindən və oturacaqdan tutub qaldırır */const h=r.home(),s=r.sd,t=clamp(r.t/(me?.9:1.1),0,1),S=r.m.S,up=e01(t,.32,.95);r.lk=1-up;const M=r.mat(M0),mt=IDS[r.m.id][0]=='m',gi=s>0?WL:WR,gr=wp(M,S[gi*3],S[gi*3+1],S[gi*3+2]),se=mt?wp(M,s*.15,S[1]-.14,S[2]-.12):wp(M,s*.03,.62,.43);
      const dn=e01(t,0,.3)*(1-e01(t,.36,.95)),q=dst(r,s)*(1-up)+.52*up,[X,Z]=side(h,s,q,.12*(1-up)),k=e01(r.t,-r.w0,.24);r.x=r.ax+(X-r.ax)*k;r.z=r.az+(Z-r.az)*k;r.g=A.surf(r.x,r.z,r.g);for(const p of[gr,se])p[1]=Math.max(p[1],r.g+.09);r.h=r.ah+A.angd(r.ah,h.h-s*Math.PI/2)*k;
      const D_=dim(r),sn=Math.sin(r.h),cs=Math.cos(r.h),st=(q_,l_)=>[r.x+cs*q_+sn*l_,r.g+.07,r.z-sn*q_+cs*l_],stp=(F,to,p,q_)=>{const w_=e01(t,p,q_),o=lr(F,to,w_);o[1]=r.g+.07+Math.sin(w_*Math.PI)*.09;return o};
      const S_=reach(r,[r.x-sn*.3*dn,r.g+D_.leg*(.99-.5*dn)+.05,r.z-cs*.3*dn],r.h,.2+.85*dn,s>0?gr:se,s>0?se:gr,stp(r.FL,st(.17,.16),.3,.62),stp(r.FR,st(-.17,-.1),.55,.9));r.t+=r.w0;blend(r,S_,.3+r.w0);r.t-=r.w0;
      if(t>=1){r.lk=0;r.lift(r);r.ph=4;r.t=0;r.ah=r.h;r.FL=[TG[FL*3],TG[FL*3+1],TG[FL*3+2]];r.FR=[TG[FR*3],TG[FR*3+1],TG[FR*3+2]];r.sh=1;keep(r)}}
    else{/* bir ayağını arxadan aşırıb minir */const t=Math.min(1,r.t/(me?.85:1)),s=r.sd,M=r.mat(M0),S=r.m.S,mt=IDS[r.m.id][0]=='m',h=r.home();seat(r.m,M,SP);const pt=i=>[SP[i*3],SP[i*3+1],SP[i*3+2]],hs=lr(pt(HL),pt(HR),.5),[X,Z]=side(h,s,.52,0),D_=dim(r),k=e01(t,.25,.85),k2=e01(t,0,.45),gy=A.surf(X,Z,r.g);r.g=gy;
      const H=lr([X+Math.sin(h.h)*S[2]*k2,gy+D_.leg*.99+.05,Z+Math.cos(h.h)*S[2]*k2],hs,k);H[1]+=Math.sin(k*Math.PI)*.06;r.x=H[0];r.z=H[2];r.h=r.ah+A.angd(r.ah,h.h)*k2;
      /* minən ayaq: yerdən, oturacağın arxasından o biri tərəfə */const inn=s>0?FR:FL,ot=s>0?FL:FR,F0=s>0?r.FR:r.FL,O0=s>0?r.FL:r.FR,top=wp(M,mt?s*.05:0,mt?S[1]+.2:.42,mt?S[2]-.62:-.35),en=pt(inn),q=clamp((t-.12)/.68,0,1),kk=ease(q);const fi=[0,1,2].map(i=>F0[i]*(1-kk)*(1-kk)+2*(top[i]*2-.5*(F0[i]+en[i]))*kk*(1-kk)+en[i]*kk*kk),fo=lr(O0,pt(ot),e01(t,.72,1));
      const g1=pt(WL),g2=pt(WR),a_=e01(t,0,.3);const L0=[r.F[WL*3],r.F[WL*3+1],r.F[WL*3+2]],R0=[r.F[WR*3],r.F[WR*3+1],r.F[WR*3+2]],J=r.m.S,sl=Math.atan2((J[8]+J[11]-J[2]-J[5])/2,(J[7]+J[10]-J[1]-J[4])/2);
      const S_=reach(r,H,r.h,.2+(sl-.2)*k+.3*Math.sin(k*Math.PI),lr(L0,g1,a_),lr(R0,g2,a_),s>0?fo:fi,s>0?fi:fo),e=e01(t,.8,1);for(let i=0;i<39;i++)S_[i]+=(SP[i]-S_[i])*e;if(r.t<.2)blend(r,S_,.2);else{r.P.set(S_);if(e>.02&&e<.98)fix(r,2)}if(t>=1){r.done(r);free(r);continue}}
    }
  for(let i=warmQ.length-1;i>=0;i--){const w_=warmQ[i];if(--w_[1]<0){w_[0].o.visible=false;w_[0].u=0;warmQ.splice(i,1)}}};
/* çəkiliş ayrıdır: təkrar baxışda yalnız bu çağırılır */
const draw=()=>{for(const r of L)if(r.zz>.6&&r.ph==0&&r.still)continue;else{skin(r.m,r.P,r.q);r.still=r.zz>.6}};
const clear=()=>{for(const r of[...L]){r.drop(r);free(r)}};

/* ---------- TƏKRAR BAXIŞ: [sahib+1, model, 39 koordinat] × 5 ---------- */
const SZ=41,rec=(B,o,own)=>{for(let i=0;i<MAX;i++,o+=SZ){const r=L[i];if(!r){B[o]=0;continue}B[o]=own(r.o)+1;B[o+1]=r.m.id;B.set(r.P,o+2)}};
const play=(B,o,who)=>{const keep=new Set;for(let i=0;i<MAX;i++,o+=SZ){if(B[o]<.5)continue;const w_=who(Math.round(B[o])-1),m=MD[IDS[Math.round(B[o+1])]];if(!w_||!m)continue;let r=L.find(r=>r.o===w_&&r.m===m&&!keep.has(r));if(!r){r={o:w_,m,P:new Float32Array(39),q:mesh(m),rp:1};L.push(r)}for(let j=0;j<39;j++)r.P[j]=B[o+2+j];r.still=false;r.q.o.visible=true;keep.add(r)}for(const r of[...L])if(!keep.has(r)){r.q.o.visible=false;if(r.rp)free(r);else hide.add(r)}},hide=new Set;
/* baxış bitəndə canlı vəziyyəti qaytar */const hold=()=>L.map(r=>({r,P:r.P.slice()})),back=s=>{for(const r of[...L])if(r.rp)free(r);L.length=0;hide.clear();for(const {r,P} of s){r.P.set(P);r.still=false;if(!r.q)r.q=mesh(r.m);r.q.u=1;r.q.o.visible=true;L.push(r)}draw()};
load();
return{L,of,spawn,step,draw,clear,moto,man,busy,forget,seat,rec,play,hold,back,SZ:SZ*MAX,get rdy(){return !!D&&!!G}}};
