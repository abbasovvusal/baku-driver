/* YÜKLƏNMƏ MAKETİ: "Sür"dən sonra arxada qurulan Bakı mərkəzi və faiz zolağı.
   Ayrıca axında (Worker) çəkilir: əsas axın şəhəri quranda bir neçə saniyə məşğul olur, bura isə donmadan hərəkət edir.
   OffscreenCanvas olmayan köhnə brauzerdə eyni kod səhifənin özündə işləyir (yukleme.js seçir).
   Mesajlar: init {gl,ui,w,h,dpr,FLM,calm,urls}, go {est,dg,...}, p {p}, done, size {w,h}. Cavablar: ready, first, full */
self.mkMaket=(O,say)=>{
const T=self.THREE,FLM=O.FLM,clamp=(v,a,b)=>v<a?a:v>b?b:v,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
let W=O.w,H=O.h;const ren=new T.WebGLRenderer({canvas:O.gl,antialias:true,powerPreference:'high-performance'});ren.debug.checkShaderErrors=false;ren.outputEncoding=T.sRGBEncoding;
const S2=new T.Scene,cam2=new T.PerspectiveCamera(46,1,5,6000),U={uP:{value:0},uC:{value:new T.Vector2(-420,820)},uF:{value:new T.Color(.027,.009,.04)}};S2.background=new T.Color(0x2b1038);
const model=new T.Group;S2.add(model);
/* hər hissənin öz vaxtı var (aO, 0..1): mərkəz əvvəl, kənar sonra. uP faizə uyğun artır */
const at=(x,z)=>clamp(Math.hypot(x-U.uC.value.x,z-U.uC.value.y)/1500,0,1)*.86,rnd=(a,b)=>{const t=Math.sin(a*12.9898+b*78.233)*43758.5453;return t-Math.floor(t)};
const FOGV='varying float vF;',fogF='gl_FragColor=vec4(mix(c,uF,vF),1.);\n#include <encodings_fragment>';
const houses=J=>{const P=[],Q=[],I=[];/* Q: vaxt, hündürlük payı, işıqlanma */const add=(L,h,o,k=0)=>{const n=L.length;let a=0;for(let i=0;i<n;i++){const u=L[i],v=L[(i+1)%n];a+=u[0]*v[1]-v[0]*u[1]}if(a<0)L=L.slice().reverse();
    for(let i=0;i<n;i++){const u=L[i],v=L[(i+1)%n],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,nx=(v[1]-u[1])/l,s=.5+.5*(nx*.75+.1),q=P.length/3;P.push(u[0],0,u[1],v[0],0,v[1],v[0],h,v[1],u[0],h,u[1]);for(const y of[0,0,1,1])Q.push(o,y,s+k);I.push(q,q+2,q+1,q,q+3,q+2)}
    const q=P.length/3;let T3=[];try{T3=T.ShapeUtils.triangulateShape(L.map(u=>new T.Vector2(u[0],u[1])),[])}catch(e){}for(const u of L){P.push(u[0],h,u[1]);Q.push(o,1,1.12+k)}for(const t of T3)I.push(q+t[0],q+t[1],q+t[2])};
  for(const b of J){const L=[];for(let i=7;i<b.length;i+=2)L.push([b[i],b[i+1]]);if(L.length<3||SEA&&!inside(SEA,b[2],b[3]))continue;const h=rnd(b[2],b[3]),f=b[0]||(b[1]<250?2+(h*3|0):4+(h*5|0));add(L,Math.max(5,f*3.3),clamp(at(b[2],b[3])+h*.07,0,.93))}
  /* Alov qüllələri ən sonda ucalır */for(const [dx,dz,h,w] of[[-34,10,176,19],[30,26,152,18],[4,-34,196,20]]){const N=9,M=14;let pr=[];for(let j=0;j<=N;j++){const v=j/N,r=w*(j==N?.04:(1+.55*Math.sin(v*2.2))*(1-v*v*.86)),of=v*v*w*.7,q=P.length/3;for(let i=0;i<M;i++){const a=i/M*6.2832;P.push(FLM.x+dx+Math.cos(a)*r+of,v*h,FLM.z+dz+Math.sin(a)*r);Q.push(.86,v,.9+.3*Math.cos(a)+1.4*v)}if(j)for(let i=0;i<M;i++){const a=q-M+i,b=q-M+(i+1)%M,c=q+i,d=q+(i+1)%M;I.push(a,c,b,b,c,d)}}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aQ',new T.Float32BufferAttribute(Q,3));g.setIndex(I);
  const m=new T.Mesh(g,new T.ShaderMaterial({side:2,uniforms:U,vertexShader:`attribute vec3 aQ;uniform float uP;varying vec3 vQ;varying float vG;${FOGV}
void main(){float g=clamp((uP-aQ.x)/.075,0.,1.);vG=g;float e=1.-pow(1.-g,3.);vQ=aQ;vec4 w=vec4(position.x,position.y*e-(g<=0.?40.:0.),position.z,1.);vec4 m=viewMatrix*w;vF=smoothstep(900.,2500.,-m.z);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`uniform vec3 uF;varying vec3 vQ;varying float vG;${FOGV}void main(){if(vG<=0.)discard;vec3 c=mix(vec3(.07,.026,.105),vec3(.4,.22,.44),vQ.y)*vQ.z;c+=vec3(1.,.27,.05)*(1.-smoothstep(.55,1.,vG))*(.25+.9*vQ.y);${fogF}}`}));m.frustumCulled=false;return m};
/* küçələr: enli küçələr daha parlaq xətdir */
const streets=()=>{const P=[],Q=[],N={},pt=c=>{const q=typeof c=='string'?N[c]:c;return q&&[(q[1]-.855)*42390,-(q[0]-.385)*55475]},src=[self.OSMR,self.OSMR2,self.OSMR6].filter(Boolean);for(const o of src)Object.assign(N,o.N);
  for(const o of src)for(const r of o.R){const w=typeof r[1]=='number'?r[1]:8,k=clamp((w-6)/14,.16,1);let a=null;for(const c of r[2]){const b=pt(c);if(a&&b){P.push(a[0],.6,a[1],b[0],.6,b[1]);Q.push(at(a[0],a[1])*.9,k,at(b[0],b[1])*.9,k)}a=b||a}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aQ',new T.Float32BufferAttribute(Q,2));
  const m=new T.LineSegments(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute vec2 aQ;uniform float uP;varying vec2 vQ;${FOGV}void main(){float g=clamp((uP+.07-aQ.x)/.05,0.,1.);vQ=vec2(g,aQ.y);vec4 m=viewMatrix*vec4(position,1.);vF=smoothstep(800.,2300.,-m.z);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`uniform vec3 uF;varying vec2 vQ;${FOGV}void main(){if(vQ.x<=0.)discard;vec3 c=mix(vec3(.2,.08,.26),vec3(1.,.42,.12),vQ.y);gl_FragColor=vec4(c,vQ.x*(.35+.65*vQ.y)*(1.-vF));\n#include <encodings_fragment>}`}));m.frustumCulled=false;m.renderOrder=1;return m};
/* dəniz və quru: real sahil xətti. SEA: qurunun konturu, dənizə düşən binalar çəkilmir */
let SEA=null;const inside=(L,x,z)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const land=()=>{const B=self.BLVD,Z=self.OSMR6,D=self.ABSR;if(!B||!Z||!D||!Z.coast)return null;const L=SEA=[...Z.coast,...B.coast,[636,623],[1060,656],[1653,583],[2162,455],[2967,832],...D.land];
  const m=new T.Mesh(new T.ShapeGeometry(new T.Shape(L.map(q=>new T.Vector2(q[0],-q[1])))).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:U,side:2,vertexShader:`${FOGV}void main(){vec4 m=viewMatrix*vec4(position,1.);vF=-m.z;gl_Position=projectionMatrix*m;}`,/* üçbucaqlar böyükdür: duman hər pikseldə hesablanır */fragmentShader:`uniform vec3 uF;${FOGV}void main(){vec3 c=mix(vec3(.064,.024,.092),uF,smoothstep(700.,2300.,vF));gl_FragColor=vec4(c,1.);
#include <encodings_fragment>}`}));m.position.y=0;m.frustumCulled=false;m.renderOrder=-1;return m};

const build=J=>{for(const f of[land,streets,()=>J&&houses(J)])try{const m=f();if(m)model.add(m)}catch(e){console.warn('maket',e)}S2.updateMatrixWorld(true);size();ren.compile(S2,cam2);draw(0)};
const size=()=>{const d=Math.min(O.dpr,O.low?1.25:2);ren.setPixelRatio(d);ren.setSize(W,H,false);O.ui.width=Math.round(W*O.dpr);O.ui.height=Math.round(UH*O.dpr)};
/* shown: ekrandakı faiz (0..100). Real faiz pillə-pillə gəlir, zolaq isə öz sürəti ilə axır və reala yaxınlaşır */
const log=[];let shown=0,vel=0,real=0,est=11e3,done=0,on=false,ang=0,lt=0,first=true,dg=null,full=false;const UH=O.uh,g=O.ui.getContext('2d');
let el=0;const step=dt=>{el+=dt*1e3;/* bu cihaz gözləniləndən yavaşdırsa sürəti azalt */if(real>8)est=Math.max(est,el/real*100);const V=1e5/est,l=real-shown;let w=l>=0?V*(1+l/7):V*Math.exp(l/2.2);w=Math.min(w,42);if(done)w=Math.max(55,(104-shown)*3.2);else w*=clamp((99-shown)/5,0,1);vel+=(w-vel)*(1-Math.exp(-dt*(done?9:2.6)));shown=Math.min(100,shown+Math.max(0,vel)*dt);if(done&&shown>=100&&!full){full=true;if(O.log)say({t:'log',log});say({t:'full'})}};
const draw=dt=>{const s=shown/100;U.uP.value=s*1.02;ang+=dt*(O.calm?0:.035);const por=W<H,a=.78+ang,q=smooth(0,1,s),d=(por?1150:860)-110*q;cam2.aspect=W/H;/* sonda Alov qüllələri kadrda olur */cam2.position.set(-700+Math.sin(a)*d,290+130*q,1000+Math.cos(a)*d);cam2.lookAt(-700,por?-60:30,1000);cam2.updateProjectionMatrix();cam2.updateMatrixWorld();ren.render(S2,cam2);ui()};
/* faiz rəqəmi və zolaq: rəqəmlərin şəkli (dg) səhifənin şrifti ilə əvvəlcədən hazırlanır */
const ui=()=>{const k=O.dpr;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,UH);const x0=O.x0,x1=W-O.x1,bh=O.bh,y=UH-bh,r=bh/2,rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()};
  g.fillStyle='rgba(255,255,255,.18)';rr(x0,y,x1-x0,bh,r);g.fillStyle='#ff6b2c';const w=(x1-x0)*shown/100;if(w>bh)rr(x0,y,w,bh,r);else if(w>0){g.globalAlpha=w/bh;rr(x0,y,bh,bh,r);g.globalAlpha=1}
  if(dg){const t=Math.floor(shown+1e-6)+'%';let x=x1;for(let i=t.length-1;i>=0;i--){const c=t[i]=='%'?10:+t[i],cw=c==10?dg.wp:dg.wd;x-=cw;g.drawImage(dg.img,c*dg.wd*dg.k,0,cw*dg.k,dg.h*dg.k,x,y-dg.h-8,cw,dg.h)}}};
const frame=t=>{if(!on)return;self.requestAnimationFrame(frame);const dt=lt?clamp((t-lt)/1000,0,.1):.016;lt=t;step(dt);draw(dt);if(O.log)log.push([Math.round(t),+shown.toFixed(2),real|0]);if(first){first=false;say({t:'first'})}};
return m=>{if(m.t=='go'){est=m.est||est;dg=m.dg;if(!on){on=true;self.requestAnimationFrame(frame)}}else if(m.t=='p')real=Math.max(real,m.p);else if(m.t=='done')done=1;else if(m.t=='size'){W=m.w;H=m.h;Object.assign(O,m);size()}else if(m.t=='J')build(m.J);else if(m.t=='stop'){on=false;ren.dispose()}}};
/* Worker kimi açılıbsa: xəritə fayllarını özü oxuyur, əsas axına yük düşmür */
if(typeof document==='undefined'){self.window=self;let h=null;const Q=[];self.onmessage=e=>{const m=e.data;if(m.t!='init')return h?h(m):Q.push(m);
  (async()=>{try{importScripts('three.min.js',...m.urls);const J=await fetch(m.center).then(r=>r.ok?r.json():null).catch(()=>null);h=self.mkMaket(m,x=>self.postMessage(x));h({t:'J',J});self.postMessage({t:'ready'});for(const q of Q)h(q)}catch(x){self.postMessage({t:'err',m:String(x)})}})()}}
