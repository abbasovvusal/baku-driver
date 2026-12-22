'use strict';
/* Sürücülük məktəbi: nəzəri imtahanın sualları.
   Qaydalar "Yol hərəkəti haqqında" Qanuna və Yol hərəkəti qaydalarına əsaslanır, mətnlər bu oyun üçün yazılıb (rəsmi biletlərin surəti deyil).
   Format: [sual, [düzgün cavab, səhv, səhv], izah, şəkil] */
window.MEKS=(()=>{
const W=(s,b='0 0 120 100')=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`,R='#d8262b',B='#1557b0';
/* nişanlar */
const tri=s=>W(`<path d="M60 8 112 94H8Z" fill="#fff" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>${s}`),
 red=s=>W(`<circle cx="60" cy="50" r="42" fill="#fff" stroke="${R}" stroke-width="9"/>${s}`),
 tx=(t,x,y,z,c='#111')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" font-family="Arial,sans-serif">${t}</text>`,
 car=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="-14" y="-7" width="28" height="14" rx="4" fill="${c}"/><rect x="2" y="-5" width="6" height="10" rx="1" fill="#0008"/><rect x="-10" y="-5" width="4" height="10" rx="1" fill="#0008"/></g>`,
 man=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke="#111" stroke-width="4" stroke-linecap="round" fill="none"><circle cx="0" cy="-17" r="4" fill="#111" stroke="none"/><path d="M0-11V3M0 3-7 15M0 3 7 15M0-8-8 0M0-8 8-1"/></g>`;
const S={
 yol:W(`<path d="M8 8H112L60 96Z" fill="#fff" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>`),
 stop:W(`<path d="M42 6h36l26 26v36L78 94H42L16 68V32Z" fill="${R}" stroke="#fff" stroke-width="4"/>${tx('STOP',60,61,29,'#fff')}`),
 bas:W(`<rect x="25" y="15" width="70" height="70" rx="5" transform="rotate(45 60 50)" fill="#fff" stroke="#222" stroke-width="2"/><rect x="36" y="26" width="48" height="48" rx="3" transform="rotate(45 60 50)" fill="#ffc526"/>`),
 giris:W(`<circle cx="60" cy="50" r="45" fill="${R}"/><rect x="28" y="41" width="64" height="18" fill="#fff"/>`),
 s40:red(tx('40',60,65,42)),
 otme:red(`<g>${car(0,0,'none')}</g><rect x="33" y="36" width="20" height="30" rx="5" fill="${R}"/><rect x="66" y="36" width="20" height="30" rx="5" fill="#111"/>`),
 kecid:W(`<rect x="12" y="5" width="96" height="90" rx="8" fill="${B}"/><path d="M60 14 98 84H22Z" fill="#fff"/>${man(60,58,1)}`),
 usaq:tri(man(48,64,.95)+man(72,68,.8)),
 dolama:tri(`<path d="M52 86c0-14 18-14 18-28S54 48 54 34" stroke="#111" stroke-width="8" fill="none"/>`),
 park:W(`<rect x="15" y="5" width="90" height="90" rx="8" fill="${B}"/>${tx('P',60,76,70,'#fff')}`),
 telim:tri(tx('təlim',60,84,25)),
 dur:W(`<circle cx="60" cy="50" r="42" fill="${B}" stroke="${R}" stroke-width="9"/><path d="M31 21 89 79M89 21 31 79" stroke="${R}" stroke-width="9"/>`),
 sag:W(`<circle cx="60" cy="50" r="45" fill="${B}"/><path d="M28 50H74M60 30 82 50 60 70" stroke="#fff" stroke-width="11" fill="none"/>`)
};
/* yolayrıcı sxemi: sən ağ maşınsan (aşağıdan gəlirsən) */
const X=(s,tl)=>W(`<rect width="200" height="150" fill="#5d7a3d"/><path d="M0 48H200V102H0Z M73 0H127V150H73Z" fill="#54525a"/><path d="M0 75H66M134 75H200M100 0V42M100 108V150" stroke="#eee" stroke-width="2" stroke-dasharray="8 6"/>${tl?`<rect x="133" y="106" width="13" height="32" rx="3" fill="#111"/><circle cx="139.500" cy="112" r="4" fill="#3a0d0d"/><circle cx="139.500" cy="122" r="4" fill="#3a300d"/><circle cx="139.500" cy="132" r="4" fill="#2be07a"/>`:''}${s}`,'0 0 200 150'),
 vc=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-8" y="-15" width="16" height="30" rx="4" fill="${c}"/><rect x="-6" y="-8" width="12" height="7" rx="1" fill="#0009"/></g>`,
 ar=(d,c)=>`<path d="${d}" stroke="${c}" stroke-width="4" fill="none" marker-end="url(#mkA)"/>`,DF='<defs><marker id="mkA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#ffd23a"/></marker></defs>';
S.solaD=X(DF+vc(113,124,0,'#fff')+vc(87,22,180,'#2f7de0')+ar('M113 104V88Q113 62 60 62','#ffd23a')+ar('M87 42V120','#ffd23a'),1);
S.sagdan=X(DF+vc(113,124,0,'#fff')+vc(176,62,-90,'#2f7de0')+ar('M113 104V20','#ffd23a')+ar('M156 62H30','#ffd23a'));
S.sagaP=X(DF+vc(113,124,0,'#fff')+ar('M113 104V94Q115 88 150 88','#ffd23a')+`<path d="M140 52V98" stroke="#fff" stroke-width="14" stroke-dasharray="5 4"/>`+man(140,70,.75),1);
const Q=[
['Yaşayış məntəqəsində minik avtomobilinin ümumi sürət həddi nə qədərdir?',['60 km/saat','50 km/saat','80 km/saat'],'Yaşayış məntəqələrində sürət həddi 60 km/saatdır. Yalnız nişanla ayrıca icazə verilən hissələrdə çox ola bilər.'],
['Yaşayış zonasında (məhəllə içində) ən çoxu hansı sürətlə hərəkət etmək olar?',['20 km/saat','40 km/saat','60 km/saat'],'Yaşayış zonasında 20 km/saatdan artıq sürət qadağandır.'],
['Yaşayış məntəqəsindən kənarda, avtomagistral olmayan yolda minik avtomobili üçün hədd nədir?',['90 km/saat','110 km/saat','70 km/saat'],'Minik avtomobilləri üçün: avtomagistralda 110, digər şəhərdənkənar yollarda 90 km/saat.'],
['Avtomagistralda minik avtomobilinə hansı ən yüksək sürət icazəlidir?',['110 km/saat','90 km/saat','130 km/saat'],'Avtomagistralda minik avtomobilləri üçün hədd 110 km/saatdır.'],
['Nasaz maşını yedəyə alıb aparırsan. Ən çoxu hansı sürətlə gedə bilərsən?',['50 km/saat','60 km/saat','90 km/saat'],'Mexaniki nəqliyyat vasitəsini yedəkləyərkən sürət 50 km/saatdan çox olmamalıdır.'],
['Piyada keçidinə neçə metr qalmış dayanmaq qadağandır?',['5 metrdən az','2 metrdən az','15 metrdən az'],'Piyada keçidlərində və onlara 5 metrdən az qalmış dayanmaq olmaz: maşın piyadanı gizlədir.'],
['Kəsişən yolun kənarına neçə metrdən yaxın dayanmaq qadağandır?',['5 metrdən','3 metrdən','10 metrdən'],'Yolayrıcında kəsişən yolun kənarına 5 metrdən yaxın dayanmaq qadağandır.'],
['Avtobus dayanacağının nişanından hansı məsafədə dayanmaq hərəkətə mane olursa qadağandır?',['15 metrdən yaxın','5 metrdən yaxın','30 metrdən yaxın'],'Dayanacaq göstəricisinə 15 metrdən yaxın məsafədə, hərəkətə mane olursa, dayanmaq olmaz.'],
['Dəmiryol keçidinə neçə metrdən yaxın durmaq (parklanmaq) qadağandır?',['50 metrdən','15 metrdən','100 metrdən'],'Dəmiryol keçidinə 50 metrdən yaxın məsafədə durmaq qadağandır.'],
['Qəza dayanma nişanını maşından ən azı neçə metr aralı qoymaq lazımdır?',['30 metr','5 metr','10 metr'],'Ən azı 30 metr. Sıx hərəkətli yaşayış məntəqəsində bu məsafə az ola bilər.'],
['Yolun görünməsi heç olmasa bir istiqamətdə 100 metrdən azdırsa, orada geri dönmək olar?',['Olmaz','Olar','Olar, işıqları yandırmaqla'],'Görünmə 100 metrdən azdırsa, geri dönmək və geriyə hərəkət etmək qadağandır.'],
['Sərt birləşdirici ilə yedəkləmədə maşınlar arasında ən çox məsafə nə qədərdir?',['4 metr','6 metr','10 metr'],'Sərt birləşdirici ilə ən çoxu 4 metr, elastik (kəndir) birləşdirici ilə 4-6 metr.'],
['Elastik kəndirlə yedəkləmədə maşınlar arasında məsafə nə qədər olmalıdır?',['4-6 metr','1-2 metr','8-10 metr'],'Elastik birləşdirici ilə 4-6 metr, sərt birləşdirici ilə ən çoxu 4 metr.'],
['Qabaqdakı maşını adətən hansı tərəfdən ötmək lazımdır?',['Sol tərəfdən','Sağ tərəfdən','İstənilən tərəfdən'],'Ötmə sol tərəfdən edilir. Yalnız sola dönmə siqnalı verib manevrə başlayan maşın sağdan ötülür.'],
['Qabaqdakı maşın sola dönmə siqnalı verib dönməyə başlayıb. Onu hansı tərəfdən ötmək olar?',['Yalnız sağ tərəfdən','Yalnız sol tərəfdən','Ötmək olmaz'],'Sola dönməyə başlayan maşın sağ tərəfdən ötülür.'],
['Tuneldə ötmək olar?',['Olmaz','Olar, uzaq işıqla','Olar, siqnal verməklə'],'Tunellərdə ötmə qadağandır.'],
['Keçiddə piyada var. Qabaqdakı maşını ötə bilərsənmi?',['Yox, qadağandır','Bəli, sol tərəfdən','Bəli, səs siqnalı verməklə'],'Piyada olan piyada keçidində ötmə qadağandır: o biri maşının arxasında piyada görünmür.'],
['Dəmiryol keçidinə 80 metr qalıb. Ötməyə başlamaq olar?',['Olmaz','Olar','Olar, qatar görünmürsə'],'Dəmiryol keçidində və ona 100 metr qalmış ötmə qadağandır.'],
['İşıqforda yaşıl yanıb-sönür. Bu nə deməkdir?',['Keçmək olar, amma işıq tezliklə dəyişəcək','Keçmək qadağandır','İşıqfor xarabdır'],'Yanıb-sönən yaşıl hərəkətə icazə verir və vaxtının bitdiyini bildirir.'],
['İşıqforda qırmızı və sarı birlikdə yanır. Nə etməlisən?',['Dayanıb yaşılı gözləmək','Dərhal hərəkətə başlamaq','Sürəti artırıb keçmək'],'Qırmızı ilə sarı birlikdə: hərəkət hələ qadağandır, tezliklə yaşıl yanacaq.'],
['İşıqfor yalnız sarı ilə yanıb-sönür. Yolayrıcı necə sayılır?',['Nizamlanmayan','Nizamlanan','Bağlı'],'Yanıb-sönən sarıda yolayrıcı nizamlanmayandır: nişanlara və sağdan gələnə baxılır.'],
['Nizamlayıcının işarəsi işıqfora ziddir. Kimə tabe olursan?',['Nizamlayıcıya','İşıqfora','Yol nişanına'],'Nizamlayıcının siqnalı işıqfordan və nişanlardan üstündür.'],
['Müvəqqəti yol nişanı ilə yoldakı xətlər bir-birinə ziddir. Nəyə əsaslanırsan?',['Nişana','Xətlərə','Qabaqdakı maşına'],'Müvəqqəti nişanla nişanlanma xətləri zidd olanda nişana əməl edilir.'],
['Yaşıl işıqda sola dönürsən, qarşıdan maşın düz gəlir. Kim birinci keçir?',['Qarşıdan gələn maşın','Sən','Kim tez çatsa'],'Yaşılda sola dönən sürücü qarşıdan düz və sağa gedənlərə yol verir.','solaD'],
['Yolayrıcında nə işıqfor, nə də nişan var. Göy maşın sağdan gəlir. Kim yol verir?',['Mən (ağ maşın)','Göy maşın','Heç kim'],'Nizamlanmayan yolayrıcında nişan yoxdursa, üstünlük sağdan gələnindir.','sagdan'],
['Yaşıl işıqda sağa dönürsən, piyada həmin yolu keçir. Nə etməlisən?',['Piyadaya yol vermək','Siqnal verib keçmək','Piyadanın qabağından tez keçmək'],'Dönən sürücü girdiyi yolu keçən piyadaya yol verməyə borcludur.','sagaP'],
['Yaşıl yanır, amma yolayrıcından sonra tıxacdır və ortada qalacaqsan. Nə edirsən?',['Yolayrıcına girmirəm, gözləyirəm','Girib ortada gözləyirəm','Siqnal verib girirəm'],'Tıxac səni yolayrıcında dayanmağa məcbur edəcəksə, yaşılda da girmək qadağandır.'],
['Dönmə siqnalını yandırdın. Bu sənə üstünlük verirmi?',['Yox, yol verməyə yenə borcluyam','Bəli, hamı mənə yol verir','Bəli, yalnız sağa dönəndə'],'Dönmə siqnalı yalnız niyyəti bildirir, üstünlük vermir və ehtiyatdan azad etmir.'],
['Dönmə siqnalını nə vaxt söndürmək lazımdır?',['Manevr bitən kimi','Yolayrıcından 100 metr sonra','Manevrə başlayanda'],'Siqnal manevrdən əvvəl verilir, manevr bitən kimi söndürülür.'],
['Şəhərdə avtobus dayanacaqdan çıxmaq üçün siqnal verib. Nə edirsən?',['Yol verirəm','Sürəti artırıb keçirəm','Uzun səs siqnalı verirəm'],'Yaşayış məntəqəsində dayanacaqdan hərəkətə başlayan avtobusa yol verilir.'],
['Arxadan sirenası və işıqları yanan təcili yardım gəlir. Nə edirsən?',['Zolağı boşaldıram, lazım olsa kənarda dayanıram','Sürəti artırıb qabağında gedirəm','Zolağımda qalıram'],'Xüsusi siqnallı maşına yol verilir: zolağı boşalt və ya kənara çəkilib dayan.'],
['Qarşıdan maşın gəlir. Uzaq işığı ən azı neçə metr qalmış yaxına keçirirsən?',['150 metr','50 metr','20 metr'],'Qarşıdan gələnə ən azı 150 metr qalmış uzaq işıq yaxına keçirilir.'],
['Gecə qarşıdakı maşının işığı gözünü qamaşdırdı. Nə edirsən?',['Qəza işığını yandırıb sürəti azaldır və dayanıram','Uzaq işıqla cavab verirəm','Sola keçirəm'],'Gözü qamaşan sürücü qəza işığını yandırır, zolağını dəyişmədən sürəti azaldıb dayanır.'],
['Aşağıdakı yerlərdən hansında geriyə hərəkət qadağandır?',['Piyada keçidində','Həyətdə','Dayanacaq meydançasında'],'Geriyə hərəkət piyada keçidində, tuneldə, körpüdə, dəmiryol keçidində və dayanacaq məntəqəsində qadağandır.'],
['Körpünün üstündə geri dönmək olar?',['Olmaz','Olar, yol boşdursa','Olar, siqnal verməklə'],'Körpü, estakada, tunel, piyada və dəmiryol keçidində geri dönmək qadağandır.'],
['Sürücü maşını sürərkən telefonu əlində tutub danışa bilərmi?',['Yox','Bəli, 40 km/saata qədər','Bəli, qısa danışıqda'],'Hərəkət zamanı telefondan istifadə qadağandır.'],
['Yorğunsan və yuxun gəlir. Maşın sürmək olar?',['Olmaz','Olar, yavaş','Olar, pəncərə açıqdırsa'],'Sərxoş, xəstə və ya yorğun halda idarə etmək qadağandır.'],
['Qəzada adam xəsarət alıb. Sürücü nə etməlidir?',['Dayanıb ilk yardım göstərmək, təcili yardım və polis çağırmaq','Maşını kənara çəkib getmək','Yalnız sığortaya zəng etmək'],'Maşın yerindən tərpədilmir, qəza nişanı qoyulur, yaralıya yardım edilir, təcili yardım və polis çağırılır.'],
['Şlaqbaumu olmayan dəmiryol keçidində qatar gəlir. Harada dayanırsan?',['Birinci relsə ən azı 10 metr qalmış','Relsin düz yanında','Birinci relsə 3 metr qalmış'],'Şlaqbaum yoxdursa birinci relsə ən azı 10 metr, varsa şlaqbauma ən azı 5 metr qalmış dayanılır.'],
['Şlaqbaum bağlanmağa başlayıb, amma keçid hələ açıqdır. Keçmək olar?',['Olmaz','Olar, tez','Olar, qatar görünmürsə'],'Şlaqbaum bağlıdırsa və ya bağlanırsa, keçidə girmək qadağandır.'],
['Hərəkətə başlamazdan əvvəl təhlükəsizlik kəmərini kim bağlamalıdır?',['Sürücü və sərnişinlər','Yalnız sürücü','Yalnız qabaqdakı sərnişin'],'Kəmər olan maşında sürücü də, sərnişinlər də kəməri bağlayır.'],
['Bu nişan nə tələb edir?',['Əsas yolla gələnlərə yol ver','Dayanmadan keç','Girmə'],'"Yol ver" nişanı: kəsişən yolla gedənlərə üstünlük ver.','yol'],
['Bu nişanın qabağında yol boşdur. Nə edirsən?',['Yenə də tam dayanıram, sonra keçirəm','Yavaşlayıb dayanmadan keçirəm','Siqnal verib keçirəm'],'STOP nişanında yol boş olsa da tam dayanmaq məcburidir.','stop'],
['Bu nişan nə bildirir?',['Əsas yoldayam, nizamlanmayan yolayrıcında üstünlük mənimdir','Yol təmir olunur','Əsas yol bitir'],'"Əsas yol" nişanı nizamlanmayan yolayrıcılarında üstünlük verir.','bas'],
['Bu nişan nə deməkdir?',['Giriş qadağandır','Dayanmaq qadağandır','Yol bağlıdır, piyadaya da'],'3.1 "Giriş qadağandır": bu tərəfdən girmək olmaz.','giris'],
['Bu nişandan sonra hansı sürətlə getmək olar?',['40 km/saatdan çox olmayan','Ən azı 40 km/saat','Dəqiq 40 km/saat'],'Qırmızı dairədəki rəqəm ən yüksək icazəli sürətdir.','s40'],
['Bu nişan nəyi qadağan edir?',['Ötməyi','Dayanmağı','Sağa dönməyi'],'"Ötmək qadağandır" nişanı.','otme'],
['Bu nişanı görəndə nəyə hazır olursan?',['Piyadaya yol verməyə','Maşını burada saxlamağa','Sürəti artırmağa'],'"Piyada keçidi": keçiddəki piyadaya yol verilir.','kecid'],
['Bu nişan nə barədə xəbərdar edir?',['Yola uşaq çıxa bilər','Piyada zonası başlayır','Uşaq meydançası bağlıdır'],'"Uşaqlar": yaxınlıqda məktəb və ya bağça var, sürəti azalt.','usaq'],
['Bu nişan nə deməkdir?',['Dayanmaq qadağandır','Giriş qadağandır','Parklanma yeridir'],'Göy fonda iki çarpaz qırmızı xətt: dayanmaq qadağandır.','dur'],
['Bu nişan nə göstərir?',['Parklanma yeri','Polis postu','Piyada yolu'],'"P" parklanma yerini göstərir.','park'],
['Arxasında bu nişan olan maşın görürsən. Bu nədir?',['Sürücülük təlimi keçən maşın','Təmir maşını','Məktəb avtobusu'],'"Təlim" tanınma nişanı: şagird sürür, səbirli ol və məsafə saxla.','telim'],
['Bu nişan nə deməkdir?',['Yalnız sağa hərəkət etmək olar','Sağa dönmək qadağandır','Birtərəfli yolun sonu'],'Göy dairədəki ox məcburi hərəkət istiqamətini göstərir.','sag'],
['İmtahanı avtomat sürətlər qutulu maşında verdin. Hansı maşını sürə bilərsən?',['Yalnız avtomat','Yalnız mexanika','Hər ikisini'],'Mexanika ilə imtahan verən hər ikisini, avtomatla verən yalnız avtomatı sürə bilər.'],
['Maşında həmişə nə olmalıdır?',['Aptekçə','Naviqator','Ehtiyat akkumulyator'],'Sürücü maşında ilk tibbi yardım aptekçəsi saxlamalıdır.']
];
return{Q:Q.map((q,i)=>({i,q:q[0],a:q[1],x:q[2],s:q[3]?S[q[3]]:''})),S}})();
