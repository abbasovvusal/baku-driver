/* Foto rejimi və təkrar baxış. game.js yalnız kiçik "A" qoşulmasını verir.
   Yazı: son 20 saniyənin vəziyyəti (maşın, trafik, polis, rəqiblər, insanlar, tramvay) saniyədə 24 dəfə halqa buferə düşür.
   Baxış: yazılmış vəziyyət obyektlərə qaytarılır, bağlananda oyunun əsl vəziyyəti olduğu kimi bərpa edilir. */
window.mkFoto=A=>{
const {T,$,cam,clamp,lerp,hyp,angd,PX,PY,VW,VH,tr,peds,trams}=A,HZ=24,SEC=20,MAX=HZ*SEC,UN=[...A.CU,A.pat],NR=22;

/* ---------- YAZI ---------- */
const PLF=['x','z','h','y','vf','vx','vz','w','st','sl','slip','fall','fs'],PVF=['rl','pt','y','spin','sf','ln','wh','av'],nP=PLF.length,nV=PVF.length;
const TRF=['x','z','h','y','v','blk','haz','ln_','fl','br','bay'],PDF=['x','z','h','y','rx','rz','ph','wait','hit'];
/* bufer düzümü: oyunçu | əlavələr (əyləc işığı, zədə, saat, siren) | trafik | polis | rəqiblər | insanlar | tramvay */
const oX=nP+nV,oT=oX+5,sT=TRF.length+1,oU=oT+tr.length*sT,sU=7,oR=oU+UN.length*sU,sR=6,oP=oR+NR*sR,sP=PDF.length+2,oM=oP+peds.length*sP,oQ=oM+trams.length*3,N=oQ+(A.qz?A.qz.SZ:0);/* oQ: qəzada yıxılan sürücülər (qeza.js) */const qOwn=o=>o===A.pl?0:tr.indexOf(o)>=0?1+tr.indexOf(o):1+tr.length+peds.indexOf(o),who=i=>i==0?A.pl:i<=tr.length?tr[i-1]:peds[i-1-tr.length];
let buf=null,time=new Float64Array(MAX),head=0,cnt=0,rt=0,acc=0,own=null,lx=0,lz=0,hits=[],knocks=new Map;
const clear=()=>{head=cnt=acc=0;hits=[];knocks.clear()};
const uVis=u=>u===A.pat?u.on&&u.c:(u.act||u.lv)&&u.c,rH=()=>A.mode=='yaris'?'hs':'h',rS=()=>A.mode=='yaris'?'sw':'st';
const write=(b,o)=>{const pl=A.pl,pv=A.pv;for(let i=0;i<nP;i++)b[o+i]=pl[PLF[i]]||0;for(let i=0;i<nV;i++)b[o+nP+i]=pv[PVF[i]]||0;
  let q=o+oX;b[q]=pv.bl&&pv.bl.st>0?1:0;b[q+1]=pv.bl?(pv.bl.st>1?1:0)+(pv.bl.rv?2:0):0;b[q+2]=pv.dmg||0;b[q+3]=A.clock;b[q+4]=A.sirenHorn()?1:0;
  q=o+oT;for(const c of tr){b[q]=c.on?1:0;for(let i=1;i<sT-1;i++)b[q+i]=c[TRF[i-1]]||0;b[q+sT-1]=c.bay?c.bay.id+1:0;q+=sT}
  for(const u of UN){b[q]=uVis(u)?1:0;b[q+1]=u.x;b[q+2]=u.z;b[q+3]=u.h;b[q+4]=u.c&&u.c.ey||0;b[q+5]=u.rv>0?-2.5:u.v;b[q+6]=clamp((u.w||0)*.25,-.45,.45);q+=sU}
  const R=A.rivals,kh=rH(),ks=rS();for(let i=0;i<NR;i++){const r=R[i];b[q]=r?1:0;if(r){b[q+1]=r.x;b[q+2]=r.z;b[q+3]=r[kh]||0;b[q+4]=r.v||0;b[q+5]=r[ks]||0}q+=sR}
  for(const p of peds){b[q]=p.on?1:0;for(let i=1;i<sP-1;i++)b[q+i]=+p[PDF[i-1]]||0;b[q+sP-1]=p.run?1:0;q+=sP}
  for(const t of trams){b[q]=t.s;b[q+1]=t.d;b[q+2]=t.v;q+=3}if(A.qz)A.qz.rec(b,o+oQ,qOwn)};
const oldest=()=>time[(head-cnt+MAX)%MAX],newest=()=>time[(head-1+MAX)%MAX];
/* aşırılan dirək və konusların hərəkəti */
const recKnock=()=>{for(const f of A.fly){let k=knocks.get(f);if(!k){if(f.t>.5)continue;knocks.set(f,k={e:f.e,t0:rt-f.t,o:A.flyOrig(f.e),k:[],end:0})}if(k.end)continue;const i=f.e.i*16;k.k.push([rt,f.e.m.instanceMatrix.array.slice(i,i+16)]);if(f.t>7||f.rest||f.pole&&f.a>=1.52)k.end=1}
  const t=oldest();for(const [f,k] of knocks)if(k.end&&k.k.at(-1)[0]<t)knocks.delete(f)};
const rec=dt=>{if(A.foot){if(cnt)clear();return}const pl=A.pl,pv=A.pv;rt+=dt;if(own!==pl||pv!==rec.pv||cnt&&hyp(pl.x-lx,pl.z-lz)>25){clear();own=pl;rec.pv=pv}lx=pl.x;lz=pl.z;
  acc+=dt;if(cnt&&acc<1/HZ)return;acc=Math.min(acc-1/HZ,1/HZ);if(acc<0)acc=0;buf=buf||new Float32Array(N*MAX);write(buf,head*N);time[head]=rt;head=(head+1)%MAX;cnt=Math.min(cnt+1,MAX);
  if(A.fly.length||knocks.size)recKnock();while(hits.length&&hits[0].t<oldest())hits.shift()};
/* əzilmədən əvvəlki kuzov: təkrar baxışda maşın zərbəyə qədər bütöv görünür */
const geoCopy=()=>A.pv.dg.map(d=>({p:d.g.attributes.position.array.slice(),n:d.n&&d.g.attributes.normal.array.slice()}));
const geoPut=a=>A.pv.dg.forEach((d,i)=>{const q=a[i];if(!q)return;d.g.attributes.position.array.set(q.p);d.g.attributes.position.needsUpdate=true;if(q.n){d.g.attributes.normal.array.set(q.n);d.g.attributes.normal.needsUpdate=true}});
const dent=()=>{if(hits.length&&rt-hits.at(-1).t<.7)return;hits.push({t:rt,g:geoCopy()});if(hits.length>4)hits.shift()};

/* ---------- BAXIŞ ---------- */
const cur=new Float64Array(N);let live=null,rp=null,shown=-2;
const idx=t=>{let a=0,b=cnt-1;const o=head-cnt+MAX;while(b-a>1){const m=a+b>>1;if(time[(o+m)%MAX]<=t)a=m;else b=m}const i=(o+a)%MAX,j=(o+b)%MAX,d=time[j]-time[i];return[i*N,j*N,d>0?clamp((t-time[i])/d,0,1):0]};
/* bir obyekti iki kadr arasında yumşalt; yerini kəskin dəyişibsə (yenidən yaranıb) yaxın kadrı götür */
const seg=(a,b,k,o,n,ix,iz,ang,near,on)=>{const A_=a+o,B_=b+o;if(on&&buf[A_]!==buf[B_]||hyp(buf[A_+ix]-buf[B_+ix],buf[A_+iz]-buf[B_+iz])>12){const s=k<.5?A_:B_;for(let i=0;i<n;i++)cur[o+i]=buf[s+i];return}
  for(let i=0;i<n;i++){const p=buf[A_+i],q=buf[B_+i];cur[o+i]=near.includes(i)?(k<.5?p:q):ang.includes(i)?p+angd(p,q)*k:lerp(p,q,k)}};
const NO=[],AH=[3],mix=t=>{const [a,b,k]=idx(t);seg(a,b,k,0,oT,0,1,[2,nP+3,nP+4],[oX,oX+1,oX+4],0);let o=oT;for(let i=0;i<tr.length;i++,o+=sT)seg(a,b,k,o,sT,1,2,AH,[6,9,10,11],1);
  for(let i=0;i<UN.length;i++,o+=sU)seg(a,b,k,o,sU,1,2,AH,NO,1);for(let i=0;i<NR;i++,o+=sR)seg(a,b,k,o,sR,1,2,AH,NO,1);for(let i=0;i<peds.length;i++,o+=sP)seg(a,b,k,o,sP,1,2,AH,[8,9,10],1);
  for(let i=0;i<trams.length;i++,o+=3){const s=buf[a+o+1]!==buf[b+o+1];cur[o]=s?buf[b+o]:lerp(buf[a+o],buf[b+o],k);cur[o+1]=buf[b+o+1];cur[o+2]=0}if(A.qz)for(;o<N;o+=41)seg(a,b,k,o,41,2,4,NO,[1],1)};
/* vurulub tərpənmiş dayanacaq maşınının yazılmış yeri */
const bayAt=b=>{if(b.mv&&b.slot){const o=oT+tr.indexOf(b.slot)*sT;if(cur[o]>.5&&cur[o+sT-1]===b.id+1)return{x:cur[o+1],z:cur[o+2],h:cur[o+3]}}return null};
const RUN={};const apply=()=>{const pl=A.pl,pv=A.pv;for(let i=0;i<nP;i++)pl[PLF[i]]=cur[i];for(let i=0;i<nV;i++)pv[PVF[i]]=cur[nP+i];let q=oT;for(const c of tr){c.on=cur[q]>.5;for(let i=1;i<sT-1;i++)c[TRF[i-1]]=cur[q+i];/* dayanacaqdakı maşınları parking.js çəkir */if(c.park&&A.azp)c.on=false;q+=sT}
  for(const u of UN){u.rv_=cur[q]>.5;u.x=cur[q+1];u.z=cur[q+2];u.h=cur[q+3];u.ry_=cur[q+4];u.v=cur[q+5];u.rs_=cur[q+6];q+=sU}
  const R=A.rivals,kh=rH(),ks=rS();for(let i=0;i<NR;i++){const r=R[i];if(r&&cur[q]){r.x=cur[q+1];r.z=cur[q+2];r[kh]=cur[q+3];r.v=cur[q+4];r[ks]=cur[q+5]}q+=sR}
  for(const p of peds){p.on=cur[q]>.5;for(let i=1;i<sP-1;i++)p[PDF[i-1]]=cur[q+i];p.run=cur[q+sP-1]>.5?RUN:null;q+=sP}for(const t of trams){t.s=cur[q];t.d=cur[q+1];t.v=0;q+=3}if(A.qz){A.qz.play(cur,oQ,who);A.qz.draw()}};
const at=(c,x,z,y)=>{c.lx=x;c.ly=z;c.ey=y};
const pose=(dt,x)=>{A.sgClk(live?x[3]:null);const pl=A.pl,pv=A.pv;at(pv,pl.x,pl.z,pl.y||0);A.poseCar(pv,pl.x,pl.z,pl.h,pl.vf,pl.st||0,0);A.blSet(pv,x[1]&1?2:x[0]?1:0);A.blRv(pv,x[1]&2);if(pv.sr)A.sirenF(pv,!!x[4],x[3]);
  for(const u of UN){if(!u.c)continue;if(!u.rv_){u.c.gr.position.set(1e5,0,1e5);continue}u.c.gr.visible=true;at(u.c,u.x,u.z,u.ry_);A.sirenF(u.c,true,x[3]+(u.ix||0)*.3);A.blAuto(u.c,u.v,dt,1.6);A.blRv(u.c,u.v<-.5);A.poseCar(u.c,u.x,u.z,u.h,u.v,u.rs_,dt)}
  const kh=rH(),ks=rS();for(const r of A.rivals){r.c.gr.visible=hyp(r.x-cam.position.x,r.z-cam.position.z)<300;A.blAuto(r.c,r.v||0,dt,A.mode=='yaris'?4:1.6);A.poseCar(r.c,r.x,r.z,r[kh]||0,r.v||0,r[ks]||0,dt)}
  A.tramStep(0);A.headUp()};
const setM=(e,m)=>{e.m.instanceMatrix.array.set(m,e.i*16);e.m.instanceMatrix.needsUpdate=true};
const world=t=>{if(hits.length){let i=hits.findIndex(h=>h.t>t);if(i!==shown){shown=i;geoPut(i<0?live.geo:hits[i].g)}}
  for(const k of knocks.values()){if(t<k.t0||!k.k.length){setM(k.e,k.o);continue}let j=k.k.findIndex(q=>q[0]>t);if(j<0){setM(k.e,k.k.at(-1)[1]);continue}const b=k.k[j],a=j?k.k[j-1]:[k.t0,k.o],w=(t-a[0])/Math.max(b[0]-a[0],1e-3);setM(k.e,a[1].map((v,i)=>lerp(v,b[1][i],w)))}};
let tlN=0;const showAt=(t,dt)=>{mix(t);apply();world(t);pose(dt,cur.subarray(oX,oX+5));if(tlN++%8==0)A.tlUpd(cur[oX+3]);
  if(dt>0){const pl=A.pl,v=Math.abs(pl.vf),f=Math.sin(pl.h),g=Math.cos(pl.h);if(pl.slip>3.6&&v>4&&Math.random()<dt*42)for(const s of A.pv.mt?[0]:[-.8,.8])A.smoke(pl.x-f*pl.hl*.6-g*s,.4+(pl.y||0),pl.z-g*pl.hl*.6+f*s);if(cur[oX+2]>45&&Math.random()<dt*12)A.smoke(pl.x+f*pl.hl*.62,1.05+(pl.y||0),pl.z+g*pl.hl*.62);A.parts(dt)}};
/* oyunun əsl vəziyyəti: sahələr olduğu kimi saxlanır və qaytarılır */
const grab=()=>{const s=[],k=(o,F)=>s.push([o,Object.fromEntries(F.map(f=>[f,o[f]]))]);k(A.pl,PLF);k(A.pv,[...PVF,'lx','ly','ey']);for(const c of tr)k(c,['on',...TRF.slice(0,-1)]);for(const u of UN)k(u,['x','z','h','v']);for(const r of A.rivals)k(r,['x','z',rH(),'v',rS()]);for(const p of peds)k(p,['on','run','wk',...PDF]);for(const t of trams)k(t,['s','d','v','wait']);
  const pv=A.pv;return{s,qz:A.qz&&A.qz.hold(),x:[pv.bl&&pv.bl.st>0,pv.bl?(pv.bl.st>1?1:0)+(pv.bl.rv?2:0):0,0,A.clock,0],u:UN.map(u=>[uVis(u),u.c&&u.c.ey||0]),geo:hits.length?geoCopy():null,kn:[...knocks.values()].map(k=>[k.e,k.e.m.instanceMatrix.array.slice(k.e.i*16,k.e.i*16+16)])}};
const restore=()=>{if(A.qz)A.qz.back(live.qz);for(const [o,f] of live.s)Object.assign(o,f);UN.forEach((u,i)=>{u.rv_=live.u[i][0];u.ry_=live.u[i][1];u.rs_=0});if(live.geo)geoPut(live.geo);for(const [e,m] of live.kn)setM(e,m);pose(0,live.x);for(const [o,f] of live.s)Object.assign(o,f);A.tlUpd(A.clock);live=null;shown=-2;A.sgClk(null)};

/* ---------- KAMERA ---------- */
const ph={yaw:0,pit:.16,d:7,ox:0,oy:0,oz:0,fov:42,roll:0,fl:0},fr={yaw:.7,pit:.2,d:8,fov:50},tg=new T.Vector3,cp=new T.Vector3,cl=new T.Vector3,vR=new T.Vector3,vU=new T.Vector3;
const blocked=(x,z,y)=>y<12&&A.mode!='yaris'&&A.inBox(x,z);
/* kamera binanın içinə girməsin və yerin altına düşməsin */
const clip=(a,b,y0)=>{const l=a.distanceTo(b),n=Math.ceil(l/.5);for(let i=2;i<=n;i++){const k=i/n;if(blocked(lerp(a.x,b.x,k),lerp(a.z,b.z,k),lerp(a.y,b.y,k)-y0)){b.lerpVectors(a,b,Math.max(1.4/l,(i-1.4)/n));break}}A.camGS(b,y0);const g=A.surfY(b.x,b.z,y0);b.y=Math.max(b.y,(Math.abs(g-y0)<4?g:y0)+.32)};
const put=(p,l,fov,roll=0)=>{cam.position.copy(p);cam.lookAt(l);if(roll)cam.rotateZ(roll);if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}};
const orbit=(o,yaw)=>{const pl=A.pl,y0=pl.y||0;tg.set(pl.x+(o.ox||0),y0+(A.foot?1.1:.75)+(o.oy||0),pl.z+(o.oz||0));const c=Math.cos(o.pit);cp.set(tg.x+Math.sin(yaw)*c*o.d,tg.y+Math.sin(o.pit)*o.d,tg.z+Math.cos(yaw)*c*o.d);clip(tg,cp,y0);put(cp,tg,o.fov*(VW()<VH()?1.3:1),o.roll||0)};
const CAMS=['Kino','Arxadan','Yol kənarı','Yuxarıdan','Təkər','Sərbəst'],SEG=4.5;let spot=null,sN=-1,sh=0;
const peek=t=>{const [a,b,k]=idx(clamp(t,oldest(),newest()));return{x:lerp(buf[a],buf[b],k),z:lerp(buf[a+1],buf[b+1],k),h:buf[a+2],y:lerp(buf[a+3],buf[b+3],k)}};
const sees=(x,z,p)=>{const l=hyp(p.x-x,p.z-z),n=Math.ceil(l/1.5);for(let i=0;i<=n;i++)if(A.inBox(lerp(x,p.x,i/n),lerp(z,p.z,i/n)))return false;return true};
/* yol kənarındakı kamera: maşının keçəcəyi yeri yazıdan götürür, görüntünü bina kəsməyən tərəfi seçir */
const mkSpot=n=>{const t=oldest()+n*SEG,q=[.2,SEG*.55,SEG].map(k=>peek(t+k)),p=q[1],s=Math.sin(p.h),c=Math.cos(p.h),mv=hyp(q[2].x-q[0].x,q[2].z-q[0].z);
  if(A.mode=='yaris'){const o=A.TR.p[A.trNear(p.x,p.z,A.pl.ti||0,300)],d=n%2?1:-1;return{x:o.x+o.rx*(o.w-.5)*d,z:o.z+o.rz*(o.w-.5)*d,y:2.7}}
  for(const off of[7,10,5])for(const d of n%2?[1,-1]:[-1,1]){const x=p.x+c*off*d+(mv<10?s*5:0),z=p.z-s*off*d+(mv<10?c*5:0),gy=A.surfY(x,z,p.y);if(Math.abs(gy-p.y)<1.5&&q.every(e=>sees(x,z,e)))return{x,z,y:gy+1.5}}return null};
/* kamera ilə maşın arasına başqa maşın girsə, həmin hissə arxadan göstərilir */
const clearView=()=>{const pl=A.pl,dx=pl.x-spot.x,dz=pl.z-spot.z,l=hyp(dx,dz)||1,hit=c=>{const k=((c.x-spot.x)*dx+(c.z-spot.z)*dz)/l;return k>-3&&k<l-4.5&&Math.abs((c.x-spot.x)*dz-(c.z-spot.z)*dx)/l<2.2};if(A.mode=='yaris')return true;return!tr.some(c=>c.on&&hit(c))&&!A.rivals.some(hit)&&!UN.some(u=>u.rv_&&hit(u))};
/* yıxılma anında baxış kamerası da motosikli yox, sürücünün bədənini izləyir */
const fo={x:0,z:0,k:0},focus=dt=>{const p=A.pl,b=A.qz&&A.qz.of(p),q=rp.cut?0:Math.exp(-9*dt);let x=0,z=0;if(b){x=(b.P[0]+b.P[3])/2-p.x;z=(b.P[2]+b.P[5])/2-p.z}fo.x=x+(fo.x-x)*q;fo.z=z+(fo.z-z)*q;if(!b&&hyp(fo.x,fo.z)<.01)fo.x=fo.z=0;fo.b=!!b;return fo.x||fo.z?{x:p.x+fo.x,z:p.z+fo.z,y:p.y,h:p.h,hl:p.hl,hw:p.hw}:p};
const rpCam=dt=>{const pl=focus(dt),y0=pl.y||0,F=pl.hl||2.3;if(!fo.b||rp.cut)sh=rp.cut?pl.h:sh+angd(sh,pl.h)*(1-Math.exp(-5*dt));let m=rp.cam;if(m==4&&fo.b)m=1;const n=Math.max(0,Math.min(Math.floor((rp.t-oldest())/SEG),Math.ceil((newest()-oldest())/SEG)-1));
  if(m==0)m=[2,1,4,2,3][n%5];if(y0<-1&&(m==2||m==3)||m==4&&fo.b)m=1;if(m==2){if(sN!==n){sN=n;spot=mkSpot(n)}if(spot&&!clearView())spot=null;if(!spot)m=1}rp.cut=0;
  if(m==5)return orbit(fr,sh+fr.yaw);
  if(m==2){cp.set(spot.x,spot.y,spot.z);cl.set(pl.x,y0+.8,pl.z);return put(cp,cl,clamp(2*Math.atan(F*2.1/Math.max(cp.distanceTo(cl),3))*57.3,13,62))}
  const s=Math.sin(sh),c=Math.cos(sh);
  if(m==3){const a=rp.t*.12;cp.set(pl.x+Math.sin(a)*17,y0+21,pl.z+Math.cos(a)*17);cl.set(pl.x+s*3,y0,pl.z+c*3);return put(cp,cl,44)}
  if(m==4){const w=(pl.hw||.9)+.75,S=Math.sin(pl.h),C=Math.cos(pl.h);cp.set(pl.x-S*F*1.15+C*w,y0+.62,pl.z-C*F*1.15-S*w);cl.set(pl.x+S*6+C*w*.55,y0+.72,pl.z+C*6-S*w*.55);tg.set(pl.x,y0+.7,pl.z);clip(tg,cp,y0);return put(cp,cl,62)}
  const d=F+4.6+(pl.hl>4?5:0);tg.set(pl.x,y0+1.2,pl.z);cp.set(pl.x-s*d,y0+(pl.hl>4?4.4:2.3),pl.z-c*d);clip(tg,cp,y0);cl.set(pl.x+s*6,y0+1.05,pl.z+c*6);put(cp,cl,56)};

/* ---------- EKRAN ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#ft{position:fixed;inset:0;z-index:7;font-size:16px;touch-action:none}
#ftPad{position:absolute;inset:0;touch-action:none;cursor:grab}
#ft button{background:#2b1038d9;padding:0 14px;font-weight:700;min-height:44px;white-space:nowrap}
#ft .top{position:absolute;top:calc(12px + var(--st));left:calc(12px + var(--sl));right:calc(12px + var(--sr));display:flex;justify-content:space-between;gap:8px;pointer-events:none}#ft .top button{pointer-events:auto}
#ft .bot{position:absolute;bottom:calc(12px + var(--sb));left:calc(12px + var(--sl));right:calc(12px + var(--sr));display:grid;gap:8px}
#ftF .bot{right:calc(108px + var(--sr))}
#ftFl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;touch-action:pan-x}.rot #ftFl{touch-action:pan-y}#ftFl::-webkit-scrollbar{display:none}#ftFl button{flex:none}#ftFl [aria-pressed=true]{background:#fff;color:#2b1038}
#ft .sl{display:flex;gap:14px;background:#2b1038d9;border-radius:10px;padding:0 14px;max-width:520px}#ft .sl label{flex:1;display:flex;align-items:center;gap:8px;min-height:44px;font-weight:700}#ft input{flex:1;width:100%;accent-color:var(--fire);height:32px;margin:0}
#ft #ftShot{position:absolute;right:calc(20px + var(--sr));bottom:calc(20px + var(--sb));width:74px;height:74px;min-height:0;padding:0;border-radius:50%;background:#fff;border:5px solid var(--fire);box-shadow:0 0 0 3px #fff}#ftShot:active{transform:scale(.93)}
#ftR .ln{display:flex;gap:8px;align-items:center}#ftR .bar{background:#2b1038d9;border-radius:10px;padding:0 14px;display:flex;align-items:center;gap:10px;min-height:44px;flex:1}#ftTm{font-variant-numeric:tabular-nums;font-weight:700;min-width:44px;text-align:right}
#ft #ftPl{min-width:52px;background:var(--fire);color:#250a02;font-size:20px}
#ftV{position:absolute;inset:0;background:#2b1038;display:flex;flex-direction:column}#ftV img{flex:1;min-height:0;width:100%;object-fit:contain;-webkit-user-select:auto;user-select:auto;-webkit-touch-callout:default}#ftV .ln{display:flex;gap:8px;align-items:center;padding:8px calc(12px + var(--sr)) calc(8px + var(--sb)) calc(12px + var(--sl))}#ftV p{flex:1;margin:0;font-size:15px;line-height:1.2}#ft #ftSv{background:var(--fire);color:#250a02}
#pause .pHd{display:flex;align-items:center;gap:6px}.pHd h2{flex:1}.pHd button{background:var(--deep);font-weight:700;font-size:15px;padding:4px 10px;line-height:1.1}.rot .pHd button,.cmp .pHd button{min-height:36px;font-size:13px;padding:3px 9px}
#pFoto:disabled,#pRpl:disabled{opacity:.5}
@media (max-width:560px){html:not(.rot) #ftR .ln{flex-wrap:wrap}html:not(.rot) #ftV .ln{flex-wrap:wrap}html:not(.rot) #ftV p{flex:1 0 100%}html:not(.rot) #ft .sl{flex-direction:column;gap:0}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="ft" hidden><div id="ftPad" aria-label="Kameranı barmaqla fırlat"></div>
<div id="ftF"><div class="top"><button id="ftX">‹ Geri</button><button id="ftH">Düymələri gizlət</button></div>
<div class="bot"><div class="sl"><label>Yaxınlıq<input type="range" id="ftZ" min="0" max="100"></label><label>Əyim<input type="range" id="ftA" min="-30" max="30" value="0"></label></div><div id="ftFl" role="group" aria-label="Filtr"></div></div><button id="ftShot" aria-label="Şəkil çək"></button></div>
<div id="ftR"><div class="top"><button id="ftRX">‹ Geri</button><button id="ftRP">📷 Şəkil çək</button></div>
<div class="bot"><div class="ln"><button id="ftPl" aria-label="Oynat və ya dayandır">❚❚</button><div class="bar"><input type="range" id="ftT" min="0" max="1000" aria-label="Vaxt"><span id="ftTm"></span></div><button id="ftS"></button><button id="ftC"></button></div></div></div>
<div id="ftV" hidden><img alt="Çəkilmiş şəkil"><div class="ln"><p role="status"></p><button id="ftVX">Bağla</button><button id="ftSh">Paylaş</button><button id="ftSv">Yadda saxla</button></div></div></div>`);
const ft=$('ft'),gl=$('gl'),FL=[['Adi',''],['Parlaq','saturate(1.45) contrast(1.08)'],['Qürub','sepia(.28) saturate(1.4) hue-rotate(-8deg) contrast(1.04)'],['Soyuq','saturate(.85) hue-rotate(10deg) brightness(1.04) contrast(1.08)'],['Retro','sepia(.5) contrast(.93) brightness(1.07)'],['Ağ-qara','grayscale(1) contrast(1.18)']],canF='filter'in CanvasRenderingContext2D.prototype,SP=[1,.5,.25];
$('ftFl').hidden=!canF;$('ftFl').innerHTML=FL.map((f,i)=>`<button data-i="${i}">${f[0]}</button>`).join('');
let on='',from='',bare=false,cam0=0,vis=null,after=0,saver=null,shot=null;
const flt=()=>{gl.style.filter=on=='foto'?FL[ph.fl][1]:'';for(const b of $('ftFl').children)b.setAttribute('aria-pressed',+b.dataset.i==ph.fl)};
const ui=()=>{ft.hidden=!on;$('ftF').hidden=on!='foto'||bare;$('ftR').hidden=on!='rpl'||bare;$('ftV').hidden=!shot;if(on=='rpl'){$('ftPl').textContent=rp.play?'❚❚':'►';$('ftS').textContent='Sürət: '+['1×','½×','¼×'][rp.sp];$('ftC').textContent='Kamera: '+CAMS[rp.cam]}flt()};
const enter=()=>{if(on)return;cam0=A.camMode;A.camMode=0;vis=A.hide.map(o=>o.visible);for(const o of A.hide)o.visible=false;$('pause').hidden=true;document.activeElement?.blur?.();if(!saver)saver=window.claude&&window.claude.use?window.claude.use('downloads').catch(()=>null):Promise.resolve(null);saver.then(d=>saver.d=d)};
const leave=()=>{after=3;if(live)restore();rp=null;on=from='';bare=false;ui();A.camMode=cam0;A.hide.forEach((o,i)=>o.visible=vis[i]);A.show('pause');sync();$('pause').scrollTop=0;$('pGo').focus({preventScroll:true})};
const openFoto=()=>{if(!on&&A.state!='pause')return;enter();from=on;on='foto';Object.assign(ph,{yaw:A.pl.h+.65,pit:.13,d:A.foot?4:A.pl.hl>4?16:A.pv.mt?5:7.5,ox:0,oy:0,oz:0,fov:42,roll:0});$('ftZ').value=50;$('ftA').value=0;ui()};
const openRpl=()=>{if(A.state!='pause'||!ready())return;enter();live=grab();on='rpl';sN=-1;Object.assign(fr,{yaw:.7,pit:.2,d:8});rp={t:oldest(),play:true,sp:0,cam:0,cut:1};ui()};
const ready=()=>!A.foot&&cnt>HZ*2&&own===A.pl&&rec.pv===A.pv;
const sync=()=>{const b=$('pRpl');b.disabled=!ready();b.textContent=A.foot?'⏪ Yalnız maşında':'⏪ Təkrar baxış'};
const back=()=>{if(shot)return closeShot();if(bare){bare=false;return ui()}if(on=='foto'&&from=='rpl'){on='rpl';from='';rp.cut=1;return ui()}leave()};
const play=()=>{rp.play=!rp.play;if(rp.play&&rp.t>=newest()-.05){rp.t=oldest();rp.cut=1}ui()};
$('pFoto').onclick=$('ftRP').onclick=openFoto;$('pRpl').onclick=openRpl;$('ftX').onclick=$('ftRX').onclick=back;$('ftPl').onclick=play;
$('ftS').onclick=()=>{rp.sp=(rp.sp+1)%3;ui()};$('ftC').onclick=()=>{rp.cam=(rp.cam+1)%CAMS.length;rp.cut=1;ui()};$('ftT').oninput=e=>{rp.play=false;rp.t=lerp(oldest(),newest(),e.target.value/1000);rp.cut=1;ui()};
$('ftH').onclick=()=>{bare=true;ui()};$('ftZ').oninput=e=>ph.fov=lerp(72,12,e.target.value/100);$('ftA').oninput=e=>ph.roll=(Math.abs(e.target.value)<2?0:e.target.value)*Math.PI/180;$('ftFl').onclick=e=>{const b=e.target.closest('button');if(b){ph.fl=+b.dataset.i;flt()}};
addEventListener('keydown',e=>{if(!on||shot||e.target.tagName=='BUTTON'||e.target.tagName=='INPUT')return;if(on=='rpl'&&e.code=='Space'){e.preventDefault();play()}if(on=='foto'&&(e.code=='Enter'||e.code=='Space')){e.preventDefault();shoot()}});
/* barmaq: bir barmaq fırladır, iki barmaq yaxınlaşdırır və sürüşdürür */
let mvF=null;{const P=new Map,pad=$('ftPad');let mvd=0;const o=()=>on=='foto'?ph:fr,mid=()=>{const [a,b]=[...P.values()];return[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(hyp(a[0]-b[0],a[1]-b[1]),20)]};
 const pan=(dx,dy)=>{const k=ph.d*Math.tan(cam.fov*Math.PI/360)*2/VH();vR.setFromMatrixColumn(cam.matrixWorld,0);vU.setFromMatrixColumn(cam.matrixWorld,1);ph.ox-=(vR.x*dx-vU.x*dy)*k;ph.oz-=(vR.z*dx-vU.z*dy)*k;ph.oy=clamp(ph.oy-(vR.y*dx-vU.y*dy)*k,-.5,14);const l=hyp(ph.ox,ph.oz);if(l>30){ph.ox*=30/l;ph.oz*=30/l}},zoom=k=>{const q=o();q.d=clamp(q.d*k,1.8,on=='foto'?45:30)};
 const free=()=>{if(on=='rpl'&&rp.cam!=5){rp.cam=5;ui()}};mvF={pan,zoom,free};
 pad.addEventListener('pointerdown',e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,[PX(e),PY(e)]);if(P.size==1)mvd=0});
 pad.addEventListener('pointermove',e=>{const q=P.get(e.pointerId);if(!q)return;const x=PX(e),y=PY(e),dx=x-q[0],dy=y-q[1];mvd+=Math.abs(dx)+Math.abs(dy);if(mvd<6)return;free();if(P.size>=2){const a=mid();P.set(e.pointerId,[x,y]);const b=mid();zoom(a[2]/b[2]);if(on=='foto')pan(b[0]-a[0],b[1]-a[1])}else{P.set(e.pointerId,[x,y]);if(e.buttons&2&&on=='foto')pan(dx,dy);else{const c=o(),s=.0065*Math.min(1,(c.fov||50)/42);c.yaw-=dx*s;c.pit=clamp(c.pit+dy*s,-.12,1.45)}}});
 for(const t of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(t,e=>{if(P.delete(e.pointerId)&&t=='pointerup'&&mvd<6&&!P.size&&bare){bare=false;ui()}});
 pad.addEventListener('wheel',e=>{e.preventDefault();free();zoom(Math.exp(e.deltaY*.001))},{passive:false})}

/* ---------- ŞƏKLİN ÇƏKİLMƏSİ VƏ SAXLANMASI ---------- */
const note=t=>ft.querySelector('#ftV p').textContent=t;
const grabImg=()=>{const c=document.createElement('canvas'),s=()=>{const e=A.ren.domElement;c.width=e.width;c.height=e.height;const g=c.getContext('2d');if(canF&&FL[ph.fl][1])g.filter=FL[ph.fl][1];g.drawImage(e,0,0)},p0=A.pr,d0=A.drs;
  /* şəkil ekrandan daha böyük ölçüdə bir dəfə çəkilir, sonra oyunun ölçüsü qaytarılır */
  try{A.pr=(A.TOUCH?1920:2560)/Math.max(VW(),VH());A.drs=1;A.size();A.draw();s()}finally{A.pr=p0;A.drs=d0;A.size();A.draw()}return c};
const shoot=()=>{if(shot)return;shot={};let c;try{c=grabImg()}catch(e){console.warn('foto',e);shot=null;return}
  c.toBlob(b=>{if(!b||!on){shot=null;return}const d=new Date,z=n=>String(n).padStart(2,'0'),n=`baki-surucusu-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.jpg`;
    shot={b,n,u:URL.createObjectURL(b),f:new File([b],n,{type:'image/jpeg'})};const im=ft.querySelector('#ftV img');im.src=shot.u;let sh=false;try{sh=!!(navigator.canShare&&navigator.canShare({files:[shot.f]}))}catch(_){}$('ftSh').hidden=!sh;$('ftSv').disabled=false;note('Şəkil hazırdır.');ui()},'image/jpeg',.93)};
const closeShot=()=>{if(shot&&shot.u)URL.revokeObjectURL(shot.u);shot=null;ft.querySelector('#ftV img').removeAttribute('src');ui()};
const framed=()=>{try{return window.top!==window}catch(_){return true}};
const HELP='Bu tətbiq faylı saxlaya bilmədi. Bağla, "Düymələri gizlət" düyməsinə bas və telefonun ekran görüntüsünü çək.';
const save=async()=>{if(!shot||!shot.b)return;const d=saver&&saver.d;
  if(d){$('ftSv').disabled=true;note('Saxlanılır…');try{await d.save({filename:shot.n,data:shot.b});note('Şəkil saxlandı.')}catch(e){const c=e&&e.code;note(c=='declined'?'Saxlama ləğv edildi.':c=='rate_limited'?'Bir az gözlə, sonra yenidən bas.':HELP)}$('ftSv').disabled=false;return}
  if(framed()){note(HELP);return}
  const a=document.createElement('a');a.href=shot.u;a.download=shot.n;document.body.append(a);a.click();a.remove();note('Şəkil "Endirmələr" qovluğuna göndərildi.')};
$('ftShot').onclick=shoot;$('ftVX').onclick=closeShot;$('ftSv').onclick=save;$('ftSh').onclick=async()=>{try{await navigator.share({files:[shot.f]})}catch(e){if(e&&e.name!='AbortError')note('Paylaşmaq alınmadı.')}};
ft.querySelector('#ftV img').addEventListener('contextmenu',e=>e.stopPropagation());

ui();
return{rec,dent,back,sync,get shotOn(){return!!shot},
  /* geympad: çubuqlar kameranı, tətiklər yaxınlığı (təkrar baxışda vaxtı) dəyişir */
  pad(g,dt){if(g.hit(1))return back();if(g.hit(9)){leave();return}
    if(on=='foto'){ph.yaw-=g.rx*2.2*dt;ph.pit=clamp(ph.pit-g.ry*1.4*dt,-.12,1.45);if(g.lx||g.ly)mvF.pan(-g.lx*520*dt,-g.ly*520*dt);if(Math.abs(g.z)>.05)mvF.zoom(Math.exp(-g.z*1.5*dt));if(g.hit(0))shoot();else if(g.hit(2)){bare=!bare;ui()}else if(g.hit(5)&&canF){ph.fl=(ph.fl+1)%FL.length;flt()}return}
    if(g.rx||g.ry){mvF.free();fr.yaw-=g.rx*2.2*dt;fr.pit=clamp(fr.pit-g.ry*1.4*dt,-.12,1.45)}if(g.ly){mvF.free();mvF.zoom(Math.exp(g.ly*1.5*dt))}
    if(Math.abs(g.z)>.05){rp.play=false;rp.t=clamp(rp.t+g.z*5*dt,oldest(),newest());rp.cut=1;ui()}
    if(g.hit(0))play();else if(g.hit(5))$('ftC').click();else if(g.hit(4))$('ftS').click();else if(g.hit(2))openFoto()},get on(){return on},get run(){return on=='rpl'&&rp.play},
  step(dt){if(!on){/* bağlanandan sonra fasilə görüntüsü oyunun kamerası ilə təzələnir */if(after>0){after--;A.drawCars(null);A.drawPeds(0)}return}if(on=='rpl'){const d=rp.play?dt*SP[rp.sp]:0;if(rp.play){rp.t+=d;if(rp.t>=newest()){rp.t=newest();rp.play=false;ui()}}showAt(rp.t,d);const t=$('ftT');if(rp.play||rp.cut)t.value=Math.round((rp.t-oldest())/(newest()-oldest())*1000);$('ftTm').textContent=(rp.t-newest()).toFixed(1)+' s'}A.drawCars(live?bayAt:null);A.drawPeds(on=='rpl'&&rp.play?dt*SP[rp.sp]:0)},
  cam(dt){A.leave();if(cam.view&&cam.view.enabled)cam.clearViewOffset();if(on=='rpl')rpCam(dt);else orbit(ph,ph.yaw)},
  /* sınaq üçün */t:{openFoto,openRpl,shoot,get rp(){return rp},get n(){return cnt},get shot(){return shot},ph,get knocks(){return knocks.size},get hits(){return hits.length},N}}};
