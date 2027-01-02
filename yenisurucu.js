'use strict';
/* "Yeni sürücü" rejimi: Bakı yollarını öyrənmək üçün sakit sürüş. Cərimə, polis, zədə və yanacaq yoxdur.
   PNDR qutusu, yüngül basılan pedallar, kəmər və dönmə siqnalı, sıxlıq səviyyələri, səhvin izahı.
   Hər pozuntuda İnzibati Xətalar Məcəlləsinin (İXM) maddəsi və cərimə məbləği göstərilir, oyunda pul tutulmur. Mətn 2027-01-02-də
   frameworks.e-qanun.az/46/f_46960.html ilə tutuşdurulub (son dəyişiklik 9 dekabr 2026).
   mkYeniSurucu(K): K oyunun köməkçiləridir (game.js). Sürət həddi oyunun ümumi həddidir, küçənin real nişanı deyil. */
document.body.insertAdjacentHTML('beforeend',`<style>
#ysb{position:absolute;left:calc(12px + var(--sl));bottom:calc(56px + var(--sb));display:flex;gap:6px;align-items:stretch}#ysb[hidden]{display:none}
#ysb button{background:#2b1038cc;border:2px solid #ffffff60;min-width:48px;min-height:46px;font-weight:700;font-size:15px;padding:0 9px}#ysb svg{width:22px;height:22px;fill:#fff;display:block;margin:auto}
#ysb .on{background:#1f7a45;border-color:#fff}#ysb .bl{background:#ffa21a}#ysb .bad{background:#a3202c}
#ysG{display:flex;background:#150a1ce0;border:2px solid #ffffff80;border-radius:12px;overflow:hidden}#ysG button{background:none;border:0;border-radius:0;min-width:42px;min-height:42px;font-size:22px;font-weight:800;padding:0;color:#ffffffa0}#ysG button[aria-pressed=true]{background:#fff;color:#2b1038}#ysG.no{animation:ysno .3s 2}@keyframes ysno{50%{border-color:#ff5a4a;background:#5a1420}}
/* R ötürücüsündə böyük arxa görüntü güzgüsü: çərçivə buradadır, görüntünü cockpit.js çəkir */
#hud{--gt:58px;--gw:min(450px,38vw)}.cmp #hud{--gt:50px;--gw:clamp(240px,300vh - 856px,380px)}.cmp.rot #hud{--gw:clamp(240px,300vw - 856px,380px)}@media (orientation:portrait){html:not(.rot) #hud{--gt:150px;--gw:min(450px,100vw - 220px)}html.cmp:not(.rot) #hud{--gt:142px;--gw:min(380px,100vw - 24px)}}
#gzg{position:absolute;box-sizing:border-box;left:calc(50% - var(--gw)/2);top:calc(var(--gt) + var(--st));width:var(--gw);height:calc(var(--gw)/3);border:7px solid #111214;border-radius:20px;box-shadow:0 0 0 1px #ffffff30,0 4px 14px #0008;pointer-events:none}#gzg[hidden]{display:none}
.gzR #msg{top:calc(var(--gt) + var(--gw)/3 + 3px + var(--st))!important}.cmp #gzg{border-width:5px;border-radius:15px}
#ysQ,#ysE{display:none;position:absolute;background:#2b1038b3;border:2px solid #ffffff60;width:72px;height:44px;padding:0;font-size:14px;font-weight:700;touch-action:none}
.touch #ysQ,.touch #ysE{display:block}#ysQ[hidden],#ysE[hidden]{display:none!important}
.touch #ysb{bottom:calc(66px + var(--wz) + var(--sb))}.rot .touch #ysb,.rot #ysb{bottom:calc(18px + var(--wz) + var(--sb))}.touch.btns #ysb{bottom:calc(192px + var(--sb))}.rot .btns #ysb{bottom:calc(138px + var(--sb))}.tilt #ysb{bottom:calc(80px + var(--sb))!important}
#ysQ{left:calc(12px + var(--sl));bottom:calc(122px + var(--wz) + var(--sb))}.btns #ysQ{bottom:calc(248px + var(--sb))}.rot #ysQ{bottom:calc(72px + var(--wz) + var(--sb))}.rot .btns #ysQ{bottom:calc(192px + var(--sb))}.tilt #ysQ{bottom:calc(134px + var(--sb))!important}
#ysE{right:calc(10px + 72px + 8px + var(--sr));bottom:calc(58px + 150px*var(--k,1) + 22px + var(--sb))}.rot #ysE{bottom:calc(8px + 150px*var(--k,1) + 16px + var(--sb))}.big #ysE{--k:1.18}.rot .big #ysE{--k:1.1}
@media (max-height:480px) and (orientation:landscape){.touch #ysb{bottom:calc(18px + var(--wz) + var(--sb))}.touch.btns #ysb{bottom:calc(138px + var(--sb))}#ysQ{bottom:calc(72px + var(--wz) + var(--sb))}.btns #ysQ{bottom:calc(192px + var(--sb))}#ysE{bottom:calc(8px + 150px*var(--k,1) + 16px + var(--sb))}.big #ysE{--k:1.1}}
.cmp #ysb button{font-size:13px;min-height:42px;min-width:44px;padding:0 7px}.cmp #ysG button{font-size:20px;min-width:39px;padding:0}
@media (max-width:430px){html:not(.rot) #ysE{--k:.9}html:not(.rot) .big #ysE{--k:1.03}html:not(.rot) #ysb{gap:4px}html:not(.rot) #ysb button{min-width:38px}html:not(.rot) #ysG button{min-width:34px}/* dik ekran: kəmər sükan tərəfdə, əl əyləcini örtməsin */html:not(.rot) .touch #ysK{position:absolute;left:80px;bottom:calc(100% + 10px)}}
/* sürət həddi saxlayıcısı və kruiz */#ysC{display:flex;gap:6px}#ysC [hidden]{display:none}#ysC #ysN,#ysC #ysP{font-size:22px;min-width:44px;padding:0}
@media (max-width:430px){html:not(.rot) #ysC{position:absolute;left:0;bottom:calc(100% + 62px);gap:4px}}
/* pedal nə qədər basılıb */.ysm #gas,.ysm #brk{position:relative;overflow:hidden}.ysm #gas.on,.ysm #brk.on{transform:none}
.ysm #gas{background:linear-gradient(0deg,#ffb27a calc(var(--f,0)*100%),#e0642a calc(var(--f,0)*100%));color:#250a02}.ysm #brk{background:linear-gradient(0deg,#fff calc(var(--f,0)*100%),#cbbdd8 calc(var(--f,0)*100%))}
/* pozuntunun maddəsi və məbləği */#msg .law{display:block;width:fit-content;max-width:100%;box-sizing:border-box;margin:8px auto 0;background:#fff;color:#2b1038;border-left:6px solid #d3202f;border-radius:10px;padding:6px 12px;font-size:17px;font-weight:600;line-height:1.2;text-align:left;text-shadow:none}#msg .law b{display:block;font-size:21px;font-weight:800;color:#a3101f}#msg .law.ok{border-color:#1f7a45}#msg .law.ok b{color:#1f7a45}.cmp #msg .law{max-width:min(100%,400px);font-size:13px;padding:4px 9px;margin-top:5px}.cmp #msg .law b{font-size:16px}
#ysR ul{list-style:none;margin:5px 0;padding:0;display:grid;gap:3px}#ysR li{display:flex;justify-content:space-between;gap:12px}#ysR li b{white-space:nowrap}#ysR small{opacity:.85}
#ysR{margin:0;background:var(--deep);border-radius:10px;padding:7px 12px;font-size:15px;line-height:1.25}.cmp #ysR{font-size:12px;padding:4px 9px}
</style>`);
document.getElementById('hud').insertAdjacentHTML('beforeend',`<div id="ysb" hidden><button id="ysL" aria-label="Sol siqnal"><svg viewBox="0 0 24 24"><path d="M11 3v5h11v8H11v5L1 12z"/></svg></button><div id="ysG" role="group" aria-label="Sürət qutusu">${[...'PRND'].map(g=>`<button data-g="${g}" aria-pressed="false">${g}</button>`).join('')}</div><button id="ysW" aria-label="Sağ siqnal"><svg viewBox="0 0 24 24"><path d="M13 3v5H2v8h11v5l10-9z"/></svg></button><button id="ysK">Kəmər</button><div id="ysC"><button id="ysM" aria-pressed="false">Hədd</button><button id="ysZ" aria-pressed="false">Kruiz</button><button id="ysN" aria-label="Kruiz sürətini azalt" hidden>−</button><button id="ysP" aria-label="Kruiz sürətini artır" hidden>+</button></div></div><div id="gzg" hidden></div><button id="ysQ" hidden>‹ Bax</button><button id="ysE" hidden>Bax ›</button>`);
{const p=document.createElement('p');p.id='ysR';p.hidden=true;let h=document.querySelector('#pause h2');while(h.parentElement.id!='pause')h=h.parentElement;h.insertAdjacentElement('afterend',p)}

window.mkYeniSurucu=K=>{
const {$,clamp,hyp,angd,near,along,roads,nodeE,inJ,tlS,REDL,roadLim,limHud,place,say,ding,ring,goal,km,inp,cfg,save,VIO,spdVio,busIn}=K;
const GR='PRND',LV=[['Boş yol','maşın çox azdır'],['Sakit','maşın azdır'],['Real','saata görə']];
const lv=()=>LV[cfg.ysd]?cfg.ysd:0;
const vo=t=>{try{K.voice(t)}catch(_){}},tell=(a,b,t=3)=>{if(lawT<=0)say(a,b||'',t);vo(a+'. '+(b||''))};
let on=false,g='P',sig=0,belt=0,sigT=0,sigOn=false,blk=null,bkT=9,hT={},M={},J=null,G=0,x0=0,z0=0,mv=0,T=0,beep=0,pr=null,prK=null,sigAt=0,LW=[],lawT=0,v0=0,busT=0,mx=0,cr=0,ig=0,limN=0,limQ=0,limT=0;
/* maddə lövhəsi ekranda olanda kömək yazıları onu silməsin, bələdçi yalnız səslə desin */const hint=(k,a,b,t=2)=>{if(lawT>0||T-(hT[k]??-99)<4)return;hT[k]=T;say(a,b,t)};

/* ---------- DÜYMƏLƏR: qutu, siqnal, kəmər, yana baxış ---------- */
const hud=()=>{for(const b of $('ysG').children)b.setAttribute('aria-pressed',b.dataset.g==g);$('ysK').className=belt?'on':'bad';$('ysK').textContent=belt?'Kəmər ✓':'Kəmər';const mb=$('ysM'),zb=$('ysZ');mb.className=mx?'on':'';mb.setAttribute('aria-pressed',!!mx);mb.textContent=mx&&limN?'Hədd '+limN:'Hədd';zb.className=cr?'on':'';zb.setAttribute('aria-pressed',!!cr);zb.textContent=cr?'Kruiz '+cr:'Kruiz';$('ysN').hidden=$('ysP').hidden=!cr;const c=s=>sig==s?(sigOn?'bl':'on'):'';$('ysL').className=c(1);$('ysW').className=c(-1)};
/* R-də güzgünün yeri (ekranın payı ilə) və künc forması; ok: görünə bilər (güzgülər açıqdır, arxaya baxılmır) */let gzN=0,gzB=null;
const mirR=ok=>{const e=$('gzg'),w=ok&&on&&g=='R';if(e.hidden==w){e.hidden=!w;document.body.classList.toggle('gzR',w);gzN=0}if(!w)return gzB=null;if(gzN--<=0){gzN=20;const W=e.offsetWidth,H=e.offsetHeight,P=e.offsetParent;gzB=W&&P?[(e.offsetLeft+5)/P.offsetWidth,(e.offsetTop+5)/P.offsetHeight,(W-10)/P.offsetWidth,(H-10)/P.offsetHeight,(W-10)/(H-10)]:null}return gzB};
const no=(a,b)=>{const e=$('ysG');e.classList.remove('no');void e.offsetWidth;e.classList.add('no');ring(240,.12,.12);say(a,b,2.2)};
/* real qutuda olduğu kimi: P-dən çıxmaq üçün əyləc basılı olmalıdır, D və R arasında və P-yə dayanandan sonra keçilir */
const setG=k=>{if(!on||k==g||!GR.includes(k))return;const v=Math.abs(K.pl.vf||0),br=bkT<.9;
  if(g=='P'&&!br)return no('Əvvəl əyləci bas','Əyləc basılı olmasa qutu P-dən çıxmır');
  if(k=='P'&&v>.6)return no('Əvvəl tam dayan','P yalnız dayanmış maşın üçündür');
  if((k=='R'&&K.pl.vf>.9)||(k=='D'&&K.pl.vf<-.9))return no('Əvvəl dayan',k=='R'?'Geri ötürücüyə dayanandan sonra keç':'İrəli getmək üçün əvvəl dayan');
  if((k=='R'||k=='D')&&!br&&v<.6&&g=='N')return no('Əvvəl əyləci bas','N-dən '+k+'-yə keçəndə maşın özü tərpənə bilər');
  g=k;ring(520,.035,.07);hud();if(k=='R'&&!hT.r){hT.r=1;say('R: geri','Əyləci yavaş burax, maşın özü geri gedəcək. Arxaya bax (X)',2.6)}else if(k=='N'&&!hT.n){hT.n=1;say('N: neytral','Mühərrik təkərlərə güc vermir',2)}};
const shift=d=>setG(GR[clamp(GR.indexOf(g)+d,0,3)]);
const setSig=s=>{sig=sig==s?0:s;sigT=0;sigOn=!!sig;sigAt=T;ring(700,.08,.05);hud()},setBelt=()=>{belt=belt?0:1;ring(belt?520:380,.12,.08);hud()};
/* mx: maşın yolun həddini keçmir (hədd dəyişəndə özü uyğunlaşır). cr: kruiz sürəti, km/saat; əyləc söndürür, qaz müvəqqəti artırır */
const setMax=()=>{mx=mx?0:1;ig=0;ring(mx?620:380,.08,.07);hud();say(mx?'Sürət həddi saxlanılır':'Hədd saxlayıcısı söndü',mx?'Qazı tam bassan da maşın həddi keçməyəcək':'Sürətə özün nəzarət et',1.5)};
const crOff=t=>{if(!cr)return;cr=0;ig=0;ring(380,.08,.07);hud();if(t)hint('cz','Kruiz söndü',t,1.2)};
const setCr=()=>{if(cr)return crOff();const v=(K.pl.vf||0)*3.6;if(g!='D'||v<18)return say('Kruiz işləmədi','D-də ən azı 20 km/saat sür, sonra düyməni bas',1.5);/* həddə yaxındırsa, düz həddi götürür */cr=limN&&Math.abs(v-limN)<=8?limN:Math.round(v/5)*5;ig=P.g;ring(620,.08,.07);hud();say('Kruiz: '+cr+' km/saat','Qazı burax, sürəti maşın saxlayır. Əyləc kruizi söndürür',1.5)};
const crAdd=d=>{if(!cr)return;cr=clamp(Math.round((cr+d)/5)*5,20,120);ring(520,.035,.07);hud()};
$('ysM').onclick=setMax;$('ysZ').onclick=setCr;$('ysN').onclick=()=>crAdd(-5);$('ysP').onclick=()=>crAdd(5);
$('ysL').onclick=()=>setSig(1);$('ysW').onclick=()=>setSig(-1);$('ysK').onclick=setBelt;
/* başqa barmaq əyləcdə olanda da işləsin deyə click yox, pointerdown */$('ysG').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){e.preventDefault();setG(b.dataset.g)}});$('ysG').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail===0)setG(b.dataset.g)});
for(const [id,k] of[['ysQ','q'],['ysE','e']]){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();K.look[k]=1;K.look.idle=0});for(const t of['pointerup','pointercancel','pointerleave'])b.addEventListener(t,()=>{K.look[k]=0;K.look.idle=0})}
addEventListener('keydown',e=>{if(!on||K.state!='play'||e.repeat||e.target.type=='text')return;const c=e.code,i=/^(Digit|Numpad)[1-4]$/.test(c)?+c.at(-1)-1:-1;if(i>=0)setG(GR[i]);if(c=='KeyZ'||c=='Comma')setSig(1);if(c=='KeyV'||c=='Period')setSig(-1);if(c=='KeyB')setBelt();if(c=='KeyL')setMax();if(c=='KeyK')setCr();if(c=='Equal'||c=='NumpadAdd')crAdd(5);if(c=='Minus'||c=='NumpadSubtract')crAdd(-5)});

/* ---------- PEDAL VƏ QUTU ---------- */
/* ct.lon: uzununa hərəkət. eng: bu sürətdə mühərrikin təkanı, sl: mailliyin tangensi (yoxuşa müsbət) */
const ct={gas:0,brk:0,hold:0,g:'P',cst:0,lon:null},P={g:0,b:0};
const ease=(a,b,up,dn,dt)=>a<b?Math.min(b,a+up*dt):Math.max(b,a-dn*dt);
const ctl=(gas,brk,dt)=>{/* klaviaturada pedal tədricən basılır, barmaq və geympadda gücü əl verir */const an=gas>0&&gas<1||brk>0&&brk<1;P.g=ease(P.g,gas,an?5:1.3,6,dt);P.b=ease(P.b,brk,an?8:3.2,8,dt);if(brk>.05)bkT=0;else bkT+=dt;
  const v=Math.abs(K.pl.vf||0);if(gas>.1&&v<1&&(g=='P'||g=='N'))hint('gp',g+'-dədir',g=='P'?'Əyləci bas və D-yə keç':'Hərəkət üçün əyləci bas və D-yə keç');
  /* hədəf sürəti saxlayan tənzimləyici: a lazım olan qaz, b yüngül əyləc */if(cr&&(brk>.05||g!='D'))crOff(brk>.05?'Əyləci basdın':'Qutu D-də deyil');if(g=='D'&&(cr||mx&&limN)){const hold=cr&&!(gas>ig+.1),t=Math.min(hold?cr:999,mx&&limN?limN:999)/3.6;if(t<200){const e=t-(K.pl.vf||0);ig=clamp(ig+clamp(e,-2,2)*.22*dt,0,1);if(e<-3)ig=Math.min(ig,.25);const a=clamp(ig+e*.45,0,1);P.g=hold?a:Math.min(P.g,a);if(e<-.8)P.b=Math.max(P.b,clamp((-e-.8)*.12,0,.45))}}
  ct.g=g;ct.gas=P.g;ct.brk=P.b;ct.cst=g=='N'||v<2.3?1:0;return ct};
ct.lon=(vf,dt,eng,wet,sl)=>{const d=g=='D'?1:g=='R'?-1:0;let a=-9.4*sl;if(g=='P')return vf-Math.sign(vf)*Math.min(Math.abs(vf),9*dt);
  if(d){const q=P.g**1.15,u=vf*d;a+=d*(d>0?Math.min(eng*.55,4.4)*q:2.4*q*Math.max(0,1-u/6));/* əyləc buraxılanda maşın yavaş tərpənir */a+=d*clamp((1.8-u)*1.4,0,1.5)}
  vf+=a*dt;return vf-Math.sign(vf)*Math.min(Math.abs(vf),9.5*P.b**1.25*wet*dt)};

/* ---------- SƏHVLƏR: nə səhv oldu və necə edilməlidir ---------- */
const NM={sig:'dönmə siqnalı',red:'qırmızı işıq',spd:'sürət',ow:'əks istiqamət',lane:'qarşı zolaq',belt:'kəmər',go:'tərpənmə siqnalı',hit:'toxunma',ped:'piyada',bus:'avtobus zolağı'};
const sum=()=>Object.values(M).reduce((a,b)=>a+b,0),rep=()=>{const L=Object.entries(M).sort((a,b)=>b[1]-a[1]);return L.length?'Səhv: '+sum()+' ('+L.map(([k,n])=>NM[k]+' '+n).join(', ')+')':'Bu sürüşdə səhv yoxdur'};
/* maddə lövhəsi: [maddə, pozuntu, manat, bal, əlavə]. Siqnal verməmək ayrıca yazılmayıb, 327.1-dəki "manevr etmə qaydaları"na aid edilib */
const law=k=>{const v=VIO[k],x={red:'Qırmızı işıqda hərəkətin davam etdirilməsi',bus:'Avtobus zolağında hərəkət',ped:'Piyadaya yüngül xəsarət yetirilməsi. Cərimə əvəzinə hüquq 6 aydan 1 ilədək məhdudlaşdırıla bilər'}[k]||v[1];return{k,a:v[0],f:x,m:v[2],b:v[3]}};
const LX={sig:['man','Siqnal vermədən manevr'],dist:['man','Ara məsafəsi və ya manevr qaydasının pozulması'],mark:['man','Yol cizgisinin tələbinə əməl edilməməsi'],line:['ow','Bütöv xətti keçib qarşı zolaqla hərəkət']};
const lawOf=k=>{const q=LX[k];return q?{...law(q[0]),f:q[1]}:law(k)};
const amt=w=>w.m+' manat'+(w.b?', '+w.b+' bal':''),total=()=>LW.reduce((s,w)=>s+w.m,0);
const card=w=>{const e=document.createElement('span'),b=document.createElement('b');e.className='law'+(w.m?'':' ok');b.textContent=w.m?'Cərimə: '+amt(w):'Cərimə yoxdur';e.append(b,'İXM, maddə '+w.a+'. '+w.f);$('msg').append(e);lawT=3};
const list=()=>{const e=$('ysR'),N=new Map;e.hidden=false;e.textContent=rep();if(!LW.length)return;for(const w of LW){const k=w.a+w.f,q=N.get(k)||{w,n:0};q.n++;N.set(k,q)}const u=document.createElement('ul'),s=document.createElement('small');
  for(const {w,n} of N.values()){const l=document.createElement('li'),t=document.createElement('span'),b=document.createElement('b');t.textContent='Maddə '+w.a+' · '+w.f.split('. ')[0];b.textContent=(n>1?n+' × ':'')+amt(w);l.append(t,b);u.append(l)}
  s.textContent='Real cərimə cəmi '+total()+' manat olardı, oyunda pul tutulmur. Mənbə: İnzibati Xətalar Məcəlləsi, e-qanun.az';e.append(u,s)};
/* w: lawOf() nəticəsi; məbləği olmayan (m 0) yalnız ekranda görünür */
const mist=(k,a,b,w)=>{M[k]=(M[k]||0)+1;ring(300,.2,.18);lawT=0;/* lövhə 3 saniyədən çox qalmır (say vaxtı iki dəfə uzadır), siyahısı fasilədədir */tell(a,b,1.35);if(w){card(w);if(w.m)LW.push(w)}list();return w};
const hit=(v,kind,c)=>{if(!on||v<.8&&kind!='ped'||T-(hT.hit??-9)<3)return;/* dayanmış maşına və ya arxadan başqası toxunubsa, səhv oyunçunun deyil */if(kind=='car'){const p=K.pl,f=c?(c.cx-p.x)*Math.sin(p.h)+(c.cz-p.z)*Math.cos(p.h):0;if(v0<.5||g!='R'&&f<-.6*p.hl)return say(v0<.5?'Sənə toxundular':'Sənə arxadan toxundular','Bu sənin səhvin deyil',2.4)}hT.hit=T;if(kind=='ped')mist('ped','Piyadanı vurdun','Keçidə yaxınlaşanda ayağını əyləcin üstündə saxla',lawOf('ped'));else mist('hit',kind=='car'?'Maşına toxundun':'Maneəyə toxundun','Qabaqdakı maşınla ara saxla, dar yerdə yavaş get',kind=='car'?lawOf('dist'):null)};

/* ---------- MARŞRUT: növbəti dönmə ---------- */
/* marşrut xətti üzrə qabaqdakı ilk dönmə: {d məsafə, s 1 sol / -1 sağ} */
const nextTurn=()=>{const R=K.route;if(!R||R.length<2)return null;const S=[];let s=0,n=0;for(let i=0;i<R.length-1&&s<210;i++){const a=R[i],b=R[i+1],l=hyp(b.x-a.x,b.z-a.z);for(;n<=s+l&&l>0;n+=4)S.push([a.x+(b.x-a.x)*(n-s)/l,a.z+(b.z-a.z)*(n-s)/l]);s+=l}
  const h=(i,j)=>Math.atan2(S[j][0]-S[i][0],S[j][1]-S[i][1]);for(let i=3;i<S.length-3;i++){const a=angd(h(i-3,i),h(i,i+3));if(Math.abs(a)<.6||!inJ(S[i][0],S[i][1]))continue;let m=i,w=Math.abs(a);for(let j=i+1;j<Math.min(i+5,S.length-3);j++){const q=Math.abs(angd(h(j-3,j),h(j,j+3)));if(q>w){w=q;m=j}}const t=angd(h(m-3,m),h(m,m+3));return{d:m*4,s:Math.sign(t),x:S[m][0],z:S[m][1],u:Math.abs(t)>2.4}}return null};
const guide=()=>{pr=K.target?nextTurn():null;if(!pr||pr.u)return;if(!prK||hyp(prK.x-pr.x,prK.z-pr.z)>18)prK={x:pr.x,z:pr.z,f:0};const d=pr.d;if(d<Math.max(26,K.pl.vf*2.6)){if(prK.f<2){prK.f=2;if(sig!=pr.s)tell(pr.s>0?'Sola dön':'Sağa dön',(pr.s>0?'Sol':'Sağ')+' siqnalı ver, güzgüyə bax',2.2);else vo(pr.s>0?'Sola dön':'Sağa dön')}}else if(d<Math.max(70,K.pl.vf*7)&&!prK.f){prK.f=1;tell(km(d)+' sonra '+(pr.s>0?'sola':'sağa'),(pr.s>0?'Sol':'Sağ')+' zolağa keç və siqnalı hazırla',2.8)}};

/* ---------- HƏR KADR ---------- */
const checks=dt=>{const p=K.pl,v=Math.abs(p.vf),kmh=v*3.6,n=p.n,fx=Math.sin(p.h),fz=Math.cos(p.h);
  /* kəmər */if(!belt&&kmh>4){if((beep-=dt)<=0){beep=1.6;ring(1250,.09,.06)}if(!hT.b){hT.b=1;mist('belt','Kəməri bağla','Kəmər maşın tərpənməzdən əvvəl bağlanır',lawOf('belt'))}}
  const jn=inJ(p.x,p.z),s=n&&n.e<0?n.s:null,r=s&&roads[s.road];
  /* sürət */if(n&&n.e<5.5){const lim=roadLim(roads[n.s.road]);/* yolayrıcında hədd bir anlıq dəyişməsin */if(lim!=limQ){limQ=lim;limT=0}else if((limT+=dt)>.5&&limN!=lim){limN=lim;hud()}limHud(lim,null,0,kmh>lim+2);if(kmh>lim+3){/* maddə həddi nə qədər aşmağa görə dəyişir: sürət artarsa, eyni pozuntunun maddəsi yenilənir */const o=Math.floor(kmh-lim),q=spdVio(o),z=q?+q[1]:0,w=()=>q?lawOf(q):{a:'328',f:'Həddi 10 km/saatdan az aşmaq üçün cərimə yazılmayıb',m:0,b:0},t='Burada hədd '+lim+', sən '+Math.round(kmh)+' km/saat gedirsən';if((hT.st=(hT.st||0)+dt)>1.5&&!hT.sf){hT.sf=1;hT.sz=z;hT.sw=mist('spd','Sürəti azalt',t,w());hT.su=0}else if(hT.sf&&z>hT.sz){if((hT.su+=dt)>1){const i=LW.indexOf(hT.sw);if(i>=0)LW.splice(i,1);M.spd--;hT.sz=z;hT.su=0;hT.sw=mist('spd','Sürəti dərhal azalt',t,w())}}else hT.su=0}else{hT.st=0;if(kmh<lim-2)hT.sf=0}}else limHud(0);
  /* istiqamət və zolaq */if(s&&!jn&&!r.ring&&g!='R'){const lx=s.bx-s.ax,lz=s.bz-s.az,l=hyp(lx,lz)||1,ux=lx/l,uz=lz/l,al=fx*ux+fz*uz,t=Math.sign(al),lat=(-(p.x-n.x)*uz+(p.z-n.z)*ux)*t;
    if((s.bt||s.ow)&&al<-.6&&kmh>5){if((hT.o=(hT.o||0)+dt)>1.2&&!hT.of){hT.of=1;mist('ow','Əks istiqamətdəsən','Bu küçə birtərəflidir. Dayan, təhlükəsiz yerdə geri dön',lawOf('ow'))}}else{hT.o=0;if(al>0)hT.of=0}
    if(!s.bt&&!s.ow&&Math.abs(al)>.85&&kmh>8&&lat<-.8){if((hT.l=(hT.l||0)+dt)>2.2&&!hT.lf){hT.lf=1;mist('lane','Qarşı zolaqdasan','Yolun sağ tərəfinə qayıt',/* 327.4 yalnız maşın tam qarşı zolağa keçəndə */lawOf(lat<-p.hw?'line':'mark'))}}else{hT.l=0;if(lat>.3)hT.lf=0}}
  /* avtobus zolağı: sağa dönmək üçün girmək olar, yolayrıcından çıxanda zolağı dəyişməyə vaxt verilir */if(!jn&&g!='R'&&sig!=-1&&!(pr&&pr.s<0&&pr.d<90)&&kmh>8&&busIn()){if((busT+=dt)>4&&!hT.bf){hT.bf=1;mist('bus','Avtobus zolağındasan','Siqnal ver və sol zolağa keç',lawOf('bus'))}}else{busT=0;if(!jn)hT.bf=0}
  /* qırmızı işıq */for(const c of REDL){const dx=p.x-c.x,dz=p.z-c.z;if(Math.abs(dx)>40||Math.abs(dz)>40){c.ya=99;c.yr=0;continue}const a=dx*c.gx+dz*c.gz+p.hl,l=-dx*c.gz+dz*c.gx,b=c.ya??99;c.ya=a;const red=tlS(c.t,K.clock)==2;if(b<0&&a>=0&&a-b<8)c.yr=l>-1&&l<c.half+2&&fx*c.gx+fz*c.gz>.5&&p.vf>.5&&red&&tlS(c.t,K.clock-.3)==2?1:0;if(c.yr){if(!red||a<0)c.yr=0;else if(a>p.hl+3){c.yr=0;mist('red','Qırmızı işıqda keçdin','Qırmızıda dayanma xəttindən əvvəl dayan',lawOf('red'))}}}
  /* dönmə siqnalı: yolayrıcına girəndə və çıxanda istiqamət müqayisə olunur */if(jn){if(!J)J={h:p.h,s:sig,t:0};J.t+=dt;J.o=0;if(sig&&J.t<.8)J.s=sig}else if(J&&(J.o+=dt)>.35){const d=angd(J.h,p.h),D=Math.sign(d);if(Math.abs(d)>.8&&Math.abs(d)<2.5&&g=='D'&&J.t<40){/* marşrutda dönmə kimi elan olunmayan əyri yolda siqnal tələb olunmur */const ann=!K.target||prK&&hyp(prK.x-p.x,prK.z-p.z)<45;if(J.s!=D&&ann)mist('sig','Siqnal vermədin',(D>0?'Sola':'Sağa')+' dönəndə yolayrıcından əvvəl '+(D>0?'sol':'sağ')+' siqnalı ver',lawOf('sig'));if(sig==D)setSig(D)}J=null}
  if(sig&&!jn&&!J&&v>3&&T-sigAt>22){setSig(sig);hint('so','Siqnal açıq qalmışdı','Dönmədən sonra siqnalı söndür')}};
const STEP=['Kəməri bağla','Əyləci bas, D-yə keç','Sol siqnalı ver, arxaya bax','Əyləci yavaş burax'];
const first=()=>{const p=K.pl;if(G<4){const q=!belt?0:g!='D'?1:sig!=1?2:3;if(hyp(p.x-x0,p.z-z0)>1.2&&!mv){mv=1;if(sig!=1)mist('go','Tərpənəndə siqnal ver','Kənardan yola çıxanda sol siqnalı ver və arxaya bax',lawOf('sig'))}if(hyp(p.x-x0,p.z-z0)>16){G=4;if(sig==1)setSig(1);if(!K.target)say('İndi yola çıxdın','Xəritəyə toxun və getmək istədiyin yeri seç',3.4);return}goal('Tərpənmə '+(q+1)+' / 4',STEP[q]);return}
  const t=K.target;goal(t?pr&&!pr.u?(pr.s>0?'Sola, ':'Sağa, ')+km(pr.d):'Düz get':sum()?'Səhv: '+sum():'Səhvsiz',t?t.name+', '+km(K.vd(t)):'Xəritədən yer seç')};
let gt=0;const step=dt=>{if(!on)return;T+=dt;lawT-=dt;if(blk)blk(sigOn?sig:0);if(sig){sigT+=dt;const o=sigT%.72<.38;if(o!=sigOn){sigOn=o;ring(o?1150:850,.035,.03);hud()}}
  checks(dt);v0=Math.abs(K.pl.vf||0);if((gt-=dt)<0){gt=.3;guide()}first();
  const t=K.target;if(t&&hyp(t.sx-K.pl.x,t.sz-K.pl.z)<17){ding(523,659,784);lawT=0;tell('Çatdın: '+t.name,sum()?rep()+(total()?'. Real cərimə '+total()+' manat olardı':''):'Səhvsiz sürdün',4);K.setTarget(null)}};
/* digər maşınlar həddi keçmir, ara saxlayır və yeni sürücünü gözləyir: f oyunçuya qədər boş məsafə (yoxdursa 99) */
const npc=(c,want,f)=>{const q=lv();want=Math.min(want,roadLim(roads[c.e.road])/3.6*(q<2?.8:.95));if(f<30){want=Math.min(want,Math.max(0,(f-(q<2?7:5.5))*.6));/* arxadakı gözləyir; üzbəüz gələn isə ilişib qalmasın */if(Math.cos(c.h-K.pl.h)>.3)c.wait=0}return want};
const dens=q=>[.05,Math.min(.4,q*.45),q][lv()];

/* başlanğıc: sakit küçənin sağ kənarı */
const spot=()=>{const [e,d]=nodeE.hae.find(q=>roads[q[0].road].name=='Həsənoğlu küçəsi'),D=e.bt||e.ow?1:d,q=along(e,e.len*(D>0?.42:.58),{}),f=[q.fx*D,q.fz*D],l=e.half-K.pl.hw-.5;place(q.x-f[1]*l,q.z+f[0]*l,Math.atan2(f[0],f[1]))};
const enter=()=>{on=true;g='P';sig=0;belt=0;hT={};M={};LW=[];lawT=0;v0=0;busT=0;mx=0;cr=0;ig=0;limN=0;limQ=0;J=null;G=0;mv=0;T=0;P.g=P.b=0;bkT=9;pr=null;prK=null;for(const c of REDL){c.ya=99;c.yr=0}spot();x0=K.pl.x;z0=K.pl.z;const c=K.pv;blk=c.mkb||(c.mkb=K.sgOne(c,c.k||cfg.car));
  for(const id of['ysb','ysQ','ysE'])$(id).hidden=false;document.body.classList.add('ysm');hud();tell('Yeni sürücü','Oyun öyrənməyə kömək edir, yolda real nişanlara əməl et',4.5)};
const leave=()=>{if(!on)return;on=false;if(blk)blk(0);blk=null;for(const id of['ysb','ysQ','ysE','ysR'])$(id).hidden=true;mirR(0);document.body.classList.remove('ysm');limHud(0)};
return{pad:{sig:setSig,belt:setBelt,shift,max:setMax,cruise:setCr},LV,lv,enter,leave,step,ctl,hit,npc,dens,hud,mirR,get g(){return g},get bl(){return sig},get parked(){return g=='P'},dbg:{setG,setSig,setBelt,mist,nextTurn,rep,get M(){return M},get LW(){return LW},get J(){return J},get belt(){return belt},get cr(){return cr},get mx(){return mx},get limN(){return limN},crAdd,P}}};
