'use strict';
/* Fəsillər. İl rejimində il 4 oyun günüdür: hər fəsil 1 gün (15 dəqiqə), bütün il 1 saat, keçid gecə olur; istəsən bir fəsil sabit qalır.
   Hər şey uniformlarla dəyişir: şeyder yenidən qurulmur, əlavə çəkiliş çağırışı yoxdur (payız yarpağı və ləçək uçuşundan başqa).
   Qar: yer, dam, ağac və yol örtüyü aşağıdakı snow bölməsindədir; yağan qar və sürüşkənlik game.js-də (wxStep, drive). */
window.FESIL=({T,touch})=>{
const SQ=['yaz','yay','payiz','qis'],SN={qis:'Qış',yaz:'Yaz',yay:'Yay',payiz:'Payız'},FIX={qis:.6,yaz:3.45,yay:6.9,payiz:10.15};/* sabit fəsildə görünüş cədvəlinin hansı anı göstərilir */
/* il rejimi: günün saatı -> cədvəldəki an. Gündüz fəsil yavaş irəliləyir, 20:00-03:00 arası növbəti fəslə keçir */
const DM=[[2.9,4.4],[6,7.6],[9.4,10.7],[12.1,13]],prog=(i,u)=>{const h=u*24,[a,b]=DM[i];if(h<3){const p=DM[(i+3)%4][1]-(i?0:12);return p+(a-p)*(h+4)/7}if(h<=20)return a+(b-a)*(h-3)/17;const n=DM[(i+1)%4][0]+(i==3?12:0);return b+(n-b)*(h-20)/7};
/* görünüş cədvəli: il boyu 12 nöqtə (yanvardan dekabra), aralar hamar keçir. Oyunda ay yoxdur, bu yalnız rəng və işıq üçündür */
const Y={
 cov:[0,0,.3,.9,1,1,1,1,1,.93,.55,.1],/* tökülən ağaclarda yarpaq örtüyü */
 aut:[1,0,0,0,0,0,0,.05,.22,.68,1,1],/* saralma */
 blo:[0,.05,.75,.85,.1,0,0,0,0,0,0,0],/* çiçəkləmə */
 dec:[[1,1,.8],[1.2,1.15,.7],[1.35,1.25,.6],[1.32,1.22,.62],[1.12,1.1,.8],[1,1,.9],[.98,.92,.8],[1,.9,.7],[1.05,.95,.68],[1.05,.95,.7],[1,.95,.7],[1,.95,.75]],
 evg:[[.86,.86,.95],[.9,.92,.92],[1.02,1.06,.9],[1.1,1.12,.9],[1.06,1.06,.95],[1,1,1],[.98,.94,.88],[.98,.92,.85],[.98,.94,.88],[.96,.94,.9],[.92,.9,.92],[.86,.86,.95]],
 gr:[[1.02,.92,.6],[.95,1,.55],[.75,1.18,.38],[.68,1.28,.32],[.78,1.2,.36],[1.15,1.12,.42],[1.5,1.12,.48],[1.56,1.12,.5],[1.4,1.08,.45],[1.2,1.04,.42],[1.12,.95,.45],[1.05,.92,.55]],
 gm:[.7,.62,.6,.65,.5,.42,.72,.78,.66,.55,.65,.7],
 so:[[.92,.92,.86],[.88,.96,.75],[.8,1.05,.55],[.76,1.08,.5],[.92,1.06,.6],[1.06,1.02,.74],[1.14,1.02,.74],[1.14,1.01,.74],[1.08,1,.76],[1,.97,.8],[.94,.92,.82],[.9,.9,.85]],
 sm:[.55,.55,.65,.7,.6,.5,.6,.6,.5,.4,.5,.55],
 lit:[.1,.03,0,0,0,0,0,.02,.06,.32,.6,.4],/* yerdə tökülmüş yarpaq */
 flw:[0,0,.12,.3,.24,.06,0,0,0,0,0,0],/* otda lalə və sarı çiçəklər */
 fall:[0,0,.35,.6,.05,0,0,0,.06,.6,1,.3],/* havada uçan yarpaq və ya ləçək */
 sr:[8,7.6,6.85,6,5.4,5.2,5.4,5.85,6.3,6.8,7.35,7.85],ss:[17.65,18.2,18.75,19.3,19.8,20.2,20.1,19.6,18.75,18,17.4,17.3],/* Bakıda günəşin çıxması və batması */
 el:[.5,.62,.8,.98,1.1,1.18,1.14,1.02,.84,.67,.54,.47],/* günəşin günorta hündürlüyü */
 sno:[1,.9,.12,0,0,0,0,0,0,0,0,.75],/* yerdə qar */
 wq:[1,.8,.3,0,0,0,0,0,0,.05,.4,.9],wp:[0,0,0,0,0,0,0,.05,.4,1,.6,.1],wy:[0,0,0,0,.3,.8,1,.95,.5,0,0,0]};
/* hava ehtimalları: açıq, yağış, xəzri, qar (qalanı duman) */
const WP={qis:[.38,.06,.14,.34],yaz:[.5,.18,.18],yay:[.7,.04,.24],payiz:[.36,.32,.22]};
/* gündüz səmasının fəsil çaları: [top, mid, hor, sun, günəş gücü, səma işığı] */
const SKY={wq:[0x5f86a8,0x9fb6c4,0xd2d8da,0xffeed8,.8,.95],wp:[0x3f76aa,0x9ab8c8,0xeadfc9,0xffdfae,.96,.96],wy:[0x226fc2,0x84bddf,0xebe5cf,0xfff0cc,1.08,1.03]};
const U={uFa:{value:new T.Vector4(1,0,0,1)},uFd:{value:new T.Vector3(1,1,1)},uFe:{value:new T.Vector3(1,1,1)},uTw:{value:null},uGr:{value:new T.Vector4(1,1,1,0)},uSo:{value:new T.Vector4(1,1,1,0)},uLi:{value:new T.Vector2},uFl:{value:0}},
 farW={value:null};
{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;U.uTw.value=farW.value=t}
let mo=6,cfg=null,frac=()=>0,ld=0;const v3=[0,0,0];
const at=(k,m=mo)=>{const q=((m-.5)%12+12)%12,i=q|0,f=q-i,A=Y[k][i],B=Y[k][(i+1)%12];if(typeof A=='number')return A+(B-A)*f;for(let j=0;j<3;j++)v3[j]=A[j]+(B[j]-A[j])*f;return v3};
const year=()=>!cfg||cfg.fs=='il',key=()=>year()?SQ[cfg.fsi]:cfg.fs;
/* qış budaqları yalnız lazım olanda yüklənir */
const loadW=n=>{if(ld)return;ld=1;const L=(u,s)=>new Promise((r,j)=>new T.TextureLoader().load(u,t=>{t.encoding=T.sRGBEncoding;t.flipY=false;t.anisotropy=touch?2:4;s.value=t;r()},0,j));
 Promise.all([L('trees/qis.webp',U.uTw),L('trees/qis-far.webp',farW)]).catch(()=>{setTimeout(()=>{ld=0;loadW(n+1)},Math.min(20000,1500*(n+1)))})};
const apply=()=>{mo=year()?(prog(cfg.fsi,frac())+12)%12:FIX[cfg.fs];const c=at('cov');U.uFa.value.set(c,at('aut'),at('blo'),0);U.uFd.value.set(...at('dec'));U.uFe.value.set(...at('evg'));
 U.uGr.value.set(...at('gr'),at('gm'));U.uSo.value.set(...at('so'),at('sm'));U.uLi.value.set(at('lit'),at('flw'));ycUp();if(c<.995)loadW(0)};
/* ---- ağaclar: atlas xanaları 0-4 küçə ağacı, 5-9 akasiya (tökülən), 10-14 zeytun (o da tökür), 15-19 şam, 20-24 kol ---- */
const HD='uniform vec4 uFa;uniform vec3 uFd,uFe;uniform sampler2D uTw;varying vec3 vFh;\n',
 VH=p=>`{vec2 q=floor(${p}*4.);vFh=fract(sin(vec3(dot(q,vec2(12.9898,78.233)),dot(q,vec2(39.346,11.135)),dot(q,vec2(73.156,52.235))))*43758.5453);}`,
 FN=`float fsH(vec2 p){p=17.*fract(mod(p,289.)*.3183099+vec2(.11,.17));return fract(p.x*p.y*(p.x+p.y));}
float fsN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fsH(i),fsH(i+vec2(1.,0.)),f.x),mix(fsH(i+vec2(0.,1.)),fsH(i+vec2(1.,1.)),f.x),f.y);}
/* k: 0 həmişəyaşıl, 1 tökülən ağac, 2 zeytun (payızda saralır, qışda tökür), 3 kol (yalnız bozarır); n: yarpaq dəstəsi küyü; tw: çılpaq budaq şəkli */
vec4 fsLeaf(vec4 c,float k,vec2 nq,vec4 tw){if(c.a<.2&&uFa.x>.995)return c;float lf=smoothstep(0.,.25,(c.g-c.r)/max(c.g,.004)),L=dot(c.rgb,vec3(.25,.65,.1));
if(k<.5||k>2.5){vec3 e=c.rgb*uFe;if(k>2.5)e=mix(e,L*vec3(1.75,1.12,.3),uFa.y*(.45+.4*vFh.x));c.rgb=mix(c.rgb,e,lf);return c;}
float n=uFa.x+uFa.z<.005?1.:uFa.x>.995&&uFa.y+uFa.z<.005?0.:fsN(nq),bl=uFa.z*step(k,1.5)*step(.66,vFh.y)*step(uFa.y,.5),cv=clamp(uFa.x*1.7-vFh.x*.7,0.,1.);cv=max(cv,min(1.,bl*1.15));
if(clamp((n-.18)*1.56,0.,.999)>=cv)/* nazik budaqlar uzaqda bir ləkəyə çevrilməsin: orta alfa nöqtələrlə seyrəldilir */return vec4(tw.rgb,step(.1+.75*fract(52.9829189*fract(dot(gl_FragCoord.xy+37.,vec2(.06711056,.00583715)))),tw.a*1.25));
vec3 g=c.rgb*(k>1.5?uFe:uFd);if(k>1.5)L*=1.7;float a=clamp(uFa.y*2.-vFh.x*.9-n*.25,0.,1.);
vec3 w=vFh.z<.5?mix(vec3(3.6,2.05,.16),vec3(3.5,1.35,.1),vFh.z*2.):mix(vec3(3.4,1.05,.09),vec3(1.9,.62,.13),vFh.z*2.-1.);
g=mix(g,L*mix(w,vec3(3.2,2.1,.18),n*.45),a);
g=mix(g,(vec3(.6,.36,.42)+vec3(0.,.2,.14)*vFh.z)*(.45+3.2*L),clamp(bl*1.5-n*.55,0.,1.));
c.rgb=mix(c.rgb,g,lf);return c;}
`;
const wrap=(m,k,f)=>{const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{ob.call(m,s,r);f(s)};m.customProgramCacheKey=()=>ck.call(m)+k;return m};
const near=m=>wrap(m,'fs',s=>{Object.assign(s.uniforms,{uFa:U.uFa,uFd:U.uFd,uFe:U.uFe,uTw:U.uTw});s.vertexShader='varying vec3 vFh;varying vec2 vFo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFo=vec2(position.x+position.y*.8,position.z-position.y*.7)*1.7;\n#ifdef USE_INSTANCING\n'+VH('instanceMatrix[3].xz')+'\n#else\nvFh=vec3(.5);\n#endif\n');
 s.fragmentShader='varying vec2 vFo;\n'+HD+FN+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 q=vUv*vec2(8.,4.);float id=floor(q.y)*8.+floor(q.x),k=id<9.5?1.:id<14.5?2.:id<19.5?0.:3.;vec4 tw=vec4(0.);if(id<14.5&&uFa.x<.995)tw=texture2D(uTw,(vec2(mod(id,5.),floor(id/5.))+fract(q))/vec2(5.,3.));/* çılpaq çətir seyrək olsun: budaqların bir hissəsi yoxdur */tw.a*=1.-smoothstep(.56,.62,fsN(vFo));
if(id<24.5)diffuseColor=fsLeaf(diffuseColor,k,vUv*vec2(150.,75.)+vFh.xy*90.,tw);}`)});
const far=m=>wrap(m,'fs',s=>{Object.assign(s.uniforms,{uFa:U.uFa,uFd:U.uFd,uFe:U.uFe,uTw:farW});s.vertexShader='varying vec3 vFh;\n'+s.vertexShader.replace('#include <fog_vertex>',VH('aP.xz')+'\n#include <fog_vertex>')/* begin_vertex trees.js-də artıq əvəz olunub */;
 s.fragmentShader=HD+FN+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{float id=floor(vUv.x*7.),k=id<1.5?1.:id<2.5?2.:id<3.5||id>5.5?0.:3.;vec4 tw=vec4(0.);if(id<2.5&&uFa.x<.995)tw=texture2D(uTw,vec2(vUv.x*7./3.,vUv.y));
if(id<4.5||id>5.5)diffuseColor=fsLeaf(diffuseColor,k,vUv*vec2(66.,44.)+vFh.xy*90.,tw);}`)});
/* ---- yaxın model ilə uzaq lövhənin keçidi: zolaqda ikisi də çəkilir, biri nöqtə-nöqtə itir, o biri görünür. uFz = (sərhəd, zolağın eni) ---- */
const FZ={value:new T.Vector2(42,14)},IGN='fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))',
 fzV=(p,b)=>`{/* three Lambert materialına cameraPosition vermir (0 qalır), ona görə viewMatrix-dən */vec3 cp_=(-(transpose(mat3(viewMatrix))*viewMatrix[3].xyz));\n#ifdef YREL\ncp_.y-=yH(cp_.xz);\n#endif\nfloat d=distance(${p}.xz,cp_.xz)+max(0.,cp_.y-${p}.y-14.*uFs),s=(${b})?.6:1.;vFz=clamp((uFz.x*s-1.-d)/(uFz.y*s),0.,1.);}`,
 fade=(m,isFar)=>wrap(m,'fz',s=>{s.uniforms.uFz=FZ;s.uniforms.uFs=FSc;s.vertexShader='uniform vec2 uFz;uniform float uFs;varying float vFz;\n'+s.vertexShader.replace('#include <fog_vertex>',(isFar?fzV('aP','aQ.z>3.5&&aQ.z<4.5')+'\nif(aQ.w>.5)vFz=0.;':'\n#ifdef USE_INSTANCING\n'+fzV('instanceMatrix[3]','uv.y>.5&&(uv.y<.75?uv.x>.5:uv.x<.125)')+'\n#else\nvFz=1.;\n#endif')+'\n#include <fog_vertex>');
  s.fragmentShader='varying float vFz;\n'+s.fragmentShader.replace('#include <alphatest_fragment>',(isFar?`if(vFz>.38&&${IGN}<(vFz-.38)/.62)discard;`:`if(vFz<.625&&${IGN}>=vFz*1.6)discard;`)+'\n#include <alphatest_fragment>')}),FSc={value:1};
/* ---- yer: kind 'g' ot, 's' torpaq, 'p' səki. uv: dünya koordinatı ---- */
const GF=`float fsG(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec4 fsS(vec2 w,float dn,float el){vec2 p=w*3.4,i=floor(p);float fw=max(fwidth(p.x),fwidth(p.y));/* uzaqda ayrı yarpaq görünmür: hesablama yoxdur */if(fw>1.1)return vec4(.5,.5,dn*.1,fw);float h=fsG(i),h2=fsG(i+37.),h3=fsG(i+71.);float a=0.;if(h<dn){vec2 d=fract(p)-.5-(vec2(h2,h3)-.5)*.5;float t=h2*6.283;d=mat2(cos(t),sin(t),-sin(t),cos(t))*d;a=1.-smoothstep(.2-fw*.5,.2+fw,length(d*vec2(1.,el)));}
return vec4(h2,h3,mix(a,dn*.1,smoothstep(.35,1.1,fw)),fw);}
`;
const AC='mix(vec3(.42,.2,.025),vec3(.24,.07,.015),l.x)*(.55+.7*l.y)';
const ground=(m,kind,uv)=>wrap(m,'fg'+kind,s=>{Object.assign(s.uniforms,{uGt:kind=='s'?U.uSo:U.uGr,uLi:U.uLi});
 const col=kind=='p'?'':'{float L=dot(diffuseColor.rgb,vec3(.25,.65,.1));diffuseColor.rgb=mix(diffuseColor.rgb,L*uGt.rgb,uGt.a);}\n';
 s.fragmentShader='uniform vec4 uGt;uniform vec2 uLi;\n'+GF+s.fragmentShader.replace('#include <color_fragment>',col+(kind=='s'?'':`{float pt=.35+1.3*fsG(floor(${uv}*.13));if(uLi.x>.015){vec4 l=fsS(${uv},uLi.x*pt*${kind=='p'?'.22':'.8'},1.8);diffuseColor.rgb=mix(diffuseColor.rgb,${AC},l.z);}
${kind=='g'?`if(uLi.y>.015){vec4 l=fsS(${uv}+.37,uLi.y*pt*.7,1.);diffuseColor.rgb=mix(diffuseColor.rgb,l.x<.5?vec3(.62,.03,.02):l.x<.8?vec3(.75,.5,.03):vec3(.75,.75,.7),l.z*.9);}`:''}}
`)+'#include <color_fragment>')});
/* ---- bütün xəritənin yeri: ot, torpaq və həyət döşəməsi bir materialda. tM: osm/ortuk.webp (R ot payı, G tikinti; 32 vahid bir piksel), tD: R torpaq, G ot işıqlığı, B və A 0..1 bərabər paylanmış küy. Üç oxunuş ---- */
/* rənglər fəslə görə prosessorda hesablanır (apply): torpaq, həyət, ot */const YC={value:[new T.Vector3(),new T.Vector3(),new T.Vector3()]},ycUp=()=>{const q=(v,c,t,a)=>{const L=c[0]*.25+c[1]*.65+c[2]*.1;v.set(...[t.x,t.y,t.z].map((k,i)=>c[i]+(L*k-c[i])*a))},s=U.uSo.value,g=U.uGr.value,l=U.uLi.value.x*.18,[a,b,c]=YC.value;q(a,[.27,.198,.122],s,s.w);q(b,[.2,.182,.155],s,s.w*.35);q(c,[.092,.12,.032],g,g.w);/* payız xəzəli */c.lerp(new T.Vector3(.2,.1,.03),l)};
const yer=(m,o)=>wrap(m,'fy',s=>{Object.assign(s.uniforms,{uC:YC,tD:o.tD,tM:o.tM});
 s.vertexShader='varying vec2 vW;varying vec2 vM;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xz;vM=(vW-vec2(${o.b[0].toFixed(1)},${o.b[1].toFixed(1)}))/vec2(${o.b[2].toFixed(1)},${o.b[3].toFixed(1)});`);
 s.fragmentShader='varying vec2 vW;varying vec2 vM;uniform sampler2D tD,tM;uniform vec3 uC[3];\n'+s.fragmentShader.replace('#include <map_fragment>',`{vec2 d=texture2D(tD,vW*.09).rg,n=texture2D(tD,vW*.0071+vec2(.37,.11)).ba,k=vM.y>1.?vec2(.12,1.):texture2D(tM,vM).rg;/* xəritədən kənardakı 1:1 mərkəz adası: həyət döşəməsi */
float w=mix(.1,.55,clamp(.0012/gl_FragCoord.w,0.,1.)),g=smoothstep(-w,w,k.r-n.x+(d.g-.5)*.35),y=smoothstep(-w,w,k.g*.5-n.y);
diffuseColor.rgb*=mix(mix(uC[0],uC[1],y)*(.62+.76*d.r),uC[2]*(.35+1.3*d.g),g)*(.82+.36*n.y);}`)});
/* yol teksturasındakı yaşıl orta zolaq (mikromobillik zolağı başqa çalardadır, dəyişmir) */
const road=m=>wrap(m,'fr',s=>{s.uniforms.uGt=U.uGr;s.fragmentShader='uniform vec4 uGt;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb;float k=smoothstep(1.12,1.3,c.g/max(c.r,.004))*smoothstep(1.7,2.4,c.g/max(c.b,.004))*step(c.g*.4,c.r);diffuseColor.rgb=mix(c,dot(c,vec3(.25,.65,.1))*uGt.rgb,uGt.a*k);}`)});
/* ---- QAR ÖRTÜYÜ: three-nin işıq hissəsinə əlavə olunur, hər materialda eyni SNV massivi oxunur (x yer və dam, y yol, z ağac). Material snowM ilə nişanlanır:
   0 yer, dam, divar üstü; 1 yol (təkər izləri açıq qalır); 2 ağac; 3 yolayrıcı (uv dünya koordinatıdır, iz yoxdur). Maşın, adam və salon nişanlanmır. Qar olmayanda yalnız bir şərt yoxlanır */
const SNV=new Float32Array(4);
{const C=T.ShaderChunk,pars=`
#ifdef SNW
uniform vec4 uSn;
float snH(vec2 p){p=17.*fract(mod(p,289.)*.3183099+vec2(.11,.17));return fract(p.x*p.y*(p.x+p.y));}
float snN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(snH(i),snH(i+vec2(1.,0.)),f.x),mix(snH(i+vec2(0.,1.)),snH(i+vec2(1.,1.)),f.x),f.y);}
/* rgb qar rəngi, a örtük */
vec4 snA(vec3 nr){vec3 w=transpose(mat3(viewMatrix))*(-vViewPosition-viewMatrix[3].xyz);float up=dot(nr,viewMatrix[1].xyz),d=length(vViewPosition),fn=1.-smoothstep(35.,110.,d),a,k;
if(up<.05)return vec4(0.);
float n=snN(w.xz*.21),m=fn>0.?mix(.5,snN(w.xz*2.3),fn):.5;
#if SNW==1||SNW==3
float s=.5,e=0.;
#if defined(USE_UV)&&SNW==1
vec2 fu=fwidth(vUv);if(fu.x+fu.y>1e-7){float q=1.-smoothstep(.02,.07,fu.x);s=mix(.5,snN(vec2(vUv.x*13.,vUv.y*.4+3.)),q);e=smoothstep(.39,.5,abs(vUv.x-.5)+(n-.5)*.04+(m-.5)*.025)*step(vUv.x,1.001);}
#endif
/* asfalt açıq qalır: ortada yalnız nazik, zolaq-zolaq qalıq; qar kənarda yığılır */
k=uSn.y*1.05+(s-.5)*1.35+(n-.5)*.8+(m-.5)*.45-.72;a=smoothstep(0.,.6,k)*.5*smoothstep(.05,.5,uSn.y);
float bk=smoothstep(.32,.62,e)*smoothstep(.04,.3,uSn.y),sl=smoothstep(.02,.4,e)*smoothstep(.1,.4,uSn.y)*(.3+.4*m);a=max(max(a,sl),bk);
a*=smoothstep(-1.4,-.2,w.y)*step(.4,up);return vec4(mix(vec3(.24,.25,.28),vec3(.5,.54,.6),smoothstep(.15,.9,a))*(.93+.14*m),a);
#elif SNW==2
a=smoothstep(.3,.85,up+(m-.5)*.7)*uSn.z*.62;return vec4(vec3(.5,.54,.6),a);
#else
k=uSn.x*1.6-.42-(1.-n)*.32-(1.-m)*.2;a=smoothstep(0.,.3,k)*smoothstep(.3,.62,up)*smoothstep(-1.4,-.2,w.y);return vec4(vec3(.52,.56,.62)*(.9+.12*n+.06*m),a);
#endif
}
#endif
`;C.lights_lambert_pars_fragment+=pars;C.lights_physical_pars_fragment+=pars;
 const w=`#ifdef SNW
#if SNW==1||SNW==3
if(uSn.y>.01)
#elif SNW==2
if(uSn.z>.01)
#else
if(uSn.x>.01)
#endif
{vec4 sn=snA(normal);sn.rgb*=mix(vec3(1.),vec3(.8,.7,.46),uSn.w);/* gecə göy işığı qarı bənövşəyi etməsin */material.diffuseColor=mix(material.diffuseColor,sn.rgb,sn.a);`;
 C.lights_lambert_fragment+='\n'+w+'}\n#endif\n';C.lights_physical_fragment+='\n'+w+'material.roughness=mix(material.roughness,.92,sn.a);material.specularColor*=1.-.8*sn.a;}\n#endif\n';
 for(const k of['lambert','physical'])T.ShaderLib[k].uniforms.uSn={value:SNV}}
const snowM=(m,k=0)=>{for(const q of Array.isArray(m)?m:[m])if(q&&(q.isMeshLambertMaterial||q.isMeshStandardMaterial)&&!(q.defines&&q.defines.SNW!=null)&&!q.userData.noSn)q.defines={...q.defines,SNW:k};return m};
/* ---- işıq ---- */
const c1=new T.Color,c2=new T.Color;
const tint=t=>{const w=1-Math.min(1,t.g*1.15),o={...t};if(w<=0)return o;for(const k in SKY){const q=at(k)*w;if(q<.01)continue;const S=SKY[k];['top','mid','hor','sun'].forEach((n,i)=>{o[n]=c1.set(o[n]).lerp(c2.set(S[i]),q*(n=='sun'?.6:.7)*(t.g>.02?.6:1)).getHex()});o.si*=1+(S[4]-1)*q;o.hi*=1+(S[5]-1)*q}return o};
/* saatı "standart günə" çevir: çıxış 6.2, batış 18.8 */
const warp=h=>{const a=at('sr'),b=at('ss');return h<a?h*6.2/a:h<b?6.2+(h-a)*12.6/(b-a):18.8+(h-b)*5.2/(24-b)};
return{SQ,SN,SNV,snowM,near,far,fade,setFade(d,w,s){FZ.value.set(d,w);FSc.value=s},ground,yer,road,tint,warp,at,apply,U,load:()=>loadW(0),get mo(){return mo},get key(){return key()},get year(){return year()},
 init(c,f){cfg=c;frac=f;if(cfg.fs!='il'&&!SN[cfg.fs])cfg.fs='il';if(!(cfg.fsi>=0&&cfg.fsi<4))/* ilk dəfə: cihazın tarixindəki fəsil */cfg.fsi=Math.floor(((new Date).getMonth()+10)%12/3);cfg.fsi|=0;apply()},
 label:()=>SN[key()],
 wx(){const p=WP[key()],r=Math.random();return r<p[0]?'clear':r<p[0]+p[1]?'rain':r<p[0]+p[1]+p[2]?'wind':r<p[0]+p[1]+p[2]+(p[3]||0)?'snow':'fog'},
 next(){cfg.fsi=(cfg.fsi+1)%4}}};
