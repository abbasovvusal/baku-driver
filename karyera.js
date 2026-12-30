/* Karyera 2: səviyyələr, gündəlik tapşırıqlar, küçə yarışı mükafatları, evakuatora yükləmə.
   İşlərin özü (kStart, kStep, kEnd) game.js-dədir. Hər şey cfg-də saxlanılır: xp, day, dayL, dayS, cup. */
window.mkKaryera=K=>{const{T,scene,save,say,ding,clamp,hyp,angd,PLACES,kInit,kPay,KJ,S}=K,C=()=>K.cfg();
/* ---------- səviyyələr: n-ci səviyyə üçün cəmi 40·n·(n−1) təcrübə ---------- */
const MAX=10,NAME=['Yeni başlayan','Həvəskar','Sürücü','Təcrübəli sürücü','Peşəkar','Usta','Böyük usta','Şəhər ulduzu','Bakı əfsanəsi','Abşeron əfsanəsi'],NEED={evk:2},at=n=>40*n*(n-1);
/* köhnə oyunçunun əvvəl gördüyü işlər də sayılır */
const xp=()=>{const c=C();if(!Number.isFinite(c.xp))c.xp=(c.jobs||0)*35;return c.xp};
const lvl=()=>{const x=xp();let n=1;while(n<MAX&&x>=at(n+1))n++;return n};
const need=k=>NEED[k]||1,open=k=>lvl()>=need(k),mul=()=>1+(lvl()-1)*.04;
/* mesajlar növbə ilə çıxır ki, işin öz nəticəsini örtməsin */
const Q=[],drain=()=>Q.splice(0).map(q=>q[0]+' '+q[1]);
const add=n=>{const a=lvl();C().xp=xp()+Math.round(n);const b=lvl();for(let l=a+1;l<=b;l++){const g=l*50;kPay(g);const o=Object.keys(NEED).filter(k=>NEED[k]==l).map(k=>KJ[k][0]);Q.push([l+'-ci səviyyə: '+NAME[l-1]+'!','Hədiyyə +'+g+' ₼. '+(o.length?'Yeni iş açıldı: '+o.join(', ')+'.':'İşlərin qazancı indi +'+Math.round((l-1)*4)+'%.')])}save()};

/* ---------- gündəlik tapşırıqlar: [qrup, say, ₼, mətn, lazım olan iş] ---------- */
const DAY={kur:[0,3,60,'Kuryer: 3 bağlama çatdır'],tak:[0,4,60,'Taksi: 4 sərnişin daşı'],tyd:[0,2,70,'Təcili yardım: 2 xəstə çatdır'],pol:[0,2,80,'Polis: 2 qayda pozanı saxla'],avt:[0,1,60,'Avtobus: 1 marşrutu başa vur'],
 evk:[1,2,90,'Evakuator: 2 maşını servisə apar','evk'],pay:[1,150,60,'İşlərdən 150 ₼ qazan'],clean:[1,2,70,'2 işi heç yerə vurmadan bitir'],any:[1,4,80,'İstənilən 4 işi gör'],
 km:[2,20,50,'Karyerada 20 km sür'],seen:[2,2,60,'2 yeni məkan kəşf et']};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const yest=()=>{const d=new Date;d.setDate(d.getDate()-1);return ymd(d)};
const day=()=>{const c=C(),d=ymd(new Date);if(c.day&&c.day.d===d&&Array.isArray(c.day.t)){/* siyahıdan çıxarılmış tapşırığın yerinə km, qalanları itmir */c.day.t=c.day.t.map(t=>DAY[t.k]?t:{k:'km',n:t.ok?DAY.km[1]:0,ok:t.ok});return c.day}
  const old=c.day&&Array.isArray(c.day.t)?c.day.t.map(t=>t.k):[],left=PLACES.filter(p=>!c.seen.includes(p.name)).length;
  let h=2166136261;for(const q of d)h=Math.imul(h^q.charCodeAt(0),16777619);const rnd=()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296};
  const t=[0,1,2].map(g=>{const L=Object.keys(DAY).filter(k=>DAY[k][0]==g&&(!DAY[k][4]||open(DAY[k][4]))&&(k!='seen'||left>=2)),N=L.filter(k=>!old.includes(k)),A=N.length?N:L;return{k:A[rnd()*A.length|0],n:0}});
  c.day={d,t};save();return c.day};
const streak=()=>{const c=C();return c.dayL===ymd(new Date)||c.dayL===yest()?c.dayS||0:0};
const ev=(k,n)=>{const c=C(),D=day();for(const t of D.t){if(t.k!==k||t.ok)continue;const q=DAY[k];t.n=Math.min(q[1],t.n+n);if(t.n<q[1]-1e-6)continue;t.ok=1;kPay(q[2]);Q.push(['Gündəlik tapşırıq: +'+q[2]+' ₼',q[3]+' ✓']);add(q[2]*.5);
    if(D.t.every(x=>x.ok)){c.dayS=streak()+1;c.dayL=D.d;const b=80+Math.min(7,c.dayS)*20;kPay(b);Q.push(['Bütün tapşırıqlar bitdi: +'+b+' ₼',c.dayS>1?c.dayS+' gün dalbadal!':'Sabah da bitirsən, mükafat artacaq.']);add(40)}}};
const job=(k,p,hit)=>{add(p*.8+10);ev(k,1);ev('any',1);ev('pay',p);if(!hit)ev('clean',1)};
let kmA=0,beep=0;
const tick=(dt,drv)=>{if(drv){kmA+=Math.abs(K.pl.vf)*dt/S/1000;if(kmA>.1){ev('km',kmA);kmA=0}}
  if(Q.length&&K.msgT<=0){const q=Q.shift();ding(523,659,784,1047);say(q[0],q[1],2.6)}
  const a=K.pv&&K.pv.amb;if(a){const f=K.clock*2.2%1;a[0].emissiveIntensity=f<.3?2.2:.15;a[1].emissiveIntensity=f>.5&&f<.8?2.2:.15}
  hazM.color.setHex(K.clock*1.4%1<.5?0xffa41f:0x4a2c08);
  /* evakuator geri gedəndə siqnal verir */if(K.pv&&K.pv.dk&&K.pl.rg&&!K.foot){if((beep-=dt)<=0){beep=.95;K.ring(1180,.045,.4)}}else beep=0};

/* ---------- küçə yarışı: mükafat yerə, çətinliyə və marşrutun uzunluğuna görə ---------- */
const PL=[1,.5,.25,0],DF=[.7,1,1.4],CUP=100,r5=x=>Math.round(x/5)*5,prize=(b,p,d)=>r5(b*(PL[p-1]||0)*(DF[d]||1)),cup=i=>!!(C().cup&&C().cup[i]);
const prizes=(i,d,b)=>'Mükafat: '+[1,2,3].map(p=>p+'-ci yer '+prize(b,p,d)+' ₼').join(', ').replace('3-ci','3-cü')+'.'+(cup(i)?'':' İlk qələbəyə kubok və +'+CUP+' ₼.');
const race=(i,p,d,b)=>{kInit();const c=C();let m=prize(b,p,d),t='';if(p==1&&!cup(i)){c.cup={...c.cup,[i]:1};m+=CUP;t=' Marşrutun kuboku sənindir 🏆'}if(m)kPay(m);save();
  return[(m?'Mükafat: +'+m+' ₼.':'Mükafat ilk üç yerə verilir.')+t+' Cəmi: '+c.cash+' ₼.',...drain()].join('\n')};

/* ---------- evakuator: platforma geri sürüşüb arxası yerə əyilir, bucurqad maşını trosla çəkir, platforma maşınla birgə yerinə qayıdır.
   Hesab evakuatorun öz koordinatlarındadır (z irəli, x sola). Yer platformanın səthi ilə ZG nöqtəsində görüşür ---------- */
const PY=1.12,PZ=-3.3,DT=.0925,SL=2.4,TH=.231,TT=Math.tan(TH),ZG=PZ-(PY+DT/Math.cos(TH))/TT,TD=2.8,TC=1,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),yAt=z=>Math.max(0,z-ZG)*TT;
const flat=(w,d,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),c);m.renderOrder=-8;return m};
/* yerdə evakuatorun dayanacağı düzbucaqlı və istiqamət oxu */
const spot=()=>{const g=new T.Group,m=new T.MeshBasicMaterial({color:0xffd21f,blending:T.CustomBlending,opacity:.85,depthWrite:false}),p=(w,d,x,z,h=0)=>{const q=flat(w,d,m);q.position.set(x,.07,z);q.rotation.y=h;g.add(q)};for(const s of[-1,1]){p(.34,9,s*1.7,0);p(3.74,.34,0,s*4.5);p(.4,2.2,s*.62,2,-s*.72)}const f=m.clone();f.opacity=.32;const q=flat(3.1,8.7,f);q.position.y=.06;g.add(q);g.m={color:{setHex:h=>{m.color.setHex(h);f.color.setHex(h)}}};return g};
const triG=()=>{const g=new T.Group;for(const [r0,r1,c,y] of[[.3,.42,0xe01818,0],[0,.3,0xf4f4f4,.001]]){const m=new T.Mesh(new T.RingGeometry(r0,r1,3,1).rotateZ(Math.PI/2),new T.MeshBasicMaterial({color:c,side:2}));m.position.z=y;g.add(m)}return g};
/* xarab maşının yanıb-sönən qəza işıqları */
const hazM=new T.MeshBasicMaterial({color:0xff9a1a}),hazard=sp=>{const g=new T.Group;for(const x of[-1,1])for(const z of[-1,1]){const m=new T.Mesh(new T.BoxGeometry(.16,.07,.05),hazM);m.position.set(x*(sp.hw-.24),.72,z*(sp.hl+.01));g.add(m)}return g};
const brk=(j,b,c,k,sp,addCol,colDel)=>{const o={x:b.x,z:b.z,y:0,hw:sp.hw,hd:sp.hl,b:{x:b.x,z:b.z,h:b.h,hw:sp.hw,hl:sp.hl}},t=triG(),q=spot(),hz=hazard(sp);addCol(o);c.gr.add(hz);
  j.bc={c,k,sp,x:b.x,z:b.z,h:b.h,w:sp.hl*.6,sp0:q,hz,rm:()=>{colDel(o);scene.remove(t);scene.remove(q);j.bc.rm=()=>{}}};c.gr.position.set(b.x,0,b.z);c.gr.rotation.set(0,b.h,0,'YXZ');
  q.position.set(b.p.sx,0,b.p.sz);q.rotation.y=b.h;scene.add(q);
  t.position.set(b.x-Math.sin(b.h)*(sp.hl+4),.24,b.z-Math.cos(b.h)*(sp.hl+4));t.rotation.set(-.15,b.h+Math.PI,0,'YXZ');scene.add(t)};
/* xarab maşın evakuatora görə haradadır */
const rel=b=>{const p=K.pl,s=Math.sin(p.h),c=Math.cos(p.h),dx=b.x-p.x,dz=b.z-p.z;return{x:dx*c-dz*s,z:dx*s+dz*c,h:angd(p.h,b.h)}};
/* yükləmək üçün yer uyğundursa boş mətn, deyilsə sürücüyə göstəriş */
const zone=j=>{const b=j.bc;if(!b||!K.pv||!K.pv.dk)return'-';const r=rel(b),z1=ZG-b.sp.hl,w=Math.abs(r.h)>.6?'Evakuatoru maşının qabağında düz saxla':r.z>z1+.1?'Bir az irəli sür':r.z<z1-8.5?'Bir az geri ver':Math.abs(r.x)>2.7?'Maşının qabağına düz dayan':'';b.sp0.m.color.setHex(w?0xffd21f:0x36d36b);return w};
/* platforma: k 0 yığılıb, 1 yerdədir */
const deck=k=>{const v=K.pv,d=v&&v.dk;if(!d)return;const s=SL*sm(k/.6);d.pv.rotation.x=-TH*sm((k-.35)/.65);d.sl.position.z=-PZ-s;v.rmp.rotation.x=-Math.PI/2*sm((k-.12)/.5)};
/* maşın ya platformanın üstündədir (onunla birgə hərəkət edir), ya da evakuatorun arxasında yerdə və maili səthdə */
const zD=b=>1.25-b.sp.hl,onDeck=b=>{const g=b.c.gr;K.pv.dk.sl.add(g);g.position.set(0,PY+DT-.0025,zD(b));g.rotation.set(0,0,0)};
const put=(b,x,z,h,v)=>{const g=b.c.gr,w=b.w,zc=z-w*Math.cos(h),f=yAt(z),r=yAt(zc-w*Math.cos(h));if(g.parent!==K.pv.gr)K.pv.gr.add(g);g.position.set(x-w*Math.sin(h),(f+r)/2,zc);g.rotation.set(-Math.atan2(f-r,2*w),h,0,'YXZ');b.c.spin=(b.c.spin||0)+v/(b.c.r||.33);for(const q of b.c.ws||[])q.q.rotation.x=b.c.spin};
/* ön oxun yerinin sonu: maşın əyilmiş platformada tam yuxarıdadır */
const zTop=b=>{const q=zD(b)-PZ-SL;return PZ+q*Math.cos(TH)-DT*Math.sin(TH)+b.w},zEnd=b=>ZG-b.sp.hl-.7+b.w;
/* tros: bucurqaddan maşının qarmağına */
const V1=new T.Vector3,V2=new T.Vector3,cabM=new T.MeshStandardMaterial({color:0x2a2d31,metalness:.6,roughness:.45}),cabG=new T.CylinderGeometry(.022,.022,1,6).rotateX(Math.PI/2).translate(0,0,.5);
const cable=(b,k)=>{if(k<=0){b.cb&&b.cb.parent&&b.cb.parent.remove(b.cb);return}if(!b.cb){b.cb=new T.Mesh(cabG,cabM);b.cb.castShadow=true}const G=K.pv.gr;if(b.cb.parent!==G)G.add(b.cb);G.updateWorldMatrix(true,true);K.pv.dk.sl.localToWorld(V1.set(0,1.36,1.28));b.c.gr.localToWorld(V2.set(0,.34,b.sp.hl-.02));G.worldToLocal(V1);G.worldToLocal(V2);V2.lerpVectors(V1,V2,k);b.cb.position.copy(V1);b.cb.scale.set(1,1,V1.distanceTo(V2));b.cb.lookAt(G.localToWorld(V2))};
/* gözləmənin uzunluğu çəkiləcək yoldan asılıdır. d: 1 yükləmə, −1 endirmə */
const prep=(j,d)=>{const b=j.bc;b.rm();b.snd=0;b.lt=0;if(d<0){b.F={x:0,z:zTop(b)};b.t1=Math.abs(zTop(b)-zEnd(b))/2.3;return TD+b.t1+TD+.3}
  const r=rel(b),s=Math.sin(r.h),c=Math.cos(r.h);b.F={x:r.x+b.w*s,z:r.z+b.w*c};b.R={x:r.x-b.w*s,z:r.z-b.w*c};b.z0=b.F.z;b.t1=(zTop(b)-b.z0)/2.3;return TD+TC+b.t1+TD+.3};
const tow=(j,d,t,dt)=>{const b=j.bc,p=K.pv;if(!b||!p||!p.dk)return;b.snd-=dt;const snd=(f,v)=>{if(b.snd<=0){b.snd=.22;K.noise(v,.3,f)}},t0=TD+(d>0?TC:0),q=(t-t0)/b.t1,F=b.F;
  if(t<TD){deck(t/TD);snd(230,.07);if(d<0)onDeck(b);cable(b,d<0?1:0);return}
  if(q<0){deck(1);cable(b,sm((t-TD)/(TC*.9)));return}
  if(q<1){deck(1);snd(520,.045);const a=zTop(b),z=d>0?b.z0+(a-b.z0)*sm(q):a+(zEnd(b)-a)*sm(q),v=z-F.z;
    if(d<0){F.z=z;put(b,0,z,0,v)}else{/* ön ox trosun ardınca gedir, arxa ox onun izinə düşür, ona görə maşın özü düzəlir */for(let n=Math.max(1,Math.ceil(v/.08)),i=0;i<n;i++){F.z+=v/n;F.x-=F.x*v/n/3;const x=F.x-b.R.x,y=F.z-b.R.z,l=hyp(x,y)||1;b.R.x=F.x-x/l*2*b.w;b.R.z=F.z-y/l*2*b.w}const e=1-sm((q-.65)/.33);put(b,F.x*e,F.z,Math.atan2(F.x-b.R.x,F.z-b.R.z)*e,v)}
    cable(b,1);return}
  const k=1-(t-t0-b.t1)/TD;if(d>0)onDeck(b);else put(b,0,zEnd(b),0,0);deck(k);if(k>0)snd(230,.07);cable(b,d>0?1:0)};
/* yük evakuatoru ağırlaşdırır */
const load=(on,b)=>{const p=K.pl;if(on){b.a0=[p.acc,p.brk];p.acc*=.8;p.brk*=.85;p.ld=1}else if(b.a0){[p.acc,p.brk]=b.a0;b.a0=null;p.ld=0}};
const on=j=>{const b=j.bc;if(!b||!K.pv||!K.pv.dk)return;b.rm();deck(0);onDeck(b);cable(b,1);load(1,b)};
/* iş bitdi: çatdırılan maşın servisdə qalır (parkAdd üçün qaytarılır), qalan hallarda silinir */
const end=(j,ok)=>{const b=j&&j.bc;if(!b)return null;b.rm();j.bc=null;const g=b.c.gr,p=K.pl;if(K.pv&&K.pv.dk){if(ok)put(b,0,zEnd(b),0,0);deck(0);cable(b,0);if(p)load(0,b)}g.remove(b.hz);
  if(ok&&K.pv&&K.pv.dk){const z=zEnd(b)-b.w;scene.add(g);b.x=p.x+Math.sin(p.h)*z;b.z=p.z+Math.cos(p.h)*z;b.h=p.h;g.position.set(b.x,p.y||0,b.z);g.rotation.set(0,b.h,0,'YXZ');return b}g.parent&&g.parent.remove(g);return null};

/* ---------- "İşlər" pəncərəsi ---------- */
const num=(k,n)=>k=='km'?Math.floor(n):Math.round(n);
const show=(L,D)=>{const n=lvl(),x=xp(),a=at(n),b=at(n+1),top=n>=MAX;L.innerHTML=`<div class="licT"><b>Səviyyə ${n} · ${NAME[n-1]}</b><span>${top?'ən yüksək':x-a+' / '+(b-a)}</span></div><div class="licK"><i style="width:${top?100:Math.round((x-a)/(b-a)*100)}%"></i></div>`+(n>1?`<span>İşlərin qazancı +${(n-1)*4}%</span>`:'');
  const d=day(),s=streak();D.innerHTML=`<div class="licT"><b>Bugünkü tapşırıqlar</b><span>${s>1?s+' gün dalbadal':''}</span></div><ul>`+d.t.map(t=>{const q=DAY[t.k];return`<li${t.ok?' class="ok"':''}><span>${t.ok?'✓ ':''}${q[3]}</span><b>${t.ok?'+'+q[2]+' ₼':num(t.k,t.n)+' / '+q[1]+' · '+q[2]+' ₼'}</b></li>`}).join('')+'</ul>'};
return{lvl,xp,open,need,mul,add,day,ev,job,tick,race,prizes,prize,cup,brk,zone,prep,tow,on,end,show,Q,DAY,at}};
