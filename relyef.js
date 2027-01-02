/* RELYEF: bütün xəritənin real yamacları (hündürlüklər: osm/yamac.js). İki qat: bütün xəritə 32-lik torla, Bayıl, Badamdar və Yasamal 16-lıq torla.
   Oyunun məntiqi (fizika, toqquşma, trafik, naviqasiya) düz müstəvidə qalır; hündürlük yalnız çəkiliş zamanı əlavə olunur:
   hər verteks altındakı yerin hündürlüyü qədər qalxır, kamera və işıqlar da eyni qayda ilə. three.min.js-dən dərhal sonra yüklənməlidir. */
window.YM=(()=>{const T=window.THREE,M=window.YMC,off={h:()=>0,hw:()=>0,sl:()=>0,on:false,cut:g=>g,tile:g=>g,inB:()=>false,push(){},pop(){},set(){},hook(){},occ:()=>null,base:()=>0};if(!M||!T||typeof WebGL2RenderingContext=='undefined')return off;
/* osm/yamac.js yarı ölçüdədir (1 vahid = 2 m): yerlər, xanalar və hündürlüklər 1:1 ölçüyə keçirilir */for(const g of[M.q,M.f]){g.x*=2;g.z*=2;g.c*=2}M.s/=2;
/* yığılmış tor: hər xana sol, yuxarı və sol-yuxarı qonşusuna görə fərqlə yazılıb (0: sıfırların sayı, 255: iki baytlıq fərq) */
const dec=m=>{const b=atob(m.h),n=m.nx,N=n*m.nz,o=new Float32Array(N),v=new Int32Array(N);for(let i=0,k=0;k<N;){let c=b.charCodeAt(i++),r=1,d=c-128;if(!c){r=b.charCodeAt(i)<<8|b.charCodeAt(i+1);i+=2;d=0}else if(c==255){d=(b.charCodeAt(i)<<8|b.charCodeAt(i+1))-32768;i+=2}while(r--){const a=k%n,l=a?v[k-1]:0,u=k>=n?v[k-n]:0;v[k]=d+l+u-(a&&k>=n?v[k-n-1]:0);o[k]=v[k]/M.s;k++}}m.h=null;return o};
/* tor kubik B-splaynla iki dəfə sıxlaşdırılır ki, yamacda sınıq xətlər olmasın. Yaddaş üçün hündürlük 1/150 vahidlik tam ədəddir */
const HS=150,mk=m=>{const S=dec(m),D=m.c/2,NX=(m.nx-1)*2+1,NZ=(m.nz-1)*2+1,A=new Uint16Array(NX*NZ),t=new Float32Array(NX*m.nz),e=(a,b,c)=>(a+4*b+c)/6,o=(a,b,c,d)=>(a+23*b+23*c+d)/48;
  for(let j=0;j<m.nz;j++){const r=j*m.nx,n1=m.nx-1,f=i=>S[r+(i<0?0:i>n1?n1:i)];for(let i=0;i<NX;i++){const k=i>>1;t[j*NX+i]=i%2?o(f(k-1),f(k),f(k+1),f(k+2)):e(f(k-1),f(k),f(k+1))}}
  const n1=m.nz-1,R=j=>(j<0?0:j>n1?n1:j)*NX;for(let j=0;j<NZ;j++){const k=j>>1,a=R(k-1),b=R(k),c=R(k+1),d=R(k+2),r=j*NX;for(let i=0;i<NX;i++){const v=j%2?o(t[a+i],t[b+i],t[c+i],t[d+i]):e(t[a+i],t[b+i],t[c+i]);A[r+i]=v<.02?0:Math.round(v*HS)}}
  const X1=m.x+(NX-1)*D,Z1=m.z+(NZ-1)*D;return{A,D,NX,NZ,x:m.x,z:m.z,X1,Z1,h(x,z){const u=(x-m.x)/D,v=(z-m.z)/D,i=u|0,j=v|0,f=u-i,g=v-j,k=j*NX+i;return((A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+NX]*(1-f)+A[k+NX+1]*f)*g)/HS}}};
const Qa=mk(M.q),Fi=mk(M.f),P=new Float32Array([0,0,1,1]),inF=(x,z)=>x>=Fi.x&&z>=Fi.z&&x<Fi.X1&&z<Fi.Z1,inQ=(x,z)=>x>=Qa.x&&z>=Qa.z&&x<Qa.X1&&z<Qa.Z1;
/* dəqiq torun kənarı qaba torla üst-üstə düşsün */{const{A,NX,NZ,D}=Fi;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)if(!i||!j||i==NX-1||j==NZ-1)A[j*NX+i]=Math.round(Qa.h(Fi.x+i*D,Fi.z+j*D)*HS)}
const X0=Qa.x,Z0=Qa.z,X1=Qa.X1,Z1=Qa.Z1,NX0=Qa.x+(Qa.NX-Fi.NZ-1)*Qa.D,NZ1=Qa.z+Fi.NX*Qa.D,h=(x,z)=>inF(x,z)?Fi.h(x,z):inQ(x,z)&&!(x>=NX0&&z<NZ1)?Qa.h(x,z):0;
/* dünya koordinatı: yarış rejimində şəhər miqyaslanır */const hw=(x,z)=>P[3]<.5?0:h((x-P[0])/P[2]+P[0],(z-P[1])/P[2]+P[1])*P[2];
/* istiqamət üzrə meyil */const sl=(x,z,a)=>{const s=Math.sin(a)*1.5,c=Math.cos(a)*1.5;return(h(x+s,z+c)-h(x-s,z-c))/3};
/* tekstura: qaba tor, şimal-şərq küncündə (orada dəniz var) isə dəqiq tor yan çevrilmiş halda yerləşir. R tam, G kəsr hissə: yarım dəqiqlikli ədəddə hündürlük itmir, videokart özü hamarlayır və bir oxunuş bəs edir */
const TX0=Qa.NX-Fi.NZ;
const tx=new T.DataTexture(null,Qa.NX,Qa.NZ,T.RGFormat,T.HalfFloatType);tx.internalFormat='RG16F';tx.unpackAlignment=4;tx.minFilter=tx.magFilter=T.LinearFilter;/* uniformlar klonlananda tekstura köçürülməsin, hamı eyni obyektə baxsın */tx.isTexture=false;
const n=v=>{const s=String(v);return/[.e]/.test(s)?s:s+'.'};
const FN=`
uniform highp sampler2D yT;uniform highp vec4 yP;
highp vec2 yUV(highp vec2 w){if(yP.w<.5)return vec2(-1.);highp vec2 p=(w-yP.xy)/yP.z+yP.xy,q=(p-vec2(${n(Fi.x)},${n(Fi.z)}))/${n(Fi.D)};
if(q.x>=0.&&q.y>=0.&&q.x<${n(Fi.NX-1)}&&q.y<${n(Fi.NZ-1)})q=q.yx+vec2(${n(TX0)},0.);else{q=(p-vec2(${n(Qa.x)},${n(Qa.z)}))/${n(Qa.D)};if(q.x<0.||q.y<0.||q.x>=${n(Qa.NX-1)}||q.y>=${n(Qa.NZ-1)}||q.x>=${n(TX0-1)}&&q.y<${n(Fi.NX)})return vec2(-1.);}
return (q+.5)/vec2(${n(Qa.NX)},${n(Qa.NZ)});}
highp float yS(highp vec2 u){if(u.x<0.)return 0.;highp vec2 t=textureLod(yT,u,0.).rg;return t.x+t.y;}
highp float yH(highp vec2 w){return yS(yUV(w))*yP.z;}
/* meyil: 3 vahidlik fərqlər */highp vec2 yD(highp vec2 w){highp vec2 a=yUV(w);if(a.x<0.)return vec2(0.);highp float h=yS(a),k=3.*yP.z;return vec2(yS(yUV(w+vec2(k,0.)))-h,yS(yUV(w+vec2(0.,k)))-h)/3.;}
`,K=T.ShaderChunk;
const setU=u=>{u.yT={value:tx};u.yP={value:P}};
let hooked=false;const hook=ren=>{if(hooked)return;if(!ren.capabilities.isWebGL2){P[3]=0;return}hooked=true;
  /* yalnız relyef sahəsinin yanında kamera və kəsmə dəyişir */const r0=ren.render;ren.render=function(s,c){const p=c.isPerspectiveCamera&&s.userData.yRel&&push(c);try{return r0.call(this,s,c)}finally{if(p)pop(c)}}};
/* shader hissələri: bütün hazır materiallar bunları işlədir */{K.logdepthbuf_pars_vertex+='\n#define YREL\n'+FN;
/* three.js sprite, nöqtə və xətt materiallarına viewMatrix göndərmir (sıfır qalır), yuxarı istiqamət modelin matrisindən tapılır */
K.logdepthbuf_pars_vertex+=`
#if defined(YINV)&&__VERSION__>=300
#define YUP (mat3(modelViewMatrix)*(inverse(mat3(modelMatrix))*vec3(0.,1.,0.)))
#else
#define YUP viewMatrix[1].xyz
#endif
`;for(const c of['SpriteMaterial','PointsMaterial','LineBasicMaterial'])T[c].prototype.defines={YINV:1};

K.project_vertex=K.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;','highp vec4 yW=modelMatrix*mvPosition;\nmvPosition = modelViewMatrix * mvPosition;\nmvPosition.xyz+=YUP*yH(yW.xz);');
K.worldpos_vertex=K.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;','worldPosition = modelMatrix * worldPosition;\n\tworldPosition.y+=yH(worldPosition.xz);');
K.defaultnormal_vertex=K.defaultnormal_vertex.replace('transformedNormal = normalMatrix * transformedNormal;',`transformedNormal = normalMatrix * transformedNormal;
/* divarların normalı yamacdan asılı deyil: yalnız üzü yuxarı olanlar hesablanır */{highp float yA=dot(transformedNormal,viewMatrix[1].xyz);if(yA>.6){highp vec4 yQ=vec4(position,1.);
#ifdef USE_INSTANCING
yQ=instanceMatrix*yQ;
#endif
highp vec2 yN=yD((modelMatrix*yQ).xz);transformedNormal-=yA*(yN.x*viewMatrix[0].xyz+yN.y*viewMatrix[2].xyz);}}`);
for(const k in T.ShaderLib){const s=T.ShaderLib[k];if(k=='sprite')s.vertexShader=s.vertexShader.replace(/vec4 mvPosition = modelViewMatrix \* vec4\( 0.0, 0.0, 0.0, 1.0 \);/,m=>m+'\nmvPosition.xyz+=YUP*yH(modelMatrix[3].xz);');if(/logdepthbuf_pars_vertex/.test(s.vertexShader))setU(s.uniforms)}}
/* oyunun öz ShaderMaterial-ları: "modelViewMatrix*…vec4(p,1.)" və "viewMatrix*vec4(p,1.)" ifadələri relyefli variantla əvəz olunur */
const wrap=(s,key,fn)=>{let o='',i=0;for(;;){const k=s.indexOf(key,i);if(k<0)return o+s.slice(i);let q=k+key.length;const inst=s.startsWith('instanceMatrix*',q)?15:0,a=q;q+=inst;if(/\w/.test(s[k-1]||'')||!s.startsWith('vec4(',q)){o+=s.slice(i,k+key.length);i=k+key.length;continue}let d=0,e=q+4;do{if(s[e]=='(')d++;if(s[e]==')')d--;e++}while(d);const arg=s.slice(a,e);if(!/,1\.\)$/.test(arg)){o+=s.slice(i,e);i=e;continue}o+=s.slice(i,k)+fn+'('+arg+')';i=e}};
T.Material.prototype.onBeforeCompile=function(s){if(!this.isShaderMaterial||this.userData.yOff||/\bYREL\b|logdepthbuf_pars_vertex|main\(\)\{v=uv;gl_Position=vec4/.test(s.vertexShader))return;let v=wrap(wrap(s.vertexShader,'modelViewMatrix*','yMV'),'viewMatrix*','yV');if(v===s.vertexShader)return;v=v.replace(/\bcameraPosition\b/g,'yE()');
  s.vertexShader=FN+'highp vec4 yMV(highp vec4 p){highp vec4 m=modelViewMatrix*p;m.xyz+=viewMatrix[1].xyz*yH((modelMatrix*p).xz);return m;}\nhighp vec4 yV(highp vec4 p){p.y+=yH(p.xz);return viewMatrix*p;}\nhighp vec3 yE(){return cameraPosition-vec3(0.,yH(cameraPosition.xz),0.);}\n'+v;setU(s.uniforms)};
/* kamera: öz altındakı yer qədər qalxır, baxış istiqaməti yamac boyunca əyilir */
const v0=new T.Vector3,v1=new T.Vector3,up=new T.Vector3(0,1,0),m4=new T.Matrix4,q0=new T.Quaternion,q1=new T.Quaternion,st=[];
const push=c=>{const p=c.position,a=hw(p.x,p.z);v0.set(0,0,-1).applyQuaternion(c.quaternion);const l=Math.hypot(v0.x,v0.z),d=9,b=l>.05?hw(p.x+v0.x/l*d,p.z+v0.z/l*d):a;if(!a&&!b)return false;const g=(b-a)/d;
  st.push({c,y:p.y,q:c.quaternion.clone()});if(l>.05&&Math.abs(g)>1e-4){v1.copy(v0);v1.y+=g*l;v1.normalize();q0.setFromUnitVectors(v0,v1);c.quaternion.premultiply(q0)}p.y+=a;c.updateMatrixWorld(true);return true};
const pop=c=>{const s=st.pop();if(!s)return;c.position.y=s.y;c.quaternion.copy(s.q);c.updateMatrixWorld(true)};
/* kəsmə yoxlaması: sfera altındakı yerin ən alçaq və ən hündür nöqtəsi arasında yerlə birgə qalxır. 128-lik xanalarda min/maks, böyük sferalar üçün 1024-lük */
const E=128,BX=Math.ceil((X1-X0)/E),BZ=Math.ceil((Z1-Z0)/E),lo=new Float32Array(BX*BZ).fill(1e9),hi=new Float32Array(BX*BZ),/* xananın əyriliyi: 1/sqrt(ikinci törəmə); düz yerdə sonsuz */cv=new Float32Array(BX*BZ).fill(1e9);
for(const g of[Qa,Fi]){const{A,NX,NZ,D}=g,B=E/D,oi=(g.x-X0)/E,oj=(g.z-Z0)/E;for(let j=0;j<NZ;j++){const j1=Math.min(BZ-1,oj+(j/B|0)),j0=j%B||!j?j1:j1-1;for(let i=0;i<NX;i++){const k=j*NX+i,v=A[k]/HS,i1=Math.min(BX-1,oi+(i/B|0)),i0=i%B||!i?i1:i1-1;for(let c=j0;c<=j1;c++)for(let a=i0;a<=i1;a++){const o=c*BX+a;if(v<lo[o])lo[o]=v;if(v>hi[o])hi[o]=v}
  if(!v||!i||!j||i==NX-1||j==NZ-1)continue;const c=A[k];let e=Math.max(Math.abs(A[k-1]+A[k+1]-2*c),Math.abs(A[k-NX]+A[k+NX]-2*c),Math.abs(A[k+NX+1]+A[k-NX-1]-A[k+NX-1]-A[k-NX+1])/4)/(D*D*HS);/* yuvarlaqlaşdırma küyü əyrilik sayılmır */e-=D>16?4e-5:1e-4;const q=e>1e-9?1/Math.sqrt(e):1e9;for(let c=j0;c<=j1;c++)for(let a=i0;a<=i1;a++){const o=c*BX+a;if(q<cv[o])cv[o]=q}}}}
/* artıq hesab bitib: boş künc dəqiq torla doldurulur (aşağıda h() oranı oxumur) */for(let j=0;j<Fi.NZ;j++)for(let i=0;i<Fi.NX;i++)Qa.A[i*Qa.NX+TX0+j]=Fi.A[j*Fi.NX+i];
{const a=Qa.A,d=new Uint16Array(a.length*2),hf=T.DataUtils.toHalfFloat,R=Uint16Array.from({length:438},(_,i)=>hf(i)),G=Uint16Array.from({length:HS},(_,i)=>hf(i/HS));for(let i=0;i<a.length;i++){const v=a[i],q=v/HS|0;d[i*2]=R[q];d[i*2+1]=G[v-q*HS]}tx.image.data=d;tx.needsUpdate=true}
const E2=E*8,CX=Math.ceil(BX/8),CZ=Math.ceil(BZ/8),lo2=new Float32Array(CX*CZ).fill(1e9),hi2=new Float32Array(CX*CZ);for(let j=0;j<BZ;j++)for(let i=0;i<BX;i++){const o=(j>>3)*CX+(i>>3),k=j*BX+i;if(lo[k]<lo2[o])lo2[o]=lo[k];if(hi[k]>hi2[o])hi2[o]=hi[k]}
const sp=new T.Sphere,iS=T.Frustum.prototype.intersectsSphere;T.Frustum.prototype.intersectsSphere=function(s){const k=P[2],x=(s.center.x-P[0])/k+P[0],z=(s.center.z-P[1])/k+P[1],r=s.radius/k;if(P[3]<.5||x+r<X0||z+r<Z0||x-r>X1||z-r>Z1)return iS.call(this,s);
  const big=r>400,e=big?E2:E,W=big?CX:BX,V=big?CZ:BZ,L=big?lo2:lo,U=big?hi2:hi,i0=Math.max(0,Math.floor((x-r-X0)/e)),i1=Math.min(W-1,Math.floor((x+r-X0)/e)),j0=Math.max(0,Math.floor((z-r-Z0)/e)),j1=Math.min(V-1,Math.floor((z+r-Z0)/e));let a=1e9,b=0;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const o=j*W+i;if(L[o]<a)a=L[o];if(U[o]>b)b=U[o]}if(x-r<X0||z-r<Z0||x+r>X1||z+r>Z1)a=0;
  if(a>b)a=b;if(!b)return iS.call(this,s);sp.center.copy(s.center);sp.center.y+=(a+b)/2*k;sp.radius=s.radius+(b-a)/2*k;return iS.call(this,sp)};
/* yer örtüyü və yollar: relyef sahəsində tərəfi yerin əyriliyindən eps-dən çox aralanan üçbucaqlar yarıya bölünür (ortaq tərəflər eyni yerdən bölünür, deşik qalmır) */
const inB=(x0,z0,x1,z1)=>x1>X0&&z1>Z0&&x0<X1&&z0<Z1;
const cut=(g,eps=.07)=>{const p0=g.attributes.position;if(!p0||g.userData.yCut)return g;let any=false;{const a=p0.array;for(let i=0;i<a.length&&!any;i+=3)any=a[i]>X0&&a[i]<X1&&a[i+2]>Z0&&a[i+2]<Z1;if(!any){g.computeBoundingBox();const q=g.boundingBox;any=inB(q.min.x,q.min.z,q.max.x,q.max.z)}}if(!any)return g;
  if(g.index)g=g.toNonIndexed();const ks=Object.keys(g.attributes),sz=ks.map(k=>g.attributes[k].itemSize),src=ks.map(k=>g.attributes[k].array),W=sz.reduce((a,b)=>a+b,0),pi=ks.indexOf('position');let po=0;for(let i=0;i<pi;i++)po+=sz[i];const N=g.attributes.position.count,out=[];let ch=false;
  const rd=v=>{const r=new Array(W);let o=0;for(let k=0;k<ks.length;k++)for(let j=0;j<sz[k];j++)r[o++]=src[k][v*sz[k]+j];return r},mid=(a,b)=>{const r=new Array(W);for(let i=0;i<W;i++)r[i]=(a[i]+b[i])/2;return r},
    /* tərəfin bölünmə ehtiyacı: uzunluğu yolundakı xanaların həddindən böyükdürsə uzunluq, yoxsa 0 */need=(a,b)=>{const x=a[po],z=a[po+2],dx=b[po]-x,dz=b[po+2]-z,l=Math.hypot(dx,dz);if(l<6)return 0;const n=Math.ceil(l/80),q=Math.sqrt(eps*8);let w=l>300;for(let i=0;i<=n&&!w;i++){const u=Math.floor((x+dx*i/n-X0)/E),v=Math.floor((z+dz*i/n-Z0)/E);if(u>=0&&v>=0&&u<BX&&v<BZ&&l>cv[v*BX+u]*q)w=1}if(!w)return 0;/* xananın ən əyri yeri tərəfin altında olmaya bilər: fərq birbaşa ölçülür */const m=Math.min(64,Math.max(2,Math.ceil(l/10))),a0=h(x,z),a1=h(b[po],b[po+2]);for(let i=1;i<m;i++)if(Math.abs(h(x+dx*i/m,z+dz*i/m)-a0-(a1-a0)*i/m)>eps)return l;return 0};
  for(let t=0;t<N;t+=3){const s=[[rd(t),rd(t+1),rd(t+2)]];while(s.length){const q=s.pop(),[a,b,c]=q,x0=Math.min(a[po],b[po],c[po]),x1=Math.max(a[po],b[po],c[po]),z0=Math.min(a[po+2],b[po+2],c[po+2]),z1=Math.max(a[po+2],b[po+2],c[po+2]),inr=inB(x0,z0,x1,z1),ab=inr?need(a,b):0,bc=inr?need(b,c):0,ca=inr?need(c,a):0,m=Math.max(ab,bc,ca);
    if(!m){out.push(a,b,c);continue}/* sıfır enli üçbucaq atılır: bölünsə bölgü bitmir, qalsa təpənin üstündə şaquli pərdə kimi asılıb arxasındakı binaları gizlədir */if(Math.abs((b[po]-a[po])*(c[po+2]-a[po+2])-(b[po+2]-a[po+2])*(c[po]-a[po]))<.06*m)continue;ch=true;if(m==ab){const k=mid(a,b);s.push([a,k,c],[k,b,c])}else if(m==bc){const k=mid(b,c);s.push([a,b,k],[a,k,c])}else{const k=mid(c,a);s.push([a,b,k],[k,b,c])}}}
  if(!ch)return g;const r=new T.BufferGeometry;let o=0;ks.forEach((k,i)=>{const Q=src[i].constructor,a=new Q(out.length*sz[i]);for(let v=0;v<out.length;v++)for(let j=0;j<sz[i];j++)a[v*sz[i]+j]=out[v][o+j];o+=sz[i];r.setAttribute(k,new T.BufferAttribute(a,sz[i],g.attributes[k].normalized))});r.userData.yCut=1;return r};
/* bütün xəritənin yeri: nazik uzun üçbucaqlar c-lik xanalara bölünür, tam örtülü xana isə iki üçbucaqla (yan xana ilə 1 vahid üst-üstə) əvəz olunur. Əks halda yamacda milyonlarla bölgü alınır */
const tile=(g,c=1024)=>{const p=g.attributes.position.array,ix=g.index?g.index.array:null,N=ix?ix.length:p.length/3,C=new Map,out=[],clip=(P,a,v,s)=>{const r=[];for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],da=(A[a]-v)*s,db=(B[a]-v)*s;if(da>=0)r.push(A);if(da>=0!=db>=0){const t=da/(da-db),q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];q[a]=v;r.push(q)}}return r},ar=P=>{let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2};
  for(let t=0;t<N;t+=3){const V=[0,1,2].map(i=>{const k=(ix?ix[t+i]:t+i)*3;return[p[k],p[k+2]]}),x=V.map(q=>q[0]),z=V.map(q=>q[1]);for(let i=Math.floor(Math.min(...x)/c);i*c<Math.max(...x);i++){const S=clip(clip(V,0,i*c,1),0,(i+1)*c,-1);if(S.length<3)continue;for(let j=Math.floor(Math.min(...S.map(q=>q[1]))/c);j*c<Math.max(...z);j++){const Q=clip(clip(S,1,j*c,1),1,(j+1)*c,-1);if(Q.length<3)continue;const a=Math.abs(ar(Q));if(a<1e-3)continue;const k=i*4096+j;let e=C.get(k);if(!e)C.set(k,e={i,j,a:0,l:[]});e.a+=a;e.l.push(Q)}}}
  const tr=(a,b,d)=>{const s=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);if(s>0)[b,d]=[d,b];out.push(a[0],0,a[1],b[0],0,b[1],d[0],0,d[1])};
  for(const e of C.values())if(e.a>c*c-.5){const a=e.i*c-1,b=e.j*c-1,d=a+c+2,f=b+c+2;tr([a,b],[d,b],[a,f]);tr([d,b],[d,f],[a,f])}else for(const Q of e.l)for(let i=2;i<Q.length;i++)tr(Q[0],Q[i-1],Q[i]);
  const r=new T.BufferGeometry;r.setAttribute('position',new T.Float32BufferAttribute(out,3));r.setAttribute('normal',new T.Float32BufferAttribute(out.map((_,i)=>i%3==1?1:0),3));return r};
/* yer səthi dərinliyə yazılmır (qat-qat rənglənir), ona görə təpənin arxasını gizlədən görünməz səth: yerdən bir az aşağıda. Hamar yerdə xanalar 128-lik, əyri yerdə 16-lığa qədər kiçilir.
   skip(x,z): tunel xəndəkləri, ne: xəndəklərin nöqtələri (yalnız onların yanında yoxlanır) */
const occ=(skip,ne=[])=>{const G=new T.Group,Q=20,m=new T.MeshBasicMaterial({colorWrite:false,side:2}),nr=new Set;for(const p of ne){const a=Math.floor((p.x-X0)/E),b=Math.floor((p.z-Z0)/E);for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)nr.add((b+j)*BX+a+i)}
 for(let J=0;J<BZ;J+=Q)for(let I=0;I<BX;I+=Q){const p=[],id=new Map,ix=[],v=(x,z)=>{const k=Math.round((x-X0)/4)*65536+Math.round((z-Z0)/4);let o=id.get(k);if(o===undefined){id.set(k,o=p.length/3);p.push(x,-.5,z)}return o};
  const cell=(x,z,s,sk)=>{const A=h(x,z),B=h(x+s,z),C=h(x,z+s),D=h(x+s,z+s);let split=sk&&s>16;if(!split){const mn=inF(x+s/2,z+s/2)?16:32;if(s>mn){const t=s/Math.min(4,s/mn),n=s/t;for(let j=0;j<=n&&!split;j++)for(let i=0;i<=n;i++){const f=i/n,g=j/n;/* üçbucaqlar B-C diaqonalı ilə bölünür */const l=f+g<=1?A+(B-A)*f+(C-A)*g:D+(C-D)*(1-f)+(B-D)*(1-g);if(l-h(x+i*t,z+j*t)>.3){split=true;break}}}}
    if(split){const t=s/2;cell(x,z,t,sk);cell(x+t,z,t,sk);cell(x,z+t,t,sk);cell(x+t,z+t,t,sk);return}if(sk&&skip&&skip(x+s/2,z+s/2))return;const a=v(x,z),b=v(x+s,z),c=v(x,z+s),d=v(x+s,z+s);ix.push(a,c,b,b,c,d)};
  for(let j=J;j<Math.min(J+Q,BZ);j++)for(let i=I;i<Math.min(I+Q,BX);i++)if(hi[j*BX+i]>.1)cell(X0+i*E,Z0+j*E,E,nr.has(j*BX+i));
  if(!ix.length)continue;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const q=new T.Mesh(g,m);q.renderOrder=-19.5;G.add(q)}return G};
/* bina döşəməsinin hündürlüyü: konturun altındakı yerin ortası ilə ən hündür nöqtəsi arasında */const base=L=>{let s=0,m=0;for(const q of L){const y=h(q[0],q[1]);s+=y;if(y>m)m=y}return m?(s/L.length+m)/2:0};
return{h,hw,sl,on:true,cut,tile,inB,push,pop,occ,base,hook,set:(x,z,k)=>{P[0]=x;P[1]=z;P[2]=k},box:[X0,Z0,X1,Z1],en:v=>{P[3]=v},FN,setU}})();
