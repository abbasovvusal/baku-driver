/* RELYEF: Bayıl, Badamdar və Yasamal yamacları (hündürlüklər: osm/yamac.js).
   Oyunun məntiqi (fizika, toqquşma, trafik, naviqasiya) düz müstəvidə qalır; hündürlük yalnız çəkiliş zamanı əlavə olunur:
   hər verteks altındakı yerin hündürlüyü qədər qalxır, kamera və işıqlar da eyni qayda ilə. three.min.js-dən dərhal sonra yüklənməlidir. */
window.YM=(()=>{const T=window.THREE,M=window.YMC,off={h:()=>0,hw:()=>0,sl:()=>0,on:false,cut:g=>g,inB:()=>false,push(){},pop(){},set(){},hook(){},occ:()=>null,base:()=>0};if(!M||!T||typeof WebGL2RenderingContext=='undefined')return off;
const C=M.c,b=atob(M.h),S=(i,j)=>{i=Math.max(0,Math.min(M.nx-1,i));j=Math.max(0,Math.min(M.nz-1,j));const k=(j*M.nx+i)*2;return(b.charCodeAt(k)|b.charCodeAt(k+1)<<8)/50};
/* 16-lıq tor kubik B-splaynla 8-liyə endirilir ki, yamacda sınıq xətlər olmasın */
const D=C/2,NX=(M.nx-1)*2+1,NZ=(M.nz-1)*2+1,A=new Float32Array(NX*NZ);{const t=new Float32Array(NX*M.nz),e=(f,i)=>(f(i-1)+4*f(i)+f(i+1))/6,o=(f,i)=>(f(i-1)+23*f(i)+23*f(i+1)+f(i+2))/48;
  for(let j=0;j<M.nz;j++){const f=i=>S(i,j);for(let i=0;i<NX;i++)t[j*NX+i]=i%2?o(f,i>>1):e(f,i>>1)}
  for(let i=0;i<NX;i++){const f=j=>t[Math.max(0,Math.min(M.nz-1,j))*NX+i];for(let j=0;j<NZ;j++){const v=j%2?o(f,j>>1):e(f,j>>1);A[j*NX+i]=v<.02||!i||!j||i==NX-1||j==NZ-1?0:v}}}
const X1=M.x+(NX-1)*D,Z1=M.z+(NZ-1)*D,P=new Float32Array([0,0,1,1]);
const h=(x,z)=>{const u=(x-M.x)/D,v=(z-M.z)/D;if(!(u>=0&&v>=0&&u<NX-1&&v<NZ-1))return 0;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*NX+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+NX]*(1-f)+A[k+NX+1]*f)*g};
/* dünya koordinatı: yarış rejimində şəhər miqyaslanır */const hw=(x,z)=>P[3]<.5?0:h((x-P[0])/P[2]+P[0],(z-P[1])/P[2]+P[1])*P[2];
/* istiqamət üzrə meyil */const sl=(x,z,a)=>{const s=Math.sin(a)*1.5,c=Math.cos(a)*1.5;return(h(x+s,z+c)-h(x-s,z-c))/3};
/* tekstura: hər tekseldə xananın dörd küncü, bir oxunuşla dəqiq bilinear */const px=new Float32Array(NX*NZ*4);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,i1=i<NX-1?1:0,j1=j<NZ-1?NX:0;px[k*4]=A[k];px[k*4+1]=A[k+i1];px[k*4+2]=A[k+j1];px[k*4+3]=A[k+i1+j1]}
const tx=new T.DataTexture(px,NX,NZ,T.RGBAFormat,T.FloatType);tx.minFilter=tx.magFilter=T.NearestFilter;tx.needsUpdate=true;/* uniformlar klonlananda tekstura köçürülməsin, hamı eyni obyektə baxsın */tx.isTexture=false;
const n=v=>{const s=String(v);return/[.e]/.test(s)?s:s+'.'};
const FN=`
uniform highp sampler2D yT;uniform highp vec4 yP;
highp vec3 yG(highp vec2 w){highp vec2 q=((w-yP.xy)/yP.z+yP.xy-vec2(${n(M.x)},${n(M.z)}))/${n(D)};if(yP.w<.5||q.x<0.||q.y<0.||q.x>=${n(NX-1)}||q.y>=${n(NZ-1)})return vec3(0.);
highp vec2 i=floor(q),f=q-i;highp vec4 t=texelFetch(yT,ivec2(i),0);highp float a=mix(t.x,t.y,f.x),b=mix(t.z,t.w,f.x);return vec3(mix(a,b,f.y)*yP.z,mix(t.y-t.x,t.w-t.z,f.y)/${n(D)},(b-a)/${n(D)});}
`,K=T.ShaderChunk;
const setU=u=>{u.yT={value:tx};u.yP={value:P}};
let hooked=false;const hook=ren=>{if(hooked)return;if(!ren.capabilities.isWebGL2){P[3]=0;return}hooked=true;
  /* yalnız relyef sahəsinin yanında kamera və kəsmə dəyişir */const r0=ren.render;ren.render=function(s,c){const p=c.isPerspectiveCamera&&s.userData.yRel&&push(c);try{return r0.call(this,s,c)}finally{if(p)pop(c)}}};
/* shader hissələri: bütün hazır materiallar bunları işlədir */{K.logdepthbuf_pars_vertex+='\n#define YREL\n'+FN;
K.project_vertex=K.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;','highp vec4 yW=modelMatrix*mvPosition;\nmvPosition = modelViewMatrix * mvPosition;\nmvPosition.xyz+=viewMatrix[1].xyz*yG(yW.xz).x;');
K.worldpos_vertex=K.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;','worldPosition = modelMatrix * worldPosition;\n\tworldPosition.y+=yG(worldPosition.xz).x;');
K.defaultnormal_vertex=K.defaultnormal_vertex.replace('transformedNormal = normalMatrix * transformedNormal;',`transformedNormal = normalMatrix * transformedNormal;
{highp vec4 yQ=vec4(position,1.);
#ifdef USE_INSTANCING
yQ=instanceMatrix*yQ;
#endif
highp vec3 yN=yG((modelMatrix*yQ).xz);if(yN.x>0.)transformedNormal-=dot(transformedNormal,viewMatrix[1].xyz)*(yN.y*viewMatrix[0].xyz+yN.z*viewMatrix[2].xyz);}`);
for(const k in T.ShaderLib){const s=T.ShaderLib[k];if(k=='sprite')s.vertexShader=s.vertexShader.replace(/vec4 mvPosition = modelViewMatrix \* vec4\( 0.0, 0.0, 0.0, 1.0 \);/,m=>m+'\nmvPosition.xyz+=viewMatrix[1].xyz*yG(modelMatrix[3].xz).x;');if(/logdepthbuf_pars_vertex/.test(s.vertexShader))setU(s.uniforms)}}
/* oyunun öz ShaderMaterial-ları: "modelViewMatrix*…vec4(p,1.)" və "viewMatrix*vec4(p,1.)" ifadələri relyefli variantla əvəz olunur */
const wrap=(s,key,fn)=>{let o='',i=0;for(;;){const k=s.indexOf(key,i);if(k<0)return o+s.slice(i);let q=k+key.length;const inst=s.startsWith('instanceMatrix*',q)?15:0,a=q;q+=inst;if(/\w/.test(s[k-1]||'')||!s.startsWith('vec4(',q)){o+=s.slice(i,k+key.length);i=k+key.length;continue}let d=0,e=q+4;do{if(s[e]=='(')d++;if(s[e]==')')d--;e++}while(d);const arg=s.slice(a,e);if(!/,1\.\)$/.test(arg)){o+=s.slice(i,e);i=e;continue}o+=s.slice(i,k)+fn+'('+arg+')';i=e}};
T.Material.prototype.onBeforeCompile=function(s){if(!this.isShaderMaterial||this.userData.yOff||/\bYREL\b|logdepthbuf_pars_vertex|main\(\)\{v=uv;gl_Position=vec4/.test(s.vertexShader))return;let v=wrap(wrap(s.vertexShader,'modelViewMatrix*','yMV'),'viewMatrix*','yV');if(v===s.vertexShader)return;v=v.replace(/\bcameraPosition\b/g,'yE()');
  s.vertexShader=FN+'highp vec4 yMV(highp vec4 p){highp vec4 m=modelViewMatrix*p;m.xyz+=viewMatrix[1].xyz*yG((modelMatrix*p).xz).x;return m;}\nhighp vec4 yV(highp vec4 p){p.y+=yG(p.xz).x;return viewMatrix*p;}\nhighp vec3 yE(){return cameraPosition-vec3(0.,yG(cameraPosition.xz).x,0.);}\n'+v;setU(s.uniforms)};
/* kamera: öz altındakı yer qədər qalxır, baxış istiqaməti yamac boyunca əyilir */
const v0=new T.Vector3,v1=new T.Vector3,up=new T.Vector3(0,1,0),m4=new T.Matrix4,q0=new T.Quaternion,q1=new T.Quaternion,st=[];
const push=c=>{const p=c.position,a=hw(p.x,p.z);v0.set(0,0,-1).applyQuaternion(c.quaternion);const l=Math.hypot(v0.x,v0.z),d=9,b=l>.05?hw(p.x+v0.x/l*d,p.z+v0.z/l*d):a;if(!a&&!b)return false;const g=(b-a)/d;
  st.push({c,y:p.y,q:c.quaternion.clone()});if(l>.05&&Math.abs(g)>1e-4){v1.copy(v0);v1.y+=g*l;v1.normalize();q0.setFromUnitVectors(v0,v1);c.quaternion.premultiply(q0)}p.y+=a;c.updateMatrixWorld(true);return true};
const pop=c=>{const s=st.pop();if(!s)return;c.position.y=s.y;c.quaternion.copy(s.q);c.updateMatrixWorld(true)};
/* kəsmə yoxlaması: sfera altındakı yerin ən alçaq və ən hündür nöqtəsi arasında yerlə birgə qalxır (64-lük xanalarda min/maks) */
const B=8,BX=Math.ceil(NX/B),BZ=Math.ceil(NZ/B),lo=new Float32Array(BX*BZ).fill(1e9),hi=new Float32Array(BX*BZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)for(const a of i%B||!i?[i/B|0]:[i/B|0,i/B-1])for(const c of j%B||!j?[j/B|0]:[j/B|0,j/B-1]){const k=c*BX+a,v=A[j*NX+i];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v}
/* xananın əyriliyi: 1/sqrt(ikinci törəmə); düz yerdə sonsuz */const cv=new Float32Array(BX*BZ).fill(1e9);for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i,c=A[k];let e=Math.max(Math.abs(A[k-1]+A[k+1]-2*c),Math.abs(A[k-NX]+A[k+NX]-2*c),Math.abs(A[k+NX+1]+A[k-NX-1]-A[k+NX-1]-A[k-NX+1])/4)/(D*D);e=Math.max(e,hi[(j/B|0)*BX+(i/B|0)]>0?1e-4:0);if(!e)continue;const v=1/Math.sqrt(e),o=(j/B|0)*BX+(i/B|0);if(v<cv[o])cv[o]=v}
const sp=new T.Sphere,iS=T.Frustum.prototype.intersectsSphere;T.Frustum.prototype.intersectsSphere=function(s){const k=P[2],x=(s.center.x-P[0])/k+P[0],z=(s.center.z-P[1])/k+P[1],r=s.radius/k;if(P[3]<.5||x+r<M.x||z+r<M.z||x-r>X1||z-r>Z1)return iS.call(this,s);
  const E=B*D,i0=Math.max(0,Math.floor((x-r-M.x)/E)),i1=Math.min(BX-1,Math.floor((x+r-M.x)/E)),j0=Math.max(0,Math.floor((z-r-M.z)/E)),j1=Math.min(BZ-1,Math.floor((z+r-M.z)/E));let a=1e9,b=0;if((i1-i0)*(j1-j0)>150){a=0;b=115}else for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const o=j*BX+i;if(lo[o]<a)a=lo[o];if(hi[o]>b)b=hi[o]}if(x-r<M.x||z-r<M.z||x+r>X1||z+r>Z1)a=0;
  if(a>b)a=b;if(!b)return iS.call(this,s);sp.center.copy(s.center);sp.center.y+=(a+b)/2*k;sp.radius=s.radius+(b-a)/2*k;return iS.call(this,sp)};
/* yer örtüyü və yollar: relyef sahəsində tərəfi yerin əyriliyindən eps-dən çox aralanan üçbucaqlar yarıya bölünür (ortaq tərəflər eyni yerdən bölünür, deşik qalmır) */
const inB=(x0,z0,x1,z1)=>x1>M.x&&z1>M.z&&x0<X1&&z0<Z1;
const cut=(g,eps=.07)=>{const p0=g.attributes.position;if(!p0||g.userData.yCut)return g;let any=false;{const a=p0.array;for(let i=0;i<a.length&&!any;i+=3)any=a[i]>M.x&&a[i]<X1&&a[i+2]>M.z&&a[i+2]<Z1;if(!any){g.computeBoundingBox();const q=g.boundingBox;any=inB(q.min.x,q.min.z,q.max.x,q.max.z)}}if(!any)return g;
  if(g.index)g=g.toNonIndexed();const ks=Object.keys(g.attributes),sz=ks.map(k=>g.attributes[k].itemSize),src=ks.map(k=>g.attributes[k].array),W=sz.reduce((a,b)=>a+b,0),pi=ks.indexOf('position');let po=0;for(let i=0;i<pi;i++)po+=sz[i];const N=g.attributes.position.count,out=[];let ch=false;
  const rd=v=>{const r=new Array(W);let o=0;for(let k=0;k<ks.length;k++)for(let j=0;j<sz[k];j++)r[o++]=src[k][v*sz[k]+j];return r},mid=(a,b)=>{const r=new Array(W);for(let i=0;i<W;i++)r[i]=(a[i]+b[i])/2;return r},
    /* tərəfin bölünmə ehtiyacı: uzunluğu yolundakı xanaların həddindən böyükdürsə uzunluq, yoxsa 0 */need=(a,b)=>{const x=a[po],z=a[po+2],dx=b[po]-x,dz=b[po+2]-z,l=Math.hypot(dx,dz);if(l<6)return 0;const n=Math.ceil(l/40),q=Math.sqrt(eps*8);for(let i=0;i<=n;i++){const u=Math.floor((x+dx*i/n-M.x)/D/B),v=Math.floor((z+dz*i/n-M.z)/D/B);if(u>=0&&v>=0&&u<BX&&v<BZ&&l>cv[v*BX+u]*q)return l}return 0};
  for(let t=0;t<N;t+=3){const s=[[rd(t),rd(t+1),rd(t+2)]];while(s.length){const q=s.pop(),[a,b,c]=q,x0=Math.min(a[po],b[po],c[po]),x1=Math.max(a[po],b[po],c[po]),z0=Math.min(a[po+2],b[po+2],c[po+2]),z1=Math.max(a[po+2],b[po+2],c[po+2]),inr=inB(x0,z0,x1,z1),ab=inr?need(a,b):0,bc=inr?need(b,c):0,ca=inr?need(c,a):0,m=Math.max(ab,bc,ca);
    if(!m){out.push(a,b,c);continue}/* sıfır enli üçbucaq atılır: bölünsə bölgü bitmir, qalsa təpənin üstündə şaquli pərdə kimi asılıb arxasındakı binaları gizlədir */if(Math.abs((b[po]-a[po])*(c[po+2]-a[po+2])-(b[po+2]-a[po+2])*(c[po]-a[po]))<.06*m)continue;ch=true;if(m==ab){const k=mid(a,b);s.push([a,k,c],[k,b,c])}else if(m==bc){const k=mid(b,c);s.push([a,b,k],[a,k,c])}else{const k=mid(c,a);s.push([a,b,k],[k,b,c])}}}
  if(!ch)return g;const r=new T.BufferGeometry;let o=0;ks.forEach((k,i)=>{const Q=src[i].constructor,a=new Q(out.length*sz[i]);for(let v=0;v<out.length;v++)for(let j=0;j<sz[i];j++)a[v*sz[i]+j]=out[v][o+j];o+=sz[i];r.setAttribute(k,new T.BufferAttribute(a,sz[i],g.attributes[k].normalized))});r.userData.yCut=1;return r};
/* yer səthi dərinliyə yazılmır (qat-qat rənglənir), ona görə təpənin arxasını gizlədən görünməz səth: yerdən bir az aşağıda. skip: tunel xəndəkləri */
const occ=skip=>{const G=new T.Group,Q=40,m=new T.MeshBasicMaterial({colorWrite:false,side:2});for(let J=0;J<M.nz-1;J+=Q)for(let I=0;I<M.nx-1;I+=Q){const p=[],id=new Map,ix=[],v=(i,j)=>{const k=(j*M.nx+i)*4;let o=id.get(k);if(o===undefined){id.set(k,o=p.length/3);p.push(M.x+i*C,-.5,M.z+j*C)}return o};
  for(let j=J;j<Math.min(J+Q,M.nz-1);j++)for(let i=I;i<Math.min(I+Q,M.nx-1);i++){const x=M.x+i*C,z=M.z+j*C,A0=h(x,z),B0=h(x+C,z),C0=h(x,z+C),D0=h(x+C,z+C);if(A0<.1&&B0<.1&&C0<.1&&D0<.1||skip&&skip(x+C/2,z+C/2))continue;/* əyri yerdə xana dördə bölünür ki, örtük yerin üstünə çıxmasın */const e=Math.max(Math.abs(h(x+D,z)-(A0+B0)/2),Math.abs(h(x+D,z+C)-(C0+D0)/2),Math.abs(h(x,z+D)-(A0+C0)/2),Math.abs(h(x+C,z+D)-(B0+D0)/2),Math.abs(h(x+D,z+D)-(B0+C0)/2)),t=e>.25?.5:1;
    for(let q=0;q<1;q+=t)for(let r=0;r<1;r+=t){const a=v(i+r,j+q),b=v(i+r+t,j+q),c=v(i+r,j+q+t),d=v(i+r+t,j+q+t);ix.push(a,c,b,b,c,d)}}
  if(!ix.length)continue;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const q=new T.Mesh(g,m);q.renderOrder=-19.5;G.add(q)}return G};
/* bina döşəməsinin hündürlüyü: konturun altındakı yerin ortası ilə ən hündür nöqtəsi arasında */const base=L=>{let s=0,m=0;for(const q of L){const y=h(q[0],q[1]);s+=y;if(y>m)m=y}return m?(s/L.length+m)/2:0};
return{h,hw,sl,on:true,cut,inB,push,pop,occ,base,hook,set:(x,z,k)=>{P[0]=x;P[1]=z;P[2]=k},box:[M.x,M.z,X1,Z1],en:v=>{P[3]=v},FN,setU}})();
