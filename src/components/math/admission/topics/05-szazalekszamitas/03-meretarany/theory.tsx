import type { ExamType, LessonBlock } from '../../../types';
import {
  FloorPlanCompare,
  MapScaleRuler,
  UnitScaleLadder,
  ZoomScaleCard,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**A méretarány jelentése:** a $1 : M$ méretarány mindig **Rajz : Valóság** sorrendű — vagyis $1\\text{ cm}$ a térképen $M\\text{ cm}$ a valóságban (pl. $1 : 50\\,000$-nél $1\\text{ cm} \\leftrightarrow 50\\,000\\text{ cm}$).`,
  `**Kulcsátváltások:** $1\\text{ m} = 100\\text{ cm}$ ($2$ nulla) és **$1\\text{ km} = 100\\,000\\text{ cm}$** ($5$ nulla levágása vagy hozzáírása!).`,
  `**Térképről valóságba:** szorozzuk meg a térképen mért hosszt $M$-mel, majd váltsuk át $\\text{m}$-be vagy $\\text{km}$-be! (Gyorsabb út: előbb váltsd át, mennyit ér $1\\text{ cm}$ a valóságban!)`,
  `**Valóságból térképre:** előbb váltsuk át a valós távolságot $\\text{cm}$-be (vagy $\\text{mm}$-be), utána osszuk el $M$-mel!`,
  `**Léptékvonal és alaprajz:** a léptékvonal közvetlenül megmutatja, hány $\\text{m}$ vagy $\\text{km}$ felel meg egy szakasznak; az alaprajzon minden szobaoldalt ugyanazzal a léptékkel kicsinyítünk.`,
];

const SUMMARY_NYOLCADIK = [
  `**Kicsinyítés és nagyítás:** a $1 : M$ kicsinyítés (a rajz kisebb a valóságnál, pl. térkép, alaprajz), míg az $M : 1$ **nagyítás** (a rajz $M$-szer nagyobb a valóságnál, pl. $20 : 1$-es rovarrajz).`,
  `**Kulcsátváltás:** $1\\text{ km} = 1000\\text{ m} = 100\\,000\\text{ cm}$, és $1\\text{ cm} = 10\\text{ mm}$; mindig azonos mértékegységben hasonlítsunk össze!`,
  `**Méretarány meghatározása:** váltsuk azonos mértékegységre a rajz- és a valós hosszt, írjuk fel a $\\text{Rajz} : \\text{Valóság}$ arányt, majd egyszerűsítsünk $1 : M$ vagy $M : 1$ alakra!`,
  `**Két térkép összehasonlítása:** nagyobb $M$ szám $\\implies$ nagyobb kicsinyítés $\\implies$ **rövidebb** szakasz ugyanarra a valós útra (fordított arányosság: $\\text{térkép}_1 \\cdot M_1 = \\text{térkép}_2 \\cdot M_2$).`,
  `**Területarány-csapda:** ha a hosszúságok méretaránya $1 : k$, akkor a területek aránya **$1 : k^2$** (és **nem** $1 : k$)! Például $1 : 100$-as alaprajzon $1\\text{ cm}^2$ valójában $100^2 = 10\\,000\\text{ cm}^2 = 1\\text{ m}^2$.`,
];

/**
 * 5.3 Méretarány, térkép – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const meretaranyTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha kinyitsz egy turistatérképet vagy egy lakás alaprajzát, a sarkában mindig látsz egy arányt — például **$1 : 50\\,000$** vagy **$1 : 100$**. Ez a **méretarány**, amely megmutatja, hányszor kisebb a rajz a valóságnál. A 6. osztályos felvételin rendszeresen előfordul, hogy térképről kell kiszámítani két város távolságát, egy túraútvonal hosszát $\\text{km}$-ben, vagy egy szoba méreteit az alaprajzon. A biztos megoldás titka a **pontos hosszúság-átváltás** (különösen a $100\\,000\\text{ cm} = 1\\text{ km}$ szabály!) és a helyes irány kiválasztása.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a méretarány már nem csupán térképes szorzás-osztás: megjelenik a **nagyítás** ($M : 1$, például mikroszkópos vagy műszaki rajzokon), a **méretarány meghatározása** adott adatokból, **két különböző léptékű térkép összehasonlítása**, valamint az egyik legkedveltebb vizsgacsapda: az **alaprajz területének és a méretaránynak a kapcsolata** ($1 : k^2$). Ha tisztán látod a különbséget a hosszúság- és a területarány között, és biztos kézzel váltod a mértékegységeket, minden méretarányos feladat biztos pontforrás lesz.`,
  },

  // ── 1. Mit jelent a méretarány? ─────────────────────────────
  { type: 'section', title: 'Mit jelent a méretarány?' },
  {
    type: 'definition',
    term: 'Méretarány (arány a rajz és a valóság között)',
    body: `A **méretarány** egy olyan arány, amely megmutatja, hogyan aránylik egymáshoz a térképen (alaprajzon, műszaki rajzon) mért szakasz hossza és a neki megfelelő valós hosszúság:

$$
\\text{Méretarány} = \\text{Rajz hossza} : \\text{Valós hossz}
$$

A leggyakoribb esetben, a **kicsinyítésnél**, az arány $1 : M$ alakú (például $1 : 50\\,000$ vagy $1 : 100$). Ez azt jelenti, hogy **mindkét szám ugyanabban a mértékegységben értendő**:
- $1\\text{ cm}$ a térképen $= 50\\,000\\text{ cm}$ a valóságban,
- de ugyanúgy igaz, hogy $1\\text{ mm}$ a térképen $= 50\\,000\\text{ mm}$ a valóságban!`,
  },
  {
    type: 'rule',
    title: 'Mit árul el az 1 : 50 000 felirat?',
    body: `Olvassuk ki kétféleképpen az **$1 : 50\\,000$** méretarányt:
1. **Szorzóként:** a valóságban minden távolság **$50\\,000$-szer akkora**, mint a térképen (a térkép pedig $50\\,000$-szer kisebb a valóságnál).
2. **Gyakorlati térképlépésként:** $1\\text{ cm}$ a térképen $50\\,000\\text{ cm}$ a valóságban. Mivel $1\\text{ m} = 100\\text{ cm}$, két nulla levágásával $50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$. Tehát ezen a térképen **$1\\text{ cm}$ a valóságban fél kilométert** jelent!`,
  },
  {
    type: 'figure',
    figure: (
      <MapScaleRuler
        pointA="A"
        pointB="B"
        scaleLabel="1 : 50 000"
        mapDistanceLabel="4 cm"
        realDistanceLabel="2 km"
        rulerTicks={['0', '1', '2', '3', '4 cm']}
        scaleBarMid="1 km"
        scaleBarEnd="2 km"
        caption="1 cm a térképen = 50 000 cm = 500 m = 0,5 km, így 4 cm = 2 km"
      />
    ),
    caption: 'Egy 1 : 50 000 méretarányú térképen 4 cm távolság a valóságban 4 · 500 m = 2000 m = 2 km.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Mindig balról jobbra olvasd: Térkép : Valóság!',
    body: `A méretarányban **mindig a térkép (vagy alaprajz) áll elöl**, és a **valóság áll hátul** (a kettőspont jobb oldalán). Az $1 : 50\\,000$ tehát azt jelenti, hogy $1$ egység a térképen $50\\,000$ ugyanilyen egység a valóságban!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mindig balról jobbra olvasd: Rajz : Valóság!',
    body: `A méretarányban **mindig a rajz (térkép) áll elöl**, és a **valóság áll hátul** (kettőspont jobb oldalán). Ha az első szám $1$ (pl. $1 : 200$), a rajz a kisebb (kicsinyítés). Ha a második szám $1$ (pl. $10 : 1$), akkor a rajz a nagyobb (nagyítás).`,
  },

  // ── 2. Hosszúság-átváltás a méretarányban ───────────────────
  { type: 'section', title: 'Hosszúság-átváltás a méretarányban' },
  {
    type: 'text',
    body: `A méretarány csak akkor használható közvetlenül, ha a térképes és a valós távolság **azonos mértékegységben** szerepel. A térképen szinte mindig $\\text{cm}$-ben (vagy $\\text{mm}$-ben) mérünk, a valóságban viszont $\\text{m}$-ben vagy $\\text{km}$-ben adjuk meg a távot — ezért a gyors és hibátlan átváltás a legfontosabb alapfeltétel.`,
  },
  {
    type: 'rule',
    title: 'A legfontosabb hosszúság-váltószámok és az 5 nullás trükk',
    body: `Jegyezd meg biztosan a szomszédos és az ugró váltószámokat:
- $1\\text{ cm} = 10\\text{ mm}$ ($1$ nulla)
- $1\\text{ m} = 100\\text{ cm}$ ($2$ nulla)
- $1\\text{ km} = 1000\\text{ m}$ ($3$ nulla)
- **$1\\text{ km} = 1000 \\cdot 100\\text{ cm} = 100\\,000\\text{ cm}$ ($5$ nulla!)**

Ennek köszönhetően a méretarányban:
- **$\\text{cm} \\to \\text{m}$:** osztás $100$-zal ($2$ nulla levágása, vagy a tizedesvessző $2$ hellyel balra tolása).
- **$\\text{cm} \\to \\text{km}$:** osztás $100\\,000$-rel ($5$ nulla levágása, vagy a tizedesvessző **$5$ hellyel balra** tolása)!
- **$\\text{km} \\to \\text{cm}$:** szorzás $100\\,000$-rel ($5$ nulla hozzáírása, vagy a tizedesvessző **$5$ hellyel jobbra** tolása)!`,
  },
  {
    type: 'figure',
    figure: <UnitScaleLadder highlightJump="cm-km" />,
    caption: 'A cm ↔ km közötti 100 000-es (5 nullás!) ugrást érdemes kívülről tudni a térképes feladatokhoz.',
  },
  {
    type: 'rule',
    title: 'Gyakori térképléptékek gyors táblázata',
    body: `Érdemes megnézni, mennyit ér $1\\text{ cm}$ a rajzon a leggyakoribb léptékeknél:

| Méretarány | $1\\text{ cm}$ a rajzon (cm-ben) | Valós hossz $\\text{m}$-ben | Valós hossz $\\text{km}$-ben | Mire használják? |
|---|---|---|---|---|
| $1 : 100$ | $100\\text{ cm}$ | $1\\text{ m}$ | $0{,}001\\text{ km}$ | Szoba, lakás alaprajza |
| $1 : 1000$ | $1000\\text{ cm}$ | $10\\text{ m}$ | $0{,}01\\text{ km}$ | Iskolaudvar, telek térképe |
| $1 : 10\\,000$ | $10\\,000\\text{ cm}$ | $100\\text{ m}$ | $0{,}1\\text{ km}$ | Városi séta-, utcaterv |
| $1 : 25\\,000$ | $25\\,000\\text{ cm}$ | $250\\text{ m}$ | $0{,}25\\text{ km}$ | Részletes turistatérkép |
| $1 : 50\\,000$ | $50\\,000\\text{ cm}$ | $500\\text{ m}$ | $0{,}5\\text{ km}$ | Klasszikus turistatérkép |
| $1 : 100\\,000$ | $100\\,000\\text{ cm}$ | $1000\\text{ m}$ | $1\\text{ km}$ | Megyei térkép ($1\\text{ cm} = 1\\text{ km}$) |
| $1 : 200\\,000$ | $200\\,000\\text{ cm}$ | $2000\\text{ m}$ | $2\\text{ km}$ | Országos autóstérkép |`,
  },
  {
    type: 'mistake',
    title: 'Három nulla levágása öt helyett (cm → km)',
    wrong: `„Az $1 : 20\\,000$-es térképen $5\\text{ cm}$ az $5 \\cdot 20\\,000 = 100\\,000\\text{ cm}$, vagyis $100\\text{ km}$.”`,
    why: `A tanuló $1000$-rel osztott ($3$ nullát vágott le), pedig $1000\\text{ cm}$ nem $1\\text{ km}$, hanem csak $10\\text{ m}$! A kilométer és a centiméter között **$100\\,000$** ($2 + 3 = 5$ nulla) a váltószám.`,
    right: `$100\\,000\\text{ cm} : 100\\,000 = 1\\text{ km}$ (ellenőrzésként lépcsőzetesen: $100\\,000\\text{ cm} = 1000\\text{ m} = 1\\text{ km}$).`,
  },

  // ── 3. Számítás két irányba: térkép és valóság ──────────────
  { type: 'section', title: 'Számítás két irányba: térkép és valóság' },
  {
    type: 'rule',
    title: 'A két alapirány szabálya (1 : M kicsinyítésnél)',
    body: `1. **Térképről a valóságba (kicsiből a nagyba):**
   - Szorozzuk meg a térképen mért szakaszt $M$-mel: $d_{\\text{valós}} = d_{\\text{térkép}} \\cdot M$.
   - Váltsuk át a kapott $\\text{cm}$-es eredményt $\\text{m}$-be ($: 100$) vagy $\\text{km}$-be ($: 100\\,000$).
   - *Példa ($1 : 25\\,000$, térképen $6\\text{ cm}$):* $6 \\cdot 25\\,000 = 150\\,000\\text{ cm} = 1500\\text{ m} = 1{,}5\\text{ km}$.

2. **Valóságból a térképre (nagyból a kicsibe):**
   - Először váltsuk át a valós távolságot **$\\text{cm}$-be** (vagy $\\text{mm}$-be)!
   - Ezután osszuk el $M$-mel: $d_{\\text{térkép}} = d_{\\text{valós (cm)}} : M$.
   - *Példa ($1 : 200\\,000$, valóságban $15\\text{ km}$):* $15\\text{ km} = 1\\,500\\,000\\text{ cm}$. Osztva: $1\\,500\\,000 : 200\\,000 = 15 : 2 = 7{,}5\\text{ cm}$.`,
  },
  {
    type: 'tip',
    title: 'Az „1 cm mennyi a valóságban?” gyorsmódszer',
    body: `Sokszor sokkal kényelmesebb és hibamentesebb, ha előbb **magát az $1\\text{ cm}$-t váltod át** $\\text{m}$-re vagy $\\text{km}$-re, és utána már kis számokkal dolgozol!
Például $1 : 200\\,000$ esetén $1\\text{ cm} = 200\\,000\\text{ cm} = 2\\text{ km}$:
- Ha a térképen $7{,}5\\text{ cm}$ a táv $\\implies 7{,}5 \\cdot 2 = 15\\text{ km}$.
- Ha a valóságban $15\\text{ km}$ a táv $\\implies 15 : 2 = 7{,}5\\text{ cm}$.
Így elkerülöd a hat-hét nullás nagy számokkal való tévesztést!`,
  },
  {
    type: 'mistake',
    title: 'Szorzás és osztás felcserélése',
    wrong: `„Egy $1 : 50\\,000$-es térképen mekkora szakasz jelöl $4\\text{ km}$-t? Mivel $1\\text{ cm} \\to 0{,}5\\text{ km}$, ezért $4 \\cdot 0{,}5 = 2\\text{ cm}$.”`,
    why: `Ha $1\\text{ cm}$ fél kilométert ér, akkor $4\\text{ km}$-hez nyilván **több** centiméter kell, nem kevesebb! Az arányosság szerint annyiszor $1\\text{ cm}$, ahányszor a $0{,}5\\text{ km}$ megvan a $4\\text{ km}$-ben.`,
    right: `$4 : 0{,}5 = 8\\text{ cm}$ (vagy $400\\,000\\text{ cm} : 50\\,000 = 8\\text{ cm}$). Mindig végezz józanész-próbát: a valós távolság nagyobb, a térképi kisebb!`,
  },

  // ── 4. Alaprajzok és a léptékvonal ──────────────────────────
  { type: 'section', title: 'Alaprajzok és a léptékvonal' },
  {
    type: 'text',
    body: `A méretarány nem csak túratérképeken jelenik meg: épületek, osztálytermek, szobák vagy kertek **alaprajzai** jellemzően $1 : 50$, $1 : 100$ vagy $1 : 200$ méretarányban készülnek. Ilyenkor a valós hosszakat általában **méterben ($\\text{m}$)** adjuk meg, mert $1\\text{ m} = 100\\text{ cm}$ miatt ezek az arányok szép, kerek számokra vezetnek ($1 : 100$-nál $1\\text{ cm} \\leftrightarrow 1\\text{ m}$, $1 : 50$-nél $2\\text{ cm} \\leftrightarrow 1\\text{ m}$).`,
  },
  {
    type: 'figure',
    figure: (
      <FloorPlanCompare
        title="Tanulószoba alaprajza"
        scaleLabel="1 : 100"
        planWidthLabel="5 cm"
        planHeightLabel="4 cm"
        realWidthLabel="5 m"
        realHeightLabel="4 m"
        caption="1 : 100 méretarányban minden 1 cm az alaprajzon 100 cm = 1 m a valóságban"
      />
    ),
    caption: 'Alaprajz készítésekor a téglalap minden oldalát ugyanazzal a léptékkel kicsinyítjük.',
  },
  {
    type: 'rule',
    title: 'Grafikus léptékvonal leolvasása',
    body: `A térképek alján gyakran látható egy fekete-fehér szakaszokra osztott egyenes, a **léptékvonal** (grafikus lépték). Használata egyszerű:
1. Nézd meg, hány $\\text{cm}$ hosszú egy beosztási egység a térképen (pl. $1\\text{ cm}$ vagy $2\\text{ cm}$), és milyen valós szám áll fölötte (pl. $500\\text{ m}$ vagy $2\\text{ km}$).
2. Ha a kétszeres hosszhoz $2\\text{ km}$ tartozik, akkor a teljes szakasz és a lemért útvonal egyenesen arányos — akár szám-méretarányra is átírhatod! Például ha $2\\text{ cm}$ a léptékvonalon $1\\text{ km}$-t jelöl, akkor $1\\text{ cm} = 0{,}5\\text{ km} = 50\\,000\\text{ cm}$, vagyis a térkép méretaránya $1 : 50\\,000$.`,
  },

  // ── 5. Kicsinyítés és nagyítás (8. osztály) ─────────────────
  { type: 'section', title: 'Kicsinyítés és nagyítás', levels: NYOLCADIK },
  {
    type: 'definition',
    term: 'Kicsinyítő és nagyító méretarány',
    levels: NYOLCADIK,
    body: `A méretarány továbbra is a **Rajz : Valóság** viszonyt mutatja meg, de két irányt különböztetünk meg:
- **Kicsinyítés ($1 : M$, ahol $M > 1$):** a rajz $M$-szer kisebb a valóságnál (térkép, alaprajz, makett). Példa: $1 : 50$ — egy $10\\text{ m}$-es fal a rajzon $1000 : 50 = 20\\text{ cm}$.
- **Nagyítás ($M : 1$, ahol $M > 1$):** a rajz $M$-szer **nagyobb** a valóságnál (mikroszkópos ábra, rovarrajz, óraalkatrész műszaki rajza). Példa: $10 : 1$ — egy $6\\text{ mm}$-es bogár a rajzon $6 \\cdot 10 = 60\\text{ mm} = 6\\text{ cm}$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ZoomScaleCard mode="both" />,
    caption: 'Figyeld az 1-es helyét: 1 : M esetén kicsinyítés, M : 1 esetén nagyítás történik!',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Számítás nagyításnál (M : 1)',
    body: `Nagyításnál fordított a műveleti irány a térképhez képest, hiszen itt a **rajz a nagyobb**:
- **Valóságból a rajzra:** szorzunk $M$-mel ($d_{\\text{rajz}} = d_{\\text{valós}} \\cdot M$).
- **Rajzból a valóságra:** osztunk $M$-mel ($d_{\\text{valós}} = d_{\\text{rajz}} : M$).

*Példa:* Egy $20 : 1$ nagyítású műszaki rajzon egy apró csavar hossza $7\\text{ cm}$. Mekkora a valóságban?
$7\\text{ cm} = 70\\text{ mm}$, ezért a valós hossz $70 : 20 = 3{,}5\\text{ mm}$!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Nagyítás (20 : 1) összekeverése a kicsinyítéssel (1 : 20)',
    wrong: `„Egy $15 : 1$ nagyítású rajzon egy $4\\text{ mm}$-es alkatrész látható, akkor a valóságban $15 \\cdot 4 = 60\\text{ mm}$-es, vagy a $6\\text{ cm}$-es rajzhoz $6 \\cdot 15 = 90\\text{ cm}$-es alkatrész tartozik.”`,
    why: `Ha a nagyítás $15 : 1$, akkor a **rajz** $15$-szöröse a valóságnak — tehát a valós alkatrész mindig kisebb, mint a rajz!`,
    right: `Ha a rajzon $6\\text{ cm} = 60\\text{ mm}$ az alkatrész, akkor a valóságban $60 : 15 = 4\\text{ mm}$. Ha pedig a valós alkatrész $4\\text{ mm}$, akkor a rajzon lesz $4 \\cdot 15 = 60\\text{ mm} = 6\\text{ cm}$.`,
  },

  // ── 6. A méretarány meghatározása és térképek összehasonlítása (8. osztály) ─
  {
    type: 'section',
    title: 'A méretarány meghatározása és térképek összehasonlítása',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A méretarány meghatározása 3 lépésben',
    body: `Ha ismert a rajzon mért hossz ($d_{\\text{rajz}}$) és a valós hossz ($d_{\\text{valós}}$), így kapod meg a méretarányt:
1. **Hozd azonos mértékegységre** mindkét adatot (általában $\\text{cm}$-re vagy $\\text{mm}$-re)!
2. **Írd fel a $\\text{Rajz} : \\text{Valóság}$ arányt!**
3. **Egyszerűsíts**, amíg az egyik szám $1$ nem lesz:
   - Ha a rajz kisebb: oszd mindkét tagot a rajzhosszal $\\implies 1 : M$.
   - Ha a rajz nagyobb: oszd mindkét tagot a valós hosszal $\\implies M : 1$.

*Példa:* Két város távolsága egy térképen $4{,}5\\text{ cm}$, a valóságban $18\\text{ km}$.
$18\\text{ km} = 1\\,800\\,000\\text{ cm}$. Az arány: $4{,}5 : 1\\,800\\,000$. Osszuk mindkét oldalt $4{,}5$-del (vagy előbb szorozzunk $2$-vel: $9 : 3\\,600\\,000$, majd $: 9$):
$$
1 : 400\\,000
$$`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két különböző léptékű térkép összehasonlítása',
    body: `Ugyanaz a valós távolság két különböző méretarányú térképen eltérő hosszúságú szakaszként jelenik meg. Mivel:

$$
d_{\\text{valós}} = d_{\\text{térkép 1}} \\cdot M_1 = d_{\\text{térkép 2}} \\cdot M_2
$$

a térképen mért szakasz és az $M$ szám **fordítottan arányos**:
- Ha egy másik térképen $M$ **kétszer akkora** (pl. $1 : 50\\,000$ helyett $1 : 100\\,000$), akkor ugyanaz az út azon a térképen **feleakkora** hosszúságú!
- *Példa:* Az $1 : 50\\,000$-es térképen $12\\text{ cm}$-es útvonal egy $1 : 150\\,000$-es térképen ($3$-szoros $M$) $12 : 3 = 4\\text{ cm}$ hosszú lesz.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mindig tudod ellenőrizni a valós távolságon keresztül!',
    body: `Két térkép összehasonlításánál két utad van: vagy közvetlenül a léptékek arányával osztasz/szorzol ($150\\,000 : 50\\,000 = 3$), vagy előbb kiszámolod a valós utat ($12 \\cdot 0{,}5 = 6\\text{ km}$), és átteszed a második térképre ($1\\text{ cm} = 1{,}5\\text{ km} \\implies 6 : 1{,}5 = 4\\text{ cm}$). A kettőnek pontosan ugyanazt kell adnia!`,
  },

  // ── 7. Alaprajz területe és a méretarány csapdája (8. osztály) ─
  {
    type: 'section',
    title: 'Alaprajz területe és a méretarány csapdája',
    levels: NYOLCADIK,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az egyik leggyakoribb és legtöbb pontot érő buktató, amikor az alaprajz **területéből** kell kiszámolni a valós területet (vagy fordítva). Miért nem szabad a területet egyszerűen $k$-val szorozni vagy osztani?`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A területarány négyzetes szabálya (1 : k²)',
    body: `Ha egy $1 : k$ méretarányú alaprajzon egy téglalap oldalai $a$ és $b$, akkor a valóságban **mindkét oldal** $k$-szorosára nő: $(k \\cdot a)$ és $(k \\cdot b)$. Ezért a két terület hányadosa:

$$
T_{\\text{valós}} = (k \\cdot a) \\cdot (k \\cdot b) = k^2 \\cdot (a \\cdot b) = k^2 \\cdot T_{\\text{alaprajz}}
$$

Vagyis:
- Ha a hosszúságok méretaránya **$1 : k$**, akkor a területek aránya **$1 : k^2$**!
- Például $1 : 100$ léptékben $1\\text{ cm}^2$ az alaprajzon a valóságban $100^2 = 10\\,000\\text{ cm}^2 = 1\\text{ m}^2$ (lásd még a 10. témakör terület-átváltásait: $1\\text{ m}^2 = 100 \\cdot 100 = 10\\,000\\text{ cm}^2$)!
- Például $1 : 200$ léptékben $1\\text{ cm}^2$ a rajzon $200^2 = 40\\,000\\text{ cm}^2 = 4\\text{ m}^2$ a valóságban!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <FloorPlanCompare
        title="Tanterem alaprajza és területe"
        scaleLabel="1 : 100"
        planWidthLabel="8 cm"
        planHeightLabel="5 cm"
        realWidthLabel="8 m"
        realHeightLabel="5 m"
        planAreaLabel="40 cm²"
        realAreaLabel="40 m²"
        showAreaRatio={true}
        areaRatioLabel="Területarány: 1 : 100² = 1 : 10 000  (40 cm² → 400 000 cm² = 40 m²)"
      />
    ),
    caption: 'A hosszak 100-szorosra, a területek viszont 100 · 100 = 10 000-szeresre nőnek!',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A terület megszorzása k-val a k² helyett',
    wrong: `„Egy $1 : 200$-as alaprajzon egy téglalap alakú telek területe $15\\text{ cm}^2$. Akkor a valós terület $15 \\cdot 200 = 3000\\text{ cm}^2 = 0{,}3\\text{ m}^2$.”`,
    why: `Egy $0{,}3\\text{ m}^2$-es telek kisebb lenne egy íróasztalnál! Az elrontó csak az egyik irányban szorzott $200$-zal, pedig egy területnek **hosszúsága és szélessége is van** — mindkettő $200$-szorosára nő.`,
    right: `A valós terület: $15 \\cdot 200^2 = 15 \\cdot 40\\,000 = 600\\,000\\text{ cm}^2$. Mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, ez $600\\,000 : 10\\,000 = 60\\text{ m}^2$! (Vagy oldalanként: $1\\text{ cm} \\leftrightarrow 2\\text{ m}$, így $1\\text{ cm}^2 \\leftrightarrow 2 \\cdot 2 = 4\\text{ m}^2$, tehát $15 \\cdot 4 = 60\\text{ m}^2$.)`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Hány centiméter egy **$1\\text{ km}$**-es útszakasz?`,
        options: ['$1000\\text{ cm}$', '$10\\,000\\text{ cm}$', '$100\\,000\\text{ cm}$'],
        correct: 2,
        feedback: `Mivel $1\\text{ km} = 1000\\text{ m}$ és $1\\text{ m} = 100\\text{ cm}$, ezért $1\\text{ km} = 1000 \\cdot 100 = 100\\,000\\text{ cm}$ ($5$ nulla!).`,
      },
      {
        question: `Egy $1 : 50\\,000$ méretarányú térképen két falu távolsága **$6\\text{ cm}$**. Hány kilométer ez a valóságban?`,
        options: ['$1{,}5\\text{ km}$', '$3\\text{ km}$', '$30\\text{ km}$'],
        correct: 1,
        feedback: `$1\\text{ cm}$ a térképen $50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$, így $6\\text{ cm}$ a valóságban $6 \\cdot 0{,}5 = 3\\text{ km}$ (vagy $6 \\cdot 50\\,000 = 300\\,000\\text{ cm} = 3\\text{ km}$).`,
      },
      {
        question: `Két város valós távolsága **$12\\text{ km}$**. Hány centiméterre lesznek egymástól egy **$1 : 200\\,000$** méretarányú térképen?`,
        options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$24\\text{ cm}$'],
        correct: 1,
        feedback: `$12\\text{ km} = 1\\,200\\,000\\text{ cm}$. Osztva $200\\,000$-rel: $\\frac{1\\,200\\,000}{200\\,000} = 6\\text{ cm}$ (vagy $1\\text{ cm} = 2\\text{ km} \\implies 12 : 2 = 6\\text{ cm}$).`,
      },
      {
        question: `Egy szoba $1 : 100$ léptékű alaprajzán a szoba szélessége **$3{,}5\\text{ cm}$**. Hány méter széles a szoba a valóságban?`,
        levels: HATODIK,
        options: ['$3{,}5\\text{ m}$', '$35\\text{ m}$', '$0{,}35\\text{ m}$'],
        correct: 0,
        feedback: `$1 : 100$ méretarányban $1\\text{ cm} = 100\\text{ cm} = 1\\text{ m}$, így $3{,}5\\text{ cm}$ a valóságban $3{,}5\\text{ m}$.`,
      },
      {
        question: `Egy $20 : 1$ nagyítású rajzon egy apró alkatrész hossza **$5\\text{ cm}$**. Mekkora az alkatrész valós hossza?`,
        levels: NYOLCADIK,
        options: ['$100\\text{ cm}$', '$2{,}5\\text{ mm}$', '$4\\text{ mm}$'],
        correct: 1,
        feedback: `$20 : 1$ nagyításnál a rajz $20$-szorosa a valóságnak! $5\\text{ cm} = 50\\text{ mm}$, így a valós méret $50 : 20 = 2{,}5\\text{ mm}$.`,
      },
      {
        question: `Két pont távolsága a térképen $4\\text{ cm}$, a valóságban $10\\text{ km}$. Mi a térkép méretaránya?`,
        levels: NYOLCADIK,
        options: ['$1 : 25\\,000$', '$1 : 250\\,000$', '$1 : 400\\,000$'],
        correct: 1,
        feedback: `$10\\text{ km} = 1\\,000\\,000\\text{ cm}$. A méretarány: $4 : 1\\,000\\,000 = 1 : 250\\,000$.`,
      },
      {
        question: `Egy $1 : 300$ méretarányú alaprajzon egy téglalap területe **$8\\text{ cm}^2$**. Hány négyzetméter a valós terület?`,
        levels: NYOLCADIK,
        options: ['$24\\text{ m}^2$', '$72\\text{ m}^2$', '$240\\text{ m}^2$'],
        correct: 1,
        feedback: `$1 : 300$ esetén $1\\text{ cm}$ a rajzon $3\\text{ m}$-t ér, tehát $1\\text{ cm}^2$ a valóságban $3 \\cdot 3 = 9\\text{ m}^2$! Így $8\\text{ cm}^2 \\leftrightarrow 8 \\cdot 9 = 72\\text{ m}^2$ (képlettel: $8 \\cdot 300^2 = 720\\,000\\text{ cm}^2 = 72\\text{ m}^2$).`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Kidolgozott feladatok a hosszúság-átváltásoktól és a kétirányú térképszámítástól a léptékvonalig és a szoba-alaprajzokig.`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Kidolgozott feladatok a kétirányú térképszámítástól és alaprajzoktól a nagyításon, térkép-összehasonlításon és területarányos felvételi feladatokon át.`,
  },
];
