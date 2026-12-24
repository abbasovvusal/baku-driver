/* YÜKLƏMƏ EKRANLARI. Oyun iki mərhələdə açılır:
   1) qaraj: maşın və rejim seçimi. Şəhər hələ yoxdur, maşın sadə salonda dayanır (room).
   2) şəhər: "Sür"dən sonra 0–100% zolaq; arxada Bakının real küçə və bina konturları faiz artdıqca mərkəzdən kənara doğru qurulur.
   Burada yalnız görünüş var, işin özünü game.js görür. Şəhər maketi oyunun səhnəsindən ayrıdır və oyun başlayanda silinir. */
window.mkYukleme=A=>{
const {T,$,ren,scene,cam,hemi,sun,pm,cv,SHOW,FLM,low}=A,clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const drop=g=>g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const m=o.material;if(m.map)m.map.dispose();m.dispose()}});

/* ---------- 1. SALON ---------- */
const HOR=0x3b1a45,OUT='#include <tonemapping_fragment>\n#include <encodings_fragment>';
const tone=o=>{const t=new T.CanvasTexture(o);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
/* üfüqdə gecə Bakısı: evlər, teleqüllə və ortada Alov qüllələri (menyu kamerası onlara baxır) */
const skyline=()=>{const W=2048,H=256;return cv(W,H,g=>{let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
  for(const [n,h0,h1,c] of[[150,26,74,'#4b2355'],[120,14,48,'#371540']])for(let i=0;i<n;i++){const w=12+r()*30,h=h0+(h1-h0)*r()*r()+6,x=r()*W;g.fillStyle=c;g.fillRect(x,H-h,w,h);g.fillStyle='#ffc98a';for(let y=H-h+5;y<H-4;y+=6)for(let q=x+3;q<x+w-3;q+=5)if(r()<.17)g.fillRect(q,y,1.6,2.2)}
  const fl=(x,h,w,k)=>{const q=g.createLinearGradient(0,H-h,0,H);q.addColorStop(0,'#ffb070');q.addColorStop(.35,'#e8643c');q.addColorStop(1,'#5a2350');g.fillStyle=q;g.beginPath();g.moveTo(x-w*.8,H);g.bezierCurveTo(x-w*1.35,H-h*.45,x-w*.5*k,H-h*.75,x+w*.25*k,H-h);g.bezierCurveTo(x+w*.7,H-h*.7,x+w*1.35,H-h*.4,x+w*.8,H);g.fill();g.strokeStyle='#ffd9b055';g.lineWidth=1;for(let y=H-h*.82;y<H;y+=7){g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w,y+2);g.stroke()}};
  fl(W/2-44,168,21,1);fl(W/2+40,150,20,-1);fl(W/2,196,23,1);
  g.fillStyle='#a8707a';g.fillRect(W/2+236,H-206,3,206);g.beginPath();g.ellipse(W/2+237.5,H-138,8,13,0,0,7);g.fill()})};
let gr=null,env=null,saved=null;
const room=on=>{if(!on){if(!gr)return;scene.remove(gr);drop(gr);gr=null;scene.environment=null;env.dispose();env=null;scene.background=null;return}
  gr=new T.Group;gr.position.set(SHOW.x,0,SHOW.z);
  /* səma: üfüqdə isti işıq */const dome=new T.Mesh(new T.SphereGeometry(400,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,userData:{yOff:1},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v;void main(){float y=normalize(v).y;vec3 c=mix(vec3(.2,.055,.13),vec3(.05,.014,.085),smoothstep(-.01,.2,y));c=mix(c,vec3(.012,.004,.03),smoothstep(.15,.7,y));gl_FragColor=vec4(c,1.);\n${OUT}}`}));dome.renderOrder=-30;
  const dir=Math.atan2(FLM.x-SHOW.x,FLM.z-SHOW.z),L=1.9,R=120,H=30,town=new T.Mesh(new T.CylinderGeometry(R,R,H,48,1,true,dir-L/2,L).translate(0,H/2-1,0),new T.MeshBasicMaterial({map:tone(skyline()),transparent:true,side:T.BackSide,fog:false,depthWrite:false}));town.material.map.wrapS=T.RepeatWrapping;town.material.map.repeat.x=-1;town.material.map.offset.x=1;town.renderOrder=-29;
  /* döşəmə: maşının altında işıqlı, uzaqda dumana qarışır */const floor=new T.Mesh(new T.CircleGeometry(110,64).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x241a30,roughness:.6,metalness:.15,envMapIntensity:.45}));floor.receiveShadow=true;floor.position.y=-.02;floor.renderOrder=-20;
  const pool=new T.Mesh(new T.CircleGeometry(9,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:tone(cv(256,256,g=>{const q=g.createRadialGradient(128,128,8,128,128,128);q.addColorStop(0,'#ffe2c8');q.addColorStop(.45,'#a0607055');q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,0,256,256)})),transparent:true,opacity:.34,depthWrite:false,blending:T.AdditiveBlending,fog:false}));pool.position.y=-.01;pool.renderOrder=-12;
  const ring=new T.Mesh(new T.RingGeometry(4.1,4.17,96).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xff6b2c,fog:false,transparent:true,opacity:.85,depthWrite:false}));ring.position.y=-.005;ring.renderOrder=-11;
  gr.add(dome,town,floor,pool,ring);scene.add(gr);gr.updateMatrixWorld(true);
  scene.fog.color.setHex(HOR);scene.fog.near=16;scene.fog.far=95;
  hemi.color.setHex(0xd9d2ff);hemi.groundColor.setHex(0x5a3a4a);hemi.intensity=.62;sun.color.setHex(0xfff1e0);sun.intensity=1.15;
  const c=sun.shadow.camera;c.left=c.bottom=-9;c.right=c.top=9;c.updateProjectionMatrix();sun.target.position.set(SHOW.x,0,SHOW.z);
  /* işıq kameranın sağ arxasından, yuxarıdan düşür */const a=dir+Math.PI-.75;sun.position.set(SHOW.x+Math.sin(a)*60,95,SHOW.z+Math.cos(a)*60);sun.target.updateMatrixWorld();
  /* boyada və şüşədə görünən əks: qaranlıq salon, tavanda uzun lampalar */const s=new T.Scene,box=(x,y,z,w,h,d,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(k[0],k[1],k[2]),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};
  box(0,8,0,60,30,60,[.1,.075,.13]);box(0,-2.4,0,60,.2,60,[.09,.07,.09]);for(const x of[-9,0,9])box(x,14,0,2.6,.3,34,[7,6.6,6.2]);box(-26,6,0,.4,9,30,[1.5,1.3,1.6]);box(26,5,0,.4,6,30,[2.2,1.1,.6]);
  env=pm.fromScene(s,.02,.1,200);drop(s);scene.environment=env.texture};

/* ---------- 2. ŞƏHƏR MAKETİ ---------- */
const S2=new T.Scene,cam2=new T.PerspectiveCamera(46,1,5,6000),U={uP:{value:0},uC:{value:new T.Vector2(-420,820)},uF:{value:new T.Color(.027,.009,.04)}};S2.background=new T.Color(0x2b1038);S2.background.setRGB(.027,.009,.04);
let model=null,ready=false,p=0,shown=0,t0=0,ang=0,lt=0;
/* hər hissənin öz vaxtı var (aO, 0..1): mərkəz əvvəl, kənar sonra. uP faizə uyğun artır */
const at=(x,z)=>clamp(Math.hypot(x-U.uC.value.x,z-U.uC.value.y)/1500,0,1)*.86,rnd=(a,b)=>{const t=Math.sin(a*12.9898+b*78.233)*43758.5453;return t-Math.floor(t)};
const FOGV='varying float vF;',fogF='gl_FragColor=vec4(mix(c,uF,vF),1.);\n#include <encodings_fragment>';
const houses=J=>{const P=[],Q=[],I=[];/* Q: vaxt, hündürlük payı, işıqlanma */const add=(L,h,o,k=0)=>{const n=L.length;let a=0;for(let i=0;i<n;i++){const u=L[i],v=L[(i+1)%n];a+=u[0]*v[1]-v[0]*u[1]}if(a<0)L=L.slice().reverse();
    for(let i=0;i<n;i++){const u=L[i],v=L[(i+1)%n],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,nx=(v[1]-u[1])/l,s=.5+.5*(nx*.75+.1),q=P.length/3;P.push(u[0],0,u[1],v[0],0,v[1],v[0],h,v[1],u[0],h,u[1]);for(const y of[0,0,1,1])Q.push(o,y,s+k);I.push(q,q+2,q+1,q,q+3,q+2)}
    const q=P.length/3;let T3=[];try{T3=T.ShapeUtils.triangulateShape(L.map(u=>new T.Vector2(u[0],u[1])),[])}catch(e){}for(const u of L){P.push(u[0],h,u[1]);Q.push(o,1,1.12+k)}for(const t of T3)I.push(q+t[0],q+t[1],q+t[2])};
  for(const b of J){const L=[];for(let i=7;i<b.length;i+=2)L.push([b[i],b[i+1]]);if(L.length<3||SEA&&!inside(SEA,b[2],b[3]))continue;const h=rnd(b[2],b[3]),f=b[0]||(b[1]<250?2+(h*3|0):4+(h*5|0));add(L,Math.max(5,f*3.3),clamp(at(b[2],b[3])+h*.07,0,.93))}
  /* Alov qüllələri ən sonda ucalır */for(const [dx,dz,h,w] of[[-34,10,176,19],[30,26,152,18],[4,-34,196,20]]){const N=9,M=14;let pr=[];for(let j=0;j<=N;j++){const v=j/N,r=w*(j==N?.04:(1+.55*Math.sin(v*2.2))*(1-v*v*.86)),of=v*v*w*.7,q=P.length/3;for(let i=0;i<M;i++){const a=i/M*6.2832;P.push(FLM.x+dx+Math.cos(a)*r+of,v*h,FLM.z+dz+Math.sin(a)*r);Q.push(.86,v,.9+.3*Math.cos(a)+1.4*v)}if(j)for(let i=0;i<M;i++){const a=q-M+i,b=q-M+(i+1)%M,c=q+i,d=q+(i+1)%M;I.push(a,c,b,b,c,d)}}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aQ',new T.Float32BufferAttribute(Q,3));g.setIndex(I);
  const m=new T.Mesh(g,new T.ShaderMaterial({side:2,uniforms:U,userData:{yOff:1},vertexShader:`attribute vec3 aQ;uniform float uP;varying vec3 vQ;varying float vG;${FOGV}
void main(){float g=clamp((uP-aQ.x)/.075,0.,1.);vG=g;float e=1.-pow(1.-g,3.);vQ=aQ;vec4 w=vec4(position.x,position.y*e-(g<=0.?40.:0.),position.z,1.);vec4 m=viewMatrix*w;vF=smoothstep(900.,2500.,-m.z);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`uniform vec3 uF;varying vec3 vQ;varying float vG;${FOGV}void main(){if(vG<=0.)discard;vec3 c=mix(vec3(.07,.026,.105),vec3(.4,.22,.44),vQ.y)*vQ.z;c+=vec3(1.,.27,.05)*(1.-smoothstep(.55,1.,vG))*(.25+.9*vQ.y);${fogF}}`}));m.frustumCulled=false;return m};
/* küçələr: enli küçələr daha parlaq xətdir */
const streets=()=>{const P=[],Q=[],N={},pt=c=>{const q=typeof c=='string'?N[c]:c;return q&&[(q[1]-.855)*42390,-(q[0]-.385)*55475]},src=[window.OSMR,window.OSMR2,window.OSMR6].filter(Boolean);for(const o of src)Object.assign(N,o.N);
  for(const o of src)for(const r of o.R){const w=typeof r[1]=='number'?r[1]:8,k=clamp((w-6)/14,.16,1);let a=null;for(const c of r[2]){const b=pt(c);if(a&&b){P.push(a[0],.6,a[1],b[0],.6,b[1]);Q.push(at(a[0],a[1])*.9,k,at(b[0],b[1])*.9,k)}a=b||a}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aQ',new T.Float32BufferAttribute(Q,2));
  const m=new T.LineSegments(g,new T.ShaderMaterial({uniforms:U,userData:{yOff:1},transparent:true,depthWrite:false,vertexShader:`attribute vec2 aQ;uniform float uP;varying vec2 vQ;${FOGV}void main(){float g=clamp((uP+.07-aQ.x)/.05,0.,1.);vQ=vec2(g,aQ.y);vec4 m=viewMatrix*vec4(position,1.);vF=smoothstep(800.,2300.,-m.z);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`uniform vec3 uF;varying vec2 vQ;${FOGV}void main(){if(vQ.x<=0.)discard;vec3 c=mix(vec3(.2,.08,.26),vec3(1.,.42,.12),vQ.y);gl_FragColor=vec4(c,vQ.x*(.35+.65*vQ.y)*(1.-vF));\n#include <encodings_fragment>}`}));m.frustumCulled=false;m.renderOrder=1;return m};
/* dəniz və quru: real sahil xətti. SEA: qurunun konturu, dənizə düşən binalar çəkilmir */
let SEA=null;const inside=(L,x,z)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const land=()=>{const B=window.BLVD,Z=window.OSMR6,D=window.ABSR;if(!B||!Z||!D||!Z.coast)return null;const L=SEA=[...Z.coast,...B.coast,[636,623],[1060,656],[1653,583],[2162,455],[2967,832],...D.land];
  const m=new T.Mesh(new T.ShapeGeometry(new T.Shape(L.map(q=>new T.Vector2(q[0],-q[1])))).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:U,userData:{yOff:1},side:2,vertexShader:`${FOGV}void main(){vec4 m=viewMatrix*vec4(position,1.);vF=-m.z;gl_Position=projectionMatrix*m;}`,/* üçbucaqlar böyükdür: duman hər pikseldə hesablanır */fragmentShader:`uniform vec3 uF;${FOGV}void main(){vec3 c=mix(vec3(.064,.024,.092),uF,smoothstep(700.,2300.,vF));gl_FragColor=vec4(c,1.);
#include <encodings_fragment>}`}));m.position.y=0;m.frustumCulled=false;m.renderOrder=-1;return m};
/* maketi hissə-hissə yığ: J osm/center.json; küçə faylları artıq yüklənib */
const build=J=>{if(model)return;model=new T.Group;for(const f of[land,streets,()=>J&&houses(J)])try{const m=f();if(m)model.add(m)}catch(e){console.warn('maket',e)}S2.add(model);S2.updateMatrixWorld(true);ready=true};
const draw=t=>{const W=A.VW(),H=A.VH(),dt=clamp((t-lt)/1000,0,.1);lt=t;const tg=p/100;shown+=(tg-shown)*(1-Math.exp(-dt*3.2));U.uP.value=shown*1.02;ang+=dt*(A.calm?0:.035);
  const por=W<H,a=.78+ang,q=smooth(0,1,shown),d=(por?1150:860)-110*q;cam2.aspect=W/H;/* sonda Alov qüllələri kadrda olur */cam2.position.set(-700+Math.sin(a)*d,290+130*q,1000+Math.cos(a)*d);cam2.lookAt(-700,por?-60:30,1000);cam2.updateProjectionMatrix();ren.setRenderTarget(null);ren.render(S2,cam2)};

/* ---------- FAİZ ZOLAĞI ---------- */
const NAME=[[0,'Xəritə yüklənir'],[10,'Yollar çəkilir'],[26,'Küçələr və işıqforlar qoyulur'],[42,'Ağaclar əkilir'],[56,'Bulvar və binalar qurulur'],[74,'Maşınlar və insanlar gəlir'],[92,'İşıqlar yandırılır'],[100,'Hazırdır']];
const box=$('ld'),num=$('ldN'),bar=$('ldB'),txt=$('ldT'),sub=$('ldS');
const set=v=>{v=clamp(v,p,100);p=v;const n=Math.floor(v);if(num.textContent!==n+'%')num.textContent=n+'%';bar.style.transform=`scaleX(${v/100})`;$('ldP').setAttribute('aria-valuenow',n);let s='';for(const [a,b] of NAME)if(n>=a)s=b;if(txt.textContent!==s)txt.textContent=s};
const begin=s=>{p=0;shown=0;lt=performance.now();sub.textContent=s;$('ldE').hidden=true;$('ldP').hidden=false;box.className='';box.hidden=false;set(0)};
const end=()=>{box.className='out';setTimeout(()=>{box.hidden=true},450);if(model){S2.remove(model);drop(model);model=null}ren.renderLists.dispose()};
const fail=()=>{$('ldE').hidden=false;$('ldP').hidden=true;txt.textContent='Şəhər yüklənmədi. İnterneti yoxla.'};
return{room,build,draw,set,begin,end,fail,get p(){return p},get ready(){return ready}}};
