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
let kmA=0;
const tick=(dt,drv)=>{if(drv){kmA+=Math.abs(K.pl.vf)*dt/S/1000;if(kmA>.1){ev('km',kmA);kmA=0}}
  if(Q.length&&K.msgT<=0){const q=Q.shift();ding(523,659,784,1047);say(q[0],q[1],2.6)}
  const a=K.pv&&K.pv.amb;if(a){const f=K.clock*2.2%1;a[0].emissiveIntensity=f<.3?2.2:.15;a[1].emissiveIntensity=f>.5&&f<.8?2.2:.15}};

/* ---------- küçə yarışı: mükafat yerə, çətinliyə və marşrutun uzunluğuna görə ---------- */
const PL=[1,.5,.25,0],DF=[.7,1,1.4],CUP=100,r5=x=>Math.round(x/5)*5,prize=(b,p,d)=>r5(b*(PL[p-1]||0)*(DF[d]||1)),cup=i=>!!(C().cup&&C().cup[i]);
const prizes=(i,d,b)=>'Mükafat: '+[1,2,3].map(p=>p+'-ci yer '+prize(b,p,d)+' ₼').join(', ').replace('3-ci','3-cü')+'.'+(cup(i)?'':' İlk qələbəyə kubok və +'+CUP+' ₼.');
const race=(i,p,d,b)=>{kInit();const c=C();let m=prize(b,p,d),t='';if(p==1&&!cup(i)){c.cup={...c.cup,[i]:1};m+=CUP;t=' Marşrutun kuboku sənindir 🏆'}if(m)kPay(m);save();
  return[(m?'Mükafat: +'+m+' ₼.':'Mükafat ilk üç yerə verilir.')+t+' Cəmi: '+c.cash+' ₼.',...drain()].join('\n')};

/* ---------- evakuator: yerdəki maşın → pillə → meydança. Vəziyyət yalnız u-dan (0 yerdə, 1 yüklənib) asılıdır ---------- */
const DK=1.21,TZ=-3.9,RL=1.7,sm=x=>x*x*(3-2*x),triG=()=>{const g=new T.Group;for(const [r0,r1,c,y] of[[.3,.42,0xe01818,0],[0,.3,0xf4f4f4,.001]]){const m=new T.Mesh(new T.RingGeometry(r0,r1,3,1).rotateZ(Math.PI/2),new T.MeshBasicMaterial({color:c,side:2}));m.position.z=y;g.add(m)}return g};
const brk=(j,b,c,k,sp,addCol,colDel)=>{const o={x:b.x,z:b.z,y:0,hw:sp.hw,hd:sp.hl,b:{x:b.x,z:b.z,h:b.h,hw:sp.hw,hl:sp.hl}},t=triG();addCol(o);
  j.bc={c,k,sp,x:b.x,z:b.z,h:b.h,u:0,t,rm:()=>{colDel(o);scene.remove(t);j.bc.rm=()=>{}}};c.gr.position.set(b.x,0,b.z);c.gr.rotation.set(0,b.h,0,'YXZ');
  t.position.set(b.x-Math.sin(b.h)*(sp.hl+4),.24,b.z-Math.cos(b.h)*(sp.hl+4));t.rotation.set(-.15,b.h+Math.PI,0,'YXZ');scene.add(t)};
const zDeck=b=>1.5-b.sp.hl,zTail=b=>TZ-RL-b.sp.hl;
/* truckın öz koordinatlarında: z boyunca mövqe → hündürlük və mail */
const rail=(b,z)=>{const y=q=>clamp((q-(TZ-RL))/RL,0,1)*DK,w=b.sp.hl*.6,f=y(z+w),r=y(z-w);return[(f+r)/2,-Math.atan2(f-r,2*w)]};
const ramp=k=>{const r=K.pv&&K.pv.rmp;if(r)r.rotation.x=-sm(clamp(k,0,1))*2.17};
const onBody=(b,v)=>{const g=b.c.gr;if(v&&g.parent!==K.pv.body){K.pv.body.add(g);g.position.set(0,DK,zDeck(b));g.rotation.set(0,0,0)}else if(!v&&g.parent!==scene)scene.add(g)};
/* d: 1 yükləmə, −1 endirmə; f: gözləmənin payı 0..1. Yarımçıq qalsa maşın yerinə qayıdır */
const tow=(j,d,f,dt)=>{const b=j.bc,p=K.pl;if(!b||!K.pv||!K.pv.rmp)return;const to=d>0?f:1-f;b.u+=clamp(to-b.u,-dt*.8,dt*.8);const u=b.u;
  if(u>=.999&&d<0){onBody(b,1);return ramp(0)}
  onBody(b,0);const g=b.c.gr,s=Math.sin(p.h),c=Math.cos(p.h),zt=zTail(b),A=.3;ramp(u<.15?u/.15:u>.9?(1-u)/.1:1);
  let z=zt,y=0,t=0;if(u>A){z=zt+(zDeck(b)-zt)*sm((u-A)/(1-A));[y,t]=rail(b,z)}
  let x=p.x+s*z,w=p.z+c*z,h=p.h;if(u<A&&d>0){const q=sm(u/A);x=b.x+(x-b.x)*q;w=b.z+(w-b.z)*q;h=b.h+angd(b.h,p.h)*q}
  g.position.set(x,(p.y||0)+y,w);g.rotation.set(t,h,0,'YXZ')};
const on=j=>{const b=j.bc;if(!b)return;b.rm();b.u=1;onBody(b,1);ramp(0)};
/* iş bitdi: çatdırılan maşın servisdə qalır (parkAdd üçün qaytarılır), qalan hallarda silinir */
const end=(j,ok)=>{const b=j&&j.bc;if(!b)return null;b.rm();j.bc=null;const g=b.c.gr;if(ok&&K.pv&&K.pv.rmp){const p=K.pl,z=zTail(b);scene.add(g);b.x=p.x+Math.sin(p.h)*z;b.z=p.z+Math.cos(p.h)*z;b.h=p.h;g.position.set(b.x,p.y||0,b.z);g.rotation.set(0,b.h,0,'YXZ');return b}g.parent&&g.parent.remove(g);return null};

/* ---------- "İşlər" pəncərəsi ---------- */
const num=(k,n)=>k=='km'?Math.floor(n):Math.round(n);
const show=(L,D)=>{const n=lvl(),x=xp(),a=at(n),b=at(n+1),top=n>=MAX;L.innerHTML=`<div class="licT"><b>Səviyyə ${n} · ${NAME[n-1]}</b><span>${top?'ən yüksək':x-a+' / '+(b-a)}</span></div><div class="licK"><i style="width:${top?100:Math.round((x-a)/(b-a)*100)}%"></i></div>`+(n>1?`<span>İşlərin qazancı +${(n-1)*4}%</span>`:'');
  const d=day(),s=streak();D.innerHTML=`<div class="licT"><b>Bugünkü tapşırıqlar</b><span>${s>1?s+' gün dalbadal':''}</span></div><ul>`+d.t.map(t=>{const q=DAY[t.k];return`<li${t.ok?' class="ok"':''}><span>${t.ok?'✓ ':''}${q[3]}</span><b>${t.ok?'+'+q[2]+' ₼':num(t.k,t.n)+' / '+q[1]+' · '+q[2]+' ₼'}</b></li>`}).join('')+'</ul>'};
return{lvl,xp,open,need,mul,add,day,ev,job,tick,race,prizes,prize,cup,brk,tow,on,end,show,Q,DAY,at}};
