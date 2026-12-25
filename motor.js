/* MOTOR: mühərrik və siqnal səsləri. Səs faylı yoxdur: hər maşının səsi öz mühərrikinin quruluşundan hesablanır
   (silindrlərin alışma sırası, egzoz borusunun əks-sədası, səsboğan, sorma, klapan və dizel tıqqıltısı).
   Hesablama ayrıca axında (Worker) gedir, bu fayl həm oyunda, həm Worker-də işləyir. */
(()=>{
const ev=(n,o=0)=>Array.from({length:n},(_,i)=>o+i*720/n);
/* fa: alışma bucaqları (720° dövr), bk: egzoz qolu, hd: qolların uzunluq fərqi (ms), L: boru (m), r: əks-səda, mf: səsboğan (Hz),
   fm: rezonanslar [Hz, Q, güc], bl: egzoz küyü, nk: sorma [güc, Hz], me: klapan, ds: dizel tıqqıltısı, jt: nizamsızlıq,
   dr: kəskinlik, rd: bas kəsimi (Hz), lv: ucalıq, tb: turbo, pop: qaz buraxanda partlayış, wb: boş dövrədə titrəmə, wh: dişli zümzüməsi [[tərtib, güc]], s2: ikitaktlı, hn: siqnal */
const D={L:2.2,r:.55,mf:1500,fm:[[180,1.4,.8],[520,2,.5],[1300,2,.25]],bl:.25,nk:[.35,420],me:.05,ds:0,jt:.05,dr:1.4,lv:1,tb:0,pop:0,wb:.006,rd:330,hn:'car'};
const V8X=[0,90,180,270,360,450,540,630],V8B=[0,1,0,0,1,0,1,1];
const P={
 i4:{fa:ev(4),hd:[0,.25,.2,.05]},
 i4t:{fa:ev(4),hd:[0,.2,.15,.05],mf:1700,tb:.6,nk:[.45,520],fm:[[210,1.6,1],[640,2.2,.6],[1500,2,.3]],lv:1.02},
 hot:{fa:ev(4),hd:[0,.5,.35,.1],mf:2600,r:.68,L:1.7,tb:.9,pop:.6,dr:2.3,bl:.4,nk:[.6,560],fm:[[240,2,1.1],[780,2.4,.8],[1900,2,.45]],lv:1.12},
 i3:{fa:ev(3),hd:[0,.7,.3],jt:.07,L:1.9,mf:1700,tb:.5,fm:[[160,1.8,1.1],[430,2.4,.8],[1150,2,.35]],wb:.01},
 i5:{fa:ev(5),hd:[0,.6,.2,.9,.4],L:1.6,r:.68,mf:2600,tb:.8,pop:.4,dr:2.1,bl:.32,fm:[[290,2,1],[720,2.6,.9],[1700,2,.4]],lv:1.1},
 i6:{fa:ev(6),hd:[0,.12,.05,.15,.08,.1],L:1.9,mf:2000,tb:.5,dr:1.5,me:.03,jt:.03,fm:[[260,1.6,.9],[690,2,.7],[1700,2,.3]],lv:1.02},
 v6:{fa:ev(6),bk:[0,1,0,1,0,1],hd:[0,.5,.1,.7,.2,.6],L:2,mf:1900,dr:1.6,jt:.04,fm:[[210,1.6,1],[560,2,.7],[1500,2,.3]]},
 v6s:{fa:ev(6),bk:[0,1,0,1,0,1],hd:[0,.9,.2,1.1,.3,.8],L:1.5,r:.7,mf:3000,dr:2.5,bl:.35,tb:.5,pop:.6,fm:[[250,2,1.1],[830,2.4,.9],[2100,2,.45]],lv:1.14},
 v6d:{fa:ev(6),bk:[0,1,0,1,0,1],hd:[0,.5,.1,.7,.2,.6],L:2.6,mf:1500,ds:.45,me:.08,tb:.7,nk:[.35,340],fm:[[130,1.5,1.2],[380,2,.8],[1000,2,.55]]},
 f6:{fa:ev(6),bk:[0,1,0,1,0,1],hd:[0,1.5,.4,1.9,.8,1.2],L:1.25,r:.74,mf:3600,dr:2.4,me:.12,bl:.38,pop:.35,nk:[.75,640],fm:[[320,2,1],[920,2.8,1.1],[2500,2.2,.6]],lv:1.14},
 v8:{fa:V8X,bk:V8B,hd:[0,.4,.9,.2,.6,1.1,.3,.8],L:2.4,mf:1900,dr:1.6,jt:.06,fm:[[125,1.6,1.3],[340,2,.8],[1000,2,.55]],lv:1.05},
 mus:{rd:260,fa:V8X,bk:V8B,hd:[0,.7,1.5,.3,1,1.9,.5,1.3],L:2.1,r:.72,mf:2700,dr:2.8,jt:.11,bl:.42,pop:.8,wb:.018,nk:[.6,380],fm:[[110,2,1.5],[290,2.2,1.1],[820,2,.6],[2000,2,.3]],lv:1.2,hn:'big'},
 v10:{fa:[0,54,144,198,288,342,432,486,576,630],bk:[0,1,0,1,0,1,0,1,0,1],hd:[0,.2,.1,.3,.05,.25,.1,.2,.15,.3],L:.95,r:.78,mf:5200,dr:3,me:.05,bl:.3,pop:.7,nk:[.8,780],fm:[[420,2,.8],[1150,2.6,1.1],[2700,2.4,.8]],lv:1.2,hn:'big'},
 v12:{fa:ev(12),bk:[0,1,0,1,0,1,0,1,0,1,0,1],hd:[0,.3,.1,.35,.05,.25,.1,.3,.15,.2,.05,.3],L:1.4,r:.66,mf:2900,dr:1.9,me:.02,jt:.03,fm:[[300,1.8,.9],[860,2.2,.9],[2000,2,.4]],lv:1.06,hn:'big'},
 v12q:{fa:ev(12),bk:[0,1,0,1,0,1,0,1,0,1,0,1],hd:[0,.1,.05,.1,.05,.1,0,.1,.05,.1,0,.1],L:2.8,r:.4,mf:900,dr:1.1,me:.015,jt:.02,bl:.15,fm:[[140,1.2,.9],[420,1.5,.6],[1000,2,.3]],lv:.82,hn:'big'},
 old:{fa:ev(4),hd:[0,.9,.6,.2],L:2.5,r:.62,mf:2100,dr:2.2,jt:.13,me:.16,bl:.42,wb:.022,nk:[.55,300],fm:[[150,2,1],[410,2.6,.9],[1250,2.4,.6]],hn:'thin'},
 tw:{fa:ev(2),hd:[0,.4],L:1.5,r:.62,mf:1900,dr:1.9,jt:.1,me:.2,bl:.35,wb:.018,fm:[[190,2,1],[560,2.6,.9],[1600,2,.5]],lv:.95,hn:'thin'},
 d4:{fa:ev(4),hd:[0,.3,.2,.1],L:2.7,mf:1500,ds:.8,me:.12,tb:.45,jt:.07,nk:[.3,300],fm:[[120,1.6,1.2],[350,2,.9],[900,2,.7]],wb:.01},
 van:{fa:ev(4),hd:[0,.3,.2,.1],L:3.2,mf:1400,ds:1,me:.14,tb:.8,jt:.08,nk:[.35,260],fm:[[95,1.6,1.3],[290,2,1],[780,2,.85]],wb:.012,lv:1.04,hn:'big'},
 trk:{rd:220,fa:ev(6),hd:[0,.4,.2,.5,.3,.1],L:3.8,r:.6,mf:1400,ds:1.2,me:.16,tb:1.4,jt:.07,bl:.45,nk:[.45,210],fm:[[72,1.6,1.4],[190,2,1.2],[520,2,1],[1300,2,.6]],wh:[[17.5,.05]],wb:.01,lv:1.15,hn:'air'},
 gas:{fa:ev(6),hd:[0,.3,.2,.4,.3,.1],L:3.6,r:.5,mf:1400,ds:.12,me:.08,tb:.9,jt:.05,bl:.4,nk:[.5,230],fm:[[80,1.5,1.3],[230,2,1],[610,2,1],[1250,2,.55]],wh:[[21.5,.07]],lv:1.02,hn:'bus'},
 f1:{fa:[0,90,240,330,480,570],hd:[0,.1,.05,.12,.03,.1],L:.8,r:.76,mf:6500,dr:3.2,bl:.3,tb:1,pop:.5,nk:[.5,900],fm:[[520,2,.8],[1400,2.6,1],[3200,2.4,.7]],lv:1.2},
 m270:{fa:[0,270],hd:[0,.3],L:1.1,r:.72,mf:3000,dr:2.4,jt:.08,me:.12,bl:.4,pop:.3,nk:[.6,620],fm:[[210,2,1.1],[620,2.4,1],[1900,2.2,.5]],wb:.014,hn:'moto'},
 mi4:{fa:ev(4),hd:[0,.12,.08,.03],L:.75,r:.78,mf:5600,dr:2.8,me:.1,bl:.3,pop:.5,nk:[.9,950],fm:[[480,2,.8],[1350,2.8,1.1],[3100,2.4,.8]],lv:1.35,hn:'moto'},
 m360:{fa:[0,360],hd:[0,.2],L:1.3,r:.72,mf:2700,dr:2.6,jt:.1,me:.16,bl:.45,nk:[.6,480],fm:[[170,2.2,1.2],[480,2.6,1],[1500,2.2,.5]],wb:.016,hn:'moto'},
 vtw:{rd:240,fa:[0,315],hd:[0,.6],L:1.7,r:.7,mf:2500,dr:2.4,jt:.12,me:.14,bl:.42,wb:.028,nk:[.5,300],fm:[[95,2.2,1.5],[260,2.4,1.2],[760,2,.95],[1500,2,.4]],lv:1.1,hn:'moto'},
 cho:{rd:240,fa:[0,315],hd:[0,.9],L:1.05,r:.8,mf:3200,dr:3.6,jt:.17,me:.12,bl:.6,pop:.7,wb:.04,nk:[.4,280],fm:[[88,2.4,1.6],[230,2.6,1.3],[640,2.2,.9],[2100,2,.45]],lv:1.2,hn:'moto'},
 mf6:{fa:ev(6),bk:[0,1,0,1,0,1],hd:[0,.6,.2,.8,.3,.5],L:1.8,mf:1500,dr:1.4,me:.06,jt:.03,fm:[[190,1.6,1],[520,2,.8],[1400,2,.3]],lv:.95,hn:'moto'},
 box:{fa:[0,360],bk:[0,1],hd:[0,1.4],L:1.6,r:.66,mf:2100,dr:2,jt:.09,me:.24,bl:.36,nk:[.6,360],fm:[[130,2,1.3],[370,2.4,1.1],[1150,2.2,.8]],wb:.018,hn:'moto'},
 m1:{fa:[0],L:1.15,r:.76,mf:3600,dr:3,jt:.12,me:.18,bl:.5,pop:.6,wb:.03,nk:[.7,520],fm:[[180,2.4,1.3],[520,2.8,1.1],[1700,2.4,.7]],lv:1.1,hn:'moto'},
 scu:{fa:[0],L:1,r:.55,mf:1700,dr:1.7,jt:.07,me:.2,bl:.3,nk:[.5,480],fm:[[230,2,1],[700,2.4,.8],[1800,2,.4]],wb:.02,lv:.9,wh:[[11.3,.05]],hn:'moped'},
 s2:{fa:[0],s2:1,L:.62,r:.8,mf:4200,dr:3,jt:.2,me:.16,bl:.65,nk:[.6,700],fm:[[430,3.2,1.3],[980,3.6,1.2],[2300,3,.8]],wb:.045,lv:.95,hn:'moped'},
 thu:{rd:240,fa:[0],L:1.7,r:.78,mf:2700,dr:3,jt:.16,me:.26,bl:.5,wb:.045,nk:[.5,260],fm:[[84,2.6,1.7],[240,2.8,1.3],[700,2.2,1.2],[1500,2,.6]],lv:1.12,hn:'moto'},
 mp4:{fa:ev(4),hd:[0,.4,.2,.1],L:1.3,r:.66,mf:2500,dr:1.9,me:.1,bl:.3,nk:[.6,620],fm:[[300,2,1],[840,2.4,.9],[2100,2,.4]],hn:'moto'},
 /* elektrik: [tərtib, güc]: motorun və reduktorun zümzüməsi */
 ev1:{el:[[8,1],[16,.35],[9.6,.5],[48,.1]],lv:.9},ev2:{el:[[6,1],[7.1,.7],[24,.22],[36,.12]],lv:1,hn:'big'},ev3:{el:[[10,.7],[13,1],[40,.2]],lv:1,hn:'big'},
 ev4:{el:[[12,1],[24,.4],[30,.25]],lv:1},ev5:{el:[[14,1],[21,.6],[7,.3]],lv:.8,hn:'thin'},evb:{el:[[5,1],[10,.5],[11.7,.55],[35,.12]],lv:1.1,hn:'bus'},evt:{el:[[7,1],[9,.6],[28,.2]],lv:.9}};
const KEY={x_rod:'v12',x_bsuv:'v6d',x_spr:'i5',x_ksuv:'i4t',x_dus:'d4',x_ail:'i4',x_seh:'i3',x_el:'ev1',x_uni:'i6',x_van:'van',x_pik:'ev2',x_cyb:'ev3',v_biz:'v6',v_sed:'v6s',v_lim:'v12q',v_off:'v8',v_arx:'f6',v_mus:'mus',v_hat:'hot',v_ret:'tw',v_elf:'ev4',v_sup:'v10',v_pik:'v8',v_70:'old',taksi:'d4',taksiE:'evt',
 sedan:'i6',bsed:'v6',lux:'v12q',kupe:'f6',jiquli:'old',suv:'v6d',hecbek:'i4',pikap:'d4',miniven:'i4',polis:'v6s',mini:'ev5',bus:'gas',busE:'evb',tyard:'van',f1:'f1',
 m_nak:'m270',m_spo:'mi4',m_caf:'m360',m_cru:'vtw',m_cho:'cho',m_tur:'mf6',m_adv:'box',m_end:'m1',m_sku:'scu',m_mop:'s2',m_vin:'thu',m_pol:'mp4'};
const prof=k=>({...D,...P[KEY[k]||(k.startsWith('yuk')?'trk':'i4')]});
/* ---------- HESABLAMA ---------- */
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* zolaq filtri; massiv dairəvidir: ikinci dövrə saxlanır ki, təkrarda çıqqıltı olmasın */
const bpf=(x,f,Q,sr,out,g)=>{const w=2*Math.PI*Math.min(f,sr*.45)/sr,a=Math.sin(w)/(2*Q),a0=1/(1+a),b=a*a0,c1=-2*Math.cos(w)*a0,c2=(1-a)*a0,N=x.length;let x1=0,x2=0,y1=0,y2=0;for(let k=0;k<2;k++)for(let i=0;i<N;i++){const y=b*(x[i]-x2)-c1*y1-c2*y2;x2=x1;x1=x[i];y2=y1;y1=y;if(k)out[i]+=y*g}};
const lpf=(x,f,sr)=>{const a=1-Math.exp(-2*Math.PI*f/sr),N=x.length;let y=0;for(let k=0;k<2;k++)for(let i=0;i<N;i++){y+=(x[i]-y)*a;if(k)x[i]=y}};
const hpf=(x,f,sr)=>{const a=1-Math.exp(-2*Math.PI*f/sr),N=x.length;let y=0;for(let k=0;k<2;k++)for(let i=0;i<N;i++){y+=(x[i]-y)*a;if(k)x[i]-=y}};
/* telefon dinamikinin eşitdirdiyi hissəyə görə bərabərləşdirmə */
const norm=(x,sr,g)=>{let y=0,s=0;const a=1-Math.exp(-2*Math.PI*450/sr);for(const v of x){y+=(v-y)*a;const h=v-y;s+=h*h*1.35+.1*v*v}const k=g/Math.sqrt(s/x.length+1e-12);for(let i=0;i<x.length;i++)x[i]*=k;return x};
const loop=(p,rpm,ld,sr,dur,seed)=>{const R=rng(seed),rn=()=>R()+R()+R()-1.5;
  if(p.el){const rv=Math.max(4,Math.round(dur*rpm/60/10)*10),N=Math.round(rv*60/rpm*sr),x=new Float32Array(N);for(const [o,g] of p.el){const c=Math.round(o*rv),w=2*Math.PI*c/N,ph=R()*6,am=2*Math.PI*(1+(R()*3|0))/N;for(let i=0;i<N;i++)x[i]+=g*Math.sin(w*i+ph)*(1+.12*Math.sin(am*i))}
    const n=new Float32Array(N);for(let i=0;i<N;i++)n[i]=R()*2-1;bpf(n,rpm/60*p.el[0][0]*1.5,1.2,sr,x,.5);return{x:norm(x,sr,.2),rpm:rv*60*sr/N}}
  const CY=p.s2?360:720,cs=CY/360*60/rpm,C=Math.max(4,Math.round(dur/cs)),N=Math.round(C*cs*sr),dg=N/C/CY,n=p.fa.length,B=p.bk?2:1,e=[],q=new Float32Array(N),m=new Float32Array(N),y=new Float32Array(N);
  for(let b=0;b<B;b++)e.push(new Float32Array(N));const trim=p.fa.map(()=>1+rn()*p.jt*.8),W=Math.max((ld?17:27)*dg,sr*.00022),HL=Math.min(175,CY*.45)*dg,hot=ld?1:.42,jt=p.jt*(ld?1:2.4);
  for(let c=0;c<C;c++)for(let i=0;i<n;i++){const t0=(c*CY+p.fa[i])*dg+(p.hd?p.hd[i]:0)*sr/1e3+rn()*jt*4*dg,A=hot*trim[i]*Math.max(.15,1+rn()*jt*1.6),E=e[p.bk?p.bk[i]:0],s0=Math.ceil(t0),M=Math.max(HL,W*7)|0;
    for(let k=0;k<M;k++){const u=s0+k-t0,z=u/W,s=z<12?z*Math.exp(1-z):0,h=u<HL?Math.sin(Math.PI*u/HL):0;E[(s0+k)%N]+=A*(s+.22*h+(R()*2-1)*p.bl*(s*.8+.12*h))}
    /* sorma: növbəti taktda hava axını */const t1=Math.floor((c*CY+p.fa[i]+CY*.42)*dg),M1=150*dg|0,qa=(ld?1:.16)*(1+rn()*.2);for(let k=0;k<M1;k++){const h=Math.sin(Math.PI*k/M1);q[(t1+k)%N]+=qa*h*(h+(R()*2-1)*.9)}
    /* klapan və dizel tıqqıltısı */for(const [d,g] of[[CY*.3,1],[CY*.72,.7]]){const t2=Math.floor((c*CY+p.fa[i]+d)*dg+rn()*2*dg),M2=sr*.0035|0,ga=g*(1+rn()*.5);for(let k=0;k<M2;k++)m[(t2+k)%N]+=ga*(R()*2-1)*Math.exp(-k/M2*5)*p.me*2.4}
    if(p.ds){const t3=Math.floor((c*CY+p.fa[i]-14)*dg+CY*dg),M3=sr*.007|0,ga=p.ds*(ld?.95:.75)*(1+rn()*.55);for(let k=0;k<M3;k++)m[(t3+k)%N]+=ga*Math.exp(-k/M3*5.5)*(.6*Math.sin(2*Math.PI*1650*k/sr)+.45*Math.sin(2*Math.PI*2700*k/sr+1)+(R()*2-1)*.55)}}
  /* egzoz borusu: açıq ucdan tərs əks-səda (isti qazda səs ~520 m/s) */
  for(let b=0;b<B;b++){const E=e[b],dl=Math.max(2,Math.round(2*p.L*(b?1.07:1)/520*sr)),Z=new Float32Array(dl);let j=0,l=0;for(let k=0;k<3;k++)for(let i=0;i<N;i++){l+=(Z[j]-l)*.62;const v=E[i]-p.r*l;Z[j]=v;j=j+1==dl?0:j+1;if(k==2)y[i]+=v}}
  let pk=0;hpf(y,45,sr);for(const v of y)pk+=v*v;pk=1/Math.sqrt(pk/N+1e-9);const o=new Float32Array(N),mf=p.mf*(ld?1:.72);for(let i=0;i<N;i++)y[i]=Math.tanh(y[i]*pk*p.dr*(ld?.62:.4));
  for(const [f,Q,g] of p.fm)bpf(y,f,Q,sr,o,g*1.5);for(let i=0;i<N;i++)o[i]+=y[i]*.38;lpf(o,mf,sr);lpf(o,mf*1.6,sr);
  /* açıq ucdan şüalanma: bas zəifləyir, orta tezliklər qabağa çıxır (telefonda da eşidilsin) */{const z=o.slice();hpf(z,p.rd,sr);for(let i=0;i<N;i++)o[i]=o[i]*.22+z[i]}
  
  const vz=new Float32Array(N);bpf(q,p.nk[1],1.5,sr,vz,1);bpf(q,p.nk[1]*2.6,2,sr,vz,.45);let ro=0,rv=0;for(const v of o)ro+=v*v;ro=Math.sqrt(ro/N);for(const v of vz)rv+=v*v;rv=ro/Math.sqrt(rv/N+1e-12)*p.nk[0]*(ld?.75:.2);for(let i=0;i<N;i++)o[i]+=vz[i]*rv;
  for(const [k,g] of p.wh||[]){const c=Math.round(k*C*CY/360),w=2*Math.PI*c/N;for(let i=0;i<N;i++)o[i]+=g*ro*4*(ld?1:.6)*Math.sin(w*i)}
  if(p.me||p.ds){const t=new Float32Array(N);bpf(m,p.ds?2100:3600,.7,sr,t,1);const g=ro*(p.ds?1.5:1.2)*Math.min(1,(ld?1500:2300)/rpm+.25);for(let i=0;i<N;i++)o[i]+=t[i]*g}
  return{x:norm(o,sr,.2),rpm:C*CY/360*60*sr/N}};
/* n nöqtədə boş dövrədən qırmızı xəttə qədər; lo: yalnız yüklü səs (trafik üçün) */
const make=(k,idle,red,n,lo)=>{const p=prof(k),a=p.el?red*.12:idle*.95,b=red*1.02,sr=lo?24e3:32e3,L=[];for(let i=0;i<n;i++){const r=a*(b/a)**(i/(n-1)),d=lo?.8:1.15,x=loop(p,r,1,sr,d,i*7+k.length*131+3);const y=lo||p.el?null:loop(p,r,0,sr,d,i*7+k.length*131+3);L.push({r:x.rpm,on:x.x,of:y&&y.x})}return{sr,L}};
/* siqnal: iki diafraqmanın tonu, buynuz rezonansı; 0.5 s-də tam dövr */
const HN={car:[[414,502],2300,.8],big:[[342,428],1800,.85],thin:[[466],2900,.7],air:[[148,186,222],900,.95],bus:[[296,372],1300,.9],moto:[[438],3000,.72],moped:[[596],3300,.6]};
const horn=k=>{const [F,pk,sl]=HN[k],sr=32e3,N=16e3,x=new Float32Array(N);F.forEach((f,j)=>{const f0=Math.round(f/2)*2;for(let h=1;h*f0<9e3;h++){const q=h*f0,g=sl**h*(.35+1.6/(1+((q-pk)/(pk*.45))**2)),w=2*Math.PI*q/sr,ph=h*h*.7+j;for(let i=0;i<N;i++)x[i]+=g*Math.sin(w*i+ph)}});return norm(x,sr,.74)};
const job=d=>d.h?{h:d.h,x:horn(d.h)}:{id:d.id,...make(d.k,d.i,d.r,d.n,d.lo)};
if(typeof window=='undefined'){self.onmessage=e=>{const r=job(e.data);self.postMessage(r,r.h?[r.x.buffer]:r.L.flatMap(l=>l.of?[l.on.buffer,l.of.buffer]:[l.on.buffer]))};return}

/* ---------- OYUN ---------- */
window.mkMotor=A=>{const {clamp,lerp,hyp,EP}=A,C=new Map,H={};const Q=[];let wk=null,bad=false,cur=null,wait=new Map;
/* növbə: hər dəfə bir hesablama, sürülən maşın trafikdən qabaq gedir. Worker cavab vermirsə, hesablama səhifədə aparılır */
const got=r=>{if(r.h)H[r.h]={x:r.x};else{const c=C.get(r.id);if(c){c.sr=r.sr;c.L=r.L}}wait.delete(r.id||r.h);if(cur&&(cur.id||cur.h)==(r.id||r.h))cur=null;next()};
const fail=()=>{bad=true;if(wk)wk.terminate();wk=null;const d=cur;cur=null;if(d)Q.unshift(d);next()};
const next=()=>{if(cur||!Q.length)return;const d=cur=Q.shift();if(!wk&&!bad)try{wk=new Worker('motor.js');wk.onmessage=e=>got(e.data);wk.onerror=fail}catch(e){bad=true}
  if(wk){wk.postMessage(d);setTimeout(()=>{if(cur===d&&wk)fail()},9000)}else setTimeout(()=>got(job(d)),0)};
const send=d=>{wait.set(d.id||d.h,d);if(d.lo)Q.push(d);else Q.unshift(d);next()};
const ep=k=>EP[k]||EP.sedan;
/* səs dəstini istə; ən köhnələr yaddaşdan silinir */
const want=(k,lo)=>{const id=(lo?'~':'')+k;let c=C.get(id);if(!c){const e=ep(k),el=!!prof(k).el;c={p:prof(k),at:0};C.set(id,c);send({id,k,i:e[1]||700,r:el?6000:e[2]||6e3,n:lo?3:el?4:7,lo})}c.at=performance.now();
  if(C.size>18){let o=null,ot=1e18;for(const [i,q] of C)if(q.L&&!q.use&&q.at<ot&&i!==id){ot=q.at;o=i}if(o)C.delete(o)}return c};
const buf=(ac,x,sr)=>{const b=ac.createBuffer(1,x.length,sr);b.getChannelData(0).set(x);return b};
/* bütün ilgəklər eyni anda başlayır və eyni nisbətdə sürətlənir: fazaları həmişə üst-üstə düşür */
const rig=(ac,c,out)=>{const g=ac.createGain();g.gain.value=0;g.connect(out);const t=ac.currentTime+.02,S=[];for(const l of c.L)for(const w of['on','of']){if(!l[w])continue;if(l[w].length!==undefined&&!(l[w] instanceof AudioBuffer))l[w]=buf(ac,l[w],c.sr);const s=ac.createBufferSource(),v=ac.createGain();s.buffer=l[w];s.loop=true;v.gain.value=0;s.connect(v);v.connect(g);s.start(t);S.push({s,v,r:l.r,w})}c.use=(c.use||0)+1;let lt=0;
  return{g,c,S,set(rpm,ld,tm){if(ac.currentTime-lt<.022)return;lt=ac.currentTime;const L=c.L;let i=0;while(i<L.length-2&&rpm>L[i+1].r)i++;const q=clamp(Math.log(Math.max(rpm,1)/L[i].r)/Math.log(L[i+1].r/L[i].r),0,1),t=ac.currentTime;for(const s of S){const j=L.findIndex(l=>l.r===s.r),a=j==i?1-q:j==i+1?q:0,b=c.L[0].of?s.w=='on'?ld:1-ld:1;s.s.playbackRate.setTargetAtTime(rpm/s.r,t,tm);const y=a*b;if(y||s.y)s.v.gain.setTargetAtTime(y,t,.03);s.y=y}},
    end(f=.12){const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,f/3);for(const s of S)s.s.stop(t+f+.1);c.use--;setTimeout(()=>g.disconnect(),(f+.4)*1e3)}}};
let me=null,mk='',rp=0,ld=0,sp=0,pg=0,popT=0,X=null,hs=null,hk='',wob=0,snT=0;
const extra=ac=>{const nz=(ty,f,Q,out)=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=A.nb;s.loop=true;q.type=ty;q.frequency.value=f;q.Q.value=Q;g.gain.value=0;s.connect(q);q.connect(g);g.connect(out);s.start(0,Math.random()*.9);return{q,g}};
  const o=ac.createOscillator(),og=ac.createGain();o.type='sine';og.gain.value=0;o.connect(og);og.connect(A.car);o.start();return{ro:nz('lowpass',380,.5,A.car),hs:nz('bandpass',950,.7,A.car),tn:nz('bandpass',5e3,5,A.car),o,og}};
const psh=(ac,g)=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime;s.buffer=A.nb;q.type='bandpass';q.Q.value=1.6;q.frequency.setValueAtTime(3400,t);q.frequency.exponentialRampToValueAtTime(1300,t+.28);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.02);v.gain.exponentialRampToValueAtTime(.0004,t+.32);s.connect(q);q.connect(v);v.connect(A.car);s.start(t,Math.random()*.6);s.stop(t+.34)};
let PB=null;const pop=(ac,g)=>{if(!PB){const n=ac.sampleRate*.09|0;PB=[0,1,2].map(k=>{const b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const u=i/ac.sampleRate;l+=((Math.random()*2-1)-l)*.35;d[i]=l*Math.exp(-u*75)*1.5+Math.sin(2*Math.PI*(105+k*30)*u)*Math.exp(-u*48)*.7}return b})}const s=ac.createBufferSource(),v=ac.createGain();s.buffer=PB[Math.random()*3|0];s.playbackRate.value=.8+Math.random()*.6;v.gain.value=g;s.connect(v);v.connect(A.car);s.start()};
/* öz maşının: k = maşın, rpm, gas 0..1, v m/s, on = eşidilir */
const own=(dt,{k,rpm,gas,v,max,shift,on,hornOn})=>{const ac=A.ac;if(!ac)return;const c=want(k),p=c.p,t=ac.currentTime,e=ep(k);if(!X&&A.nb)X=extra(ac);
  if(mk!==k||me&&me.c!==c||c.L&&!me){if(mk!==k){rp=0;ld=0;sp=0}if(me)me.end();me=c.L?rig(ac,c,A.car):null;mk=k}
  const el=!!p.el,red=el?6e3:e[2]||6e3,idle=e[1]||700,tg=el?red*clamp(v/max,0,1.05):rpm;
  /* nazim çarxı: dövrə ani sıçramır, ötürücü dəyişəndə qısa düşür */rp=rp?rp+(tg-rp)*(1-Math.exp(-dt/(shift>0?.045:el?.06:v<2?.13:.07))):tg;const lt=shift>0?.08:gas,o=ld;ld+=(lt-ld)*(1-Math.exp(-dt/(lt>ld?.05:.09)));
  const r=clamp(el?rp/red:(rp-idle)/(red-idle),0,1);wob+=(Math.random()*2-1-wob*.12)*Math.min(1,dt*60)*.5;const rr=el?Math.max(rp,40):rp*(1+p.wb*clamp(wob,-2,2)*(1-r)**3);
  if(me){me.set(rr,ld,.02);const g=el?clamp(v/3,0,1)*(.25+.75*ld)*(.35+.65*r):(.5+.5*ld)*(.6+.4*r);me.g.gain.setTargetAtTime(on?g*p.lv*GL:0,t,.05)}
  /* turbo: fit və qaz buraxılanda «pşş» */const bs=el?0:p.tb;sp+=((bs?ld*Math.min(1,r*2.2+.1):0)-sp)*(1-Math.exp(-dt/(ld>.3?.45:.2)));
  if(X){X.o.frequency.setTargetAtTime(2200+4300*sp,t,.05);X.og.gain.setTargetAtTime(on?bs*sp*sp*.0022:0,t,.06);X.tn.q.frequency.setTargetAtTime(2600+4200*sp,t,.06);X.tn.g.gain.setTargetAtTime(on?bs*sp*sp*.009:0,t,.06);
    const w=clamp(v/32,0,1.6);X.ro.g.gain.setTargetAtTime(on?.03*w**1.4:0,t,.1);X.hs.g.gain.setTargetAtTime(on?.013*w**1.7:0,t,.1);X.hs.q.frequency.setTargetAtTime(700+500*w,t,.1)}
  if(on&&bs&&pg-gas>.02&&gas<.15&&sp>.42){psh(ac,.05*Math.min(1.3,bs)*sp);sp*=.35}
  if(on&&p.pop&&gas<.1&&pg>=.1&&r>.5)popT=.25+Math.random()*.7;pg=gas;if(gas>.2)popT=0;if(popT>0){popT-=dt;if(on&&Math.random()<dt*13)pop(ac,(.03+.05*Math.random())*p.pop)}
  /* siqnal */const h=H[p.hn];if(!h){if(!wait.has(p.hn))send({h:p.hn})}else if(hk!==p.hn&&A.hG){if(hs)hs.stop();if(!(h.x instanceof AudioBuffer))h.x=buf(ac,h.x,32e3);hs=ac.createBufferSource();hs.buffer=h.x;hs.loop=true;hs.connect(A.hG);hs.start();hk=p.hn}
  if(hs&&hornOn!==own.h){own.h=hornOn;if(hornOn){hs.playbackRate.cancelScheduledValues(t);hs.playbackRate.setValueAtTime(.93,t);hs.playbackRate.setTargetAtTime(1,t,.02)}}};
const GL=.165;
/* ---------- TRAFİK: ən yaxın 4 maşın və motosikl ---------- */
const VO=[],SEEN=new Map;let lx=0,lz=0,cvx=0,cvz=0;
const like=k=>({x_ksuv:'x_ail',v_hat:'v_hat',taksi:'x_dus',x_uni:'v_biz',tyard:'x_van',polis:'v_sed',bsed:'v_biz',lux:'v_lim',taksiE:'x_el',x_cyb:'x_pik'}[k]||(k.startsWith('yuk')?'yuk_tip':k));
/* L: [{o, k, x, z, v}], on = oyun gedir */
const world=(dt,L,on)=>{const ac=A.ac;if(!ac||!A.nb||dt<=0)return;const p=A.cam.position,e=A.cam.matrixWorld.elements,t=ac.currentTime,q=1-Math.exp(-dt*6);{const a=(p.x-lx)/dt,b=(p.z-lz)/dt;if(hyp(a,b)<90){cvx+=(a-cvx)*q;cvz+=(b-cvz)*q}else cvx=cvz=0;lx=p.x;lz=p.z}
  if((snT-=dt)<=0){snT=.2;for(const c of L){c.d=hyp(c.x-p.x,c.z-p.z);const lp=prof(like(c.k));c.s=c.d/((lp.el?.45:lp.lv)*(c.k[0]=='m'?1.35:c.k.startsWith('yuk')||c.k=='bus'?1.6:1))*(VO.some(w=>w.o===c.o)?.75:1)}
    const N=on?L.filter(c=>c.d<85).sort((a,b)=>a.s-b.s).slice(0,4):[];for(let i=VO.length;i--;)if(!N.some(c=>c.o===VO[i].o&&like(c.k)===VO[i].k)){VO[i].rg.end(.35);const w=VO[i];w.ns.stop(t+.6);setTimeout(()=>w.f.disconnect(),900);VO.splice(i,1)}
    for(const c of N)if(VO.length<4&&!VO.some(w=>w.o===c.o)){const k=like(c.k),s=want(k,1);if(!s.L)continue;const f=ac.createBiquadFilter(),pn=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();f.type='lowpass';f.frequency.value=2e3;f.Q.value=.4;f.connect(pn);pn.connect(A.wld);const rg=rig(ac,s,f),ns=ac.createBufferSource(),ng=ac.createGain(),nf=ac.createBiquadFilter();ns.buffer=A.nb;ns.loop=true;nf.type='bandpass';nf.frequency.value=850;nf.Q.value=.6;ng.gain.value=0;ns.connect(nf);nf.connect(ng);ng.connect(f);ns.start(0,Math.random()*.9);VO.push({o:c.o,k,s,rg,f,pn,ns,ng,v:c.v,a:0,r:0})}}
  if(!VO.length)return;const M=new Map(L.map(c=>[c.o,c]));for(const w of VO){const c=M.get(w.o);if(!c||!on){w.rg.g.gain.setTargetAtTime(0,t,.06);w.ng.gain.setTargetAtTime(0,t,.06);continue}
    const dx=c.x-p.x,dz=c.z-p.z,d=Math.max(hyp(dx,dz),.5),v=Math.abs(c.v),P_=w.s.p,el=!!P_.el,E=ep(w.k),big=E[2]<3e3,red=el?6e3:E[2]||6e3,idle=E[1]||700;w.a+=(clamp((v-w.v)/dt,-8,8)-w.a)*q*.6;w.v=v;
    /* sürətdən ötürücü: hər pillədə dövrə qalxır, sonra düşür */const G=[0,5,10,16,23,32,60];let i=0;while(i<5&&v>G[i+1])i++;const f=(v-G[i])/(G[i+1]-G[i]),lo=big?.35:.16,hi=big?.85:.42,tr=el?red*v/45:v<.6?idle:idle+(red-idle)*(i?lo+(hi-lo)*f*.8:.04+(hi-.04)*f);w.r=w.r?w.r+(tr-w.r)*(1-Math.exp(-dt/.18)):tr;
    const ap=((c.vx||0)-cvx)*dx/d+((c.vz||0)-cvz)*dz/d,dp=clamp(340/(340+ap),.82,1.22),ld_=clamp(.35+w.a*.3,.18,1);w.rg.set(Math.max(w.r*dp,30),1,.04);const at=1/(1+(d/9)**1.45);
    w.rg.g.gain.setTargetAtTime(at*P_.lv*(el?clamp(v/6,0,1)*.6:1)*(.4+.6*ld_)*(c.k[0]=='m'?1.15:big?1.35:.85)*.34,t,.06);w.ng.gain.setTargetAtTime(at*clamp(v/18,0,1.6)**1.6*(big?.2:.12),t,.06);w.f.frequency.setTargetAtTime(700+9e3*Math.exp(-d/22),t,.08);
    if(w.pn.pan)w.pn.pan.setTargetAtTime(clamp((dx*e[0]+dz*e[2])/d*.85*Math.min(1,d/4),-1,1),t,.05)}};
return{own,world,want,get voices(){return VO},get me(){return me},get C(){return C},H,P,KEY,HN,prof,make,horn,get worker(){return!!wk}}};
window.mkMotor.make=make;window.mkMotor.horn=horn;window.mkMotor.KEY=KEY;window.mkMotor.HN=HN;
})();
