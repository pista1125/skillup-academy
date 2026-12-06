import type { ExamType, LessonBlock } from '../../../types';
import {
  FloorPlanCompare,
  GraphicScaleBarDiagram,
  MapScaleRuler,
  ScaleDirectionFlow,
  ScaleSanityCheckCard,
  TwoMapsCompare,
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
  `**Léptékvonal, alaprajz és két térkép:** a léptékvonal közvetlenül megmutatja, hány $\\text{m}$ vagy $\\text{km}$ felel meg egy szakasznak; az alaprajzon minden oldal ugyanazzal a léptékkel kicsinyítődik; nagyobb $M$ számhoz ugyanarra az útra **rövidebb** térképszakasz tartozik.`,
];

const SUMMARY_NYOLCADIK = [
  `**Kicsinyítés és nagyítás:** a $1 : M$ kicsinyítés (a rajz kisebb a valóságnál, pl. térkép, alaprajz, makett), míg az $M : 1$ **nagyítás** (a rajz $M$-szer nagyobb a valóságnál, pl. $20 : 1$-es rovarrajz vagy mikroszkópos ábra).`,
  `**Kulcsátváltás:** $1\\text{ km} = 1000\\text{ m} = 100\\,000\\text{ cm}$, és $1\\text{ cm} = 10\\text{ mm}$; mindig azonos mértékegységben hasonlítsunk össze!`,
  `**Méretarány meghatározása:** váltsuk azonos mértékegységre a rajz- és a valós hosszt, írjuk fel a $\\text{Rajz} : \\text{Valóság}$ arányt, majd egyszerűsítsünk $1 : M$ vagy $M : 1$ alakra!`,
  `**Két térkép összehasonlítása:** nagyobb $M$ szám $\\implies$ nagyobb kicsinyítés $\\implies$ **rövidebb** szakasz ugyanarra a valós útra (fordított arányosság: $\\text{térkép}_1 \\cdot M_1 = \\text{térkép}_2 \\cdot M_2$).`,
  `**Területarány-csapda:** ha a hosszúságok méretaránya $1 : M$, akkor a területek aránya **$1 : M^2$** (és **nem** $1 : M$)! Például $1 : 100$-as alaprajzon $1\\text{ cm}^2$ valójában $100^2 = 10\\,000\\text{ cm}^2 = 1\\text{ m}^2$.`,
];

/**
 * 5.3 Méretarány, térkép – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const meretaranyTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha kinyitsz egy turistatérképet vagy egy lakás alaprajzát, a sarkában mindig látsz egy arányt — például **$1 : 50\\,000$** vagy **$1 : 100$**. Ez a **méretarány**, amely megmutatja, hányszor kisebb a rajz a valóságnál. A 6. osztályos felvételin rendszeresen előfordul, hogy térképről kell kiszámítani két város távolságát, egy túraútvonal hosszát $\\text{km}$-ben, egy szoba méreteit az alaprajzon, vagy két különböző térkép adatát kell összevetni. A biztos megoldás titka a **pontos hosszúság-átváltás** (különösen a $100\\,000\\text{ cm} = 1\\text{ km}$ szabály!) és a helyes irány kiválasztása.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a méretarány már nem csupán térképes szorzás-osztás: megjelenik a **nagyítás** ($M : 1$, például mikroszkópos vagy műszaki rajzokon), a **méretarány meghatározása** adott adatokból, **két különböző léptékű térkép összehasonlítása**, valamint az egyik legkedveltebb vizsgacsapda: az **alaprajz területének és a méretaránynak a kapcsolata** ($1 : M^2$). Ha tisztán látod a különbséget a hosszúság- és a területarány között, és biztos kézzel váltod a mértékegységeket, minden méretarányos feladat biztos pontforrás lesz.`,
  },

  // ── 1. Mit jelent a méretarány? (1 : M) ─────────────────────
  { type: 'section', title: 'Mit jelent a méretarány? (1 : M)' },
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

  // ── 2. Hosszúság-átváltás a méretarányban (cm ↔ m ↔ km) ─────
  { type: 'section', title: 'Hosszúság-átváltás a méretarányban (cm ↔ m ↔ km)' },
  {
    type: 'text',
    body: `A méretarány csak akkor használható közvetlenül, ha a térképes és a valós távolság **azonos mértékegységben** szerepel. A térképen szinte mindig $\\text{cm}$-ben (vagy $\\text{mm}$-ben) mérünk, a valóságban viszont $\\text{m}$-ben vagy $\\text{km}$-ben adjuk meg a távot — ezért a gyors és hibátlan „nullaelhagyó” átváltás a legfontosabb alapfeltétel.`,
  },
  {
    type: 'rule',
    title: 'A legfontosabb hosszúság-váltószámok és az 5 nullás trükk',
    body: `Jegyezd meg biztosan a szomszédos és az ugró váltószámokat:
- $1\\text{ cm} = 10\\text{ mm}$ ($1$ nulla)
- $1\\text{ m} = 100\\text{ cm}$ ($2$ nulla)
- $1\\text{ km} = 1000\\text{ m}$ ($3$ nulla)
- **$1\\text{ km} = 1000 \\cdot 100\\text{ cm} = 100\\,000\\text{ cm}$ ($5$ nulla!)**

Ennek köszönhetően a méretarány gyors „nullaelhagyó” szabálya:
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

  // ── 3. Térképről a valóságra (szorzás) ──────────────────────
  { type: 'section', title: 'Térképről a valóságra (szorzás)' },
  {
    type: 'rule',
    title: 'Kicsiből a nagyba: szorzás M-mel, majd átváltás',
    body: `Ha a térképen (vagy alaprajzon) mért szakaszt ismered, és a **valós távolságot** keresed $1 : M$ kicsinyítésnél, két lépést kövess:
1. **Szorozd meg** a térképen mért hosszt $M$-mel:
   $$d_{\\text{valós}} = d_{\\text{térkép}} \\cdot M$$
2. **Váltsd át** a kapott $\\text{cm}$-es eredményt $\\text{m}$-be ($: 100$) vagy $\\text{km}$-be ($: 100\\,000$)!

*Példa ($1 : 25\\,000$, térképen $6\\text{ cm}$):*
$6 \\cdot 25\\,000 = 150\\,000\\text{ cm} = 1500\\text{ m} = 1{,}5\\text{ km}$.`,
  },
  {
    type: 'figure',
    figure: (
      <ScaleDirectionFlow
        mode="map-to-real"
        caption="Térképről a valóságba mindig szorzunk M-mel, majd átváltunk m-be vagy km-be."
      />
    ),
    caption: 'A kétlépcsős számítás és az „1 cm mennyit ér?” gyorsmódszer ugyanarra az eredményre vezet.',
  },
  {
    type: 'tip',
    title: 'Az „1 cm mennyi a valóságban?” gyorsmódszer',
    body: `Sokszor sokkal kényelmesebb és hibamentesebb, ha előbb **magát az $1\\text{ cm}$-t váltod át** $\\text{m}$-re vagy $\\text{km}$-re, és utána már kis számokkal szorzol!
Például $1 : 200\\,000$ esetén $1\\text{ cm} = 200\\,000\\text{ cm} = 2\\text{ km}$:
- Ha a térképen $7{,}5\\text{ cm}$ a táv $\\implies 7{,}5 \\cdot 2 = 15\\text{ km}$.
- Ha egy túraútvonal több szakaszból áll (pl. $3{,}2\\text{ cm} + 4{,}8\\text{ cm}$), előbb **add össze a térképi szakaszokat** ($8\\text{ cm}$), és csak egyszer szorozz!`,
  },
  {
    type: 'text',
    body: `**Gyors ellenőrző példák térképről a valóságra:**
- $1 : 10\\,000$ térképen $8\\text{ cm} \\implies 1\\text{ cm} = 100\\text{ m} \\implies 8 \\cdot 100 = 800\\text{ m} = 0{,}8\\text{ km}$.
- $1 : 50\\,000$ térképen $11\\text{ cm} \\implies 1\\text{ cm} = 0{,}5\\text{ km} \\implies 11 \\cdot 0{,}5 = 5{,}5\\text{ km}$.
- $1 : 250\\,000$ térképen $4\\text{ cm} \\implies 1\\text{ cm} = 2{,}5\\text{ km} \\implies 4 \\cdot 2{,}5 = 10\\text{ km}$.`,
  },

  // ── 4. Valóságból a térképre (osztás) és a méretarány kiszámítása ─
  { type: 'section', title: 'Valóságból a térképre (osztás) és a méretarány kiszámítása' },
  {
    type: 'rule',
    title: 'Nagyból a kicsibe: átváltás cm-be, majd osztás M-mel',
    body: `Ha a **valós távolságot** ismered, és a térképen megjelenő szakasz hosszát keresed $1 : M$ kicsinyítésnél:
1. **Először váltsd át** a valós távolságot **$\\text{cm}$-be** (vagy $\\text{mm}$-be)!
2. **Ezután oszd el** $M$-mel:
   $$d_{\\text{térkép}} = d_{\\text{valós (cm)}} : M$$

*Példa ($1 : 200\\,000$, valóságban $15\\text{ km}$):*
$15\\text{ km} = 1\\,500\\,000\\text{ cm}$. Osztva: $1\\,500\\,000 : 200\\,000 = 15 : 2 = 7{,}5\\text{ cm}$.
*(Gyorsmódszerrel: $1\\text{ cm} \\leftrightarrow 2\\text{ km}$, így $15 : 2 = 7{,}5\\text{ cm}$.)*`,
  },
  {
    type: 'rule',
    title: 'A méretarány kiszámítása 3 lépésben',
    body: `Ha ismert a rajzon mért hossz ($d_{\\text{rajz}}$) és a valós hossz ($d_{\\text{valós}}$), így kapod meg a méretarányt:
1. **Hozd azonos mértékegységre** mindkét adatot (általában $\\text{cm}$-re vagy $\\text{mm}$-re)!
2. **Írd fel a $\\text{Rajz} : \\text{Valóság}$ arányt!**
3. **Egyszerűsíts**, amíg az egyik szám $1$ nem lesz:
   - Ha a rajz kisebb: oszd mindkét tagot a rajzhosszal $\\implies 1 : M$.
   - Ha a rajz nagyobb (8. o.): oszd mindkét tagot a valós hosszal $\\implies M : 1$.

*Példa:* Két város távolsága egy térképen $4{,}5\\text{ cm}$, a valóságban $18\\text{ km}$.
$18\\text{ km} = 1\\,800\\,000\\text{ cm}$. Az arány: $4{,}5 : 1\\,800\\,000$. Szorozzunk $2$-vel ($9 : 3\\,600\\,000$), majd osszunk $9$-cel:
$$
1 : 400\\,000
$$`,
  },
  {
    type: 'figure',
    figure: (
      <ScaleDirectionFlow
        mode="real-to-map-and-find"
        caption="Valóságból térképre osztunk; méretarány keresésénél azonos egységre hozás után egyszerűsítünk."
      />
    ),
    caption: 'Mindkét eljárás kulcsa, hogy a km-t vagy m-t először cm-re váltsuk át.',
  },
  {
    type: 'mistake',
    title: 'Szorzás és osztás felcserélése',
    wrong: `„Egy $1 : 50\\,000$-es térképen mekkora szakasz jelöl $4\\text{ km}$-t? Mivel $1\\text{ cm} \\to 0{,}5\\text{ km}$, ezért $4 \\cdot 0{,}5 = 2\\text{ cm}$.”`,
    why: `Ha $1\\text{ cm}$ fél kilométert ér, akkor $4\\text{ km}$-hez nyilván **több** centiméter kell, nem kevesebb! Az arányosság szerint annyiszor $1\\text{ cm}$, ahányszor a $0{,}5\\text{ km}$ megvan a $4\\text{ km}$-ben.`,
    right: `$4 : 0{,}5 = 8\\text{ cm}$ (vagy $400\\,000\\text{ cm} : 50\\,000 = 8\\text{ cm}$). Mindig végezz józanész-próbát!`,
  },

  // ── 5. Alaprajzok és a grafikus léptékvonal ─────────────────
  { type: 'section', title: 'Alaprajzok és a grafikus léptékvonal' },
  {
    type: 'text',
    body: `A méretarány nem csak túratérképeken jelenik meg: épületek, osztálytermek, szobák vagy kertek **alaprajzai** jellemzően $1 : 50$, $1 : 100$ vagy $1 : 200$ méretarányban készülnek. Ilyenkor a valós hosszakat általában **méterben ($\\text{m}$)** adjuk meg, mert $1\\text{ m} = 100\\text{ cm}$ miatt ezek az arányok szép, kerek számokra vezetnek ($1 : 100$-nál $1\\text{ cm} \\leftrightarrow 1\\text{ m}$, $1 : 50$-nél $2\\text{ cm} \\leftrightarrow 1\\text{ m}$, $1 : 200$-nál $1\\text{ cm} \\leftrightarrow 2\\text{ m}$).`,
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
    body: `A térképek alján gyakran látható egy fekete-fehér szakaszokra osztott egyenes, a **grafikus léptékvonal**. Használata egyszerű:
1. Nézd meg, hány $\\text{cm}$ hosszú egy beosztási egység a térképen (pl. $1\\text{ cm}$ vagy $2\\text{ cm}$), és milyen valós szám áll fölötte (pl. $500\\text{ m}$ vagy $1\\text{ km}$).
2. A szakasz hossza és a valós távolság egyenesen arányos — akár szám-méretarányra is átírhatod! Például ha $2\\text{ cm}$ a léptékvonalon $1\\text{ km}$-t jelöl, akkor $1\\text{ cm} = 0{,}5\\text{ km} = 50\\,000\\text{ cm}$, vagyis a térkép méretaránya **$1 : 50\\,000$**.
3. Előnye: ha fénymásolás közben kicsinyítik vagy nagyítják a térképet, a grafikus léptékvonal vele együtt változik, így továbbra is pontos marad!`,
  },
  {
    type: 'figure',
    figure: (
      <GraphicScaleBarDiagram caption="A léptékvonalon leolvasott 2 cm ↔ 1 km összefüggés közvetlenül átírható 1 : 50 000 arányra." />
    ),
    caption: 'Grafikus léptékvonalról a szám-méretarány két lépésben: 1 cm-re osztás, majd cm-re váltás.',
  },

  // ── 6. Kicsinyítés és nagyítás (makett, mikroszkóp: M : 1) ──
  {
    type: 'section',
    title: 'Kicsinyítés és nagyítás (makett, mikroszkóp: M : 1)',
    levels: NYOLCADIK,
  },
  {
    type: 'definition',
    term: 'Kicsinyítő és nagyító méretarány',
    levels: NYOLCADIK,
    body: `A méretarány továbbra is a **Rajz : Valóság** viszonyt mutatja meg, de két irányt különböztetünk meg:
- **Kicsinyítés ($1 : M$, ahol $M > 1$):** a rajz vagy makett $M$-szer kisebb a valóságnál (térkép, alaprajz, autó- vagy repülőmodell, pl. $1 : 43$, $1 : 72$). Példa: $1 : 50$ — egy $10\\text{ m}$-es fal a rajzon $1000 : 50 = 20\\text{ cm}$.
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
$7\\text{ cm} = 70\\text{ mm}$, ezért a valós hossz $70 : 20 = 3{,}5\\text{ mm}$!

| Típus | Példa méretarányra | Melyik nagyobb? | Tipikus alkalmazás |
|---|---|---|---|
| Kicsinyítés | $1 : 50\\,000$, $1 : 100$, $1 : 43$ | A valóság | Térkép, alaprajz, autómakett |
| Valós méret | $1 : 1$ | Egyenlők | Szabásminta, életnagyságú műszaki rajz |
| Nagyítás | $5 : 1$, $20 : 1$, $200 : 1$ | A rajz | Óraalkatrész, rovarrajz, mikroszkópos metszet |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Nagyítás (20 : 1) összekeverése a kicsinyítéssel (1 : 20)',
    wrong: `„Egy $15 : 1$ nagyítású rajzon egy $6\\text{ cm}$-es alkatrész látható, akkor a valóságban $6 \\cdot 15 = 90\\text{ cm}$-es.”`,
    why: `Ha a nagyítás $15 : 1$, akkor a **rajz** $15$-szöröse a valóságnak — tehát a valós alkatrész mindig kisebb, mint a rajz!`,
    right: `Ha a rajzon $6\\text{ cm} = 60\\text{ mm}$ az alkatrész, akkor a valóságban $60 : 15 = 4\\text{ mm}$. Ha pedig a valós alkatrész $4\\text{ mm}$, akkor a rajzon lesz $4 \\cdot 15 = 60\\text{ mm} = 6\\text{ cm}$.`,
  },

  // ── 7. Két különböző méretarányú térkép összehasonlítása ────
  { type: 'section', title: 'Két különböző méretarányú térkép összehasonlítása' },
  {
    type: 'text',
    body: `Gyakori felvételi feladat (6. és 8. osztályban egyaránt!), hogy **ugyanazt a valós útvonalat** két különböző méretarányú térképen vizsgáljuk. Ha például egy túrát egy részletesebb $1 : 50\\,000$-es és egy áttekintőbb $1 : 150\\,000$-es térképen is megnézünk, a két térképi szakasz hossza eltérő lesz — méghozzá fordítottan arányos a léptékszámmal!`,
  },
  {
    type: 'rule',
    title: 'Nagyobb M szám → erősebb kicsinyítés → rövidebb szakasz!',
    body: `Mivel a valós távolság mindkét térképen ugyanannyi:

$$
d_{\\text{valós}} = d_{\\text{térkép 1}} \\cdot M_1 = d_{\\text{térkép 2}} \\cdot M_2
$$

a térképen mért szakasz és az $M$ szám **fordítottan arányos**:
- Ha a második térképen az $M$ szám **kétszer akkora** (pl. $1 : 50\\,000$ helyett $1 : 100\\,000$), akkor ugyanaz az út azon a térképen **feleakkora** hosszúságú!
- Ha az $M$ szám **háromszor akkora** (pl. $1 : 50\\,000$ helyett $1 : 150\\,000$), akkor a szakasz **harmadakkora** lesz ($12\\text{ cm} \\to 12 : 3 = 4\\text{ cm}$).
- **Két biztos út a megoldáshoz:**
  1. *Közvetlen arány:* oszd el (vagy szorozd) a léptékek arányával ($150\\,000 : 50\\,000 = 3 \\implies 12 : 3 = 4\\text{ cm}$).
  2. *Valós úton keresztül:* számold ki a valós távot ($12 \\cdot 0{,}5 = 6\\text{ km}$), majd oszd le a második térképre ($6 : 1{,}5 = 4\\text{ cm}$).`,
  },
  {
    type: 'figure',
    figure: (
      <TwoMapsCompare
        realDistance="6 km"
        scale1="1 : 50 000"
        length1="12 cm"
        scale2="1 : 150 000"
        length2="4 cm"
        caption="Háromszor nagyobb M számhoz háromszor rövidebb térképi szakasz tartozik."
      />
    ),
    caption: 'Mindkét térképen ugyanaz a 6 km-es út szerepel, de a nagyobb M szám erősebben kicsinyít.',
  },
  {
    type: 'tip',
    title: 'Melyik térkép a részletesebb?',
    body: `Figyelj a szóhasználatra: a **kisebb $M$ számú** térkép (pl. $1 : 25\\,000$) a **részletesebb** (nagyobb a méretaránya, mert a $\\frac{1}{25\\,000}$ tört nagyobb, mint az $\\frac{1}{100\\,000}$!), így ezen minden út hosszabbnak, minden település nagyobbnak látszik.`,
  },

  // ── 8. Terület és méretarány — a négyzetes csapda (M²) ──────
  {
    type: 'section',
    title: 'Terület és méretarány — a négyzetes csapda (M²)',
    levels: NYOLCADIK,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az egyik leggyakoribb és legtöbb pontot érő buktató, amikor az alaprajz **területéből** kell kiszámolni a valós területet (vagy fordítva). Miért nem szabad a területet egyszerűen $M$-mel szorozni vagy osztani?`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A területarány négyzetes szabálya (1 : M²)',
    body: `Ha egy $1 : M$ méretarányú alaprajzon egy téglalap oldalai $a$ és $b$, akkor a valóságban **mindkét oldal** $M$-szeresére nő: $(M \\cdot a)$ és $(M \\cdot b)$. Ezért a két terület hányadosa:

$$
T_{\\text{valós}} = (M \\cdot a) \\cdot (M \\cdot b) = M^2 \\cdot (a \\cdot b) = M^2 \\cdot T_{\\text{alaprajz}}
$$

Vagyis:
- Ha a hosszúságok méretaránya **$1 : M$**, akkor a területek aránya **$1 : M^2$**!
- Például $1 : 100$ léptékben $1\\text{ cm}^2$ az alaprajzon a valóságban $100^2 = 10\\,000\\text{ cm}^2 = 1\\text{ m}^2$ (hiszen $1\\text{ m}^2 = 100 \\cdot 100 = 10\\,000\\text{ cm}^2$)!
- Például $1 : 200$ léptékben $1\\text{ cm} \\leftrightarrow 2\\text{ m}$, így $1\\text{ cm}^2$ a rajzon $2 \\cdot 2 = 4\\text{ m}^2$ ($200^2 = 40\\,000\\text{ cm}^2 = 4\\text{ m}^2$) a valóságban!`,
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
    type: 'text',
    levels: NYOLCADIK,
    body: `**Gyors területarány-táblázat alaprajzokhoz** ($1\\text{ cm}^2$ az alaprajzon hány $\\text{m}^2$ a valóságban?):

| Alaprajz léptéke | $1\\text{ cm}$ valóságban | Területarány ($1 : M^2$) | $1\\text{ cm}^2$ a valóságban |
|---|---|---|---|
| $1 : 50$ | $0{,}5\\text{ m}$ | $1 : 2500$ | $0{,}5 \\cdot 0{,}5 = 0{,}25\\text{ m}^2$ |
| $1 : 100$ | $1\\text{ m}$ | $1 : 10\\,000$ | $1 \\cdot 1 = 1\\text{ m}^2$ |
| $1 : 200$ | $2\\text{ m}$ | $1 : 40\\,000$ | $2 \\cdot 2 = 4\\text{ m}^2$ |
| $1 : 500$ | $5\\text{ m}$ | $1 : 250\\,000$ | $5 \\cdot 5 = 25\\text{ m}^2$ |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A terület megszorzása M-mel az M² helyett',
    wrong: `„Egy $1 : 200$-as alaprajzon egy téglalap alakú telek területe $15\\text{ cm}^2$. Akkor a valós terület $15 \\cdot 200 = 3000\\text{ cm}^2 = 0{,}3\\text{ m}^2$.”`,
    why: `Egy $0{,}3\\text{ m}^2$-es telek kisebb lenne egy íróasztalnál! Az elrontó csak az egyik irányban szorzott $200$-zal, pedig egy területnek **hosszúsága és szélessége is van** — mindkettő $200$-szorosára nő.`,
    right: `A valós terület: $15 \\cdot 200^2 = 15 \\cdot 40\\,000 = 600\\,000\\text{ cm}^2 = 60\\text{ m}^2$! (Vagy oldalanként: $1\\text{ cm} \\leftrightarrow 2\\text{ m} \\implies 1\\text{ cm}^2 \\leftrightarrow 4\\text{ m}^2 \\implies 15 \\cdot 4 = 60\\text{ m}^2$.)`,
  },

  // ── 9. Tipikus felvételi buktatók és nagyságrendi ellenőrzés ─
  { type: 'section', title: 'Tipikus felvételi buktatók és nagyságrendi ellenőrzés' },
  {
    type: 'rule',
    title: 'A 3 másodperces nagyságrendi ellenőrzés',
    body: `A méretarányos feladatokban a legtöbb pontvesztés nem bonyolult elméletből, hanem egyetlen eltévesztett nullából vagy felcserélt műveletből adódik. Mielőtt beírod a végső választ, tedd fel magadnak ezt a **3 ellenőrző kérdést**:
1. **Reális-e a nagyságrend?** Két magyar város távolsága nem lehet $0{,}25\\text{ km}$ vagy $2500\\text{ km}$, egy szoba nem lehet $0{,}4\\text{ m}$ vagy $400\\text{ m}$ széles, egy térképi szakasz pedig nem lehet $800\\text{ cm}$ ($8$ méter!).
2. **Megfelelő az irány?** Térképnél és alaprajznál ($1 : M$) a valós méret **mindig nagyobb** a rajznál — ha a valós távolság kisebbnek jött ki, felcserélted a szorzást az osztással.
3. **Azonos mértékegységben egyszerűsítettem?** Soha ne hagyj meg különböző egységeket a kettőspont két oldalán ($3\\text{ cm} : 6\\text{ km} \\neq 1 : 2$, hanem $3\\text{ cm} : 600\\,000\\text{ cm} = 1 : 200\\,000$)!`,
  },
  {
    type: 'figure',
    figure: (
      <ScaleSanityCheckCard caption="Ezzel a három gyors próbával szinte minden méretarányos számolási hiba azonnal kiszúrható." />
    ),
    caption: 'A nagyságrendi ellenőrzés másodpercek alatt megóv az 1000 vs. 100 000 és az M vs. M² hibáktól.',
  },
  {
    type: 'tip',
    title: 'Visszaszorzásos ellenőrzés a dolgozatban',
    body: `Ha kiszámoltad, hogy egy $15\\text{ km}$-es út az $1 : 250\\,000$-es térképen $6\\text{ cm}$, ellenőrizd visszafelé egy másodperc alatt: $1\\text{ cm} \\leftrightarrow 2{,}5\\text{ km}$, így $6 \\cdot 2{,}5 = 15\\text{ km}$. Pontosan stimmel — mehetsz a következő feladatra!`,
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
        question: `Ugyanaz a túraút egy $1 : 50\\,000$-es térképen $10\\text{ cm}$ hosszú. Hány $\\text{cm}$ hosszú egy $1 : 100\\,000$-es térképen?`,
        options: ['$20\\text{ cm}$', '$5\\text{ cm}$', '$2{,}5\\text{ cm}$'],
        correct: 1,
        feedback: `A $100\\,000$ kétszer akkora kicsinyítés, mint az $50\\,000$, ezért ugyanaz az út feleakkora szakasz lesz: $10 : 2 = 5\\text{ cm}$ ($5\\text{ km}$ valós út).`,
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
    body: `Kidolgozott feladatok a hosszúság-átváltásoktól és a kétirányú térképszámítástól a léptékvonalig, két térkép összehasonlításáig és a szoba-alaprajzokig.`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Kidolgozott feladatok a kétirányú térképszámítástól és alaprajzoktól a nagyításon, térkép-összehasonlításon és területarányos felvételi feladatokon át.`,
  },
];
