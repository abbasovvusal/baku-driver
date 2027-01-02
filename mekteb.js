'use strict';
/* Sürücülük məktəbi: nəzəri imtahan, meydança, şəhər imtahanı.
   Əsas: DİN-in Təlimatı (e-qanun.az, 24164): 10 sual, 15 dəqiqə, ən azı 9 düzgün cavab; praktiki imtahanda hər səhvə cərimə balı, 100 bal = "qeyri-məqbul".
   MEKG: meydançanın yeri və yoxuşun hündürlüyü (game.js yolları quranda da lazımdır). mkMekteb(K): oyunun köməkçiləri ilə rejimin özü.
   Yerli koordinatlar: z yola tərəf (H istiqaməti), x onun soluna. Ölçülər metrlədir. */
window.MEKG=(()=>{
const cx=-3410.9,cz=-3489.6,H=Math.atan2(0.8214,0.5703),s=Math.sin(H),c=Math.cos(H),HW=48,HL=37;
/* yoxuş: 16 dərəcə (mailliyi .2867), qabaqda və arxada eyni, üstü düz */
const RX=40,RW=2.3,K=.2867,Z=[-14,-12.5,-3.5,-2,3,4.5,13.5,15];
const slope=z=>z<Z[0]||z>Z[7]?0:z<Z[1]?K*(z-Z[0])/1.5:z<Z[2]?K:z<Z[3]?K*(Z[3]-z)/1.5:z<Z[4]?0:z<Z[5]?-K*(z-Z[4])/1.5:z<Z[6]?-K:-K*(Z[7]-z)/1.5;
const T_=[];{let h=0;for(let z=Z[0];z<=Z[7]+.01;z+=.05){T_.push(h);h+=slope(z+.025)*.05}}
const hz=z=>z<=Z[0]||z>=Z[7]?0:Math.max(0,T_[Math.min(T_.length-1,Math.round((z-Z[0])/.05))]);
const loc=(x,z)=>{const dx=x-cx,dz=z-cz;return[dx*c-dz*s,dx*s+dz*c]},wld=(x,z)=>[cx+x*c+z*s,cz-x*s+z*c];
const G={cx,cz,H,HW,HL,RX,RW,Z,slope,hz,loc,wld,
 inside:(x,z)=>{const dx=x-cx,dz=z-cz;if(dx*dx+dz*dz>4200)return false;return Math.abs(dx*c-dz*s)<HW&&Math.abs(dx*s+dz*c)<HL},
 /* yoxuşdadırsa hündürlük, g-yə mailliyin dünya istiqaməti */
 y:(x,z,g)=>{const dx=x-cx,dz=z-cz;if(dx*dx+dz*dz>2700)return 0;const lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx-RX)>RW||lz<=Z[0]||lz>=Z[7])return 0;const k=slope(lz);g.x=k*s;g.z=k*c;return hz(lz)}};
/* adi bina və ağac düşməyən sahə: meydança və giriş yolu */
const box=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(q=>wld(...q));
if(window.BNA){window.BNA.mek=box(-HW-1,HW+1,-HL-1,HL+1);window.BNA.mekg=box(-5,13,HL,69)}
return G})();

/* ---------- ekran: məktəb səhifəsi, kəmər və dönmə siqnalı düymələri ---------- */
document.body.insertAdjacentHTML('beforeend',`<style>
#mek{width:min(780px,100%);align-content:start}#mek h2{font-size:28px}#mek .st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#mek .st button,#mek .el button{background:var(--deep);padding:10px;text-align:left;line-height:1.2;font-size:15px;display:flex;flex-direction:column;gap:3px;justify-content:start}
#mek .st b,#mek .el b{font-size:19px}#mek .ok{box-shadow:inset 0 0 0 2px #3ccf6e}#mek button:disabled{opacity:.5}
#mek .el{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#mek .rw{display:flex;gap:8px;flex-wrap:wrap}#mek .rw button{flex:1 1 140px;background:var(--deep);font-weight:700;padding:0 12px}#mek .rw .go{background:var(--fire)}
#mek .top{display:flex;justify-content:space-between;gap:12px;align-items:baseline;font-variant-numeric:tabular-nums}
#mek .qz{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}#mek .qz.im{grid-template-columns:minmax(0,200px) minmax(0,1fr);align-items:center}#mek .qz svg{width:100%;max-height:150px;display:block}
#mek .q{font-size:21px;font-weight:700;line-height:1.2}#mek .an{display:grid;gap:7px}#mek .an button{background:var(--deep);text-align:left;padding:8px 14px;line-height:1.2}
#mek .an .g{background:#1f7a45}#mek .an .b{background:#8d1f2c}#mek .an .s{outline:3px solid #fff;outline-offset:-3px}#mek .ex{background:#0004;border-radius:10px;padding:8px 12px;font-size:16px}
#mek .dots{display:flex;gap:4px}#mek .dots i{flex:1;height:6px;border-radius:3px;background:#0005}#mek .dots .g{background:#3ccf6e}#mek .dots .b{background:#ff6a5a}#mek .dots .c{background:#fff}
#mek ul{margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:16px}#mek li{display:flex;justify-content:space-between;gap:12px;background:#0003;border-radius:8px;padding:5px 10px}#mek li b{white-space:nowrap}
#mek .lic{background:linear-gradient(120deg,#f7d9e4,#dfe6f7);color:#2b1038;border-radius:14px;padding:14px 16px;display:grid;grid-template-columns:auto 1fr;gap:4px 16px;align-items:center;font-size:16px;max-width:460px}#mek .lic .c{font-size:54px;font-weight:800;line-height:1;grid-row:1/5}
.cmp #mek h2,.rot #mek h2{font-size:21px}.cmp #mek .q{font-size:17px}.cmp #mek .st button,.cmp #mek .el button{font-size:13px;padding:7px 9px}.cmp #mek .st b,.cmp #mek .el b{font-size:15px}.cmp #mek .an button{font-size:15px;min-height:40px;padding:5px 12px}.cmp #mek .an.two{grid-template-columns:repeat(2,minmax(0,1fr))}.cmp #mek .two .q{grid-column:1/-1}.cmp #mek .ex,.cmp #mek li{font-size:14px}.cmp #mek .qz svg{max-height:118px}.cmp #mek .rw button{font-size:15px;min-height:40px}.cmp #mek .lic{padding:9px 14px;font-size:14px}.cmp #mek .lic .c{font-size:42px}
.rot #mek{width:min(780px,100%);align-content:start}
@media (orientation:portrait){html:not(.rot) #mek .qz.im{grid-template-columns:minmax(0,1fr)}html:not(.rot) #mek .an.two{grid-template-columns:minmax(0,1fr)}html:not(.rot) #mek .st{grid-template-columns:minmax(0,1fr)}html:not(.rot) #mek .el{grid-template-columns:repeat(2,minmax(0,1fr))}}
#mkb{position:absolute;left:calc(12px + var(--sl));bottom:calc(56px + var(--sb));display:flex;gap:7px}#mkb button{background:#2b1038cc;border:2px solid #ffffff60;min-width:50px;font-weight:700;font-size:15px;padding:0 10px}
#mkb button svg{width:22px;height:22px;fill:#fff;display:block;margin:auto}#mkb .on{background:#1f7a45;border-color:#fff}#mkb .bl{background:#ffa21a}#mkb .bad{background:#a3202c}
.touch #mkb{bottom:calc(66px + var(--wz) + var(--sb))}.rot .touch #mkb,.rot #mkb{bottom:calc(20px + var(--wz) + var(--sb))}.touch.btns #mkb{bottom:calc(192px + var(--sb))}.rot .btns #mkb{bottom:calc(142px + var(--sb))}.tilt #mkb{bottom:calc(82px + var(--sb))!important}
@media (max-height:480px) and (orientation:landscape){.touch #mkb{bottom:calc(20px + var(--wz) + var(--sb))}.touch.btns #mkb{bottom:calc(142px + var(--sb))}}
.cmp #mkb button{font-size:13px;min-height:40px;min-width:46px;padding:0 8px}
</style>
<section class="sheet" id="mek" hidden></section>`);
document.getElementById('hud').insertAdjacentHTML('beforeend',`<div id="mkb" hidden><button id="mkL" aria-label="Sol siqnal"><svg viewBox="0 0 24 24"><path d="M11 3v5h11v8H11v5L1 12z"/></svg></button><button id="mkK">Kəmər</button><button id="mkR" aria-label="Sağ siqnal"><svg viewBox="0 0 24 24"><path d="M13 3v5H2v8h11v5l10-9z"/></svg></button></div>`);

window.mkMekteb=K=>{
const {T,$,G,FL,flat,cv,tex,near,along,roads,edges,nodeE,deg,JT,JX,RBN,inJ,inGS,BUS,clamp,lerp,hyp,angd,corners,place,say,ding,ring,goal,cBox,plainMat,cityAdd,scene,peds,tlS,tlKey,REDL,roadLim,limHud,cfg,save,inp,tr}=K,M=window.MEKG,{Q,T:QT}=window.MEKS;
const st=()=>cfg.mek||(cfg.mek={th:0,me:0,ci:0}),TAU=Math.PI*2;
const loc=()=>M.loc(K.pl.x,K.pl.z),put=(x,z,h)=>{const w=M.wld(x,z);place(w[0],w[1],M.H+h);K.camReset()};
/* maşının dörd küncü yerli koordinatlarda: [ön sol, ön sağ, arxa sağ, arxa sol] sırası vacib deyil */
const crn=()=>corners(K.pl).map(p=>M.loc(p[0],p[1]));

/* ---------- MEYDANÇANIN QURULUŞU ---------- */
const TX=22,TH=4.9,TZ=[-13,5];/* dar yer: x=TX, yarım en, z aralığı */
const BX=[-7.4,-1],BZ=[-3.25,.25];/* boks: sağ tərəfdə, ağzı x=-1 */
const PK=-21.2,PS=[-1.6,5.8],PW=2.35;/* paralel dayanma: səkinin kənarı x, yerin z aralığı, eni */
const SX=-36,SZ=[-18,-8.5,1,10.5,20];
const cones=[],pole=(x,z,e)=>cones.push({x,z,e,t:1}),cone=(x,z,e)=>cones.push({x,z,e,t:0});
for(let z=TZ[0];z<=TZ[1]+.1;z+=3){cone(TX-TH-.2,z,'dar');cone(TX+TH+.2,z,'dar')}for(let x=TX-TH+2.45;x<TX+TH-1;x+=2.45)cone(x,TZ[1]+.2,'dar');
for(const x of[-1,-3.1,-5.2,-7.4])for(const z of BZ)pole(x,z,'boks');pole(-7.4,-1.5,'boks');
for(const z of PS)for(const x of[PK+.25,PK+PW])pole(x,z,'par');
for(const z of SZ)cone(SX,z,'ilan');
const bez=(x0,x1,z0,z1)=>({x0,x1,z0,z1});
const EL={
 yox:{n:'Yoxuş',d:'16° yoxuşda dayan və geriyə sürüşmədən tərpən',s:[M.RX,-27,0],a:bez(33,47,-33,22),off:1,say:'Yoxuşa qalx, sarı xəttə çatmadan dayan və əyləci basılı saxla'},
 dar:{n:'Dar yerdə dönmə',d:'Dar yerdə bir dəfə geri verməklə tərsinə dön',s:[TX-TH/2,-26,0],a:bez(TX-TH,TX+TH,TZ[0],TZ[1]),say:'Konusların arasına gir, bir dəfə geri ver və girdiyin yerdən çıx'},
 boks:{n:'Boksa geri girmə',d:'Dirəklərin arasına geri-geri gir',s:[3.6,-15,0],a:bez(-1,10,-22,16),say:'Boksu keç, dayan, sonra geri-geri boksa gir'},
 par:{n:'Paralel dayanma',d:'İki maşın arasına, səkinin yanına',s:[-15.8,-15,0],a:bez(PK+PW-.1,-11,-22,16),say:'Boş yeri keç, dayan, sonra geri-geri səkinin yanına gir'},
 ilan:{n:'İlan',d:'Konusların arasından növbə ilə keç',s:[SX,-30,0],a:bez(SX-6.5,SX+6.5,-34,27),off:1,say:'Birinci konusu sağında saxla, sonra növbə ilə keç'}};
const EXM=['yox','dar','boks'];/* Təlimatın B üçün meydança bölmələri: II, III, XIII */

const grp=new T.Group;grp.position.set(M.cx,0,M.cz);grp.rotation.y=M.H;grp.matrixAutoUpdate=true;
{/* asfalt və xətlər */
 const w=(x,z)=>M.wld(x,z),rect=(f,x0,x1,z0,z1)=>{const a=w(x0,z0),b=w(x1,z0),c=w(x1,z1),d=w(x0,z1);f.tri(a,b,c,[x0/12,z0/12],[x1/12,z0/12],[x1/12,z1/12]);f.tri(a,c,d,[x0/12,z0/12],[x1/12,z1/12],[x0/12,z1/12])};
 const as=new FL,wh=new FL,yl=new FL,kb=new FL;rect(as,-M.HW,M.HW,-M.HL,M.HL);rect(as,0,8,M.HL,72);
 const at=tex(cv(512,512,(g,a,b)=>{g.fillStyle='#5b5960';g.fillRect(0,0,a,b);for(let i=0;i<13000;i++){g.fillStyle=Math.random()<.5?'#ffffff10':'#0000001c';g.fillRect(Math.random()*a,Math.random()*b,2,2)}}));
 const ln=(f,x0,z0,x1,z1,t=.13)=>{const l=hyp(x1-x0,z1-z0),nx=-(z1-z0)/l*t/2,nz=(x1-x0)/l*t/2,P=[w(x0+nx,z0+nz),w(x1+nx,z1+nz),w(x1-nx,z1-nz),w(x0-nx,z0-nz)];f.tri(P[0],P[1],P[2]);f.tri(P[0],P[2],P[3])},fr=(f,b)=>{ln(f,b.x0,b.z0,b.x1,b.z0);ln(f,b.x1,b.z0,b.x1,b.z1);ln(f,b.x1,b.z1,b.x0,b.z1);ln(f,b.x0,b.z1,b.x0,b.z0)};
 fr(wh,EL.boks.a);fr(wh,EL.par.a);fr(wh,{x0:TX-TH,x1:TX+TH,z0:TZ[0],z1:TZ[1]});
 fr(yl,{x0:BX[0],x1:BX[1],z0:BZ[0],z1:BZ[1]});fr(yl,{x0:PK,x1:PK+PW,z0:PS[0],z1:PS[1]});
 for(const e of Object.values(EL)){const [x,z]=e.s;ln(wh,x-1.6,z+2.8,x+1.6,z+2.8,.3)}
 for(let z=-34;z<34;z+=3)for(const x of[-28.500,-9.200,13.5,31])ln(wh,x,z,x,z+1.4,.1);
 for(let z=M.HL+1;z<70;z+=4)ln(wh,4,z,4,z+2,.13);
 rect(kb,PK-1.6,PK,-9,13);
 const fl=(f,m,o)=>flat(f.geo(),m,o);fl(as,new T.MeshStandardMaterial({map:at,side:2,roughness:.92,envMapIntensity:.2}),-14.45);fl(wh,new T.MeshLambertMaterial({color:0xf1eee6,side:2}),-14.3);fl(yl,new T.MeshLambertMaterial({color:0xffc526,side:2}),-14.25);
 /* yazılar */
 const NM=[['1',M.RX,-31],['2',TX,-31],['3',4.5,-31],['4',-16,-31],['5',SX,-33.500]];for(const [t,x,z] of NM){const m=new T.Mesh(new T.PlaneGeometry(2.6,2.6).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:tex(cv(128,128,g=>{g.fillStyle='#f1eee6';g.font='800 116px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,64,70)})),blending:T.CustomBlending,depthWrite:false}));m.position.set(x,.03,z);m.rotation.y=Math.PI;m.renderOrder=-14;grp.add(m)}}
{/* yoxuş, hasar, köşk */
 const g=new G,C=0xa9a59c,A=0x605e65,N=58,z0=M.Z[0],z1=M.Z[7],W=M.RW;
 for(let i=0;i<N;i++){const a=z0+(z1-z0)*i/N,b=z0+(z1-z0)*(i+1)/N,ya=M.hz(a)+.02,yb=M.hz(b)+.02,x=M.RX,R=[x,-9,(a+b)/2];g.q([x-W,ya,a],[x+W,ya,a],[x+W,yb,b],[x-W,yb,b],A,R);
  for(const s of[-1,1]){g.q([x+s*W,0,a],[x+s*W,0,b],[x+s*W,yb+.28,b],[x+s*W,ya+.28,a],C,[x+s*9,0,a].map((v,k)=>k?v:x));g.q([x+s*W,ya+.28,a],[x+s*(W-.2),ya+.28,a],[x+s*(W-.2),yb+.28,b],[x+s*W,yb+.28,b],i%4<2?0xd8262b:0xf4f4f2,R);g.q([x+s*(W-.2),ya,a],[x+s*(W-.2),yb,b],[x+s*(W-.2),yb+.28,b],[x+s*(W-.2),ya+.28,a],i%4<2?0xd8262b:0xf4f4f2,[x+s*W,ya,a])}}
 for(const s of[-1,1])for(let z=z0+4;z<z1-3;z+=3){const y=M.hz(z);g.box(M.RX+s*(W+.05),0,z,.09,y+1.1,.09,0xc8ccd0);const y2=M.hz(Math.min(z+3,z1-3.01));if(z+3<z1-3)g.q([M.RX+s*(W+.05),y+1.05,z],[M.RX+s*(W+.05),y2+1.05,z+3],[M.RX+s*(W+.05),y2+.95,z+3],[M.RX+s*(W+.05),y+.95,z],0xc8ccd0,[M.RX,y,z])}
 /* dayanma xətti yoxuşda */{const z=-4.1,y=M.hz(z)+.05;g.q([M.RX-W+.25,y,z],[M.RX+W-.25,y,z],[M.RX+W-.25,M.hz(z+.4)+.05,z+.4],[M.RX-W+.25,M.hz(z+.4)+.05,z+.4],0xffc526,[M.RX,-9,z])}
 for(const s of[-1,1]){const w=M.wld(M.RX+s*(W+.1),.5);cBox(w[0],w[1],.24,z1-z0,M.H)}
 /* səki (paralel dayanma) */g.box(PK-.8,0,2,1.6,.14,22,0xb9b2a4);g.box(PK-.1,0,2,.2,.15,22,0xe4e0d7);
 /* paralel dayanmada iki maşını əvəz edən su dolu maneələr */for(const [z,s] of[[PS[0],-1],[PS[1],1]])for(let i=0;i<3;i++)for(const x of[PK+.7,PK+1.75])g.box(x,0,z+s*(.95+i*1.3),.95,.8,1.2,(i+(x>PK+1))%2?0xf4f4f2:0xd8262b,{w2:.6});
 for(const [z,s] of[[PS[0],-1],[PS[1],1]]){const w=M.wld(PK+1.25,z+s*2.4);cBox(w[0],w[1],2,3.8,M.H)}
 /* hasar */const F=(x0,z0,x1,z1)=>{const l=hyp(x1-x0,z1-z0),n=Math.max(1,Math.round(l/4)),al=Math.abs(x1-x0)>Math.abs(z1-z0);for(let i=0;i<=n;i++)g.box(lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),.1,1.9,.1,0x7d858c);for(const y of[.35,.8,1.25,1.7])g.box((x0+x1)/2,y,(z0+z1)/2,al?l:.05,.07,al?.05:l,0x3f8a5a);const w=M.wld((x0+x1)/2,(z0+z1)/2);cBox(w[0],w[1],al?l:.2,al?.2:l,M.H)};
 const X=M.HW-.4,Zf=M.HL-.4;F(-X,-Zf,X,-Zf);F(-X,-Zf,-X,Zf);F(X,-Zf,X,Zf);F(-X,Zf,-.5,Zf);F(8.500,Zf,X,Zf);for(const x of[-.8,8.8]){g.box(x,0,Zf,.5,3,.5,0xe9e4d8);g.box(x,3,Zf,.7,.2,.7,0x4a1f5e)}
 /* imtahan otağı */const bx=-22,bz=30;g.box(bx,0,bz,16,3.6,7,0xe9e2d2);g.box(bx,3.6,bz,16.8,.35,7.8,0x4a1f5e);g.box(bx,.9,bz-3.53,12.5,1.5,.06,0x35505f);g.box(bx+5.8,0,bz-3.56,1.3,2.5,.08,0x5a3a26);for(let i=-2;i<3;i++)g.box(bx+i*2.6,.9,bz-3.58,.12,1.5,.06,0xf4f4f2);{const w=M.wld(bx,bz);cBox(w[0],w[1],16,7,M.H)}
 /* işıq dirəkləri */for(const [x,z] of[[-45,-34],[45,-34],[-45,33],[45,33],[12,33.500],[13.5,-35]]){g.cyl(x,0,z,.13,9,0x7d858c,{n:8,r2:.08});g.box(x,8.9,z,1.1,.16,.5,0xfff0c8)}
 const m=new T.Mesh(g.geo(),plainMat);m.castShadow=m.receiveShadow=true;grp.add(m);
 const sg=(w,h,W,Hh,t1,t2,x,y,z,ry)=>{const q=new T.Mesh(new T.PlaneGeometry(W,Hh),new T.MeshLambertMaterial({map:tex(cv(w,h,g=>{g.fillStyle='#1557b0';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#fff';g.textAlign='center';g.font='800 '+h*.36+'px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';g.fillText(t1,w/2,h*.47,w-50);g.font='500 '+h*.22+'px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';g.fillText(t2,w/2,h*.78,w-50)})),side:2}));q.position.set(x,y,z);q.rotation.y=ry;grp.add(q)};
 sg(1024,192,9.6,1.8,'SÜRÜCÜLÜK MƏKTƏBİ','Təlim və imtahan meydançası',4,4.1,Zf,0);sg(1024,192,9.6,1.8,'SÜRÜCÜLÜK MƏKTƏBİ','Çıxış',4,4.1,Zf-.06,Math.PI);sg(1024,160,8,1.25,'NƏZƏRİ İMTAHAN','10 sual, 15 dəqiqə',bx-1.5,2.95,bz-3.6,Math.PI);
 const pb=new G;for(const x of[-.8,8.8])pb.box(x,3.2,Zf,.25,1.9,.25,0x8d939a);grp.add(new T.Mesh(pb.geo(),plainMat));}
/* konus və dirəklər: yıxıla bilir */
const cGeo=(()=>{const g=new G;g.box(0,0,0,.36,.05,.36,0x26262a);g.cyl(0,.05,0,.14,.22,0xff6b1c,{n:10,r2:.105});g.cyl(0,.27,0,.105,.12,0xf6f6f4,{n:10,r2:.08});g.cyl(0,.39,0,.08,.22,0xff6b1c,{n:10,r2:.03});return g.geo()})(),
 pGeo=(()=>{const g=new G;g.cyl(0,0,0,.18,.07,0x26262a,{n:10});for(let i=0;i<6;i++)g.cyl(0,.07+i*.25,0,.04,.25,i%2?0xf6f6f4:0xd8262b,{n:8});return g.geo()})();
const iM=[cGeo,pGeo].map((g,t)=>{const L=cones.filter(c=>c.t==t),m=new T.InstancedMesh(g,plainMat,L.length);m.castShadow=true;m.instanceMatrix.setUsage(T.DynamicDrawUsage);L.forEach((c,i)=>c.i=i);grp.add(m);return m}),dm=new T.Object3D;
const cPose=c=>{dm.position.set(c.x+(c.dx||0),c.f?.12*Math.min(1,c.f):0,c.z+(c.dz||0));dm.rotation.set(0,0,0);if(c.f)dm.rotation.set(Math.cos(c.fa)*1.45*c.f,0,-Math.sin(c.fa)*1.45*c.f);dm.updateMatrix();iM[c.t].setMatrixAt(c.i,dm.matrix);iM[c.t].instanceMatrix.needsUpdate=true};
const cReset=()=>{for(const c of cones){c.f=0;c.dx=c.dz=0;c.h=0;cPose(c)}};cReset();
cityAdd(grp);grp.updateMatrix();

/* ---------- TƏLİM MAŞINI ---------- */
const CAR='x_dus',tMat=()=>new T.MeshLambertMaterial({map:tMat.t||(tMat.t=tex(cv(256,224,g=>{g.clearRect(0,0,256,224);g.beginPath();g.moveTo(128,14);g.lineTo(244,212);g.lineTo(12,212);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=20;g.lineJoin='round';g.strokeStyle='#d8262b';g.stroke();g.fillStyle='#111';g.font='800 60px "Arial Narrow",Arial,sans-serif';g.textAlign='center';g.fillText('təlim',128,190,130)}))),alphaTest:.5,side:2});
let blk=null;/* dönmə işıqları */
const dress=()=>{const c=K.pv;if(!c)return;if(c.mkd){blk=c.mkb;return}c.mkd=1;let ry=1.6;const b=new T.Box3().setFromObject(c.body),o=c.gr.position.y;if(isFinite(b.max.y)&&b.max.y-o>1.1)ry=b.max.y-o;
 const s=new T.Group;for(const z of[-.03,.03]){const m=new T.Mesh(new T.PlaneGeometry(.74,.65),tMat());m.position.set(0,.33,z);if(z<0)m.rotation.y=Math.PI;s.add(m)}s.position.set(0,ry,-.15);c.body.add(s);
 /* dönmə işıqları maşının öz fənərlərindədir */blk=c.mkb=K.sgOne(c,c.k&&c.k!=CAR?c.k:CAR)};
let sig=0,belt=0,sigT=0,sigD=0,sigOn=false;/* sig: 1 sol, -1 sağ */
const hudB=()=>{$('mkK').className=belt?'on':'bad';$('mkK').textContent=belt?'Kəmər ✓':'Kəmər';const b=sig&&sigOn;$('mkL').className=sig==1?(b?'bl':'on'):'';$('mkR').className=sig==-1?(b?'bl':'on'):''};
const setSig=s=>{sig=sig==s?0:s;sigT=0;sigOn=!!sig;sigD=0;ring(700,.08,.05);hudB()},setBelt=()=>{belt=belt?0:1;ring(belt?520:380,.12,.08);hudB()};
$('mkL').onclick=()=>setSig(1);$('mkR').onclick=()=>setSig(-1);$('mkK').onclick=setBelt;
const sigStep=dt=>{if(blk)blk(sigOn?sig:0);if(!sig)return;sigT+=dt;const o=sigT%.72<.38;if(o!=sigOn){sigOn=o;ring(o?1150:850,.035,.03);hudB()}};

/* imtahan götürənin səsi: telefonda azərbaycan və ya türk səsi varsa */
const vo=t=>{try{K.voice(t)}catch(_){}};
const tell=(a,b,t=3.2)=>{say(a,b||'',t);vo(a+'. '+(b||''))};

/* ---------- CƏRİMƏ BALLARI ---------- */
let R=null;/* {k:'yox'|...|'exam'|'city', ex, pts, log, ...} */
const over=()=>R&&R.done;
const fault=(n,why)=>{if(!R||R.done)return;R.pts+=n;R.log.push([why,n]);ring(300,.2,.22);say('−'+n+' bal',why,1.7);vo(why);if(R.ex&&R.pts>=100)fin(false)};
const fin=(ok,why)=>{if(!R||R.done)return;R.done=1;R.ok=ok&&R.pts<100;R.why=why||'';R.ft=1.6;if(R.ok){ding(523,659,784,1047);say('Məqbul','',1.4)}else{ring(220,.3,.5);say('Qeyri-məqbul',why||'100 cərimə balı',1.6)}};
/* toqquşma və piyada (game.js çağırır) */
/* başqa maşın yandan və ya arxadan dəyibsə, təqsir şagirddə deyil */
const mine=c=>{const p=K.pl;if(!c||c.x===undefined)return true;const dx=c.x-p.x,dz=c.z-p.z,f=dx*Math.sin(p.h)+dz*Math.cos(p.h),l=Math.abs(dx*Math.cos(p.h)-dz*Math.sin(p.h)),v=Math.abs(p.vf);return v>.8&&f>0&&!(l>1.3&&Math.abs(c.v||0)>v+.5)};
const hit=(v,kind,c)=>{if(!R||R.done)return;if(R.k=='city'){if(kind=='ped')fault(100,'Piyadanı vurdun');else if(v>1&&(kind!='car'||Math.abs(K.pl.vf)>.8)&&K.clock-(R.hT||-9)>2){R.hT=K.clock;kind=='car'?(mine(c)?fault(100,'Qəza şəraiti yaratdın'):say('Sənə dəydilər','Bu dəfə təqsir səndə deyil',1.6)):fault(80,'Maneəyə toxundun')}}else if(v>.8&&K.clock-(R.hT||-9)>2){R.hT=K.clock;fault(80,'Maneəyə toxundun')}};

/* ---------- MEYDANÇA ---------- */
const beginEl=(k)=>{const e=EL[k];R.el=k;R.t=0;R.s=0;R.w=0;R.f={};R.rv=0;R.in=0;R.outT=0;R.zr=null;R.pz=null;R.pas=[];cReset();put(...e.s);$('street').textContent=(R.ex?(EXM.indexOf(k)+1)+'/3 · ':'')+e.n;tell(e.n,e.say,3.6)};
const once=(k,n,w)=>{if(!R.f[k]){R.f[k]=1;fault(n,w)}};
const elDone=()=>{if(R.done)return;if(!R.ex){fin(true);return}const i=EXM.indexOf(R.el)+1;if(i>=EXM.length)fin(true);else{ding(659,784);R.nx=EXM[i];R.nt=1.5;say('Tapşırıq bitdi','Növbəti: '+EL[R.nx].n,1.3)}};
const ground=dt=>{const p=K.pl,e=EL[R.el],[lx,lz]=loc(),C=crn(),v=p.vf,av=Math.abs(v),k=R.el;R.t+=dt;
 if(!R.mv&&av>.5){R.mv=1;if(!belt)fault(20,'Kəmər bağlanmayıb')}
 /* konuslar */let touch=0;const sn=Math.sin(p.h),cs=Math.cos(p.h);for(const c of cones){if(!c.f){const w=M.wld(c.x,c.z),dx=w[0]-p.x,dz=w[1]-p.z;if(Math.abs(dx)<4&&Math.abs(dz)<4&&Math.abs(dx*sn+dz*cs)<p.hl+.12&&Math.abs(dx*cs-dz*sn)<p.hw+.1){c.f=.01;c.fa=p.h-M.H+(v<0?Math.PI:0);touch=c.e==k?1:touch;ring(160,.25,.12)}}else if(c.f<1){c.f=Math.min(1,c.f+dt*4);c.dx=Math.sin(c.fa)*.5*c.f;c.dz=Math.cos(c.fa)*.5*c.f;cPose(c)}}
 const out=C.some(q=>q[0]<e.a.x0-.05||q[0]>e.a.x1+.05||q[1]<e.a.z0-.05||q[1]>e.a.z1+.05);
 const back=v<-.25?-1:v>.25?1:0;if(back&&back!=R.dr){if(back<0)R.rv++;R.dr=back}
 if(touch&&k!='ilan'){once('tch',80,k=='boks'?'Boksa toxundun':'Konusa toxundun');if(R.done)return}else if(touch){R.f.c=(R.f.c||0)+1;fault(20,'Konusa toxundun')}
 if(k=='yox'){const on=lz>-10.6&&lz<M.Z[2]-.2;
  if(R.s==0){if(on&&av<.12){R.w+=dt;if(R.w>.3&&K.msgT()<=0)say('Saxla',Math.max(0,2-R.w).toFixed(1).replace('.',','),.3);if(R.w>=2){R.s=1;R.zr=lz;R.w=0;ding(784);tell('Hərəkətə başla','Geriyə 20 sm-dən çox sürüşmə',2)}}else{R.w=0;if(lz+p.hl>-3.4&&!R.f.x){once('x',20,'Yoxuşda göstərilən yerdə dayanmadın');if(!R.done)R.nx=k,R.nt=1.6}}}
  else if(R.s==1){R.w+=dt;const b=R.zr-lz;R.b=Math.max(R.b||0,b);if(b>.2)once('rb',80,'Yoxuşda geriyə 20 sm-dən çox getdin');if(R.w>12&&lz<R.zr+.5)once('st',20,'Dayandıqdan sonra tərpənə bilmədin');if(lz>1)R.s=2}
  else if(lz>M.Z[7]+2)elDone();if(lz<-34||Math.abs(lx-M.RX)>8)R.nx=k,R.nt=.1}
 else if(k=='dar'){const zi=lz>TZ[0]+p.hl;if(zi)R.in=1;if(R.in){const o=C.some(q=>(q[0]<TX-TH-.15||q[0]>TX+TH+.15)&&q[1]>TZ[0]-.3||q[1]>TZ[1]+.15);if(o&&!touch)once('out',50,'Hərəkət sahəsindən kənara çıxdın');if(R.rv>1)once('rv',20,'Geri dönməni bir dəfəyə etmədin');
   if(Math.cos(p.h-M.H)<-.8&&lz<TZ[0]-p.hl*.6)elDone();else if(Math.cos(p.h-M.H)>.3&&lz<TZ[0]-3)R.in=0}else R.rv=0;if(lz<-35)R.nx=k,R.nt=.1}
 else if(k=='boks'){const ib=C.filter(q=>q[0]>BX[0]&&q[0]<BX[1]+.12&&q[1]>BZ[0]&&q[1]<BZ[1]).length,cin=lx<BX[1]+.4&&lz>BZ[0]&&lz<BZ[1];
   const o=C.some(q=>(q[0]>e.a.x1+.05||q[1]<e.a.z0-.05||q[1]>e.a.z1+.05)||q[0]<e.a.x0-.05&&(q[1]<BZ[0]||q[1]>BZ[1]||q[0]<BX[0]));if(o&&!touch&&R.t>1)once('out',20,'Tapşırığın sərhədindən kənara çıxdın');
   if(ib==4&&av<.1){R.w+=dt;if(R.w>1){const g=Math.cos(p.h-M.H-Math.PI/2);if(g<0){once('fw',20,'Boksa geri-geri girmədin')}elDone()}}else if(cin&&av<.1){R.w2=(R.w2||0)+dt;if(R.w2>4)once('nf',20,'Boksa tam girmədin')}else{R.w=0;R.w2=0}}
 else if(k=='par'){const kr=Math.min(...C.map(q=>q[0]))-PK,inz=C.every(q=>q[1]>PS[0]-.05&&q[1]<PS[1]+.05),inx=C.every(q=>q[0]<PK+PW+.9);R.gap=lz>PS[0]-3&&lz<PS[1]+3&&lx<PK+PW+1?kr:null;
   if(kr<-.03)once('kb',70,'Səkinin bordürünə toxundun');const o=C.some(q=>q[0]>e.a.x1+.05||q[1]<e.a.z0-.05||q[1]>e.a.z1+.05);if(o&&R.t>1)once('out',20,'Tapşırığın sərhədindən kənara çıxdın');
   if(inz&&inx&&av<.1&&Math.abs(Math.sin(p.h-M.H))<.17){R.w+=dt;if(R.w>(kr>.7?2.4:1.2)){if(kr>.7)once('gp',20,'Səkiyə məsafə 70 sm-dən çoxdur');elDone()}}else R.w=0}
 else if(k=='ilan'){SZ.forEach((z,i)=>{if(R.pz!==null&&R.pz<z&&lz>=z&&!R.pas[i]){R.pas[i]=1;const want=i%2?-1:1;/* birinci konus sağda qalır: maşın onun solunda (x böyük) */if(Math.sign(lx-SX)!=want)fault(20,'Konusu səhv tərəfdən keçdin')}});R.pz=lz;if(out&&R.t>1)once('out',20,'Tapşırığın sərhədindən kənara çıxdın');if(lz>SZ.at(-1)+4)elDone()}
 if(!M.inside(p.x,p.z)&&!R.nx){R.nx=k;R.nt=.1}
 const h={yox:R.s==0?'Sarı xəttə çatmadan dayan, əyləci saxla':R.s==1?'Geriyə sürüşmə: '+Math.round(Math.max(0,R.b||0)*100)+' sm':'Düş və meydançaya çıx',dar:!R.in?'Konusların arasına gir':'Geri vermə: '+R.rv+' / 1',boks:'Geri-geri sarı xəttin içinə gir və dayan',par:R.gap!=null?'Səkiyə '+Math.max(0,R.gap).toFixed(2).replace('.',',')+' m (ən çoxu 0,70)':'Boş yeri keç, sonra geri ver',ilan:'Konuslar: '+R.pas.filter(Boolean).length+' / '+SZ.length}[k];
 goal(R.pts+' / 100 bal',h,R.pts>=50)};

/* ---------- ŞƏHƏR MARŞRUTLARI ----------
   Təlimat: əhalisi 500 mindən çox şəhərdə 5-10 marşrut, hər biri 1,5-4 km. Hər rayon üçün biri yol şəbəkəsindən qurulur (həmişə eyni). */
const AREA=[['28 May',.3797,.8487],['Gənclik',.4004,.8513],['Nərimanov',.4027,.8705],['Akademiya',.3752,.8158],['Yasamal',.3911,.8034]].map(([n,a,b])=>{const p=K.P(a,b);return[n,p.x,p.z]});
const RT=[];const badE=new Map,isBad=e=>{if(badE.has(e))return badE.get(e);const r=roads[e.road];let b=!!(r.ru||r.ring||e.ow||e.half<3.4||RBN.has(e.a)||RBN.has(e.b));for(let s=6;s<e.len&&!b;s+=10){const o=along(e,s,{});if(inGS(o.x,o.z,14))b=true}badE.set(e,b);return b};
const dirAt=(e,d,s)=>{const o=along(e,d>0?s:e.len-s,{});return Math.atan2(o.fx*d,o.fz*d)};
const mkRoute=i=>{if(RT[i])return RT[i];const [nm,ax,az]=AREA[i];let seed=97+i*131;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const mid=e=>along(e,e.len/2,{}),D=e=>{const o=mid(e);return hyp(o.x-ax,o.z-az)};const S0=edges.filter(e=>!isBad(e)&&e.len>75&&!BUS(roads[e.road])&&e.half<=10).sort((a,b)=>D(a)-D(b)).slice(0,24);let best=null,bs=-1e9;
 for(let t=0;t<900;t++){let e=S0[rn()*S0.length|0],d=rn()<.5?1:-1,L=e.len;const P=[[e,d]],used=new Set([e]);let l=0,r=0,tl=0,sh=0;
  while(L<1500&&P.length<14){const k=d>0?e.b:e.a,h0=dirAt(e,d,Math.max(0,e.len-6)),o=(nodeE[k]||[]).filter(q=>!used.has(q[0])&&!isBad(q[0])&&q[0].len>14);if(!o.length)break;const [f,fd]=o[rn()*o.length|0],a=angd(h0,dirAt(f,fd,6));if(Math.abs(a)>2.3)break;if(deg[k]>2){if(a>.45)l++;else if(a<-.45)r++;if(tlKey.has(e.id+'|'+d))tl++}if(f.len<45)sh++;e=f;d=fd;used.add(e);P.push([e,d]);L+=e.len;if(L>880&&e.len>105&&!BUS(roads[e.road])&&rn()<.6)break}
  if(L<780||e.len<95||BUS(roads[e.road]))continue;const sc=Math.min(l,3)*3+Math.min(r,3)*3+Math.min(tl,4)*2.5-sh*2-Math.max(0,l+r-7)*2-Math.abs(L-1150)/250;if(sc>bs){bs=sc;best={P,L,l,r,tl}}}
 if(!best)return RT[i]=null;
 /* nöqtələr və dönmələr */const raw=[],ev=[];let s=0;best.P.forEach(([e,d],n)=>{const a=d>0?e.pts:[...e.pts].reverse();if(n){const [pe,pd]=best.P[n-1],k=d>0?e.a:e.b,an=angd(dirAt(pe,pd,Math.max(0,pe.len-6)),dirAt(e,d,6));const tr_=q=>JT[k]&&(JT[k].find(j=>j.e===q[0]&&j.d===q[1])||{}).t||8;ev.push({s,k,a:an,dir:deg[k]>2&&Math.abs(an)>.45?Math.sign(an):0,t0:tr_([pe,-pd]),t1:tr_([e,d]),tl:tlKey.has(pe.id+'|'+pd),pe,pd,cr:!!JT[k]})}for(let j=n?1:0;j<a.length;j++)raw.push(a[j]);s+=e.len});
 const ds=3,p=[{x:raw[0].x,z:raw[0].z}];let need=ds;for(let j=1;j<raw.length;j++){const a=raw[j-1],b=raw[j],Lg=hyp(b.x-a.x,b.z-a.z);let q=0;while(Lg-q>=need){q+=need;p.push({x:lerp(a.x,b.x,q/Lg),z:lerp(a.z,b.z,q/Lg)});need=ds}need-=Lg-q}
 p.forEach((q,j)=>{const a=p[Math.max(0,j-1)],b=p[Math.min(p.length-1,j+1)],Lg=hyp(b.x-a.x,b.z-a.z)||1;q.fx=(b.x-a.x)/Lg;q.fz=(b.z-a.z)/Lg});
 let acc=0,ei=0;p.forEach((q,j)=>{while(ei<best.P.length-1&&j*ds>acc+best.P[ei][0].len){acc+=best.P[ei][0].len;ei++}q.half=best.P[ei][0].half});
 return RT[i]={nm,p,ds,n:p.length,L:(p.length-1)*ds,ev,l:best.l,r:best.r,tl:best.tl}};
const at=s=>{const r=R.rt,f=clamp(s/r.ds,0,r.n-1.001),i=f|0,t=f-i,a=r.p[i],b=r.p[i+1];return{x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),fx:a.fx,fz:a.fz,half:a.half}};
/* imtahanda bir piyada keçidində piyada yolu keçir (işıqforsuz yolayrıcı) */
const wk={on:0,p:null};
/* A: işıqforsuz yolayrıcının qabağı; B: işıqforda dönəndə girdiyin yolun keçidi (dönən piyadaya yol verir) */
const pickCross=()=>{R.cx=null;const L=[];for(const v of R.rt.ev){if(!v.cr||v.s<110||v.s>R.rt.L-150)continue;if(!v.tl&&v.pe.half>3.4&&v.pe.len>v.t0+35)L.push([v.s-v.t0-2.6,0,v]);if(v.tl&&v.dir)L.push([v.s+v.t1+2.6,1,v])}if(!L.length)return;const [s,b,v]=L[Math.random()*L.length|0],o=at(s);R.cx={s,b,ln:v.s-v.t0,x:o.x,z:o.z,fx:o.fx,fz:o.fz,half:o.half,st:0,l:0}};
const pedGo=(p,dt)=>{const c=R&&R.cx;if(!c||c.st!=1){p.mk=0;p.on=false;return}c.l-=1.35*dt;/* sağdan sola: l sağ tərəfdə müsbət */const x=c.x-c.fz*c.l,z=c.z+c.fx*c.l;p.x=x;p.z=z;p.h=Math.atan2(c.fz,-c.fx);p.ha=1;p.y=0;p.rx=p.rz=0;p.wait=0;p.v=1.35;p.ph+=dt*1.35*4.2;const q=K.pl,dx=x-q.x,dz=z-q.z,sn=Math.sin(q.h),cs=Math.cos(q.h);if(Math.abs(dx*sn+dz*cs)<q.hl+.3&&Math.abs(dx*cs-dz*sn)<q.hw+.3&&Math.abs(q.vf)>1.2){c.st=3;p.mk=0;K.pedHit(p);return}if(c.l<-c.half-2){c.st=2;p.mk=0;p.on=false}};
const crossStep=dt=>{const c=R.cx;if(!c)return;const g=c.s-R.s;if(c.st==1&&(c.t+=dt)>25){c.st=2;peds[0].mk=0}if(c.st==0&&(c.b?R.s>c.ln+1&&g>8:g<62&&g>24)&&!tr.some(q=>q.on&&!q.park&&hyp(q.x-c.x,q.z-c.z)<(c.b?5:16))){const p=peds[0];if(!p||p.hit||p.run||!K.people)return;c.t=0;c.l=c.half+1.2;c.st=1;Object.assign(p,{on:true,mk:1,sc:0,hit:0,run:null,age:0});tell('Diqqət','Piyada keçidində piyada var',1.8)}
 if(c.st==1&&!c.f&&g<K.pl.hl+.2&&g>-3&&c.l>-c.half*.25&&c.l<c.half+.6&&Math.abs(K.pl.vf)>1){c.f=1;fault(20,'Piyada keçidində yol vermədin')}};
const cityStart=()=>{const r=R.rt,s=14,o=at(s),l=o.half-K.pl.hw-.45;place(o.x-o.fz*l,o.z+o.fx*l,Math.atan2(o.fx,o.fz));K.camReset();R.s=R.s0=s;R.i=s/r.ds|0;R.ei=0;pickCross();R.lx=K.pl.x;R.lz=K.pl.z;for(const c of tr)if(c.on&&hyp(c.x-K.pl.x,c.z-K.pl.z)<14)c.on=false;tell('Marşrut '+(R.ri+1)+' / 5, '+r.nm,'Kəməri bağla, sol siqnalı ver və hərəkətə başla',4.5)};
const prog=()=>{const p=R.rt.p,x=K.pl.x,z=K.pl.z;let b=R.i,bd=1e18;for(let i=Math.max(0,b-8),e=Math.min(R.rt.n-1,b+14);i<=e;i++){const d=(p[i].x-x)**2+(p[i].z-z)**2;if(d<bd){bd=d;b=i}}R.i=b;const q=p[b];R.s=b*R.rt.ds+(x-q.x)*q.fx+(z-q.z)*q.fz;R.lat=-(x-q.x)*q.fz+(z-q.z)*q.fx;R.off=Math.sqrt(bd);return q};
const city=dt=>{const p=K.pl,r=R.rt,q=prog(),kmh=Math.abs(p.vf)*3.6,al=Math.sin(p.h)*q.fx+Math.cos(p.h)*q.fz,E=r.L;R.t+=dt;
 /* hərəkətə başlama */if(!R.mv&&hyp(p.x-R.lx,p.z-R.lz)>.9){R.mv=1;if(!belt)fault(20,'Kəmər bağlanmayıb');if(!R.done&&sig!=1)fault(10,'Hərəkətə başlayanda sol siqnal vermədin');R.cs=R.s+22}if(R.done)return;
 if(R.cs&&R.s>R.cs){R.cs=0;if(sig==1)setSig(1)}
 /* sürət */const rd=near(p.x,p.z,2),lim=rd?roadLim(roads[rd.s.road]):60;limHud(lim,null,0,kmh>lim+2);if(kmh>lim+4){R.sp=(R.sp||0)+dt;if(R.sp>1&&!R.spf){R.spf=1;fault(30,'Sürət həddini aşdın: '+Math.round(kmh)+' km/saat')}}else{R.sp=0;if(kmh<lim-3)R.spf=0}if(R.done)return;
 /* zolaq */const nv=r.ev.some(v=>R.s>v.s-v.t0-9&&R.s<v.s+v.t1+9);if(!nv&&!inJ(p.x,p.z)&&kmh>8&&al>.8&&R.lat<-.5&&R.off<20){R.wr=(R.wr||0)+dt;if(R.wr>1.8){R.wr=-5;fault(10,'Qarşı zolağa çıxdın')}}else if(R.wr>0)R.wr=0;else if(R.wr<0)R.wr=Math.min(0,R.wr+dt);if(R.done)return;
 /* işıqfor */for(const c of REDL){const dx=p.x-c.x,dz=p.z-c.z;if(Math.abs(dx)>40||Math.abs(dz)>40){c.ma=99;c.mr=0;continue}const a=dx*c.gx+dz*c.gz+p.hl,l=-dx*c.gz+dz*c.gx,b=c.ma??99;c.ma=a;const ok=l>-1&&l<c.half+2&&Math.sin(p.h)*c.gx+Math.cos(p.h)*c.gz>.5,red=tlS(c.t,K.clock)==2;
  if(b<0&&a>=0&&a-b<8)c.mr=ok&&p.vf>.3&&red&&tlS(c.t,K.clock-.3)==2?1:0;if(c.mr){if(!red||a<0)c.mr=0;else if(a>p.hl+3){c.mr=0;fault(80,'Qırmızı işıqda keçdin')}else if(p.vf<.2){c.mw=(c.mw||0)+dt;if(c.mw>.8&&c.mr!=2){c.mr=2;c.mw=0;fault(20,'Dayanma xəttini keçib dayandın')}}}if(R.done)return}
 /* dönmələr: göstəriş və siqnal */for(const v of r.ev){if(!v.dir)continue;const g=v.s-v.t0-R.s;if(!v['c'+R.id]&&g<Math.max(62,p.vf*5.5)&&g>0){v['c'+R.id]=1;tell(v.dir>0?'Sola dön':'Sağa dön',(v.tl?'İşıqforda':'Növbəti yolayrıcında')+(v.dir>0?' sola':' sağa')+', siqnalı ver',3)}
  if(!v['s'+R.id]&&g<3&&g>-12){v['s'+R.id]=1;if(sig!=v.dir)fault(10,'Dönmədən əvvəl siqnal vermədin')}if(sig==v.dir&&R.s>v.s+v.t1+7&&R.s<v.s+v.t1+16){setSig(sig)}if(R.done)return}
 crossStep(dt);if(R.done)return;
 /* marşrutdan çıxma */if(R.off>q.half+22||al<-.6&&kmh>8&&!nv){R.ot=(R.ot||0)+dt;if(R.ot>2.2){R.ot=0;R.lost=(R.lost||0)+1;if(R.lost>=3)return fin(false,'İmtahan götürənin göstərişini üçüncü dəfə yerinə yetirmədin');const s=clamp(R.s,14,E-90),o=at(s),l=o.half*.5;place(o.x-o.fz*l,o.z+o.fx*l,Math.atan2(o.fx,o.fz));K.camReset();tell('Marşrutdan çıxdın','Oxları izlə. Üçüncü dəfə imtahan dayandırılacaq',2.6)}}else R.ot=0;
 /* səkinin yanında dayanma */const last=E-R.s;if(!R.ps&&last<78){R.ps=1;tell('Sağda dayan','Sağ siqnalı ver və səkinin yanında dayan, ara 70 sm-dən çox olmasın',3.6)}
 if(R.ps){const f=Math.sin(p.h-Math.atan2(q.fx,q.fz)),mr=Math.max(...corners(p).map(c=>-(c[0]-q.x)*q.fz+(c[1]-q.z)*q.fx)),gap=q.half-mr;R.gap=gap;if(sig==-1)R.rs=1;if(gap<-.1&&!R.kb&&Math.abs(f)<.8){R.kb=1;fault(70,'Səkinin bordürünə toxundun');if(R.done)return}
  if(kmh<.5&&last<74&&gap<2.2){R.w=(R.w||0)+dt;if(R.w>1.5){if(!R.rs)fault(10,'Dayanmadan əvvəl sağ siqnal vermədin');if(gap>.7)fault(20,'Səkiyə məsafə 70 sm-dən çoxdur');if(Math.abs(f)>.17)fault(20,'Maşını yolda düzgün saxlamadın');fin(true);return}}else R.w=0;
  if(last<6){fault(20,'Göstərilən yerdə dayanmadın');fin(true);return}}
 goal(R.pts+' / 100 bal',R.ps?'Səkiyə '+Math.max(0,R.gap).toFixed(2).replace('.',',')+' m, dayan':(()=>{const v=r.ev.find(v=>v.dir&&v.s-v.t0>R.s);return v?(v.dir>0?'Sola dön, ':'Sağa dön, ')+K.km(Math.max(0,v.s-v.t0-R.s)):'Düz get, '+K.km(last)+' qaldı'})(),R.pts>=50)};
const route=()=>{if(!R||R.k!='city'||R.done)return[];const r=R.rt,i=clamp(Math.round(R.s/r.ds),0,r.n-2);return r.p.slice(i,i+70)};

/* ---------- İDARƏ: meydançada yumşaq qaz, əyləclə yerində saxlama ---------- */
const ct={h:0,rev:0,was:0};
const ctl=(gas,brk)=>{const p=K.pl,v=p.vf||0,g=M.inside(p.x,p.z),sl=Math.abs(p.sl||0)>.04;ct.hold=0;if(brk>0){if(!ct.was)ct.rev=!sl&&v<.6?1:0;if(v>.6)brk=Math.min(1,brk);else if(!ct.rev){ct.hold=1;brk=0}else brk=v<(g?-1.7:-2.6)?0:brk*.33}ct.was=brk>0||ct.hold||ct.rev&&inBrk()?1:0;if(!inBrk()){ct.was=0;ct.rev=0}
 if(g&&gas>0&&v>=0)gas=v>5?0:sl?gas:gas*(v>3?.3:.42);ct.gas=gas;ct.brk=brk;return ct},inBrk=()=>Math.max(inp.d,inp.tb)>0;

/* ---------- SƏHİFƏ ---------- */
const E=$('mek'),B=(id,t,c='')=>`<button data-a="${id}" class="${c}">${t}</button>`;let ex=null,tick=0,act={};
const open=h=>{K.state='mek';K.clear();E.innerHTML=h;E.scrollTop=0;K.show('mek');$('mkb').hidden=true};
const go=()=>{K.state='play';K.show('hud');$('mkb').hidden=false;hudB()};
E.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const [a,x]=(b.dataset.a||'').split(':');if(act[a])act[a](x)};
const home=()=>{clearInterval(tick);ex=null;R=null;sig=0;limHud(0);const s=st(),dn=s.th&&s.me&&s.ci;
 open(`<div class="top"><h2>Sürücülük məktəbi</h2><span>B kateqoriyası</span></div>${dn?lic():'<p>Real qaydada olduğu kimi: əvvəl nəzəri, sonra meydança, sonra şəhər imtahanı.</p>'}
 <div class="st">${[['th','1. Nəzəri imtahan','10 sual, 15 dəqiqə. Ən azı 9 düzgün cavab.',1],['me','2. Meydança','Yoxuş, dar yerdə dönmə, boksa geri girmə.',s.th],['ci','3. Şəhər','5 marşrutdan biri. 100 cərimə balı: kəsildin.',s.th&&s.me]].map(q=>`<button data-a="${q[0]}" class="${s[q[0]]?'ok':''}" ${q[3]?'':'disabled'}><b>${q[1]}${s[q[0]]?' ✓':''}</b>${q[3]?q[2]:'Əvvəlki imtahandan sonra açılır.'}</button>`).join('')}</div>
 <p><b>Məşq</b> (imtahansız, istədiyin qədər)</p><div class="el">${B('lr','<b>Suallar</b>Cavabın izahı ilə')}${Object.entries(EL).map(([k,v])=>B('el:'+k,`<b>${v.n}</b>${v.d}`)).join('')}</div>
 <div class="rw">${B('mn','Əsas menyu')}</div>`)};
const lic=()=>{const s=st();return`<div class="lic"><div class="c">B</div><b>SÜRÜCÜLÜK VƏSİQƏSİ (oyun)</b><span>Ötürücü: avtomat</span><span>Verilib: ${s.d||''}</span><span>Nəzəri ${s.thp||9}/10 · Meydança ${s.mep||0} bal · Şəhər ${s.cip||0} bal</span></div>`};
/* suallar */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* imtahan: hər mövzudan bir sual; məşq: t mövzusu, yoxdursa hamısı */const quiz=(exam,t)=>{const P=mix(Q);ex={exam,L:(exam?mix(QT.map((_,i)=>P.find(q=>q.t==i))):t===undefined?P:P.filter(q=>q.t==t)).map(q=>({q,o:mix(q.a.map((_,i)=>i)),c:-1})),i:0,t:900};clearInterval(tick);if(exam)tick=setInterval(()=>{if(K.state!='mek'||!ex){clearInterval(tick);return}if(document.hidden)return;ex.t--;const e=$('mkT');if(e)e.textContent=tm(ex.t);if(ex.t<=0)qEnd()},1000);qShow()};
const tm=t=>(t/60|0)+':'+String(t%60).padStart(2,'0');
const qShow=()=>{const a=ex.L[ex.i],q=a.q,sh=!ex.exam&&a.c>=0,n=ex.L.length;
 open(`<div class="top"><b>${ex.exam?'Nəzəri imtahan':'Məşq'} · ${ex.i+1} / ${n}</b>${ex.exam?`<b id="mkT">${tm(ex.t)}</b>`:`<span>Düzgün: ${ex.L.filter(b=>b.c==0).length}</span>`}</div>${ex.exam?`<div class="dots">${ex.L.map((b,i)=>`<i class="${i==ex.i?'c':b.c>=0?'g':''}" style="${b.c>=0&&i!=ex.i?'background:#b9a6c9':''}"></i>`).join('')}</div>`:''}
 <div class="qz ${q.s?'im':''}">${q.s||''}<div class="an${q.a.length>3?' two':''}"><div class="q">${q.q}</div>${a.o.map(k=>`<button data-a="an:${k}" class="${sh?(k==0?'g':k==a.c?'b':''):a.c==k?'s':''}" ${sh?'disabled style="opacity:1"':''}>${q.a[k]}</button>`).join('')}</div></div>
 ${sh?`<div class="ex">${q.x}</div>`:''}<div class="rw">${!ex.exam&&sh&&ex.i==n-1?'':B('qx',ex.exam?'İmtahanı dayandır':'Bitir')}${ex.exam&&ex.i?B('qp','Əvvəlki'):''}${ex.exam||sh?(ex.i<n-1?B('qn','Növbəti','go'):B('qe',ex.exam?'Təhvil ver':'Bitir','go')):''}</div>`)};
const qEnd=()=>{clearInterval(tick);const L=ex.L,ok=L.filter(a=>a.c==0).length,pass=ok>=9,s=st();if(pass){s.th=1;s.thp=Math.max(s.thp||0,ok);save();ding(523,659,784,1047)}else ring(220,.3,.5);const t=ex.t;ex=null;
 open(`<h2>${pass?'Məqbul':'Qeyri-məqbul'}</h2><p>${ok} / 10 düzgün cavab${t<=0?', vaxt bitdi':''}. ${pass?'Praktiki imtahan açıldı.':'Keçmək üçün ən azı 9 lazımdır. Həyatda təkrar imtahan ən tezi 7 gün sonra olur, burada dərhal cəhd edə bilərsən.'}</p>
 <ul>${L.filter(a=>a.c!=0).map(a=>`<li><span>${a.q.q}<br><b style="color:#8ff0b0;white-space:normal">${a.q.a[0]}</b></span></li>`).join('')}</ul><div class="rw">${B('hm','Məktəb')}${pass?B('me','Meydançaya keç','go'):B('th','Yenidən','go')}</div>`)};
const result=()=>{const r=R,s=st(),k=r.k,G2={};for(const [w,n] of r.log){const q=G2[w]||(G2[w]=[0,0]);q[0]+=n;q[1]++}
 if(r.ex&&r.ok){const f=k=='city'?'ci':'me';s[f]=1;s[f+'p']=s[f+'p']===undefined?r.pts:Math.min(s[f+'p'],r.pts);if(s.th&&s.me&&s.ci&&!s.d){const d=new Date;s.d=[d.getDate(),d.getMonth()+1,d.getFullYear()].map(v=>String(v).padStart(2,'0')).join('.')}save()}
 const fr=k=='city'&&r.ok,again=k=='city'?'ci':r.ex?'me':'el:'+r.el;R=null;limHud(0);
 open(`<h2>${fr?'Təbriklər, vəsiqən hazırdır!':r.ok?(r.ex?'Məqbul':r.pts?'Tapşırıq bitdi':'Əla, səhvsiz!'):'Qeyri-məqbul'}</h2>${fr?lic():''}<p>${r.why?r.why+'. ':''}Cərimə balı: ${r.pts}${r.ex?' / 100':''}.${r.ex&&!r.ok&&!r.why?' 100 bal yığıldı, imtahan dayandırıldı.':''}</p>
 <ul>${Object.entries(G2).map(([w,[n,c]])=>`<li><span>${w}${c>1?' ×'+c:''}</span><b>${n} bal</b></li>`).join('')}</ul><div class="rw">${B('hm','Məktəb')}${r.ex&&r.ok&&k!='city'?B(again,'Yenidən')+B('ci','Şəhər imtahanı','go'):B(again,'Yenidən','go')}</div>`)};
const begin=(k,ex_,x)=>{R={k,ex:ex_,pts:0,log:[],t:0,mv:0,id:(begin.n=(begin.n||0)+1)};sig=0;belt=ex_?0:1;K.fix();for(const c of REDL){c.ma=99;c.mr=0;c.mw=0}for(const p of peds)p.mk=0;dress();
 if(k=='city'){R.ri=x!==undefined?+x:Math.random()*AREA.length|0;for(let i=0;i<5&&!mkRoute(R.ri);i++)R.ri=(R.ri+1)%AREA.length;R.rt=mkRoute(R.ri);if(!R.rt){home();return}go();cityStart()}else{go();beginEl(x)}K.redraw()};
const topics=()=>{clearInterval(tick);ex=null;open(`<div class="top"><h2>Suallar</h2><span>${Q.length} sual</span></div><p>Mövzu seç. Hər cavabda izah və qanunun maddəsi var.</p><div class="el">${B('lt','<b>Hamısı</b>Qarışıq, '+Q.length+' sual')}${QT.map((n,i)=>B('lt:'+i,`<b>${n}</b>${Q.filter(q=>q.t==i).length} sual`)).join('')}</div><p style="font-size:14px;opacity:.8">Suallar "Yol hərəkəti haqqında" Qanunun mətnindən yazılıb. Rəsmi imtahan biletləri deyil.</p><div class="rw">${B('hm','Məktəb')}</div>`)};
act={th:()=>quiz(true),lr:topics,lt:x=>quiz(false,x),me:()=>begin('exam',1,EXM[0]),ci:x=>begin('city',1,x),el:k=>begin(k,0,k),hm:()=>{home();show0()},mn:()=>{R=null;K.toMenu()},
 an:k=>{const a=ex.L[ex.i];if(!ex.exam&&a.c>=0)return;a.c=+k;if(!ex.exam)a.c==0?ding(784,1047):ring(260,.2,.25);qShow()},qn:()=>{ex.i++;qShow()},qp:()=>{ex.i--;qShow()},qe:()=>ex.exam?(ex.L.some(a=>a.c<0)?(ex.i=ex.L.findIndex(a=>a.c<0),qShow()):qEnd()):topics(),qx:()=>ex.exam?home():topics()};
const show0=()=>{put(4.2,22,Math.PI);K.pl.vf=0};
const enter=()=>{sig=0;belt=0;blk=null;dress();show0();home()};
const leave=()=>{R=null;clearInterval(tick);ex=null;$('mkb').hidden=true;for(const p of peds)p.mk=0;limHud(0)};
/* hər kadr (oyun gedərkən) */
const step=dt=>{sigStep(dt);if(!R)return;if(R.done){R.ft-=dt;K.pl.vx*=.94;K.pl.vz*=.94;if(R.ft<=0)result();return}if(R.nx){R.nt-=dt;if(R.nt<=0){const n=R.nx;R.nx=null;beginEl(n)}return}if(R.k=='city')city(dt);else ground(dt)};
const reset=()=>{if(!R||R.done)return;if(R.k=='city'){const o=at(clamp(R.s,14,R.rt.L-20)),l=o.half*.5;place(o.x-o.fz*l,o.z+o.fx*l,Math.atan2(o.fx,o.fz));K.camReset()}else beginEl(R.el)};
/* "Yenidən başla" */const again=()=>{if(!R)return enter();const r=R;begin(r.k,r.ex,r.k=='city'?r.ri:r.ex?EXM[0]:r.el)};
/* meydançada kiçik xəritə: tapşırığın yuxarıdan sxemi (maşın həmişə yuxarı deyil, meydança yuxarıdır) */
const mini=g=>{if(!R||R.k=='city')return false;const e=EL[R.el],[lx,lz]=loc(),z=R.el=='yox'||R.el=='ilan'?5.6:8.6,X=x=>128-(x-lx)*z,Y=y=>128-(y-lz)*z;g.setTransform(1,0,0,1,0,0);g.fillStyle='#45434b';g.fillRect(0,0,256,256);const rc=(b,c,f)=>{g.beginPath();g.rect(X(b.x1),Y(b.z1),(b.x1-b.x0)*z,(b.z1-b.z0)*z);if(f){g.fillStyle=f;g.fill()}g.strokeStyle=c;g.lineWidth=2.5;g.stroke()};
 rc({x0:M.RX-M.RW,x1:M.RX+M.RW,z0:M.Z[0],z1:M.Z[7]},'#fff','#77747d');g.fillStyle='#ffc526';g.fillRect(X(M.RX+M.RW),Y(-3.7),M.RW*2*z,3);if(!e.off)rc(e.a,'#fff');rc({x0:BX[0],x1:BX[1],z0:BZ[0],z1:BZ[1]},'#ffc526','#ffc52633');rc({x0:PK,x1:PK+PW,z0:PS[0],z1:PS[1]},'#ffc526','#ffc52633');g.fillStyle='#cfc8ba';g.fillRect(X(PK),Y(13),1.6*z,22*z);
 for(const c of cones){g.fillStyle=c.f?'#ff3b2f':'#ff9a3c';g.beginPath();g.arc(X(c.x),Y(c.z),4,0,TAU);g.fill()}
 const p=K.pl,a=p.h-M.H;g.save();g.translate(128,128);g.rotate(-a);g.fillStyle='#fff';g.fillRect(-p.hw*z,-p.hl*z,p.hw*2*z,p.hl*2*z);g.fillStyle='#2b1038';g.fillRect(-p.hw*z*.8,-p.hl*z*.45,p.hw*1.6*z,p.hl*z*.35);g.fillStyle='#d8262b';g.fillRect(-p.hw*z,p.hl*z-4,p.hw*2*z,4);g.restore();return true};
addEventListener('keydown',e=>{if(K.mode!='mek'||K.state!='play'||e.repeat)return;if(e.code=='KeyZ'||e.code=='Comma')setSig(1);if(e.code=='KeyV'||e.code=='Period')setSig(-1);if(e.code=='KeyB')setBelt()});
return{pad:{sig:setSig,belt:setBelt},CAR,enter,leave,step,hit,ctl,route,reset,again,mini,pedGo,home,hud:()=>{$('mkb').hidden=!(K.mode=='mek'&&R)},dbg:{EL,cones,AREA,mkRoute,act,begin,put,loc,get R(){return R},get ex(){return ex},setSig,setBelt,get sig(){return sig},get belt(){return belt},crn,at,wk}}};
