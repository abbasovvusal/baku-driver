/* ZƏRBƏ: toqquşmanın səsi (ses/*.mp3, CC0 yazılardan yığılıb), yerə səpələnən şüşə və plastik qırıntısı, kameranın irəli atılması. */
window.mkZerbe=A=>{
const {T,scene,clamp,hyp,surf}=A,MR=(a,b)=>a+Math.random()*(b-a);

/* ---------- SƏS ---------- */
const SET={agir:3,orta:3,yungul:3,divar:2,suse:3,direk:2,agac:0,surtunme:0},B={},last={};let ld=0,rubG=null,rubS=null,rubF=null,rub=0,rubW=0,lt=-9,lv=0;
const load=ac=>{ld=1;for(const k in SET){B[k]=[];for(let i=0;i<Math.max(1,SET[k]);i++)fetch('ses/'+k+(SET[k]?i+1:'')+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(b=>new Promise((y,n)=>{const p=ac.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).then(b=>B[k].push(b)).catch(()=>{})}};
const pick=k=>{const L=B[k];if(!L||!L.length)return null;let i=Math.random()*L.length|0;if(L.length>1&&i===last[k])i=(i+1)%L.length;last[k]=i;return L[i]};
/* k səsini çal; at = {pan, d (məsafə), in (salondan eşidilir)}. Yazı hələ yüklənməyibsə false */
const play=(k,g,rate,at,dl=0)=>{const ac=A.ac,b=pick(k);if(!ac||!b)return false;const s=ac.createBufferSource(),v=ac.createGain(),t=ac.currentTime+dl+at.d/340;let n=s;s.buffer=b;s.playbackRate.value=rate*MR(.94,1.06);
  v.gain.value=g*MR(.9,1.05)/(1+at.d/16);const f=at.in?2600:16000*Math.exp(-at.d/55);if(f<12000){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=Math.max(500,f);q.Q.value=.4;n.connect(q);n=q}
  if(ac.createStereoPanner&&Math.abs(at.pan)>.05){const p=ac.createStereoPanner();p.pan.value=at.pan;n.connect(p);n=p}n.connect(v);v.connect(at.o?A.wld:A.out);s.start(t);return true};
const place=(x,z,me)=>{const c=A.cam,dx=x-c.position.x,dz=z-c.position.z,e=c.matrixWorld.elements,d=hyp(dx,dz)||1,p=(dx*e[0]+dz*e[2])/d;return{pan:clamp(p*(me?.45:.8),-1,1),d:me?0:d,in:me&&A.inside,o:!me}};
/* zərbə: kind = car | metal | stone | tree | soft | direk, v = zərbə sürəti (m/s). Yaxın vaxtda daha güclü zərbə olubsa, zəif olan eşidilmir */
const hit=(kind,v,x,z,me)=>{if(!A.snd||!A.ac)return true;const at=place(x,z,me);if(!me&&at.d>150)return true;const e=v/(1+at.d/16),now=A.ac.currentTime;if(now-lt<.14&&e<lv*1.35)return true;lt=now;lv=e;let ok;
  const q=(a,b)=>clamp((v-a)/(b-a),0,1);
  if(kind=='soft')return play('yungul',.12+q(2,12)*.25,.8,at);
  if(kind=='tree'){ok=play('agac',.3+q(2,16)*.6,1.05-q(4,20)*.2,at);if(v>8)play('orta',.35+q(8,20)*.4,.9,at,.01)}
  else if(kind=='direk'){ok=play('direk',.35+q(3,18)*.55,1.1-q(4,20)*.2,at);if(v>9)play('orta',.3+q(9,20)*.4,.95,at,.012)}
  else if(kind=='stone'&&v>=4.5){ok=play('divar',.4+q(4.5,18)*.6,1.1-q(5,25)*.22,at);if(v>11)play('agir',.35+q(11,24)*.5,.95,at,.012)}
  else if(v<4.5)ok=play('yungul',.2+q(1.2,4.5)*.45,1.12-q(1,4.5)*.2,at);
  else if(v<10)ok=play('orta',.42+q(4.5,10)*.45,1.1-q(4.5,10)*.15,at);
  else{ok=play('agir',.6+q(10,22)*.26,1.08-q(10,28)*.2,at);if(v>15)play('orta',.32,.75,at,.03)}
  if(v>9)play('suse',.16+q(9,22)*.34,1,at,MR(.02,.06));
  return ok};
/* şüşə ayrıca (fara sınanda) */const glass=()=>play('suse',.35,1.15,{pan:0,d:0,in:A.inside},.02);
/* divara, maşına sürtünmə: s = toxunan nöqtənin sürüşmə sürəti; hər kadrda yenidən verilir */
const rubAt=s=>{rubW=Math.max(rubW,s)};
const rubStep=dt=>{const ac=A.ac;rub+=(rubW-rub)*(1-Math.exp(-(rubW>rub?28:11)*dt));rubW=0;if(!rubG){if(rub<2||!A.snd||!B.surtunme||!B.surtunme.length)return;rubS=ac.createBufferSource();rubS.buffer=B.surtunme[0];rubS.loop=true;rubF=ac.createBiquadFilter();rubF.type='lowpass';rubG=ac.createGain();rubG.gain.value=0;rubS.connect(rubF);rubF.connect(rubG);rubG.connect(A.out);rubS.start(0,Math.random()*1.5)}
  const t=ac.currentTime,on=A.snd&&A.run&&rub>1.5;rubG.gain.setTargetAtTime(on?Math.min(.42,.05+(rub-1.5)*.026):0,t,.025);rubS.playbackRate.setTargetAtTime(.72+Math.min(rub,35)*.014,t,.05);rubF.frequency.setTargetAtTime(A.inside?1900:3200+rub*220,t,.05);
  if(rub<.05){const s=rubS,g=rubG;rubG=rubS=null;try{s.stop(t+.3)}catch(e){}setTimeout(()=>g.disconnect(),500)}};

/* ---------- QIRINTI: şüşə, plastik, boya ---------- */
const N=A.low?48:96,g=new T.BufferGeometry();/* nazik əyri üçbucaq lövhə */g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,-.35,.55,.06,-.2,-.05,0,.6,-.5,0,-.35,-.05,0,.6,-.3,.16,.1],3));g.computeVertexNormals();
const M=new T.InstancedMesh(g,new T.MeshStandardMaterial({side:2,roughness:.28,metalness:.15,envMapIntensity:1.1}),N);M.instanceMatrix.setUsage(T.DynamicDrawUsage);M.setColorAt(0,new T.Color(1,1,1));M.instanceColor.setUsage(T.DynamicDrawUsage);M.frustumCulled=false;M.count=0;M.visible=false;scene.add(M);
const P=Array.from({length:N},()=>({t:0})),cl=new T.Color,m4=new T.Matrix4,ps=new T.Vector3,sc=new T.Vector3,qq=new T.Quaternion;let pi=0;
/* c = toxunma nöqtəsi (cx, cz, nx, nz), v = zərbə, (vx, vz) = maşının sürəti, col = gövdə rəngi (T.Color və ya null) */
const shards=(c,y,v,vx,vz,col)=>{const n=Math.min(A.low?12:24,Math.round((v-3.5)*1.7));for(let i=0;i<n;i++){const p=P[pi++%N],r=Math.random(),gl=r<.45,k=gl?MR(.035,.085):MR(.05,.14)*(r>.93?1.4:1);p.x=c.cx+MR(-.5,.5);p.z=c.cz+MR(-.5,.5);p.y=y+MR(.35,.85);const s=MR(.2,1);p.vx=vx*MR(.3,.85)+c.nx*s*v*.2+MR(-2.4,2.4);p.vz=vz*MR(.3,.85)+c.nz*s*v*.2+MR(-2.4,2.4);p.vy=MR(.8,2.2+Math.min(v,24)*.13);
    p.q=p.q||new T.Quaternion;p.q.set(MR(-1,1),MR(-1,1),MR(-1,1),MR(-1,1)).normalize();p.w=p.w||new T.Vector3;p.w.set(MR(-1,1),MR(-1,1),MR(-1,1)).normalize();p.r=MR(8,22);p.k=k;p.kz=k*MR(.6,1.3);p.t=MR(9,14);p.rs=0;p.gy=y;
    p.c=gl?0xcfe6ea:r<.62?0xc4281a:r<.68?0xf08a1c:r<.86||!col?0x17191c:col.getHex()}};
const shStep=dt=>{let n=0;for(const p of P){if(p.t<=0)continue;p.t-=dt;if(p.t<=0)continue;if(!p.rs&&dt>0){p.vy-=9.8*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;qq.setFromAxisAngle(p.w,p.r*dt);p.q.premultiply(qq);const gy=surf(p.x,p.z,p.gy)+.015;if(p.y<gy){p.gy=gy-.015;p.y=gy;if(p.vy<-1){p.vy*=-.32;p.r*=.6}else{p.vy=0;const f=Math.exp(-7*dt);p.r*=f;p.vx*=f;p.vz*=f;if(hyp(p.vx,p.vz)<.2){p.rs=1;p.q.setFromAxisAngle(ps.set(0,1,0),p.x*37%6.28)}}p.vx*=.86;p.vz*=.86}}
    const k=Math.min(1,p.t);m4.compose(ps.set(p.x,p.y,p.z),p.q,sc.set(p.k*k,p.k*k,p.kz*k));M.setMatrixAt(n,m4);M.setColorAt(n++,cl.setHex(p.c))}
  M.count=n;M.visible=n>0;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true}};

/* ---------- KAMERA: maşın kəskin dayananda baxış ətalətlə irəli gedir, yayla qayıdır ---------- */
const K={x:0,z:0,vx:0,vz:0};
const kick=(nx,nz,v)=>{const q=Math.min(v,28)*.2;K.vx=clamp(K.vx-nx*q,-6,6);K.vz=clamp(K.vz-nz*q,-6,6)};
const camStep=(cam,dt,k,mx)=>{if(!(K.x||K.z||K.vx||K.vz))return;const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;for(let i=0;i<n;i++){K.vx+=(-K.x*130-K.vx*15)*h;K.vz+=(-K.z*130-K.vz*15)*h;K.x+=K.vx*h;K.z+=K.vz*h}if(hyp(K.x,K.z)<.002&&hyp(K.vx,K.vz)<.02){K.x=K.z=K.vx=K.vz=0;return}
  const l=hyp(K.x,K.z)*k,q=k*Math.min(1,mx/Math.max(l,1e-4));cam.position.x+=K.x*q;cam.position.z+=K.z*q};
return{hit,glass,rub:rubAt,shards,kick,cam:camStep,step:dt=>{shStep(dt);if(!A.ac)return;if(!ld)load(A.ac);rubStep(dt)},mesh:M,B,get P(){return P},get K(){return K},get rubV(){return rub}}};
