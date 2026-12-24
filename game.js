'use strict';
{
const $=id=>document.getElementById(id), T=THREE;
T.ColorManagement.legacyMode=false;
/* YADDAŞ: iPhone Safari səhifəyə məhdud yaddaş verir, aşanda səhifəni bağlayır ("birçok kez sorun oluştu"). LOWM: iOS, az yaddaşlı cihaz və ya əvvəlki açılışda çökmüş səhifə; LT: çökmüş cihaz üçün ən yüngül rejim (14 gün yadda qalır).
   Çökmə belə tapılır: açılışda işarə qoyulur, normal bağlananda və ya oyun sağlam açılanda silinir; işarə qalıbsa, səhifə yarıda ölüb. #lm və #lite sınaq üçündür */
const LSG=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null};
let crashed=false;const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1,LT=(()=>{const n=Date.now();if(LSG('baki-boot')){LSG('baki-boot',null);LSG('baki-lite',n);crashed=true}return n-(+LSG('baki-lite')||0)<12096e5||location.hash.includes('lite')})(),LOWM=LT||IOS||(navigator.deviceMemory||8)<=3||location.hash.includes('lm');
LSG('baki-boot',1);const bootOk=()=>LSG('baki-boot',null);addEventListener('pagehide',bootOk);document.addEventListener('visibilitychange',()=>{if(document.hidden)bootOk()});
/* az yaddaş: şəkil videokarta köçəndən sonra onun prosessordakı nüsxəsi lazım deyil. Yalnız cv() ilə çəkilib bir teksturada işlənən kətanlar boşaldılır */
if(LOWM){const B=T.CanvasTexture,fr=t=>{const c=t.image;if(c&&c._st===1&&!c._keep){c.width=c.height=1;c._st=0}};T.CanvasTexture=class extends B{constructor(c,...a){super(c,...a);if(c&&c._st){if(c._tx)c._keep=1;c._tx=1;this.onUpdate=fr}}clone(){if(this.image)this.image._keep=1;return super.clone()}}}
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, hyp=(a,b=0,c=0)=>Math.sqrt(a*a+b*b+c*c);
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}; // sabit şəhər
const R=(a,b)=>a+rnd()*(b-a), MR=(a,b)=>a+Math.random()*(b-a);
const angd=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};

/* ---------- XƏRİTƏ ---------- enlik 40.xxxx, uzunluq 49.xxxx; miqyas 0.5 */
const S=.5, X=lo=>(lo-.855)*84780*S, Z=la=>-(la-.385)*110950*S, P=(la,lo)=>({x:X(lo),z:Z(la)});
const N={bayil:[.342,.8385],b2:[.350,.8352],azn:[.36254,.83467],t7n:[.36707,.8385],t6:[.36905,.8421],rbn:[.3707,.84705],t1:[.3734,.85516],port:[.376,.861],
t2:[.37614,.8536],azs:[.37563,.8518],rbx:[.37405,.84688],t3:[.37313,.8443],t4:[.37113,.84512],t11:[.36944,.8358],ni:[.36391,.83111],
zb2:[.4085,.8408],azm:[.4262,.8425],
rbf:[.3785,.8425],ist3:[.3755,.8352],nzm:[.379,.8295],elm:[.3735,.814],ins:[.3895,.803],yan:[.404,.8085],avt:[.421,.796],
ata:[.41,.8575],zb3:[.419,.899],kor:[.4212,.918],hal3:[.403,.884],xet:[.388,.864],bae:[.4,.925],nas:[.4255,.825],son:[.435,.945],
apt:[.467,1.045],mrd:[.493,1.145],zig:[.375,.99],hov:[.378,1.08],tur:[.383,1.205],shv:[.482,1.232],smq:[.578,.662],sq2:[.52,.72],nvx:[.525,.79],mst:[.50,.962],blg:[.565,1.02],
mn1:[.505,.92],zab:[.487,.94],blx:[.466,.917],kur:[.535,.915],pir:[.562,.882],bin:[.45,1.085],qal:[.445,1.185],bkx:[.425,.962],qrc:[.40,.982],zs1:[.38,.965],lok:[.322,.735],gur:[.44,1.285],pra:[.47,1.31],
hl1:[.452,.995],zh1:[.42,1.015],md1:[.483,1.105],sq0:[.48,.755],sq1:[.46,.768],nv1:[.47,.828],
tb1:[.395,.815],yy1:[.374,.799],mt1:[.403,.7935],hae:[.395,.8712],zbm:[.4065,.824]};
/* Heydər Əliyev prospekti real xətti ilə (Overture/OSM, ODbL): düyünlər oyun koordinatı ilə verilir */
const gP=(x,z)=>[.385-z/55475,.855+x/42390];
Object.assign(N,{xet:gP(455,-195),hae:gP(668,-621),anm:gP(893,-799),qyb:gP(1297,-1108),mnr:gP(1815,-1505),mnx:gP(1935,-1350),fmq:gP(1996.2,-1590.0),knd:gP(2350,-1835),kor:gP(2698,-2052),son:gP(3770,-3049),hq1:gP(1345.7,-1146.4),hq2:gP(1758.7,-1470.6),hq3:gP(1871.1,-1539.7),hq4:gP(2298.8,-1803.8),arz:gP(1513.1,-1307.7),k4:gP(2198.8,-1769.2),k8:gP(2071.7,-1636.8),k9:gP(2273.3,-1761.3),fm2:gP(2094,-1458),kn2:gP(2600,-1986.5),stx:gP(3096,-2650),eay:gP(1054,-920)});delete N.hal3;
const AVW=30.4,AVN=new Set(['mqi','hae','anm','qyb','mnr','knd','kor','hq1','hq2','hq3','hq4','kn2','eay','stx','stm','szm','sze','swm','szl','els','sas']),/* birtərəfli enişlərin düyünləri: işıqfor yoxdur, düz gedən yavaşlamır */RMN=new Set(['stm','stx','szm','sze','swm','szl','els','sas','szh','std','zrm','zal','zsv','zwl']);/* prospekt işıqforsuzdur, orta zolaq bütövdür: trafik yalnız sağa dönür */
const ROADS=[
["Neftçilər prospekti",28,["bayil",[.346,.8362],"b2",[.3555,.8337],[.3595,.8337],"q10"]],
// (mərkəzdə real küçələrlə əvəz olundu) ['Puşkin küçəsi',18,['t1',[.37365,.85512
// (mərkəzdə real küçələrlə əvəz olundu) ['Üzeyir Hacıbəyli küçəsi',18,['t2','azs
// (mərkəzdə real küçələrlə əvəz olundu) ['Xaqani küçəsi',18,['azs',[.37502,.8497
// (mərkəzdə real küçələrlə əvəz olundu) ['Bülbül prospekti',16,['t3','t4']],
// (mərkəzdə real küçələrlə əvəz olundu) ['Zərifə Əliyeva küçəsi',16,['t4',[.3704
// (mərkəzdə real küçələrlə əvəz olundu) ['Əziz Əliyev küçəsi',14,['t7n',[.3672,.
// (mərkəzdə real küçələrlə əvəz olundu) ['İstiqlaliyyət küçəsi',16,['t11',[.3690
// (mərkəzdə real küçələrlə əvəz olundu) ['Niyazi küçəsi',14,['ni',[.36296,.83348
// (mərkəzdə real küçələrlə əvəz olundu) ['Azərbaycan prospekti',16,['t11',[.3725
["Parlament prospekti",20,["q304",[.3578,.8285],[.359,.8235],[.365,.817],"elm"]],
['Hüseyn Cavid prospekti',22,['elm',[.38,.8095],'ins']],
["Nəriman Nərimanov prospekti",20,["q145",[.375,.822],"elm"]],
["Tbilisi prospekti",24,["q237",[.386,.824],"tb1","yan"]],
['İnşaatçılar prospekti',22,['ins','yan']],
['Moskva prospekti',24,['yan',[.411,.805],'avt']],
['Ziya Bünyadov prospekti',26,['yan','zbm',gP(-1000,-1381),'zb2',gP(-600,-1493),'ata','z1',gP(18,-1668),gP(100,-1694),'ahr',gP(200,-1746),'z2b','z3','z5',gP(760,-2083),'qzb',gP(1000,-2229),gP(1120,-2302),gP(1195,-2347),gP(1260,-2371),gP(1400,-2374),'zb3',gP(1660,-2384),gP(1755,-2403),gP(1800,-2406),'z7',gP(1900,-2366),gP(2080,-2272),gP(2140,-2250),gP(2200,-2252),'kzb',gP(2490,-2270),gP(2555,-2257),'z8',gP(2655,-2130),'kor']],
['Heydər Əliyev prospekti',AVW,['xet',gP(497,-243),gP(514,-310),gP(526,-390),'mqi',gP(546,-465),gP(570,-524),gP(612,-563),'hae','anm',gP(1004,-887),'eay',gP(1150,-992),'qyb','hq1',gP(1748,-1464),'hq2','mnr','hq3',gP(2268,-1785),'hq4','knd','kn2',gP(2662,-2024),'kor',gP(2735,-2103),'stm','stx','szm','sze','swm',gP(3262,-2883),'szl',gP(3338,-2957),'els',gP(3443,-3006),'sas',gP(3639,-3047),'son']],
/* köməkçi yollar: prospektə paralel */
['Heydər Əliyev pr. köməkçi yolu',7.2,['hq1',gP(1363.3,-1145.0),gP(1380.3,-1147.7),gP(1394.4,-1155.7),gP(1443.4,-1194.4),gP(1492.4,-1233.1),gP(1541.4,-1271.8),gP(1590.5,-1310.5),gP(1639.5,-1349.2),gP(1688.5,-1387.8),gP(1737.5,-1426.5),gP(1748.6,-1438.3),gP(1755.1,-1454.3),'hq2']],
['Heydər Əliyev pr. köməkçi yolu',7.2,['hq1',gP(1348.4,-1163.9),gP(1354.9,-1179.9),gP(1366.0,-1191.7),gP(1415.0,-1230.3),gP(1464.0,-1269.0),'arz',gP(1562.1,-1346.4),gP(1611.1,-1385.1),gP(1660.1,-1423.8),gP(1709.1,-1462.5),gP(1723.2,-1470.5),gP(1740.2,-1473.1),'hq2']],
['Heydər Əliyev pr. köməkçi yolu',7.2,['hq3',gP(1888.5,-1536.3),gP(1905.7,-1537.0),gP(1920.6,-1543.4),gP(1971.0,-1574.5),'fmq',gP(2021.4,-1605.6),'k8',gP(2122.1,-1667.9),gP(2172.5,-1699.1),gP(2222.9,-1730.2),'k9',gP(2285.5,-1771.7),gP(2293.9,-1786.8),'hq4']],
['Heydər Əliyev pr. köməkçi yolu',7.2,['hq3',gP(1875.9,-1556.7),gP(1884.2,-1571.9),gP(1896.5,-1582.3),gP(1946.9,-1613.5),gP(1997.3,-1644.6),gP(2047.7,-1675.7),gP(2098.0,-1706.9),gP(2148.4,-1738.0),'k4',gP(2249.2,-1800.3),gP(2264.2,-1806.7),gP(2281.4,-1807.2),'hq4']],
['Ələsgər Qayıbov küçəsi',16,['qyb','qb1',gP(1080,-1448),'qb2',gP(1012,-1700),gP(948,-1955),gP(906,-2110),'qzb']],
['Müzəffər Nərimanov küçəsi',16,['zb3',gP(1612,-2325),gP(1640,-2205),gP(1690,-1990),gP(1740,-1762),'mn0',gP(1760,-1645),gP(1780,-1580),'mnr',gP(1870,-1425),'mnx']],['Fəraməz Maqsudov küçəsi',10,['mnx',gP(1974,-1366),gP(2035,-1408),gP(2085,-1445),'fm2',gP(2088,-1474),gP(2045,-1530),'fmq']],
['9-cu Köndələn küçəsi',13.6,['knd','x9']],
['Qara Qarayev prospekti',26,['bae',gP(3010,-1450),gP(3035,-1740),gP(2955,-1880),gP(2850,-1935),gP(2762,-1975),'kor']],
['Nəsimi – Əcəmi yolu',20,['azm','nas',[.416,.815],'yan']],
['Darnagül yolu',20,['azm','at9','ahd',gP(212,-2335),gP(480,-2440),'bks']],
['Avtovağzal yolu',20,['avt',[.426,.808],'nas']],
// yeni şəhər küçələri (təxmini)
['Mehdi Hüseyn küçəsi',16,['tb1',[.3995,.8215],'mh1','zbm']],
['Məhəmməd Hadi küçəsi',18,['bae',[.4,.942],[.402,.96],'qrc']],
['Şərifzadə küçəsi',18,['tb1',[.392,.808],'ins']],
['Mətbuat prospekti',22,['ins',[.396,.797],'mt1',[.412,.792],'avt']],
['Yeni Yasamal yolu',18,['elm',[.369,.806],'yy1',[.381,.797],[.387,.798],'ins']],
['Qaraçuxur – Suraxanı yolu',16,['qrc',[.41,1.0],'zh1'],1],
// Abşeron yolları (təxmini marşrut, şəhərdən kənar: r[3]=1)
['Hava limanı şossesi',26,['son',gP(4190,-3025),[.445,.97],'hl1',[.46,1.02],'apt'],1],
['Zığ şossesi',22,['bae',[.39,.945],'zs1','zig',[.372,1.02],[.374,1.05],'hov'],1],
['Zığ – Hava limanı yolu',20,['zig',[.395,1.0],'zh1',[.445,1.03],'apt'],1],
['Mərdəkan yolu',20,['apt',[.475,1.075],'md1',[.49,1.13],'mrd'],1],
['Qala – Türkan yolu',18,['mrd',[.47,1.165],'qal',[.42,1.198],[.398,1.204],'tur'],1],
['Hövsan – Türkan yolu',18,['hov',[.379,1.12],[.381,1.16],'tur'],1],
['Şüvəlan yolu',16,['mrd',[.494,1.18],[.489,1.21],'shv'],1],
['Bakı – Sumqayıt şossesi',26,['avt',[.44,.782],'sq1','sq0',[.50,.738],'sq2',[.54,.705],[.56,.685],'smq'],1],
['Novxanı yolu',18,['azm',[.445,.838],'nv1',[.495,.81],'nvx',[.523,.755],'sq2'],1],
['Maştağa – Bilgəh yolu',20,['mst',[.548,.985],'blg'],1],
['Bilgəh – Mərdəkan yolu',18,['blg',[.552,1.05],[.535,1.08],[.515,1.105],[.502,1.125],'mrd'],1],
['Maştağa – Novxanı yolu',16,['mst','mn1',[.51,.87],[.518,.83],'nvx'],1],
['Kürdəxanı – Pirşağı yolu',16,['kur',[.55,.9],'pir'],1],
['Binə yolu',18,['hov',[.405,1.082],'bin',[.44,1.13],[.443,1.165],'qal'],1],
['Bakıxanov – Qaraçuxur yolu',18,['son','elx',[.43,.955],'bkx',[.41,.975],'qrc',[.388,.97],'zs1'],1],
['Lökbatan yolu',20,['bayil',[.336,.822],[.331,.79],[.326,.76],'lok'],1],
['Suraxanı yolu',18,['hl1',[.44,1.0],[.43,1.006],'zh1'],1],
['Binə – Mərdəkan yolu',16,['bin',[.466,1.097],'md1'],1],
['Şüvəlan – Gürgan yolu',16,['shv',[.472,1.25],[.452,1.27],'gur'],1],
['Nardaran – Pirşağı sahil yolu',16,['blg',[.572,.99],[.57,.95],[.566,.915],'pir'],1],
['Masazır – Novxanı yolu',16,['sq0',[.49,.765],[.505,.775],'nvx'],1],
['Xırdalan – Binəqədi yolu',16,['sq1',[.463,.79],[.467,.81],'nv1'],1],
['Türkan – Gürgan yolu',16,['tur',[.395,1.24],[.415,1.27],'gur'],1],
['Pirallahı bəndi',14,['qal',[.446,1.22],[.442,1.26],'gur',[.452,1.296],'pra',[.484,1.326]],1]
];
/* mərkəz (OZ): real küçə şəbəkəsi osm/roads.js-dən (Overture/OSM) */
if(window.OSMR){Object.assign(N,OSMR.N);for(const r of OSMR.R)ROADS.push(r)}
/* Gənclik–Nərimanov və Ağ Şəhər–Xətai: osm/roads2.js; zb2 və ata düyünləri real kəsişmə yerinə keçir */
if(window.OSMR2){Object.assign(N,OSMR2.N);for(const r of OSMR2.R)ROADS.push(r)}
/* Zabrat qəsəbəsi və ora gedən yollar: osm/zabrat.js */
if(window.OSMR3){Object.assign(N,OSMR3.N);for(const r of OSMR3.R)ROADS.push(r)}
/* Bayıldan Port Bakıya qədər sahil xətti realdır (osm/bulvar.js, Overture/OSM), qalanı təxminidir */
const BD=window.BLVD,COAST=[...[[.29,.838],[.33,.839]].map(c=>P(...c)),...BD.coast.map(q=>({x:q[0],z:q[1]})),...[[.3738,.87],[.3732,.88],[.3745,.894],[.3768,.906],[.37,.925],[.36,.96],[.35,.999]].map(c=>P(...c))];
const COE=COAST.slice(-7,-2);/* Port Bakıdan şərqə */
const ISL=[[.458,1.3],[.47,1.29],[.49,1.3],[.505,1.325],[.5,1.35],[.485,1.358],[.47,1.342],[.46,1.32]].map(c=>P(...c));
const LAND=[...COAST,...[[.356,1.04],[.36,1.1],[.356,1.16],[.362,1.21],[.375,1.27],[.39,1.32],[.405,1.36],[.425,1.37],[.44,1.34],[.445,1.3],[.46,1.27],[.488,1.24],[.502,1.21],[.512,1.15],[.53,1.1],[.555,1.065],[.58,1.035],[.59,.99],[.582,.93],[.575,.87],[.56,.8],[.572,.74],[.592,.68],[.612,.63],[.635,.58],[.64,.5],[.29,.5]].map(c=>P(...c))];
/* sürücülük məktəbi (mekteb.js): MKG meydançanın yeri və yoxuşu, MKT rejimin özü */const MKG=window.MEKG;let MKT=null;
const PLACES=[
['Alov qüllələri',.3605,.8270,'flame'],['Qız qalası',.3660,.83735,'maiden'],['İçərişəhər',.3662,.8345,'old'],['Hökumət evi',.3745,.8526,'gov'],
['Dəniz Mall',.3580,.8361,'mall'],['Xalça muzeyi',.3607,.8364,'carpet'],['Bayraq meydanı',.3437,.8445,'flag'],['Kristal zal',.3437,.8495,'crystal'],
['28 May vağzalı',.3812,.8492,'station'],['Heydər Əliyev Mərkəzi',.3968,.8667,'hac'],['Gənclik Mall',.4022,.8487,'gmall'],['Tofiq Bəhramov stadionu',.3966,.8520,'stad1'],
['Olimpiya stadionu',.4288,.9215,'stad2'],['Port Baku',.3783,.8588,'portb'],['Elmlər Akademiyası',.3758,.8120,'acad'],['Televiziya qülləsi',.3555,.8215,'tv'],
['Beynəlxalq Avtovağzal',.4232,.7985,'bus'],['20 Yanvar dairəsi',.404,.8085,'m20'],['Fəvvarələr meydanı',.3713,.8389,'fount'],['Bakı gözü',.3551,.8361,'wheel'],
['Heydər Əliyev Hava Limanı',.4685,1.046,'apt'],['Sumqayıt',.582,.672,'smq'],['Mərdəkan qalası',.4975,1.15,'mrd'],['Novxanı',.531,.79,'nvx'],['Zığ',.371,.983,'zig'],['Bilgəh',.569,1.025,'blg'],['Türkan',.379,1.212,'tur'],['Maştağa',.5274,.9942,'mst'],
['Zabrat',.48661,.95361,'zab'],['Sabunçu',.444,.952,'sab'],['Balaxanı',.466,.915,'blx'],['Ramana',.457,.975,'ram'],['Bakıxanov',.426,.965,'bkx'],['Qaraçuxur',.401,.985,'qrc'],['Əhmədli',.385,.958,'ahm'],['Suraxanı',.414,1.008,'sur'],['Hövsan',.376,1.083,'hov'],
['Buzovna',.513,1.103,'buz'],['Nardaran',.566,.995,'nrd'],['Pirşağı',.563,.885,'pir'],['Kürdəxanı',.536,.918,'kur'],['Binə',.451,1.088,'bin'],['Qala',.442,1.18,'qal'],['Şağan',.478,1.122,'sag'],
['Masazır',.485,.762,'mas'],['Xırdalan',.448,.758,'xrd'],['Binəqədi',.468,.826,'bnq'],['Lökbatan',.324,.738,'lok'],['Pirallahı adası',.482,1.322,'pra'],
['SOCAR qülləsi',.3812,.8672,'socar'],['Şəhidlər Xiyabanı',.3585,.8243,'shx'],['Paraşüt qülləsi',.3666,.8432,'para'],['Kiçik Venesiya',.3628,.8381,'ven']
].map(([name,la,lo,k])=>({name,k,...P(la,lo)}));
/* metro stansiyalarının girişləri (yerləri təxminidir), Dənizkənarı Bulvar, Bakı Ağ Şəhər */
const METRO=[['İçərişəhər',.3660,.8317],['Sahil',.3717,.8443],['28 May',.3797,.8487],['Cəfər Cabbarlı',.3792,.8505],['Gənclik',.4004,.8513],['Nəriman Nərimanov',.4027,.8705],['Bakmil',.4135,.8775],['Ulduz',.4149,.8915],['Koroğlu',.4209,.9179],['Qara Qarayev',.4174,.9341],['Neftçilər',.4106,.9433],['Xalqlar Dostluğu',.3976,.9527],['Əhmədli',.385,.9542],['Həzi Aslanov',.3727,.953],['Nizami',.3795,.8301],['Elmlər Akademiyası',.3752,.8158],['İnşaatçılar',.3911,.8034],['20 Yanvar',.4052,.8125],['Memar Əcəmi',.411,.8146],['Nəsimi',.4243,.8247],['Azadlıq prospekti',.4255,.8424],['Dərnəgül',.425,.8612],['Xətai',.3833,.872],['Avtovağzal',.4205,.7952],['8 Noyabr',.4025,.8205]];
/* şüşə piramida girişlər: [en, hündürlük, yolun o biri tərəfində ikincisi] */
const PYR={'İçərişəhər':[15,10.5],'Koroğlu':[13,9],'Avtovağzal':[13,9,1]};
for(const [n,la,lo] of METRO)PLACES.push({name:n+' metrosu',k:'mt',pyr:PYR[n],...P(la,lo)});
/* Bulvar: abidələr real yerində */
{const at=(k,x,z)=>{const p=PLACES.find(p=>p.k==k);p.x=x;p.z=z},c=k=>{const L=BD.b[k];let x=0,z=0;for(const q of L){x+=q[0]/L.length;z+=q[1]/L.length}return[x,z]};
 for(const k of['mall','carpet','crystal','gov'])at(k,...c(k));at('flag',-420,2251);at('wheel',-766,1674);at('ven',-814,1322);at('para',-560,982);
 for(const [n,k] of[['Muğam Mərkəzi','mugam'],['Park Bulvar','pbul'],['Mirvari kafesi','mirvari'],['Kukla Teatrı','kukla'],['Dəniz Vağzalı','ferry'],['Crescent Hotel','chotel']]){const [x,z]=c(k);PLACES.push({name:n,k:'bv',x,z})}PLACES.push({name:'Yaxt klubu',k:'bv',x:-742,z:1262})}
/* xüsusi binalar real yerində (osm/binalar.js konturlarının mərkəzi) */
const BNA=window.BNA||{};BNA.hacp=[[600,-606],[604,-590],[606,-566],[598,-548],[575,-540],[540,-536],[500,-534],[462,-537],[436,-546],[430,-562],[436,-580],[455,-592],[476,-602],[524,-610],[584,-612]];/* Mərkəzin meydanı */BNA.vagzalp=[[-256,241],[-229.5,303.5],[-262,318],[-290,252]];/* vağzal meydanı */for(const [k,x,z] of[['hac',530,-618],['stad1',-112,-692],['stad2',2736,-2495],['station',-231,267],['gmall',-93,-828],['portb',300,513],['flame',-1210,1394],['socar',1214.5,-1134.8],['tv',-1341,1855]]){const p=PLACES.find(p=>p.k==k);p.x=x;p.z=z;p.fix=1}
PLACES.push({name:'Sürücülük məktəbi',k:'mek',x:MKG.cx,z:MKG.cz},{name:'Dənizkənarı Bulvar',k:'bulv',x:-655,z:1085},{name:'Bulvar iskələsi',k:'pier',x:-238,z:858},{name:'Bakı Ağ Şəhər',k:'ags',...P(.3853,.8905)});
/* Ağ Şəhər: ağ daş üzlüklü yeni binalar */const inWC=(x,z)=>x>1075&&x<1790&&z>-300&&z<340;
const PL=k=>PLACES.find(p=>p.k===k);
const GZ=()=>mode=='gez'||mode=='kar';


/* dairəvi yollar: ortada fiziki ada, giriş düyünləri dairə üzərində, halqa birtərəfli (yuxarıdan baxanda saat əqrəbinin əksinə) */
const unP=(x,z)=>[.385-z/(110950*S),x/(84780*S)+.855];
const RBS=[['yan',32,'20 Yanvar dairəsi'],['avt',26,'Avtovağzal dairəsi'],['bae',26,'Babək dairəsi'],['zab',26,'Zabrat 2 dairəsi'],['zmd',22,'Zabrat mərkəzi dairəsi']].map(([k,R,name])=>{
  const c=P(...N[k]),ent=[],pt=v=>typeof v=='string'?P(...N[v]):P(...v);
  const entry=(L,j,st)=>{while(typeof L[j]!='string'&&L[j+st]!==undefined&&hyp(pt(L[j]).x-c.x,pt(L[j]).z-c.z)<R+22)L.splice(j,1),st<0&&(j+=st);const p=pt(L[j]),th=Math.atan2(-(p.z-c.z),p.x-c.x);
    let e=ent.find(q=>Math.abs(angd(q.th,th))<.33);if(!e){e={th,k:k+'_'+ent.length};N[e.k]=unP(c.x+Math.cos(th)*R,c.z-Math.sin(th)*R);ent.push(e)}return e.k};
  for(let ri=ROADS.length-1;ri>=0;ri--){const r=ROADS[ri],L=r[2],i=L.indexOf(k);if(i<0)continue;
    if(i>0&&i<L.length-1){const A=L.slice(0,i),B=L.slice(i+1);A.push(entry(A,A.length-1,-1));B.unshift(entry(B,0,1));ROADS.splice(ri,1,[r[0],r[1],A,r[3]],[r[0],r[1],B,r[3]])}
    else if(i==0){const B=L.slice(1);B.unshift(entry(B,0,1));r[2]=B}else{const A=L.slice(0,-1);A.push(entry(A,A.length-1,-1));r[2]=A}}
  ent.sort((a,b)=>a.th-b.th);
  for(let i=0;i<ent.length;i++){const a=ent[i],b=ent[(i+1)%ent.length];let t1=b.th;while(t1<=a.th)t1+=6.2832;const n=Math.max(1,Math.round((t1-a.th)/.16)),L=[a.k];
    for(let j=1;j<n;j++){const t=a.th+(t1-a.th)*j/n;L.push(unP(c.x+Math.cos(t)*R,c.z-Math.sin(t)*R))}L.push(b.k);ROADS.push([name,14,L,0,1])}
  return{k,x:c.x,z:c.z,R,ri:R-7.4,name,ent:ent.map(e=>e.k)}});
const RBN=new Set(RBS.flatMap(r=>r.ent));
const V=[],vk={},segs=[],edges=[],CELL=60,segH=new Map();
const hkey=(x,z)=>Math.floor(x/CELL)*4096+Math.floor(z/CELL);
const deg={};for(const r of ROADS)r[2].forEach((c,i,a)=>{if(typeof c=='string')deg[c]=(deg[c]||0)+(i>0)+(i<a.length-1)});
/* yolun oxu iki düyün arasında enindən dar dönürsə (xəritədə qısa sınıqlar olur), kənar zolaqlar qatlanır: həmin yer dönmə radiusu yetərli olana qədər hamarlanır */
const easeR=(P_,R0)=>{const rad=(L,i)=>{const a=L[i-1],b=L[i],c=L[i+1],d=(b.x-a.x)*(c.z-b.z)-(b.z-a.z)*(c.x-b.x),l1=hyp(b.x-a.x,b.z-a.z),l2=hyp(c.x-b.x,c.z-b.z),l3=hyp(c.x-a.x,c.z-a.z);return(b.x-a.x)*(c.x-b.x)+(b.z-a.z)*(c.z-b.z)<0?0:l1*l2*l3/(2*Math.abs(d)+1e-6)};
  const bad=L=>{const o=[];for(let i=1;i<L.length-1;i++)if(rad(L,i)<R0)o.push(i);return o};if(P_.length<3||!bad(P_).length)return P_;
  const even=(L,n)=>{const c=[0];for(let i=1;i<L.length;i++)c.push(c[i-1]+hyp(L[i].x-L[i-1].x,L[i].z-L[i-1].z));const T_=c.at(-1);n=n||Math.max(3,Math.ceil(T_/5));const o=[L[0]];for(let i=1,j=0;i<n;i++){const s=T_*i/n;while(c[j+1]<s)j++;const t=(s-c[j])/(c[j+1]-c[j]||1);o.push({x:lerp(L[j].x,L[j+1].x,t),z:lerp(L[j].z,L[j+1].z,t)})}o.push(L.at(-1));return o};
  let Q=even(P_);for(let it=0;it<600;it++){const b=bad(Q);if(!b.length)break;const m=new Set;for(const i of b)for(let j=i-1;j<=i+1;j++)if(j>0&&j<Q.length-1)m.add(j);const N_=Q.map(p=>({x:p.x,z:p.z}));for(const i of m){N_[i].x=lerp(Q[i].x,(Q[i-1].x+Q[i+1].x)/2,.6);N_[i].z=lerp(Q[i].z,(Q[i-1].z+Q[i+1].z)/2,.6)}Q=N_;if(it%25==24)Q=even(Q,Q.length-1)}return Q};
const roads=ROADS.map(([name,w,ctl,ru,ring],ri)=>{
  const cp=ctl.map(c=>typeof c=='string'?P(...N[c]):P(...c));
  const cur=new T.CatmullRomCurve3(cp.map(p=>new T.Vector3(p.x,0,p.z)),false,'centripetal');
  const pts=[],nk=[];let prev=-1,ed=null;const n=cp.length-1;
  const add=(x,z,k)=>{let id;if(k&&k in vk)id=vk[k];else{id=V.length;V.push({x,z,adj:[]});if(k)vk[k]=id}
    if(prev>=0){const a=V[prev],d=hyp(a.x-x,a.z-z);if(!ring)a.adj.push([id,d,w/2]);V[id].adj.push([prev,d,w/2]);
      const s={a:prev,b:id,ax:a.x,az:a.z,bx:x,bz:z,half:w/2,road:ri,ow:ring==2};segs.push(s);
      for(const key of new Set([hkey(a.x,a.z),hkey(x,z),hkey((x+a.x)/2,(z+a.z)/2)])){if(!segH.has(key))segH.set(key,[]);segH.get(key).push(s)}}
    prev=id;pts.push({x,z});if(k)nk.push([pts.length-1,k]);
    if(ed)ed.pts.push({x,z});
    if(k){if(ed){ed.b=k;edges.push(ed)}ed={road:ri,half:w/2,ow:ring==2,a:k,pts:[{x,z}]}}};
  const raw=[];for(let i=0;i<n;i++){const L=hyp(cp[i+1].x-cp[i].x,cp[i+1].z-cp[i].z),m=Math.max(2,Math.ceil(L/8));
    for(let j=1;j<=m;j++){const p=cur.getPoint((i+j/m)/n);raw.push({x:p.x,z:p.z,k:j==m&&typeof ctl[i+1]=='string'?ctl[i+1]:null})}}
  add(cp[0].x,cp[0].z,ctl[0]);for(let i=0,L_=[{x:cp[0].x,z:cp[0].z}];i<raw.length;i++){L_.push(raw[i]);if(!raw[i].k&&i<raw.length-1)continue;const Q=ring==1?L_:easeR(L_,w/2+6);for(let j=1;j<Q.length;j++)add(Q[j].x,Q[j].z,j==Q.length-1?raw[i].k:null);L_=[raw[i]]}
  /* ring 1: dairə, 2: birtərəfli yol (nöqtələrin sırası ilə); rmp: körpü və eniş, səkisi yoxdur */return{name,w,pts,nk,ru:!!ru,ring:ring==1,ow:ring==2,rmp:ring==2&&w<=8}});
segs.forEach((q,i)=>q.i=i);const nodeE={};
for(const e of edges){e.cum=[0];for(let i=1;i<e.pts.length;i++)e.cum.push(e.cum[i-1]+hyp(e.pts[i].x-e.pts[i-1].x,e.pts[i].z-e.pts[i-1].z));e.len=e.cum.at(-1);
  (nodeE[e.a]=nodeE[e.a]||[]).push([e,1]);(nodeE[e.b]=nodeE[e.b]||[]).push([e,-1])}
const along=(o,s,out)=>{const c=o.cum;let lo=0,hi=c.length-2;s=clamp(s,0,c.at(-1)-.001);while(lo<hi){const m=(lo+hi+1)>>1;c[m]<=s?lo=m:hi=m-1}
  const a=o.pts[lo],b=o.pts[lo+1],t=(s-c[lo])/(c[lo+1]-c[lo]||1);out.x=lerp(a.x,b.x,t);out.z=lerp(a.z,b.z,t);const l=hyp(b.x-a.x,b.z-a.z)||1;out.fx=(b.x-a.x)/l;out.fz=(b.z-a.z)/l;return out};
const near=(x,z,rings=1)=>{let best=null,bd=1e9;const cx=Math.floor(x/CELL),cz=Math.floor(z/CELL);
  for(let i=-rings;i<=rings;i++)for(let j=-rings;j<=rings;j++){const l=segH.get((cx+i)*4096+cz+j);if(l)for(const s of l){
    const dx=s.bx-s.ax,dz=s.bz-s.az,t=clamp(((x-s.ax)*dx+(z-s.az)*dz)/(dx*dx+dz*dz),0,1),d=hyp(s.ax+dx*t-x,s.az+dz*t-z),e=d-s.half;
    if(e<bd){bd=e;best={s,t,d,e,x:s.ax+dx*t,z:s.az+dz*t}}}}return best};
const coastD=(x,z)=>{let b=1e9;for(let i=1;i<COAST.length;i++){const a=COAST[i-1],c=COAST[i],dx=c.x-a.x,dz=c.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1);b=Math.min(b,hyp(a.x+dx*t-x,a.z+dz*t-z))}return b};
/* iskələ üstü də quru sayılır (piyada və maşın girə bilir); inBV: Bulvar parkı və binaları, adi binalar tikilmir */
const PIERP=BD.pier.map(p=>({P:p.e.map(q=>({x:q[0],z:q[1]})),H:p.h.map(h=>h.map(q=>({x:q[0],z:q[1]})))})),onPier=(x,z)=>PIERP.some(p=>inPoly(p.P,x,z)&&!p.H.some(h=>inPoly(h,x,z)));
const BVP=[...BD.pave.map(q=>q.e),...Object.values(BD.b)].map(L=>L.map(q=>({x:q[0],z:q[1]}))),inBV=(x,z)=>x>-1000&&x<640&&z>380&&z<2450&&BVP.some(q=>inPoly(q,x,z));
/* xüsusi binaların konturu (kənardan 5 vahid ehtiyatla): adi bina və ağac düşmür */
{const L=BNA.acad,q=PL('acad');if(L){let x=0,z=0;for(const p of L){x+=p[0]/L.length;z+=p[1]/L.length}BNA.acad=L.map(p=>[p[0]-x+q.x,p[1]-z+q.z])}}/* real yeri təxmini yol ayrıcına düşür: lövhənin yerinə sürüşür */
/* prospektin adlı qüllələri və Keşlədəki dəmir yolu zolağı: adi bina və ağac düşmür */{for(const k in window.AVB||{})BNA['av_'+k]=AVB[k];const f=[.52,.8542],c=(s,l)=>[1141+f[0]*s-f[1]*l,-982+f[1]*s+f[0]*l];for(let s=-292;s<250;s+=54)BNA['rail'+s]=[c(s,-12),c(s+54.5,-12),c(s+54.5,12),c(s,12)]}
const BNB=Object.values(BNA).map(L=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of L){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}return{x0,x1,z0,z1,P:L.map(q=>({x:q[0],z:q[1]}))}}),inBN=(x,z,m=0)=>BNB.some(b=>x>b.x0-m&&x<b.x1+m&&z>b.z0-m&&z<b.z1+m&&(inPoly(b.P,x,z)||m>0&&b.P.some((a,i)=>{const c=b.P[(i+1)%b.P.length],dx=c.x-a.x,dz=c.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return hyp(a.x+dx*t-x,a.z+dz*t-z)<m})));
const inPoly=(L,x,z)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if((a.z>z)!=(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)c=!c}return c},/* Böyükşor gölü (osm/roads2.js, real kontur) */LAKE=[...(window.OSMR2&&OSMR2.lake||[]),...(window.OSMR3&&OSMR3.lake||[])].map(l=>{const P=l.map(q=>({x:q[0],z:q[1]})),X=l.map(q=>q[0]),Z=l.map(q=>q[1]);return{P,x0:Math.min(...X),x1:Math.max(...X),z0:Math.min(...Z),z1:Math.max(...Z)}}),inLake=(x,z)=>LAKE.some(l=>x>l.x0&&x<l.x1&&z>l.z0&&z<l.z1&&inPoly(l.P,x,z)),onLand=(x,z)=>(inPoly(LAND,x,z)||inPoly(ISL,x,z))&&!inLake(x,z);
// görməli yerlər yolun üstünə düşməsin: lazım olsa yoldan kənara itələ
{const FR={acad:32,shx:20,stad1:48,stad2:78,hac:62,station:26,bus:26,gmall:30,portb:30,tv:14,fount:14,flame:40,zab:55,socar:22,maiden:11};
 for(const p of PLACES){const r=FR[p.k];if(!r||p.fix)continue;for(let it=0;it<40;it++){const n=near(p.x,p.z,4);if(!n||n.e>=r+6)break;let dx=p.x-n.x,dz=p.z-n.z;const l=hyp(dx,dz)||1;p.x+=dx/l*(r+7-n.e);p.z+=dz/l*(r+7-n.e)}}}
for(const p of PLACES)if(p.k=='mt'){let best=null;for(const dl of[0,14,-14,28,-28]){const n=near(p.x,p.z,8);if(!n)break;const s=n.s,l=hyp(s.bx-s.ax,s.bz-s.az)||1,fx=(s.bx-s.ax)/l,fz=(s.bz-s.az)/l;let rx=-fz,rz=fx;if((p.x-n.x)*rx+(p.z-n.z)*rz<0){rx=-rx;rz=-rz}
  for(const sd of[1,-1]){const e=s.half+(p.pyr?p.pyr[0]/2+6.4:6.5),x=n.x+fx*dl+rx*sd*e,z=n.z+fz*dl+rz*sd*e,q=near(x,z,2);if(q&&q.e<(p.pyr?p.pyr[0]/2+3:4.2))continue;if(!onLand(x,z))continue;best={x,z,h:Math.atan2(fx,fz),rx:rx*sd,rz:rz*sd};break}if(best)break}
  if(best){p.x=best.x;p.z=best.z;p.mh=best.h;p.mrx=best.rx;p.mrz=best.rz}else p.nomt=1}
for(const p of PLACES){const n=near(p.x,p.z,14);p.sx=n.x;p.sz=n.z;p.v=n.t<.5?n.s.a:n.s.b}

/* Bakı Şəhər Halqasının mərkəz xətti (bacinger/f1-circuits, MIT): enlik 40.xxxxx, uzunluq 49.xxxxx */
const GEO=[[37269,85325],[37327,85502],[37333,85512],[37341,85518],[37349,85519],[37361,85516],[37437,85469],[37522,85419],[37609,85368],[37613,85360],[37615,85350],[37563,85180],[37502,84972],[37405,84688],[37319,84444],[37310,84423],[37291,84419],[37121,84510],[37110,84509],[37089,84447],[37049,84324],[37011,84241],[36988,84193],[36969,84173],[36948,84174],[36924,84186],[36913,84182],[36901,84166],[36809,84007],[36743,83895],[36717,83848],[36707,83832],[36707,83817],[36718,83805],[36852,83744],[36873,83734],[36876,83724],[36872,83709],[36880,83689],[36886,83673],[36885,83643],[36886,83626],[36892,83617],[36905,83612],[36932,83601],[36945,83589],[36943,83572],[36924,83502],[36904,83438],[36854,83298],[36807,83195],[36792,83169],[36769,83154],[36698,83127],[36612,83094],[36596,83093],[36417,83107],[36400,83105],[36391,83111],[36296,83348],[36281,83389],[36264,83436],[36254,83467],[36257,83484],[36275,83499],[36318,83530],[36366,83564],[36411,83595],[36420,83603],[36539,83775],[36556,83799],[36583,83814],[36672,83833],[36691,83839],[36707,83853],[36723,83882],[36861,84116],[36885,84159],[36896,84186],[36923,84262],[36977,84428],[37030,84588],[37082,84746],[37122,84868],[37211,85144]];
/* yarış trası şəhərdən böyük miqyasdadır: yarışda şəhər RS dəfə böyüdülür (1 dövr ≈ 90 san) */
const RSC=1.42,RC={x:0,z:0};
const TRACK=(()=>{const g0=GEO.map(([a,b])=>P(a/1e5,b/1e5));for(const p of g0){RC.x+=p.x/g0.length;RC.z+=p.z/g0.length}const g=g0.map(p=>({x:RC.x+(p.x-RC.x)*RSC,z:RC.z+(p.z-RC.z)*RSC})),N_=g.length,c=new T.CatmullRomCurve3(g.map(p=>new T.Vector3(p.x,0,p.z)),true,'centripetal');const raw=[],cum=[0];for(let i=0;i<=N_*24;i++){const v=c.getPoint(i/(N_*24));raw.push({x:v.x,z:v.z,g:i/24});if(i)cum.push(cum[i-1]+hyp(v.x-raw[i-1].x,v.z-raw[i-1].z))}
  const wid=kk=>{const k=kk%N_;const a=[[0,7.5],[4,7.2],[6,6.4],[15,6.2],[18,5.8],[22,5.6],[32,5.4],[34.5,4.6],[35.6,3.85],[37.2,3.85],[38.6,4.4],[44,4.5],[48,5.8],[56,5.8],[58,5.3],[63,5.6],[66,7],[70,7.5],[86,7.5]];for(let i=1;i<a.length;i++)if(k<=a[i][0])return lerp(a[i-1][1],a[i][1],(k-a[i-1][0])/(a[i][0]-a[i-1][0]));return 7.5};
  const L0=cum.at(-1),n=Math.round(L0/4);let p=[],j=0;for(let i=0;i<n;i++){const s=i*L0/n;while(cum[j+1]<s)j++;const t=(s-cum[j])/(cum[j+1]-cum[j]);p.push({x:lerp(raw[j].x,raw[j+1].x,t),z:lerp(raw[j].z,raw[j+1].z,t),g:lerp(raw[j].g,raw[j+1].g,t)})}
  p.forEach(q=>q.w=wid(q.g));const sm=(k,it)=>{for(let r=0;r<it;r++)p=p.map((q,i)=>{const a=p[(i-1+n)%n],b=p[(i+1)%n];return{...q,x:lerp(q.x,(a.x+b.x)/2,k),z:lerp(q.z,(a.z+b.z)/2,k)}})};sm(.5,5);
  for(let r=0;r<70;r++){for(let i=0;i<n;i++)for(let k=i+26;k<n;k++){if(n-k+i<26)continue;const a=p[i],b=p[k],dx=b.x-a.x,dz=b.z-a.z;if(Math.abs(dx)>18||Math.abs(dz)>18)continue;const d=hyp(dx,dz)||.01,nd=a.w+b.w+2.2;if(d<nd){const q=(nd-d)*.3/d;a.x-=dx*q;a.z-=dz*q;b.x+=dx*q;b.z+=dz*q}}sm(.35,1)}
  const dir=()=>{for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[(i+1)%n],l=hyp(b.x-a.x,b.z-a.z);p[i].fx=(b.x-a.x)/l;p[i].fz=(b.z-a.z)/l;p[i].rx=-p[i].fz;p[i].rz=p[i].fx}};dir();
  // k>0: sağa döngə
  for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[(i+1)%n],l=hyp(b.x-a.x,b.z-a.z);p[i].k=(a.fz*b.fx*-1+a.fx*b.fz)/l}
  // ideal xətt: ən az əyrilik
  const o=new Float64Array(n),q=i=>{i=(i+n)%n;return[p[i].x+p[i].rx*o[i],p[i].z+p[i].rz*o[i]]};for(let r=0;r<900;r++)for(let i=0;i<n;i++){const a=q(i-1),b=q(i+1),m=p[i],lim=m.w-1.55;let tx,tz;if(r<150){tx=(a[0]+b[0])/2;tz=(a[1]+b[1])/2}else{const A=q(i-2),B=q(i+2);tx=(4*a[0]+4*b[0]-A[0]-B[0])/6;tz=(4*a[1]+4*b[1]-A[1]-B[1])/6}o[i]=clamp((tx-m.x)*m.rx+(tz-m.z)*m.rz,-lim,lim)}
  for(let i=0;i<n;i++){const a=q(i-2),m=q(i),b=q(i+2),ux=m[0]-a[0],uz=m[1]-a[1],vx=b[0]-m[0],vz=b[1]-m[1];p[i].o=o[i];p[i].lk=Math.abs(Math.atan2(ux*vz-uz*vx,ux*vx+uz*vz))/((hyp(ux,uz)+hyp(vx,vz))/2);p[i].v=30}
  let len=0;for(let i=0;i<n;i++)len+=hyp(p[(i+1)%n].x-p[i].x,p[(i+1)%n].z-p[i].z);
  const turn=[3.5,9,15,18,23,26,33,36,38,40,42.5,46,52,56,58,63,68,71.5,75,79].map(t=>{let b=0,d=1e9;p.forEach((q,i)=>{const e=Math.abs(q.g-t);if(e<d){d=e;b=i}});return b});
  return{p,n,len,step:len/n,turn}})();
const trackD=(x0,z0)=>{const x=RC.x+(x0-RC.x)*RSC,z=RC.z+(z0-RC.z)*RSC;let b=1e9;const k=Math.floor(x/30)*4096+Math.floor(z/30);for(const i of[-4097,-4096,-4095,-1,0,1,4095,4096,4097])for(const p of trH.get(k+i)||[])b=Math.min(b,hyp(p.x-x,p.z-z)-p.w);return b/RSC};
const trH=new Map;for(const p of TRACK.p){const k=Math.floor(p.x/30)*4096+Math.floor(p.z/30);if(!trH.has(k))trH.set(k,[]);trH.get(k).push(p)}

/* hədəfə məsafə sahəsi (Dijkstra) */
let field=null;
/* wd: yarış üçün enli küçələrə üstünlük verilir */const makeField=(v0,wd)=>{const d=new Float64Array(V.length).fill(1e9),nx=new Int32Array(V.length).fill(-1),h=[[0,v0]];d[v0]=0;
  const up=i=>{while(i){const p=(i-1)>>1;if(h[p][0]<=h[i][0])break;[h[p],h[i]]=[h[i],h[p]];i=p}},dn=()=>{let i=0;for(;;){let m=2*i+1;if(m>=h.length)break;if(m+1<h.length&&h[m+1][0]<h[m][0])m++;if(h[i][0]<=h[m][0])break;[h[m],h[i]]=[h[i],h[m]];i=m}};
  while(h.length){const [c,v]=h[0],l=h.pop();if(h.length){h[0]=l;dn()}if(c>d[v])continue;for(const [u,l_,hw] of V[v].adj){const w=wd&&hw<6?l_*2:l_;if(c+w<d[u]){d[u]=c+w;nx[u]=v;h.push([c+w,u]);up(h.length-1)}}}
  return{d,nx}};

/* ---------- SƏHNƏ ---------- */
const ren=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});if(!location.hash.includes('test'))ren.debug.checkShaderErrors=false;
{let lost=0;const c=$('gl');c.addEventListener('webglcontextlost',()=>{lost=1;setTimeout(()=>{if(lost)$('glx').hidden=false},LOWM?0:4000)});c.addEventListener('webglcontextrestored',()=>{lost=0;/* boşaldılmış şəkillər geri qayıtmır: səhifə yenidən açılır, yer yadda qalıb */if(LOWM){bootOk();location.reload()}else $('glx').hidden=true})}
ren.outputEncoding=T.sRGBEncoding;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.18;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.3,5000);scene.fog=new T.Fog(0xffffff,220,1900);
const hemi=new T.HemisphereLight(0xffffff,0x888888,.6),sun=new T.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0012;sun.shadow.normalBias=.3;
Object.assign(sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,near:10,far:520});scene.add(hemi,sun,sun.target);
const head=new T.SpotLight(0xfff2d8,0,80,.52,.65,1);scene.add(head,head.target);
/* telefon prosessoru üçün: səhnənin kökü tərpənmir, ona görə minlərlə statik obyektin matrisi hər kadrda yenidən vurulmur. Şəhər blokları bir konteynerdədir və yalnız yarış miqyası dəyişəndə yenilənir */
scene.matrixAutoUpdate=false;const cityG=new T.Object3D;cityG.matrixAutoUpdate=false;cityG.updateMatrixWorld=function(f){if(f||!this.rdy){this.rdy=1;T.Object3D.prototype.updateMatrixWorld.call(this,true)}};scene.add(cityG);const cityAdd=m=>{m.matrixAutoUpdate=false;cityG.add(m);cityG.rdy=0;return m};
/* boş (count=0) instanslar üçün çəkiliş çağırışı açılmır */{const rb=ren.renderBufferDirect;ren.renderBufferDirect=function(c,s,g,m,o,gr){if(o.isInstancedMesh&&o.count===0)return;return rb.call(this,c,s,g,m,o,gr)}}
/* instans buferinin yalnız işlənən hissəsi göndərilir, boşdursa heç nə */const instN=(m,n)=>{m.count=n;m.visible=n>0;if(!n)return;const a=m.instanceMatrix;a.updateRange.count=n*16;a.needsUpdate=true;if(m.instanceColor){m.instanceColor.updateRange.count=n*3;m.instanceColor.needsUpdate=true}const w=m.geometry.attributes.aSp;if(w){w.updateRange.count=n*2;w.needsUpdate=true}};
/* TRAFİK TƏKƏRLƏRİ: maşın bir çəkilişdir, təkər vertekslərini şeyder fırladır. aW = (0 kuzov / .5 arxa / 1 ön, mərkəz x,y,z ÷ 8), aSp = (fırlanma, sükan bucağı) hər nümunə üçün.
   Atributu olmayan modellərdə aW sıfırdır və heç nə dəyişmir. */
const wSpin=m=>{const ob=m.onBeforeCompile,k0=m.customProgramCacheKey();m.onBeforeCompile=(q,r)=>{ob.call(m,q,r);q.vertexShader=`#ifdef USE_INSTANCING
attribute vec4 aW;attribute vec2 aSp;
vec3 wRot(vec3 v){float c=cos(aSp.x),s=sin(aSp.x);v=vec3(v.x,c*v.y-s*v.z,s*v.y+c*v.z);if(aW.x>.75){c=cos(aSp.y);s=sin(aSp.y);v=vec3(c*v.x+s*v.z,v.y,c*v.z-s*v.x);}return v;}
#endif
`+q.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
#ifdef USE_INSTANCING
if(aW.x>.25)objectNormal=wRot(objectNormal);
#endif`).replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
if(aW.x>.25)transformed=wRot(transformed-aW.yzw*8.)+aW.yzw*8.;
#endif`)};m.customProgramCacheKey=()=>k0+'|w';return m},
 wMark=(a,i0,i1,x,y,z,fr)=>{const q=v=>Math.round(v/8*32767),t=[fr?32767:16384,q(x),q(y),q(z)];for(let i=i0;i<i1;i++)a.set(t,i*4)},
 wAttr=(g,a,sp)=>{g.setAttribute('aW',new T.BufferAttribute(a,4,true));g.setAttribute('aSp',sp)},
 wNew=n=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*2),2);a.setUsage(T.DynamicDrawUsage);return a},
 /* getdiyi yola görə fırlat (sürətdən yox: fasilədə, təkrar baxışda və sürüşəndə də düzgün olsun) */
 wPut=(sp,id,c,r)=>{const sn=Math.sin(c.h),cs=Math.cos(c.h),d=(c.x-(c.wx??c.x))*sn+(c.z-(c.wz??c.z))*cs;c.wx=c.x;c.wz=c.z;if(Math.abs(d)<3)c.wa=((c.wa||0)+d/r)%6.28319;const st=c.park||c.free>0||c.nm?0:clamp(Math.atan((c.yr||0)*c.hl*1.2/Math.max(Math.abs(c.v||0),2)),-.55,.55);sp.setXY(id,c.wa||0,st)};
/* MAŞIN PARILTISI: günəşdə və lampa altında boya (xüsusən ağ) ağarıb bloom vermir. Parlaqlıq .36-dan sonra yumşaq sıxılır (üst hədd .84), rəng tonu və kölgə formaları qalır; özü işıq verən hissələrə toxunmur */
const soft=m=>{const ob=m.onBeforeCompile,k0=m.customProgramCacheKey();m.onBeforeCompile=(q,r)=>{ob.call(m,q,r);q.fragmentShader=q.fragmentShader.replace('#include <output_fragment>',`{vec3 sf_=max(outgoingLight-totalEmissiveRadiance,0.);float sl_=max(sf_.r,max(sf_.g,sf_.b)),se_=max(sl_-.36,0.);outgoingLight=totalEmissiveRadiance+sf_*((sl_-se_+se_/(1.+se_/.48))/max(sl_,1e-4));}
#include <output_fragment>`)};m.customProgramCacheKey=()=>k0+'|p';return m};
/* oyunçunun öz piyadasına gecə əlavə yumşaq işıq (başqa adamlarda 0), todApply yeniləyir */const HLF0={value:0},HLF={value:0},HLFK=.3;
const dropA=function(){this.array=null};
/* bütün şəhəri tutan nəhəng meshi xanalara böl: kadrdan kənardakı xanalar çəkilmir */const cutGeo=(geo,cell)=>{const P=geo.attributes.position.array,n=P.length/9,C=new Map;for(let t=0;t<n;t++){const o=t*9,k=Math.floor((P[o]+P[o+3]+P[o+6])/3/cell)*4096+Math.floor((P[o+2]+P[o+5]+P[o+8])/3/cell);let l=C.get(k);if(!l)C.set(k,l=[]);l.push(t)}
  const out=[];for(const l of C.values()){const g=new T.BufferGeometry;for(const a in geo.attributes){const A=geo.attributes[a],w=A.itemSize*3,d=new Float32Array(l.length*w);for(let i=0;i<l.length;i++){const o=l[i]*w;for(let j=0;j<w;j++)d[i*w+j]=A.array[o+j]}g.setAttribute(a,new T.BufferAttribute(d,A.itemSize))}g.computeBoundingSphere();if(LOWM)for(const a in g.attributes)g.attributes[a].onUpload(dropA);out.push(g)}return out};
const cityCut=(geo,mat,rs)=>{for(const g of cutGeo(geo,600)){const m=new T.Mesh(g,mat);m.castShadow=true;m.receiveShadow=rs;cityAdd(m)}};
const dm=new T.Object3D,glow={value:0},time={value:0},whites=[],petal=new T.MeshLambertMaterial({color:0xf3f4f2,side:2,emissive:0xfff0d8});whites.push(petal);

/* şəhər qurulanda true, maşınlardan əvvəl false: əzilən maşının həndəsəsi mənbə ilə ortaq olmamalıdır */let gShare=true;const gL=[];
class G{constructor(){this.p=[];this.n=[];this.c=[];this.u=[]}
  q(a,b,c,d,col,ref,uv){let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];
    if(hyp(ux,uy,uz)<1e-4){ux=c[0]-a[0];uy=c[1]-a[1];uz=c[2]-a[2]}
    if(hyp(vx,vy,vz)<1e-4){vx=c[0]-a[0];vy=c[1]-a[1];vz=c[2]-a[2]}
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=hyp(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    uv=uv||[0,0,0,0,0,0,0,0];let o=[0,1,2,0,2,3];
    if(ref){const mx=(a[0]+c[0])/2-ref[0],my=(a[1]+c[1])/2-ref[1],mz=(a[2]+c[2])/2-ref[2];if(nx*mx+ny*my+nz*mz<0){nx=-nx;ny=-ny;nz=-nz;o=[0,2,1,0,3,2]}}
    const k=col.isColor?col:new T.Color(col),v=[a,b,c,d];for(const i of o){this.p.push(...v[i]);this.n.push(nx,ny,nz);this.c.push(k.r,k.g,k.b);this.u.push(uv[i*2],uv[i*2+1])}return this}
  // kəsik piramida/qutu: aşağı w×d, yuxarı w2×d2
  box(x,y,z,w,h,d,col,o={}){const r=o.r||0,c=Math.cos(r),s=Math.sin(r),w2=o.w2??w,d2=o.d2??d,f=(a,b,e)=>[x+a*c+e*s,b,z-a*s+e*c],
    A=[[-w,-d],[w,-d],[w,d],[-w,d]].map(p=>f(p[0]/2,y,p[1]/2)),B=[[-w2,-d2],[w2,-d2],[w2,d2],[-w2,d2]].map(p=>f(p[0]/2,y+h,p[1]/2)),ref=[x,y+h/2,z];
    for(let i=0;i<4;i++){const j=(i+1)%4,L=(i%2?d:w)/(o.t||1),H=h/(o.t||1);this.q(A[i],A[j],B[j],B[i],col,ref,o.t?[L,0,0,0,0,H,L,H]:0)}
    this.q(B[0],B[1],B[2],B[3],o.top||col,ref);if(y>.2)this.q(A[0],A[1],A[2],A[3],col,ref);return this}
  cyl(x,y,z,r,h,col,o={}){const n=o.n||14,r2=o.r2??r,ref=[x,y+h/2,z];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,q,yy)=>[x+Math.cos(t)*q,yy,z+Math.sin(t)*q*(o.sz||1)];
      this.q(p(a,r,y),p(b,r,y),p(b,r2,y+h),p(a,r2,y+h),o.alt&&i%2?o.alt:col,ref);if(!o.open)this.q([x,y+h,z],p(a,r2,y+h),p(b,r2,y+h),[x,y+h,z],o.top||col,[x,y,z])}return this}
  wheel(x,y,z,r,w,col,hub){const n=12;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,q,xx)=>[x+xx,y+Math.sin(t)*q,z+Math.cos(t)*q],ref=[x,y,z];this.q(p(a,r,-w/2),p(b,r,-w/2),p(b,r,w/2),p(a,r,w/2),col,ref);
      for(const s of[-1,1]){const e=s*w/2;this.q([x+e,y,z],p(a,r,e),p(b,r,e),[x+e,y,z],col,ref);this.q([x+e*1.06,y,z],p(a,r*.6,e*1.06),p(b,r*.6,e*1.06),[x+e*1.06,y,z],hub,ref)}}return this}
  blob(x,y,z,rr,col,d=1,sy=1,j=0){const g=new T.IcosahedronGeometry(1,d),a=g.attributes.position,k=new T.Color(col);for(let i=0;i<a.count;i++){const v=[a.getX(i),a.getY(i),a.getZ(i)],q=1+j*Math.sin(v[0]*5.1+x)*Math.sin(v[1]*4.3+y)*Math.sin(v[2]*4.7+z),s=.62+.38*clamp(v[1]*.8+.5,0,1);this.p.push(x+v[0]*rr*q,y+v[1]*rr*sy*q,z+v[2]*rr*q);this.n.push(...v);this.c.push(k.r*s,k.g*s,k.b*s);this.u.push(0,0)}return this}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));/* böyük şəhər hissələri: adi JS massivləri eyni verini ikinci dəfə saxlamasın (şəhər mərhələsi) */if(gShare){gL.push(this);const a=g.attributes;this.p=a.position.array;this.n=a.normal.array;this.c=a.color.array;this.u=a.uv.array}return g}}
const glowMat=(k,o={})=>{const m=new T.MeshLambertMaterial({vertexColors:true,...o});m.onBeforeCompile=s=>{s.uniforms.uG=glow;s.fragmentShader='uniform float uG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=diffuseColor.rgb*uG*${k.toFixed(2)};`)};m.customProgramCacheKey=()=>'g'+k;return m};
/* külək: ağac və palmalar yırğalanır (xəzridə güclü), WSW uniformları wxStep-də yenilənir */
const WSW={s:{value:0},t:{value:0},d:{value:new T.Vector3(.25,0,1).normalize()}};
const sway=(m,key)=>{const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{ob.call(m,s,r);s.uniforms.uWs=WSW.s;s.uniforms.uWt=WSW.t;s.uniforms.uWd=WSW.d;s.vertexShader='uniform float uWs,uWt;uniform vec3 uWd;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 wP=instanceMatrix[3].xyz,wL=vec3(dot(instanceMatrix[0].xyz,uWd),dot(instanceMatrix[1].xyz,uWd),dot(instanceMatrix[2].xyz,uWd));
#else
vec3 wP=vec3(0.),wL=uWd;
#endif
float wph=wP.x*.13+wP.z*.11,wk=max(0.,transformed.y-1.)*.12;wk*=wk;float wg=uWs*(.75+.25*sin(uWt*1.9+wph))+.03*sin(uWt*1.1+wph);
transformed+=wL*wk*wg*1.4+vec3(sin(uWt*2.7+wph*1.7),0.,cos(uWt*2.3+wph))*wk*(.015+uWs*.14);`)};m.customProgramCacheKey=()=>ck.call(m)+key;return m};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);c._st=1;return c};
const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.encoding=T.sRGBEncoding;return t};

/* səma */
const skyU={top:{value:new T.Color},mid:{value:new T.Color},hor:{value:new T.Color},sd:{value:new T.Vector3},sc:{value:new T.Color},st:{value:0},rc:{value:0},wo:{value:new T.Vector2}};
const sky=new T.Mesh(new T.SphereGeometry(3500,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:skyU,
vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 v;uniform vec3 top,mid,hor,sd,sc;uniform float st,rc;uniform vec2 wo;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*vn(p);p=p*2.1+3.7;a*=.5;}return r;}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.16,y));c=mix(c,top,smoothstep(.12,.6,y));
float s=max(dot(d,sd),0.);c+=sc*(pow(s,9.)*.28+pow(s,120.)*.4+smoothstep(.9988,.9992,s));
vec2 q=d.xz/(d.y+.14)*1.3+wo;float b=fb(q),b2=fb(q+sd.xz*.12);float cl=smoothstep(.5,.82,b)*smoothstep(.03,.2,y);c=mix(c,mix(hor,vec3(1.),.35)*(.75+.5*clamp(b-b2+.35,0.,1.))*mix(1.,.25,st),cl*.62*(1.-rc));
if(rc>.01){float k=smoothstep(.22,.72,b+(b-b2)*.6);c=mix(c,mix(hor*1.12,top*.5,k),rc*smoothstep(.015,.22,y)*.92);}
vec2 g=floor(d.xz/(d.y+.3)*170.);c+=st*step(.9965,h(g))*smoothstep(.08,.3,y)*.7;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));sky.renderOrder=-30;sky.frustumCulled=false;scene.add(sky);

/* dəniz */
const seaU={t:time,a:{value:new T.Color},b:skyU.hor,sd:skyU.sd,sc:skyU.sc};
const sea=new T.Mesh(new T.PlaneGeometry(90000,90000).rotateX(-Math.PI/2),new T.ShaderMaterial({depthWrite:false,uniforms:seaU,
vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
fragmentShader:`varying vec3 w;uniform float t;uniform vec3 a,b,sd,sc;void main(){vec3 e=cameraPosition-w;float D=length(e);e/=D;
float f=1./(1.+D*.004);vec2 p=w.xz;vec3 n=normalize(vec3((sin(p.x*.16+t*1.1+sin(p.y*.09))+sin(p.x*.43-p.y*.31+t*1.9)*.6)*.09*f,1.,(sin(p.y*.21+t*1.3+sin(p.x*.07))+sin(p.y*.52+p.x*.27-t*2.1)*.6)*.09*f));
float fr=pow(1.-max(dot(e,n),0.),4.);vec3 c=mix(a,b,clamp(fr,0.,.9));c+=sc*pow(max(dot(reflect(-e,n),sd),0.),60.)*.7;c=mix(c,b,smoothstep(500.,2400.,D));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));sea.renderOrder=-20;scene.add(sea);

/* mühit əksi: maşının boyası və şüşələr səmanı əks etdirir */
const pm=new T.PMREMGenerator(ren),envS=new T.Scene();{const k=new T.Mesh(sky.geometry,sky.material);k.scale.setScalar(.02);k.renderOrder=-2;envS.add(k);envS.userData.g=new T.Mesh(new T.CircleGeometry(60,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x444444,side:2}));envS.userData.g.position.y=-2;envS.add(envS.userData.g);
 for(let i=0;i<14;i++){const a=i/14*6.28,m=new T.Mesh(new T.BoxGeometry(8,6+(i*7%5)*2.2,3),new T.MeshBasicMaterial({color:0x5c5348}));m.position.set(Math.cos(a)*44,2,Math.sin(a)*44);m.lookAt(0,2,0);envS.add(m);(envS.userData.b??=[]).push(m.material)}}
/* əks havaya uyğun bişirilir: yağışda yol və maşınlar mavi yox, boz səmanı əks etdirir. Səma rəngi wxStep-də hazır olandan sonra bir dəfə bişir */
let envRT,envD=0,envQ=false;const envC=new T.Color(0x444444),bakeEnv=c=>{envC.copy(c);if(envRT)envQ=true;else bakeNow(0)},bakeNow=dm=>{envQ=false;envD=dm;envS.userData.g.material.color.copy(envC).multiplyScalar(1-.45*dm);for(const m of envS.userData.b)m.color.set(0x5c5348).multiplyScalar(1-.5*dm);const o=envRT;envRT=pm.fromScene(envS,.015,.1,200);scene.environment=envRT.texture;o&&o.dispose()};
/* fəsillər (fesil.js) */const FS=window.FESIL({T,touch:matchMedia('(pointer:coarse)').matches});
/* yer, yollar */
/* yaş yol: gölməçələr (dünya koordinatında ləkələr), damcı titrəyişi. WRU.w yaşlıq, WRU.r yağış gücü */
const WRU={w:{value:0},r:{value:0}};
const wetM=m=>{if(m.userData.wr||!m.isMeshStandardMaterial)return;m.userData.wr=1;FS.road(m);const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{ob.call(m,s,r);s.uniforms.uWr=WRU.w;s.uniforms.uRr=WRU.r;s.uniforms.uTr=time;
s.vertexShader='varying vec3 vWr;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWr=(modelMatrix*vec4(transformed,1.)).xyz;');
s.fragmentShader=`varying vec3 vWr;uniform float uWr,uRr,uTr;
float wrH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float wrN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wrH(i),wrH(i+vec2(1.,0.)),f.x),mix(wrH(i+vec2(0.,1.)),wrH(i+vec2(1.,1.)),f.x),f.y);}
`+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
float wrP=0.;if(uWr>.02){float n=wrN(vWr.xz*.16)*.68+wrN(vWr.xz*.9)*.32;wrP=smoothstep(.5,.6,n+(uWr-1.)*.3)*uWr*smoothstep(-1.4,-.2,vWr.y);roughnessFactor=mix(roughnessFactor*(.9+.35*n),.06,wrP);}`).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3),wrP*.75);metalnessFactor=mix(metalnessFactor,.6,wrP);').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(wrP*uRr>.02){float wd=1.-smoothstep(12.,45.,length(vViewPosition));if(wd>0.){vec2 q=vWr.xz*5.,c=floor(q),l=fract(q)-.5;float t=fract(uTr*1.7+wrH(c)),r=length(l);vec2 g=l/max(r,.02)*sin((r-t*.5)*38.)*smoothstep(.12,0.,abs(r-t*.5))*(1.-t);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz*.3*wd*wrP*uRr);}}`)};m.customProgramCacheKey=()=>ck.call(m)+'wr'};
const ROADM=[],WETF=[],FLT=[],rgM={};const flat=(geo,mat,ord)=>{if(ROADM.includes(mat))wetM(mat);mat.depthWrite=false;if(mat.color)WETF.push([mat,mat.color.clone()]);const m=new T.Mesh(geo,mat);m.renderOrder=ord;m.receiveShadow=true;if(!geo.index&&geo.attributes.position.count>(mat.map?24000:9000)){const o=new T.Object3D;for(const g of cutGeo(geo,mat.map?3000:900)){const q=new T.Mesh(g,mat);q.renderOrder=ord;q.receiveShadow=true;o.add(q)}scene.add(o);FLT.push(o);return o}scene.add(m);FLT.push(m);return m};
const L=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
const wTex=(n,f)=>tex(cv(n,n,f)),wL=(t,sc,col=0xffffff)=>{const m=new T.MeshLambertMaterial({color:col,side:2});m.onBeforeCompile=s=>{s.uniforms.tW={value:t};s.uniforms.uS={value:sc};s.vertexShader='varying vec2 vW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xz;');s.fragmentShader='varying vec2 vW;uniform sampler2D tW;uniform float uS;\n'+s.fragmentShader.replace('#include <map_fragment>','diffuseColor.rgb*=texture2D(tW,vW*uS).rgb*(.82+.36*texture2D(tW,vW*uS*.073).g);')};m.customProgramCacheKey=()=>'wl';const gk=t===tGrass?'g':t===tSoil?'s':t===tPave||t===tPlaza?'p':'';return gk?FS.ground(m,gk,'vW'):m};
const spk=(g,n,k,cs)=>{for(let i=0;i<k;i++){g.fillStyle=cs[Math.random()*cs.length|0];g.fillRect(Math.random()*n,Math.random()*n,1+Math.random()*3,1+Math.random()*3)}};
const tGrass=wTex(256,(g,n)=>{g.fillStyle='#6f8440';g.fillRect(0,0,n,n);for(let i=0;i<5200;i++){g.strokeStyle=['#5b7233','#86994e','#677c3a','#9aa85c'][i&3];const x=Math.random()*n,y=Math.random()*n;g.beginPath();g.moveTo(x,y);g.lineTo(x+MR(-2,2),y-MR(2,6));g.stroke()}}),tSoil=wTex(256,(g,n)=>{g.fillStyle='#b5a184';g.fillRect(0,0,n,n);spk(g,n,3800,['#a8936f55','#c9b79955','#8f7d6044','#d8c9ad44'])}),
 tPave=wTex(256,(g,n)=>{g.fillStyle='#c3b69f';g.fillRect(0,0,n,n);for(let y=0;y<8;y++)for(let x=-1;x<4;x++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'70,50,30'},${Math.random()*.13})`;g.fillRect(x*64+(y%2)*32+1,y*32+1,62,30)}g.strokeStyle='#8d806b';g.lineWidth=1.5;for(let y=0;y<8;y++){g.beginPath();g.moveTo(0,y*32);g.lineTo(n,y*32);g.stroke();for(let x=0;x<5;x++){g.beginPath();g.moveTo(x*64+(y%2)*32,y*32);g.lineTo(x*64+(y%2)*32,y*32+32);g.stroke()}}spk(g,n,900,['#00000012','#ffffff18'])}),
 tPlaza=wTex(256,(g,n)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#d9cbb0':'#c8b797';g.fillRect(x*64,y*64,64,64)}g.strokeStyle='#a39476';for(let i=0;i<4;i++){g.strokeRect(i*64,0,64,n);g.strokeRect(0,i*64,n,64)}spk(g,n,1200,['#00000010','#ffffff18'])});
const shape=new T.Shape(LAND.map(p=>new T.Vector2(p.x,-p.z)));for(const l of LAKE)shape.holes.push(new T.Path(l.P.map(p=>new T.Vector2(p.x,-p.z))));
flat(new T.ShapeGeometry([shape,new T.Shape(ISL.map(p=>new T.Vector2(p.x,-p.z)))]).rotateX(-Math.PI/2),wL(tSoil,.09),-19);
const tg=new Map(),FL=class{constructor(){this.p=[];this.u=[]}
  tri(a,b,c,ua,ub,uc){if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0){/* üzü həmişə yuxarı, yoxsa tünd görünür */[b,c]=[c,b];[ub,uc]=[uc,ub]}this.p.push(a[0],0,a[1],b[0],0,b[1],c[0],0,c[1]);this.u.push(...(ua||[0,0]),...(ub||[0,0]),...(uc||[0,0]))}
  strip(pts,o0,o1,vs){let s=0,i0=0,pa,pb,pv;for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=hyp(b.x-a.x,b.z-a.z)||1,rx=-(b.z-a.z)/l,rz=(b.x-a.x)/l,p=pts[i];
      if(i)s+=hyp(p.x-pts[i-1].x,p.z-pts[i-1].z);/* düz hissədə aralıq nöqtələr lazım deyil: kənardan 3 sm-dən az sapır */if(i&&i<pts.length-1){const k=pts[i0],u=b.x-k.x,w=b.z-k.z,L=hyp(u,w)||1;let ok=i-i0<14&&Math.abs(rx*u+rz*w)/L<.004;for(let j=i0+1;ok&&j<=i;j++)ok=Math.abs((pts[j].x-k.x)*w-(pts[j].z-k.z)*u)/L<.03;if(ok)continue}i0=i;const A=[p.x+rx*o0,p.z+rz*o0],B=[p.x+rx*o1,p.z+rz*o1],v=s/(vs||1);
      if(i){this.tri(pa,pb,B,[0,pv],[1,pv],[1,v]);this.tri(pa,B,A,[0,pv],[1,v],[0,v])}pa=A;pb=B;pv=v}}
  disc(x,z,r){for(let i=0;i<24;i++){const a=i/24*6.2832,b=(i+1)/24*6.2832;this.tri([x,z],[x+Math.cos(b)*r,z+Math.sin(b)*r],[x+Math.cos(a)*r,z+Math.sin(a)*r])}}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('normal',new T.Float32BufferAttribute(this.p.map((_,i)=>i%3==1?1:0),3));return g}};
const PARKS=[[PL('flame').x-10,PL('flame').z+62,42],[515,-642,125],[X(.8225),Z(.3625),60],[PL('tv').x,PL('tv').z,60],[X(.882),Z(.409),44],[X(.8150),Z(.3690),0]].filter(p=>p[2]).concat(RBS.map(r=>[r.x,r.z,r.ri-3]),[[PL('stad1').x,PL('stad1').z,75],[PL('stad2').x,PL('stad2').z,105]]).map(([x,z,r])=>({x,z,r}));
/* real parklar (OSM konturu): çəmən, ortadan keçən xiyaban, ağaclar */
const PPK=[...(window.OSMR&&OSMR.parks||[]),...[...(window.OSMR2&&OSMR2.parks||[]),...(window.OSMR3&&OSMR3.parks||[])].map(o=>({...o,z2:1}))].map(o=>{const C=o.p.map(q=>({x:q[0],z:q[1]}));let A=C[0],B=C[1],bd=0;for(const a of C)for(const b of C){const d=hyp(a.x-b.x,a.z-b.z);if(d>bd){bd=d;A=a;B=b}}const ux=(B.x-A.x)/bd,uz=(B.z-A.z)/bd;
  /* xiyaban: uzun ox boyunca, poliqonun orta xətti */const path=[];for(let i=1;i<12;i++){const t=i/12,x=lerp(A.x,B.x,t),z=lerp(A.z,B.z,t);let lo=1e9,hi=-1e9;for(let k=0;k<C.length;k++){const a=C[k],b=C[(k+1)%C.length];const da=(a.x-x)*ux+(a.z-z)*uz,db=(b.x-x)*ux+(b.z-z)*uz;if(da*db<=0&&da!==db){const f=da/(da-db),px=lerp(a.x,b.x,f),pz=lerp(a.z,b.z,f),o=-(px-x)*uz+(pz-z)*ux;lo=Math.min(lo,o);hi=Math.max(hi,o)}}if(lo<hi){const m=(lo+hi)/2;path.push({x:x-uz*m,z:z+ux*m})}}
  if(o.z2){if(bd<48||o.k=='ç')path.length=0;for(let k=0;k<8;k++)for(let i=1;i<path.length-1;i++)path[i]={x:(path[i-1].x+path[i+1].x+2*path[i].x)/4,z:(path[i-1].z+path[i+1].z+2*path[i].z)/4}}
  return{C,path,k:o.k,z2:o.z2}});
const inPK=(x,z)=>PPK.some(p=>inPoly(p.C,x,z));
{const g=new FL;for(const p of PARKS)g.disc(p.x,p.z,p.r);{/* park çəməni səkinin üstündə (yola qədər) */const g2=new FL;for(const pk of PPK){const tr=T.ShapeUtils.triangulateShape(pk.C.map(q=>new T.Vector2(q.x,q.z)),[]);for(const t of tr){const v=t.map(i=>[pk.C[i].x,pk.C[i].z]);if((v[1][0]-v[0][0])*(v[2][1]-v[0][1])-(v[1][1]-v[0][1])*(v[2][0]-v[0][0])>0)v.reverse();g2.tri(...v)}}if(g2.p.length)flat(g2.geo(),wL(tGrass,.11),-15.9)}g.strip(COE,-64,-13,1);flat(g.geo(),wL(tGrass,.11),-18);
 const q=new FL;q.strip(COE,-13,0,1);q.disc(PL('flag').x,PL('flag').z,60);q.disc(PL('crystal').x,PL('crystal').z,62);q.disc(PL('fount').x,PL('fount').z,34);q.disc(PL('old').x,PL('old').z,100);q.disc(P(.3634,.83737).x,P(.3634,.83737).z,13);q.disc(PL('hac').x+16,PL('hac').z+18,52);flat(q.geo(),wL(tPlaza,.12),-17)}
{const q2=new FL;for(const pk of PPK)if(pk.path.length>1)q2.strip(pk.path,-2.2,2.2,1);if(q2.p.length)flat(q2.geo(),wL(tPlaza,.12),-15.85)}
const OZ={x0:-1230,x1:560,z0:325,z1:1395},OZ2=(window.OSMR2?OSMR2.zone:[]).map(q=>({x:q[0],z:q[1]})),OZ3=(window.OSMR2?OSMR2.zone2:[]).map(q=>({x:q[0],z:q[1]})),OZ4=(window.OSMR3?OSMR3.zone:[]).map(q=>({x:q[0],z:q[1]})),/* real küçə və binalar olan ərazi: mərkəz və ona qoşulan rayonlar */inOZ=(x,z)=>x>OZ.x0&&x<OZ.x1&&z>OZ.z0&&z<OZ.z1||x>-832&&x<2545&&z>-1084&&z<640&&inPoly(OZ2,x,z)||x>-442&&x<3342&&z>-2802&&z<-798&&inPoly(OZ3,x,z)||x>2788&&x<4762&&z>-6292&&z<-2648&&inPoly(OZ4,x,z);
/* prospektin iki tərəfi: burada da real bina konturları (osm/avenue.json) */const AVR=roads.find(r=>r.w==AVW),avD=(x,z)=>{let b=1e9;for(let i=4;i<AVR.pts.length;i+=3){const p=AVR.pts[i],d=(p.x-x)**2+(p.z-z)**2;if(d<b)b=d}return Math.sqrt(b)},inAV=(x,z)=>x>400&&x<2715&&z<-300&&z>-2170&&avD(x,z)<128;
const sw=new FL,jn=new FL,cw=new FL,rg={},gsS=new FL;
/* zolaqlar: hər zolaq ~3.4 m; geniş yollarda ortada yaşıl ayırıcı */const LS=W=>{if(W==AVW)return{n:4,med:3,l:3.425};const n=W>=18?3:W>=12?2:1,med=W>=19?clamp(W-20.4,1.2,4):0;return{n,med,l:(W/2-med/2)/n}};
/* avtobus zolağı yalnız Bakıda real avtobus zolağı olan prospektlərdə */const BUSN=new Set(['Neftçilər prospekti','Azadlıq prospekti','Ziya Bünyadov prospekti','Babək prospekti','Tbilisi prospekti','Həsən bəy Zərdabi prospekti','Mətbuat prospekti','Moskva prospekti','Hüseyn Cavid prospekti','Zığ şossesi']);
const BUS=r=>!r.ru&&!r.ring&&r.w>=12&&BUSN.has(r.name),MM=r=>BUS(r)&&r.w>=19,mm=new FL;
/* kəsişmələr: yollar kəsişmə qutusunun kənarında kəsilir, qutu xətsiz asfaltla doldurulur (zolaq xətləri kəsişmədən keçmir) */
const JX=k=>deg[k]>2&&!RBN.has(k)&&!nodeE[k].some(([e])=>roads[e.road].ring);
const eDir=(e,d)=>{const P_=e.pts,a=d>0?P_[0]:P_.at(-1),b=d>0?P_[Math.min(3,P_.length-1)]:P_[Math.max(0,P_.length-4)],l=hyp(b.x-a.x,b.z-a.z)||1;return[(b.x-a.x)/l,(b.z-a.z)/l]};
const subPts=(P_,s0,s1)=>{const out=[];let c=0;for(let i=0;i<P_.length;i++){if(i){const a=P_[i-1],b=P_[i],l=hyp(b.x-a.x,b.z-a.z),c1=c+l;if(c<s0&&c1>s0){const t=(s0-c)/l;out.push({x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t)})}if(c1>s0&&c1<s1)out.push(b);if(c<s1&&c1>=s1){const t=(s1-c)/l;out.push({x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t)})}c=c1}else if(s0<=0)out.push(P_[0])}/* uca çox yaxın ara nöqtə kəsiyi əyir */while(out.length>2&&hyp(out[1].x-out[0].x,out[1].z-out[0].z)<1.2)out.splice(1,1);while(out.length>2&&hyp(out.at(-2).x-out.at(-1).x,out.at(-2).z-out.at(-1).z)<1.2)out.splice(-2,1);return out};
/* kəsişmədə yolun kəsilmə yeri: yolun hər iki kənarı digər yolların zolağından çıxan ilk nöqtə (istənilən bucaqda düzgün) */const segD=(x,z,P_)=>{let m=1e9;for(let i=1;i<P_.length;i++){const a=P_[i-1],b=P_[i],dx=b.x-a.x,dz=b.z-a.z,l2=dx*dx+dz*dz||1,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/l2,0,1);m=Math.min(m,hyp(x-a.x-dx*t,z-a.z-dz*t))}return m};
const jTrimG=(k,e,d)=>{const O=nodeE[k].filter(q=>(q[0]!==e||q[1]!==d)&&!(e.ow&&q[0].ow)).map(([f,fd])=>({h:f.half,P:fd>0?subPts(f.pts,0,Math.min(60,f.len)):subPts(f.pts,Math.max(0,f.len-60),f.len)})),o={},lim=Math.min(45,e.len*.45);let t=lim;for(let s=0;s<lim;s+=.5){along(e,d>0?s:e.len-s,o);const rx=-o.fz,rz=o.fx;let ok=true;for(const q of O){const m=q.h+.6;if(segD(o.x,o.z,q.P)<m||segD(o.x+rx*e.half,o.z+rz*e.half,q.P)<m||segD(o.x-rx*e.half,o.z-rz*e.half,q.P)<m){ok=false;break}}if(ok){t=s+.8;break}}return Math.max(2.5,Math.min(t,lim))};
const JT={},JP={},JPH=new Map,inJ=(x,z)=>{const l=JPH.get(Math.floor(x/60)*4096+Math.floor(z/60));if(l)for(const C of l){let c=false;for(let i=0,j=C.length-1;i<C.length;j=i++){const a=C[i],b=C[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}if(c)return true}return false};for(const k in deg)if(JX(k))JT[k]=nodeE[k].map(([e,d])=>{const [fx,fz]=eDir(e,d);return{e,d,fx,fz,t:jTrimG(k,e,d)}});
/* iki fərqli küçənin uc-uca birləşdiyi yer: hər ikisi kəsilir, araya eni və istiqaməti hamar dəyişən keçid qoyulur */
const jHash=C=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const c of C){x0=Math.min(x0,c[0]);x1=Math.max(x1,c[0]);z0=Math.min(z0,c[1]);z1=Math.max(z1,c[1])}for(let i=Math.floor((x0-2)/60);i<=Math.floor((x1+2)/60);i++)for(let j=Math.floor((z0-2)/60);j<=Math.floor((z1+2)/60);j++){const h=i*4096+j;if(!JPH.has(h))JPH.set(h,[]);JPH.get(h).push(C)}};
const JT2={},rKey=r=>r.w+(r.ru?'r':r.ring||r.ow?'o':BUS(r)?'b':'');for(const k in deg){const E=nodeE[k];if(deg[k]!=2||!E||E.length!=2||RBN.has(k))continue;const [A,B]=E,ra=roads[A[0].road],rb=roads[B[0].road];if(ra===rb||ra.ring||rb.ring||A[0]===B[0])continue;
  const da=eDir(...A),db=eDir(...B),an=Math.PI-Math.acos(clamp(da[0]*db[0]+da[1]*db[1],-1,1)),h=Math.max(ra.w,rb.w)/2;if(ra.w==rb.w&&an<.02&&rKey(ra)==rKey(rb))continue;const want=clamp(Math.max(4,Math.abs(ra.w-rb.w)*1.1,h*Math.tan(Math.min(an,2.2)/2)+(an>.15?3:0)),4,24);
  JT2[k]=[A,B].map(([e,d],i)=>({e,d,fx:[da,db][i][0],fz:[da,db][i][1],t:Math.min(want,e.len*.45)}))}
const jLine=k=>{const [a,b]=JT2[k].map(q=>{const o=along(q.e,q.d>0?q.t:q.e.len-q.t,{});return{x:o.x,z:o.z,fx:-o.fx*q.d,fz:-o.fz*q.d,h:q.e.half}}),L=hyp(b.x-a.x,b.z-a.z),n=Math.max(6,Math.ceil(L/2)),out=[];for(let i=0;i<=n;i++){const t=i/n,t2=t*t,t3=t2*t,h0=2*t3-3*t2+1,h1=t3-2*t2+t,h2=3*t2-2*t3,h3=t3-t2;/* b.f düyünə baxır, çıxış istiqaməti onun əksidir */
  const x=h0*a.x+h1*a.fx*L+h2*b.x-h3*b.fx*L,z=h0*a.z+h1*a.fz*L+h2*b.z-h3*b.fz*L;out.push({x,z,h:lerp(a.h,b.h,t2*(3-2*t))})}const e_=out[0],f_=out.at(-1);out.unshift({x:e_.x-a.fx*.5,z:e_.z-a.fz*.5,h:a.h});out.push({x:f_.x-b.fx*.5,z:f_.z-b.fz*.5,h:b.h});return out};
const jStrip=(fl,P_,ex)=>{let s=0,pa,pb,pm,pv;const Q=[],R_=[];P_.forEach((p,i)=>{const a=P_[Math.max(0,i-1)],b=P_[Math.min(P_.length-1,i+1)],l=hyp(b.x-a.x,b.z-a.z)||1,rx=-(b.z-a.z)/l,rz=(b.x-a.x)/l,h=p.h+ex;if(i)s+=hyp(p.x-P_[i-1].x,p.z-P_[i-1].z);const A=[p.x-rx*h,p.z-rz*h],B=[p.x+rx*h,p.z+rz*h],v=s/12;const M=[p.x,p.z];if(i){fl.tri(pa,pm,M,[0,pv],[.5,pv],[.5,v]);fl.tri(pa,M,A,[0,pv],[.5,v],[0,v]);fl.tri(pm,pb,B,[.5,pv],[1,pv],[1,v]);fl.tri(pm,B,M,[.5,pv],[1,v],[.5,v])}pa=A;pb=B;pm=M;pv=v;Q.push(A);R_.unshift(B)});return Q.concat(R_)};
edges.forEach((e,i)=>e.id=i);const GS=[],GSI=new Map,GSO=new Map;/* GSI: kəsişməyə gələn, GSO: ondan çıxan yol */const gsQ=(e,d,s)=>{const k=e.id+'|'+d,I=GSI.get(k),O=GSO.get(k);return I&&(I.tun||e.len-s<I.g.D+80)?I:O&&s<O.g.D+45?O:null};{
 const add=(k,kind,H,D,pos,dw,T0,W,nm)=>{const p=[];for(let s=-D-60;s<=D+60.1;s+=3){const o=pos(s);if(o)p.push({x:o.x,z:o.z,s})}
  p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],l=hyp(b.x-a.x,b.z-a.z)||1;q.fx=(b.x-a.x)/l;q.fz=(b.z-a.z)/l;q.rx=-q.fz;q.rz=q.fx});
  const g={k,kind,H,D,T:T0,dw,W,nm,p,x0:1e9,x1:-1e9,z0:1e9,z1:-1e9};for(const q of p){g.x0=Math.min(g.x0,q.x);g.x1=Math.max(g.x1,q.x);g.z0=Math.min(g.z0,q.z);g.z1=Math.max(g.z1,q.z)}g.x0-=20;g.x1+=20;g.z0-=20;g.z1+=20;GS.push(g);return g};
 const node=(k,nm,kind,H,D,nm2)=>{const L=(nodeE[k]||[]).filter(q=>roads[q[0].road].name==nm||roads[q[0].road].name==nm2);if(L.length!=2||!JT[k])return;const [A,B]=L,at=([e,d],s)=>along(e,d>0?Math.min(s,e.len):Math.max(0,e.len-s),{}),W=2*Math.min(A[0].half,B[0].half),q=LS(W);if(q.n<2||Math.min(A[0].len,B[0].len)<D+70)return;
  const T0=Math.max(...JT[k].filter(j=>j.e===A[0]||j.e===B[0]).map(j=>j.t))+(kind=='up'?7:4.6),g=add(k,kind,H,D,s=>s<0?at(A,-s):at(B,s),q.med/2+q.l*(q.n-1),T0,W,nm);g.n=q.n;
  for(const [a,b] of[[A,B],[B,A]]){GSI.set(a[0].id+'|'+-a[1],{g,in:1,to:b});GSO.set(a[0].id+'|'+a[1],{g,in:0})}};
 node('xet','Yusif Səfərov küçəsi','up',6.2,118,'Heydər Əliyev prospekti');node('kor','Ziya Bünyadov prospekti','up',6.2,125,'Qara Qarayev prospekti');node('anm','Ağa Nemətulla küçəsi','dn',-5.4,103);node('mnr','Müzəffər Nərimanov küçəsi','dn',-5.4,105);node('zb2','Ziya Bünyadov prospekti','up',6.2,118);node('ata','Ziya Bünyadov prospekti','up',6.2,118);node('ahr','Ziya Bünyadov prospekti','up',6.2,118);node('zb3','Ziya Bünyadov prospekti','dn',-5.4,112);node('kzb','Olimpiya stadionu yolu','dn',-5.4,103);node('bb1','Babək prospekti','up',6.2,112);node('aha','Akademik Həsən Əliyev küçəsi','dn',-5.4,112);node('xkr','Fətəli Xan Xoyski prospekti','dn',-5.4,112);
 /* Mərkəzi Parkın altındakı tunellər: yol üzrə (x,z) nöqtəsinə ən yaxın yer mərkəzdir */
 const tun=(nm,x,z,D,T0,up)=>{let be=null,bs=0,bd=40;for(const e of edges){if(roads[e.road].name!=nm)continue;for(let s=0;s<e.len;s+=2){const o=along(e,s,{}),d=hyp(o.x-x,o.z-z);if(d<bd){bd=d;be=e;bs=s}}}if(!be||be.len<2*D+16)return;bs=clamp(bs,D+8,be.len-D-8);const g=add(null,up?'up':'tun',up?6.2:-4.9,D,s=>bs+s<0||bs+s>be.len?null:along(be,bs+s,{}),be.half+.3,T0,be.half*2,nm);g.e=be;g.n=99;g.all=1;g.r=roads[be.road];if(be.ow)g.key=rKey(g.r);for(const d of be.ow?[1]:[1,-1])GSI.set(be.id+'|'+d,{g,tun:1,s0:d>0?bs:be.len-bs})};
 /* Keşlə: prospekt Xalıq Abbasov küçəsinin və dəmir yolunun altından keçir */tun('Heydər Əliyev prospekti',1135,-978.4,90,21.5);
 /* Zabrat qovşağı: şossenin iki birtərəfli körpüsü prospektin üstündən keçir; stadiondan Zabrata gedən yol prospektin altından */tun('Sabunçu – Zabrat şossesi',3347,-2958,112,28,1);tun('Sabunçu – Zabrat şossesi',3338,-2953,112,28,1);tun('Olimpiya stadionu yolu',3045,-2572,84,24);
 tun('Füzuli küçəsi',-1145,565,82,17);tun('Mirzəağa Əliyev küçəsi',-1137,601,80,17)}
const gsHs=(g,s)=>{const t=clamp((g.D-Math.abs(s))/(g.D-g.T),0,1);return g.H*t*t*(3-2*t)};
const gsPr={},gsProj=(g,x,z)=>{if(x<g.x0||x>g.x1||z<g.z0||z>g.z1)return null;let b=null,bd=1600;const P_=g.p;for(let i=0;i<P_.length;i++){const q=P_[i],dx=x-q.x,dz=z-q.z,d=dx*dx+dz*dz;if(d<bd){bd=d;b=q}}if(!b)return null;const dx=x-b.x,dz=z-b.z;gsPr.s=b.s+dx*b.fx+dz*b.fz;gsPr.l=dx*b.rx+dz*b.rz;gsPr.q=b;return gsPr};
/* körpü və altkeçidin yanında yerdə tək zolaq qalır: orada avtobus zolağı yoxdur, hamı keçə bilər (nişan, trafik və cərimə eyni yerdən oxuyur) */const BFR=56,busCut=(Q,w)=>{let L=0;for(let i=1;i<Q.length;i++)L+=hyp(Q[i].x-Q[i-1].x,Q[i].z-Q[i-1].z);const o=[],n=Math.max(1,Math.ceil(L/2)),at=s=>{const p=subPts(Q,Math.max(0,s-.5),Math.min(L,s+.5));return busFree(p[0].x,p[0].z)};let a=0,f=at(0);for(let i=1;i<=n;i++){const s=L*i/n,g=i<n?at(s):!f;if(g===f)continue;const q=a||i<n?subPts(Q,a,s):Q;if(q.length>1)o.push([q,w+(f||s-a<30&&(a||i<n)?'':'b')]);a=s;f=g}return o},busFree=(x,z,m=0)=>GS.some(g=>{if(g.all)return false;const r=gsProj(g,x,z);return r&&Math.abs(r.s)<g.D+BFR+m&&Math.abs(r.l)<g.W/2+4});
/* bütöv qalxan və ya enən yolun yerdəki izi çəkilmir, yoxsa keçdiyi prospektin üstünə düşür */const gsCut=(Q,r)=>{let L=0;for(let i=1;i<Q.length;i++)L+=hyp(Q[i].x-Q[i-1].x,Q[i].z-Q[i-1].z);const G_=GS.filter(g=>g.all&&g.r===r);if(!G_.length)return[Q];const o=[],n=Math.ceil(L/2),up=s=>{const p=subPts(Q,Math.max(0,s-.5),Math.min(L,s+.5))[0];return G_.some(g=>{const q=gsProj(g,p.x,p.z);return q&&Math.abs(q.l)<2&&Math.abs(gsHs(g,q.s))>.25})};let a=up(0)?-1:0;for(let i=1;i<=n;i++){const s=L*i/n,u=i<n&&up(s);if(a<0){if(!u&&i<n)a=s}else if(u||i==n){if(s-a>.5)o.push(subPts(Q,a,s));a=-1}}return o};
for(const r of roads){if(r.rmp)for(const q of gsCut(r.pts,r))sw.strip(q,-r.w/2-1.2,r.w/2+1.2);else sw.strip(r.pts,-r.w/2-5,r.w/2+5);const key=rKey(r);
  const cut=[[0,null],...r.nk.filter(q=>q[0]>0&&q[0]<r.pts.length-1),[r.pts.length-1,null]];if(r.nk.length&&r.nk[0][0]==0)cut[0]=r.nk[0];if(r.nk.length&&r.nk.at(-1)[0]==r.pts.length-1)cut[cut.length-1]=r.nk.at(-1);
  for(let i=1;i<cut.length;i++){const [ia,ka]=cut[i-1],[ib,kb]=cut[i],P_=r.pts.slice(ia,ib+1);if(P_.length<2)continue;let L_=0;for(let j=1;j<P_.length;j++)L_+=hyp(P_[j].x-P_[j-1].x,P_[j].z-P_[j-1].z);
    const tf=(k,first,raw)=>{const J_=k&&(JT[k]||JT2[k]);if(!J_||r.w==AVW&&!raw&&AVN.has(k))return 0;const a=first?P_[0]:P_.at(-1),b=first?P_[Math.min(3,P_.length-1)]:P_[Math.max(0,P_.length-4)],l=hyp(b.x-a.x,b.z-a.z)||1,fx=(b.x-a.x)/l,fz=(b.z-a.z)/l;let best=null,bd=-2;for(const q of J_){const dd=q.fx*fx+q.fz*fz;if(dd>bd){bd=dd;best=q}}return best?best.t:0};
    const s0=tf(ka,1),s1=L_-tf(kb,0);/* iki kəsişmə arası çox qısadırsa: xətsiz asfaltla birləşdir */if(s1-s0<12&&(JT[ka]||JT[kb])){jn.strip(P_,-r.w/2,r.w/2,1);continue}const Q=s0>0||s1<L_?subPts(P_,s0,s1):P_;if(Q.length<2)continue;
    for(const [q,k] of BUS(r)?busCut(Q,r.w):r.rmp?gsCut(Q,r).map(q=>[q,key]):[[Q,key]])(rg[k]=rg[k]||new FL).strip(q,-r.w/2,r.w/2,12);/* real küçələrdə bordürlə səki arasında yaşıl zolaq */if(!r.ru&&!r.ring&&!r.rmp&&r.w>=7&&inOZ(Q[0].x,Q[0].z)){const G=subPts(P_,s0+5.5,s1-5.5);if(G.length>1){const o0=MM(r)?2.3:.8;gsS.strip(G,r.w/2+o0,r.w/2+o0+1.3,6);gsS.strip(G,-r.w/2-o0-1.3,-r.w/2-o0,6)}}if(r.w==AVW){/* prospektin yanında yaşıl zolaq */const G=subPts(P_,tf(ka,1,1)+2,L_-tf(kb,0,1)-2);if(G.length>1){gsS.strip(G,r.w/2+.7,r.w/2+3.5,6);gsS.strip(G,-r.w/2-3.5,-r.w/2-.7,6)}}if(MM(r)){mm.strip(Q,r.w/2+.4,r.w/2+1.9,6);mm.strip(Q,-r.w/2-1.9,-r.w/2-.4,6)}}}
for(const k in deg){const p=P(...N[k]),w=RBN.has(k)?.1:Math.max(...nodeE[k].map(e=>e[0].half));if(JT2[k]){const P_=jLine(k),K=JT2[k].map(q=>roads[q.e.road]).sort((a,b)=>BUS(a)-BUS(b)||a.w-b.w)[0],key=rKey(K);jStrip(sw,P_,5);const C=jStrip(rg[key]=rg[key]||new FL,P_,0);JP['j'+k]=C;jHash(C);continue}sw.disc(p.x,p.z,w+5);
  if(!JT[k]){jn.disc(p.x,p.z,w+.6);if(deg[k]>2)for(const [e,d] of nodeE[k]){if(roads[e.road].ring)continue;const o=along(e,d>0?w+5:e.len-w-5,{}),rx=-o.fz,rz=o.fx;for(let q=-e.half+1.5;q<e.half-1;q+=2){const f=(a,b)=>[o.x+rx*a+o.fx*b,o.z+rz*a+o.fz*b];cw.tri(f(q,-2),f(q+1,-2),f(q+1,2));cw.tri(f(q,-2),f(q+1,2),f(q,2))}}continue}
  /* kəsişmə qutusu: hər yolun kəsilmiş ucunun iki küncü, mərkəz ətrafında bucağa görə düzülür */
  const C=[];for(const q of JT[k])if(q.an===undefined){const o=along(q.e,q.d>0?q.t:q.e.len-q.t,{});/* yolun kəsilmiş hissəsi mərkəzədək asfaltdır (qutunun kənarında boşluq qalmasın) */{const A_=q.d>0?subPts(q.e.pts,0,q.t):subPts(q.e.pts,q.e.len-q.t,q.e.len);if(A_.length>1){{const h_=q.e.half+(q.e.ow&&AVN.has(k)?3:0);jn.strip(A_,-h_,h_,1)}const L_=[],R_=[];A_.forEach((c,i)=>{const a=A_[Math.max(0,i-1)],b=A_[Math.min(A_.length-1,i+1)],l=hyp(b.x-a.x,b.z-a.z)||1,rx=-(b.z-a.z)/l*q.e.half,rz=(b.x-a.x)/l*q.e.half;L_.push([c.x-rx,c.z-rz]);R_.unshift([c.x+rx,c.z+rz])});const C_=L_.concat(R_);JP[k+'a'+JT[k].indexOf(q)]=C_;jHash(C_)}}q.an=Math.atan2(o.z-p.z,o.x-p.x)}/* yollar bucağa görə sıralanır, hər yolun iki küncü yanaşı qalır */JT[k].sort((a,b)=>a.an-b.an);for(const q of JT[k]){const o=along(q.e,q.d>0?q.t:q.e.len-q.t,{}),rx=-q.fz,rz=q.fx,h=q.e.half+.05,ux=o.fx*q.d,uz=o.fz*q.d;C.push(Object.assign([o.x-rx*h,o.z-rz*h],{q,ux,uz}),Object.assign([o.x+rx*h,o.z+rz*h],{q,ux,uz}));
    if(q.e.len>q.t*2+9&&q.e.half>4.5&&!RMN.has(k)&&!(AVN.has(k)&&q.e.half*2==AVW)){const cx=o.x+q.fx*2.6,cz=o.z+q.fz*2.6;for(let a=-q.e.half+1.2;a<q.e.half-1;a+=2){const f=(u,v)=>[cx+rx*u+q.fx*v,cz+rz*u+q.fz*v];cw.tri(f(a,-1.6),f(a+1,-1.6),f(a+1,1.6));cw.tri(f(a,-1.6),f(a+1,1.6),f(a,1.6))}}}
  
  /* iki qonşu yolun bordür xətlərinin kəsişməsi = real künc (diaqonal kəsik yox) */{const C2=[];for(let i=0;i<C.length;i++){const a=C[i],b=C[(i+1)%C.length];C2.push(a);if(a.q===b.q)continue;const cr=a.ux*b.uz-a.uz*b.ux;if(Math.abs(cr)<.12)continue;const dx=b[0]-a[0],dz=b[1]-a[1],u=(dx*b.uz-dz*b.ux)/cr,v=(dx*a.uz-dz*a.ux)/cr;if(u<0&&v<0&&u>-45&&v>-45){const cx=a[0]+a.ux*u,cz=a[1]+a.uz*u;if(hyp(cx-p.x,cz-p.z)>2)C2.push([cx,cz])}}C.length=0;C.push(...C2)}JP[k]=C;{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const c of C){x0=Math.min(x0,c[0]);x1=Math.max(x1,c[0]);z0=Math.min(z0,c[1]);z1=Math.max(z1,c[1])}for(let i=Math.floor((x0-2)/60);i<=Math.floor((x1+2)/60);i++)for(let j=Math.floor((z0-2)/60);j<=Math.floor((z1+2)/60);j++){const h=i*4096+j;if(!JPH.has(h))JPH.set(h,[]);JPH.get(h).push(C)}}for(const t of T.ShapeUtils.triangulateShape(C.map(c=>new T.Vector2(c[0],c[1])),[])){const v=t.map(i=>C[i]);if((v[1][0]-v[0][0])*(v[2][1]-v[0][1])-(v[1][1]-v[0][1])*(v[2][0]-v[0][0])>0)v.reverse();jn.tri(...v)}jn.disc(p.x,p.z,Math.min(...JT[k].map(q=>q.e.half))+.3)}
flat(sw.geo(),wL(tPave,.2),-16);if(gsS.p.length)flat(gsS.geo(),wL(tGrass,.11),-15.92);
const asph=(g,a,b)=>{g.fillStyle='#5d5a62';g.fillRect(0,0,a,b);for(let i=0;i<14000;i++){g.fillStyle=Math.random()<.5?'#ffffff0d':'#0000001c';g.fillRect(Math.random()*a,Math.random()*b,2,2)}};
for(const w in rg){const W=parseFloat(w),bus=w.endsWith('b'),c=cv(LT?256:512,LT?256:512,(g,a,b)=>{asph(g,a,b);const px=u=>u/W*a,{n,med,l}=LS(W),LX=i=>i<n?l*i:W/2+med/2+l*(i-n);
  if(bus){for(const i of[0,n*2-1]){g.fillStyle='#9b3b33';g.fillRect(px(LX(i))+px(.3),0,px(l)-px(.6),b);g.save();g.translate(px(LX(i)+l/2),b*.72);g.rotate(i?Math.PI/2:-Math.PI/2);g.fillStyle='#f1ece2';g.font='700 '+Math.round(px(l)*.42)+'px "Arial Narrow",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('AVTOBUS',0,0);g.restore()}}
  for(let i=0;i<n*2;i++)for(const t of[.28,.72]){const x=px(LX(i)+l*t),q=g.createLinearGradient(x-px(.55),0,x+px(.55),0);q.addColorStop(0,'#0000');q.addColorStop(.5,'#0000003a');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-px(.55),0,px(1.1),b)}
  g.fillStyle='#2d2b30';for(let i=0;i<3;i++)g.fillRect(Math.random()*a*.8+20,Math.random()*b*.8,px(MR(1,2.4)),MR(30,90));g.strokeStyle='#26242a';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();let x=Math.random()*a,y=Math.random()*b;g.moveTo(x,y);for(let k=0;k<7;k++)g.lineTo(x+=MR(-16,16),y+=MR(8,24));g.stroke()}
  g.fillStyle='#8f877b';g.fillRect(0,0,px(.3),b);g.fillRect(a-px(.3),0,px(.3),b);g.fillStyle='#e9e5dc';g.fillRect(px(.55),0,px(.16),b);g.fillRect(a-px(.71),0,px(.16),b);
  if(med>0){const m=med/2-.25;if(W==AVW){/* prospektdə orta zolaq daş döşəmədir */g.fillStyle='#b4aea4';g.fillRect(a/2-px(m),0,px(2*m),b);g.strokeStyle='#8b857b';g.lineWidth=1.5;for(let y=0;y<b;y+=22){g.strokeRect(a/2-px(m),y,px(m),22);g.strokeRect(a/2,y+11,px(m),22)}}else{g.fillStyle='#677b3a';g.fillRect(a/2-px(m),0,px(2*m),b)}if(W!=AVW)for(let i=0;i<900;i++){g.fillStyle=['#55692f','#7d9048'][i&1];g.fillRect(a/2+MR(-px(m),px(m)-2),Math.random()*b,2,4)}g.fillStyle='#c9bfac';g.fillRect(a/2-px(med/2),0,px(.25),b);g.fillRect(a/2+px(m),0,px(.25),b)}else if(w.endsWith('o')){g.fillStyle='#e9e5dc';for(let y=0;y<b;y+=b/4)g.fillRect(a/2-px(.08),y,px(.16),b/8)}else{g.fillStyle='#e9e5dc';g.fillRect(a/2-px(.26),0,px(.14),b);g.fillRect(a/2+px(.12),0,px(.14),b)}
  if(!w.endsWith('o')){g.fillStyle='#e9e5dc';for(let i=1;i<n;i++)for(const s of[-1,1])g.fillRect(a/2+s*px(med/2+l*i)-px(bus&&i==n-1?.12:.08),0,px(bus&&i==n-1?.24:.16),bus&&i==n-1?b:b*.42)}});
  flat(rg[w].geo(),rgM[w]=ROADM[ROADM.push(new T.MeshStandardMaterial({map:tex(c),side:2,roughness:.9,metalness:0,envMapIntensity:.22}))-1],-15);/* 60-dan çox yol şəkli: dərhal köçür ki, kətanlar yığılıb qalmasın */if(LOWM)ren.initTexture(rgM[w].map)}
{const t=tex(cv(128,512,(g,a,b)=>{g.fillStyle='#3f8a4e';g.fillRect(0,0,a,b);for(let i=0;i<2600;i++){g.fillStyle=Math.random()<.5?'#ffffff12':'#00000018';g.fillRect(Math.random()*a,Math.random()*b,2,2)}g.fillStyle='#eef0ea';for(let y=0;y<b;y+=64){g.fillRect(4,y,7,40);g.fillRect(a-11,y,7,40)}
  g.save();g.translate(a/2,b*.5);g.strokeStyle='#eef0ea';g.lineWidth=6;g.beginPath();g.arc(-24,22,15,0,7);g.arc(24,22,15,0,7);g.stroke();g.beginPath();g.moveTo(-24,22);g.lineTo(-4,-6);g.lineTo(20,-6);g.lineTo(24,22);g.moveTo(-4,-6);g.lineTo(-10,-20);g.moveTo(20,-6);g.lineTo(14,-22);g.lineTo(26,-22);g.stroke();g.restore()}));t.wrapT=T.RepeatWrapping;
 flat(mm.geo(),ROADM[ROADM.push(new T.MeshStandardMaterial({map:t,side:2,roughness:.9,envMapIntensity:.22}))-1],-15)}
{const an=new FL;for(const r of RBS){const n=96,a0=r.ri-.2,a1=r.R+7.2;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,P1=[r.x+Math.cos(a)*a0,r.z+Math.sin(a)*a0],P2=[r.x+Math.cos(b)*a0,r.z+Math.sin(b)*a0],P3=[r.x+Math.cos(b)*a1,r.z+Math.sin(b)*a1],P4=[r.x+Math.cos(a)*a1,r.z+Math.sin(a)*a1];an.tri(P1,P3,P2);an.tri(P1,P4,P3)}
  for(const k of r.ent){const e0=nodeE[k].find(q=>!roads[q[0].road].ring);if(!e0)continue;const [e,d]=e0,o=along(e,d>0?Math.min(16,e.len):e.len-Math.min(16,e.len),{});const p=P(...N[k]);an.tri([p.x-o.fz*(e.half+3)*1,p.z+o.fx*(e.half+3)],[o.x-o.fz*e.half,o.z+o.fx*e.half],[o.x+o.fz*e.half,o.z-o.fx*e.half]);an.tri([p.x-o.fz*(e.half+3),p.z+o.fx*(e.half+3)],[o.x+o.fz*e.half,o.z-o.fx*e.half],[p.x+o.fz*(e.half+3),p.z-o.fx*(e.half+3)])}}
 flat(an.geo(),wL(wTex(256,(g,n)=>asph(g,n,n)),.09),-15.5)}
{const g=jn.geo(),P_=g.attributes.position.array,U=new Float32Array(P_.length/3*2);for(let i=0;i<U.length/2;i++){U[i*2]=P_[i*3]*.045;U[i*2+1]=P_[i*3+2]*.045}g.setAttribute('uv',new T.BufferAttribute(U,2));const t=tex(cv(512,512,(g2,a2,b2)=>{asph(g2,a2,b2);g2.fillStyle='#0000001a';g2.fillRect(0,0,a2,b2)}));t.wrapS=t.wrapT=T.RepeatWrapping;flat(g,ROADM[ROADM.push(new T.MeshStandardMaterial({map:t,side:2,roughness:.9,metalness:0,envMapIntensity:.22}))-1],-15.8)}flat(cw.geo(),L(0xf3efe6,{side:2}),-13);

/* ---------- KÖRPÜ VƏ TUNEL (yolun hündürlüyü) ----------
   up: orta zolaqlar kəsişmənin üstündən keçir, kənar zolaq dönmək üçün yerdə qalır; dn: orta zolaqlar altdan keçir; tun: bütün yol parkın altından keçir.
   Yerlər real xəritə məlumatındakı (Overture/OSM) körpü və tunellərə uyğundur. s: mərkəzdən məsafə, l: ox xəttindən sağa məsafə. */
const GSU=4.3;/* bu hündürlükdən yuxarı körpünün altı açıqdır */
/* (x,z) nöqtəsində, y hündürlüyündə olan cismin altındakı səth; gsG: mailliyin dünya istiqamətində qradiyenti */const gsG={x:0,z:0};
const surfY=(x,z,y=0,tol=0)=>{gsG.x=gsG.z=0;if(mode=='yaris')return 0;{const h=MKG.y(x,z,gsG);if(h>0)return h}for(const g of GS){const r=gsProj(g,x,z);if(!r||Math.abs(r.s)>=g.D||Math.abs(r.l)>g.dw+tol)continue;const h=gsHs(g,r.s);let on;if(g.kind=='up')on=h<GSU?Math.abs(r.l)<=g.dw||y>.3:Math.abs(y-h)<Math.abs(y);else on=Math.abs(r.s)>g.T||Math.abs(y-h)<Math.abs(y);if(!on)continue;const k=gsHs(g,r.s+.5)-gsHs(g,r.s-.5);gsG.x=k*r.q.fx;gsG.z=k*r.q.fz;return h}return 0};
/* yola qoyulan maşın orta zolaqdadırsa körpünün üstündə (altkeçidin içində) olur */const deckY=(x,z,h)=>{if(mode=='yaris')return 0;for(const g of GS){const r=gsProj(g,x,z);if(r&&Math.abs(r.s)<g.D&&Math.abs(r.l)<=g.dw&&Math.abs(r.q.fx*Math.sin(h)+r.q.fz*Math.cos(h))>.7)return gsHs(g,r.s)}return 0};
const slopeOf=h=>gsG.x*Math.sin(h)+gsG.z*Math.cos(h);
/* izləmə kamerası körpü və tuneldə: tunelə yaxınlaşanda əvvəlcədən yumşaq enir ki, giriş tavanı maşını gizlətməsin, çıxışda yumşaq qalxır; divarın və yolun içinə girmir */
const gsSm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},camGS=(cp,y0)=>{if(mode=='yaris')return;for(const g of GS){let r=gsProj(g,pl.x,pl.z);if(!r)continue;const sp=Math.abs(r.s),lp=r.l,al=Math.abs(r.q.fx*Math.sin(pl.h)+r.q.fz*Math.cos(pl.h));r=gsProj(g,cp.x,cp.z);if(!r)continue;const sc=Math.abs(r.s),lc=r.l,rx=r.q.rx,rz=r.q.rz;let roof=0,w=0,m=null;
  if(g.kind!='up'){if(y0>-1||Math.abs(lp)>g.dw+.6)continue;roof=-1.6;w=Math.max(gsSm((g.T+20-sp)/15),gsSm((g.T+20-sc)/18));m=[-g.dw+.8,g.dw-.8]}
  else{const h=gsHs(g,sc);if(y0>.3||Math.abs(lp)<=g.dw&&gsHs(g,sp)<GSU)continue;/* körpünün üstündədir */
    if(h>=GSU){if(al<.8||Math.abs(lp)<g.dw){roof=h-1.6;w=gsSm((g.dw+9-Math.abs(lc))/7)*gsSm((h-GSU)*1.5)}}else if(Math.abs(lp)>g.dw&&h>cp.y-1.2)m=lp>0?[g.dw+.8,1e9]:[-1e9,-g.dw-.8]}
  if(cp.y>roof&&w)cp.y=lerp(cp.y,roof,w);
  if(m){const k=g.kind=='up'?1:gsSm(1.4-cp.y),e=clamp(lc,m[0],m[1])-lc;cp.x+=rx*e*k;cp.z+=rz*e*k}}};
/* üstü örtülü yerlər (tunel, altkeçid, körpünün altı): yağış ora düşmür */
for(const g of GS){const at=s=>g.p.reduce((a,b)=>Math.abs(b.s-s)<Math.abs(a.s-s)?b:a);let L=g.T;if(g.kind=='up')while(L<g.D&&gsHs(g,L)>GSU)L++;const box=l=>{const a=at(-l),b=at(l),d=hyp(b.x-a.x,b.z-a.z)||1;return[(a.x+b.x)/2,(a.z+b.z)/2,(b.x-a.x)/d,(b.z-a.z)/d]};g.cv={L,a:box(L),b:box(g.D)}}
const covAt=(x,z,y=0)=>{if(mode=='yaris')return false;for(const g of GS){const r=gsProj(g,x,z);if(r&&Math.abs(r.s)<g.cv.L&&Math.abs(r.l)<g.dw+.6&&(g.kind=='up'?y<gsHs(g,r.s)-2:y<-1.5))return true}return false};
const inGS=(x,z,m=0)=>GS.some(g=>{const r=gsProj(g,x,z);return r&&Math.abs(r.s)<g.D+m&&Math.abs(r.l)<g.W/2+m}),gsLen=(x,z)=>GS.some(g=>{const r=gsProj(g,x,z);return r&&Math.abs(r.s)<g.D+12&&Math.abs(r.l)<g.W/2+10}),gsTun=(x,z)=>GS.some(g=>{if(g.kind!='tun')return false;const r=gsProj(g,x,z);return r&&Math.abs(r.s)<g.D+4&&Math.abs(r.l)<g.W/2+8});
/* yan divarlar və məhəccərlər: maşını zolağın içində (və ya çölündə) saxlayır */
const gsWalls=(b,hit)=>{for(const g of GS){const r=gsProj(g,b.x,b.z);if(!r||Math.abs(r.s)>g.D||Math.abs(r.l)>g.dw+8)continue;const q=r.q,s0=r.s,l0=r.l,y=b.y||0,h=gsHs(g,s0),up=g.kind=='up',ah=Math.abs(h),/* güclü zərbə mərkəzi məhəccərin üstünə çıxarıbsa, yanındakı körpüdə deyilsə, geri qaytarılır */on=Math.abs(y-h)<1.6&&(Math.abs(l0)<=g.dw||up&&h>1.5&&y>1.5&&Math.abs(l0)<g.dw+1.4&&!GS.some(o=>{if(o===g)return false;const p=gsProj(o,b.x,b.z);return p&&Math.abs(p.s)<o.D&&Math.abs(p.l)<=o.dw})),C=corners(b);
  for(const p of C){const dx=p[0]-b.x,dz=p[1]-b.z,l=l0+dx*q.rx+dz*q.rz,s=s0+dx*q.fx+dz*q.fz,al=Math.abs(l),sl=Math.sign(l)||1,ss=Math.sign(s)||1;
   if(on){if(ah<.3)continue;const e=al-(g.dw-.34);if(e>0)hit({nx:-q.rx*sl,nz:-q.rz*sl,d:Math.min(e,.8),cx:p[0],cz:p[1]})}
   else if(up){const hs=gsHs(g,s);if(hs<.3||hs>=GSU||al>g.dw+.08)continue;if(Math.abs(l0)>g.dw){const e=g.dw+.08-al,sg=Math.sign(l0);if(e<2.6)hit({nx:q.rx*sg,nz:q.rz*sg,d:Math.min(e,.8),cx:p[0],cz:p[1]})}else hit({nx:-q.fx*ss,nz:-q.fz*ss,d:.4,cx:p[0],cz:p[1]})}
   else{if(Math.abs(l0)<=g.dw){const e=Math.abs(s)-(g.T-.35);if(e>0&&e<3)hit({nx:-q.fx*ss,nz:-q.fz*ss,d:Math.min(e,.8),cx:p[0],cz:p[1]})}else if(Math.abs(s)>g.T-.3&&gsHs(g,s)<-.3&&al<g.dw+.42){const e=g.dw+.42-al,sg=Math.sign(l0);if(e<2.8)hit({nx:q.rx*sg,nz:q.rz*sg,d:Math.min(e,.8),cx:p[0],cz:p[1]})}}}}};
const yOf=o=>o.y!==undefined?o.y:o.c&&o.c.ey||0,dY=(a,b)=>Math.abs(yOf(a)-yOf(b))>2.4;


/* toqquşma */
const colH=new Map(),CC=50,addCol=o=>{const r=o.r||hyp(o.hw,o.hd);for(let i=Math.floor((o.x-r)/CC);i<=Math.floor((o.x+r)/CC);i++)for(let j=Math.floor((o.z-r)/CC);j<=Math.floor((o.z+r)/CC);j++){const k=i*4096+j;if(!colH.has(k))colH.set(k,[]);colH.get(k).push(o)}};
const cBox=(x,z,w,d,r=0)=>addCol({x,z,hw:w/2,hd:d/2,b:{x,z,h:r,hw:w/2,hl:d/2}}),cCir=(x,z,r)=>addCol({x,z,r});

/* ---------- BİNALAR ---------- */
/* telefonda bloklar böyükdür: daha az çəkiliş çağırışı (telefon prosessoru çağırış sayında ilişirdi) */
const inst=new Map(),CTO=matchMedia('(pointer:coarse)').matches,CH=CTO?560:420,CHS=CTO?320:150,AG=window.AGAC({T,scene,sway,FS,touch:CTO}),/* ağaclar trees.js-də çəkilir; küçədə dar çətirli, parkda iri və zeytun qarışıq */agK=(t,x,z)=>{if(t!='tree'&&t!='pine')return t;const h=Math.abs(Math.sin(x*12.9898+z*78.233)*43758.5453)%1,n=near(x,z,1);/* şamların üçdə biri qalır, qalanı yarpağını tökən ağacdır (payızda yaşıl az olsun) */if(t=='pine')return h<.33?'pine':n&&n.e<6?'street':h<.6?'street':'acacia';return n&&n.e<6?(h<.76?'street':'olive'):h<.34?'street':h<.72?'acacia':'olive'},put=(type,x,y,z,r,sx,sy,sz,col)=>{if(type=='tree'||type=='pine'||type=='palm'||type=='bush')return AG.add(agK(type,x,z),x,y,z,r,sx,sy,sz,col);const ch=TY[type].mat?CH:CHS,k=type+'|'+Math.floor(x/ch)+'|'+Math.floor(z/ch);if(!inst.has(k))inst.set(k,[]);const e=[x,y,z,r,sx,sy,sz,col];inst.get(k).push(e);return e};
/* MAĞAZALAR: vitrinlər Blender-də çəkilmiş real 3D səhnələrdir (magaza/, mənbə CREDITS.md-də). day/night: 4 x 6 xana (20 mağaza + 4 adi mənzil divarı), sign: 60 fərqli lövhə (3 x 20).
   aSh = (divar boyu mağaza koordinatı, növ*4096 + ilk mağaza*64 + mağaza sayı); növ 1 = mağazalar, 2 = adi birinci mərtəbə. Lövhə k-nın vitrini k%20-dir */
const shU={tS:{value:null},tN:{value:null},tL:{value:null}},SHW=6.4,SHH=4.1,shPack=(ty,k,n)=>(ty*64+k)*64+Math.min(63,n);
{const ph=c=>{const t=new T.DataTexture(new Uint8Array(c),1,1);t.needsUpdate=true;return t},g=ph([150,138,116,255]);shU.tS.value=g;shU.tN.value=ph([0,0,0,255]);shU.tL.value=ph([60,62,66,255]);
 for(const [k,f] of[['tS','day'],['tN','night'],['tL','sign']])new T.TextureLoader().load('magaza/'+f+'.webp',t=>{t.encoding=T.sRGBEncoding;t.anisotropy=k=='tN'?2:CTO?4:8;shU[k].value=t},undefined,()=>console.warn('magaza',f))}
/* L uzunluqlu divara neçə mağaza düşür və kənarda nə qədər boş divar qalır: [say, sol koordinat, sağ koordinat] */
const shFit=L=>{const n=Math.floor(L/5.7);if(!n)return[0,-L/SHW,-.001];const w=Math.min(L/n,6.9),m=(L-n*w)/2/w;return[n,-m,n+m]};
const bShade=(m,shop,wall='#cdbb93')=>{const uW={value:new T.Color(wall).convertSRGBToLinear()}/* yuxarı mərtəbələrin orta rənginə yaxın */;{const c=uW.value,l=c.r*.3+c.g*.55+c.b*.15;c.lerp(new T.Color(l,l,l),.3)}m.onBeforeCompile=s=>{Object.assign(s.uniforms,shU,{uG:glow,uW});s.vertexShader='varying float vH;varying float vN;attribute vec2 aSh;varying vec4 vSh;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vH=position.y*instanceMatrix[1].y;vN=abs(normal.y);{float ty=floor(aSh.y/4096.),q=aSh.y-ty*4096.,k=floor(q/64.);vSh=vec4(aSh.x,q-k*64.,mod(k+floor(fract(sin(dot(floor(instanceMatrix[3].xz+.5),vec2(12.9898,78.233)))*43758.5453)*60.),60.),ty);}`);s.fragmentShader='varying float vH;varying float vN;varying vec4 vSh;uniform sampler2D tS,tN,tL;uniform float uG;uniform vec3 uW;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  float shp=${shop?'step(vH,4.1)*step(vN,.5)*step(.5,vSh.w)':'0.'};vec3 sE=vec3(0.);${shop?`
  vec2 sX=vec2(dFdx(vSh.x),dFdx(vH)/4.1),sY=vec2(dFdy(vSh.x),dFdy(vH)/4.1);
  if(shp>.5){float n=floor(vSh.y+.5),k0=floor(vSh.z+.5),b=floor(vSh.x),f=vSh.x-b,hz=clamp(vH/4.1,.002,.998),k=mod(k0+b*23.,60.),ps=mod(k0+b,7.);bool in_=vSh.x>=0.&&vSh.x<n,sh=in_&&vSh.w<1.5&&(ps!=3.||n<3.);
    float cl=20.;if(!in_)f=.012+.09*abs(fract(vSh.x*4.)*2.-1.);else if(sh)cl=mod(k,20.);else if(vSh.w<1.5)cl=21.;else cl=ps==3.?21.:ps==5.?22.:ps==1.&&mod(k0,3.)==0.?23.:20.;
    f=clamp(f,.002,.998);vec2 cs=vec2(.25,328./2048.),uv=vec2(mod(cl,4.)+f,0.)*cs.x;uv.y=1.-(floor(cl/4.)+1.-hz)*cs.y;
    vec4 c=textureGrad(tS,uv,sX*cs,sY*cs);vec3 e=textureGrad(tN,uv,sX*cs,sY*cs).rgb;
    /* gecə: bəzi mağazalar bağlıdır, vitrini qaranlıqdır; mənzil pəncərələrinin bir hissəsi işıqlıdır */float on=fract(sin(k*7.13+k0*3.7+b*1.9)*437.5);e*=sh?(on<.24?.12:1.35):cl==20.?(on<.5?.08:.8):1.;
    vec3 col=mix(c.rgb,dot(c.rgb,vec3(.8))*uW,smoothstep(.75,.3,c.a));
    vec2 g=vec2((f-.0547)/.8906,(vH-3.2)/.62);if(sh&&g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){vec2 ss=vec2(1./3.,.05),d=vec2(1./.8906,4.1/.62)*ss;vec2 su=vec2((mod(k,3.)+clamp(g.x,.004,.996))*ss.x,1.-(floor(k/3.)+1.-clamp(g.y,.03,.97))*ss.y);col=textureGrad(tL,su,sX*d,sY*d).rgb;e=col*(on<.1?.12:.9);}
    diffuseColor.rgb=col;sE=e;}`:''}diffuseColor.rgb*=mix(${shop?'mix(.6,1.,shp)':'.6'},1.,smoothstep(-2.,15.,vH));`).replace('#include <normal_fragment_maps>','vec3 nSh=normal;\n#include <normal_fragment_maps>\nnormal=mix(normal,nSh,shp);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance=mix(totalEmissiveRadiance,sE*uG,shp);')};m.customProgramCacheKey=()=>'b'+shop;return m};
const facade=(wall,fn,lit,shop,std)=>{const c=cv(512,512,g=>{g.fillStyle=wall;g.fillRect(0,0,512,512);for(let i=0;i<1600;i++){g.fillStyle=Math.random()<.5?'#ffffff10':'#00000010';g.fillRect(Math.random()*512,Math.random()*512,MR(2,14),2)}for(let i=0;i<8;i++)for(let j=0;j<8;j++)fn(g,i*64,j*64,i,j)});
  const e=cv(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(Math.random()<(lit.call?lit(i,j):lit)){const q=g.createLinearGradient(0,j*32+7,0,j*32+26);q.addColorStop(0,['#ffd98c','#ffe9bd','#ffbf66','#e4ecff'][Math.random()*4|0]);q.addColorStop(1,'#6b4418');g.fillStyle=q;g.fillRect(i*32+9,j*32+7,14,19)}});
  const mp=tex(c),p={map:mp,bumpMap:mp,bumpScale:.12,emissive:0xffffff,emissiveMap:tex(e),vertexColors:true};return bShade(std?new T.MeshStandardMaterial({...p,roughness:.16,metalness:.55,envMapIntensity:1.1}):new T.MeshLambertMaterial(p),shop?1:0,wall)};
const wStone=(g,x,y,i,j)=>{g.fillStyle='#0000001e';g.fillRect(x,y+58,64,6);g.fillStyle='#fff3d855';g.fillRect(x,y+56,64,3);g.fillStyle='#00000022';g.fillRect(x+15,y+12,36,44);g.fillStyle='#f3e4c4';g.beginPath();g.arc(x+32,y+24,18,Math.PI,0);g.rect(x+14,y+24,36,30);g.fill();g.fillStyle='#33424e';g.beginPath();g.arc(x+32,y+25,13,Math.PI,0);g.rect(x+19,y+25,26,27);g.fill();g.fillStyle='#8fb0c455';g.beginPath();g.moveTo(x+19,y+46);g.lineTo(x+40,y+14);g.lineTo(x+45,y+20);g.lineTo(x+24,y+52);g.fill();g.fillStyle='#e8dcc2';g.fillRect(x+30.5,y+13,3,39);g.fillRect(x+19,y+29,26,2.5);g.fillStyle='#d8c39a';g.fillRect(x+11,y+52,42,5);if(j%3==1){g.fillStyle='#4a3d33';g.fillRect(x+9,y+42,46,2);for(let k=0;k<10;k++)g.fillRect(x+10+k*4.8,y+42,1.4,12)}},
 wPanel=(g,x,y,i,j)=>{g.fillStyle='#00000026';g.fillRect(x,y,64,2.5);g.fillRect(x,y,2.5,64);g.fillStyle='#f1ece2';g.fillRect(x+14,y+13,36,36);g.fillStyle='#3b4a56';g.fillRect(x+17,y+16,30,30);g.fillStyle='#9dbccd4d';g.beginPath();g.moveTo(x+17,y+44);g.lineTo(x+38,y+16);g.lineTo(x+46,y+16);g.lineTo(x+22,y+46);g.fill();g.fillStyle='#f1ece2';g.fillRect(x+30,y+16,3,30);if(i%3==1){g.fillStyle='#b9ab96';g.fillRect(x+5,y+38,54,18);g.fillStyle='#00000030';g.fillRect(x+5,y+56,54,4);g.fillStyle='#ffffff2e';g.fillRect(x+5,y+38,54,3)}else if((i*7+j*3)%5==0){g.fillStyle='#e6e6e2';g.fillRect(x+50,y+42,11,8);g.fillStyle='#0003';g.fillRect(x+50,y+50,11,2)}},
 wGlass=(g,x,y,i,j)=>{g.fillStyle=['#4d7c90','#5b8da2','#456f83','#6799ab'][(i*3+j*5)%4];g.fillRect(x+2,y+4,60,58);g.fillStyle='#ffffff14';g.fillRect(x+2,y+4,60,14)};
const MAT={stone:facade('#dcc59a',wStone,.42,1),panel:facade('#d2c6b3',wPanel,.46,1),glass:facade('#aebcc2',wGlass,.35,0,1)};
/* BAKI FASADLARI: real binalar (OSM) üçün 5 tip. Hər xana 64 px = 3.2 m (bir mərtəbə). Pəncərələr gecə işığı üçün xananın ortasındadır */
const wNeft=(g,x,y,i,j)=>{/* XIX-XX əsr neft bumu: sarı əhəng daşı, pilyastrlar, frontonlu/tağlı pəncərələr, dəmir eyvanlar */
  g.fillStyle='#00000012';for(let k=0;k<4;k++)g.fillRect(x+8,y+k*16+14,56,1.2);g.fillStyle='#fff3d84a';g.fillRect(x,y,8,64);g.fillStyle='#0000001c';g.fillRect(x+8,y,1.6,64);
  g.fillStyle='#fff2d670';g.fillRect(x,y+55,64,3.4);g.fillStyle='#0000002a';g.fillRect(x,y+58.4,64,2.6);
  g.fillStyle='#efe0c0';g.fillRect(x+18,y+13,30,40);g.fillStyle='#0000001f';g.fillRect(x+48,y+13,2,40);
  if((i+j)%3==0){g.fillStyle='#f6e8cb';g.beginPath();g.moveTo(x+15,y+13);g.lineTo(x+33,y+4);g.lineTo(x+51,y+13);g.fill();g.fillStyle='#00000024';g.fillRect(x+15,y+13,36,1.6)}
  else if((i+j)%3==1){g.fillStyle='#f6e8cb';g.beginPath();g.arc(x+33,y+15,16,Math.PI,0);g.fill()}else{g.fillStyle='#f6e8cb';g.fillRect(x+15,y+8,36,5);g.fillStyle='#d9c39a';g.fillRect(x+30,y+7,6,8)}
  g.fillStyle='#2c3a44';g.fillRect(x+22,y+17,22,34);g.fillStyle='#9bb7c84a';g.beginPath();g.moveTo(x+22,y+44);g.lineTo(x+38,y+17);g.lineTo(x+44,y+17);g.lineTo(x+26,y+51);g.fill();
  g.fillStyle='#eadcc0';g.fillRect(x+32,y+17,2,34);g.fillRect(x+22,y+28,22,2);g.fillStyle='#d6c096';g.fillRect(x+16,y+51,34,4);
  if(j%2==1&&i%4!=0){g.fillStyle='#3a3029';g.fillRect(x+12,y+42,42,2);g.fillRect(x+12,y+53,42,2);for(let k=0;k<9;k++){g.fillRect(x+13+k*4.8,y+43,1.3,10)}g.strokeStyle='#3a3029';g.lineWidth=1;for(let k=0;k<4;k++){g.beginPath();g.arc(x+17+k*10,y+48,3,0,6.3);g.stroke()}}};
const wStalin=(g,x,y,i,j)=>{/* 1940-50-ci illər: krem daş, düz sıra, profilli çərçivə, balyasinli eyvanlar */
  g.fillStyle='#00000014';g.fillRect(x,y+60,64,2);g.fillStyle='#ffffff2c';g.fillRect(x,y+58,64,2);
  g.fillStyle='#f4e8cf';g.fillRect(x+16,y+9,32,46);g.fillStyle='#0000001c';g.fillRect(x+16,y+9,32,2);g.fillStyle='#f9f0dc';g.fillRect(x+13,y+6,38,4);
  g.fillStyle='#34414b';g.fillRect(x+20,y+13,24,38);g.fillStyle='#a6c0cf44';g.fillRect(x+20,y+13,10,38);g.fillStyle='#f0e6d0';g.fillRect(x+31,y+13,2,38);g.fillRect(x+20,y+24,24,2);
  if(i%4==1||i%4==2){if(j%2==0){g.fillStyle='#efe3c8';g.fillRect(x+6,y+40,52,4);g.fillRect(x+6,y+53,52,3);for(let k=0;k<9;k++){g.fillStyle='#f7eedb';g.fillRect(x+8+k*5.6,y+44,3,9);g.fillStyle='#00000018';g.fillRect(x+10.4+k*5.6,y+44,.8,9)}g.fillStyle='#0000002a';g.fillRect(x+6,y+56,52,3)}}};
const wSov=(g,x,y,i,j)=>{/* sovet panel/kərpic binaları: Bakıya xas qapadılmış eyvanlar, kondisionerlər, peyk antenaları */
  g.fillStyle='#00000024';g.fillRect(x,y,64,2);g.fillRect(x,y,2,64);const r=Math.random();
  if(r<.42){const fc=['#f2f2ee','#c9ccd0','#8a6a4c','#e8e6df','#9aa3ab'][Math.random()*5|0],gl=Math.random()<.25?'#5f8fb0':'#33424c';
    g.fillStyle='#00000030';g.fillRect(x+4,y+56,56,4);g.fillStyle=fc;g.fillRect(x+4,y+12,56,44);g.fillStyle=gl;const n=3+(Math.random()*2|0),w=(52-(n-1)*2)/n;for(let k=0;k<n;k++)g.fillRect(x+6+k*(w+2),y+15,w,22);
    g.fillStyle=Math.random()<.5?'#b9ae9c':fc;g.fillRect(x+4,y+39,56,17);g.fillStyle='#ffffff22';g.fillRect(x+4,y+12,56,2);if(Math.random()<.4){g.fillStyle='#7f8a92';g.fillRect(x+4,y+8,56,4)}}
  else if(r<.6){g.fillStyle='#d9d2c4';g.fillRect(x+6,y+40,52,16);g.fillStyle='#00000030';g.fillRect(x+6,y+56,52,3);g.fillStyle='#34414b';g.fillRect(x+18,y+10,28,29);if(Math.random()<.5){g.strokeStyle='#ffffffaa';g.lineWidth=1;g.beginPath();g.moveTo(x+8,y+36);g.lineTo(x+56,y+36);g.stroke();for(let k=0;k<4;k++){g.fillStyle=['#c0392b','#2e86c1','#f4f4f4','#f1c40f'][k];g.fillRect(x+12+k*11,y+36,6,7)}}}
  else{g.fillStyle='#ece6da';g.fillRect(x+17,y+13,30,36);g.fillStyle='#34414b';g.fillRect(x+20,y+16,24,30);g.fillStyle='#9dbccd40';g.fillRect(x+20,y+16,9,30);g.fillStyle='#ece6da';g.fillRect(x+31,y+16,2,30)}
  if(Math.random()<.22){g.fillStyle='#ecebe6';g.fillRect(x+44,y+44,16,10);g.fillStyle='#0004';g.fillRect(x+46,y+47,12,1);g.fillRect(x+46,y+50,12,1)}
  if(Math.random()<.08){g.fillStyle='#e9e9e9';g.beginPath();g.arc(x+12,y+12,6,0,6.3);g.fill();g.fillStyle='#0003';g.fillRect(x+11,y+12,2,6)}};
const wModern=(g,x,y,i,j)=>{/* 2000-2020-ci illərin yaşayış qüllələri: bej keramika, böyük pəncərələr, şüşə məhəccərlər */
  g.fillStyle='#0000000d';for(let k=0;k<4;k++)g.fillRect(x,y+k*16,64,.8);for(let k=0;k<4;k++)g.fillRect(x+k*16,y,.8,64);
  if(i%4==0){g.fillStyle='#a8825a';g.fillRect(x,y,64,64);g.fillStyle='#0000001a';g.fillRect(x+31,y,2,64)}
  g.fillStyle='#24384a';g.fillRect(x+10,y+8,44,44);g.fillStyle='#8fb4cc55';g.beginPath();g.moveTo(x+10,y+40);g.lineTo(x+34,y+8);g.lineTo(x+46,y+8);g.lineTo(x+16,y+52);g.fill();g.fillStyle='#d9d6cf';g.fillRect(x+31,y+8,2,44);
  if(i%4==2||i%4==3){g.fillStyle='#9fd0d655';g.fillRect(x+6,y+38,52,16);g.fillStyle='#e8e8e8';g.fillRect(x+6,y+37,52,2);g.fillStyle='#0003';g.fillRect(x+6,y+54,52,3)}
  if((i*5+j*3)%7==0){g.fillStyle='#f0f0ee';g.fillRect(x+46,y+52,14,9)}};
const wIcheri=(g,x,y,i,j)=>{/* İçərişəhər: qum daşı hörgü, kiçik dərin pəncərələr, taxta eyvanlar */
  for(let r=0;r<6;r++){const o=(r%2)*9;g.fillStyle='#00000016';g.fillRect(x,y+r*11,64,1);for(let k=0;k<4;k++)g.fillRect(x+o+k*18,y+r*11,1,11)}
  g.fillStyle='#00000030';g.fillRect(x+22,y+16,22,32);g.fillStyle='#2a221c';g.fillRect(x+24,y+18,18,28);g.fillStyle='#4a3a2c';g.fillRect(x+32,y+18,2,28);g.fillStyle='#c9ad7c';g.beginPath();g.arc(x+33,y+18,11,Math.PI,0);g.fill();g.fillStyle='#2a221c';g.beginPath();g.arc(x+33,y+19,9,Math.PI,0);g.fill();
  if((i*3+j)%5==0){g.fillStyle='#6b4a2e';g.fillRect(x+8,y+30,48,24);g.strokeStyle='#3d2a1a';g.lineWidth=1.5;for(let k=0;k<6;k++){g.beginPath();g.moveTo(x+8+k*8,y+30);g.lineTo(x+16+k*8,y+54);g.moveTo(x+16+k*8,y+30);g.lineTo(x+8+k*8,y+54);g.stroke()}g.fillStyle='#00000040';g.fillRect(x+8,y+54,48,3)}};
Object.assign(MAT,{neft:facade('#d9c08e',wNeft,.45,1),stalin:facade('#e2d2ad',wStalin,.48,1),sov:facade('#cfc7b8',wSov,.5,1),modern:facade('#e4d6bd',wModern,.42,1),icheri:facade('#cdb383',wIcheri,.3,0)});
/* qəsəbə evləri (Zabrat): suvaqlı 1-3 mərtəbə, plastik pəncərə, dəmir barmaqlıq, qapı; ən üst sıra (j=0) həyət hasarı üçün daş hörgüdür */
const kdWin=(i,j)=>j>0&&(i*5+j*3)%4!=1&&!(j==7&&i%4==2),wKend=(g,x,y,i,j)=>{
  if(!j){for(let r=0;r<7;r++){const o=(r%2)*8;for(let k=-1;k<4;k++){g.fillStyle=['#c9b48a','#d2be95','#bfa97e','#d8c7a2'][Math.random()*4|0];g.fillRect(Math.max(x,x+o+k*16),y+r*9.2,15.2,8.4)}}g.fillStyle='#9c8a66';g.fillRect(x,y+63,64,1);return}
  g.fillStyle='#0000000e';g.fillRect(x,y+62,64,2);if(j==7){g.fillStyle='#8d847455';g.fillRect(x,y+53,64,11)}
  if(j==7&&i%4==2){g.fillStyle='#f4f1ea';g.fillRect(x+18,y+16,28,46);g.fillStyle=['#5d3b26','#3f4a45'][i>>2&1];g.fillRect(x+21,y+19,22,43);g.fillStyle='#00000030';g.fillRect(x+31.5,y+19,1,43);g.fillRect(x+24,y+24,6,14);g.fillRect(x+34,y+24,6,14);return}
  if(!kdWin(i,j)){if((i+j)%3==0){g.fillStyle='#e9e9e6';g.fillRect(x+22,y+20,17,11);g.fillStyle='#0003';g.fillRect(x+24,y+23,11,6);g.fillRect(x+22,y+31,17,2)}return}
  g.fillStyle='#fbf9f4';g.fillRect(x+14,y+14,36,30);g.fillStyle='#0000002a';g.fillRect(x+13,y+44,38,3);g.fillStyle='#33424c';g.fillRect(x+17,y+17,30,24);g.fillStyle='#9dbccd48';g.beginPath();g.moveTo(x+17,y+38);g.lineTo(x+34,y+17);g.lineTo(x+43,y+17);g.lineTo(x+23,y+41);g.fill();g.fillStyle='#fbf9f4';g.fillRect(x+30.5,y+17,3,24);
  if(j==7&&i%2){g.strokeStyle='#f2f2f2';g.lineWidth=1;for(let k=0;k<6;k++){g.beginPath();g.moveTo(x+19+k*5.2,y+16);g.lineTo(x+19+k*5.2,y+42);g.stroke()}g.beginPath();g.moveTo(x+16,y+24);g.lineTo(x+48,y+24);g.moveTo(x+16,y+34);g.lineTo(x+48,y+34);g.stroke()}};
MAT.kend=facade('#ece7dc',wKend,(i,j)=>kdWin(i,j)?.4:0,0);const KDC=[[.11,.35,.9],[.1,.12,.97],[.12,.45,.86],[.09,.28,.82],[.58,.12,.88],[.13,.5,.8],[.02,.18,.85],[.28,.12,.86]],KDR=[0x74392f,0x6d4a3d,0x4f6656,0x858a8f,0x9b8f80,0x5a6a7c,0x7a4a40,0x6b6e70];

const TY={};
/* uzaq məsafə üçün sadə forma (LOD): yalnız əsas qutu (ilk 30 təpə), pəncərə teksturası qalır */
const mkT=(k,mat,w,h,d,f)=>{const g=new G;f(g,w,h,d);const geo=g.geo();let lod=null;const P=geo.attributes.position;if(mat=='stone'||mat=='panel'){/* birinci mərtəbə: qabaq və arxa divar mağaza, yanlar adi divar; 'low' (köhnə evlər) tam adi */const N=geo.attributes.normal,U=geo.attributes.uv,A=new Float32Array(P.count*2);for(let i=0;i<P.count;i+=6){const nx=N.getX(i),nz=N.getZ(i);let y0=1e9,y1=-1e9,a=1e9,b=-1e9,t=0;for(let j=i;j<i+6;j++){const y=P.getY(j),r=P.getX(j)*nz-P.getZ(j)*nx;y0=Math.min(y0,y);y1=Math.max(y1,y);a=Math.min(a,r);b=Math.max(b,r);t+=U.getX(j)+U.getY(j)}if(Math.abs(N.getY(i))>.5||y0>.01||y1<4||!t)continue;const F=shFit(b-a),q=shPack(k!='low'&&Math.abs(nz)>.5?1:2,(i*7)%60,F[0]);for(let j=i;j<i+6;j++){const r=P.getX(j)*nz-P.getZ(j)*nx;A[j*2]=F[1]+(r-a)/(b-a)*(F[2]-F[1]);A[j*2+1]=q}}geo.setAttribute('aSh',new T.BufferAttribute(A,2))}if(P.count>300){let y0=1e9,y1=-1e9;for(let i=0;i<30;i++){y0=Math.min(y0,P.getY(i));y1=Math.max(y1,P.getY(i))}if(y0<.3&&y1>h*.7){lod=new T.BufferGeometry();for(const a in geo.attributes){const A=geo.attributes[a];lod.setAttribute(a,new T.Float32BufferAttribute(A.array.slice(0,30*A.itemSize),A.itemSize))}}}TY[k]={geo,mat,w,h,d,lod}};
const roofStuff=(g,h,w,d)=>{g.box(w*.2,h,0,4,2.6,4,0x9a8f80);g.box(-w*.22,h,d*.1,2,1.5,2,0xb5b0a6)};
const oldB=(g,w,h,d,top)=>{g.box(0,0,0,w+.5,4.2,d+.5,0xd9c7a4,{t:25.6});for(const s of[-1,1]){for(let x=-w/2+1.5;x<=w/2-1.4;x+=w/6)g.box(x,4.2,s*(d/2+.12),.7,h-4.6,.24,0xfff3dc);for(const y of[8.2,12.4])for(let x=-w/2+3;x<w/2-2;x+=w/3)g.box(x,y,s*(d/2+.55),w/4.2,.22,1.1,0xe9dcc2).box(x,y+.22,s*(d/2+1.05),w/4.2,.9,.08,0x3c332b)}};
mkT('st1','stone',24,16,16,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6,top:0xb0745a});oldB(g,w,h,d);g.box(0,h,0,w+1.4,1.1,d+1.4,0xfff3dc,{top:0xb0745a});for(let x=-w/2+1;x<w/2;x+=1.2)for(const s of[-1,1])g.box(x,h+1.1,s*(d/2+.4),.35,.9,.35,0xfff3dc);g.box(0,h+1.1,0,w*.5,2.4,d*.5,0xb0745a,{w2:w*.2,d2:d*.5})});
mkT('st2','stone',32,22.4,17,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6,top:0xa39a8c});oldB(g,w,h,d);g.box(0,h,0,w+1.6,1.2,d+1.6,0xfff3dc,{top:0xa39a8c});for(const s of[-1,1]){g.box(s*w*.36,h,0,6,5,8,0xffffff);g.box(s*w*.36,h+5,0,7,3,9,0xb0745a,{w2:.2,d2:.2})}});
mkT('wc','stone',30,19.2,18,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6});g.box(0,h,0,w+1,.9,d+1,0xffffff);g.box(0,h+.9,0,w,5,d,0x61707c,{w2:w-5,d2:d-5})});
mkT('p9','panel',44,28.8,13,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6,top:0x9c9488});roofStuff(g,h,w,d);for(let x=-w/2+4;x<w/2;x+=7.3)for(let y=3.2;y<h-2;y+=3.2){g.box(x,y,d/2+.6,3.4,1.1,1.2,[0xc9bfae,0xb9b2a4,0xd8d0c0][(x*3+y|0)%3&3]||0xc9bfae);g.box(x,y+1.1,d/2+1.18,3.4,.08,.05,0x2a2622)}g.box(0,0,0,w+.3,1,d+.3,0x8e8678)});
mkT('p16','panel',20,51.2,20,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6,top:0x9c9488});for(const s of[-1,1])for(let y=3.2;y<h-2;y+=3.2)g.box(s*3.5,y,d/2+.55,4.2,1.05,1.1,0xc7bdac);g.box(0,h,0,w*.6,4,d*.6,0xffffff)});
mkT('new','panel',26,64,22,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6});for(const s of[-1,1])g.box(s*w*.5,0,0,3,h+3,d*.5,0xd9b98c);g.box(0,h,0,w*.7,5,d*.7,0xf0e2c8)});
mkT('gl','glass',22,76,22,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xffffff,{t:25.6});for(const s of[-1,1])for(let x=-w/2;x<=w/2+.01;x+=w/6){g.box(x,0,s*(d/2+.15),.35,h,.3,0x9aa6ad);g.box(s*(w/2+.15),0,x,.3,h,.35,0x9aa6ad)}g.box(0,0,0,w+1.2,5,d+1.2,0x3f4a52);g.box(0,h,0,w*.75,7,d*.75,0xffffff,{t:25.6})});
mkT('low','stone',11,6.4,10,(g,w,h,d)=>{g.box(0,0,0,w,h,d,0xf3dcae,{t:25.6,top:0xc9b28a});g.box(0,h,0,w+.5,.6,d+.5,0xe2c690,{top:0xbfa67c})});
const plainMat=glowMat(.0);
{const l=new G;l.cyl(0,0,0,.2,.5,0x2c2a31,{n:8,r2:.14});l.cyl(0,.5,0,.1,7.4,0x35323b,{n:8,r2:.065});l.box(0,7.85,1.05,.09,.09,2.2,0x35323b);l.box(0,7.74,2.1,.3,.14,.8,0x2c2a31);l.box(0,7.71,2.1,.22,.04,.66,0xfff1c4);TY.lamp={geo:l.geo(),m:glowMat(.8)};
 const k=new G;k.box(0,0,0,.44,.05,.44,0x1a1a1c);k.cyl(0,.05,0,.17,.24,0xff5a1f,{n:12,r2:.12});k.cyl(0,.29,0,.12,.14,0xf6f6f6,{n:12,r2:.09});k.cyl(0,.43,0,.09,.27,0xff5a1f,{n:12,r2:.03});TY.cone={geo:k.geo(),m:plainMat};
 const e=new G;for(const z of[-.62,.62]){e.box(0,0,z,.5,.42,.07,0x2c2a31)}for(let i=0;i<4;i++)e.box(-.2+i*.14,.42,0,.11,.05,1.7,0x9a6a3c);for(let i=0;i<3;i++)e.box(-.3-i*.03,.56+i*.14,0,.05,.11,1.7,0x9a6a3c);TY.bench={geo:e.geo(),m:plainMat};
 const n=new G;n.cyl(0,0,0,.24,.8,0x3c6b4a,{n:10,r2:.28});n.cyl(0,.8,0,.3,.1,0x2c4f37,{n:10,r2:.22});TY.bin={geo:n.geo(),m:plainMat};
 const w=new G;for(let i=0;i<4;i++)w.box(-.75+i*.5,.12,0,.5,.62,.34,i%2?0xf4f4f4:0xd2232a,{d2:.16});for(const x of[-.7,.7])w.box(x,0,0,.3,.14,.6,0x8d1a1f);TY.bar={geo:w.geo(),m:plainMat};
 const sh=new G;for(const x of[-1.8,1.8])sh.box(x,0,-.55,.08,2.5,.08,0x3a3f45);sh.box(0,2.5,0,4.1,.12,1.6,0x2b6cb0);sh.box(0,.25,-.6,3.6,2.1,.04,0x9fc3d4);sh.box(0,.45,-.3,3,.08,.45,0x6b7177);sh.box(1.85,.3,-.2,.06,1.8,1.1,0x1f5c99);sh.box(1.88,1.4,-.2,.02,.5,.9,0xffd21f);TY.shelter={geo:sh.geo(),m:plainMat}}

const cones=[],raceHide=[];
const prop=(t,x,z,r,o)=>{const e=put(t,x,0,z,r,1,1,1,null);addCol({x,z,r:o.r,m:o.m,brk:o.brk,pole:o.pole,kind:o.kind,gr:.02,e});return e};
/* metro girişinin yola baxan önü açıq qalır: ağac, kol və fənər adı örtmür */const MTP=PLACES.filter(p=>p.k=='mt'&&!p.nomt),mtFront=(x,z,m)=>MTP.some(p=>{const dx=x-p.x,dz=z-p.z;if(Math.abs(dx)>24||Math.abs(dz)>24)return false;const d=-(dx*p.mrx+dz*p.mrz);return d>0&&d<18&&Math.abs(dx*p.mrz-dz*p.mrx)<(p.pyr?p.pyr[0]/2:3.6)+m}),lampAt=(x,z,h,k=1,sm=0)=>{if(inJ(x,z)||gsTun(x,z)||mtFront(x,z,.6)||svcIn(x,z))return null;if(sm)lampS[lampP.length/3]=1;const e=prop('lamp',x,z,h,{r:.17,m:.3,brk:6.5,pole:1,kind:'metal'});e[5]=k;e.lamp=lampP.length/3;e.ly=7.6*k;lampP.push(x+Math.sin(h)*2.1,7.6*k,z+Math.cos(h)*2.1);lampH.push(h);if(trackD(x,z)<17)raceHide.push(e)};
const view=(x,z,q)=>{const s=P(.3634,.83737),f=PL('flame'),dx=f.x-s.x,dz=f.z-s.z,l=hyp(dx,dz),a=((x-s.x)*dx+(z-s.z)*dz)/l,b=Math.abs((x-s.x)*dz-(z-s.z)*dx)/l;return q?a>10&&a<235&&b<24+a*.2:a>20&&a<l&&b<30+a*.36};
const C0=P(.3716,.8378),old=PL('old'),placed=new Map();
const VIL=[['smq',900,1],['nvx',420],['mst',520],['blg',380],['mrd',520],['zig',420],['tur',320],['apt',0],[.385,1.08,380],[.488,1.21,320],[.51,.87,300],[.49,.81,320],[.455,.955,340],['sab',380],[.4517,.9442,620],['blx',380],['ram',320],['bkx',520],['qrc',420],['ahm',420],['sur',360],['hov',380],['buz',380],['nrd',360],['pir',360],['kur',320],['bin',420],['qal',380],['sag',320],['mas',420],['xrd',520,1],['bnq',420],['lok',420],['pra',400]].map(v=>typeof v[0]=='string'?{...PL(v[0]),r:v[1],c:v[2]}:{...P(v[0],v[1]),r:v[2]});
const vil=(x,z)=>VIL.find(v=>hyp(v.x-x,v.z-z)<v.r);
const free=(x,z,w,d,r,gap)=>{if(view(x,z,1))return false;for(const q of RBS)if(hyp(q.x-x,q.z-z)<q.R+12+Math.max(w,d)*.6)return false;if(trackD(x,z)<Math.max(w,d)*.55+5)return false;const c=Math.cos(r),s=Math.sin(r);for(const a of[-.5,0,.5])for(const b of[-.5,0,.5]){const px=x+a*w*c+b*d*s,pz=z-a*w*s+b*d*c,n=near(px,pz,1);if(n&&n.e<gap||trackD(px,pz)<5.5||inBN(px,pz,5))return false;if(!onLand(px,pz))return false}
  if(coastD(x,z)<(x>X(.863)?40:26)||inBV(x,z))return false;
  for(const p of PARKS)if(hyp(p.x-x,p.z-z)<p.r+Math.max(w,d)*.45)return false;
  for(const p of PLACES)if(hyp(p.x-x,p.z-z)<(p.k=='mt'?(p.pyr?p.pyr[0]*.75:7):p.k=='bv'||p.k=='bulv'||p.k=='pier'||p.k=='carpet'||p.k=='mall'||p.k=='gov'||p.k=='para'||p.k=='wheel'||p.k=='ven'||p.k=='ags'?-99:p.k=='zab'?70:p.k=='socar'?62:p.k=='tv'?26:p.k=='station'||p.k=='portb'||p.k=='gmall'?-99:p.k=='old'?104:p.k=='maiden'?24:p.k=='stad2'?125:p.k=='stad1'?95:p.k=='fount'?40:p.k=='flame'?60:p.k=='gov'?46:42)+w*.4)return false;
  const i=Math.floor(x/60),j=Math.floor(z/60);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const q of placed.get((i+a)*4096+j+b)||[]){
    // ayırıcı ox testi
    const dx=q.x-x,dz=q.z-z;let hit=true;for(const [cc,ss] of[[c,s],[q.c,q.s]])for(const ax of[[cc,-ss],[ss,cc]]){const ex=(W,D,C,S_)=>Math.abs((C*ax[0]-S_*ax[1])*W/2)+Math.abs((S_*ax[0]+C*ax[1])*D/2);if(Math.abs(dx*ax[0]+dz*ax[1])>ex(w,d,c,s)+ex(q.w,q.d,q.c,q.s)+1){hit=false}}if(hit)return false}
  return true};
const tint=k=>{const h=k=='gl'?[.52,.12]:k=='wc'?[.1,.25]:[.085,.32];return new T.Color().setHSL(h[0]+R(-.02,.02),h[1]*R(.5,1.3),R(.78,.97))};
const build=(k,x,z,r)=>{if(inOZ(x,z)||inAV(x,z))return;const t=TY[k],sy=k[0]=='s'||k=='wc'||k=='low'?R(.85,1.2):R(.7,1.15);put(k,x,0,z,r,1,sy,1,tint(k));cBox(x,z,t.w,t.d,r);
  const key=Math.floor(x/60)*4096+Math.floor(z/60);if(!placed.has(key))placed.set(key,[]);placed.get(key).push({x,z,w:t.w,d:t.d,c:Math.cos(r),s:Math.sin(r)})};
const kind=(x,z)=>{if(view(x,z))return rnd()<.5?'st1':'st2';const d=hyp(x-C0.x,z-C0.z),q=rnd();if(x>X(.866)&&x<X(.905)&&z>Z(.3835)||inWC(x,z))return q<.85?'wc':'gl';if(d<480)return q<.55?'st1':'st2';if(d<900)return q<.35?'st1':q<.65?'st2':q<.8?'new':q<.9?'p9':'gl';return q<.5?'p9':q<.78?'p16':q<.95?'new':'gl'};
/* işıqfor, radar və lövhələrin qarşısı: sürücünün baxış xəttinə ağac düşməsin */const SGT=new Map,sgtAdd=(x,z,gx,gz,L)=>{const s={x,z,gx,gz,L},K=new Set;for(let b=0;b<=L;b+=4)K.add(Math.floor((x-gx*b)/40)*4096+Math.floor((z-gz*b)/40));for(const k of K){if(!SGT.has(k))SGT.set(k,[]);SGT.get(k).push(s)}},
 sgtHid=(x,z)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const s of SGT.get((Math.floor(x/40)+i)*4096+Math.floor(z/40)+j)||[]){const dx=x-s.x,dz=z-s.z,b=-dx*s.gx-dz*s.gz,l=-dx*s.gz+dz*s.gx;if(b>-1.5&&b<s.L&&l>-4&&l<2.4)return true}return false};
const lampP=[],lampH=[],/* dar küçə dirəyi: kiçik və zəif işıq ləkəsi */lampS=[],lampNr=(x,z,d)=>{for(let i=0;i<lampP.length;i+=3)if(Math.abs(lampP[i]-x)<d&&hyp(lampP[i]-x,lampP[i+2]-z)<d)return true;return false},seatTree=(x,z,ks,cl)=>{if(inBN(x,z,2)||inJ(x,z)||inGS(x,z,-.5)&&!gsTun(x,z)||!onLand(x,z)||!free2(x,z,2)||trackD(x,z)<3||menuClear(x,z)||view(x,z,1)&&hyp(x-P(.3634,.83737).x,z-P(.3634,.83737).z)<150)return;if(mtFront(x,z,2.5)||sgtHid(x,z)){/* təsadüfi ardıcıllıq dəyişməsin ki, şəhər eyni qalsın */for(let i=cl?3:4;i--;)R(0,1);return}const q=R(.85,1.25),e=put(ks,x,0,z,R(0,6.28),q,q*R(.9,1.15),q,cl||new T.Color().setHSL(.1,.25,R(.78,1)));addCol({x,z,r:ks=='palm'?.3:.27,kind:'tree'});if(trackD(x,z)<17)raceHide.push(e)},menuClear=(x,z)=>{const s=P(.3634,.83737),f=PL('flame'),dx=f.x-s.x,dz=f.z-s.z,l=hyp(dx,dz),a=((x-s.x)*dx+(z-s.z)*dz)/l,b=Math.abs((x-s.x)*dz-(z-s.z)*dx)/l;return hyp(x-s.x,z-s.z)<14||(a>-14&&a<75&&b<9+a*.12)};
/* ---------- İNFRASTRUKTUR: YDM, işıqfor, piyada körpüsü, yeraltı keçid, tramvay xətti ---------- */
const IG=new G,IGL=new G,reserved=[],free2=(x,z,r)=>reserved.every(q=>hyp(q.x-x,q.z-z)>q.r+r);
const RS=(x,z,w,d,h,r)=>{reserved.push({x,z,r});const key=Math.floor(x/60)*4096+Math.floor(z/60);if(!placed.has(key))placed.set(key,[]);placed.get(key).push({x,z,w,d,c:Math.cos(h),s:Math.sin(h)})};
const LB=(X0,Z0,h,g=IG)=>(lx,ly,lz,w,hh,d,col,o={})=>{const c=Math.cos(h),s=Math.sin(h);g.box(X0+lx*c+lz*s,ly,Z0-lx*s+lz*c,w,hh,d,col,{...o,r:h})};
// körpülər: yol dənizin üstündən keçəndə kənarlarda beton parapet + məhəccər (fiziki maneə)
let nBr=0;for(const e of edges){const st=6;for(let s=st/2;s<e.len;s+=st){const o=along(e,s,{}),h=Math.atan2(o.fx,o.fz);
  for(const sd of[-1,1]){const off=e.half+.5,x=o.x-o.fz*sd*off,z=o.z+o.fx*sd*off;if(onLand(x-o.fz*sd*3,z+o.fx*sd*3))continue;
    const b=LB(x,z,h);b(-sd*.6,0,0,1.8,.32,st+.05,0xb7b1a6);b(0,.32,0,.55,.75,st+.05,0xd8d3c8);b(0,1.07,0,.4,.08,st+.05,0xe4e0d7);b(0,1.15,0,.08,.55,.12,0x7d848c);b(0,1.66,0,.12,.1,st+.05,0x9aa1a8);
    if(Math.round(s/st)%6==0){b(0,1.15,0,.14,4.6,.14,0x8d939a);b(sd*.8,5.6,0,1.7,.12,.24,0x8d939a);lampP.push(x-o.fz*sd*-1.6,5.5,z+o.fx*sd*-1.6);lampH.push(Math.atan2(o.fz*sd,-o.fx*sd))}
    cBox(x,z,.9,st+.4,h);nBr++}}}

const nearNode=(x,z,r)=>Object.keys(deg).some(k=>{const p=P(...N[k]);return hyp(p.x-x,p.z-z)<r});
const roadAt=(r,s,q)=>{if(!r.o){r.o={pts:r.pts,cum:[0]};for(let i=1;i<r.pts.length;i++)r.o.cum.push(r.o.cum[i-1]+hyp(r.pts[i].x-r.pts[i-1].x,r.pts[i].z-r.pts[i-1].z));r.len=r.o.cum.at(-1)}return along(r.o,s,q)};
// Maştağa girişi: qırmızı həcmli "MAŞTAĞA" hərfləri
const MSIGN=(()=>{const r=roads.find(r=>r.name=='Zabrat – Maştağa yolu');if(!r)return null;roadAt(r,0,{});const q=roadAt(r,Math.max(40,r.len-90),{}),off=r.w/2+9,x=q.x-q.fz*off,z=q.z+q.fx*off,th=Math.atan2(-q.fx,-q.fz)-.45;
  const c=cv(1024,224,(g,a,b)=>{g.clearRect(0,0,a,b);g.fillStyle='#fff';g.font='900 190px "Arial Black","Arial",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('MAŞTAĞA',a/2,b/2+6,a-20)}),t=tex(c);
  const grp=new T.Group,W=24,H=W*224/1024,geo=new T.PlaneGeometry(W,H);
  for(let i=0;i<9;i++){const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,alphaTest:.5,side:2,color:i==0?0xd8171d:0x8e0d12,emissive:i==0?0x3a0303:0,roughness:.45,metalness:.1}));m.position.set(0,1.1+H/2,-i*.07);m.castShadow=i==4;grp.add(m)}
  const base=new G;base.box(0,0,-.3,W+2,1.1,2.2,0xd9cfbd);grp.add(new T.Mesh(base.geo(),plainMat));
  grp.position.set(x,0,z);grp.rotation.y=th;scene.add(grp);const cx=Math.sin(th)*-.3,cz=Math.cos(th)*-.3;cBox(x+cx,z+cz,W+2,2.2,th);RS(x,z,W+4,6,th,W/2+3);return{x,z}})();
// YDM (yanacaq doldurma məntəqəsi)
const YDM=[],ydmPave=new FL;
{let n=0;roads.forEach((r,ri)=>{roadAt(r,0,{});for(let s=500+ri*97%700,sd=ri%2?1:-1;s<r.len-300;s+=r.ru?1100:1250,sd=-sd){const q=roadAt(r,s,{}),off=r.w/2+12,x=q.x-q.fz*sd*off,z=q.z+q.fx*sd*off,h=Math.atan2(-q.fz*sd,q.fx*sd)+Math.PI;
    if(nearNode(q.x,q.z,90)||inGS(q.x,q.z,25)||trackD(x,z)<30||!free(x,z,18,16,h,3)||!free2(x,z,14)||YDM.some(y=>hyp(y.x-x,y.z-z)<520))continue;
    const b=LB(x,z,h);b(0,4.4,0,14,.55,8,0x1e7a46);b(0,4.25,0,14.3,.22,8.3,0xf4f4f4);b(0,4.95,0,14.1,.12,8.1,0x16613a);for(const px of[-4.5,4.5]){b(px,0,0,.5,4.3,.5,0xdfe3e8);b(px,0,0,1.8,.25,4.2,0x9aa0a6);for(const pz of[-1.2,1.2]){b(px+pz*.0,.25,pz,.8,1.5,.5,0xe9ecef);b(px,1.75,pz,.8,.25,.5,0x1e7a46)}}
    b(0,0,-9,11,3.8,5.5,0xeceff1);b(0,.3,-6.22,8.5,2.6,.05,0x7fa9bd);b(0,3.8,-9,11.4,.6,5.9,0x1e7a46);b(7.6,0,3.5,.4,6.5,.4,0x6b7177);b(7.6,4.4,3.5,1.8,2.2,.35,0x1e7a46);b(7.6,5,3.72,1.4,.6,.05,0xffd21f);b(7.6,4.5,3.72,1.4,.3,.05,0xf4f4f4);
    for(const px of[-4.5,4.5])for(const pz of[-1.2,1.2]){const c=Math.cos(h),sn=Math.sin(h);cCir(x+px*c+pz*sn,z-px*sn+pz*c,.45)}{const c=Math.cos(h),sn=Math.sin(h);cBox(x-9*sn,z-9*c,11,5.5,h)}
    ydmPave.strip([{x:q.x+q.fx*-14,z:q.z+q.fz*-14},{x:q.x+q.fx*14,z:q.z+q.fz*14}].map(p=>p),sd>0?r.w/2:-(r.w/2+19),sd>0?r.w/2+19:-r.w/2,1);
    const sv=n%3==0;if(sv){b(-7.6,0,3.5,.4,6.5,.4,0x6b7177);b(-7.6,4.4,3.5,1.9,2.2,.35,0x1f5fbf);b(-7.6,5.05,3.72,1.5,.45,.05,0xf4f4f4);b(-7.6,4.55,3.72,.25,.75,.05,0xf4f4f4);b(-7.6,4.83,3.72,.75,.2,.05,0xf4f4f4);b(0,3.9,-6.1,11,.5,.08,0x1f5fbf)}
    const nr=near(q.x,q.z,2);RS(x,z,18,22,h,14);YDM.push({name:(sv?'YDM + Servis, ':'YDM, ')+r.name,x,z,sx:x,sz:z,v:nr.t<.5?nr.s.a:nr.s.b,ydm:1,srv:sv?1:0});n++}})}
/* Avto servis: YDM-siz ayrıca təmir məntəqəsi, əsasən qəsəbələrdə (Vusal: mərkəzdə çox olmasın, orada yalnız Parlament prospektindəki var).
   SVL: [ad, x, z] yolun üstündə təxmini nöqtə; yer yolun kənarında ən yaxın boş sahədə seçilir. Yerli ox: +z yola tərəf, mərkəz həyətin ortası */
const SVL=[['Zabrat',4163,-5592],['Sabunçu',4088,-3016],['Balaxanı',2994,-4597],['Ramana',5388,-3517],['Bakıxanov',4561,-2188],['Qaraçuxur',5546,-949],['Suraxanı',6452,-1646],['Hövsan',9642,385],['Buzovna',10611,-7199],['Bilgəh',7064,-9946],['Türkan',15013,35],['Maştağa',5537,-7840],['Mərdəkan',12341,-5993],['Şağan',11137,-5639],['Qala',13759,-3298],['Hava limanı',8115,-4570],['Xırdalan',-3505,-3812],['Lökbatan',-4944,3465],['Novxanı',-2640,-7740],['Pirşağı',1279,-9841],['Kürdəxanı',2913,-8499],['Zığ',5477,507],['İnşaatçılar',-2247,-308],['20 Yanvar',-1990,-987],['Koroğlu',2727,-2091],['Nərimanov',741,-979],['Xətai',999,90],['Həzi Aslanov',4532,212]],SVC=[],svcIn=(x,z)=>SVC.some(q=>{const dx=x-q.cx,dz=z-q.cz;if(Math.abs(dx)>24||Math.abs(dz)>24)return false;const c=Math.cos(q.h),s=Math.sin(q.h),a=dx*c-dz*s,b=dx*s+dz*c;return Math.abs(a)<13&&b>-16.5&&b<12});
{const sg=new G,W=0xe8eaec,B=0x1f5fbf,D=0x33383e,
 svcSpot=(x0,z0)=>{let best=null;
  for(const e of edges)if(e.pts.some(p=>Math.abs(p.x-x0)<120&&Math.abs(p.z-z0)<120))for(let s=16;s<e.len-16;s+=4){const o=along(e,s,{}),d0=hyp(o.x-x0,o.z-z0);if(d0>90||best&&d0>=best.d0)continue;for(const sd of[1,-1]){const k=e.half+11,x=o.x-o.fz*sd*k,z=o.z+o.fx*sd*k,h=Math.atan2(o.fz*sd,-o.fx*sd),bx=x-Math.sin(h)*3,bz=z-Math.cos(h)*3;
   if(inGS(o.x,o.z,25)||trackD(x,z)<30||!free(bx,bz,20,20,h,3)||!free2(bx,bz,16)||inBN(bx,bz,16))continue;best={x,z,h,d0,e,o,sd};break}}return best};
 for(const [name,x0,z0] of SVL){const q=svcSpot(x0,z0);if(!q)continue;const {x,z,h,e,o,sd}=q,b=LB(x,z,h),c=Math.cos(h),n=Math.sin(h),P_=(a,y,f)=>[x+a*c+f*n,y,z-a*n+f*c],bx=(a,f,w,d)=>cBox(x+a*c+f*n,z-a*n+f*c,w,d,h),
   pic=(x1,x2,y1,y2,f,u1,v1,u2,v2)=>sg.q(P_(x1,y1,f),P_(x2,y1,f),P_(x2,y2,f),P_(x1,y2,f),0xffffff,P_(0,(y1+y2)/2,f-3),[u1/1024,1-v2/256,u2/1024,1-v2/256,u2/1024,1-v1/256,u1/1024,1-v1/256]);
  /* divarlar, dam, iki açıq qapı (içinə girmək olur), ofis */
  b(0,0,-14,19,4.5,.3,W);b(-9.35,0,-9.75,.3,4.5,8.5,W);b(-2.5,0,-9.75,.3,4.5,8.2,W);b(0,4.5,-9.75,19.5,.3,9.1,0x5b636b);b(7,0,-9.75,5,4.5,8.5,W);
  for(const a of[-8.8,-3,-2,4])b(a,0,-5.65,a==-3||a==-2?.7:.9,3.8,.3,W);b(-2.5,3.7,-5.65,14,.8,.3,W);for(const a of[-6,1])b(a,3.35,-5.8,5,.4,.25,0x9aa3ab);
  b(-2.5,.0,-9.75,13.6,.04,8.2,0x6f747a);b(0,4.35,-5.25,19.6,1.3,.5,B);b(0,4.22,-5.2,19.6,.13,.55,0xffd21f);
  b(7,.9,-5.48,3.9,2.1,.06,0x7fa9bd);b(5.1,0,-5.46,.1,3.1,.1,D);b(8.9,0,-5.46,.1,3.1,.1,D);b(7,0,-5.45,1.1,2.4,.08,D);b(7,.1,-5.42,.92,2.2,.06,0x9cc4d6);
  /* qaldırıcı, təkər yığınları, yağ çəlləkləri, sarı zolaqlar */
  for(const a of[-7.9,-4.1]){b(a,0,-10,.32,3.1,.4,B);b(a+(a<-6?.35:-.35),.12,-10,.6,.12,.2,0xffd21f)}b(-6,3.1,-10,4.1,.18,.3,B);
  for(const [a,f,k] of[[-10.4,-6.4,4],[-10.4,-7.6,3],[10.3,-6.6,3]]){const p=P_(a,0,f);for(let i=0;i<k;i++)IG.cyl(p[0],i*.24,p[2],.36,.22,0x1d1f22,{n:10,top:0x4b5056});cCir(p[0],p[2],.4)}
  for(const [a,k] of[[-10.3,0x2f6db3],[-11,0xc23b2e]]){const p=P_(a,0,-9.4);IG.cyl(p[0],0,p[2],.31,.92,k,{n:10,top:0x3b4046});cCir(p[0],p[2],.34)}
  for(const a of[-8.4,-3.6,-1.4,3.4])b(a,0,-1.8,.12,.03,6.4,0xf2c230);
  b(10.8,0,8,.28,6.2,.28,0x6b7177);b(10.8,4.5,8,1.9,1.9,.3,B);
  pic(-6.6,6.6,4.42,5.6,-4.98,0,0,880,80);for(const k of[-1,1])pic(k<0?-9.8:6.6,k<0?-6.6:9.8,4.42,5.6,-4.98,4,4,12,12);pic(9.95,11.65,4.6,6.3,8.17,928,0,1024,96);pic(-9.2,-2.65,.05,4.4,-13.83,0,100,512,256);pic(-2.35,4.5,.05,4.4,-13.83,512,100,1024,256);
  bx(0,-14,19,.4);bx(-9.35,-9.75,.35,8.8);bx(-2.5,-9.75,.7,8.5);bx(7,-9.75,5.4,8.6);for(const a of[-7.9,-4.1]){const p=P_(a,0,-10);cCir(p[0],p[2],.24)}{const p=P_(10.8,0,8);cCir(p[0],p[2],.3)}
  {const p=P_(0,0,-3);RS(p[0],p[2],24,26,h,16);for(const a of[-8,8]){const p=P_(a,0,7);reserved.push({x:p[0],z:p[2],r:6})}}
  ydmPave.strip([{x:o.x-o.fx*13,z:o.z-o.fz*13},{x:o.x+o.fx*13,z:o.z+o.fz*13}],sd>0?e.half:-(e.half+25.5),sd>0?e.half+25.5:-e.half,1);
  {const p=P_(0,0,-3.5),r=near(o.x,o.z,2);SVC.push({name:'Avto servis, '+name,x:p[0],z:p[2],sx:p[0],sz:p[2],cx:x,cz:z,h,v:r.t<.5?r.s.a:r.s.b,srv:1})}}
 if(sg.p.length){const t=tex(cv(1024,256,g=>{const key=(x,y,k)=>{g.save();g.translate(x,y);g.rotate(.785);g.scale(k,k);g.fillStyle='#fff';g.fillRect(-5,-22,10,48);g.beginPath();g.arc(0,-26,14,0,7);g.arc(0,28,9,0,7);g.fill();g.fillStyle='#1f5fbf';g.fillRect(-5,-44,10,19);g.beginPath();g.arc(0,28,4,0,7);g.fill();g.restore()};
  g.fillStyle='#1f5fbf';g.fillRect(0,0,1024,98);g.fillStyle='#fff';g.font='900 68px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('AVTO SERVİS',400,43);key(110,40,.82);key(690,40,.82);key(976,48,1);
  for(const x of[0,512]){g.fillStyle='#c9ced3';g.fillRect(x,98,512,158);g.fillStyle='#8f979f';g.fillRect(x,196,512,60);g.fillStyle='#f7fbff';g.fillRect(x+60,102,390,7);
   if(!x){/* alət lövhəsi və dəzgah */g.fillStyle='#234f86';g.fillRect(70,122,230,62);g.fillStyle='#e6eaee';for(let i=0;i<13;i++){const l=20+i*7%26;g.fillRect(82+i*16.5,130,5,l);g.fillRect(79+i*16.5,128,11,6)}g.fillStyle='#8a5a32';g.fillRect(60,200,260,9);g.fillStyle='#b3261e';g.fillRect(80,209,70,47);g.fillRect(230,209,70,47);g.fillStyle='#dfe3e6';for(let i=0;i<3;i++){g.fillRect(100,216+i*13,30,3);g.fillRect(250,216+i*13,30,3)}}
   else{/* təkər və yağ rəfləri */g.fillStyle='#3a4047';for(const y of[158,206,252])g.fillRect(x+60,y,390,4);for(const y of[138,186])for(let i=0;i<9;i++){g.fillStyle='#17191b';g.beginPath();g.arc(x+84+i*42,y,19,0,7);g.fill();g.fillStyle='#a9b0b6';g.beginPath();g.arc(x+84+i*42,y,9,0,7);g.fill()}for(let i=0;i<18;i++){g.fillStyle=['#d8a21f','#2f6db3','#c23b2e','#2f8a55'][i%4];g.fillRect(x+70+i*21,226,14,26)}}}}));
  cityAdd(new T.Mesh(sg.geo(),glowMat(.75,{map:t})))}}
flat(ydmPave.geo(),wL(wTex(256,(g,n)=>{asph(g,n,n);g.fillStyle='#ffffff55';for(let i=0;i<4;i++)g.fillRect(20+i*64,0,4,n)}),.09),-14.5);
// işıqforlar
/* TLH: işıqfor başları (y: sarı lampanın hündürlüyü, k: ölçü) */const TLH=[],tlHead=(t,x,y,z,k)=>TLH.push({t,x,y,z,h:t.h,k}),TLP=[],TLD=.56;
/* Bakı işıqforu (Vusalın şəkli): tünd konus dirək, arxaya çıxan qol, küncdə naxışlı dayaq, qolu saxlayan tros, aşağıda ikinci baş, piyada başı, sarı düymə qutusu, ağır altlıq.
   A: qolun uzunluğu (0 = qolsuz). Yerli ox: +x yoldan kənara, +z gələn sürücüyə */
const TLC=0x2b3537,tlBar=(g,P,x1,y1,x2,y2,w,d)=>{const l=hyp(x2-x1,y2-y1)||1,u=-(y2-y1)/l*w/2,v=(x2-x1)/l*w/2,ref=P((x1+x2)/2,(y1+y2)/2,0);
  for(const [a,b,c,e] of[[-1,1,1,1],[-1,1,-1,-1],[1,1,-1,1],[-1,-1,-1,1]])g.q(P(x1+u*a,y1+v*a,c*d/2),P(x1+u*b,y1+v*b,e*d/2),P(x2+u*b,y2+v*b,e*d/2),P(x2+u*a,y2+v*a,c*d/2),TLC,ref)},
/* hər dirəyin sadə gövdəsi şəhərlə birgədir; naxış, altlıq və qutu (tlB, tlD) yalnız yaxında çəkilir */
tlPole=(t,X,Z,h,A,g)=>{const c=Math.cos(h),n=Math.sin(h),P=(x,y,z)=>[X+x*c+z*n,y,Z-x*n+z*c],H=A?9.2:4.9,Y=6.75;
  g.cyl(X,0,Z,.15,H,TLC,{n:6,r2:A?.09:.12,open:1});
  if(A){tlBar(g,P,1,Y,-A-.5,Y,.2,.17);tlBar(g,P,-.05,H-.35,-A*.62,Y+.1,.045,.045);const w=P(-A,Y-.32,.26);tlHead(t,w[0],w[1],w[2],1.7)}
  {const w=P(-.36,3.75,.12);tlHead(t,w[0],w[1],w[2],1.25)}TLP.push({t,x:X,z:Z,h,A,p:P(-.37,2.35,0)})};
const TLG=new G,TLA=[],tlKey=new Map;edges.forEach((e,i)=>e.id=i);
for(const k in deg){if(deg[k]<3||RBN.has(k)||AVN.has(k)||RMN.has(k))continue;const ap=nodeE[k];if(ap.some(([e])=>roads[e.road].ru))continue;if(ap.filter(([e])=>e.half>=6.5).length<2)continue;const w=Math.max(...ap.map(a=>a[0].half)),off=Math.random()*26;let a0=null;
  for(const [e,sg] of ap){const d=-sg,short=e.len<2*(w+12),sd=short?Math.min(w+8,e.len*.45):w+8,se=e.b==k&&d>0?e.len-sd:sd;const o=along(e,se,{}),gx=o.fx*d,gz=o.fz*d,ang=Math.atan2(gx,gz);if(a0===null)a0=ang;const grp=Math.abs(Math.cos(ang-a0))>.7?0:1;
    /* hər yanaşma işıqforla idarə olunur, dirək qoyula bilməsə belə */const t0={x:o.x,z:o.z,h:0,grp,off,k,ls:-1,i:-1};tlKey.set(e.id+'|'+d,{t:t0,rem:sd-1});
    const x=o.x-gz*(e.half+1.6),z=o.z+gx*(e.half+1.6),h=Math.atan2(-gx,-gz),nn=near(x,z,1);if(short||nn&&nn.e<.6||inJ(x,z)||trackD(x,z)<1)continue;const t={x,z,h,grp,off,k,ls:-1,i:TLA.length};
    /* zolağın üstündə qol (körpünün altında və yarış trasında yox), dirəkdə aşağı baş, kəsişmənin o tayında təkrar baş: dayanan sürücü də görsün */
    const A=1.6+e.half*clamp(1-1.9/e.half,.35,.6),hx=x+gz*A,hz=z-gx*A,arm=!inGS(hx,hz,3)&&!inGS(x,z,2)&&trackD(hx,hz)>1.5;
    tlPole(t,x,z,h,arm?A:0,TLG);
    far:for(const l of[e.half+1.6,-e.half-1.6,0])for(let s=2*w+3;s<2*w+34;s+=1.5){const fx=o.x+gx*(s+4)-gz*l,fz=o.z+gz*(s+4)+gx*l,q=near(fx,fz,1);if(!q||q.e<1||q.e>2.8||inJ(fx,fz)||inGS(fx,fz,1)||trackD(fx,fz)<1.5)continue;tlPole(t,fx,fz,h,0,TLG);cCir(fx,fz,.2);sgtAdd(fx,fz,gx,gz,14);break far}
    cCir(x,z,.2);sgtAdd(x,z,gx,gz,20);TLA.push(t);tlKey.set(e.id+'|'+d,{t,rem:w+7})}}
// nəzarət kameraları: avtobus zolaqlı yolların ayrıclarında
const CAMS=[];for(const k in deg){if(deg[k]<3||RBN.has(k))continue;for(const [e,sg] of nodeE[k]){const r=roads[e.road];if(!BUS(r)||e.len<120)continue;const d=-sg,se=e.b==k&&d>0?e.len-30:30,o=along(e,se,{}),gx=o.fx*d,gz=o.fz*d,x=o.x-gz*(e.half+2.6),z=o.z+gx*(e.half+2.6);const nn=near(x,z,1);if(nn&&nn.e<.6||trackD(x,z)<2)continue;
  const h=Math.atan2(-gx,-gz),b=LB(x,z,h,TLG);b(0,0,0,.18,6.2,.18,0x8d939a);b(0,6.0,.9,.12,.12,1.9,0x8d939a);b(0,5.4,1.7,.5,.54,.9,0xf4f6f8);b(0,5.5,2.16,.32,.32,.04,0x0b0c0d);b(0,5.94,1.7,.6,.06,1.04,0xf2b632);b(0,2.5,.1,.9,.9,.06,0x1565c0);cCir(x,z,.22);CAMS.push({x:o.x,z:o.z,r:e.road})}}
/* sürət kameraları: prospektlərdə və şəhərdənkənar yollarda, hər istiqamətə ayrıca; qabaqda həddi göstərən dairəvi lövhə.
   lim: yolun sürət həddi (km/saat), oyunda belə götürülüb: küçələr 60, geniş prospektlər 80, şəhərdənkənar 90, şosselər 110 */
const LIMN=[60,80,90,110],roadLim=r=>r.ru?r.w>=26?110:90:r.w>=22&&!r.ring?80:60;
const RAD=[],RADL=[],radG=new G;{const o={},q={};let n=0;for(const e of edges){const r=roads[e.road];if(r.ring||r.ow||e.half<6.5||e.len<170)continue;
  const m=Math.max(1,Math.round(e.len/900));for(let i=0;i<m;i++)for(const d of[1,-1]){const s=e.len*(i+.5)/m+d*22;if(s<70||s>e.len-70)continue;along(e,s,o);if(inGS(o.x,o.z,30)||RAD.some(c=>c.gx*o.fx*d+c.gz*o.fz*d>.5&&hyp(c.x-o.x,c.z-o.z)<620))continue;
    const gx=o.fx*d,gz=o.fz*d,x=o.x-gz*(e.half+2.6),z=o.z+gx*(e.half+2.6),nn=near(x,z,1);if(nn&&nn.e<.6||trackD(x,z)<2||YDM.some(y=>hyp(y.x-x,y.z-z)<30)||CAMS.some(c=>hyp(c.x-o.x,c.z-o.z)<45))continue;
    const lim=roadLim(r),h=Math.atan2(-gx,-gz),b=LB(x,z,h,TLG);b(0,0,0,.26,6.9,.26,0xdfe3e8);for(let i=0;i<4;i++)b(0,i*.6,0,.36,.6,.36,i%2?0x17181b:0xffc61a);b(-1.7,6.6,0,3.7,.18,.18,0xdfe3e8);
    /* iri sarı-qara kamera, yanında projektor */b(-3,5.65,.1,.9,.86,1.3,0xffc61a);b(-3,5.93,.1,.93,.24,1.33,0x17181b);b(-3,5.78,.76,.56,.56,.06,0x0b0c0d);b(-1.75,5.9,.1,1,.55,.5,0xf4f6f8);RADL.push([x-gz*-3-gx*.92,6.06,z+gx*-3-gz*.92,h]);sgtAdd(x,z,gx,gz,20);cCir(x,z,.24);reserved.push({x,z,r:1.5});
    RAD.push({x:o.x,z:o.z,gx,gz,half:e.half,lim,r:e.road,a:99});
    /* lövhə: kameradan ~100 m əvvəl */along(e,s-d*Math.min(52,(d>0?s:e.len-s)-18),q);const ux=q.fx*d,uz=q.fz*d,sx=q.x-uz*(e.half+2),sz=q.z+ux*(e.half+2),n2=near(sx,sz,1);if(n2&&n2.e<.5||trackD(sx,sz)<2)continue;const H=Math.atan2(-ux,-uz),c=Math.cos(H),k=Math.sin(H),L=LB(sx,sz,H,TLG);L(0,0,0,.14,5,.14,0xb4bac0);cCir(sx,sz,.16);sgtAdd(sx,sz,ux,uz,28);reserved.push({x:sx,z:sz,r:1.5});
    const f=(a,y)=>[sx+a*c+.08*k,y,sz-a*k+.08*c],i0=LIMN.indexOf(lim)/5,Q=(w,y0,y1,u)=>radG.q(f(-w,y0),f(w,y0),f(w,y1),f(-w,y1),0xffffff,[sx-k,(y0+y1)/2,sz-c],[u,0,u+.2,0,u+.2,1,u,1]);Q(1,3.1,5.1,i0);Q(.66,1.65,2.97,.8)}}}
const radM=(()=>{const t=tex(cv(640,128,g=>{g.textAlign='center';g.textBaseline='middle';LIMN.forEach((v,i)=>{const x=i*128+64;g.fillStyle='#d8262b';g.beginPath();g.arc(x,64,62,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,64,47,0,7);g.fill();g.fillStyle='#111';g.font='800 '+(v>99?48:60)+'px Arial,sans-serif';g.fillText(v,x,68)});
  /* kamera nişanı */g.fillStyle='#1557b0';g.fillRect(514,2,124,124);g.fillStyle='#fff';g.fillRect(534,46,60,42);g.beginPath();g.moveTo(598,62);g.lineTo(622,48);g.lineTo(622,86);g.lineTo(598,72);g.fill();g.fillStyle='#1557b0';g.beginPath();g.arc(564,67,12,0,7);g.fill()}));
  const m=new T.Mesh(radG.geo(),new T.MeshLambertMaterial({map:t,alphaTest:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.42}));scene.add(m);return m})();
/* işıqfor başı: tünd gövdə, hər lampanın üstündə uzun boru günlük; y=0 sarı lampadır */
const tlHG=(()=>{const q=new G,B=0x14181a;for(let i=-1;i<2;i++){const y=i*TLD;q.box(0,y-.27,0,.64,.54,.26,B);
  for(let a=0;a<9;a++){const f=k=>-.45+k/9*4.04,p=(k,r,z)=>[Math.cos(f(k))*r,y+Math.sin(f(k))*r,z],z2=k=>.24+.2*Math.max(0,Math.sin(f(k))*.5+.5);
    for(const [r,o] of[[.27,0],[.255,1]]){const m=(f(a)+f(a+1))/2,R=o?.6:0;q.q(p(a,r,.13),p(a+1,r,.13),p(a+1,r,z2(a+1)),p(a,r,z2(a)),o?0x0a0c0d:0x1d2325,[Math.cos(m)*R,y+Math.sin(m)*R,.2])}}}
  q.box(0,-.9,-.03,.7,1.8,.12,0x1d2325);return q.geo()})();
/* tlB: altlıq, sarı düymə qutusu, piyada başı; tlD: qolun naxışlı dayağı */
const tlB=(()=>{const g=new G,D=0x20282a,B=0x15181a;g.cyl(0,0,0,.44,.2,D,{n:8,r2:.4});g.cyl(0,.2,0,.36,.22,D,{n:8,r2:.2});g.box(0,1.05,0,.36,.62,.36,B);g.box(0,1.15,0,.38,.42,.38,0xf0a818);g.box(-.2,1.28,0,.04,.14,.14,B);
  g.box(-.16,3.3,0,.2,.08,.08,TLC);g.box(-.16,4.15,0,.2,.08,.08,TLC);g.box(-.24,1.98,0,.24,.74,.34,B);g.box(-.42,2.6,0,.2,.04,.3,B);g.box(-.42,2.27,0,.2,.04,.3,B);return new T.InstancedMesh(g.geo(),plainMat,TLP.length||1)})(),
tlD=(()=>{const g=new G,P=(x,y,z)=>[x,y,z],Y=6.65,at=(q,a)=>[q*(.95-.82*Math.sin(a)),Y-.95*(1-Math.cos(a))];g.box(0,Y-.06,0,.34,.32,.3,TLC);
  for(const q of[-1,1]){for(let i=0;i<5;i++)tlBar(g,P,...at(q,i*.31416),...at(q,(i+1)*.31416),.07,.08);for(const a of[.45,.8,1.15])tlBar(g,P,q*.1,Y-.02,...at(q,a),.045,.05)}return new T.InstancedMesh(g.geo(),plainMat,TLP.length||1)})();
const tlH=new T.InstancedMesh(tlHG,plainMat,TLH.length||1),tlM=new T.InstancedMesh(new T.CircleGeometry(.235,16),/* LED linza: yaxında nöqtə-nöqtə diodlar, kənarı kəskin; sönük lampa tünd şüşədir. Parlaqlıq bloom həddindən aşağıdır ki, duman kimi yayılmasın */
 new T.ShaderMaterial({toneMapped:false,fog:true,extensions:{derivatives:true},uniforms:T.UniformsUtils.merge([T.UniformsLib.fog]),
 vertexShader:`varying vec2 vP;varying vec3 vC;
#include <fog_pars_vertex>
void main(){vP=position.xy/.235;vC=instanceColor;vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
 fragmentShader:`varying vec2 vP;varying vec3 vC;
#include <fog_pars_fragment>
void main(){float r=length(vP),on=step(.5,max(vC.r,vC.g));vec2 g=vP*6.5,q=fract(g)-.5;float w=max(fwidth(g.x),fwidth(g.y)),d=mix(1.-smoothstep(.26,.26+max(.12,w),length(q)),.55,smoothstep(.3,.8,w));
vec3 c=mix(vC*(.7+.8*d),vC*(.5+.55*d)+vec3(.2)*d*(1.-r*r),on);c*=mix(1.,.3,smoothstep(.9,.97,r));gl_FragColor=vec4(c,1.);
#include <encodings_fragment>
#include <fog_fragment>
}`}),TLH.length*3+TLP.length*2+RADL.length||1);
/* uzaqdan görünmə: lampa ekranda çox kiçiləndə yerində kənarı kəskin dairə qalır; hale yalnız gecə, dar və zəifdir. uF: dumanın uzaqlığı */
const tlG=new T.InstancedMesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uN:glow,uF:{value:900}},
 vertexShader:`uniform float uN,uF;varying vec2 vP;varying vec3 vC;varying vec3 vA;
void main(){vP=position.xy*3.2;vC=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);vec3 n=(modelViewMatrix*instanceMatrix*vec4(0.,0.,1.,0.)).xyz;float k=length(n),D=length(c.xyz),R=k*.235,m=D*.0072;
float a=smoothstep(.05,.4,dot(n/k,-c.xyz/D))*(1.-smoothstep(.6,.95,D/min(uF,420.)));vA=vec3(a*smoothstep(.75,1.1,m/R),a*uN*.3,.16+.1*step(D,40.));
c.xy+=position.xy*3.2*max(R,m);c.xyz*=1.-min(.5,.35/D);gl_Position=projectionMatrix*c;}`,
 fragmentShader:`varying vec2 vP;varying vec3 vC;varying vec3 vA;void main(){float r=length(vP),h=max(0.,1.-r/3.2),a=max(vA.x*(1.-smoothstep(1.-vA.z,1.+vA.z,r)),vA.y*h*h*h);if(a<.004)discard;gl_FragColor=vec4(vC*.95,a);
#include <encodings_fragment>
}`}),TLH.length+RADL.length||1);
for(const m of[tlB,tlD]){m.frustumCulled=false;m.count=0;scene.add(m)}for(const m of[tlH,tlM,tlG]){m.frustumCulled=false;m.setColorAt(0,new T.Color(1,1,1));m.count=0;scene.add(m)}tlH.instanceColor=null;tlG.renderOrder=6;
/* bütün şəhərin işıqforları yox: başlar kameraya 240 m-dən (telefonda 170), parıltı 420 m-dən yaxın olanda çəkilir */
const tlF={x:1e9,z:1e9},TLW=[0x03e468,0xff7a04,0xff0e07],TLO=[0x031208,0x140a02,0x160403],tlNear=(x,z,force)=>{const F=tlF;if(!force&&Math.abs(x-F.x)+Math.abs(z-F.z)<30)return;F.x=x;F.z=z;let n=0,m=0;
 const put=(M,i,X,Y,Z,h,k,c)=>{dm.position.set(X,Y,Z);dm.rotation.set(0,h,0);dm.scale.setScalar(k);dm.updateMatrix();M.setMatrixAt(i,dm.matrix);if(c!==undefined)M.setColorAt(i,tlC.set(c))};
 for(const q of TLH){const d=Math.max(Math.abs(q.x-x),Math.abs(q.z-z));if(d>420)continue;const s=q.t.ls<0?2:q.t.ls,fx=Math.sin(q.h),fz=Math.cos(q.h),X=q.x,Y=q.y+(s-1)*TLD*q.k;
  put(tlG,m++,X+fx*.3*q.k,Y,q.z+fz*.3*q.k,q.h,q.k,TLW[s]);if(d>(CTO?170:240))continue;put(tlH,n,q.x,q.y,q.z,q.h,q.k);for(let j=0;j<3;j++)put(tlM,n*3+j,q.x+fx*.14*q.k,q.y+(j-1)*TLD*q.k,q.z+fz*.14*q.k,q.h,q.k,j==s?TLW[j]:TLO[j]);n++}
 let u=n*3;/* radarın sarı mayakı yanıb-sönür */if(F.b)for(const r of RADL)if(Math.abs(r[0]-x)<420&&Math.abs(r[2]-z)<420){put(tlG,m++,r[0],r[1],r[2],r[3],1,TLW[1]);put(tlM,u++,r[0],r[1],r[2],r[3],1,TLW[1])}
 let bn=0,dn=0;for(const q of TLP){const d=Math.max(Math.abs(q.x-x),Math.abs(q.z-z));if(d>130)continue;put(tlB,bn++,q.x,0,q.z,q.h,1);if(q.A)put(tlD,dn++,q.x,0,q.z,q.h,1);if(d>90)continue;
  const go=q.t.ls==2;put(tlM,u++,q.p[0],q.p[1]+.18,q.p[2],q.h-Math.PI/2,.5,go?TLO[2]:TLW[2]);put(tlM,u++,q.p[0],q.p[1]-.16,q.p[2],q.h-Math.PI/2,.5,go?TLW[0]:TLO[0])}instN(tlB,bn);instN(tlD,dn);
 instN(tlH,n);instN(tlM,u);instN(tlG,m)};
const tlS=(t,tm)=>{const q=(tm+t.off)%26,a=t.grp?(q+13)%26:q;return a<10?0:a<12.5?1:2};
const tlC=new T.Color;
if(location.hash=='#test')window.__tl={GS,CAMS,get gsMask(){return gsMask},get gsM(){return gsM},OSMM:()=>OSMM,AZP:()=>AZP,get nWall(){return nWall},busFree:(x,z)=>busFree(x,z),draw1:c=>{trBeg();trOne(c,0);trEnd()},get lampP(){return lampP},get NI(){return NI},get AMBC(){return AMBC},get JP(){return JP},set BKF(v){BKF=v},get trDens(){return trDens},get OW(){return OWALL},tlKey,TLH,tlH,tlG,tlB,tlD,RADL,sgtHid,tlS,get clock(){return clock},get pat(){return pat},RBN,get nodeOf(){return nodeOf},star:n=>addStar(n,'test'),get WX(){return WX},get FPS(){return {fpsV,drs,hzE,far:cam.far,rain:rainM.geometry.instanceCount}},get drsUpd(){return drsUpd},get poolM(){return poolM},get pool(){return {n:poolM.count,o:poolM.material.opacity,v:poolM.visible,L:lampP.length/3}},get wxM(){return {curM,boltM,refM,boltNew,rainM,splM,dustM,debM,bankM,sprM,gdM}},get SRP(){return SRP},get osmN(){return osmN},hit:(v,dx,dz,kind)=>hurt(v,{cx:pl.x+dx,cz:pl.z+dz},kind||'car'),SRV:()=>SRV(),get W(){return {WL,WT,Wfar,Wun,Wcat,Wd,scn,CU,POLC,UNP,copSees,losB,pvHit,units:CU.map(u=>(u.act?(u.wr?'W':u.blk?'B':'C'):u.lv?'L':'-')+(u.act?Math.round(hyp(u.x-pl.x,u.z-pl.z)):''))}}};const tlUpd=tm=>{let ch=false;for(const t of TLA){const s=tlS(t,tm);if(s!==t.ls){t.ls=s;if(Math.abs(t.x-cam.position.x)<460&&Math.abs(t.z-cam.position.z)<460)ch=true}}const bk=tm%1.1<.6;if(bk!==tlF.b){tlF.b=bk;ch=true}tlG.material.uniforms.uF.value=scene.fog?scene.fog.far:900;const tk=mode=='yaris'?1e6:0;tlNear(cam.position.x+tk,cam.position.z,ch)};
// piyada körpüləri (geniş prospektlər) və yeraltı keçidlər
/* tunellərin üstündəki parkın ağacları */for(const g of GS)if(g.kind=='tun'&&g.W!=AVW&&!g.key)for(let i=0;i<11;i++){const a=g.p[clamp(Math.round((MR(-g.T+4,g.T-4)-g.p[0].s)/3),0,g.p.length-1)],l=MR(-g.dw,g.dw);seatTree(a.x+a.rx*l,a.z+a.rz*l,i%3?'tree':'pine')}
let nOv=0,nUn=0;
for(const r of roads){if(r.ru)continue;roadAt(r,0,{});for(let s=420;s<r.len-300;s+=r.w>=24?1300:1100){const q=roadAt(r,s,{});if(nearNode(q.x,q.z,90)||inGS(q.x,q.z,25)||trackD(q.x,q.z)<r.w/2+16||menuClear(q.x,q.z)||PLACES.some(p=>hyp(p.x-q.x,p.z-q.z)<70))continue;
  if(r.w>=24){const span=r.w+7,h=Math.atan2(-q.fz,q.fx);if([-1,1].some(sz=>{const tz=sz*(span/2+1.4),x=q.x+tz*Math.sin(h),z=q.z+tz*Math.cos(h),nn=near(x,z,1);return nn&&nn.e<2.2||inJ(x,z)}))continue;const b=LB(q.x,q.z,h);b(0,5.6,0,2.6,.45,span,0x9aa0a6);b(0,7.3,0,3.0,.16,span+7,0x2b6cb0);for(const sx of[-1.3,1.3]){b(sx,6.05,0,.05,1.1,span,0x9fc3d4);b(sx,6.05,0,.1,.1,span,0xdfe3e8,{})}
    for(const sz of[-1,1]){const tz=sz*(span/2+1.4);b(0,0,tz,3.2,7.3,3.2,0xdfe3e8);b(0,.4,tz+sz*1.61,2.4,6,.04,0x7fa9bd);b(1.61,.4,tz,.04,6,2.4,0x7fa9bd);b(-1.61,.4,tz,.04,6,2.4,0x7fa9bd);const c=Math.cos(h),sn=Math.sin(h);cBox(q.x+tz*sn,q.z+tz*c,3.3,3.3,h);RS(q.x+tz*sn,q.z+tz*c,4,4,h,4)}
    for(let i=-2;i<=2;i++)b(0,5.3,i*span/5,.9,.3,.9,0x7a7f86);b(0,0,0,.7,5.6,.7,0xb9bec4);cCir(q.x,q.z,.5);nOv++}
  else if(r.w>=18){for(const sd of[-1,1]){const off=r.w/2+3.9,x=q.x-q.fz*sd*off,z=q.z+q.fx*sd*off,h=Math.atan2(q.fx,q.fz),nn=near(x,z,1);if(nn&&nn.e<2.5||inJ(x,z))continue;const b=LB(x,z,h);for(const sx of[-1.15,1.15])b(sx,0,0,.25,1.05,5,0xcfc6b4);b(0,0,-2.45,2.55,1.05,.25,0xcfc6b4);b(0,.01,.25,2.05,.03,4.5,0x141618);for(let i=0;i<6;i++)b(0,.02,-1.6+i*.75,2.0,.02,.08,0x3a3d42);
      for(const sx of[-1.3,1.3])for(const sz of[-2.5,2.5])b(sx,0,sz,.1,2.4,.1,0x5d6168);b(0,2.4,0,2.9,.1,5.4,0x6f8da0);b(1.55,0,2.9,.1,2.7,.1,0x2b2b2b);b(1.55,2.3,2.9,.62,.62,.06,0x1565c0);b(1.55,2.35,2.94,.3,.42,.02,0xf4f4f4);
      cBox(x,z,2.8,5.4,h);RS(x,z,3,6,h,3.5)}nUn++}}}
// ---- Yol kənarı obyektləri (Bakı küçələri) ----
const adT=tex(cv(1024,256,(g,w,h)=>{const A=[['#1e5aa8','#ffd21f','ÇAY EVİ','Bakı ləzzəti'],['#c0392b','#fff','XƏZƏR','mobil internet'],['#1e7a46','#fff','ABŞERON','təzə meyvə-tərəvəz'],['#2b1038','#ff8a3d','BULVAR','yay festivalı']];A.forEach(([b,f,t,s],i)=>{const x=i*256;g.fillStyle=b;g.fillRect(x,0,256,h);g.fillStyle=f;g.textAlign='center';g.font='800 62px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';g.fillText(t,x+128,120);g.font='500 30px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';g.fillText(s,x+128,170);g.fillStyle='#ffffff30';g.fillRect(x+16,200,224,8)})}));
const adM=new T.MeshLambertMaterial({map:adT,emissive:0xffffff,emissiveMap:adT,emissiveIntensity:.15});
for(let i=0;i<4;i++){const g=new G;for(const x of[-2.2,2.2])g.box(x,0,0,.22,4.2,.22,0x5d6168);g.box(0,4.2,-.12,6.6,3.3,.25,0x2a2c30);g.q([-3.15,4.35,.02],[3.15,4.35,.02],[3.15,7.35,.02],[-3.15,7.35,.02],0xffffff,[0,5,-1],[i/4,0,(i+1)/4,0,(i+1)/4,1,i/4,1]);TY['bill'+i]={geo:g.geo(),m:adM}}
{const k=new G;k.box(0,0,0,2.4,2.5,1.9,0x2f7d9a);k.box(0,.95,.96,2.0,1.1,.04,0x9fc3d4);k.box(0,2.5,0,2.9,.18,2.4,0xf4f4f2);k.box(0,2.68,0,2.6,.35,.06,0xc0392b);k.box(0,0,1.15,2.4,.95,.5,0xdfe3e8);TY.kiosk={geo:k.geo(),m:plainMat};
 const f=new G;f.cyl(0,0,0,1.1,.55,0xd9cfbd,{n:16,r2:1.2});f.cyl(0,.55,0,1.05,.06,0x5a3d22,{n:16});for(let i=0;i<14;i++){const a=i/14*6.283,r=.3+((i*37)%5)*.15;f.blob(Math.cos(a)*r,.72,Math.sin(a)*r,.16,[0xd8263b,0xf2b632,0xe85d9c,0xf4f4f2][i%4],0)}f.blob(0,.8,0,.32,0x3f7a3a,0);TY.flowers={geo:f.geo(),m:plainMat};
 const c=new G;c.box(0,0,0,1.0,2.3,1.0,0xf2f2f2);c.box(0,1.0,.51,.7,1.0,.04,0x9fc3d4);c.box(0,2.3,0,1.15,.15,1.15,0x1e5aa8);TY.atm={geo:c.geo(),m:plainMat}}
for(const r of roads){if(r.ru)continue;roadAt(r,0,{});for(let s=30,i=0;s<r.len-30;s+=38,i++){const q=roadAt(r,s,{}),sd=i%2?1:-1,k=i%7==3?'kiosk':i%7==5?(r.w>=20?'bill'+(i%4):'atm'):'flowers',off=r.w/2+(k[0]=='b'?6.2:4.5),x=q.x-q.fz*sd*off,z=q.z+q.fx*sd*off;
  if(nearNode(q.x,q.z,26)||trackD(x,z)<4||menuClear(x,z)||!free2(x,z,2.2)||!onLand(x,z)||near(x,z,1).e<1.5)continue;const h=Math.atan2(q.fz*sd,-q.fx*sd);prop(k,x,z,h,{r:k=='flowers'?1.1:1.2,m:k=='flowers'?.6:.8,brk:k=='flowers'?3:9,kind:'stone'});reserved.push({x,z,r:2})}}
// ---- Görməli yerlər: Zabrat, SOCAR qülləsi, Şəhidlər Xiyabanı, Paraşüt qülləsi, Kiçik Venesiya, Bulvar ----
const SG=new G,water=new FL;
{const z=PL('zab');
 const PX=z.x-2,PZ=z.z-42,pk=LB(PX,PZ,.3,SG);pk(0,0,0,40,.25,30,0xcfc6b4);SG.cyl(PX,0,PZ,4.5,.8,0xd9cfbd,{n:20,r2:4.8});SG.cyl(PX,.8,PZ,4.2,.05,0x4c9fc4,{n:20});SG.cyl(PX,0,PZ,.4,3.2,0xd9cfbd,{n:8,r2:.2});cCir(PX,PZ,4.8);RS(PX,PZ,42,32,.3,24);
 for(let i=0;i<14;i++){const a=i/14*6.283,x=PX+Math.cos(a)*13,y=PZ+Math.sin(a)*10;seatTree(x,y,i%3?'tree':'pine')}
 const st=LB(z.x+32,z.z-46,.3,SG);st(0,0,0,6,1,1.2,0x8b9096);st(0,1,0,5.6,2.2,.8,0x1e5aa8);st(0,1.9,.42,4.6,.5,.02,0xf4f4f4)}
// Metro girişləri: metro.js
const MTR=window.METRO({T,SG,LB,cBox,cCir,RS,tex,cv,cityAdd,glow:()=>glow,names:METRO.map(m=>m[0])});for(const p of PLACES)if(p.k=='mt'&&!p.nomt&&!p.pyr)MTR.pavilion(p);
// Dənizkənarı Bulvar: gəzinti yolu boyunca piyadalar (BLV); park, binalar, iskələlər bulvar.js-dədir
const BLV=(()=>{const o={pts:BD.prom.map(q=>({x:q[0],z:q[1]})),cum:[0]};for(let i=1;i<o.pts.length;i++)o.cum.push(o.cum[i-1]+hyp(o.pts[i].x-o.pts[i-1].x,o.pts[i].z-o.pts[i-1].z));o.len=o.cum.at(-1);let cx=0,cz=0;for(const p of o.pts){cx+=p.x;cz+=p.z}o.cx=cx/o.pts.length;o.cz=cz/o.pts.length;o.R=Math.max(...o.pts.map(p=>hyp(p.x-o.cx,p.z-o.cz)));return o})();
// Bakı Ağ Şəhər: Ağ Şəhər bulvarının hər iki tərəfində park, fəvvarələr, skamyalar; binalar ağ, mansard damlı ('wc')
{const r=roads.find(r=>r.name=='Ağ Şəhər bulvarı'),pk=new FL,pv_=new FL;if(r){roadAt(r,0,{});const q={};
  for(const sd of[1,-1]){const a=r.w/2+3,b2=r.w/2+(sd>0?40:22);pk.strip(r.pts.slice(8,-8),sd>0?a:-b2,sd>0?b2:-a,1);pv_.strip(r.pts.slice(8,-8),sd>0?a+(b2-a)/2-1.6:-(a+(b2-a)/2)-1.6,sd>0?a+(b2-a)/2+1.6:-(a+(b2-a)/2)+1.6,1)}
  flat(pk.geo(),wL(tGrass,.11),-17.5);flat(pv_.geo(),L(0xd9cfbd,{side:2}),-17.2);
  for(let s=40;s<r.len-40;s+=9){roadAt(r,s,q);for(const sd of[1,-1]){const e=r.w/2+(sd>0?40:22),mid=(r.w/2+3+e)/2;for(const o of[r.w/2+5.5,e-2.5]){const x=q.x-q.fz*sd*o,z=q.z+q.fx*sd*o;if((s/9|0)%2||!onLand(x,z))continue;seatTree(x,z,o<mid?'tree':rnd()<.5?'pine':'tree')}
     const x=q.x-q.fz*sd*(mid+2.6),z=q.z+q.fx*sd*(mid+2.6);if((s/9|0)%4==1&&free2(x,z,1)){prop('bench',x,z,Math.atan2(q.fx,q.fz)+(sd>0?Math.PI/2:-Math.PI/2),{r:.6,m:.12,brk:2,kind:'soft'})}}}
  for(let s=70;s<r.len-60;s+=110){roadAt(r,s,q);const m=r.w/2+(3+40)/2,x=q.x-q.fz*m,z=q.z+q.fx*m;SG.cyl(x,0,z,4.2,.7,0xf2efe8,{n:20,r2:4.5});SG.cyl(x,.7,z,3.9,.05,0x4c9fc4,{n:20});SG.cyl(x,.7,z,.9,1.3,0xf2efe8,{n:10,r2:.6});SG.cyl(x,2.0,z,1.8,.25,0xf2efe8,{n:14});SG.cyl(x,2.25,z,.3,2.2,0xe8f4fa,{n:8,r2:.05});cCir(x,z,4.5);reserved.push({x,z,r:5})}
  for(let s=10;s<r.len-10;s+=16){roadAt(r,s,q);const h=Math.atan2(q.fx,q.fz);for(const sd of[1,-1]){const e=r.w/2+(sd>0?40:22),m=(r.w/2+3+e)/2,x=q.x-q.fz*sd*m,z=q.z+q.fx*sd*m,key=Math.floor(x/60)*4096+Math.floor(z/60);if(!placed.has(key))placed.set(key,[]);placed.get(key).push({x,z,w:e-r.w/2+2,d:18,c:Math.cos(h-Math.PI/2),s:Math.sin(h-Math.PI/2)})}}
  {const p=PL('ags');roadAt(r,r.len*.5,q);p.x=q.x-q.fz*(r.w/2+21);p.z=q.z+q.fx*(r.w/2+21)}}}
{cityCut(SG.geo(),plainMat,true);const w=new T.Mesh(water.geo(),new T.MeshStandardMaterial({color:0x2f7fa0,roughness:.08,metalness:.3,envMapIntensity:1.3,side:2}));w.position.y=.06;w.renderOrder=-12;scene.add(w)}
// tramvay xətti: Azadlıq prospekti
const TRAMR=roads.find(r=>r.name=='Azadlıq prospekti'),TRAM=r=>r===TRAMR,rails=new FL;roadAt(TRAMR,0,{});
for(const o of[1.28,2.72,-1.28,-2.72])rails.strip(TRAMR.pts,o-.06,o+.06,1);flat(rails.geo(),L(0xb5b9be,{side:2}),-13.5);
{const wp=[];for(let s=10;s<TRAMR.len-10;s+=40){const q=roadAt(TRAMR,s,{}),h=Math.atan2(-q.fz,q.fx),b=LB(q.x,q.z,h);b(0,0,0,.22,6.4,.22,0x4a4f55);b(0,6.2,0,6.0,.1,.1,0x4a4f55);cCir(q.x,q.z,.2)}
 for(const sd of[-2,2]){let p0=null;for(let s=10;s<TRAMR.len-10;s+=8){const q=roadAt(TRAMR,s,{}),p=[q.x-q.fz*sd,5.95,q.z+q.fx*sd];if(p0)wp.push(...p0,...p);p0=p}}
 const lg=new T.BufferGeometry;lg.setAttribute('position',new T.Float32BufferAttribute(wp,3));const wl=new T.LineSegments(lg,new T.LineBasicMaterial({color:0x2a2c30}));wl.frustumCulled=false;scene.add(wl)}
// Heydər Əliyev Beynəlxalq Hava Limanı (sadələşdirilmiş): terminal, qüllə, uçuş zolağı, təyyarələr
{const T0=P(.4712,1.043),h=-.35;RS(T0.x,T0.z,120,70,h,66);
 const A=P(.4795,1.02),B=P(.4885,1.068),rw=new FL,mk=new FL,ap=new FL,L_=hyp(B.x-A.x,B.z-A.z),ux=(B.x-A.x)/L_,uz=(B.z-A.z)/L_,pts=[A,B];rw.strip(pts,-16,16,1);for(const o of[-14.5,14.5])mk.strip(pts,o-.4,o+.4,1);
 for(let s=30;s<L_-30;s+=36)mk.strip([{x:A.x+ux*s,z:A.z+uz*s},{x:A.x+ux*(s+18),z:A.z+uz*(s+18)}],-.5,.5,1);for(const e of[8,L_-24])for(let i=-6;i<=6;i++)if(i)mk.strip([{x:A.x+ux*e,z:A.z+uz*e},{x:A.x+ux*(e+16),z:A.z+uz*(e+16)}],i*2-.5,i*2+.5,1);
 for(let s=0;s<L_;s+=50)RS(A.x+ux*s,A.z+uz*s,40,60,Math.atan2(ux,uz),30);
 const Q=P(.4745,1.04);ap.disc(Q.x,Q.z,95);ap.strip([T0,Q,{x:A.x+ux*L_*.45,z:A.z+uz*L_*.45}],-9,9,1);RS(Q.x,Q.z,150,150,0,95);flat(rw.geo(),wL(wTex(256,(g,n)=>asph(g,n,n)),.09),-14.4);flat(ap.geo(),L(0x8c8a90,{side:2}),-14.6);flat(mk.geo(),L(0xf3efe6,{side:2}),-14.3);}
cityCut(IG.geo(),plainMat,true);
/* Azparking yerləri (parking.js): ağac və fənərlər yerlərin arasındakı adalarda durur */const AZP=window.PARKING?window.PARKING({T,soft,G,FL,hyp,clamp,lerp,cv,tex,flat,ROADM,TY,prop,near,along,roadAt,roads,edges,nodeE,JT,inJ,inGS,inOZ,C0,onLand,trackD,menuClear,BUS,scene,instN,touch:CTO,hit:(x,z,r)=>{if(svcIn(x,z))return true;for(let i=Math.floor((x-r)/CC);i<=Math.floor((x+r)/CC);i++)for(let j=Math.floor((z-r)/CC);j<=Math.floor((z+r)/CC);j++)for(const o of colH.get(i*4096+j)||[]){if(o.off)continue;if(o.b){const dx=x-o.x,dz=z-o.z,f=Math.sin(o.b.h),g=Math.cos(o.b.h);if(Math.abs(dx*g-dz*f)<o.b.hw+r&&Math.abs(dx*f+dz*g)<o.b.hl+r)return true}else if(hyp(o.x-x,o.z-z)<r+o.r)return true}return false}}):null;
const tlPoles=new T.Object3D;for(const g of cutGeo(TLG.geo(),700)){const m=new T.Mesh(g,plainMat);m.castShadow=true;tlPoles.add(m)}scene.add(tlPoles);
for(const r of roads){const o={pts:r.pts,cum:[0]};for(let i=1;i<r.pts.length;i++)o.cum.push(o.cum[i-1]+hyp(r.pts[i].x-r.pts[i-1].x,r.pts[i].z-r.pts[i-1].z));const len=o.cum.at(-1),q={};
  for(const sd of[-1,1]){let s=6;while(s<len){along(o,s,q);const vl=r.ru?vil(q.x,q.z):null;if(r.ru&&!vl){s+=R(30,90);if(rnd()>.18)continue}let k=r.ru?(vl&&vl.c&&rnd()<.6?(rnd()<.5?'p9':'p16'):rnd()<.85?'low':'p9'):kind(q.x,q.z),t=TY[k];along(o,s+t.w/2,q);const rx=-q.fz*sd,rz=q.fx*sd,off=r.w/2+8+t.d/2,h=Math.atan2(q.fx,q.fz)-Math.PI/2,x=q.x+rx*off,z=q.z+rz*off;
      if(free(x,z,t.w,t.d,h,6)){build(k,x,z,h);s+=t.w+R(2.5,7)}else s+=8}
    const pk_=AZP&&AZP.okRoad(r);for(let s=12,i=0;s<len;s+=(pk_?AZP.P:!r.ru&&inOZ(r.pts[0].x,r.pts[0].z)?10:15),i++){along(o,s,q);const oz=!r.ru&&!r.ring&&!r.rmp&&r.w>=7&&inOZ(q.x,q.z),e=r.w/2+(pk_?1.35:oz?(MM(r)?2.95:1.45):i%3?3.6:2),x=q.x-q.fz*sd*e,z=q.z+q.fx*sd*e,n=near(x,z);if(n.e<1.2||inJ(x,z)||r.w==AVW&&x<2660)continue;/* prospektin fənər və ağacları prospekt.js-də */
      if(r.ru&&!vil(q.x,q.z)&&(i%3?rnd()<.75:sd<0||i%6))continue;
      if(i%3==0){const h=Math.atan2(-(-q.fz*sd),-(q.fx*sd));if(trackD(x,z)>1.2){/* ara küçə (en ≤10 m): dirəklər növbə ilə bir sağda, bir solda, seyrək və alçaq */if(r.w>10||r.ring){if(!oz||!lampNr(x,z,12))lampAt(x,z,h)}else if(i/3%2==(sd>0?0:1)&&!lampNr(x,z,26))lampAt(x,z,h,.8,1)}}
      else if(rnd()<(oz?.92:.6))seatTree(x,z,/Neftçilər/.test(r.name)&&sd>0?'palm':rnd()<.25?'pine':'tree')}}}
for(let x=X(.788);x<X(.952);x+=47)for(let z=Z(.442);z<Z(.338);z+=47){const a=x+R(-9,9),b=z+R(-9,9),n=near(a,b,5);if(!n||n.e<24||n.e>260)continue;const k=kind(a,b),t=TY[k],h=Math.atan2(n.s.bx-n.s.ax,n.s.bz-n.s.az)-(rnd()<.5?0:Math.PI/2);
  if(rnd()<.86&&free(a,b,t.w,t.d,h,8))build(k,a,b,h);else if(onLand(a,b)&&coastD(a,b)>14&&hyp(a-old.x,b-old.z)>108&&PLACES.every(p=>hyp(p.x-a,p.z-b)>40))for(let i=0;i<3;i++)seatTree(a+R(-8,8),b+R(-8,8),rnd()<.4?'pine':'tree')}
for(const pk of PPK){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const c of pk.C){x0=Math.min(x0,c.x);x1=Math.max(x1,c.x);z0=Math.min(z0,c.z);z1=Math.max(z1,c.z)}
  for(let i=0;i<(x1-x0)*(z1-z0)/(pk.z2?85:45);i++){const x=R(x0,x1),z=R(z0,z1);if(!inPoly(pk.C,x,z)||near(x,z,2)?.e<4||pk.path.some(q=>hyp(q.x-x,q.z-z)<5))continue;seatTree(x,z,rnd()<.45?'pine':'tree')}
  for(let i=1;i<pk.path.length-1;i+=2){const a=pk.path[i],b=pk.path[i+1]||a,h=Math.atan2(b.x-a.x,b.z-a.z);for(const sd of[-1,1]){const x=a.x+Math.cos(h)*3.4*sd,z=a.z-Math.sin(h)*3.4*sd;lampAt(x,z,h+Math.PI/2*sd,.75);prop('bench',x+Math.sin(h)*4,z+Math.cos(h)*4,h+Math.PI/2*sd,{r:.6,m:.12,brk:2,kind:'soft'})}}}
for(const p of PARKS)for(let i=0;i<p.r*.7;i++){const a=R(0,6.28),d=Math.sqrt(rnd())*p.r*.95,x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(near(x,z,2)?.e<5||PLACES.some(q=>hyp(q.x-x,q.z-z)<(q.k=='hac'?64:q.k=='stad1'?64:q.k=='stad2'?82:30)))continue;seatTree(x,z,rnd()<.5?'pine':'tree')}
{const o={pts:COE,cum:[0]},q={};for(let i=1;i<o.pts.length;i++)o.cum.push(o.cum[i-1]+hyp(o.pts[i].x-o.pts[i-1].x,o.pts[i].z-o.pts[i-1].z));
 for(let s=8;s<o.cum.at(-1);s+=11)for(const e of[16,28,40]){along(o,s+R(-3,3),q);const x=q.x+q.fz*e,z=q.z-q.fx*e;if(near(x,z,1)?.e<7||PLACES.some(p=>hyp(p.x-x,p.z-z)<24))continue;if(rnd()<.8)seatTree(x,z,e==16?'palm':rnd()<.5?'tree':'pine')}
 for(let s=8;s<o.cum.at(-1);s+=32){along(o,s,q);const x=q.x+q.fz*11,z=q.z-q.fx*11;if(!menuClear(x,z))lampAt(x,z,Math.atan2(-q.fz,q.fx),.75);if(!menuClear(x,z)){prop('bench',x+q.fx*6,z+q.fz*6,Math.atan2(q.fz,-q.fx)+Math.PI/2,{r:.6,m:.12,brk:2,kind:'soft'});prop('bin',x+q.fx*9,z+q.fz*9,0,{r:.3,m:.06,brk:1.5,kind:'metal'})}}}
/* kollar: küçə kənarındakı yaşıl zolaqda ağacların arasında, parklarda qrup halında (maşına maneə deyil) */
{let bs=11;const br=()=>(bs=(bs*16807)%2147483647)/2147483647,bush=(x,z,k=1)=>{if(!onLand(x,z)||mtFront(x,z,1)||inJ(x,z)||inGS(x,z,-.5)||inBN(x,z,1)||trackD(x,z)<(k>1?6:9)||!free2(x,z,1)||menuClear(x,z))return;const q=(.7+br()*.45)*k;put('bush',x,0,z,br()*6.28,q,q*(.85+br()*.3),q,new T.Color().setHSL(.22+br()*.08,.22,.8+br()*.16))};
 for(const r of roads){if(r.ru||r.ring||r.w<7||!inOZ(r.pts[0].x,r.pts[0].z))continue;const len=roadAt(r,0,{})&&r.len,q={},e=r.w/2+(MM(r)?2.95:1.45);for(const sd of[-1,1]){const on=br(),pk=AZP&&AZP.okRoad(r);/* Azparking küçəsində kol yalnız adada olur */for(let s=pk?12:15;s<len-6;s+=pk?AZP.P:10){if(Math.sin(s*.021+on*20)<-.1)continue;for(const o of pk?[-.4,.4]:[0,1.3,2.6]){roadAt(r,s+o,q);const x=q.x-q.fz*sd*e,z=q.z+q.fx*sd*e,n=near(x,z,1);if(n&&n.e<1.1)continue;bush(x,z,.82)}}}}
 const patch=(x,z)=>{const n=3+(br()*4|0);for(let i=0;i<n;i++)bush(x+br()*4-2,z+br()*4-2,1.15)};
 for(const pk of PPK){const xs=pk.C.map(c=>c.x),zs=pk.C.map(c=>c.z),x0=Math.min(...xs),z0=Math.min(...zs),w=Math.max(...xs)-x0,d=Math.max(...zs)-z0;for(let i=0;i<w*d/(pk.z2?380:170);i++){const x=x0+br()*w,z=z0+br()*d;if(!inPoly(pk.C,x,z)||near(x,z,1)?.e<5||pk.path.some(q=>hyp(q.x-x,q.z-z)<5.5))continue;patch(x,z)}}
 for(const p of PARKS)for(let i=0;i<p.r*.35;i++){const a=br()*6.283,d=Math.sqrt(br())*p.r*.94,x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(near(x,z,1)?.e<4||PLACES.some(q=>hyp(q.x-x,q.z-z)<(q.k=='hac'?64:q.k=='stad1'?64:q.k=='stad2'?82:30)))continue;patch(x,z)}}
/* yol işləri: sağ zolaqda konus və plastik maneələr; səkidə zibil qabları */
for(let i=0,k=0;i<400&&k<0;i++){const r=roads[rnd()*roads.length|0];if(r.w<20)continue;const j=12+(rnd()*(r.pts.length-24)|0);if(j<12)continue;const a=r.pts[j],b=r.pts[j+1],l=hyp(b.x-a.x,b.z-a.z),fx=(b.x-a.x)/l,fz=(b.z-a.z)/l,s=rnd()<.5?-1:1,f2=s;if(trackD(a.x,a.z)<20||cones.some(c=>hyp(c[0]-a.x,c[1]-a.z)<140)||Object.keys(deg).some(q=>{const p=P(...N[q]);return hyp(p.x-a.x,p.z-a.z)<40}))continue;k++;const at=(u,v)=>[a.x-fz*s*v+fx*f2*u,a.z+fx*s*v+fz*f2*u],h=Math.atan2(fx,fz);cones.push(at(0,r.w/2-2));
  for(let q=0;q<5;q++)prop('cone',...at(-9+q*1.8,r.w/2-.5-q*.65),R(0,6),{r:.24,m:.02,brk:.6,kind:'soft'});for(let q=0;q<4;q++)prop('bar',...at(1+q*2.3,r.w/2-3.1),h+Math.PI/2,{r:.75,m:.1,brk:1.2,kind:'soft'});prop('bar',...at(-.4,r.w/2-1.6),h,{r:.75,m:.1,brk:1.2,kind:'soft'});for(let q=0;q<3;q++)prop('cone',...at(10.5+q*1.8,r.w/2-2.8+q*.9),0,{r:.24,m:.02,brk:.6,kind:'soft'})}
const STOPS=[];for(const r of roads)if(BUS(r))for(let j=30;j<r.pts.length-30;j+=52){const a=r.pts[j],b=r.pts[j+1],l=hyp(b.x-a.x,b.z-a.z),s=j%104<52?1:-1,e=r.w/2+3.3,x=a.x-(b.z-a.z)/l*s*e,z=a.z+(b.x-a.x)/l*s*e;if(trackD(x,z)<4||near(x,z).e<2.5||menuClear(x,z))continue;prop('shelter',x,z,Math.atan2(-(b.z-a.z)/l*s*-1,(b.x-a.x)/l*s*-1),{r:1.3,m:.5,brk:9,kind:'metal'});{const e2=r.w/2-2.2,px=a.x-(b.z-a.z)/l*s*e2,pz=a.z+(b.x-a.x)/l*s*e2,nr=near(px,pz,2);if(nr)STOPS.push({x,z,p:{name:'Dayanacaq, '+r.name,x:px,z:pz,sx:px,sz:pz,v:nr.t<.5?nr.s.a:nr.s.b,mx:a.x-(b.z-a.z)/l*s*(e-1.2),mz:a.z+(b.x-a.x)/l*s*(e-1.2)}})}}
for(const r of roads)if(!r.ru)for(let j=9;j<r.pts.length-2;j+=11){const a=r.pts[j],b=r.pts[j+1],l=hyp(b.x-a.x,b.z-a.z),s=j%2?1:-1,x=a.x-(b.z-a.z)/l*s*(r.w/2+4.6),z=a.z+(b.x-a.x)/l*s*(r.w/2+4.6);if(trackD(x,z)>2&&near(x,z).e>1&&!svcIn(x,z))prop('bin',x,z,0,{r:.3,m:.06,brk:1.5,kind:'metal'})}
for(let i=0;i<900;i++){const a=R(0,6.28),d=Math.sqrt(rnd())*84+4,x=old.x+Math.cos(a)*d,z=old.z+Math.sin(a)*d;if(hyp(x-PL('maiden').x,z-PL('maiden').z)<13)continue;const r=a+R(-.2,.2),t=TY.low;
  let ok=true;const i0=Math.floor(x/60),j0=Math.floor(z/60);for(let p=-1;p<=1;p++)for(let q=-1;q<=1;q++)for(const b of placed.get((i0+p)*4096+j0+q)||[])if(hyp(b.x-x,b.z-z)<11.5)ok=false;if(ok)build('low',x,z,r)}
if(AZP){AZP.layout();if(OSMR.pal)AZP.wall(OSMR.pal.pod)}
/* ---------- REAL BİNALAR: şəhər halqası ərazisi, OpenStreetMap + Microsoft konturları (Overture Maps, ODbL) ---------- */
const osmFree=(x,z)=>{if(svcIn(x,z)||!inOZ(x,z)&&!inAV(x,z)||!onLand(x,z)||view(x,z,1))return false;for(const q of RBS)if(hyp(q.x-x,q.z-z)<q.R+10)return false;if(coastD(x,z)<14||inBV(x,z)||inBN(x,z,-1))return false;for(const p of PARKS)if(hyp(p.x-x,p.z-z)<p.r)return false;
  for(const p of PLACES)if(hyp(p.x-x,p.z-z)<(p.k=='mt'?(p.pyr?p.pyr[0]*.75:7):p.k=='bv'||p.k=='bulv'||p.k=='pier'||p.k=='carpet'||p.k=='mall'||p.k=='gov'||p.k=='para'||p.k=='wheel'||p.k=='ven'||p.k=='ags'?-99:p.k=='zab'?70:p.k=='socar'?62:p.k=='tv'?26:p.k=='station'||p.k=='portb'||p.k=='gmall'?-99:p.k=='old'?0:p.k=='maiden'?24:p.k=='stad2'?125:p.k=='stad1'?95:p.k=='fount'?40:p.k=='flame'?60:p.k=='gov'?46:p.k=='hac'?60:36))return false;return true};
const osmHash=(a,b)=>{const t=Math.sin(a*12.9898+b*78.233)*43758.5453;return t-Math.floor(t)};
/* bina meshləri yığcamdır (indeksli, normal və rəng baytla) və karnizlər buferin sonundadır: uzaqdan yalnız divar və dam çəkilir (osmLod) */
const OSMM=[],osmLod=()=>{osmZab();const sx=raceOn?RSC:1;for(const m of OSMM){const c=m.geometry.boundingSphere,x=raceOn?RC.x+(c.center.x-RC.x)*RSC:c.center.x,z=raceOn?RC.z+(c.center.z-RC.z)*RSC:c.center.z,e=hyp(x-cam.position.x,z-cam.position.z)-c.radius*sx;m.visible=e<Math.min(cfg.gfx?(TOUCH?1300:1700):1100,scene.fog.far+60);const n=e<(TOUCH?160:320)?Infinity:m.userData.n0;if(m.geometry.drawRange.count!==n)m.geometry.setDrawRange(0,n)}};
let nWall=0;const osmBuild=function*(J){const D={},col=new T.Color,roof=new T.Color,cor=new T.Color,dk=new T.Color;let kept=0,nb=0;
  const quad=(d,V4,nx,ny,nz,c,I)=>{const o=d.p.length/3;for(const v of V4){d.p.push(v[0],v[1],v[2]);d.n.push(nx*127,ny*127,nz*127,0);d.c.push(c.r*255,c.g*255,c.b*255);d.u.push(v[3],v[4]);d.s.push(v[5]||0,v[6]||0)}I.push(o,o+2,o+1,o,o+3,o+2)};
  for(const b of J){if(++nb%12==0)yield;const [f0,ar,cx,cz,bw,bd,br]=b,P_=[];for(let i=7;i<b.length;i+=2)P_.push([b[i],b[i+1]]);const n=P_.length;if(n<3)continue;
    let ok=osmFree(cx,cz);for(let i=0;ok&&i<n;i++){const a=P_[i],c=P_[(i+1)%n],mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;for(const q of[a,[mx,mz]]){const r=near(q[0],q[1],1);if(r&&r.e<2.6||trackD(q[0],q[1])<6||!osmFree(q[0],q[1])){ok=false;break}}}
    {const r=near(cx,cz,1);if(r&&r.e<2.6)ok=false}if(ok)for(let i=0;i<n;i++)if(owD(P_[i][0],P_[i][1])<2.4){ok=false;break}if(b.hs)ok=true;if(!ok)continue;kept++;if(AZP)AZP.wall(P_,b.hs?1.3:0);
    const h0=osmHash(cx,cz),oldC=inOld(cx,cz);let f=f0||(oldC?2+(h0*2|0):ar<70?1+(h0*2|0):ar<250?2+(h0*3|0):ar<800?4+(h0*4|0):5+(h0*6|0));f=clamp(f,1,40);const hsr=f0<0/* həyət hasarı */,H=hsr?2.2+h0*.3:b.kd&&f<=2?f*3.2+.25:Math.max(oldC?0:4.5,f*(b.hs?4.1:3.2)+.5),dc=hyp(cx-C0.x,cz-C0.z),h1=osmHash(cz,cx);
    /* Bakı tipi: İçərişəhər → neft bumu (mərkəz, alçaq) → Stalin dövrü → sovet panel → yeni qüllələr/şüşə */
    const wc=inWC(cx,cz),k=b.hs?'neft':hsr||b.kd&&f<=2||b.kd&&ar<330?'kend':wc?(f>16?'modern':'stalin'):oldC?'icheri':b.av&&(f>2||avD(cx,cz)<62)?(f<=9?(h1<.78?'stalin':'sov'):f<=16?(h1<.4?'stalin':'modern'):h1<.5?'modern':'glass'):f<=2&&dc>1500?'icheri':f<=5?(dc<1700?'neft':h1<.5?'stalin':'sov'):f<=9?(dc<1300?(h1<.6?'stalin':'neft'):h1<.7?'sov':'stalin'):f<=16?(h1<.55?'sov':'modern'):(h1<.65?'modern':'glass'),kc=k+'|'+Math.floor(cx/450)+'|'+Math.floor(cz/450),d=D[kc]||(D[kc]={p:[],n:[],c:[],u:[],s:[],i:[],j:[]});
    if(hsr)col.setHSL(.11,.12,.8+h0*.18);else if(k=='kend')col.setHSL(...KDC[h1*8|0]);else if(k=='icheri')col.setHSL(.1,.3+h0*.1,.82+h0*.12);else if(wc)col.setHSL(.1,.1+h0*.08,.94+h0*.06);else if(k=='neft'||k=='stalin')col.setHSL(.1+h0*.025,.18+h0*.22,.86+h0*.12);else if(k=='glass')col.setHSL(.53,.1+h0*.1,.82+h0*.12);else col.setHSL(.08+h0*.05,.05+h0*.12,.86+h0*.12);roof.setHSL(.07,.12,.42+h0*.15);const ph=k=='kend'&&!hsr&&ar<360&&ar>.78*bw*bd&&h0<.86;cor.copy(col).multiplyScalar(1.08);
    let sa=0;for(let i=0;i<n;i++){const a=P_[i],c=P_[(i+1)%n];sa+=a[0]*c[1]-c[0]*a[1]}const cw=sa>0;let U=0;
    for(let i=0;i<n;i++){const a=P_[cw?i:(n-i)%n],c=P_[cw?(i+1)%n:(n-i-1+n)%n],L=hyp(c[0]-a[0],c[1]-a[1]);if(L<.05)continue;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L,u0=(2560-U)/25.6,u1=(2560-U-L)/25.6,v1=H/25.6;U+=L;
      /* mağaza yalnız küçəyə baxan divardadır, həyət tərəfi adi mənzil divarıdır */let sF=[0,0,0],sP=0;if(k!='icheri'&&k!='glass'&&k!='kend'){sF=shFit(L);const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2,r=near(mx,mz,1),h=osmHash(mx,mz),st=r&&r.e<17&&((r.x-mx)*nx+(r.z-mz)*nz)>.5*r.d,hw=r?r.s.half:0;sP=shPack(st&&h<(b.hs?1:k=='sov'?.45:.6)+(hw>=6?.3:0)?1:2,h*997%60|0,sF[0])}
      const v0=hsr?.877:0,V4=[[a[0],0,a[1],u0,v0,sF[2],sP],[c[0],0,c[1],u1,v0,sF[1],sP],[c[0],H,c[1],u1,v1+v0,sF[1],sP],[a[0],H,a[1],u0,v1+v0,sF[2],sP]];quad(d,V4,nx,0,nz,col,d.i)
      if(!hsr&&(k=='neft'||k=='stalin'||k=='icheri')){/* karniz: yuxarıda çıxıntılı daş zolaq + parapet */const o=k=='icheri'?.15:.4,y0=H-.5,y1=H+(k=='icheri'?.5:.9),ax=a[0]+nx*o,az=a[1]+nz*o,bx=c[0]+nx*o,bz=c[1]+nz*o;
        quad(d,[[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az]].map(v=>[...v,.002,.998]),nx,0,nz,cor,d.j);dk.copy(cor).multiplyScalar(.7);quad(d,[[a[0],y0,a[1]],[ax,y0,az],[bx,y0,bz],[c[0],y0,c[1]]].map(v=>[...v,.002,.998]),0,-1,0,dk,d.j)}}
    if(ph){/* dörd yamaclı dam: çıxıntılı, rəngli dəmir və ya şifer */roof.setHex(KDR[h1*97%8|0]);const co=Math.cos(br),si=Math.sin(br),W_=bw/2+.45,D_=bd/2+.45,S_=Math.min(W_,D_),rh=Math.min(2.3,S_*.5),y=H-.12,at=(a,f,Y)=>[cx+a*co+f*si,Y,cz-a*si+f*co,0,0],A=at(-W_,-D_,y),B=at(W_,-D_,y),C=at(W_,D_,y),E=at(-W_,D_,y),lx=W_>D_,p=lx?at(-(W_-S_),0,y+rh):at(0,-(D_-S_),y+rh),q=lx?at(W_-S_,0,y+rh):at(0,D_-S_,y+rh);
      const face=(V,a,f)=>{const m=Math.hypot(S_,rh),h=rh/m,nx=(a*co+f*si)*h,nz=(-a*si+f*co)*h,ny=S_/m,[P0,P1,P2]=V,ux=P2[0]-P0[0],uy=P2[1]-P0[1],uz=P2[2]-P0[2],vx=P1[0]-P0[0],vy=P1[1]-P0[1],vz=P1[2]-P0[2];if((uy*vz-uz*vy)*nx+(uz*vx-ux*vz)*ny+(ux*vy-uy*vx)*nz<0)V.reverse();quad(d,V,nx,ny,nz,roof,d.i)};
      face([A,B,lx?q:p,p],0,-1);face([E,C,q,lx?p:q],0,1);face([A,E,lx?p:q,p],-1,0);face([B,C,q,lx?q:p],1,0)}
    const tri=ph&&n<5?[]:T.ShapeUtils.triangulateShape(P_.map(q=>new T.Vector2(q[0],q[1])),[]);if(tri.length){const o=d.p.length/3;for(const q of P_){d.p.push(q[0],H,q[1]);d.n.push(0,127,0,0);d.c.push(roof.r*255,roof.g*255,roof.b*255);d.u.push(0,0);d.s.push(0,0)}for(const t of tri){const A=P_[t[0]],B_=P_[t[1]],C=P_[t[2]],cr=(B_[0]-A[0])*(C[1]-A[1])-(B_[1]-A[1])*(C[0]-A[0]);cr>0?d.i.push(o+t[0],o+t[2],o+t[1]):d.i.push(o+t[0],o+t[1],o+t[2])}}
    /* toqquşma qutusu yola çıxmasın: qeyri-düzbucaqlı binalarda qutunu kiçilt */
    {let w_=bw,d_=bd;const c_=Math.cos(br),s_=Math.sin(br);for(let it=0;it<8;it++){let bad=false;for(const u of[-1,0,1])for(const v of[-1,0,1]){if(!u&&!v)continue;const a=u*w_/2,f=v*d_/2,X_=cx+a*c_+f*s_,Z_=cz-a*s_+f*c_,q=near(X_,Z_,1);if(q&&q.e<.4||inJ(X_,Z_)){bad=true;break}}if(!bad)break;w_*=.85;d_*=.85}cBox(cx,cz,w_,d_,br);if(hsr)continue;
     /* qutudan kənarda qalan, yola baxan divarlar: maşın və piyada görünən divarın içinə girməsin */for(let i=0;i<n;i++){const a=P_[i],c=P_[(i+1)%n],L=hyp(c[0]-a[0],c[1]-a[1]);if(L<1.2)continue;const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,sg=cw?-1:1,mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;let out=false,rd=99,bad=false;for(const t of[.1,.5,.9]){const x=a[0]+ux*L*t,z=a[1]+uz*L*t,dx=x-cx,dz=z-cz,q=near(x,z,1);if(Math.abs(dx*c_-dz*s_)<w_/2-.5&&Math.abs(dx*s_+dz*c_)<d_/2-.5||Math.abs(dx*c_-dz*s_)>w_/2+.35||Math.abs(dx*s_+dz*c_)>d_/2+.35)out=true;if(q){rd=Math.min(rd,q.e);if(q.e<.4)bad=true}if(inJ(x,z))bad=true}if(!out||bad||rd>9)continue;cBox(mx-uz*sg*-.45,mz+ux*sg*-.45,L,.9,Math.atan2(-uz,ux));nWall++}}}
  for(const k in D){yield;const d=D[k];if(!d.p.length)continue;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(d.n),4,true));g.setAttribute('color',new T.BufferAttribute(new Uint8ClampedArray(d.c),3,true));g.setAttribute('uv',new T.Float32BufferAttribute(d.u,2));g.setAttribute('aSh',new T.Float32BufferAttribute(d.s,2));g.setIndex([...d.i,...d.j]);g.computeBoundingSphere();
    const m=new T.InstancedMesh(g,MAT[k.split('|')[0]],1);m.setMatrixAt(0,new T.Matrix4);m.setColorAt(0,new T.Color(1,1,1));m.castShadow=m.receiveShadow=true;m.frustumCulled=true;m.userData.n0=d.i.length;OSMM.push(m);cityAdd(m)}
  return kept};
/* rayon faylları: onda bir vahid, nöqtələr əvvəlkindən fərqlə */const osmDec=J=>{for(const b of J){let x=b[2],z=b[3];for(let i=2;i<6;i++)b[i]/=10;b[6]/=1000;for(let i=7;i<b.length;i+=2){x+=b[i];z+=b[i+1];b[i]=x/10;b[i+1]=z/10}if(inAV(b[2],b[3]))b.av=1}return J};
let osmN=0;fetch('osm/center.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{for(const h of OSMR.hist||[]){const p=h.p;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}/* toqquşma üçün künc-künc deyil, ən uzun tərəf üzrə qutu */let L=0,r=0;for(let i=0;i<p.length;i++){const a=p[i],c=p[(i+1)%p.length],l=hyp(c[0]-a[0],c[1]-a[1]);if(l>L){L=l;r=Math.atan2(-(c[1]-a[1]),c[0]-a[0])}}let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;const co=Math.cos(r),si=Math.sin(r);for(const q of p){const u=q[0]*co-q[1]*si,v=q[0]*si+q[1]*co;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}const um=(u0+u1)/2,vm=(v0+v1)/2;j.push(Object.assign([h.f,400,um*co+vm*si,-um*si+vm*co,u1-u0,v1-v0,r,...p.flat()],{hs:1}))}return jobG(osmBuild(j.filter(b=>b.hs||!inPoly(OZ2,b[2],b[3]))))}).then(n=>{osmN=n;return fetch('osm/avenue.json')}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{for(const b of j)b.av=1;return jobG(osmBuild(j))}).then(n=>{osmN+=n}).catch(e=>console.warn('osm',e)).finally(()=>ldStep());
/* qoşulan rayonların binaları: oyunçuya yaxın olan əvvəl yüklənir, oyunu gözlətmir */const osmF=async f=>{try{const r=await fetch('osm/'+f+'.json');if(!r.ok)throw 0;const C=new Map;for(const b of osmDec(await r.json())){if(f=='zabrat')b.kd=1;const k=Math.floor(b[2]/450)+'|'+Math.floor(b[3]/450);if(!C.has(k))C.set(k,[]);C.get(k).push(b)}/* xana-xana, yaxından uzağa */while(C.size){let bk,bd=1e9;for(const k of C.keys()){const [i,j]=k.split('|'),d=hyp(i*450+225-pl.x,j*450+225-pl.z);if(d<bd){bd=d;bk=k}}const l=C.get(bk);C.delete(bk);osmN+=await jobG(osmBuild(l))}}catch(e){console.warn('osm',f,e);return false}return true},
 osmZ=async()=>{const L=[['gnc-nar',-100,-400],['agseher-xetai',1300,0],['koroglu',1300,-1700]].sort((a,b)=>hyp(a[1]-pl.x,a[2]-pl.z)-hyp(b[1]-pl.x,b[2]-pl.z));for(const [f] of L)await osmF(f);osmZd=true},
 /* Zabrat mərkəzdən uzaqdır: binaları yalnız oyunçu ora yaxınlaşanda yüklənir, qalan vaxt yaddaş tutmur */osmZab=()=>{if(osmZs||!osmZd||pl.x<1500||pl.x>6100||pl.z>-1700||pl.z<-7700)return;osmZs=1;osmF('zabrat').then(ok=>{if(!ok)setTimeout(()=>{osmZs=0},2e4)})};let osmZd=false,osmZs=0;

/* ---------- MƏKANLAR ---------- */
const LM=new G,GL2=new G,M=(k,f)=>{const p=PL(k);f(p.x,p.z)};
const surf=(nu,nv,f,mat)=>{const g=new T.PlaneGeometry(1,1,nu,nv),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++){const p=f(u.getX(i),u.getY(i));a.setXYZ(i,p[0],p[1],p[2])}g.computeVertexNormals();const m=new T.Mesh(g,mat);m.castShadow=true;scene.add(m);return m};
/* İçərişəhər qala divarı: real yeri İstiqlaliyyət küçəsi (F1 "qala hissəsi") boyunca, köhnə şəhər tərəfində; Qoşa Qala və Şamaxı darvazaları açıqdır. Şərq və cənub divarları real olaraq demək olar qalmayıb */
/* İçərişəhər divarının real xətti (Overture/OSM), içəri normalı köhnə şəhərə baxır; darvazalarda boşluq qalır */
const OWP=(OSMR.wall||[]).map(q=>({x:q[0],z:q[1]})),OLDC=(OSMR.old||[]).map(q=>({x:q[0],z:q[1]})),OGATE=OSMR.gates||[];
const OWALL=(()=>{const o=PL('old'),out=[];let c=0;for(let i=0;i<OWP.length-1;i++){const a=OWP[i],b=OWP[i+1],L=hyp(b.x-a.x,b.z-a.z),dx=(b.x-a.x)/L,dz=(b.z-a.z)/L;let nx=-dz,nz=dx;if((o.x-a.x)*nx+(o.z-a.z)*nz<0){nx=-nx;nz=-nz}
  const n=Math.max(1,Math.round(L/4.6));for(let k=0;k<n;k++){const t=(k+.5)/n*L;out.push({x:a.x+dx*t,z:a.z+dz*t,dx,dz,nx,nz,l:L/n+.5,s:c+t})}c+=L}return out})();
const inOld=(x,z)=>OLDC.length>2&&inPoly(OLDC,x,z);
const owD=(x,z)=>{let b=1e9;for(const q of OWALL)b=Math.min(b,hyp(q.x-x,q.z-z));return b};
M('old',()=>{const gt=q=>OGATE.find(g=>hyp(q.x-g[0],q.z-g[1])<4.2+g[2]*2.4);let lt=-9;
  OWALL.forEach((q,i)=>{if(gt(q))return;const r=Math.atan2(-q.nz,q.nx),c1=i%3?0xd2b27c:0xccab74;LM.box(q.x,0,q.z,2.6,.9,q.l+.2,0xb9975f,{r});LM.box(q.x,.9,q.z,2.2,7.1,q.l,c1,{r,w2:1.9});/* dişlər küçə tərəfdə */for(const k of[-1,0,1])LM.box(q.x-q.nx*.75+q.dx*k*q.l/3,8,q.z-q.nz*.75+q.dz*k*q.l/3,.6,1.2,q.l/3*.62,0xdcbd88,{r});cBox(q.x,q.z,3,q.l+.4,r);
    if(q.s-lt>13.5&&!OGATE.some(g=>hyp(q.x-g[0],q.z-g[1])<13)){lt=q.s;const x=q.x-q.nx*1.2,z=q.z-q.nz*1.2;LM.cyl(x,0,z,3.3,1,0xb9975f,{n:14});LM.cyl(x,1,z,3.05,9.2,0xc9a970,{n:14,r2:2.85});for(let k=0;k<9;k++){const a=k/9*6.283;LM.box(x+Math.cos(a)*2.6,10.2,z+Math.sin(a)*2.6,.6,1.2,1,0xdcbd88,{r:-a})}cCir(x,z,3.1)}});
  /* darvazalar: yan bürclər və tağ; Qoşa qalada iki yanaşı keçid */
  for(const [gx,gz,n] of OGATE){let q=OWALL[0],b=1e9;for(const w of OWALL){const d=hyp(w.x-gx,w.z-gz);if(d<b){b=d;q=w}}const r=Math.atan2(-q.nz,q.nx),W=n*5.6,at=u=>[q.x+q.dx*u,q.z+q.dz*u];
    for(const sd of[-1,1]){const [x,z]=at(sd*(W/2+2.6));LM.cyl(x,0,z,2.9,1,0xb9975f,{n:14});LM.cyl(x,1,z,2.7,10.6,0xc9a970,{n:14,r2:2.55});for(let k=0;k<8;k++){const a=k/8*6.283;LM.box(x+Math.cos(a)*2.3,11.6,z+Math.sin(a)*2.3,.6,1.2,1,0xdcbd88,{r:-a})}cCir(x,z,2.9)}
    for(let i=0;i<n;i++){const u=(i-(n-1)/2)*5.6,[x,z]=at(u);LM.box(x,6.9,z,2.6,2.6,5.7,0xd2b27c,{r});for(const sd of[-1,1]){const [a,c]=at(u+sd*2.05);LM.box(a,4.6,c,2.6,2.4,1.7,0xd2b27c,{r});const [e,f]=at(u+sd*1.35);LM.box(e,5.9,f,2.55,1.1,1.1,0xccab74,{r})}for(const k of[-1,0,1]){const [a,c]=at(u+k*1.8);LM.box(a-q.nx*.7,9.5,c-q.nz*.7,.6,1.2,1.1,0xdcbd88,{r})}}
    if(n>1){const [x,z]=at(0);LM.box(x,0,z,2.8,7,1,0xc9a970,{r});cBox(x,z,2.8,1,r)}}});
/* İstiqlaliyyətdəki tarixi binalar (real kontur): pilyastrlar, künc köşkləri, qübbələr */
for(const h of OSMR.hist||[]){const p=h.p,n=p.length,H=h.f*4.1+.5,st=h.t==2?0xdcbf96:h.t==3?0xeedaa6:0xe6d3ab,dk=h.t==2?0xb3805c:0xcdb586;let A=0;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}const sg=A>0?1:-1,ed=p.map((a,i)=>{const b=p[(i+1)%n],l=hyp(b[0]-a[0],b[1]-a[1])||1;return{a,b,l,ux:(b[0]-a[0])/l,uz:(b[1]-a[1])/l,nx:(b[1]-a[1])/l*sg,nz:-(b[0]-a[0])/l*sg}});
  const dome=(x,z,r,y,col)=>{LM.cyl(x,y,z,r*1.06,r*.5,st,{n:12});let yy=y+r*.5;for(let k=0;k<4;k++){const a=k/4*1.5708,b=(k+1)/4*1.5708;LM.cyl(x,yy,z,r*Math.cos(a),r*1.15*(Math.sin(b)-Math.sin(a)),col,{n:12,r2:Math.max(.12,r*Math.cos(b))});yy+=r*1.15*(Math.sin(b)-Math.sin(a))}LM.cyl(x,yy,z,.14,1.5,0xc9a24a,{n:5,r2:.03})};
  for(const e of ed){if(e.l<5)continue;const m=Math.max(1,Math.round(e.l/3.2)),r=-Math.atan2(e.uz,e.ux);for(let k=0;k<=m;k++){const x=e.a[0]+e.ux*e.l*k/m+e.nx*.18,z=e.a[1]+e.uz*e.l*k/m+e.nz*.18;LM.box(x,0,z,.62,H-.4,.5,st,{r});LM.box(x,H-1.3,z,.95,.55,.75,dk,{r})}
    LM.box((e.a[0]+e.b[0])/2+e.nx*.2,4,(e.a[1]+e.b[1])/2+e.nz*.2,e.l,.35,.7,dk,{r});if(e.l>14){/* fronton */const x=(e.a[0]+e.b[0])/2+e.nx*.3,z=(e.a[1]+e.b[1])/2+e.nz*.3;LM.box(x,H+.4,z,6.4,2.4,1,st,{r,w2:1.2});LM.box(x+e.nx*.4,0,z+e.nz*.4,3.2,4.2,.7,dk,{r});LM.box(x+e.nx*.65,0,z+e.nz*.65,2,3.4,.5,0x4a3324,{r})}}
  /* uzun fasadın ucları = künc köşkləri */const L=ed.slice().sort((a,b)=>b.l-a.l)[0];if(h.t==2){const x=(L.a[0]+L.b[0])/2-L.nx*3,z=(L.a[1]+L.b[1])/2-L.nz*3,r=-Math.atan2(L.uz,L.ux);LM.box(x,H,z,6,5,6,st,{r});LM.box(x,H+5,z,6.8,.6,6.8,dk,{r});dome(x,z,2.6,H+5.6,0x7d6a5c)}
  for(const [q,o] of[[L.a,1],[L.b,-1]]){const x=q[0]+L.ux*2.1*o-L.nx*2.1,z=q[1]+L.uz*2.1*o-L.nz*2.1;if(h.t==3)LM.cyl(x+L.nx,0,z+L.nz,3.6,H+1.6,st,{n:16});dome(x+(h.t==3?L.nx:0),z+(h.t==3?L.nz:0),h.t==3?3.3:2,H+(h.t==3?1.6:.4),h.t==3?0xb9a06a:0x8b7766)}}
let flag;M('flag',(x,z)=>{LM.cyl(x,0,z,10,3,0xe8dcc4,{n:8,r2:7});LM.cyl(x,3,z,1.5,118,0xf1f1f1,{n:10,r2:.8});cCir(x,z,9);
  const t=tex(cv(384,192,(g,w,h)=>{g.fillStyle='#0092bc';g.fillRect(0,0,w,h/3);g.fillStyle='#e4002b';g.fillRect(0,h/3,w,h/3);g.fillStyle='#00af66';g.fillRect(0,2*h/3,w,h/3);g.fillStyle='#fff';g.beginPath();g.arc(184,96,27,0,7);g.fill();g.fillStyle='#e4002b';g.beginPath();g.arc(191,96,22,0,7);g.fill();g.fillStyle='#fff';g.beginPath();for(let i=0;i<16;i++){const a=i/16*6.2832,r=i%2?7:15;g.lineTo(214+Math.cos(a)*r,96+Math.sin(a)*r)}g.fill()}));
  flag=new T.Mesh(new T.PlaneGeometry(56,28,20,4).translate(28.5,0,0),new T.MeshLambertMaterial({map:t,side:2,emissiveMap:t,emissive:0x555555}));flag.position.set(x,106,z);flag.rotation.y=.5;scene.add(flag)});
for(const r of RBS){LM.cyl(r.x,0,r.z,r.ri,.45,0xe8e4da,{n:72,alt:0xc0392b});LM.cyl(r.x,.45,r.z,r.ri-.45,.04,0x5c8a3c,{n:72});LM.cyl(r.x,.45,r.z,r.ri-1,1.1,0x3f6e2f,{n:72,open:1});LM.cyl(r.x,.45,r.z,r.ri-2.2,1.1,0x3f6e2f,{n:72,open:1});LM.cyl(r.x,1.55,r.z,r.ri-1,.02,0x4d7f37,{n:72,r2:r.ri-2.2,open:1});LM.cyl(r.x,.47,r.z,r.ri-3,.05,0x6f9a45,{n:48});for(let i=0;i<28;i++){const a=i/28*6.2832;LM.cyl(r.x+Math.cos(a)*(r.ri-3.2),.45,r.z+Math.sin(a)*(r.ri-3.2),.7,.55,i%2?0xd8486a:0xf0c23a,{n:6,r2:.3})}cCir(r.x,r.z,r.ri)}
// Xəzərdə neft buruqları və gəmilər
for(const [la,lo,s] of[[.352,.868,1],[.345,.887,1.2],[.356,.9,.8]]){const p=P(la,lo);for(const a of[-6,6])for(const b of[-6,6])LM.box(p.x+a,0,p.z+b,1,9,1,0x5b4a44);LM.box(p.x,9,p.z,18,2,16,0x8b5b3d);LM.box(p.x,11,p.z,7,30*s,7,0x6b5148,{w2:1.4,d2:1.4})}
for(const [la,lo] of[[.3685,.862],[.359,.850],[.364,.878]]){const p=P(la,lo);LM.box(p.x,.2,p.z,26,3.5,7,0xb5382c,{r:.4});LM.box(p.x,3.7,p.z,12,4,5.4,0xf3f1ea,{r:.4});LM.box(p.x+1,7.7,p.z,4,4,3,0xf3f1ea,{r:.4})}
/* Bulvar və metro piramidaları (bulvar.js) */
const BK={rgM,edges,mtr:MTR,T,G,scene,D:BD,MAT,glow,time,near,coastD,onLand,onPier,inPoly,trackD,cBox,cCir,RS,reserved,free2,prop,put,TY,lampP,lampH,seatTree,menuClear,flat,wL,tGrass,tPlaza,FL,cv,tex,glowMat,facade,hyp,lerp,clamp,PL,PLACES,inJ,raceHide,along,wStalin,RBS,hitCol:(x,z,r)=>{for(let i=Math.floor((x-r)/CC);i<=Math.floor((x+r)/CC);i++)for(let j=Math.floor((z-r)/CC);j<=Math.floor((z+r)/CC);j++)for(const o of colH.get(i*4096+j)||[])if(hyp(o.x-x,o.z-z)<r+(o.r||Math.max(o.hw,o.hd)))return true;return false},touch:CTO},BVR=window.BULVAR(BK);MTR.done();/* xüsusi binalar (binalar.js) */const BNR=window.BINALAR(BK,BVR.kit,BNA,window.OSMR||{},P,LAND);const EACH=[];if(window.PROSPEKT)window.PROSPEKT({...BK,inGS,GS,gsHs,road:AVR,roadAt,ROADM,each:EACH},BVR.kit,window.AVB||{});
for(const [g,k] of[[LM,.22],[GL2,.5]])cityCut(g.geo(),glowMat(k,{side:2}),false);

/* instansları qur */
const castM=[];
for(const [k,l] of inst){const t=k.split('|')[0],ty=TY[t],g=new T.BufferGeometry();for(const a in ty.geo.attributes)g.setAttribute(a,ty.geo.attributes[a]);
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const i of l){x0=Math.min(x0,i[0]);x1=Math.max(x1,i[0]);z0=Math.min(z0,i[2]);z1=Math.max(z1,i[2])}
  g.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,20,(z0+z1)/2),hyp(x1-x0,z1-z0)/2+60);
  const m=new T.InstancedMesh(g,ty.m||MAT[ty.mat],l.length);l.forEach((i,n)=>{i.m=m;i.i=n;dm.position.set(i[0],i[1],i[2]);dm.rotation.set(0,i[3],0);dm.scale.set(i[4],i[5],i[6]);dm.updateMatrix();m.setMatrixAt(n,dm.matrix);if(i[7])m.setColorAt(n,i[7])});
  /* LOD məsafəsi köhnə kürə ilə, kadrdan kənarda atılma isə dəqiq ölçülü kürə ilə */const cs=g.boundingSphere;{ty.geo.boundingBox||ty.geo.computeBoundingBox();const bb=ty.geo.boundingBox;let yt=0,wd=0;for(const i of l){yt=Math.max(yt,i[1]+bb.max.y*i[5]);wd=Math.max(wd,hyp(Math.max(bb.max.x,-bb.min.x)*i[4],Math.max(bb.max.z,-bb.min.z)*i[6]))}g.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,yt/2,(z0+z1)/2),hyp(hyp(x1-x0,z1-z0)/2+wd,yt/2)+3)}m.frustumCulled=true;
  m.castShadow=true;m.receiveShadow=!!ty.mat;m.userData.c=cs;m.userData.small=!ty.mat;cityAdd(m);castM.push(m);
  if(ty.lod){const lg2=new T.BufferGeometry();for(const a in ty.lod.attributes)lg2.setAttribute(a,ty.lod.attributes[a]);lg2.boundingSphere=g.boundingSphere;const ml=new T.InstancedMesh(lg2,m.material,l.length);ml.instanceMatrix=m.instanceMatrix;if(m.instanceColor)ml.instanceColor=m.instanceColor;ml.receiveShadow=m.receiveShadow;ml.castShadow=true;ml.visible=false;ml.frustumCulled=true;m.userData.lod=ml;cityAdd(ml);/* detallı model yalnız kameraya yaxın binalar üçün: sıxılmış ayrıca bufer */const hi=new T.InstancedMesh(g,m.material,l.length);if(m.instanceColor)hi.setColorAt(0,new T.Color);hi.castShadow=true;hi.receiveShadow=m.receiveShadow;hi.frustumCulled=true;hi.count=0;hi.visible=false;m.userData.hi=hi;cityAdd(hi)}}
const dot=tex(cv(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.2,'#ffffffaa');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)}));
const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lampP,3));const lamps=new T.Points(lg,new T.PointsMaterial({map:dot,color:0xffc877,size:7,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8}));scene.add(lamps);
/* halo kameraya yaxınlaşanda sönür: yoxsa lampanın altından keçəndə bütün ekranı, maşını da ağardırdı */lamps.material.onBeforeCompile=q=>{q.vertexShader='varying float vNr;\n'+q.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvNr=smoothstep(7.,24.,-mvPosition.z);');q.fragmentShader='varying float vNr;\n'+q.fragmentShader.replace('#include <output_fragment>','diffuseColor.a*=vNr;\n#include <output_fragment>')};
/* gecə: hər işıq dirəyinin altında yolda isti işıq ləkəsi (additiv, yalnız kameraya yaxın 420 dirək; real işıq mənbəyi yoxdur, FPS-ə zərər vermir) */
const poolT=tex(cv(256,256,g=>{const r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'#ffffff');r.addColorStop(.16,'#ffffffe0');r.addColorStop(.36,'#ffffff8c');r.addColorStop(.58,'#ffffff3c');r.addColorStop(.8,'#ffffff12');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,256,256);
  /* kənarları düz dairə olmasın: yumşaq nizamsız ləkələr silinir */g.globalCompositeOperation='destination-out';let q=7;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let k=0;k<70;k++){const a=rn()*6.283,d=40+rn()*80,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,R=10+rn()*26,h=g.createRadialGradient(x,y,0,x,y,R);h.addColorStop(0,'rgba(0,0,0,'+(.12+rn()*.18)+')');h.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=h;g.fillRect(x-R,y-R,2*R,2*R)}}));
const POOLN=420,poolM=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:poolT,color:new T.Color().setRGB(1.2,.8,.42),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}),POOLN);poolM.frustumCulled=false;poolM.count=0;poolM.renderOrder=-9;scene.add(poolM);
/* yaş yolda işıq əksləri: lampa və maşın işığından kameraya tərəf uzanan parıltı. Əvvəlki RFC yer maşınlar, qalanı lampalar üçündür */
const RFC=28,RFN=RFC+110,rfP=new Float32Array(RFN*4),rfC=new Float32Array(RFN*3),rfG=new T.InstancedBufferGeometry,rfU={uA:{value:0},uT:time};rfG.setIndex([0,2,1,0,3,2]);rfG.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));for(const [k,a,n] of[['aP',rfP,4],['aC',rfC,3]])rfG.setAttribute(k,new T.InstancedBufferAttribute(a,n).setUsage(T.DynamicDrawUsage));
const refM=new T.Mesh(rfG,new T.ShaderMaterial({uniforms:rfU,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:2,vertexShader:`attribute vec4 aP;attribute vec3 aC;varying vec2 vQ,vW;varying vec3 vC;
void main(){vec2 c=cameraPosition.xz,d=aP.xz-c;float D=max(length(d),.1),h=max(cameraPosition.y,.6);d/=D;float m=D*h/(h+aP.y),hl=min(m*.42,1.2+aP.y*1.7+D*.05),w=aP.w*(.3+D*.011);
vQ=position.xz;vec2 p=c+d*(m+position.z*hl)+vec2(d.y,-d.x)*position.x*w;vW=p;vC=aC*smoothstep(8.,17.,m)*(1.-smoothstep(130.,230.,D));gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.075,p.y,1.);}`,fragmentShader:`uniform float uA,uT;varying vec2 vQ,vW;varying vec3 vC;
void main(){float e=1.-vQ.y*vQ.y,n=.72+.28*sin(vW.x*3.1+uT*2.3+sin(vW.y*2.7))*sin(vW.y*4.3-uT*1.7);float x=vQ.x+.12*sin(vW.x*2.+vW.y*3.+uT*2.);gl_FragColor=vec4(vC*uA*e*e*n*exp(-x*x*7.)*(1.-vQ.x*vQ.x),1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));refM.frustumCulled=false;refM.renderOrder=-7;refM.visible=false;scene.add(refM);
/* yaxın maşınların arxa (qırmızı) və ön (ağ) işıqları */
const refCars=()=>{const cx=cam.position.x,cz=cam.position.z,e=cam.matrixWorld.elements;let n=0;for(const c of tr){if(n>=RFC-1)break;if(!c.on||(c.y||0)<-.5)continue;const dx=c.x-cx,dz=c.z-cz,d=hyp(dx,dz);if(d>110||dx*e[8]+dz*e[10]>0)continue;const fx=Math.sin(c.h),fz=Math.cos(c.h),bk=fx*dx+fz*dz>0,o=n*4,q=n*3;rfP[o]=c.x+fx*(bk?-2.2:2.2);rfP[o+1]=.7;rfP[o+2]=c.z+fz*(bk?-2.2:2.2);rfP[o+3]=1.5;rfC[q]=bk?1.1:.9;rfC[q+1]=bk?.05:.88;rfC[q+2]=bk?.03:.8;n++}
  for(let i=n;i<RFC;i++)rfC[i*3]=rfC[i*3+1]=rfC[i*3+2]=0;rfG.attributes.aP.needsUpdate=rfG.attributes.aC.needsUpdate=true};
/* sıx dirəklərin (qısa məhəllə, yaxın kəsişmələr) ləkələri üst-üstə düşüb yolu ağartmasın: hər ləkə qonşularının sayına görə zəiflədilir */
const poolDn=[],poolD=i=>{if(poolDn[i]===undefined){const x=lampP[i*3],z=lampP[i*3+2];let q=0;for(let j=0;j<lampP.length;j+=3){const dx=lampP[j]-x,dz=lampP[j+2]-z;if(dx<45&&dx>-45&&dz<45&&dz>-45)q+=(lampS[j/3]?.42:1)*Math.exp(-(dx*dx+dz*dz)/420)}poolDn[i]=Math.min(1,1.9/q)}return poolDn[i]};
let poolX=1e9,poolZ=1e9;const poolY=new T.Vector3(0,1,0),poolQ=new T.Matrix4,poolS=new T.Vector3,poolP=new T.Vector3,poolR=new T.Quaternion;
/* Bulvarın və metro meydançalarının açıq rəngli səkisi gecə ağarmasın */const PYP=PLACES.filter(p=>p.pyr),poolK=(x,z,y)=>y<5.2||PYP.some(p=>hyp(p.x-x,p.z-z)<45)||inBV(x,z)?.3:1,poolCl=new T.Color;poolM.setColorAt(0,poolCl);const poolUpd=force=>{const cx=cam.position.x,cz=cam.position.z;if(!force&&hyp(cx-poolX,cz-poolZ)<30)return;poolX=cx;poolZ=cz;const L=[];for(let i=0;i<lampP.length;i+=3){const dx=lampP[i]-cx,dz=lampP[i+2]-cz,d=dx*dx+dz*dz;if(d<3e5)L.push([d,i])}L.sort((a,b)=>a[0]-b[0]);const n=Math.min(POOLN,L.length);
  for(let k=0;k<n;k++){const i=L[k][1],y=lampP[i+1],sm=lampS[i/3],R=sm?17:y>7?27:19;poolP.set(lampP[i],.07,lampP[i+2]);poolS.set(R*1.45,1,R);poolR.setFromAxisAngle(poolY,lampH[i/3]??0);poolM.setMatrixAt(k,poolQ.compose(poolP,poolR,poolS));poolM.setColorAt(k,poolCl.setScalar(poolK(lampP[i],lampP[i+2],y)*(sm?.42:1)*poolD(i/3)))}for(let k=0;k<RFN-RFC;k++){const o=(RFC+k)*4,q=(RFC+k)*3;if(k<n){const i=L[k][1],sm=lampS[i/3]?.5:1;rfP[o]=lampP[i];rfP[o+1]=lampP[i+1];rfP[o+2]=lampP[i+2];rfP[o+3]=1.1;rfC[q]=.95*sm;rfC[q+1]=.6*sm;rfC[q+2]=.28*sm}else rfC[q]=rfC[q+1]=rfC[q+2]=0}poolM.count=n;poolM.instanceMatrix.needsUpdate=true;if(poolM.instanceColor)poolM.instanceColor.needsUpdate=true};
// ad lövhələri
const tagP=[],tags=PLACES.map(p=>{const c=cv(512,96,g=>{g.font='700 46px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';const w=Math.min(500,g.measureText(p.name).width+44);g.fillStyle='#1557b0';g.fillRect(256-w/2,10,w,72);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(256-w/2+5,15,w-10,62);g.fillStyle='#fff';g.textAlign='center';g.fillText(p.name,256,62,470)});const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false}));{/* ad yol kənarında dayanır ki, böyük binanın içində itməsin; yaxın adlar üst-üstə düşmür */const d=hyp(p.x-p.sx,p.z-p.sz)||1,n=near(p.sx,p.sz,3),tm=Math.min(.35,((n?n.s.half:6)+6)/d);let t=tm;for(let i=0;i<8&&inBN(lerp(p.sx,p.x,t),lerp(p.sz,p.z,t),12);i++)t-=tm/8;const x=lerp(p.sx,p.x,t),z=lerp(p.sz,p.z,t);let y=p.k=='m20'?28:15;for(const q of tagP)if(hyp(q.x-x,q.z-z)<24&&Math.abs(q.y-y)<5.5)y=q.y+5.6;tagP.push({x,y,z});s.position.set(x,y,z)}s.scale.set(26,4.9,1);scene.add(s);return s});

/* ---------- GÜNÜN VAXTI ---------- */
const TOD={gun:{n:'Gündüz',top:0x2a74bd,mid:0x79b4dc,hor:0xd3e2e6,sun:0xfff1d6,si:2.1,sc:0x665a44,hs:0xcfe4f7,hg:0xa8936f,hi:.95,d:[.55,.62,.42],sea:0x11657c,g:0,w:0,l:0,st:0,sp:0,gr:0x6b675f},
axsam:{n:'Qürub',top:0x35598f,mid:0xd99a7d,hor:0xffcf9c,sun:0xffb77a,si:2.3,sc:0xff8a3c,hs:0xc4b8d6,hg:0x9a745a,hi:.95,d:[.86,.36,.42],sea:0x1a5f72,g:.34,w:.32,l:.5,st:0,sp:0,gr:0x5c4c46},
gece:{n:'Gecə',top:0x070b24,mid:0x151b42,hor:0x3d3256,sun:0x9fb2ff,si:.5,sc:0x1a1f40,hs:0x6f78b5,hg:0x4a3b4c,hi:.75,d:[.4,.6,-.5],sea:0x0a1e36,g:1,w:1.1,l:1,st:1,sp:1.8,gr:0x1b1a22}};
/* körpü və tunellərin modeli */
const gsMat=glowMat(.06);const gsM=[],gsMask=[],gsLp=[];for(const g of GS){const m=new G,gl=new G,fl=new FL,ry=[],pos=[],uv=[],N_=g.p.filter(q=>Math.abs(q.s)<=g.D),up=g.kind=='up',dw=g.dw,C1=0xd6c8ab,C2=0xe6dcc6,C3=0xb9ab90,C4=0xc9c0ac;
 /* dəqiq uclar: T və D kəsikləri əlavə olunur */const at=s=>{const P_=g.p,i=clamp(Math.floor((s-P_[0].s)/3),0,P_.length-2),a=P_[i],b=P_[i+1],t=(s-a.s)/((b.s-a.s)||1);return{s,x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),fx:a.fx,fz:a.fz,rx:lerp(a.rx,b.rx,t),rz:lerp(a.rz,b.rz,t)}};
 const pt=(q,l,y)=>[q.x+q.rx*l,y,q.z+q.rz*l],H=s=>gsHs(g,s),SS=(a,b,st=3)=>{const o=[];const n=Math.max(1,Math.round((b-a)/st));for(let i=0;i<=n;i++)o.push(at(a+(b-a)*i/n));return o};
 /* lent: fn(s)->[l0,y0,l1,y1], out: normalın baxdığı tərəf [yana, yuxarı] */const rib=(G_,S_,fn,col,out)=>{for(let i=1;i<S_.length;i++){const a=S_[i-1],b=S_[i],A=fn(a.s),B=fn(b.s),p0=pt(a,A[0],A[1]),p1=pt(a,A[2],A[3]),p2=pt(b,B[2],B[3]),p3=pt(b,B[0],B[1]),mx=(p0[0]+p2[0])/2,my=(p0[1]+p2[1])/2,mz=(p0[2]+p2[2])/2;G_.q(p0,p1,p2,p3,col,[mx-a.rx*out[0]*5,my-out[1]*5,mz-a.rz*out[0]*5])}};
 const cross=(G_,s,l0,l1,y0,y1,col,dir)=>{const a=at(s);G_.q(pt(a,l0,y0),pt(a,l1,y0),pt(a,l1,y1),pt(a,l0,y1),col,[a.x-a.fx*dir*5,(y0+y1)/2,a.z-a.fz*dir*5])};
 const bx=(G_,s,l,y,w,hh,d,col,o={})=>{const a=at(s);G_.box(a.x+a.rx*l,y,a.z+a.rz*l,w,hh,d,col,{r:Math.atan2(a.fx,a.fz),...o})};
 /* yol örtüyü: həmin yolun teksturası */const road=S_=>{for(let i=1;i<S_.length;i++){const a=S_[i-1],b=S_[i],u0=clamp(.5-dw/g.W,.002,1),u1=1-u0,v=q=>q.s/12,A=pt(a,-dw,H(a.s)),B=pt(a,dw,H(a.s)),C=pt(b,dw,H(b.s)),D=pt(b,-dw,H(b.s));for(const [p,u,w] of[[A,u0,v(a)],[B,u1,v(a)],[C,u1,v(b)],[A,u0,v(a)],[C,u1,v(b)],[D,u0,v(b)]]){pos.push(...p);uv.push(u,w)}}};
 road(SS(-g.D,g.D));
 const edge=(y,l=.05)=>s=>Math.abs(H(s))>=y;let sW=g.D;while(sW>g.T&&Math.abs(H(sW))<.3)sW-=.5;let sU=g.D;if(up)while(sU>g.T&&H(sU)<GSU)sU-=.5;g.sU=sU;g.sW=sW;
 if(up){const F=SS(-sW,sW);
  for(const sd of[-1,1]){/* məhəccər */rib(m,F,s=>[sd*(dw-.3),H(s),sd*(dw-.2),H(s)+.85],C2,[-sd,0]);rib(m,F,s=>[sd*(dw-.2),H(s)+.85,sd*(dw+.06),H(s)+.85],C2,[0,1]);rib(m,F,s=>[sd*(dw+.06),H(s)-.7,sd*(dw+.06),H(s)+.85],C2,[sd,0]);rib(m,F,s=>[sd*(dw-.4),H(s)-.7,sd*(dw+.06),H(s)-.7],C4,[0,-1]);
   for(const y of[1.05,1.3]){rib(m,F,s=>[sd*(dw-.07),H(s)+y,sd*(dw-.07),H(s)+y+.07],0x6f7f8c,[-sd,0]);rib(m,F,s=>[sd*(dw-.06),H(s)+y,sd*(dw-.06),H(s)+y+.07],0x6f7f8c,[sd,0])}for(let s=-sW+1;s<sW;s+=2.4)bx(m,s,sd*(dw-.065),H(s)+.85,.06,.52,.06,0x6f7f8c);
   /* enişin yan divarı: üzlük daşı, birləşmə xətləri */for(const z of[-1,1]){const S_=z<0?SS(-sW,-sU):SS(sU,sW);rib(m,S_,s=>[sd*dw,0,sd*dw,Math.max(0,H(s)-.7)],C1,[sd,0]);rib(m,S_,s=>[sd*(dw+.05),0,sd*(dw+.05),Math.min(.45,H(s))],C3,[sd,0]);for(let s=sU+1;s<sW-3;s+=4){const h=H(s)-.75;if(h>.6)bx(m,z*s,sd*(dw+.02),.45,.06,h-.45,.1,C3)}}
   /* başlanğıcda sarı-qara xəbərdarlıq */for(const z of[-1,1])for(let i=0;i<4;i++)bx(m,z*(sW+.15),sd*(dw-.13),i*.28,.36,.28,.3,i&1?0x1c1c1e:0xf2b91c)}
  /* qutu tir */{const U=SS(-sU,sU),iw=dw*.62;rib(m,U,s=>[-dw+.4,H(s)-.7,-iw,H(s)-1.15],C4,[-.3,-1]);rib(m,U,s=>[iw,H(s)-1.15,dw-.4,H(s)-.7],C4,[.3,-1]);rib(m,U,s=>[-iw,H(s)-1.15,iw,H(s)-1.15],0xd8d0be,[0,-1])}
  for(const z of[-1,1])cross(m,z*sU,-dw,dw,0,H(sU)-.7,C1,-z);
  /* dayaqlar orta ayırıcıda: kəsişmə qutusundan kənarda */const st=[];for(let s=g.T;s<sU-7;s+=(sU-g.T)/Math.max(1,Math.round((sU-g.T)/19)))st.push(s,-s);for(const s of st){const a=at(s),h=H(s);bx(m,s,0,0,2.0,h-1.9,1.3,C2);bx(m,s,0,0,2.5,.5,1.8,C3);bx(m,s,0,h-1.9,2.4,.8,1.6,C2,{w2:dw*1.25,d2:1.6});cBox(a.x,a.z,2.1,1.4,Math.atan2(a.fx,a.fz))}
  /* işıq dirəkləri məhəccərdə, növbə ilə */let j=0;for(let s=-sW+8;s<sW-4;s+=26){const sd=j++&1?1:-1,a=at(s),y=H(s);bx(m,s,sd*(dw+.02),y+.8,.16,6.4,.16,0x3a3f45,{w2:.1,d2:.1});bx(m,s,sd*(dw-1),y+7.1,2.1,.1,.12,0x3a3f45);bx(gl,s,sd*(dw-1.9),y+7.02,.8,.08,.3,0xffe2b0);gsLp.push([a.x+a.rx*sd*(dw-3.4),a.z+a.rz*sd*(dw-3.4),s,g,sd*(dw-3.4)])}}
 else{const tn=g.kind=='tun',Tc=g.T,A1=0xcfc4ae;for(const sd of[-1,1]){for(const z of[-1,1]){const S_=z<0?SS(-sW,-Tc):SS(Tc,sW);/* divar və üst məhəccər */rib(m,S_,s=>[sd*dw,H(s),sd*dw,.9],A1,[-sd,0]);rib(m,S_,s=>[sd*(dw-.05),H(s),sd*(dw-.05),H(s)+.5],C3,[-sd,0]);rib(m,S_,s=>[sd*dw,.9,sd*(dw+.32),.9],C2,[0,1]);rib(m,S_,s=>[sd*(dw+.32),0,sd*(dw+.32),.9],C2,[sd,0]);cross(m,z*sW,sd*dw,sd*(dw+.32),0,.9,C2,z);for(let s=Tc+2;s<sW-3;s+=4)bx(m,z*s,sd*(dw-.02),H(s)+.5,.05,-H(s)+.3,.09,C3)}
   const U=SS(-Tc,Tc);rib(m,U,s=>[sd*dw,H(s),sd*dw,-.7],0xe9e4d8,[-sd,0]);rib(m,U,s=>[sd*(dw-.05),H(s),sd*(dw-.05),H(s)+.9],0x4d6f8c,[-sd,0]);rib(gl,U,s=>[sd*(dw-.06),-1.25,sd*(dw-.06),-1.02],0xffe9c4,[-sd,0])}
  rib(m,SS(-Tc,Tc),s=>[-dw,-.7,dw,-.7],0xd8d0be,[0,-1]);for(const z of[-1,1]){cross(m,z*Tc,-dw,dw,-.95,1,C2,z);cross(m,z*(Tc-.35),-dw,dw,0,1,C2,-z);const S_=z>0?SS(Tc-.35,Tc):SS(-Tc,-Tc+.35);rib(m,S_,()=>[-dw,1,dw,1],C2,[0,1]);cross(m,z*(Tc+.02),-dw,dw,-.95,-.72,0x7e7564,z)}
  /* hündürlük həddi yazısı üçün zolaq */for(const z of[-1,1])for(let i=0;i<Math.floor(dw*2/1.2);i++)cross(m,z*(Tc+.03),-dw+i*1.2,-dw+i*1.2+.6,-.95,-.75,i&1?0xf2b91c:0x1c1c1e,z);
  if(tn){/* tunelin üstü park çəmənidir */const S_=SS(-Tc+.35,Tc-.35);if(g.W!=AVW&&!g.key)fl.strip(S_,-dw-6.5,dw+6.5,1);}}
 const ob=[],gm=new T.Mesh(m.geo(),gsMat);ob.push(gm);const lm=new T.Mesh(gl.geo(),glowMat(1.6,{side:2}));ob.push(lm);
 {const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setAttribute('uv',new T.Float32BufferAttribute(uv,2));q.computeVertexNormals();const nA=q.attributes.normal;for(let i=0;i<nA.count;i++)if(nA.getY(i)<0)nA.setXYZ(i,-nA.getX(i),-nA.getY(i),-nA.getZ(i));const M_=FS.road((rgM[g.key]||rgM[g.W+'']||rgM[g.W+'b']).clone());M_.depthWrite=true;ROADM.push(M_);WETF.push([M_,M_.color.clone()]);ob.push(new T.Mesh(q,M_))}
 if(fl.p.length){const q=fl.geo();const P_=q.attributes.position;for(let i=0;i<P_.count;i++)P_.setY(i,.03);const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,P_.getX(i)*.11,P_.getZ(i)*.11);const M_=new T.MeshLambertMaterial({map:tGrass.clone(),side:2});M_.map.needsUpdate=true;FS.ground(M_,'g','(vUv/.11)');ob.push(new T.Mesh(q,M_))}
 for(const o of ob){o.castShadow=o!==lm&&(up||o!==gm);o.receiveShadow=true;scene.add(o)}const c=at(0);gsM.push({g,ob,x:c.x,z:c.z,up})}
/* yer səthi dərinliyə yazılmır, ona görə xəndəklərin ətrafı görünməz "yer" maskası ilə örtülür */
{const D_=gsM.filter(q=>!q.up),used=new Set;for(const a of D_){if(used.has(a))continue;const L=D_.filter(b=>!used.has(b)&&hyp(a.x-b.x,a.z-b.z)<400);L.forEach(b=>used.add(b));const R_=900,V2=(x,z)=>new T.Vector2(x,z),HL=[];
  /* örtük qonşu xəndəklərin də üstünə düşür: onların hamısında deşik açılır, yoxsa oradakı maşın asfaltın altında itir. Kənara düşən xəndək örtüyə tam daxil edilir */const Q={x0:a.x-R_,x1:a.x+R_,z0:a.z-R_,z1:a.z+R_},HG=new Set(L);for(let ch=true;ch;){ch=false;for(const b of D_){const g=b.g;if(HG.has(b)&&g.x0>Q.x0&&g.x1<Q.x1&&g.z0>Q.z0&&g.z1<Q.z1||g.x1<Q.x0||g.x0>Q.x1||g.z1<Q.z0||g.z0>Q.z1)continue;HG.add(b);Q.x0=Math.min(Q.x0,g.x0-20);Q.x1=Math.max(Q.x1,g.x1+20);Q.z0=Math.min(Q.z0,g.z0-20);Q.z1=Math.max(Q.z1,g.z1+20);ch=true}}const C=[V2(Q.x0,Q.z0),V2(Q.x1,Q.z0),V2(Q.x1,Q.z1),V2(Q.x0,Q.z1)];
  for(const {g} of HG)for(const z of[-1,1]){const P_=[];for(let i=0;i<=24;i++){const s=z*lerp(g.T,g.D-.5,i/24);const k=clamp((s-g.p[0].s)/3,0,g.p.length-1.001),i0=k|0,a=g.p[i0],b=g.p[i0+1],t=k-i0;P_.push([lerp(a.x,b.x,t),lerp(a.z,b.z,t),a.rx,a.rz])}HL.push([...P_.map(p=>V2(p[0]-p[2]*(g.dw+.1),p[1]-p[3]*(g.dw+.1))),...P_.reverse().map(p=>V2(p[0]+p[2]*(g.dw+.1),p[1]+p[3]*(g.dw+.1)))])}
  if(T.ShapeUtils.isClockWise(C))C.reverse();for(const h of HL)if(!T.ShapeUtils.isClockWise(h))h.reverse();const all=[C,...HL].flat(),tr=T.ShapeUtils.triangulateShape(C,HL),p=[];for(const t of tr)for(const i of t)p.push(all[i].x,-.07,all[i].y);const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(p,3));const M=new T.Mesh(q,new T.MeshBasicMaterial({colorWrite:false,side:2}));M.renderOrder=-10;scene.add(M);gsMask.push({M,x:a.x,z:a.z,L})}}
/* körpü üstündə fənər işığı */{const p=[],u=[];for(const [x,z,s,g,l] of gsLp){const n=8,R_=13;for(let i=0;i<n;i++){const P2=(k,e)=>{const ss=s-R_+2*R_*k/n,r=g.p[clamp(Math.round((ss-g.p[0].s)/3),0,g.p.length-1)],d=ss-r.s,L_=clamp(l+e*7,-g.dw+.32,g.dw-.32);return[[r.x+r.fx*d+r.rx*L_,gsHs(g,ss)+.04,r.z+r.fz*d+r.rz*L_],[(L_-l)/14+.5,k/n]]};const a=P2(i,-1),b=P2(i,1),c=P2(i+1,1),d=P2(i+1,-1);for(const q of[a,b,c,a,c,d]){p.push(...q[0]);u.push(...q[1])}}}
 if(p.length){const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('uv',new T.Float32BufferAttribute(u,2));const M_=new T.MeshBasicMaterial({map:poolT,color:poolM.material.color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:2,opacity:0,polygonOffset:true,polygonOffsetFactor:-2});const M=new T.Mesh(q,M_);M.renderOrder=-8;M.frustumCulled=false;scene.add(M);gsM.pool=M}}
let gsUg=false;const gsVis=()=>{const x=cam.position.x,z=cam.position.z,rc=mode=='yaris';for(const o of gsM)if(o.up)for(const q of o.ob)q.visible=!rc;for(const k of gsMask){const v=!rc&&hyp(k.x-x,k.z-z)<750;k.M.visible=v&&cam.position.y>-.02;for(const o of k.L)for(const q of o.ob)q.visible=v}if(gsM.pool){gsM.pool.visible=!rc&&poolM.visible;gsM.pool.material.opacity=poolM.material.opacity*.4}
 /* kamera yer səviyyəsindən aşağıdadırsa yer səthi (alt üzü) görünməsin */const ug=!rc&&cam.position.y<.02;if(ug!=gsUg){gsUg=ug;for(const m of FLT){if(ug){m.userData.v0=m.visible;m.visible=false}else m.visible=m.userData.v0!==false}}};
/* fara işığı yolun əyriliyini izləyir */let gsBf=false;const gsBeam=()=>{const f=GS.some(g=>{const r=gsProj(g,pl.x,pl.z);return r&&Math.abs(r.s)<g.D+30});if(!f&&!gsBf)return;gsBf=f;const p=hbG.attributes.position,y0=pl.y||0,sl=pl.sl||0,sn=Math.sin(pl.h),cs=Math.cos(pl.h),hl=(pl.hl||2.2)-.3;let lz=1e9,v=0,py=y0;const m=new Map;for(let i=0;i<p.count;i++){const z=+p.getZ(i).toFixed(2);if(!m.has(z))m.set(z,0)}for(const z of[...m.keys()].sort((a,b)=>a-b)){py=f?surfY(pl.x+sn*(hl+z),pl.z+cs*(hl+z),py):0;m.set(z,f?clamp((py-y0-sl*(hl+z)),-4,4):0)}for(let i=0;i<p.count;i++)p.setY(i,m.get(+p.getZ(i).toFixed(2)));p.needsUpdate=true};
const raceMove=on=>{for(const e of raceHide){if(e.tr){e.off=on;continue}if(e.off)continue;qH.setFromAxisAngle(new T.Vector3(0,1,0),e[3]);dm.position.set(e[0],e[1],e[2]);dm.quaternion.copy(qH);if(on)dm.scale.set(0,0,0);else dm.scale.set(e[4],e[5],e[6]);dm.updateMatrix();e.m.setMatrixAt(e.i,dm.matrix);e.m.instanceMatrix.needsUpdate=true;if(e.lamp!==undefined)lg.attributes.position.setY(e.lamp,on?-9999:e.ly)}lg.attributes.position.needsUpdate=true},qH=new T.Quaternion;let raceOn=false;let rsSet=null;const raceWorld=on=>{if(!rsSet){rsSet=[];const ex=new Set([sky,RG,skM,guide,beam,man,sparks.m,smoke.m,chips.m].filter(Boolean));for(const o of scene.children){if(ex.has(o)||o.isLight||o.isGroup||o===pv?.gr)continue;if(o.isInstancedMesh&&o.instanceMatrix.usage===T.DynamicDrawUsage)continue;if(o.isPoints&&o.geometry.attributes.position.usage===T.DynamicDrawUsage)continue;rsSet.push([o,o.position.clone(),o.scale.clone()])}}
  for(const [o,p,sc] of rsSet){if(on){o.position.set(RC.x+(p.x-RC.x)*RSC,p.y*RSC,RC.z+(p.z-RC.z)*RSC);o.scale.copy(sc).multiplyScalar(RSC)}else{o.position.copy(p);o.scale.copy(sc)}o.updateMatrix();o.updateMatrixWorld(true)}};
const setRace=on=>{if(on!=raceOn){raceOn=on;raceMove(on);raceWorld(on);AG.scale=on?{x:RC.x,z:RC.z,k:RSC}:null}};
let cfg={tod:'axsam',snd:1,gfx:0,mode:'gez',car:'sedan',money:0,seen:[],cols:{},assist:0,btn:0,big:1,land:1,team:'mer',drv:'RUS',laps:3,diff:1};
const DIFF=[['Asan',.925,.82,1.0],['Orta',.965,.9,1.04],['Çətin',1.0,.95,1.07]];
/* 2026 mövsümü: 11 komanda, 22 sürücü. Rənglər komanda boyalarına yaxındır (loqosuz). tp: bolidin sürət əmsalı (2026 formasına görə təxmini) */
const TEAMS={mer:{n:'Mercedes',c:[0xc3c7cc,0x111214,0x00d2be],tp:1},fer:{n:'Ferrari',c:[0xd90b0b,0xf4f4f4,0x111214],tp:.995},mcl:{n:'McLaren',c:[0xff8000,0x16181c,0x3a8dde],tp:.995},rbr:{n:'Red Bull',c:[0x1b2448,0xd8152d,0xffc906],tp:.993},
 haa:{n:'Haas',c:[0xf2f2f2,0x16181c,0xd71921],tp:.982},rb:{n:'Racing Bulls',c:[0xf2f4f8,0x1634cc,0xd8152d],tp:.982},alp:{n:'Alpine',c:[0x1868db,0xff4fc3,0x0b1020],tp:.978},wil:{n:'Williams',c:[0x0d3a8c,0x00a0de,0xf2f2f2],tp:.978},
 aud:{n:'Audi',c:[0xb9bcbf,0x16181c,0xe5161b],tp:.972},cad:{n:'Cadillac',c:[0x16181c,0xf2f2f2,0xc9a65a],tp:.962},ast:{n:'Aston Martin',c:[0x00594f,0xcedc00,0x0b0b0b],tp:.958}};
/* Bakı 2026 rəsmi start sırası (cəzalardan sonra); sonuncu rəqəm sürücünün tempi (təxmini) */
const DRV=[['RUS','George Russell',63,'mer',1],['LEC','Charles Leclerc',16,'fer',.996],['PIA','Oscar Piastri',81,'mcl',.993],['HAD','Isack Hadjar',6,'rbr',.99],['NOR','Lando Norris',1,'mcl',.995],['HAM','Lewis Hamilton',44,'fer',.989],
 ['GAS','Pierre Gasly',10,'alp',.982],['VER','Max Verstappen',3,'rbr',.999],['COL','Franco Colapinto',43,'alp',.974],['BEA','Oliver Bearman',87,'haa',.979],['LAW','Liam Lawson',30,'rb',.976],['ALB','Alex Albon',23,'wil',.975],
 ['OCO','Esteban Ocon',31,'haa',.978],['SAI','Carlos Sainz',55,'wil',.978],['LIN','Arvid Lindblad',41,'rb',.977],['ANT','Kimi Antonelli',12,'mer',.99],['BOR','Gabriel Bortoleto',5,'aud',.972],['HUL','Nico Hülkenberg',27,'aud',.973],
 ['BOT','Valtteri Bottas',77,'cad',.965],['PER','Sergio Pérez',11,'cad',.966],['ALO','Fernando Alonso',14,'ast',.968],['STR','Lance Stroll',18,'ast',.958]];
const TK=Object.keys(TEAMS),hx=c=>'#'+c.toString(16).padStart(6,'0');
const myDrv=()=>DRV.find(d=>d[0]==cfg.drv)||DRV[0],isF=()=>(state=='menu'?cfg.mode:mode)=='yaris'||!!SPEC[cfg.car]?.team;
try{Object.assign(cfg,JSON.parse(localStorage.getItem('baki-surucu')||'{}'))}catch(e){}
/* hər girişdə ilk seçim Gəzinti */cfg.mode='gez';
const save=()=>{try{localStorage.setItem('baki-surucu',JSON.stringify(cfg))}catch(e){}};
/* telefon dik tutulanda oyunu yan (landscape) göstər: bütün səhnə 90° döndərilir */
/* mühərrik: təcil sürət artdıqca azalır (güc limiti) */
const ENG=(p,v)=>p.acc*.46*Math.min(1,p.max*.28/Math.max(v,1))*Math.max(0,1-(v/p.max)**1.6);
let ROT=false,IW=innerWidth,IH=innerHeight;const VW=()=>ROT?IH:IW,VH=()=>ROT?IW:IH,PX=e=>ROT?e.clientY:e.clientX,PY=e=>ROT?innerWidth-e.clientX:e.clientY;
const rotChk=()=>{IW=innerWidth;IH=innerHeight;const r=!!cfg.land&&document.body.classList.contains('touch')&&innerHeight>innerWidth;ROT=r;const d=document.documentElement;d.classList.toggle('rot',r);d.classList.toggle('cmp',document.body.classList.contains('touch')&&Math.min(innerWidth,innerHeight)<560);d.style.setProperty('--gw',innerHeight+'px');d.style.setProperty('--gh',innerWidth+'px')};
const goLand=()=>{if(!cfg.land||!document.body.classList.contains('touch'))return;try{const d=document.documentElement,lk=()=>{try{screen.orientation?.lock?.('landscape').catch(()=>{})}catch(_){}};if(!document.fullscreenElement&&d.requestFullscreen)d.requestFullscreen({navigationUI:'hide'}).then(lk,()=>{});else lk()}catch(_){}};
TOD.real={n:'Real vaxt'};
/* avtobus salonunun işığı və marşrut göstəricisi: gündüz zəif, gecə tam */const busGl={v:.1};let headI=0;const todApply=t=>{t=FS.tint(t);busGl.v=.1+t.g*.9;skyU.top.value.set(t.top);skyU.mid.value.set(t.mid);skyU.hor.value.set(t.hor);skyU.sc.value.set(t.sc);skyU.st.value=t.st;skyU.sd.value.set(...t.d).normalize();scene.fog.color.set(t.hor);seaU.a.value.set(t.sea);sun.color.set(t.sun);sun.intensity=t.si;hemi.color.set(t.hs);hemi.groundColor.set(t.hg);hemi.intensity=t.hi;glow.value=t.g;HLF.value=t.g*HLFK;for(const m in MAT)MAT[m].emissiveIntensity=t.w;lamps.material.opacity=t.l*.9;lamps.visible=t.l>0;headI=t.sp;WX.base=t;for(const m of whites)m.emissiveIntensity=t.g*.45};
// real vaxt: 24 saat = 15 dəqiqə; açar anlar arasında rənglər hamar keçir
const DAWN={top:0x3d5f96,mid:0xc99a8c,hor:0xf3c9a2,sun:0xffc48a,si:1.7,sc:0xff9a55,hs:0xc8c4da,hg:0x8f7a64,hi:.85,sea:0x16566c,g:.2,w:.15,l:.25,st:0,sp:0,gr:0x5d5450};
const DAYK=[[0,'gece'],[5,'gece'],[6.3,DAWN],[8.5,'gun'],[17,'gun'],[18.7,'axsam'],[20.2,'gece'],[24,'gece']].map(([h,k])=>[h,typeof k=='string'?TOD[k]:k]);
const tc1=new T.Color,tc2=new T.Color;let dayH=cfg.dayH??8,dayA=0,envB=-9,envGr=null;
const dayAt=h=>{h=FS.warp(h);const eK=FS.at('el');let i=1;while(DAYK[i][0]<h)i++;const [h0,a]=DAYK[i-1],[h1,b]=DAYK[i],f=(h-h0)/(h1-h0||1),o={};for(const k in b){if(k=='d'||k=='n')continue;const A=a[k],B=b[k];if(['top','mid','hor','sun','sc','hs','hg','sea','gr'].includes(k))o[k]=tc1.set(A).lerp(tc2.set(B),f).getHex();else o[k]=A+(B-A)*f}
  const sa=(h-6.2)/12.6*Math.PI,el=Math.sin(sa),nf=clamp((.12-el)/.2,0,1),day=[Math.cos(sa)*.9,Math.max(.06,el*eK),.45],nt=TOD.gece.d;o.d=day.map((v,i)=>v+(nt[i]-v)*nf);return o};
/* ekrandakı saat həmişə görünür; sabit vaxt seçiləndə həmin vaxtı göstərir */let clkT='';const clkSet=h=>{const c=$('clock');if(c){const t=String(h|0).padStart(2,'0')+':'+String(h%1*60|0).padStart(2,'0')+'<small>'+FS.label()+'</small>';c.hidden=false;if(clkT!==t)c.innerHTML=clkT=t}};
/* il rejimi: hər gecə yarısı (sabit vaxtda hər 15 dəqiqədən bir) növbəti fəsil gəlir */
const todFix=()=>({gun:13,axsam:19,gece:23.5}[cfg.tod]??13);FS.init(cfg,()=>cfg.tod=='real'?dayH/24:cfg.gf||0);
const fsNew=()=>{FS.apply();if(cfg.tod!='real'){clkSet(todFix());todApply(TOD[cfg.tod])}};
const FSM={qis:['Qış gəldi','Günlər qısadır, yağış və duman çoxdur'],yaz:['🌸 Yaz gəldi','Ağaclar çiçəkləyir, hər yer yaşıllaşır'],yay:['☀️ Yay gəldi','Günlər uzundur, yağış az olur'],payiz:['🍂 Payız gəldi','Yarpaqlar saralır və tökülür']};
const fsNext=()=>{if(!FS.year)return;FS.next();cfg.dayH=dayH;fsNew();save();WX.t=Math.min(WX.t,40);if(state=='play'&&msgT<=0)say(...FSM[FS.key],2.4)};
const fsSet=k=>{cfg.fs=k;fsNew();if(cfg.tod=='real')dayTick(0,true);else setTod(cfg.tod);if((cfg.wx||'auto')=='auto')WX.t=Math.min(WX.t,20);save()};
const dayTick=(dt,force)=>{if(cfg.tod!='real'){if(FS.year&&(cfg.gf=(cfg.gf||0)+dt/900)>=1){cfg.gf=0;fsNext()}if((dayA+=dt)>1){dayA=0;fsNew()}return}dayH+=dt*24/900;if(dayH>=24){dayH-=24;fsNext()}dayA+=dt;if(!force&&dayA<.2)return;dayA=0;FS.apply();const t=dayAt(dayH);todApply(t);clkSet(dayH)
  if(force||Math.abs(dayH-envB)>3&&Math.abs(dayH+24-envB)>3){envB=dayH;bakeEnv(new T.Color(t.gr));cfg.dayH=dayH;save()}};
const setTod=k=>{cfg.tod=k;FS.apply();if(k!='real')clkSet(todFix());if(k=='real'){dayTick(0,true);save();return}const t=TOD[k];todApply(t);bakeEnv(new T.Color(t.gr));save()};
/* HAVA: yağış (yaş, sürüşkən yol), xəzri (şimal küləyi, toz), duman. cfg.wx: auto | clear | rain | wind | fog */
const WXK={auto:['Avto','özü dəyişir'],clear:['Açıq',''],rain:['Yağış',''],wind:['Xəzri',''],fog:['Duman','']};
const WX={k:'clear',cur:'clear',a:0,t:90,wet:0,rn:0,wd:0,fg:0,gs:0,base:null};
const wxPick=()=>FS.wx();/* ehtimallar fəslə görədir */
const wxSet=k=>{cfg.wx=k;save();if(k=='auto'){WX.k=wxPick();WX.t=MR(150,300)}};
/* HAVA effektləri GPU-da: yağış zolaqları, yerdə damcı çevrələri, təkər suyu (spray), xəzri tozu və zibili, duman/toz qatları, şimşək. CPU yalnız uniformları yeniləyir. */
const WXQ=cfg.gfx?1:.5,wxIG=(n,pos,idx)=>{const g=new T.InstancedBufferGeometry();g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));const r=new Float32Array(n*4);for(let i=0;i<r.length;i++)r[i]=Math.random();g.setAttribute('aR',new T.InstancedBufferAttribute(r,4));g.instanceCount=0;return g};
const wxOut='\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n',wxHash='float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n';
const wxMesh=(g,m,o)=>{const q=new T.Mesh(g,m);q.frustumCulled=false;q.renderOrder=o;scene.add(q);return q};
const wxMat=(u,vs,fs,add)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs+wxOut+'}',transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});
/* yağış: dünyaya bağlı damcılar kameranın ətrafında 40x24x40 qutuda; zolaq kameraya nisbi sürət boyunca uzanır (maşın sürətlənəndə yağış üzə doğru əyilir) */
const WXT=matchMedia('(pointer:coarse)').matches,RNN=Math.round((WXT?5500:9000)*WXQ),rainU={uO:{value:new T.Vector3},uC:{value:new T.Vector3},uD:{value:new T.Vector3(0,-.6,0)},uB:{value:40},uH:{value:26},uW:{value:.009},uA:{value:0},uCol:{value:new T.Color(.62,.68,.76)}};
/* ən yaxın iki örtülü yer: A=(mərkəz x,z, ox x,z), B=(yarım uzunluq, yarım en, tavan ortada, tavan kənarda). R: damın altı, T: açıq çuxur daxil bütün altkeçid */
const cvU={uRA:{value:[0,1].map(()=>new T.Vector4)},uRB:{value:[0,1].map(()=>new T.Vector4)},uTA:{value:[0,1].map(()=>new T.Vector4)},uTB:{value:[0,1].map(()=>new T.Vector4)}};let cvK=0;
const cvG=`uniform vec4 uRA[2],uRB[2],uTA[2],uTB[2];
bool cvIn(vec3 p,vec4 a,vec4 b){vec2 r=p.xz-a.xy;float s=abs(dot(r,a.zw)),l=abs(dot(r,vec2(-a.w,a.z)));return s<b.x&&l<b.y&&p.y<mix(b.z,b.w,s*s/max(b.x*b.x,1.));}
bool cvR(vec3 p){return cvIn(p,uRA[0],uRB[0])||cvIn(p,uRA[1],uRB[1]);}
bool cvT(vec3 p){return cvR(p)||cvIn(p,uTA[0],uTB[0])||cvIn(p,uTA[1],uTB[1]);}
`;
const cvUpd=(x,z)=>{const L=mode=='yaris'?[]:GS.map(g=>[hyp(g.cv.a[0]-x,g.cv.a[1]-z),g]).filter(q=>q[0]<260).sort((a,b)=>a[0]-b[0]);for(let i=0;i<2;i++){const g=L[i]&&L[i][1],up=g&&g.kind=='up';if(!g){cvU.uRB.value[i].set(0,0,0,0);cvU.uTB.value[i].set(0,0,0,0);continue}cvU.uRA.value[i].set(...g.cv.a);cvU.uRB.value[i].set(g.cv.L,g.dw+.4,up?g.H:.02,up?GSU:.02);cvU.uTA.value[i].set(...g.cv.b);cvU.uTB.value[i].set(up?0:g.D,g.dw+.4,1,1)}};
const rainM=wxMesh(wxIG(RNN,[-1,0,0,1,0,0,1,1,0,-1,1,0],[0,1,2,0,2,3]),wxMat(Object.assign(rainU,cvU),cvG+`uniform vec3 uO,uC,uD;uniform float uB,uH,uW;attribute vec4 aR;varying vec2 vQ;varying float vF;
void main(){float s=.8+.4*aR.w;vec3 B=vec3(uB,uH,uB),h=B*.5;vec3 p=aR.xyz*B+uO*vec3(1.,s,1.);p=mod(p-uC+h,B)-h+uC;
vec3 d=uD*vec3(1.,s,1.);vec3 tc=cameraPosition-p;float dist=length(tc);float k=max(1.,dist/5.);vec3 sd=normalize(cross(d,tc/dist))*uW*k;
vF=smoothstep(.4,2.,dist)*(1.-smoothstep(uB*.3,uB*.5,dist))/k*(.6+.8*aR.w);vQ=position.xy;
gl_Position=projectionMatrix*viewMatrix*vec4(p+d*position.y+sd*position.x,1.);if(vF<.01||cvR(p)||cvR(p+d))gl_Position=vec4(2.,2.,2.,1.);}`,`uniform vec3 uCol;uniform float uA;varying vec2 vQ;varying float vF;
void main(){float a=uA*vF*(1.-abs(vQ.x))*smoothstep(0.,.3,vQ.y)*(1.-smoothstep(.7,1.,vQ.y));gl_FragColor=vec4(uCol,min(a,.9));`),6);
/* yerdə damcılar: yarısı kiçik halqa, yarısı sıçrayan su tacı */
const SPN=Math.round((WXT?1500:2600)*WXQ),splU={uC:{value:new T.Vector3},uT:{value:0},uR:{value:17},uA:{value:0},uCol:{value:new T.Color(.7,.75,.8)}};
const splM=wxMesh(wxIG(SPN,[-1,0,-1,1,0,-1,1,0,1,-1,0,1],[0,2,1,0,3,2]),wxMat(Object.assign(splU,cvU),wxHash+cvG+`uniform vec3 uC;uniform float uT,uR;attribute vec4 aR;varying vec2 vQ;varying float vP,vK;
void main(){float per=.24+.2*aR.w,t=uT/per+aR.z*7.,c=floor(t);vP=fract(t);vec2 r=vec2(hs(aR.xy+c),hs(aR.yx+c*1.37))*2.-1.;r*=sqrt(dot(r,r))*.7+.3;vec2 xz=uC.xz+r*uR;vK=step(.45,aR.w);vQ=position.xz;vec3 w=vec3(xz.x,.05,xz.y);
if(vK>.5){float h=(.07+.1*aR.x)*(.35+2.6*vP*(1.-vP));w+=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x*(.04+.09*vP)*(.7+.6*aR.x);w.y+=(position.z+1.)*.5*h;}else{float sz=.02+(.07+.05*aR.x)*sqrt(vP);w.x+=position.x*sz;w.z+=position.z*sz;}
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(cvT(vec3(xz.x,.05,xz.y)))gl_Position=vec4(2.,2.,2.,1.);}`,`uniform vec3 uCol;uniform float uA;varying vec2 vQ;varying float vP,vK;
void main(){float a;if(vK>.5){float y=vQ.y*.5+.5,q=abs(vQ.x)-(.15+.7*y*y);a=(1.-smoothstep(.06,.3,abs(q)))*(1.-y*.6)*(1.-vP)+(1.-smoothstep(.0,.22,length(vec2(vQ.x,(y-.75)*.8))))*(1.-vP);}
else{float r=length(vQ);a=smoothstep(.5,.8,r)*(1.-smoothstep(.85,1.,r))*(1.-vP)*.55;}gl_FragColor=vec4(uCol,a*uA);`),4);
/* yağış pərdəsi: kameranın ətrafında iki silindr (12 və 32 m), axan zolaqlı tekstura. Yüzlərlə iri duman lövhəsini əvəz edir, telefonda qat-qat yüngüldür */
const curT=(()=>{const t=tex(cv(256,512,(g,a,b)=>{g.clearRect(0,0,a,b);for(let i=0;i<300;i++){const x=Math.random()*a,y=Math.random()*b,L=MR(22,95),A=MR(.12,.7),w=MR(.7,1.7);for(const o of[0,-b]){const q=g.createLinearGradient(0,y+o,0,y+o+L);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.75,'rgba(255,255,255,'+A+')');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x,y+o,w,L)}}}),false);t.anisotropy=1;return t})();
const curG=(()=>{const p=[],q=[],ix=[],N=28;for(const [r,tl] of WXT?[[26,13]]:[[32,14],[12,9]]){const b=p.length/3;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;for(const y of[-1,1]){p.push(Math.sin(a)*r,y*r*1.15,Math.cos(a)*r);q.push(i/N,tl,r)}}for(let i=0;i<N;i++){const o=b+i*2;ix.push(o,o+1,o+2,o+1,o+3,o+2)}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aL',new T.Float32BufferAttribute(q,3));g.setIndex(ix);return g})();
const curU={m:{value:curT},uC:{value:new T.Vector3},uS:{value:new T.Vector2},uF:{value:0},uT:{value:0},uA:{value:0},uG:{value:0},uCol:{value:new T.Color}},curM=wxMesh(curG,wxMat(curU,`attribute vec3 aL;uniform vec3 uC;uniform vec2 uS;uniform float uT;varying vec3 vL;varying float vY,vH,vG;
void main(){vec3 p=position;float A=aL.x*6.2832;vG=.5+.5*sin(A*3.+uT*.9+sin(A*2.-uT*.5)*1.6);vY=p.y;vH=p.y/(aL.z*1.15);vL=aL;p.xz+=uS*p.y;gl_Position=projectionMatrix*viewMatrix*vec4(p+uC,1.);}`,`uniform sampler2D m;uniform vec3 uCol;uniform float uF,uA,uG;varying vec3 vL;varying float vY,vH,vG;
void main(){float u=vL.x*vL.y,k=mix(1.,.35+1.1*vG,uG),a;if(vL.z>30.)a=(texture2D(m,vec2(u,(vY+uF)/13.)).a*1.5*k+.1*(1.+uG*vG))*.8;else if(vL.z>20.)/* telefon: iki qat bir keçiddə */a=(texture2D(m,vec2(u,(vY+uF)/12.)).a*1.3+texture2D(m,vec2(u*.5+.37,(vY+uF)/7.+.4)).a*.6)*k*.8+.08*(1.+uG*vG);else a=(texture2D(m,vec2(u,(vY+uF)/8.)).a+texture2D(m,vec2(u*2.+.37,(vY+uF*1.18)/12.8+.4)).a*.6)*k*.55;
gl_FragColor=vec4(uCol,min(a*uA*(1.-smoothstep(.55,1.,abs(vH))),.85));`),6);curM.material.side=2;
/* ildırım: hər çaxmada yeni sınıq xətt və budaqları */
const BLN=64,blP=new Float32Array(BLN*12),blQ=new Float32Array(BLN*4),blG=new T.BufferGeometry;blG.setAttribute('position',new T.BufferAttribute(blP,3).setUsage(T.DynamicDrawUsage));blG.setAttribute('aQ',new T.BufferAttribute(blQ,1).setUsage(T.DynamicDrawUsage));{const ix=[];for(let i=0;i<BLN;i++)ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);blG.setIndex(ix);for(let i=0;i<BLN*4;i++)blQ[i]=i%2?1:-1;blG.setDrawRange(0,0)}
const boltU={uA:{value:0}},boltM=wxMesh(blG,wxMat(boltU,`attribute float aQ;varying float vX;void main(){vX=aQ;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`uniform float uA;varying float vX;void main(){float x=vX*vX;gl_FragColor=vec4(vec3(.75,.85,1.)*uA*(7.*exp(-x*220.)+.35*exp(-x*9.)*(1.-x)),1.);`,1),-6);boltM.material.side=2;boltM.visible=false;
const boltNew=()=>{const e=cam.matrixWorld.elements,a=Math.atan2(-e[8],-e[10])+MR(.03,.3)*(Math.random()<.5?-1:1),D=Math.min(cam.far*.82,520),X=cam.position.x+Math.sin(a)*D,Z=cam.position.z+Math.cos(a)*D,rx=Math.cos(a),rz=-Math.sin(a),H=D*.62;let n=0;
  const run=(u,y,du,dy,k,w)=>{for(let i=0;i<k&&n<BLN;i++){const u1=u+du/k+MR(-1,1)*H*.035,y1=y+dy/k*MR(.75,1.25),dx=u1-u,dl=hyp(dx,y1-y)||1,px=-(y1-y)/dl*w,py=dx/dl*w;let o=n*12;for(const [U,Y,sg] of[[u,y,-1],[u,y,1],[u1,y1,-1],[u1,y1,1]]){const q=U+px*sg;blP[o++]=X+rx*q;blP[o++]=Y+py*sg;blP[o++]=Z+rz*q}n++;if(w>H*.02&&i>2&&Math.random()<.3)run(u1,y1,MR(-1,1)*H*.35,-H*MR(.15,.35),6,w*.45);u=u1;y=y1}};
  run(0,H,MR(-.3,.3)*H,-H*1.05,22,H*.035);blG.setDrawRange(0,n*6);blG.attributes.position.needsUpdate=true};
/* yumşaq toz/duman/su buludları: ümumi billboard şeyderi */
const pufVS=`uniform vec3 uO,uC;uniform float uB,uH,uY,uT,uS0,uS1,uSw,uN,uRo,uCy,uAs;attribute vec4 aR;varying vec2 vQ;varying float vA,vY;varying vec4 vR;
void main(){vec2 h=vec2(uB*.5);vec3 p=vec3(aR.x*uB,0.,aR.z*uB)+uO*(.75+.5*aR.w);p.xz=mod(p.xz-uC.xz+h,vec2(uB))-h+uC.xz;p.y=uY+aR.y*aR.y*uH;
float ph=aR.w*40.;p.x+=sin(uT*.7+ph)*uSw;p.y+=sin(uT*1.3+aR.x*30.)*uSw*.35;p.z+=cos(uT*.6+aR.y*20.)*uSw;
float sz=mix(uS0,uS1,aR.y*aR.x);vec3 tc=cameraPosition-p;float d=length(tc);
vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),uCy);
float an=aR.w*6.283+uT*uRo*(aR.x-.5);vec2 q=mat2(cos(an),sin(an),-sin(an),cos(an))*position.xy;q.x*=uAs;
vec3 w=p+(rt*q.x+up*q.y)*sz;vA=smoothstep(uN,uN*2.2,d)*(1.-smoothstep(uB*.33,uB*.5,d));vY=w.y;vQ=position.xy;vR=aR;
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(vA<.01)gl_Position=vec4(2.,2.,2.,1.);}`;
const pufFS=(debris)=>wxHash+`uniform vec3 uCol;uniform float uA,uYf;varying vec2 vQ;varying float vA,vY;varying vec4 vR;
void main(){float r=length(vQ);`+(debris?`float a=step(abs(vQ.x),.9)*step(abs(vQ.y),.55+.4*vR.x);vec3 c=mix(uCol,vec3(.85,.82,.7)*(vR.y+.4),.5);gl_FragColor=vec4(c,a*uA*vA);`:
`float n=.22*(sin(vQ.x*2.7+vR.x*31.)*sin(vQ.y*2.3+vR.y*27.)+.5);float a=pow(max(0.,1.-r*r),1.6)*(1.-n)*smoothstep(0.,uYf,vY);gl_FragColor=vec4(uCol,a*uA*vA*(.55+.45*vR.z));`);
const pufU=o=>({uO:{value:new T.Vector3},uC:{value:new T.Vector3},uT:{value:0},uA:{value:0},uCol:{value:new T.Color},uYf:{value:2},uB:{value:o.B},uH:{value:o.H},uY:{value:o.Y},uS0:{value:o.s0},uS1:{value:o.s1},uSw:{value:o.sw},uN:{value:o.n},uRo:{value:o.ro},uCy:{value:o.cy},uAs:{value:o.as||1}});
const QD=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],QI=[0,1,2,0,2,3];
const dustU=pufU({B:80,H:9,Y:.2,s0:1,s1:7,sw:2.5,n:1.5,ro:1.2,cy:0}),dustM=wxMesh(wxIG(Math.round(800*WXQ),QD,QI),wxMat(dustU,pufVS,pufFS(0)),5);
const gdU=pufU({B:60,H:1.3,Y:.05,s0:.5,s1:2.2,sw:1,n:1,ro:0,cy:1,as:4}),gdM=wxMesh(wxIG(Math.round(600*WXQ),QD,QI),wxMat(gdU,pufVS,pufFS(0)),5);gdU.uYf.value=.01;
const debU=pufU({B:50,H:4,Y:.1,s0:.06,s1:.22,sw:1.8,n:.8,ro:14,cy:0}),debM=wxMesh(wxIG(Math.round(160*WXQ),QD,QI),wxMat(debU,pufVS,pufFS(1)),5);
/* payızda uçan yarpaq, yazda ləçək: yalnız yaxınlıqda tökülən ağac olanda */const lfU=pufU({B:34,H:7,Y:.05,s0:.05,s1:.12,sw:1.1,n:.8,ro:7,cy:.35}),lfM=wxMesh(wxIG(Math.round(70*WXQ),QD,QI),wxMat(lfU,pufVS.replace('p.y=uY+aR.y*aR.y*uH;','p.y=uY+mod(aR.y*uH-uT*(.6+.5*aR.w),uH);'),`uniform vec3 uCol;uniform float uA,uYf;varying vec2 vQ;varying float vA,vY;varying vec4 vR;
void main(){vec2 q=vQ*vec2(1.,1.7);if(dot(q,q)>1.)discard;vec3 c=uYf>1.?mix(vec3(.95,.8,.85),vec3(.95,.62,.72),vR.z):mix(vec3(.8,.5,.08),vec3(.5,.17,.04),vR.z);gl_FragColor=vec4(c*uCol*(.75+.25*vQ.x),vA*uA);`),5);let lfK=0;
const bankU=pufU({B:240,H:9,Y:1.5,s0:16,s1:46,sw:3,n:10,ro:.05,cy:1}),bankM=wxMesh(wxIG(Math.round(150*WXQ),QD,QI),wxMat(bankU,pufVS,pufFS(0)),3);bankU.uYf.value=5;
/* təkər suyu: CPU hissəcik hovuzu (yalnız yaş yolda, yaxın maşınlar) */
const SPR=Math.round(700*WXQ),sprP=new Float32Array(SPR*4),sprA=new Float32Array(SPR),sprV=new Float32Array(SPR*4);let sprI=0;
const sprG=new T.InstancedBufferGeometry();sprG.setIndex(QI);sprG.setAttribute('position',new T.Float32BufferAttribute(QD,3));sprG.setAttribute('aP',new T.InstancedBufferAttribute(sprP,4).setUsage(T.DynamicDrawUsage));sprG.setAttribute('aA',new T.InstancedBufferAttribute(sprA,1).setUsage(T.DynamicDrawUsage));sprG.instanceCount=SPR;
const sprU={uCol:{value:new T.Color(.8,.83,.86)}},sprM=wxMesh(sprG,wxMat(sprU,`attribute vec4 aP;attribute float aA;varying vec2 vQ;varying float vA;
void main(){vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vQ=position.xy;vA=aA*smoothstep(1.,3.,length(cameraPosition-aP.xyz));
gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+(rt*position.x+up*position.y)*aP.w,1.);/* sönmüş hissəcik çəkilməsin */if(vA<.004)gl_Position=vec4(2.,2.,2.,1.);}`,`uniform vec3 uCol;varying vec2 vQ;varying float vA;
void main(){float r=dot(vQ,vQ);gl_FragColor=vec4(uCol,vA*max(0.,1.-r)*(1.-r));`),5);
const sprEmit=(x,z,h,v,k,dt)=>{if(v<5)return;const n=k*clamp((v-5)/30,0,1)*WX.wet*70*dt*WXQ;let m=n|0;if(Math.random()<n-m)m++;const fx=Math.sin(h),fz=Math.cos(h);
  for(let j=0;j<m;j++){const i=sprI;sprI=(sprI+1)%SPR;const sd=Math.random()<.5?-1:1,b=i*4;sprP[b]=x-fx*1.6*k+fz*sd*.75*k;sprP[b+1]=.3;sprP[b+2]=z-fz*1.6*k-fx*sd*.75*k;sprP[b+3]=.4;sprV[b]=fx*v*.25+MR(-1.2,1.2);sprV[b+1]=MR(.8,2.4);sprV[b+2]=fz*v*.25+MR(-1.2,1.2);sprV[b+3]=MR(.9,1.6);sprA[i]=.001}};
const sprStep=dt=>{let any=false;for(let i=0;i<SPR;i++){let a=sprA[i];if(a<=0)continue;const b=i*4;const age=(sprV[b+3]-=dt*1.25);if(age<=0){sprA[i]=0;continue}any=true;const L=age/1.6;
  sprP[b]+=sprV[b]*dt;sprP[b+1]=Math.max(.2,sprP[b+1]+sprV[b+1]*dt);sprP[b+2]+=sprV[b+2]*dt;const dr=Math.exp(-1.6*dt);sprV[b]*=dr;sprV[b+2]*=dr;sprV[b+1]-=.4*dt;sprP[b+3]+=dt*1.9;sprA[i]=.2*Math.min(1,(1-L)*6)*L}
  sprG.attributes.aP.needsUpdate=sprG.attributes.aA.needsUpdate=true;sprM.visible=any};
/* ağac və palmalar küləkdə yırğalanır (bax glowMat) */
/* şimşək + göy gurultusu */
let lnT=6,lnF=0,lnQ=[];const thunder=(dl,big)=>{if(!ac||!audio.nb||!cfg.snd)return;try{const s=ac.createBufferSource();s.buffer=audio.nb;s.loop=true;const f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+dl;f.type='lowpass';f.frequency.setValueAtTime(big?900:420,t);f.frequency.exponentialRampToValueAtTime(90,t+2.4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(big?.55:.32,t+.06);g.gain.setTargetAtTime(.12,t+.3,.25);g.gain.setTargetAtTime(0,t+1.2,.9);s.playbackRate.value=.6;s.connect(f);f.connect(g);g.connect(audio.sfx||ac.destination);s.start(t);s.stop(t+6)}catch(e){}};
const cVel=new T.Vector3,cLast=new T.Vector3,wxV=new T.Vector3;
let wxN=null;const wxSnd=(rn,wd)=>{if(!ac||!audio.nb||!cfg.snd){if(wxN)for(const k in wxN)wxN[k].g.gain.value=0;return}
  if(!wxN){try{const mk=(ty,fr,q)=>{const s=ac.createBufferSource();s.buffer=audio.nb;s.loop=true;const f=ac.createBiquadFilter(),g=ac.createGain();f.type=ty;f.frequency.value=fr;if(q)f.Q.value=q;g.gain.value=0;s.connect(f);f.connect(g);g.connect(audio.sfx||ac.destination);s.start(0,Math.random()*.5);return{s,f,g}};wxN={a:mk('lowpass',2400),b:mk('bandpass',600,3),c:mk('lowpass',240)}}catch(e){return}}
  const t=ac.currentTime,on=state=='play'?1:0,gs=WX.gs;
  wxN.a.g.gain.setTargetAtTime(on*(rn*.11*WX.ri+wd*.025),t,.3);wxN.a.f.frequency.setTargetAtTime(rn>=wd?3400:800,t,.3);
  wxN.b.g.gain.setTargetAtTime(on*wd*(.015+.07*gs*gs),t,.25);wxN.b.f.frequency.setTargetAtTime(380+950*gs,t,.5);
  wxN.c.g.gain.setTargetAtTime(on*(wd*(.05+.09*gs)+rn*.05*WX.ri),t,.4)};
const on0=()=>state=='play'||state=='pause'||state=='menu',WXD=new T.Vector3(.25,0,1).normalize(),rainV=new T.Vector3,tc3=new T.Color;let lnS=-9,lnN=0;WX.cv=0;WX.st=0;
const wxStep=dt=>{const au=(cfg.wx||'auto')=='auto',want=au?WX.k:cfg.wx;
  if(au&&state=='play'){WX.t-=dt;if(WX.t<=0){WX.t=MR(150,300);WX.k=wxPick()}}
  if(WX.cur!==want){WX.a=Math.max(0,WX.a-dt/5);if(WX.a<=0){WX.cur=want;WX.storm=Math.random()<.55;if(state=='play'&&want!='clear')say({rain:WX.storm?'⛈ Tufan başlayır':'🌧 Yağış başlayır',wind:'🌬 Xəzri əsir',fog:'🌫 Duman çökür'}[want],{rain:'Yol yaş və sürüşkəndir, əyləc yolu uzanır',wind:'Güclü külək maşını yana itələyir',fog:'Görmə məsafəsi azdır, ehtiyatlı sür'}[want],2.6)}}else WX.a=Math.min(1,WX.a+dt/8);
  const k=WX.cur,a=k=='clear'?0:WX.a,rn=k=='rain'?a:0,wd=k=='wind'?a:0,fg=k=='fog'?a:0;WX.rn=rn;WX.wd=wd;WX.fg=fg;WX.wet+=(rn-WX.wet)*Math.min(1,dt*(rn>WX.wet?.25:.02));
  const st=WX.st+=((k=='rain'&&WX.storm?rn:0)-WX.st)*Math.min(1,dt*.6);
  WX.gs=wd||st>.02?clamp(.55+.35*Math.sin(clock*.53)+.3*Math.sin(clock*1.71+1)+.15*Math.sin(clock*4.3),0,1.3):0;
  WX.ri=rn?clamp(.72+.2*Math.sin(clock*.11)+.14*Math.sin(clock*.37+2)+.3*st,.4,1.2):0;
  /* şimşək: fırtınalı yağışda 7-22 saniyədən bir, 2-3 çaxma, sonra gurultu (uzaqlıq qədər gecikmə) */
  if(rn>.6&&WX.storm&&state=='play'){WX.lt=(WX.lt??5)-dt;if(WX.lt<=0){WX.lt=MR(7,22);lnS=clock;lnN=Math.random()<.6?3:2;const d=MR(.25,3.2);WX.bo=d<2;if(WX.bo)boltNew();thunder(d,d<1.1)}}
  let lf=0;{const t=clock-lnS;if(t>=0&&t<.6)for(let i=0;i<lnN;i++){const u=t-[0,.11,.26][i];if(u>=0)lf=Math.max(lf,Math.exp(-u*22)*(i==1?.6:1))}}WX.lf=lf;boltM.visible=lf>.02&&!!WX.bo;boltU.uA.value=Math.min(1,lf*1.3);
  const b=WX.base;if(b){const dim=Math.max(rn*.92,fg*.7,wd*.68);tc2.set(b.hor);const l=(tc2.r+tc2.g+tc2.b)/3;if(wd>fg&&wd>rn)tc2.setRGB(l*1.18,l*.95,l*.6);else if(rn>fg){const q=l*(1-.38*st);tc2.setRGB(.45*q,.475*q,.51*q)}else tc2.setRGB(l*.92,l*.95,l);
    scene.fog.color.set(b.hor).lerp(tc2,dim);for(const [u,c] of [[skyU.top,b.top],[skyU.mid,b.mid],[skyU.hor,b.hor]])u.value.set(c).lerp(tc2,dim*(u===skyU.hor?1:.85));skyU.st.value=b.st*(1-dim);skyU.sc.value.set(b.sc).multiplyScalar(1-dim*.9);
    skyU.rc.value=rn;skyU.wo.value.x+=dt*(.002+.02*rn+.03*st);skyU.wo.value.y+=dt*(.001+.012*rn);if(envQ||Math.abs(dim-envD)>.45||dim<.02&&envD>.1)bakeNow(dim);
    /* yağışda faralar gündüz də yanır */headI=Math.max(b.sp,1.2*rn);
    sun.intensity=b.si*(1-.74*rn-.16*st-.55*fg-.2*wd);hemi.intensity=b.hi*(1-.42*rn-.2*st-.05*fg)+lf*2.4;
    if(lf>0){tc3.setRGB(.8,.85,1);for(const u of [skyU.top,skyU.mid,skyU.hor])u.value.lerp(tc3,lf*.75);scene.fog.color.lerp(tc3,lf*.45)}}
  /* duman daha sıx və eksponensiala yaxın: yaxın məsafə tez bağlanır */
  scene.fog.near=lerp(TOUCH?160:220,4,fg)*(1-.9*rn)*(1-.6*wd);scene.fog.far=lerp(TOUCH?950:1900,190,fg)*(1-(.68+.12*st)*rn*Math.min(1,WX.ri))*(1-.62*wd*(.7+.3*Math.min(1,WX.gs)));
  /* görünməyən uzaq obyektlər çəkilmir: kameranın uzaq sərhədi dumana bağlıdır (FPS) */
  {const f=Math.min(5000,scene.fog.far*1.03+40);if(Math.abs(cam.far-f)>f*.02){cam.far=f;cam.updateProjectionMatrix();sky.scale.setScalar(Math.min(1,f*.9/3500))}}
  if(Math.abs(WX.wet-(WX.wl??-1))>.004){WX.wl=WX.wet;for(const [m,c] of WETF)if(!ROADM.includes(m))m.color.copy(c).multiplyScalar(1-.3*WX.wet);for(const m of ROADM){m.roughness=.9-.56*WX.wet;m.envMapIntensity=.22+.95*WX.wet;m.color.setScalar(1-.42*WX.wet)}}WRU.w.value=WX.wet;WRU.r.value=rn*WX.ri;
  lamps.material.size=7*(1+1.5*fg+.6*rn);{const o=lamps.visible?lamps.material.opacity:0;poolM.visible=o>.02&&on0();if(poolM.visible){poolM.material.opacity=Math.min(1,o*.95*(1+.45*WX.wet+.3*fg));poolUpd()}refM.visible=o>.02&&WX.wet>.05&&on0();if(refM.visible){rfU.uA.value=o*WX.wet*.9;refCars()}}WSW.s.value=wd*(.22+.6*WX.gs)+rn*.06+st*(.12+.42*WX.gs);WSW.t.value=clock;
  /* kamera sürəti: yağış zolaqları ona nisbətən uzanır */
  if(dt>0){wxV.subVectors(cam.position,cLast).divideScalar(dt);if(wxV.lengthSq()>1.4e4)wxV.set(0,0,0);cVel.lerp(wxV,1-Math.exp(-8*dt));cLast.copy(cam.position)}
  const on=state=='play'||state=='pause',run=state=='play'||!!FT&&FT.run,cp=cam.position,fc=scene.fog.color,lum=(fc.r+fc.g+fc.b)/3;
  const rr=on?rn*WX.ri:0;rainM.visible=rr>.01;if(rainM.visible){if(cvK--<=0){cvK=20;cvUpd(cp.x,cp.z)}rainV.set(1.2+st*3.2*WX.gs,-9.5,2.2+st*8*WX.gs);if(run)rainU.uO.value.addScaledVector(rainV,dt);rainU.uC.value.copy(cp);const d=rainU.uD.value.copy(rainV).sub(cVel).multiplyScalar(.03),L=d.length();if(L>1.9)d.multiplyScalar(1.9/L);
    rainU.uA.value=.85*Math.min(1,rr*1.2);rainU.uCol.value.copy(fc).multiplyScalar(1.9).addScalar(.08+lf*.6);
    /* pərdə: damcının nisbi sürəti boyunca əyilir (maşın sürətləndikcə üzə gəlir) */{const vx=rainV.x-cVel.x,vz=rainV.z-cVel.z,h=hyp(vx,vz),sl=Math.min(h/9.5,.95)/(h||1);curU.uS.value.set(-vx*sl,-vz*sl);if(run)curU.uF.value+=dt*Math.min(26,9.5+h*.45);curU.uC.value.copy(cp);curU.uT.value=clock;curU.uG.value=st;curU.uA.value=(.95+.45*st)*Math.min(1,rr*1.1)*(1-WX.cv);curU.uCol.value.copy(fc).multiplyScalar(1.7).addScalar(.07+lf*.5)}rainM.geometry.instanceCount=Math.round(RNN*clamp(rr,0,1))}
  curM.visible=rainM.visible&&WX.cv<.95;splM.visible=rr>.05&&WX.wet>.25;if(splM.visible){const fx=-cam.matrixWorld.elements[8],fz=-cam.matrixWorld.elements[10],l=hyp(fx,fz)||1;splU.uC.value.set(cp.x+fx/l*14,0,cp.z+fz/l*14);splU.uT.value=clock;splU.uA.value=.6*Math.min(1,rr)*Math.min(1,WX.wet*1.5);splU.uCol.value.copy(fc).multiplyScalar(1.45).addScalar(.07+lf*.5);splM.geometry.instanceCount=Math.round(SPN*clamp(rr,0,1))}
  if(run&&WX.wet>.12){const K=mode=='yaris'?1.35:1;if(!foot&&pl&&WX.cv<.5)sprEmit(pl.x,pl.z,pl.h,Math.abs(pl.vf||0),K,dt);for(const r of rivals)if(r.c.gr.visible&&hyp(r.x-cp.x,r.z-cp.z)<130)sprEmit(r.x,r.z,r.hs??r.h,r.v,K,dt);if(mode!='yaris')for(const c of tr)if(c.on&&c.v>8&&Math.abs(c.x-cp.x)<70&&Math.abs(c.z-cp.z)<70&&!((c.y||0)<-1.5&&covAt(c.x,c.z,c.y)))sprEmit(c.x,c.z,c.h,c.v,.8,dt)}
  if(run||sprM.visible){sprU.uCol.value.copy(fc).multiplyScalar(1.45).addScalar(.06);sprStep(run?dt:0)}
  {const N=AG.near,n=N?N[0].count+N[1].count:0,w=on?FS.at('fall'):0;lfK+=((w>.02&&mode!='yaris'?clamp((n-2)/16,0,1):0)-lfK)*Math.min(1,dt*1.5);const a=w*lfK*(1-WX.cv);lfM.visible=a>.03;if(lfM.visible){if(run)lfU.uO.value.addScaledVector(WXD,(.5+9*WSW.s.value)*dt);lfU.uC.value.copy(cp);lfU.uT.value=clock;lfU.uA.value=1;lfU.uYf.value=FS.mo<6?2:0;lfU.uCol.value.setScalar(clamp(lum*1.5,.08,1));lfM.geometry.instanceCount=Math.ceil(lfM.geometry.attributes.aR.count*a)}}
  const dw=on?wd:0;dustM.visible=debM.visible=gdM.visible=dw>.01;if(dustM.visible){const ws=6+15*WX.gs;tc3.setRGB(lum*1.45,lum*1.16,lum*.78);for(const [u,s,A] of [[dustU,1,.42],[debU,1.15,.9],[gdU,1.5,.5]]){if(run)u.uO.value.addScaledVector(WXD,ws*s*dt);u.uC.value.copy(cp);u.uT.value=clock;u.uCol.value.copy(tc3);u.uA.value=A*dw*(.45+.55*Math.min(1,WX.gs))}dustM.geometry.instanceCount=dustM.geometry.attributes.aR.count;gdM.geometry.instanceCount=gdM.geometry.attributes.aR.count;debM.geometry.instanceCount=Math.round(debM.geometry.attributes.aR.count*clamp(WX.gs,.3,1))}
  const bk=on?Math.max(fg*.6,dw*.36):0;bankM.visible=bk>.01;if(bankM.visible){if(run)bankU.uO.value.addScaledVector(WXD,(fg>wd?1.1:3+8*WX.gs)*dt);bankU.uC.value.copy(cp);bankU.uT.value=clock;bankU.uA.value=bk;if(dw>fg&&dw>rn)bankU.uCol.value.copy(tc3);else bankU.uCol.value.copy(fc).multiplyScalar(1.1);bankM.geometry.instanceCount=Math.round(bankM.geometry.attributes.aR.count*(WXT&&dw>fg?.55:1))}
  if(run&&!foot&&pl&&wd&&mode!='yaris'){const f=wd*WX.gs*1.5*clamp(Math.abs(pl.vf)/12,.25,1)*dt;pl.vz+=f}
  WX.cv+=((!foot&&pl&&run&&(rn||WX.cv>.01)&&covAt(pl.x,pl.z,pl.y||0)?1:0)-WX.cv)*Math.min(1,dt*4);wxSnd(rn*(1-.8*WX.cv),Math.max(wd,st*.55)*(1-.6*WX.cv))};
const wxG=()=>1-.33*WX.wet,wxB=()=>1-.28*WX.wet;

/* ---------- MAŞINLAR ---------- */
/* monoton kubik interpolyasiya: kuzov profilləri üçün */
const kf=(a,z)=>{const n=a.length;if(z<=a[0][0])return a[0][1];if(z>=a[n-1][0])return a[n-1][1];let i=0;while(z>a[i+1][0])i++;const sl=k=>k<0||k>n-2?null:(a[k+1][1]-a[k][1])/(a[k+1][0]-a[k][0]),tn=(p,q)=>p==null?q:q==null?p:p*q<=0?0:2*p*q/(p+q);
  const s=sl(i),m0=tn(sl(i-1),s),m1=tn(s,sl(i+1)),h=a[i+1][0]-a[i][0],t=(z-a[i][0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[i][1]+(t3-2*t2+t)*h*m0+(3*t2-2*t3)*a[i+1][1]+(t3-t2)*h*m1};
const DK=0x15171b,GLS=0x0d141a,CHR=0xd9dde2,mir=f=>{f(-1);f(1)};
const HOT=(h,k)=>{const c=new T.Color(h);c.r*=k;c.g*=k;c.b*=k;return c};
class Car{constructor(){this.P=new G;this.S=new G;this.D=new G}
  // hamar səth: grid[i][j] nöqtələri, bucket(i,j)->[G,rəng]
  skin(g,bk){const I=g.length-1,J=g[0].length-1,F=[];const V3=(a,b)=>[b[0]-a[0],b[1]-a[1],b[2]-a[2]];
    for(let i=0;i<I;i++){F.push([]);for(let j=0;j<J;j++){const a=g[i][j],b=g[i+1][j],c=g[i+1][j+1],d=g[i][j+1],u=V3(a,c),v=V3(b,d);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n);F[i].push(l<1e-9?null:n.map(q=>q/l))}}
    for(let i=0;i<I;i++)for(let j=0;j<J;j++){const f=F[i][j];if(!f)continue;const b=bk(i,j);if(!b)continue;const [t,col]=b,k=col.isColor?col:new T.Color(col);
      const nm=(p,q)=>{const s=[0,0,0];for(const a of[p-1,p])for(const e of[q-1,q]){const m=F[a]&&F[a][e];if(m&&m[0]*f[0]+m[1]*f[1]+m[2]*f[2]>.78){s[0]+=m[0];s[1]+=m[1];s[2]+=m[2]}}const l=hyp(...s)||1;return s.map(x=>x/l)};
      const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],v=q.map(p=>g[p[0]][p[1]]),n=q.map(p=>nm(...p));for(const o of[0,1,2,0,2,3]){t.p.push(...v[o]);t.n.push(...n[o]);t.c.push(k.r,k.g,k.b);t.u.push(0,0)}}}
  // dairəvi en kəsikli loft: s=[z,y,w,h,kvadratlıq]
  loft(s,col,o={}){const n=o.n||18,m=o.m||5,g=[];const ks=[1,2,3,4].map(k=>s.map(e=>[e[0],e[k]??.6]));const z0=s[0][0],z1=s.at(-1)[0],N=(s.length-1)*m;
    for(let i=0;i<=N;i++){const z=lerp(z0,z1,i/N),[y,w,h,p]=ks.map(k=>kf(k,z)),r=[];for(let j=0;j<=n;j++){const a=j/n*6.28319,c=Math.cos(a),q=Math.sin(a);r.push([(o.x||0)+Math.sign(c)*Math.abs(c)**p*w,y+Math.sign(q)*Math.abs(q)**p*h,z])}g.push(r)}
    const b=o.b||this.P;this.skin(g,(i,j)=>[b,o.cf?o.cf((i+.5)/N,j/n)||col:col]);for(const e of[0,N]){const c=[o.x||0,kf(ks[0],g[e][0][2]),g[e][0][2]];for(let j=0;j<n;j++)b.q(c,g[e][j],g[e][j+1],c,o.cap||col,[c[0],c[1],c[2]+(e?-.1:.1)])}}
  tube(pts,r,col,b=this.D){for(let i=0;i<pts.length-1;i++){const a=new T.Vector3(...pts[i]),c=new T.Vector3(...pts[i+1]),d=c.clone().sub(a).normalize(),u=new T.Vector3(0,1,0).cross(d);if(u.length()<.01)u.set(1,0,0);u.normalize();const v=d.clone().cross(u),ref=a.clone().add(c).multiplyScalar(.5).toArray();for(let k=0;k<6;k++){const f=(p,q)=>p.clone().addScaledVector(u,Math.cos(q)*r).addScaledVector(v,Math.sin(q)*r).toArray(),q0=k/6*6.2832,q1=(k+1)/6*6.2832;b.q(f(a,q0),f(a,q1),f(c,q1),f(c,q0),col,ref)}}}
  geos(){return[this.P,this.S,this.D].map(g=>g.geo())}}
/* sedan tipli kuzov */
const body=(o,hi)=>{const c=new Car,L=o.L/2,r=o.r,R=r*1.2,wz=o.wz,zs=new Set;const N=hi?64:22;for(let i=0;i<=N;i++)zs.add(+(-L+i/N*o.L).toFixed(3));for(const z of[...o.pil.flat(),o.cab[0],o.cab[1],o.ws[0],o.ws[1],o.rs[0],o.rs[1]])zs.add(+z.toFixed(3));
  if(!hi)for(const w of wz)for(const k of[-1,-.8,-.4,0,.4,.8,1])zs.add(+(w+k*R).toFixed(3));
  const Z=[...zs].sort((a,b)=>a-b).filter((z,i,a)=>!i||z-a[i-1]>.012);
  const sec=z=>{const w=kf(o.w,z),yb=kf(o.bot,z),be=kf(o.belt,z),tp=Math.max(kf(o.top,z),be+.015),inC=tp>be+.12,u=clamp((tp-be)/(o.H-be),0,1),cw=w*lerp(.93,o.rb||.9,u),rw=lerp(w*.86,o.rw,u);let ay=0;for(const q of wz){const d=Math.abs(z-q);if(d<R)ay=Math.max(ay,r+Math.sqrt(R*R-d*d))}
    const p=[[0,yb],[w*.86,yb],[w*.985,yb+.07],[w,lerp(yb,be,.42)],[w*(o.cr||1.0),be-.16],[w*.985,be-.05],[cw,be],[cw-.005,be+.025*u],[rw,Math.max(be+.02*u,tp-.075*u)],[rw*.9,tp-.015*u],[rw*.5,tp+.02]];
    if(ay>0)for(let j=0;j<5;j++)p[j][1]=Math.max(p[j][1],Math.min(ay,be-.03));const full=p.map(q=>[q[0],q[1],z]);full.push([0,tp+.03,z]);for(let j=p.length-1;j>=0;j--)full.push([-p[j][0],p[j][1],z]);return full};
  const g=Z.map(sec),J=g[0].length-1,inP=z=>o.pil.some(p=>z>p[0]-.001&&z<p[1]+.001),col=o.col;
  c.skin(g,(i,j)=>{const z=(Z[i]+Z[i+1])/2,k=j<11?j:J-1-j,arch=wz.some(w=>Math.abs(z-w)<R);
    if(k==0)return[c.D,DK];if(k<=1)return[c.D,DK];
    if(k==2&&!arch&&o.sill)return[c.D,DK];
    const glass=z>o.cab[0]&&z<o.cab[1];if(k==7&&glass)return inP(z)?[o.bp?c.P:c.D,o.bp?col:DK]:[c.S,GLS];
    if((k==9||k==10)&&((z>o.ws[0]&&z<o.ws[1])||(z>o.rs[0]&&z<o.rs[1])))return[c.S,GLS];
    if((k==9||k==10)&&o.roof&&z>=o.rs[1]&&z<=o.ws[0])return[c.S,0x111418];return[c.P,o.tone&&k==3?o.tone:col]});
  for(const e of[0,g.length-1]){const s=g[e],m=[0,(kf(o.bot,Z[e])+kf(o.belt,Z[e]))/2,Z[e]];for(let j=0;j<J;j++)c.P.q(m,s[j],s[j+1],m,col,[0,m[1],Z[e]+(e?-.2:.2)])}
  // səthə yapışan detal
  const at=(z,t)=>{const s=sec(z),i=Math.min(J-1,Math.floor(t)),f=t-i;return s[i].map((v,k)=>lerp(v,s[i+1][k],f))};
  c.patch=(z0,z1,t0,t1,cl,b=c.D,off=.012)=>mir(sd=>{const n=3,m=2,P=(a,b_)=>{const p=at(lerp(z0,z1,a),lerp(t0,t1,b_));return[sd*(p[0]+off),p[1]+off*.3,p[2]+(z0+z1>0?1:-1)*(Math.abs(z0+z1)>L?off:0)]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)b.q(P(i/n,j/m),P((i+1)/n,j/m),P((i+1)/n,(j+1)/m),P(i/n,(j+1)/m),cl,[0,.5,(z0+z1)/2])});
  c.fz=L;c.W=[];mir(s=>wz.forEach(z=>c.W.push([s*(o.tw||kf(o.w,z)-.12),r,z])));
  if(hi||1)mir(s=>wz.forEach(z=>c.D.box(s*(kf(o.w,z)-.42),.16,z,.5,r*1.9,R*1.75,0x08090a)));
  const mz=o.ws[1]-.42,my=kf(o.belt,mz)+.07,mx=kf(o.w,mz);mir(s=>{c.P.box(s*(mx+.1),my,mz,.2,.13,.13,col,{w2:.17,d2:.09});c.S.box(s*(mx+.1),my+.015,mz-.068,.15,.095,.01,0x8fa3ad)});
  for(const z of o.doors||[])c.patch(z-.006,z+.006,2.2,5.9,0x050505,c.D,.004);for(const z of o.hnd||[])c.patch(z-.09,z+.09,4.75,5,o.chr?CHR:col,o.chr?c.S:c.P,.025);
  if(o.det)o.det(c,{at,L});c.o=o;c.r=r;return c};
const plate=(c,z,y,d)=>{c.D.box(0,y,z,.54,.125,.02,0xf4f4f4);c.D.box(-.245,y+.005,z+d*.004,.04,.115,.024,0x0a5fb4);for(let i=0;i<6;i++)c.D.box(-.16+i*.072,y+.035,z+d*.004,.035,.06,.024,0x111111)};
const WH=(r,w,st)=>{const g=new Car,n=st=='lo'?14:30,pr=[[-w/2,r*.64],[-w/2,r*.9],[-w*.36,r*.985],[0,r],[w*.36,r*.985],[w/2,r*.9],[w/2,r*.64]],gr=[];for(let i=0;i<=n;i++){const a=-i/n*6.28319;gr.push(pr.map(p=>[p[0],Math.sin(a)*p[1],Math.cos(a)*p[1]]))}g.skin(gr,(i,j)=>[g.D,j==1||j==4?0x1b1b1d:0x101012]);
  const ring=(r0,r1,x0,x1,col,b)=>mir(s=>{for(let i=0;i<n;i++){const a=i/n*6.28319,e=(i+1)/n*6.28319,p=(t,q,x)=>[s*x,Math.sin(t)*q,Math.cos(t)*q];b.q(p(a,r0,x0),p(e,r0,x0),p(e,r1,x1),p(a,r1,x1),col,[s*-1,0,0])}});
  if(st=='f1'){ring(0,r*.66,w*.47,w*.47,0x17181b,g.S);ring(r*.5,r*.56,w*.475,w*.475,0xc7cbd0,g.S);ring(r*.8,r*.86,w*.5+.004,w*.5+.004,0xffd21f,g.D);g.S.box(0,-.04,0,w+.03,.08,.08,0xc01f1f);return g}
  ring(r*.58,r*.66,w*.42,w*.49,CHR,g.S);ring(0,r*.58,w*.12,w*.12,0x1b1d20,g.D);
  if(st!='lo')ring(r*.12,r*.45,w*.16,w*.16,0x6f757c,g.S);
  if(st=='steel'){ring(0,r*.34,w*.46,w*.4,CHR,g.S);ring(r*.34,r*.58,w*.4,w*.36,0x7c8086,g.S);return g}
  const k=st=='lo'?5:st=='multi'?10:5;mir(s=>{for(let i=0;i<k;i++){const a=i/k*6.28319,c=Math.cos(a),q=Math.sin(a),wd=st=='multi'?.028:.06,f=(R_,W_,x)=>[s*x,q*R_+c*W_,c*R_-q*W_];g.S.q(f(.03,-wd*1.2,w*.44),f(.03,wd*1.2,w*.44),f(r*.6,wd*.8,w*.45),f(r*.6,-wd*.8,w*.45),0xc9ced4,[0,0,0]);for(const z of[-1,1])g.S.q(f(.03,z*wd*1.2,w*.44),f(.03,z*wd*1.2,w*.2),f(r*.6,z*wd*.8,w*.2),f(r*.6,z*wd*.8,w*.45),0x8b9097,[s*w*.3,q*r*.3,c*r*.3])}});ring(0,r*.15,w*.46,w*.44,0xaab0b6,g.S);return g};

const HL=HOT(0xfff4dc,1.8),TL=HOT(0xf01208,1.06),AMB=HOT(0xff8a1a,.9);
const O={
sedan:{L:4.94,H:1.46,r:.36,wz:[-1.5,1.48],col:0x1c2b45,rw:.6,rb:.9,w:[[-2.47,.78],[-2.38,.87],[-1.9,.93],[-1.2,.945],[1.4,.945],[2.0,.92],[2.32,.85],[2.43,.76],[2.47,.68]],bot:[[-2.47,.4],[-2.3,.27],[-1,.2],[1.3,.19],[2.25,.18],[2.47,.26]],belt:[[-2.47,.86],[-2.36,1.0],[-1.4,1.02],[0,.97],[1.05,.95],[1.9,.87],[2.3,.8],[2.42,.74],[2.47,.66]],
 top:[[-2.47,.9],[-2.36,1.08],[-1.78,1.12],[-1.62,1.14],[-.82,1.41],[-.3,1.46],[.1,1.45],[.42,1.39],[1.2,1.0],[1.9,.93],[2.3,.84],[2.42,.77],[2.47,.68]],cab:[-1.45,1.08],ws:[.42,1.2],rs:[-1.62,-.82],pil:[[-1.45,-1.2],[-.26,-.14]],doors:[1.0,-.2,-1.12],hnd:[.02,-.98],chr:1,sill:1,
 det:(c,{L})=>{c.patch(1.98,2.36,4.15,5.85,0x20262c,c.S,.012);c.patch(2.02,2.34,4.95,5.15,HL,c.D,.02);c.patch(2.1,2.3,4.4,4.75,HL,c.D,.02);c.patch(-2.45,-2.02,4.2,5.2,HOT(0xd0120e,1),c.D,.014);c.patch(-2.45,-2.05,4.6,4.75,TL,c.D,.022);c.patch(-1.46,1.06,6.55,6.8,CHR,c.S,.008);
  c.S.box(0,.4,L-.0,.86,.25,.05,CHR,{w2:.96});c.D.box(0,.415,L+.015,.82,.22,.05,0x060708,{w2:.92});for(let i=0;i<3;i++)c.S.box(0,.45+i*.06,L+.03,.84,.014,.04,0xaab0b6);c.D.box(0,.21,L-.02,1.24,.15,.08,0x060708);mir(s=>{c.D.box(s*.55,.24,L-.03,.22,.12,.12,0x060708);c.S.box(s*.55,.22,-L-.01,.26,.07,.08,CHR)});c.S.box(0,.9,-L-.012,1.0,.02,.02,CHR);c.D.box(0,.27,-L+.0,1.1,.12,.06,0x0a0b0c);plate(c,L+.07,.27,1);plate(c,-L-.03,.62,-1)}},
taksi:{L:4.6,H:1.83,r:.35,wz:[-1.42,1.42],col:0x55247a,rw:.66,rb:.95,w:[[-2.3,.76],[-2.2,.85],[-1.6,.88],[1.4,.88],[2.0,.82],[2.3,.66]],bot:[[-2.3,.4],[-2.1,.3],[1.9,.26],[2.3,.32]],belt:[[-2.3,.92],[-2.2,1.03],[.9,1.04],[1.5,1.0],[2.05,.9],[2.3,.72]],top:[[-2.3,.96],[-2.2,1.12],[-2.02,1.62],[-1.75,1.79],[-.6,1.84],[.3,1.8],[.55,1.7],[1.08,1.1],[1.6,1.05],[2.08,.95],[2.3,.76]],cab:[-1.95,.95],ws:[.5,1.08],rs:[-2.2,-1.95],pil:[[-1.95,-1.55],[-1.0,-.9],[-.02,.1]],bp:1,doors:[.95,.04,-1.0],hnd:[.2,-.15],chr:1,
 det:(c,{L})=>{mir(s=>{for(const [r,z,cl,b] of[[.145,0,CHR,c.S],[.115,.02,HL,c.D]])for(let i=0;i<14;i++){const a=i/14*6.283,e=(i+1)/14*6.283,X=s*.56,Y=.7,Zz=L+.06+z;b.q([X,Y,Zz],[X+Math.cos(a)*r,Y+Math.sin(a)*r,Zz-.05],[X+Math.cos(e)*r,Y+Math.sin(e)*r,Zz-.05],[X,Y,Zz],cl,[X,Y,Zz-1])}});c.S.box(0,.48,L-.02,.62,.36,.08,CHR,{w2:.5});c.D.box(0,.51,L-.0,.52,.3,.08,0x07080a,{w2:.42});for(let i=-4;i<=4;i++)c.S.box(i*.052,.52,L+.02,.012,.28,.05,CHR);c.S.box(0,.3,L+.0,1.5,.09,.12,0x9aa0a7);c.S.box(0,.34,-L-.02,1.5,.1,.1,0x9aa0a7);c.patch(-2.28,-2.16,3.6,4.9,TL,c.D,.02);c.D.box(0,1.85,.3,.62,.17,.2,HOT(0xffc53a,1.3),{w2:.5});plate(c,L+.08,.3,1);plate(c,-L-.03,.62,-1)}},
kupe:{L:4.5,H:1.27,r:.365,wz:[-1.26,1.3],col:0xd6361f,rw:.5,rb:.82,cr:1.0,w:[[-2.25,.8],[-2.1,.92],[-1.3,.985],[-.3,.92],[.4,.915],[1.3,.965],[1.9,.9],[2.25,.62]],bot:[[-2.25,.34],[-2,.2],[-1,.13],[1.4,.12],[2.25,.15]],belt:[[-2.25,.82],[-2.1,.95],[-1.3,.97],[-.3,.88],[.6,.84],[1.3,.83],[1.85,.7],[2.25,.48]],top:[[-2.25,.86],[-2.12,.99],[-1.75,1.0],[-.55,1.23],[-.1,1.27],[.12,1.24],[.95,.87],[1.4,.8],[1.9,.69],[2.25,.5]],cab:[-.85,.8],ws:[.1,.84],rs:[-1.7,-.5],pil:[[-.85,-.62]],doors:[.78,-.5],hnd:[-.3],sill:1,roof:1,
 det:(c,{L})=>{c.patch(1.66,2.08,4.3,5.9,0x1a1f24,c.S,.012);c.patch(1.7,2.04,5.2,5.45,HL,c.D,.02);c.patch(-2.23,-1.9,4.5,4.85,TL,c.D,.018);c.D.box(0,.62,-L-.004,1.46,.05,.03,TL);c.D.box(0,.16,L-.05,1.12,.18,.12,0x060708,{w2:1});c.D.box(0,.1,L-.06,1.5,.035,.3,0x08090a);c.D.box(0,.2,-L+.02,1.3,.2,.1,0x08090a);mir(s=>{c.S.box(s*.34,.28,-L-.03,.15,.1,.1,0xaab0b6);c.D.box(s*.72,1.0,-2.02,.05,.2,.2,DK)});c.P.box(0,1.19,-2.06,1.72,.035,.34,c.o?.col||0xd6361f);mir(s=>c.D.box(s*.95,.42,-.72,.03,.28,.36,0x060708));plate(c,-L-.02,.44,-1)}},
jiquli:{L:4.12,H:1.43,r:.305,wz:[-1.16,1.26],col:0xb9342a,rw:.6,rb:.93,w:[[-2.06,.74],[-2.0,.8],[2.0,.8],[2.06,.76]],bot:[[-2.06,.34],[-1.9,.26],[1.9,.25],[2.06,.32]],belt:[[-2.06,.82],[-2.0,.9],[2.0,.86],[2.06,.8]],top:[[-2.06,.84],[-2.0,.95],[-1.32,.98],[-1.24,1.0],[-.86,1.37],[-.5,1.42],[.1,1.42],[.32,1.36],[.78,.97],[1.2,.94],[2.0,.89],[2.06,.82]],cab:[-1.1,.7],ws:[.3,.78],rs:[-1.26,-.86],pil:[[-1.1,-.96],[-.24,-.16]],bp:1,doors:[.72,-.2,-.98],hnd:[-.05,-.85],chr:1,
 det:(c,{L})=>{c.D.box(0,.5,L-.02,1.5,.3,.06,0x0b0c0e);c.S.box(0,.47,L+.0,.5,.36,.07,CHR);for(let i=-4;i<=4;i++)c.D.box(i*.05,.49,L+.02,.02,.32,.07,0x101113);mir(s=>{c.D.box(s*.45,.52,L+.005,.3,.25,.06,HL);c.D.box(s*.68,.52,L+.005,.1,.25,.06,AMB);c.D.box(s*.6,.5,-L-.01,.3,.26,.04,TL);c.D.box(s*.42,.5,-L-.01,.06,.26,.04,0xf4f4f4)});for(const z of[L+.08,-L-.08]){c.S.box(0,.34,z,1.62,.11,.1,CHR);c.D.box(0,.365,z+Math.sign(z)*.03,1.64,.05,.07,DK)}c.patch(-1.9,1.9,3.6,3.75,CHR,c.S,.01);plate(c,-L-.04,.55,-1);plate(c,L+.14,.35,1)}},
suv:{L:4.7,H:1.74,r:.39,wz:[-1.4,1.42],col:0xffffff,rw:.64,rb:.92,w:[[-2.35,.8],[-2.2,.92],[-1.4,.96],[1.5,.96],[2.1,.88],[2.35,.72]],bot:[[-2.35,.46],[-2.1,.34],[1.9,.3],[2.35,.38]],belt:[[-2.35,.98],[-2.2,1.1],[1,1.08],[1.9,.99],[2.35,.8]],top:[[-2.35,1.02],[-2.25,1.2],[-1.95,1.6],[-1.6,1.7],[-.2,1.75],[.2,1.7],[1.1,1.14],[1.9,1.04],[2.35,.84]],cab:[-1.9,1.0],ws:[.2,1.1],rs:[-2.25,-1.9],pil:[[-1.9,-1.7],[-1.1,-1.0],[-.12,0]],doors:[.95,-.05,-1.0],hnd:[.15,-.85],sill:1,
 det:(c,{L})=>{c.patch(2.0,2.28,4.2,5.4,HL,c.D,.015);c.patch(-2.32,-2.1,4,5.6,TL,c.D,.015);c.D.box(0,.5,L-.02,1.0,.28,.07,0x090a0c);c.S.box(0,.3,L-.02,1.1,.1,.08,0x9aa0a7);plate(c,L+.05,.36,1);plate(c,-L-.03,.7,-1)}}
};
Object.assign(O,{hecbek:{L:4.06,H:1.48,r:.32,wz:[-1.28,1.3],col:0x2f7d4a,rw:.6,rb:.9,w:[[-2.03,.76],[-1.95,.85],[-1.3,.875],[1.2,.875],[1.7,.83],[2.03,.64]],bot:[[-2.03,.36],[-1.85,.24],[1.7,.22],[2.03,.3]],belt:[[-2.03,.9],[-1.95,.98],[0,.95],[1.0,.92],[1.7,.83],[2.03,.66]],
 top:[[-2.03,.94],[-1.98,1.14],[-1.8,1.42],[-1.45,1.48],[-.2,1.5],[.22,1.43],[.95,.97],[1.6,.87],[2.03,.68]],cab:[-1.72,.92],ws:[.22,.95],rs:[-1.98,-1.76],pil:[[-1.72,-1.42],[-.42,-.32]],doors:[.88,-.37,-1.36],hnd:[-.15,-1.2],sill:1,
 det:(c,{L})=>{c.patch(1.62,1.95,4.1,5.5,0x20262c,c.S,.012);c.patch(1.66,1.92,4.6,5.2,HL,c.D,.02);c.patch(-2.0,-1.78,4.3,5.7,TL,c.D,.016);c.D.box(0,.33,L-.03,.9,.2,.06,0x0a0b0c,{w2:1});c.S.box(0,.62,L-.0,.5,.05,.05,CHR);c.D.box(0,.25,-L+.02,1.2,.16,.08,0x0a0b0c);plate(c,L+.03,.4,1);plate(c,-L-.03,.62,-1)}},
pikap:{L:5.3,H:1.82,r:.41,wz:[-1.72,1.62],col:0xb8bcc0,rw:.66,rb:.93,w:[[-2.65,.86],[-2.55,.95],[2.0,.95],[2.4,.88],[2.65,.74]],bot:[[-2.65,.56],[-2.4,.44],[2.3,.4],[2.65,.5]],belt:[[-2.65,1.02],[-2.55,1.12],[1.3,1.13],[2.2,1.07],[2.65,.92]],
 top:[[-2.65,1.06],[-2.55,1.16],[-.62,1.16],[-.55,1.2],[-.48,1.76],[.75,1.8],[1.3,1.24],[2.2,1.12],[2.65,.96]],cab:[-.46,1.25],ws:[.75,1.3],rs:[-.56,-.47],pil:[[-.46,-.34],[.3,.4]],doors:[1.25,.35,-.45],hnd:[.6,-.25],sill:1,chr:1,
 det:(c,{L})=>{c.D.box(0,1.13,-1.6,1.66,.025,2.0,0x17191c);c.patch(-2.63,-2.45,4.0,5.6,TL,c.D,.016);c.patch(2.3,2.6,4.2,5.5,HL,c.D,.016);c.S.box(0,.6,L-.02,1.5,.38,.08,CHR,{w2:1.3});c.D.box(0,.62,L+.0,1.4,.32,.08,0x090a0c,{w2:1.2});c.D.box(0,.36,L+.02,1.75,.16,.14,0x2a2c30);c.D.box(0,.45,-L-.02,1.75,.14,.12,0x2a2c30);for(const s of[-1,1])c.S.box(s*.84,1.2,-1.6,.05,.05,2.0,CHR);plate(c,L+.1,.4,1);plate(c,-L-.04,.75,-1)}},
miniven:{L:5.0,H:1.96,r:.34,wz:[-1.62,1.62],col:0xe9ecef,rw:.74,rb:.95,w:[[-2.5,.8],[-2.42,.93],[2.0,.95],[2.35,.85],[2.5,.66]],bot:[[-2.5,.42],[-2.3,.3],[2.1,.28],[2.5,.34]],belt:[[-2.5,.95],[-2.42,1.06],[1.5,1.06],[2.2,.95],[2.5,.74]],
 top:[[-2.5,1.0],[-2.47,1.84],[-2.33,1.96],[1.0,1.96],[1.32,1.8],[2.1,1.1],[2.5,.8]],cab:[-2.3,1.62],ws:[1.28,2.1],rs:[-2.49,-2.33],pil:[[-2.3,-2.05],[-.12,0],[1.05,1.25]],bp:1,doors:[1.6,.45],hnd:[.6,-.3],sill:1,
 det:(c,{L})=>{c.patch(2.05,2.4,4.2,5.5,HL,c.D,.015);c.patch(-2.48,-2.3,3.6,6.2,TL,c.D,.016);c.S.box(0,.55,L-.04,1.1,.18,.06,CHR,{w2:1.0});c.D.box(0,.3,L-.02,1.6,.16,.1,0x0a0b0c);c.D.box(0,.3,-L+.02,1.6,.16,.1,0x0a0b0c);c.D.box(0,1.0,-.2,.012,.02,2.6,0x050505);plate(c,L+.03,.42,1);plate(c,-L-.03,.75,-1)}}});
O.polis={...O.sedan,tone:0x1d4fa8,det:(c,a)=>{O.sedan.det(c,a);c.patch(-1.5,1.3,3.25,3.75,0x1d4fa8,c.P,.006);c.D.box(0,1.455,-.32,1.0,.06,.26,0x1a1c20);mir(s=>{c.D.box(s*.27,1.5,-.32,.44,.1,.22,s>0?HOT(0x2a5cff,1.2):HOT(0xff2020,1.15))});c.S.box(0,1.5,-.32,.08,.1,.22,0xdfe3e8)}};
/* Formula bolidi */
const formula=o=>{const c=new Car,k=o.col,w=o.c2??0xf2f4f6,a3=o.c3??w,K=0x0d0e10;c.o=o;c.r=.36;c.fz=2.75;
  c.loft([[-2.35,.42,.1,.14,.7],[-1.5,.5,.2,.28,.7],[-.7,.52,.33,.36,.65],[0,.46,.36,.3,.6],[.75,.42,.31,.25,.6],[1.5,.4,.2,.16,.7],[2.2,.33,.13,.1,.8],[2.62,.27,.08,.05,.9]],k,{n:20,m:8,cf:t=>t>.86?w:0});
  c.loft([[-2.0,.62,.03,.14,.9],[-1.2,.74,.07,.24,.9],[-.62,.82,.13,.24,.85],[-.46,.86,.14,.17,.85]],k,{n:16,m:6});c.D.box(0,.8,-.452,.17,.15,.02,0x050505);
  c.P.box(0,.78,-1.5,.025,.3,.9,w,{d2:.5});
  mir(s=>{c.loft([[-1.75,.26,.1,.1,.7],[-1.1,.34,.27,.19,.6],[-.3,.38,.34,.23,.5],[.28,.4,.3,.2,.45]],k,{x:s*.5,n:18,m:7,cf:(t,a)=>a>.5&&t>.35&&t<.5?w:0});c.D.box(s*.52,.25,.285,.5,.26,.02,0x050505);
    c.D.box(s*.5,.09,-.5,.85,.05,2.9,K);c.D.box(s*.94,.12,-.6,.02,.16,1.6,K);
    for(const [z,wx] of[[1.62,.78],[-1.55,.72]]){for(const [y,dz] of[[.5,.22],[.5,-.2],[.24,.24],[.24,-.18]])c.tube([[s*.14,y+.02,z+dz*(z>0?-.2:.6)],[s*wx,y-.03,z+dz*.2]],.016,K);c.tube([[s*.14,.5,z-.1],[s*wx,.3,z]],.014,K)}
    c.P.box(s*.42,.12,2.7,.74,.025,.34,a3,{});c.D.box(s*.46,.19,2.56,.82,.022,.2,K);c.P.box(s*.48,.25,2.42,.78,.022,.17,k);c.P.box(s*.92,.1,2.56,.025,.28,.56,k,{d2:.4});c.tube([[s*.1,.25,2.5],[s*.1,.13,2.7]],.02,K);
    c.P.box(s*.5,.62,-2.35,.025,.42,.5,k);c.D.box(s*.5,.2,-2.3,.02,.42,.34,K);
    c.P.box(s*.5,.66,.6,.2,.1,.05,k);c.S.box(s*.5,.67,.572,.16,.075,.01,0x9fb2bb);c.tube([[s*.3,.62,.55],[s*.42,.7,.6]],.012,K);
    c.tube([[s*.0,.72,.62],[s*.17,.86,.36],[s*.26,.87,-.05],[s*.2,.84,-.42]],.034,K)});
  c.tube([[0,.6,.74],[0,.74,.6]],.03,K);c.P.box(0,.93,-2.42,.98,.028,.26,w);c.D.box(0,.5,-2.36,.98,.02,.2,K);c.tube([[0,.45,-2.2],[0,.93,-2.4]],.022,K);c.D.box(0,.3,-2.62,.1,.16,.04,TL);c.D.box(0,.1,-2.35,.95,.16,.4,K,{w2:.9});
  // kokpit və dəbilqə
  c.D.box(0,.72,.12,.44,.035,.86,0x070809,{w2:.36});c.loft([[-.2,.84,.04,.05,1],[-.12,.86,.13,.12,1],[.02,.87,.14,.14,1],[.13,.85,.11,.1,1],[.17,.84,.05,.05,1]],o.helm??0xffd21f,{n:14,m:4});c.S.box(0,.85,.125,.2,.07,.07,0x0b1015);
  c.W=[];mir(s=>{c.W.push([s*.83,.36,-1.55],[s*.82,.36,1.62])});c.fw=1;
  // 2026 qaydaları: təkərlər arası 3,4 m, en 1,9 m
  for(const g of[c.P,c.S,c.D])for(let i=0;i<g.p.length;i+=3){g.p[i]*=.95;g.p[i+2]*=1.07}for(const w of c.W){w[0]*=.95;w[2]*=1.07}return c};

const SPEC={
bus:{n:'Avtobus (LNG)',d:'Qırmızı, maye təbii qazla işləyən şəhər avtobusu',max:36,acc:6.4,lat:12,gr:3.2,m:9,hw:1.25,hl:5.55,wh:['steel',.3],snd:.6,fc:2.6,cols:[0xb91f27]},
busE:{n:'Elektrik avtobus',d:'Yaşıl, tam elektrikli şəhər avtobusu',max:33,acc:7.4,lat:12,gr:3.2,m:9.4,hw:1.25,hl:5.55,wh:['steel',.3],snd:.5,fc:1.4,cols:[0x1f9a4a]},
sedan:{n:'Biznes sedan',d:'Arxa çəkişli alman sedanı tipi, 4 qapı',max:66,acc:15.5,lat:26,gr:10,m:1.8,hw:.95,hl:2.47,wh:['multi',.27],snd:1,cols:[0x1c2b45,0x0f1114,0xc9ced3,0xf2f3f4,0x6b1620,0x31453a]},
formula:{n:'Formula bolidi',d:'Açıq təkər, halo, qanadlar',max:92,acc:31,lat:44,gr:14,m:.85,hw:.98,hl:2.75,wh:['f1',.38],snd:2.3,cols:[0x00a3ad,0xc8102e,0x17305e,0xff6b1a,0x111317,0xe9ecef]},
taksi:{n:'Badımcan taksi',d:'Bakının bənövşəyi taksisi',max:53,acc:11.5,lat:22,gr:8.5,m:1.9,hw:.89,hl:2.3,wh:['steel',.22],snd:.85,cols:[0x55247a,0x111317]},
kupe:{n:'İdman kupesi',d:'Alçaq, iki qapılı, arxa qanadlı',max:78,acc:21,lat:29,gr:10.5,m:1.4,hw:.98,hl:2.25,wh:['star',.3],snd:1.35,cols:[0xd6361f,0xf0b81c,0xeceff1,0x12151a,0x1d5fa8,0x2f7d4a]},
jiquli:{n:'Jiquli 07',d:'Dördkünc klassika, asan sürüşür',max:45,acc:10.5,lat:20,gr:5.6,m:1.05,hw:.82,hl:2.1,wh:['steel',.18],snd:.75,cols:[0xb9342a,0xf1efe6,0x27466f,0x3d5c50,0xd9b25a,0x15171b]},
suv:{n:'Krossover',d:'Hündür gövdə, tam ötürücü, ailə maşını',max:58,acc:13.5,lat:23,gr:9,m:2.0,hw:.96,hl:2.35,wh:['multi',.3],snd:.95,cols:[0xf2f3f4,0x15171b,0x8a9198,0x1f3d66,0x7a1818,0x5b4636]},
hecbek:{n:'Hibrid hetçbek',d:'Kiçik, qənaətcil, şəhər üçün. Ən az yanacaq yandırır',max:50,acc:11.5,lat:23,gr:9.5,m:1.25,hw:.88,hl:2.03,wh:['multi',.22],snd:.8,fc:.6,cols:[0x2f7d4a,0xe9ecef,0x9aa1a8,0x1f3d66,0xb8342a,0x15171b]},
pikap:{n:'Pikap',d:'Böyük kuzov, güclü mühərrik, çox yanacaq',max:56,acc:13,lat:21,gr:8,m:2.3,hw:.96,hl:2.65,wh:['steel',.3],snd:.9,fc:1.35,cols:[0xb8bcc0,0x15171b,0x7a1818,0x2f4b41,0xf2f3f4,0x1f3d66]},
miniven:{n:'Miniven',d:'7 yerlik ailə və xidmət maşını',max:52,acc:11,lat:20,gr:8,m:2.2,hw:.95,hl:2.5,wh:['multi',.25],snd:.85,fc:1.15,cols:[0xe9ecef,0x15171b,0x9aa1a8,0x1f3d66,0x7a1818]},
polis:{n:'Polis sedanı',d:'Ağ-mavi, işıq paneli. Siqnal düyməsi sirenanı yandırır',max:68,acc:16,lat:26,gr:10,m:1.8,hw:.95,hl:2.47,wh:['multi',.27],snd:1,cols:[0xf4f5f7,0x15171b]}};
Object.assign(SPEC,{
bsed:{n:'Qara biznes sedan',d:'Premium sedan, real 3D model',max:68,acc:16,lat:26,gr:10,m:1.85,hw:.95,hl:2.47,wh:['multi',.27],snd:1,cols:[0x15171b]},
lux:{n:'Lüks limuzin',d:'Uzun, sakit, rahat. Real 3D model',max:64,acc:14,lat:24,gr:9,m:2.2,hw:.98,hl:2.6,wh:['multi',.27],snd:.9,fc:1.25,cols:[0x8b8270]},
mini:{n:'Elektro mini',d:'Kiçik şəhər maşını, çox az enerji yandırır',max:43,acc:10.3,lat:21,gr:9,m:.9,hw:.82,hl:1.3,wh:['multi',.2],snd:.6,fc:.45,cols:[0x9fe0a0]}});
Object.assign(SPEC.sedan,{d:'Arxa çəkişli sedan, real 3D model',hw:.95,hl:2.45,cols:[0x26386e]});Object.assign(SPEC.kupe,{d:'Alçaq idman kupesi, real 3D model',hw:1.0,hl:2.3,cols:[0xf2f3f4]});Object.assign(SPEC.suv,{d:'Hündür, tam ötürücü, damda baqaj. Real 3D model',hw:1.0,hl:2.42,cols:[0xc08a5e]});Object.assign(SPEC.taksi,{d:'Bakının bənövşəyi London tipli taksisi, real 3D model',hw:.9,hl:2.3,cols:[0x55247a]});
/* real avtomobil modelləri: OpenX Assets (CC-BY-4.0), loqosuz və nömrəsiz, materiallı */
const XM={x_rod:['m1_mercedes_sl65amg_2008','Lüks rodster','V12 mühərrikli, açılan damlı böyük lüks kupe',74,19,28,1.75,1.25,[0x15171b,0xc9ced3,0xf2f3f4,0x7a1620,0x1c2f5e],[12,650,6500,7,4]],
 x_bsuv:['m1_audi_q7_2015','Böyük lüks SUV','7 yerlik, tam ötürücü, rahat və güclü',62,14,24,2.2,1.15,[0x15171b,0xf2f3f4,0x9aa1a8,0x1f3d66],[6,700,6200,8,4]],
 x_spr:['m1_audi_tt_2014_roadster','İdman rodsteri','Kiçik, yüngül, iti dönən iki yerlik',72,19.5,29,1.35,1.1,[0xc8202a,0xe8c21a,0xf2f3f4,0x15171b],[4,850,7000,6,6]],
 x_ksuv:['m1_bmw_x1_2016','Premium krossover','Kompakt, arxa çəkişə yaxın hiss, şəhər üçün',62,15,25,1.6,1.0,[0xf2f3f4,0x15171b,0x1c2f5e,0x7a1620],[4,800,6500,8,4]],
 x_dus:['m1_dacia_duster_2010','Yolsuzluq krossoveri','Sadə, möhkəm, kəndə və qəsəbəyə uyğun',50,11,21,1.35,.95,[0xd9732a,0xf2f3f4,0x9aa1a8,0x2f4b41],[4,800,5800,6,6]],
 x_ail:['m1_hyundai_tucson_2015','Ailə krossoveri','Rahat və qənaətcil gündəlik maşın',56,12.5,23,1.6,1.0,[0x9aa1a8,0xf2f3f4,0x15171b,0x7a1620],[4,750,6200,6,4]],
 x_seh:['m1_mini_countryman_2016','Şəhər krossoveri','Kiçik ölçülü, oynaq, damı fərqli rəngdə',56,13.5,25,1.4,.85,[0x0e4a5e,0xc8202a,0xf2f3f4,0x15171b],[4,850,6500,6,5]],
 x_el:['m1_volvo_ex30_2024','Elektrik krossover','Səssiz, ani təkan, yanacaq yox: batareya',58,17,25,1.8,.3,[0x5a6068,0xf2f3f4,0x15171b,0x1c2f5e],[0,0,0,0,0]],
 x_uni:['m1_volvo_v60_polestar_2013','İdman universalı','Uzun, alçaq, güclü ailə universalı',70,17.5,27,1.7,1.1,[0x2f6fd0,0xf2f3f4,0x15171b,0x9aa1a8],[6,750,6800,8,4]],
 x_van:['n1_fiat_ducato_2014','Furqon','Böyük yük və sərnişin furqonu',54,10,18,2.4,1.25,[0xf2f3f4,0x9aa1a8,0x1c2f5e],[4,700,4500,6,7]],
 x_pik:['n2_gmc_hummer_2021_pickup','Elektrik pikap','Nəhəng, ağır, çox güclü elektrik pikap',58,16,20,3.0,.35,[0xf2f3f4,0x15171b,0x6f8f3a],[0,0,0,0,0]],
 x_cyb:['n2_tesla_cybertruck_2024','Polad pikap','Paslanmayan polad gövdəli, bucaqlı elektrik pikap',62,18,21,2.9,.35,[0xb9bec4,0x15171b],[0,0,0,0,0]]};
for(const k in XM){const x=XM[k];SPEC[k]={n:x[1],d:x[2]+'. Real 3D model',max:x[3],acc:x[4],lat:x[5],gr:x[5]*.38,m:x[6],hw:.95,hl:2.4,wh:['multi',.3],snd:x[4]/14,fc:x[7],cols:x[8],xm:x[0]}}
/* motosikllər: vinish.dev modelləri (CC BY 4.0), markasız; moto/<fayl>.json, yalnız seçiləndə yüklənir */
const MT={m_nak:['street-motorcycle','Şəhər motosikli','Yüngül, oynaq, şəhər içi üçün ən rahatı',62,21,27,.24,.45,[2,1300,10500,6,5],0xd8480f],
 m_spo:['sport-motorcycle','İdman motosikli','Ən sürətlisi: ani təkan, dərin əyilmə',84,28,31,.23,.6,[4,1400,14000,6,6],0xe9ebec],
 m_caf:['cafe-racer','Kafe reyser','Klassik üslub, alçaq sükan, iti dönür',60,20,27,.23,.45,[2,1100,9000,5,7],0x0d3b27],
 m_cru:['cruiser-motorcycle','Kruizer','Ağır, sakit, dərindən gurlayan V2',52,17,21,.34,.65,[2,850,5600,5,9],0x0b4a50],
 m_cho:['chopper','Çopper','Uzun çəngəl, geniş dönmə, bol xrom',50,16,19,.36,.7,[2,800,5400,5,10],0x3b1163],
 m_tur:['touring-motorcycle','Turist motosikli','Şüşəli və çantalı, uzun yol üçün',60,18.5,23,.38,.6,[4,950,8500,6,4],0x16385e],
 m_adv:['adventure-motorcycle','Macəra motosikli','Hündür, torpaq yolda da yaxşı gedir',56,18.5,25,.3,.5,[2,1100,8500,6,6],0xb7965c],
 m_end:['enduro-motorcycle','Enduro','Yolsuzluq ustası: torpaqda sürəti az itir',42,19,24,.17,.35,[1,1500,9500,5,8],0xc41d1a],
 m_sku:['scooter','Skuter','Balaca, asan, az yanacaq yandırır',30,12,22,.16,.25,[1,1500,8000,0,4],0x86bda6],
 m_mop:['moped','Moped','Nostalji moped: yüngül, yavaş, çox qənaətcil',22.5,10.5,19,.13,.18,[1,1700,7000,0,5],0xd99a12],
 m_vin:['vintage-motorcycle','Köhnə klassika','Sadə, yavaş, xarakterli',38,12.5,20,.24,.4,[1,900,5500,4,9],0x0c0d0f],
 m_pol:['police-motorcycle','Polis motosikli','Siqnal düyməsi sirenanı yandırır',66,21,25,.36,.55,[4,1000,9000,6,4],0xe9ebec]};
for(const k in MT){const x=MT[k];SPEC[k]={n:x[1],d:x[2]+'. Real 3D model',max:x[3],acc:x[4],lat:x[5],gr:x[5]*.4,m:x[6],hw:.4,hl:1.05,wh:['multi',.2],snd:1,fc:x[7],cols:[x[9]],mt:1,off:k=='m_end'?.25:k=='m_adv'?.45:1}}
{const PG=[0xf4f4f2,0x15171b,0xb9bec4,0x5a6068,0x1c2f5e,0x2f6fd0,0x7fb2e5,0x7a1620,0xc8202a,0x1f5a3a,0x6f8f3a,0xd9c7a0,0x6b4a2e,0xe2761b,0xe8c21a,0x5b2a7a];
  for(const k in SPEC){const c=SPEC[k];if(k=='formula'||k=='bsed'||k=='lux'||k=='bus'||k=='busE'||k=='polis'||k=='m_pol')continue;c.cols=[...new Set([...c.cols,...PG])]}}
for(const t in TEAMS)SPEC['f1_'+t]={...SPEC.formula,n:TEAMS[t].n+' bolidi',d:'2026 Formula 1 maşını, '+DRV.filter(d=>d[3]==t).map(d=>d[1].split(' ').at(-1)).join(' və ')+' sürür',team:t,cols:[TEAMS[t].c[0]]};
/* NPC yük maşınları (kabin və şassi bir, kuzov dörd növ): [kuzov, ad] */
/* [kuzov, ad, max, acc]: yüngül furqon cəld, dolu betonqarışdıran ən ağır */
const YUK={yuk_tip:['tip','Özüboşaldan yük maşını',38,6.4],yuk_mix:['mix','Betonqarışdıran',36,6],yuk_box:['box','Furqonlu yük maşını',42,7.2],yuk_tnt:['tnt','Tentli yük maşını',41,6.8]};
for(const k in YUK)SPEC[k]={n:YUK[k][1],d:'Ağır yük maşını',max:YUK[k][2],acc:YUK[k][3],lat:12,gr:3.2,m:8.5,hw:1.25,hl:3.78,wh:['steel',.3],snd:.7,fc:2.4,cols:[0xf4f4f2],tk:1};
const isTk=k=>!!SPEC[k]?.tk;
const carX=k=>{const t=SPEC[k]?.team;return t?{team:t,num:DRV.find(d=>d[3]==t)[2]}:undefined};
const mkGeo=(k,col,hi,x)=>{if(k=='bus'||k=='busE')return busCar(col);if(k=='formula'||SPEC[k]?.team)return formula({col,...x});const o={...O[k],col};return body(o,hi)};
const hotMat=(p)=>{const m=new T.MeshStandardMaterial({vertexColors:true,side:2,...p});m.onBeforeCompile=s=>{s.uniforms.uG=glow;s.fragmentShader='uniform float uG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#ifdef USE_COLOR\nfloat hh=max(vColor.r,max(vColor.g,vColor.b));totalEmissiveRadiance+=vColor.rgb*smoothstep(.93,1.,hh)*(1.-smoothstep(.93,1.,min(vColor.r,min(vColor.g,vColor.b)))*step(hh,1.02))*(.1+uG*1.4);\n#endif')};return m};
const CM=[soft(new T.MeshStandardMaterial({vertexColors:true,side:2,metalness:.35,roughness:.2,envMapIntensity:1.35})),soft(new T.MeshStandardMaterial({vertexColors:true,side:2,metalness:.75,roughness:.1,envMapIntensity:1.5})),hotMat({metalness:0,roughness:.72,envMapIntensity:.6})];
const busCar=(col=0xffffff)=>{const c=new Car;c.loft([[-5.5,1.62,1.2,1.28,.22],[-5.3,1.65,1.25,1.33,.2],[5.2,1.65,1.25,1.33,.2],[5.5,1.6,1.18,1.25,.24]],col,{n:28,m:2});mir(s=>{c.S.box(s*1.25,1.45,.1,.02,.95,10,GLS);c.D.box(s*.9,.55,5.48,.4,.18,.08,HL);c.D.box(s*.95,.8,-5.5,.2,.5,.06,TL);for(const z of[-3.2,3.4])c.D.box(s*1.1,.2,z,.34,.85,1.2,0x08090a)});c.S.box(0,1.2,5.5,2.1,1.35,.04,GLS);c.S.box(0,1.6,-5.5,1.9,.9,.04,GLS);c.D.box(0,2.62,5.5,1.5,.24,.06,HOT(0xffa21a,1.1));c.W=[];mir(s=>c.W.push([s*1.1,.47,-3.2],[s*1.1,.47,3.4]));c.r=.47;return c};
const mergeW=(c,w)=>{const add=(d,g,p)=>{for(let i=0;i<g.p.length;i+=3){d.p.push(g.p[i]+p[0],g.p[i+1]+p[1],g.p[i+2]+p[2])}d.n.push(...g.n);d.c.push(...g.c);d.u.push(...g.u)};for(const p of c.W){add(c.S,w.S,p);add(c.D,w.D,p)}return c.geos()};
const NT=78,TT=[['sedan',.32],['jiquli',.09],['suv',.2],['taksi',.12],['bus',.08],['hecbek',.11],['pikap',.04],['miniven',.04]].map(([k,p])=>{const c=k=='bus'?busCar():mkGeo(k,k=='taksi'?0x55247a:0xffffff,0),g=mergeW(c,WH(c.r,k=='bus'?.3:.22,'lo')),ms=g.map((q,i)=>{const m=new T.InstancedMesh(q,CM[i],NT);m.frustumCulled=false;m.count=0;m.castShadow=i!=1;m.instanceMatrix.setUsage(T.DynamicDrawUsage);if(!i)m.setColorAt(0,new T.Color(1,1,1));scene.add(m);return m});const s=SPEC[k]||{};return{k,ms,p,l:k=='bus'?11:O[k].L,hw:k=='bus'?1.25:k=='suv'?.96:s.hw,m:k=='bus'?9:k=='suv'?2:s.m}});
const PAINT=[0xf4f4f2,0xf4f4f2,0x15171b,0x9aa1a8,0xc9cdd1,0x7a1818,0x1f3d66,0xcdbb93,0x2f4b41,0x15171b];
const PCM=[soft(new T.MeshPhysicalMaterial({vertexColors:true,side:2,metalness:.4,roughness:.36,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1})),CM[1],CM[2]];
/* əyləc işıqları: [x, y, arxa z] */
const BLP={bus:[.95,.8,5.5],sedan:[.62,.78,2.47],taksi:[.6,.88,2.3],kupe:[.62,.64,2.25],jiquli:[.6,.5,2.06],suv:[.66,.95,2.35],formula:[0,.3,2.84],hecbek:[.6,.82,2.03],pikap:[.68,.82,2.65],miniven:[.66,.95,2.5]},blM=new T.MeshBasicMaterial({color:0xff1a0a,toneMapped:false,side:2});/* faralar yananda arxa stoplar zəif yanır, əyləcdə parlaq */const blD=new T.MeshBasicMaterial({color:0x8c0c05,toneMapped:false,side:2});
const geoC={},wheelC={};
const flapG=new T.BoxGeometry(.93,.024,.17).translate(0,0,-.08),flapM={};
const numTex=(n,c1,c2)=>tex(cv(128,64,g=>{g.fillStyle=hx(c1);g.fillRect(0,0,128,64);g.fillStyle=hx(c2);g.font='800 54px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.fillText(n,64,52)}));
const FBK={bsed:'sedan',lux:'sedan',mini:'hecbek'};
/* şəhər hazırdır: mənbə massivləri buraxılır */gShare=false;for(const g of gL)g.p=g.n=g.c=g.u=[];gL.length=0;
/* real modeli hələ yüklənməyən maşın: köhnə sadə görünüş göstərilmir. Menyuda boş yer (gho), oyunda yüklənmiş başqa real model; model gələndə glbDone əvəz edir */
const mRdy=k=>XM[k]?!!XG[k]:k=='polis'||k=='tyard'||k=='taksi'||isBus(k)?!!GM[k]:true,mkGho=(k,col)=>{const gr=new T.Group,b=new T.Group,bl=new T.Group;bl.visible=false;b.add(bl);gr.add(b);scene.add(gr);return{gr,body:b,bl,flap:null,fa:.45,ws:[],r:.33,spin:0,rl:0,pt:0,vr:0,vp:0,y:0,vy:0,k,col,glb:0,gho:1}},
 mkAlt=(k,col)=>{const w=mWait(k);if(w)mNeed(k);if(state=='menu'&&w)return mkGho(k,col);if(k=='polis'&&polRdy())return null;const a=[...(['x_van','x_bsuv','x_ksuv','x_dus','x_ail','x_pik','x_cyb'].includes(k)?['x_bsuv','x_ail']:['x_seh','x_ail']),...Object.keys(XG)].find(q=>XG[q]);if(a){const c=mkXCar(a,col);c.k=k;c.glb=0;return c}return w?mkGho(k,col):null};
const mkCar=(k,col,x)=>{if(MT[k])return mkMoto(k,col);if(k=='tyard')return mkTyd();if(YUK[k])return mkTruck(k,col);if(!x&&!mRdy(k)){const c=mkAlt(k,col);if(c)return c}if(!x&&XG[k])return mkXCar(k,col);if(!x&&XM[k]){const c=mkCar(['x_van','x_bsuv','x_ksuv','x_dus','x_ail','x_pik','x_cyb'].includes(k)?'suv':'sedan',col);c.k=k;c.col=col;c.glb=0;return c}if(!x&&k=='polis'&&GM.polis)return mkPolisB(col);if(!x&&GM[k])return mkGlbCar(k,col);if(!x&&k=='polis'&&(XG.x_ail||GM.sedan))return mkPolis(col);if(!x&&FBK[k]){const c=mkCar(FBK[k],col);c.k=k;c.col=col;return c}const tm=x&&TEAMS[x.team],key=k+col+(x?x.team:''),c=geoC[key]||(geoC[key]=(()=>{const q=mkGeo(k,col,1,tm?{c2:tm.c[1],c3:tm.c[2],helm:tm.c[2]}:null);return{g:q.geos(),W:q.W,r:q.r}})()),sp=SPEC[k],wk=sp.wh.join()+c.r,wg=wheelC[wk]||(wheelC[wk]=WH(c.r,sp.wh[1],sp.wh[0]).geos());
  const gr=new T.Group,b=new T.Group;c.g.forEach((g,i)=>{const m=new T.Mesh(g,PCM[i]);m.castShadow=true;m.receiveShadow=i!=1;b.add(m)});gr.add(b);const q0=BLP[k]||BLP.sedan,bl=new T.Group;for(const s of q0[0]?[-1,1]:[0]){const m=new T.Mesh(new T.PlaneGeometry(q0[0]?.3:.12,q0[0]?.09:.12),blM);m.position.set(s*q0[0],q0[1],-q0[2]-.035);bl.add(m)}bl.visible=false;b.add(bl);
  const ws=c.W.map(p=>{const s=new T.Group,q=new T.Group;s.position.set(...p);wg.forEach((g,i)=>{if(g.attributes.position.count){const m=new T.Mesh(g,CM[i]);m.castShadow=true;q.add(m)}});s.add(q);gr.add(s);return{s,q,front:p[2]>0}});
  const sh=new T.Mesh(new T.PlaneGeometry(sp.hw*2.9,sp.hl*2.45).rotateX(-Math.PI/2),blobM);sh.renderOrder=-7;gr.add(sh);scene.add(gr);let flap=null;if(tm){flap=new T.Group;flap.position.set(0,1.0,-2.42*1.07);const fm=flapM[x.team]||(flapM[x.team]=new T.MeshStandardMaterial({color:tm.c[1],roughness:.4,metalness:.2}));const f=new T.Mesh(flapG,fm);f.castShadow=true;flap.add(f);b.add(flap);
    if(x.num!==undefined){const d=new T.Mesh(new T.PlaneGeometry(.26,.13),new T.MeshBasicMaterial({map:numTex(x.num,col,tm.c[1]),toneMapped:false}));d.rotation.x=-Math.PI/2+.12;d.position.set(0,.575,1.55*1.07);b.add(d)}}
  return{gr,body:b,bl,flap,fa:.45,ws,r:c.r,spin:0,rl:0,pt:0,vr:0,vp:0,y:0,vy:0,k,col}};
/* ---------- REAL 3D MODELLƏR (CC0, Mint) ---------- */
const GLB=['sedan','bsed','lux','kupe','suv','taksi','mini','bus','busE','polis','tyard'],isBus=k=>k=='bus'||k=='busE',GM={},GIM={},GL0={sedan:.0511,kupe:.7158,suv:.1637,taksi:.0605,mini:.5017,polis:.74,tyard:.746};
/* boya: teksturun alfa kanalı boya maskasıdır; material rəngi ağ = orijinal boya, başqa rəng = yenidən rənglə */
const paintMat=(k,tx,H)=>{const m=new T.MeshStandardMaterial({map:tx.map,normalMap:tx.nrm||null,roughnessMap:tx.orm||null,metalnessMap:tx.orm||null,metalness:H.mf??1,roughness:H.rf??1,envMapIntensity:1.1}),L0=GL0[k];if(tx.em){m.emissive.set(0xffffff);m.emissiveMap=tx.em;Object.defineProperty(m,'emissiveIntensity',{get:()=>busGl.v,set(){}})}if(!L0)return wSpin(soft(m));
  m.onBeforeCompile=sh=>{sh.uniforms.uL0={value:+L0.toFixed(4)};sh.fragmentShader='uniform float uL0;\n'+sh.fragmentShader.replace('#include <map_fragment>',`vec4 tx_=texture2D(map,vUv);vec3 pc_=diffuse;
#ifdef USE_INSTANCING_COLOR
pc_*=vColor;
#endif
float re_=step(.002,3.-(pc_.r+pc_.g+pc_.b));pc_=pow(pc_,vec3(2.2));float lu_=dot(tx_.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=mix(tx_.rgb,pc_*clamp(mix(1.,lu_/uL0,.6),.2,1.9),tx_.a*re_);`).replace('#include <color_fragment>','')};m.customProgramCacheKey=()=>'car';return wSpin(soft(m))};
/* ---------- MƏRHƏLƏLİ YÜKLƏMƏ ----------
   1) oyunu açmaq üçün lazım olanlar (S1), 2) qalan modellər arxa planda. Açma işi hissə-hissə görülür (job), ona görə sürüş zamanı kadr itmir. */
const MDL={},LQ=[];let lqN=0;const mReg=(k,fn)=>{const o=MDL[k]={k,fn,st:0};o.p=new Promise(r=>o.ok=r);return o},mWait=k=>!!MDL[k]&&MDL[k].st<3,
 mGo=o=>{if(!o||o.st)return;o.st=1;LQ.push(o);mRun()},mRun=()=>{while(lqN<4&&LQ.length){const o=LQ.shift();o.st=2;lqN++;o.fn().catch(e=>console.warn('model',o.k,e)).finally(()=>{o.st=3;lqN--;o.ok();mRun();/* yüklənmədi: menyuda boş yer qalmasın */if(pv&&pv.gho&&pv.k==o.k&&state=='menu')showCar()})}},
 /* indi lazım oldu: növbənin əvvəlinə keç */mNeed=k=>{const o=MDL[k];if(!o||o.st>1)return;const i=LQ.indexOf(o);if(i>=0)LQ.splice(i,1);o.st=1;LQ.unshift(o);mRun()};
const jobQ=[];let jobOn=false;const jobRun=()=>{const t0=performance.now(),b=!ldOK?40:state=='play'?3:9;while(jobQ.length&&performance.now()-t0<b){const j=jobQ[0];try{const r=j[0].next();if(r.done){jobQ.shift();j[1](r.value)}}catch(e){jobQ.shift();j[2](e)}}if(jobQ.length)setTimeout(jobRun,ldOK?8:0);else jobOn=false},jobG=g=>new Promise((a,b)=>{jobQ.push([g,a,b]);if(!jobOn){jobOn=true;setTimeout(jobRun,0)}});
const b64G=function*(b){const u=new Uint8Array(b.length/4*3-(b.endsWith('==')?2:b.endsWith('=')?1:0));for(let i=0,o=0;i<b.length;i+=65536){const t=atob(b.slice(i,i+65536));for(let j=0;j<t.length;j++)u[o++]=t.charCodeAt(j);yield}return u.buffer};
const binJ=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}),/* şəbəkə bir anlıq kəsilibsə bir dəfə təkrar yoxla */binGet=u=>binJ(u).catch(()=>new Promise(r=>setTimeout(r,1500)).then(()=>binJ(u))).then(j=>jobG(b64G(j.b)));
const texGet=(u,srgb)=>new Promise(r=>new T.TextureLoader().load(u,t=>{t.flipY=false;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;{const i=t.image;if(LT&&i.width>=1024){const c=document.createElement('canvas');c.width=i.width>>1;c.height=i.height>>1;c.getContext('2d').drawImage(i,0,0,c.width,c.height);t.image=c;return r(t)}}const f=()=>r(t);t.image.decode?t.image.decode().then(f,f):f()},undefined,()=>r(null)));
const gimAdd=(k,g,m,wr)=>{const q=new T.InstancedMesh(g,m,NT);q.frustumCulled=false;q.count=0;q.k=0;q.castShadow=true;q.receiveShadow=true;q.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(q);q.wr=wr;GIM[k]=q};
/* modellər əvvəlcədən sadə ikili formata çevrilib: başlıq JSON + uint16 mövqe/int16 normal/uint16 uv + indekslər; teksturlar webp */
const glbMk=function*(k,buf,tx){const dv=new DataView(buf),hl=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),n=H.n,o0=4+hl,V=new DataView(buf,o0,n*16),p=new Float32Array(n*3),nr=new Float32Array(n*3),uv=new Float32Array(n*2);
  for(let i=0;i<n;i++){const o=i*16;for(let j=0;j<3;j++){p[i*3+j]=H.a[j]+V.getUint16(o+j*2,true)/65535*(H.b[j]-H.a[j]);nr[i*3+j]=V.getInt16(o+6+j*2,true)/32767}for(let j=0;j<2;j++)uv[i*2+j]=H.ua[j]+V.getUint16(o+12+j*2,true)/65535*(H.ub[j]-H.ua[j]);if(i%3000==2999)yield}
  const io=o0+n*16,ix=n>65535?new Uint32Array(buf.slice(io,io+H.ni*4)):new Uint16Array(buf.slice(io,io+H.ni*2)),geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('normal',new T.BufferAttribute(nr,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeBoundingBox();geo.computeBoundingSphere();yield;for(const a in tx)if(tx[a]){ren.initTexture(tx[a]);yield}
  /* polis sedanı və avtobuslar: təkərlər ayrıca fırlanır; trafikdəki avtobus üçün təkərlər kuzovla bir həndəsədə birləşir */
  if(H.hubs){const cut=(a,b)=>{const g=geo.clone();g.setIndex(new T.BufferAttribute(ix.slice(a,b),1));return g},bb=geo.boundingBox,m=paintMat(k,tx,H);GM[k]={geo:cut(0,H.bi),wg:cut(H.bi,H.ni),hubs:H.hubs,wr:H.wr,mat:m,tx,H,hw:(bb.max.x-bb.min.x)/2*.9,hl:(bb.max.z-bb.min.z)/2,h:bb.max.y};if(!isBus(k))return;yield;
   const nw=H.ni-H.bi,wm=new Map,wv=[];for(let i=H.bi;i<H.ni;i++)if(!wm.has(ix[i])){wm.set(ix[i],wv.length);wv.push(ix[i])}
   const nv=n+wv.length*H.hubs.length,P=new Float32Array(nv*3),Q=new Float32Array(nv*3),U=new Float32Array(nv*2),J=new Uint16Array(H.bi+nw*H.hubs.length),W=new Int16Array(nv*4);P.set(p);Q.set(nr);U.set(uv);J.set(ix.slice(0,H.bi));let o=n,j=H.bi;
   for(const h of H.hubs){const e=h[0]>0?-1:1;for(let i=0;i<wv.length;i++){const a=wv[i],b=o+i;P[b*3]=p[a*3]*e+h[0];P[b*3+1]=p[a*3+1]+h[1];P[b*3+2]=p[a*3+2]*e+h[2];Q[b*3]=nr[a*3]*e;Q[b*3+1]=nr[a*3+1];Q[b*3+2]=nr[a*3+2]*e;U[b*2]=uv[a*2];U[b*2+1]=uv[a*2+1]}for(let i=H.bi;i<H.ni;i++)J[j++]=o+wm.get(ix[i]);wMark(W,o,o+wv.length,h[0],h[1],h[2],h[3]);o+=wv.length}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(J,1));wAttr(g,W,wNew(NT));g.computeBoundingSphere();gimAdd(k,g,m,H.wr);return}
  const m=paintMat(k,tx,H);const bb=geo.boundingBox;
  /* oyunçu maşını üçün: modeldəki bitişik təkərləri kəs, yerinə fırlanan təkərlər qoyulur */
  let bgeo=geo,WL=null;{const L=bb.max.z-bb.min.z,hw=bb.max.x,r=clamp(.34*L/4.6,.27,.42),zs=[[],[]];for(let i=0;i<n;i++)if(p[i*3+1]<.1)zs[p[i*3+2]>0?0:1].push(p[i*3+2]);
   if(zs[0].length&&zs[1].length){const ax=zs.map(a=>a.reduce((x,y)=>x+y)/a.length),inW=i=>{const x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2];return x>hw*.5&&ax.some(a=>hyp(y-r,z-a)<r*1.02)};const keep=[];let xs=[];
    for(let t=0;t<ix.length;t+=3){const a=ix[t],b=ix[t+1],c=ix[t+2],w=inW(a)+inW(b)+inW(c);if(w>=2){for(const v of[a,b,c])if(inW(v))xs.push(Math.abs(p[v*3]))}else keep.push(a,b,c)}
    if(xs.length>20){xs.sort((a,b)=>a-b);const x0=xs[Math.floor(xs.length*.1)],x1=xs[Math.floor(xs.length*.95)];bgeo=geo.clone();bgeo.setIndex(keep);WL={r,ax,tx:(x0+x1)/2,w:clamp(x1-x0,.18,.32)}}}}
  GM[k]={geo,bgeo,WL,mat:m,tx,H,hw:(bb.max.x-bb.min.x)/2*.9,hl:(bb.max.z-bb.min.z)/2,h:bb.max.y};if(k!='taksi'){gimAdd(k,geo,m);return}
  /* taksi: təkərlər kuzova bitişikdir. Şinin qanad altında qalan hissəsi modeldə yoxdur, ona görə model olduğu kimi qalır, diskin 1 sm qabağa çıxan surəti üstündə fırlanır (şin onsuz da birrənglidir) */
  yield;const HB=[1.515,-1.254],R_=.372,J=[...ix],ad=[],mp=[new Map,new Map,new Map,new Map];for(let t=0;t<ix.length;t+=3){let hb=-1;for(let q=0;q<4;q++){const z=HB[q>>1],sd=q&1?1:-1;let ok=1;for(let j=0;j<3&&ok;j++){const v=ix[t+j];if(p[v*3]*sd<.6||hyp(p[v*3+1]-R_,p[v*3+2]-z)>.235)ok=0}if(ok){hb=q;break}}if(hb<0)continue;for(let j=0;j<3;j++){const v=ix[t+j];let o=mp[hb].get(v);if(o===undefined){o=n+ad.length;ad.push([v,hb]);mp[hb].set(v,o)}J.push(o)}}
  const nv=n+ad.length,g=new T.BufferGeometry,W=new Int16Array(nv*4);for(const [a,src,z] of[['position',p,3],['normal',nr,3],['uv',uv,2]]){const A=new Float32Array(nv*z);A.set(src);ad.forEach(([v],i)=>{for(let j=0;j<z;j++)A[(n+i)*z+j]=src[v*z+j]});if(a=='position')ad.forEach(([,q],i)=>A[(n+i)*3]+=q&1?.012:-.012);g.setAttribute(a,new T.BufferAttribute(A,z))}
  ad.forEach(([v,q],i)=>wMark(W,n+i,n+i+1,q&1?.8:-.8,R_,HB[q>>1],0));g.setIndex(J);wAttr(g,W,wNew(NT));g.computeBoundingSphere();gimAdd(k,g,m,R_)};
const mShown=k=>{if(pv&&pv.k==k||k=='x_van'&&pv?.k=='tyard'||k=='polis'||k=='x_ail'&&CU.some(u=>u.c)||k=='x_ail'&&pv?.k=='polis')glbDone()},glbBuf={};
for(const k of GLB){mReg(k,()=>Promise.all([glbBuf[k]||(glbBuf[k]=binGet('cars/'+k+'.json')),texGet('cars/'+k+'_map.webp',1),texGet('cars/'+k+'_orm.webp'),isBus(k)?null:texGet('cars/'+k+'_nrm.webp'),isBus(k)?texGet('cars/'+k+'_em.webp',1):null]).then(([b,map,orm,nrm,em])=>map&&jobG(glbMk(k,b,{map,orm,nrm,em}))).then(()=>mShown(k)))}
const glbDone=()=>{try{if(state=='menu')showCar();else if(pv&&pv.k&&(MG[pv.k]||GM[pv.k]||XG[pv.k]||pv.k=='polis'&&(GM.sedan||XG.x_ail)||pv.k=='tyard'&&XG.x_van)&&(!pv.glb||pv.k=='tyard'&&!pv.px&&GM.tyard||pv.k=='polis'&&(pv.px|0)<polV())){const o=pv;pv=mkCar(o.k,o.col);pv.gr.position.copy(o.gr.position);pv.gr.rotation.copy(o.gr.rotation);scene.remove(o.gr);if(isSir(o.k)&&mode!='yaris')sirenOn(pv)}
  for(const u of UNP)if(u.c&&(u.c.px|0)<polV()){const o=u.c;u.c=mkCar('polis',0xf4f5f7);sirenOn(u.c);u.c.gr.position.copy(o.gr.position);u.c.gr.rotation.copy(o.gr.rotation);u.c.gr.visible=o.gr.visible;scene.remove(o.gr)}}catch(e){console.warn(e)}};
const mkGlbCar=(k,col)=>{const G=GM[k],sp=SPEC[k],gr=new T.Group,b=new T.Group,mt=paintMat(k,G.tx,G.H);if(GL0[k]&&col!==undefined&&col!==sp.cols[0])mt.color.setHex(col);const m=new T.Mesh(G.WL?G.bgeo:G.geo,mt);m.castShadow=true;m.receiveShadow=true;b.add(m);gr.add(b);let ws=[],wr=.33;if(G.hubs){wr=G.wr;for(const h of G.hubs){const s=new T.Group,q=new T.Group,w=new T.Mesh(G.wg,G.mat);s.position.set(h[0],h[1],h[2]);if(h[0]>0)w.rotation.y=Math.PI;w.castShadow=true;q.add(w);s.add(q);gr.add(s);ws.push({s,q,front:!!h[3]})}}
  if(G.WL){const W=G.WL,wk='glb'+W.r.toFixed(3)+W.w.toFixed(3),wg=wheelC[wk]||(wheelC[wk]=WH(W.r,W.w,'multi').geos());wr=W.r;for(const az of W.ax)for(const sd of[-1,1]){const s=new T.Group,q=new T.Group;s.position.set(sd*W.tx,W.r,az);wg.forEach((g,i)=>{if(g.attributes.position.count){const mm=new T.Mesh(g,CM[i]);mm.castShadow=true;q.add(mm)}});s.add(q);gr.add(s);ws.push({s,q,front:az>0})}}const bl=new T.Group;const BL=G.H.bl||[G.hw*.66,G.h*.5,.32,.1];for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(BL[2],BL[3]),blM);q.position.set(s*BL[0],BL[1],BL[4]??-G.hl-.04);q.rotation.y=Math.PI;bl.add(q)}bl.visible=false;b.add(bl);
  const sh=new T.Mesh(new T.PlaneGeometry(sp.hw*2.9,sp.hl*2.45).rotateX(-Math.PI/2),blobM);sh.renderOrder=-7;gr.add(sh);scene.add(gr);return{gr,body:b,bl,flap:null,fa:.45,ws,r:wr,spin:0,rl:0,pt:0,vr:0,vp:0,y:0,vy:0,k,col,glb:1}};
/* polis: real sedan modeli, ağ boya, mavi zolaq, POLİS yazısı, damda işıq paneli */
const polTx=new T.CanvasTexture(cv(512,64,g=>{g.fillStyle='#1d4fb8';g.fillRect(0,18,512,28);g.fillStyle='#fff';g.font='800 26px "Arial Narrow",Arial,sans-serif';g.textAlign='center';g.fillText('POLİS',190,41);g.fillText('102',400,41)}));polTx.encoding=T.sRGBEncoding;
const mkPolis=col=>{if(XG.x_ail)return mkPolisX(col);const G=GM.sedan;if(!G.pol){const p=G.geo.attributes.position.array;let sx=0,ry=0;for(let i=0;i<p.length;i+=3){if(Math.abs(p[i+1]-.72)<.06&&Math.abs(p[i+2])<1)sx=Math.max(sx,Math.abs(p[i]));if(Math.abs(p[i+2])<.35&&Math.abs(p[i])<.3)ry=Math.max(ry,p[i+1])}G.pol={sx,ry}}
  const c=mkGlbCar('sedan',col===0x15171b?0x15171b:0xf4f5f7),P=G.pol;c.k='polis';c.col=col;const sm=new T.MeshStandardMaterial({map:polTx,transparent:true,roughness:.35,metalness:.1,polygonOffset:true,polygonOffsetFactor:-2});
  for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(2.7,.34),sm);q.position.set(s*(P.sx+.006),.72,0);q.rotation.y=s*Math.PI/2;c.body.add(q)}
  const bar=new T.Group;bar.add(new T.Mesh(new T.BoxGeometry(1.0,.09,.24),new T.MeshStandardMaterial({color:0x202226,roughness:.4})));for(const s of[-1,1]){const l=new T.Mesh(new T.BoxGeometry(.42,.08,.2),new T.MeshStandardMaterial({color:s<0?0xb01010:0x1030b0,emissive:s<0?0x600000:0x001060,roughness:.2,transparent:true,opacity:.92}));l.position.set(s*.25,.05,0);bar.add(l);(c.sl||(c.sl=[])).push(l.material)}bar.position.set(0,P.ry+.03,-.1);c.body.add(bar);c.roofY=P.ry+.1;return c};

/* yeni real modellər: yükləmə, oyunçu maşını, trafik üçün instansing */
const XG={},XI={};let xN=0;
const xMat={glass:new T.MeshPhysicalMaterial({color:0x0b1016,metalness:.1,roughness:.04,transparent:true,opacity:.8,envMapIntensity:1.6,side:2}),metal:new T.MeshStandardMaterial({vertexColors:true,metalness:.92,roughness:.2,envMapIntensity:1.3,side:2}),dark:new T.MeshStandardMaterial({vertexColors:true,metalness:.05,roughness:.62,side:2}),lamp:new T.MeshBasicMaterial({vertexColors:true,side:2}),
  /* motosikl: lakı üstündə rəngli hissələr və mat alüminium */gloss:new T.MeshPhysicalMaterial({vertexColors:true,metalness:.2,roughness:.3,clearcoat:.8,clearcoatRoughness:.06,envMapIntensity:1.1,side:2}),alu:new T.MeshStandardMaterial({vertexColors:true,metalness:.85,roughness:.4,envMapIntensity:1.1,side:2}),paint:()=>soft(new T.MeshPhysicalMaterial({color:0xffffff,metalness:.45,roughness:.32,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,side:2}))};for(const k of['glass','metal','gloss','alu'])soft(xMat[k]);
for(const k of['metal','dark'])wSpin(xMat[k]);
const sL=Float32Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)});
const xGeo=(...a)=>{const g=xGeoG(...a);let r;do r=g.next();while(!r.done);return r.value};const xGeoG=function*(buf,o,g,bb){const [k,n,ni,i32]=g,p=new Float32Array(n*3),nr=new Float32Array(n*3),c=new Float32Array(n*3),U=new Uint16Array(buf,o,n*3);o+=n*6;o+=(4-(n*6)%4)%4;const N=new Int8Array(buf,o,n*4);o+=n*4;const C=new Uint8Array(buf,o,n*4);o+=n*4;
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){p[i*3+j]=bb[0][j]+U[i*3+j]/65535*(bb[1][j]-bb[0][j]);nr[i*3+j]=N[i*4+j]/127;c[i*3+j]=sL[C[i*4+j]];if(j==2&&i%4000==3999)yield}
  const ix=i32?new Uint32Array(buf.slice(o,o+ni*4)):new Uint16Array(buf.slice(o,o+ni*2));o+=ni*(i32?4:2);o+=(4-o%4)%4;const geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('normal',new T.BufferAttribute(nr,3));geo.setAttribute('color',new T.BufferAttribute(c,3));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeBoundingSphere();return [k,geo,o,C]};
const xMk=function*(k,buf){const dv=new DataView(buf),hl=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl)));let o=4+hl;const body=[],wheel=[];for(const g of H.g){yield;const r=yield*xGeoG(buf,o,g,H.b);o=r[2];body.push([r[0],r[1]])}for(const g of H.wg){yield;const r=yield*xGeoG(buf,o,g,H.w);o=r[2];wheel.push([r[0],r[1]])}
  const L=H.b[1][2]-H.b[0][2],Wd=H.b[1][0]-H.b[0][0],X={H,body,wheel,hw:Wd/2*.9,hl:L/2,h:H.b[1][1]};
  /* trafik: gövdə + 4 təkər birləşdirilir, hər material üçün bir InstancedMesh */
  const parts={};const add=(kk,g,m)=>{(parts[kk]||(parts[kk]=[])).push(m?g.clone().applyMatrix4(m):g)};for(const [kk,g] of body)add(kk,g);for(const h of H.hubs){const m=new T.Matrix4().makeTranslation(h[0],h[1],h[2]);if(h[0]<0)m.multiply(new T.Matrix4().makeRotationY(Math.PI));for(const [kk,g] of wheel){add(kk,g,m);const a=parts[kk];(a.w||(a.w=[])).push([a.length-1,h])}}
  const sp=wNew(NT),mg=a=>{let n=0,ni=0;for(const g of a){n+=g.attributes.position.count;ni+=g.index.count}const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),I=new Uint32Array(ni),W=a.w&&new Int16Array(n*4);let o=0,oi=0;for(let gi=0;gi<a.length;gi++){const g=a[gi],h=a.w&&a.w.find(q=>q[0]==gi);if(h)wMark(W,o,o+g.attributes.position.count,h[1][0],h[1][1],h[1][2],h[1][3]==0);P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);C.set(g.attributes.color.array,o*3);const ix=g.index.array;for(let i=0;i<ix.length;i++)I[oi+i]=ix[i]+o;o+=g.attributes.position.count;oi+=ix.length}const r=new T.BufferGeometry;r.setAttribute('position',new T.BufferAttribute(P,3));r.setAttribute('normal',new T.BufferAttribute(N,3));r.setAttribute('color',new T.BufferAttribute(C,3));r.setIndex(new T.BufferAttribute(I,1));if(W)wAttr(r,W,sp);return r};
  const ms=[];for(const kk in parts){yield;const mt=kk=='paint'?xMat.paint():xMat[kk];const q=new T.InstancedMesh(mg(parts[kk]),mt,NT);q.frustumCulled=false;q.count=0;q.castShadow=kk!='glass'&&kk!='lamp';q.receiveShadow=true;q.instanceMatrix.setUsage(T.DynamicDrawUsage);if(kk=='paint'){q.setColorAt(0,new T.Color(1,1,1));q.instanceColor.setUsage(T.DynamicDrawUsage)}scene.add(q);ms.push(q)}XG[k]=X;Object.assign(SPEC[k],{hw:X.hw,hl:X.hl});XI[k]={ms,k:0,sp,wr:H.wr,paint:ms.find(q=>q.material.clearcoat)}};
for(const k in XM)mReg(k,()=>binGet('cars2/'+XM[k][0]+'.json').then(b=>jobG(xMk(k,b))).then(()=>mShown(k)));
/* alt döşəmə: maşının altından asfalt görünməsin */
const underM=new T.MeshStandardMaterial({color:0x0d0e10,roughness:.95,metalness:0});
const mkXCar=(k,col)=>{const X=XG[k],sp=SPEC[k],gr=new T.Group,b=new T.Group;const pm=xMat.paint();pm.color.setHex(col??sp.cols[0]);for(const [kk,g] of X.body){const m=new T.Mesh(g,kk=='paint'?pm:xMat[kk]);m.castShadow=kk!='glass'&&kk!='lamp';m.receiveShadow=true;b.add(m)}gr.add(b);const ws=[];
  for(const h of X.H.hubs){const s=new T.Group,q=new T.Group,w=new T.Group;s.position.set(h[0],h[1],h[2]);if(h[0]<0)w.rotation.y=Math.PI;for(const [kk,g] of X.wheel){const m=new T.Mesh(g,xMat[kk]);m.castShadow=true;w.add(m)}q.add(w);s.add(q);gr.add(s);ws.push({s,q,front:h[3]==0})}
  const bl=new T.Group;for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(.3,.09),blM);q.position.set(s*X.hw*.7,X.h*.55,-X.hl-.03);q.rotation.y=Math.PI;bl.add(q)}bl.visible=false;b.add(bl);
  if(!X.ub)X.ub=new T.BoxGeometry(X.hw*1.5,X.H.wr*.45,X.hl*1.5);const ub=new T.Mesh(X.ub,underM);ub.position.y=X.H.wr*.82;b.add(ub);
  const sh=new T.Mesh(new T.PlaneGeometry(X.hw*2.9,X.hl*2.45).rotateX(-Math.PI/2),blobM);sh.renderOrder=-7;gr.add(sh);scene.add(gr);return{gr,body:b,bl,flap:null,fa:.45,ws,r:X.H.wr,spin:0,rl:0,pt:0,vr:0,vp:0,y:0,vy:0,k,col,glb:1,pm}};
/* yol polisi: BMW üslublu ağ sedan (mint.gg, CC0), göy zolaq və yazılar teksturun özündədir, damda işıq paneli */
/* işıq paneli: yastı qara altlıq, iki yarımşəffaf linza, ortada qara bölmə, altında dayaqlar */
const lbC={},lbG=(w,d,h,r,x0=-w/2)=>{const k=[w,d,h,r,x0].join();if(lbC[k])return lbC[k];const q=new T.Shape,a=x0,b=x0+w,e=d/2;q.moveTo(a+r,-e);q.lineTo(b-r,-e);q.quadraticCurveTo(b,-e,b,-e+r);q.lineTo(b,e-r);q.quadraticCurveTo(b,e,b-r,e);q.lineTo(a+r,e);q.quadraticCurveTo(a,e,a,e-r);q.lineTo(a,-e+r);q.quadraticCurveTo(a,-e,a+r,-e);
  const v=.016;return lbC[k]=new T.ExtrudeGeometry(q,{depth:h-2*v,bevelEnabled:true,bevelThickness:v,bevelSize:v,bevelOffset:-v,bevelSegments:2,curveSegments:5}).rotateX(-Math.PI/2).translate(0,v,0)};
const sirLens=s=>new T.MeshStandardMaterial({color:s<0?0xb01010:0x1030b0,emissive:s<0?0x600000:0x001060,roughness:.12,envMapIntensity:1.3,transparent:true,opacity:.93}),sirK=new T.MeshStandardMaterial({color:0x17191c,roughness:.45}),sirW=new T.MeshStandardMaterial({color:0xdfe4ea,roughness:.15,metalness:.2});
const lightBar=(c,y,z,w=1.16)=>{const bar=new T.Group,add=(g,m,x,yy,zz)=>{const q=new T.Mesh(g,m);q.position.set(x,yy,zz);q.castShadow=true;bar.add(q)};c.sl=[-1,1].map(sirLens);add(lbG(w,.3,.045,.09),sirK,0,.03,0);for(const s of[-1,1]){add(lbG(.09,.2,.05,.02),sirK,s*w*.36,-.012,0);add(lbG(w/2-.1,.27,.085,.085,s<0?-w/2+.01:.09),c.sl[s<0?0:1],0,.072,0)}
  add(lbG(.17,.25,.075,.03),sirK,0,.072,0);add(lbG(.1,.255,.03,.012),sirW,0,.09,0);bar.position.set(0,y,z);c.body.add(bar);c.roofY=y+.12;c.roofZ=z};
const roofAt=(G,z,x)=>{if(!G.ry){const p=G.geo.attributes.position.array;let y=0;for(let i=0;i<p.length;i+=3)if(Math.abs(p[i+2]-z)<.2&&Math.abs(p[i])<x)y=Math.max(y,p[i+1]);G.ry=y}return G.ry};
const mkPolisB=col=>{const G=GM.polis,c=mkGlbCar('polis',col===0x15171b?0x15171b:0xf4f5f7);c.col=col;c.px=2;lightBar(c,roofAt(G,-.3,.45),-.3);return c};
const mkPolisX=col=>{const X=XG.x_ail;if(!X.pol){let sx=0,ry=0;for(const [kk,g] of X.body){const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){if(kk=='paint'&&Math.abs(p[i+1]-.8)<.06&&Math.abs(p[i+2])<1)sx=Math.max(sx,Math.abs(p[i]));if(Math.abs(p[i+2])<.4&&Math.abs(p[i])<.3)ry=Math.max(ry,p[i+1])}}X.pol={sx,ry}}
  const c=mkXCar('x_ail',col===0x15171b?0x15171b:0xf4f5f7),P=X.pol;c.k='polis';c.col=col;c.px=1;const sm=new T.MeshStandardMaterial({map:polTx,transparent:true,roughness:.35,metalness:.1,polygonOffset:true,polygonOffsetFactor:-2});
  for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(2.5,.32),sm);q.position.set(s*(P.sx+.012),.8,0);q.rotation.y=s*Math.PI/2;c.body.add(q)}
  const bar=new T.Group;bar.add(new T.Mesh(new T.BoxGeometry(1.0,.09,.24),new T.MeshStandardMaterial({color:0x202226,roughness:.4})));for(const s of[-1,1]){const l=new T.Mesh(new T.BoxGeometry(.42,.08,.2),new T.MeshStandardMaterial({color:s<0?0xb01010:0x1030b0,emissive:s<0?0x600000:0x001060,roughness:.2,transparent:true,opacity:.92}));l.position.set(s*.25,.05,0);bar.add(l);(c.sl||(c.sl=[])).push(l.material)}bar.position.set(0,P.ry+.03,-.1);c.body.add(bar);c.roofY=P.ry+.1;return c};
/* ---------- NPC YÜK MAŞINLARI VƏ MOTOSİKLLƏR: hər model bir materialla bir çəkilişdir ----------
   aS = (kələ-kötürlük, metal, boya, lampa): boya hissəsi nümunə rəngini alır, qalanı öz təpə rəngində qalır */
const nvM0=()=>{const m=new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:1,metalness:1,envMapIntensity:1.2});m.userData.uP={value:new T.Color(1,1,1)};m.onBeforeCompile=q=>{q.uniforms.uP=m.userData.uP;
  q.vertexShader='attribute vec4 aS;varying vec4 vS;uniform vec3 uP;\n'+q.vertexShader.replace('#include <color_vertex>',`vS=aS;vColor=color;
#ifdef USE_INSTANCING_COLOR
vColor*=mix(vec3(1.),instanceColor.xyz,aS.z);
#else
vColor*=mix(vec3(1.),uP,aS.z);
#endif`);
  q.fragmentShader='varying vec4 vS;\n'+q.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=max(vS.x,.04);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vS.y;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*vS.w*.55;')};m.customProgramCacheKey=()=>'nv';return wSpin(soft(m))};
const nvM=nvM0(),NV={},NI={};
const nvS=(g,A)=>{const n=g.attributes.position.count,a=new Uint8Array(n*4);for(let i=0;i<n;i++){const v=A(i),q=v&127;a[i*4]=q?(q&63)/63*255:60;a[i*4+1]=q&64?255:0;a[i*4+2]=v&128?255:0;a[i*4+3]=q?0:255}g.setAttribute('aS',new T.BufferAttribute(a,4,true));return g};
const nvJoin=a=>{let n=0,ni=0;for(const [g] of a){n+=g.attributes.position.count;ni+=g.index.count}const r=new T.BufferGeometry,I=new Uint32Array(ni),D={position:new Float32Array(n*3),normal:new Float32Array(n*3),color:new Float32Array(n*3),aS:new Uint8Array(n*4)};let o=0,oi=0;for(const [g0,m] of a){const g=m?g0.clone().applyMatrix4(m):g0;for(const k in D){const t=g.attributes[k];D[k].set(t.array,o*t.itemSize)}const x=g.index.array;for(let i=0;i<x.length;i++)I[oi+i]=x[i]+o;o+=g.attributes.position.count;oi+=x.length}for(const k in D)r.setAttribute(k,new T.BufferAttribute(D[k],k=='aS'?4:3,k=='aS'));r.setIndex(new T.BufferAttribute(I,1));return r};
const nvInst=(g,n)=>{const q=new T.InstancedMesh(g,nvM,n);q.frustumCulled=false;q.count=0;q.castShadow=q.receiveShadow=true;q.instanceMatrix.setUsage(T.DynamicDrawUsage);q.setColorAt(0,new T.Color(1,1,1));q.instanceColor.setUsage(T.DynamicDrawUsage);scene.add(q);return q};
/* uzaq görünüş: bir neçə qutu */
const nvFar=B=>nvInst(nvJoin(B.map(([x0,y0,z0,x1,y1,z1,c,a])=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),q=new T.Color(c).convertSRGBToLinear(),n=g.attributes.position.count,C=new Float32Array(n*3);for(let i=0;i<n;i++)C.set([q.r,q.g,q.b],i*3);g.setAttribute('color',new T.BufferAttribute(C,3));g.deleteAttribute('uv');return[nvS(g,()=>a)]})),NT);
const nvHub=h=>{const m=new T.Matrix4().makeTranslation(h[0],h[1],h[2]);return h[0]<0?m.multiply(new T.Matrix4().makeRotationY(Math.PI)):m};
const nvGet=f=>fetch('trafik/'+f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const t=atob(j.b),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);const buf=u.buffer,hl=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl)));let o=4+hl;const X={H};for(const [n,b,gs] of H.p){const q=xGeo(buf,o,gs[0],b);o=q[2];X[n]=nvS(q[1],i=>q[3][i*4+3])}return X}).catch(e=>console.warn('trafik',f,e));
const nvLoad=()=>{NV.p=nvGet('yuk').then(X=>{if(!X)return;NV.yuk=X;for(const k in YUK){const L=[[X.cab],[X[YUK[k][0]]],...X.H.hubs.map(h=>[h[3]?X.wr:X.wf,nvHub(h)])],g=nvJoin(L),W=new Int16Array(g.attributes.position.count*4),sp=wNew(NT);let o=0;L.forEach(([q],i)=>{const n=q.attributes.position.count,h=X.H.hubs[i-2];if(h)wMark(W,o,o+n,h[0],h[1],h[2],!h[3]);o+=n});wAttr(g,W,sp);NI[k]={m:nvInst(g,NT),k:0,sp,wr:X.H.wr}}});
  nvGet('moto').then(X=>{if(X)for(const k in NMO){const g=X[NMO[k]].clone(),W=new Int16Array(g.attributes.position.count*4),sp=wNew(NT),h=X.H.wh?.[NMO[k]]||[];for(const [a,b,y,z] of h)wMark(W,a,b,0,y,z,0);wAttr(g,W,sp);NI[k]={m:nvInst(g,NT),k:0,sp,wr:h[1]?.[2]||.3};/* sürücüsüz variant: qəzada sürücü ayrılır */const rd=X.H.rd?.[NMO[k]];if(rd){const b=new T.BufferGeometry,I=g.index.array,J=[],s2=wNew(8);for(const a in X[NMO[k]].attributes)b.setAttribute(a,X[NMO[k]].attributes[a]);for(let i=0;i<I.length;i+=3)if(I[i]<rd[0]||I[i]>=rd[1])J.push(I[i],I[i+1],I[i+2]);b.setIndex(J);wAttr(b,W,s2);NI[k+'_b']={m:nvInst(b,8),k:0,sp:s2,wr:NI[k].wr}}}})};
/* trafikdəki motosikllər: oyunçunun minə bildiyi modelin adı → yüngül model */
const NMO={m_nak:'nak',m_spo:'spo',m_cru:'cru',m_sku:'kur',m_mop:'mop'};
/* oyunçu sürən yük maşını: eyni model, təkərləri ayrıca fırlanır */
const mkTruck=(k,col)=>{const X=NV.yuk,sp=SPEC[k];if(!X){const c=mkCar('x_van',col);c.k=k;return c}const gr=new T.Group,b=new T.Group,mt=nvM0(),ws=[];mt.userData.uP.value.setHex(col??sp.cols[0]);const put=(g,p)=>{const m=new T.Mesh(g,mt);m.castShadow=m.receiveShadow=true;p.add(m)};put(X.cab,b);put(X[YUK[k][0]],b);gr.add(b);
  for(const h of X.H.hubs){const s=new T.Group,q=new T.Group,w=new T.Group;s.position.set(h[0],h[1],h[2]);if(h[0]<0)w.rotation.y=Math.PI;put(h[3]?X.wr:X.wf,w);q.add(w);s.add(q);gr.add(s);ws.push({s,q,front:!h[3]})}
  const bl=new T.Group;for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(.3,.11),blM);q.position.set(s*1.0,.95,-sp.hl-.02);q.rotation.y=Math.PI;bl.add(q)}bl.visible=false;b.add(bl);
  const sh=new T.Mesh(new T.PlaneGeometry(sp.hw*2.9,sp.hl*2.45).rotateX(-Math.PI/2),blobM);sh.renderOrder=-7;gr.add(sh);scene.add(gr);return{gr,body:b,bl,flap:null,fa:.45,ws,r:X.H.wr,spin:0,rl:0,pt:0,vr:0,vp:0,y:0,vy:0,k,col,glb:1,pm:mt}};
/* ---------- MOTOSİKL: gövdə, çəngəl, iki təkər və sürücü ayrı hissələrdir; bütöv motosikl yerə dəydiyi xətt ətrafında əyilir ---------- */
const MG={},moP={};
const moMk=(k,buf)=>{const dv=new DataView(buf),hl=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),X={H};let o=4+hl;
  for(const [n,b,gs] of H.p)X[n]=gs.map(g=>{const q=xGeo(buf,o,g,b);o=q[2];if(n=='arms'){const w=new Float32Array(q[1].attributes.position.count);for(let i=0;i<w.length;i++)w[i]=q[3][i*4+3]/255;X.aw=w}return[q[0],q[1]]});MG[k]=X;Object.assign(SPEC[k],{hl:H.hl,hw:H.hw})};
const moLoad=k=>moP[k]||(moP[k]=fetch('moto/'+MT[k][0]+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const t=atob(j.b),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);moMk(k,u.buffer);if(pv&&pv.k==k){if(pl.mt)pl.hl=SPEC[k].hl;glbDone()}}).catch(e=>{delete moP[k];console.warn('moto',k,e)}));
const mpTx=new T.CanvasTexture(cv(256,64,g=>{g.fillStyle='#1238a0';g.font='800 58px "Arial Narrow",Arial,sans-serif';g.textAlign='center';g.fillText('POLİS',128,54)}));mpTx.encoding=T.sRGBEncoding;const mpM=new T.MeshStandardMaterial({map:mpTx,transparent:true,roughness:.35,metalness:.1,polygonOffset:true,polygonOffsetFactor:-2});
const mkMoto=(k,col)=>{const X=MG[k],sp=SPEC[k],gr=new T.Group,lg=new T.Group,b=new T.Group,fork=new T.Group,rider=new T.Group,stand=new T.Group,bl=new T.Group,wf=new T.Group,wr=new T.Group;gr.add(lg);lg.add(b,wr,fork,rider,stand);fork.add(wf);let H={r:[.32,.32],f:[0,.8,.5],ax:[0,1,0],af:[0,-.5,.2],ar:[0,.32,-.7],tail:[0,.75,-.9]},pm=null,arms=null,grip=null;
  if(X){H=X.H;pm=xMat.paint();pm.color.setHex(col??sp.cols[0]);const put=(a,g)=>{for(const [kk,q] of a||[]){const m=new T.Mesh(q,kk=='paint'?pm:xMat[kk]);m.castShadow=kk!='glass'&&kk!='lamp';m.receiveShadow=true;g.add(m)}};put(X.body,b);put(X.fork,fork);put(X.wf,wf);put(X.wr,wr);put(X.stand,stand);put(X.rider,rider);if(k=='m_pol')for(const [x,y,z,w,a] of[[.382,.48,-.84,.36,1],[-.382,.48,-.84,.36,-1],[.179,.865,-.86,.3,1],[-.179,.865,-.86,.3,-1],[0,.855,-1.067,.26,2]]){const m=new T.Mesh(new T.PlaneGeometry(w,w/4),mpM);m.position.set(x,y,z);m.rotation.y=a*Math.PI/2;b.add(m)}const [[kk,ag]]=X.arms,g=ag.clone();g.attributes.position.setUsage(T.DynamicDrawUsage);const m=new T.Mesh(g,xMat[kk]);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;rider.add(m);arms={m,g,o:ag.attributes.position.array,w:X.aw,a:0};arms.o0=arms.o;/* sükanın qulpları: əllərin orta nöqtəsi */{const P=arms.o,W_=arms.w;let n=0,x=0,y=0,z=0;for(let i=0;i<W_.length;i++)if(W_[i]>.97){n++;x+=Math.abs(P[i*3]);y+=P[i*3+1];z+=P[i*3+2]}if(n)grip=[y/n,z/n,x/n]}}else moLoad(k);
  fork.position.set(...H.f);wf.position.set(...H.af);wr.position.set(...H.ar);const q=new T.Mesh(new T.PlaneGeometry(.17,.06),blM);q.position.set(...H.tail);q.rotation.y=Math.PI;bl.add(q);bl.visible=false;b.add(bl);
  const sh=new T.Mesh(new T.PlaneGeometry(1.1,sp.hl*2.3).rotateX(-Math.PI/2),blobM);sh.renderOrder=-7;gr.add(sh);scene.add(gr);stand.visible=false;
  return{gr,lg,body:b,fork,wf,wr,rider,stand,ax:new T.Vector3(...H.ax),rf:H.r[0],r:H.r[1],zr:H.ar[2],bl,flap:null,ws:[],spin:0,sf:0,ln:0,wh:0,rl:0,pt:0,vr:0,vp:0,y:0,vy:0,av:0,k,col,mt:1,glb:X?1:0,pm,roofY:H.sir||1.2,arms,grip,eye:H.eye||[0,1.6,0],/* içəridən baxış: hündürlük və z elə seçilir ki, əllər kadrın aşağısında görünsün */fpv:null,fp0:(e=>{if(!grip)return[e[1]-.03,e[2]-.36];const y=clamp(e[1]-.03,grip[0]+.4,grip[0]+.56);return[y,grip[1]-(y-grip[0])/.625]})(H.eye||[0,1.6,0])}};
/* əllər sükanla birlikdə dönür: biləkdən çiyinə doğru azalan çəki ilə */
/* içəridən baxışda qolların pozası: əllər qulplarda qalır, çiyinlər kameranın altına və arxasına keçir ki, qolların kəsik ucu görünməsin. Çəki (w) oynaqları göstərir: 0 çiyin, .35 dirsək, 1 bilək */
const moFpArm=(A,eye)=>{const o=A.o0,no=A.n0,n=A.w.length,P=new Float32Array(o),N=new no.constructor(no),v=new T.Vector3,u=new T.Vector3,qa=new T.Quaternion,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
  for(const s of[-1,1]){const mid=(a,b)=>{const c=new T.Vector3;let k=0;for(let i=0;i<n;i++)if(o[i*3]*s>0&&A.w[i]>=a&&A.w[i]<=b){k++;c.x+=o[i*3];c.y+=o[i*3+1];c.z+=o[i*3+2]}return k?c.divideScalar(k):null};
    const S=mid(0,.03),E=mid(.31,.39),W=mid(.89,.998);if(!S||!E||!W)return null;
    const S1=new T.Vector3(s*.21,eye[0]-.3,eye[1]-.1),La=S.distanceTo(E),Lb=E.distanceTo(W),d=W.clone().sub(S1),L=d.length(),k=Math.max(1,L/(La+Lb)*1.02),a=La*k,b=Lb,c=clamp((a*a+L*L-b*b)/(2*L),-a,a),h=Math.sqrt(Math.max(0,a*a-c*c));d.divideScalar(L);
    const pole=new T.Vector3(s*.75,-1,-.1);pole.addScaledVector(d,-pole.dot(d)).normalize();const E1=S1.clone().addScaledVector(d,c).addScaledVector(pole,h);
    const q1=new T.Quaternion().setFromUnitVectors(W.clone().sub(E).normalize(),W.clone().sub(E1).normalize()),q0=new T.Quaternion().setFromUnitVectors(E.clone().sub(S).normalize(),E1.clone().sub(S1).normalize()),I=new T.Quaternion;
    for(let i=0;i<n;i++){const j=i*3;if(o[j]*s<=0)continue;const w=A.w[i],lo=ss(.27,.43,w),hd=ss(.88,.99,w);
      v.set(o[j]-W.x,o[j+1]-W.y,o[j+2]-W.z).applyQuaternion(qa.slerpQuaternions(q1,I,hd)).add(W);u.set(o[j]-E.x,o[j+1]-E.y,o[j+2]-E.z).applyQuaternion(q0).add(E1);u.lerp(v,lo);P[j]=u.x;P[j+1]=u.y;P[j+2]=u.z;
      qa.slerpQuaternions(q0,q1,lo);if(hd)qa.slerp(I,hd);v.set(no[j],no[j+1],no[j+2]).applyQuaternion(qa);N[j]=v.x;N[j+1]=v.y;N[j+2]=v.z}}
  return{P,N}};
/* on: 0 tam sürücü, 1 yalnız qollar, 2 yalnız qollar, telefon dik tutulub (kadr ensizdir, ona görə kamera bir az geridədir) */
const moFp=(c,on)=>{c.fp=on;if(on)c.fpv=on>1?((e,g)=>[e[0]+.06,e[1]-(g?clamp((g[2]+.06)/.363-(g[1]-e[1])*.968-(e[0]-g[0])*.25,.15,.55):.3)])(c.fp0,c.grip):c.fp0;const A=c.arms;for(const m of c.rider.children)m.visible=!on||!!A&&m===A.m;if(!A)return;A.f=A.f||[];A.n0=A.n0||A.g.attributes.normal.array.slice();if(on&&A.f[on]===undefined)A.f[on]=moFpArm(A,c.fpv);const f=on?A.f[on]:null;if(on&&!f)return;A.o=f?f.P:A.o0;A.g.attributes.position.array.set(A.o);A.g.attributes.position.needsUpdate=true;A.g.attributes.normal.array.set(f?f.N:A.n0);A.g.attributes.normal.needsUpdate=true;A.a=0};
const mv0=new T.Vector3,mq0=new T.Quaternion,moArms=(c,a)=>{const A=c.arms;if(!A||Math.abs(a-A.a)<.004)return;A.a=a;const p=A.g.attributes.position,P=p.array,o=A.o,f=c.fork.position;mq0.setFromAxisAngle(c.ax,a);for(let i=0;i<A.w.length;i++){const w=A.w[i],j=i*3;if(!w)continue;mv0.set(o[j]-f.x,o[j+1]-f.y,o[j+2]-f.z).applyQuaternion(mq0);P[j]=o[j]+(mv0.x+f.x-o[j])*w;P[j+1]=o[j+1]+(mv0.y+f.y-o[j+1])*w;P[j+2]=o[j+2]+(mv0.z+f.z-o[j+2])*w}p.needsUpdate=true};
/* sürücü düşəndə motosikl yan ayaqlığa söykənir */
const moPark=(c,on)=>{c.pk=on;c.stand.visible=!!on;c.rider.visible=!on;c.ln=on?.15:0;c.lg.rotation.set(0,0,c.ln);c.lg.position.y=0;c.fork.quaternion.setFromAxisAngle(c.ax,on?.35:0)};
const moPose=(c,x,z,h,v,st,dt,pitch)=>{poseY(c,x,z,h);c.spin=(c.spin+v*dt/c.r)%6.28319;c.sf=(c.sf+v*dt/c.rf)%6.28319;c.wr.rotation.x=c.spin;c.wf.rotation.x=c.sf;
  const me=c===pv&&state!='menu',fl=me&&pl.fall>.6,ac=me?pl.ac||0:0,tg=fl?pl.fs*1.32:-Math.atan(c.av/21)*(me&&camMode==2?.45:1);c.ln=lerp(c.ln,tg,1-Math.exp(-(fl?6:lerp(8,6,clamp(v/45,0,1)))*dt));
  c.wh=lerp(c.wh,!fl&&v>1.5&&v<24?clamp((ac-11)*.018,0,.2):0,1-Math.exp(-5*dt));c.vp+=((pitch-c.pt)*130-c.vp*11)*dt;c.pt=clamp(c.pt+c.vp*dt,-.05,.07);c.vy+=(-c.y*190-c.vy*13)*dt;c.y=clamp(c.y+c.vy*dt,-.04,.3);
  c.lg.rotation.set(-c.wh,0,c.ln);c.lg.position.y=Math.abs(c.zr)*Math.sin(c.wh)+Math.max(0,c.y)+(fl?.12*Math.abs(Math.sin(c.ln)):0);c.body.rotation.x=c.rider.rotation.x=c.pt;c.rider.rotation.z=c.ln*.1;{const in_=me&&camMode==2&&!(FT&&FT.on)?VW()<VH()?2:1:0;let a=-clamp(st,-.42,.42)*.75;/* içəridən baxışda sükan yumşaq yayla dönür */if(in_){if(c.sa===undefined||!c.fp){c.sa=a;c.sv=0}const o=c.sa-a,b=c.sv+o*8,e=Math.exp(-8*dt);c.sa=a+(o+b*dt)*e;c.sv=(c.sv-b*8*dt)*e;a=c.sa}c.fork.quaternion.setFromAxisAngle(c.ax,a);c.rider.visible=!c.pk&&!(me&&QZ&&QZ.of(pl));if((c.fp||0)!==in_)moFp(c,in_);if(c.rider.visible)moArms(c,a)}};
const blobT=new T.CanvasTexture(cv(64,128,g=>{g.filter='blur(7px)';g.fillStyle='#000';g.fillRect(12,14,40,100)})),blobM=new T.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false,opacity:.62});
/* asqı yayı: gövdə sürətlənmədə, döngədə və zərbədə yırğalanır */
const poseY=(c,x,z,h)=>{if(c.ly===undefined||hyp(x-c.lx,z-c.ly)>25)c.ey=deckY(x,z,h);c.lx=x;c.ly=z;c.ey=surfY(x,z,c.ey||0,c.ey>.3?2.4:0);c.gr.position.set(x,c.ey,z);c.gr.rotation.set(-Math.atan(slopeOf(h)),h,0,'YXZ')};
const poseCar=(c,x,z,h,v,st,dt,roll=0,pitch=0)=>{if(c.mt)return moPose(c,x,z,h,v,st,dt,pitch);poseY(c,x,z,h);c.spin+=v*dt/c.r;for(const w of c.ws){w.q.rotation.x=c.spin;if(w.front)w.s.rotation.y=-st}
  c.vr+=((roll-c.rl)*130-c.vr*11)*dt;c.vp+=((pitch-c.pt)*130-c.vp*11)*dt;c.vy+=(-c.y*190-c.vy*13)*dt;c.rl=clamp(c.rl+c.vr*dt,-.16,.16);c.pt=clamp(c.pt+c.vp*dt,-.12,.12);c.y=clamp(c.y+c.vy*dt,-.06,.35);c.body.rotation.set(c.pt,0,c.rl);c.body.position.y=c.y};

/* ---------- OYUN VƏZİYYƏTİ ---------- */
let QZ=null;/* qəzada yıxılan sürücülər: qeza.js */let FT=null;/* foto rejimi və təkrar baxış: foto.js */let state='menu',mode='taksi',pl=null,pv=null,rivals=[],target=null,route=[],camMode=0,shake=0,clock=0,tgt=0;
const inp={l:0,r:0,u:0,d:0,hb:0,horn:0,tl:0,tr:0,tg:0,tb:0,th:0,thn:0,ax:0};
const beam=new T.Group;{const m=new T.Mesh(new T.CylinderGeometry(1,1,30,28,1,true).translate(0,15,0),new T.ShaderMaterial({transparent:true,side:2,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){gl_FragColor=vec4(1.,.36,.1,pow(1.-h,2.)*.6);}'}));m.scale.set(11,1,11);const r=new T.Mesh(new T.RingGeometry(9.6,11,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xff6b2c,depthWrite:false}));r.renderOrder=-8;beam.add(m,r);beam.visible=false;scene.add(beam)}
const man=new T.Mesh((()=>{const g=new G;g.box(-.12,0,0,.17,.85,.2,0x25324a);g.box(.12,0,0,.17,.85,.2,0x25324a);g.box(0,.83,0,.44,.62,.25,0xff6b2c,{w2:.5});g.box(.33,1.1,0,.12,.7,.14,0xff6b2c,{});g.box(-.31,.85,0,.12,.6,.14,0xff6b2c);g.cyl(0,1.44,0,.06,.1,0xd9a57c,{n:8});g.blob(0,1.64,0,.135,0xd9a57c,1);g.blob(0,1.7,-.02,.14,0x2a1c16,1);return g.geo()})(),plainMat);man.castShadow=true;man.visible=false;scene.add(man);
const GN=90,gGeo=new T.BufferGeometry();gGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(GN*18),3).setUsage(T.DynamicDrawUsage));gGeo.setAttribute('uv',new T.BufferAttribute(new Float32Array(GN*12),2).setUsage(T.DynamicDrawUsage));gGeo.setAttribute('color',new T.BufferAttribute(new Float32Array(GN*18),3).setUsage(T.DynamicDrawUsage));
const arrow=tex(cv(64,64,g=>{g.fillStyle='#fff';g.beginPath();g.moveTo(4,50);g.lineTo(32,20);g.lineTo(60,50);g.lineTo(60,30);g.lineTo(32,0);g.lineTo(4,30);g.fill()}));
const guide=new T.Mesh(gGeo,new T.MeshBasicMaterial({map:arrow,vertexColors:true,transparent:true,depthWrite:false,side:2,opacity:.9}));guide.frustumCulled=false;guide.position.y=.05;guide.renderOrder=-9;scene.add(guide);
const cGo=new T.Color(0xff7a35),cOk=new T.Color(0x25c46a),cWarn=new T.Color(0xffc21a),cBrk=new T.Color(0xff2a1a);
/* oxlar yolun öz zolağının ortasında uzanır: dar küçədə yeganə zolaqda, geniş yolda ikinci zolaqda */
const gLane=v=>{if(v.gl)return v.gl;const q=near(v.x,v.z,2);if(!q||q.e>1.5)return[3.6,6.2];const h=q.s.half,r=roads[q.s.road];let c=4.9,l=3.4;if(q.s.ow){c=h>=4?h*.44:0;l=3.2}else if(!r.ring){const L=LS(2*h),n=Math.max(1,L.n-(BUS(r)?1:0));l=L.l;c=L.med/2+l*(Math.min(n-1,1)+.5)}else c=Math.min(c,h-1.5);const w=Math.min(1.3,l*.38);return v.gl=[c-w,c+w]};
const drawGuide=()=>{const p=gGeo.attributes.position,u=gGeo.attributes.uv,cc=gGeo.attributes.color;let n=0,s=0;const rc=mode=='yaris',o0=rc?-.8:3.6,o1=rc?.8:6.2,v=Math.max(0,pl?.vf||0);if(route.length>1&&state!='menu'){let q=null,gy=pl?.y||0;/* marşrut körpü/altkeçid kəsişməsində dönürsə, ox yerdəki kənar zolaqla gedir */const gT=rc?[]:GS.filter(g=>{if(g.all)return false;let lo=0,hi=0,n=0;for(const v of route){const r=gsProj(g,v.x,v.z);if(r&&Math.abs(r.l)<3&&Math.abs(r.s)<g.D){n++;lo=Math.min(lo,r.s);hi=Math.max(hi,r.s)}}return n&&!(lo<-g.T&&hi>g.T||pl&&gsProj(g,pl.x,pl.z)&&Math.abs(gsPr.l)<g.dw&&Math.abs(gy)>.4)});const gA=o=>{for(const g of gT){const r=gsProj(g,o.x,o.z);if(r&&Math.abs(r.l)<3&&Math.abs(r.s)<g.D)return g.dw}return 0};for(let i=0;i<route.length-1&&n<GN*6-6;i++){const a=route[i],b=route[i+1],l=hyp(b.x-a.x,b.z-a.z);if(l<.1)continue;const rx=-(b.z-a.z)/l,rz=(b.x-a.x)/l,ga=gA(b),[w0,w1]=rc?[o0,o1]:gLane(b),p0=ga?ga+.5:w0,p1=ga?ga+3.1:w1,ya=gy,yb=gy=rc||ga?0:surfY(b.x,b.z,gy),A=q||[a.x+rx*p0,a.z+rz*p0,a.x+rx*p1,a.z+rz*p1],B=[b.x+rx*p0,b.z+rz*p0,b.x+rx*p1,b.z+rz*p1],v0=s/4,v1=(s+l)/4;s+=l;q=B;
    let c=cGo;if(rc){const vm=Math.sqrt(a.v*a.v+1.7*(pl.brk||30)*s*.8);c=v>vm*1.06?cBrk:v>vm*.93?cWarn:cOk}
    for(const [x,z,U,W,y] of[[A[0],A[1],0,v0,ya],[A[2],A[3],1,v0,ya],[B[2],B[3],1,v1,yb],[A[0],A[1],0,v0,ya],[B[2],B[3],1,v1,yb],[B[0],B[1],0,v1,yb]]){p.setXYZ(n,x,y,z);u.setXY(n,U,W);cc.setXYZ(n,c.r,c.g,c.b);n++}}}
  gGeo.setDrawRange(0,n);p.needsUpdate=u.needsUpdate=cc.needsUpdate=true;guide.visible=n>0};

/* ---------- BAKI ŞƏHƏR HALQASI ---------- */
const TR=TRACK,RG=new T.Group;
/* X-mode zonaları: ən azı ~120 m düz xətt qalan yerlər */
{const n=TR.n,need=Math.round(120/TR.step);let run=0;for(let i=2*n-1;i>=0;i--){const k=i%n;run=TR.p[k].lk<.0045?run+1:0;if(i<n)TR.p[k].xm=run>=need}}RG.visible=false;scene.add(RG);
const rAdd=(geo,mat,ord)=>{mat.depthWrite=ord===undefined;const m=new T.Mesh(geo,mat);if(ord!==undefined)m.renderOrder=ord;m.receiveShadow=true;RG.add(m);return m};
{const A=new FL,LN=new FL,n=TR.n;const q=(f,i,j,a0,a1,b0,b1,v0=0,v1=1)=>{const p=TR.p[i],r=TR.p[j],P1=[p.x+p.rx*a0,p.z+p.rz*a0],P2=[p.x+p.rx*a1,p.z+p.rz*a1],P3=[r.x+r.rx*b1,r.z+r.rz*b1],P4=[r.x+r.rx*b0,r.z+r.rz*b0];f.tri(P1,P2,P3,[0,v0],[1,v0],[1,v1]);f.tri(P1,P3,P4,[0,v0],[1,v1],[0,v1])};
 for(let i=0;i<n;i++){const j=(i+1)%n,a=TR.p[i],b=TR.p[j];q(A,i,j,-a.w,a.w,-b.w,b.w,i/3,(i+1)/3);for(const s of[-1,1])q(LN,i,j,s*(a.w-.55),s*(a.w-.35),s*(b.w-.55),s*(b.w-.35))}
 const at=tex(cv(512,512,(g,a,b)=>{g.fillStyle='#56545b';g.fillRect(0,0,a,b);for(let i=0;i<9000;i++){g.fillStyle=Math.random()<.5?'#ffffff0c':'#00000018';g.fillRect(Math.random()*a,Math.random()*b,2,2)}const d=g.createLinearGradient(0,0,a,0);d.addColorStop(.2,'#0000');d.addColorStop(.38,'#0006');d.addColorStop(.5,'#0003');d.addColorStop(.62,'#0006');d.addColorStop(.8,'#0000');g.fillStyle=d;g.fillRect(0,0,a,b)}));
 rAdd(A.geo(),new T.MeshStandardMaterial({map:at,side:2,roughness:.48,envMapIntensity:.6}),-12);rAdd(LN.geo(),L(0xf4f4f4,{side:2}),-11);
 // haşiyələr (bordür): döngənin içində qırmızı-ağ
 const K1=new FL,K2=new FL;for(let i=0;i<n;i++){const p=TR.p[i];if(Math.abs(p.k)<.012)continue;const j=(i+1)%n,b=TR.p[j];for(const [s,kw] of[[Math.sign(p.k),1.5],[-Math.sign(p.k),.9]])for(let h=0;h<2;h++){const m={x:(p.x+b.x)/2,z:(p.z+b.z)/2,rx:(p.rx+b.rx)/2,rz:(p.rz+b.rz)/2,w:(p.w+b.w)/2},[u,w]=h?[m,b]:[p,m],F=h?K1:K2,e=(c,o)=>[c.x+c.rx*s*(c.w-o),c.z+c.rz*s*(c.w-o)];F.tri(e(u,kw),e(u,.2),e(w,.2));F.tri(e(u,kw),e(w,.2),e(w,kw))}}
 rAdd(K1.geo(),L(0xd21f26,{side:2}),-10);rAdd(K2.geo(),L(0xf5f5f5,{side:2}),-10);
 // beton maneə və tor hasar
 const B=new G,ft=tex(cv(64,64,g=>{g.strokeStyle='#c9ced6';g.lineWidth=2;for(let i=-64;i<128;i+=13){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.moveTo(i+64,0);g.lineTo(i,64);g.stroke()}g.fillStyle='#aab0b8';g.fillRect(0,0,64,4)})),FN={p:[],u:[],n:[]};
 const cols=[0xe9ebee,0xe9ebee,0x00a0b0,0xe9ebee,0xe9ebee,0xd2232a,0xe9ebee,0xe9ebee,0x1f9a5a];
 for(const s of[-1,1])for(let i=0;i<n;i++){const j=(i+1)%n,a=TR.p[i],b=TR.p[j],e=(p,o,y)=>[p.x+p.rx*s*(p.w+o),y,p.z+p.rz*s*(p.w+o)],ref=[(e(a,.25,0)[0]+e(b,.25,0)[0])/2,.4,(e(a,.25,0)[2]+e(b,.25,0)[2])/2],brake=TR.p[(i+6)%n].k*s<-.03||a.k*s<-.03,c=brake?(i%2?0xd2232a:0xf4f4f4):cols[(i>>1)%9];
   B.q(e(a,0,0),e(b,0,0),e(b,.12,.95),e(a,.12,.95),c,ref);B.q(e(a,.5,0),e(b,.5,0),e(b,.38,.95),e(a,.38,.95),0xbfc3c8,ref);B.q(e(a,.12,.95),e(b,.12,.95),e(b,.38,.95),e(a,.38,.95),0xdfe2e6,[ref[0],0,ref[2]]);
   const F=[e(a,.3,.95),e(b,.3,.95),e(b,.3,3.3),e(a,.3,3.3)];for(const k of[0,1,2,0,2,3]){FN.p.push(...F[k]);FN.n.push(0,1,0);FN.u.push(k==1||k==2?3:0,k>1?2:0)}if(i%2==0)B.box(...e(a,.34,0),.09,3.4,.09,0x8d939b)}
 // dönmə nömrələri, startın üstü, tribunalar
 const st=TR.p[0],h0=Math.atan2(st.fx,st.fz),rp=(p,a,f)=>[p.x+p.rx*a+p.fx*f,p.z+p.rz*a+p.fz*f];
 for(const s of[-1,1]){const [x,z]=rp(st,s*(st.w+1.4),0);B.box(x,0,z,.7,8.6,.7,0x2a2d33,{r:h0})}{B.box(st.x,7,st.z,st.w*2+3.4,1.8,.8,0x15171b,{r:h0});for(let i=0;i<30;i++)for(let k=0;k<3;k++){const [x,z]=rp(st,(i-14.5)*.58,-.44);B.box(x,7.05+k*.56,z,.58,.56,.06,(i+k)%2?0xffffff:0x0c0d0f,{r:h0})}}
 for(let i=-11;i<8;i++){const p=TR.p[(i*3+n)%n],[x,z]=rp(p,-(p.w+10),0),r=Math.atan2(p.fx,p.fz);if(near(x,z)&&near(x,z).e<1&&0)continue;for(let k=0;k<6;k++){const [a,b]=rp(p,-(p.w+5+k*1.5),0);B.box(a,0,b,1.5,1.2+k*1.05,11.4,k%2?0x9aa3ad:0x7d8791,{r});for(let m=0;m<7;m++){const [u,v]=rp(p,-(p.w+5+k*1.5),-5+m*1.6+R(-.3,.3));if(rnd()<.8)B.box(u,1.2+k*1.05,v,.45,.85,.45,[0xd2232a,0x00a0b0,0xf2f2f2,0x1f9a5a,0xffb52e,0x2b3a67][rnd()*6|0],{r,w2:.25,d2:.25})}}}
 TR.turn.forEach((t,i)=>{const p=TR.p[(t-10+n)%n],s=p.k>=0&&TR.p[t].k>0?-1:1,[x,z]=rp(p,s*(p.w+.9),0);B.box(x,0,z,.12,4.6,.12,0x8d939b);const c=cv(128,128,g=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);g.fillStyle='#15171b';g.fillRect(7,7,114,114);g.fillStyle='#fff';g.font='800 84px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.fillText(i+1,64,94)}),m=new T.Mesh(new T.PlaneGeometry(2.2,2.2),new T.MeshBasicMaterial({map:tex(c)}));m.position.set(x,5.2,z);m.rotation.y=Math.atan2(p.fx,p.fz)+Math.PI;RG.add(m)});
 // Qala hissəsi: İçərişəhərin daş divarları trasın bir tərəfi boyunca, bürclər və dişlərlə
 {const st=tex(cv(256,256,g=>{g.fillStyle='#c4a272';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=21)for(let x=-(y/21%2)*24;x<256;x+=48){g.fillStyle=['#b8955f','#cba977','#bf9b68','#d2b385'][(x*7+y*3>>4)&3];g.fillRect(x+2,y+2,44,17)}for(let i=0;i<2500;i++){g.fillStyle=Math.random()<.5?'#0000000f':'#ffffff12';g.fillRect(Math.random()*256,Math.random()*256,2,2)}})),W=new G;st.wrapS=st.wrapT=T.RepeatWrapping;
  let run=0;for(let i=0;i<n;i++){const a=TR.p[i],b=TR.p[(i+1)%n];if(a.g<33.6||a.g>46.5)continue;const s=Math.sign((old.x-a.x)*a.rx+(old.z-a.z)*a.rz)||1,o0=a.w+1.3,e=(p,o,y)=>[p.x+p.rx*s*(p.w+o),y,p.z+p.rz*s*(p.w+o)],l=hyp(b.x-a.x,b.z-a.z),H=7.5,u0=run/4,u1=(run+l)/4;
   W.q(e(a,1.3,0),e(b,1.3,0),e(b,1.3,H),e(a,1.3,H),0xffffff,[a.x,H/2,a.z],[u0,0,u1,0,u1,H/4,u0,H/4]);W.q(e(a,1.3,H),e(b,1.3,H),e(b,3.3,H),e(a,3.3,H),0xd8c09a,null);
   if(i%2==0){const c=e(a,1.6,H);W.box(c[0],H,c[2],1.3,1.5,.9,0xe0c79e,{r:Math.atan2(a.fx,a.fz)+Math.PI/2})}
   if(i%14==7){const c=e(a,4.2,0);W.cyl(c[0],0,c[2],3.6,H+2.2,0xc9a874,{n:16,r2:3.3});W.cyl(c[0],H+2.2,c[2],3.5,1.3,0xd8bd92,{n:16})}run+=l}
  const wm=new T.Mesh(W.geo(),new T.MeshLambertMaterial({map:st,vertexColors:true,side:2}));wm.castShadow=wm.receiveShadow=true;RG.add(wm)}
 // döngələrdə zolaqlı xəbərdarlıq panelləri (xarici tərəfdə, maneənin üstündə)
 {const ct=tex(cv(128,64,g=>{g.fillStyle='#d2232a';g.fillRect(0,0,128,64);g.fillStyle='#fff';for(let k=0;k<3;k++){const x=14+k*38;g.beginPath();g.moveTo(x,6);g.lineTo(x+20,32);g.lineTo(x,58);g.lineTo(x+12,58);g.lineTo(x+32,32);g.lineTo(x+12,6);g.fill()}})),cg=new T.PlaneGeometry(2,1),cm=new T.MeshBasicMaterial({map:ct,side:2,color:0xdddddd});
  TR.turn.forEach(t=>{const k=TR.p[t].k,s=-Math.sign(k)||1;for(let d=-8;d<=8;d+=2){const p=TR.p[(t+d+n)%n],m=new T.Mesh(cg,cm);m.position.set(p.x+p.rx*s*(p.w+.12),1.5,p.z+p.rz*s*(p.w+.12));m.rotation.y=Math.atan2(p.fx,p.fz)+Math.PI/2;m.scale.x=k>0?1:-1;RG.add(m)}})}
 const bm=new T.Mesh(B.geo(),glowMat(.25,{side:2}));bm.castShadow=true;bm.receiveShadow=true;RG.add(bm);
 const fg=new T.BufferGeometry();for(const [k,a,m] of[['position',FN.p,3],['normal',FN.n,3],['uv',FN.u,2]])fg.setAttribute(k,new T.Float32BufferAttribute(a,m));RG.add(new T.Mesh(fg,new T.MeshBasicMaterial({map:ft,side:2,alphaTest:.4,color:0x9ba2ab})))}
const trAt=(s,out)=>{s=((s%TR.len)+TR.len)%TR.len/TR.step;const i=s|0,a=TR.p[i%TR.n],b=TR.p[(i+1)%TR.n],t=s-i;for(const k of['x','z','fx','fz','rx','rz','w','o','v'])out[k]=lerp(a[k],b[k],t);const l=hyp(out.fx,out.fz)||1;out.fx/=l;out.fz/=l;out.rx=-out.fz;out.rz=out.fx;out.k=a.k;return out};
/* start xanaları və finiş xətti */
{const F=new FL,C=new FL,o={};for(let i=0;i<22;i++){trAt(-9-i*8+2.9,o);const off=i%2?3:-3,p=(a,f)=>[o.x+o.rx*(off+a)+o.fx*f,o.z+o.rz*(off+a)+o.fz*f];F.tri(p(-.95,0),p(.95,0),p(.95,.22));F.tri(p(-.95,0),p(.95,.22),p(-.95,.22));for(const s of[-1,1]){F.tri(p(s*.95,0),p(s*.83,0),p(s*.83,-1.1));F.tri(p(s*.95,0),p(s*.83,-1.1),p(s*.95,-1.1))}}
 trAt(0,o);const m=Math.round(o.w*2/.6);for(let a=0;a<m;a++)for(let r=0;r<2;r++){const x0=-o.w+a*.6,f0=r*.6-.6,p=(u,f)=>[o.x+o.rx*u+o.fx*f,o.z+o.rz*u+o.fz*f],t=(a+r)%2?C:F;t.tri(p(x0,f0),p(x0+.6,f0),p(x0+.6,f0+.6));t.tri(p(x0,f0),p(x0+.6,f0+.6),p(x0,f0+.6))}
 rAdd(F.geo(),L(0xf4f4f4,{side:2}),-11);rAdd(C.geo(),L(0x111214,{side:2}),-11)}
const trNear=(x,z,i0,r=8)=>{let b=i0,d=1e9;for(let i=-r;i<=r;i++){const k=((i0+i)%TR.n+TR.n)%TR.n,p=TR.p[k],q=(p.x-x)**2+(p.z-z)**2;if(q<d){d=q;b=k}}return b};
/* ideal xəttin sürət profili, maşının tutuşuna görə */
const profile=c=>{const n=TR.n,v=TR.p.map(p=>Math.min(c.max*.97*(p.xm?1.05:1),Math.sqrt(c.lat*.97/Math.max(Math.abs(p.lk),1e-4))));for(let r=0;r<2;r++){for(let i=n-1;i>=0;i--)v[i]=Math.min(v[i],Math.sqrt(v[(i+1)%n]**2+2*c.brk*.8*TR.step));for(let i=0;i<n;i++){const u=v[(i-1+n)%n];v[i]=Math.min(v[i],Math.sqrt(u*u+2*c.acc*Math.max(.05,1-(u/c.max)**2)*TR.step))}}TR.p.forEach((p,i)=>p.v=v[i])};

/* ---------- CİSİMLƏR VƏ ZƏRBƏ ---------- */
/* cisim: x,z,h (istiqamət), vx,vz,w (fırlanma), m (kütlə), hw/hl (yarım ölçülər) */
const inert=b=>b.m*(b.hl*b.hl+b.hw*b.hw)/3*1.15;
const corners=b=>{const f=Math.sin(b.h),g=Math.cos(b.h);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,c])=>[b.x+f*b.hl*a-g*b.hw*c,b.z+g*b.hl*a+f*b.hw*c])};
const inside=(b,p)=>{const dx=p[0]-b.x,dz=p[1]-b.z,f=Math.sin(b.h),g=Math.cos(b.h);return Math.abs(dx*f+dz*g)<=b.hl+.06&&Math.abs(-dx*g+dz*f)<=b.hw+.06};
const obb=(a,b)=>{const dx=a.x-b.x,dz=a.z-b.z,R_=hyp(a.hl,a.hw)+hyp(b.hl,b.hw);if(dx*dx+dz*dz>R_*R_)return null;let best=1e9,nx=0,nz=0;for(const q of[a,b])for(const k of[0,1]){const x=k?-Math.cos(q.h):Math.sin(q.h),z=k?Math.sin(q.h):Math.cos(q.h),e=c=>Math.abs(Math.sin(c.h)*x+Math.cos(c.h)*z)*c.hl+Math.abs(-Math.cos(c.h)*x+Math.sin(c.h)*z)*c.hw,d=dx*x+dz*z,o=e(a)+e(b)-Math.abs(d);if(o<=0)return null;if(o<best){best=o;const s=d<0?-1:1;nx=x*s;nz=z*s}}
  let cx=0,cz=0,n=0;for(const p of corners(a))if(inside(b,p)){cx+=p[0];cz+=p[1];n++}for(const p of corners(b))if(inside(a,p)){cx+=p[0];cz+=p[1];n++}if(n){cx/=n;cz/=n}else{cx=(a.x+b.x)/2;cz=(a.z+b.z)/2}return{nx,nz,d:best,cx,cz}};
/* a cismi n istiqamətinə itələnir; b=null olanda sabit maneədir. Zərbənin sürətini qaytarır */
const impulse=(a,b,c,e=.2,mu=.35)=>{const arx=c.cx-a.x,arz=c.cz-a.z,ia=1/a.m,Ia=1/inert(a);let vx=a.vx+arz*a.w,vz=a.vz-arx*a.w,brx=0,brz=0,ib=0,Ib=0;if(b){brx=c.cx-b.x;brz=c.cz-b.z;ib=1/b.m;Ib=1/inert(b);vx-=b.vx+brz*b.w;vz-=b.vz-brx*b.w}
  const vn=vx*c.nx+vz*c.nz;if(vn>=0)return 0;const cr=(rx,rz,fx,fz)=>rz*fx-rx*fz,ka=cr(arx,arz,c.nx,c.nz),kb=cr(brx,brz,c.nx,c.nz),j=-(1+(vn<-3?e:0))*vn/(ia+ib+ka*ka*Ia+kb*kb*Ib),tx=-c.nz,tz=c.nx,vt=vx*tx+vz*tz,la=cr(arx,arz,tx,tz),lb=cr(brx,brz,tx,tz),jt=clamp(-vt/(ia+ib+la*la*Ia+lb*lb*Ib),-mu*j,mu*j),fx=c.nx*j+tx*jt,fz=c.nz*j+tz*jt;
  a.vx+=fx*ia;a.vz+=fz*ia;a.w+=cr(arx,arz,fx,fz)*Ia;if(b){b.vx-=fx*ib;b.vz-=fz*ib;b.w-=cr(brx,brz,fx,fz)*Ib}impulse.t=Math.abs(vt);return-vn};

/* hissəciklər: qığılcım, toz */
const pool=(n,o)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3).fill(-9999);g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));const m=new T.Points(g,new T.PointsMaterial({map:dot,transparent:true,depthWrite:false,...o}));m.frustumCulled=false;scene.add(m);const q=Array.from({length:n},()=>({t:0}));let i=0;
  return{add:(x,y,z,vx,vy,vz,t,gr)=>{const k=i++%n;Object.assign(q[k],{vx,vy,vz,t,gr});p[k*3]=x;p[k*3+1]=y;p[k*3+2]=z},step:dt=>{let on=false;for(let k=0;k<n;k++){const e=q[k];if(e.t<=0)continue;on=true;e.t-=dt;e.vy-=e.gr*dt;p[k*3]+=e.vx*dt;p[k*3+1]+=e.vy*dt;p[k*3+2]+=e.vz*dt;if(p[k*3+1]<.05&&e.gr>0){p[k*3+1]=.05;e.vy*=-.35}if(e.t<=0)p[k*3+1]=-9999}m.visible=on;g.attributes.position.needsUpdate=on}}};
const sparks=pool(140,{color:0xffb347,size:.34,blending:T.AdditiveBlending}),smoke=pool(70,{color:0xe9e0d6,size:3,opacity:.24}),chips=pool(60,{color:0x8a7a66,size:.3});
/* fara işığı yolda: iki yumşaq konus (additiv), gecə avtomatik yanır */
const hbT=new T.CanvasTexture(cv(64,256,(g,w,h)=>{for(let y=0;y<h;y++){const t=y/h,r=w*(.1+.36*t),a=Math.pow(1-t,1.3)*Math.min(1,t*9)*.5,cx=w/2;const gr=g.createLinearGradient(cx-r,0,cx+r,0);gr.addColorStop(0,'rgba(255,240,210,0)');gr.addColorStop(.5,`rgba(255,240,210,${a})`);gr.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=gr;g.fillRect(cx-r,y,2*r,1)}}));
const hBeam=new T.Group,hbG=new T.PlaneGeometry(5,30,1,12).rotateX(-Math.PI/2).translate(0,0,15),hbS=[-1,1].map(sd=>{const m=new T.Mesh(hbG,new T.MeshBasicMaterial({map:hbT,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));m.position.x=sd*.75;m.renderOrder=-8;m.frustumCulled=false;m.sd=sd;hBeam.add(m);return m});scene.add(hBeam);
/* təkər izləri */
const SK=360,skG0=new T.BufferGeometry(),skP=new Float32Array(SK*18).fill(0);skG0.setAttribute('position',new T.BufferAttribute(skP,3).setUsage(T.DynamicDrawUsage));const skM=new T.Mesh(skG0,new T.MeshBasicMaterial({color:0x0b0b0d,transparent:true,opacity:.42,depthWrite:false,side:2}));skM.renderOrder=-8.5;skM.frustumCulled=false;skM.position.y=.02;scene.add(skM);let skI=0,skL=[null,null];
const skid=on=>{const f=Math.sin(pl.h),g=Math.cos(pl.h);(pl.mt?[0]:[-1,1]).forEach((s,k)=>{const x=pl.x-f*pl.hl*.6-g*s*pl.hw*.8,z=pl.z-g*pl.hl*.6+f*s*pl.hw*.8,l=skL[k];if(!on){skL[k]=null;return}if(l&&hyp(l[0]-x,l[1]-z)<.5)return;if(l&&hyp(l[0]-x,l[1]-z)<6){const d=hyp(x-l[0],z-l[1]),a=-(z-l[1])/d*.13,b=(x-l[0])/d*.13,i=(skI++%SK)*18;{const y=pl.y||0,y0=l[2];skP.set([l[0]-a,y0,l[1]-b,l[0]+a,y0,l[1]+b,x+a,y,z+b,l[0]-a,y0,l[1]-b,x+a,y,z+b,x-a,y,z-b],i)};skG0.attributes.position.needsUpdate=true}skL[k]=[x,z,pl.y||0]})};

let lastCrash=-9;const SND={metal:[900,.3,[310,487,733]],car:[420,.34,[190,263]],stone:[260,.3,[]],soft:[700,.14,[140]],tree:[200,.28,[95]]};
/* sənin motosiklin: sürücü zərbədən əvvəlki sürətlə uçur, yıxılıb sürüklənir, qalxıb motosiklə qayıdır */
let camBk=0;const plThrow=(v,c)=>{const o=pl,m=QZ&&MT[pv.k]&&!pv.pk&&QZ.moto(MT[pv.k][0]);if(!m)return;const M=M_=>{pv.gr.updateWorldMatrix(true,true);return M_.copy(pv.lg.matrixWorld)},end=()=>{if(camBk){camBk=0;if(camMode==0){camMode=2;camInit=true}}};
  if(QZ.spawn(pl,m,M(new T.Matrix4),(pl.vx-c.nx*v)*.8,1.5+Math.min(v,28)*.12,(pl.vz-c.nz*v)*.8,{lie:1.3,up:.8,alive:()=>o===pl&&pl.fall>0&&!!pv.mt&&!foot,home:()=>({x:pl.x+Math.cos(pl.h)*.6,z:pl.z-Math.sin(pl.h)*.6,h:pl.h}),mat:M,lift:()=>{pl.fall=.58},drop:end,done:end})&&camMode==2){camBk=1;camMode=0;camInit=true}};
/* zərbəyə cavab: səs, qığılcım, kamera, asqı, idarənin qısa itməsi */
const react=(v,c,kind,me=pl)=>{if(me!==pl||v<.6)return;if(foot){/* piyada toxunanda qığılcım, zədə, silkələnmə yoxdur: yalnız yumşaq səs */if(v>3&&clock-lastCrash>.35){lastCrash=clock;noise(.05,.09,260)}return}if(mode=='mek')MKT.hit(v,kind,c);if(pl.mt&&!foot&&v>8&&kind!='soft'&&!(pl.fall>0)){pl.fall=2.4;plThrow(v,c);pl.fs=(c.nx*Math.cos(pl.h)-c.nz*Math.sin(pl.h))>0?-1:1;say('Yıxıldın','Motosikli qaldırırsan',1.8)}if(kj)kHit(v);const f=Math.sin(pl.h),g=Math.cos(pl.h),lf=c.nx*f+c.nz*g,ls=-c.nx*g+c.nz*f,k=Math.min(v,30);
  pv.vp+=lf*k*.085;pv.vr+=ls*k*.07;pv.vy+=k*.055;pl.daze=Math.max(pl.daze||0,clamp((v-7)*.025,0,.45));shake=Math.min(1,shake+k*.028);
  const hard=kind!='soft'&&kind!='tree';if(hard&&(v>2.5||impulse.t>6))for(let i=0;i<Math.min(16,3+v);i++)sparks.add(c.cx,.45+Math.random()*.4,c.cz,c.nx*MR(0,5)+pl.vx*.45+MR(-3,3),MR(.5,5),c.nz*MR(0,5)+pl.vz*.45+MR(-3,3),MR(.25,.7),14);
  if(kind=='stone'||kind=='tree')for(let i=0;i<Math.min(8,v*.6);i++)chips.add(c.cx,.6,c.cz,c.nx*MR(0,4)+MR(-2,2),MR(1,4),c.nz*MR(0,4)+MR(-2,2),MR(.4,.9),12);
  if(clock-lastCrash>.16&&v>1.5){lastCrash=clock;const [q,t,r]=SND[kind];noise(Math.min(.55,.06+v*.022),t+v*.006,q+v*25);if(v>4)for(const h of r)ring(h*MR(.94,1.06),Math.min(.12,v*.006),.25);if(v>12&&kind=='car')noise(.12,.35,5200);try{navigator.vibrate?.(Math.min(90,v*5))}catch(e){}
    if(mode=='taksi'&&job&&job.in&&v>7){tgt=Math.max(1,tgt-2);say('Ehtiyatlı sür!','Sərnişin narazıdır, 2 saniyə itdi',1.2)}}
  if(clock-(pl.dT||-9)>.25){pl.dT=clock;hurt(v,c,kind)}};

/* zədə: əzik, sınıq fara, tüstü, zəif mühərrik (yarışda yox) */
const dmgOn=()=>mode!='yaris'&&mode!='kuce'&&mode!='mek'&&!foot&&pv&&state=='play';
const hsh=(a,b,c)=>{const t=Math.sin(a*91.37+b*47.13+c*13.7)*43758.55;return t-Math.floor(t)};
const dent=(lx,lz,v)=>{if(!pv.dg){pv.dg=[];pv.body.traverse(m=>{const a=m.isMesh&&m.parent===pv.body&&m.geometry.attributes.position;if(!a||a.itemSize!==3||!(a.array instanceof Float32Array)||m.position.lengthSq()>1e-6)return;const g=m.geometry.clone(),na=g.attributes.normal;m.geometry=g;pv.dg.push({m,g,o:a.array.slice(),n:na&&na.array instanceof Float32Array?na.array.slice():null,mt:m.material})})}
  const hw=pl.hw/.9||1,hl=pl.hl||2;lx=clamp(lx,-hw,hw);lz=clamp(lz,-hl,hl);if(Math.abs(lx)/hw>Math.abs(lz)/hl)lx=Math.sign(lx)*hw;else lz=Math.sign(lz)*hl;
  const L=Math.hypot(lx,lz)||1,ix=-lx/L,iz=-lz/L,R=.55+Math.min(v,25)*.03,D=Math.min(.2,.045+v*.007),y0=.6;
  if(FT)FT.dent();
  for(const d of pv.dg){const p=d.g.attributes.position.array,o=d.o,N=d.n&&d.g.attributes.normal.array;let ch=0;for(let i=0;i<p.length;i+=3){const dx=p[i]-lx,dy=(p[i+1]-y0)*.8,dz=p[i+2]-lz,r2=dx*dx+dy*dy+dz*dz;if(r2>R*R)continue;const w=1-Math.sqrt(r2)/R,h1=hsh(o[i],o[i+1],o[i+2]),k=D*w*w*(3-2*w)*(.45+1.1*h1),nx=p[i]+ix*k,nz=p[i+2]+iz*k;if(Math.hypot(nx-o[i],nz-o[i+2])>.3)continue;p[i]=nx;p[i+2]=nz;p[i+1]-=k*.25*(h1-.3);ch=1;
    if(N){const q=Math.min(.9,w*1.4),a=hsh(o[i+2],o[i],7.1)-.5,b=hsh(o[i+1],o[i+2],3.3)-.5,c=hsh(o[i],o[i+2],1.9)-.5;let x=N[i]+a*q,y=N[i+1]+b*q,z=N[i+2]+c*q;const l=Math.hypot(x,y,z)||1;N[i]=x/l;N[i+1]=y/l;N[i+2]=z/l}}
   if(ch){d.g.attributes.position.needsUpdate=true;if(N)d.g.attributes.normal.needsUpdate=true}}};
/* sınıq fara: həmin tərəfdəki ön fara rəngi tündləşir (yeni şeyder yoxdur) */
const hlBreak=sd=>{const d=pv.dg&&pv.dg.find(q=>q.mt===xMat.lamp),C=d&&d.g.attributes.color;if(!C)return;if(!d.c)d.c=C.array.slice();const p=d.o,A=C.array,n=C.itemSize,hl=pl.hl||2;
  for(let v=0;v<p.length/3;v++){const x=p[v*3],z=p[v*3+2];if(z>hl*.35&&(Math.sign(x)||1)==sd){const k=.13+.1*hsh(x,p[v*3+1],z);A[v*n]=A[v*n]*.1+k;A[v*n+1]=A[v*n+1]*.1+k;A[v*n+2]=A[v*n+2]*.1+k*1.05}}C.needsUpdate=true;d.bk=d.bk||new Set;d.bk.add(sd)};
const hurt=(v,c,kind)=>{if(!dmgOn()||kind=='soft'||v<2.5)return;const add=(v-2.5)*1.6*(kind=='car'?1:1.2),o=pv.dmg||0;pv.dmg=Math.min(100,o+add);const dx=c.cx-pl.x,dz=c.cz-pl.z,ch=Math.cos(pl.h),sh=Math.sin(pl.h),lx=dx*ch-dz*sh,lz=dx*sh+dz*ch;if(v>3.5)dent(lx,lz,v);
  if(v>7&&lz>(pl.hl||2)*.45&&(pv.hlb||0)<2){const sd=Math.sign(lx)||1,bk=pv.dg&&pv.dg.find(q=>q.mt===xMat.lamp)?.bk;pv.hlb=(pv.hlb||0)+1;{const s2=pv.hbk&&pv.hbk.has(sd)?-sd:sd;(pv.hbk=pv.hbk||new Set).add(s2);try{hlBreak(s2)}catch(e){}}noise(.08,.2,6000);say('Fara sındı',pv.hlb>1?'Hər iki fara sınıb, gecə yolu az görəcəksən':'Bir fara sınıb',1.6)}
  if(o<50&&pv.dmg>=50)say('Maşın zədələndi','Mühərrik zəifləyir. Təmir üçün göy "Servis" lövhəli məntəqəyə sür',2.6);if(o<100&&pv.dmg>=100)say('Maşın sıradan çıxdı','Yavaş-yavaş servisə çat',2.6);
  if(pv.dmg>=60&&!pl.sw&&GZ()&&!WL){pl.sw=1;if(!kj)goSrv(1)}};
const dmgK=()=>{const d=mode!='yaris'&&pv&&pv.dmg||0;return d>30?1-.45*clamp((d-30)/70,0,1):1};
const SRV=()=>[...YDM.filter(y=>y.srv),...SVC];
const SRV_=SRV();
const goSrv=q=>{const a=SRV();if(!a.length)return;const y=a.sort((a,b)=>hyp(a.x-pl.x,a.z-pl.z)-hyp(b.x-pl.x,b.z-pl.z))[0];setTarget(y);reroute();say('🔧 Ən yaxın servis',km(hyp(y.x-pl.x,y.z-pl.z))+' uzaqlıqda, yol göstərilir',2.2);if(!q&&state=='map')closeMap()};
const repair=(dt,at)=>{if(!pv||!pv.dmg&&!pv.hlb)return;const sp=hyp(pl.vx,pl.vz);if(!at||!at.srv||foot)return;if(sp>=2){if(msgT<=0)say('Servis','Təmir üçün dayan',.6);return}
  pl.rp=clock;if(mode=='kar'){kInit();cfg.cash=Math.max(0,cfg.cash-Math.min(pv.dmg||0,30*dt)*1.2)}pv.dmg=Math.max(0,(pv.dmg||0)-30*dt);if(pv.dg){const f=Math.min(1,dt*2.2);for(const d of pv.dg){const p=d.g.attributes.position.array,o=d.o;for(let i=0;i<p.length;i++)p[i]+=(o[i]-p[i])*f;d.g.attributes.position.needsUpdate=true;if(d.n){const N=d.g.attributes.normal.array;for(let i=0;i<N.length;i++)N[i]+=(d.n[i]-N[i])*f;d.g.attributes.normal.needsUpdate=true}}}
  if(pv.dmg<=0){pv.dmg=0;pv.hlb=0;pv.hbk=null;pl.sw=0;if(pv.dg)for(const d of pv.dg){d.g.attributes.position.array.set(d.o);d.g.attributes.position.needsUpdate=true;if(d.n){d.g.attributes.normal.array.set(d.n);d.g.attributes.normal.needsUpdate=true}if(d.c){d.g.attributes.color.array.set(d.c);d.g.attributes.color.needsUpdate=true;d.c=null;d.bk=null}}if(target&&target.srv)setTarget(null);ding(659,784,1047);say('Maşın təmir olundu','Əziklər düzəldi, faralar yeniləndi',2)}else if(msgT<=0)say('Təmir olunur…',Math.round(100-pv.dmg)+'%',.4)};
const dmgHud=()=>{const b=$('dmgb'),d=mode!='yaris'&&pv&&!foot?Math.round(pv.dmg||0):0;b.hidden=!d;if(b.k!==d){b.k=d;b.firstChild.style.width=d+'%'}};

/* sındırıla bilən əşyalar (dirək, konus, skamya, zibil qabı) */
const fly=[];const qA=new T.Quaternion,qB=new T.Quaternion,vA=new T.Vector3;
const setI=(e,x,y,z,q)=>{dm.position.set(x,y,z);dm.quaternion.copy(q);dm.scale.set(e[4],e[5],e[6]);dm.updateMatrix();e.m.setMatrixAt(e.i,dm.matrix);e.m.instanceMatrix.needsUpdate=true};
const knock=(o,v,c)=>{const e=o.e,d=-1;o.off=true;e.off=true;const dx=c.nx*d,dz=c.nz*d;qA.setFromAxisAngle(vA.set(0,1,0),e[3]);const f={o,e,x:e[0],y:e[1],z:e[2],q:qA.clone(),ax:new T.Vector3(dz,0,-dx),a:0,t:0,pole:o.pole,wa:0};
  if(o.pole){f.wa=.8+v*.06}else{const k=Math.min(1.15,.55+.5/o.m);f.vx=pl.vx*k*.85+dx*v*.2;f.vz=pl.vz*k*.85+dz*v*.2;f.vy=2+v*.13;f.w=new T.Vector3(MR(-1,1),MR(-1,1),MR(-1,1)).normalize();f.wr=4+v*.25}fly.push(f);if(e.lamp!==undefined){lg.attributes.position.setY(e.lamp,-9999);lg.attributes.position.needsUpdate=true}};
const flyStep=dt=>{for(let i=fly.length-1;i>=0;i--){const f=fly[i],e=f.e;f.t+=dt;if(f.pole){if(f.a<1.52){f.wa+=Math.sin(f.a+.12)*4.2*dt;f.a+=f.wa*dt;if(f.a>=1.52){f.a=1.52;noise(.18,.25,500);ring(410,.05,.4)}qB.setFromAxisAngle(f.ax,f.a).multiply(f.q);setI(e,f.x,.15,f.z,qB)}}
    else if(f.t<6&&!f.rest){f.vy-=18*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;if(f.y<f.o.gr){f.y=f.o.gr;if(Math.abs(f.vy)>1.2)f.wr*=.6;f.vy=Math.abs(f.vy)>1.2?-f.vy*.35:0;f.vx*=.72;f.vz*=.72}if(f.vy==0){const k=Math.exp(-2.5*dt);f.vx*=k;f.vz*=k;f.wr*=Math.exp(-5*dt);if(hyp(f.vx,f.vz)<.15)f.rest=true}qB.setFromAxisAngle(f.w,f.wr*dt);f.q.premultiply(qB);setI(e,f.x,f.y,f.z,f.q)}
    if(f.t>14&&hyp(e[0]-pl.x,e[2]-pl.z)>130||f.reset){qA.setFromAxisAngle(vA.set(0,1,0),e[3]);setI(e,e[0],e[1],e[2],qA);f.o.off=e.off=false;if(e.lamp!==undefined){lg.attributes.position.setY(e.lamp,e.ly);lg.attributes.position.needsUpdate=true}fly.splice(i,1)}}};

/* sabit maneələrlə toqquşma: binalar, ağaclar, dirəklər, sahil, yarış divarı */
const circ=(b,o)=>{const dx=o.x-b.x,dz=o.z-b.z,f=Math.sin(b.h),g=Math.cos(b.h),l=dx*f+dz*g,s=-dx*g+dz*f,ql=clamp(l,-b.hl,b.hl),qs=clamp(s,-b.hw,b.hw);let el=ql-l,es=qs-s,d=hyp(el,es);if(d>=o.r)return null;let p;if(d<1e-4){if(b.hw-Math.abs(s)<b.hl-Math.abs(l)){el=0;es=-(Math.sign(s)||1);p=o.r+b.hw-Math.abs(s)}else{es=0;el=-(Math.sign(l)||1);p=o.r+b.hl-Math.abs(l)}}else{el/=d;es/=d;p=o.r-d}return{nx:el*f-es*g,nz:el*g+es*f,d:p,cx:b.x+ql*f-qs*g,cz:b.z+ql*g+qs*f}};
const statics=b=>{const me=b===pl,hit=(c,kind,e,mu)=>{b.x+=c.nx*c.d;b.z+=c.nz*c.d;const v=impulse(b,null,c,e,mu);if(v>0){react(v,c,kind,b);if(b.cu&&v>3.5)copHurt(b,v*.8)}if(impulse.t>5&&kind!='tree'&&me&&!foot&&Math.random()<.5)sparks.add(c.cx,.5+(b.y||0),c.cz,pl.vx*.5+MR(-1,1),MR(.5,2.5),pl.vz*.5+MR(-1,1),.4,12);return v};
  if(mode=='yaris'){const i0=b.ti||0;b.ti=trNear(b.x,b.z,i0);for(const p of corners(b)){const t=TR.p[trNear(p[0],p[1],b.ti,4)],o=(p[0]-t.x)*t.rx+(p[1]-t.z)*t.rz,s=Math.sign(o),e=Math.abs(o)-t.w;if(e>0&&e<14)hit({nx:-t.rx*s,nz:-t.rz*s,d:e,cx:p[0],cz:p[1]},'stone',.22,.16)}return}
  const by=b.y||0;gsWalls(b,c=>hit(c,'stone',.12,.18));
  const seen=new Set,r=b.hl+1;for(const ox of[-r,r])for(const oz of[-r,r]){const l=colH.get(Math.floor((b.x+ox)/CC)*4096+Math.floor((b.z+oz)/CC));if(l)for(const o of l)if(!o.off&&!seen.has(o)&&Math.abs(by-(o.y||0))<2.5){seen.add(o);const dx=o.x-b.x,dz=o.z-b.z;if(o.r){if(dx*dx+dz*dz>(o.r+b.hl+b.hw)**2)continue;const c=circ(b,o);if(!c)continue;
        const ap=-((b.vx+(c.cz-b.z)*b.w)*c.nx+(b.vz-(c.cx-b.x)*b.w)*c.nz);if(o.m&&me&&ap>(o.brk||0)&&!(foot&&o.brk>2)){const j=ap*o.m/(o.m+b.m)*(o.pole?1.25:.8);impulse.t=0;const a={x:b.x,z:b.z};b.vx+=c.nx*j;b.vz+=c.nz*j;b.w+=((c.cz-b.z)*c.nx-(c.cx-b.x)*c.nz)*j*b.m/inert(b)*.5;knock(o,ap,c);react(Math.max(2.6,ap*(o.pole?.6:.3)),c,o.kind)}else if(o.m&&!me){continue}else hit(c,o.kind||'stone',.15,.3)}
      else{if(Math.abs(dx)>o.hw+o.hd+b.hl+2||Math.abs(dz)>o.hw+o.hd+b.hl+2)continue;const c=obb(b,o.b);if(c)hit(c,'stone',.16,.28)}}}
  /* sahil: küncü suya çıxan maşın ən yaxın sahil nöqtəsinə qaytarılır; iskələ və körpü üstü qurudur */
  if(coastD(b.x,b.z)<b.hl+26&&!(b.n&&b.n.e<.3))for(const p of corners(b)){if(onLand(p[0],p[1])||onPier(p[0],p[1]))continue;let bd=1e9,cx=0,cz=0;const C=onPier(b.x,b.z)?null:COAST;
    const scan=(L,cl)=>{for(let i=cl?0:1;i<L.length;i++){const A=L[(i+L.length-1)%L.length],B=L[i],dx=B.x-A.x,dz=B.z-A.z,t=clamp(((p[0]-A.x)*dx+(p[1]-A.z)*dz)/(dx*dx+dz*dz||1),0,1),X=A.x+dx*t,Z=A.z+dz*t,d=hyp(X-p[0],Z-p[1]);if(d<bd){bd=d;cx=X;cz=Z}}};
    if(C)scan(C);else for(const q of PIERP)scan(q.P,1);if(bd>.02&&bd<25)hit({nx:(cx-p[0])/bd,nz:(cz-p[1])/bd,d:bd+.02,cx:p[0],cz:p[1]},'metal',.2,.25)}
  b.x=clamp(b.x,MX0,MX1);b.z=clamp(b.z,MZ0,MZ1);if(me&&mode!='yaris'){if(onLand(b.x,b.z)||onPier(b.x,b.z)||(b.n&&b.n.e<.3)){b.lx=b.x;b.lz=b.z}else if(b.lx!==undefined){let nx=b.lx-b.x,nz=b.lz-b.z;const nl=hyp(nx,nz)||1;nx/=nl;nz/=nl;b.x=b.lx;b.z=b.lz;const vn=b.vx*nx+b.vz*nz,l=hyp(b.vx,b.vz)||1;if(vn<0){if(-vn>2)react(Math.min(8,-vn*.4),{nx,nz,cx:b.x,cz:b.z},'metal',b);b.vx=(b.vx-vn*nx)*.85+nx*.8;b.vz=(b.vz-vn*nz)*.85+nz*.8}}}};

/* ---------- TRAFİK ---------- */
/* əlavə növlər: 8 motosikl, 9 yük maşını (təcili yardım miniven növünün bir variantıdır) */
TT.push({k:'m_nak',ms:[nvFar([[-.1,.35,-.8,.1,.85,.6,0xffffff,148],[-.07,.02,-.95,.07,.6,-.4,0x17181a,55],[-.07,.02,.4,.07,.6,.95,0x17181a,55],[-.23,.8,-.45,.23,1.4,-.1,0x1d2126,45],[-.13,1.4,-.25,.13,1.7,.02,0xdfe1e3,20]])],p:0,l:2.1,hw:.4,m:.35},
 {k:'yuk_box',ms:[nvFar([[-1.22,1.1,1.9,1.22,3.1,3.6,0xffffff,148],[-1.24,.45,1.9,1.24,1.1,3.75,0x5f666d,30],[-1.1,2.0,3.55,1.1,2.85,3.66,0x10161c,5],[-1.25,1.15,-3.75,1.25,3.5,1.6,0xe2e3e1,30],[-1.12,.05,-3.4,1.12,1.0,-1.0,0x18191b,55],[-1.12,.05,2.4,1.12,1.0,3.4,0x18191b,55],[-.45,.5,-3.6,.45,1.15,2.4,0x26292d,40]])],p:0,l:7.56,hw:1.25,m:8.5});
const tr=[];const NM=60,eH=new Map,EC=160;for(const e of edges)for(let s=10;s<e.len-10;s+=35){const p=along(e,s,{}),k=Math.floor(p.x/EC)*4096+Math.floor(p.z/EC);if(!eH.has(k))eH.set(k,[]);eH.get(k).push([e,s])}
const nLn=h=>LS(2*h).n,nLe=e=>e.ow?e.half>=4?2:1:nLn(e.half),laneFor=(c,e,keep)=>{const r=roads[e.road],n=nLe(e),bl=BUS(r),lo=TRAM(r)?1:0,hi=bl?n-2:n-1;/* avtobuslar əsasən ən sağ zolaqla gedir (sola dönəndə laneFor çağırılmır) */if(c.t==4)return bl?n-1:hi;if(c.tk)return hi;if(keep>=lo&&keep<=hi)return keep;return lo+Math.floor(Math.random()*(hi-lo+1))};
const laneOff=(e,ln)=>{if(roads[e.road].ring)return(ln-.5)*e.half*.84;if(e.ow)return e.half>=4?(ln-.5)*e.half*.88:0;const q=LS(2*e.half);return q.med/2+q.l*(ln+.5)},nxtOp=(c,k)=>{const fr=roads[c.e.road].ring,o=nodeE[k].filter(q=>q[0]!==c.e&&(roads[q[0].road].ring||q[0].ow?q[1]>0:!(RBN.has(k)&&!fr))),th=o.filter(q=>deg[q[1]>0?q[0].b:q[0].a]>1);/* dalana girmə */let r=th.length?th:o;if(RMN.has(k)&&(c.e.ow||!AVN.has(k))){/* eniş: yalnız axın istiqamətində davam edir */const a=along(c.e,c.d>0?c.e.len-1:1,{}),gx=a.fx*c.d,gz=a.fz*c.d,A=r.map(q=>{const L_=Math.min(14,q[0].len),b=along(q[0],q[1]>0?L_:q[0].len-L_,{}),nx=b.fx*q[1],nz=b.fz*q[1];return[q,Math.abs(Math.atan2(gx*nz-gz*nx,gx*nx+gz*nz))]}).sort((x,y)=>x[1]-y[1]);r=AVN.has(k)?A.slice(0,1).map(x=>x[0]):A.filter((x,i)=>!i||x[1]<1.9).map(x=>x[0])}else if(AVN.has(k)){const a=along(c.e,c.d>0?c.e.len-1:1,{}),gx=a.fx*c.d,gz=a.fz*c.d,av=c.e.half*2==AVW,I=GSI.get(c.e.id+'|'+c.d),w=r.filter(q=>{if(I&&!I.tun&&q[0]===I.to[0])return true;const L_=Math.min(14,q[0].len),b=along(q[0],q[1]>0?L_:q[0].len-L_,{}),nx=b.fx*q[1],nz=b.fz*q[1],an=Math.atan2(gx*nz-gz*nx,gx*nx+gz*nz);return av?an>-.45&&(an<=.45||an<2.4):an>.3&&an<2.6});if(w.length)r=w}if(c.tk){/* yük maşını dar küçələrə girmir */const w=r.filter(q=>q[0].half>=4);if(w.length)return w}return r};
const spawn=(c,min,max)=>{c.tb=null;for(let i=0;i<30;i++){const an=MR(0,6.283),rd=MR(min,max),l0=eH.get(Math.floor((pl.x+Math.sin(an)*rd)/EC)*4096+Math.floor((pl.z+Math.cos(an)*rd)/EC));if(!l0)continue;const it=l0[Math.random()*l0.length|0],e=it[0],d=roads[e.road].ring||e.ow||Math.random()<.5?1:-1,s=clamp(it[1]+MR(-17,17),10,e.len-10);if(e.len<60||c.tk&&e.half<4)continue;const o=along(e,s,{}),q=hyp(o.x-pl.x,o.z-pl.z);if(q<min||q>max||gsLen(o.x,o.z))continue;
    const rd_=roads[e.road],bl=BUS(rd_),n=nLe(e),lw=e.half/n,ln=c.park?0:laneFor(c,e,-1),off=c.park?e.half+.45:laneOff(e,ln);if(c.park&&(s<35||s>e.len-35||bl||rd_.ru||rd_.ring||MM(rd_)))continue;const x=o.x-o.fz*d*off,z=o.z+o.fx*d*off;if(tr.some(k=>k!==c&&k.on&&hyp(k.x-x,k.z-z)<(c.park?7:13)))continue;if(c.park&&cones.some(k=>hyp(k[0]-x,k[1]-z)<16))continue;
    Object.assign(c,{e,d,s:d>0?s:e.len-s,ln,off,co:off,nxt:null,blk:0,bt:0,v:c.park?0:8,vm:roads[e.road].ru?MR(16,23):MR(9,14),h:Math.atan2(o.fx*d,o.fz*d),x,z,vx:0,vz:0,w:0,free:0,yl:0,ys:0,fl:0,ln_:0,em:!!c.amb&&Math.random()<.35,on:true,wait:0,y:0,dk:0,gsl:0});return}c.on=false};
for(let i=0;i<NT;i++){const park=i>=NM;let q=Math.random(),t=0;while(t<7&&q>TT[t].p)q-=TT[t++].p;if(park&&t==4)t=0;/* növbə ilə: hər sıxlıqda motosikl, yük maşını və təcili yardım olsun */const amb=!park&&(i==7||i==31);if(amb)t=7;else if(!park&&i%8==4)t=8;else if(!park&&i%12==6)t=9;const pol=!park&&(i==3||i==22);if(pol)t=0;const ty=TT[t];const GV=[['x_uni','x_rod','x_spr','x_ksuv','x_bsuv','x_ail'],['x_seh','x_el','x_ail'],['x_bsuv','x_ksuv','x_dus','x_ail','x_el'],['taksi'],['bus','busE'],['x_seh','x_el','x_dus'],['x_pik','x_cyb'],['x_van'],['m_nak','m_nak','m_spo','m_cru','m_sku','m_sku','m_mop'],Object.keys(YUK)][t],gk=pol?'polis':t==8?GV[(i>>3)*3%7]:t==9?GV[(i/12|0)%4]:GV?GV[Math.random()*GV.length|0]:null;tr.push({t,gk,gv:!pol&&GV&&XM[GV[0]]?GV:null,park,amb,pol,nm:t==8,tk:t==9,big:t==4||t==9,ln_:0,m:ty.m,hw:gk?(XM[gk]?ty.hw:SPEC[gk].hw):ty.hw,hl:gk?(XM[gk]?ty.l/2:SPEC[gk].hl):ty.l/2,col:new T.Color(t==4?(gk=='busE'?0x1f9a4a:0xb91f27):t==3||gk&&!XM[gk]&&(!GL0[gk]||Math.random()<.45)?0xffffff:t==4?0xb91f27:amb?0xf4f5f7:t==8?[0xc8202a,0x15171b,0x1f4fa0,0xe2761b,0xf0f0ee][Math.random()*5|0]:PAINT[Math.random()*PAINT.length|0]),on:false,x:0,z:0,h:0})}const AMBC=tr.filter(c=>c.amb),POLC=tr.filter(c=>c.pol);
const MOTC=tr.filter(c=>c.nm);
const tq={};
/* NPC motosikl qəzası: sürücü motosikldən ayrılır, qalxıb motosikli qaldırır və yoluna davam edir */
const nmM=(c,M)=>{dm.position.set(c.x,c.y||0,c.z);dm.rotation.set(0,c.h,c.ln_||0,'YXZ');dm.scale.set(1,1,1);dm.updateMatrix();return M.copy(dm.matrix)};
const moThrow=c=>{const m=QZ&&MT[c.gk]&&NI[c.gk+'_b']&&hyp(c.x-pl.x,c.z-pl.z)<200&&QZ.moto(MT[c.gk][0]);if(!m)return;const px=Math.sin(c.h)*c.v,pz=Math.cos(c.h)*c.v,dv=hyp(c.vx-px,c.vz-pz);
  QZ.spawn(c,m,nmM(c,new T.Matrix4),px*.35+c.vx*.45,1.1+Math.min(dv,22)*.13,pz*.35+c.vz*.45,{lie:MR(4,6),up:1.4,v:2.3,alive:()=>c.on&&c.free>0,home:()=>({x:c.x+Math.cos(c.h)*.7,z:c.z-Math.sin(c.h)*.7,h:c.h}),mat:M=>nmM(c,M),lift:()=>{c.fl=0}})};
const freeBody=(c,dt)=>{const f=Math.sin(c.h),g=Math.cos(c.h);let a=c.vx*f+c.vz*g,b=-c.vx*g+c.vz*f;a*=Math.exp(-1.1*dt);a-=Math.sign(a)*Math.min(Math.abs(a),3.5*dt);b-=Math.sign(b)*Math.min(Math.abs(b),12*dt);c.vx=f*a-g*b;c.vz=g*a+f*b;c.w-=Math.sign(c.w)*Math.min(Math.abs(c.w),3.4*dt);c.x+=c.vx*dt;c.z+=c.vz*dt;c.h+=c.w*dt;statics(c)};
// maşın altı yumşaq kölgə (təmas kölgəsi): maşını yerə oturdur
const aoTex=tex(cv(128,256,(g,a,b)=>{g.filter='blur(16px)';g.fillStyle='rgba(0,0,0,.9)';g.beginPath();g.roundRect?g.roundRect(30,30,a-60,b-60,26):g.rect(30,30,a-60,b-60);g.fill()}),false);
const aoM=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:aoTex,transparent:true,depthWrite:false,opacity:.62,color:0,polygonOffset:true,polygonOffsetFactor:-4}),NT+2);aoM.frustumCulled=false;aoM.renderOrder=-11;aoM.instanceMatrix.setUsage(T.DynamicDrawUsage);aoM.count=0;scene.add(aoM);
const blkM=new T.InstancedMesh(new T.BoxGeometry(.14,.11,.1),new T.MeshBasicMaterial({color:0xffa21a,toneMapped:false}),NT*4);blkM.frustumCulled=false;blkM.instanceMatrix.setUsage(T.DynamicDrawUsage);blkM.count=0;scene.add(blkM);
const pq2={};
if(AZP)AZP.run({tr,TT,SPEC,PAINT,XI,GIM,aoMat:aoM.material,hour:()=>trHour(),get parked(){return parked}});
/* ---------- YOL QAYDALARI: yol vermə ---------- */
const NODEP={};for(const k in nodeE)NODEP[k]=P(...N[k]);
const nodeOf=c=>c.d>0?c.e.b:c.e.a;
/* maşının ayrıca qədər qalan məsafəsi (yalnız həmin ayrıca gedirsə) */
const trYield=c=>{const k=nodeOf(c),ne=nodeE[k];if(!ne)return 1e9;const ring=roads[c.e.road].ring,rb=RBN.has(k),dist=c.e.len-c.s;if(dist>45||ne.length<3&&!rb)return 1e9;
  if(c.em)return 1e9;const np=NODEP[k],hx=Math.sin(c.h),hz=Math.cos(c.h);let cap=1e9;
  /* sirenalı təcili yardım başqa küçədən ayrıca yaxınlaşır: dayan, keçsin */
  for(const a of AMBC)if(a.em&&a.on&&!(a.free>0)&&a!==c&&!dY(a,c)&&a.e!==c.e&&nodeOf(a)===k&&a.e.len-a.s<50&&a.v>1){const L0=tlKey.get(c.e.id+'|'+c.d),ln=L0?L0.rem+c.hl:Math.max(...ne.map(q=>q[0].half))+3.5;if(dist>ln-1){c.yw='em';return Math.max(0,(dist-ln)*1.1)}}
  /* dairəvi yola giriş: dairədə hərəkət edənə yol ver */
  if(rb&&!ring){if(c.wait>6)return 1e9;for(const o of tr){if(o===c||!o.on||o.park||o.free>0||dY(o,c)||!roads[o.e.road].ring)continue;const dx=o.x-np.x,dz=o.z-np.z;if(Math.abs(dx)>26||Math.abs(dz)>26)continue;const od=hyp(dx,dz);const goingTo=nodeOf(o)===k,oDist=o.e.len-o.s;
      if(goingTo&&oDist<16&&o.v>.5||od<7){cap=Math.max(0,(dist-3.2)*1.1);c.yw='rb';break}}
    /* oyunçu dairədədirsə ona da yol ver */if(cap>1e8&&state=='play'&&!foot&&pl.n&&roads[pl.n.s.road]&&roads[pl.n.s.road].ring){const dx=np.x-pl.x,dz=np.z-pl.z,pd=hyp(dx,dz);if(pd<8||pd<24&&(dx*pl.vx+dz*pl.vz)/pd>1.5){cap=Math.max(0,(dist-3.2)*1.1);c.yw='rb'}}return cap}
  if(rb||ring)return 1e9;
  const L_=tlKey.get(c.e.id+'|'+c.d);
  if(L_){/* işıqforlu ayrıc: yaşılda sola dönən qarşıdan gələnə yol verir */if(c.blk!=-1||!c.nxt||(c.lw||0)>5)return 1e9;const st=tlS(L_.t,clock);if(st!=0)return 1e9;const rem=dist-L_.rem-c.hl;if(rem<-6)return 1e9;
    for(const o of tr){if(o===c||!o.on||o.park||o.free>0||dY(o,c)||o.blk==-1)continue;if(Math.cos(o.h-c.h)>-.7)continue;const dx=o.x-np.x,dz=o.z-np.z;if(Math.abs(dx)>45||Math.abs(dz)>45)continue;const oin=hyp(dx,dz)<c.e.half+6;const app=nodeOf(o)===k&&o.v>1.5&&(o.e.len-o.s)/o.v<3.5&&!(tlKey.get(o.e.id+'|'+o.d)&&tlS(tlKey.get(o.e.id+'|'+o.d).t,clock)==2);
      if(oin&&o.v>1||app){cap=rem>0?Math.max(0,(rem-.5)*1.1):0;c.yw='left';break}}return cap}
  /* işıqforsuz ayrıc: ayrıcdakı maşına, böyük yola və sağdan gələnə yol ver */
  if(c.wait>4)return 1e9;const w=Math.max(...ne.map(a=>a[0].half)),line=w+3.5,myH=c.e.half;if(dist>line+20)return 1e9;
  for(const o of tr){if(o===c||!o.on||o.park||o.free>0||dY(o,c)||o.e===c.e||c.e.ow&&Math.cos(o.h-c.h)<.3)continue;const dx=o.x-np.x,dz=o.z-np.z;if(Math.abs(dx)>40||Math.abs(dz)>40)continue;const od=hyp(dx,dz);
    if(od<w+1.5&&o.v>.8&&dist>line-1){cap=Math.max(0,(dist-line)*1.1);c.yw='box';break}
    if(nodeOf(o)!==k||o.v<1)continue;const oDist=o.e.len-o.s;if(oDist>22||oDist<0)continue;
    const big=o.e.half>myH+.5,eq=Math.abs(o.e.half-myH)<=.5,right=(dx*hz-dz*hx)>0&&Math.cos(o.h-c.h)>-.7;
    if(big||eq&&right){if(oDist<dist+2){cap=Math.max(0,(dist-line)*1.1);c.yw='prio';break}}}
  return cap};

/* NPC maşınlar bir-birinin içindən keçməsin: üst-üstə düşəndə yumşaq itələnir, arxadakı yavaşlayır */
const trSep=()=>{for(let i=0;i<tr.length;i++){const a=tr[i];if(!a.on||a.free>0)continue;for(let j=i+1;j<tr.length;j++){const b=tr[j];if(!b.on||b.free>0||Math.abs(a.x-b.x)>11||Math.abs(a.z-b.z)>11||a.park&&b.park||dY(a,b))continue;const r=obb(a,b);if(!r)continue;
  const wa=a.park?0:b.park?1:.5,wb=1-wa,d=Math.min(r.d,.6);a.x+=r.nx*d*wa;a.z+=r.nz*d*wa;b.x-=r.nx*d*wb;b.z-=r.nz*d*wb;
  /* qarşı-qarşıya ilişən maşınlar: hər biri öz sağına çəkilir, dayanmadan yanından keçir */
  if(!a.park&&!b.park&&Math.cos(a.h-b.h)<-.5){for(const x of[a,b]){x.x-=Math.cos(x.h)*.12;x.z+=Math.sin(x.h)*.12}continue}
  if(!a.park&&!b.park&&Math.abs(Math.cos(a.h-b.h))<.6&&(a.v<1||b.v<1))continue;
  for(const [x,y] of[[a,b],[b,a]])if(!x.park&&(y.x-x.x)*Math.sin(x.h)+(y.z-x.z)*Math.cos(x.h)>0){x.v*=.4;x.wait=Math.max(x.wait||0,0)}}}};
/* PİK SAATLAR: səhər 7:30-9:30 və axşam 17:30-20:00 tıxac, gecə yollar boş */
const DENK=[[0,.22],[5,.15],[6.5,.45],[7.5,1],[9.5,1],[10.5,.72],[16.5,.75],[17.5,1],[20,1],[21,.6],[23,.35],[24,.22]];
const trHour=()=>cfg.tod=='real'?dayH:{gun:13,axsam:19,gece:23.5}[cfg.tod]??13;
const trDens=()=>{const h=trHour();for(let i=1;i<DENK.length;i++)if(h<=DENK[i][0]){const a=DENK[i-1],b=DENK[i],t=(h-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t}return .22};
let pkWas=-1;const pkNote=dn=>{const pk=dn>=.97?1:0;if(pkWas>=0&&pk!=pkWas&&state=='play'&&msgT<=0){if(pk)say('Pik saat','Yollarda tıxac var, səbirli ol',2.2);else if(trHour()>12)say('Pik saat bitdi','Yollar boşalır',1.6)}pkWas=pk};
/* dönmə: maşın kəsişmədə hamar əyri (kubik Bezye) boyunca gedir: giriş zolağından çıxış zolağına, yerində fırlanma yoxdur */
const mkTurn=c=>{const k=c.d>0?c.e.b:c.e.a;let ne,nd,ut=false;if(c.nxt){ne=c.nxt[0];nd=c.nxt[1]}else{if(nxtOp(c,k).length)return;ne=c.e;nd=-c.d;ut=true}
  const rA=roads[c.e.road].ring,rB=roads[ne.road].ring,a=along(c.e,c.d>0?c.e.len-.5:.5,{}),gx=a.fx*c.d,gz=a.fz*c.d,bs=Math.min(8,ne.len*.4),bb=along(ne,nd>0?bs:ne.len-bs,{}),nx=bb.fx*nd,nz=bb.fz*nd,an=ut?Math.PI:Math.abs(Math.atan2(gx*nz-gz*nx,gx*nx+gz*nz));
  if(!ut&&(rA&&rB||an<.3&&!rA&&!rB))return;const J=JT[k]||[],ti=J.find(q=>q.e===c.e&&q.d===-c.d),to=J.find(q=>q.e===ne&&q.d===nd);
  const Tin=Math.max(3,Math.min(ut?7:(ti?ti.t:rA?5:Math.max(5,c.e.half))+1.5,c.e.len*.45));if(c.s<c.e.len-Tin)return;
  const s2=Math.max(2,Math.min(ut?7:(to?to.t:rB?6:Math.max(5,ne.half))+1.5,ne.len*.45)),g2=GSO.get(ne.id+'|'+nd),nln=rB?0:g2&&!g2.tun&&!g2.in?(c.dk&&g2.g.kind?c.ln:nLe(ne)-1):laneFor(c,ne,c.ln),o2=laneOff(ne,nln),q=along(ne,nd>0?s2:ne.len-s2,{}),qx=q.fx*nd,qz=q.fz*nd,x0=c.x,z0=c.z,x3=q.x-qz*o2,z3=q.z+qx*o2,D=hyp(x3-x0,z3-z0),K=ut?Math.max(4,D*1.15):D*(.34+.3*an/Math.PI),hx=Math.sin(c.h),hz=Math.cos(c.h),x1=x0+hx*K,z1=z0+hz*K,x2=x3-qx*K,z2=z3-qz*K,pts=[],cum=[0];
  for(let i=0;i<=20;i++){const t=i/20,u=1-t;pts.push({x:u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,z:u*u*u*z0+3*u*u*t*z1+3*u*t*t*z2+t*t*t*z3});if(i)cum.push(cum[i-1]+hyp(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z))}
  const L=cum[20];if(L<1)return;c.tb={pts,cum,len:L,u:0,s0:c.s,s2,nln,ne,nd,sw:false,vm:clamp(Math.sqrt(2.4*L/Math.max(an,.35)),2.2,9),lx:x0,lz:z0}};
const turnStep=(c,dt)=>{const t=c.tb,o=along(t,Math.min(t.u,t.len),pq2),dk=Math.exp(-2.5*dt),rx=c.x-t.lx,rz=c.z-t.lz;if(t.sw)c.s=lerp(.5,t.s2,clamp((t.u-t.len*.5)/(t.len*.5),0,1));t.lx=o.x;t.lz=o.z;c.x=o.x+rx*dk;c.z=o.z+rz*dk;const dh=angd(c.h,Math.atan2(o.fx,o.fz))*(1-Math.exp(-9*dt));c.h+=dh;c.yr=dh/Math.max(dt,1e-3);if(t.u>=t.len){c.s=t.s2;c.co=c.off;c.tb=null}};
/* kadrda görünürmü (ehtiyatla: kölgə və sürətli dönmə üçün kənar pay) */const visF=new T.Frustum,visQ=new T.Matrix4,visS=new T.Sphere,visUp=()=>visF.setFromProjectionMatrix(visQ.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)),inView=(x,y,z,r)=>{visS.center.set(x,y,z);visS.radius=r+(sun.castShadow?22:6);return visF.intersectsSphere(visS)};
/* sirenalı təcili yardım: qabaqdakılar sağa çəkilib yavaşlayır, özü soldan ötür; qarşıdan gələn varsa gözləyir */
let emT=0;const emStep=(c,hx,hz,inJ,lim)=>{let on=0,ps=0;for(const o of tr){if(o===c||!o.on||o.park||dY(o,c))continue;const dx=o.x-c.x,dz=o.z-c.z;if(Math.abs(dx)>60||Math.abs(dz)>60)continue;const f=dx*hx+dz*hz,l=Math.abs(-dx*hz+dz*hx),q=Math.cos(o.h-c.h);if(f<-3||f>58)continue;
    if(l<7&&!(o.free>0)&&Math.abs(q)>.6&&!o.em){o.yl=1.5;if(q>0&&!o.tb&&o.s>14&&o.e.len-o.s>20)o.ys=.6}
    if(l<c.hw+o.hw+.35){if(q<-.4){if(f>0&&f<36){on=1;lim(Math.max(1.5,(f-c.hl-o.hl-4)*.6))}}else if(f>0&&f<30&&o.v<c.v+3)ps=1}}
  if(ps&&!on&&!c.tb&&!inJ){c.pa=.8;c.pao=Math.max(c.pao||0,2.3)}
  if(!foot&&mode!='yaris'&&clock>emT&&msgT<=0){const dx=pl.x-c.x,dz=pl.z-c.z,f=dx*hx+dz*hz;if(f>4&&f<40&&Math.abs(-dx*hz+dz*hx)<4&&Math.cos(pl.h-c.h)>.7&&!dY(pl,c)){emT=clock+45;say('Arxada təcili yardım var','Sağa çəkil, yol ver',2)}}};
/* trafikdəki təcili yardım: öz modeli, işıq paneli və sirenası ilə. Model hələ gəlməyibsə köhnə qayda ilə furqonun üstünə yazı qoyulur (false = furqon da çəkilsin) */
const ambPose=(c,pt,near,dt)=>{if(!near||!GM.tyard&&!XG.x_van){if(c.kit)c.kit.gr.visible=false;return false}const G=!!GM.tyard;if(c.kit&&!!c.kit.px!==G){scene.remove(c.kit.gr);c.kit=null}
  if(!c.kit){if(G){c.kit=mkTyd();c.hw=SPEC.tyard.hw;c.hl=SPEC.tyard.hl;c.hw0=1}else{const k=c.kit={gr:new T.Group,body:new T.Group};k.gr.add(k.body);tydKit(k,tydQ(XG.x_van));scene.add(k.gr)}sirenOn(c.kit)}
  const g=c.kit.gr;g.visible=true;if(G)poseCar(c.kit,c.x,c.z,c.h,c.v,c.free>0?0:clamp((c.yr||0)*-.3,-.45,.45),dt||0);else{g.position.set(c.x,c.y,c.z);g.rotation.set(pt,c.h,0,'YXZ')}sirenF(c.kit,c.em&&!(c.free>0),clock+c.vm);return G};
/* növbədə olan yol polisi: adi trafik maşını kimi gedir, sirenası sönülüdür */
const polV=()=>GM.polis?2:XG.x_ail?1:0,polRdy=()=>!!(GM.polis||XG.x_ail||GM.sedan),polPose=(c,dt)=>{if(!polRdy())return false;if(!c.pc||(c.pc.px|0)!==polV()){if(c.pc)scene.remove(c.pc.gr);c.pc=mkCar('polis',0xf4f5f7);sirenOn(c.pc)}c.pn=1;c.pc.gr.visible=true;sirenF(c.pc,false,0);poseCar(c.pc,c.x,c.z,c.h,c.v,c.free>0?0:clamp((c.yr||0)*-.3,-.45,.45),dt||0);return true},polHide=()=>{for(const c of POLC)if(c.pc)c.pc.gr.visible=false};
const ambHide=()=>{polHide();for(const c of AMBC)if(c.kit)c.kit.gr.visible=false};
/* trafikdə yalnız real modeli hazır olan maşın çıxır */const gkOK=k=>!k||(k=='polis'?!!GM.polis||!mWait(k)&&polRdy():k=='tyard'?!!GM.tyard||!mWait(k)&&!!XG.x_van:!!(XI[k]||GIM[k]||NI[k]));
let BKF=.35;/* trafikin çəkilişi məntiqdən ayrıdır: foto rejimi və təkrar baxış yalnız bunları çağırır */const trCnt=TT.map(()=>0);let trNb=0;const trBeg=()=>{visUp();for(const c of POLC)c.pn=0;trCnt.fill(0);trNb=0;for(const k in GIM)GIM[k].k=0;for(const k in XI)XI[k].k=0;for(const k in NI)NI[k].k=0};
const trOne=(c,dt)=>{if(!c.on)return;
    c.y=surfY(c.x,c.z,c.y||0);const pt_=-Math.atan(slopeOf(c.h));if((c.blk&&!c.park&&c.free<=0&&(c.e.len-c.s<70||c.s<20)||c.haz>0)&&(clock*2.6%1)<.55){const f_=Math.sin(c.h),g_=Math.cos(c.h);for(const sx of c.haz>0?[c.hw-.04,-(c.hw-.04)]:[-c.blk*(c.hw-.04)])for(const fz_ of[c.hl-.06,-c.hl+.06]){dm.position.set(c.x+sx*g_+fz_*f_,c.y+(c.big?1.0:.72)-pt_*Math.sign(fz_)*c.hl,c.z-sx*f_+fz_*g_);dm.rotation.set(0,c.h,0);dm.scale.set(1,1,1);dm.updateMatrix();blkM.setMatrixAt(trNb++,dm.matrix)}}
    if(c.bay&&!c.bay.det)return;if(!inView(c.x,c.y+1,c.z,c.hl+1)){if(c.kit)c.kit.gr.visible=false;return}if(c.nm){/* motosikl döngədə əyilir, zərbədən yıxılır */c.ln_=lerp(c.ln_,c.fl?c.fl*1.3:c.free>0?0:-clamp(Math.atan(c.v*(c.yr||0)/9.8)*.8,-.5,.5),1-Math.exp(-5*dt))}
    dm.position.set(c.x,c.y+(c.fl?.22*Math.abs(Math.sin(c.ln_)):0),c.z);dm.rotation.set(pt_,c.h,c.nm?c.ln_:0,'YXZ');dm.scale.set(1,1,1);dm.updateMatrix();const gv=NI[c.nm&&QZ&&QZ.of(c)&&NI[c.gk+'_b']&&NI[c.gk+'_b'].k<8?c.gk+'_b':c.gk],gn=c.gk&&GIM[c.gk],gx=c.gk&&XI[c.gk],near=Math.abs(c.x-cam.position.x)<(TOUCH?120:200)&&Math.abs(c.z-cam.position.z)<(TOUCH?120:200);if(c.amb&&ambPose(c,pt_,near,dt));else if(c.pol&&near&&polPose(c,dt));else if(gv&&near){wPut(gv.sp,gv.k,c,gv.wr);gv.m.setMatrixAt(gv.k,dm.matrix);gv.m.setColorAt(gv.k++,c.col)}else if(gx&&near){const id=gx.k++;wPut(gx.sp,id,c,gx.wr);for(const q of gx.ms)q.setMatrixAt(id,dm.matrix);if(gx.paint)gx.paint.setColorAt(id,c.col);if(!c.hw0){c.hw0=1;c.hw=SPEC[c.gk].hw;c.hl=SPEC[c.gk].hl}}else if(gn&&near){const a=gn.geometry.attributes.aSp;if(a)wPut(a,gn.k,c,gn.wr);gn.setMatrixAt(gn.k++,dm.matrix)}else{const t=TT[c.t],id=trCnt[c.t]++;for(const m of t.ms)m.setMatrixAt(id,dm.matrix);t.ms[0].setColorAt(id,c.col)}};
const trEnd=()=>{for(const c of POLC)if(!c.pn&&c.pc)c.pc.gr.visible=false;
  for(const u of UNP)if(u.haz>0&&u.c&&(u===pat?u.on:u.act)&&(clock*2.6%1)<.55&&trNb<NT*4-4){const f_=Math.sin(u.h),g_=Math.cos(u.h);for(const sx of[.9,-.9])for(const fz_ of[u.hl-.06,-u.hl+.06]){dm.position.set(u.x+sx*g_+fz_*f_,yOf(u)+.72,u.z-sx*f_+fz_*g_);dm.rotation.set(0,u.h,0);dm.scale.set(1,1,1);dm.updateMatrix();blkM.setMatrixAt(trNb++,dm.matrix)}}
  instN(blkM,trNb);{let na=0;const ao=(x,z,h,hw,hl,y=0)=>{if(y)surfY(x,z,y);dm.position.set(x,y+.04,z);dm.rotation.set(y?-Math.atan(slopeOf(h)):0,h,0,'YXZ');dm.scale.set(hw*2+.7,1,hl*2+1.1);dm.updateMatrix();aoM.setMatrixAt(na++,dm.matrix)};for(const c of tr)if(c.on&&Math.abs(c.x-pl.x)<160&&Math.abs(c.z-pl.z)<160)ao(c.x,c.z,c.h,c.hw,c.hl,c.y);if(state=='play'||FT&&FT.on){ao(pl.x,pl.z,pl.h,pl.hw||.9,pl.hl||2.3,pl.y);for(const q of parked)ao(q.x,q.z,q.h,q.hw,q.hl,q.y)}if(typeof CU!='undefined')for(const u of CU)if((u.act||u.lv)&&u.c)ao(u.x,u.z,u.h,.95,2.4,yOf(u));instN(aoM,na);dm.scale.set(1,1,1)}TT.forEach((t,i)=>{for(const m of t.ms)instN(m,trCnt[i])});for(const k in NI)instN(NI[k].m,NI[k].k);for(const k in GIM)instN(GIM[k],GIM[k].k);for(const k in XI)for(const q of XI[k].ms)instN(q,XI[k].k)};
const traffic=dt=>{trBeg();if(AZP)AZP.step(pl,cam,mode=='yaris',clock);if(mode!='yaris')trSep();if(mode=='yaris'){TT.forEach(t=>t.ms.forEach(m=>m.count=0));for(const k in GIM)GIM[k].count=0;for(const k in XI)for(const q of XI[k].ms)q.count=0;for(const k in NI)NI[k].m.count=0;ambHide();blkM.count=0;aoM.count=0;return}
  const dn=trDens(),aN=Math.round(NM*dn),pkR=clamp((dn-.75)/.25,0,1);pkNote(dn);for(let i=0;i<NT;i++){const c=tr[i];if(i<NM&&i>=aN){/* bu saatda artıq maşın: gözdən uzaqda/arxada yox olur, yenisi çıxmır */if(c.on&&c.free<=0){const dx=c.x-pl.x,dz=c.z-pl.z,dd=hyp(dx,dz);if(dd>250||dd>80&&dx*Math.sin(pl.h)+dz*Math.cos(pl.h)<0)c.on=false}c.age=1;if(!c.on){if(c.kit)c.kit.gr.visible=false;continue}}if(c.park&&AZP){if(!c.on)continue}else if(!c.on||hyp(c.x-pl.x,c.z-pl.z)>(c.park?330:430)){if(!gkOK(c.amb?'tyard':c.gk)){const a=c.gv&&c.gv.filter(k=>XI[k]);if(a&&a.length){c.gk=a[Math.random()*a.length|0];c.hw0=0}else{c.on=false;c.age=1;continue}}else if(c.gv&&c.age&&c.gv.every(k=>XI[k])){c.gk=c.gv[Math.random()*c.gv.length|0];c.hw0=0}spawn(c,c.age?(c.park?150:190-50*pkR):30,c.park?320:400-90*pkR);c.age=1;c.haz=0;if(!c.on){if(c.kit)c.kit.gr.visible=false;continue}}if(c.haz>0)c.haz-=dt;
    if(c.free>0){c.tb=null;freeBody(c,dt);if(c.nm){if(!c.fl&&!(QZ&&QZ.of(c))&&(hyp(c.vx,c.vz)>4.5||!c.fz&&hyp(c.vx-Math.sin(c.h)*c.v,c.vz-Math.cos(c.h)*c.v)>4)){c.fl=Math.random()<.5?1:-1;moThrow(c)}c.fz=1;if(QZ&&QZ.of(c))c.free=Math.max(c.free,.05+dt)}if(hyp(c.vx,c.vz)<.7&&Math.abs(c.w)<.15){c.free-=dt;if(c.park)c.free=Math.max(c.free,.01);else if(c.free<=0){c.v=0;const o=along(c.e,c.d>0?c.s:c.e.len-c.s,tq);let bs=c.s,bd=1e9;for(let q=-40;q<=40;q+=4){const z=clamp(c.s+q,0,c.e.len),p=along(c.e,c.d>0?z:c.e.len-z,tq),d=hyp(p.x-c.x,p.z-c.z);if(d<bd){bd=d;bs=z}}c.s=bs}}}
    else if(!c.park){if(c.fl)c.fl=0;c.fz=0;let want=c.vm*(c.em?1.5:c.tk?.85:c.nm?1.1:1);if(c.ys>0){c.ys-=dt;want=Math.min(want,4.5)}if(c.yc>0){c.yc-=dt;want=0}const gq=gsQ(c.e,c.d,c.s),gz_=gq&&(gq.tun?Math.abs(c.s-gq.s0)<gq.g.D:(gq.in?c.e.len-c.s:c.s)<gq.g.D+16);c.dk=gz_&&!gq.tun&&c.ln<gq.g.n-1?1:0;const hx=Math.sin(c.h),hz=Math.cos(c.h),ln=c.hl*2;
      const inJ=c.e.len-c.s<(tlKey.get(c.e.id+'|'+c.d)||{rem:9}).rem-c.hl||c.s<10,chk=(x,z,l,w)=>{const dx=x-c.x,dz=z-c.z,f=dx*hx+dz*hz,s=Math.abs(-dx*hz+dz*hx);if(f>0&&s<(c.em&&w?c.hw+w+.3:2.2)){const g=f-(ln+l)/2;if(g<28)want=Math.min(want,Math.max(0,(g-4)*.85))}};
      if(c.em)emStep(c,hx,hz,inJ,v=>{want=Math.min(want,v)});if(!dY(pl,c))chk(pl.x,pl.z,pl.hl*2,pl.hw);for(const q of parked)if(!dY(q,c)&&Math.abs(q.x-c.x)<30&&Math.abs(q.z-c.z)<30)chk(q.x,q.z,q.hl*2);if(QZ)for(const r of QZ.L)if(r.o!==c&&Math.abs(r.cx-c.x)<30&&Math.abs(r.cz-c.z)<30&&Math.abs(r.g-(c.y||0))<2)chk(r.cx,r.cz,1.6);for(const q of CUA)if(!dY(q,c)&&Math.abs(q.x-c.x)<30&&Math.abs(q.z-c.z)<30)chk(q.x,q.z,q.hl*2,q.hw);for(const o of tr)if(o!==c&&o.on&&!dY(o,c)&&Math.abs(o.x-c.x)<30&&Math.abs(o.z-c.z)<30&&(o.free>0||o.park||Math.cos(o.h-c.h)>-.2)&&!(inJ&&o.v<1&&Math.cos(o.h-c.h)<.6&&!o.park&&!(o.free>0))){if(o.park&&o.bay){/* cibdəki maşın bordürdən kənardadır: məsafə yolun oxuna görə hesablanır (maşının burnuna görə hesablayanda əyri küçədə hamı qarşı zolağa çıxırdı); öz yarısından kənara çıxmır */if(o.e===c.e&&o.d===c.d){const f=o.s-c.s,g=c.hw+o.hw+.2-(o.off-c.off);if(g>0&&f>-6&&f<24){c.pa=.6;c.pao=Math.max(c.pao||0,Math.min(g,Math.max(0,c.off-c.hw-.15)))}}continue}if(o.park){const dx=o.x-c.x,dz=o.z-c.z,f=dx*hx+dz*hz;const lt=-dx*hz+dz*hx,nd_=c.hw+o.hw+.7;if(f>-o.hl&&f<26&&lt>-.3&&lt<nd_&&c.e.half>3){c.pa=1.2;c.pao=Math.max(c.pao||0,Math.min(5,nd_-lt+(c.off-c.co)));if(f>0&&f<9&&Math.abs(lt)<nd_-.3)chk(o.x,o.z,o.hl*2);continue}}chk(o.x,o.z,o.hl*2,o.hw)}
      const tw=c.tb&&!c.nm;for(const o of tw?peds.concat(MOTC):peds)if(o!==c&&(o.nm?o.on&&!(o.free>0)&&!o.tb&&o.e!==c.e&&!dY(o,c):o.sc&&o.on&&!o.hit)&&Math.abs(o.x-c.x)<12&&Math.abs(o.z-c.z)<12&&Math.abs(c.y||0)<2){if(c.tb){/* dönəndə əyrinin üstündəki (və ora çatan) skuterə görə */const t=c.tb,sv=o.wait>0?0:o.v,ox=o.x+Math.sin(o.h)*sv*.7,oz=o.z+Math.cos(o.h)*sv*.7;for(let i=0;i<=20;i++){const g=t.cum[i]-t.u-c.hl;if(g<-.3||g>8)continue;const q=t.pts[i];if(Math.min(hyp(q.x-o.x,q.z-o.z),hyp(q.x-ox,q.z-oz))<c.hw+(o.nm?1:.75)){want=Math.min(want,Math.max(0,(g-1.4)*1.2));break}}continue}const dx=o.x-c.x,dz=o.z-c.z,f=dx*hx+dz*hz-c.hl;if(f>-.3&&f<5&&Math.abs(-dx*hz+dz*hx)<c.hw+.5)want=Math.min(want,Math.max(0,(f-1.2)*1.2))}
      /* motosikl qarşısında dönən maşını gözləyir */if(c.nm&&!c.tb)for(const o of tr){const t=o.tb;if(!t||!o.on||o.v<.5||o.free>0||dY(o,c)||Math.abs(o.x-c.x)>16||Math.abs(o.z-c.z)>16)continue;for(let i=0;i<=20;i++){if(t.cum[i]<t.u-o.hl||t.cum[i]>t.u+o.hl+7)continue;const dx=t.pts[i].x-c.x,dz=t.pts[i].z-c.z,f=dx*hx+dz*hz-c.hl;if(f>-.5&&f<8&&Math.abs(-dx*hz+dz*hx)<o.hw+c.hw+.2)want=Math.min(want,Math.max(0,(f-2.2)*.9))}}
      if(c.v<.5&&!c.red)c.wait+=dt;else if(c.v>2||c.red)c.wait=0;if(c.wait>5){want=Math.min(c.vm,6);if(c.wait>7)c.wait=0}c.red=0;
      if(!c.dk&&(c.e.len-c.s<28&&!(!c.blk&&RMN.has(c.d>0?c.e.b:c.e.a))||c.s<16&&!(!c.blk&&RMN.has(c.d>0?c.e.a:c.e.b))))want=Math.min(want,c.blk?5.5:8);if(!c.dk){const L_=tlKey.get(c.e.id+'|'+c.d);if(L_){const rem=c.e.len-c.s-L_.rem-c.hl;if(rem>-1.5&&rem<45){const st=tlS(L_.t,clock);if(c.em){/* sirena: qırmızıda yavaşlayıb keçir */if(st)want=Math.min(want,Math.max(6,rem*.7))}else if(st==2||st==1&&rem>6){want=Math.min(want,Math.max(0,(rem-.5)*1.1));c.red=1}else if(rem>0&&rem<12&&c.nxt){const ne=c.nxt[0],nd=c.nxt[1];for(const o of tr)if(o!==c&&o.on&&o.e===ne&&o.d===nd&&o.s<o.hl*2+6&&o.v<1.5){want=Math.min(want,Math.max(0,(rem-.5)*1.1));c.red=1;break}}}}}c.yw='';if(!c.dk){const y_=trYield(c);if(y_<want)want=y_;if(c.yw=='left'&&c.v<.6)c.lw=(c.lw||0)+dt}if(c.tb)want=Math.min(want,c.tb.vm);c.v+=clamp(want-c.v,-16*dt,(c.tk?1.6:c.nm||c.em?3.6:2.6)*dt);if(c.tb){const t=c.tb;t.u+=c.v*dt;if(!t.sw)c.s=t.u>=t.len*.5?c.e.len:Math.min(c.e.len-.02,lerp(t.s0,c.e.len,t.u/(t.len*.5)))}else c.s+=c.v*dt;
      if(!c.nxt&&c.e.len-c.s<(gq&&gq.in?gq.g.D+75:50)){const k=c.d>0?c.e.b:c.e.a,op=nxtOp(c,k);c.nxt=op.length?op[Math.random()*op.length|0]:null;if(gq&&gq.in){/* körpü/altkeçid: düz gedən orta zolaqda qalır, dönən kənar zolağa keçir */if(c.dk||c.t!=4&&Math.random()<.45)c.nxt=op.find(q=>q[0]===gq.to[0])||c.nxt;}c.blk=0;if(c.nxt){const a=along(c.e,c.d>0?c.e.len-1:1,{}),gx=a.fx*c.d,gz=a.fz*c.d,ne=c.nxt[0],nd=c.nxt[1],b=along(ne,nd>0?Math.min(14,ne.len):ne.len-Math.min(14,ne.len),{}),nx=b.fx*nd,nz=b.fz*nd,an=Math.atan2(gx*nz-gz*nx,gx*nx+gz*nz);c.blk=Math.abs(an)>.45?Math.sign(an):0;/* dönəcəyi tərəfin zolağına keç: sola dönən sol (daxili), sağa dönən sağ (kənar) zolağa */const r_=roads[c.e.road];if(!r_.ring&&c.blk&&!roads[ne.road].ring&&c.e.half>3.5){const n_=nLe(c.e),lo_=TRAM(r_)?1:0,hi_=c.t==4&&BUS(r_)||c.blk>0&&!BUS(r_)?n_-1:BUS(r_)?n_-2:n_-1;c.ln=c.blk<0?lo_:hi_;c.off=laneOff(c.e,c.ln)}if(gq&&gq.in&&!gq.tun&&c.nxt[0]!==gq.to[0]){c.ln=gq.g.n-1;c.off=laneOff(c.e,c.ln)}else if(gq&&gq.in&&!gq.tun&&!c.dk&&AVN.has(k)){c.ln=Math.min(c.ln,gq.g.n-2);c.off=laneOff(c.e,c.ln)}}if(roads[c.e.road].ring){const ex=c.nxt&&!roads[c.nxt[0].road].ring;c.ln=ex?1:0;c.off=laneOff(c.e,c.ln);c.blk=ex?1:0}}
      if(c.nxt&&c.blk)c.bt=1.8;if(!c.tb&&c.e.len-c.s<34)mkTurn(c);
      const swB=c.tb&&!c.tb.sw&&c.s>=c.e.len;if(c.s>=c.e.len){const k=c.d>0?c.e.b:c.e.a,op=nxtOp(c,k),q=c.nxt&&op.includes(c.nxt)?c.nxt:op.length?op[Math.random()*op.length|0]:nodeE[k].find(q=>q[0]===c.e);c.nxt=null;c.s=2;c.lw=0;const wr_=roads[c.e.road].ring;if(!op.length){c.d=-c.d;c.h+=Math.PI;c.yr=0;c.v=Math.min(c.v,1)}else{c.e=q[0];c.d=q[1]}if(wr_||roads[c.e.road].ring){/* dairəyə giriş/çıxışda yeni yol üzrə mövqeyi maşının real yerinə görə tap (geri dönmə/kəsmə olmasın) */const o_=along(c.e,c.d>0?0:c.e.len,tq),gx_=o_.fx*c.d,gz_=o_.fz*c.d;c.s=clamp((c.x-o_.x)*gx_+(c.z-o_.z)*gz_,.5,Math.max(.5,c.e.len-2))}const l0_=c.ln;c.ln=roads[c.e.road].ring?0:laneFor(c,c.e,c.ln);const g2=GSO.get(c.e.id+'|'+c.d);if(g2){/* çıxışda zolaq saxlanır: körpüdən enən içəridə, yerdəki kənarda */c.ln=c.dk?l0_:nLe(c.e)-1;c.gsl=2}c.vm=roads[c.e.road].ru?Math.max(c.vm,MR(16,22)):Math.min(c.vm,14);c.off=laneOff(c.e,c.ln)}if(swB){const t=c.tb;if(c.e!==t.ne||c.d!==t.nd)c.tb=null;else{t.sw=true;c.ln=t.nln;c.off=laneOff(c.e,c.ln);c.co=c.off;c.s=.5}}
      if(c.gsl==2)c.gsl=1;/* gq bu kadrda hələ köhnə yolundur */else if(c.gsl&&gq&&!gz_){c.gsl=0;if(!gq.in&&c.t!=4){c.ln=laneFor(c,c.e,-1);c.off=laneOff(c.e,c.ln)}}if(gz_)c.yl=c.pa=0;if(c.yl>0)c.yl-=dt;if(c.bt>0&&!c.nxt)c.bt-=dt;if(c.bt<=0&&!c.nxt)c.blk=0;if(c.pa>0)c.pa-=dt;else c.pao=0;c.co=c.co===undefined?c.off:c.co+((c.yl>0?Math.min(c.off+2.4,c.e.half-c.hw-.3):c.pa>0?Math.max(c.off-(c.pao||0),c.hw+.2-c.e.half):c.off)-c.co)*(1-Math.exp(-(c.pa>0?1.8:1.1)*dt));const off=c.co,o=along(c.e,c.d>0?c.s:c.e.len-c.s,tq),gx=o.fx*c.d,gz=o.fz*c.d;
      /* hamar dönmə: yolun qabağındakı nöqtəyə doğru "pure pursuit", yön sürəti yumşaq dəyişir */
      if(c.tb)turnStep(c,dt);else{const ea=(c.x-(o.x-gz*off))*gx+(c.z-(o.z+gx*off))*gz;if(Math.abs(ea)<6)c.s=clamp(c.s+ea*Math.min(1,2*dt),0,c.e.len+5);
       const bk=c.big?(c.hl||5.5)*BKF:0,rx=c.x-Math.sin(c.h)*bk,rz=c.z-Math.cos(c.h)*bk,look=bk?clamp(8+c.v*.8,10,20):clamp(4+c.v*.75,4.5,16),sa=c.s-bk+look;let tx,tz;if(sa<=c.e.len||!c.nxt){const q=along(c.e,c.d>0?Math.min(sa,c.e.len):c.e.len-Math.min(sa,c.e.len),pq2),qx=q.fx*c.d,qz=q.fz*c.d;tx=q.x-qz*off;tz=q.z+qx*off;if(sa>c.e.len){tx+=qx*(sa-c.e.len);tz+=qz*(sa-c.e.len)}}
       else{const ne=c.nxt[0],nd=c.nxt[1],u=Math.min(sa-c.e.len+2,ne.len),q=along(ne,nd>0?u:ne.len-u,pq2),qx=q.fx*nd,qz=q.fz*nd;tx=q.x-qz*off;tz=q.z+qx*off}
       const dx=tx-rx,dz=tz-rz,dl=hyp(dx,dz)||1,err=angd(c.h,Math.atan2(dx,dz)),wr=Math.abs(err)>2?Math.sign(err)*1.2:clamp(2*Math.max(c.v,.6)*Math.sin(err)/dl,-1.6,1.6);
       c.yr=(c.yr||0)+(wr-(c.yr||0))*(1-Math.exp(-5*dt));c.h+=c.yr*dt;c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;
       /* yanal sürüşməyə qarşı yumşaq düzəliş */const lat=(c.x-(o.x-gz*off))*gz-(c.z-(o.z+gx*off))*gx;if(Math.abs(lat)>(bk?6:4)){c.x-=gz*lat*.5*dt;c.z+=gx*lat*.5*dt}}
      c.vx=Math.sin(c.h)*c.v;c.vz=Math.cos(c.h)*c.v;c.w=0}
    // oyunçu ilə və bir-biri ilə toqquşma
    if(Math.abs(c.x-pl.x)<12&&Math.abs(c.z-pl.z)<12){pair(pl,c);if(!c.on)continue}if(c.free>0)for(const o of tr)if(o!==c&&o.on&&Math.abs(o.x-c.x)<11&&Math.abs(o.z-c.z)<11)pair(c,o);
    trOne(c,dt)}
  trEnd()};
const pair=(a,b)=>{const c=dY(a,b)?null:obb(a,b);if(!c)return;if(foot&&(a===pl||b===pl)){/* piyada maşını itələmir, sadəcə kənarda qalır */const k=a===pl?1:-1;pl.x+=c.nx*c.d*k;pl.z+=c.nz*c.d*k;return}const s=a.m+b.m,s0=hyp(pl.vx,pl.vz),P_=a===pl||b===pl,ak=a.cu||a.pol,bk=b.cu||b.pol;a.x+=c.nx*c.d*b.m/s;a.z+=c.nz*c.d*b.m/s;b.x-=c.nx*c.d*a.m/s;b.z-=c.nz*c.d*a.m/s;const v=impulse(a,b,c,.24,.35);
  if(v>.4){for(const o of[a,b]){if(o.pol)o.hv=v;if(o.cu)copHurt(o,v,P_);else if(o.free!==undefined)o.free=Math.max(o.free,o===b?1.2+v*.08:1.2)}react(v*(a===pl?clamp(b.m/a.m,.5,1.4):1),c,'car',a)}
  /* ulduz yalnız polis görəndə yanır; polis maşınını vuranda isə o özü görür */
  if(P_&&!foot&&GZ()&&!WL){if(ak||bk){if(v>5&&s0>4)addStar(1,'Polis maşınını vurdun','',ak?a:b)}else if(v>7){const w=copSees();if(w)addStar(1,'Polisin gözü qarşısında qəza','',w)}}
  if(v>3.2&&(a.e||b.e)&&!ak&&!bk)incident((a.x+b.x)/2,(a.z+b.z)/2,a,b)};

/* ---------- TRAMVAY ---------- */
const tramG=cab=>{const g=new G,b=LB(0,0,0,g),CR=0xefe6d2,RD=0xb3262c;b(0,.42,0,2.5,2.85,8.6,CR);b(0,.42,0,2.52,.85,8.62,RD);b(0,1.45,0,2.54,1.15,8.0,0x22303a);b(0,3.27,0,2.2,.22,8.2,0xd9dcdf);for(const z of[-2.9,2.9])b(0,0,z,2.1,.45,1.8,0x17181a);
  for(const z of[-1.2,1.8])for(const sd of[-1,1])b(sd*1.265,.6,z,.02,2.3,1.2,0x1c2329);
  if(cab){b(0,.42,4.32,2.3,2.7,.3,CR,{w2:2.0});b(0,1.3,4.47,2.0,1.45,.04,0x1b252c);b(0,.55,4.48,2.1,.55,.04,RD);for(const sd of[-1,1])b(sd*.8,.75,4.5,.3,.14,.03,0xfff4dc);b(0,2.95,4.48,1.3,.3,.03,0x111111);b(0,3.0,4.5,1.0,.18,.02,0xffb81a)}
  else{b(0,3.49,0,.12,.55,.12,0x2a2c30);b(0,4.02,0,1.4,.06,.12,0x2a2c30);b(0,3.6,0,.9,.08,.9,0x3a3d42)}return g.geo()};
const tramMat=new T.MeshStandardMaterial({vertexColors:true,metalness:.25,roughness:.35,envMapIntensity:.9}),NTR=4;
const tramE=new T.InstancedMesh(tramG(1),tramMat,NTR*2),tramMd=new T.InstancedMesh(tramG(0),tramMat,NTR);for(const m of[tramE,tramMd]){m.castShadow=true;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m)}
const trams=[...Array(NTR)].map((_,i)=>({d:i%2?-1:1,s:200+i*TRAMR.len/NTR,v:0,wait:0,sec:[0,1,2].map(()=>({x:0,z:0,h:0,hl:4.3,hw:1.27,m:30,vx:0,vz:0,w:0}))}));const tq2={};
const tramStep=dt=>{const on=mode!='yaris';tramE.visible=tramMd.visible=on;if(!on)return;let ie=0,im=0;const L_=TRAMR.len;
  for(const t of trams){let want=t.wait>0?0:11;if(t.wait>0)t.wait-=dt;
    const fq=roadAt(TRAMR,t.d>0?t.s:L_-t.s,tq2),fx=fq.fx*t.d,fz=fq.fz*t.d;for(const o of[pl,...tr.filter(c=>c.on&&Math.abs(c.x-fq.x)<40&&Math.abs(c.z-fq.z)<40)]){const dx=o.x-fq.x,dz=o.z-fq.z,f=dx*fx+dz*fz,lat=(-dx*fz+dz*fx)-2;if(f>-2&&f<30&&Math.abs(lat)<2.4)want=Math.min(want,Math.max(0,(f-7)*.6))}
    const s0=t.s;t.v+=clamp(want-t.v,-3*dt,1.2*dt);t.s+=t.v*dt;if(Math.floor(s0/520)!==Math.floor(t.s/520)&&t.s>100)t.wait=7;if(t.s>L_-15){t.d=-t.d;t.s=15;t.wait=10}
    t.sec.forEach((c,k)=>{const sk=t.s-k*9.05,ph=c.x,pz=c.z,a=roadAt(TRAMR,t.d>0?sk+4:L_-sk-4,tq2),ax=a.x-a.fz*t.d*2,az=a.z+a.fx*t.d*2,b=roadAt(TRAMR,t.d>0?sk-4:L_-sk+4,tq2),bx=b.x-b.fz*t.d*2,bz=b.z+b.fx*t.d*2;
      c.x=(ax+bx)/2;c.z=(az+bz)/2;c.h=Math.atan2(ax-bx,az-bz);c.vx=(c.x-ph)/Math.max(dt,1e-3);c.vz=(c.z-pz)/Math.max(dt,1e-3);if(hyp(c.vx,c.vz)>30){c.vx=c.vz=0}c.w=0;
      if(Math.abs(c.x-pl.x)<11&&Math.abs(c.z-pl.z)<11&&state=='play'){const vx=c.vx,vz=c.vz;pair(pl,c);c.vx=vx;c.vz=vz}
      dm.position.set(c.x,0,c.z);dm.rotation.set(0,c.h+(k==2?Math.PI:0),0);dm.scale.set(1,1,1);dm.updateMatrix();if(k==1)tramMd.setMatrixAt(im++,dm.matrix);else tramE.setMatrixAt(ie++,dm.matrix)})}
  tramE.count=ie;tramMd.count=im;tramE.instanceMatrix.needsUpdate=tramMd.instanceMatrix.needsUpdate=true};

/* ---------- TƏYYARƏLƏR: eniş, qalxma, şəhər üzərindən uçuş ---------- */
const planeG=col=>{const g=new G,p=LB(0,0,0,g);p(0,-1.9,0,3.8,3.8,34,0xf4f5f7,{w2:3.0,d2:30});p(0,-1.3,17.2,2.6,2.4,1.6,0xf4f5f7,{w2:1.2,d2:.8});p(0,.2,15.5,2.4,.5,1.4,0x24313a);p(0,-1.0,-2,34,.45,6,0xe9ecef,{w2:12,d2:3});for(const s of[-1,1])p(s*6,-2.8,0,2,2.2,4.2,0xc9ccd0);
  p(0,1.9,-15,.45,7,5,col,{d2:2.5});p(0,-1.6,-15.5,12,.35,3.4,0xe9ecef,{w2:4,d2:2});p(0,-1.3,0,3.85,.6,30,col);p(-17,-1.0,-2,.5,.5,.5,0xff2020);p(17,-1.0,-2,.5,.5,.5,0x20ff40);return g.geo()};
const plM=new T.MeshStandardMaterial({vertexColors:true,metalness:.3,roughness:.35,fog:false});
const RWA=P(.4795,1.02),RWB=P(.4885,1.068),RWL=hyp(RWB.x-RWA.x,RWB.z-RWA.z),RWu={x:(RWB.x-RWA.x)/RWL,z:(RWB.z-RWA.z)/RWL};
const flights=[['land',0x1e4f9c,0],['land',0xc0392b,60],['dep',0x1e4f9c,25],['over',0x2b8a3e,10],['over',0xc0392b,70]].map(([k,c,dl])=>{const m=new T.Mesh(planeG(c),plM);m.visible=false;scene.add(m);return{k,m,t:-dl,s:0,v:0}});
const flyInit=f=>{if(f.k=='land'){f.s=-9000;f.v=72}else if(f.k=='dep'){f.s=150;f.v=0}else{const a=MR(0,6.283),c=PL('flame');f.o={x:c.x+MR(-1500,1500)-Math.sin(a)*7000,z:c.z+MR(-1500,1500)-Math.cos(a)*7000};f.d={x:Math.sin(a),z:Math.cos(a)};f.s=0;f.v=95;f.y=MR(520,760)}};
const flyPlanes=dt=>{for(const f of flights){if(f.t<0){f.t+=dt;f.m.visible=false;if(f.t>=0)flyInit(f);continue}f.t+=dt;let x,y,z,h,pt=0;
  if(f.k=='land'){if(f.s>130)f.v=Math.max(9,f.v-7*dt);f.s+=f.v*dt;x=RWA.x+RWu.x*f.s;z=RWA.z+RWu.z*f.s;y=f.s<130?(130-f.s)*.0524+.5:3.0;pt=f.s<130?-.05:0;if(f.s>130&&f.s<150)y=3+(150-f.s)*.0;y=f.s<130?y:3.0;h=Math.atan2(RWu.x,RWu.z);if(f.s>1100){f.t=-MR(25,50)}}
  else if(f.k=='dep'){f.v=Math.min(85,f.v+(f.s<1500?9:4)*dt);f.s+=f.v*dt;const lo=f.s<900?0:(f.s-900)*.12;x=RWA.x+RWu.x*f.s;z=RWA.z+RWu.z*f.s;y=3+Math.min(900,lo);pt=f.s>900&&y<900?.2:0;h=Math.atan2(RWu.x,RWu.z);if(f.s>11000){f.t=-MR(30,60)}}
  else{f.s+=f.v*dt;x=f.o.x+f.d.x*f.s;z=f.o.z+f.d.z*f.s;y=f.y;h=Math.atan2(f.d.x,f.d.z);if(f.s>14000){f.t=-MR(20,60)}}
  f.m.visible=hyp(x-cam.position.x,z-cam.position.z)<9000;f.m.position.set(x,y+1.9,z);f.m.rotation.set(-pt,h,0,'YXZ')}};

/* ---------- PİYADALAR, SKUTERLƏR VƏ POLİS ---------- */
const manG=(sh,pa,hr,sk,sc)=>{const g=new G,y=sc?.2:0;g.box(-.12,y,0,.17,.85,.2,pa);g.box(.12,y,sc?.12:0,.17,.85,.2,pa);g.box(0,y+.83,0,.44,.62,.25,sh,{w2:.5});
  if(sc){for(const s of[-1,1])g.box(s*.27,y+1.08,.22,.11,.11,.46,sh);g.box(0,.06,.05,.17,.07,1.0,0x1d1f23);g.box(0,.1,.52,.05,1.08,.05,0x55595f);g.box(0,1.16,.52,.56,.04,.04,0x2a2c30);for(const z of[-.42,.5])g.box(0,0,z,.06,.17,.17,0x111111);g.box(0,.98,.56,.1,.06,.03,0xfff4dc)}
  else{g.box(.3,.85,0,.11,.62,.13,sh);g.box(-.3,.85,0,.11,.62,.13,sh)}
  g.cyl(0,y+1.44,0,.06,.1,sk,{n:8});g.blob(0,y+1.64,0,.135,sk,1);g.blob(0,y+1.7,-.02,.14,hr,1);if(sc)g.blob(0,y+1.72,0,.165,0x1a6fd0,1);return g.geo()};
const hum=(sh,pa,hr,sk,ty)=>{const parts=[],P_=(sw,py,f)=>{const g=new G;f(g);parts.push([g,sw,py])},lg=ty==1?0x3b3238:pa,sl=ty==2?sh:sk;
  for(const s of[-1,1])P_(s,.92,g=>{g.box(s*.095,.08,0,.14,.86,.16,lg,{w2:.17,d2:.19});g.box(s*.095,0,.04,.12,.09,.27,ty==1?0x6b2a2a:0x1d1d1f)});
  P_(0,0,g=>{g.box(0,.84,0,.35,.18,.21,pa);if(ty==1)g.box(0,.5,0,.44,.42,.32,pa,{w2:.35,d2:.23});g.box(0,.98,0,.33,.46,.2,sh,{w2:.41,d2:.23});g.box(0,1.42,0,.43,.07,.22,sh,{w2:.34,d2:.18});g.cyl(0,1.47,0,.05,.09,sk,{n:8});
    g.blob(0,1.64,.01,.105,sk,1,1.18);g.box(0,1.6,.1,.03,.05,.03,sk);g.blob(0,1.7,-.018,.113,hr,1,.95);if(ty==1)g.box(0,1.38,-.07,.22,.3,.07,hr,{w2:.2});if(ty==2)g.box(0,.98,.118,.05,.46,.01,0xdedad2)});
  for(const s of[-1,1])P_(-s*.8,1.42,g=>{g.box(s*.235,1.1,0,.1,.34,.11,sh,{w2:.11});g.box(s*.235,.84,0,.085,.28,.09,sl);g.blob(s*.235,.8,0,.05,sk,0)});
  const o={p:[],n:[],c:[],u:[],sw:[],py:[]};for(const [g,sw,py] of parts){o.p.push(...g.p);o.n.push(...g.n);o.c.push(...g.c);o.u.push(...g.u);for(let i=0;i<g.p.length/3;i++){o.sw.push(sw);o.py.push(py)}}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(o.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));q.setAttribute('color',new T.Float32BufferAttribute(o.c,3));q.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));q.setAttribute('aSw',new T.Float32BufferAttribute(o.sw,1));q.setAttribute('aPy',new T.Float32BufferAttribute(o.py,1));return q};
const PVAR=[[0x2f5d8a,0x2a2d33,0x1a1410,0xd9a57c,0],[0xb8423a,0x3b3f46,0x2a1c16,0xc68e64,1],[0x3a3d44,0x23262c,0x3a2a1e,0xe0b08a,2],[0x6d8f5c,0x5a4a3a,0x161210,0xb98058,0],[0xe6d9c4,0x2e4a6e,0x5a3a22,0xd9a57c,1],[0x7a4a8c,0x24262a,0x2a1d15,0xc68e64,2],[0xf2b632,0x2b3440,0x221a14,0xc68e64,9],[0x1f9d8f,0x2a2d33,0x15100d,0xe0b08a,9]];
const pedMat=new T.MeshLambertMaterial({vertexColors:true});pedMat.onBeforeCompile=s=>{s.vertexShader='attribute float aSw;attribute float aPy;attribute float aPh;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nif(aSw!=0.){float a=aSw*sin(aPh)*.5;float cy=cos(a),sy=sin(a);vec3 q=transformed;q.y-=aPy;transformed=vec3(q.x,q.y*cy-q.z*sy+aPy,q.y*sy+q.z*cy);}')};pedMat.customProgramCacheKey=()=>'ped';
const NP=56,/* yarmarka adamları (yarmarka.js): yalnız yarmarkanın yanında görünür */NFR=LOWM?14:CTO?26:42,NSC=10,pedM=PVAR.map(v=>{let g;if(v[4]==9){g=manG(...v.slice(0,4),1);const n=g.attributes.position.count;g.setAttribute('aSw',new T.Float32BufferAttribute(new Float32Array(n),1));g.setAttribute('aPy',new T.Float32BufferAttribute(new Float32Array(n),1))}else g=hum(...v);
  const ph=new T.InstancedBufferAttribute(new Float32Array(NP),1);ph.setUsage(T.DynamicDrawUsage);g.setAttribute('aPh',ph);const m=new T.InstancedMesh(g,pedMat,NP);m.frustumCulled=false;m.count=0;m.castShadow=true;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return m});

/* real insanlar: Microsoft Rocketbox (MIT), 16 nəfər. Fayl: iki LOD-un skin məlumatı + hər kadrın sümük matrisləri.
   Yükləyəndə CPU-da kadrlara açılır (VAT); yaxındakılar HUM[k] ilə, uzaqdakılar hamısı bir draw call ilə (HF) çəkilir. */
const HN=16,HNEAR=26,HUM=[],HUMI=NP+NFR+2,HFR=[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,36,38],HFI=14;let humOK=false,HF=null;
const humMat=(vat,F,map,dep,far)=>{const m=dep?new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}):new T.MeshLambertMaterial({map,alphaTest:.45});m.onBeforeCompile=s=>{s.uniforms.uVat={value:vat};if(!dep){s.uniforms.uLf=m.userData.lf||HLF0;s.fragmentShader='uniform float uLf;\n'+s.fragmentShader.replace('#include <output_fragment>','outgoingLight+=diffuseColor.rgb*uLf;\n#include <output_fragment>')}s.vertexShader='uniform highp sampler2D uVat;\nattribute vec3 aAn;\nvec3 vatF(int r){return texelFetch(uVat,ivec2(gl_VertexID,r),0).xyz;}\n'+(far?'uniform highp sampler2D uFuv;\nattribute float aCh;\n':'')+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(mix(vatF(int(aAn.x)+'+F+'),vatF(int(aAn.y)+'+F+'),aAn.z));').replace('#include <begin_vertex>','vec3 transformed=mix(vatF(int(aAn.x)),vatF(int(aAn.y)),aAn.z);');if(far){s.uniforms.uFuv={value:far};s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','vUv=texelFetch(uFuv,ivec2(gl_VertexID,int(aCh)),0).xy;')}};m.customProgramCacheKey=()=>'hum2'+F+(dep?'d':'')+(far?'f':'');return m};
const humInst=(H,cnt)=>{const g=new T.BufferGeometry;for(const k of['position','normal','uv'])g.setAttribute(k,H.geo.attributes[k]);g.setIndex(H.geo.index);g.boundingSphere=H.geo.boundingSphere;const an=new T.InstancedBufferAttribute(new Float32Array(cnt*3),3);an.setUsage(T.DynamicDrawUsage);g.setAttribute('aAn',an);
  const m=new T.InstancedMesh(g,H.mat,cnt);if(H.dm)m.customDepthMaterial=H.dm;m.frustumCulled=false;m.castShadow=!!H.dm;m.receiveShadow=true;m.count=0;m.visible=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return{m,an}};
const humTex=(d,w,h)=>{const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.HalfFloatType);t.needsUpdate=true;return t};
const humMk=function*(buf,map,rgOn){const dv=new DataView(buf),hl=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),F=H.F,nb=H.nb;let o=4+hl;const bn=new Int16Array(buf,o,F*nb*12);o+=F*nb*24;const hf=T.DataUtils.toHalfFloat;
  const L=H.lod.map(([n,ni])=>{const pq=new Uint16Array(buf,o,n*3);o+=n*6;const uq=new Uint16Array(buf,o,n*2);o+=n*4;const ix=new Uint16Array(buf.slice(o,o+ni*2));o+=ni*2;const nq=new Int8Array(buf,o,n*3);o+=n*3;const bi=new Uint8Array(buf,o,n*4);o+=n*4;const bw=new Uint8Array(buf,o,n*4);o+=n*4;o=(o+3)&~3;
    const P=new Float32Array(n*3),uv=new Float32Array(n*2);for(let i=0;i<n;i++)for(let j=0;j<3;j++)P[i*3+j]=H.mn[j]+pq[i*3+j]/65535*(H.mx[j]-H.mn[j]);for(let i=0;i<n*2;i++)uv[i]=uq[i]/65535;
    /* f kadrında i təpəsi: q[0..2] mövqe, q[3..5] normal */
    const sk=(f,i,q)=>{q.fill(0);const x=P[i*3],y=P[i*3+1],z=P[i*3+2],a=nq[i*3]/127,b=nq[i*3+1]/127,c=nq[i*3+2]/127;for(let k=0;k<4;k++){const w=bw[i*4+k]/255/8192;if(!w)continue;let m=(f*nb+bi[i*4+k])*12;for(let r=0;r<3;r++,m+=4){q[r]+=w*(bn[m]*x+bn[m+1]*y+bn[m+2]*z+bn[m+3]);q[r+3]+=w*(bn[m]*a+bn[m+1]*b+bn[m+2]*c)}}return q};return{n,ni,ix,uv,sk,bi,bw}});
  const {n,ix,uv,sk}=L[0],d=new Uint16Array(n*2*F*4),p=new Float32Array(n*3),nr=new Float32Array(n*3),q=new Float32Array(6),id=H.meta.parado[0];
  for(let f=0;f<F;f++){yield;for(let i=0;i<n;i++){sk(f,i,q);const a=(f*n+i)*4,b=((f+F)*n+i)*4;for(let j=0;j<3;j++){d[a+j]=hf(q[j]);d[b+j]=hf(q[j+3]);if(f==id){p[i*3+j]=q[j];nr[i*3+j]=q[j+3]}}}}/* skuter sürücüsü yıxılanda işlənən poza (qeza.js) */let rg=null;if(rgOn){const f0=(H.meta.skuter||H.meta.parado)[0];rg={P:new Float32Array(n*3),N:new Float32Array(n*3),bi:L[0].bi.slice(),bw:L[0].bw.slice()};for(let i=0;i<n;i++){sk(f0,i,q);for(let j=0;j<3;j++){rg.P[i*3+j]=q[j];rg.N[i*3+j]=q[j+3]}}}yield;ren.initTexture(map);yield;
  const vat=humTex(d,n,2*F);ren.initTexture(vat);yield;const geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('normal',new T.BufferAttribute(nr,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeBoundingSphere();
  const R={geo,F,meta:H.meta,far:L[1],mat:humMat(vat,F,map,0),dm:humMat(vat,F,null,1),n:0,rg};Object.assign(R,humInst(R,HUMI));R.me=()=>{const mat=humMat(vat,F,map,0);mat.userData.lf=HLF;return humInst({geo,mat,dm:R.dm},1)};return R};
/* uzaq LOD: bütün adamlar bir həndəsə, bir atlas (people/far.webp, 4x4) */
const humFar=function*(map){const W=Math.max(...HUM.map(H=>H?H.far.ni:0)),NF=HFR.length,hf=T.DataUtils.toHalfFloat,R=HN*NF,d=new Uint16Array(W*R*2*4),u=new Uint16Array(W*HN*4),q=new Float32Array(6);
  for(let k=0;k<HUM.length;k++){const H=HUM[k];if(!H)continue;const{ni,ix,uv,sk}=H.far;for(let v=0;v<ni;v++){if(v%40==0)yield;const i=ix[v],e=(k*W+v)*4;u[e]=hf((k%4+uv[i*2])/4);u[e+1]=hf(((k>>2)+uv[i*2+1])/4);for(let f=0;f<NF;f++){sk(HFR[f],i,q);const a=((k*NF+f)*W+v)*4,b=a+R*W*4;for(let j=0;j<3;j++){d[a+j]=hf(q[j]);d[b+j]=hf(q[j+3])}}}delete H.far}yield;
  const geo=new T.BufferGeometry,z=new Float32Array(W*3);geo.setAttribute('position',new T.BufferAttribute(z,3));geo.setAttribute('normal',new T.BufferAttribute(z.slice(),3));geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(W*2),2));geo.boundingSphere=new T.Sphere(new T.Vector3,2);
  const o={geo,mat:humMat(humTex(d,W,2*R),R,map,0,humTex(u,W,HN)),n:0};Object.assign(o,humInst(o,HUMI));o.ch=new T.InstancedBufferAttribute(new Float32Array(HUMI),1);o.ch.setUsage(T.DynamicDrawUsage);o.m.geometry.setAttribute('aCh',o.ch);return o};
/* kind: 0 yeriş, 1 qaçış, 2 dayanıb; cy: dövr sayı */
const humSet=(H,arr,i,kind,cy)=>{const [o,c]=kind==3?H.meta.sprint:kind==2?H.meta.parado:kind?H.meta.correr:H.meta.andar,x=((cy%1+1)%1)*c,a=Math.min(c-1,Math.floor(x));arr[i*3]=o+a;arr[i*3+1]=o+(a+1)%c;arr[i*3+2]=x-a};
const humRow=([o,c],cy)=>o+Math.round((cy%1+1)%1*c)%c;
const humIdle=s=>performance.now()/2730+s*.37;
let humPend=ren.capabilities.isWebGL2;if(humPend){const far=()=>texGet('people/far.webp',1);let n=0;for(let k=0;k<HN;k++)mReg('r'+k,()=>Promise.all([binGet('people/r'+k+'.json'),texGet('people/r'+k+'.webp',1)]).then(async([b,map])=>{if(map){HUM[k]=await jobG(humMk(b,map,SCH.includes(k)));if(!humW)humW=HUM[k].me()}}).catch(e=>console.warn('hum',k,e)).then(async()=>{if(++n<HN)return;try{if(HUM.some(Boolean)){const m=await far();if(m)HF=await jobG(humFar(m));humOK=true}}finally{humPend=false}}))}
let humW=null;const humCnt=(H,n)=>{H.m.count=n;H.m.visible=n>0};const humZero=()=>{for(const H of HUM)if(H)humCnt(H,0);if(HF)humCnt(HF,0);humCnt(scoM,0)};
/* piyadanı çək: yaxın/uzaq LOD, dayanma ilə yeriş arasında yumşaq keçid */
const humCd=new T.Vector3,scoC=new T.Color;
const humDraw=(p,i0,dt)=>{const dx=p.x-cam.position.x,dz=p.z-cam.position.z;if(dx*humCd.x+dz*humCd.z<-3)return;if(p.sc&&QZ&&QZ.of(p)){const j=scoM.n++;scoM.m.setMatrixAt(j,scM(p,qzM));scoM.m.setColorAt(j,scoC.setHex(SCC[p.hc%SCC.length]).convertSRGBToLinear());return}
  const k=HUM[p.hc]?p.hc:HUM.findIndex(Boolean),H=HUM[k],M=H.meta,z=p.sc?1:.95+(i0*7%10)*.009,far=HF&&hyp(dx,dz)>HNEAR,O=far?HF:H,i=O.n++;p.wk=clamp((p.wk===undefined?1:p.wk)+(p.hit||p.wait>0?-3.5:3.5)*dt,0,1);
  pdm.position.set(p.x,p.hit||p.run?p.y:0,p.z);pdm.rotation.set(p.rx,p.h,p.rz);pdm.scale.setScalar(z);pdm.updateMatrix();pdm.scale.setScalar(1);O.m.setMatrixAt(i,pdm.matrix);if(p.sc){const j=scoM.n++;scoM.m.setMatrixAt(j,pdm.matrix);scoM.m.setColorAt(j,scoC.setHex(SCC[p.hc%SCC.length]).convertSRGBToLinear())}const A=O.an.array,cy=p.run?p.ph/13*6/(M.s_correr*z):p.ph/4.2/(M.s_andar*z);
  if(p.sc){/* sürüş pozası ↔ bir ayaq yerdə */const o=far?k*HFR.length+HFR.length-2:(M.skuter||M.parado)[0],e=o+(far?1:2),w=p.wk<1;A[i*3]=w?e:o;A[i*3+1]=w||far?o:o+1;A[i*3+2]=w?p.wk:far?0:.5+.5*Math.sin(performance.now()/900+i0*2);if(far)HF.ch.array[i]=k;return}
  if(p.run)humSet(H,A,i,1,cy);else if(p.wk<=0)humSet(H,A,i,2,humIdle(i0));else if(p.wk<1){A[i*3]=humRow(M.parado,humIdle(i0));A[i*3+1]=humRow(M.andar,cy);A[i*3+2]=p.wk}else humSet(H,A,i,0,cy);
  if(far){/* uzaq atlasda hər ikinci kadr var, dayanma üçün bir kadr */const NF=HFR.length,o=k*NF,a=A[i*3],b=A[i*3+1],t=A[i*3+2];
    if(p.wk<=0&&!p.run){A[i*3]=A[i*3+1]=o+HFI;A[i*3+2]=0}else if(p.wk<1&&!p.run){A[i*3]=o+HFI;A[i*3+1]=o+(b>>1)}else{const [s,c]=p.run?M.correr:M.andar,x=(a-s+t)/2,q=Math.floor(x),h=c/2;A[i*3]=o+s/2+q%h;A[i*3+1]=o+s/2+(q+1)%h;A[i*3+2]=x-q}HF.ch.array[i]=k}};
/* elektrik skuter: bir InstancedMesh, ağ hissələr instanceColor ilə rənglənir */
const SCH=[4,2,5,10,7,8,12,1,3,6],SCC=[0x18b26b,0xf2f2ee,0x2f7de0,0xf0b429,0x2b2e33],scoM=(()=>{const P=[],N=[],C=[],I=[],M4=new T.Matrix4,V=new T.Vector3,c=new T.Color,put=(g,col,x,y,z,rx=0,ry=0,rz=0)=>{M4.compose(V.set(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1));g.applyMatrix4(M4);const b=P.length/3;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);c.setHex(col).convertSRGBToLinear();for(let i=0;i<g.attributes.position.count;i++)C.push(c.r,c.g,c.b);for(const i of g.index.array)I.push(b+i)};
  const cy=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n),bx=(x,y,z)=>new T.BoxGeometry(x,y,z),K=0x26282c,GR=0x3a3d42,W=0xffffff,H=Math.PI/2;
  /* boru: iki nöqtə arasında (x=0 müstəvisi) */const tube=(y0,z0,y1,z1,r,col,x=0,n=8)=>put(cy(r,r,Math.hypot(y1-y0,z1-z0),n),col,x,(y0+y1)/2,(z0+z1)/2,Math.atan2(z1-z0,y1-y0));
  for(const z of[.5,-.43]){put(new T.TorusGeometry(.088,.024,6,18),K,0,.112,z,0,H);put(cy(.068,.068,.03,14),0x9a9da3,0,.112,z,0,0,H);put(cy(.03,.03,.07,8),GR,0,.112,z,0,0,H)}
  put(bx(.17,.05,.56),W,0,.128,-.02);put(bx(.155,.012,.54),K,0,.159,-.02);put(cy(.085,.085,.05,12),W,0,.128,-.3);put(cy(.0775,.0775,.012,12),K,0,.159,-.3);put(bx(.1,.045,.1),GR,0,.13,-.37);
  for(const x of[-.042,.042]){tube(.112,-.43,.13,-.34,.011,GR,x,6);tube(.112,.5,.245,.468,.012,GR,x,6)}
  put(bx(.055,.012,.17),K,0,.226,-.45,-.28);put(bx(.05,.022,.012),0xff2a1e,0,.2,-.543);put(bx(.055,.012,.15),K,0,.236,.53,.25);
  tube(.135,.24,.29,.43,.03,W);tube(.215,.475,1.16,.325,.024,W);tube(.2,.478,.32,.459,.034,GR);tube(1.08,.338,1.17,.324,.03,GR);
  put(cy(.014,.014,.54,8),GR,0,1.165,.325,0,0,H);for(const x of[-.215,.215]){put(cy(.02,.02,.12,8),K,x,1.165,.325,0,0,H);put(bx(.1,.01,.014),0x8d9096,x*.94,1.15,.375)}
  put(bx(.075,.03,.09),K,0,1.19,.33,-.4);put(cy(.028,.028,.03,10),0xfff2cf,0,1.05,.375,H);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);
  const m=new T.InstancedMesh(g,new T.MeshLambertMaterial({vertexColors:true}),NSC);for(let i=0;i<NSC;i++)m.setColorAt(i,c.setHex(SCC[i%SCC.length]).convertSRGBToLinear());m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;m.count=0;m.visible=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return{m,n:0}})();
const humFlush=H=>{humCnt(H,H.n);if(!H.n)return;H.m.instanceMatrix.updateRange.count=H.n*16;H.m.instanceMatrix.needsUpdate=true;H.an.needsUpdate=true;if(H.ch)H.ch.needsUpdate=true};
const peds=[];for(let i=0;i<NP;i++){const sc=i<NSC;peds.push({sc,vr:sc?6+(i&1):Math.random()*6|0,hc:sc?SCH[i%SCH.length]:(i-NSC+HN)%HN,on:false,x:0,z:0,h:0})}
for(let i=0;i<NFR;i++)peds.push({sc:false,fr:100+i,vr:i%6,hc:(i*5+3)%HN,on:false,x:0,z:0,h:0});
const pdm=new T.Object3D;pdm.rotation.order='YXZ';const pq={};
/* qaçan sürücünün qarşısında bina, divar, dirək və ya maşın varmı */
const runHit=(x,z,y)=>{const R=.45,bx=b=>{const dx=x-b.x,dz=z-b.z,f=Math.sin(b.h),g=Math.cos(b.h);return Math.abs(dx*g-dz*f)<b.hw+R&&Math.abs(dx*f+dz*g)<b.hl+R};if(!onLand(x,z)||Math.abs(surfY(x,z,y)-y)>.8)return true;
  if(Math.abs(y)<2)for(const o of colH.get(Math.floor(x/CC)*4096+Math.floor(z/CC))||[])if(o.b?bx(o.b):hyp(o.x-x,o.z-z)<o.r+R)return true;
  if(Math.abs((pl.y||0)-y)<2&&bx(pl))return true;for(const c of tr)if(c.on&&Math.abs(c.x-x)<9&&Math.abs(c.z-z)<9&&Math.abs((c.y||0)-y)<2&&bx(c))return true;return false};
const pedFlee=(x,z,h,hw=.95)=>{const p=peds.find(p=>!p.sc&&!p.fr&&!p.hit&&!p.run&&(!p.on||hyp(p.x-pl.x,p.z-pl.z)>120));if(!p)return;const y=pl.y||0,lx=Math.cos(h),lz=-Math.sin(h),o=hw+.75;let s=1;if(runHit(x+lx*o,z+lz*o,y)){if(runHit(x-lx*o,z-lz*o,y))return;s=-1}
  const n=near(x,z,2);let ax=lx*s,az=lz*s;if(n){const l=hyp(n.s.bx-n.s.ax,n.s.bz-n.s.az)||1,ux=-(n.s.bz-n.s.az)/l,uz=(n.s.bx-n.s.ax)/l,k=ux*ax+uz*az<0?-1:1;ax=ux*k+Math.sin(h)*-.5;az=uz*k-Math.cos(h)*.5}const m=hyp(ax,az)||1;
  Object.assign(p,{on:true,age:1,hit:0,wait:0,x:x+lx*o*s,z:z+lz*o*s,y,rx:0,rz:0,ph:0,run:{a:Math.atan2(ax/m,az/m),a0:Math.atan2(ax/m,az/m),y,t:7}})};
const pedSpawn=(p,min,max)=>{if(p.fr){p.on=false;if(humOK&&BYR&&BYR.yrm)BYR.yrm.join(p,pl);return}p.run=null;p.dg=0;p.hold=0;p.gl=0;p.up=0;p.lo=p.ha=undefined;if(!p.sc&&BLV&&Math.random()<.45&&hyp(BLV.cx-pl.x,BLV.cz-pl.z)<BLV.R+max)for(let i=0;i<8;i++){const s=MR(3,BLV.len-3),o=along(BLV,s,pq),off=MR(3.6,9.5),x=o.x+o.fz*off,z=o.z-o.fx*off,d=hyp(x-pl.x,z-pl.z);if(d<min*.8||d>max)continue;Object.assign(p,{on:true,e:BLV,s,side:-1,off,d:Math.random()<.5?1:-1,v:MR(.9,1.4),x,z,y:0,hit:0,ph:MR(0,6),rx:0,rz:0,wait:0});return}for(let i=0;i<24;i++){const an=MR(0,6.283),rd=MR(min,max),l0=eH.get(Math.floor((pl.x+Math.sin(an)*rd)/EC)*4096+Math.floor((pl.z+Math.cos(an)*rd)/EC));if(!l0)continue;const [e,s0]=l0[Math.random()*l0.length|0],r=roads[e.road];
    if(p.sc&&!MM(r)||r.ring||r.rmp)continue;if(r.ru&&!vil(pl.x+Math.sin(an)*rd,pl.z+Math.cos(an)*rd))continue;if(p.sc&&e.len-(scJT(e,1)||2)-(scJT(e,-1)||2)<14)continue;const s=p.sc?MR((scJT(e,-1)||2)+1,e.len-(scJT(e,1)||2)-1):clamp(s0+MR(-15,15),3,e.len-3),side=Math.random()<.5?1:-1,off=p.sc?e.half+1.15:e.half+MR(2.9,4.5),o=along(e,s,pq),x=o.x-o.fz*side*off,z=o.z+o.fx*side*off;
    const pd_=hyp(x-pl.x,z-pl.z);if(pd_<min*.8||pd_>234)continue;if(p.sc&&(peds.some(q=>q!==p&&q.sc&&q.on&&Math.abs(q.x-x)<4&&Math.abs(q.z-z)<4)||tr.some(c=>c.on&&Math.abs(c.x-x)<7&&Math.abs(c.z-z)<7&&hyp(c.x-x,c.z-z)<c.hl+1.5)))continue;Object.assign(p,{on:true,e,s,side,off,d:Math.random()<.5?1:-1,v:p.sc?MR(4.5,6.5):MR(1.1,1.6),x,z,y:0,hit:0,ph:MR(0,6),rx:0,rz:0,wait:0});return}p.on=false};
const pedReset=()=>{if(QZ)QZ.clear();for(const p of peds)p.on=false;pedM.forEach(m=>m.count=0);humZero()};
/* skuter: sürücü ayrılır, skuter öz-özünə yanı üstə sürüşür; sonra qalxıb yoluna davam edir */
const scM=(p,M)=>{pdm.position.set(p.x,p.y,p.z);pdm.rotation.set(p.rx,p.h,p.rz);pdm.scale.setScalar(1);pdm.updateMatrix();return M.copy(pdm.matrix)},qzM=new T.Matrix4;
const scThrow=(p,by,sp)=>{if(!QZ||!humOK)return;const k=HUM[p.hc]?p.hc:HUM.findIndex(Boolean),m=QZ.man(k,HUM[k]);if(!m)return;const k0=clamp(sp*.07,.4,1);
  if(QZ.spawn(p,m,scM(p,qzM),by.vx*.65+Math.sin(p.h)*p.v*.25,1.4+Math.min(sp,28)*.11,by.vz*.65+Math.cos(p.h)*p.v*.25,{lie:MR(4,6),up:1.4,v:2.3,alive:()=>p.on&&p.hit>0,home:()=>({x:p.x-Math.cos(p.h)*.45,z:p.z+Math.sin(p.h)*.45,h:p.h}),mat:M=>scM(p,M),drop:()=>{p.on=false},lift:()=>{p.up=1},done:()=>{let bs=p.s,bd=1e9;for(let q=-40;q<=40;q+=1){const z=clamp(p.s+q,0,p.e.len),o=along(p.e,z,pq),d=hyp(o.x-p.x,o.z-p.z);if(d<bd){bd=d;bs=z}}Object.assign(p,{hit:0,s:bs,rx:0,rz:0,y:0,gl:1,wait:.4,hold:0,dg:0,up:0})}})){p.vx*=.8;p.vz*=.8;p.vy=.6+sp*.05;p.spin=MR(2,5)*k0*(Math.random()<.5?-1:1);p.tw=(Math.random()<.5?-1:1);p.up=0}};
const scFall=(p,dt)=>{const g=surfY(p.x,p.z,p.y);p.vy-=9.8*dt;p.y=Math.max(g,p.y+p.vy*dt);const air=p.y>g+.02;if(!air)p.vy=0;const k=1-Math.exp(-(p.up?6:7)*dt);p.rz+=((p.up?0:p.tw*1.32)-p.rz)*k;p.rx+=(0-p.rx)*k;p.h+=p.spin*dt;p.spin*=Math.exp(-(air?.2:2.2)*dt);
  const v=hyp(p.vx,p.vz),q=v>0?Math.max(0,v-(air?.3:5.5)*dt)/v:0;p.vx*=q;p.vz*=q;const x=p.x+p.vx*dt,z=p.z+p.vz*dt;if(v>.1&&solid(x,z,p.y)){p.vx*=-.25;p.vz*=-.25}else{p.x=x;p.z=z}};
const solid=(x,z,y)=>{if(!onLand(x,z))return true;for(const o of colH.get(Math.floor(x/CC)*4096+Math.floor(z/CC))||[]){if(o.off||Math.abs((o.y||0)-y)>2.5)continue;if(o.b){const dx=x-o.b.x,dz=z-o.b.z,f=Math.sin(o.b.h),g=Math.cos(o.b.h);if(Math.abs(dx*g-dz*f)<o.b.hw+.2&&Math.abs(dx*f+dz*g)<o.b.hl+.2)return true}else if(hyp(o.x-x,o.z-z)<o.r+.2)return true}return false};
const pedHit=(p,by=pl)=>{const sp=hyp(by.vx,by.vz);p.hit=1;p.t=8;p.vx=by.vx*.85+MR(-1.5,1.5);p.vz=by.vz*.85+MR(-1.5,1.5);p.vy=2.2+sp*.16;p.spin=MR(-7,7);p.tw=MR(-4,4);if(p.sc)scThrow(p,by,sp);if(by!==pl)return;pl.vx*=.92;pl.vz*=.92;shake=Math.max(shake,.6);noise(.35,.25,900);ring(180,.25,.3);
  if(GZ()){const w=copSees();if(w)addStar(2,'Piyadanı vurdun!','',w,'ped');else if(WL)say('Piyadanı vurdun!','',1.6);else say('Piyadanı vurdun!','Yaxında polis yoxdur, görən olmadı',2.2)}else if(mode=='mek')MKT.hit(9,'ped');else if(mode=='taksi'){tgt-=15;say('Piyadanı vurdun!','Cərimə: 15 saniyə',2.2)}};
/* SKUTER: kəsişməni yalnız düz və yol boş olanda keçir, davamı yoxdursa ondan qabaq geri dönür; maşına və başqa skuterə yol verir */
const scNext=(e,k)=>{const M=e.scX||(e.scX={});if(M[k]!==undefined)return M[k];const L=nodeE[k]||[],A=L.find(q=>q[0]===e);let R=null,bc=.93;if(A&&L.length>1&&!RBN.has(k)&&!L.some(q=>roads[q[0].road].ring)){const a=eDir(e,A[1]);for(const q of L){if(q[0]===e||!MM(roads[q[0].road]))continue;const b=eDir(q[0],q[1]),c=-(a[0]*b[0]+a[1]*b[1]);if(c>bc){bc=c;R=q}}}return M[k]=R};
const scJT=(e,d)=>{const J=(JT[d>0?e.b:e.a]||[]).find(q=>q.e===e&&q.d===-d);return J?J.t+1.4:0};
/* kəsişmə skuter üçün boşdurmu: öz işığı yaşıldır, yanından dönən və ya yan küçədən çıxan maşın yoxdur */
const scGo=(p,q,ux,uz)=>{const W=scJT(p.e,p.d)+(JT[p.d>0?p.e.b:p.e.a]||[]).reduce((m,j)=>j.e===q[0]&&j.d===q[1]?j.t:m,0)+4,k=p.d>0?p.e.b:p.e.a,L_=tlKey.get(p.e.id+'|'+p.d),N=NODEP[k];if(L_&&tlS(L_.t,clock)!=0)return false;for(const c of tr){if(!c.on||c.park||Math.abs(c.y||0)>2||Math.abs(c.x-N.x)>32||Math.abs(c.z-N.z)>32)continue;if(c.tb){/* dönən maşının qalan yolu skuterin keçəcəyi xəttə yaxınlaşırmı */const t=c.tb;for(let i=0;i<=20;i+=2){if(t.cum[i]<t.u-c.hl-1)continue;const dx=t.pts[i].x-p.x,dz=t.pts[i].z-p.z,al=dx*ux+dz*uz;if(al>-2.5&&al<W&&Math.abs(dz*ux-dx*uz)<c.hw+1.6)return false}continue}const cr=c.e!==p.e&&c.e!==q[0],go=nodeOf(c)===k&&c.e.len-c.s<(cr?24:20);if(c.v>.8&&go&&(cr?!L_:c.blk))return false;if(cr&&c.s<12&&hyp(c.x-N.x,c.z-N.z)<12+p.e.half)return false}return true};
const scTrim=(e,d)=>{const c=e.scT||(e.scT={});if(c[d]!==undefined)return c[d];const k=d>0?e.b:e.a;let t=2;if(scNext(e,k))t=0;else if((nodeE[k]||[]).length>1)t=scJT(e,d)||9;return c[d]=Math.min(t,e.len/2-1)};
const scA={hl:.64,hw:.26,x:0,z:0,h:0},scB={hl:.64,hw:.26,x:0,z:0,h:0},scSet=(o,x,z,h)=>{o.x=x;o.z=z;o.h=h;return o};
const scNear=[],scCars=[];/* yaxındakı skuterlər və maşınlar: hər skuter üçün bir dəfə yığılır */
const scFind=p=>{scNear.length=scCars.length=0;for(const q of peds)if(q!==p&&q.sc&&q.on&&!q.hit&&Math.abs(q.x-p.x)<9&&Math.abs(q.z-p.z)<9)scNear.push(q);for(const L of[tr,CUA])for(const c of L)if((L===CUA||c.on)&&Math.abs(c.y||0)<2&&Math.abs(c.x-p.x)<24&&Math.abs(c.z-p.z)<24)scCars.push(c)};
/* (x,z,h) yerində nəyəsə dəyirmi və ona yaxınlaşırmı */
const scBlock=(p,x,z,h)=>{scSet(scA,x,z,h);for(const q of scNear)if(hyp(q.x-x,q.z-z)<hyp(q.x-p.x,q.z-p.z)-1e-4&&obb(scA,scSet(scB,q.x,q.z,q.h)))return true;for(const c of scCars)if(Math.abs(c.x-x)<8&&Math.abs(c.z-z)<8&&hyp(c.x-x,c.z-z)<hyp(c.x-p.x,c.z-p.z)-1e-4&&obb(scA,c))return true;return false};
/* hərəkət edən maşın 1,3 saniyə ərzində skuterin yolunu kəsəcəkmi */
const scCross=(p,ux,uz,v)=>{for(const c of scCars){if(!(Math.abs(c.v===undefined?hyp(c.vx||0,c.vz||0):c.v)>=1))continue;const vx=c.vx||0,vz=c.vz||0;for(let t=.25;t<1.4;t+=.35){const x=p.x+ux*v*t,z=p.z+uz*v*t,cx=c.x+vx*t,cz=c.z+vz*t,dx=x-cx,dz=z-cz,sn=Math.sin(c.h),cs=Math.cos(c.h);if(Math.abs(dx*sn+dz*cs)<c.hl+.9&&Math.abs(dx*cs-dz*sn)<c.hw+.55)return true}}return false};
/* piyada və skuter öz xətti ilə gedir; qarşıda dayanmış maşın varsa səki tərəfdən hamar yan keçir, yer yoxdursa gözləyir, 4 s sonra geri dönür */
const pedWalk=(p,dt)=>{const o=along(p.e,p.s,pq),ux=o.fx*p.d,uz=o.fz*p.d,wx=-o.fz*p.side,wz=o.fx*p.side,off=p.off+(p.sc?.36*p.d*p.side:0),bx=o.x+wx*off,bz=o.z+wz*off,look_=p.sc?8:3.5,R=.5,PD=p.sc?p.d*p.side>0?.72:0:p.hc%3*.3;let D=0,stop=false,yld=false,vm=p.v,dg=p.dg||0;const s0=p.s,e0=p.e,x0=p.x,z0=p.z;
  const ob=c=>{const rx=c.x-bx,rz=c.z-bz,al=rx*ux+rz*uz;if(Math.abs(al)>14)return;const q=rx*wx+rz*wz,cs=Math.abs(Math.sin(c.h)*ux+Math.cos(c.h)*uz),sn=Math.sqrt(Math.max(0,1-cs*cs)),ea=cs*c.hl+sn*c.hw+R,eb=cs*c.hw+sn*c.hl+R+PD;
    if(al>ea+look_||al<-ea-.3||Math.abs(q)>=eb)return;let t=q+eb;const t2=q-eb;if(!p.sc&&-t2<t&&off+t2>p.e.half+.5)t=t2;if(Math.abs(t)>4.3){if(al>0&&al-ea<1)stop=true;return}if(Math.abs(t)>Math.abs(D))D=t;if(al>0&&al-ea<.9&&(t>0?dg<t-.25:dg>t+.25))stop=true};
  const nr=hyp(p.x-pl.x,p.z-pl.z);if(nr<18&&Math.abs(pl.y||0)<2.4&&hyp(pl.vx,pl.vz)<3.2)ob(pl);
  if(nr<120){for(const c of parked)if(c.x!==undefined&&c.hl)ob(c);}
  if(p.sc){scFind(p);if(nr>=120)for(const c of parked)if(c.x!==undefined&&c.hl)ob(c);for(const c of scCars)if(Math.abs(c.v||0)<1)ob(c);if(QZ)for(const r of QZ.L)if(Math.abs(r.cx-p.x)<14&&Math.abs(r.cz-p.z)<14)ob({x:r.cx,z:r.cz,h:0,hw:.7,hl:.7});
    /* eyni istiqamətdə: arxadakı məsafə saxlayır; qarşıdan gələn: səki tərəfdəki kənara çəkilir, sığmırsa dayanır */
    for(const q of scNear){const rx=q.x-p.x,rz=q.z-p.z,al=rx*ux+rz*uz,la=rx*wx+rz*wz;if(al<0||al==0&&peds.indexOf(q)>peds.indexOf(p)||Math.abs(la)>.62)continue;if(Math.sin(q.h)*ux+Math.cos(q.h)*uz>.3){if(al<2)stop=true;else if(al<3.6)vm=Math.min(vm,q.wait>0?.8:q.v)}else{if(p.d*p.side>0&&al<8)D=Math.max(D,dg+la+.8);if(al<2.2)stop=true}}
    if(scCross(p,ux,uz,vm))yld=stop=true;
    /* kəsişmənin xəttində: boşalana qədər gözlə */const jt=scJT(p.e,p.d),rem=(p.d>0?p.e.len-p.s:p.s)-jt,nq=jt&&rem>0&&rem<.6+vm*dt&&scNext(p.e,p.d>0?p.e.b:p.e.a);if(nq&&!scGo(p,nq,ux,uz))yld=stop=true}
  const r=(p.sc?2:1.1)*dt,mv=clamp(D-dg,-r,r);dg=p.dg=dg+mv;
  if(stop){p.wait=Math.max(p.wait,.3);p.hold=(p.hold||0)+(yld?0:dt);if(p.hold>4){p.hold=0;p.d=-p.d;p.wait=0}}else p.hold=Math.max(0,(p.hold||0)-dt*.5);
  if(p.wait>0)p.wait-=dt;else if(!p.sc&&!D&&Math.random()<dt*.012)p.wait=MR(3,9);else{p.s+=p.d*vm*dt;p.ph+=dt*vm*(p.sc?1.2:4.2)}
  if(p.sc){const lo_=scTrim(p.e,-1),hi_=p.e.len-scTrim(p.e,1);if(p.d>0?p.s>=hi_:p.s<=lo_){const q=scNext(p.e,p.d>0?p.e.b:p.e.a);
      if(q){const ov=p.d>0?p.s-hi_:lo_-p.s,ks=p.d*p.side;p.e=q[0];p.d=q[1];p.side=ks*p.d;p.off=p.e.half+1.15;p.s=p.d>0?ov:p.e.len-ov}
      else{p.s=p.d>0?hi_:lo_;/* yerində dönür: yanında başqa skuter varsa gözləyir */if(scNear.some(q=>Math.abs((q.x-p.x)*ux+(q.z-p.z)*uz)<1.7))p.wait=Math.max(p.wait,.25);else{p.d=-p.d;p.wait=.9}}}}
  else if(p.s<2||p.s>p.e.len-2){p.d=-p.d;p.s=clamp(p.s,2,p.e.len-2)}
  const n=along(p.e,p.s,pq);p.lo=lerp(p.lo??off,off,1-Math.exp(-3*dt));const F=p.lo+dg;let x=n.x-n.fz*p.side*F,z=n.z+n.fx*p.side*F;const lv=clamp(mv/dt/Math.max(vm,1),-.7,.7),h=Math.atan2(n.fx*p.d-n.fz*p.side*lv,n.fz*p.d+n.fx*p.side*lv),jd=hyp(x-p.x,z-p.z),far=!p.gl&&jd>3||p.age<1,cap=Math.max(vm,1.2)*2*dt;if(!far&&jd>cap){x=p.x+(x-p.x)*cap/jd;z=p.z+(z-p.z)*cap/jd}
  /* son qoruma: növbəti addım nəyinsə içinə düşürsə, yerində qalır */if(p.sc&&!far&&scBlock(p,x,z,p.h)){x=x0;z=z0;p.s=e0===p.e?s0:p.s;p.wait=Math.max(p.wait,.15)}
  if(p.gl&&jd<.3)p.gl=0;p.x=x;p.z=z;p.h=far||p.ha===undefined?h:p.h+angd(p.h,h)*(1-Math.exp(-7*dt));p.ha=1;p.y=p.sc||p.wait>0?0:Math.abs(Math.cos(p.ph))*.035;p.rz=p.sc&&!(p.wait>0)?Math.sin(p.ph*.6)*.035:0;p.rx=0};
const pedC=PVAR.map(()=>0),pedBeg=()=>{for(const H of HUM)if(H)H.n=0;if(HF)HF.n=0;scoM.n=0;cam.getWorldDirection(humCd);pedC.fill(0)},pedOne=(p,pi_,dt)=>{
    if(humOK){humDraw(p,pi_,dt);return}
    const m=pedM[p.vr],i=pedC[p.vr]++;pdm.position.set(p.x,p.y,p.z);pdm.rotation.set(p.rx,p.h,p.rz);pdm.updateMatrix();m.setMatrixAt(i,pdm.matrix);m.geometry.attributes.aPh.array[i]=p.hit?1.1:p.wait>0||p.sc?0:p.ph},pedEnd=()=>{
  pedM.forEach((m,i)=>{instN(m,pedC[i]);if(pedC[i])m.geometry.attributes.aPh.needsUpdate=true});for(const H of HUM)if(H)humFlush(H);if(HF)humFlush(HF);humCnt(scoM,scoM.n);if(scoM.n){scoM.m.instanceMatrix.needsUpdate=true;scoM.m.instanceColor.needsUpdate=true}};
const pedStep=dt=>{if(mode=='yaris'){pedM.forEach(m=>m.count=0);humZero();return}pedBeg();const f=Math.sin(pl.h),g=Math.cos(pl.h),sp=hyp(pl.vx,pl.vz);
  const pN=Math.round(NP*clamp(.15+trDens()*.9,.25,1));let pi_=0;for(const p of peds){if(humPend){p.on=false;p.age=1;continue}if(!p.fr&&pi_++>=pN&&!p.hit&&!p.run){if(p.on){const dx=p.x-pl.x,dz=p.z-pl.z,dd=hyp(dx,dz);if(dd>120||dd>40&&dx*Math.sin(pl.h)+dz*Math.cos(pl.h)<0)p.on=false}p.age=1;if(!p.on)continue}if(!p.on||(!p.hit&&hyp(p.x-pl.x,p.z-pl.z)>240)){pedSpawn(p,p.age?150:15,p.age?220:200);p.age=1;if(!p.on)continue}
    if(p.run){const r=p.run;r.t-=dt;const v=6*Math.min(1,(7-r.t)*2+.3);let a=null;/* 1,3 m qabağı yoxla, yol bağlıdırsa ən az dönüşlə yan keç */for(const q of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7,2.3,-2.3,3.1]){const b=r.a+angd(r.a,r.a0)*(q?0:.08)+q,s_=Math.sin(b),c_=Math.cos(b);if(!runHit(p.x+s_*.5,p.z+c_*.5,r.y)&&!runHit(p.x+s_*1.3,p.z+c_*1.3,r.y)){a=b;break}}
      if(a!==null){r.a=a;p.x+=Math.sin(a)*v*dt;p.z+=Math.cos(a)*v*dt;r.y=surfY(p.x,p.z,r.y)}else if(r.t>1)r.t=1;p.h+=angd(p.h,r.a)*(1-Math.exp(-14*dt));p.ph+=dt*13;p.y=r.y+Math.abs(Math.cos(p.ph))*.09;p.rx=0;p.rz=0;if(r.t<0){p.run=null;p.on=false}}
    else if(p.hit&&QZ&&QZ.of(p))scFall(p,dt);
    else if(p.hit){p.t-=dt;if(p.y>0||p.vy>0){p.vy-=9.8*dt;p.y=Math.max(0,p.y+p.vy*dt);p.rx+=p.spin*dt;p.rz+=p.tw*dt;if(p.y==0){p.vy=0;p.spin*=.3}}else{p.rx=lerp(p.rx,Math.PI/2*Math.sign(Math.cos(p.rx)||1),1-Math.exp(-6*dt));p.rz=lerp(p.rz,0,1-Math.exp(-6*dt))}
      const k=Math.exp(-(p.y>0?.3:4)*dt);p.vx*=k;p.vz*=k;p.x+=p.vx*dt;p.z+=p.vz*dt;if(p.t<0)p.on=false}
    else if(p.mk)MKT.pedGo(p,dt);
    else{if(p.fr)BYR.yrm.step(p,dt,pl);else{pedWalk(p,dt);/* polis və ya sürüşən maşın skuteri vurur */if(p.sc)for(const c of scCars)if((c.free>0||CUA.includes(c))&&Math.abs(c.x-p.x)<6&&Math.abs(c.z-p.z)<6&&hyp(c.vx||0,c.vz||0)>3.2&&obb(scSet(scA,p.x,p.z,p.h),c)){pedHit(p,c);break}}if(p.hit){pedOne(p,pi_,dt);continue}if(!p.on)continue;const dx=p.x-pl.x,dz=p.z-pl.z;if(Math.abs(dx)<12&&Math.abs(dz)<12&&state=='play'&&Math.abs(pl.y||0)<2.4&&sp>2){const l=dx*f+dz*g,s=-dx*g+dz*f;if(Math.abs(l)<pl.hl+.35&&Math.abs(s)<pl.hw+.35){if(sp>3.2&&!foot)pedHit(p)}
        // maşın yaxınlaşanda dayanır
        else if(l>0&&l<pl.hl+7&&Math.abs(s)<pl.hw+1.2)p.wait=.6}}
    pedOne(p,p.fr||pi_,dt)}
  pedEnd()};

const mkU=()=>({on:false,c:null,x:0,z:0,h:0,v:0,vx:0,vz:0,w:0,hl:2.47,hw:.95,m:1.8,t:0,cat:0,fld:null,mt:0,mx:0,mz:0,ff:0,cu:1,act:0,blk:0,lv:0,lt:0,ix:0,free:0,dm:0,wr:0,wt:0,haz:0,of:0});
const cop=mkU(),CU=[cop,mkU(),mkU(),mkU(),mkU(),mkU()];CU.forEach((u,i)=>u.ix=i);let fines=0,Wd=1e9,Wun=0,scn=null;
/* sirenası olan maşınlar: Siqnal düyməsi adi siqnal əvəzinə sirena verir */const isSir=k=>k=='polis'||k=='m_pol'||k=='tyard';
const sirenOn=c=>{const mk=(col,x)=>{const s=new T.Sprite(new T.SpriteMaterial({map:dot,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));s.scale.set(2.4,2.4,1);s.position.set(x,c.roofY||1.56,c.roofZ??(c.roofY?-.1:-.32));c.body.add(s);return s};c.sr=mk(0xff2a2a,-.27);c.sb=mk(0x3a6bff,.27)};
/* parıltı kameraya yaxınlaşdıqca kiçilir və sönür: arxadan gələn polis yolun ortasını işıqla örtməsin; yaxında lampanın özü yanıb-sönür */
const sirenF=(c,on,ff)=>{if(!c.sr)return;const a=on&&(ff*6.5%1)<.5,b=on&&!a,g=c.gr.position,k=clamp((hyp(g.x-cam.position.x,cam.position.y-1.6-g.y,g.z-cam.position.z)-5)/20,0,1),z=.7+1.5*k;for(const q of[c.sr,c.sb]){q.scale.set(z,z,1);q.material.opacity=.25+.75*k}
  const nr=k>0;c.sr.visible=a&&nr;c.sb.visible=b&&nr;if(c.sl){c.sl[0].emissive.setHex(a?0xff2020:0x400000);c.sl[1].emissive.setHex(b?0x2a5cff:0x000c40)}};
const copMk=(u=cop)=>{if(u.c)return;u.c=mkCar('polis',0xf4f5f7);sirenOn(u.c);u.c.gr.position.set(1e5,0,1e5)};
/* polis maşını yola düz, sağ zolaqda çıxır (əvvəl üzü divara çıxıb sürət yığırdı) */
const copPlace=(u,min,max)=>{let best=null;for(let i=0;i<70;i++){const an=pl.h+Math.PI+MR(-1.3,1.3)+(u.ix%2?.5:-.5)*(u.ix>0),rd=MR(min,max),l0=eH.get(Math.floor((pl.x+Math.sin(an)*rd)/EC)*4096+Math.floor((pl.z+Math.cos(an)*rd)/EC));if(!l0)continue;const [e,s]=l0[Math.random()*l0.length|0],o=along(e,s,{});const d=hyp(o.x-pl.x,o.z-pl.z);if(d<min*.7||d>max*1.3||gsLen(o.x,o.z))continue;
    const g=(pl.x-o.x)*o.fx+(pl.z-o.z)*o.fz<0&&!roads[e.road].ring&&!e.ow?-1:1,q={x:o.x-o.fz*g*(e.ow?0:copOff(e.half)),z:o.z+o.fx*g*(e.ow?0:copOff(e.half)),h:Math.atan2(o.fx*g,o.fz*g)};if(tr.some(c=>c.on&&Math.abs(c.x-q.x)<7&&Math.abs(c.z-q.z)<7)||CU.some(c=>c!==u&&c.act&&hyp(c.x-q.x,c.z-q.z)<12))continue;if(i<40&&inView(q.x,1,q.z,3)&&losB(q.x,q.z,pl.x,pl.z)){best=best||q;continue}best=q;break}
  if(!best){const n=near(pl.x-Math.sin(pl.h)*min,pl.z-Math.cos(pl.h)*min,6),s=n&&n.s;best=n?{x:n.x,z:n.z,h:Math.atan2(s.bx-s.ax,s.bz-s.az)}:{x:pl.x-Math.sin(pl.h)*min,z:pl.z-Math.cos(pl.h)*min,h:pl.h}}
  Object.assign(u,{...best,v:10,vx:0,vz:0,w:0,mt:0,mx:best.x,mz:best.z,lx:undefined,rv:0,free:0,of:copOff(5),y:0,stk:0})};

/* ---------- POLİS SÜRÜCÜSÜ: yolun xətti boyunca gedir, döngədən əvvəl yavaşlayır, divar görəndə əyləc basır ---------- */
const copOff=h=>{const q=LS(2*h);return q.med/2+q.l*.5};
/* (x,z) nöqtəsində divar və ya bina varmı (aşırılan dirək, konus sayılmır) */
const pvHit=(x,z,y,R)=>{if(Math.abs(y)<2)for(const o of colH.get(Math.floor(x/CC)*4096+Math.floor(z/CC))||[]){if(o.off||o.m)continue;const b=o.b,dx=x-o.x,dz=z-o.z;if(b){const f=Math.sin(b.h),g=Math.cos(b.h);if(Math.abs(dx*g-dz*f)<b.hw+R&&Math.abs(dx*f+dz*g)<b.hl+R)return true}else if(dx*dx+dz*dz<(o.r+R)**2)return true}return false};
/* iki nöqtə arasında bina varmı: polis binanın arxasından görmür */
const losB=(x0,z0,x1,z1)=>{const d=hyp(x1-x0,z1-z0),n=Math.ceil(d/4);for(let i=1;i<n;i++){const x=lerp(x0,x1,i/n),z=lerp(z0,z1,i/n);for(const o of colH.get(Math.floor(x/CC)*4096+Math.floor(z/CC))||[]){const b=o.b;if(!b||o.off||Math.min(b.hw,b.hl)<2.5)continue;const dx=x-o.x,dz=z-o.z,f=Math.sin(b.h),g=Math.cos(b.h);if(Math.abs(dx*g-dz*f)<b.hw&&Math.abs(dx*f+dz*g)<b.hl)return false}}return true};
const uSee=u=>{const d=hyp(u.x-pl.x,u.z-pl.z);return d<30&&!dY(u,pl)||d<130&&losB(u.x,u.z,pl.x,pl.z)};
/* oyunçunu görən ən yaxın polis maşını (təqibdə, qəza yerində və ya növbədə), yoxdursa null */
const copSees=(R=130)=>{let b=null,bd=R;const t=u=>{const d=hyp(u.x-pl.x,u.z-pl.z);if(d<bd&&uSee(u)){bd=d;b=u}};for(const u of CU)if((u.act||u.lv)&&!u.wr)t(u);if(pat.on&&!pat.wr)t(pat);for(const c of POLC)if(c.on&&!(c.free>6))t(c);return b};
/* yol boyunca nöqtələr: fld varsa hədəfə, yoxdursa istiqamət üzrə düz; end = {s,x,z} hədəfin yol üstündəki yeri */
const rPath=(n,fld,len,hx,hz,end)=>{const P=[{x:n.x,z:n.z}],s0=n.s;if(end&&end.s===s0){P.push({x:end.x,z:end.z});P.end=1;return P}
  let v,p,a=0;if(fld){const A=V[s0.a],B=V[s0.b];v=s0.ow?s0.b:fld.d[s0.a]+hyp(A.x-n.x,A.z-n.z)<fld.d[s0.b]+hyp(B.x-n.x,B.z-n.z)?s0.a:s0.b}else v=(s0.bx-s0.ax)*hx+(s0.bz-s0.az)*hz>0?s0.b:s0.a;p=v==s0.a?s0.b:s0.a;
  for(let k=0;k<90;k++){const q=V[v],l=P[P.length-1];a+=hyp(q.x-l.x,q.z-l.z);P.push({x:q.x,z:q.z});if(a>len)break;let w=-1;
    if(fld){w=fld.nx[v];if(end&&(w<0||v==end.s.a&&w==end.s.b||v==end.s.b&&w==end.s.a)){P.push({x:end.x,z:end.z});P.end=1;break}}
    else{let bd=-.3;const o=V[p],L=hyp(q.x-o.x,q.z-o.z)||1;for(const [u,l_] of q.adj){if(u==p)continue;const d=((V[u].x-q.x)*(q.x-o.x)+(V[u].z-q.z)*(q.z-o.z))/(L*(l_||1));if(d>bd){bd=d;w=u}}}
    if(w<0)break;p=v;v=w}return P};
const pSum=P=>{P[0].s=0;for(let i=1;i<P.length;i++)P[i].s=P[i-1].s+hyp(P[i].x-P[i-1].x,P[i].z-P[i-1].z);P.len=P[P.length-1].s;return P};
const pAt=(P,s,o)=>{let i=1;while(i<P.length-1&&(P[i].s<s||P[i].s-P[i-1].s<.01))i++;const a=P[i-1],b=P[i]||a,l=b.s-a.s||1;o.x=a.x+(b.x-a.x)*(s-a.s)/l;o.z=a.z+(b.z-a.z)*(s-a.s)/l;return o};
const pD=[{},{},{},{}],pDir=(P,s,w)=>{const a=pAt(P,Math.max(0,s-w),pD[0]),b=pAt(P,Math.max(w,s+w),pD[1]);return Math.atan2(b.x-a.x,b.z-a.z)};
/* körpü və tunel: düz gedən orta zolaqda, dönən və oyunçunu yerdə izləyən kənarda qalır, məhəccərə girmir */
const gsFix=(P,s,x,z,h,near_)=>{for(const g of GS){const r=gsProj(g,x,z);if(!r||Math.abs(r.s)>g.D+30)continue;const l=r.l,rx=r.q.rx,rz=r.q.rz;if(Math.abs(Math.sin(h)*r.q.fx+Math.cos(h)*r.q.fz)<.7||Math.abs(l)>g.W/2+1)continue;let inn=1;
    if(!g.all){const a=pAt(P,Math.min(P.len,s+g.D+40),pD[2]),q=gsProj(g,a.x,a.z);inn=q&&Math.abs(q.l)<g.W/2?1:0;if(near_){const k=gsProj(g,pl.x,pl.z);if(k&&Math.abs(k.s)<g.D&&Math.abs(k.l)<g.W/2+2)inn=Math.abs(k.l)<=g.dw?1:0}}
    const sg=Math.sign(l)||1,t=inn?sg*clamp(Math.abs(l),1.4,g.dw-1.6):sg*clamp(Math.abs(l),g.dw+1.8,Math.max(g.dw+1.8,g.W/2-1.3));return{x:x+rx*(t-l),z:z+rz*(t-l)}}return null};
/* u maşınını P yolu ilə apar: want = ox xəttindən sağa məsafə, vmax = ən çox sürət, near_ = oyunçunun yanındadır */
const uObs=[];const uFollow=(u,dt,P,half,want,vmax,near_)=>{pSum(P);const lm=Math.max(.4,half-1.35);want=clamp(want,-lm,lm);const h0=pDir(P,2,3),fx=Math.sin(h0),fz=Math.cos(h0),q=-(u.x-P[0].x)*fz+(u.z-P[0].z)*fx,hx=Math.sin(u.h),hz=Math.cos(u.h),al=Math.cos(u.h-h0);
  /* qabaqdakı maşınlar: boş tərəfdən ötür, yer yoxdursa arxada qalır */
  uObs.length=0;if(al>.6){const add=(o,ov)=>{if(dY(o,u))return;const ex=o.x-u.x,ez=o.z-u.z,f=ex*fx+ez*fz,l=-ex*fz+ez*fx+clamp((-(o.vx||0)*fz+(o.vz||0)*fx)*Math.min(1.1,Math.max(0,f)/(u.v+5)),-7,7);if(f>1&&f<14+u.v*1.1+Math.max(0,-ov)*1.5&&Math.abs(q+l)<half+3){const c=Math.abs(Math.cos(o.h-h0)),w=o.hw*c+o.hl*Math.sqrt(1-c*c);uObs.push([q+l,w+1.35,f-o.hl-2.3,ov])}};
    for(const c of tr)if(c.on&&Math.abs(c.x-u.x)<62&&Math.abs(c.z-u.z)<62)add(c,(c.vx||0)*fx+(c.vz||0)*fz);for(const o of CUA)if(o!==u&&Math.abs(o.x-u.x)<62&&Math.abs(o.z-u.z)<62)add(o,(o.vx||0)*fx+(o.vz||0)*fz);if(u.sP)add(pl,pl.vx*fx+pl.vz*fz);
    const hit=(o,x)=>Math.abs(o[0]-x)<o[1],ok=x=>Math.abs(x)<=lm&&!uObs.some(o=>hit(o,x));if(uObs.length&&!ok(want)){let b=null,bc=1e9;for(const o of uObs)for(const g of[1,-1]){const x=o[0]+g*(o[1]+.1);if(ok(x)){const c=Math.abs(x-want)*.5+Math.abs(x-q);if(c<bc){bc=c;b=x}}}if(b!==null)want=b}
    for(const o of uObs)if(hit(o,q)&&hit(o,want))vmax=Math.min(vmax,Math.max(0,o[3]+(o[2]-3)*.9));else if(hit(o,q))vmax=Math.min(vmax,Math.max(4,o[3]+3+o[2]*1.1))}
  u.of=clamp((u.of||0)+clamp(want-(u.of||0),-5*dt,5*dt),-lm,lm);
  /* döngədən əvvəl əyləc: yolun əyriliyinə görə sürət həddi */
  for(let s=0;s<Math.min(P.len-4,12+u.v*u.v/12);s+=5){const k=Math.abs(angd(pDir(P,s,3),pDir(P,s+9,3)))/9;if(k>.004)vmax=Math.min(vmax,Math.sqrt(Math.max(32,11/k)+15*Math.max(0,s-3)))}
  const L=clamp(4.5+u.v*.55,6,26),sa=Math.min(L,P.len+6),h=pDir(P,Math.min(sa,P.len),3),a=pAt(P,sa,pD[3]);let tx=a.x-Math.cos(h)*u.of,tz=a.z+Math.sin(h)*u.of;const g=gsFix(P,sa,tx,tz,h,near_);if(g){tx=g.x;tz=g.z}
  copDrive(u,dt,tx,tz,vmax)};
const copDrive=(u,dt,tx,tz,vmax)=>{const y=yOf(u);let dx=tx-u.x,dz=tz-u.z,D=hyp(dx,dz)||1;
  if(u.rv>0){/* geri verib burnunu yola çevirir */u.rv-=dt;const k=4*Math.min(1,(1.5-u.rv)*3+.3);u.h+=u.rs*.75*dt;u.w=0;u.v=0;u.vx=-Math.sin(u.h)*k;u.vz=-Math.cos(u.h)*k;if(pvHit(u.x-Math.sin(u.h)*3.4,u.z-Math.cos(u.h)*3.4,y,.7))u.rv=0;else{u.x+=u.vx*dt;u.z+=u.vz*dt;statics(u)}return}
  /* hədəfə gedən düz xətt bağlıdırsa ən az dönüşlə yanından keç */
  {const R=Math.min(D,9),a0=Math.atan2(dx,dz),cl=a=>{for(let r=3.2;r<=R;r+=1.9)if(pvHit(u.x+Math.sin(a)*r,u.z+Math.cos(a)*r,y,1.05))return false;return true};if(!cl(a0))for(const q of[.25,-.25,.5,-.5,.8,-.8,1.15,-1.15])if(cl(a0+q)){dx=Math.sin(a0+q)*R;dz=Math.cos(a0+q)*R;D=R;break}}
  const er=angd(u.h,Math.atan2(dx,dz)),ae=Math.abs(er);vmax=Math.min(vmax,ae>1?5.5:ae>.55?9:ae>.3?16:99);
  const w1=ae>2?Math.sign(er)*1.5*Math.min(1,u.v/3.5):clamp(2*u.v*Math.sin(er)/Math.max(D,4),-1.8,1.8),wm=11/Math.max(u.v,5);u.w+=(clamp(w1,-wm,wm)-u.w)*(1-Math.exp(-9*dt));
  /* maşının getdiyi qövsün üstündə divar varsa əyləc */
  {let x=u.x,z=u.z,h=u.h,r=0;const st=1.8,k=u.w/Math.max(u.v,3),R=5+u.v*u.v/17;while(r<R){h+=k*st;x+=Math.sin(h)*st;z+=Math.cos(h)*st;r+=st;if(r>2.6&&pvHit(x,z,y,.9)){vmax=Math.min(vmax,Math.sqrt(17*Math.max(0,r-4.2)));if(r<4.6&&u.v<2.5&&vmax<1.5&&u.wn>.2){u.rv=1.5;u.rs=Math.sign(er)||1}break}}}
  u.wn=vmax>2?.0:(u.wn||0)+dt;u.v+=clamp(vmax-u.v,-12*dt,Math.max(1.4,(u.bo?9.5:6.2+WL*.25)*(1-u.v/50))*dt);if(u.v<0)u.v=0;
  u.h+=u.w*dt;u.vx=Math.sin(u.h)*u.v;u.vz=Math.cos(u.h)*u.v;u.x+=u.vx*dt;u.z+=u.vz*dt;statics(u);u.v=Math.max(0,u.vx*Math.sin(u.h)+u.vz*Math.cos(u.h))};
/* ---------- ZƏRBƏ ALMIŞ POLİS: adi maşın kimi fırlanır və sürüşür, güclü zərbədən sonra sıradan çıxır ---------- */
const copHurt=(u,v,me)=>{if(v<2.2)return;u.free=Math.max(u.free,.4+v*.05);u.rv=0;u.dm+=Math.max(0,v-4)*(me?1:.35);const d=hyp(u.x-pl.x,u.z-pl.z);if(!me&&v>4&&d<130&&clock-(u.nT||-9)>.3){u.nT=clock;noise(Math.min(.35,v*.02)*(1-d/140),.3,420+v*20);for(let i=0;i<Math.min(10,v);i++)sparks.add(u.x+Math.sin(u.h)*2,.6+yOf(u),u.z+Math.cos(u.h)*2,MR(-4,4),MR(.5,4),MR(-4,4),MR(.25,.6),14)}
  if(!u.wr&&(v>(me?15:27)||u.dm>26)){u.wr=1;u.wt=0;u.haz=1e9;if(me&&GZ())say('Polis maşını sıradan çıxdı','',1.6)}};
/* idarəsiz sürüşmə; bitəndə true qaytarır */
const uFree=(u,dt)=>{freeBody(u,dt);u.v=Math.max(0,u.vx*Math.sin(u.h)+u.vz*Math.cos(u.h));if(hyp(u.vx,u.vz)<.7&&Math.abs(u.w)<.15){u.free-=dt;if(u.wr)u.free=Math.max(u.free,.2);else if(u.free<=0){u.free=0;u.v=u.w=0;u.wn=0}}};
const uHits=(u,dt)=>{const near9=c=>Math.abs(c.x-u.x)<11&&Math.abs(c.z-u.z)<11,vv=()=>{if(!(u.free>0))u.v=Math.max(0,u.vx*Math.sin(u.h)+u.vz*Math.cos(u.h))};
  for(const c of tr)if(c.on&&near9(c)){pair(u,c);vv()}for(const o of UNP)if(o!==u&&(o===pat?o.on:o.act||o.lv)&&(o.ix||9)>(u.ix||9)&&near9(o)){pair(u,o);vv()}
  if(near9(pl)){if(foot){const c=dY(pl,u)?null:obb(pl,u);if(c){pl.x+=c.nx*c.d;pl.z+=c.nz*c.d}}else{pair(pl,u);vv()}}};
const wrStep=(u,dt)=>{u.wt+=dt;u.ff+=dt;uFree(u,dt);uHits(u,dt);const d=hyp(u.x-pl.x,u.z-pl.z);if(d<140&&Math.random()<dt*7)smoke.add(u.x+Math.sin(u.h)*1.7+MR(-.3,.3),1+yOf(u),u.z+Math.cos(u.h)*1.7+MR(-.3,.3),0,1.5,0,1.1,0);sirenF(u.c,false,0);poseCar(u.c,u.x,u.z,u.h,0,0,dt);u.y=u.c.ey;return d>260||u.wt>40&&d>60&&!inView(u.x,1,u.z,3)};

/* ---------- AXTARIŞ SƏVİYYƏSİ (ulduzlar 1-5): pozuntular artırır, çox polis, yüksək səviyyədə yol bloku ---------- */
let WL=0,WT=0,Wfar=0,Wcat=0,Wcd=0,Wrb=0,Wsp=0,PF=null,PFt=0;const CHN=[0,1,2,2,3,4];
const starsHud=()=>{const e=$('stars');if(!e)return;e.hidden=!WL||state!='play';e.textContent='★'.repeat(WL)+'☆'.repeat(5-WL);e.classList.toggle('srch',Wfar>.5||Wun>4)};
const uOn=(u,blk)=>{copMk(u);Object.assign(u,{act:1,blk:blk?1:0,lv:0,on:true,t:0,cat:0,free:0,dm:0,wr:0,wt:0,haz:0,rv:0,wn:0,stk:0,y:0});u.c.gr.visible=true};
const uOff=u=>{Object.assign(u,{act:0,blk:0,lv:0,on:false,wr:0,free:0,haz:0});if(u.c){u.c.gr.position.set(1e5,0,1e5);sirenF(u.c,false,0)}};
/* hadisəni görən maşın təqibə özü başlayır, başqa yerdən yenisi peyda olmur */
const uTake=w=>{if(w.cu&&w!==pat){if(w.lv){w.lv=0;w.act=1;w.on=true;w.t=0}return}const u=CU.find(u=>!u.act&&!u.lv);if(!u)return;uOn(u,0);const k=w===pat?w:{...w,dm:0,wr:0,haz:0};Object.assign(u,{x:w.x,z:w.z,h:w.h,v:w.v||0,vx:w.vx||0,vz:w.vz||0,w:w.w||0,y:yOf(w),free:w.cu?k.free:Math.min(w.free||0,1),dm:k.dm,wr:k.wr,haz:k.haz,of:copOff(5),mt:0,mx:w.x,mz:w.z});
  if(w.pol&&w.free>0&&w.hv>15)copHurt(u,w.hv);if(w===pat)patEnd();else{w.on=false;w.age=1;if(w.pc)w.pc.gr.visible=false}};
/* ---------- CƏRİMƏLƏR VƏ BALLAR (İnzibati Xətalar Məcəlləsi): maddə, ad, manat, bal ----------
   20 bal: real qaydada hüquq 6 aylıq məhdudlaşdırılır; oyunda polis gəlir, BALX qədər əlavə cərimə yazılır və ballar sıfırlanır */
const VIO={red:['327.2','Qırmızı işıqda keçdin',100,3],bus:['327.1-1','Avtobus zolağı',100,2],run:['327.3','Polisin tələbi ilə dayanmadın',100,4],flee:['327.6','Qəza yerindən qaçdın',100,4],ped:['327.8','Piyadaya xəsarət yetirdin',300,5],gen:['327.1','Hərəkət qaydasını pozdun',40,0],
 s1:['328.1','Sürət 10–20 km/saat artıq',10,0],s2:['328.2','Sürət 21–40 km/saat artıq',50,2],s3:['328.3','Sürət 41–60 km/saat artıq',200,3],s4:['328.4','Sürət 61 km/saatdan çox artıq',300,4]},BALM=20,BALX=1000;
const spdVio=o=>o>60?'s4':o>40?'s3':o>20?'s2':o>=10?'s1':null;
const bal=()=>Math.max(0,Math.round(+cfg.bal||0)),pay=n=>{fines++;cfg.fine=(cfg.fine||0)+n;if(mode=='kar')kPay(-n)};
/* cəriməni və balı yazır, vəsiqə jurnalına əlavə edir; cəmi manatı qaytarır */
/* balın qaydası (İXM 327, qeyd 4): birlikdə baxılan pozuntularda ən ağırın balı tam, qalan hər biri üçün 1 bal */const penal=ks=>{let s=0,f=1;const L=Array.isArray(cfg.vio)?cfg.vio:[];for(const v of[...ks].map(k=>VIO[k]).sort((a,b)=>b[3]-a[3])){const n=f?v[3]:Math.min(1,v[3]);f=0;s+=v[2];cfg.bal=bal()+n;L.unshift([v[0],v[1],v[2],n])}cfg.vio=L.slice(0,8);pay(s);save();return s};
/* Wvio: təqibə səbəb olan pozuntular; Wfl: polis yaxında ikən qaçılan saniyələr; Wbal: polis bal üçün gəlib */let Wvio=new Set,Wfl=0,Wbal=false,balT=6;
const balStep=dt=>{if(WL||foot||scn||kj||camExempt()||bal()<BALM){if(bal()<BALM)balT=6;return}if((balT-=dt)>0)return;balT=30;addStar(1,'Cərimə balın '+bal()+' oldu','',null,null);Wbal=true;say(bal()+' cərimə balı topladın','Polis gəlir, kənara çəkil və dayan',3.2)};
const addStar=(n,t1,t2,w,v='gen')=>{if(!GZ()||foot&&n<2&&!WL)return;const was=WL;if(!was){Wvio.clear();Wfl=0;Wbal=false}if(v)Wvio.add(v);WL=Math.min(5,WL+n);WT=0;Wfar=0;Wun=0;scn=null;if(Wcd<=0||!was){say(t1,(was?'Axtarış səviyyəsi: ':'Polis səni axtarır: ')+'★'.repeat(WL),2.6);Wcd=4}
  if(!was){Wcat=0;Wsp=0;Wd=1e9;if(w)uTake(w)}starsHud()};
const copEnd=f=>{WL=0;WT=0;Wfar=0;Wcat=0;Wun=0;for(const u of CU)if(f||!u.wr)uOff(u);starsHud()};
const chaseLeave=()=>{WL=0;Wfar=0;Wcat=0;Wun=0;for(const u of CU)if(u.act&&!u.wr){u.act=0;u.blk=0;u.sP=1;u.lv=1;u.lt=30;const far=[...PLACES].filter(p=>hyp(p.x-pl.x,p.z-pl.z)>600).sort(()=>Math.random()-.5)[0];u.fld=far?makeField(far.v):null}starsHud()};
/* ---------- QƏZA: iki maşın toqquşanda yol polisi sakitcə yerə gəlir. Oyunçu 100 m-dən çox uzaqlaşsa təqib başlayır ---------- */
const pat=Object.assign(mkU(),{sP:1,st:0,sx:0,sz:0,pl:0,ix:7}),UNP=[...CU,pat];let CUA=[],lastInc=-99;const SCR=100;
const incident=(x,z,a,b)=>{const me=(a===pl||b===pl)&&!foot;if(mode=='yaris')return;const duty=kj&&(kj.t=='pol'||kj.t=='tyd'),mine=me&&GZ()&&!WL&&!duty;
  if(mine&&scn&&hyp(scn.x-x,scn.z-z)<SCR)return;if(!mine&&(clock-lastInc<20||pat.on&&hyp(pat.sx-x,pat.sz-z)<200))return;lastInc=clock;
  for(const c of[a,b])if(c&&c.e){c.free=Math.max(c.free||0,28);c.haz=28}if(WL&&me)return;
  const n0=near(x,z,3);if(!n0)return;const go=()=>Object.assign(pat,{st:0,t:0,sx:x,sz:z,pl:mine?1:0,n0,fld:makeField(n0.t<.5?n0.s.a:n0.s.b)});
  if(pat.on){if(!mine||pat.wr)return;go()}
  else{let best=null;for(let i=0;i<60&&!best;i++){const an=MR(0,6.283),rd=MR(130,200),l0=eH.get(Math.floor((x+Math.sin(an)*rd)/EC)*4096+Math.floor((z+Math.cos(an)*rd)/EC));if(!l0)continue;const [e,s_]=l0[Math.random()*l0.length|0];if(roads[e.road].ring||e.ow)continue;const o=along(e,s_,{});if(hyp(o.x-pl.x,o.z-pl.z)<90||gsLen(o.x,o.z)||tr.some(c=>c.on&&hyp(c.x-o.x,c.z-o.z)<9))continue;const g=(x-o.x)*o.fx+(z-o.z)*o.fz<0?-1:1,f=copOff(e.half);best={x:o.x-o.fz*g*f,z:o.z+o.fx*g*f,h:Math.atan2(o.fx*g,o.fz*g)}}
    if(!best)return;copMk(pat);Object.assign(pat,best,{on:true,v:6,vx:0,vz:0,w:0,free:0,dm:0,wr:0,wt:0,haz:0,rv:0,wn:0,y:0,of:2,mt:0,mx:best.x,mz:best.z});go();pat.c.gr.visible=true}
  if(mine){scn={x,z,t:0,w:0};say('Qəza oldu','Yol polisini gözlə, 100 m-dən uzağa getmə',2.8)}else if(me)say('Qəza oldu','Yol polisi hadisə yerinə gəlir',2.4)};
const scnStep=dt=>{if(!scn)return;if(WL||!GZ()||mode=='yaris'){scn=null;return}const d=hyp(scn.x-pl.x,scn.z-pl.z);scn.t+=dt;if(d>SCR){const w=pat.on&&!pat.wr&&hyp(pat.x-pl.x,pat.z-pl.z)<260?pat:null;const ft=foot;foot=null;addStar(1,'Qəza yerindən qaçdın','',w,'flee');foot=ft;return}
  if(d>60&&!scn.w){scn.w=1;say('Qəza yerindən uzaqlaşma','100 m-i keçsən polis təqib edəcək',2.2)}if(d<45)scn.w=0;if(!pat.on||!pat.pl||scn.t>130)scn=null};
const patEnd=()=>{pat.on=false;pat.wr=0;pat.free=0;pat.haz=0;if(pat.c){pat.c.gr.position.set(1e5,0,1e5);sirenF(pat.c,false,0)}};
const patStep=dt=>{if(!pat.on)return;if(mode=='yaris'){patEnd();return}if(pat.wr){if(wrStep(pat,dt))patEnd();return}pat.t+=dt;pat.ff+=dt;const d=hyp(pat.sx-pat.x,pat.sz-pat.z);
  if(pat.free>0)uFree(pat,dt);else if(pat.st==1){pat.v=pat.vx=pat.vz=pat.w=0;if(pat.t>(pat.pl?10:22)){pat.st=2;pat.t=0;pat.fld=null;if(pat.pl&&scn){scn=null;ding(523,659);say('Yol polisi qəzanı rəsmiləşdirdi','Gedə bilərsən',2.4)}pat.pl=0}}
  else{const n=near(pat.x,pat.z,3);if(!n){patEnd();return}const go=pat.st==0,P=rPath(n,pat.fld,40+pat.v*pat.v/12,Math.sin(pat.h),Math.cos(pat.h),go?pat.n0:null);pSum(P);
    if(go){const D=P.end?P.len:99;uFollow(pat,dt,P,n.s.half,copOff(n.s.half),Math.min(17,Math.max(0,(D-10)*.7)));pat.wq=pat.v<.8&&d<60?(pat.wq||0)+dt:0;if(d<16&&pat.v<.6||P.end&&D<13&&pat.v<.6||pat.wq>5||pat.t>26&&d<60||pat.t>60){pat.st=1;pat.t=0}else uStuck(pat,dt,d>25)}
    else{uFollow(pat,dt,P,n.s.half,copOff(n.s.half),12);const q=hyp(pat.x-pl.x,pat.z-pl.z);if(q>320||pat.t>18&&q>110&&!inView(pat.x,1,pat.z,3)){patEnd();return}uStuck(pat,dt,1)}
    for(const c of tr)if(go&&c.on&&!c.park){const ex=c.x-pat.x,ez=c.z-pat.z;if(Math.abs(ex)<32&&Math.abs(ez)<32&&ex*Math.sin(pat.h)+ez*Math.cos(pat.h)>0)c.yl=2.5}}
  uHits(pat,dt);if(!pat.on)return;sirenF(pat.c,pat.st<2,pat.ff);poseCar(pat.c,pat.x,pat.z,pat.h,pat.v,clamp(pat.w*-.25,-.45,.45),dt);pat.y=pat.c.ey};
/* yerində qalan maşın geri verir; bir neçə dəfə alınmasa və gözdən uzaqdırsa başqa yoldan gəlir */
const uStuck=(u,dt,on)=>{u.mt+=dt;if(u.mt<2.5)return;if(on&&!(u.rv>0)&&hyp(u.x-u.mx,u.z-u.mz)<3){u.stk=(u.stk||0)+1;u.rv=1.5;u.rs=Math.random()<.5?-1:1}else if(hyp(u.x-u.mx,u.z-u.mz)>12)u.stk=0;u.mt=0;u.mx=u.x;u.mz=u.z};
const unitStep=(u,dt)=>{u.t+=dt;u.ff+=dt;const d=hyp(pl.x-u.x,pl.z-u.z),ps=hyp(pl.vx,pl.vz),fx=Math.sin(pl.h),fz=Math.cos(pl.h),ahead=(u.x-pl.x)*fx+(u.z-pl.z)*fz,lat=-(u.x-pl.x)*fz+(u.z-pl.z)*fx;
  if(u.blk){if(u.free>0)uFree(u,dt);else u.v=u.vx=u.vz=u.w=0;uHits(u,dt);if(ahead<-140||d>520){uOff(u);return d}sirenF(u.c,!u.wr,u.ff+u.ix*.3);poseCar(u.c,u.x,u.z,u.h,0,0,dt);u.y=u.c.ey;return d}
  if(u.free>0)uFree(u,dt);
  else{const n=near(u.x,u.z,3),m=near(pl.x,pl.z,3),top=Math.min(42+WL,(foot?40:pl.max||60)*(.8+WL*.03)),gap=8+u.ix*1.5,same=Math.cos(u.h-pl.h);u.sP=0;/* geridə qalan güclü qaz verir, amma döngələrdə yenə yavaşlayır */u.bo=d>75;
    if(!n||!m){copPlace(u,170,260);return d}
    if(d<55&&(m.e>1.5||foot)&&losB(u.x,u.z,pl.x,pl.z)&&(m.e>1.5||d<18)){/* oyunçu yoldan çıxıb: görürsə birbaşa, yavaş yaxınlaşır */copDrive(u,dt,pl.x,pl.z,Math.min(ps<4?12:ps+3,Math.max(0,(d-gap)*.8+ps*.8)))}
    else if(ahead>5&&d<60&&same>.3&&Math.abs(lat)<m.s.half*2&&ps>3){/* qabaqdadır: önünü kəsib yavaşlayır */const P=pSum(rPath(n,null,50+u.v*u.v/12,Math.sin(u.h),Math.cos(u.h))),h=pDir(P,2,3);uFollow(u,dt,P,n.s.half,-(pl.x-n.x)*Math.cos(h)+(pl.z-n.z)*Math.sin(h),Math.max(0,Math.min(ps-2.5,(ahead-7)*.9)),1)}
    else{const P=rPath(n,PF,60+u.v*u.v/11,0,0,m);pSum(P);const D=P.end?P.len:1e3;let vm=top,want=copOff(n.s.half),nr=0;
      if(D<90){const h=pDir(P,P.len,4),co=Math.cos(pl.h-h),lp=-(pl.x-m.x)*Math.cos(h)+(pl.z-m.z)*Math.sin(h),lm=m.s.half-1.4;nr=D<60;
        if(ps<4)vm=Math.max(0,(D-gap)*.85);
        else if(co<-.3){/* üz-üzə gəlir: yavaşlayıb yolu kəsir, sürətlə üstünə getmir */vm=Math.min(vm,D<12+ps*1.1?0:13);u.sP=0}
        else{vm=Math.min(vm,ps+4+Math.max(0,D-18)*.55);if(D<26){const sd=u.ix?(u.ix%2?-1:1):lat>=0?1:-1,w=[sd,-sd].map(q=>lp+q*3.5).find(x=>Math.abs(x)<=lm);if(w!==undefined){want=w;u.sP=1}else{want=lp;vm=Math.min(vm,Math.max(0,ps+(D-10)*.6))}}}
        /* yol oyunçudan sonra da davam edir: döngəni qabaqcadan görür */
        if(ps>4&&co>-.3){const Q=rPath(m,null,40+u.v*u.v/11,fx,fz);for(let i=1;i<Q.length;i++)P.push(Q[i])}}
      uFollow(u,dt,P,n.s.half,want,vm,nr)}
    uStuck(u,dt,d>18||ps>4);if(u.stk>2&&d>70&&!inView(u.x,1,u.z,3)||d>700){copPlace(u,170,260);return d}}
  uHits(u,dt);for(const c of tr)if(c.on&&!c.park){const ex=c.x-u.x,ez=c.z-u.z;if(Math.abs(ex)<65&&Math.abs(ez)<65){const su=Math.sin(u.h),cu=Math.cos(u.h),f=ex*su+ez*cu,l=-ex*cu+ez*su,vl=-(c.vx||0)*cu+(c.vz||0)*su;if(f>0&&f<45)c.yl=2.5;/* kəsişən yoldan gələn maşın sirenaya yol verir */if(f>4&&f<12+u.v*1.6&&Math.abs(l)>c.hl+2&&Math.abs(l)<26&&vl*l<0&&Math.abs(vl)>Math.abs(c.v||0)*.6&&!(c.free>0))c.yc=.3}}
  sirenF(u.c,!u.wr,u.ff+u.ix*.3);poseCar(u.c,u.x,u.z,u.h,u.v,clamp(u.w*-.25,-.45,.45),dt);u.y=u.c.ey;return d};
const leaveStep=(u,dt)=>{u.lt-=dt;u.ff+=dt;if(u.free>0)uFree(u,dt);else{const n=near(u.x,u.z,3);if(!n){uOff(u);return}uFollow(u,dt,rPath(n,u.fld,40+u.v*u.v/11,Math.sin(u.h),Math.cos(u.h)),n.s.half,copOff(n.s.half),u.lt>27?8:15);uStuck(u,dt,1)}uHits(u,dt);if(!u.lv)return;sirenF(u.c,false,0);poseCar(u.c,u.x,u.z,u.h,u.v,clamp(u.w*-.25,-.45,.45),dt);u.y=u.c.ey;const d=hyp(u.x-pl.x,u.z-pl.z);if(d>170||u.lt<0&&d>60&&!inView(u.x,1,u.z,3))uOff(u)};
const roadblock=()=>{const fx=Math.sin(pl.h),fz=Math.cos(pl.h),D=MR(230,300),n=near(pl.x+fx*D,pl.z+fz*D,4);if(!n||n.e>2||gsLen(n.x,n.z))return;const s_=n.s,dx=s_.bx-s_.ax,dz=s_.bz-s_.az,L=hyp(dx,dz)||1,ux=dx/L,uz=dz/L,h=Math.atan2(ux,uz)+Math.PI/2;
  const fr=CU.filter(u=>!u.act&&!u.lv&&u!==cop).slice(0,2);if(fr.length<2)return;const w=s_.half*.45;fr.forEach((u,i)=>{uOn(u,1);const o=(i?1:-1)*w;Object.assign(u,{x:n.x-uz*o,z:n.z+ux*o,h:h+(i?.35:-.35),v:0,vx:0,vz:0,w:0})});Wrb=0;say('Yol bloku!','Polis qabaqda yolu bağlayıb',2.2)};
let spdT=0;const copStep=dt=>{CUA=UNP.filter(u=>u===pat?u.on:u.act||u.lv);if(!GZ()){if(WL||CU.some(u=>u.act||u.lv))copEnd(1);return}
  if(Wcd>0)Wcd-=dt;scnStep(dt);for(const u of CU){if(u.wr&&!u.blk&&u.act){if(wrStep(u,dt))uOff(u)}else if(u.lv)leaveStep(u,dt)}
  /* polisin yanında kobud sürət həddi pozuntusu */
  if(!WL&&!foot&&(spdT-=dt)<0){spdT=.3;const r=pl.n&&roads[pl.n.s.road],v=Math.abs(pl.vf);if(v>25&&(!r||v*3.6>roadLim(r)+25)&&!camExempt()){const w=copSees(45);if(w)addStar(1,'Polisin yanında sürət həddini aşdın','',w,spdVio(Math.floor(v*3.6-(r?roadLim(r):60)))||'s2')}}
  balStep(dt);if(!WL){starsHud();return}
  Wrb+=dt;Wsp-=dt;PFt-=dt;if(PFt<=0||!PF){PFt=.8;const n=near(pl.x,pl.z,3);if(n)PF=makeField(n.t<.5?n.s.a:n.s.b)}
  const need=CHN[WL];let nC=CU.filter(u=>u.act&&!u.blk&&!u.wr).length;
  if(nC<need&&Wsp<=0){const lv=CU.filter(u=>u.lv&&!u.wr).sort((a,b)=>hyp(a.x-pl.x,a.z-pl.z)-hyp(b.x-pl.x,b.z-pl.z))[0];if(lv){lv.lv=0;lv.act=1;lv.t=0;nC++}else{let u=CU.find(u=>!u.act&&!u.lv);if(!u&&nC==0)u=CU.filter(u=>u.wr).sort((a,b)=>b.wt-a.wt)[0];if(u){uOn(u,0);copPlace(u,150+u.ix*20,240+u.ix*30);nC++}}Wsp=nC>=need?3:.4}
  let dmin=1e9,see=false;for(const u of CU)if(u.act&&(!u.wr||u.blk)){const d=unitStep(u,dt);if(!u.act||u.wr||u.blk)continue;if(d<dmin)dmin=d;if(!see&&uSee(u))see=true}Wd=dmin;
  if(!WL)return;Wun=see?0:Wun+dt;if(see)WT+=dt;
  if(WL>=3&&Wrb>32&&!CU.some(u=>u.blk))roadblock();
  // uzun təqib səviyyəni artırır
  if(WT>45&&WL<5&&dmin<220){WL++;WT=0;say('Təqib güclənir','Axtarış səviyyəsi: '+'★'.repeat(WL),2.4)}
  const ps=hyp(pl.vx,pl.vz);if(dmin<60&&ps>8&&!foot)Wfl+=dt;
  if(dmin<14&&ps<2.5){Wcat+=dt;if(Wcat>2){if(Wfl>6)Wvio.add('run');if(Wbal)Wvio.delete('gen');const b0=bal();let fn=penal(Wvio),b1=bal(),t='Cərimə: '+fn+' ₼'+(b1>b0?', +'+(b1-b0)+' bal ('+b1+' / '+BALM+')':'');
    if(b1>=BALM){pay(BALX);cfg.vio.unshift(['327.7',b1+' bal: əlavə cərimə, ballar sıfırlandı',BALX,-b1]);cfg.vio.length=Math.min(8,cfg.vio.length);cfg.bal=0;t=(fn?t+'. ':'')+b1+' bal üçün əlavə '+BALX+' ₼. Ballar sıfırlandı'}
    save();chaseLeave();ding(392,330);say('Saxlanıldın',t,b1>=BALM?4:3.2);return}}else Wcat=Math.max(0,Wcat-dt);
  /* polis görmürsə təqib dayanır: uzaqlaşanda tez, yaxında gizlənəndə bir az gec */
  if(dmin>280&&nC)Wfar+=dt;else Wfar=Math.max(0,Wfar-dt*.5);if(Wfar>4+WL*1.5||Wun>16+WL*4){chaseLeave();ding(784,988);say('Polisdən yayındın','Səni görmürlər, axtarış dayandırıldı',2.6)}
  starsHud()};
/* ---------- SƏS ---------- */
let ac,eng,eng2,eg,ef,skG,hG;
const audio=()=>{if(ac){ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();const cmp=ac.createDynamicsCompressor();cmp.connect(ac.destination);audio.comp=cmp;const o=ac.createGain();o.gain.value=(cfg.vS??80)/100;o.connect(cmp);audio.sfx=o;audio.out=o;eg=ac.createGain();eg.gain.value=0;ef=ac.createBiquadFilter();ef.type='lowpass';ef.frequency.value=500;ef.Q.value=2.2;const ws=ac.createWaveShaper();audio.ws=ws;ws.connect(ef);ef.connect(eg);eg.connect(o);eng=ac.createOscillator();eng.type='sawtooth';eng2=ac.createOscillator();eng2.type='square';const g1=ac.createGain();g1.gain.value=.7;eng.connect(g1);g1.connect(ws);const g2=ac.createGain();g2.gain.value=.45;eng2.connect(g2);g2.connect(ws);audio.e3=ac.createOscillator();audio.e3.type='sine';const g3=ac.createGain();g3.gain.value=.6;audio.e3.connect(g3);g3.connect(ef);eng.start();eng2.start();audio.e3.start();
  const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;audio.nb=b;const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=3;skG=ac.createGain();skG.gain.value=0;s.connect(f);f.connect(skG);skG.connect(o);s.start();{const n=ac.createBufferSource();n.buffer=b;n.loop=true;const q=ac.createBiquadFilter();q.type='bandpass';q.Q.value=1.4;audio.inF=q;audio.inG=ac.createGain();audio.inG.gain.value=0;n.connect(q);q.connect(audio.inG);audio.inG.connect(o);n.start()}
  hG=ac.createGain();hG.gain.value=0;hG.connect(o);for(const q of[392,494]){const h=ac.createOscillator();h.type='sawtooth';h.frequency.value=q;h.connect(hG);h.start()}}catch(e){ac=null}};
const noise=(v,t,f)=>{if(!ac||!cfg.snd)return;const s=ac.createBufferSource();s.buffer=audio.nb;const g=ac.createGain(),q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);s.connect(q);q.connect(g);g.connect(audio.out);s.start(0,Math.random()*.5);s.stop(ac.currentTime+t)};
const ring=(f,v,t)=>{if(!ac||!cfg.snd)return;const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,ac.currentTime);o.frequency.exponentialRampToValueAtTime(f*.82,ac.currentTime+t);g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g);g.connect(audio.out);o.start();o.stop(ac.currentTime+t)};
const ding=(...n)=>{if(!ac||!cfg.snd)return;n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(audio.out);o.start(t);o.stop(t+.4)})};
const EP={bsed:[6,750,6800,6,3],lux:[8,650,6000,8,2],mini:[0,900,6000,0,1],bus:[6,600,2500,6,6],sedan:[6,750,6800,6,3],taksi:[4,800,6000,5,5],kupe:[8,850,7600,6,7],jiquli:[4,850,6000,4,9],suv:[6,700,6200,6,4],hecbek:[4,900,5200,0,1.5],pikap:[6,700,4400,6,8],miniven:[4,750,4800,6,5],polis:[6,750,6800,6,3],f1:[6,4200,12500,8,5]};
for(const k in XM)EP[k]=XM[k][9][0]?XM[k][9]:EP.mini;EP.busE=[0,500,3800,0,.6];for(const k in MT)EP[k]=MT[k][8];for(const k in YUK)EP[k]=EP.bus;
const curve=k=>{const n=512,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c};
const sound=()=>{if(!ac||!pl)return;const on=state=='play'&&cfg.snd&&!foot,t=ac.currentTime,v=Math.abs(pl.vf||0),gas=inp.gas||0,key=mode=='yaris'||SPEC[curK||cfg.car]?.team?'f1':(curK||cfg.car),ep=EP[key]||EP.sedan,[cy,idle,red,G_,dist]=ep;
  if(audio.ek!==key){audio.ek=key;audio.ws.curve=curve(dist);pl.gear=1}
  let rpm;if(!G_){rpm=idle+(red-idle)*clamp(v/pl.max*.8+gas*.35,0,1)}else{const top=i=>pl.max*(i/G_)**.82;let g=pl.gear||1;if(g<G_&&v>top(g)*.93)g++;else if(g>1&&v<top(g-1)*.62)g--;if(g!==pl.gear){pl.gear=g;pl.shift=.12}pl.shift=Math.max(0,(pl.shift||0)-1/60);rpm=idle+(red-idle)*clamp(v/top(g),0,1)*(g>1?1:1)+(v<2?gas*(red-idle)*.45:0);if(g>1)rpm=Math.max(rpm,idle+(red-idle)*.38);if(pl.shift>0)rpm*=.86}pl.rpm=rpm;
  const f=rpm/60*cy/2;eng.frequency.setTargetAtTime(f,t,.035);eng2.frequency.setTargetAtTime(f*.5,t,.035);audio.e3.frequency.setTargetAtTime(f*.25,t,.05);ef.frequency.setTargetAtTime(160+f*2.6+gas*900*(key=='f1'?2:1),t,.06);
  eg.gain.setTargetAtTime(on?((key=="hecbek"?.035:.05)+gas*.055*(.6+.4*rpm/red))*.45:0,t,.06);audio.inF.frequency.setTargetAtTime(f*3.5,t,.05);audio.inG.gain.setTargetAtTime(on?gas*.022*rpm/red:0,t,.06);skG.gain.setTargetAtTime(on&&pl.slip>3.5?Math.min(.15,(pl.slip-3)*.022):0,t,.05);const pz=isSir(curK||cfg.car);hG.gain.setTargetAtTime(on&&mode!='yaris'&&!pz&&(inp.horn||inp.thn)?.09:0,t,.015);
  if(!audio.sir){const o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type='sawtooth';f.type='lowpass';f.frequency.value=2200;g.gain.value=0;o.connect(f);f.connect(g);g.connect(audio.out);o.start();audio.sir={o,g,f}}
  // polis sireni: ən yaxın aktiv polis maşınına görə; yaxında güclü, uzaqda zəif və boğuq (məsafə ilə səs ~1/d^1.6 azalır)
  let cd=1e9;for(const u of CU)if(u.act&&!u.wr)cd=Math.min(cd,hyp(u.x-pl.x,u.z-pl.z));for(const a of AMBC)if(a.on&&a.em&&!(a.free>0))cd=Math.min(cd,20+hyp(a.x-pl.x,a.z-pl.z)*1.8);const sk=cd<9e8?clamp((35/Math.max(cd,35))**1.6,0,1)*(cd<600?1:0):0,sv=on&&mode!='yaris'?Math.max(.085*sk,pz&&(inp.horn||inp.thn)?.07:0):0;audio.sir.g.gain.setTargetAtTime(sv,t,.08);audio.sir.f.frequency.setTargetAtTime(pz&&(inp.horn||inp.thn)?2200:700+1500*Math.sqrt(sk),t,.1);if(sv)audio.sir.o.frequency.setTargetAtTime(cd<9e8&&!(pz&&(inp.horn||inp.thn))?(t%1.2<.6?720:960):(curK||cfg.car)=='tyard'?(t%1.1<.55?700:940):650+330*(.5+.5*Math.sin(t*5)),t,.03)};

/* ---------- RADİO: açıq lisenziyalı (CC BY) real mahnılar, music/ qovluğunda; müəlliflər və lisenziyalar CREDITS.md-də ---------- */
const RADIO=[{n:'Radio sönülü'},
 {n:'Bakı FM',dj:'DJ Murad',dg:'m',tg:'Gecə-gündüz enerji!',jk:['Səsi artırın, Alov qüllələri də bizimlə yanır!','Bu ritm F1 bolidindən də sürətlidir.','Bakı gecəsi, açıq pəncərə, yaxşı musiqi.'],
  tr:[['music/morning-cruise.mp3','Morning Cruise','Jens Kiilstofte'],['music/aduro.mp3','Aduro','Jens Kiilstofte'],['music/sunday.mp3','Sunday','cdk'],['music/syntheticity.mp3','Syntheticity','Tanner Helland'],['music/thugs.mp3','Thugs','Tanner Helland'],['music/defiance.mp3','Defiance','Tanner Helland'],['music/king-of-the-desert.mp3','King of the Desert','Tanner Helland'],['music/clowns.mp3','Clowns','Tanner Helland'],['music/find-you.mp3','Find You','Tanner Helland'],['music/deeper.mp3','Deeper','Tanner Helland']]},
 {n:'Xəzər FM',dj:'Səbinə',dg:'f',tg:'Yol boyu sakit və gözəl melodiyalar.',jk:['Xəzər sahilində gün batır, siz də bizimləsiniz.','Uzun yol, gözəl melodiya, daha nə lazımdır?','Bulvarda gəzinti kimi rahat bir musiqi.'],
  tr:[['music/familiar-roads.mp3','Familiar Roads','Tanner Helland'],['music/crossroads.mp3','Crossroads','Tanner Helland'],['music/deserve-to-be-loved.mp3','Deserve to be Loved','Tanner Helland'],['music/daybreak.mp3','Daybreak','Tanner Helland'],['music/from-here.mp3','From Here','Tanner Helland'],['music/faith.mp3','Faith','Tanner Helland'],['music/leaving-millie.mp3','Leaving Millie','Tanner Helland'],['music/destiny.mp3','Destiny','Tanner Helland'],['music/a-memory-away.mp3','A Memory Away','Tanner Helland'],['music/lost-islands.mp3','Lost Islands','Tanner Helland']]}];
// 'Mənim musiqim' (telefondakı fayllar) Vusalın istəyi ilə radiodan çıxarıldı: radio yalnız oyunun öz mahnılarını çalır
for(const s of RADIO)if(s.tr)s.songs=s.tr.map(t=>t[1]);
// öz mahnılarım: telefondakı/kompüterdəki səs fayllarını seçib oyunda çal (fayllar heç yerə göndərilmir)
const own={el:null,src:null,list:[],i:0,pick(){const f=$('ownFiles');if(f){f.value='';f.click()}},play(){if(!this.list.length)return;if(!this.el){this.el=new Audio();this.el.onended=()=>{this.i=(this.i+1)%this.list.length;this.play()}}if(!this.src&&ac&&radio.g){this.src=ac.createMediaElementSource(this.el);this.src.connect(radio.g)}const it=this.list[this.i];if(this.el.src!=it.u)this.el.src=it.u;this.el.play().catch(()=>{});if(state=='play')say('📻 Mənim musiqim','«'+it.n+'»',2.2)},stop(){if(this.el)this.el.pause()}};
const radio={i:0,song:0,g:null};
const radioInit=()=>{radio.g=ac.createGain();radio.g.gain.value=0;radio.g.connect(audio.comp)};
// stansiya mahnıları: bir Audio elementi, mahnı bitəndə növbəti başlayır, DJ girişin üstündən danışır
const trk={el:null,src:null,st:-1,
  load(st,off){if(!this.el){this.el=new Audio();this.el.preload='auto';this.el.onended=()=>this.next()}if(!this.src&&ac&&radio.g){this.src=ac.createMediaElementSource(this.el);this.src.connect(radio.g)}
    const t=st.tr[radio.song%st.tr.length];this.st=radio.i;this.el.src=t[0];if(off){const e=this.el,f=()=>{e.removeEventListener('loadedmetadata',f);if(isFinite(e.duration))e.currentTime=e.duration*off};e.addEventListener('loadedmetadata',f)}this.el.play().catch(()=>{});if(state=='play')say('📻 '+st.n,'«'+t[1]+'», '+t[2],2.6)},
  next(){const st=RADIO[radio.i];if(!st.tr||this.st!=radio.i)return;const pv0=st.songs[radio.song%st.songs.length];radio.song++;this.load(st,0);if(state=='play')djSong(st,pv0,st.songs[radio.song%st.songs.length])},
  stop(){if(this.el)this.el.pause();this.st=-1}};
const radioSet=i=>{if(!ac)audio();if(!ac)return;if(!radio.g)radioInit();
  radio.i=(i+RADIO.length)%RADIO.length;cfg.radio=radio.i;save();dj.stop();trk.stop();if(RADIO[radio.i].own){if(!own.list.length){say('📻 Mənim musiqim','Mahnı fayllarını seç (mp3, m4a...)',3);own.pick()}else own.play();noise(.06,.18,3000);return}own.stop();const st=RADIO[radio.i];
  if(st.tr){radio.song=Math.random()*st.tr.length|0;trk.load(st,Math.random()*.5);djStation(st)}else say('📻 '+st.n,'',2.2);noise(.06,.18,3000)};
const radioTick=()=>{if(!ac||!radio.g)return;const st=RADIO[radio.i],on=state=='play'&&cfg.snd&&(st.tr||st.own)&&mode!='yaris'&&mode!='mek'&&!foot;if(st.own){if(own.el){if(on&&own.el.paused&&own.list.length&&!own.el.ended)own.el.play().catch(()=>{});else if(!on&&!own.el.paused)own.el.pause()}}
  else if(st.tr&&trk.el&&trk.st==radio.i){if(on&&trk.el.paused&&!trk.el.ended)trk.el.play().catch(()=>{});else if(!on&&!trk.el.paused)trk.el.pause()}
  dj.tick(1/60,on&&!st.own);radio.g.gain.setTargetAtTime(on?.7*(cfg.vR??80)/100*(dj.on?.3:1):0,ac.currentTime,dj.on?.25:.4)};
// DJ və yol xəbərləri: brauzerin danışıq səsi (az-AZ, yoxdursa tr-TR), mətn həmişə ekranda (#dj)
const azN=n=>{n=Math.round(n);if(n==0)return'sıfır';const B=['','bir','iki','üç','dörd','beş','altı','yeddi','səkkiz','doqquz'],O=['','on','iyirmi','otuz','qırx','əlli','altmış','yetmiş','səksən','doxsan'],w=[];
  if(n>=1000){const k=n/1000|0;w.push(k>1?azN(k)+' min':'min');n%=1000}if(n>=100){const y=n/100|0;w.push(y>1?B[y]+' yüz':'yüz');n%=100}if(n>=10){w.push(O[n/10|0]);n%=10}if(n)w.push(B[n]);return w.join(' ')};
const djSpk=s=>s.replace(/(\d{1,2}):(\d{2})/g,(_,h,m)=>azN(+h)+(+m?' '+azN(+m):'')).replace(/\d+/g,d=>azN(+d)).replace(/[«»"]/g,'').replace(/₼/g,' manat');
const djTr=s=>s.replace(/ə/g,'e').replace(/Ə/g,'E').replace(/x/g,'h').replace(/X/g,'H').replace(/q/g,'g').replace(/Q/g,'G');
const pk=a=>a[Math.random()*a.length|0];
const dj={q:[],on:false,t:0,ut:null,voice:null,vl:'',n:0,last:-1,nw:0,
  pickV(){const S=window.speechSynthesis;if(!S)return;const V=S.getVoices();const f=p=>V.find(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(p));const v=f('az')||f('tr');this.voice=v||null;this.vl=v?v.lang.slice(0,2).toLowerCase():''},
  stop(){this.q=[];this.on=false;this.t=0;if(window.speechSynthesis)speechSynthesis.cancel();const e=$('dj');if(e)e.classList.remove('on')},
  add(st,lines){if(!st||(cfg.dj??0)==2)return;for(const l of lines)if(l)this.q.push({st:st.n,who:st.dj,t:l});},
  next(){const it=this.q.shift();if(!it){this.on=false;const e=$('dj');if(e)e.classList.remove('on');return}this.on=true;const e=$('dj');if(e){e.innerHTML='';const b=document.createElement('b');b.textContent=it.st+(it.who?' · '+it.who:'');e.append(b,document.createTextNode(it.t));e.classList.add('on')}
    this.t=1.2+it.t.length*.065;const S=window.speechSynthesis;if(!S||(cfg.dj??0)==1)return;if(!this.voice)this.pickV();if(!this.voice)return;
    let s=djSpk(it.t);if(this.vl=='tr')s=djTr(s);const u=new SpeechSynthesisUtterance(s);u.voice=this.voice;u.lang=this.voice.lang;u.rate=this.vl=='tr'?1.02:1;const f=RADIO.find(r=>r.n==it.st);u.pitch=f&&f.dg=='f'?1.12:.92;u.volume=clamp((cfg.vR??80)/100,0,1);
    u.onend=u.onerror=()=>{if(this.ut===u)this.t=Math.min(this.t,.35)};this.ut=u;this.t=Math.max(this.t,4)+12;S.speak(u)},
  tick(dt,on){if(!on){if(this.on||this.q.length)this.stop();return}if(this.on){this.t-=dt;if(this.t<=0)this.next()}else if(this.q.length)this.next()}};
if(window.speechSynthesis){dj.pickV();speechSynthesis.onvoiceschanged=()=>dj.pickV()}
const djHour=()=>cfg.tod=='real'?dayH:{gun:13,axsam:19,gece:23.5}[cfg.tod]??13;
const djHM=()=>{const h=djHour();return String(h|0).padStart(2,'0')+':'+String((h%1*60)|0).padStart(2,'0')};
const djPart=h=>h<5?'gecə':h<11?'səhər':h<14?'günorta':h<17?'gündüz':h<21?'axşam':'gecə';
const djRoads=[...new Set(roads.filter(r=>!r.ru&&!r.ring&&r.w>=22).map(r=>r.name))];
const djRB=RBS.map(r=>r.name||r[2]).filter(Boolean);
const djNear=()=>{if(!pl)return null;let b=null,bd=1e9;for(const p of PLACES){const d=hyp(p.x-pl.x,p.z-pl.z);if(d<bd){bd=d;b=p}}return bd<900?b:null};
const djMyRoad=()=>{const n=pl&&pl.n;return n&&n.e<14&&roads[n.s.road]&&!roads[n.s.road].ring?roads[n.s.road].name:null};
const djJam=()=>{const h=djHour(),rush=h>=7.5&&h<10||h>=17&&h<20,night=h>=23||h<6,out=[];
  if(night)return['Gecə saatlarıdır, şəhər yolları demək olar ki, boşdur. Amma sürət həddini unutmayın, kameralar gecə də işləyir.'];
  const R=[...djRoads].sort(()=>Math.random()-.5),my=djMyRoad();if(my&&!R.slice(0,2).includes(my))R.unshift(my);
  const bad=rush?['sıx tıxac var, hərəkət çox ləngdir','maşınlar addım-addım irəliləyir','tıxac təxminən 2 kilometrə uzanıb']:['bir az sıxlıq var','hərəkət bir qədər ləngdir'],ok=['hərəkət sərbəstdir','yol açıqdır, sıxlıq yoxdur'];
  const dir=['şəhər mərkəzinə doğru','mərkəzdən çıxış istiqamətində','hər iki istiqamətdə'];
  const w1=pk(rush?bad:Math.random()<.5?bad:ok);out.push(R[0]+' boyunca '+pk(dir)+' '+w1+'.');
  if(R[1])out.push(R[1]+' tərəfdə isə '+pk((rush&&Math.random()<.6?bad:ok).filter(x=>x!=w1))+'.');
  if(djRB.length)out.push(pk(djRB)+' ətrafında '+(rush?'sıxlıq müşahidə olunur':'vəziyyət sakitdir')+'.');
  if(rush)out.push(h<12?'Səhər pik saatıdır, işə tələsənlər bir az tez çıxsın.':'Axşam pik saatıdır, evə tələsməyin, təhlükəsizlik vacibdir.');
  return out};
const djEvents=()=>{const o=[];if(GZ()&&WL>=3)o.push('Təcili xəbər: polis '+(djMyRoad()||'şəhərin bir neçə küçəsində')+' yaxınlığında yol postları qurub. Axtarılan sürücü hələ tutulmayıb.');else if(GZ()&&WL>0)o.push('Polis maşınları siren çalaraq kiminsə arxasınca düşüb. Yol verin, ehtiyatlı olun.');
  if(Math.random()<.4)o.push(pk(['Xatırladırıq: avtobus zolaqlarına girməyin, kameralar 100 manat cərimə yazır.','Azadlıq prospektində tramvay xətti işləyir, relslərə diqqət edin.','Piyada keçidlərində piyadalara yol verin.']));return o};
const djChat=(st)=>{const h=djHour(),p=djPart(h),o=[],v=pl?hyp(pl.vx,pl.vz):0,np=djNear();
  if(Math.random()<.5)o.push('Saat '+djHM()+'. '+pk(p=='səhər'?['Sabahınız xeyir, Bakı!','Səhər çayınızı içdinizmi? Biz musiqi ilə oyadırıq.']:p=='gecə'?['Gecəniz xeyrə qalsın.','Gecə sürücülərinə salamlar, yolunuz işıqlı olsun.']:p=='axşam'?['Axşamınız xeyir!','Bulvarda gün batır, siz də bizimləsiniz.']:['Günortanız xeyir!','Bakıda gün davam edir, biz də.']));
  if(np&&Math.random()<.5)o.push(pk(['Bu dəqiqə '+np.name+' tərəfdən də bizi dinləyirlər, salam olsun!',np.name+' yaxınlığındakı dinləyicilərə xüsusi salam.']));
  if(v>33)o.push('Bir az yavaş, dostum! Bakı yolları qaçmır.');else if(pl&&GZ()&&pl.fuel<.2)o.push('Yanacaq azalıbsa, ən yaxın YDM-ə baş çəkin, xəritədə göstərilir.');else if(pv&&pv.dmg>45)o.push('Maşınınız bir az əzilibsə, mavi lövhəli servis məntəqələri sizi gözləyir.');
  if(Math.random()<.35)o.push(pk(st.jk||['Xəzri əsəndə bizi dinləyin, külək də ritmə uyğun əsir.','Bu gün Bakıda neft qoxusu yox, musiqi qoxusu var.','Taksi sürücülərinə xüsusi salam, badımcanlar irəli!']));return o};
const djStation=st=>{if(!st||!st.tr)return;dj.stop();dj.n=0;const s=st.songs[radio.song%st.songs.length];dj.add(st,[pk(['Siz '+st.n+' dinləyirsiniz, mən '+st.dj+'.','Salam! Efirdə '+st.n+', mən '+st.dj+'.',st.n+'. '+st.tg])+' İndi efirdə «'+s+'» səslənir.'])};
const djNews=st=>{dj.add(st,[pk(['Yol xəbərləri. Saat '+djHM()+'.','İndi isə yollarda vəziyyət.']),...djJam(),...djEvents(),pk(['Yollarınız açıq olsun!','Təhlükəsiz sürün, biz musiqiyə qayıdırıq.'])]);dj.nw=0};
const djSong=(st,prev,nxt)=>{if(!st.tr)return;dj.n++;dj.nw++;if(dj.nw>=3){djNews(st);dj.add(st,['«'+nxt+'».']);return}if(Math.random()<.35)return;const o=[pk(['Bu «'+prev+'» idi.','«'+prev+'» səsləndi.','Gözəl idi, deyilmi? «'+prev+'».'])];if(Math.random()<.6)o.push(...djChat(st).slice(0,2));o.push(pk(['İndi isə «'+nxt+'».','Növbəti mahnı: «'+nxt+'».','Davam edirik, «'+nxt+'».']));dj.add(st,o)};

/* ---------- REJİMLƏR ---------- */
let job=null,money=0,trips=0,lapT=0,lapBest=0,laps=0,count=0,raceS=0,msgT=0,wrong=0;
const say=(a,b='',t=2)=>{const m=$('msg');m.textContent=a;if(b){const s=document.createElement('small');s.textContent=b;m.append(s)}m.classList.add('on');msgT=t*2};
const setTarget=p=>{target=p;field=p?makeField(p.v):null;beam.visible=!!p;if(p)beam.position.set(p.sx,0,p.sz)};
const reroute=()=>{if(mode=='mek'){route=MKT.route();return}if(mode=='yaris'){route=[];const i0=pl.ti||0;for(let i=1;i<46;i++){const p=TR.p[(i0+i)%TR.n];route.push({x:p.x+p.rx*p.o,z:p.z+p.rz*p.o,v:p.v})}return}
  if(!field){route=[];return}const n=near(pl.x,pl.z,3);if(!n){route=[];return}let v=n.s.ow||field.d[n.s.a]>=field.d[n.s.b]?n.s.b:n.s.a;route=[{x:n.x,z:n.z}];let g=0;while(v>=0&&g++<3500){route.push(V[v]);v=field.nx[v]}};
const vd=p=>{const n=near(pl.x,pl.z,3);return n&&field?n.s.ow?field.d[n.s.b]:Math.min(field.d[n.s.a],field.d[n.s.b]):hyp(p.x-pl.x,p.z-pl.z)};
const km=u=>{const m=u/S;return m>950?(m/1000).toFixed(1).replace('.',',')+' km':Math.round(m/50)*50+' m'};
const newJob=()=>{const c=PLACES.filter(p=>{const d=hyp(p.sx-pl.x,p.sz-pl.z);return d>120&&d<900}),a=(c.length?c:PLACES)[Math.random()*(c.length||PLACES.length)|0],f=makeField(a.v),d=PLACES.filter(p=>p!==a&&f.d[p.v]>600&&f.d[p.v]<2900),b=d[Math.random()*d.length|0];job={a,b,in:false,len:f.d[b.v]};setTarget(a);
  const n=near(a.sx,a.sz),s=n.s,l=hyp(s.bx-s.ax,s.bz-s.az),rx=-(s.bz-s.az)/l*(n.s.half+2.4),rz=(s.bx-s.ax)/l*(n.s.half+2.4);man.position.set(a.sx+rx,0,a.sz+rz);man.visible=true};
const place=(x,z,h)=>Object.assign(pl,{x,z,h,vx:0,vz:0,vf:0,st:0,slip:0,w:0,ks:0,daze:0,ac:0,sp:0,ws:0,y:deckY(x,z,h),sl:0});
const START_BACK=70,placeOn=(p,h)=>{const n=near(p.x,p.z,4),s=n.s;let a=Math.atan2(s.bx-s.ax,s.bz-s.az);if(Math.cos(a-h)<0)a+=Math.PI;const o=s.half>=12?s.half*.5:s.half<5?s.half*.5:s.half*.3;place(n.x-Math.cos(a)*o,n.z+Math.sin(a)*o,a)};
const mkPl=()=>{const f=mode=='yaris',c=SPEC[f?'formula':cfg.car],tp=f?TEAMS[cfg.team].tp:1;return{...c,max:c.max*tp,acc:c.acc*tp,brk:c.lat*1.25+8,x:0,z:0,h:0,vx:0,vz:0,w:0,vf:0,ti:0,bat:1,fuel:1,fc:c.fc||(c.team?1.8:{kupe:1.3,suv:1.2,polis:1.05,jiquli:.9}[cfg.car]||1)}};
let RB=null,LAPS=3,tw=0;const lt={T:0,n:-1};
const lights=n=>{if(n===lt.n)return;lt.n=n;const e=$('lights');e.hidden=n<0;e.innerHTML='<i></i>'.repeat(5);[...e.children].forEach((c,i)=>c.classList.toggle('on',i<n))};
const dropCar=()=>{if(pv){scene.remove(pv.gr);pv=null}};
const carCol=()=>{const c=SPEC[cfg.car].cols;return c[(cfg.cols[cfg.car]||0)%c.length]};
/* ---------- SON MÖVQE: gəzinti və karyerada yer, istiqamət, maşın, yanacaq və zədə yadda qalır; menyuda «Davam et» ---------- */
let posNew=false,posT=0;/* posNew: oyunçu menyuda maşını dəyişib, qaldığı yerdən seçdiyi maşınla davam edir */
const posOf=m=>{const s=(m=='gez'||m=='kar')&&cfg.pos&&cfg.pos[m];return s&&[s.x,s.z,s.h,s.y].every(Number.isFinite)&&(s.x-MX0)*(s.x-MX1)<0&&(s.z-MZ0)*(s.z-MZ1)<0?s:null};
const posMine=m=>m=='kar'&&!owns(cfg.car)?(owns(cfg.kcar)?cfg.kcar:'x_uni'):cfg.car,posJack=s=>s&&!posNew&&s.c==posMine(cfg.mode)&&s.k&&SPEC[s.k]?s.k:null;
const posSave=()=>{if(!GZ()||!pv||!pl||!['play','map','jobs'].includes(state))return;
  const q=foot&&foot.car,b=q||pl,r=(v,k)=>Math.round(v*k)/k,n=near(b.x,b.z,2);let car=q?q.car:pv,k=q?(q.k==cfg.car?null:q.k):curK,fuel=q?q.st.fuel:pl.fuel;
  /* iş maşını deyil, oyunçunun öz maşını saxlanır */if(kj&&kj.own){car=kj.own.pv;k=kj.own.k;fuel=kj.own.st.fuel}
  const s={x:r(b.x,100),z:r(b.z,100),h:r(b.h%(2*Math.PI),1e3),y:r(b.y||0,100),c:cfg.car,k:k||null,col:car.col,fuel:r(fuel??1,1e3),dmg:Math.round(car.dmg||0),n:n&&n.e<14?roads[n.s.road].name:''};
  if(foot)s.f=[r(pl.x,100),r(pl.z,100),r(pl.h%(2*Math.PI),1e3),r(pl.y||0,100)];
  if(!cfg.pos||typeof cfg.pos!='object')cfg.pos={};cfg.pos[mode]=s;save()};
/* saxlanan yer indi binanın və ya başqa maneənin içinə düşürsə, ən yaxın yola qoyulur */
const posPut=s=>{place(s.x,s.z,s.h);pl.y=surfY(s.x,s.z,s.y);const c=Math.sin(s.h),d=Math.cos(s.h);
  for(const o of colH.get(Math.floor(s.x/CC)*4096+Math.floor(s.z/CC))||[]){const b=o.b;if(b?Math.abs((s.x-b.x)*Math.cos(b.h)-(s.z-b.z)*Math.sin(b.h))<b.hw&&Math.abs((s.x-b.x)*Math.sin(b.h)+(s.z-b.z)*Math.cos(b.h))<b.hl&&Math.abs((o.y||0)-pl.y)<2:o.r&&hyp(s.x-o.x,s.z-o.z)<o.r&&Math.abs((o.y||0)-pl.y)<2){if(near(s.x,s.z,12))placeOn(s,s.h);return false}}return true};
const goTxt=()=>{const g=$('go'),w=$('goNew');if(g.disabled||state!='menu')return;const s=posOf(cfg.mode);w.hidden=!s;if(!s)return;g.textContent='Davam et';const e=document.createElement('small');e.textContent=[s.n,SPEC[posJack(s)||posMine(cfg.mode)]?.n].filter(Boolean).join(' · ');g.append(e)};
const start=(m,res)=>{mode=cfg.mode=m||cfg.mode;const rs=res?posOf(mode):null;if(mode=='kar'){kInit();if(!owns(cfg.car))cfg.car=owns(cfg.kcar)?cfg.kcar:'x_uni'}const rk=mode=='mek'?MKT.CAR:posJack(rs);posNew=false;posT=0;kj=null;kRel.length=0;save();audio();foot=null;curK=rk;walkM.count=0;if(humW)humCnt(humW,0);parkClear();setTimeout(footBtn,0);for(const r of rivals)scene.remove(r.c.gr);rivals=[];dropCar();pv=mode=='yaris'?mkCar('formula',TEAMS[cfg.team].c[0],{team:cfg.team,num:myDrv()[2]}):rk?mkCar(rk,mode=='mek'?0xf2f3f4:rs.col??SPEC[rk].cols?.[0]):mkCar(cfg.car,carCol(),carX(cfg.car));$('hrn').textContent=mode=='yaris'?'Boost':'Siqnal';$('tower').hidden=mode!='yaris';$('fuel').hidden=!GZ();limHud(0);$('bJob').hidden=mode!='kar';$('bRadio').hidden=mode=='yaris'||mode=='mek';if(mode!='yaris'&&mode!='mek'&&cfg.radio&&ac&&!radio.g)radioSet(cfg.radio);lights(-1);$('keys').textContent=mode=='mek'?'Oxlar və ya WASD sür, Z sol siqnal, V sağ siqnal, B kəmər, Boşluq əl əyləci, X arxaya bax, C kamera, T yenidən':mode=='yaris'?'Oxlar və ya WASD sür, H və ya Shift boost, C kamera, M xəritə, T yola qayıt':'Oxlar və ya WASD sür, Boşluq əl əyləci, H siqnal, F maşından düş/min (piyada: Boşluq/Shift qaç), R radio, C kamera, M xəritə, T yola qayıt';pl=rk?plFor(rk):mkPl();man.visible=false;job=null;setTarget(null);route=[];count=0;money=trips=0;for(const f of fly)f.reset=true;flyStep(0);RG.visible=mode=='yaris';tlPoles.visible=tlB.visible=tlD.visible=tlM.visible=tlH.visible=tlG.visible=mode!='yaris';setRace(mode=='yaris');
  if(mode=='yaris'){LAPS=cfg.laps||3;RB={...SPEC.formula,brk:SPEC.formula.lat*1.25+8};profile(RB);const grid=i=>{const o=trAt(-9-i*8,{});return{s:-9-i*8,off:i%2?3:-3,o}};const mi=Math.max(0,DRV.indexOf(myDrv())),me=grid(mi);place(me.o.x+me.o.rx*me.off,me.o.z+me.o.rz*me.off,Math.atan2(me.o.fx,me.o.fz));pl.ti=trNear(pl.x,pl.z,(Math.round(me.s/TR.step)+TR.n)%TR.n,6);raceS=pl.ti*TR.step;pl.prog=raceS-TR.len;laps=0;lapT=0;lapBest=0;count=3.9;wrong=0;
    rivals=DRV.filter(d=>d!==myDrv()).map(d=>{const g=grid(DRV.indexOf(d)),sp=SPEC.formula,tm=TEAMS[d[3]];const cc=mkCar('formula',tm.c[0],{team:d[3],num:d[2]});cc.gr.traverse(m=>{if(m.isMesh)m.castShadow=false});cc.body.children[0].castShadow=true;return{c:cc,d,s:g.s,off:g.off,v:0,sk:DIFF[cfg.diff??1][1]*1.03*d[4]*(.97+tm.tp*.03),m:sp.m,hw:sp.hw,hl:sp.hl,x:g.o.x,z:g.o.z,h:0,vx:0,vz:0,w:0,a:0,vo:0,side:0}});count=3.5+MR(.3,1.2);tw=0;lt.T=0;lights(0)}
  else if(rs){rs.ok=posPut(rs);if(rk||rs.c==cfg.car){pl.fuel=clamp(rs.fuel??1,0,1);pv.dmg=clamp(rs.dmg||0,0,100)}}else{const [e,d]=nodeE.hae.find(q=>roads[q[0].road].name=='Həsənoğlu küçəsi'),q=along(e,e.len*(d>0?.42:.58),{});placeOn(q,Math.atan2(q.fx*d,q.fz*d))}
  if(AZP)AZP.reset();for(const c of tr){c.on=false;c.age=0}pedReset();for(const p of peds)p.age=0;copEnd(1);patEnd();scn=null;lastInc=-99;if(GZ()){for(const u of CU){copMk(u);u.c.gr.visible=true}}if(isSir(rk||cfg.car)&&mode!='yaris')sirenOn(pv);state='play';camInit=true;tgt=75;acc=0;
  if(mode=='taksi'){newJob();say('Sərnişini götür','Narıncı oxları izlə, işıqlı dairədə dayan',3.5)}
  if(mode=='kuce')srStart();
  if(mode=='gez'){say('Sərbəst sürüş','Xəritədə istədiyin məkana toxun, yol göstərilsin',3.5)}if(mode=='kar'){kInit();say('Karyera · '+Math.round(cfg.cash)+' ₼','«İşlər» düyməsi (J) ilə iş seç',3.5)}
  if(rs){if(rs.f&&rs.ok&&rs.f.every(Number.isFinite)){footToggle();const [x,z,h,y]=rs.f;Object.assign(pl,{x,z,h,y})}delete rs.ok;say('Qaldığın yerdən davam',[rs.n,mode=='kar'?Math.round(cfg.cash)+' ₼':''].filter(Boolean).join(' · '),3)}
  if(mode=='mek'){clear();setRace(false);MKT.enter();warm();wu=2;return}
  MKT&&MKT.leave();show('hud');clear();reroute();drawGuide();warm();wu=2};
let camInit=true;
/* ətrafa baxmaq: Q sol, E sağ, X/Arxa düyməsi arxa, siçan və ya barmaqla ekranı sürüşdürmək. Yuxarı-aşağı sürüşdürəndə kamera hündür binalara qalxır və ya maşına yuxarıdan baxır (look.p, radian, yuxarı müsbət); dayananda baxış buraxılan yerdə qalır (look.st), hərəkət edəndə yerinə qayıdır */
const LPU=1.2,LPD=-.85,look={p:0,dp:0,st:0,y:0,q:0,e:0,x:0,b:0,drag:null,dy:0,idle:9};
const show=id=>{for(const k of['menu','pause','over','mapv','jobs','mek'])$(k).hidden=k!==id;$('hud').hidden=id=='menu'||id=='over'||id=='pause'||id=='jobs'||id=='mek'};
const over=(t,s,p)=>{state='over';$('oT').textContent=t;$('score').textContent=s;$('oP').textContent=p;save();show('over')};
const fmt=t=>{const m=t/60|0,s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1).replace('.',',')};
const goal=(b,t,low)=>{const g=$('goal'),k=b+t+low;if(goal.k===k)return;goal.k=k;g.textContent='';const e=document.createElement('b');e.textContent=b;if(low)e.className='low';g.append(e,t)};
/* ---------- KARYERA: işlər (kuryer, təcili yardım, polis patrulu, avtobus), pul, maşın almaq ---------- */
const PRICE={x_uni:0,x_dus:600,x_ail:900,x_seh:1100,x_van:1200,taksi:500,x_ksuv:1600,x_el:2000,bus:2200,polis:2500,busE:2600,x_bsuv:2600,x_spr:3000,x_pik:3400,x_cyb:3800,x_rod:5000,m_sku:250,m_vin:400,m_mop:150,m_end:700,m_caf:900,m_nak:1000,m_cho:1400,m_cru:1500,m_adv:1700,m_tur:1900,m_pol:2300,m_spo:2800};
const price=k=>PRICE[k]??(SPEC[k]?.team?9000:1500);
const kInit=()=>{if(typeof cfg.cash!='number'||!isFinite(cfg.cash))cfg.cash=300;if(!Array.isArray(cfg.own))cfg.own=[];if(!cfg.own.includes('x_uni'))cfg.own.push('x_uni')};
const owns=k=>{kInit();return cfg.own.includes(k)};
const kPay=n=>{kInit();cfg.cash=Math.max(0,Math.round(cfg.cash+n));save()};
const kBuy=()=>{kInit();const k=cfg.car,p=price(k);if(owns(k))return;if(cfg.cash<p){$('cBuy').textContent='Pul çatmır: '+p+' ₼ lazımdır, səndə '+cfg.cash+' ₼';return}cfg.cash-=p;cfg.own.push(k);cfg.kcar=k;save();ding(659,784,1047);picks()};
const kPt=(x,z,name)=>{const n=near(x,z,14);return n?{name,x,z,sx:n.x,sz:n.z,v:n.t<.5?n.s.a:n.s.b}:null};
/* xəstəxanalar (yerləri təxminidir) + yol kənarında mavi "H" lövhəsi */
const HOSP=[['Mərkəzi Klinik Xəstəxana',.3876,.8366],['Kliniki Tibbi Mərkəz',.4092,.8556],['Respublika Klinik Xəstəxanası',.3985,.8195],['Xətai xəstəxanası',.3842,.8925],['Bakıxanov xəstəxanası',.428,.962],['Binəqədi xəstəxanası',.466,.83],['Sumqayıt xəstəxanası',.585,.655],['Mərdəkan xəstəxanası',.495,1.14],['Hövsan xəstəxanası',.38,1.075],['Lökbatan xəstəxanası',.326,.742]].map(([n,la,lo])=>{const p=P(la,lo);return kPt(p.x,p.z,n)}).filter(Boolean);
{const t=new T.CanvasTexture(cv(128,128,g=>{g.fillStyle='#1d4fb8';g.fillRect(0,0,128,128);g.fillStyle='#fff';g.fillRect(6,6,116,116);g.fillStyle='#1d4fb8';g.fillRect(12,12,104,104);g.fillStyle='#fff';g.font='900 74px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('H',64,60);g.fillStyle='#e0262b';g.beginPath();g.arc(64,104,11,0,6.283);g.fill();g.fillStyle='#1d4fb8';g.beginPath();g.arc(68,101,9,0,6.283);g.fill()}));t.colorSpace=T.SRGBColorSpace;
 const sm=new T.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.25,side:2}),pg=new T.CylinderGeometry(.07,.07,3.4,6).translate(0,1.7,0),pm=new T.MeshLambertMaterial({color:0x8b9096}),bg=new T.PlaneGeometry(1.5,1.5);
 for(const h of HOSP){const n=near(h.sx,h.sz,4);if(!n)continue;const s=n.s,l=hyp(s.bx-s.ax,s.bz-s.az)||1;let rx=-(s.bz-s.az)/l,rz=(s.bx-s.ax)/l;if((h.x-n.x)*rx+(h.z-n.z)*rz<0){rx=-rx;rz=-rz}const x=n.x+rx*(s.half+2.6),z=n.z+rz*(s.half+2.6),g=new T.Group;g.add(new T.Mesh(pg,pm));const b=new T.Mesh(bg,sm);b.position.y=3.3;g.add(b);g.position.set(x,0,z);g.rotation.y=Math.atan2(s.bx-s.ax,s.bz-s.az)+Math.PI/2;scene.add(g);cCir(x,z,.15)}}
/* təcili yardım maşını: furqon modeli, ağ, qırmızı zolaq + "TƏCİLİ YARDIM 103", damda işıq paneli */
const tydTx=new T.CanvasTexture(cv(512,64,g=>{g.fillStyle='#d8262b';g.fillRect(0,14,512,36);g.fillStyle='#fff';g.font='800 27px "Arial Narrow",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TƏCİLİ TİBBİ YARDIM  103',256,33)}));tydTx.colorSpace=T.SRGBColorSpace;
SPEC.tyard={...SPEC.x_van,max:58,acc:12,lat:20,n:'Təcili yardım',d:'Xidməti maşın. Siqnal düyməsi sirenanı yandırır',cols:[0xf4f5f7],hw:1.02,hl:2.94};EP.tyard=EP.x_van||EP.sedan;
const tydQ=X=>{if(!X.tyd){let ry=0,sx=0;for(const [kk,g] of X.body){const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){if(Math.abs(p[i+2])<.5&&Math.abs(p[i])<.3)ry=Math.max(ry,p[i+1])}}
   const yd=ry*.5;for(const [kk,g] of X.body){if(kk!='paint')continue;const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3)if(Math.abs(p[i+1]-yd)<.08&&Math.abs(p[i+2])<1.2)sx=Math.max(sx,Math.abs(p[i]))}X.tyd={ry,sx,yd}}return X.tyd};
const mkTyd=()=>{if(GM.tyard){const G=GM.tyard,c=mkGlbCar('tyard',0xf4f5f7);c.col=0xf4f5f7;c.px=2;lightBar(c,roofAt(G,.55,.5)-.01,.55,1.5);for(const s of[-1,1]){const q=new T.Mesh(lbG(.24,.16,.085,.05),c.sl[s<0?0:1]),k=new T.Mesh(lbG(.27,.19,.035,.05),sirK);q.position.set(s*.62,G.ry+.0,-2.62);k.position.set(s*.62,G.ry-.03,-2.62);c.body.add(q,k)}return c}if(mWait('tyard')){const c=mkAlt('tyard',0xf4f5f7);if(c)return c}const X=XG.x_van;if(!X){const c=mkCar('x_van',0xf4f5f7);c.k='tyard';return c}const c=mkXCar('x_van',0xf4f5f7);c.k='tyard';c.col=0xf4f5f7;tydKit(c,tydQ(X));return c};
const tydKit=(c,Q)=>{const sm=new T.MeshStandardMaterial({map:tydTx,transparent:true,roughness:.35,metalness:.1,polygonOffset:true,polygonOffsetFactor:-2});
  for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(3.4,.42),sm);q.position.set(s*(Q.sx+.015),Q.yd,0);q.rotation.y=s*Math.PI/2;c.body.add(q)}
  const bar=new T.Group;bar.add(new T.Mesh(new T.BoxGeometry(1.2,.1,.26),new T.MeshStandardMaterial({color:0x202226,roughness:.4})));for(const s of[-1,1]){const l=new T.Mesh(new T.BoxGeometry(.5,.09,.22),new T.MeshStandardMaterial({color:s<0?0xb01010:0x1030b0,emissive:s<0?0x600000:0x001060,roughness:.2,transparent:true,opacity:.92}));l.position.set(s*.3,.05,0);bar.add(l);(c.sl||(c.sl=[])).push(l.material)}bar.position.set(0,Q.ry+.03,.6);c.body.add(bar);c.roofY=Q.ry+.12};
const KJ={kur:['Kuryer','Bağlamanı götür, vaxtında və zədəsiz çatdır. Öz maşınınla.'],tyd:['Təcili yardım','Xəstəni götür, ən yaxın xəstəxanaya çatdır. Silkələmə! Siqnal sirenadır.'],pol:['Polis patrulu','Patrul nöqtəsinə get, sonra qayda pozanı tap və saxla.'],avt:['Avtobus sürücüsü','5 dayanacaq: dayan, sərnişinləri götür. Vaxtında çatsan bonus.']};
const JV={tyd:'tyard',pol:'polis',avt:'bus'};
let kj=null;const kRel=[];
const kVeh=()=>curK||cfg.car,kOk=()=>!foot&&(!kj.v||(kj.v=='bus'?isBus(kVeh()):kVeh()==kj.v));
const kSwap=K=>{const st={x:pl.x,z:pl.z,h:pl.h,vx:0,vz:0,vf:0,w:0};if(pv)scene.remove(pv.gr);pv=K=='tyard'?mkTyd():mkCar(K,SPEC[K].cols[0]);Object.assign(pl,plFor(K),st);curK=K;if(K=='polis'||K=='tyard')sirenOn(pv);camInit=true};
const kBack=()=>{if(!kj||!kj.own)return;const o=kj.own;kj.own=null;if(foot)return;const st={x:pl.x,z:pl.z,h:pl.h,vx:0,vz:0,vf:0,w:0};if(pv)scene.remove(pv.gr);pv=o.pv;scene.add(pv.gr);Object.assign(pl,o.st,st);curK=o.k;camInit=true};
const kRandRoad=(d0,d1)=>{for(let i=0;i<300;i++){const s=segs[Math.random()*segs.length|0],r=roads[s.road];if(r.ring)continue;const x=(s.ax+s.bx)/2,z=(s.az+s.bz)/2,d=hyp(x-pl.x,z-pl.z);if(d<d0||d>d1||!onLand(x,z))continue;return kPt(x,z,r.name)}return null};
const kPlace=(d0,d1,f,not)=>{const c=PLACES.filter(p=>p!==not&&(f?f.d[p.v]:hyp(p.sx-pl.x,p.sz-pl.z))>d0&&(f?f.d[p.v]:hyp(p.sx-pl.x,p.sz-pl.z))<d1);return c.length?c[Math.random()*c.length|0]:null};
const fdist=(a,b)=>{const f=makeField(b.v);return f.d[a.v]<1e9?f.d[a.v]:hyp(a.sx-b.sx,a.sz-b.sz)*1.3};
const manAt=p=>{if(!p){man.visible=false;return}const n=near(p.sx,p.sz,4),s=n.s,l=hyp(s.bx-s.ax,s.bz-s.az)||1;let rx=-(s.bz-s.az)/l,rz=(s.bx-s.ax)/l;if(p.mx!==undefined){man.position.set(p.mx,0,p.mz)}else man.position.set(p.sx+rx*(s.half+2.2),0,p.sz+rz*(s.half+2.2));man.visible=true};
const kStart=t=>{kInit();if(kj)kEnd(false,true);if(foot){say('Əvvəlcə maşına min','İş üçün maşında olmalısan',2);return false}if(Math.abs(pl.vf)>3){say('Əvvəlcə dayan','İşi dayanıb götür',2);return false}
  const me={sx:pl.x,sz:pl.z,v:(()=>{const n=near(pl.x,pl.z,4);return n.t<.5?n.s.a:n.s.b})()};kj={t,i:-1,tm:0,hit:0,st:[],v:JV[t]||null,earn:0,pax:0,ok:0,t0:clock};
  if(t=='kur'){const a=kPlace(150,900)||kPlace(60,3000),fa=makeField(a.v),b=kPlace(500,2600,fa,a)||kPlace(300,5000,fa,a);if(!a||!b){kj=null;return false}const L=fa.d[b.v];kj.L=L;
    kj.st=[{p:a,stop:1,hold:1.2,t:fdist(me,a)/17+25,ti:'Bağlamanı götür',man:1,done:()=>{ding(523,659,784);say('Bağlama səndədir','Ünvan: '+b.name+', '+km(L),2.4)}},{p:b,stop:1,hold:1,t:L/19+20,ti:'Bağlamanı çatdır'}];kj.base=12+L/S*.008}
  else if(t=='tyd'){const a=kRandRoad(250,1100)||kRandRoad(150,3000);if(!a){kj=null;return false}let h=null,hd=1e12;const fa=makeField(a.v);for(const q of HOSP)if(fa.d[q.v]<hd){hd=fa.d[q.v];h=q}if(!h){kj=null;return false}kj.L=hd;
    kj.st=[{p:a,stop:1,hold:2.2,t:fdist(me,a)/17+28,ti:'Xəstə',man:1,done:()=>{ding(523,659,784);kj.hit=0;say('Xəstə maşındadır','Ən yaxın xəstəxana: '+h.name+'. Ehtiyatla sür!',2.6)}},{p:h,stop:1,hold:1.2,t:hd/18+25,ti:h.name}];kj.base=25+hd/S*.01}
  else if(t=='pol'){const a=kPlace(150,700)||kPlace(60,2000);if(!a){kj=null;return false}kj.st=[{p:a,stop:0,t:fdist(me,a)/17+30,ti:'Patrul nöqtəsi',done:()=>{ding(523,659,784);kj.earn+=25;say('Patrul nöqtəsi yoxlandı','+25 ₼. Radio: sürət həddini aşan maşın var!',2.6)}},{k:'sus',t:120,ti:'Qayda pozanı saxla'}];kj.base=0}
  else if(t=='avt'){if(!STOPS.length){kj=null;return false}let cur=me;const used=new Set;for(let i=0;i<5;i++){const f=makeField(cur.v);let c=STOPS.filter(s=>!used.has(s)&&f.d[s.p.v]>(i?200:60)&&f.d[s.p.v]<(i?750:600));if(!c.length)c=STOPS.filter(s=>!used.has(s)&&f.d[s.p.v]>100&&f.d[s.p.v]<2500);if(!c.length)break;c.sort((x,y)=>f.d[x.p.v]-f.d[y.p.v]);const s=c[Math.random()*Math.min(4,c.length)|0];used.add(s);
      kj.st.push({p:s.p,stop:1,slow:1.6,hold:2.5,t:f.d[s.p.v]/15+22,ti:'Dayanacaq '+(i+1)+'/5',man:1,bus:1});cur=s.p}if(kj.st.length<2){kj=null;return false}kj.base=0}
  if(kj.v&&!(kj.v=='bus'?isBus(kVeh()):kVeh()==kj.v)){kj.own={pv,st:{...pl},k:curK};kSwap(kj.v);say('Xidməti maşın verildi',SPEC[kj.v].n+'. Öz maşının iş bitəndə qaytarılacaq',2.4)}
  kNext();return true};
const kNext=()=>{kj.i++;const s=kj.st[kj.i];if(!s)return kEnd(true);kj.tm=Math.max(kj.tm,0)+s.t;kj.hold=0;kj.late=0;s.t0=kj.tm;
  if(s.k=='sus'){setTarget(null);route=[];man.visible=false;kj.sc=null;kj.ft=0;return}
  setTarget(s.p);reroute();if(s.man)manAt(s.p);else man.visible=false;if(kj.i==0)say(KJ[kj.t][0],s.ti+': '+s.p.name,2.6)};
const kEnd=(ok,quiet)=>{if(!kj)return;const j=kj;if(j.sc){j.sc.sus=0;if(j.sc.vm0&&!j.caught)j.sc.vm=j.sc.vm0}
  setTarget(null);route=[];man.visible=false;
  if(ok){let p=0,txt='';const pen=Math.min(.7,j.hit/(j.t=='tyd'?40:60));
    if(j.t=='kur'){p=(j.base+Math.max(0,j.tm)*.15)*(1-pen);txt=pen>.05?'Bağlama '+Math.round(pen*100)+'% zədələndi':'Bağlama salamat çatdı'}
    else if(j.t=='tyd'){p=(j.base+Math.max(0,j.tm)*.2)*(1-pen);txt=pen>.05?'Xəstə yolda silkələndi (−'+Math.round(pen*100)+'%)':'Xəstə vaxtında çatdırıldı'}
    else if(j.t=='pol'){p=j.earn+Math.max(0,j.tm)*.2;txt='Qayda pozan saxlanıldı'}
    else if(j.t=='avt'){p=j.earn+j.ok*8;txt=j.pax+' sərnişin, '+j.ok+' dayanacaq vaxtında'}
    p=Math.max(5,Math.round(p));kPay(p);cfg.jobs=(cfg.jobs||0)+1;save();ding(659,784,1047);say('+'+p+'\u00a0₼',txt+'. Cəmi: '+cfg.cash+' ₼',3)}
  else if(!quiet){if(j.earn>0)kPay(Math.round(j.earn));ring(330,.25,.3);say(j.fail||'İş dayandırıldı',j.earn>0?'Qazanılan: '+Math.round(j.earn)+' ₼':'Pul ödənilmədi',2.6)}
  kBack();kj=null};
const kHit=v=>{if(!kj||v<3)return;const s=kj.st[kj.i];if(kj.t=='kur'&&kj.i==1||kj.t=='tyd'&&kj.i==1){kj.hit+=v;if(msgT<=0||v>8)say(kj.t=='kur'?'Ehtiyatlı!':'Xəstə silkələnir!',kj.t=='kur'?'Bağlama zədələnir':'Sakit sür',1.2)}};
const kStep=dt=>{for(let i=kRel.length-1;i>=0;i--){const r=kRel[i];r.t-=dt;if(r.t<=0){r.c.vm=r.vm;kRel.splice(i,1)}}if(!kj)return;const s=kj.st[kj.i];if(!s)return;kj.tm-=dt;const sp=Math.abs(pl.vf);
  if(kj.tm<=0&&!kj.late){if(kj.t=='avt'){kj.late=1;say('Gecikirsən','Bu dayanacaq üçün bonus olmayacaq',1.8)}else{kj.fail='Vaxt bitdi';return kEnd(false)}}
  if(s.k=='sus'){let c=kj.sc;
    if(!c){kj.ft-=dt;if(kj.ft>0)return;kj.ft=1;let best=null,bd=1e9;const hx=Math.sin(pl.h),hz=Math.cos(pl.h);for(const q of tr){if(!q.on||q.park||q.free>0||q.big||q.amb||q.sus)continue;const dx=q.x-pl.x,dz=q.z-pl.z,d=hyp(dx,dz);if(d<70||d>280)continue;const sc=d-(dx*hx+dz*hz)*.4;if(sc<bd){bd=sc;best=q}}
      if(!best)return;c=kj.sc=best;c.sus=1;c.vm0=c.vm;c.vm=Math.max(c.vm*1.5,16);ring(784,.15,.2);say('Qayda pozan!','Qırmızı sütunlu maşını tap, 10 m yaxınlaşıb 3 saniyə arxasında qal',3);return}
    const d=hyp(c.x-pl.x,c.z-pl.z);beam.visible=true;beam.position.set(c.x,0,c.z);kj.ft-=dt;if(kj.ft<=0){kj.ft=1.2;const p=kPt(c.x,c.z,'Qayda pozan');if(p){target=p;field=makeField(p.v);reroute()}}
    if(!c.on||d>400){kj.fail='Qayda pozan gözdən itdi';return kEnd(false)}
    if(d<11&&kOk()){kj.hold+=dt;if(msgT<=0)say('Saxla!',Math.max(0,3-kj.hold).toFixed(1)+' san',.3)}else kj.hold=Math.max(0,kj.hold-dt*.5);
    if(kj.hold>=3){kj.caught=1;kRel.push({c,vm:c.vm0,t:14});c.vm=0;c.sus=0;kj.earn+=45;kNext()}return}
  const d=hyp(s.p.sx-pl.x,s.p.sz-pl.z);
  if(d<(s.stop?14:22)&&kOk()&&(!s.stop||sp<(s.slow||2.2))){kj.hold+=dt;if(s.hold&&kj.hold<s.hold){if(msgT<=0)say(s.bus?'Qapılar açıqdır':kj.t=='tyd'&&kj.i==0?'Xəstə maşına qoyulur…':'Gözlə…','',.3);return}
    if(s.bus){const off=kj.i?Math.min(kj.pax,1+Math.random()*5|0):0,on=kj.i<kj.st.length-1?2+Math.random()*7|0:0;kj.pax+=on;const f=on*1.5+off*.3;kj.earn+=f;if(!kj.late)kj.ok++;kj.onb=(kj.onb||0)+on-off;ding(523,659);say(on?on+' sərnişin mindi':'Son dayanacaq',(off?off+' düşdü. ':'')+(kj.late?'Gecikmə':'Vaxtında')+' · +'+Math.round(f)+' ₼',2)}
    else if(s.done)s.done();kNext();return}
  else if(d<14&&!kOk()&&msgT<=0)say(foot?'Maşına min':'Xidməti maşına qayıt',kj.v?SPEC[kj.v].n+' lazımdır':'',.8);else if(d<14&&s.stop&&msgT<=0)say('Dayan','İşıqlı dairədə tam dayan',.5);else kj.hold=0};
const kGoal=()=>{kInit();if(!kj){goal(cfg.cash+'\u00a0₼','İş seç: "İşlər" düyməsi (J)');return}const s=kj.st[kj.i];if(!s)return;const t=Math.ceil(Math.max(0,kj.tm));
  if(s.k=='sus'){const c=kj.sc;goal(t+' san',c?'Qayda pozan: '+km(hyp(c.x-pl.x,c.z-pl.z)):'Radio: qayda pozan axtarılır…',t<15);return}
  goal(t+' san',s.ti+': '+s.p.name+', '+km(vd(target))+(kj.t=='avt'?'. Sərnişin: '+(kj.onb||0)+', +'+Math.round(kj.earn)+' ₼':''),t<12&&kj.t!='avt')};
const kOpen=()=>{if(state!='play'||mode!='kar')return;kInit();state='jobs';clear();kList();show('jobs')};
const kClose=()=>{if(state!='jobs')return;state='play';show('hud')};
const kList=()=>{$('jCash').textContent='Pulun: '+cfg.cash+' ₼ · Görülən iş: '+(cfg.jobs||0)+(kj?' · İndi: '+KJ[kj.t][0]:'');$('jobSel').innerHTML=Object.entries(KJ).map(([k,v])=>`<button data-k="${k}" aria-pressed="${kj?.t==k}"><b>${v[0]}</b>${v[1]}</button>`).join('');$('jStop').hidden=!kj};
/* ---------- YOL KAMERALARI: qırmızı işıq, sürət, avtobus zolağı (yalnız Sərbəst sürüş və Karyera, cfg.cams söndürür) ---------- */
const finesOn=()=>(cfg.cams??1)==1;
const camFine=(k,sub)=>{const v=VIO[k],n=penal([k]);ring(1900,.12,.06);ring(523,.18,.25);const f=$('flash');if(f){f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
  say('Cərimə: '+n+' ₼'+(v[3]?' · +'+v[3]+' bal':''),(sub||v[1])+'. Vəsiqədə '+bal()+' / '+BALM+' bal'+(cfg.camH?'':'. Fasilə menyusunda söndürmək olar'),2.8);cfg.camH=1;save()};
/* dayanma xətləri: dirəyi olan (görünən) hər işıqfor üçün */
const REDL=[];for(const [key,L] of tlKey){if(L.t.i<0)continue;const [id,d]=key.split('|').map(Number),e=edges[id],o=along(e,d>0?e.len-L.rem:L.rem,{});REDL.push({x:o.x,z:o.z,gx:o.fx*d,gz:o.fz*d,half:e.half,t:L.t,a:99,red:0})}
const camExempt=()=>isSir(curK||cfg.car);
let limE=null;const limHud=(lim,c,d,over)=>{const e=limE||(limE=$('lim'));if(!e)return;const s=lim?lim+'|'+(c?km(d):'')+'|'+(over?1:0):'';if(e.k===s)return;e.k=s;e.hidden=!lim;if(!lim)return;e.firstChild.textContent=lim;e.lastChild.textContent=c?'📷 '+km(d):'';e.classList.toggle('over',!!over)};
const camRules=()=>{const n=pl.n;if(foot||!finesOn()||!n){limHud(0);return}
  const ex=camExempt(),lv=Math.abs(pl.y||0)<.5,kmh=Math.abs(pl.vf)*3.6,fx=Math.sin(pl.h),fz=Math.cos(pl.h),mute=ex||WL>0;let nc=null,nd=170;
  for(const c of RAD){const dx=pl.x-c.x,dz=pl.z-c.z;if(Math.abs(dx)>190||Math.abs(dz)>190){c.a=99;continue}const a=dx*c.gx+dz*c.gz,l=-dx*c.gz+dz*c.gx,p=c.a;c.a=a;if(fx*c.gx+fz*c.gz<.5)continue;
    if(a<0&&-a<nd&&n.s.road==c.r){nd=-a;nc=c}
    if(p<0&&a>=0&&a-p<12&&l>-1&&l<c.half+2&&lv&&!mute&&pl.vf>0){const f=spdVio(Math.floor(kmh-c.lim));if(f)camFine(f,'Sürət '+Math.round(kmh)+', hədd '+c.lim+' km/saat')}}
  for(const c of REDL){const dx=pl.x-c.x,dz=pl.z-c.z;if(Math.abs(dx)>40||Math.abs(dz)>40){c.a=99;c.red=0;continue}const a=dx*c.gx+dz*c.gz+pl.hl,l=-dx*c.gz+dz*c.gx,p=c.a;c.a=a;
    if(p<0&&a>=0&&a-p<12)c.red=l>-1&&l<c.half+2&&lv&&pl.vf>1&&fx*c.gx+fz*c.gz>.5&&tlS(c.t,clock)==2&&tlS(c.t,clock-.3)==2?1:0;
    /* xətti azca keçib dayanana cərimə yoxdur: yalnız qırmızıda ayrıca girəndə */
    if(c.red){if(a<0||tlS(c.t,clock)!=2)c.red=0;else if(a>pl.hl+3){c.red=0;if(!mute)camFine('red')}}}
  const lim=nc?nc.lim:roadLim(roads[n.s.road]),ov=!!spdVio(Math.floor(kmh-lim));if(n.e>5.5)limHud(0);else limHud(lim,nc,Math.max(25,nd),ov);
  if(nc&&ov&&!mute&&nc.bp!==1&&nd<150){nc.bp=1;ding(988,988)}else if(nc&&!ov)nc.bp=0;
  if(!nc)for(const c of RAD)c.bp=0};
const rules=dt=>{
  if(mode!='yaris'){let at=null;for(const y of SRV_)if(Math.abs(y.x-pl.x)<16&&Math.abs(y.z-pl.z)<16&&hyp(y.x-pl.x,y.z-pl.z)<13){at=y;break}repair(dt,at)}dmgHud();
  if(mode=='taksi'){tgt-=dt;const d=hyp(target.sx-pl.x,target.sz-pl.z);
    if(d<14&&Math.abs(pl.vf)<5){if(!job.in){job.in=true;man.visible=false;tgt+=job.len/24+8;setTarget(job.b);ding(523,659,784);say(job.b.name,'Məsafə '+km(job.len),2.4)}
      else{const f=Math.round(2+job.len/S*.0011+Math.max(0,tgt)*.04);money+=f;trips++;cfg.money=Math.max(cfg.money,money);tgt+=12;ding(659,784,1047);say('+'+f+'\u00a0₼','Çatdıq. Növbəti sərnişin gözləyir',2);newJob()}reroute()}
    goal(Math.ceil(Math.max(0,tgt))+' san',(job.in?'Ünvan: '+job.b.name:'Sərnişin: '+job.a.name)+', '+km(vd(target))+'. Qazanc '+money+'\u00a0₼',tgt<12);
    if(tgt<=0)over('Vaxt bitdi',money+'\u00a0₼',trips+' sərnişin çatdırdın. Rekordun '+cfg.money+' ₼.')}
  else if(mode=='mek')MKT.step(dt);
  else if(mode=='kuce')srRules(dt);
  else if(GZ()){if(mode=='kar')kStep(dt);const sp=hyp(pl.vx,pl.vz);let at=null;for(const y of YDM)if(Math.abs(y.x-pl.x)<16&&Math.abs(y.z-pl.z)<16&&hyp(y.x-pl.x,y.z-pl.z)<13){at=y;break}
    if(at&&sp<2&&pl.fuel<.999){pl.fuel=Math.min(1,pl.fuel+.22*dt);if(mode=='kar'){kInit();cfg.cash=Math.max(0,cfg.cash-.22*dt*30);if(pl.fuel>=1)save()}pl.fw2=1;const rq=clock-(pl.rp||-9)<2.5;if(pl.fuel>=1){if(!rq){ding(659,784,1047);say('Bak doldu','Yaxşı yol!',1.8)}pl.lw=0}else if(msgT<=0&&!rq)say('Yanacaq doldurulur…',Math.round(pl.fuel*100)+'%',.4)}
    else if(at&&pl.fuel<.95&&msgT<=0&&sp>=2)say('YDM','Doldurmaq üçün dayan',.6);
    if(pl.fuel<.18&&!pl.lw){pl.lw=1;const y=[...YDM].sort((a,b)=>hyp(a.x-pl.x,a.z-pl.z)-hyp(b.x-pl.x,b.z-pl.z))[0];if(y&&!WL&&!kj){setTarget(y);reroute()}say('Yanacaq azalır','Ən yaxın YDM-ə yol göstərilir',2.6)}
    if(pl.fuel<=0&&!pl.lw2){pl.lw2=1;say('Yanacaq bitdi','Ehtiyat bakla yavaş-yavaş YDM-ə çat',3)}if(pl.fuel>.05)pl.lw2=0;
    {const f=$('fuel');f.hidden=false;const k=Math.round(pl.fuel*100);if(f.k!==k){f.k=k;f.firstChild.style.width=k+'%';f.classList.toggle('low',k<18)}}
    {const n=pl.n,r=n&&roads[n.s.road],inB=!foot&&r&&BUS(r)&&!busFree(pl.x,pl.z,30)&&!['polis','bus','busE','m_pol'].includes(curK||cfg.car)&&n.d>n.s.half-LS(2*n.s.half).l+.4&&n.d<n.s.half+.2&&Math.abs(pl.vf)>3;pl.bt=inB?(pl.bt||0)+dt:0;
      if(inB&&pl.bt>1&&!pl.bf&&finesOn()){const cm=CAMS.some(c=>c.r===n.s.road&&hyp(c.x-pl.x,c.z-pl.z)<95);if(cm){pl.bf=1;camFine('bus')}}if(!inB&&pl.bt==0)pl.bf=0}
    camRules();
    for(const p of PLACES)if(!cfg.seen.includes(p.name)&&hyp(p.sx-pl.x,p.sz-pl.z)<26){cfg.seen.push(p.name);save();ding(784,1047);say(p.name,'Kəşf edildi: '+cfg.seen.length+' / '+PLACES.length,2.4)}
    if(target&&!kj&&hyp(target.sx-pl.x,target.sz-pl.z)<17){say('Çatdın',target.name,2);setTarget(null);route=[]}
    if(WL)goal('POLİS',Wd>9e8?'Kömək çağırılır':Wd<14?'Dayan, saxlanılırsan':Wun>4?'Səni görmür, gizlən':'Təqib edir, '+km(Wd),true);else if(scn&&GZ())goal('QƏZA',(pat.on&&pat.pl&&pat.st==1?'Yol polisi rəsmiləşdirir':'Yol polisini gözlə')+', '+Math.round(hyp(scn.x-pl.x,scn.z-pl.z))+' / 100 m',true);else if(mode=='kar')kGoal();else goal(cfg.seen.length+' / '+PLACES.length,target?target.name+', '+km(vd(target)):'Məkanları kəşf et')}
  else{if(count>0){if(!lt.T)lt.T=count;count-=dt;const n=count>0?Math.min(5,Math.floor((lt.T-count)/.7)+1):0;if(n!==lt.n){lights(n);if(n>0)ding(440);else{ding(880);say('Sür!','İşıqlar söndü',.8)}}}else{lt.T=0;lapT+=dt;if(lapT>1.5&&lt.n!==-1)lights(-1)}
    const t=TR.p[pl.ti],np=pl.ti*TR.step+((pl.x-t.x)*t.fx+(pl.z-t.z)*t.fz);let d=np-raceS;if(d<-TR.len/2)d+=TR.len;if(d>TR.len/2)d-=TR.len;pl.prog+=d;raceS=np;
    wrong=Math.sin(pl.h)*t.fx+Math.cos(pl.h)*t.fz<-.4&&pl.vf>4?wrong+dt:0;if(wrong>1&&msgT<=0)say('Tərs istiqamət','Geri dön və ya "Yola qayıt" düyməsini bas',.8);
    if(pl.prog>=(laps+1)*TR.len){laps++;if(!lapBest||lapT<lapBest)lapBest=lapT;const key='lap_'+(mode=='yaris'?'f1':cfg.car),rec=!cfg[key]||lapT<cfg[key];if(rec)cfg[key]=lapT;ding(659,880);say(fmt(lapT),rec?'Bu maşınla yeni rekord':'Dövrə '+laps,2);lapT=0}
    let pos=1;for(const r of rivals)if(r.s>pl.prog)pos++;pl.pos=pos;const rec=cfg['lap_f1'];
    const all=()=>[...rivals.map(r=>({d:r.d,s:r.s,v:r.v})),{d:myDrv(),t:cfg.team,s:pl.prog,v:pl.vf,me:1}].sort((a,b)=>b.s-a.s);
    tw-=dt;if(tw<=0){tw=.25;const A=all(),i=A.findIndex(e=>e.me),ks=[...new Set([0,i-2,i-1,i,i+1,i+2])].filter(k=>k>=0&&k<A.length).sort((a,b)=>a-b);
      $('tower').innerHTML=ks.map(k=>{const e=A[k],g=e.me?'Siz':k<i?'+'+((e.s-pl.prog)/Math.max(pl.vf,20)).toFixed(1):'−'+((pl.prog-e.s)/Math.max(e.v,20)).toFixed(1);return`<div${e.me?' class="me"':''}><i>${k+1}</i><b style="border-color:${hx(TEAMS[e.t||e.d[3]].c[0])}">${e.d[0]}</b><span>${g}</span></div>`}).join('')}
    goal(pos+'-ci yer','Dövrə '+Math.min(laps+1,LAPS)+' / '+LAPS+', '+fmt(lapT)+(rec?'. Rekord '+fmt(rec):'')+'. Enerji '+Math.round(pl.bat*100)+'%'+(pl.bo?' · BOOST':pl.xm?' · X-mode':''));
    if(laps>=LAPS){lights(-1);over(pos==1?'Qalib gəldin':'Finiş',pos+'-ci yer',DIFF[cfg.diff??1][0]+' rejim. Ən yaxşı dövrən '+fmt(lapBest)+', rekordun '+fmt(cfg.lap_f1||lapBest)+'.\n\n'+all().slice(0,6).map((e,k)=>(k+1)+'. '+e.d[1]+' ('+TEAMS[e.t||e.d[3]].n+')').join('\n'))}}};
const rq={};
const rivalStep=dt=>{if(mode=='kuce')return srStep(dt);if(mode!='yaris')return;const st=[...rivals,{me:1,s:pl.prog,off:pl.toff||0,v:pl.vf,hw:pl.hw}];for(const r of rivals){const o=trAt(r.s,rq),gap=pl.prog-r.s,free=r.daze>0;let want=count>0?0:o.v*r.sk*clamp(1+gap*.0005,DIFF[cfg.diff??1][2],DIFF[cfg.diff??1][3]),to=o.o;
    for(const q of st)if(q!==r){const d=q.s-r.s;if(d>-5&&d<6+r.v*.35){const lat=q.off-r.off,need=q.hw+r.hw+.5;if(d>3&&Math.abs(lat)<need){const room=o.w-1.2,L_=q.off-need,R_=q.off+need,cl=L_>-room,cr=R_<room;if(cl||cr){to=cl&&(!cr||Math.abs(L_-r.off)<Math.abs(R_-r.off))?L_:R_}if(d<9+r.v*.1)want=Math.min(want,q.v*.97)}else if(d<=5&&Math.abs(lat)<need+.4)to=r.off-Math.sign(lat||1)*.6}}
    r.tg=r.tg===undefined?to:lerp(r.tg,to,1-Math.exp(-3.5*dt));to=r.tg;
    if(r.daze>0){r.daze-=dt;want*=.4}r.v+=clamp(want-r.v,-(RB||pl).brk*dt,Math.max((RB||pl).acc*.1,ENG(RB||pl,r.v))*dt);
    const lim=o.w-r.hw-.25;r.vo+=(clamp((clamp(to,-lim,lim)-r.off)*1.6,-5.5,5.5)*Math.min(1,r.v/8)-r.vo)*Math.min(1,(free?1.5:5)*dt);r.off+=r.vo*dt;if(Math.abs(r.off)>lim){r.off=clamp(r.off,-lim,lim);r.vo*=-.2;r.w*=.6}r.s+=r.v*dt/(1-clamp(r.off*o.k,-.6,.6));
    r.w-=(r.a*9+r.w*3.2)*dt;r.a=clamp(r.a+r.w*dt,-1.3,1.3);const h0=Math.atan2(o.fx,o.fz),ph=r.h;r.x=o.x+o.rx*r.off;r.z=o.z+o.rz*r.off;r.h=h0-Math.atan2(r.vo,Math.max(r.v,6))+r.a;r.hs=r.hs===undefined?r.h:r.hs+angd(r.hs,r.h)*(1-Math.exp(-10*dt));r.vx=o.fx*r.v+o.rx*r.vo;r.vz=o.fz*r.v+o.rz*r.vo;
    if(Math.abs(r.x-pl.x)<9&&Math.abs(r.z-pl.z)<9){const c=obb(pl,r);if(c){pl.x+=c.nx*c.d*.6;pl.z+=c.nz*c.d*.6;r.off-=(c.nx*o.rx+c.nz*o.rz)*c.d*.45;r.s-=(c.nx*o.fx+c.nz*o.fz)*c.d*.4;const v=impulse(pl,r,c,.22,.3);if(v>.3){r.v=Math.max(0,r.vx*o.fx+r.vz*o.fz);r.vo=r.vx*o.rx+r.vz*o.rz;if(v>5)r.daze=Math.min(1,v*.05);if(v>2.5)react(v,c,'car')}}}
    if(r.c.flap){const k=TR.p[Math.floor(((r.s%TR.len)+TR.len)%TR.len/TR.step)%TR.n];r.c.fa=lerp(r.c.fa,k.xm?0:.45,Math.min(1,dt*6));r.c.flap.rotation.x=r.c.fa}
    r.c.gr.visible=hyp(r.x-cam.position.x,r.z-cam.position.z)<(TOUCH?230:300);if(!r.c.gr.visible)continue;
    r.sw=lerp(r.sw||0,clamp(-angd(ph,r.h)/Math.max(dt,.001)*2.8/Math.max(r.v,5),-.35,.35),1-Math.exp(-8*dt));poseCar(r.c,r.x,r.z,r.hs,r.v,r.sw,dt,clamp(o.k*r.v*r.v*.0016,-.05,.05))}};

/* ---------- FİZİKA ---------- */
const drive=dt=>{const mk=mode=='mek'&&MKT?MKT.ctl(Math.max(inp.u,inp.tg),Math.max(inp.d,inp.tb)):null,gas=mk?mk.gas:Math.max(inp.u,inp.tg),brk=mk?mk.brk:Math.max(inp.d,inp.tb),hb=inp.hb||inp.th||mk&&mk.hold,fall=pl.fall>0,ok=count<=0&&!fall;inp.gas=fall?0:gas;if(fall){pl.fall=Math.max(0,pl.fall-dt);const r=QZ&&QZ.of(pl);if(r&&r.ph<3)pl.fall=Math.max(pl.fall,1)}
  // 2026: düz xətlərdə X-mode (az müqavimət), Boost elektrik enerjisini işlədir
  const xm=mode=='yaris'&&!!TR.p[pl.ti]?.xm&&!brk,bo=mode=='yaris'&&!!(inp.horn||inp.thn)&&pl.bat>.02&&ok&&gas>0;pl.xm=xm;pl.bo=bo;if(mode=='yaris')pl.bat=clamp(pl.bat+(bo?-.25:0)*dt+brk*.16*dt+(gas?.004:.03)*dt,0,1);
  if(pv.flap){pv.fa=lerp(pv.fa,xm?0:.45,1-Math.exp(-6*dt));pv.flap.rotation.x=pv.fa}
  const fx=Math.sin(pl.h),fz=Math.cos(pl.h);let vf=pl.vx*fx+pl.vz*fz,vr=-pl.vx*fz+pl.vz*fx;const av0=Math.abs(vf);
  // birbaşa sükan: komanda dərhal maşının istiqamətinə keçir
  const sx=fall?0:clamp(inp.r+inp.tr-inp.l-inp.tl+inp.ax,-1,1);pl.ks=lerp(pl.ks||0,sx,1-Math.exp(-(inp.ax?13:Math.abs(sx)>Math.abs(pl.ks||0)?lerp(8,4,clamp(Math.abs(pl.vf||0)/40,0,1)):13)*dt));
  const n=near(pl.x,pl.z,2);pl.n=n;const offR=mode!='yaris'&&(!n||n.e>5.5)&&!MKG.inside(pl.x,pl.z),dz=pl.daze=Math.max(0,(pl.daze||0)-dt),ctl=1-clamp(dz*1.1,0,.4);
  const fe=GZ()&&pl.fuel<=0;if(GZ()){pl.fuel=Math.max(0,pl.fuel-pl.fc*(.0006+gas*.0034*(.4+.6*Math.abs(vf)/pl.max))*dt)}
  if(mk)vf-=9.4*(pl.sl||0)*dt;/* yoxuşda maşın geri sürüşür */
  if(ok){const a0=Math.abs(vf);if(gas&&!(fe&&vf>6))vf+=(fe?.25:1)*dmgK()*(vf<0?30:ENG(xm||bo?{acc:pl.acc*(bo?1.14:1),max:pl.max*(xm?1.05:1)*(bo?1.02:1)}:pl,a0))*gas*dt*(hb?.5:1);if(mode!='yaris'&&pv&&pv.dmg>=100&&vf>9)vf-=6*dt;if(brk)vf+=vf>.6?-pl.brk*wxB()*brk*dt:-9*Math.max(0,1+vf/13)*brk*dt;
    // yuvarlanma + hava müqaviməti həmişə; qaz buraxılanda mühərrik əyləci
    const rs=.3+.00042*(xm?.65:1)*a0*a0+(gas?0:1.3+.04*a0);vf-=Math.sign(vf)*Math.min(Math.abs(vf),rs*dt)}else if(fall){vf*=Math.exp(-1.9*dt);vr*=Math.exp(-1.9*dt)}else{vf=0;vr=0}
  /* əl əyləci yalnız arxa təkərləri kilidləyir; yan sürüşəndə təsiri azalır. Dayanana yaxın güclü tutur (yoxuş) */if(hb)vf-=Math.sign(vf)*Math.min(Math.abs(vf),lerp(8,4.5*wxB(),clamp((Math.abs(vf)-1)/5,0,1))*Math.abs(vf)/Math.max(hyp(vf,vr),.1)*dt);if(offR)vf*=Math.exp(-(Math.abs(vf)>22?1.5:.2)*(pl.off??1)*dt);
  const av=Math.abs(vf),sa=pl.ks*lerp(.58,.085,clamp(av/48,0,1)**.6)*Math.min(1,(50/Math.max(av,1))**1.3)*(hb?1.5:1),cap=(hb?34:Math.max(26,pl.lat))/Math.max(av,4);let yt=-clamp(vf*Math.tan(sa)/(pl.mt?2.05:2.7),-cap,cap);
  if(pv.bl){const bOn=ok&&brk>0&&vf>.3;pv.bl.visible=bOn||headI>1;if(pv.bl.br!==bOn){pv.bl.br=bOn;for(const m of pv.bl.children)m.material=bOn?blM:blD}}if(cfg.assist&&!sx&&!hb&&av>7&&vf>0){let a=null;if(mode=='yaris'){const p=TR.p[(pl.ti+Math.round(av*.14/TR.step))%TR.n];a=Math.atan2(p.fx,p.fz)}else if(n&&n.e<0){a=Math.atan2(n.s.bx-n.s.ax,n.s.bz-n.s.az);if(Math.cos(a-pl.h)<0)a+=Math.PI}if(a!==null){const d=angd(pl.h,a);if(Math.abs(d)<.35)yt+=clamp(d*1.8,-cap*.5,cap*.5)}}
  // zərbədən gələn fırlanma sükandan ayrı saxlanır və tez sönür
  pl.sp=clamp((pl.sp||0)+pl.w-(pl.ws||0),-5,5)*Math.exp(-(dz>0?3.2:7)*dt);pl.yw=lerp(pl.yw||0,yt,1-Math.exp(-(pl.mt?lerp(10,7.5,clamp(av/45,0,1)):11)*dt));pl.ws=pl.w=pl.yw*ctl+pl.sp;pl.h+=pl.w*dt;
  const gx=Math.sin(pl.h),gz=Math.cos(pl.h),vx=fx*vf-fz*vr,vz=fz*vf+fx*vr;let f2=vx*gx+vz*gz,r2=-vx*gz+vz*gx;
  const r0=r2,gr=(hb?1.7:pl.gr*(1+clamp((Math.abs(r0)-1.2)*.3,0,.8)))*(offR?lerp(.95,.6,pl.off??1):1)*wxG()*lerp(.25,1,ctl);r2*=Math.exp(-gr*dt);
  /* drift: şin yan sürüşməni ani yox, sürtünmə həddi ilə yığır; sürət sürüşmə bucağına görə itir (yaşda az) */
  {const m=Math.max(30,1.8*Math.max(26,pl.lat)*wxG())*dt;if(Math.abs(r0-r2)>m)r2=r0-Math.sign(r0)*m;f2=Math.sign(f2)*Math.sqrt(f2*f2+Math.max(0,r0*r0-r2*r2)*(hb?.97:.9));const V=hyp(f2,r2),q=1-Math.min(1,8*wxG()*clamp(Math.abs(r2)/Math.max(V,2)-(hb?.1:.3),0,1)*dt/Math.max(V,.01));f2*=q;r2*=q}
  pl.slip=Math.abs(r2)+(dz>.1?Math.abs(pl.w)*2:0);pl.ac=lerp(pl.ac||0,(f2-(pl.vf||0))/dt,.12);pl.vf=f2;
  pl.vx=gx*f2-gz*r2;pl.vz=gz*f2+gx*r2;pl.x+=pl.vx*dt;pl.z+=pl.vz*dt;statics(pl);pl.y=surfY(pl.x,pl.z,pl.y||0);pl.sl=slopeOf(pl.h);if(!pl.fall&&Math.abs(pl.vf)>.5)pl.vf-=5*pl.sl*dt;pv.ey=pl.y;pv.lx=pl.x;pv.ly=pl.z;
  if(mode=='yaris'){const t=TR.p[pl.ti];pl.toff=(pl.x-t.x)*t.rx+(pl.z-t.z)*t.rz}
  if(inp.horn||inp.thn)for(const c of tr)if(c.on&&!c.park){const dx=c.x-pl.x,dz=c.z-pl.z;if(dx*gx+dz*gz>0&&hyp(dx,dz)<45)c.yl=2.5}
  const soft=pl.fw||isF()?.35:1;pl.st=clamp(sa*1.15,-.6,.6);if(pv.mt)pv.av=pl.w*f2;poseCar(pv,pl.x,pl.z,pl.h,f2,pl.st,dt,clamp(pl.w*av*.0026*soft,-.085,.085),clamp(-pl.ac*.0017*soft,-.035,.05))};
/* ---------- PİYADA: maşından düş, gəz, başqa maşına min (yalnız Gəzinti) ---------- */
let foot=null,curK=null;const parked=[];
const walkM=(()=>{const g=hum(...PVAR[2]);const ph=new T.InstancedBufferAttribute(new Float32Array(1),1);ph.setUsage(T.DynamicDrawUsage);g.setAttribute('aPh',ph);const m=new T.InstancedMesh(g,pedMat,1);m.frustumCulled=false;m.count=0;m.castShadow=true;scene.add(m);return m})();
const colDel=o=>{for(const l of colH.values()){const i=l.indexOf(o);if(i>=0)l.splice(i,1)}};
const parkAdd=(car,x,z,h,hw,hl,k,st)=>{const o={x,z,y:pl.y||0,hw,hd:hl,b:{x,z,h,hw,hl}};addCol(o);parked.push({y:pl.y||0,car,gr:car.gr,x,z,h,hw,hl,k,st,o});while(parked.length>3){const q=parked.shift();scene.remove(q.gr);colDel(q.o)}};
/* bayram bəzəkləri (bayram.js) */const BYR=window.BAYRAM?window.BAYRAM(BK,BVR.kit,{add:addCol,del:colDel,roads,roadAt,inGS,svcIn,year:()=>{const d=new Date;return d.getFullYear()+(d.getMonth()>5?1:0)}}):null;if(BYR)BYR.set(cfg.byr);
const parkDel=q=>{const i=parked.indexOf(q);if(i>=0)parked.splice(i,1);colDel(q.o)};
const parkClear=()=>{for(const q of parked){if(q.gr!==pv?.gr)scene.remove(q.gr);colDel(q.o)}parked.length=0};
const plFor=k=>{const c=SPEC[k]||SPEC.sedan;return{mt:0,off:1,fall:0,...c,max:c.max,acc:c.acc,brk:c.lat*1.25+8,x:0,z:0,h:0,vx:0,vz:0,vf:0,w:0,ti:0,bat:1,fuel:1,fc:c.fc||({kupe:1.3,suv:1.2,polis:1.05,jiquli:.9}[k]||1)}};
const footBtn=()=>{const b=$('bFoot');if(!b)return;const d=$('hbr');if(d)d.textContent=foot?'Qaç':mode=='mek'?'Əl əyl.':'Drift';b.hidden=!GZ();/* piyadanın siqnalı yoxdur */$('padH').hidden=!!foot;if(foot)for(const z of PADS)if(z.id=='padH')z.clr();b.textContent=(foot?'Min':'Düş')+(document.body.classList.contains('touch')?'':' (F)')};
const footToggle=()=>{if(state!='play'||!GZ())return;
  if(!foot){if(pl.fall>0)return;if(Math.abs(pl.vf)>3){say('Əvvəlcə dayan','Maşından düşmək üçün sürəti azalt',1.6);return}
    const lx=Math.cos(pl.h),lz=-Math.sin(pl.h),st={...pl};if(pv.mt)moPark(pv,1);st.fall=0;parkAdd(pv,pl.x,pl.z,pl.h,pl.hw,pl.hl,curK||cfg.car,st);
    foot={ph:0,car:parked.at(-1)};Object.assign(pl,{x:pl.x+lx*(pl.hw+.75),z:pl.z+lz*(pl.hw+.75),vx:0,vz:0,vf:0,w:0,hw:.32,hl:.32,m:.12});walkM.count=1;skid(false);footBtn();say('Piyadasan',(pv.mt?'Motosiklə':'Maşına')+' yaxınlaşıb F (və ya Min) bas',2);return}
  // min: əvvəl öz/park edilmiş maşın, sonra yoldakı maşın
  let best=null,bd=4.8;for(const q of parked){if(dY(q,pl))continue;const d=hyp(q.x-pl.x,q.z-pl.z)-q.hw;if(d<bd){bd=d;best={park:q}}}
  for(const c of tr){if(!c.on||dY(c,pl))continue;const ex=pl.x-c.x,ez=pl.z-c.z,fl=Math.abs(ex*Math.sin(c.h)+ez*Math.cos(c.h))-c.hl,fs=Math.abs(ex*Math.cos(c.h)-ez*Math.sin(c.h))-c.hw,d=hyp(Math.max(fl,0),Math.max(fs,0))+.3;if(d<bd-.5){if(!c.park&&c.v>3)continue;bd=d;best={tr:c}}}
  if(!best){say('Yaxında maşın yoxdur','Maşının yanına get. Yoldakı maşının qabağına keç, dayanacaq',2.2);return}
  if(best.park){const q=best.park;parkDel(q);pv=q.car;Object.assign(pl,q.st,{x:q.x,z:q.z,y:q.y,h:q.h,vx:0,vz:0,vf:0,w:0});curK=q.k==cfg.car?null:q.k;if(pv.mt)moPark(pv,0);say(pv.mt?'Motosiklə mindin':'Maşına mindin','',1.2)}
  else{const c=best.tr,k=c.amb?'tyard':c.gk||TT[c.t].k,K=SPEC[k]?k:'sedan',col=c.col.getHex();c.on=false;
    pv=mkCar(K,K=='taksi'?0x55247a:col);Object.assign(pl,plFor(K),{x:c.x,z:c.z,y:c.y||0,h:c.h,vx:0,vz:0,vf:0,w:0,fuel:MR(.45,.9)});curK=K;if(K=='tyard'||K=='polis')sirenOn(pv);if(c.pol)foot=null,addStar(2,'Polis maşınını götürdün','');if(c.park)say('Maşına mindin',(SPEC[K]?.n||'Maşın')+', park edilmişdi',1.6);else{pedFlee(c.x,c.z,c.h,pl.hw);say(pv.mt?'Motosikli götürdün':'Maşını götürdün',(SPEC[K]?.n||'Maşın')+'. Sürücü düşüb qaçdı',2)}}
  foot=null;walkM.count=0;if(humW)humCnt(humW,0);camInit=true;footBtn()};
const footStep=dt=>{if(foot.lx!==undefined&&foot.ld>0){/* qabağı bağlıdırsa yerində qaçmır, dayanır */const go=((pl.x-foot.lx)*Math.sin(foot.lh)+(pl.z-foot.lz)*Math.cos(foot.lh))/foot.ld;if(pl.vf>.25&&go<pl.vf*.6){foot.bk=.3;foot.bv=Math.max(.2,go);pl.vf=Math.min(pl.vf,Math.max(foot.bv,pl.vf*.5))}}if(foot.bk>0)foot.bk-=dt;foot.lx=pl.x;foot.lz=pl.z;foot.ld=dt;const b=Math.max(inp.d,inp.tb),sx=clamp(inp.r+inp.tr-inp.l-inp.tl+inp.ax,-1,1),run=inp.hb||inp.th||inp.horn||inp.thn,f=b?0:Math.max(inp.u,inp.tg,run?1:0);
  /* insan kimi: dönmə sürəti yumşaq artıb azalır, bədən istiqaməti yavaş-yavaş çevrilir */
  foot.tr=lerp(foot.tr||0,sx*(f?2.4:2.0),1-Math.exp(-7*dt));pl.h-=foot.tr*dt;const sp=foot.bk>0&&f?foot.bv:f?(run?8.4:2.7)*f:b?-1.4*b:0,v0_=pl.vf;pl.vf=lerp(pl.vf,sp,1-Math.exp(-(sp>Math.abs(pl.vf)?(run?2.6:3.2):run||pl.vf<3.5?5.5:3.4)*dt));foot.lh=pl.h;foot.ac=lerp(foot.ac||0,(pl.vf-v0_)/Math.max(dt,1e-3),1-Math.exp(-8*dt));
  pl.vx=Math.sin(pl.h)*pl.vf;pl.vz=Math.cos(pl.h)*pl.vf;pl.x+=pl.vx*dt;pl.z+=pl.vz*dt;statics(pl);pl.n=near(pl.x,pl.z,2);foot.ph+=Math.abs(pl.vf)*dt*3.1;
  if(foot.vh===undefined)foot.vh=pl.h;foot.vh+=angd(foot.vh,pl.h)*(1-Math.exp(-9*dt));
  const av=Math.abs(pl.vf),tw=Math.abs(foot.tr),rk=clamp((av-2.9)/.8,0,1),stp=av<.05&&tw>.25,SM=humW&&HUM.find(Boolean).meta.sprint,sk=SM?clamp((av-5)/1.4,0,1):0;/* yeriş, yüngül qaçış, sürətli qaçış */
  foot.cy=(foot.cy||0)+(av*dt/(humW?lerp(lerp(1.496,2.357,rk),3.504*clamp(av/7.6,1,1.12),sk):lerp(1.37,2.6,rk))+(stp?tw*dt*.45:0))*Math.sign(pl.vf||1);
  const lean=clamp(foot.tr*av*.012,-.13,.13),pt=clamp(foot.ac*.016,-.12,.14);foot.ln=lerp(foot.ln||0,lean,1-Math.exp(-6*dt));
  pl.y=surfY(pl.x,pl.z,pl.y||0);pl.sl=0;pdm.position.set(pl.x,pl.y,pl.z);pdm.rotation.set(pt,foot.vh,foot.ln,'YXZ');pdm.scale.set(1,1,1);pdm.updateMatrix();
  if(humW){walkM.count=0;humCnt(humW,1);humW.m.setMatrixAt(0,pdm.matrix);humW.m.instanceMatrix.needsUpdate=true;humMix(HUM.find(Boolean),humW.an.array,av,rk,stp?.55:clamp(av/.9,0,1),foot.cy,sk);humW.an.needsUpdate=true;return}
  walkM.geometry.attributes.aPh.array[0]=av>.2?foot.ph:0;walkM.geometry.attributes.aPh.needsUpdate=true;walkM.setMatrixAt(0,pdm.matrix);walkM.instanceMatrix.needsUpdate=true};
/* oyunçu piyadası: dayanma/yeriş və yeriş/qaçış arasında hamar keçid (iki pozanın qarışığı) */
const humMix=(H,arr,av,rk,wk,cy,sk=0)=>{const fr=([o,c])=>o+Math.round((cy%1+1)%1*c)%c;
  if(wk<=0){humSet(H,arr,0,2,humIdle(0));return}if(wk<1){arr[0]=humRow(H.meta.parado,humIdle(0));arr[1]=fr(H.meta.andar);arr[2]=wk;return}
  if(sk>0&&sk<1){arr[0]=fr(H.meta.correr);arr[1]=fr(H.meta.sprint);arr[2]=sk;return}
  if(sk>=1){humSet(H,arr,0,3,cy);return}
  if(rk>0&&rk<1){arr[0]=fr(H.meta.andar);arr[1]=fr(H.meta.correr);arr[2]=rk;return}
  humSet(H,arr,0,rk>=1?1:0,cy)};
const reset=()=>{if(state!='play')return;if(mode=='mek')return MKT.reset();if(foot)return;if(mode=='yaris'){const o=trAt(pl.ti*TR.step,{}),h=pl.ti;place(o.x,o.z,Math.atan2(o.fx,o.fz));pl.ti=h;return}const n=near(pl.x,pl.z,12);if(n)placeOn(pl,pl.h);camInit=true};
const fx=dt=>{const s=pl.slip>3.6&&Math.abs(pl.vf)>4;skid(s);if(s&&Math.random()<.7)for(const k of pl.mt?[0]:[-.8,.8])smoke.add(pl.x-Math.sin(pl.h)*pl.hl*.6-Math.cos(pl.h)*k,.4+(pl.y||0),pl.z-Math.cos(pl.h)*pl.hl*.6+Math.sin(pl.h)*k,pl.vx*.1,1.4,pl.vz*.1,.65,0);if(dmgOn()&&pv.dmg>45&&Math.random()<(pv.dmg>75?.9:.35)*dt*30){const f=Math.sin(pl.h),g=Math.cos(pl.h),q=pl.hl*.62;smoke.add(pl.x+f*q+MR(-.3,.3),1.05+(pl.y||0),pl.z+g*q+MR(-.3,.3),pl.vx*.5+MR(-.4,.4),MR(.9,1.8),pl.vz*.5+MR(-.4,.4),pv.dmg>75?1.1:.8,0)}
  sparks.step(dt);smoke.step(dt);chips.step(dt);flyStep(dt)};

/* ---------- KAMERA ---------- */
/* şüşəsilənin səsi: on=1 rezinin şüşədə sürüşməsi (ts saniyə), on=0 dönüş nöqtəsində motorun yumşaq tıqqıltısı */
const wipSnd=(on,ts,r)=>{if(!ac||!cfg.snd||!audio.nb||state!='play')return;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime,L=on?ts:.09;s.buffer=audio.nb;s.loop=true;if(on){f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(520,t);f.frequency.linearRampToValueAtTime(980,t+L*.5);f.frequency.linearRampToValueAtTime(560,t+L);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(lerp(.075,.045,Math.min(1,r)),t+L*.45);g.gain.linearRampToValueAtTime(.0001,t+L)}else{f.type='lowpass';f.frequency.value=170;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+L)}s.connect(f);f.connect(g);g.connect(audio.sfx||audio.out);s.start(t,Math.random()*.5);s.stop(t+L+.02)}catch(e){}};
const CKP=window.mkCockpit?window.mkCockpit({T,scene,XG,GM,SPEC,sun,hemi,sky,wipSnd,touch:matchMedia('(pointer:coarse)').matches,noMir:()=>[lfM,rainM,splM,curM,boltM,refM,dustM,gdM,debM,bankM,sprM,guide]}):null;
const cl=new T.Vector3,cp=new T.Vector3,SHOW=P(.3634,.83737);let spin=.5,drag=0;
const lookStep=dt=>{const kt=look.x||look.b?Math.PI*(look.y<0?-1:1):look.q&&look.e?Math.PI:look.q?Math.PI/2:look.e?-Math.PI/2:null;look.idle+=dt;if(kt!==null||camInit||Math.abs(pl.vf||0)>.8)look.st=0;const hd=look.st&&!look.drag;if(look.drag)look.p=look.dp;else if(!hd&&(kt!==null||look.idle>.4)){look.p*=Math.exp(-6*dt);if(Math.abs(look.p)<1e-3)look.p=0}if(look.drag){look.y=look.dy;look.k=0}else if(kt!==null){look.k=1;look.y+=angd(look.y,kt)*(1-Math.exp(-10*dt))}else if(!hd&&(look.k||look.idle>.4)){look.y+=angd(look.y,0)*(1-Math.exp(-(look.k?14:6)*dt));if(Math.abs(look.y)<.01)look.k=0}if(Math.abs(look.y)<1e-3&&kt===null&&!look.drag)look.y=0};
const camera=dt=>{const W=VW(),H=VH();if(state=='menu'){if(CKP)CKP.leave();if(!drag)spin+=dt*.16*(calm?0:1);const w=W>=760,ls=!w&&W>H,F=isF(),f=PL('flame'),base=Math.atan2(SHOW.x-f.x,SHOW.z-f.z),a=base+Math.sin(spin*.5)*.22,MB=pv.mt,d=(w?8.6:ls?8.2:13)*(MB?.52:isBus(pv.k)?1.75:1);pv.gr.rotation.y=base+spin;
    cam.position.set(SHOW.x+Math.sin(a)*d,MB?1.35:1.95,SHOW.z+Math.cos(a)*d);cam.lookAt(SHOW.x,MB?.72:w?1.25:1.3,SHOW.z);cam.fov=w?40:ls?40:46;const r=$('menu').getBoundingClientRect();if(w||ls)cam.setViewOffset(W,H,-r.right/2,0,W,H);else cam.setViewOffset(W,H,0,(H-r.top)/2,W,H);cam.updateProjectionMatrix();return}
  if(cam.view&&cam.view.enabled)cam.clearViewOffset();
  /* içəridən sürüş (bütün maşınlar): salon, sükan və əllər cockpit.js-dədir */
  if(CKP&&camMode==2&&!foot&&!pv.mt){lookStep(dt);const ep=EP[isF()?'f1':curK||cfg.car]||EP.sedan,rd=ep[0]?ep[2]:0,rp=pl.rpm||ep[1];pl.ch=pl.h;camInit=false;CKP.step({pv,look:look.y,lp:look.p,dt,v:pl.vf||0,w:pl.w||0,ac:pl.ac||0,ks:pl.ks||0,gas:inp.gas||0,rpm:rp,red:rd,rf:rd?clamp(rp/rd,0,1):clamp(Math.abs(pl.vf||0)/pl.max*.7+(inp.gas||0)*.3,0,1),gear:pl.gear||1,fuel:GZ()?pl.fuel:1,bat:pl.bat,h:pl.h,clk:$('clock')&&!$('clock').hidden?$('clock').textContent:'',bl:Math.abs(pl.ks||0)>.35&&Math.abs(pl.vf||0)<9&&Math.abs(pl.vf||0)>.5?-Math.sign(pl.ks):0,t:clock,por:cam.aspect<1,shake,rain:WX.rn*(WX.ri||0)*(WX.cv>.03?1-WX.cv:1),lf:WX.lf||0,mir:cfg.mir??1},cam);shake=shake>.01?shake*Math.exp(-7*dt):0;return}
  if(CKP)CKP.leave();
  const por=cam.aspect<1,F=isF(),TZ=isTk(curK||cfg.car)&&!foot&&camMode<2,BZ=(isBus(curK||cfg.car)||TZ)&&!foot&&camMode<2,MB=pv.mt&&!foot,D=foot?3.6*(por?1.2:1):([7.4,12.5,-.2][camMode]+(F?-.7:0)+(TZ?4.6:BZ?6.5:0)-(MB&&camMode<2?1.9:0))*(por?1.14:1),Hh=foot?2.1:([2.55,5.6,1.28][camMode]-(F&&camMode<2?.35:0)+(BZ?1.9:0)-(MB&&!camMode?.25:0))*(por&&!(MB&&camMode==2)?1.22:1),v=clamp(Math.abs(pl.vf)/80,0,1);let h=pl.h;const bh=Math.abs(pl.vf)>4?Math.atan2(pl.vx,pl.vz):h;if(camMode<2&&pl.vf>4&&!MB)h+=clamp(angd(h,bh),-.6,.6)*.5;
  if(camInit||!MB){if(camInit)pl.ch=h;pl.cw=0}
  /* motosikl: yaylı (kritik sönümlü) izləmə, kamera döngəyə yumşaq girib yumşaq çıxır, titrəmir */
  if(MB&&!camInit){const o=camMode==2?9:lerp(8.5,6.5,clamp(Math.abs(pl.vf)/45,0,1)),n=Math.max(1,Math.ceil(dt*60)),q=dt/n;for(let i=0;i<n;i++){pl.cw+=(angd(pl.ch,h)*o*o-2*o*pl.cw)*q;pl.ch+=pl.cw*q}}else pl.ch+=angd(pl.ch,h)*(1-Math.exp(-(camMode==2?40:mode=='yaris'?9:7)*dt));
  lookStep(dt);
  const s=Math.sin(pl.ch+look.y),c=Math.cos(pl.ch+look.y);
  if(camMode==2){const bf=isBus(curK||cfg.car)?4.75:MB?(pv.fpv||pv.fp0)[1]:.55;cp.set(pl.x+Math.sin(pl.h)*bf,(MB?(pv.fpv||pv.fp0)[0]:Hh)+(F?-.1:MB?0:.12)+(isBus(curK||cfg.car)?1.15:0),pl.z+Math.cos(pl.h)*bf);if(MB){const e=cp.y,q=-Math.sin(pv.ln)*e;cp.x+=Math.cos(pl.h)*q;cp.z-=Math.sin(pl.h)*q;cp.y=e*Math.cos(pv.ln)}cl.set(cp.x+s*30,MB?cp.y-7.8:1.1,cp.z+c*30)}else{cp.set(pl.x-s*(D+v*.8),Hh,pl.z-c*(D+v*.8));cl.set(pl.x+s*8,1.15,pl.z+c*8)}
  if(look.p){const p=look.p,R=hyp(cl.x-cp.x,cl.z-cp.z),k=gsSm(Math.abs(p)/.6);
    if(p>0||camMode==2){const b=Math.atan2(cl.y-cp.y,R);if(camMode<2)cp.y=lerp(cp.y,Math.min(cp.y,1.5),k);cl.y=cp.y+Math.tan(clamp(b+p,-1.3,1.3))*R}
    else{/* maşının ətrafında yuxarı qalxan dairə */const d=hyp(cp.x-pl.x,cp.z-pl.z),q=Math.hypot(d,cp.y-1.15),e=Math.min(1.1,Math.atan2(cp.y-1.15,d)-p);cp.set(pl.x-s*q*Math.cos(e),1.15+q*Math.sin(e),pl.z-c*q*Math.cos(e));cl.x=lerp(cl.x,pl.x,k);cl.z=lerp(cl.z,pl.z,k)}}
  {const y0=pl.y||0;pl.cy=camInit||pl.cy===undefined?y0:lerp(pl.cy,y0,1-Math.exp(-(camMode==2?40:11)*dt));cp.y+=pl.cy;cl.y+=pl.cy+(camMode==2?30:8)*(pl.sl||0)*Math.cos(look.y);if(camMode==2)cp.y+=.55*(pl.sl||0);else{camGS(cp,y0);const gy=surfY(cp.x,cp.z,y0);if(Math.abs(gy-y0)<3)cp.y=Math.max(cp.y,gy+1.1)}}camInit=false;cam.position.copy(cp);if(shake>.01){cam.position.x+=MR(-.22,.22)*shake;cam.position.y+=MR(-.16,.16)*shake;shake*=Math.exp(-7*dt)}cam.lookAt(cl);if(MB&&camMode==2)cam.rotateZ(-pv.ln*.3);const f=(por?72:56)+v*8;if(Math.abs(cam.fov-f)>.05){cam.fov=f;cam.updateProjectionMatrix()}};

/* ---------- XƏRİTƏ EKRANI ---------- */
const MX0=X(.6),MX1=X(1.38),MZ0=Z(.65),MZ1=Z(.29),CX0=X(.782),CX1=X(.958),CZ0=Z(.4445),CZ1=Z(.333),MS=Math.min(.34,(LOWM?1800:3600)/(MX1-MX0));
const landPath=(g,f)=>{g.beginPath();for(const L of[LAND,ISL]){L.forEach((p,i)=>g[i?'lineTo':'moveTo'](...f(p)));g.closePath()}};
const roadsPath=(g,f,k)=>{for(const [c,e] of[['#2b1038',5],['#fff',0]]){g.strokeStyle=c;g.lineCap=g.lineJoin='round';for(const r of roads){g.lineWidth=Math.max(1.6,(r.w+e)*k);g.beginPath();r.pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...f(p)));g.stroke()}}};
const lakeFill=(g,f)=>{g.fillStyle='#3d8ea6';for(const l of LAKE){g.beginPath();l.P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...f(p)));g.fill()}};
const mBase=cv(Math.ceil((MX1-MX0)*MS),Math.ceil((MZ1-MZ0)*MS),(g,w,h)=>{const f=p=>[(p.x-MX0)*MS,(p.z-MZ0)*MS];g.fillStyle='#3d8ea6';g.fillRect(0,0,w,h);landPath(g,f);g.fillStyle='#7d5a8c';g.fill();lakeFill(g,f);roadsPath(g,f,MS)});
const trLine=(g,f,w)=>{g.lineJoin='round';for(const [c,k] of[['#2b1038',w+4],['#ffd24a',w]]){g.strokeStyle=c;g.lineWidth=k;g.beginPath();TR.p.forEach((p,i)=>g[i?'lineTo':'moveTo'](...f(p)));g.closePath();g.stroke()}};
const mg=$('mini').getContext('2d');
const miniSeg=new Set;
const MCW=640,mC=document.createElement('canvas');mC.width=mC.height=MCW;const mCg=mC.getContext('2d');let mCk=0,mCx=0,mCz=0,mCs=0;
let mzK=1;const mini=()=>{const g=mg,w=256;if(mode=='mek'&&MKT.mini(g))return;mzK=lerp(mzK,1+clamp(Math.abs(pl.vf)-8,0,60)/32,.12);const K=(mode=='yaris'?.51:.646)/mzK,u=1/K;g.setTransform(1,0,0,1,0,0);g.fillStyle='#3d8ea6';g.fillRect(0,0,w,w);g.setTransform(K,0,0,K,w/2-pl.x*K,w/2-pl.z*K);const RY=mode=='yaris',PX0=RY?RC.x+(pl.x-RC.x)/RSC:pl.x,PZ0=RY?RC.z+(pl.z-RC.z)/RSC:pl.z;if(RY){g.translate(RC.x,RC.z);g.scale(RSC,RSC);g.translate(-RC.x,-RC.z)}g.imageSmoothingEnabled=true;g.drawImage(mBase,MX0,MZ0,mBase.width/MS,mBase.height/MS);const f=p=>[p.x,p.z];
  // yaxın yollar vektorla, kəskin
  /* yaxın yollar vektorla, ayrıca kətana keşlənir: yalnız uzaqlaşanda/zoom dəyişəndə yenidən çəkilir */
  {const span=w*.72*u*2.4;if(!mCk||Math.abs(K/mCk-1)>.15||Math.abs(PX0-mCx)>span*.22||Math.abs(PZ0-mCz)>span*.22){mCk=K;mCx=PX0;mCz=PZ0;mCs=span;const q=mCg,sc=MCW/span;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,MCW,MCW);q.setTransform(sc,0,0,sc,MCW/2-PX0*sc,MCW/2-PZ0*sc);
  miniSeg.clear();const cx=Math.floor(PX0/CELL),cz=Math.floor(PZ0/CELL),rr=Math.ceil(span*.5/CELL)+1;for(let i=-rr;i<=rr;i++)for(let j=-rr;j<=rr;j++){const l=segH.get((cx+i)*4096+cz+j);if(l)for(const s_ of l)miniSeg.add(s_)}
  q.lineCap=q.lineJoin='round';const by=new Map;for(const s_ of miniSeg){const k=s_.half;if(!by.has(k))by.set(k,[]);by.get(k).push(s_)}for(const a of by.values())a.sort((x,y)=>x.i-y.i);for(const [c,e] of[['#2b1038',5],['#fff',0]]){q.strokeStyle=c;for(const [h,a] of by){q.lineWidth=Math.max(1.6*u,(h*2+e)*.34*u*1.9*K/.646);q.beginPath();let lb=null;for(const s_ of a){if(!lb||lb.b!==s_.a||lb.road!==s_.road)q.moveTo(s_.ax,s_.az);q.lineTo(s_.bx,s_.bz);lb=s_}q.stroke()}}}
  g.drawImage(mC,mCx-mCs/2,mCz-mCs/2,mCs,mCs)}
  if(RY)g.setTransform(K,0,0,K,w/2-pl.x*K,w/2-pl.z*K);if(mode=='yaris')trLine(g,f,7.5*u);else if(route.length>1){g.strokeStyle='#ff6b2c';g.lineWidth=9*u;g.lineJoin='round';g.beginPath();route.forEach((p,i)=>g[i?'lineTo':'moveTo'](...f(p)));g.stroke()}
  for(const r of rivals){g.fillStyle='#e8412b';g.beginPath();g.arc(r.x,r.z,8*u,0,7);g.fill()}
  if(GZ()&&finesOn()){const m=w*.72*u;for(const c of RAD){if(Math.abs(c.x-pl.x)>m||Math.abs(c.z-pl.z)>m)continue;g.fillStyle='#fff';g.strokeStyle='#d8262b';g.lineWidth=3.5*u;g.beginPath();g.arc(c.x-c.gz*c.half*.6,c.z+c.gx*c.half*.6,6*u,0,7);g.fill();g.stroke()}}
  for(const q of CU)if(q.act&&!q.wr){g.fillStyle=(clock*3+q.ix)%2<1?'#2f6bff':'#ff2a2a';g.strokeStyle='#fff';g.lineWidth=2*u;g.beginPath();g.arc(q.x,q.z,9*u,0,7);g.fill();g.stroke()}
  g.setTransform(1,0,0,1,0,0);if(target){let dx=(target.sx-pl.x)*K,dz=(target.sz-pl.z)*K;const d=hyp(dx,dz);if(d>108){dx*=108/d;dz*=108/d}g.fillStyle='#ff6b2c';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(w/2+dx,w/2+dz,11,0,7);g.fill();g.stroke()}
  g.translate(w/2,w/2);g.rotate(Math.PI-pl.h);g.fillStyle='#2b1038';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(0,-17);g.lineTo(12,13);g.lineTo(0,7);g.lineTo(-12,13);g.closePath();g.stroke();g.fill()};
let mv=null,ms={z:1,x:0,y:0};
const bigMap=()=>{const c=$('big'),d=Math.min(devicePixelRatio||1,2),w=VW(),h=VH();c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.scale(d,d);const b=Math.max(Math.min(w/(CX1-CX0),h/(CZ1-CZ0)),Math.min(h/(CZ1-CZ0),w/(CX1-CX0)*2)),k=b*ms.z;mv={k,ox:w/2-ms.x*k,oy:h/2-ms.y*k};const f=p=>[p.x*k+mv.ox,p.z*k+mv.oy];
  g.fillStyle='#3d8ea6';g.fillRect(0,0,w,h);landPath(g,f);g.fillStyle='#7d5a8c';g.fill();lakeFill(g,f);roadsPath(g,f,k*.9);
  if(mode=='yaris')trLine(g,f,5);if(mode!='yaris'&&route.length>1){g.strokeStyle='#ff6b2c';g.lineWidth=5;g.lineJoin='round';g.beginPath();route.forEach((p,i)=>g[i?'lineTo':'moveTo'](...f(p)));g.stroke()}
  const boxes=[],fits=(x,y,a,b)=>{if(boxes.some(q=>Math.abs(q[0]-x)<(q[2]+a)/2&&Math.abs(q[1]-y)<(q[3]+b)/2))return false;boxes.push([x,y,a,b]);return true};
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  if(GZ()){const sz=clamp(k*7,7,12);for(const q of[...YDM,...SVC]){const [x,y]=f(q);if(x<-20||y<-20||x>w+20||y>h+20)continue;g.fillStyle=target===q?'#ff6b2c':q.srv?'#1f5fbf':'#1f9d55';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(x-sz,y-sz,sz*2,sz*2,3):g.rect(x-sz,y-sz,sz*2,sz*2);g.fill();g.stroke();if(!q.ydm){g.save();g.translate(x,y);g.rotate(.785);g.fillStyle=g.strokeStyle='#fff';g.fillRect(-sz*.13,-sz*.3,sz*.26,sz*.95);g.lineWidth=sz*.26;g.beginPath();g.arc(0,-sz*.42,sz*.3,-.9,4.04);g.stroke();g.restore();continue}g.fillStyle='#fff';g.fillRect(x-sz*.45,y-sz*.55,sz*.6,sz*1.1);g.fillStyle=target===q?'#ff6b2c':q.srv?'#1f5fbf':'#1f9d55';g.fillRect(x-sz*.32,y-sz*.42,sz*.34,sz*.3);g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(x+sz*.15,y-sz*.2);g.lineTo(x+sz*.55,y-sz*.05);g.lineTo(x+sz*.55,y+sz*.45);g.stroke()}}
  if(GZ()&&finesOn()&&k>.12)for(const c of RAD){const [x,y]=f({x:c.x-c.gz*c.half,z:c.z+c.gx*c.half});if(x<-20||y<-20||x>w+20||y>h+20)continue;const s=clamp(k*8,5,9);g.fillStyle='#fff';g.strokeStyle='#d8262b';g.lineWidth=s*.4;g.beginPath();g.arc(x,y,s,0,7);g.fill();g.stroke();if(s>7){g.fillStyle='#111';g.font='800 '+Math.round(s*(c.lim>99?.8:1))+'px Arial,sans-serif';g.fillText(c.lim,x,y+.5)}}
  for(const p of PLACES){const [x,y]=f(p);boxes.push([x,y,12,12]);g.fillStyle=cfg.seen.includes(p.name)?'#ffd24a':'#fff';g.strokeStyle='#2b1038';g.lineWidth=2.5;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.stroke()}
  const lab=(t,x,y,s,col,bg)=>{g.font='700 '+s+'px "Fira Sans Extra Condensed","Arial Narrow",sans-serif';const m=g.measureText(t).width+8;for(const [ax,ay] of[[0,-15],[m/2+9,0],[-m/2-9,0],[0,16]])if(fits(x+ax,y+ay,m,s+4)){g.strokeStyle=bg;g.lineWidth=4;g.strokeText(t,x+ax,y+ay);g.fillStyle=col;g.fillText(t,x+ax,y+ay);return}};
  for(const p of PLACES){const [x,y]=f(p);lab(p.name,x,y,15,'#fff','#2b1038')}
  for(const r of[...roads].sort((a,b)=>b.w-a.w)){const [x,y]=f(r.pts[r.pts.length*.5|0]);lab(r.name,x,y,14,'#fff','#1557b0')}
  g.font='700 20px "Fira Sans Extra Condensed",sans-serif';g.fillStyle='#e6f5f9';g.fillText('Xəzər dənizi',...f(P(.356,.885)));
  const [x,y]=f(pl);g.translate(x,y);g.rotate(Math.PI-pl.h);g.fillStyle='#ff6b2c';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(0,-14);g.lineTo(10,11);g.lineTo(0,6);g.lineTo(-10,11);g.closePath();g.stroke();g.fill()};
const openMap=()=>{if(state!='play')return;state='map';mapMute(true);ms=mode=='yaris'?{z:VW()<700?2.6:4.2,x:X(.8435),y:Z(.3694)}:(pl.x>CX0&&pl.x<CX1&&pl.z>CZ0&&pl.z<CZ1)?{z:1,x:VW()<700?clamp(pl.x,X(.83),X(.91)):(CX0+CX1)/2,y:(CZ0+CZ1)/2}:{z:1,x:pl.x,y:pl.z};$('mapYdm').hidden=!GZ();$('mapSrv').hidden=!GZ();$('mapTip').textContent=GZ()?'Getmək istədiyin məkana, yaşıl YDM və ya göy servis nişanına toxun. Bütün Abşeronu görmək üçün iki barmaqla uzaqlaşdır.':mode=='yaris'?'Bakı şəhər halqası: 6 km, 20 dönmə.':'Sürüşdürərək bax, iki barmaqla yaxınlaşdır.';show('mapv');$('hud').hidden=true;bigMap()};
/* xəritə açıqkən bütün oyun səsləri (mühərrik, hava, radio, DJ) susur */const mapMute=on=>{try{if(ac)on?ac.suspend():ac.resume()}catch(e){}try{const sy=window.speechSynthesis;if(sy)on?sy.pause():sy.resume()}catch(e){}if(on&&own.el&&!own.el.paused)own.el.pause()};
const closeMap=()=>{state='play';show('hud');mapMute(false)};
const goYdm=()=>{if(!GZ()||!YDM.length)return;const q=[...YDM].sort((a,b)=>hyp(a.x-pl.x,a.z-pl.z)-hyp(b.x-pl.x,b.z-pl.z))[0];setTarget(q);reroute();say('⛽ Ən yaxın YDM',km(hyp(q.x-pl.x,q.z-pl.z))+' uzaqlıqda, yol göstərilir',2.2);if(state=='map')closeMap()};
{const c=$('big'),pt=new Map;let mvd=0,pd=0;c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);pt.set(e.pointerId,[PX(e),PY(e)]);if(pt.size==1)mvd=0;pd=0};
 c.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=PX(e)-p[0],dy=PY(e)-p[1];pt.set(e.pointerId,[PX(e),PY(e)]);mvd+=Math.abs(dx)+Math.abs(dy);if(pt.size==1){ms.x-=dx/mv.k;ms.y-=dy/mv.k}else{const [a,b]=[...pt.values()],d=hyp(a[0]-b[0],a[1]-b[1]);if(pd)ms.z=clamp(ms.z*d/pd,.12,6);pd=d;mvd=99}bigMap()};
 c.onpointerup=c.onpointercancel=e=>{pt.delete(e.pointerId);pd=0;if(mvd<9&&!pt.size&&GZ()&&e.type=='pointerup'){const x=(PX(e)-mv.ox)/mv.k,z=(PY(e)-mv.oy)/mv.k,p=[...PLACES,...YDM,...SVC].sort((a,b)=>hyp(a.x-x,a.z-z)-hyp(b.x-x,b.z-z))[0];if(hyp(p.x-x,p.z-z)*mv.k<(p.ydm||p.srv?40:60)){setTarget(p);reroute();say(p.ydm?'⛽ YDM':p.srv?'🔧 '+p.name:p.name,p.ydm?'Yanacaqdoldurma məntəqəsinə yol göstərilir':'Yol göstərilir',1.8);closeMap()}}};
 c.addEventListener('wheel',e=>{e.preventDefault();ms.z=clamp(ms.z*Math.exp(-e.deltaY*.0015),.12,6);bigMap()},{passive:false})}

/* ---------- DÜYMƏLƏR ---------- */
/* KÜÇƏ YARIŞI: şəhər yollarında nöqtədən nöqtəyə, 3 rəqib (rivals massivi, mode=='kuce') */
const SR=[['Bulvar → Zabrat','rbn','zab_0'],['Bayıl → Port Baku','bayil','port'],['Heydər Əliyev Mərkəzi → Tbilisi pr.','hae','tb1'],['Gənclik → Koroğlu','gnc','z8'],['Hava limanı → Mərdəkan','apt','mrd']];
let SRP=null,srT=0,srFin=[];const ORD=['1-ci','2-ci','3-cü','4-cü'];
const srPath=(a,b)=>{const A=vk[a],B=vk[b];if(A==null||B==null)return null;const F=makeField(B,1);if(!(F.d[A]<1e9))return null;const raw=[],hf=[];/* yolun öz yarımeni: körpüdə ən yaxın yol altdakı prospekt ola bilər */let v=A,g=0;while(v>=0&&g++<30000){raw.push(V[v]);if(v===B)break;const w=F.nx[v],e=w>=0&&V[w].adj.find(q=>q[0]===v);hf.push(e?e[2]:0);v=w}
  const ds=3,p=[{x:raw[0].x,z:raw[0].z}];let need=ds;for(let i=1;i<raw.length;i++){const a0=raw[i-1],b0=raw[i],L=hyp(b0.x-a0.x,b0.z-a0.z);let pos=0;while(L-pos>=need){pos+=need;p.push({x:lerp(a0.x,b0.x,pos/L),z:lerp(a0.z,b0.z,pos/L),half:hf[i-1]});need=ds}need-=L-pos}
  const n=p.length;for(let i=0;i<n;i++){const a0=p[Math.max(0,i-1)],b0=p[Math.min(n-1,i+1)],l=hyp(b0.x-a0.x,b0.z-a0.z)||1;p[i].fx=(b0.x-a0.x)/l;p[i].fz=(b0.z-a0.z)/l;if(!p[i].half){const q=near(p[i].x,p[i].z,2);p[i].half=q?q.s.half:7}}
  for(let i=0;i<n;i++){const a0=p[Math.max(0,i-5)],b0=p[Math.min(n-1,i+5)],an=Math.acos(clamp(a0.fx*b0.fx+a0.fz*b0.fz,-1,1)),k=an/(Math.max(1,Math.min(n-1,i+5)-Math.max(0,i-5))*ds);p[i].v=Math.min(60,Math.sqrt(7.5/Math.max(k,1e-4)))}
  for(let i=n-2;i>=0;i--)p[i].v=Math.min(p[i].v,Math.sqrt(p[i+1].v**2+2*7*ds));p[n-1].v=Math.min(p[n-1].v,30);return{p,n,ds,L:(n-1)*ds,end:p[n-1]}};
const srAt=s=>{const P=SRP,f=clamp(s/P.ds,0,P.n-1.001),i=f|0,t=f-i,a=P.p[i],b=P.p[i+1];return{x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),fx:lerp(a.fx,b.fx,t),fz:lerp(a.fz,b.fz,t),half:a.half,v:lerp(a.v,b.v,t)}};
/* yarış yolu körpü/altkeçiddən düz keçirsə orta zolaqlar, orada dönürsə yerdəki kənar zolaq */const srTurn=g=>{const P=SRP;if(!P)return false;if(P.gt?.has(g))return P.gt.get(g);P.gt=P.gt||new Map;let t=false;for(const q of P.p){const r=gsProj(g,q.x,q.z);if(r&&Math.abs(r.s)<g.T+5&&Math.abs(r.l)>g.dw+4&&Math.abs(r.l)<45){t=true;break}}P.gt.set(g,t);return t},srClamp=(q,o)=>{for(const g of GS){const r=!g.all&&gsProj(g,q.x,q.z);if(r&&Math.abs(r.l)<4&&Math.abs(r.s)<g.D+50)return srTurn(g)?Math.max(o,g.dw+1.9):Math.min(o,g.dw-1.7)}return o},srLane=(q,l)=>srClamp(q,srLane0(q,l)),srLane0=(q,l)=>l>0?Math.max(1.8,q.half-2):clamp(q.half*.33,1.6,Math.max(1.6,q.half-2));
const srStart=()=>{const R=SR[cfg.sr]||SR[0];SRP=srPath(R[1],R[2]);if(!SRP){say('Marşrut tapılmadı',R[0],2);return}
  const put=(s,l)=>{const q=srAt(s),o=srLane(q,l);return{x:q.x-q.fz*o,z:q.z+q.fx*o,h:Math.atan2(q.fx,q.fz),o}};const me=put(10,1);place(me.x,me.z,me.h);pl.si=3;pl.srS=10;pl.srDone=0;pl.srOff=0;
  const ks=Object.keys(XM).filter(k=>k!=cfg.car&&XG[k]).sort(()=>Math.random()-.5).slice(0,3),sk0=DIFF[cfg.diff??1][1];
  rivals=ks.map((k,i)=>{const sl=[[22,0],[22,1],[10,0]][i],g=put(sl[0],sl[1]),sp=SPEC[k],col=sp.cols[(Math.random()*sp.cols.length)|0],c=mkCar(k,col);c.gr.traverse(m=>{if(m.isMesh&&m.parent!==c.body)m.castShadow=false});return{c,k,s:sl[0],o:g.o,ot:g.o,ln:sl[1],v:0,sk:sk0*MR(.95,1.02),acc:sp.acc,max:sp.max*.97,x:g.x,z:g.z,h:g.h,st:0,done:0,lt:0}});
  const E=SRP.end;setTarget({name:R[0].split('→')[1].trim(),x:E.x,z:E.z,sx:E.x,sz:E.z,v:vk[R[2]]});srT=0;srFin=[];count=3.9;lt.T=0;lights(0);say(R[0],km(SRP.L)+', 3 rəqib. İşıqlar sönəndə sür!',3)};
const srStep=dt=>{if(!SRP)return;for(const r of rivals){const q=srAt(r.s),f=q.fx,g=q.fz;let tv=count>0?0:Math.min(q.v*r.sk,r.max);const gap=r.s-(pl.srS||0);tv*=gap>160?.9:gap>70?.96:gap<-220?1.08:1;if(r.done)tv=0;
    const obs=[],add=(x,z,v)=>{const ah=(x-r.x)*f+(z-r.z)*g;if(ah<-3||ah>16+r.v*1.1)return;obs.push({ah,lat:-(x-q.x)*g+(z-q.z)*f,v})};
    for(const c of tr)if(c.on&&Math.abs(c.x-r.x)<60&&Math.abs(c.z-r.z)<60)add(c.x,c.z,c.v||0);add(pl.x,pl.z,pl.vf||0);for(const o of rivals)if(o!==r)add(o.x,o.z,o.v);
    const bl=o=>{let m=null;for(const b of obs)if(Math.abs(b.lat-o)<2.4&&b.ah>-1&&(!m||b.ah<m.ah))m=b;return m};let m=bl(r.ot);
    if(m&&(r.lt-=dt)<=0){const alt=[srLane(q,0),srLane(q,1),...(q.half<8.5&&q.half>3?[-Math.min(2.4,q.half-1.6)]:[])/* dar küçədə qarşı tərəfdən ötür */].filter(o=>Math.abs(o-r.ot)>.8);for(const o of alt)if(!bl(o)){r.ot=o;r.lt=1.2;m=null;break}}
    if(m){tv=Math.min(tv,Math.max(0,m.v)*.95);if(m.ah<7)tv=Math.min(tv,m.ah<4?0:2)}
    if(!m&&!r.lt&&(r.ot<0?!bl(srLane(q,r.ln)):Math.random()<dt*.2))r.ot=srLane(q,r.ln);if(r.lt>0)r.lt=Math.max(0,r.lt-dt);
    if(tv>r.v)r.v+=Math.min(tv-r.v,Math.max(.6,ENG({acc:r.acc,max:r.max},r.v))*dt);else r.v=Math.max(tv,r.v-10*dt);
    r.s=Math.min(SRP.L,r.s+r.v*dt);r.o+=(clamp(srClamp(q,r.ot),r.ot<0?1.4-q.half:1.4,q.half-1.4)-r.o)*Math.min(1,dt*1.3);const q2=srAt(r.s),x=q2.x-q2.fz*r.o,z=q2.z+q2.fx*r.o,mv=hyp(x-r.x,z-r.z),ht=mv>.02?Math.atan2(x-r.x,z-r.z):r.h,h0=r.h;r.h+=angd(r.h,ht)*Math.min(1,dt*7);r.x=x;r.z=z;r.st=lerp(r.st,clamp(angd(h0,r.h)/Math.max(dt,1e-3)*.12,-.5,.5),.2);
    poseCar(r.c,r.x,r.z,r.h,r.v,-r.st,dt);if(!r.done&&r.s>=SRP.L-3){r.done=1;srFin.push(r)}
    const dx=pl.x-r.x,dz=pl.z-r.z,d=hyp(dx,dz);if(!foot&&d<4.1&&d>.01){const nx=dx/d,nz=dz/d,ov=4.1-d;pl.x+=nx*ov*.6;pl.z+=nz*ov*.6;r.ot-=(-nx*g+nz*f)*.8;const rvx=Math.sin(r.h)*r.v,rvz=Math.cos(r.h)*r.v,vn=(pl.vx-rvx)*nx+(pl.vz-rvz)*nz;if(vn<0){pl.vx-=nx*vn*.7;pl.vz-=nz*vn*.7;r.v=Math.max(0,r.v+vn*.3);if(-vn>1)react(-vn,{nx,nz,cx:r.x+nx*2,cz:r.z+nz*2},'car')}}}};
const srProg=()=>{const P=SRP.p,n=SRP.n;let bi=pl.si||0,bd=1e18;for(let i=Math.max(0,bi-15),e=Math.min(n-1,bi+70);i<=e;i++){const d=(P[i].x-pl.x)**2+(P[i].z-pl.z)**2;if(d<bd){bd=d;bi=i}}if(bd>3600&&fr%15==0)for(let i=0;i<n;i+=2){const d=(P[i].x-pl.x)**2+(P[i].z-pl.z)**2;if(d<bd){bd=d;bi=i}}pl.si=bi;pl.srS=bi*SRP.ds;pl.srOff=Math.sqrt(bd)};
const srRules=dt=>{if(count>0){if(!lt.T)lt.T=count;count-=dt;const n=count>0?Math.min(5,Math.floor((lt.T-count)/.7)+1):0;if(n!==lt.n){lights(n);if(n>0)ding(440);else{ding(880);say('Sür!','İşıqlar söndü',.8)}}}else{lt.T=0;if(!pl.srDone)srT+=dt;if(srT>1.5&&lt.n!==-1)lights(-1)}
  if(!SRP)return;srProg();let pos=1;for(const r of rivals)if(r.done||r.s>pl.srS)pos++;const left=Math.max(0,SRP.L-pl.srS),R=SR[cfg.sr]||SR[0];
  goal(pos+' / '+(rivals.length+1),R[0]+', '+km(left)+' qaldı, '+fmt(srT),pos>1);if(pl.srOff>40&&msgT<=0&&count<=0)say('Marşrutdan çıxdın','Narıncı oxları izlə',.8);
  const E=SRP.end;if(!pl.srDone&&count<=0&&hyp(E.x-pl.x,E.z-pl.z)<20&&left<40){pl.srDone=1;const pl_=1+srFin.length,key='sr_'+cfg.sr,rec=!cfg[key]||srT<cfg[key];if(rec)cfg[key]=srT;ding(659,880,1047);over(pl_==1?'Qalib gəldin!':ORD[pl_-1]+' yer',fmt(srT),(rec?'Bu marşrutda yeni rekord. ':'Rekord '+fmt(cfg[key])+'. ')+R[0]+', '+km(SRP.L)+'.')}};
const MODES={gez:['Gəzinti',PLACES.length+' məkan, bütün Abşeron','Vaxt yoxdur. Bakıdan Sumqayıta, Hava limanından Mərdəkana qədər gəz. Avtobus (qırmızı) və mikromobillik (yaşıl) zolaqları var. Piyadaları vurma: polis gələcək!'],taksi:['Taksi','Sərnişin daşı','Vaxt bitməmiş sərnişini götür və ünvana çatdır. Hər sifariş həm pul, həm əlavə vaxtdır.'],yaris:['Yarış','Bakı Şəhər Halqası 2026','Real 2026 start sırası: 22 bolid, 11 komanda. Sürücünü və bolidini seç, beş qırmızı işıq sönəndə start götür. Düz xətlərdə qanad özü açılır (X-mode), Boost əlavə elektrik gücü verir, əyləcdə enerji yığılır.'],kuce:['Küçə yarışı','Şəhərdə 3 rəqibə qarşı','Nöqtədən nöqtəyə yarış, adi şəhər yollarında, nəqliyyatın arasından. Oxları izlə, rəqiblərdən əvvəl finişə çat. Yarışda maşın zədələnmir.'],mek:['Sürücülük məktəbi','İmtahan ver, vəsiqə al','Azərbaycandakı real qayda ilə: 10 suallıq nəzəri imtahan, meydança (yoxuş, dar yerdə dönmə, boks) və şəhər imtahanı. Səhvlərə cərimə balı yazılır, 100 bal yığan kəsilir. Məktəbin öz təlim maşını var.'],kar:['Karyera','İş gör, pul qazan, maşın al','Kuryer, təcili yardım, polis patrulu və avtobus sürücüsü işləri. Qazandığın pulla qarajda yeni maşın al. Yanacaq, təmir və cərimələr puldan çıxılır.']};
const OLDK=['jiquli','hecbek','pikap','miniven','sedan','bsed','lux','kupe','suv','mini'],CK=[...Object.keys(XM),'taksi','polis','bus','busE',...Object.keys(SPEC).filter(k=>SPEC[k].team)];
const isMt=k=>!!MT[k],MK=Object.keys(MT);
const showCar=()=>{dropCar();pv=cfg.mode=='yaris'?mkCar('formula',TEAMS[cfg.team]?.c[0]??0xc3c7cc,{team:TEAMS[cfg.team]?cfg.team:'mer',num:myDrv()[2]}):mkCar(cfg.car,carCol(),carX(cfg.car));poseCar(pv,SHOW.x,SHOW.z,0,0,.28,.016);if(pv.mt){moPark(pv,1);if(MG[pv.k])moLoad(MK[(MK.indexOf(pv.k)+1)%MK.length])}if(pv.gho||pv.mt&&!pv.glb)$('cDesc').textContent='Maşın yüklənir…';else if(cfg.mode!='yaris')$('cDesc').textContent=SPEC[cfg.car].d};
/* fasilə menyusunda vəsiqə: ballar, cəmi cərimə, son pozuntular */
const licShow=()=>{const e=$('lic');if(!e)return;e.hidden=!GZ();if(e.hidden)return;const b=bal(),L=Array.isArray(cfg.vio)?cfg.vio:[];$('licB').textContent=b+' / '+BALM+' bal';$('licF').textContent='Cəmi cərimə: '+(cfg.fine||0)+' ₼';$('licP').style.width=Math.min(100,b/BALM*100)+'%';e.classList.toggle('hot',b>=BALM*.7);
 const l=$('licL');l.textContent='';for(const v of L){const r=document.createElement('li'),t=document.createElement('span'),s=document.createElement('b');t.textContent='Maddə '+v[0]+' · '+v[1];s.textContent=v[2]+' ₼'+(v[3]>0?' · +'+v[3]+' bal':'');r.append(t,s);l.append(r)}$('licD').hidden=!L.length};
const picks=()=>{const f=(id,o,cur,set)=>{$(id).innerHTML=Object.entries(o).map(([k,v])=>`<button data-k="${k}" aria-pressed="${k==cur}"><b>${v[0]}</b>${v[1]}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b){set(b.dataset.k);picks()}}};
  if(!MODES[cfg.mode])cfg.mode='gez';cfg.q=0;if(crashed)cfg.gfx=0;if(!cfg.gv){cfg.gv=1;cfg.gfx=0}if(cfg.car=='formula')cfg.car='f1_mer';if(!SPEC[cfg.car]||OLDK.includes(cfg.car))cfg.car='x_uni';if(!TOD[cfg.tod])cfg.tod='real';if(!cfg.todv){cfg.todv=1;cfg.tod='real'}if(!cfg.cols||typeof cfg.cols!='object')cfg.cols={};
  f('modes',MODES,cfg.mode,k=>{const y=(k=='yaris')!=(cfg.mode=='yaris');cfg.mode=k;save();if(y)showCar()});f('times',Object.fromEntries(Object.entries(TOD).map(([k,v])=>[k,[v.n,'']])),cfg.tod,setTod);if(!WXK[cfg.wx])cfg.wx='auto';f('wxSel',WXK,cfg.wx,wxSet);f('fsSel',{il:['İl','1 saat'],yaz:['Yaz',''],yay:['Yay',''],payiz:['Payız',''],qis:['Qış','']},cfg.fs,fsSet);$('blurb').textContent=MODES[cfg.mode][2]+(cfg.mode=='kar'?' Pulun: '+(kInit(),Math.round(cfg.cash))+' ₼.':'');
  const c=SPEC[cfg.car];$('cName').textContent=c.n;$('cDesc').textContent=c.d;{const K=cfg.mode=='kar',b=$('cBuy');b.hidden=!K;if(K){kInit();const o=owns(cfg.car);if(o)cfg.kcar=cfg.car;b.textContent=o?'Sənindir ✓ · Pulun '+Math.round(cfg.cash)+' ₼':'Al: '+price(cfg.car)+' ₼ (səndə '+Math.round(cfg.cash)+' ₼)';b.disabled=o;$('go').textContent=o?'Sür':'Sür (öz maşınınla)'}else if(!$('go').disabled)$('go').textContent='Sür'}$('stats').innerHTML=[['Sürət',c.max/92],['Təkan',c.acc/31],['Tutuş',c.lat/44]].map(([n,v])=>`<div><span>${n}</span><i><u style="width:${Math.round(v*100)}%"></u></i></div>`).join('');
  $('cols').innerHTML=c.cols.map((h,i)=>`<button data-i="${i}" aria-label="Rəng ${i+1}" aria-pressed="${i==(cfg.cols[cfg.car]||0)%c.cols.length}" style="--c:#${h.toString(16).padStart(6,'0')}"></button>`).join('');
  {const Y=cfg.mode=='yaris';$('drv').hidden=!Y;$('lapsSel').hidden=!Y;const mk_=cfg.mode=='mek';$('cols').hidden=Y||mk_;$('vTab').hidden=Y||mk_;$('garage').hidden=$('stats').hidden=mk_;if(mk_&&!$('go').disabled)$('go').textContent='Məktəbə gir';for(const b of $('vTab').children)b.setAttribute('aria-pressed',(b.dataset.v=='m')==isMt(cfg.car));if(Y){if(!TEAMS[cfg.team])cfg.team='mer';if(![1,3,5,10].includes(cfg.laps))cfg.laps=3;const t=TEAMS[cfg.team],d=myDrv(),q=(t.tp-.9)/.1;$('cName').textContent=t.n;$('cDesc').textContent='2026 bolidi, '+hx(t.c[0]).toUpperCase();
    $('stats').innerHTML=[['Sürət',q],['Təkan',q],['Tutuş',.92]].map(([n,v])=>`<div><span>${n}</span><i><u style="width:${Math.round(v*100)}%"></u></i></div>`).join('');$('dName').textContent='#'+d[2]+' '+d[1];$('dDesc').textContent=TEAMS[d[3]].n+', start '+(DRV.indexOf(d)+1)+'-ci sırada';
    $('lapsSel').innerHTML=[1,3,5,10].map(n=>`<button data-n="${n}" aria-pressed="${n==cfg.laps}"><b>${n}</b>dövrə</button>`).join('');$('diffSel').innerHTML=DIFF.map((d,i)=>`<button data-d="${i}" aria-pressed="${i==(cfg.diff??1)}"><b>${d[0]}</b></button>`).join('')}$('diffSel').hidden=!Y;const K=cfg.mode=='kuce';$('srSel').hidden=!K;if(K){if(!SR[cfg.sr])cfg.sr=0;$('srSel').innerHTML=SR.map((r,i)=>`<button data-i="${i}" aria-pressed="${i==cfg.sr}"><b>${r[0]}</b>${cfg['sr_'+i]?'Rekord '+fmt(cfg['sr_'+i]):''}</button>`).join('');$('diffSel').hidden=false;$('diffSel').innerHTML=DIFF.map((d,i)=>`<button data-d="${i}" aria-pressed="${i==(cfg.diff??1)}"><b>${d[0]}</b></button>`).join('')}}
  $('sSound').textContent='Səs: '+(cfg.snd?'açıq':'bağlı');$('sGfx').textContent='Qrafika: '+(cfg.gfx?'yüksək':'sürətli');$('sFps').textContent='FPS sayğacı: '+((cfg.fps??1)?'açıq':'bağlı');$('sHelp').textContent='Sükan köməyi: '+(cfg.assist?'açıq':'bağlı');if($('sMir'))$('sMir').textContent='Güzgülər: '+((cfg.mir??1)?'açıq':'bağlı');if($('sByr'))$('sByr').textContent='Bəzək: '+({yeni:'Yeni il',novruz:'Novruz',off:'bağlı'}[cfg.byr]||'avtomatik');licShow();if($('sCam'))$('sCam').textContent='Yol cərimələri: '+(finesOn()?'açıq':'bağlı');$('sDj').textContent='Radio DJ: '+['səsli','yalnız yazı','bağlı'][cfg.dj??0];$('sLand').textContent='Ekran: '+(cfg.land?'yan (landscape)':'dik');$('sBig').textContent='Düymələr: '+['orta','böyük'][cfg.big];$('sPad').textContent='Sükan: '+(cfg.tilt?'telefonu əy':cfg.btn?'düymələr':'panel');document.body.classList.toggle('tilt',!!cfg.tilt);document.body.classList.toggle('big',!!cfg.big);document.body.classList.toggle('btns',!!cfg.btn);goTxt()};
const turnCar=d=>{if(cfg.mode=='yaris')cfg.team=TK[(TK.indexOf(cfg.team)+d+TK.length)%TK.length];else{posNew=true;const L=isMt(cfg.car)?MK:CK;cfg.car=L[(L.indexOf(cfg.car)+d+L.length)%L.length]}save();picks();showCar()};
const turnDrv=d=>{const i=DRV.indexOf(myDrv()),n=DRV[(i+d+DRV.length)%DRV.length];cfg.drv=n[0];cfg.team=n[3];save();picks();showCar()};
$('dPrev').onclick=()=>turnDrv(-1);$('dNext').onclick=()=>turnDrv(1);$('diffSel').onclick=e=>{const b=e.target.closest('button');if(b){cfg.diff=+b.dataset.d;save();picks()}};/* dönmüş ekranda (html.rot) menyuları barmaqla sürüşdürmək */
for(const el of document.querySelectorAll('.sheet')){let y0=0,s0=0,on=false;el.addEventListener('touchstart',e=>{if(!ROT||e.target.closest('input'))return;on=true;y0=PY(e.touches[0]);s0=el.scrollTop},{passive:true});el.addEventListener('touchmove',e=>{if(!on||!ROT)return;el.scrollTop=s0-(PY(e.touches[0])-y0);if(el.scrollHeight>el.clientHeight)e.preventDefault()},{passive:false});el.addEventListener('touchend',()=>on=false)}
$('srSel').onclick=e=>{const b=e.target.closest('button');if(b){cfg.sr=+b.dataset.i;save();picks()}};$('lapsSel').onclick=e=>{const b=e.target.closest('button');if(b){cfg.laps=+b.dataset.n;save();picks()}};
$('vTab').onclick=e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.v=='m';if(m==isMt(cfg.car))return;posNew=true;const o=cfg.car;cfg.car=m?(isMt(cfg.vm)?cfg.vm:MK[0]):(SPEC[cfg.vc]&&!isMt(cfg.vc)?cfg.vc:'x_uni');cfg[m?'vc':'vm']=o;save();picks();showCar()};$('cPrev').onclick=()=>turnCar(-1);$('cNext').onclick=()=>turnCar(1);$('cols').onclick=e=>{const b=e.target.closest('button');if(b){cfg.cols[cfg.car]=+b.dataset.i;save();picks();showCar()}};
{const c=$('gl');let x=0;c.onpointerdown=e=>{if(state=='menu'){drag=1;x=PX(e);try{c.setPointerCapture(e.pointerId)}catch(_){}}};c.onpointermove=e=>{if(drag){spin+=(PX(e)-x)*.009;x=PX(e)}};c.onpointerup=c.onpointercancel=()=>{drag=0}}
const pause=()=>{if(FT&&FT.on)return FT.back();if(state=='play'){posSave();state='pause';clear();picks();show('pause');FT&&FT.sync();$('pause').scrollTop=0;$('pGo').focus({preventScroll:true})}else if(state=='pause'){state='play';show('hud')}};
const toMenu=()=>{MKT.leave();state='menu';if(QZ)QZ.clear();kj=null;setTarget(null);route=[];man.visible=RG.visible=false;setRace(false);for(const r of rivals)scene.remove(r.c.gr);rivals=[];for(const t of TT)for(const m of t.ms)m.count=0;drawGuide();picks();show('menu');showCar()};
/* seçilən maşın hələ yüklənirsə onu gözlə (ən çoxu 45 s) */const carP=k=>MT[k]?(MG[k]?null:moLoad(k)):YUK[k]?(NV.yuk?null:NV.p):mWait(k)?(mNeed(k),MDL[k].p):null;const goPlay=res=>{if($('go').disabled)return;const n=cfg.mode=='yaris'?[]:cfg.mode=='mek'?[MKT.CAR]:[res&&posJack(posOf(cfg.mode))||cfg.car,...(cfg.mode=='kuce'?Object.keys(XM).filter(k=>k!=cfg.car).sort((a,b)=>!!XG[b]-!!XG[a]).slice(0,3):[])],w=n.map(carP).filter(Boolean);if(!w.length)return start(0,res);const b=$('go');b.disabled=true;$('goNew').hidden=true;b.textContent='Maşın yüklənir…';Promise.race([Promise.all(w),new Promise(r=>setTimeout(r,45000))]).then(()=>{b.disabled=false;b.textContent='Sür';if(state=='menu')start(0,res)})};
$('go').onclick=()=>{goLand();goPlay(true)};$('goNew').onclick=()=>{goLand();goPlay()};$('pGo').onclick=pause;$('pAgain').onclick=$('oGo').onclick=()=>{if(mode=='mek')MKT.again();else start()};$('pMenu').onclick=$('oMenu').onclick=toMenu;$('bPause').onclick=pause;$('bRadio').onclick=()=>radioSet(radio.i+1);$('bFoot').onclick=footToggle;$('bCam').onclick=()=>{camMode=(camMode+1)%3;camInit=true};$('bReset').onclick=reset;$('mini').onclick=openMap;$('mapX').onclick=closeMap;
{const vs=$('vS'),vr=$('vR');if(vs){vs.value=cfg.vS??80;vr.value=cfg.vR??80;const u=()=>{$('vSn').textContent=vs.value+'%';$('vRn').textContent=vr.value+'%'};u();vs.oninput=()=>{cfg.vS=+vs.value;u();if(ac&&audio.sfx)audio.sfx.gain.setTargetAtTime(cfg.vS/100,ac.currentTime,.05);save()};vr.oninput=()=>{cfg.vR=+vr.value;u();save()};for(const e of[vs,vr])for(const ev of['pointerdown','touchstart','keydown'])e.addEventListener(ev,x=>x.stopPropagation())}}
{const f=$('ownFiles');if(f)f.onchange=()=>{const L=[...f.files].filter(x=>/^audio\//.test(x.type)||/\.(mp3|m4a|aac|ogg|wav|flac|opus)$/i.test(x.name));if(!L.length)return;for(const o of own.list)URL.revokeObjectURL(o.u);own.list=L.map(x=>({n:x.name.replace(/\.[^.]+$/,''),u:URL.createObjectURL(x)})).sort(()=>Math.random()-.5);own.i=0;if(RADIO[radio.i].own)own.play()}}
$('mapYdm').onclick=goYdm;$('cBuy').onclick=kBuy;$('bJob').onclick=kOpen;$('jBack').onclick=kClose;$('jStop').onclick=()=>{kEnd(false);kClose()};$('jobSel').onclick=e=>{const b=e.target.closest('button');if(!b)return;kClose();kStart(b.dataset.k)};$('mapSrv').onclick=()=>goSrv();
if($('sMir'))$('sMir').onclick=()=>{cfg.mir=(cfg.mir??1)?0:1;save();picks()};if($('sByr'))$('sByr').onclick=()=>{const L=['auto','yeni','novruz','off'];cfg.byr=L[(Math.max(0,L.indexOf(cfg.byr))+1)%4];save();if(BYR)BYR.set(cfg.byr);picks()};if($('sCam'))$('sCam').onclick=()=>{cfg.cams=finesOn()?0:1;save();picks()};$('sSound').onclick=()=>{cfg.snd=cfg.snd?0:1;save();picks()};$('sFps').onclick=()=>{cfg.fps=(cfg.fps??1)?0:1;save();picks();fpsShow()};$('sGfx').onclick=()=>{cfg.gfx=cfg.gfx?0:1;save();gfx();picks();setTimeout(warmAll,30)};$('sHelp').onclick=()=>{cfg.assist=cfg.assist?0:1;save();picks()};$('sPad').onclick=()=>{const m=cfg.tilt?2:cfg.btn?1:0,n=(m+1)%3;clear();if(n==2){cfg.btn=0;tiltSet(1)}else{cfg.tilt=0;cfg.btn=n;save();picks()}};$('sBig').onclick=()=>{cfg.big=cfg.big?0:1;save();picks()};$('sDj').onclick=()=>{cfg.dj=((cfg.dj??0)+1)%3;save();picks();dj.stop()};$('sLand').onclick=()=>{cfg.land=cfg.land?0:1;save();picks();size();if(cfg.land)goLand()};
for(const b of document.querySelectorAll('#hud button'))b.addEventListener('click',()=>b.blur());
const KEY={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'hb',KeyH:'horn',ShiftLeft:'horn',ShiftRight:'horn'};
addEventListener('keydown',e=>{const k=KEY[e.code];if(k&&state=='play'){inp[k]=1;e.preventDefault()}if(e.repeat)return;if(state=='menu'&&e.target.tagName!='BUTTON'){if(e.code=='ArrowLeft')turnCar(-1);if(e.code=='ArrowRight')turnCar(1);if(e.code=='Enter')goPlay(true)}if(e.code=='KeyC'&&state=='play'){camMode=(camMode+1)%3;camInit=true}if(e.code=='KeyT')reset();if(e.code=='KeyR'&&state=='play'&&mode!='yaris')radioSet(radio.i+1);if(e.code=='KeyF'&&!e.repeat)footToggle();if(e.code=='KeyJ'){state=='jobs'?kClose():kOpen()}if(e.code=='KeyM')state=='map'?closeMap():openMap();if(e.code=='Escape'||e.code=='KeyP')state=='jobs'?kClose():state=='map'?closeMap():pause()});
addEventListener('keyup',e=>{const k=KEY[e.code];if(k)inp[k]=0;const L_={KeyQ:'q',KeyE:'e',KeyX:'x'}[e.code];if(L_){look[L_]=0;look.idle=0}});
addEventListener('keydown',e=>{const L_={KeyQ:'q',KeyE:'e',KeyX:'x'}[e.code];if(L_&&state=='play'){look[L_]=1;look.idle=0}});
{const gl=$('gl');gl.addEventListener('pointerdown',e=>{if(state!='play'||look.drag)return;look.drag={id:e.pointerId,p:PX(e),v:PY(e),y0:look.y,p0:look.p};look.dy=look.y;look.dp=look.p;try{gl.setPointerCapture(e.pointerId)}catch(_){}});
 gl.addEventListener('pointermove',e=>{const d=look.drag;if(!d||d.id!==e.pointerId)return;const K=e.pointerType=='touch'?.009:.006,v=PY(e)-d.v;look.dp=clamp(d.p0-Math.sign(v)*Math.max(0,Math.abs(v)-10)*K,LPD,LPU);/* ilk 10 piksel sayılmır: yana baxanda kamera yellənməsin */let y=d.y0-(PX(e)-d.p)*K;y=Math.atan2(Math.sin(y),Math.cos(y));look.dy=y});
 for(const t of['pointerup','pointercancel','lostpointercapture'])gl.addEventListener(t,e=>{if(look.drag&&look.drag.id===e.pointerId){look.drag=null;look.idle=0;look.st=1}});
 const bb=$('bBack');if(bb){bb.addEventListener('pointerdown',e=>{e.preventDefault();look.b=1;look.idle=0});for(const t of['pointerup','pointercancel','pointerleave'])bb.addEventListener(t,()=>{look.b=0;look.idle=0})}}
/* toxunma zonaları: barmağı qaldırmadan soldan sağa, qazdan əyləcə sürüşdürmək olur */
const PADS=[];const zone=(id,keys)=>{const el=$(id),pts=new Map,z={id,pts,upd(){for(const [k,b] of keys){const r=$(b).getBoundingClientRect();let on=0;for(const p of pts.values()){let best=null,bd=1e9;for(const [k2,b2] of keys){const q=$(b2).getBoundingClientRect(),d=hyp(Math.max(q.left-p[0],0,p[0]-q.right),Math.max(q.top-p[1],0,p[1]-q.bottom));if(d<bd){bd=d;best=k2}}if(best==k&&bd<70)on=1}inp[k]=on;$(b).classList.toggle('on',!!on)}},clr(){pts.clear();z.upd()}};PADS.push(z);
  el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);z.upd();try{e.pointerType=='touch'&&navigator.vibrate?.(8)}catch(_){}});el.addEventListener('pointermove',e=>{if(pts.has(e.pointerId)){pts.set(e.pointerId,[e.clientX,e.clientY]);z.upd()}});for(const t of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(t,e=>{pts.delete(e.pointerId);z.upd()})};
zone('padL',[['tl','bL'],['tr','bR']]);zone('padR',[['tg','gas'],['tb','brk'],['th','hbr']]);zone('padH',[['thn','hrn']]);
/* başqa barmaq qazda olanda da işləsin deyə click yox, pointerdown */
{const f=$('padF'),off=()=>$('bFoot').classList.remove('on');f.addEventListener('pointerdown',e=>{e.preventDefault();$('bFoot').classList.add('on');try{e.pointerType=='touch'&&navigator.vibrate?.(8)}catch(_){}footToggle()});for(const t of['pointerup','pointercancel','pointerleave'])f.addEventListener(t,off)}
{const s=$('steer'),mv=e=>{const r=s.getBoundingClientRect(),W2=ROT?r.height:r.width,m=W2/2-38,x=clamp(ROT?e.clientY-r.top-W2/2:e.clientX-r.left-W2/2,-m,m),a=x/m;$('knob').style.transform=`translateX(${x}px)`;inp.ax=Math.abs(a)<.05?0:Math.sign(a)*Math.abs(a)**1.3};let id=null;
 s.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{s.setPointerCapture(id)}catch(_){}mv(e)});s.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});for(const t of['pointerup','pointercancel','lostpointercapture'])s.addEventListener(t,e=>{if(e.pointerId===id||id===null){id=null;inp.ax=0;$('knob').style.transform=''}})}
/* telefonu əyərək idarə: telefon sükan kimi çevrilir (deviceorientation → ekran müstəvisində "yuxarı" vektoru) */
const TILT={ok:0,raw:0,c:0,a:0,lis:0,to:0,n:{o:0,on:0,m:0,mn:0}};
const tiltAng=()=>ROT?90:(screen.orientation&&typeof screen.orientation.angle=='number'?screen.orientation.angle:(+window.orientation||0));
/* "yuxarı" vektoru (cihaz koordinatlarında) → ekran müstəvisində sükan bucağı */
const tiltUp=(ux,uy)=>{TILT.ok=1;const D=Math.PI/180,A=tiltAng()*D,sx=ux*Math.cos(A)-uy*Math.sin(A),sy=ux*Math.sin(A)+uy*Math.cos(A);
 if(Math.hypot(sx,sy)<.2)return;TILT.raw=-Math.atan2(sx,sy);let d=TILT.raw-TILT.c;d=Math.atan2(Math.sin(d),Math.cos(d))/D;const full=cfg.tiltS||24,dz=2,m=Math.max(Math.abs(d)-dz,0)/(full-dz),a=Math.sign(d)*Math.min(m,1)**1.15;
 TILT.a+=(a-TILT.a)*.4;if(!cfg.tilt)return;const v=Math.abs(TILT.a)<.02?0:TILT.a;if(state=='play')inp.ax=v;const el=$('tilt');if(el&&el.offsetWidth)$('tiltD').style.transform=`translateX(${v*(el.offsetWidth/2-24)}px)`};
/* 1) giroskop (deviceorientation) */
const tiltEv=e=>{TILT.n.o++;if(e.beta==null||e.gamma==null){TILT.n.on++;return}TILT.to=performance.now();const D=Math.PI/180,b=e.beta*D,g=e.gamma*D;tiltUp(-Math.sin(g)*Math.cos(b),Math.sin(b))};
/* 2) giroskop yoxdursa: akselerometr (devicemotion, cazibə qüvvəsi) */
const tiltMo=e=>{TILT.n.m++;if(performance.now()-TILT.to<600)return;const g=e.accelerationIncludingGravity;if(!g||g.x==null||g.y==null){TILT.n.mn++;return}const k=IOS?-1:1,n=Math.hypot(g.x,g.y,g.z||0);if(n<3)return;tiltUp(k*g.x/n,k*g.y/n)};
const tiltLis=()=>{if(!TILT.lis){TILT.lis=1;addEventListener('deviceorientation',tiltEv);addEventListener('devicemotion',tiltMo)}};
const tiltPerm=async()=>{if(!window.DeviceOrientationEvent&&!window.DeviceMotionEvent)return false;let r='granted';for(const E of[window.DeviceOrientationEvent,window.DeviceMotionEvent])try{if(typeof E?.requestPermission=='function'){const q=await E.requestPermission();if(q=='granted')r='granted';else if(r!='granted'||q=='denied')r=q}}catch(_){}if(r=='denied')return false;tiltLis();return true};
/* Claude daxilində (iframe) brauzer sensorları bağlaya bilər */
const tiltBlocked=()=>{try{const P=document.permissionsPolicy||document.featurePolicy;if(P&&P.allowsFeature&&!P.allowsFeature('accelerometer')&&!P.allowsFeature('gyroscope'))return true}catch(_){}return false};
const PAGES='https://abbasovvusal.github.io/baku-driver/';
/* sensor tapılmayanda səbəbi göstərən diaqnostika (fasilə menyusunda) */
const tiltDiag=()=>{const P=document.permissionsPolicy||document.featurePolicy,al=f=>{try{return P&&P.allowsFeature?(P.allowsFeature(f)?'+':'-'):'?'}catch(_){return'?'}};let fr=false;try{fr=window.top!==window}catch(_){fr=true}
 return `çərçivə:${fr?'bəli':'yox'} https:${window.isSecureContext?'+':'-'} akselerometr:${al('accelerometer')} giroskop:${al('gyroscope')} DO:${window.DeviceOrientationEvent?'+':'-'} DM:${window.DeviceMotionEvent?'+':'-'} hadisə o:${TILT.n.o}/${TILT.n.on} m:${TILT.n.m}/${TILT.n.mn}`};
const tiltFail=()=>{cfg.tilt=0;save();picks();let fr=false;try{fr=window.top!==window}catch(_){fr=true}const inApp=fr||tiltBlocked(),h=$('tiltHelp');
 if(h){h.hidden=false;$('tiltHelpT').textContent=inApp?'Claude tətbiqinin içində telefonun hərəkət sensoru bağlıdır. Telefonu əyərək idarə üçün oyunu Chrome brauzerində aç:':'Brauzer hərəkət sensorundan məlumat vermədi. Chrome-da: ⋮ → Ayarlar → Sayt ayarları → Hərəkət sensorları → İcazə ver, sonra səhifəni yenilə.';$('tiltOpen').hidden=!inApp;$('tiltDbg').textContent=tiltDiag()}
 say('📱 Sensor tapılmadı',inApp?'Claude içində işləmir. Fasilə menyusunda "Brauzerdə aç" düyməsi var':'Sensor məlumat vermir. Fasilə menyusunda ətraflı yazılıb',5)};
{const b=$('tiltOpen');if(b)b.onclick=()=>{let w=null;try{w=window.open(PAGES,'_blank','noopener')}catch(_){}if(!w){try{navigator.clipboard?.writeText(PAGES)}catch(_){}$('tiltHelpT').textContent='Bu linki Chrome-da aç (kopyalandı): '+PAGES}}}
const tiltCal=()=>{TILT.c=TILT.raw;TILT.a=0;inp.ax=0};
const tiltSet=async on=>{if(!on){cfg.tilt=0;inp.ax=0;save();picks();return}if(tiltBlocked()){tiltFail();return}const ok=await tiltPerm();if(!ok){cfg.tilt=0;save();picks();say('📱 Əymə ilə idarə alınmadı','Hərəkət sensoruna icazə verilmədi',2.6);return}
 cfg.tilt=1;cfg.btn=0;save();picks();say('📱 Telefonu sükan kimi çevir','Düz tutanda maşın düz gedir. Başqa vəziyyəti düz saymaq üçün "Mərkəz" zolağına toxun',3.2);
 setTimeout(()=>{if(cfg.tilt&&!TILT.ok)tiltFail()},3000)};
if(cfg.tilt){if(IOS){const f=()=>{tiltPerm().then(ok=>{if(ok){removeEventListener('touchend',f,true);removeEventListener('click',f,true)}})};addEventListener('touchend',f,true);addEventListener('click',f,true)}else tiltLis();const chk=()=>{removeEventListener('click',chk,true);setTimeout(()=>{if(cfg.tilt&&!TILT.ok)tiltFail()},3000)};addEventListener('click',chk,true)}
if(window.__tl)Object.assign(window.__tl,{TILT,tiltAng,get inp(){return inp},tiltSet});{const t=$('tilt');t.addEventListener('pointerdown',e=>{e.preventDefault();tiltCal();say('📱 Mərkəz yeniləndi','',1.2)})}
const clear=()=>{$('knob').style.transform='';for(const k in inp)inp[k]=0;for(const p of PADS)p.clr()};addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();if(state=='play')pause();ac?.suspend()}else ac?.resume()});addEventListener('pagehide',posSave);
const touchOn=()=>{if(!document.body.classList.contains('touch')){document.body.classList.add('touch');/* telefonda Min/Düş siqnalın yanında durur */const bf=$('bFoot');bf.classList.add('ped');$('padF').append(bf);/* telefonda klaviatura hərfləri lazım deyil */for(const i of['bJob','bBack','bFoot'])$(i).textContent=$(i).textContent.replace(/ \(.\)$/,'');setTimeout(()=>size(),0)}};if(matchMedia('(pointer:coarse)').matches)touchOn();addEventListener('pointerdown',e=>{if(e.pointerType=='touch')touchOn()});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault());

/* ---------- DÖVR ---------- */
let pr=1,drs=1,hotT=0;const size=()=>{hotT=performance.now()+400;/* ölçü dəyişəndə kətan təmizlənir: dərhal yenidən çək */rotChk();ren.setPixelRatio(pr*drs);ren.setSize(VW(),VH(),false);rtSize();cam.aspect=VW()/VH();cam.updateProjectionMatrix();if(state=='map')bigMap()};
/* son işləmə: HDR, parıltı (bloom), rəng tonu, kənar qaralması */
const hdr=ren.capabilities.isWebGL2&&(ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float'));
const RTo={type:T.HalfFloatType,depthBuffer:false},rtS=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}),rtB=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,RTo)),qS=new T.Scene,qC=new T.OrthographicCamera(-1,1,1,-1,0,1),qM=new T.Mesh(new T.PlaneGeometry(2,2));qM.frustumCulled=false;qS.add(qM);
const pass=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
const pB=pass({t:{value:null},p:{value:new T.Vector2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,v+o*p).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.2,l),1.);}'),
 pG=pass({t:{value:null},d:{value:new T.Vector2}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}'),
 pF=pass({t:{value:rtS.texture},b:{value:rtB[0].texture},b2:{value:rtB[2].texture},e:{value:1.18}},`uniform sampler2D t,b,b2;uniform float e;
vec3 fit(vec3 x){vec3 a=x*(x+.0245786)-.000090537;return a/(x*(.983729*x+.432951)+.238081);}
void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.3+texture2D(b2,v).rgb*.38;c*=e/.6;
c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=fit(c);c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);
float l=dot(c,vec3(.21,.72,.07));c=max(mix(vec3(l),c,1.12),0.);c=mix(c,c*c*(3.-2.*c),.16);vec2 q=v-.5;c*=1.-dot(q,q)*.42;
c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.,1.);}`);
let post=false;const setPost=on=>{post=on&&hdr;ren.toneMapping=post?T.NoToneMapping:T.ACESFilmicToneMapping},qr=(m,to)=>{qM.material=m;ren.setRenderTarget(to);ren.render(qS,qC)};
const rtSize=()=>{const w=ren.domElement.width,h=ren.domElement.height;if(!post)return;rtS.setSize(w,h);rtB.forEach((r,i)=>r.setSize(Math.max(2,w>>(i<2?2:4)),Math.max(2,h>>(i<2?2:4))))};
const blur=(a,b)=>{pG.uniforms.t.value=a.texture;pG.uniforms.d.value.set(1/a.width,0);qr(pG,b);pG.uniforms.t.value=b.texture;pG.uniforms.d.value.set(0,1/a.height);qr(pG,a)};
const draw=()=>{if(CKP&&CKP.on&&(state=='play'||!CKP.dbg.mU.on.value))CKP.mirror(ren,cam,post,sdt);if(!post){ren.render(scene,cam);if(CKP)CKP.render(ren,cam);return}ren.setRenderTarget(rtS);ren.render(scene,cam);if(CKP)CKP.render(ren,cam);const inf=ren.info.render.triangles;const sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;pB.uniforms.t.value=rtS.texture;pB.uniforms.p.value.set(1/rtS.width,1/rtS.height);qr(pB,rtB[0]);blur(rtB[0],rtB[1]);pG.uniforms.t.value=rtB[0].texture;pG.uniforms.d.value.set(1/rtB[0].width,0);qr(pG,rtB[2]);blur(rtB[2],rtB[3]);blur(rtB[2],rtB[3]);qr(pF,null);ren.shadowMap.autoUpdate=sh};
/* keyfiyyət səviyyəsi: 0 tam, 1 post-effektsiz, 2 kölgəsiz, 3 ən sürətli. Bir dəfə seçilir və yadda qalır ki, oyun ortasında donma olmasın */
const warm=()=>{try{if(post)ren.setRenderTarget(rtS);ren.compile(scene,cam)}catch(e){}ren.setRenderTarget(null)};
/* ağac modelləri və ot fotosu arxa planda yüklənir */AG.load().then(()=>ldStep());{const im=new Image;im.onload=()=>{tGrass.dispose();tGrass.image=im;tGrass.needsUpdate=true};im.src='trees/grass.webp'}
const TOUCH=matchMedia('(pointer:coarse)').matches;if(TOUCH){sun.shadow.mapSize.set(1536,1536);ren.shadowMap.type=T.PCFShadowMap;rtS.samples=2}
const gfx=()=>{const q=cfg.gfx?0:3;pr=Math.min(devicePixelRatio||1,(TOUCH?[1.5,1.3,1.15,.85]:[2,1.5,1.25,1])[q]);sun.castShadow=q<2;setPost(q<1);size();warm()};addEventListener('resize',size);
let kmhV=-1,last=0,acc=0,fr=0,ft=0,fn=0,rt=0,wu=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* lampa ləkəsinin üstünə düşəndə faralar zəifləyir: iki işıq üst-üstə maşının qabağını ağardırdı */let hlW=0,hlT=0,hlN=0;const hlLamp=()=>{if(hlN--<=0){hlN=6;const x=pl.x+Math.sin(pl.h)*9,z=pl.z+Math.cos(pl.h)*9;let m=1e9;if(headI>0)for(let i=0;i<lampP.length;i+=3){const a=lampP[i]-x,b=lampP[i+2]-z,d=a*a+b*b;if(d<m)m=d}hlT=clamp((18-Math.sqrt(m))/12,0,1)}hlW+=(hlT-hlW)*(1-Math.exp(-6*sdt));return hlW};
const headUp=()=>{
    const lw=hlLamp(),hK=foot?0:clamp((headI/1.8-.5)/.3,0,1),hbk=pv&&pv.hbk;head.intensity=1.8*hK*(1-.6*lw)*(1-.5*(hbk?hbk.size:0));head.position.set(pl.x,2.6+(pl.y||0),pl.z);{const hl=(pl.hl||2.2)-.3;hBeam.position.set(pl.x+Math.sin(pl.h)*hl,.04+(pl.y||0)+hl*(pl.sl||0),pl.z+Math.cos(pl.h)*hl);hBeam.rotation.set(-Math.atan(pl.sl||0),pl.h,0,'YXZ');gsBeam();for(const m of hbS){m.position.x=pl.mt?0:m.sd*.75;m.material.opacity=(pl.mt?(m.sd<0||hbk?0:hK):hbk&&hbk.has(m.sd)?0:hK)*(1-.75*lw)}}head.target.position.set(pl.x+Math.sin(pl.h)*30,(pl.y||0)+30*(pl.sl||0),pl.z+Math.cos(pl.h)*30)};
const bayC={hw0:1,blk:0,haz:0,free:0,park:1,on:true,v:0};QZ=window.mkQeza?window.mkQeza({T,scene,clamp,hyp,angd,get pl(){return pl},wet:()=>WX.wet>.3,surf:(x,z,y)=>surfY(x,z,y),
  cars:(x,z,o)=>{const L=[],y=surfY(x,z,o.y||0),ok=c=>c!==o&&Math.abs(c.x-x)<9&&Math.abs(c.z-z)<9&&Math.abs((c.y||0)-y)<2;if(!foot&&ok(pl))L.push(pl);for(const c of tr)if(c.on&&ok(c))L.push(c);for(const c of CUA)if(ok(c))L.push(c);for(const c of parked)if(ok(c))L.push(c);return L},
  solids:(x,z)=>(colH.get(Math.floor(x/CC)*4096+Math.floor(z/CC))||[]).filter(o=>!o.off&&!(o.y>1))}):null;FT=window.mkFoto?window.mkFoto({qz:QZ,T,$,scene,cam,ren,tr,azp:!!AZP,peds,CU,pat,trams,fly,TR,GS,clamp,lerp,hyp,angd,PX,PY,VW,VH,TOUCH,surfY,camGS,inBox:(x,z)=>{for(const o of colH.get(Math.floor(x/CC)*4096+Math.floor(z/CC))||[]){const b=o.b;if(!b||b.hw*b.hl<4)continue;const dx=x-b.x,dz=z-b.z,f=Math.sin(b.h),g=Math.cos(b.h);if(Math.abs(dx*g-dz*f)<b.hw+.4&&Math.abs(dx*f+dz*g)<b.hl+.4)return true}return false},
  trNear,poseCar,sirenF,sirenHorn:()=>!!(inp.horn||inp.thn),drawCars:rp=>{trBeg();if(mode=='yaris')return;for(const c of tr)if(c.on)trOne(c,0);else if(c.kit)c.kit.gr.visible=false;if(AZP)AZP.show(cam,pl,rp,b=>{const S=SPEC[b.gk],q=bayC;Object.assign(q,{t:b.t,gk:b.gk,col:b.col,x:b.x,z:b.z,h:b.h,y:0,hw:S?S.hw:.9,hl:S?S.hl:2.3});trOne(q,0)});trEnd()},drawPeds:dt=>{if(mode=='yaris'||humPend)return;pedBeg();let i=0;for(const p of peds){i++;if(p.on)pedOne(p,i,dt)}pedEnd()},tramStep,tlUpd,headUp,yOf,blM,blD,
  smoke:(x,y,z)=>smoke.add(x,y,z,0,1.4,0,.65,0),parts:dt=>{sparks.step(dt);smoke.step(dt);chips.step(dt)},flyOrig:e=>{const m=new T.Matrix4,q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),e[3]);return m.compose(new T.Vector3(e[0],e[1],e[2]),q,new T.Vector3(e[4],e[5],e[6])).elements.slice()},
  hide:[guide,beam],show,size,draw:()=>draw(),leave:()=>{if(CKP)CKP.leave()},get pr(){return pr},set pr(v){pr=v},get drs(){return drs},set drs(v){drs=v},get pl(){return pl},get pv(){return pv},get foot(){return foot},get mode(){return mode},get state(){return state},get clock(){return clock},get rivals(){return rivals},get camMode(){return camMode},set camMode(v){camMode=v;camInit=true}}):null;
MKT=window.mkMekteb({T,$,G,FL,flat,cv,tex,near,along,roads,edges,nodeE,deg,JT,JX,RBN,inJ,inGS,BUS,clamp,lerp,hyp,angd,corners,place,say,ding,ring,goal,cBox,plainMat,cityAdd,scene,peds,pedHit,tlS,tlKey,REDL,roadLim,limHud,cfg,save,inp,tr,P,km,clear,show,toMenu,
  get pl(){return pl},get pv(){return pv},get clock(){return clock},get mode(){return mode},get people(){return !humPend},get state(){return state},set state(v){state=v},msgT:()=>msgT,camReset:()=>{camInit=true},redraw:()=>{reroute();drawGuide();rt=0},
  /* təlim maşını: sakit qaz və əyləc */fix:()=>{Object.assign(pl,{acc:12,max:46,brk:15,daze:0,fall:0})},
  voice:t=>{const S=window.speechSynthesis;if(!S||!cfg.snd||(cfg.dj??0)!=0)return;if(!dj.voice)dj.pickV();if(!dj.voice)return;let s=djSpk(t.replace(/km\/saat/g,'kilometr'));if(dj.vl=='tr')s=djTr(s);const u=new SpeechSynthesisUtterance(s);u.voice=dj.voice;u.lang=dj.voice.lang;u.volume=clamp((cfg.vS??80)/100,0,1);S.cancel();S.speak(u)}});
const tick=dt=>{clock+=dt;time.value=calm?1:clock;if(msgT>0&&(msgT-=dt)<=0)$('msg').classList.remove('on');
  if(state=='play'){acc+=dt;const px=pl.x,pz=pl.z;if(foot)footStep(dt);else{const n=Math.max(1,Math.ceil(dt*120-.01));for(let i=0;i<n;i++)drive(dt/n)}acc=0;traffic(dt);pedStep(dt);copStep(dt);patStep(dt);if(QZ){QZ.step(dt);QZ.draw()}tramStep(dt);flyPlanes(dt);if(fr%12==0)tlUpd(clock);if(pv.sr)sirenF(pv,!foot&&!!(inp.horn||inp.thn),clock);rivalStep(dt);rules(dt);fx(dt);rt-=dt;if(rt<0&&state=='play'){rt=mode=='yaris'?.06:.25;reroute();drawGuide();if(mode=='yaris'){let b=0,bd=1e9;TR.turn.forEach((t,i)=>{const d=((t-pl.ti)%TR.n+TR.n+4)%TR.n;if(d<bd){bd=d;b=i}});const m=Math.max(0,(bd-4)*TR.step/S);$('street').textContent='Dönmə '+(b+1)+(m>15?', '+Math.round(m/10)*10+' m':'')}else{const n=pl.n;if(n&&n.e<14)$('street').textContent=roads[n.s.road].name}}
    if(mode!='yaris')arrow.offset.y=calm?0:-(clock*1.6%1);else arrow.offset.y=0;{const v=Math.round(Math.abs(pl.vf)*3.6);if(v!==kmhV)$('kmh').textContent=kmhV=v}if(fr%3==0)mini();
    headUp();FT&&FT.rec(dt);if((posT+=dt)>4){posT=0;posSave()}}else if(FT&&state=='pause')FT.step(dt);
  if(FT&&FT.on){if(pv&&pv.mt&&pv.fp)moFp(pv,0);FT.cam(dt)}else camera(dt);for(const f of EACH)f(cam.position.x,cam.position.z);gsVis();sky.position.copy(cam.position);const mn=state=='menu',c=mn?SHOW:pl,d=skyU.sd.value,sh=mn?14:66,sc=sun.shadow.camera;if(sc.right!=sh){sc.left=sc.bottom=-sh;sc.right=sc.top=sh;sc.updateProjectionMatrix()}const sn=mn?.05:2;sun.target.position.set(Math.round((c.x+(mn?0:Math.sin(pl.h)*36))/sn)*sn,0,Math.round((c.z+(mn?0:Math.cos(pl.h)*36))/sn)*sn);sun.position.copy(sun.target.position).addScaledVector(d,260);
  if(fr%15==0){osmLod();for(const m of castM){const q=m.userData.c,e=hyp(q.center.x-cam.position.x,q.center.z-cam.position.z)-q.radius,v=e<Math.min(m.userData.small?cfg.gfx?(TOUCH?140:320):(TOUCH?110:170):cfg.gfx?(TOUCH?1050:1500):900,scene.fog.far+60),lo=m.userData.lod;if(lo){m.visible=false;lo.visible=v;const hi=m.userData.hi,R2=TOUCH?240:400;let n=0;if(v&&e<R2){const A=m.instanceMatrix.array,B=hi.instanceMatrix.array,Ca=m.instanceColor&&m.instanceColor.array,Cb=Ca&&hi.instanceColor.array,sx=raceOn?RSC:1,ox=raceOn?RC.x*(1-RSC):0,oz=raceOn?RC.z*(1-RSC):0;for(let i=0;i<m.count;i++){const o=i*16;if(hyp(A[o+12]*sx+ox-cam.position.x,A[o+14]*sx+oz-cam.position.z)>R2)continue;for(let j=0;j<16;j++)B[n*16+j]=A[o+j];if(Ca)for(let j=0;j<3;j++)Cb[n*3+j]=Ca[i*3+j];n++}}if(n||hi.visible)instN(hi,n)}else m.visible=v}PLACES.forEach((p,i)=>{const e=hyp(tags[i].position.x-cam.position.x,tags[i].position.z-cam.position.z);tags[i].visible=p.k!='mt'&&!mn&&!(FT&&FT.on)&&mode!='yaris'&&e>22&&e<230})}
  AG.back=!!(CKP&&CKP.on&&(cfg.mir??1));AG.update(cam,fr,cfg.gfx,scene.fog.far+10);BVR.update(dt,cam.position,dayH,raceOn,scene.fog.far,TOUCH);if(BYR)BYR.update(cam.position,dayH,raceOn,ren.getPixelRatio());if(flag&&fr%2==0&&!calm){const a=flag.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i);a.setZ(i,Math.sin(x*.16-clock*2.6)*x*.07)}a.needsUpdate=true}
  dayTick(dt);wxStep(dt);sound();radioTick();fr++};
/* FPS: kadr vaxtı hamarlanır (telefonda rAF titrəməsi rəqibləri "donmuş" kimi göstərirdi); FPS sayğacı; FPS düşəndə görüntü ölçüsü avtomatik azalır (şeyder yenidən qurulmur) */
let sdt=1/60,fpsN=0,fpsT=0,fpsV=0,hzE=60,drsA=0,drsN=0,drsG=0;
const fpsShow=()=>{const e=$('fps');if(!e)return;const on=(cfg.fps??1)&&(state=='play'||state=='pause');e.hidden=!on;if(on)e.textContent=Math.round(fpsV)+' FPS'+(drs<.99?' · '+Math.round(drs*100)+'%':'')};
let drsB=0,drsC=-99,drsMin=.5,drsP=null,drsK=0;const drsUpd=f=>{if(drsK>0){drsK--;return}hzE=Math.max(f,hzE*.995);const tg=Math.min(hzE,60),since=clock-drsC;let n=drs;
  /* ölçü azaldılıb, FPS isə artmayıbsa (prosessor yüklüdür) əvvəlki ölçüyə qayıt, daha azaltma */
  if(drsP){const P=drsP;drsP=null;if(f<P.f*1.07&&f<tg*.97){drsMin=P.d;drs=P.d;drsC=clock;drsK=1;size();return}}
  /* 60 FPS hədəfi: 2 ardıcıl zəif ölçmədən sonra azalır; artım yalnız uzun sabit 60-dan sonra. Ölçü dəyişməsi bufferləri yenidən yaradır, ona görə nadir olur */
  if(f<tg*.9){drsG=0;if(++drsB>=2&&since>6){n=Math.max(drsMin,drs-(f<tg*.6?.2:f<tg*.75?.12:.07));if(n<drs)drsP={f,d:drs};drsB=0}}else{drsB=0;if(f>=tg*.97&&drs<1){if(++drsG>=6&&since>30){n=Math.min(1,drs+.06);drsG=0}}else drsG=0}
  if(Math.abs(n-drs)>.001){drs=n;drsC=clock;drsK=1;size()}};
/* menyu və fasilədə az kadr (telefon qızmasın): menyu 30, fasilə 10, yağış/külək görünəndə 30. Sürərkən, foto rejimində, təkrarda, maşını barmaqla fırladanda hədd yoxdur; vəziyyət dəyişəndən və toxunuşdan sonra da qısa müddət tam sürət */
const idleFps=t=>state=='play'||FT&&FT.on||drag||t<hotT?0:state=='menu'||WX.rn>.02||WX.wd>.02||WX.cur!==((cfg.wx||'auto')=='auto'?WX.k:cfg.wx)?30:10;
for(const e of['click','keydown'])addEventListener(e,()=>{if(state!='play')hotT=Math.max(hotT,performance.now()+500)},true);
let lpK='';const loop=t=>{requestAnimationFrame(loop);const k=state+(FT&&FT.on||''),nw=k!=lpK;if(nw){lpK=k;hotT=Math.max(hotT,t+1000)}
  const lim=idleFps(t);if(lim&&state!='map'&&t-last<1000/lim-4)return;
  const raw=nw?Math.min((t-last)/1000,sdt):(t-last)/1000;last=t;if(state=='map')return;
  let d=clamp(raw,.001,lim?.15:.05);if(!lim&&d<.045){sdt+=(d-sdt)*.1;if(Math.abs(d-sdt)<sdt*.45)d=sdt}tick(d);draw();
  fpsN++;fpsT+=raw;if(fpsT>=.5){fpsV=fpsN/fpsT;fpsN=0;fpsT=0;fpsShow()}if(state=='play'&&raw<.3){drsA+=raw;drsN++;if(drsA>=2){drsUpd(drsN/drsA);drsA=drsN=0}}else if(state!='play'){drsA=drsN=0}
  /* keyfiyyət avtomatik dəyişmir: seçilən səviyyə qalır (dəyişmə şeyderləri yenidən qurur və donma yaradır) */};
pl={...SPEC.sedan,vf:0,h:0,x:SHOW.x,z:SHOW.z,ti:0};
picks();setTod(cfg.tod);showCar();
window.__baki={get QZ(){return QZ},get camMode(){return camMode},pedHit,pair,FS,fsSet,fsNext,get lfM(){return lfM},get mk(){return MKT},covAt,cvU,get ft(){return FT},azp:AZP,RAD,REDL,camRules,VIO,penal,bal,WLs:()=>({WL,Wfl,Wbal,v:[...Wvio]}),MDL,mWait,scene,jobQ,HUM,XI,GIM,get humOK(){return humOK},ag:AG,byr:BYR,get gp(){return gsM.pool},gsM,gsVis,GS,surfY,gsProj,gsHs,kar:()=>({kj:()=>kj,kStart,kEnd,kOpen,kClose,STOPS,HOSP,owns,price,kBuy,kRel}),get pv(){return pv},ckp:CKP,cm:n=>{camMode=n;camInit=true},get foot(){return foot},parked,footToggle,start,tick,loop,render:()=>draw(),get s(){return{segs,V,setTarget,reroute,state,mode,pl,job,money,laps,rivals,tr,route,TR,inp,target,ren,V,edges,PLACES,near,cfg,placed,tgt,onLand,colH,fly,cones,lapBest,peds,cop,roads,P,fines,YDM,SVC,trams,TLA,nOv,nUn,clock,RBS,nodeE,nBr,MSIGN,roadAt}},set:setTod,day:h=>{dayH=h;dayTick(0,true)},place,cam,openMap,turnCar,trackD,SHOW,rot:()=>pv.gr.rotation.y};
/* bütün modellər yüklənməmiş və şeyderlər hazırlanmamış "Sür" açılmır: oyun ortasında donma olmasın */
let ldN=0,ldOK=false;const S1=[...new Set([cfg.car,'polis','x_ail','x_seh','x_bsuv','r0'])].filter(k=>MDL[k]),LDT=1+(CKP?1:0)+1+S1.length+(MT[cfg.car]?1:0),wrt=new T.WebGLRenderTarget(64,64);
/* sonradan gələn modellərin şeyderləri əvvəlcədən hazır olsun: kiçik nümunələr */const warmD=()=>{const G_=new T.Group,g=new T.BufferGeometry,tx=()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t},t1=tx(),ts=tx();ts.encoding=T.sRGBEncoding;for(const [a,n] of[['position',3],['normal',3],['uv',2],['color',3]])g.setAttribute(a,new T.BufferAttribute(new Float32Array(n*3),n));
  const add=(m,inst,col,geo=g)=>{const q=inst?new T.InstancedMesh(geo,m,1):new T.Mesh(geo,m);if(inst&&col)q.setColorAt(0,new T.Color);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;G_.add(q)};
  const ps=[['sedan',{map:ts,orm:t1,nrm:t1}],['bus',{map:ts,orm:t1,em:ts}]].map(([k,x])=>paintMat(k,x,{}));for(const m of ps){add(m,1);add(m)}for(const k of['glass','metal','dark','lamp','gloss','alu']){add(xMat[k],1);add(xMat[k])}const p=xMat.paint();add(p,1,1);add(p);
  if(humPend){const h=g.clone(),ht=()=>humTex(new Uint16Array(4),1,1);h.setAttribute('aAn',new T.InstancedBufferAttribute(new Float32Array(3),3));h.setAttribute('aCh',new T.InstancedBufferAttribute(new Float32Array(1),1));add(humMat(ht(),HN*HFR.length,ts,0,ht()),1,0,h)}G_.visible=false;scene.add(G_)};
const warmAll=()=>{warmD();const hid=[],im=[],fc=[],lmH=[];scene.traverse(o=>{if(!o.visible){hid.push(o);o.visible=true}if(o.isInstancedMesh&&o.count==0){im.push(o);o.count=1}if(o.isMesh&&o.frustumCulled){fc.push(o);o.frustumCulled=false}});if(LOWM){/* hər materialdan bir nümunə kifayətdir: bütün şəhər bir anda videokarta köçməsin */const sn=new Set;scene.traverse(o=>{if(!o.isMesh||!o.visible||Array.isArray(o.material))return;const k=o.material.uuid+(o.isInstancedMesh?'i':'')+(o.isSkinnedMesh?'s':'')+(o.instanceColor?'c':'')+(o.receiveShadow?'r':'')+(o.castShadow?'k':'');if(sn.has(k)){o.visible=false;if(!hid.includes(o))lmH.push(o)}else sn.add(k)})}
  try{if(post)ren.setRenderTarget(wrt);ren.compile(scene,cam);if(sun.castShadow)ren.shadowMap.needsUpdate=true;if(post)ren.setRenderTarget(wrt);else{ren.setScissor(0,0,2,2);ren.setScissorTest(true)}ren.render(scene,cam);if(CKP)CKP.warm(ren,cam);/* real çəkiliş yolu ilə bir kadr: ilk oyun kadrı donmasın */ren.setRenderTarget(null);draw()}catch(e){console.warn(e)}finally{ren.setScissorTest(false);ren.setRenderTarget(null);for(const o of lmH)o.visible=true;for(const o of hid)o.visible=false;for(const o of im)o.count=0;for(const o of fc)o.frustumCulled=true}};
const ldReady=()=>{if(ldOK)return;ldOK=true;$('go').textContent='Hazırlanır…';setTimeout(()=>{warmAll();$('go').disabled=false;$('go').textContent='Sür';picks();ld2();setTimeout(bootOk,25000)},60)};
/* 2-ci mərhələ: əvvəl trafik və insanlar, sonra qaraj */const ld2=()=>{nvLoad();osmZ();for(const k of['x_ksuv','x_uni','taksi',...Array.from({length:HN-1},(_,i)=>'r'+(i+1)),'bus','tyard','x_dus','x_el','x_rod','x_spr','x_pik','x_cyb','x_van','busE',.../* az yaddaş: qaraj maşınları yalnız seçiləndə yüklənir */(LOWM?[]:Object.keys(XM))])mGo(MDL[k])};
function ldStep(){ldN++;if(!ldOK){$('go').textContent='Yüklənir '+Math.min(99,Math.round(ldN/LDT*100))+'%';if(ldN>=LDT)ldReady()}}
if(CKP)CKP.armLoad().finally(ldStep);gfx();$('go').disabled=true;$('go').textContent='Yüklənir 0%';for(const k of S1){MDL[k].p.then(ldStep);mGo(MDL[k])}if(MT[cfg.car])moLoad(cfg.car).finally(ldStep);setTimeout(ldReady,40000);
const boot=d=>{if(d?.mode&&d.mode!='mek'&&MODES[d.mode]){start(d.mode);if(d.x!==undefined&&d.mode!='yaris')place(d.x,d.z,d.h);money=d.money||0;trips=d.trips||0;if(d.mode!='yaris')pause()}};
try{const h=window.claude?.hot;h?.snapshot?.(()=>state=='play'||state=='pause'?{mode,x:pl.x,z:pl.z,h:pl.h,money,trips}:{});if(h?.ready)h.ready(boot);else if(h?.data)boot(h.data)}catch(e){}
if(!location.hash.includes('test'))requestAnimationFrame(loop);
}

