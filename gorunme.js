/* GÖRÜNMƏ: ekranda olmayan obyektlər hər kadrda yoxlanmır (şəkil dəyişmir).
   1) Matrislər: yeri, dönməsi və ölçüsü dəyişməyən obyektin matrisi yenidən vurulmur.
   2) Çəkiliş siyahısı: three.js bütün səhnəni yox, yalnız kameranın (və kölgə işığının) sahəsinə (bir az ehtiyatla) düşən tərpənməz obyektləri yoxlayır.
      Kamera bir az tərpənəndə siyahı yenilənir. Son qərarı yenə three.js verir, ona görə burada artıq obyekt qala bilər, əskik ola bilməz.
   Siyahı yalnız çəkiliş vaxtı scene.children-in yerinə qoyulur: oyunun qalan kodu həmişə tam siyahını görür. */
window.mkGorunme=({T,scene,cam,sun,ren})=>{
const P0=T.Object3D.prototype.updateMatrixWorld,STILL=20/* neçə kadr tərpənməyən obyekt tərpənməz sayılır */,BIG=12/* bundan çox uşağı olan qrupun içi də süzülür */;
let fr=0,on=true;
/* ---------- MATRİSLƏR: three.js-in updateMatrixWorld qaydası ilə eyni nəticə ---------- */
/* fc: valideyn həqiqətən dəyişib, sf: three.js burada məcburi yeniləyərdi (matrixAutoUpdate=false olan uşaqlar üçün) */
const upd=(o,fc,sf)=>{if(o.updateMatrixWorld!==P0){o.updateMatrixWorld(sf);return}let ch=fc;
  if(o.matrixAutoUpdate){sf=true;const p=o.position,q=o.quaternion,s=o.scale;let k=o._gk;if(!k){k=o._gk=new Float64Array(10).fill(NaN);o._gp=null}
    if(k[0]!==p.x||k[1]!==p.y||k[2]!==p.z||k[3]!==q._x||k[4]!==q._y||k[5]!==q._z||k[6]!==q._w||k[7]!==s.x||k[8]!==s.y||k[9]!==s.z||o.matrix.elements[12]!==p.x||o.matrix.elements[14]!==p.z||o._gp!==o.parent||o.matrixWorldNeedsUpdate){
      if(o._gp!==null)o._gm=fr;k[0]=p.x;k[1]=p.y;k[2]=p.z;k[3]=q._x;k[4]=q._y;k[5]=q._z;k[6]=q._w;k[7]=s.x;k[8]=s.y;k[9]=s.z;o._gp=o.parent;o.updateMatrix();ch=true}
    if(ch){o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;if(fc)o._gm=fr}}
  else if(o.matrixWorldNeedsUpdate||sf){o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;ch=sf=true;o._gm=fr}
  const c=o.children;for(let i=0,n=c.length;i<n;i++){const u=c[i];if(u.matrixWorldAutoUpdate===true||sf===true)upd(u,ch,sf)}};
scene.updateMatrixWorld=function(f){if(!on||f||this.matrixAutoUpdate||this.matrixWorldNeedsUpdate)return P0.call(this,f);const c=this.children;for(let i=0,n=c.length;i<n;i++)if(c[i].matrixWorldAutoUpdate===true)upd(c[i],false,false)};
/* ---------- SİYAHI ---------- */
const DP=5,TH=.07/* kameranın bu qədər yerdəyişməsi (vahid) və dönməsi (radian) siyahını köhnəltmir */,TS=.015,fC=new T.Frustum,fS=new T.Frustum,m4=new T.Matrix4,sp=new T.Sphere,k0=new Float64Array(16),st=new Float64Array(5),sc=new T.OrthographicCamera(-1,1,1,-1,1,2);
let stamp=1,age=0,wide=false,shOn=false,has=false,full=0,seen=0;
const setup=c=>{const e=c.projectionMatrix.elements,w=c.matrixWorld.elements,sh=ren.shadowMap.enabled&&sun.castShadow&&sun.visible&&ren.shadowMap.autoUpdate,t=sun.target.position,b=sun.shadow.camera,lx=sun.position.x-t.x,ly=sun.position.y-t.y,lz=sun.position.z-t.z,ll=Math.hypot(lx,ly,lz)||1;
  if(has&&++age<10&&sh===shOn){let ok=e[0]===k0[12]&&e[5]===k0[13]&&e[10]===k0[14]&&e[8]===0&&e[9]===0&&Math.hypot(w[12]-k0[9],w[13]-k0[10],w[14]-k0[11])<DP;
    if(ok){let d=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)d+=w[i*4+j]*k0[i*3+j];ok=(d-1)/2>Math.cos(TH)}
    if(ok&&sh)ok=Math.hypot(t.x-st[0],t.z-st[1])<DP&&(lx*sc.up.x+ly*sc.up.y+lz*sc.up.z)/ll>.9999&&b.right===st[2];
    if(ok)return}
  has=true;age=0;stamp++;shOn=sh;for(let i=0;i<3;i++)for(let j=0;j<3;j++)k0[i*3+j]=w[i*4+j];k0[9]=w[12];k0[10]=w[13];k0[11]=w[14];k0[12]=e[0];k0[13]=e[5];k0[14]=e[10];
  wide=!c.isPerspectiveCamera||e[8]!==0||e[9]!==0;if(!wide)fC.setFromProjectionMatrix(m4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
  if(sh){const g=b.right+DP*2;st[0]=t.x;st[1]=t.z;st[2]=b.right;sc.left=sc.bottom=-g;sc.right=sc.top=g;sc.near=Math.max(.1,b.near-DP);sc.far=b.far+DP*2;sc.updateProjectionMatrix();sc.up.set(0,1,0);sc.position.copy(sun.position);sc.lookAt(t);sc.updateMatrixWorld();fS.setFromProjectionMatrix(m4.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse));/* up işığın istiqamətini saxlayır */sc.up.set(lx/ll,ly/ll,lz/ll)}};
/* yalnız tərpənməz adi obyektlər süzülür; qalanları olduğu kimi verilir */
const near=o=>{if(!o.isMesh||!o.frustumCulled||o.isSkinnedMesh||o.children.length||fr-(o._gm??-99)<STILL)return true;const g=o.geometry,b=g.boundingSphere;if(o._gs===stamp&&b!==null&&o._gr===b.radius&&o._gx===b.center.x)return o._go;o._gs=stamp;if(b===null)g.computeBoundingSphere();o._gr=g.boundingSphere.radius;o._gx=g.boundingSphere.center.x;sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);if(!(sp.radius>=0))return o._go=true;const R=sp.radius,x=sp.center.x,y=sp.center.y,z=sp.center.z;
  /* ehtiyat: yerdəyişmə DP, dönmə isə məsafə*bucaq qədərdir. Bu qədər böyüdülmüş kürə three.js-in növbəti kadrlardakı yoxlamasından keçə biləcək hər şeyi tutur */
  sp.radius=R+DP+TH*Math.hypot(x-k0[9],y-k0[10],z-k0[11]);if(fC.intersectsSphere(sp))return o._go=true;if(!shOn)return o._go=false;sp.center.set(x,y,z);sp.radius=R+DP+TS*Math.hypot(x-sc.position.x,y-sc.position.y,z-sc.position.z);return o._go=fS.intersectsSphere(sp)};
const sw=[],pool=[];let nS=0;/* sw: [obyekt, tam siyahı] */
const pick=(o,sel)=>{const a=o.children,L=pool[nS]||(pool[nS]=[]);let n=0;sw[nS*2]=o;sw[nS*2+1]=a;nS++;for(let i=0,m=a.length;i<m;i++){const c=a[i];if(!c.visible)continue;if(sel&&!near(c))continue;L[n++]=c;if(c.children.length>=BIG&&c.layers.test(cam.layers))pick(c,sel)}L.length=n;o.children=L;seen+=n;full+=a.length};
const back=()=>{while(nS){nS--;sw[nS*2].children=sw[nS*2+1];sw[nS*2]=sw[nS*2+1]=null}};
scene.onBeforeRender=function(r,s,c){if(nS)back();if(s!==scene||!on)return;const me=c===cam;if(me){fr++;setup(c)}full=seen=0;pick(scene,me&&!wide)};
scene.onAfterRender=function(){back()};
return{get on(){return on},set on(v){on=v;has=false},get n(){return[seen,full]},reset(){has=false},/* sınaq: f köhnə yolla işləyir, siyahıya toxunulmur */peek(f){on=false;try{f()}finally{on=true}}}};
