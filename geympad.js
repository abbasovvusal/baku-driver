/* Geympad (Gamepad API, "standard" düzülüş): sürüş, piyada, kamera, xəritə, foto/təkrar baxış və bütün menyular.
   Qarajda da işləyir, ona görə 1-ci mərhələdə yüklənir. Geympad qoşulmayanda dövr ümumiyyətlə işləmir. */
window.mkGeympad=A=>{
const $=A.$,cl=(v,a,b)=>v<a?a:v>b?b:v,PAGES='https://abbasovvusal.github.io/baku-driver/';
const X=0,O=1,SQ=2,TR=3,LB=4,RB=5,LT=6,RT=7,BACK=8,START=9,UP=12,DN=13,LF=14,RG=15;/* X/O/SQ/TR = Xbox-da A/B/X/Y */
document.head.insertAdjacentHTML('beforeend',`<style>
#keysG{display:none;position:absolute;left:calc(14px + var(--sl));bottom:calc(16px + var(--sb));font-size:16px;margin:0;max-width:46%}
.gp:not(.touch) #keys{display:none}.gp:not(.touch) #keysG{display:block}.gp #touch{display:none}
.gp .gpF{outline:3px solid #fff!important;outline-offset:2px;box-shadow:0 0 0 6px var(--fire)!important}
.gp .gpF:not(input){position:relative;z-index:3}.gp .go.gpF,.gp .go2 .gpF{position:sticky}
#gpC{display:none;position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 2px #2b1038,inset 0 0 0 2px #2b1038;pointer-events:none}#gpC::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--fire);box-shadow:0 0 0 2px #fff}
#mapv #gpT{display:none;left:50%;right:auto;top:auto;bottom:calc(14px + var(--sb));transform:translateX(-50%);max-width:none;white-space:nowrap;pointer-events:none}.cmp #mapv #gpT{font-size:12px;bottom:calc(66px + var(--sb))}
.gp #gpC,.gp #mapv #gpT{display:block}
#gpH{background:var(--deep);border-radius:10px;padding:10px 12px;display:grid;gap:8px;font-size:15px;line-height:1.25}#gpH ul{list-style:none;margin:0;padding:0;display:grid;gap:3px}#gpH li{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:10px}#gpH button,#gpH a{background:#4a1f5e;font-weight:700;border-radius:10px;min-height:44px;color:#fff;display:grid;place-items:center;text-decoration:none}.cmp #gpH{font-size:13px}.cmp #gpH button,.cmp #gpH a{min-height:34px}
</style>`);
$('hud').insertAdjacentHTML('beforeend','<p id="keysG"></p>');
$('mapv').insertAdjacentHTML('beforeend','<div id="gpC"></div><p id="gpT">Sol çubuq: gəz · RT / LT: yaxınlaşdır / uzaqlaşdır · A: seç · Y: YDM · X: servis · B: bağla</p>');
$('pAgain').insertAdjacentHTML('beforebegin','<button id="sGp" aria-controls="gpH" aria-expanded="false"></button>');
$('pAgain').parentElement.insertAdjacentHTML('afterend','<div id="gpH" hidden></div>');

let pad=null,raf=0,last=0,ctx='',held=new Set,prev=[],now=[],ax=[0,0,0,0],free=[1,1,0,0],on=false,own={},stick=false,lbT=0,nav={d:-1,t:0},cur=null,mem=null,blocked=false,seen=false;
const use=v=>{if(on!==v){on=v;document.body.classList.toggle('gp',v);if(!v)mark(null)}};
/* bir neçə geympad varsa, sonuncu toxunulan işləyir */
const read=()=>{let L;try{L=navigator.getGamepads?[...navigator.getGamepads()].filter(p=>p&&p.connected):[]}catch(e){blocked=true;L=[]}
  if(!L.length)return null;let p=L.find(p=>pad&&p.index===pad.index)||L[0];for(const q of L)if(q!==p&&q.buttons.some(b=>b.pressed)&&!p.buttons.some(b=>b.pressed))p=q;
  if(!pad||pad.index!==p.index){prev=[];free=[1,1,0,0]}return p};
/* ölü zona dairəvidir: çubuq mərkəzdə titrəyəndə maşın yana getmir */
const dz=(x,y)=>{const l=Math.hypot(x,y),k=l<.13?0:Math.min(1,(l-.13)/.83)/l;return[x*k,y*k]};
const val=i=>{const b=pad.buttons[i];return b?Math.max(b.value||0,b.pressed&&!b.value?1:0):0};
const dn=i=>now[i]&&!held.has(i),hit=i=>dn(i)&&!prev[i];
const put=(k,v)=>{if(v||own[k]){A.inp[k]=v;own[k]=!!v}};/* yalnız geympadın verdiyi dəyər silinir: klaviatura və barmaq işləməyə davam edir */
const lk=(k,v)=>{if(v||own['L'+k]){A.look[k]=v;if(!!v!==!!own['L'+k])A.look.idle=0;own['L'+k]=!!v}};
const drop=()=>{for(const k of['tg','tb','th','thn','ax'])put(k,0);for(const k of['q','e','x'])lk(k,0);if(stick){stick=false;if(A.look.drag&&A.look.drag.id==='gp')A.look.drag=null}lbT=0};

const HINT=()=>A.mode=='ys'?'RT qaz, LT əyləc, ▲ ▼ qutu (P R N D), ◄ ► dönmə siqnalı, L3 kəmər, A əl əyləci, sağ çubuq ətrafa bax, X arxaya bax, Back xəritə':A.mode=='mek'?'RT qaz, LT əyləc, A əl əyləci, ◄ ► dönmə siqnalı, ▼ kəmər, X arxaya bax, RB kamera, LB (saxla) yenidən':A.foot?'Sol çubuq yeri, A qaç, Y min, B metroya gir, sağ çubuq ətrafa bax, RB kamera, Back xəritə':'RT qaz, LT əyləc, A əl əyləci, B siqnal, Y düş, X arxaya bax, RB kamera, Back xəritə, Start fasilə'+(A.mode=='kar'?', ▲ işlər':'');
const play=dt=>{const [lx,ly]=dz(ax[0],ax[1]),[rx,ry]=dz(ax[2],ax[3]),f=A.foot;
  put('ax',Math.sign(lx)*Math.abs(lx)**1.45);
  put('tg',Math.max(held.has(RT)?0:val(RT)>.04?val(RT):0,f?Math.max(0,-ly):0));put('tb',Math.max(held.has(LT)?0:val(LT)>.04?val(LT):0,f?Math.max(0,ly):0));
  put('th',dn(X)?1:0);if(f&&hit(O))A.metro();put('thn',dn(O)&&!f?1:0);lk('x',dn(SQ)?1:0);
  if(A.mode=='mek'){if(hit(LF))A.sig(1);if(hit(RG))A.sig(-1);if(hit(DN))A.belt()}else if(A.mode=='ys'){if(hit(LF))A.sig(1);if(hit(RG))A.sig(-1);if(hit(UP))A.shift(-1);if(hit(DN))A.shift(1);if(hit(10))A.belt()}else{lk('q',dn(LF)?1:0);lk('e',dn(RG)?1:0)}
  const L=A.look;if((rx||ry)&&(!L.drag||stick)){if(!stick){stick=true;L.drag={id:'gp'};L.dy=L.y;L.dp=L.p}const y=L.dy-rx*Math.abs(rx)*3*dt;L.dy=Math.atan2(Math.sin(y),Math.cos(y));L.dp=cl(L.dp-ry*Math.abs(ry)*1.6*dt,A.LPD,A.LPU)}else if(stick){stick=false;if(L.drag&&L.drag.id==='gp')L.drag=null;L.idle=0;L.st=1}
  if(hit(TR))A.foot_();if(hit(RB))A.cam();if(hit(UP)&&A.mode=='kar')A.jobs();
  if(dn(LB)){if(lbT>=0&&(lbT+=dt)>.5){lbT=-1;A.reset()}}else lbT=0;
  const t=HINT(),e=$('keysG');if(e.textContent!==t)e.textContent=t;
  if(hit(START))A.pause();else if(hit(BACK))A.openMap()};
const map=dt=>{const [lx,ly]=dz(ax[0],ax[1]),[rx,ry]=dz(ax[2],ax[3]),x=cl(lx+rx+dn(RG)-dn(LF),-1,1),y=cl(ly+ry+dn(DN)-dn(UP),-1,1),z=(held.has(RT)?0:val(RT))-(held.has(LT)?0:val(LT));if(x||y||Math.abs(z)>.05)A.mapMove(x*620*dt,y*620*dt,Math.exp(z*1.8*dt));
  if(hit(X))A.mapPick();else if(hit(TR))A.ydm();else if(hit(SQ))A.srv();else if(hit(RB))$('mapKad').click();else if(hit(O)||hit(BACK)||hit(START))$('mapX').click()};

/* ---------- MENYULAR: istiqamətə görə ən yaxın düyməyə keçir ---------- */
const root=()=>{if(!$('ld').hidden)return $('ldE').hidden?null:$('ldE');const v=$('ftV');if(v&&!v.hidden)return v;for(const id of['menu','pause','jobs','metro','mek','onl','over'])if($(id)&&!$(id).hidden)return $(id);return null};
const list=r=>[...r.querySelectorAll('button,input,summary,a[href]')].filter(e=>!e.disabled&&e.type!='text'&&(e.checkVisibility?e.checkVisibility({visibilityProperty:true}):e.offsetParent)&&e.getBoundingClientRect().width>0);
const box=e=>{const r=e.getBoundingClientRect();return A.ROT?{l:r.top,r:r.bottom,t:innerWidth-r.right,b:innerWidth-r.left}:{l:r.left,r:r.right,t:r.top,b:r.bottom}};
/* picks() düymələri yenidən yaradır: yeri id və ya valideyn + sıra ilə yadda saxlanır */
const keyOf=e=>{if(e.id)return['#'+e.id];let p=e.parentElement;while(p&&!p.id)p=p.parentElement;return p?['#'+p.id,[...p.querySelectorAll('button,input,summary,a[href]')].indexOf(e),e.dataset.k]:null};
const find=k=>{if(!k)return null;const p=document.querySelector(k[0]);if(!p||k.length==1)return p;const L=[...p.querySelectorAll('button,input,summary,a[href]')];return k[2]&&L.find(e=>e.dataset.k===k[2])||L[Math.min(k[1],L.length-1)]||null};
const mark=(e,sc)=>{for(const q of document.querySelectorAll('.gpF'))if(q!==e)q.classList.remove('gpF');cur=e;if(!e)return;mem=keyOf(e);e.classList.add('gpF');try{e.focus({preventScroll:true})}catch(_){}if(sc)e.scrollIntoView({block:'center',inline:'center'})};
const main=r=>{const L=list(r),a=document.activeElement;return L.includes(a)?a:L.find(e=>e.matches('.go'))||L[0]||null};
const ensure=r=>{if(cur&&cur.isConnected&&r.contains(cur)&&!cur.disabled&&list(r).includes(cur)){if(!cur.classList.contains('gpF'))cur.classList.add('gpF');return cur}const m=find(mem),e=m&&r.contains(m)&&list(r).includes(m)?m:main(r);mark(e);return e};
const move=(r,d)=>{const c=ensure(r);if(!c)return;
  if(c.type=='range'&&d>1){const s=+c.step||1,k=c.id=='vS'?1:Math.max(1,Math.round((c.max-c.min)/40/s));c.value=+c.value+(d==3?1:-1)*s*k;c.dispatchEvent(new Event('input',{bubbles:true}));return}
  const a=box(c),h=d>1,sg=d&1?1:-1;let best=null,bd=1e9;
  for(const e of list(r)){if(e===c)continue;const b=box(e),g=h?(sg>0?b.l-a.r:a.l-b.r):(sg>0?b.t-a.b:a.t-b.b),mid=h?((b.l+b.r)-(a.l+a.r))/2*sg:((b.t+b.b)-(a.t+a.b))/2*sg;if(mid<=2||g<-Math.min(h?b.r-b.l:b.b-b.t,h?a.r-a.l:a.b-a.t)*.5)continue;
    const o=h?Math.max(0,b.t-a.b,a.t-b.b):Math.max(0,b.l-a.r,a.l-b.r),q=h?Math.abs(b.t+b.b-a.t-a.b)/2:Math.abs(b.l+b.r-a.l-a.r)/2;if(h&&o>0)continue;const s=Math.max(0,g)+o*2+q*.15;if(s<bd){bd=s;best=e}}
  if(best)mark(best,true)};
const back=r=>{const b={pause:'pGo',jobs:'jBack',metro:'mtX',onl:'onX',ftV:'ftVX'}[r.id];if(b)return $(b).click();/* imtahanı və nəticəni təsadüfən bağlamasın: yalnız geri düyməsini göstərir */const e=r.id=='mek'?r.querySelector('[data-a="hm"],[data-a="mn"]'):r.id=='over'?$('oMenu'):null;if(e)mark(e,true)};
const menu=(dt,t)=>{const r=root();if(!r)return;ensure(r);const [lx,ly]=dz(ax[0],ax[1]),[,ry]=dz(ax[2],ax[3]);
  let d=dn(UP)||ly<-.55?0:dn(DN)||ly>.55?1:dn(LF)||lx<-.55?2:dn(RG)||lx>.55?3:-1;if(nav.w){if(d<0)nav.w=0;d=-1}
  if(d!==nav.d){nav.d=d;nav.t=t+380;if(d>=0)move(r,d)}else if(d>=0&&t>nav.t){nav.t=t+110;move(r,d)}
  if(ry)r.scrollTop+=ry*900*dt;
  if(r.id=='menu'){const g=hit(LB)?'cPrev':hit(RB)?'cNext':'';if(g&&!$('garage').hidden)$(g).click()}
  if(hit(X)){const e=ensure(r);if(e&&e.type!='range')e.click()}
  else if(hit(O))back(r);else if(hit(START)){if(r.id=='pause')$('pGo').click();else if(r.id=='menu'&&!$('go').disabled)$('go').click()}};

const loop=t=>{raf=0;pad=read();if(!pad){drop();use(false);info();return}raf=requestAnimationFrame(loop);const dt=cl((t-last)/1000,.001,.05);last=t;
  prev=now;now=pad.buttons.map((b,i)=>b.pressed||(i==LT||i==RT)&&b.value>.5);for(let i=0;i<4;i++){const v=pad.axes[i]||0;/* standart olmayan sükan və pedallarda ox kənarda dayana bilər: bir dəfə mərkəzdən keçənə qədər sayılmır */if(Math.abs(v)<.3)free[i]=1;ax[i]=free[i]?v:0}
  const F=A.FT,c=!$('ld').hidden?'ld':F&&F.on?(F.shotOn?'shot':'ft'):A.state;
  if(c!==ctx){if(ctx=='play')drop();ctx=c;/* menyuda basılmış düymə oyunda (və ya əksinə) ikinci dəfə işləməsin */held=new Set(now.map((v,i)=>v?i:-1).filter(i=>i>=0));nav.w=1;cur=null}
  for(const i of held)if(!now[i]&&!(i==LT||i==RT)||(i==LT||i==RT)&&val(i)<.1)held.delete(i);
  if(now.some((v,i)=>v&&!prev[i])||Math.hypot(ax[0],ax[1])>.3||Math.hypot(ax[2],ax[3])>.3||val(LT)>.2||val(RT)>.2){use(true);if(c!='map'&&now.some((v,i)=>v&&!prev[i]))A.wake()}
  if(!on){drop();return}
  if(c=='play')play(dt);else if(c=='map')map(dt);else if(c=='ft'){const [lx,ly]=dz(ax[0],ax[1]),[rx,ry]=dz(ax[2],ax[3]);F.pad({lx,ly,rx,ry,z:val(RT)-val(LT),hit},dt)}else menu(dt,t)};
const kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};

/* ---------- FASİLƏ SƏHİFƏSİ: vəziyyət və düymələrin izahı ---------- */
const info=()=>{const b=$('sGp'),h=$('gpH'),ok=!!pad;b.textContent='🎮 Geympad: '+(ok?'qoşulub':'yoxdur');b.setAttribute('aria-expanded',!h.hidden);if(h.hidden)return;
  const li=[['RT / R2','qaz'],['LT / L2','əyləc və geri'],['Sol çubuq','sükan, piyada: yeri'],['Sağ çubuq','ətrafa bax'],['A / ✕','əl əyləci (drift), piyada: qaç'],['B / ○','siqnal, piyada: metroya gir'],['X / □','arxaya bax'],['Y / △','düş, min'],['RB / R1','kamera'],['LB / L1 (saxla)','yola qayıt'],['◄ ►','yana bax, məktəbdə və «Yeni sürücü»də: dönmə siqnalı'],['▼','məktəbdə: kəmər'],['▲','karyerada: işlər'],['▲ ▼','«Yeni sürücü»də: P R N D'],['L3 (sol çubuğu bas)','«Yeni sürücü»də: kəmər'],['Back / Share','xəritə'],['Start / Options','fasilə']];
  h.innerHTML=(ok?pad.mapping=='standard'?'':'<span>Bu geympadın düzülüşü standart deyil, düymələr fərqli ola bilər.</span>':blocked?`<span>Bu pəncərədə geympad bağlıdır. Oyunu brauzerdə aç.</span><a href="${PAGES}" target="_blank" rel="noopener">Brauzerdə aç</a>`:'<span>Geympadı USB və ya Bluetooth ilə qoş, sonra onun istənilən düyməsini bas.</span>')+`<ul>${li.map(([a,c])=>`<li><b>${a}</b><span>${c}</span></li>`).join('')}</ul><button id="gpV">Titrəmə: ${A.cfg.gpv??1?'açıq':'bağlı'}</button>`;
  $('gpV').onclick=()=>{A.cfg.gpv=(A.cfg.gpv??1)?0:1;A.save();info();rum(9)}};
$('sGp').onclick=()=>{$('gpH').hidden=!$('gpH').hidden;info()};
/* zərbədə titrəmə: dəstəkləməyən geympad və brauzerdə sakitcə keçilir */
const rum=v=>{if(!on||!pad||!(A.cfg.gpv??1))return;try{const p=[...navigator.getGamepads()].find(p=>p&&p.index===pad.index),a=p&&p.vibrationActuator;if(a&&a.playEffect){const r=a.playEffect('dual-rumble',{duration:cl(60+v*14,80,380),strongMagnitude:cl(v/14,.12,1),weakMagnitude:cl(v/9,.2,1)});r&&r.catch&&r.catch(()=>{})}}catch(e){}};

addEventListener('gamepadconnected',()=>{kick();setTimeout(()=>{info();if(!seen&&A.state=='play'){seen=true;A.say('🎮 Geympad qoşuldu','Düymələrin siyahısı fasilə menyusundadır',2.4)}},60)});
addEventListener('gamepaddisconnected',e=>{if(pad&&e.gamepad&&e.gamepad.index===pad.index&&on&&A.state=='play'){drop();A.pause()}setTimeout(info,60)});
addEventListener('pointerdown',()=>use(false),true);addEventListener('keydown',e=>{if(e.isTrusted)use(false)},true);
try{const fp=document.featurePolicy;if(fp&&fp.allowsFeature&&!fp.allowsFeature('gamepad'))blocked=true}catch(e){}
pad=read();if(pad)kick();info();
return{rum,get on(){return on},get pad(){return pad},get cur(){return cur},get blocked(){return blocked}}};
