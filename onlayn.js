/* Dostlarla onlayn oyun. game.js yalnız kiçik "A" qoşulmasını verir.
   Otağı yaradan oyunçu mərkəzdir: hamı ona qoşulur, o da hər kəsin vəziyyətini qalanlarına ötürür.
   Tanışlıq PeerJS-in pulsuz serverindən keçir (peerjs.min.js, yalnız lazım olanda yüklənir), oyun məlumatı WebRTC ilə gedir.
   Hər oyunçunun trafiki, piyadaları və polisi özünündür; ortaq olan yalnız oyunçuların maşınları, saat və havadır. */
window.mkOnlayn=A=>{
const {T,$,scene,cam,cfg,SPEC,clamp,lerp,hyp,angd}=A,VER=2,MAX=6,PRE='baki-surucusu-',PAGES='https://abbasovvusal.github.io/baku-driver/';
const COL=['#ff6b2c','#2fa8ff','#3ccf6e','#ffd23a','#e45cff','#ff5c7a'],now=()=>performance.now();
/* Claude daxilində oyunçuların birbaşa bağlantısı bağlıdır */
const inClaude=(()=>{try{return!!window.claude||window.top!==window||typeof RTCPeerConnection=='undefined'}catch(e){return true}})();
const ME=Math.random().toString(36).slice(2,12);
const cleanN=s=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f<>]/g,'').trim().slice(0,14);
if(!cleanN(cfg.nick))cfg.nick='Oyunçu '+(10+Math.random()*90|0);

/* ---------- BAĞLANTI ---------- */
let peer=null,host=false,code='',st='off',note='',conn=null,myId=0,nid=1,tries=0,fails=0,retT=0,opT=0,leaving=false,everIn=false,wantStart=false;
const uid=new Map,/* yalnız otaq sahibində: brauzer -> id, bağlantısı qırılıb qayıdan oyunçu yarışda öz yerində qalır */cl=new Map,/* yalnız otaq sahibində: id -> {id,c,n,u,at,s} */R=new Map;/* başqa oyunçular: id -> uzaq oyunçu */
const lib=()=>window.Peer?Promise.resolve():lib.p||(lib.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='peerjs.min.js';s.onload=()=>window.Peer?ok():no();s.onerror=()=>{lib.p=null;s.remove();no()};document.head.append(s)}));
const set=(s,n='')=>{st=s;note=n;ui()};
const put=(c,m)=>{try{if(c&&c.open&&!(c.dataChannel&&c.dataChannel.bufferedAmount>65536))c.send(m)}catch(e){}};
const drop=()=>{raceClr();uid.clear();clearTimeout(retT);clearTimeout(opT);const p=peer;peer=null;conn=null;for(const r of[...R.values()])gone(r,true);R.clear();cl.clear();if(p)try{p.destroy()}catch(e){}};
const leave=(n='')=>{leaving=true;drop();host=false;code='';everIn=false;set('off',n);leaving=false};
/* Yalnız birbaşa bağlantı: ötürücü server yoxdur. STUN hər telefona öz xarici ünvanını göstərir */
const STUN=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
const opt=()=>({debug:0,config:{iceServers:STUN},...window.__PEER});
/* Şəbəkə yoxlaması: telefon iki STUN serverinə eyni portdan yazır. Xarici port ikisində eynidirsə, birbaşa yol açmaq olur;
   fərqlidirsə (simmetrik NAT), başqa şəbəkədəki dost bizə düzgün ünvanla yaza bilmir */
let netR='',netB=false;
const netTest=async()=>{if(netB)return;netB=true;netR='Şəbəkə yoxlanır…';ui();const S=[];let pc=null;try{pc=new RTCPeerConnection(opt().config);pc.createDataChannel('x');await new Promise(async ok=>{setTimeout(ok,6000);pc.onicecandidate=e=>{const c=e.candidate;if(!c||!c.candidate)return e.candidate?0:ok();const f=c.candidate.split(' ');if(f[7]=='srflx'&&f[2].toLowerCase()=='udp')S.push([f[4],f[5]])};await pc.setLocalDescription(await pc.createOffer())})}catch(e){}try{pc&&pc.close()}catch(e){}
  const v4=S.filter(q=>!q[0].includes(':')),sym=v4.some(a=>v4.some(b=>a[0]===b[0]&&a[1]!==b[1]));netB=false;
  netR=!S.length?'Şəbəkən: BAĞLI. Xarici ünvan alınmadı, yalnız eyni şəbəkədə və ya hotspot ilə oynamaq olar.':sym?'Şəbəkən: ÇƏTİN. Başqa şəbəkədəki dosta birbaşa qoşulmaq çox vaxt alınmır, hotspot ilə oynayın.':'Şəbəkən: UYĞUN. Dostunun telefonunda da «UYĞUN» yazılırsa, birbaşa qoşula bilərsiniz.';ui()};
const newCode=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
const reopen=p=>{if(p===peer&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch(e){}};
const netErr='Bağlantı xidmətinə qoşulmaq olmadı. İnterneti yoxla və yenidən cəhd et.';
const create=async(n=0)=>{drop();host=true;code=newCode();set('wait','Otaq yaradılır…');try{await lib()}catch(e){return leave(netErr)}if(st!='wait'||!host)return;
  const p=peer=new Peer(PRE+code,opt());myId=0;nid=1;
  p.on('open',()=>{if(p===peer&&st=='wait')set('in')});
  p.on('connection',c=>{if(p!==peer)return c.close();let q=null;c.on('data',m=>{if(p!==peer||!m||typeof m!='object'||typeof m.t!='string'||!m.t)return;
      if(m.t=='hi'&&!q){if(m.v!==VER){put(c,{t:'no',w:'ver'});return}const u=String(m.u).slice(0,16);for(const o of[...cl.values()])if(o.u===u)kick(o,true);if(cl.size>=MAX-1){put(c,{t:'no',w:'full'});return}
        if(!uid.has(u))uid.set(u,nid++);q={id:uid.get(u),c,u,n:cleanN(m.n)||'Oyunçu',at:now(),s:null};cl.set(q.id,q);put(c,{t:'ok',id:q.id});meet(q.id,q.n);roster();env();if(hr&&hr.ph=='inv')put(c,{t:'rv',id:hr.id,r:hr.r});ui();return}
      if(!q||!cl.has(q.id))return;q.at=now();if(m.t=='s'){const s=good(m.s);if(s){q.s=s;feed(q.id,s)}}else if(m.t=='h'){if(m.to===0)takeHit(q.id,m.d);else{const o=cl.get(m.to);if(o&&Array.isArray(m.d)&&m.d.length==3)put(o.c,{t:'h',f:q.id,d:m.d})}}else if(m.t=='bye')kick(q);else if(m.t[0]=='r')takeU(q.id,m)});
    c.on('close',()=>{if(q&&cl.get(q.id)===q)kick(q)});c.on('error',()=>{})});
  p.on('disconnected',()=>{if(p===peer)setTimeout(()=>reopen(p),2500)});
  p.on('error',e=>{if(p!==peer)return;if(e.type=='unavailable-id'&&st=='wait'&&n<5)return create(n+1);if(st=='wait')leave(netErr);else setTimeout(()=>reopen(p),4000)})};
const kick=(q,quiet)=>{cl.delete(q.id);if(hr)raceGone(q.id);const r=R.get(q.id);if(r)gone(r,quiet);try{q.c.close()}catch(e){}roster();ui()};
const roster=()=>{const l=[[0,cleanN(cfg.nick)],...[...cl.values()].map(q=>[q.id,q.n])];for(const q of cl.values())put(q.c,{t:'l',l})};
const env=()=>{const e={t:'e',d:cfg.tod=='real'?A.dayH:-1,w:A.wx};for(const q of cl.values())put(q.c,e)};
const WHY={ver:'Dostunun oyunu başqa versiyadadır. Hər ikiniz səhifəni yeniləyin.',full:'Otaq doludur: ən çoxu '+MAX+' oyunçu.'};
const join=async c=>{c=String(c).replace(/\D/g,'').slice(0,6);if(c.length!=6)return;drop();host=false;code=c;tries=fails=0;everIn=false;set('wait','Otağa qoşulur…');try{await lib()}catch(e){return leave(netErr)}if(st!='wait'||host||code!==c)return;dial()};
const again=(ms,n)=>{if(leaving||!code||host)return;clearTimeout(retT);clearTimeout(opT);if(++tries>40)return leave(everIn?'Otaq bağlandı.':'Otaq tapılmadı. Kodu yoxla, dostunun oyunu açıq olmalıdır.');for(const r of[...R.values()])gone(r,true);R.clear();const o=conn;conn=null;if(o)try{o.close()}catch(e){}set('wait',n);retT=setTimeout(dial,ms)};
const dial=()=>{if(!code||host)return;const go=p=>{const c=conn=p.connect(PRE+code,{reliable:false,serialization:'json'});if(!c)return again(3000,'Yenidən qoşulur…');
    opT=setTimeout(()=>{if(c!==conn||st=='in')return;
      /* cavab ümumiyyətlə gəlməyibsə, günah şəbəkədə deyil: dostun oyunu arxa plandadır və telefon onu dayandırıb */const pc=c.peerConnection;if(!pc||!pc.remoteDescription)return again(300,'Dostunun oyunu cavab vermir. O, oyunu ekranda açıq saxlamalıdır. Gözləyirik…');
      if(++fails>=2){leave('Dostunun oyunu cavab verdi, amma iki şəbəkə arasında birbaşa yol açılmadı. Biriniz telefonda hotspot (modem) açsın, o biri həmin Wi-Fi-a qoşulsun, sonra yenidən yoxlayın.');netTest();return}again(300,'Bağlantı qurulur, bir az çəkə bilər…')},14000);
    c.on('open',()=>{if(c===conn)put(c,{t:'hi',v:VER,n:cleanN(cfg.nick),u:ME})});
    c.on('data',m=>{if(c!==conn||!m||typeof m!='object'||typeof m.t!='string'||!m.t)return;hostAt=now();
      if(m.t=='no'){leave(WHY[m.w]||'Otağa qoşulmaq olmadı.')}
      else if(m.t=='ok'){clearTimeout(opT);myId=m.id|0;tries=fails=0;everIn=true;set('in');raceBack();A.ding(659,880)}
      else if(m.t=='l'&&Array.isArray(m.l)){const L=m.l.slice(0,MAX).filter(q=>Array.isArray(q)&&Number.isInteger(q[0])&&q[0]!==myId);for(const r of[...R.values()])if(!L.some(q=>q[0]===r.id))gone(r);for(const [id,n] of L)if(!R.has(id))meet(id,cleanN(n)||'Oyunçu');ui()}
      else if(m.t=='S'&&m.m&&typeof m.m=='object'){for(const k of Object.keys(m.m).slice(0,MAX)){const s=good(m.m[k]);if(s&&+k!==myId)feed(+k,s)}}
      else if(m.t=='e')takeEnv(m);else if(m.t=='h')takeHit(m.f,m.d);else if(m.t=='bye')leave('Otaq sahibi otağı bağladı.');else if(m.t[0]=='r')takeR(m)});
    c.on('close',()=>{if(c===conn)again(1500,'Bağlantı kəsildi, yenidən qoşulur…')});c.on('error',()=>{})};
  if(peer&&!peer.destroyed&&!peer.disconnected&&peer.open)return go(peer);if(peer)try{peer.destroy()}catch(e){}
  const p=peer=new Peer(opt());p.on('open',()=>{if(p===peer&&!conn)go(p)});
  p.on('error',e=>{if(p!==peer)return;if(e.type=='peer-unavailable')again(3000,everIn?'Bağlantı kəsildi, yenidən qoşulur…':'Otaq hələ görünmür, gözləyirik…');else if(st!='in')again(3000,'Bağlantı xidməti cavab vermir, yenidən yoxlanır…')})};
let hostAt=0;
const takeEnv=m=>{const d=+m.d;if(cfg.tod=='real'&&d>=0&&d<24){const q=Math.abs(d-A.dayH);if(Math.min(q,24-q)>.12)A.dayH=d}if(typeof m.w=='string')A.wx=m.w};
addEventListener('pagehide',e=>{if(!e.persisted&&peer){if(host)for(const q of cl.values())put(q.c,{t:'bye'});else put(conn,{t:'bye'});try{peer.destroy()}catch(_){}}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&peer)reopen(peer)});

/* ---------- VƏZİYYƏT PAKETİ ----------
   [vaxt, maşın, rəng, x, z, h, y, sürət, sükan, dönmə, bayraqlar, piyada x, z, h, y, sürət]
   bayraqlar: 1 oyunda, 2 əyləc, 4 faralar, 8 siqnal, 16 piyada, 32 fasilədə, 64 yıxılıb */
const LIM=3e4,good=s=>{if(!Array.isArray(s)||s.length!=16||typeof s[1]!='string')return null;for(let i=0;i<16;i++)if(i!=1&&!Number.isFinite(s[i]))return null;if(s[1]&&!(Object.prototype.hasOwnProperty.call(SPEC,s[1])&&s[1]!='formula'))return null;
  for(const i of[3,4,11,12])if(Math.abs(s[i])>LIM)return null;s[2]=clamp(s[2]|0,0,0xffffff);for(const i of[6,14])s[i]=clamp(s[i],-60,200);for(const i of[7,15])s[i]=clamp(s[i],-130,130);s[8]=clamp(s[8],-1,1);s[9]=clamp(s[9],-8,8);return s};
const r2=v=>Math.round((v||0)*100)/100,r3=v=>Math.round((v||0)*1e3)/1e3,wrap=h=>Math.atan2(Math.sin(h||0),Math.cos(h||0));
const mine=()=>{const pl=A.pl,t=Math.round(now()),off=A.state=='menu'||A.state=='load'||A.state=='over'||!A.GZ()||!pl||!A.pv;if(off)return[t,'',0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  const f=A.foot,q=f?f.car:null,b=f?q:pl,car=f?q&&q.car:A.pv,k=f?q&&q.k:A.curK||cfg.car,bs=!f&&A.pv.bl?A.pv.bl.st:0;
  return[t,b&&k||'',(car&&car.col)|0,r2(b&&b.x),r2(b&&b.z),r3(wrap(b&&b.h)),r2(b&&b.y),f?0:r2(pl.vf),f?0:r3(pl.st),f?0:r3(pl.w),1|(bs>1?2:0)|(bs==1?4:0)|(!f&&A.horn()?8:0)|(f?16:0)|(A.state!='play'?32:0)|(pl.fall>.6?64:0),f?r2(pl.x):0,f?r2(pl.z):0,f?r3(wrap(pl.h)):0,f?r2(pl.y):0,f?r2(pl.vf):0]};
let envT=0,ivT=0;setInterval(()=>{const t=now(),slept=t-ivT>4000;ivT=t;if(st!='in')return;/* oyun arxa planda dayanıbsa, dostları vaxtı bitmiş saymırıq */if(slept){hostAt=t;for(const q of cl.values())q.at=t}
  if(host){for(const q of[...cl.values()])if(t-q.at>30000)kick(q);if(!cl.size)return;const me=mine();for(const q of cl.values()){const m={0:me};for(const o of cl.values())if(o!==q&&o.s)m[o.id]=o.s;put(q.c,{t:'S',m})}if(t-envT>10000){envT=t;env()}}
  else{if(t-hostAt>12000&&!document.hidden){hostAt=t;again(500,'Bağlantı kəsildi, yenidən qoşulur…');return}put(conn,{t:'s',s:mine()})}},66);

/* ---------- UZAQ OYUNÇULAR ---------- */
const meet=(id,n)=>{const r={id,n,col:COL[id%COL.length],buf:[],off:null,c:null,o:null,ped:{net:1,hc:id*3%16,vr:id%6,on:true,x:0,z:0,h:0,y:0,ph:0,rx:0,rz:0,wait:0,run:null,hit:0,sc:false},s:null,sep:false,tag:null,d:0};R.set(id,r);if(A.state=='play')A.say('👥 '+n+' qoşuldu','',1.6);A.ding(523,784)};
const carOff=r=>{if(r.c){scene.remove(r.c.gr);r.c=null}r.o=null};
const gone=(r,quiet)=>{R.delete(r.id);carOff(r);if(r.tag){scene.remove(r.tag);r.tag.material.map.dispose();r.tag.material.dispose();r.tag=null}if(!quiet&&A.state=='play')A.say('👥 '+r.n+' çıxdı','',1.6)};
/* paketin göndərildiyi vaxt başqa telefonun saatıdır: ən tez çatan paketə görə fərq tapılır, titrəmə bununla itir */
const feed=(id,s)=>{const r=R.get(id);if(!r)return;const t=now(),o=t-s[0],B=r.buf,l=B[B.length-1];if(r.off===null||Math.abs(o-r.off)>3000){r.off=o;B.length=0}else{if(l&&s[0]<=l[0])return;r.off=o<r.off?o:r.off+Math.min(.3,(o-r.off)*.01)}B.push(s);if(B.length>40)B.shift();r.at=t};
const LAG=130,view=r=>{const B=r.buf;if(!B.length)return null;const t=now()-r.off-LAG;let i=B.length-1;while(i>0&&B[i][0]>t)i--;const a=B[i],b=B[i+1]||a,dt=b[0]-a[0],q=B===r.buf&&b!==a?clamp((t-a[0])/dt,0,1):0,ex=b===a?clamp((t-a[0])/1000,0,.35):0;if(i>4)B.splice(0,i-4);
  const V=r.v||(r.v={}),jump=(j)=>hyp(b[j]-a[j],b[j+1]-a[j+1])>45,part=(j,k)=>{const w=b!==a&&!jump(j)?q:0,e=a[10]&32?0:ex,h=a[j+2]+angd(a[j+2],b[j+2])*w,v=lerp(a[k],b[k],w);return{x:lerp(a[j],b[j],w)+Math.sin(h)*v*e,z:lerp(a[j+1],b[j+1],w)+Math.cos(h)*v*e,h:h+(k==7?a[9]*e:0),y:lerp(a[j+3],b[j+3],w),v}};
  V.car=part(3,7);V.car.vx=b!==a&&!jump(3)?(b[3]-a[3])/dt*1e3:Math.sin(V.car.h)*V.car.v;V.car.vz=b!==a&&!jump(3)?(b[4]-a[4])/dt*1e3:Math.cos(V.car.h)*V.car.v;V.k=a[1];V.col=a[2];V.st=lerp(a[8],b[8],q);V.w=lerp(a[9],b[9],q);V.f=a[10];V.foot=a[10]&16?part(11,15):null;V.at=V.foot||V.car;return V};
/* adın lövhəsi: həmişə eyni ölçüdə görünür, uzaqda məsafə də yazılır */
const tagDraw=(r,t)=>{if(r.tt===t)return;r.tt=t;if(!r.tag){const c=document.createElement('canvas');c.width=512;c.height=96;const m=new T.CanvasTexture(c);m.encoding=T.sRGBEncoding;r.tag=new T.Sprite(new T.SpriteMaterial({map:m,transparent:true,depthWrite:false,depthTest:false,fog:false,toneMapped:false}));r.tag.renderOrder=20;scene.add(r.tag);A.cvKeep(c,()=>{const o=r.tt;r.tt=null;tagDraw(r,o)})}
  const c=r.tag.material.map.image,g=c.getContext('2d');g.clearRect(0,0,512,96);g.font='700 46px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';const w=Math.min(500,g.measureText(t).width+70);g.fillStyle='#2b1038dd';g.beginPath();g.roundRect?g.roundRect(256-w/2,14,w,68,34):g.rect(256-w/2,14,w,68);g.fill();g.fillStyle=r.col;g.beginPath();g.arc(256-w/2+32,48,13,0,7);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(t,256+16,64,430);r.tag.material.map.needsUpdate=true};
const vC=new T.Vector3,cars=[];let hornG=null;
const step=dt=>{cars.length=0;const play=A.state!='menu'&&A.state!='over'&&A.GZ()&&A.FTon!='rpl';let hn=0;for(const r of R.values()){const V=view(r);r.s=V;const on=play&&V&&V.f&1;if(!on){if(r.c)r.c.gr.visible=false;if(r.tag)r.tag.visible=false;r.o=null;r.sep=false;continue}
    const p=V.at,dx=p.x-cam.position.x,dz=p.z-cam.position.z,dC=hyp(dx,dz);r.d=hyp(p.x-A.pl.x,p.z-A.pl.z);const C=V.car,cd=hyp(C.x-cam.position.x,C.z-cam.position.z);
    /* maşın */if(V.k&&cd<700){const rd=A.ready(V.k);if(r.c&&(r.c.nk!==V.k||r.c.nc!==V.col||rd&&!r.c.rd))carOff(r);if(!r.c&&(rd||!A.truck(V.k))){r.c=A.mkCar(V.k,V.col);Object.assign(r.c,{nk:V.k,nc:V.col,rd});if(A.isSir(V.k))A.sirenOn(r.c)}
      const c=r.c;if(c){c.gr.visible=true;c.lx=C.x;c.ly=C.z;c.ey=C.y;if(c.mt){if(!!c.pk!==!!V.foot)A.moPark(c,V.foot?1:0);c.av=V.f&64?1e3:V.w*C.v}A.poseCar(c,C.x,C.z,C.h,C.v,V.st,dt);A.blSet(c,V.f&2?2:V.f&4?1:0);A.blRv(c,C.v<-.4&&!(V.f&2));if(c.sr)A.sirenF(c,!!(V.f&8),A.clock+r.id*.3);
        const S=SPEC[V.k],o=r.o||(r.o={net:r});Object.assign(o,{x:C.x,z:C.z,h:C.h,y:C.y,v:C.v,vx:C.vx,vz:C.vz,w:V.w,m:S.m,hw:S.hw,hl:S.hl});cars.push(o);
        /* eyni yerdə başlayan və ya bir-birinin yanına keçən maşınlar aralanana qədər toqquşmur */const cdp=hyp(C.x-A.pl.x,C.z-A.pl.z);if(cdp>S.hl+(A.pl.hl||2)+1)r.sep=true;if(r.sep&&A.state=='play'&&cdp<12){const ax=o.vx,az=o.vz,aw=o.w;A.pair(A.pl,o);const dx=o.vx-ax,dz=o.vz-az;if(hyp(dx,dz)>.5&&now()-(r.ht||0)>300){r.ht=now();sendHit(r.id,[r2(dx),r2(dz),r3(o.w-aw)])}}}}
    else{if(r.c)r.c.gr.visible=false;r.o=null}
    if(V.f&8&&!A.isSir(V.k))hn=Math.max(hn,.09*clamp(1-hyp(C.x-A.pl.x,C.z-A.pl.z)/130,0,1)**1.5);
    /* ad */if(A.FTon){if(r.tag)r.tag.visible=false;continue}tagDraw(r,r.n+(V.f&32?' · fasilədə':r.d>70?' · '+A.km(r.d):''));r.tag.visible=true;vC.set(p.x,(p.y||0)+(V.foot?2.3:A.truck(V.k)||V.k=='bus'||V.k=='busE'?4.3:2.7),p.z).sub(cam.position);const L=vC.length(),q=Math.min(L,200);r.tag.position.copy(cam.position).addScaledVector(vC,q/Math.max(L,.01));const z=Math.max(q*.078,.7)*(cam.fov/60);r.tag.scale.set(z*512/96,z,1)}
  /* dostun siqnalı */const ac=A.ac;if(ac&&(hn>0||hornG)){if(!hornG){hornG=ac.createGain();hornG.gain.value=0;hornG.connect(A.wld);for(const f of[370,466]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(hornG);o.start()}}hornG.gain.setTargetAtTime(A.state=='play'&&cfg.snd?hn:0,ac.currentTime,.02)}};
/* toqquşma: hər oyunçu öz maşınını hesablayır, qarşı tərəfə yalnız aldığı təkan göndərilir. Eyni zərbəni özü də hesablayıbsa təkrar almır */
const sendHit=(to,d)=>{if(!host)return put(conn,{t:'h',to,d});const q=cl.get(to);if(q)put(q.c,{t:'h',f:0,d})};
const takeHit=(f,d)=>{const r=R.get(f);if(!r||!Array.isArray(d)||d.length!=3||!d.every(Number.isFinite)||now()-(r.ht||0)<400)return;r.ht=now();if(!r.s||!r.s.car||r.d>25||A.state!='play'||A.foot)return;const v=hyp(d[0],d[1]),k=v>14?14/v:1;if(v>.01)A.hit(d[0]*k,d[1]*k,clamp(d[2],-4,4))};
/* piyada dostlar: oyunun insan modelləri ilə */
const peds=dt=>{for(const r of R.values()){const V=r.s;if(!V||!V.foot||!(V.f&1)||A.FTon=='rpl')continue;const p=r.ped,F=V.foot,v=Math.abs(F.v);p.x=F.x;p.z=F.z;p.h=F.h;p.y=F.y;p.wait=v<.25?1:0;p.run=v>4?p:null;p.ph+=F.v*dt*(p.run?13/6:4.2);A.pedOne(p,r.id,dt)}};
const seen=()=>[...R.values()].filter(r=>r.s&&r.s.f&1);
const mini=(g,K,w)=>{const pl=A.pl;for(const r of seen()){const p=r.s.at;let x=(p.x-pl.x)*K,z=(p.z-pl.z)*K;const d=hyp(x,z);if(d>110){x*=110/d;z*=110/d}g.fillStyle=r.col;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(w/2+x,w/2+z,11,0,7);g.fill();g.stroke()}};
const big=(g,f)=>{g.save();g.font='700 16px "Fira Sans Extra Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const r of seen()){const [x,y]=f(r.s.at);g.fillStyle=r.col;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.stroke();g.strokeStyle='#2b1038';g.lineWidth=5;g.strokeText(r.n,x,y-19);g.fillStyle='#fff';g.fillText(r.n,x,y-19)}g.restore()};
setInterval(()=>{if(st=='in'&&A.state=='map'&&R.size){for(const r of R.values())r.s=view(r);A.bigMap()}},700);

/* ---------- KÜÇƏ YARIŞI ----------
   Otaq sahibi marşrutu seçir və çağırır (rv), hər kəs cavab verir (ry), razılaşanlar start xəttinə düzülür (rg),
   hamının maşını yüklənəndə (rr) işıqlar birgə başlayır (rs). Finiş vaxtını hər kəs özü ölçür (rf), cədvəli sahib göndərir (rt).
   Vaxt: 0 hələ yarışır, -1 yarışdan çıxıb. rx: çağırış ləğv olundu, rq: oyunçu yarışdan çıxdı */
let ra=null,/* bu oyunçunun yarışı: {id,r,i,ph: inv|load|run|done,a,l:[[id,ad,vaxt]],on,pop} */hr=null,/* sahibin hesabı */rid=0,pickR=false;
const raceClr=()=>{if(hr)clearTimeout(hr.to);ra=hr=null;pickR=false};
const tell=m=>{for(const q of cl.values())put(q.c,m);takeR(m)},up=m=>host?takeU(0,m):put(conn,m);
const table=()=>tell({t:'rt',id:hr.id,l:hr.l});
const raceAsk=r=>{if(!host||!cl.size)return;if(A.state=='menu')A.land();A.need(()=>raceCall(r))},raceCall=r=>{if(!host||!cl.size)return ui();if(hr)clearTimeout(hr.to);pickR=false;hr={id:++rid,r,ph:'inv',a:new Map,rd:new Set,l:[],go:0,to:0};tell({t:'rv',id:hr.id,r})};
const launch=()=>{const yes=[...cl.keys()].filter(k=>hr.a.get(k));if(hr.ph!='inv'||!yes.length)return;hr.ph='load';const ids=[0,...yes];for(let i=ids.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[ids[i],ids[j]]=[ids[j],ids[i]]}
  hr.l=ids.map(k=>[k,k?cl.get(k).n:cleanN(cfg.nick),0]);hr.to=setTimeout(raceGo,20000);tell({t:'rg',id:hr.id,l:hr.l})};
const raceGo=()=>{if(!hr||hr.go||hr.ph!='load')return;clearTimeout(hr.to);hr.go=now();hr.ph='run';tell({t:'rs',id:hr.id,e:0})};
const allRd=()=>{if(hr&&hr.ph=='load'&&hr.l.every(e=>e[2]<0||hr.rd.has(e[0])))raceGo()};
const answered=()=>{if(hr.ph=='inv'&&cl.size&&[...cl.keys()].every(k=>hr.a.has(k)))launch();ui()};
const raceGone=id=>{hr.a.delete(id);const e=hr.l.find(e=>e[0]===id);if(e&&!e[2]){e[2]=-1;table();allRd()}else if(hr.ph=='inv')answered()};
const takeU=(id,m)=>{if(!hr||m.id!==hr.id)return;if(m.t=='ry'){if(hr.ph=='inv'){hr.a.set(id,!!m.y);answered()}return}
  const e=hr.l.find(e=>e[0]===id);if(!e||hr.ph=='inv'||hr.ph=='end')return;
  if(m.t=='rr'){hr.rd.add(id);if(e[2]<0){e[2]=0;table()}if(hr.go){const r={t:'rs',id:hr.id,e:Math.round(now()-hr.go)};if(id)put(cl.get(id).c,r);else takeR(r)}else allRd()}
  else if(m.t=='rf'){if(Number.isFinite(m.s)&&m.s>3&&m.s<36e3){e[2]=Math.round(m.s*100)/100;table()}}
  else if(m.t=='rq'&&!e[2]){e[2]=-1;table();allRd()}};
/* sahib yarışı bitirir: finişə çatmayanlar yarımçıq sayılır */
const raceEnd=()=>{if(!hr)return;for(const e of hr.l)if(!e[2])e[2]=-1;hr.ph='end';clearTimeout(hr.to);table()};
const rows=l=>Array.isArray(l)?l.slice(0,MAX).filter(e=>Array.isArray(e)&&Number.isInteger(e[0])&&Number.isFinite(e[2])).map(e=>[e[0],cleanN(e[1])||'Oyunçu',e[2]]):[];
const myRow=()=>ra&&ra.l.find(e=>e[0]===myId);
const takeR=m=>{if(m.t=='rv'){const i=A.routes.indexOf(m.r);if(i<0){up({t:'ry',id:m.id,y:0});return}if(ra&&ra.on&&A.racing())A.raceOver();ra={id:m.id,r:m.r,i,ph:'inv',a:host?1:0,l:[],on:false,pop:host};if(!host){A.ding(660,880);raceShow()}ui();return}
  if(!ra||m.id!==ra.id)return;
  if(m.t=='rx'){ra=null;tip='Yarış ləğv olundu.';ui()}
  else if(m.t=='rg'){const l=rows(m.l),k=l.findIndex(e=>e[0]===myId);if(k<0||ra.ph!='inv'){if(k<0)ra=null;ui();return}const me=ra;Object.assign(me,{l,ph:'load'});wantStart=false;ui();A.race(me.i,k,l.length,on=>{if(ra!==me||me.ph!='load'&&me.ph!='run')return false;if(on){me.on=true;up({t:'rr',id:me.id})}return true})}
  else if(m.t=='rs'){if(ra.ph=='load')ra.ph='run';A.raceGo(3900-clamp(+m.e||0,0,36e5))}
  else if(m.t=='rt'){ra.l=rows(m.l);const e=myRow();if(e&&e[2]<0&&(ra.ph=='load'||ra.ph=='run')){ra.ph='done';if(ra.on&&A.racing()){A.raceOver();open()}}ui()}};
/* çağırış: oyun gedirsə fasilə ilə pəncərə açılır; xəritə, foto rejimi və ya iş siyahısı açıqdırsa bağlanana qədər gözləyir */
const raceShow=()=>{if(!ra||ra.ph!='inv'||ra.pop||A.FTon)return;if(A.state=='play')A.pause();if(['menu','pause','over'].includes(A.state)){ra.pop=true;open()}};
/* bağlantı qayıdanda yarımçıq qalan xəbərlər təkrar göndərilir */
const raceBack=()=>{if(!ra||!ra.on)return;const e=myRow();if(e&&e[2]>0)up({t:'rf',id:ra.id,s:e[2]});else if(ra.ph=='run'||ra.ph=='load')up({t:'rr',id:ra.id})};
setInterval(()=>{raceShow();if(ra&&ra.on&&(ra.ph=='run'||ra.ph=='load')&&!A.racing()){ra.ph='done';up({t:'rq',id:ra.id});ui()}},300);
const finish=t=>{if(!ra||!ra.on||ra.ph!='run')return false;const e=myRow();ra.ph='done';if(e)e[2]=t;up({t:'rf',id:ra.id,s:t});A.raceOver();open();return true};
const racers=()=>ra?ra.l.filter(e=>e[0]!==myId).map(e=>{const r=R.get(e[0]);return{id:e[0],t:e[2],p:r&&r.s&&r.s.f&1?r.s.car:null}}):[];

/* ---------- DOSTUN YANINA KEÇMƏK ---------- */
const goTo=r=>{const V=view(r);if(!V||!(V.f&1))return'Dostun hələ oyuna girməyib.';if(A.racing())return'Əvvəlcə yarışı bitir.';if(A.busy())return'Əvvəlcə işi bitir və ya polisdən qurtul.';if(A.foot)return'Əvvəlcə maşına min.';const p=V.at;let q=V.foot?6:V.k?SPEC[V.k].hl+7:8;/* bir neçə dost eyni yerə düşməsin: arxada növbə ilə */for(let i=0;i<MAX;i++){const x=p.x-Math.sin(p.h)*q,z=p.z-Math.cos(p.h)*q;if([...R.values()].some(o=>{const W=o!==r&&o.buf.length&&view(o);return W&&W.f&1&&hyp(W.at.x-x,W.at.z-z)<6}))q+=8;else break}for(const o of R.values())o.sep=false;A.go({x:p.x-Math.sin(p.h)*q,z:p.z-Math.cos(p.h)*q,h:p.h,y:p.y});return''};
/* oyuna giriş: qonaq otaq sahibinin yanında başlayır */
const enter=()=>{if(A.state=='pause'){A.resume();return}if($('go').disabled)return;if(A.state=='over')A.menu();wantStart=!host;if(!A.GZm(cfg.mode)){cfg.mode='gez';A.save()}A.play()};
const started=()=>{if(!wantStart)return;wantStart=false;if(st!='in')return;const r=R.get(0);if(r&&A.GZ()&&!goTo(r))A.say('👥 '+r.n+' ilə bir yerdəsən','Digər oyunçular xəritədə rəngli nöqtələrdir',3)};

/* ---------- PƏNCƏRƏ ---------- */
let typed='',tip='';const box=$('onl'),el=(t,o={},...k)=>{const e=Object.assign(document.createElement(t),o);e.append(...k);return e};
const link=()=>(/^https:/.test(location.protocol)&&!inClaude?location.origin+location.pathname:PAGES)+'#otaq-'+code;
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){return false}};
const share=async()=>{const url=link(),text='Bakı sürücüsü oyununda mənə qoşul. Otaq kodu: '+code;if(navigator.share&&A.TOUCH)try{await navigator.share({text,url});return}catch(e){if(e.name=='AbortError')return}tip=await copy(text+'\n'+url)?'Link kopyalandı, dostuna göndər.':url;ui()};
const fin=()=>hr?hr.l.every(e=>e[2]):true,btn=(id,textContent,onclick,o={})=>el('button',{id,textContent,onclick,...o});
/* yarış pəncərələri: marşrut seçimi, çağırış, gedişat və nəticə; yarış yoxdursa false */
const raceUi=(L,P)=>{const dot=id=>{const d=el('i');d.style.background=COL[id%COL.length];return d},row=(id,n,s)=>el('li',{},dot(id),el('b',{textContent:n}),el('span',{textContent:s}));
  if(pickR&&host&&(!ra||ra.ph=='done')){L.push(P('🏁 Küçə yarışı: marşrutu seç'));for(const r of A.routes)L.push(el('button',{className:'onR',textContent:r,onclick:()=>raceAsk(r)}));return true}
  if(!ra)return false;L.push(P('🏁 '+ra.r));const u=el('ul',{id:'onList'});
  if(ra.ph=='inv'){if(host&&hr){for(const q of cl.values())u.append(row(q.id,q.n,hr.a.has(q.id)?hr.a.get(q.id)?'hazırdır':'istəmir':'cavab gözlənilir'));L.push(u,btn('onRgo','Gözləmədən başla',launch,{className:'go',disabled:![...hr.a.values()].some(Boolean)}),btn('onRx','Ləğv et',()=>{const id=hr.id;hr=null;tell({t:'rx',id})}));return true}
    const h=R.get(0);if(ra.a==1)L.push(P('Hazırsan. Digərlərini gözləyirik…'));else if(ra.a==2)L.push(P('Bu yarışa qatılmırsan.'));else L.push(P((h?h.n:'Otaq sahibi')+' səni küçə yarışına çağırır.'),btn('onRy',$('go').disabled&&A.state=='menu'?'Oyun yüklənir…':'Hazıram',()=>{if(A.state=='menu')A.land();const q=ra;/* şəhər hələ qurulmayıbsa əvvəl yüklənir: yarış hamıda eyni anda başlasın */A.need(()=>{if(ra!==q||q.ph!='inv')return ui();q.a=1;up({t:'ry',id:q.id,y:1});ui()})},{className:'go',disabled:$('go').disabled&&A.state=='menu'}));
    if(ra.a!=2)L.push(btn('onRn',ra.a==1?'Fikrimi dəyişdim':'İndi yox',()=>{ra.a=2;up({t:'ry',id:ra.id,y:0});ui()}));else L.push(btn('onRb','Bağla',()=>{ra=null;close()}));return true}
  if(ra.ph=='load'&&!ra.on){L.push(P('Yarış başlayır, maşın yüklənir…'));return true}
  const k=e=>e[2]>0?e[2]:e[2]<0?1e9:1e8;let i=0;for(const e of[...ra.l].sort((a,b)=>k(a)-k(b)))u.append(row(e[0],(e[2]>0?++i+'. ':'')+e[1]+(e[0]===myId?' (sən)':''),e[2]>0?A.fmt(e[2]):e[2]<0?'yarışdan çıxdı':'yarışır'));L.push(u);
  if(ra.ph!='done'){L.push(btn('onGo','Davam et',enter,{className:'go'}),btn('onRq','Yarışdan çıx',()=>{A.raceOver();ra.ph='done';up({t:'rq',id:ra.id});ui()}))}
  else L.push(btn('onGo','Sərbəst sürüşə qayıt',()=>{if(!host||fin()){ra=null}enter()},{className:'go',disabled:$('go').disabled&&A.state=='menu'}));
  if(host)L.push(fin()?btn('onRnew','🏁 Yeni yarış',()=>{pickR=true;ui()}):btn('onRend','Yarışı bitir',raceEnd));else if(ra.ph=='done')L.push(el('small',{textContent:'Yeni yarışı otaq sahibi başladır.'}));return true};
const ui=()=>{const n=R.size+1,on=st=='in';for(const i of['mOnl','pOnl'])if($(i))$(i).textContent=on?'👥 Onlayn · '+n:'👥 Onlayn';if(!box||box.hidden)return;
  const hd=el('div',{className:'pHd'},el('h2',{textContent:'Dostlarla onlayn'})),L=[hd],P=t=>el('p',{textContent:t}),back=el('button',{id:'onX',textContent:'Geri',onclick:close});hd.append(back);
  if(inClaude){L.push(P('Claude-un içində oyunçuların bir-birinə qoşulması bağlıdır. Oyunu brauzerdə aç, dostların da eyni linkdən girsin.'),el('a',{className:'go onA',href:PAGES,target:'_blank',rel:'noopener',textContent:'Brauzerdə aç'}),P(PAGES))}
  else if(st=='off'){if(note)L.push(el('p',{className:'onN',textContent:note}));const nk=el('input',{id:'onNick',type:'text',maxLength:14,value:cfg.nick,autocomplete:'off',enterKeyHint:'done'});nk.oninput=()=>{const v=cleanN(nk.value);if(v){cfg.nick=v;A.save()}};nk.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')nk.blur()};
    const jn=el('button',{className:'go',id:'onJoin',textContent:'Kodla qoşul',disabled:typed.length!=6,onclick:()=>join(typed)}),cd=el('div',{id:'onCode',textContent:typed.padEnd(6,'·')}),pad=el('div',{id:'onPad'});
    for(const k of['1','2','3','4','5','⌫','6','7','8','9','0','C'])pad.append(el('button',{textContent:k,ariaLabel:k=='⌫'?'Sonuncu rəqəmi sil':k=='C'?'Hamısını sil':k,onclick:()=>{typed=k=='⌫'?typed.slice(0,-1):k=='C'?'':(typed+k).slice(0,6);ui()}}));
    if(netR)L.push(el('p',{className:'onN',id:'onNet',textContent:netR}));
    L.push(el('label',{className:'onL'},'Adın',nk),el('button',{className:'go',id:'onNew',textContent:'Otaq yarat',onclick:()=>create()}),el('div',{className:'onL'},'Dostunun kodu',cd),pad,jn,el('button',{id:'onNt',textContent:'📶 Şəbəkəmi yoxla',disabled:netB,onclick:netTest}),el('small',{textContent:'Qoşulma pulsuz PeerJS xidməti ilə gedir: həmin xidmət və otaqdakılar IP ünvanını görə bilər. Kodu yalnız tanıdıqlarına ver.'}))}
  else if(st=='wait')L.push(P(note),el('button',{id:'onOut',textContent:'Ləğv et',onclick:()=>leave()}));
  else if(raceUi(L,P));
  else{L.push(el('div',{className:'onL'},'Otaq kodu',el('div',{id:'onCode',textContent:code})),el('button',{id:'onShare',textContent:'Linki dostuna göndər',onclick:share}));if(tip)L.push(el('p',{className:'onN',textContent:tip}));const u=el('ul',{id:'onList'}),row=(c,t,s,...k)=>{const d=el('i');d.style.background=c;u.append(el('li',{},d,el('b',{textContent:t}),el('span',{textContent:s}),...k))};row(COL[myId%COL.length],cleanN(cfg.nick),'sən');
    for(const r of R.values()){const f=r.buf.length?r.buf[r.buf.length-1][10]:0;row(r.col,r.n,f&1?f&32?'fasilədə':'oyunda':'menyuda',...(A.state=='pause'&&A.GZ()&&f&1?[el('button',{textContent:'Yanına get',onclick:()=>{const e=goTo(r);if(e){tip=e;ui()}else{tip='';A.resume()}}})]:[]))}
    L.push(u);if(R.size==0)L.push(P(host?'Linki göndərəndən sonra bura qayıt: dostun qoşulana qədər oyun ekranda açıq qalmalıdır.':'Dostun qoşulanda burada görünəcək.'));const g=el('button',{className:'go',id:'onGo',textContent:A.state=='pause'?'Davam et':$('go').disabled?'Oyun yüklənir…':'Oyuna gir',disabled:A.state!='pause'&&$('go').disabled,onclick:enter});L.push(g);if(host&&R.size)L.push(btn('onRace','🏁 Küçə yarışı',()=>{pickR=true;ui()}));L.push(el('button',{id:'onOut',textContent:host?'Otağı bağla':'Otaqdan çıx',onclick:()=>{if(host)for(const q of cl.values())put(q.c,{t:'bye'});else put(conn,{t:'bye'});tip='';setTimeout(()=>leave(),60)}}));L.push(el('small',{textContent:(host?'':'Küçə yarışını otaq sahibi başladır. ')+'Data qənaəti üçün otaqda radio sönür. İstəsən, «Radio» düyməsi ilə aça bilərsən.'}))}
  const s=box.scrollTop;box.replaceChildren(...L);box.scrollTop=s};
const open=()=>{tip='';pickR=false;A.show('onl');ui()},close=()=>{if(pickR){pickR=false;ui()}else if(A.state=='over')A.menu();else A.show(A.state=='pause'?'pause':'menu')};
/* oyunçuların vəziyyəti dəyişəndə siyahı təzələnir (ad yazılarkən yox) */let uk='';setInterval(()=>{if(box.hidden||st=='off')return;const k=[st,$('go').disabled,A.state,...[...R.values()].map(r=>r.buf.length?r.buf[r.buf.length-1][10]&33:0)].join();if(k!==uk){uk=k;ui()}},500);
const fromHash=()=>{const m=/^#otaq-(\d{6})$/.exec(location.hash);if(!m||st!='off')return;typed=m[1];if(A.state=='play')A.pause();if(A.state=='menu'||A.state=='pause')open()};
for(const i of['mOnl','pOnl'])if($(i))$(i).onclick=open;addEventListener('hashchange',fromHash);fromHash();ui();
return{step,peds,mini,big,cars,open,started,get R(){return R},get st(){return st},get code(){return code},get ra(){return ra},get hr(){return hr},netTest,get net(){return netR},finish,racers,raceAsk,raceEnd,get note(){return note},create,join,leave,goTo,view,mine,good};
};
