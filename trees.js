/* Ağaclar və kollar. Modellər Poly Haven skanlarından (CC0) hazırlanıb: yaxında gövdə + yarpaq kartları (növ başına 1 çağırış),
   uzaqda bütün növlər üçün bir çağırışla çəkilən 4 baxışlı şəkil-lövhələr. K: game.js-dən köməkçilər. */
window.AGAC=K=>{const {T,scene,sway,touch,FS}=K,SP=['street','acacia','olive','pine','bush','palm'],C=40;
const cells=new Map,all=[];let near_=null,far=null,ready=false,on=false,scl=null,last='',lt=-9,back=false;
/* e: put() ilə eyni düzülüş [x,y,z,dönmə,sx,sy,sz,rəng] + k (növ) */
const add=(k,x,y,z,r,sx,sy,sz,col)=>{const e=[x,y,z,r,sx,sy,sz,col];e.k=SP.indexOf(k);e.tr=1;const c=Math.cos(r),s=Math.sin(r);e.f=[c*sx,s*sz,-s*sx,c*sz];e.c=col?[col.r,col.g,col.b]:[1,1,1];
  const h=Math.floor(x/C)*4096+Math.floor(z/C);let q=cells.get(h);if(!q)cells.set(h,q={x:(Math.floor(x/C)+.5)*C,z:(Math.floor(z/C)+.5)*C,l:[]});q.l.push(e);all.push(e);return e};
/* uzaq mip səviyyələrində alfa itməsin (ağac seyrəlməsin) */
const MIP='\n#ifdef USE_MAP\n{vec2 q_=vUv*uTs;vec2 a_=dFdx(q_),b_=dFdy(q_);diffuseColor.a*=1.+.16*max(0.,.5*log2(max(max(dot(a_,a_),dot(b_,b_)),1e-6)));}\n#endif\n';
const mipFix=(m,w,h)=>{const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{ob.call(m,s,r);s.uniforms.uTs={value:new T.Vector2(w,h)};s.fragmentShader='uniform vec2 uTs;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>'+MIP).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);geometryNormal=normal;')};m.customProgramCacheKey=()=>ck.call(m)+'mp';return m};
const tx=u=>new Promise((r,j)=>new T.TextureLoader().load(u,t=>{t.encoding=T.sRGBEncoding;t.flipY=false;t.anisotropy=touch?2:4;r(t)},0,j));
const parse=j=>{const t=atob(j.b),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);let o=0;const b=u.buffer;return j.o.map(([k,n,ni])=>{const p=new Int16Array(b,o,n*3);o+=n*6;const uv=new Uint16Array(b,o,n*2);o+=n*4;const ix=new Uint16Array(b,o,ni);o+=ni*2;const nr=new Int8Array(b,o,n*3);o+=n*3;const ao=new Uint8Array(b,o,n);o+=n;o+=o&1;
  const g=new T.BufferGeometry,P=new Float32Array(n*3),c=new Float32Array(n*3);for(let i=0;i<n*3;i++){P[i]=p[i]/500;c[i]=ao[i/3|0]/200}g.setAttribute('position',new T.BufferAttribute(P,3));/* sıfır normal şeyderdə NaN olur (qara qırıqlar, ağ hale): yuxarı yönəlt */for(let i=0;i<n;i++)if(!nr[i*3]&&!nr[i*3+1]&&!nr[i*3+2])nr[i*3+1]=127;g.setAttribute('normal',new T.BufferAttribute(nr,3,true));g.setAttribute('uv',new T.BufferAttribute(uv,2,true));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(new T.BufferAttribute(ix,1));return{k,g}})};
const nearMat=t=>FS.near(mipFix(sway(new T.MeshLambertMaterial({map:t,vertexColors:true,alphaTest:.5,side:2}),'ag'),2048,1024));
const NN=touch?90:260,FN=touch?2600:6000;
const build=(gs,at,im,meta)=>{const mat=nearMat(at),dep=FS.near(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:at,alphaTest:.5,side:2}));
  near_=SP.map(k=>{const n=k=='bush'?NN*3:NN,m=new T.InstancedMesh(gs.find(q=>q.k==k).g,mat,n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.setColorAt(0,new T.Color(1,1,1));m.instanceColor.setUsage(T.DynamicDrawUsage);m.customDepthMaterial=dep;m.castShadow=k!='bush'||!touch;m.frustumCulled=false;m.count=0;m.visible=false;m.cap=n;scene.add(m);return m});
  const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));g.setIndex([0,1,2,0,2,3]);
  const A=new T.InstancedBufferAttribute(new Float32Array(FN*4),4),B=new T.InstancedBufferAttribute(new Float32Array(FN*4),4),D=new T.InstancedBufferAttribute(new Float32Array(FN*3),3);for(const q of[A,B,D])q.setUsage(T.DynamicDrawUsage);g.setAttribute('aP',A);g.setAttribute('aQ',B);g.setAttribute('aC',D);g.instanceCount=0;
  const fm=new T.MeshLambertMaterial({map:im,alphaTest:.5,side:2}),n=SP.length;fm.onBeforeCompile=s=>{s.uniforms.uM={value:meta.map(m=>new T.Vector2(m[0],m[1]))};
    s.vertexShader='attribute vec4 aP,aQ;attribute vec3 aC;varying vec3 vC;uniform vec2 uM['+n+'];\n'+s.vertexShader.replace('#include <uv_vertex>',`vC=aC;int kd=int(aQ.z+.5);vec2 wh=uM[kd];vec3 tc=cameraPosition-aP.xyz;vec2 fd=normalize(tc.xz+vec2(1e-4));vec3 rt=vec3(fd.y,0.,-fd.x);
float vw=floor(mod((atan(fd.x,fd.y)-aQ.y)/1.5707963+.5,4.));vUv=vec2((float(kd)+.5+(uv.x-.5)*.97)/${n}.,(vw+.5+(uv.y-.5)*.985)/4.);`)
     .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(rt*position.x*.75+vec3(fd.x,0.,fd.y)*.45+vec3(0.,.35+.5*position.y,0.));')
     .replace('#include <begin_vertex>','vec3 transformed=aP.xyz+rt*position.x*wh.x*aP.w+vec3(0.,(position.y*wh.y-.12)*aQ.x,0.);');
    s.fragmentShader='varying vec3 vC;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vC;')};fm.customProgramCacheKey=()=>'agf';mipFix(fm,768,1024);FS.far(fm);
  far=new T.Mesh(g,fm);far.frustumCulled=false;far.visible=false;far.userData={A,B,D};/* DynamicDraw kimi: yarış miqyası burada özümüz hesablanır */const gp=new T.Group;gp.add(far);scene.add(gp);ready=true;last=''};
const J=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()});
const load=n=>Promise.all([J('trees/trees.json'),tx('trees/atlas.webp'),tx('trees/far.webp'),J('trees/far.json')]).then(([j,a,f,m])=>build(parse(j),a,f,m)).catch(e=>{setTimeout(()=>load(n+1),Math.min(20000,1500*(n+1)))});
const fr=new T.Frustum,pm=new T.Matrix4,sph=new T.Sphere;
/* hər bir neçə kadrda: kameranın qarşısındakı xanaları seç, yaxın/uzaq siyahıları doldur */
const update=(cam,f,gfx,maxD)=>{if(!ready||f-lt<(touch?4:2)&&f>=lt)return;lt=f;const S=scl,sc=S?S.k:1,cx=S?S.x+(cam.position.x-S.x)/sc:cam.position.x,cz=S?S.z+(cam.position.z-S.z)/sc:cam.position.z,cy=cam.position.y/sc;
  cam.updateMatrixWorld();fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const N1=(touch?gfx?55:42:gfx?110:75)/sc,F1=Math.min(maxD,touch?gfx?420:330:gfx?800:520)/sc,B1=(touch?90:150)/sc,R=Math.ceil(F1/C),ix=Math.floor(cx/C),iz=Math.floor(cz/C),{A,B,D}=far.userData,cw=cam.matrixWorld.elements,bl_=Math.hypot(cw[8],cw[10])||1,bx=cw[8]/bl_,bz=cw[10]/bl_;let nf=0;for(const m of near_)m.count=0;
  for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const q=cells.get((ix+i)*4096+iz+j);if(!q)continue;const dc=Math.hypot(q.x-cx,q.z-cz);if(dc>F1+30)continue;const nr=dc<30+28/sc;
    sph.center.set(S?S.x+(q.x-S.x)*sc:q.x,5*sc,S?S.z+(q.z-S.z)*sc:q.z);sph.radius=48*sc;const bh=!nr&&!fr.intersectsSphere(sph);/* güzgü üçün arxadakı ağaclar: yalnız uzaq lövhə kimi */if(bh&&!(back&&dc<(touch?130:190)&&(q.x-cx)*bx+(q.z-cz)*bz>dc*.7))continue;
    for(const e of q.l){if(e.off)continue;const dx=e[0]-cx,dz=e[2]-cz,d=Math.sqrt(dx*dx+dz*dz),bu=e.k==4;if(d>(bu?B1:F1))continue;const x=S?S.x+(e[0]-S.x)*sc:e[0],y=e[1]*sc,z=S?S.z+(e[2]-S.z)*sc:e[2],m=near_[e.k];
      if(d+Math.max(0,cy-e[1]-14)<(bh?0:bu?N1*.6:N1)&&m.count<m.cap){const n=m.count++,a=m.instanceMatrix.array,o=n*16,f=e.f;a[o]=f[0]*sc;a[o+1]=0;a[o+2]=f[2]*sc;a[o+3]=0;a[o+4]=0;a[o+5]=e[5]*sc;a[o+6]=0;a[o+7]=0;a[o+8]=f[1]*sc;a[o+9]=0;a[o+10]=f[3]*sc;a[o+11]=0;a[o+12]=x;a[o+13]=y;a[o+14]=z;a[o+15]=1;m.instanceColor.array.set(e.c,n*3)}
      else if(nf<FN){const o=nf*4;A.array[o]=x;A.array[o+1]=y;A.array[o+2]=z;A.array[o+3]=e[4]*sc;B.array[o]=e[5]*sc;B.array[o+1]=e[3];B.array[o+2]=e.k;D.array.set(e.c,nf*3);nf++}}}
  for(const m of near_){m.visible=m.count>0;for(const a of[m.instanceMatrix,m.instanceColor]){a.updateRange.count=m.count*a.itemSize;a.needsUpdate=true}}
  far.visible=nf>0;far.geometry.instanceCount=nf;for(const a of[A,B,D]){a.updateRange.count=nf*a.itemSize;a.needsUpdate=true}};
return{SP,add,all,cells,load:()=>load(0),update,parse,nearMat,build,set back(v){back=v},set scale(v){scl=v;lt=-9},get near(){return near_},get far(){return far},get ready(){return ready}}};
