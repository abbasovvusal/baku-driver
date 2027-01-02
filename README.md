# Bakı sürücüsü

Bakı və Abşeron yollarında brauzerdə oynanan 3D maşın oyunu. Xəritə 1:1 ölçüdədir (1 vahid = 1 metr). Kompüterdə və telefonda (landşaft) işləyir.

**Rejimlər:** sərbəst sürüş, küçə yarışı (beta), sürücülük məktəbi (beta), yeni sürücü (beta), karyera (beta).  
**İdarə:** oxlar və ya WASD, Boşluq əl əyləci, H siqnal, F maşından və ya motosikldən düş/min, G (piyada, metro girişində) metro, C kamera, M xəritə, Q/E/X yanlara və arxaya baxmaq, siçanı (telefonda barmağı) ekranda sürüşdürmək sağa-sola və yuxarı-aşağı baxmaq, T yola qayıt. Telefonda ekrandakı düymələr; fasilə menyusunda "İdarə" ilə ekran sükanına və ya telefonu əyməyə keçmək olur.  
**Yeni sürücü:** 1 2 3 4 = P R N D (qutu əyləc basılı olanda dəyişir), Z və V sol və sağ siqnal, B kəmər, L sürət həddini saxlamaq, K kruiz kontrol (+ və − sürətini dəyişir). Telefonda qaz və əyləcin gücü barmağın düymədəki hündürlüyündən asılıdır. Geympadda ▲ ▼ qutu, ◄ ► siqnal, L3 kəmər. Pozuntu olanda ekranda İnzibati Xətalar Məcəlləsinin maddəsi, cərimə məbləği və balı görünür, oyunda pul tutulmur (mətn: frameworks.e-qanun.az, 2 yanvar 2027). Menyuda "Mərkəz, real ölçü (sınaq)" 28 May ilə Fəvvarələr meydanı arasını 1:1 ölçüdə açır: küçələr, zolaqlar, birtərəfli yollar və binalar OpenStreetMap-dandır. OSM-də yazılmayan zolaq sayı və sürət həddi təxminidir, yerində yoxlanmayıb.  
**Geympad:** RT qaz, LT əyləc və geri, sol çubuq sükan, sağ çubuq ətrafa baxmaq, A əl əyləci, B siqnal, X arxaya baxmaq, Y düş/min (piyada, metro girişində B metro), RB kamera, LB (saxla) yola qayıt, Back xəritə, Start fasilə; menyular da geympadla idarə olunur.

## Oynamaq

Oyun statik saytdır, quraşdırma tələb etmir.

- **GitHub Pages:** Settings → Pages → "Deploy from a branch" → `main` / `(root)`. Bir neçə dəqiqədən sonra oyun `https://abbasovvusal.github.io/baku-driver/` ünvanında açılır.
- **Kompüterdə:** qovluqda `python3 -m http.server` işə salıb `http://localhost:8000` açın (fayl birbaşa `file://` ilə açılanda brauzer modelləri yükləməyə icazə verməyə bilər).

## Fayllar

| Fayl | Nədir |
| --- | --- |
| `index.html` | menyu, HUD, düymələr |
| `game.js` | oyunun bütün məntiqi: 1-ci mərhələ qaraj, 2-ci mərhələ şəhər (`CITY` siyahısındakı fayllar "Sür"dən sonra yüklənir) |
| `yukleme.js` | qaraj salonu və 0-100% yüklənmə səhifəsi |
| `maket.js` | yüklənmə səhifəsindəki şəhər maketi və zolaq, ayrıca axında (Worker) çəkilir |
| `three.min.js` | three.js r147 (MIT) |
| `cars2/` | minik maşınları və taksilər (OpenX Assets, MPL-2.0 və CC BY 4.0; vinish.dev, CC BY 4.0) |
| `cars/` | polis, köhnə maşınlar və avtobuslar (Mint, CC0) |
| `moto/` | 12 motosikl və sürücü (vinish.dev, CC BY 4.0) |
| `trafik/` | Trafikdəki yük maşınları və yüngül motosikllər (vinish.dev, CC BY 4.0) |
| `people/` | piyadalar (CC0) |
| `trees/`, `trees.js` | ağaclar, kollar və ot (Poly Haven, CC0) |
| `karyera.js` | karyera: səviyyələr, gündəlik tapşırıqlar, evakuator; küçə yarışının pul mükafatları |
| `metro-yol.js` | metro ilə sürətli keçid: stansiya sxemi, qatar, çıxışda yerə qoymaq |
| `osm/merkez.js` | Mərkəz küçələrinin eni, zolaqları, sürət hədləri, avtobus zolaqları və işıqforları (OpenStreetMap) |
| `osm/t/` | bütün Abşeronun evləri, 2400 m-lik xanalarda |
| `yenisurucu.js` | "Yeni sürücü" rejimi: PNDR qutusu, pedal gücü, kəmər və siqnal, sıxlıq səviyyələri, səhvin izahı |
| `qapi.js` | sürücü qapısı: modeldən kəsilməsi, açılıb-örtülməsi, personajın minib-düşməsi |
| `geympad.js` | geympad: sürüş, xəritə, foto rejimi və menyular, zərbədə titrəmə |
| `onlayn.js`, `peerjs.min.js` | dostlarla onlayn oyun: otaq kodu, dostların maşınları və adları (PeerJS 1.5.5, MIT) |

## Müəlliflər və lisenziyalar

Üçüncü tərəf modellərinin müəllifləri və lisenziyaları [CREDITS.md](CREDITS.md) faylında, lisenziya mətnləri isə [LICENSES/](LICENSES/) qovluğundadır. Bu oyun heç bir avtomobil istehsalçısı ilə əlaqəli deyil.
