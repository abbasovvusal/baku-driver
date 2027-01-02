'use strict';
/* Sürücülük məktəbi: nəzəri imtahanın sualları.
   Mənbə: "Yol hərəkəti haqqında" Qanun, 517-IQ, 2026-cı ilin avqustuna qədərki düzəlişlərlə (https://frameworks.e-qanun.az/3/f_3423.html).
   Suallar bu oyun üçün qanunun mətnindən yazılıb və çəkilib: rəsmi biletlərin və ya başqa saytların (AzPDD, DDA və s.) surəti deyil.
   Hər mövzudan imtahana bir sual düşür (T: 10 mövzu).
   Format: [sual, [düzgün cavab, səhvlər (1-4)], izah və maddə, şəkil] */
window.MEKS=(()=>{
const W=(s,b='0 0 120 100')=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`,R='#d8262b',B='#1557b0',K='#111';
/* ---------- nişanlar (şəkillər qanunun 4 saylı əlavəsinə uyğundur) ---------- */
const tri=s=>W(`<path d="M60 8 112 94H8Z" fill="#fff" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>${s}`),
 red=s=>W(`<circle cx="60" cy="50" r="42" fill="#fff" stroke="${R}" stroke-width="9"/>${s}`),
 blue=s=>W(`<circle cx="60" cy="50" r="45" fill="${B}"/>${s}`),
 sq=s=>W(`<rect x="15" y="5" width="90" height="90" rx="8" fill="${B}"/>${s}`),
 no=s=>W(`<circle cx="60" cy="50" r="42" fill="${B}" stroke="${R}" stroke-width="9"/>${s}`),
 end=s=>W(`<circle cx="60" cy="50" r="44" fill="#fff" stroke="${K}" stroke-width="3"/>${s}<path d="M27 75 81 15M32 79 86 19M37 82 91 23" stroke="${K}" stroke-width="2.500"/>`),
 ln=(d,c=K,w=8,x='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${x}/>`,
 fl=(d,c=K)=>`<path d="${d}" fill="${c}"/>`,
 tx=(t,x,y,z,c=K)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" font-family="Arial,sans-serif">${t}</text>`,
 man=(x,y,k=1,c=K)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"><circle cx="0" cy="-17" r="4" fill="${c}" stroke="none"/><path d="M0-11V3M0 3-7 15M0 3 7 15M0-8-8 0M0-8 8-1"/></g>`,
 rear=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><path d="M-11-4-7-13H7L11-4V9H-11Z"/><path d="M-10 9h5v4h-5zM5 9h5v4H5z"/><path d="M-7-4-5-10H5L7-4Z" fill="#fff"/></g>`,
 up=(x,y0,y1,c='#fff',w=9)=>ln(`M${x} ${y0}V${y1+10}`,c,w)+fl(`M${x-13} ${y1+15}H${x+13}L${x} ${y1-4}Z`,c),
 ring3=(c,r,w)=>`<g fill="none" stroke="${c}" stroke-width="${w}">${[0,120,240].map(a=>`<g transform="rotate(${a} 60 ${r>20?50:64})"><path d="M${60-r*.77} ${(r>20?50:64)-r*.64}A${r} ${r} 0 0 1 ${60+r*.5} ${(r>20?50:64)-r*.87}"/><path d="M${60+r*.34} ${(r>20?50:64)-r*1.25}L${60+r*.95} ${(r>20?50:64)-r*.55}L${60+r*.1} ${(r>20?50:64)-r*.45}Z" fill="${c}" stroke="none"/></g>`).join('')}</g>`;
const dia=x=>W(`<rect x="25" y="15" width="70" height="70" rx="5" transform="rotate(45 60 50)" fill="#fff" stroke="#222" stroke-width="2"/><rect x="36" y="26" width="48" height="48" rx="3" transform="rotate(45 60 50)" fill="#ffc526"/>${x}`);
const S={
 yol:W(`<path d="M8 8H112L60 96Z" fill="#fff" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>`),
 stop:W(`<path d="M42 6h36l26 26v36L78 94H42L16 68V32Z" fill="${R}" stroke="#fff" stroke-width="4"/>${tx('STOP',60,61,29,'#fff')}`),
 bas:dia(''),basson:dia(ln('M32 74 84 22M36 79 89 27M41 84 93 32',K,2.5)),
 ikinci:tri(ln('M60 36V84',K,13)+ln('M40 62H80',K,6)),
 eyni:tri(ln('M60 36V84M38 62H82',K,9)),
 qarsi:red(fl('M50 20V54H58L44 74 30 54H38V20Z')+fl('M70 80V46H62L76 26 90 46H82V80Z',R)),
 ustun:sq(fl('M50 86V44H39L57 20 75 44H64V86Z','#fff')+fl('M86 22V58H94L82 76 70 58H78V22Z',R)),
 giris:W(`<circle cx="60" cy="50" r="45" fill="${R}"/><rect x="28" y="41" width="64" height="18" fill="#fff"/>`),
 herek:red(''),s40:red(tx('40',60,65,42)),s40son:end(tx('40',60,65,42,'#777')),hamison:end(''),
 otme:red(rear(44,52,R,1.15)+rear(76,52,K,1.15)),
 dur:no(ln('M31 21 89 79M89 21 31 79',R,9)),durma:no(ln('M31 21 89 79',R,9)),
 tek:no(ln('M60 24V76','#fff',9)+ln('M31 21 89 79',R,9)),cut:no(ln('M51 24V76M69 24V76','#fff',8)+ln('M31 21 89 79',R,9)),
 solq:red(ln('M72 78V46Q72 36 60 36H50',K,9)+fl('M54 22V50L32 36Z')+ln('M31 21 89 79',R,7)),
 geriq:red(ln('M76 78V42Q76 28 62 28 48 28 48 42V58',K,9)+fl('M34 54H62L48 76Z')+ln('M31 21 89 79',R,7)),
 hund:red(tx('3,5 m',60,59,25)+fl('M52 15H68L60 27ZM52 85H68L60 73Z')),
 pkecid:tri(man(60,66,1)+ln('M38 84H46M52 84H60M66 84H74M80 84H84',K,3)),
 kecid:sq(`<path d="M60 12 99 84H21Z" fill="#fff"/>${man(60,56,1)}`+ln('M36 77H46M54 77H64M72 77H82',K,4)),
 usaq:tri(man(48,68,.95)+man(72,71,.8)),
 dolama:tri(ln('M50 86V72L70 56V38',K,8)+fl('M60 44H80L70 30Z')),
 surus:tri(rear(60,48,K,.95)+ln('M50 64Q42 70 50 75T50 86M70 64Q62 70 70 75T70 86',K,4)),
 daral:tri(ln('M44 84V68L52 56V38M76 84V68L68 56V38',K,6)),
 iki:tri(up(70,84,46,K,6)+ln('M50 40V68',K,6)+fl('M39 66H61L50 84Z')),
 dairex:tri(ring3(K,17,6)),
 isiq:tri(`<rect x="50" y="36" width="20" height="50" rx="6" fill="${K}"/><circle cx="60" cy="45" r="6" fill="${R}"/><circle cx="60" cy="61" r="6" fill="#ffc526"/><circle cx="60" cy="77" r="6" fill="#1f9d55"/>`),
 slaq:tri(ln('M36 62H84M36 74H84',K,4)+ln('M40 54V82M50 54V82M60 54V82M70 54V82M80 54V82',K,5)),
 enis:tri(fl('M34 62 86 84H34Z')+tx('12%',66,62,15)),
 diger:tri(fl('M54 34H66L63 66H57Z')+`<circle cx="60" cy="77" r="6" fill="${K}"/>`),
 telim:tri(tx('təlim',60,84,25)),
 sag:blue(ln('M26 50H76','#fff',11)+fl('M70 32V68L96 50Z','#fff')),
 duzsag:blue(up(50,84,18,'#fff',10)+ln('M50 60H74','#fff',9)+fl('M70 46V74L92 60Z','#fff')),
 mane:blue(ln('M36 26 74 64','#fff',11)+fl('M84 50V76H58Z','#fff')),
 dairevi:blue(ring3('#fff',27,9)),
 min50:blue(tx('50',60,66,44,'#fff')),
 park:sq(tx('P',60,76,70,'#fff')),
 zolaq:sq(up(60,46,16,'#fff',8)+`<rect x="42" y="50" width="36" height="34" rx="5" fill="#fff"/><rect x="46" y="55" width="28" height="13" fill="${B}"/><path d="M45 84h7v5h-7zM68 84h7v5h-7z" fill="#fff"/>`),
 dalan:sq(ln('M60 92V42','#fff',16)+ln('M34 30H86',R,20)),
 tov50:sq(tx('50',60,68,50,'#fff')),
 geriyer:sq(ln('M78 88V40Q78 24 61 24 44 24 44 40V62','#fff',10)+fl('M28 58H60L44 82Z','#fff')),
 yasayis:W(`<rect x="26" y="2" width="68" height="96" rx="6" fill="${B}"/><path d="M34 27V21L40 14H54L60 21V27Z" fill="#fff"/><path d="M72 8H90V36H72Z" fill="#fff"/><path d="M75 12h4v5h-4zM83 12h4v5h-4zM75 21h4v5h-4zM83 21h4v5h-4z" fill="${B}"/>${man(46,62,1.2,'#fff')}${man(74,76,.8,'#fff')}<circle cx="86" cy="88" r="3" fill="#fff"/>`),
 zona30:W(`<rect x="22" y="2" width="76" height="96" rx="6" fill="#fff" stroke="${K}" stroke-width="2"/>${tx('ZONA',60,22,18)}<circle cx="60" cy="60" r="28" fill="#fff" stroke="${R}" stroke-width="7"/>${tx('30',60,70,29)}`)
};
/* ---------- svetofor və nizamlayıcı ---------- */
const lamp=(a,x='')=>W(`<rect x="38" y="4" width="44" height="122" rx="10" fill="#15151a"/>${[['r','#ff3b30','#3a1210'],['y','#ffc526','#3a300d'],['g','#2be07a','#0d3a20']].map(([k,c,d],i)=>`<circle cx="60" cy="${25+i*40}" r="16" fill="${a.includes(k)?c:d}"/>`).join('')}${x}`,'0 0 120 130');
S.qs=lamp('ry');S.sar=lamp('y');S.elave=lamp('r',`<rect x="82" y="84" width="38" height="42" rx="8" fill="#15151a"/>`+ln('M90 105H106','#2be07a',6)+fl('M103 95V115L116 105Z','#2be07a'));
const cop=(arms)=>W(`<path d="M0 118H120V130H0Z" fill="#54525a"/><path d="M50 74 46 116H57L60 86 63 116H74L70 74Z" fill="#1b2340"/><path d="M45 38Q60 32 75 38L72 78H48Z" fill="#22305e"/><path d="M47 60H73V66H47Z" fill="#f4f4f2"/>${arms}<circle cx="60" cy="24" r="10" fill="#d9a27c"/><path d="M47 20Q60 6 73 20L72 23H48Z" fill="#1b2340"/><path d="M52 23h16v3H52z" fill="#111"/><path d="M55 26h2v2h-2zM63 26h2v2h-2z" fill="#222"/>`,'0 0 120 130');
S.nizY=cop(ln('M48 42 L14 44','#22305e',9)+ln('M72 42 L106 44','#22305e',9)+ln('M14 44 L-2 44','#f4f4f2',4)+`<circle cx="13" cy="44" r="5" fill="#d9a27c"/><circle cx="107" cy="44" r="5" fill="#d9a27c"/>`);
S.nizQ=cop(ln('M74 42 L79 72','#22305e',9)+ln('M48 42 L40 12','#22305e',9)+ln('M40 12 L38 -4','#f4f4f2',4)+`<circle cx="39" cy="9" r="5" fill="#d9a27c"/>`);
/* ---------- yolayrıcı: ağ maşın sənsən (aşağıdan gəlirsən). m, t, r, l: aşağıdan, yuxarıdan, sağdan, soldan gələnin istiqaməti (d düz, r sağa, l sola, u geri) ---------- */
const DF=`<defs><marker id="mkA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.500" markerHeight="3.500" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#ffd23a"/></marker></defs>`,
 PT={d:'M13 29V-50',l:'M13 29V13Q13-13-40-13',r:'M13 29V22Q13 13 40 13',u:'M13 29V4Q13-10 0-10-13-10-13 4V34'},C={m:['#fff',0],t:['#3f93f5',180],r:['#e5484d',-90],l:['#35b36b',90]},
 mini={y:`<path d="M-9-8H9L0 8Z" fill="#fff" stroke="${R}" stroke-width="3"/>`,b:'<rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" fill="#ffc526" stroke="#fff" stroke-width="2.500"/>',s:`<path d="M-4-10H4L10-4V4L4 10H-4L-10 4V-4Z" fill="${R}" stroke="#fff" stroke-width="1.500"/><path d="M-6 0H6" stroke="#fff" stroke-width="3"/>`};
const J=(o,g={},x='')=>W(DF+`<rect width="200" height="150" fill="#5d7a3d"/><path d="M0 48H200V102H0Z M73 0H127V150H73Z" fill="#54525a"/><path d="M0 75H66M134 75H200M100 0V42M100 108V150" stroke="#eee" stroke-width="2" stroke-dasharray="8 6"/>`
 +Object.entries(o).map(([k,d])=>`<g transform="translate(100 75) rotate(${C[k][1]})"><path d="${PT[d]}" stroke="#ffd23a" stroke-width="3.500" fill="none" marker-end="url(#mkA)"/><rect x="5" y="31" width="16" height="30" rx="4" fill="${C[k][0]}"/><rect x="7" y="38" width="12" height="7" rx="1" fill="#0009"/></g>`).join('')
 +Object.entries(g).map(([k,s])=>k=='tl'?`<rect x="134" y="106" width="15" height="40" rx="4" fill="#111"/>${['r','y','g'].map((c,i)=>`<circle cx="141.500" cy="${114+i*12}" r="4.500" fill="${s.includes(c)?{r:'#ff3b30',y:'#ffc526',g:'#2be07a'}[c]:'#333'}"/>`).join('')}`:`<g transform="translate(${{m:'141 123',t:'59 27',r:'152 34',l:'48 116'}[k]}) scale(1.15)">${mini[s]}</g>`).join('')+x,'0 0 200 150');
S.y1=J({m:'l',t:'d'},{tl:'g'});S.y2=J({m:'l',t:'r'},{tl:'g'});S.y3=J({m:'r'},{tl:'g'},`<path d="M140 52V98" stroke="#fff" stroke-width="14" stroke-dasharray="5 4"/>`+man(140,70,.75));S.y4=J({m:'u',t:'d'},{tl:'g'});S.y5=J({m:'d'},{tl:'g'},'<rect x="78" y="80" width="30" height="16" rx="4" fill="#35b36b"/><rect x="94" y="82" width="7" height="12" rx="1" fill="#0009"/><path d="M110 88H150" stroke="#ffd23a" stroke-width="3.500" marker-end="url(#mkA)"/>');
S.n1=J({m:'d',r:'d'});S.n2=J({m:'d',l:'d'});S.n3=J({m:'d',l:'l'},{m:'y',l:'b'});S.n4=J({m:'d',r:'d'},{m:'b',r:'y'});S.n5=J({m:'l',t:'d'});S.n6=J({m:'d',r:'d',l:'d'});S.n7=J({m:'l',t:'d',r:'d'});S.n8=J({m:'d',r:'d'},{m:'s',r:'b'});S.n9=J({m:'l',t:'d'},{m:'b',t:'b',r:'y'});
S.dair=W(DF+`<rect width="200" height="150" fill="#5d7a3d"/><path d="M0 52H200V98H0Z M77 0H123V150H77Z" fill="#54525a"/><circle cx="100" cy="75" r="56" fill="#54525a"/><circle cx="100" cy="75" r="22" fill="#5d7a3d" stroke="#eee" stroke-width="2"/><rect x="104" y="116" width="15" height="28" rx="4" fill="#fff"/><rect x="106" y="122" width="11" height="7" fill="#0009"/><g transform="rotate(-60 100 75)"><rect x="131" y="62" width="15" height="28" rx="4" fill="#3f93f5"/></g><g transform="rotate(38 100 75)"><rect x="131" y="62" width="15" height="28" rx="4" fill="#e5484d"/></g><path d="M130 89A33 33 0 0 0 129 59" stroke="#ffd23a" stroke-width="3.500" fill="none" marker-end="url(#mkA)"/>`,'0 0 200 150');
/* yol boyu: şaquli yol, iki zolaq; sən ağ maşınsan */
const rd=(mid,x='')=>W(DF+`<rect width="200" height="150" fill="#5d7a3d"/><path d="M50 0H150V150H50Z" fill="#54525a"/>${mid}<rect x="117" y="100" width="18" height="34" rx="4" fill="#fff"/><rect x="119" y="108" width="14" height="8" fill="#0009"/>${x}`,'0 0 200 150'),
 blc=(x,y,c)=>`<rect x="${x-9}" y="${y-17}" width="18" height="34" rx="4" fill="${c}"/><rect x="${x-7}" y="${y-9}" width="14" height="8" fill="#0009"/>`,ovr=ln('M126 92Q124 78 90 66T76 18','#ffd23a',3.5,'marker-end="url(#mkA)"');
S.x1=rd(ln('M100 0V150','#fff',3),blc(126,48,'#3f93f5')+ovr);S.x2=rd(ln('M97 0V150','#fff',3)+ln('M103 0V150','#fff',3,'stroke-dasharray="14 9"'),blc(126,48,'#3f93f5')+ovr);S.x3=rd(ln('M100 0V150','#fff',3,'stroke-dasharray="14 9"')+`<path d="M52 34H148" stroke="#fff" stroke-width="18" stroke-dasharray="7 6"/>`,blc(126,70,'#3f93f5')+man(112,34,.7));
S.qutu=W(`<rect width="200" height="150" fill="#5d7a3d"/><path d="M0 48H200V102H0Z M73 0H127V150H73Z" fill="#54525a"/><g stroke="#ffc526" stroke-width="2.500" fill="none"><path d="M73 48H127V102H73Z"/><path d="M73 66 91 48M73 84 109 48M73 102 127 48M91 102 127 66M109 102 127 84M73 84 91 102M73 66 109 102M73 48 127 102M91 48 127 84M109 48 127 66"/></g><rect x="105" y="110" width="16" height="30" rx="4" fill="#fff"/><rect x="107" y="117" width="12" height="7" fill="#0009"/><rect x="105" y="14" width="16" height="30" rx="4" fill="#3f93f5"/><path d="M105 0H121V8Q121 11 118 11H108Q105 11 105 8Z" fill="#3f93f5"/>`,'0 0 200 150');

/* ---------- SUALLAR ---------- */
const T=[
['Xəbərdarlıq və üstünlük nişanları',[
['Bu nişan sürücüdən nə tələb edir?',['Kəsişən yolla gedənlərə yol vermək','Dayanmadan və sürəti azaltmadan keçmək','Hökmən tam dayanmaq','Geri dönmək'],'2.4 "Yol verin": kəsişən yolla gedənlərə yol verilir. Yol boşdursa, dayanmaq məcburi deyil (4 saylı əlavə).','yol'],
['Bu nişanın qabağındasan, kəsişən yol tamam boşdur. Nə etməlisən?',['Yenə də tam dayanmaq, sonra keçmək','Sürəti azaldıb dayanmadan keçmək','Səs siqnalı verib keçmək'],'2.5 "Dayanmadan keçmək qadağandır": yol boş olsa da stop-xəttin qarşısında tam dayanmaq lazımdır (4 saylı əlavə, maddə 69).','stop'],
['Bu nişan nə bildirir?',['Baş yoldayam, nizamlanmayan yolayrıcında üstünlük mənimdir','Baş yol burada qurtarır','İrəlidə yol təmir olunur','Yaşayış zonası başlayır'],'2.1 "Baş yol": ikinci dərəcəli yolla gələnlər sənə yol verir (4 saylı əlavə, maddə 77).','bas'],
['Bu nişandan sonra yolayrıcına yaxınlaşırsan. Nə dəyişdi?',['Baş yol qurtardı, üstünlüyüm artıq yoxdur','Baş yol başladı','Ötmə qadağası qurtardı','Bütün məhdudiyyətlər ləğv olundu'],'2.2: üstündən xətt çəkilmiş "Baş yol" nişanı baş yolun qurtardığını göstərir (4 saylı əlavə).','basson'],
['Bu nişan nə barədə xəbərdar edir?',['İkinci dərəcəli yolla kəsişmə var, üstünlük məndədir','Eyni əhəmiyyətli yolların kəsişməsi var','Dəmiryol keçidi var','Yol daralır'],'2.3.1 "İkinci dərəcəli yolla kəsişmə": qalın xətt sənin yolundur, yəni üstünlük səndədir (4 saylı əlavə).','ikinci'],
['Bu nişandan sonra yolayrıcında kimə yol verməlisən?',['Sağdan yaxınlaşana','Soldan yaxınlaşana','Heç kimə, üstünlük mənimdir'],'1.6 "Eyni əhəmiyyətli yolların kəsişməsi": burada sağdan gələnə yol verilir (4 saylı əlavə, maddə 77).','eyni'],
['Körpü dardır, iki maşın yan-yana sığmır. Qabağında bu nişan var, qarşıdan maşın gəlir. Nə edirsən?',['Ona yol verirəm, üstünlük qarşıdan gələnindir','Mən birinci keçirəm','Kim tez çatsa, o keçir'],'2.6 "Qarşıdan hərəkətin üstünlüyü": dar yerdə qarşıdan gələnə yol verilir (4 saylı əlavə, maddə 63).','qarsi'],
['Dar yerin qabağında bu nişan qoyulub. Kim birinci keçir?',['Mən, qarşıdan gələn gözləyir','Qarşıdan gələn, mən gözləyirəm','Hansının maşını böyükdürsə'],'2.7 "Qarşıdan hərəkətə nisbətən üstünlük": dar yerdən birinci sən keçirsən (4 saylı əlavə).','ustun'],
['Bu nişan nə barədə xəbərdar edir?',['Yola uşaq çıxa bilər','Piyada zonası başlayır','Uşaq meydançasının yanında durmaq olar','Uşaqların keçməsi qadağandır'],'1.21 "Uşaqlar": sürəti azalt və dayanmağa hazır ol (4 saylı əlavə, maddə 62).','usaq'],
['Bu nişan nə bildirir?',['İrəlidə yol sürüşkəndir','İrəlidə döngələr var','Ötmək qadağandır','Yedəyə alma qadağandır'],'1.15 "Sürüşkən yol": sürəti azalt, kəskin əyləc və kəskin sükan vermə (4 saylı əlavə).','surus'],
['Bu nişan nə deməkdir?',['Bundan sonra yolda ikitərəfli hərəkət var','Birtərəfli yol başlayır','Ötməyə icazə verilir','Zolaqların sayı artır'],'1.19 "İkitərəfli hərəkət": qarşıdan maşın gələ bilər (4 saylı əlavə).','iki'],
['Bu nişan hansı təhlükəni göstərir?',['Yolun hər iki tərəfdən daralmasını','İki təhlükəli döngəni','Ayrılan körpünü','Yolun genişlənməsini'],'1.18.1 "Yolun daralması" (4 saylı əlavə).','daral'],
['Bu nişanı görürsən. İrəlidə nə var?',['Şlaqbaumlu dəmiryol keçidi','Şlaqbaumsuz dəmiryol keçidi','Tramvay xətti ilə kəsişmə','Hasarlanmış ərazi'],'1.1 "Şlaqbaumlu dəmiryol keçidi". Şlaqbaumsuz keçidi parovozlu 1.2 nişanı göstərir (4 saylı əlavə).','slaq'],
['Yaşayış məntəqəsindən kənarda xəbərdarlıq nişanı adətən təhlükəli yerə neçə metr qalmış qoyulur?',['150-300 metr','50-100 metr','10-15 metr','1000 metr'],'Yaşayış məntəqəsindən kənarda 150-300 metr, məntəqədə isə 50-100 metr (maddə 62).'],
['Bu nişan nə bildirir?',['İrəlidə dairəvi hərəkətli yolayrıcı var','Burada geri dönmək məcburidir','Dairəvi hərəkət qadağandır'],'1.7 "Dairəvi hərəkətlə kəsişmə" (4 saylı əlavə).','dairex'],
['Bu nişan nə barədə xəbərdar edir?',['İki təhlükəli döngə var, birincisi sağa','Yol iki yerə ayrılır','Sağa dönmək məcburidir','Yol sürüşkəndir'],'1.12.1 "Təhlükəli döngələr": sürəti döngədən əvvəl azalt (4 saylı əlavə).','dolama'],
['Bu nişan nə bildirir?',['İrəlidə sərt eniş var','İrəlidə sərt yoxuş var','Yolun 12%-i təmirdədir'],'1.13 "Sərt eniş". Maneə olanda enişlə gedən yoxuşa qalxana yol verir (4 saylı əlavə, maddə 51).','enis'],
['Bu nişan nə bildirir?',['İrəlidə başqa nişanı olmayan təhlükə var','Dayanmaq məcburidir','İrəlidə polis postu var'],'1.30 "Digər təhlükələr" (4 saylı əlavə).','diger'],
['Bu nişan nə barədə xəbərdar edir?',['İrəlidə piyada keçidi var','Piyadaların hərəkəti qadağandır','Piyada zolağı başlayır'],'1.20 "Piyada keçidi": üçbucaq nişan keçidə hələ çatmadığını göstərir (4 saylı əlavə, maddə 62).','pkecid'],
['Bu nişan nə bildirir?',['İrəlidə hərəkət işıqforla nizamlanır','İşıqfor işləmir','İşıqforun yanında dayanmaq olar'],'1.8 "Svetoforla nizamlama" (4 saylı əlavə).','isiq']
]],
['Qadağan, istiqamət və məlumat nişanları',[
['Bu nişanın olduğu yola bu tərəfdən minik maşını ilə girmək olar?',['Olmaz','Olar','Olar, əgər orada yaşayıramsa','Olar, 20 km/saat sürətlə'],'3.1 "Giriş qadağandır". Yalnız ümumi istifadədə olan nəqliyyata şamil edilmir (maddə 64).','giris'],
['Bu nişan nəyi qadağan edir?',['Hər iki istiqamətdə nəqliyyatın hərəkətini','Yalnız dayanmağı','Yalnız yük maşınlarının girişini','Yalnız ötməyi'],'3.2 "Hərəkət qadağandır". Orada yaşayanlara və işləyənlərə istisna var (maddə 64).','herek'],
['Bu nişan hara qədər qüvvədədir?',['Ən yaxın yolayrıcına qədər','Düz 100 metr','Şəhərin sonuna qədər','Yalnız nişanın yanında'],'3.24 nişanı ən yaxın yolayrıcına qədər, yolayrıcı yoxdursa, yaşayış məntəqəsinin sonuna qədər qüvvədədir (maddə 64).','s40'],
['"40" nişanının təsir sahəsində həyətdən yola çıxış var. Çıxışdan sonra nişan qüvvədə qalır?',['Qalır','Qalmır'],'Həyət və başqa bitişik ərazilərdən çıxış yerlərində nişan qüvvəsini itirmir (maddə 64).','s40'],
['Bu nişan nə deməkdir?',['40 km/saat məhdudiyyəti qurtardı','40 km/saat məhdudiyyəti başladı','Ən az sürət 40 km/saatdır','40 km/saatla getmək qadağandır'],'3.25 "Maksimum sürətin məhdudlaşdırıldığı zonanın qurtaracağı" (4 saylı əlavə).','s40son'],
['Bu nişan nə bildirir?',['Bütün məhdudiyyətlər zonası qurtardı','Hərəkət qadağandır','Yalnız ötmə qadağası qurtardı','Yaşayış məntəqəsi qurtardı'],'3.31 "Bütün məhdudiyyətlər zonasının qurtaracağı" (4 saylı əlavə).','hamison'],
['Bu nişan nəyi qadağan edir?',['Ötməyi','Yan-yana dayanmağı','Minik maşınlarının girişini','Sol zolaqla getməyi'],'3.20 "Ötmək qadağandır" (4 saylı əlavə).','otme'],
['Bu nişanın yanında sərnişin düşürmək üçün bir dəqiqə dayanmaq olar?',['Olmaz','Olar, 5 dəqiqəyə qədər','Olar, qəza işığı ilə'],'3.27 "Dayanmaq qadağandır": sərnişin düşürmək üçün də dayanmaq olmaz (maddə 52).','dur'],
['Bu nişanın yanında sərnişin düşürmək üçün dayanmaq olar?',['Olar, bu nişan yalnız durmağı qadağan edir','Olmaz, dayanmaq da qadağandır','Yalnız gecə olar'],'3.28 "Durmaq qadağandır". Sərnişin mindirmək və düşürmək üçün dayanmaq durma sayılmır (maddə 1 və 52).','durma'],
['Ayın 7-sidir. Bu nişanın olduğu tərəfdə maşını saxlayıb getmək olar?',['Olmaz, ayın tək günlərində durmaq qadağandır','Olar, yalnız cüt günlərdə qadağandır','Olar, 7 dəqiqəlik'],'3.29 "Ayın tək günlərində durmaq qadağandır": bir xətt tək, iki xətt cüt günlərdir (4 saylı əlavə).','tek'],
['Bu nişanın olduğu yolayrıcında geri dönmək olar?',['Olar, yalnız sola dönmək qadağandır','Olmaz, geri dönmək də qadağandır'],'3.18.2 yalnız sola dönməyi qadağan edir. Geri dönməyi ayrıca 3.19 nişanı qadağan edir (4 saylı əlavə).','solq'],
['Bu nişan nəyi qadağan edir?',['Geri dönməyi','Sola dönməyi','Geri-geri getməyi','Sağa dönməyi'],'3.19 "Geriyə dönmək qadağandır" (4 saylı əlavə).','geriq'],
['Maşının yükü ilə birlikdə hündürlüyü 3,8 metrdir. Bu nişandan keçmək olar?',['Olmaz','Olar','Olar, yavaş getsəm'],'3.13 "Hündürlüyün məhdudlaşdırılması": hündürlüyü 3,5 metrdən çox olan nəqliyyat keçə bilməz (4 saylı əlavə).','hund'],
['Yolayrıcının qabağında bu nişan var. Hansı istiqamətlərə getmək olar?',['Düzünə və sağa','Yalnız sağa','Düzünə, sağa və sola','İstənilən istiqamətə, geriyə də'],'4.1.4 yalnız oxların göstərdiyi istiqamətlərə icazə verir (maddə 65).','duzsag'],
['Bu nişan nə bildirir?',['Sürət 50 km/saatdan az olmamalıdır','Sürət 50 km/saatdan çox olmamalıdır','50 km/saat tövsiyə olunur','Yolun nömrəsi 50-dir'],'4.7 "Minimum sürətin məhdudlaşdırılması": göy dairədəki rəqəm ən az sürətdir (4 saylı əlavə).','min50'],
['Bu nişan nə deməkdir?',['50 km/saat sürət tövsiyə olunur','Ən az sürət 50 km/saatdır','Ən çox sürət 50 km/saatdır','Şəhərə 50 km qalıb'],'5.18 "Tövsiyə edilən sürət": düzbucaq göy nişan məsləhətdir (4 saylı əlavə).','tov50'],
['Bu nişanla işarələnmiş zolaqla minik maşını gedə bilər?',['Yox, zolaq avtobuslar üçündür','Bəli, zolaq boşdursa','Bəli, yalnız ötmək üçün'],'5.9 zolağında başqa nəqliyyatın hərəkəti və dayanması qadağandır. Yalnız xətt qırıqdırsa, dönmək və sərnişin mindirib-düşürmək üçün keçmək olar (maddə 48).','zolaq'],
['Bu nişanın tələbi nədir?',['Maneəni sağdan keçmək','Maneəni soldan keçmək','Yolun kənarında dayanmaq'],'4.2.1 "Maneəni sağdan keçmə" (4 saylı əlavə).','mane'],
['Ayın 7-sidir. Bu nişanın olduğu tərəfdə durmaq olar?',['Olar, yalnız cüt günlərdə qadağandır','Olmaz, tək günlərdə qadağandır','Olmaz, həmişə qadağandır'],'3.30 "Ayın cüt günlərində durmaq qadağandır": iki xətt cüt günlərdir (4 saylı əlavə).','cut'],
['Yolayrıcının qabağında bu nişan var. Hara getmək olar?',['Yalnız sağa','Düzünə və sağa','Sağdan başqa hər yerə'],'4.1.2 "Sağa hərəkət": göy dairədəki ox məcburi istiqamətdir (maddə 65).','sag'],
['Bu nişan nə deməkdir?',['Oxlar istiqamətində dairəvi hərəkət','Geri dönmə yeri','Dairəyə giriş qadağandır'],'4.3 "Dairəvi hərəkət" (4 saylı əlavə).','dairevi'],
['Bu nişan nə bildirir?',['Yol dalandır, oradan çıxış yoxdur','İrəlidə T şəkilli yolayrıcı var','Baş yol qurtarır'],'5.19.1 "Dalan" (4 saylı əlavə).','dalan'],
['Bu nişan nə göstərir?',['Geri dönmə yerini','Geri dönməyin qadağan olduğunu','Sola döngəni'],'5.11.1 "Geriyə dönmə yeri" (4 saylı əlavə).','geriyer']
]],
['Svetofor, nizamlayıcı və xətlər',[
['İşıqforda yaşıl işıq yanıb-sönür. Bu nə deməkdir?',['Keçmək olar, amma vaxt qurtarır','Keçmək qadağandır','İşıqfor xarabdır'],'Yanıb-sönən yaşıl hərəkətə icazə verir və tezliklə qadağan siqnalının yanacağını bildirir (maddə 59).'],
['İşıqfor belə yanır. Nə etməlisən?',['Dayanıb yaşılı gözləmək','Dərhal hərəkətə başlamaq','Piyada yoxdursa, keçmək'],'Qırmızı və sarı birlikdə hərəkəti qadağan edir və tezliklə yaşılın yanacağını bildirir (maddə 59).','qs'],
['Sarı işıq hansı halda keçməyə imkan verir?',['Kəskin əyləcsiz dayana bilmirəmsə','Həmişə','Yalnız sola dönəndə','Piyada yoxdursa'],'Sarı hərəkəti qadağan edir. Yalnız kəskin əyləcsiz dayana bilməyən sürücü davam edə bilər (maddə 59 və 60).','sar'],
['İşıqforda yalnız sarı işıq yanıb-sönür. Yolayrıcı necə sayılır?',['Nizamlanmayan','Nizamlanan','Hərəkətə bağlı'],'Yanıb-sönən sarıda yolayrıcı nizamlanmayandır: üstünlük nişanlarına, yoxdursa, sağdan gələnə baxılır (maddə 59 və 75).'],
['İşıqforun əsas işığı qırmızıdır, əlavə bölmədə sağa yaşıl ox yanır. Necə dönürsən?',['Sağa dönürəm, başqa istiqamətdən gələnlərə yol verirəm','Sağa dönürəm, hamı mənə yol verir','Dayanıram, dönmək qadağandır'],'Qırmızı ilə birlikdə yanan oxla dönən sürücü başqa istiqamətlərdən gələnlərə yol verir (maddə 76).','elave'],
['İşıqforun əlavə bölməsində sola ox yanır, geri dönməyi qadağan edən nişan yoxdur. Geri dönmək olar?',['Olar','Olmaz'],'Sola icazə verən ox, nişan qadağan etmirsə, geri dönməyə də icazə verir (maddə 59).'],
['İşıqfor yaşıldır, nizamlayıcı isə dayanmağı göstərir. Nə edirsən?',['Dayanıram','Yaşıla baxıb keçirəm','Yol nişanına baxıram'],'Nizamlayıcının siqnalı işıqfordan, nişandan və xətlərdən üstündür (maddə 60).','nizQ'],
['Nizamlayıcı qolunu yuxarı qaldırıb. Bu nə deməkdir?',['Hamı dayanmalıdır, yolayrıcında olanlar keçib qurtarır','Düzünə getmək olar','Sürəti artırmaq lazımdır','Yalnız sağa dönmək olar'],'"Diqqət. Hərəkət dayandırılsın" siqnalı. Artıq yolayrıcında olanlar hərəkəti davam etdirir (maddə 58).','nizQ'],
['Nizamlayıcı qollarını yana açıb, üzü sənə tərəfdir. Getmək olar?',['Olmaz','Olar, yalnız düzünə','Olar, düzünə və sağa','Olar, istənilən istiqamətə'],'Nizamlayıcının sinə və arxa tərəfindən gələn nəqliyyata hərəkət qadağandır (maddə 58).','nizY'],
['Nizamlayıcı qollarını yana açıb, sən onun yan tərəfindən gəlirsən. Minik maşını hara gedə bilər?',['Düzünə və sağa','Yalnız düzünə','Düzünə, sağa və sola','Heç yerə'],'Yan tərəfdən gələn relssiz nəqliyyat düzünə və sağa gedə bilər (maddə 58).'],
['Nizamlayıcı sağ qolunu qabağa uzadıb, sən onun sinə tərəfindən gəlirsən. Hara getmək olar?',['Yalnız sağa','Yalnız sola','Düzünə','İstənilən istiqamətə'],'"Sola dönmə" siqnalında sinə tərəfindən gələnlərə yalnız sağa dönmək olar (maddə 58).'],
['Yolun ortasında bütöv ağ xətt var. Belə ötmək olar?',['Olmaz','Olar, qarşı zolaq boşdursa','Olar, qabaqdakı yavaş gedirsə'],'1.1 bütöv xəttini kəsib keçmək qadağandır (maddə 69).','x1'],
['Yolun ortasında iki xətt var, sənə yaxın olan qırıqdır. Bu xətti kəsmək olar?',['Olar, xətt mənim tərəfdən qırıqdır','Olmaz, xətlərdən biri bütövdür'],'1.11 xəttini qırıq tərəfdən kəsib keçmək olar (maddə 69).','x2'],
['Yolayrıcının içi sarı xanalı xətlərlə çəkilib, qabaqda tıxac var. Yaşıl yanır. Nə edirsən?',['Girmirəm, yerin boşalmasını gözləyirəm','Girib xətlərin üstündə gözləyirəm','Siqnal verib girirəm'],'1.25 nişanlanması: tıxac səni orada dayanmağa məcbur edəcəksə, girmək qadağandır (maddə 69 və 75).','qutu'],
['Müvəqqəti yol nişanı ilə yoldakı daimi xətlər bir-birinə ziddir. Nəyə əsaslanırsan?',['Müvəqqəti nişana','Xətlərə','Qabaqdakı maşına'],'Müvəqqəti yol nişanlarına üstünlük verilir (maddə 61).']
]],
['Nizamlanan yolayrıcılar',[
['Yaşıl işıqda sola dönürsən, göy maşın qarşıdan düz gəlir. Kim birinci keçir?',['Göy maşın','Mən (ağ maşın)','Kim tez çatsa'],'Yaşılda sola dönən sürücü qarşıdan düz və sağa gedənlərə yol verir (maddə 76).','y1'],
['Yaşıl işıqda sola dönürsən, göy maşın qarşıdan gəlib sağa dönür. Kim yol verir?',['Mən (ağ maşın)','Göy maşın','Heç kim, yollarımız kəsişmir'],'Sola dönən sürücü qarşıdan sağa dönənə də yol verir (maddə 76).','y2'],
['Yaşıl işıqda sağa dönürsən, piyada həmin yolu keçir. Nə edirsən?',['Piyadaya yol verirəm','Siqnal verib keçirəm','Piyadanın qabağından tez keçirəm'],'Dönən sürücü dönəcəyi yolu keçən piyadaya yol verir (maddə 75).','y3'],
['Yaşıl işıqda geri dönürsən, göy maşın qarşıdan düz gəlir. Kim yol verir?',['Mən (ağ maşın)','Göy maşın'],'Geri dönən sürücü də qarşıdan düz və sağa gedənlərə yol verir (maddə 76).','y4'],
['Sənə yaşıl yandı, amma yaşıl maşın yolayrıcında hərəkətini hələ bitirməyib. Nə edirsən?',['Onun keçib qurtarmasını gözləyirəm','Dərhal gedirəm, işıq mənimdir','Siqnal verib onu dayandırıram'],'İcazə siqnalı yananda yolayrıcında hərəkəti bitirənlərə yol verilir (maddə 76).','y5'],
['Yaşıl yanır, amma yolayrıcından sonra tıxacdır və ortada qalacaqsan. Nə edirsən?',['Yolayrıcına girmirəm','Girib ortada gözləyirəm','Zolağı dəyişib girirəm'],'Tıxac səni başqalarına mane olmaqla dayanmağa məcbur edəcəksə, yaşılda da girmək qadağandır (maddə 75).'],
['Yolayrıcına yaşılda girdin. Çıxışdakı işıqfor artıq qırmızıdır, onun qabağında stop-xətt yoxdur. Nə edirsən?',['Dayanmadan yolayrıcından çıxıram','Yolayrıcının ortasında dayanıram','Geri verirəm'],'Yaşılda girən sürücü çıxışdakı siqnaldan asılı olmayaraq yolayrıcından çıxır. Arada stop-xətt olsaydı, hər işıqfora baxmaq lazım idi (maddə 76).'],
['Qırmızı yanır, işıqforun yanında daimi sağa dönməyə icazə verən 5.53 nişanı var. Sağa dönmək olar?',['Olar, başqa nəqliyyata və piyadalara yol verməklə','Olar, üstünlük mənimdir','Olmaz, qırmızı işıqdır'],'5.53 nişanı siqnaldan asılı olmayaraq sağa dönməyə icazə verir, amma hamıya yol verməlisən (maddə 59 və 76).'],
['Yaşıl işıq tramvaya da, sənə də icazə verir, yollarınız kəsişir. Kim birinci keçir?',['Tramvay','Mən','Sağdan gələn'],'Siqnal hər ikisinə icazə verirsə, istiqamətdən asılı olmayaraq üstünlük tramvayındır (maddə 76).'],
['Qırmızı işıqda harada dayanmaq lazımdır?',['Stop-xəttin qarşısında','Piyada keçidinin üstündə','İşıqforun altında, xətti keçib','Kəsişən yolun ortasına qədər'],'Stop-xəttin, o yoxdursa, piyada keçidinin və ya kəsişən yolun qarşısında (maddə 60).'],
['Yolayrıcında həm işıqfor işləyir, həm də "Baş yol" nişanı var. Nəyə baxırsan?',['İşıqfora','"Baş yol" nişanına','Sağdan gələnə'],'Növbə işıqforla müəyyən edilirsə, yolayrıcı nizamlanandır. Üstünlük nişanları işıqfor işləməyəndə əsas tutulur (maddə 75).']
]],
['Nizamlanmayan yolayrıcılar',[
['Nə işıqfor, nə də nişan var. Qırmızı maşın sağdan gəlir. Kim yol verir?',['Mən (ağ maşın)','Qırmızı maşın','Kim yavaş gedirsə'],'Eyni əhəmiyyətli yollarda sağdan yaxınlaşana yol verilir (maddə 77).','n1'],
['Nə işıqfor, nə də nişan var. Yaşıl maşın soldan gəlir. Kim birinci keçir?',['Mən (ağ maşın)','Yaşıl maşın'],'Yaşıl maşın üçün sən sağdansan, ona görə o sənə yol verir (maddə 77).','n2'],
['Qabağında "Yol verin" nişanı var. Yaşıl maşın baş yolla gəlir və sola dönür. Kim birinci keçir?',['Yaşıl maşın','Mən (ağ maşın)','Mən, çünki o dönür'],'Baş yolla gələnə sonrakı istiqamətindən asılı olmayaraq yol verilir (maddə 77).','n3'],
['Baş yolla gedirsən, qırmızı maşın sağdan, ikinci dərəcəli yolla gəlir. Kim birinci keçir?',['Mən (ağ maşın)','Qırmızı maşın, çünki sağdandır'],'Baş yolda sağdan gələn qaydası işləmir, ikinci dərəcəli yoldakı yol verir (maddə 77).','n4'],
['Eyni əhəmiyyətli yollarda sola dönürsən, göy maşın qarşıdan düz gəlir. Kim yol verir?',['Mən (ağ maşın)','Göy maşın'],'Sola dönən sürücü qarşıdan düz və sağa gedənə yol verir (maddə 77).','n5'],
['Üç maşın eyni əhəmiyyətli yolayrıcına birlikdə çatır, hamısı düz gedir. Hansı ardıcıllıqla keçirlər?',['Qırmızı, ağ, yaşıl','Ağ, qırmızı, yaşıl','Yaşıl, ağ, qırmızı','Qırmızı, yaşıl, ağ'],'Qırmızının sağında heç kim yoxdur. Ağ ona, yaşıl isə ağa yol verir (maddə 77).','n6'],
['Eyni əhəmiyyətli yollardır. Sən sola dönürsən, qalanlar düz gedir. Sonuncu kim keçir?',['Mən (ağ maşın)','Göy maşın','Qırmızı maşın'],'Sən həm sağdan gələnə, həm də qarşıdan düz gedənə yol verirsən (maddə 77).','n7'],
['Qabağında STOP nişanı var, qırmızı maşın baş yolla gəlir. Nə edirsən?',['Dayanıram və onu buraxıram','Dayanıram, sonra onun qabağından keçirəm','Dayanmadan keçirəm, o hələ uzaqdadır'],'STOP-da tam dayanılır və baş yolla gələnə yol verilir (4 saylı əlavə, maddə 77).','n8'],
['Baş yolla gedib sola dönürsən, göy maşın da baş yolla qarşıdan düz gəlir. Kim yol verir?',['Mən (ağ maşın)','Göy maşın','Heç kim, ikimiz də baş yoldayıq'],'Eyni yolda sola dönən qarşıdan düz və sağa gedənə yol verir (maddə 77).','n9'],
['Dairəvi yolayrıcıya girirsən, üstünlük nişanı yoxdur. Kimə yol verirsən?',['Dairədə hərəkət edənlərə','Heç kimə, dairədəkilər mənə yol verir','Yalnız yük maşınlarına'],'Nişanlarla başqa qayda yoxdursa, dairəyə girən dairədəkilərə yol verir (maddə 42).','dair'],
['Gecə qar yağıb, yolun örtüyünü görmürsən, üstünlük nişanı da yoxdur. Özünü hansı yolda sayırsan?',['İkinci dərəcəli yolda','Baş yolda','Eyni əhəmiyyətli yolda'],'Belə halda sürücü ikinci dərəcəli yolda olduğunu qəbul edir və yol verir (maddə 77).'],
['Yolayrıcında baş yol sola dönür. Sən də, başqa maşın da baş yoldasınız. Öz aranızda hansı qayda işləyir?',['Sağdan gələnə yol vermək','Düz gedənə yol vermək','Kim tez çatsa, o keçir'],'Baş yol istiqamətini dəyişirsə, baş yoldakılar öz aralarında eyni əhəmiyyətli yolların qaydası ilə keçir (maddə 77).'],
['İşıqfor söndürülüb, qabağında "Yol verin" nişanı var. Necə keçirsən?',['Nişana görə yol verirəm','Hamı mənə yol verir','Sağdan gələnə yol verirəm, nişana baxmıram'],'İşləməyən işıqforda yolayrıcı nizamlanmayandır və üstünlük nişanları əsas tutulur (maddə 75).','yol'],
['Torpaq yoldan asfalt yola çıxırsan, nişan yoxdur. Hansı yol baş yoldur?',['Asfalt yol','Torpaq yol','Heç biri, yollar eynidir'],'Bərk örtüklü yol torpaq yola nisbətən baş yoldur (maddə 1).']
]],
['Sürət və ara məsafəsi',[
['Yaşayış məntəqəsində minik maşınının ümumi sürət həddi nə qədərdir?',['60 km/saat','50 km/saat','70 km/saat','80 km/saat'],'Yaşayış məntəqəsində 60 km/saat. Ayrı-ayrı hissələrdə nişanla 90 km/saata qədər icazə verilə bilər (maddə 50).'],
['Bu nişanın arxasında ən çoxu hansı sürətlə getmək olar?',['20 km/saat','5 km/saat','40 km/saat','60 km/saat'],'5.51 "Yaşayış zonası": ən çoxu 20 km/saat, piyadalara üstünlük verilir (maddə 45 və 50).','yasayis'],
['Həyətdə ən çoxu hansı sürətlə hərəkət etmək olar?',['20 km/saat','30 km/saat','40 km/saat','60 km/saat'],'Həyət ərazilərində də yaşayış zonasının qaydası işləyir: 20 km/saat (maddə 45 və 50).'],
['Yaşayış məntəqəsindən kənarda, avtomagistral olmayan yolda minik maşınının həddi nədir?',['90 km/saat','70 km/saat','110 km/saat','130 km/saat'],'Məntəqədən kənarda: adi yolda 90, avtomagistralda 110, ödənişli avtomagistralda 130 km/saat (maddə 50).'],
['Ödənişsiz avtomagistralda minik maşınının həddi nədir?',['110 km/saat','90 km/saat','130 km/saat','150 km/saat'],'Avtomagistralda 110, ödənişli avtomagistralda 130 km/saat (maddə 50).'],
['Ödənişli avtomagistralda minik maşını ən çoxu hansı sürətlə gedə bilər?',['130 km/saat','110 km/saat','150 km/saat','Hədd yoxdur'],'Ödənişli avtomagistralda hədd 130 km/saatdır (maddə 50).'],
['Minik maşının yedəyində qoşqu var, məntəqədən kənarda adi yolla gedirsən. Hədd nədir?',['70 km/saat','90 km/saat','50 km/saat','110 km/saat'],'Qoşqulu minik maşını: adi yolda 70, avtomagistralda 90 km/saat (maddə 50).'],
['Nasaz maşını yedəyə alıb aparırsan. Ən çoxu hansı sürətlə gedə bilərsən?',['50 km/saat','60 km/saat','70 km/saat','90 km/saat'],'Mexaniki nəqliyyat vasitəsini yedəkləyəndə 50 km/saatdan çox olmaz (maddə 50 və 55).'],
['Motosiklet yaşayış məntəqəsindən kənarda ən çoxu hansı sürətlə gedə bilər?',['90 km/saat','70 km/saat','110 km/saat','130 km/saat'],'Motosikletlər məntəqədən kənarda bütün yollarda 90 km/saatdan çox getmir (maddə 50).'],
['Qabaqdakı maşınla ara məsafəsini necə seçirsən?',['O, qəflətən dayansa, toqquşmayacağım qədər','Həmişə 5 metr','Bir maşın uzunluğu qədər','Arxadakı maşın istəyən qədər'],'Məsafə sürətdən və şəraitdən asılıdır: qabaqdakı kəskin dayansa, toqquşmamalısan (maddə 50).'],
['Hansı halda kəskin əyləc vermək olar?',['Qəzanın qarşısını almaq üçün','Arxadakı çox yaxın gəlirsə, onu qorxutmaq üçün','Dönəcəyi keçmişəmsə','İstənilən vaxt'],'Sərt əyləc yalnız qəzanın qarşısını almaq üçün olar (maddə 50).'],
['Leysan yağır, yol 60-a icazə verir, amma görünüş pisdir. Hansı sürətlə gedirsən?',['Şəraitə uyğun, 60-dan az','Dəqiq 60 km/saat','60-dan çox, tez çatmaq üçün'],'Sürət həddi aşmamaqla yola, havaya və görünüşə görə seçilir (maddə 50).'],
['Bu nişan nə bildirir?',['Zonanın bütün yollarında 30 km/saatdan çox olmaz','Yalnız ilk yolayrıcına qədər 30 km/saat','30 dəqiqə durmaq olar','Ən az sürət 30 km/saatdır'],'5.46 nişanı zonadakı bütün yollarda, 5.47 nişanına qədər qüvvədədir (maddə 66).','zona30'],
['Lüzumsuz yerə çox yavaş gedib başqalarına mane olmaq olar?',['Olmaz','Olar, yavaş getmək həmişə düzdür','Olar, yalnız sağ zolaqda'],'Səbəbsiz həddən az sürətlə gedib maneə yaratmaq qadağandır (maddə 50).']
]],
['Ötmə, dönmə və zolaqlar',[
['Qabaqdakı maşını adətən hansı tərəfdən ötmək lazımdır?',['Soldan','Sağdan','İstənilən tərəfdən'],'Ötmə soldan edilir. Yalnız sola dönmə siqnalı verib dönməyə başlayan maşın sağdan ötülür (maddə 51).'],
['Qabaqdakı maşın sola dönmə siqnalı verib dönməyə başlayıb. Onu hansı tərəfdən ötürsən?',['Sağdan','Soldan','Ötmək olmaz'],'Sola dönməyə başlayan maşını sağdan ötmək lazımdır (maddə 51).'],
['Qabaqdakı maşını piyada keçidində ötmək olar? Keçiddə piyada var.',['Olmaz','Olar, soldan','Olar, səs siqnalı verməklə'],'Piyada olanda keçiddə ötmə qadağandır: piyada o biri maşının arxasında görünməyə bilər (maddə 51).','x3'],
['Dəmiryol keçidinə 80 metr qalıb. Ötməyə başlamaq olar?',['Olmaz','Olar','Olar, qatar görünmürsə'],'Dəmiryol keçidində və ona 100 metrdən az qalanda ötmə qadağandır (maddə 51).'],
['Tuneldə ötmək olar?',['Olmaz','Olar, uzaq işıqla','Olar, zolaq boşdursa'],'Tunellərdə ötmə qadağandır (maddə 51).'],
['Arxadakı maşın səni ötməyə başlayıb. Nə edə bilməzsən?',['Sürəti artırıb ona mane olmaq','Sürəti azaltmaq','Öz zolağımda qalmaq'],'Ötən maşına sürəti artırmaqla və ya başqa yolla mane olmaq qadağandır (maddə 51).'],
['Dönmə siqnalını yandırdın. Bu sənə üstünlük verir?',['Vermir, yenə yol verməliyəm','Verir, hamı gözləməlidir','Verir, yalnız sağa dönəndə'],'Siqnal üstünlük vermir və ehtiyat tədbirlərindən azad etmir (maddə 42).'],
['Dönmə siqnalını nə vaxt söndürürsən?',['Manevr qurtaran kimi','Manevrə başlayanda','Yolayrıcından 100 metr sonra'],'Siqnal manevrdən əvvəl verilir, qurtarandan sonra dərhal kəsilir (maddə 42).'],
['İki maşın yan-yana gedir, ikisi də eyni vaxtda bir-birinin zolağına keçmək istəyir. Kim yol verir?',['Solda gedən','Sağda gedən','Yavaş gedən'],'Eyni vaxtda yerdəyişmədə sürücü sağındakı maşına yol verir (maddə 42).'],
['Zolağı dəyişmək istəyirsən, yan zolaqda maşın düz gedir. Nə edirsən?',['Ona yol verirəm','Siqnal verib dərhal keçirəm','O mənə yol verməlidir'],'Yerini dəyişən sürücü öz zolağında düz gedənə yol verir (maddə 42).'],
['Yolun görünməsi bir istiqamətdə 100 metrdən azdır. Burada geri dönmək olar?',['Olmaz','Olar','Olar, qəza işığı ilə'],'Yolun 100 metrdən az göründüyü yerdə geri dönmək qadağandır (maddə 42).'],
['Aşağıdakı yerlərin hansında geri dönmək olar?',['Görünüşü yaxşı olan yolayrıcında','Körpüdə','Tuneldə','Piyada keçidində','Avtobus dayanacağında'],'Körpüdə, tuneldə, piyada və dəmiryol keçidində və dayanacaqda geri dönmək qadağandır (maddə 42).'],
['Yolayrıcında geriyə hərəkət etmək (geri vermək) olar?',['Olmaz','Olar, yavaş','Olar, köməkçi göstərirsə'],'Yolayrıcılarda geriyə hərəkət qadağandır (maddə 42).'],
['Yola çıxışda sürətləndirmə zolağı var. Necə çıxırsan?',['Zolaqla gedib, əsas yoldakılara yol verib keçirəm','Zolağın əvvəlində dayanıb gözləyirəm','Dərhal sol zolağa keçirəm'],'Sürətləndirmə zolağı ilə gedilir və əsas yoldakılara yol verməklə qonşu zolağa keçilir (maddə 42).'],
['Avtomagistralda çıxışı ötüb keçdin. Nə edirsən?',['Növbəti çıxışa qədər gedirəm','Yolun kənarı ilə geri verirəm','Ayırıcı zolağın kəsiyindən geri dönürəm'],'Avtomagistralda geri dönmək, geriyə hərəkət və texnoloji kəsiklərə girmək qadağandır (maddə 43).'],
['Yolun hər istiqamətində iki zolaq var. Ötmək üçün qarşı tərəfə keçmək olar?',['Olmaz','Olar, qarşı tərəf boşdursa','Olar, xətt qırıqdırsa'],'Hər istiqamətdə azı iki zolaq varsa, qarşı tərəfə keçmək qadağandır (maddə 49).']
]],
['Dayanma və durma',[
['Piyada keçidinə neçə metrdən yaxın dayanmaq olmaz?',['5 metr','2 metr','10 metr','15 metr'],'Keçiddə və ona 5 metrdən yaxın dayanmaq qadağandır: maşın piyadanı gizlədir (maddə 52).'],
['Yolayrıcında kəsişən yolun kənarına neçə metrdən yaxın dayanmaq olmaz?',['5 metr','3 metr','10 metr','15 metr'],'Kəsişən hərəkət hissəsinin kənarına 5 metrdən yaxın dayanmaq qadağandır (maddə 52).'],
['Avtobus dayanacağının nişanına neçə metrdən yaxın dayanmaq olmaz?',['15 metr','5 metr','10 metr','50 metr'],'5.12 və 5.13 nişanlarına 15 metrdən yaxın dayanmaq qadağandır (maddə 52).'],
['Dəmiryol keçidinə neçə metrdən yaxın durmaq olmaz?',['50 metr','15 metr','30 metr','100 metr'],'Dəmiryol keçidinə 50 metrdən yaxın durmaq qadağandır (maddə 52).'],
['Yanında bütöv xətt var. Xətlə dayanmış maşının arasında ən azı neçə metr qalmalıdır?',['3 metr','1 metr','2 metr','5 metr'],'Bütöv xətlə dayanmış maşın arasında 3 metrdən az qalırsa, dayanmaq qadağandır (maddə 52).'],
['Başqa maşının yanında, ikinci cərgədə dayanmaq olar?',['Olmaz','Olar, 5 dəqiqəlik','Olar, qəza işığı ilə','Olar, içində adam qalırsa'],'Yolun kənarında ikinci və sonrakı cərgədə dayanmaq və durmaq qadağandır (maddə 52).'],
['Darvazanın qabağında maşını qoyub getmək olar?',['Olmaz','Olar, gecə','Olar, telefon nömrəsi yazmaqla'],'Giriş və darvaza qarşısında durmaq qadağandır (maddə 52).'],
['Hansı halda maşın "dayanmış" sayılır, "durmuş" yox?',['Sərnişin düşən müddət saxlayanda','Sürücü mağazaya gedəndə','Maşın gecə qalanda'],'Adamların minib-düşməsi və yükün yığılıb-boşaldılması üçün lazım olan vaxt dayanmadır, qalan hallar durmadır (maddə 1).'],
['Tuneldə sərnişin düşürmək üçün dayanmaq olar?',['Olmaz','Olar, sağ kənarda','Olar, işıqlar yanırsa'],'Tunellərdə dayanmaq qadağandır (maddə 52).'],
['Maşının qapısını açırsan, yanından velosipedçi gəlir. Nə edirsən?',['Gözləyirəm, o keçəndən sonra açıram','Açıram, o yan keçər','Siqnal verib açıram'],'Qapı başqasına maneə yaradırsa, açmaq qadağandır (maddə 52).'],
['Maşını duracağa qoyub gedəndə nə etmək lazımdır?',['Mühərriki söndürmək, əl əyləcini çəkmək, qapıları kilidləmək','Mühərriki işlək saxlamaq','Yalnız qəza işığını yandırmaq'],'Mühərrik söndürülür, duracaq tormozu qoşulur, təkərlər səkiyə çevrilir, qapılar kilidlənir (maddə 52).'],
['Ödənişli parklanma yerində neçə dəqiqəyə qədər pul tələb olunmur?',['15 dəqiqə','5 dəqiqə','30 dəqiqə','60 dəqiqə'],'15 dəqiqəyədək parklanma ödənişsizdir, amma müddəti SMS və ya proqramla başlatmaq lazımdır (maddə 53).','park'],
['Əlilliyi olan şəxslər üçün ayrılmış parklanma yerində kim dura bilər?',['"Əlilliyi olan şəxs" tanınma nişanı olan maşın','Hamı, yer boşdursa','Taksilər','Hamı, 10 dəqiqəlik'],'Bu yerlərdə yalnız həmin tanınma nişanı olan maşınlar dura bilər (maddə 53).'],
['Avtomagistralda harada dayanmaq olar?',['Yalnız nişanlanmış xüsusi meydançada','Sağ zolaqda','Ayırıcı zolağın yanında','Çıxışın qabağında'],'Avtomagistralda 5.15 və ya 6.11 nişanlı meydançalardan kənarda dayanmaq qadağandır (maddə 43 və 52).'],
['Velosiped yolunda minik maşınını saxlamaq olar?',['Olmaz','Olar, qısa müddətə','Olar, gecə'],'Velosiped yolunda başqa nəqliyyatın hərəkəti, dayanması və durması qadağandır (maddə 48 və 52).']
]],
['Piyada, dəmiryol, avtobus, xüsusi nəqliyyat',[
['İşıqforsuz piyada keçidinə yaxınlaşırsan, piyada keçidə girir. Nə edirsən?',['Dayanıb yol verirəm','Siqnal verib keçirəm','Sağdan yan keçirəm'],'Piyada keçidə girib və ya girməkdədirsə, dayanıb yol vermək lazımdır (maddə 54).','kecid'],
['Qonşu zolaqdakı maşın işıqforsuz piyada keçidinin qabağında dayanıb. Nə edirsən?',['Piyada olmadığına əmin olandan sonra keçirəm','Sürəti azaltmadan keçirəm','Ona siqnal verirəm'],'Dayanmış maşının qarşısında piyada olmadığını yəqin etməmiş keçmək olmaz (maddə 54).'],
['Piyada keçidindən sonra tıxacdır, keçidin üstündə qalacaqsan. Nə edirsən?',['Keçidə girmirəm','Keçidin üstündə gözləyirəm','Piyada yoxdursa, girib gözləyirəm'],'Tıxac səni keçiddə dayanmağa məcbur edəcəksə, girmək qadağandır (maddə 54).'],
['Keçiddən kənarda görmə qabiliyyəti olmayan piyada ağ əsasını qaldırıb. Nə edirsən?',['Dərhal dayanıram','Siqnal verib keçirəm','Yavaşlayıb yanından keçirəm'],'Qaldırılmış ağ əsa siqnaldır: maşın dərhal dayanmalıdır (maddə 37 və 54).'],
['Arxadan sirenası və işıqları yanan təcili yardım gəlir. Nə edirsən?',['Sağa siqnal verib zolağı boşaldıram, lazım olsa, dayanıram','Sürəti artırıb qabağında gedirəm','Öz zolağımda eyni sürətlə gedirəm'],'Sağa dönmə işığı yandırılır, zolaq boşaldılır, zərurət olanda dayanılır (maddə 37 və 48).'],
['Polis maşını sirena və işıqla maşın dəstəsini müşayiət edir. Dəstəyə qoşulub arxasınca getmək olar?',['Olmaz','Olar','Olar, qəza işığı ilə'],'Xüsusi siqnallı maşının müşayiət etdiyi dəstəyə qoşulmaq qadağandır (maddə 37 və 48).'],
['Şəhərdə avtobus dayanacaqdan çıxmağa başlayır. Nə edirsən?',['Yol verirəm','Sürəti artırıb keçirəm','Siqnal verib onu saxlayıram'],'Yaşayış məntəqəsində dayanacaqdan hərəkətə başlayan avtobusa yol verilir (maddə 48).'],
['"Uşaqlar" tanınma nişanı olan avtobus dayanıb. Yanından necə keçirsən?',['Sürəti azaldıram, uşaqlara yol verirəm','Eyni sürətlə keçirəm','Siqnal verə-verə tez keçirəm'],'Sürət azaldılır, lazım gəlsə, dayanılır və uşaqlara yol verilir (maddə 54).'],
['Şlaqbaum enməyə başlayıb, amma altından keçmək hələ olar. Nə edirsən?',['Dayanıram','Tez keçirəm','Qatar görünmürsə, keçirəm'],'Şlaqbaum bağlıdırsa və ya bağlanmağa başlayıbsa, keçidə girmək qadağandır (maddə 44).'],
['Şlaqbaumu, stop-xətti və işıqforu olmayan keçiddə qatar gəlir. Birinci relsə ən azı neçə metr qalmış dayanırsan?',['10 metr','3 metr','5 metr','20 metr'],'Şlaqbaum yoxdursa, birinci relsə azı 10 metr, varsa, şlaqbauma azı 5 metr (maddə 44).'],
['Dəmiryol keçidində maşın söndü və tərpənmir. Birinci nə edirsən?',['Adamları maşından düşürürəm','Kapotu açıb təmir edirəm','Maşında oturub kömək gözləyirəm'],'Əvvəl adamlar dərhal düşürülür, sonra keçidi boşaltmaq və qatarı xəbərdar etmək üçün tədbir görülür (maddə 44).'],
['Dəmiryol keçidinin o tayında tıxac var. Keçidə girmək olar?',['Olmaz','Olar, qatar görünmürsə','Olar, şlaqbaum açıqdırsa'],'Tıxac səni relslərin üstündə saxlayacaqsa, girmək qadağandır (maddə 44).'],
['Yaşayış zonasında yolun ortası ilə uşaq gedir. Kimin üstünlüyü var?',['Piyadanın','Maşının','Kim siqnal versə, onun'],'Yaşayış zonasında piyadalar yolun hərəkət hissəsi ilə də gedə bilər və üstünlük onlardadır (maddə 45).','yasayis'],
['Həyətdən küçəyə çıxırsan. Kimə yol verirsən?',['Küçədə gedən maşınlara və piyadalara','Yalnız piyadalara','Yalnız sağdan gələnlərə','Heç kimə'],'Bitişik ərazidən yola çıxan yoldakı nəqliyyata və piyadalara yol verir (maddə 42).'],
['Piyada yolu harada keçməlidir, keçid də yolayrıcı da görünmürsə?',['Yaxşı görünən yerdə, yola düzbucaq altında','Dayanmış maşınların arasından','Yol boyu çəpinə'],'Görünən yerdə, ayırıcı zolaq və sədd olmayan hissədə, düzbucaq altında (maddə 40).']
]],
['Sürücü, maşın, işıqlar, qəza',[
['Maşın sürərkən telefonu əldə tutub istifadə etmək olar?',['Olmaz','Olar, 40 km/saata qədər','Olar, qısa zəngdə'],'Hərəkət zamanı telefonu əldə saxlamaqla istifadə etmək qadağandır (maddə 37).'],
['Kəməri kim bağlamalıdır?',['Sürücü və sərnişinlər','Yalnız sürücü','Yalnız qabaqda oturanlar','Yalnız şəhərdən kənarda gedənlər'],'Sürücü kəməri bağlayır və sərnişinlərin də bağlamasını təmin edir (maddə 37).'],
['Sürücü içki içib. Maşını kimə verə bilər?',['Müvafiq vəsiqəsi olan ayıq adama','Vəsiqəsi olmayan ayıq dostuna','Heç kimə verməyib özü yavaş sürə bilər'],'Sərxoş idarə etmək də, maşını müvafiq kateqoriyası olmayana vermək də qadağandır (maddə 37).'],
['Yorğunsan və yuxun gəlir. Nə edirsən?',['Yola çıxmıram, dincəlirəm','Pəncərəni açıb sürürəm','Yavaş sürürəm'],'Xəstə və ya yorğun halda idarə etmək qadağandır (maddə 37).'],
['Qəza olub, xəsarət alan var. Sürücü birinci nə etməlidir?',['Maşını tərpətməyib qəza nişanı qoymaq, yaralıya kömək edib təcili yardım çağırmaq','Maşını kənara çəkib getmək','Yalnız sığorta şirkətinə zəng etmək'],'Maşın yerindən tərpədilmir, qəza işığı və nişanı qoyulur, yaralıya yardım edilir, təcili yardım və polis çağırılır (maddə 37).'],
['Qəza dayanma nişanı maşından ən azı neçə metr aralı qoyulur?',['30 metr','5 metr','15 metr','100 metr'],'Ən azı 30 metr. Sıx hərəkətli yaşayış məntəqəsində daha yaxın ola bilər (maddə 55).'],
['Qarşıdan maşın gəlir. Uzaq işığı ona ən azı neçə metr qalmış yaxına keçirirsən?',['150 metr','30 metr','50 metr','100 metr'],'Qarşıdan gələnə azı 150 metr qalmış yaxın işığa keçilir (maddə 73).'],
['Gecə qarşıdakı maşının işığı gözünü qamaşdırdı. Nə edirsən?',['Qəza işığını yandırıb, zolağı dəyişmədən dayanıram','Uzaq işıqla cavab verirəm','Yolun kənarına tez dönürəm'],'Qəza siqnalı yandırılır, zolaq dəyişdirilmədən sürət azaldılır və dayanılır (maddə 73).'],
['Gündüz tunelə girirsən. Hansı işıq yanmalıdır?',['Yaxın və ya uzaq işıq','Yalnız qabarit işıqları','Heç bir işıq, gündüzdür','Yalnız qəza işığı'],'Tunellərdə faraların yaxın və ya uzaq işığı yandırılır (maddə 73).'],
['Yaşayış məntəqəsində səs siqnalı nə vaxt vermək olar?',['Qəzanın qarşısını almaq üçün','Tıxacda qabaqdakını tələsdirmək üçün','Tanışa salam vermək üçün','Ötməyi bildirmək üçün'],'Məntəqədə yalnız qəzanın qarşısını almaq üçün. Ötməni səslə yalnız məntəqədən kənarda bildirmək olar (maddə 73).'],
['Sərt birləşdirici ilə yedəkləmədə maşınlar arasında ən çoxu neçə metr olar?',['4 metr','2 metr','6 metr','10 metr'],'Sərt birləşdirici ilə ən çoxu 4 metr, elastik kəndirlə 4-6 metr (maddə 55).'],
['Buzlu yolda nasaz maşını yedəyə alıb aparmaq olar?',['Olmaz','Olar, 20 km/saatla','Olar, sərt birləşdirici ilə'],'Buzlu yolda yedəyə alma qadağandır (maddə 55).'],
['Minik maşınının şinində naxışın ən az hündürlüyü nə qədər olmalıdır?',['1,6 mm','0,8 mm','1 mm','3 mm'],'Minik maşınında naxış 1,6 mm-dən az olanda istismar qadağandır (1 saylı əlavə).'],
['Minik maşınında hansı əşyalar hökmən olmalıdır?',['İlk yardım qutusu, odsöndürən, qəza dayanma nişanı','Yalnız ilk yardım qutusu','Ehtiyat akkumulyator və alətlər','Kəndir və kürək'],'Bu üç əşya olmayan maşının istismarı qadağandır (1 saylı əlavə).'],
['5 yaşlı uşağı uşaq oturacağı olmadan qabaq oturacaqda aparmaq olar?',['Olmaz','Olar, kəmər bağlamaqla','Olar, böyüyün qucağında','Olar, şəhər daxilində'],'12 yaşadək uşağı qabaqda yalnız xüsusi uşaq qurğusu ilə aparmaq olar (maddə 56).'],
['B kateqoriyalı maşını neçə yaşdan sürmək olar?',['18 yaşdan','16 yaşdan','17 yaşdan','21 yaşdan'],'A, B və C kateqoriyaları üçün yaş 18-dir (maddə 33).'],
['Arxasında bu nişan olan maşın nə deməkdir?',['Şagird sürücülük öyrənir','Maşın təmirə gedir','Məktəb avtobusudur'],'"Təlim nəqliyyat vasitəsi" tanınma nişanı (maddə 72 və 78).','telim']
]]];
const Q=[];T.forEach(([n,L],t)=>L.forEach(q=>Q.push({i:Q.length,t,q:q[0],a:q[1],x:q[2],s:q[3]?S[q[3]]:'',k:q[3]||''})));
return{Q,T:T.map(t=>t[0]),S}})();
