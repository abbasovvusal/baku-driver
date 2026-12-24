/* QƏZA: skuter və motosikl sürücüsü zərbədən sonra nəqliyyat vasitəsindən ayrılır, oynaqlı bədən kimi yıxılıb sürüklənir,
   sonra qalxıb qayıdır. Bədən 13 nöqtədir (Verlet), dərisi CPU-da 11 hissəyə bağlanır; eyni anda ən çox 5 nəfər. */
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
const load=()=>fetch('moto/dus.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const n=j.n,q=b64(j.p,Uint16Array),nr=b64(j.nr,Int8Array),P=new Float32Array(n*3),N=new Float32Array(n*3);for(let i=0;i<n*3;i++){P[i]=j.mn[i%3]+q[i]/65535*(j.mx[i%3]-j.mn[i%3]);N[i]=nr[i]/127}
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
const spawn=(o,m,M,vx,vy,vz,ex={})=>{if(!m||of(o))return null;if(L.length>=MAX){const old=L.find(r=>r.o!==A.pl)||L[0];old.drop(old);free(old)}
  const P=seat(m,M,new Float32Array(39)),r={o,m,P,V:new Float32Array(39),len:[],min:[],ph:0,t:0,T:0,g:o.y||0,cx:M.elements[12],cz:M.elements[14],up:1,lie:4,cy:0,v:2.2,drop(){},done(){},home:null,...ex,q:mesh(m)};
  for(const [i,j] of LINK)r.len.push(hyp(hyp(P[i*3]-P[j*3],P[i*3+1]-P[j*3+1]),P[i*3+2]-P[j*3+2]));const dJ=(i,j)=>P0(m.J,i,j),mdl={[WL]:EL,[WR]:ER,[FL]:KL,[FR]:KR};for(const [i,j,k,d] of MIN)r.min.push(k?i==HD?k*dJ(i,j):k*(dJ(i,mdl[j])+dJ(mdl[j],j)):d);
  /* başı irəli aşan fırlanma + kiçik təsadüfi yayınma */const sp=hyp(vx,vz),y0=P[1],rx=(Math.random()-.5)*2.4,ry=(Math.random()-.5)*3;for(let i=0;i<NP;i++){const k=clamp((P[i*3+1]-y0)*.55,-.35,.4),dx=P[i*3]-P[0],dz=P[i*3+2]-P[2];r.V[i*3]=vx*(1+k)+dz*ry+(Math.random()-.5)*1.4;r.V[i*3+1]=vy+rx*(dx*vz-dz*vx)/(sp||1)+(Math.random()-.5)*1.4;r.V[i*3+2]=vz*(1+k)-dx*ry+(Math.random()-.5)*1.4}
  L.push(r);r.q.o.visible=true;skin(m,P,r.q);return r};
const fix=(r,n)=>{const P=r.P;for(let it=0;it<n;it++){for(let k=0;k<LINK.length+MIN.length;k++){const mn=k>=LINK.length,[i,j]=mn?MIN[k-LINK.length]:LINK[k],l=mn?r.min[k-LINK.length]:r.len[k],p=i*3,q=j*3;let x=P[p]-P[q],y=P[p+1]-P[q+1],z=P[p+2]-P[q+2];const d=Math.sqrt(x*x+y*y+z*z)||1e-4;if(mn&&d>=l)continue;const e=(d-l)/d/(MASS[i]+MASS[j]),wi=e*MASS[j],wj=e*MASS[i];P[p]-=x*wi;P[p+1]-=y*wi;P[p+2]-=z*wi;P[q]+=x*wj;P[q+1]+=y*wj;P[q+2]+=z*wj}
  /* diz irəli qatlanır */for(const [h,k,f] of[[HL,KL,FL],[HR,KR,FR]]){g3(P,HL,a);g3(P,HR,b);u.subVectors(a,b);g3(P,SL,a).add(g3(P,SR,b)).multiplyScalar(.5);w.set((P[0]+P[3])/2,(P[1]+P[4])/2,(P[2]+P[5])/2);a.sub(w);c.crossVectors(u,a).normalize();const dx=P[k*3]-(P[h*3]+P[f*3])/2,dy=P[k*3+1]-(P[h*3+1]+P[f*3+1])/2,dz=P[k*3+2]-(P[h*3+2]+P[f*3+2])/2,s=dx*c.x+dy*c.y+dz*c.z;if(s<.02){const g=(.02-s)*.4;P[k*3]+=c.x*g;P[k*3+1]+=c.y*g;P[k*3+2]+=c.z*g;P[f*3]-=c.x*g*.7;P[f*3+1]-=c.y*g*.7;P[f*3+2]-=c.z*g*.7}}}};
/* nöqtəni maşının/divarın içindən ən yaxın üzə çıxarır */
const box=(B,i,P,R,V)=>{const X=P[i],Z=P[i+2];const dx=P[i]-B.x,dz=P[i+2]-B.z,f=Math.sin(B.h),g=Math.cos(B.h),s=dx*g-dz*f,l=dx*f+dz*g,es=B.hw+R-Math.abs(s),el=B.hl+R-Math.abs(l);if(es<=0||el<=0)return;if(es<el){const k=es*(s<0?-1:1);P[i]+=g*k;P[i+2]-=f*k}else{const k=el*(l<0?-1:1);P[i]+=f*k;P[i+2]+=g*k}/* zərbə: səthə doğru sürət sönür, maşın öz sürətini verir */let nx=P[i]-X,nz=P[i+2]-Z;const n=hyp(nx,nz)||1;nx/=n;nz/=n;const vx=V[i]-(B.vx||0),vz=V[i+2]-(B.vz||0),vn=vx*nx+vz*nz;if(vn<0){V[i]-=nx*vn*1.12+vx*.06;V[i+2]-=nz*vn*1.12+vz*.06}};
const old=new Float32Array(39),phys=(r,dt)=>{const P=r.P,V=r.V;old.set(P);for(let i=0;i<NP;i++){V[i*3+1]-=9.81*dt;for(let j=0;j<3;j++)P[i*3+j]+=V[i*3+j]*dt}
  fix(r,5);for(let i=0;i<NP;i++)for(let j=0;j<3;j++)V[i*3+j]=(P[i*3+j]-old[i*3+j])/dt;const cars=A.cars(P[0],P[2],r.o),sol=A.solids(P[0],P[2]);
  for(let i=0;i<NP;i++){const k=i*3,R=RAD[i];for(const c_ of cars)if(P[k+1]-r.g<(c_.big?2.9:c_.nm?.8:1.3))box(c_,k,P,R*.7,V);for(const o of sol){if(o.b)box(o.b,k,P,R,V);else{const dx=P[k]-o.x,dz=P[k+2]-o.z,d=hyp(dx,dz),e=o.r+R-d;if(e>0&&d>1e-3){P[k]+=dx/d*e;P[k+2]+=dz/d*e;const vn=(V[k]*dx+V[k+2]*dz)/d;if(vn<0){V[k]-=dx/d*vn*1.15;V[k+2]-=dz/d*vn*1.15}}}}
    
    /* yer: sürtünmə bədəni tədricən dayandırır */if(P[k+1]<r.g+R){P[k+1]=r.g+R;if(V[k+1]<0)V[k+1]*=V[k+1]<-2.5?-.22:0;const s=hyp(V[k],V[k+2]),f=i<=HD?8.6:7,q=s>0?Math.max(0,s-f*dt*(A.wet()?.75:1))/s:0;V[k]*=q;V[k+2]*=q;if(s<.35){V[k]*=.8;V[k+2]*=.8}}}
  /* oynaqların sürtünməsi: sürətlər bir-birinə yaxınlaşır, titrəmə olmur */let sx=0,sy=0,sz=0,M=0;for(let i=0;i<NP;i++){sx+=V[i*3]*MASS[i];sy+=V[i*3+1]*MASS[i];sz+=V[i*3+2]*MASS[i];M+=MASS[i]}sx/=M;sy/=M;sz/=M;const e=1-Math.exp(-1.6*dt);let mx=0;for(let i=0;i<NP;i++){const k=i*3;V[k]+=(sx-V[k])*e;V[k+1]+=(sy-V[k+1])*e*.4;V[k+2]+=(sz-V[k+2])*e;for(let j=0;j<3;j++)V[k+j]=clamp(V[k+j],-45,45);mx=Math.max(mx,Math.abs(V[k])+Math.abs(V[k+1])+Math.abs(V[k+2]))}r.sp=hyp(sx,sz);r.mx=mx};
/* ayaq üstə: dayanma / yeriş / qaçış pozası (x,z,h), öz ətraf uzunluqları ilə */
const TG=new Float32Array(39),stand=(r,x,y,z,h,ph,k)=>{const s=Math.sin(h),g=Math.cos(h),e=r.len,th=(e[12]+e[13])/2,sh=(e[14]+e[15])/2,ua=(e[8]+e[9])/2,la=(e[10]+e[11])/2,tr=P0(r.m.J,HL,SL)*.985,hw=e[0]/2,sw=e[1]/2,hy=th+sh+.07-.05*k,ln=.05+.2*k,put=(i,X,Y,Z)=>{TG[i*3]=x+X*g+Z*s;TG[i*3+1]=y+Y;TG[i*3+2]=z-X*s+Z*g};
  const bob=Math.abs(Math.sin(ph))*.04*k,sy=hy+bob+tr*Math.cos(ln),sz=tr*Math.sin(ln);for(const q of[1,-1]){const L_=q>0,a0=Math.sin(ph+(L_?0:Math.PI)),A0=a0*.62*k+.08*k,kn=.06+k*Math.max(0,Math.cos(ph+(L_?0:Math.PI)))*1.05+k*.12,X=q*hw;put(L_?HL:HR,X,hy+bob,0);const ky=hy+bob-th*Math.cos(A0),kz=th*Math.sin(A0);put(L_?KL:KR,X,ky,kz);put(L_?FL:FR,X,ky-sh*Math.cos(A0-kn),kz+sh*Math.sin(A0-kn));
    const B0=-a0*.55*k+.05,eb=.15+(k>.7?1.05:.4)*k,S=q*sw;put(L_?SL:SR,S,sy,sz);const ey=sy-ua*Math.cos(B0),ez=sz+ua*Math.sin(B0);put(L_?EL:ER,S+q*.05,ey,ez);put(L_?WL:WR,S+q*.05,ey-la*Math.cos(B0+eb),ez+la*Math.sin(B0+eb))}
  /* baş sürüş pozasındakı kimi düz irəli baxır */const J=r.m.J;put(HD,0,sy+J[13]-(J[7]+J[10])/2,sz+J[14]-(J[8]+J[11])/2);return TG};
const P0=(J,i,j)=>hyp(hyp(J[i*3]-J[j*3],J[i*3+1]-J[j*3+1]),J[i*3+2]-J[j*3+2]);
const ease=t=>t*t*(3-2*t),mix=(r,F,T_,t)=>{for(let i=0;i<39;i++)r.P[i]=F[i]+(T_[i]-F[i])*t;if(t>.02&&t<.98)fix(r,3)};
const mid=r=>[(r.P[0]+r.P[3])/2,(r.P[2]+r.P[5])/2];
const M0=new T.Matrix4,ST=new Float32Array(39);
const step=dt=>{for(const r of[...L]){r.T+=dt;r.t+=dt;const [x,z]=mid(r);r.cx=x;r.cz=z;if(!r.alive()||!r.o.on&&r.o!==A.pl||r.o!==A.pl&&hyp(x-A.pl.x,z-A.pl.z)>260){r.drop(r);free(r);continue}
    if(r.ph==0){r.g=A.surf(x,z,r.g);let slp=r.zz>.6;if(!slp){const n=Math.max(1,Math.ceil(dt*120-.01));for(let i=0;i<n;i++)phys(r,dt/n);r.zz=r.mx<.5?(r.zz||0)+dt:0}else for(const c_ of A.cars(x,z,r.o))if(Math.abs(c_.vx||0)+Math.abs(c_.vz||0)>1&&hyp(c_.x-x,c_.z-z)<c_.hl+1.6){r.zz=0;break}
      if(r.t>r.lie&&(r.zz>0||r.t>r.lie+1.6)){r.ph=1;r.t=0;r.F=r.P.slice();const h=r.home();r.x=x;r.z=z;r.h=Math.atan2(h.x-x,h.z-z);if(hyp(h.x-x,h.z-z)<.7)r.h=h.h}}
    else if(r.ph==1){r.g=A.surf(r.x,r.z,r.g);const t=Math.min(1,r.t/r.up);/* əvvəl çömbəlir, sonra dikəlir */const S=stand(r,r.x,r.g,r.z,r.h,0,0);if(t<.5){const q=ease(t*2);for(let i=0;i<39;i+=3){ST[i]=S[i];ST[i+2]=S[i+2];ST[i+1]=r.g+Math.max(.07,(S[i+1]-r.g)*(i/3>=KL?1:.55)-(i/3==KL||i/3==KR?.05:0))}ST[KL*3]+=Math.sin(r.h)*.32;ST[KL*3+2]+=Math.cos(r.h)*.32;ST[KR*3]+=Math.sin(r.h)*.12;ST[KR*3+2]+=Math.cos(r.h)*.12;ST[KR*3+1]=r.g+.1;mix(r,r.F,ST,q)}else{if(!r.F2)r.F2=r.P.slice();mix(r,r.F2,S,ease(t*2-1))}
      if(t>=1){r.ph=2;r.t=0;r.F2=null}}
    else if(r.ph==2){const h=r.home(),dx=h.x-r.x,dz=h.z-r.z,d=hyp(dx,dz),v=r.o===A.pl?clamp(d/.9,3.4,8):r.v,go=d>.75;if(go){const s=Math.min(d-.6,v*dt);r.x+=dx/d*s;r.z+=dz/d*s;r.h+=A.angd(r.h,Math.atan2(dx,dz))*(1-Math.exp(-10*dt));r.cy+=v*dt*(v>3?2.9:3.9)}r.g=A.surf(r.x,r.z,r.g);const S=stand(r,r.x,r.g,r.z,r.h,r.cy,Math.min(1,r.t*4)*(v>3?.95:.55));r.P.set(S);if(!go||r.t>(r.o===A.pl?3.6:14)){r.ph=3;r.t=0;r.F=r.P.slice();r.lift(r)}}
    else{const t=Math.min(1,r.t/.55);seat(r.m,r.mat(M0),ST);mix(r,r.F,ST,ease(t));if(t>=1){r.done(r);free(r);continue}}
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
return{L,of,spawn,step,draw,clear,moto,man,busy,forget,seat,rec,play,hold,back,SZ:SZ*MAX,get rdy(){return !!D}}};
