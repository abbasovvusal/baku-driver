'use strict';
/* Metro ilə sürətli keçid: piyada oyunçu stansiyanın girişində "Metro" düyməsi ilə sxemi açır, stansiya seçir, qatarla gedir və o stansiyanın çıxışında yerə qoyulur.
   A: game.js-dən gələn köməkçilər. Xətlərin sırası real sxemə görədir. */
window.mkMetroYol=A=>{
const {$,cfg,hyp}=A;
const RED='#e0312f',GRN='#2f9e52',PUR='#8a4fc4';
const LINES=[{c:RED,n:'Qırmızı xətt',s:['İçərişəhər','Sahil','28 May','Gənclik','Nəriman Nərimanov','Ulduz','Koroğlu','Qara Qarayev','Neftçilər','Xalqlar Dostluğu','Əhmədli','Həzi Aslanov']},
  {c:GRN,n:'Yaşıl xətt',s:['Dərnəgül','Azadlıq prospekti','Nəsimi','Memar Əcəmi','20 Yanvar','İnşaatçılar','Elmlər Akademiyası','Nizami','28 May','Cəfər Cabbarlı','Xətai']},
  {c:PUR,n:'Bənövşəyi xətt',s:['Xocəsən','Avtovağzal','Memar Əcəmi','8 Noyabr']},
  {c:RED,n:'Bakmil qolu',s:['Nəriman Nərimanov','Bakmil']}];
/* 28 May və Cəfər Cabbarlı bir keçiddir: aralarında qatarla yox, piyada keçilir */
const SAME=new Set(['28 May','Cəfər Cabbarlı']),EDGE=new Map;
LINES.forEach((L,l)=>L.s.forEach((s,i)=>{if(!EDGE.has(s))EDGE.set(s,[]);if(i){const p=L.s[i-1],w=SAME.has(s)&&SAME.has(p)?0:1;EDGE.get(s).push([p,l,w]);EDGE.get(p).push([s,l,w])}}));
/* ən az dayanacaq, bərabər olanda ən az xətt dəyişmək */
const path=(a,b)=>{const D=new Map([[a+'|-1',{c:0,s:a,l:-1,p:null}]]),Q=[...D.values()],dn=new Set;while(Q.length){Q.sort((x,y)=>x.c-y.c);const q=Q.shift(),k=q.s+'|'+q.l;if(dn.has(k))continue;dn.add(k);if(q.s==b){const o=[];for(let e=q;e;e=e.p)o.unshift(e);const st=o.map(e=>e.s),ch=[];for(let i=2;i<o.length;i++)if(o[i].l!=o[i-1].l)ch.push(o[i-1].s);return{st,ch,l:o.map(e=>e.l),n:o.slice(1).filter((e,i)=>!(SAME.has(e.s)&&SAME.has(o[i].s))).length}}
  for(const [s,l,w] of EDGE.get(q.s)||[])Q.push({c:q.c+w+(w&&q.l>=0&&l!=q.l?.6:0),s,l:w?l:q.l,p:q})}return null};

document.head.insertAdjacentHTML('beforeend',`<style>
#bMet{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(58px + var(--sb));display:flex;align-items:center;gap:10px;max-width:min(320px,80vw);min-height:48px;padding:4px 18px 4px 6px;border-radius:26px;background:#22272c;border:2px solid #fff;font-size:18px;font-weight:700;line-height:1.1;text-align:left;text-shadow:none}
#bMet i,#metro h2 i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#fff;border:4px solid ${RED};color:${RED};font:900 20px/1 Arial,sans-serif}
.touch #bMet{bottom:calc(92px + var(--sb));font-size:16px;max-width:250px}
#metro{left:0;right:0;top:0;bottom:0;width:auto;max-height:none;border-radius:0;z-index:6;align-content:start;gap:10px;background:#1b1f24}
.rot #metro{width:auto;right:0;align-content:start;padding-top:10px}
#metro header{display:flex;align-items:center;gap:12px}#metro h2{display:flex;align-items:center;gap:10px;font-size:28px;margin-right:auto}
#metro header button{background:#363d45;font-weight:700;padding:0 14px;font-size:16px}#mtX{background:#fff!important;color:#1b1f24}
#mtL{display:grid;gap:10px}.mtN{font-size:14px;font-weight:700;opacity:.85;margin:0 0 2px 4px}
.mtR{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(66px,1fr);overflow-x:auto;scrollbar-width:none;touch-action:pan-x pan-y}.mtR::-webkit-scrollbar{display:none}
.mtR button{position:relative;display:block;padding:30px 2px 4px;min-height:64px;font-size:14px;line-height:1.08;font-weight:600;text-align:center;border-radius:8px;overflow-wrap:break-word}
.mtR button::before{content:"";position:absolute;top:13px;left:0;right:0;height:6px;background:var(--c)}.mtR button:first-child::before{left:50%}.mtR button:last-child::before{right:50%}
.mtR button::after{content:"";position:absolute;top:6px;left:50%;width:20px;height:20px;margin-left:-10px;box-sizing:border-box;border-radius:50%;background:#fff;border:5px solid var(--c)}
.mtR button.x::after{border-color:#1b1f24;box-shadow:0 0 0 3px #fff}.mtR button:disabled{opacity:1;cursor:default}
.mtR .me{color:#ffd23a}.mtR .me::after{background:#ffd23a}.mtR .to{background:#fff;color:#1b1f24}
.mtR button:hover:not(:disabled):not(.to){background:#ffffff1f}
#mtB{display:grid;grid-template-columns:repeat(4,max-content);gap:10px 40px;justify-content:start}#mtB .mtR{grid-auto-columns:minmax(78px,1fr)}
#mtF{position:sticky;bottom:0;display:flex;align-items:center;gap:14px;background:#1b1f24;padding-top:4px}#mtF p{flex:1;font-size:17px;line-height:1.2}#mtF .go{width:auto;padding:0 34px;min-height:48px}
.cmp #metro,.rot #metro{gap:4px;padding-top:6px;padding-bottom:calc(4px + var(--sb))}.cmp #metro h2,.rot #metro h2{font-size:22px}.cmp #metro h2 i,.rot #metro h2 i{width:28px;height:28px;font-size:16px;border-width:3px}
.cmp #mtL,.rot #mtL{gap:3px}.cmp .mtN,.rot .mtN{font-size:12px;margin:0 0 0 4px}.cmp .mtR button,.rot .mtR button{font-size:12px;min-height:58px;padding-top:28px}.cmp #metro header button,.rot #metro header button{min-height:38px;font-size:14px}.cmp #mtF p,.rot #mtF p{font-size:15px}.cmp #mtF .go,.rot #mtF .go{min-height:42px;font-size:20px}.cmp #mtB,.rot #mtB{gap:3px 28px}
#mtG{position:fixed;inset:0;z-index:7;background:#0d0f12;display:grid;grid-template-rows:1fr auto;overflow:hidden}
#mtW{position:relative;display:flex;gap:3.5%;align-items:center;justify-content:center;background:linear-gradient(#d9dcd6 0,#c4c9c4 74%,#7d3430 74%,#5e2623 100%)}
#mtW div{position:relative;width:27%;height:58%;margin-top:-5%;border-radius:18px;border:7px solid #8b9293;background:linear-gradient(#0a0c10,#1a1d22 60%,#0a0c10);overflow:hidden}
#mtW div::before{content:"";position:absolute;inset:0 -200% 0 0;background:repeating-linear-gradient(90deg,#0000 0 280px,#ffe7b0cc 284px 304px,#0000 310px 420px);height:7%;top:26%;filter:blur(1.5px);animation:mtT .5s linear infinite}
#mtW div::after{content:"";position:absolute;inset:0 -200% 0 0;top:62%;height:5%;background:repeating-linear-gradient(90deg,#3a3f47 0 200px,#23272d 200px 420px);animation:mtT .34s linear infinite}
@keyframes mtT{to{transform:translateX(-420px)}}
#mtG.st #mtW div{background:linear-gradient(#f0e4c8,#c9b48b 70%,#6d5e48);transition:background .3s}#mtG.st #mtW div::before,#mtG.st #mtW div::after{animation:none;opacity:0}
#mtS{padding:14px calc(28px + var(--sr)) calc(18px + var(--sb)) calc(28px + var(--sl));background:#1b1f24;display:grid;gap:10px}#mtS b{font-size:28px;line-height:1.05}#mtS span{font-size:16px;opacity:.85}
#mtP{position:relative;height:18px;margin:0 9px}#mtP u{position:absolute;top:6px;height:6px}#mtP i{position:absolute;top:1px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#fff;border:4px solid #1b1f24}#mtP em{position:absolute;top:-3px;left:0;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:#ffd23a;border:4px solid #1b1f24;transition:left linear}
.cmp #mtS,.rot #mtS{padding-top:8px;padding-bottom:calc(10px + var(--sb));gap:6px}.cmp #mtS b,.rot #mtS b{font-size:22px}
@media (prefers-reduced-motion:reduce){#mtP em{transition:none!important}}
</style>`);
$('hud').insertAdjacentHTML('beforeend','<button id="bMet" hidden><i>M</i><span></span></button>');
$('jobs').insertAdjacentHTML('beforebegin',`<section class="sheet" id="metro" hidden><header><h2><i>M</i><span id="mtH"></span></h2><button id="mtC"></button><button id="mtX">Bağla</button></header><div id="mtL"></div><div id="mtF"><p id="mtI" role="status"></p><button class="go" id="mtGo">Get</button></div><div id="mtG" hidden><div id="mtW"><div></div><div></div><div></div></div><div id="mtS"><b id="mtN" role="status"></b><span id="mtQ"></span><div id="mtP"></div></div></div></section>`);

/* girişlər: xəritədəki əsas nöqtə və bütün küçə çıxışları. r: girişin mərkəzindən neçə vahid aralıda düymə görünür */
const nm=p=>p.name.replace(' metrosu',''),ENT=A.ENT.map(p=>({p,n:nm(p),r:p.pyr?p.pyr[0]/2+8:10,main:p.k=='mt'})),HAVE=new Set(ENT.map(e=>e.n));
const at=(x,z)=>{let b=null,bd=1e9;for(const e of ENT){const d=hyp(e.p.x-x,e.p.z-z)-e.r;if(d<0&&d<bd-.01){bd=d;b=e}}return b};

/* ---------- ÇIXIŞ: girişin önündə boş, yoldan kənar, quruda olan yer ---------- */
/* oyunçunun arxasındakı kamera (4 m) da binanın içinə düşməməlidir: önə yer azdırsa oyunçu küçə boyu baxır */const spot=e=>{const p=e.p,fx=-p.mrx,fz=-p.mrz,sx=fz,sz=-fx,r0=p.pyr?p.pyr[0]/2:0,H=Math.atan2(fx,fz);let best=null;for(let d=1.5;d<=9;d+=.5)for(const s of[0,1.5,-1.5,3,-3,5,-5,7,-7]){const x=p.x+fx*(r0+d)+sx*s,z=p.z+fz*(r0+d)+sz*s;let ok=0;for(const t of[0,1,-1]){const q=Math.abs(d-5)+Math.abs(s)*.8+(t?2.5:0)+(d<3?6:0);if(best&&best.q<=q)continue;const h=H+t*Math.PI/2,a=Math.sin(h),c=Math.cos(h);if(!ok)ok=A.free(x,z,.75)?1:-1;if(ok<0)break;
  /* girişin öz divarı da maneədir (bəzi vestibüllərin toqquşma qutusu yoxdur) */if([1.4,2.8,4.4].some(k=>A.hit(x-a*k,z-c*k,.5)||!p.pyr&&(x-a*k-p.x)*fx+(z-c*k-p.z)*fz<(p.hall?1.5:2.8)&&Math.abs((x-a*k-p.x)*sx+(z-c*k-p.z)*sz)<(p.hall?9:3.9)))continue;best={x,z,h,d,s,t,q}}}return best};
const exitOf=n=>{const L=ENT.filter(e=>e.n==n).sort((a,b)=>b.main-a.main);let best=null;for(const e of L){const s=spot(e);if(!s)continue;if(s.q<=5)return s;if(!best||s.q<best.q)best=s}if(best)return best;const p=L[0].p;return{x:p.x,z:p.z,h:Math.atan2(-p.mrx,-p.mrz),bad:1}};

/* ---------- DÜYMƏ ---------- */
let near=null,hint='',tc=0,from='',to='',ride=false;
const why=()=>A.busy();
const step=dt=>{if((tc-=dt)>0)return;tc=.2;const pl=A.pl,ok=A.state=='play'&&A.GZ()&&Math.abs(pl.y||0)<2.5,e=ok?at(pl.x,pl.z):null,b=$('bMet');near=A.foot?e:null;
  if(b.hidden!==!near)b.hidden=!near;if(near){const t=near.n+' metrosu'+(document.body.classList.contains('touch')||document.body.classList.contains('gp')?'':' (G)'),s=b.lastElementChild;if(s.textContent!==t)s.textContent=t}
  /* maşınla girişin yanında dayananda bir dəfə xatırladır */
  if(ok&&!A.foot&&Math.abs(pl.vf)<.6&&!why()){const q=ENT.find(e=>hyp(e.p.x-pl.x,e.p.z-pl.z)<e.r+13);if(q&&hint!==q.n&&A.msgT<=0){hint=q.n;A.say('Ⓜ '+q.n+' metrosu','Maşından düşüb girişə yaxınlaş, metro ilə başqa stansiyaya keç',2.2)}}};
const open=()=>{if(A.state!='play'||!A.foot||!near)return false;const w=why();if(w){A.say('Metroya girmək olmur',w,2);return true}
  from=near.n;to='';A.state='metro';A.clear();draw();A.show('metro');$('metro').scrollTop=0;const m=document.querySelector('#mtL .me');if(m)m.scrollIntoView({block:'nearest',inline:'center'});return true};
const close=()=>{if(A.state!='metro'||ride)return;A.state='play';A.show('hud')};
const carQ=()=>{const c=A.car();return c&&c.can?c:null},carOn=()=>(cfg.mtc??1)==1;

/* ---------- SXEM ---------- */
const mins=r=>Math.max(3,Math.round(r.n*2.5+r.ch.length*3));
const draw=()=>{$('mtH').textContent=from+' metrosu';const c=carQ(),b=$('mtC');b.hidden=!c;b.textContent='🚗 Maşınım: '+(carOn()?'çıxışda gözləsin':'burada qalsın');
  const row=L=>`<div style="--c:${L.c}"><p class="mtN">${L.n}</p><div class="mtR">${L.s.map(s=>{const me=s==from||SAME.has(s)&&SAME.has(from);return`<button data-s="${s}" class="${(SAME.has(s)||s=='Memar Əcəmi'||s=='Nəriman Nərimanov'?'x ':'')+(me?'me':s==to?'to':'')}"${me||!HAVE.has(s)?' disabled':''} aria-pressed="${s==to}">${s}</button>`}).join('')}</div></div>`;
  const x=[...document.querySelectorAll('#mtL .mtR')].map(e=>e.scrollLeft);$('mtL').innerHTML=row(LINES[0])+row(LINES[1])+`<div id="mtB">${row(LINES[2])+row(LINES[3])}</div>`;document.querySelectorAll('#mtL .mtR').forEach((e,i)=>{e.scrollLeft=x[i]||0});info()};
const info=()=>{const g=$('mtGo');g.disabled=!to;if(!to){$('mtI').textContent='Getmək istədiyin stansiyanı seç';return}const r=path(from,to);$('mtI').innerHTML=`<b>${from} → ${to}</b><br>${r.n} stansiya, təxminən ${mins(r)} dəqiqə${r.ch.length?'. Keçid: '+r.ch.join(', '):''}`};
$('mtL').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||ride)return;if(b.dataset.s==to)return go();to=b.dataset.s;draw()};
$('mtC').onclick=()=>{cfg.mtc=carOn()?0:1;A.save();draw()};$('mtX').onclick=close;$('bMet').onclick=()=>{$('bMet').blur();open()};

/* ---------- YOL: qatar pəncərəsi. Bu vaxt oyunçu artıq yeni yerdədir və ətrafın binaları yüklənir ---------- */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const go=async()=>{if(ride||A.state!='metro'||!to)return;ride=true;const dst=to,src=from,r=path(src,dst),n=r.st.length-1,G=$('mtG'),T=Math.min(5600,1500+n*420);
  /* 28 May və Cəfər Cabbarlı bir yerdədir: yol xəttində bir nöqtə kimi də göstərilə bilər, sadəlik üçün ikisi də qalır */
  $('mtP').innerHTML=r.st.slice(1).map((s,i)=>`<u style="left:${i/n*100}%;width:${100/n}%;background:${LINES[r.l[i+1]<0?0:r.l[i+1]].c}"></u>`).join('')+r.st.map((s,i)=>`<i style="left:${i/n*100}%"></i>`).join('')+'<em></em>';
  $('mtN').textContent='Ehtiyatlı olun, qapılar bağlanır';$('mtQ').textContent='Son dayanacaq: '+dst;G.className='st';G.hidden=false;A.ding(659,523);let s=null;
  try{const c=carQ(),take=c&&carOn();await wait(900);G.className='';A.rumble(T/1000+.6);
    s=exitOf(dst);A.put(s);
    const m=$('mtP').lastElementChild;m.style.transitionDuration=T+'ms';void m.offsetWidth;m.style.left='100%';
    const t0=performance.now();for(;;){const k=Math.min(1,(performance.now()-t0)/T),i=Math.min(n,Math.floor(k*n)+1),x=r.ch.includes(r.st[i])&&i<n;$('mtN').textContent=(i==n?'Növbəti stansiya: ':'')+r.st[i];$('mtQ').textContent=i==n?'Çıxışa hazırlaş':x?'Burada xətti dəyişirsən':'Son dayanacaq: '+dst;if(k>=1&&(!A.pending(s.x,s.z)||performance.now()-t0>T+9000))break;await wait(90)}
    $('mtN').textContent=dst+' stansiyası';$('mtQ').textContent='Qapılar açılır';G.className='st';A.ding(523,659);
    /* binalar yüklənəndən sonra yer bir də yoxlanır */s=exitOf(dst);A.put(s);let car=0;if(take)car=A.carTo(s)?1:-1;if(!A.online)A.later(mins(r));await wait(700);
    A.state='play';A.show('hud');A.done();A.say(dst+' metrosu',car>0?'Maşının çıxışın yaxınlığında gözləyir':c?'Maşının '+src+' metrosunun yanında qaldı':'Çıxışdasan',2.4)}
  catch(e){console.warn('metro',e);if(A.state=='metro'){A.state='play';A.show('hud')}}
  finally{ride=false;G.hidden=true;tc=0}};
$('mtGo').onclick=go;
addEventListener('keydown',e=>{if(e.repeat||e.target.type=='text')return;if(e.code=='KeyG'&&A.state=='play'){open()}else if(A.state=='metro'&&(e.code=='Escape'||e.code=='KeyG'))close()});
return{step,open,close,path,exitOf,ENT,LINES,at,go:(a,b)=>{from=a;to=b;return go()},_A:A,get near(){return near},get ride(){return ride}}};
