/* YÜKLƏMƏ EKRANLARI. Oyun iki mərhələdə açılır:
   1) qaraj: maşın və rejim seçimi. Şəhər hələ yoxdur, maşın sadə salonda dayanır (room).
   2) şəhər: "Sür"dən sonra 0-100% zolaq; arxada Bakının real küçə və bina konturları faiz artdıqca mərkəzdən kənara doğru qurulur (maket.js).
   Burada yalnız görünüş var, işin özünü game.js görür. */
window.mkYukleme=A=>{
const {T,$,ren,scene,cam,hemi,sun,pm,cv,SHOW,FLM,low,glBack}=A,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const drop=g=>g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const m=o.material;if(m.map)m.map.dispose();m.dispose()}});

/* ---------- 1. SALON ---------- */
const HOR=0x3b1a45,OUT='#include <tonemapping_fragment>\n#include <encodings_fragment>';
const tone=o=>{const t=new T.CanvasTexture(o);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
/* üfüqdə gecə Bakısı: evlər, teleqüllə və ortada Alov qüllələri (menyu kamerası onlara baxır) */
const skyline=()=>{const W=2048,H=256,Q=low?1:2;return cv(W*Q,H*Q,g=>{g.scale(Q,Q);let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
  for(const [n,h0,h1,c] of[[150,26,74,'#4b2355'],[120,14,48,'#371540']])for(let i=0;i<n;i++){const w=12+r()*30,h=h0+(h1-h0)*r()*r()+6,x=r()*W;g.fillStyle=c;g.fillRect(x,H-h,w,h);g.fillStyle='#ffc98a';for(let y=H-h+5;y<H-4;y+=6)for(let q=x+3;q<x+w-3;q+=5)if(r()<.17)g.fillRect(q,y,1.6,2.2)}
  const fl=(x,h,w,k)=>{const q=g.createLinearGradient(0,H-h,0,H);q.addColorStop(0,'#ffb070');q.addColorStop(.35,'#e8643c');q.addColorStop(1,'#5a2350');g.fillStyle=q;g.beginPath();g.moveTo(x-w*.8,H);g.bezierCurveTo(x-w*1.35,H-h*.45,x-w*.5*k,H-h*.75,x+w*.25*k,H-h);g.bezierCurveTo(x+w*.7,H-h*.7,x+w*1.35,H-h*.4,x+w*.8,H);g.fill();g.save();g.clip();g.strokeStyle='#ffd9b055';g.lineWidth=1;for(let y=H-h*.82;y<H;y+=7){g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w,y+2);g.stroke()}g.restore()};
  fl(W/2-44,168,21,1);fl(W/2+40,150,20,-1);fl(W/2,196,23,1);
  g.fillStyle='#a8707a';g.fillRect(W/2+236,H-206,3,206);g.beginPath();g.ellipse(W/2+237.5,H-138,8,13,0,0,7);g.fill()})};
let gr=null,env=null,mir=null,mirC=null;const FLIP=new T.Matrix4().makeScale(1,-1,1);
/* parlaq döşəmədə maşının əksi: eyni model tərs çevrilib yarımşəffaf döşəmənin altında çəkilir */
const mirror=c=>{if(!gr||low||!c)return;let n=0;c.gr.traverse(()=>n++);const k=c.gr.uuid+n;if(k!==mirC){if(mir)scene.remove(mir);mirC=k;mir=null;if(c.gho)return;mir=c.gr.clone(true);const A=[],B=[];c.gr.traverse(o=>A.push(o));mir.traverse(o=>{B.push(o);o.castShadow=false;o.matrixAutoUpdate=o.matrixWorldAutoUpdate=o.matrixWorldNeedsUpdate=false});mir.userData.P=A.map((a,i)=>[a,B[i]]);mir.traverse(o=>{/* şəffaf hissələr də döşəmədən əvvəl çəkilsin */if(o.material&&[].concat(o.material).some(m=>m.transparent))o.renderOrder=-25+Math.min(4,o.renderOrder*.1)});scene.add(mir)}
  if(!mir)return;for(const [a,b] of mir.userData.P){b.matrixWorld.multiplyMatrices(FLIP,a.matrixWorld);b.visible=a.visible&&!a.isLight&&!a.isSprite}};
const room=on=>{if(!on){if(!gr)return;if(mir){scene.remove(mir);mir=mirC=null}scene.remove(gr);drop(gr);gr=null;scene.environment=null;env.dispose();env=null;scene.background=null;return}
  gr=new T.Group;gr.position.set(SHOW.x,0,SHOW.z);
  /* səma: üfüqdə isti işıq */const dome=new T.Mesh(new T.SphereGeometry(400,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,userData:{yOff:1},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v;void main(){float y=normalize(v).y;vec3 c=mix(vec3(.2,.055,.13),vec3(.05,.014,.085),smoothstep(-.01,.2,y));c=mix(c,vec3(.012,.004,.03),smoothstep(.15,.7,y));gl_FragColor=vec4(c,1.);\n${OUT}}`}));dome.renderOrder=-30;
  const dir=Math.atan2(FLM.x-SHOW.x,FLM.z-SHOW.z),L=1.9,R=120,H=30,town=new T.Mesh(new T.CylinderGeometry(R,R,H,48,1,true,dir-L/2,L).translate(0,H/2-1,0),new T.MeshBasicMaterial({map:tone(skyline()),transparent:true,side:T.BackSide,fog:false,depthWrite:false}));town.material.map.wrapS=T.RepeatWrapping;town.material.map.repeat.x=-1;town.material.map.offset.x=1;town.renderOrder=-29;
  /* döşəmə: maşının altında işıqlı, uzaqda dumana qarışır */const floor=new T.Mesh(new T.CircleGeometry(110,64).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x241a30,roughness:.6,metalness:.15,envMapIntensity:.45,transparent:!low,opacity:low?1:.86,depthWrite:false}));floor.receiveShadow=true;floor.position.y=-.02;floor.renderOrder=-20;
  const pool=new T.Mesh(new T.CircleGeometry(9,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:tone(cv(256,256,g=>{const q=g.createRadialGradient(128,128,8,128,128,128);q.addColorStop(0,'#ffe2c8');q.addColorStop(.45,'#a0607055');q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,0,256,256)})),transparent:true,opacity:.34,depthWrite:false,blending:T.AdditiveBlending,fog:false}));pool.position.y=-.01;pool.renderOrder=-12;
  const ring=new T.Mesh(new T.RingGeometry(4.1,4.17,96).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xff6b2c,fog:false,transparent:true,opacity:.85,depthWrite:false}));ring.position.y=-.005;ring.renderOrder=-11;
  gr.add(dome,town,floor,pool,ring);scene.add(gr);gr.updateMatrixWorld(true);
  scene.fog.color.setHex(HOR);scene.fog.near=16;scene.fog.far=95;
  hemi.color.setHex(0xd9d2ff);hemi.groundColor.setHex(0x5a3a4a);hemi.intensity=.62;sun.color.setHex(0xfff1e0);sun.intensity=1.15;
  const c=sun.shadow.camera;c.left=c.bottom=-9;c.right=c.top=9;c.updateProjectionMatrix();sun.target.position.set(SHOW.x,0,SHOW.z);
  /* işıq kameranın sağ arxasından, yuxarıdan düşür */const a=dir+Math.PI-.75;sun.position.set(SHOW.x+Math.sin(a)*60,95,SHOW.z+Math.cos(a)*60);sun.target.updateMatrixWorld();
  envMk()};
/* boyada və şüşədə görünən əks: qaranlıq salon, tavanda uzun lampalar */
const envMk=()=>{const s=new T.Scene,box=(x,y,z,w,h,d,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(k[0],k[1],k[2]),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};
  box(0,8,0,60,30,60,[.1,.075,.13]);box(0,-2.4,0,60,.2,60,[.09,.07,.09]);for(const x of[-9,0,9])box(x,14,0,2.6,.3,34,[7,6.6,6.2]);box(-26,6,0,.4,9,30,[1.5,1.3,1.6]);box(26,5,0,.4,6,30,[2.2,1.1,.6]);
  env=pm.fromScene(s,.02,.1,200);drop(s);scene.environment=env.texture};
glBack.push(()=>{if(gr)envMk()});

/* ---------- 2. YÜKLƏNMƏ SƏHİFƏSİ ----------
   Şəhər maketi və faiz zolağı maket.js-dədir və ayrıca axında çəkilir: şəhər qurulanda ekran donmur */
const box=$('ld'),txt=$('ldT'),sub=$('ldS'),C=()=>({w:A.VW(),h:A.VH()});let p=0,wk=null,go=false,wait=null,cur=null,t0=0;
const NAME=[[0,'Xəritə yüklənir'],[10,'Yollar çəkilir'],[26,'Küçələr və işıqforlar qoyulur'],[42,'Ağaclar əkilir'],[56,'Bulvar və binalar qurulur'],[74,'Maşınlar və insanlar gəlir'],[92,'İşıqlar yandırılır'],[100,'Hazırdır']];
/* faizin vaxta görə yolu bu telefonda yadda qalır: növbəti dəfə zolaq demək olar bərabər sürətlə dolur */
const MEM='baki-yuk';let path={T:11000,L:[[10,.08],[74,.5],[92,.68]]},rec=[];try{const q=JSON.parse(localStorage.getItem(MEM));if(q&&q.T>500&&Array.isArray(q.L)&&q.L.length>3&&q.L.every(x=>x.length==2&&x.every(Number.isFinite)))path=q}catch(e){}
const time=v=>{let a=[0,0];for(const b of[...path.L,[100,1]]){if(v<=b[0])return 100*(b[0]>a[0]?a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0]):b[1]);a=b}return 100};
const recv=m=>{if(m.t=='first')box.classList.add('on');else if(m.t=='full'){if(wait)wait()}else if(m.t=='err')bad(m.m);else if(m.t=='log')self.__ykLog=m.log/* yalnız #ldlog sınağında */};
/* maket işləmirsə sadə zolaq qalır */const bad=e=>{console.warn('maket',e);wk=null;box.classList.add('dom');if(wait)wait();else if(go)set(p)};
const put=m=>{if(wk)wk(m)};
/* zolağın yeri: CSS-dəki ölçülər (#ldU) */const geom=()=>{const s=getComputedStyle(box),n=v=>parseFloat(s.getPropertyValue(v))||0,c=document.documentElement.classList.contains('cmp')||document.body.classList.contains('cmp');return{...C(),x0:n('padding-left'),x1:n('padding-right'),uh:84,bh:c?10:12,fs:c?42:56}};
/* rəqəmlər səhifənin öz şrifti ilə bir dəfə çəkilir */const digits=()=>{const f=geom().fs,k=Math.min(devicePixelRatio||1,3),o=document.createElement('canvas'),g=o.getContext('2d'),F=`800 ${f}px 'Fira Sans Extra Condensed','Arial Narrow',sans-serif`;g.font=F;let wd=0;for(let i=0;i<10;i++)wd=Math.max(wd,g.measureText(i).width);wd=Math.ceil(wd);const wp=Math.ceil(g.measureText('%').width)+1,h=Math.ceil(f*.86);o.width=(wd*10+wp)*k;o.height=h*k;g.scale(k,k);g.font=F;g.fillStyle='#fff';g.textBaseline='alphabetic';g.textAlign='center';for(let i=0;i<10;i++)g.fillText(i,wd*i+wd/2,h-3);g.textAlign='left';g.fillText('%',wd*10,h-3);return{img:o,wd,wp,h,k}};
/* maketi əvvəlcədən hazırla (menyuda, fayllar gələndən sonra) */
const prep=async J=>{if(wk||prep.d)return;prep.d=true;const gl=$('ldC'),ui=$('ldU'),q=geom(),O={gl,ui,dpr:Math.min(devicePixelRatio||1,3),FLM:{x:FLM.x,z:FLM.z},calm:A.calm,low:A.low,log:location.hash.includes('ldlog'),...q},urls=['osm/roads.js','osm/roads2.js','osm/bayil.js','osm/bulvar.js','osm/abseron.js'];
  if(self.Worker&&gl.transferControlToOffscreen&&!location.hash.includes('noworker'))try{const w=new Worker('maket.js');w.onerror=e=>bad(e.message);w.onmessage=e=>recv(e.data);O.gl=gl.transferControlToOffscreen();O.ui=ui.transferControlToOffscreen();w.postMessage({t:'init',...O,urls,center:'osm/center.json'},[O.gl,O.ui]);wk=(m,tr)=>w.postMessage(m,tr||[]);wk.end=()=>w.terminate();return}catch(e){return bad(e)}
  /* köhnə brauzer: eyni maket səhifənin özündə */try{await new Promise((ok,no)=>{const e=document.createElement('script');e.src='maket.js';e.onload=ok;e.onerror=no;document.head.append(e)});const h=self.mkMaket(O,recv);h({t:'J',J:await J()});wk=h;wk.end=()=>h({t:'stop'});if(go)start()}catch(e){bad(e)}};
const start=()=>{put({t:'size',...geom()});const dg=digits();const send=img=>{if(!wk)return;wk({t:'go',est:path.T,dg:{...dg,img}});put({t:'p',p:time(p)})};if(wk&&wk.end&&self.createImageBitmap)createImageBitmap(dg.img).then(send,()=>send(null));else send(dg.img)};
const set=v=>{v=clamp(v,p,100);if(v>p&&go)rec.push([v,performance.now()-t0]);p=v;put({t:'p',p:time(v)});const n=Math.floor(v);$('ldP').setAttribute('aria-valuenow',n);let s='';for(const [a,b] of NAME)if(n>=a)s=b;if(box.classList.contains('dom')){s+=' · '+n+'%';$('ldB').style.transform=`scaleX(${v/100})`}if(txt.textContent!==s)txt.textContent=s};
const begin=(s,J)=>{p=0;go=true;rec=[];t0=performance.now();sub.textContent=s;$('ldE').hidden=true;$('ldP').hidden=false;box.classList.remove('out');box.hidden=false;set(0);if(J)prep(J).then(()=>{if(wk)start()})};
/* zolağı 100%-ə çatdır və gözlə */const full=()=>{const T=performance.now()-t0,L=[];for(const [v,t] of rec)if(!L.length||v-L[L.length-1][0]>=3)L.push([+v.toFixed(1),+(t/T).toFixed(3)]);try{localStorage.setItem(MEM,JSON.stringify({T:Math.round(T),L}))}catch(e){}set(100);return new Promise(r=>{wait=r;put({t:'done'});if(!wk)r();setTimeout(r,2500)})};
const end=()=>{box.classList.add('out');setTimeout(()=>{box.hidden=true;if(wk&&wk.end)wk.end();wk=null;$('ldC').remove();$('ldU').remove()},450)};
const fail=()=>{$('ldE').hidden=false;$('ldP').hidden=true;$('ldU').hidden=true;txt.textContent='Şəhər yüklənmədi. İnterneti yoxla.'};
addEventListener('resize',()=>{if(wk)put({t:'size',...geom()})});
return{room,mirror,prep,set,begin,full,end,fail,get p(){return p}}};
