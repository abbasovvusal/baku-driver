/* GÖRÜNMƏ: ekranda olmayan obyektlər hər kadrda yoxlanmır (şəkil dəyişmir).
   1) Matrislər: yeri, dönməsi və ölçüsü dəyişməyən obyektin matrisi yenidən vurulmur.
   2) Yayılmış yer və yol meshləri xanalarla yoxlanır: kadrda xanası yoxdursa çəkilmir.
   3) Çəkiliş siyahısı: three.js bütün səhnəni yox, yalnız kameranın (və kölgə işığının) sahəsinə (bir az ehtiyatla) düşən tərpənməz obyektləri yoxlayır.
      Kamera bir az tərpənəndə siyahı yenilənir. Son qərarı yenə three.js verir, ona görə burada artıq obyekt qala bilər, əskik ola bilməz.
   Siyahı yalnız çəkiliş vaxtı scene.children-in yerinə qoyulur: oyunun qalan kodu həmişə tam siyahını görür. */
window.mkGorunme=({T,scene,cam,sun,ren})=>{
const P0=T.Object3D.prototype.updateMatrixWorld,STILL=20/* neçə kadr tərpənməyən obyekt tərpənməz sayılır */,BIG=12/* bundan çox uşağı olan qrupun içi də süzülür */;
let fr=0,on=true;
/* ---------- MATRİSLƏR: three.js-in updateMatrixWorld qaydası ilə eyni nəticə ---------- */
/* fc: valideyn həqiqətən dəyişib, sf: three.js burada məcburi yeniləyərdi (matrixAutoUpdate=false olan uşaqlar üçün) */
const mvd=o=>{o._gm=fr;if(o._gf===0){o._gf=1;o._gl.push(o)}};
const own=Object.prototype.hasOwnProperty;
/* böyük qrupun uşaqları iki yerə bölünür: D hər kadr yoxlanır; S (uşaqsız və yaranandan heç tərpənməyib: yer, yol, bina hissələri) kadrda yoxdursa 8 kadrdan bir yoxlanır */
const split=(o,c)=>{const g=o._gs2||(o._gs2={D:[],S:[],n:-1,l:null,t:0});if(g.n===c.length&&g.l===c[c.length-1]&&fr<g.t)return g;let d=0,e=0;g.n=c.length;g.l=c[c.length-1];g.t=fr+60;
  for(let i=0;i<g.n;i++){const u=c[i];if(u._ga===undefined)u._ga=fr;if(u._gm===undefined&&fr-u._ga>90&&u._gk&&u.isMesh&&u.matrixAutoUpdate&&u.matrixWorldAutoUpdate===true&&!u.children.length&&u.updateMatrixWorld===P0)g.S[e++]=u;else g.D[d++]=u}g.D.length=d;g.S.length=e;return g};
const kids=(o,ch,sf)=>{const c=o.children,n=c.length;if(n<BIG||ch){for(let i=0;i<n;i++){const u=c[i];if(u.matrixWorldAutoUpdate===true||sf===true)upd(u,ch,sf)}return}
  const g=split(o,c),D=g.D,S=g.S;for(let i=0;i<D.length;i++){const u=D[i];if(u.matrixWorldAutoUpdate===true||sf===true)upd(u,false,sf)}
  for(let i=fr&7;i<S.length;i+=8)upd(S[i],false,sf);const L=o._gn;if(L)for(let i=0;i<L.length;i++){const u=L[i];if(u._gm===undefined&&u.parent===o&&u.isMesh)upd(u,false,sf)}};
const upd=(o,fc,sf)=>{if(o.updateMatrixWorld!==P0){o.updateMatrixWorld(sf);return}let ch=fc;
  if(o.matrixAutoUpdate){sf=true;const p=o.position,q=o.quaternion,s=o.scale;let k=o._gk;if(!k){k=o._gk=new Float64Array(10).fill(NaN);o._gp=null}
    if(k[0]!==p.x||k[1]!==p.y||k[2]!==p.z||k[3]!==q._x||k[4]!==q._y||k[5]!==q._z||k[6]!==q._w||k[7]!==s.x||k[8]!==s.y||k[9]!==s.z||o.matrix.elements[12]!==p.x||o.matrix.elements[14]!==p.z||o._gp!==o.parent||o.matrixWorldNeedsUpdate){
      if(o._gp!==null)mvd(o);k[0]=p.x;k[1]=p.y;k[2]=p.z;k[3]=q._x;k[4]=q._y;k[5]=q._z;k[6]=q._w;k[7]=s.x;k[8]=s.y;k[9]=s.z;o._gp=o.parent;o.updateMatrix();ch=true}
    if(ch){o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;if(fc)mvd(o)}}
  else if(o.matrixWorldNeedsUpdate||sf){o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;ch=sf=true;mvd(o)}
  if(o.children.length)kids(o,ch,sf)};
scene.updateMatrixWorld=function(f){if(!on||f||this.matrixAutoUpdate||this.matrixWorldNeedsUpdate)return P0.call(this,f);kids(this,false,false)};
/* ---------- SİYAHI ---------- */
const DP=5,TH=.07/* kameranın bu qədər yerdəyişməsi (vahid) və dönməsi (radian) siyahını köhnəltmir */,TS=.015,fC=new T.Frustum,fS=new T.Frustum,m4=new T.Matrix4,sp=new T.Sphere,k0=new Float64Array(16),st=new Float64Array(5),sc=new T.OrthographicCamera(-1,1,1,-1,1,2);
let far2=1e9,stamp=1,age=0,wide=false,shOn=false,has=false,full=0,seen=0;
const setup=c=>{const e=c.projectionMatrix.elements,w=c.matrixWorld.elements,sh=ren.shadowMap.enabled&&sun.castShadow&&sun.visible&&ren.shadowMap.autoUpdate,t=sun.target.position,b=sun.shadow.camera,lx=sun.position.x-t.x,ly=sun.position.y-t.y,lz=sun.position.z-t.z,ll=Math.hypot(lx,ly,lz)||1;
  if(has&&++age<15&&sh===shOn){let ok=e[0]===k0[12]&&e[5]===k0[13]&&e[10]===k0[14]&&e[8]===0&&e[9]===0&&Math.hypot(w[12]-k0[9],w[13]-k0[10],w[14]-k0[11])<DP;
    if(ok){let d=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)d+=w[i*4+j]*k0[i*3+j];ok=(d-1)/2>Math.cos(TH)}
    if(ok&&sh)ok=Math.hypot(t.x-st[0],t.z-st[1])<DP&&(lx*sc.up.x+ly*sc.up.y+lz*sc.up.z)/ll>.9999&&b.right===st[2];
    if(ok)return}
  has=true;age=0;stamp++;shOn=sh;for(let i=0;i<3;i++)for(let j=0;j<3;j++)k0[i*3+j]=w[i*4+j];k0[9]=w[12];k0[10]=w[13];k0[11]=w[14];k0[12]=e[0];k0[13]=e[5];k0[14]=e[10];
  wide=!c.isPerspectiveCamera||e[8]!==0||e[9]!==0;far2=1/0;if(!wide){/* uzaq müstəvinin küncünə qədər məsafə */const zf=e[14]/(e[10]+1);far2=zf*Math.sqrt(1+1/(e[0]*e[0])+1/(e[5]*e[5]))*(1+TH)+DP*3}if(!wide)fC.setFromProjectionMatrix(m4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
  if(sh){const g=b.right+DP*2;st[0]=t.x;st[1]=t.z;st[2]=b.right;sc.left=sc.bottom=-g;sc.right=sc.top=g;sc.near=Math.max(.1,b.near-DP);sc.far=b.far+DP*2;sc.updateProjectionMatrix();sc.up.set(0,1,0);sc.position.copy(sun.position);sc.lookAt(t);sc.updateMatrixWorld();fS.setFromProjectionMatrix(m4.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse));/* up işığın istiqamətini saxlayır */sc.up.set(lx/ll,ly/ll,lz/ll)}};
/* yayılmış mesh (yol növü, torpaq, park): kürəsi bütün şəhəri tutur, ona görə 250-lik xanalara bölünüb hər xana ayrıca yoxlanır. Xana siyahısı kadrda bir mesh üçün hazırlanır */
const CL=250,bld=o=>{const g=o.geometry,A=g.attributes.position,P=A&&!A.isInterleavedBufferAttribute&&A.itemSize===3&&A.array,I=g.index&&g.index.array;o._gc=0;if(!P||!P.length||g.index&&!I||g.morphAttributes.position||o.material.isShaderMaterial||g.drawRange.start||g.drawRange.count<1e9)return;
  const n=(I?I.length:P.length/3)/3|0,M=new Map;for(let t=0;t<n;t++){let a=t*3,b=a+1,c=a+2;if(I){a=I[a];b=I[b];c=I[c]}a*=3;b*=3;c*=3;const k=Math.floor((P[a]+P[b]+P[c])/3/CL)*8192+Math.floor((P[a+2]+P[b+2]+P[c+2])/3/CL);let m=M.get(k);if(!m)M.set(k,m=[1e9,1e9,1e9,-1e9,-1e9,-1e9]);for(const v of[a,b,c])for(let j=0;j<3;j++){const q=P[v+j];if(q<m[j])m[j]=q;if(q>m[j+3])m[j+3]=q}}
  const R=new Float32Array(M.size*4);let i=0;for(const m of M.values()){R[i]=(m[0]+m[3])/2;R[i+1]=(m[1]+m[4])/2;R[i+2]=(m[2]+m[5])/2;R[i+3]=Math.hypot(m[3]-m[0],m[4]-m[1],m[5]-m[2])/2+.1;i+=4}o._gc=R;o._gq=A.version};
let bd=0;
const hit=(x,y,z,R,sh)=>{const d=Math.hypot(x-k0[9],y-k0[10],z-k0[11]);
  /* ehtiyat: yerdəyişmə DP, dönmə isə məsafə*bucaq qədərdir. Bu qədər böyüdülmüş kürə three.js-in növbəti kadrlardakı yoxlamasından keçə biləcək hər şeyi tutur */
  if(d-R<far2){sp.center.set(x,y,z);sp.radius=R+DP+TH*d;if(fC.intersectsSphere(sp))return true}
  if(!sh)return false;sp.center.set(x,y,z);sp.radius=R+DP+TS*Math.hypot(x-sc.position.x,y-sc.position.y,z-sc.position.z);return fS.intersectsSphere(sp)};
/* yalnız tərpənməz adi obyektlər süzülür; qalanları olduğu kimi verilir */
const near=o=>{if(!o.isMesh||!o.frustumCulled||o.isSkinnedMesh||o.children.length||o._gd||fr-(o._gm??-99)<STILL)return true;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere,bc=b.center;
  /* həndəsəsi oyun vaxtı dəyişən obyekt heç vaxt süzülmür */if(o._gr===undefined){o._gr=b.radius;o._gx=bc.x;o._gz=bc.z}else if(o._gr!==b.radius||o._gx!==bc.x||o._gz!==bc.z){o._gd=1;return true}
  sp.copy(b).applyMatrix4(o.matrixWorld);const R=sp.radius;if(!(R>=0))return true;const sh=shOn&&o.castShadow;if(!hit(sp.center.x,sp.center.y,sp.center.z,R,sh))return false;
  if(R<300||o.isInstancedMesh)return true;if(o._gc===undefined){if(bd){bd=0;bld(o)}else return true}const C=o._gc;if(!C)return true;if(o._gq!==g.attributes.position.version){o._gd=1;return true}
  const e=o.matrixWorld.elements,id=e[0]===1&&e[5]===1&&e[10]===1&&e[12]===0&&e[13]===0&&e[14]===0;if(!id)return true;for(let i=0;i<C.length;i+=4)if(hit(C[i],C[i+1],C[i+2],C[i+3],sh))return true;return false};
const sw=[],pool=[];let nS=0;/* sw: [obyekt, tam siyahı] */
/* o._gn: bu stamp üçün kadra düşə bilən uşaqlar; sonradan tərpənən obyekt mvd ilə əlavə olunur */
const list=o=>{const a=o.children,m=a.length;if(o._gt===stamp&&o._gN===m&&o._ge===a[m-1])return o._gn;const L=[];for(let i=0;i<m;i++){const c=a[i];c._gl=L;if(near(c)){c._gf=1;L.push(c)}else c._gf=0}o._gt=stamp;o._gN=m;o._ge=a[m-1];return o._gn=L};
const pick=(o,sel)=>{const a=o.children,A=sel?list(o):a,L=pool[nS]||(pool[nS]=[]);let n=0;sw[nS*2]=o;sw[nS*2+1]=a;nS++;for(let i=0,m=A.length;i<m;i++){const c=A[i];if(!c.visible)continue;L[n++]=c;if(c.children.length>=BIG&&c.layers.test(cam.layers))pick(c,sel)}L.length=n;o.children=L;seen+=n;full+=a.length};
const back=()=>{while(nS){nS--;sw[nS*2].children=sw[nS*2+1];sw[nS*2]=sw[nS*2+1]=null}};
scene.onBeforeRender=function(r,s,c){if(nS)back();if(s!==scene||!on)return;const me=c===cam;if(me){fr++;bd=1;setup(c)}full=seen=0;pick(scene,me&&!wide)};
scene.onAfterRender=function(){back()};
return{get on(){return on},set on(v){on=v;has=false},get n(){return[seen,full]},reset(){has=false},/* sınaq: f köhnə yolla işləyir, siyahıya toxunulmur */peek(f){on=false;try{f()}finally{on=true}}}};
