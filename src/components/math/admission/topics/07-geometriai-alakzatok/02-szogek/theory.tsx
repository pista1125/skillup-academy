import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleCalculationDiagramFigure,
  AnglePartsFigure,
  AngleTypesFigure,
  ClockAngleFigure,
  DegreeMinuteScaleFigure,
  IntersectingAnglesFigure,
  ParallelPerpArmsAnglesFigure,
  ParallelTransversalAnglesFigure,
  ProtractorFigure,
  ShapeAnglesFigure,
  SingleAngleFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const INDIGO = '#4f46e5';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';

const SUMMARY_NEGYEDIK = [
  `**A szög részei:** a két félegyenes a szög **szára**, közös kezdőpontjuk a szög **csúcsa**.`,
  `**Három alapvető szögfajta:** a **derékszög** olyan, mint a füzetlap vagy a négyzetháló sarka (negyedkörívvel és benne egy ponttal jelöljük); a **hegyesszög** kisebb a derékszögnél; a **tompaszög** nagyobb a derékszögnél.`,
  `**A szárak hossza nem számít:** a szög nagyságát a két szár nyílása határozza meg, nem az, milyen hosszúra rajzoltuk a szárakat!`,
  `**Óralap és síkidomok:** $3$ órakor és $9$ órakor a két mutató **derékszöget** zár be; a négyzetnek és a téglalapnak **4 derékszöge** van.`,
];

const SUMMARY_HATODIK = [
  `**Szögek fajtái fokmértékkel:** nullszög ($0^\\circ$), hegyesszög ($0^\\circ < \\alpha < 90^\\circ$), derékszög ($90^\\circ$), tompaszög ($90^\\circ < \\alpha < 180^\\circ$), egyenesszög ($180^\\circ$), homorúszög ($180^\\circ < \\alpha < 360^\\circ$), teljesszög ($360^\\circ$).`,
  `**Szögmérő és szögperc:** a szögmérőn mindig a $0^\\circ$-tól (vagy két leolvasás különbségéből) számolj; **$1^\\circ = 60'$**, ezért kivonásnál $90^\\circ = 89^\\circ 60'$ és $180^\\circ = 179^\\circ 60'$.`,
  `**Mellékszögek, pótszögek és csúcsszögek:** a mellékszögek összege $180^\\circ$, a pótszögek összege $90^\\circ$, a csúcsszögek **egyenlők**; egy pont körüli szögek összege $360^\\circ$.`,
  `**Óralap:** két szomszédos szám közötti osztás $30^\\circ$; a percmutató $6^\\circ$/perc, az óramutató $0{,}5^\\circ$/perc sebességgel halad.`,
];

const SUMMARY_NYOLCADIK = [
  `**Szögpárok és szögpercek:** a **csúcsszögek** egyenlők, a **mellékszögek** összege $180^\\circ$, a **pótszögek** összege $90^\\circ$; $1^\\circ = 60'$ és $1' = 60''$.`,
  `**Párhuzamos egyeneseket metsző szelő ($e \\parallel f$):** az **egyállású szögek** („F”-helyzet) és a **váltószögek** („Z”-helyzet) **egyenlők**; a **kiegészítő (társ-) szögek** („C”-helyzet) összege **$180^\\circ$**.`,
  `**Párhuzamos és merőleges szárú szögek:** ha két szög szárai páronként párhuzamosak vagy páronként merőlegesek, akkor a két szög **egyenlő** (mindkettő hegyes vagy mindkettő tompa) vagy **kiegészítő szög** (összegük $180^\\circ$).`,
  `**Óramutatók és egyenletes szögszámítás:** $H$ óra $M$ perckor a mutatók bezárt szöge $\\lvert 30H - 5{,}5M \\rvert$ (vagy annak $360^\\circ$-os kiegészítője); arányos/különbséges szögeknél állíts fel $90^\\circ$-os, $180^\\circ$-os vagy $360^\\circ$-os egyenletet!`,
];

/**
 * 7.2 Szögek és szögpárok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák.
 */
export const szogekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A mindennapi életben mindenütt találkozunk szögekkel: ilyen a kinyitott olló, a füzet sarka, egy háztető csúcsa vagy az óra két mutatója közötti nyílás. A 4. osztályos felvételin a szög részeit, a szögek nevét (**hegyesszög, derékszög, tompaszög**) kell biztosan felismerned, össze kell hasonlítanod őket a derékszöggel, és meg kell számolnod a derékszögeket az óralapon vagy különböző alakzatokban.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a szögek világa kiegészül a **pontos fokmértékkel** és a **szögperccel** ($1^\\circ = 60'$): megismered az egyenesszöget, a homorúszöget és a teljesszöget, gyakorolod a **szögmérővel való leolvasást**, az **óramutatók szögének** kiszámítását, valamint a **csúcsszögek**, **mellékszögek** és **pótszögek** alkalmazását.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a szögszámítás az egyik leggyakoribb biztos pontszerző témakör. Az alapfokú szögpárok és a **fok–szögperc** műveletek mellett magabiztosan kell alkalmaznod a **párhuzamos egyeneseket metsző szelő** szögpárjait (**egyállású, váltó- és társszögek**), a **párhuzamos és merőleges szárú szögek** tételét, az óramutatós szögszámítást és az **egyenletes megoldást**.`,
  },

  // ── 1. A szög fogalma, jelölése és részei (Minden szint) ──────────────────
  { type: 'section', title: 'A szög fogalma, jelölése és részei' },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Szög, csúcs és szárak',
    body: `Ha egy közös pontból két félegyenes indul ki, ezek egy **szöget** zárnak be egymással.
- A közös kezdőpont a szög **csúcsa**.
- A két félegyenes a szög két **szára**.
- A szöget a két szár közötti **nyílás** (elfordulás) nagysága jellemzi — a szárak rajzolt hossza nem változtatja meg a szög nagyságát!`,
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'A szög fogalma, jelölése és mértékegysége',
    body: `Egy közös $O$ pontból kiinduló két félegyenes (a szög **szárai**) a síkot két szögtartományra osztja. A közös kezdőpont a szög **csúcsa**.
- **Hárombetűs jelölés:** ha az egyik száron az $A$, a másikon a $B$ pont található, a szöget így írjuk: **$\\sphericalangle AOB$** vagy **$AOB\\sphericalangle$** — a **csúcs betűje mindig középen** áll!
- **Rövid jelölés:** görög kisbetűkkel ($\\alpha$ – alfa, $\\beta$ – béta, $\\gamma$ – gamma, $\\delta$ – delta).
- **Mértékegysége:** a **fok ($^\\circ$)**, amely a teljes körülfordulás $\\frac{1}{360}$ része.`,
  },
  {
    type: 'figure',
    figure: <AnglePartsFigure showNotation={true} />,
    caption: 'A szög részei: az O csúcs, az OA és OB szárak (félegyenesek), valamint a két szár közötti nyílás.',
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'A hosszabb szárú szöget nagyobbnak hisszük',
    wrong: `„A bal oldali szög szárai hosszabbak, ezért az a nagyobb szög!”`,
    why: `A félegyenesek végtelenül hosszan tovább képzelhetők, az ábrán csak egy darabjukat látjuk. A szög nagysága kizárólag attól függ, **mennyire nyílik szét** a két szár egymástól!`,
    right: `Mindig a két szár közötti **nyílást** hasonlítsd össze, ne a vonalak rajzolt hosszát!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <SingleAngleFigure
        ray1Deg={0}
        ray2Deg={52}
        arcLabel="?"
        showCornerHelper={true}
        armLength={95}
        color={EMERALD}
        secondAngle={{
          ray1Deg: 10,
          ray2Deg: 62,
          label: 'Ugyanakkora!',
          color: INDIGO,
          armLength: 56,
        }}
        ariaText="Szög összehasonlítása a derékszöggel és két azonos nyílású, de eltérő szárhosszú szög"
      />
    ),
    caption: 'Balra: a szaggatott sárga derékszögnél szűkebb a szög, tehát hegyesszög. Jobbra: rövidebb szárak mellett is ugyanakkora a nyílás!',
  },

  // ── 2. A szögek fajtái és a magyar derékszög-jelölés (Minden szint) ───────
  { type: 'section', title: 'A szögek fajtái és a magyar derékszög-jelölés' },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Hegyesszög, derékszög és tompaszög – próba papírsarokkal',
    body: `A legfontosabb viszonyítási szögünk a **derékszög** – pont akkora, mint egy téglalap vagy egy füzetlap sarka. A magyar iskolai hagyomány szerint a derékszöget **negyedkörívvel és a közepén egy ponttal** jelöljük!

| Szög fajtája | Milyen a nyílása? | Próba papírsarokkal |
|---|---|---|
| **Derékszög** | Pontosan olyan, mint a füzetlap sarka | A két szár pontosan a papír két élére esik |
| **Hegyesszög** | **Kisebb**, mint a derékszög (szűkebb) | A másik szár a papírlap belsejébe esik |
| **Tompaszög** | **Nagyobb**, mint a derékszög, de nem egyenes | A másik szár a papírlapon kívülre nyílik |`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <AngleTypesFigure
        mode="basic"
        hideDegrees={true}
        ariaText="Hegyesszög, derékszög negyedkörívvel és ponttal, valamint tompaszög"
      />
    ),
    caption: 'A derékszögnél szűkebb nyílás a hegyesszög, a tágabb nyílás a tompaszög. A derékszög jele a negyedkörív és a benne lévő pont.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <ShapeAnglesFigure
        points={[
          [60, 165],
          [190, 165],
          [190, 105],
          [270, 105],
          [270, 45],
          [60, 45],
        ]}
        corners={[
          { vertexIdx: 0, kind: 'right' },
          { vertexIdx: 1, kind: 'right' },
          { vertexIdx: 3, kind: 'right' },
          { vertexIdx: 4, kind: 'right' },
          { vertexIdx: 5, kind: 'right' },
        ]}
        ariaText="Lépcsős alakzat belső derékszögekkel"
      />
    ),
    caption: 'Egy L-alakú síkidomban a külső sarkoknál derékszögek vannak, a belső behajló sarok viszont nagyobb a derékszögnél.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'A szögek hét fajtája nagyságuk szerint',
    body: `| Szög neve | Nagysága | Jellemző tulajdonság |
|---|---|---|
| **Nullszög** | $\\alpha = 0^\\circ$ | A két szár pontosan egybeesik (nincs elfordulás). |
| **Hegyesszög** | $0^\\circ < \\alpha < 90^\\circ$ | Kisebb a derékszögnél. |
| **Derékszög** | $\\alpha = 90^\\circ$ | A teljesszög negyede; szárai merőlegesek (jele: **negyedkörív + pont**). |
| **Tompaszög** | $90^\\circ < \\alpha < 180^\\circ$ | Nagyobb a derékszögnél, de kisebb az egyenesszögnél. |
| **Egyenesszög** | $\\alpha = 180^\\circ$ | A két szár egyetlen egyenest alkot (ellentétes félegyenesek). |
| **Homorúszög** | $180^\\circ < \\alpha < 360^\\circ$ | Nagyobb az egyenesszögnél, de kisebb a teljesszögnél. |
| **Teljesszög** | $\\alpha = 360^\\circ$ | Egy teljes körülfordulás; a szárak körbeérve fedik egymást. |`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <AngleTypesFigure
        mode="full"
        ariaText="A szögek hat fő fajtája fokértékekkel"
      />
    ),
    caption: 'A szögek hat fő típusa a hegyesszögtől a teljesszögig. Figyeld meg a derékszög negyedkörív + pont jelölését!',
  },

  // ── 3. Szögmérés szögmérővel és szögbecslés (FELSO) ───────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Szögmérés szögmérővel és szögbecslés',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Szög leolvasása szögmérőről és gyors szögbecslés',
    body: `A szögmérő egy $0^\\circ$-tól $180^\\circ$-ig beosztott félkör. A pontos mérés lépései:
1. Helyezd a szögmérő **középpontját** pontosan a szög csúcsára!
2. Igazítsd a szögmérő $0^\\circ$-os egyenesét az egyik szárhoz!
3. Mindig arról a $0^\\circ$-ról kezdj el számolni, amelyikhez az első szár illeszkedik, és olvasd le, hány foknál metszi a skálát a másik szár!
4. **Ha egyik szár sem $0^\\circ$-on áll:** olvasd le mindkét szárhoz tartozó értéket ugyanarról a skáláról, és vedd a különbségüket ($\\lvert \\beta - \\alpha \\rvert$)!

**Hasznos támpontok szögbecsléshez:**
- $45^\\circ$ a derékszög fele; $30^\\circ$ a derékszög harmada; $60^\\circ$ a derékszög kétharmada; $135^\\circ = 90^\\circ + 45^\\circ$ (másfél derékszög).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <ProtractorFigure
        ray1Deg={0}
        ray2Deg={65}
        hideValue={false}
        ariaText="65 fokos szög leolvasása szögmérőn"
      />
    ),
    caption: 'Az egyik szár a 0°-on fekszik, a másik a 60° és 70° közötti felezőbeosztáson: a szög pontosan 65°.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <ProtractorFigure
        ray1Deg={25}
        ray2Deg={110}
        hideValue={false}
        ariaText="Nem nulláról induló szög leolvasása szögmérőn: 110 fok mínusz 25 fok egyenlő 85 fok"
      />
    ),
    caption: 'Ha egyik szár sem a 0°-on áll, ugyanarról a skáláról leolvasva kivonjuk őket: 110° − 25° = 85°.',
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Előbb becsülj szemre, utána olvass le!',
    body: `Mielőtt leolvasod a számot a szögmérőről, mindig döntsd el szemre, hogy a szög **hegyesszög** ($< 90^\\circ$) vagy **tompaszög** ($> 90^\\circ$)! Így sosem téveszted össze például az $50^\\circ$-ot és a $130^\\circ$-ot a két ellentétes skálán.`,
  },

  // ── 4. Fok és szögperc: átváltás és műveletek (FELSO) ────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Fok és szögperc: átváltás és műveletek',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Fok, szögperc és szögmásodperc',
    body: `Ha a foknál pontosabban akarunk szöget megadni, az időméréshez hasonlóan **hatvanas váltószámot** használunk:
- **$1^\\circ = 60'$** (egy fok egyenlő hatvan **szögperc**).
- **$1' = 60''$** (egy szögperc egyenlő hatvan **szögmásodperc**).
- Például $0{,}5^\\circ = 30'$, $0{,}25^\\circ = 15'$, és $2^\\circ 15' = 2 \\cdot 60' + 15' = 135'$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <DegreeMinuteScaleFigure />,
    caption: 'A fok és a szögperc közötti váltószám 60: kivonáskor 1 fokot 60 szögpercre bontunk fel.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Műveletek fokokkal és szögpercekkel',
    body: `- **Összeadás:** külön adjuk össze a fokokat és a szögperceket. Ha a szögpercek összege eléri vagy meghaladja a $60'$-et, minden $60'$-et **$1^\\circ$-ká váltunk át**!
  $$38^\\circ 45' + 24^\\circ 35' = 62^\\circ 80' = 63^\\circ 20'.$$
- **Kivonás (kölcsönvétel):** ha a kisebbítendőben kevesebb a szögperc, „kölcsönveszünk” $1^\\circ$-ot ($= 60'$):
  $$90^\\circ - 36^\\circ 25' = 89^\\circ 60' - 36^\\circ 25' = 53^\\circ 35'.$$
- **Szorzás és osztás:** szorzásnál külön szorozzuk a fokot és a szögpercet, majd átváltunk; osztásnál (pl. felezésnél) a maradék fokot szögpercre váltjuk ($55^\\circ : 2 = 54^\\circ 60' : 2 = 27^\\circ 30'$).`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Tízes (százas) váltószámmal számol szögpercnél',
    wrong: `„$180^\\circ - 42^\\circ 30' = 137^\\circ 70'$, mert $100 - 30 = 70$.”`,
    why: `Egy fok **nem $100'$, hanem $60'$**! Ha $100$-ból vonsz ki, $40'$ hibát ejtesz.`,
    right: `Írd át először $180^\\circ = 179^\\circ 60'$-re, és így vonj ki: $179^\\circ 60' - 42^\\circ 30' = \\mathbf{137^\\circ 30'}$!`,
  },

  // ── 5. Mellékszögek, kiegészítő szögek és csúcsszögek (FELSO) ─────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Mellékszögek, kiegészítő szögek és csúcsszögek',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Mellékszögek, csúcsszögek, pótszögek és kiegészítő szögek',
    body: `Ha két egyenes metszi egymást, a metszéspontnál négy szög keletkezik:
- **Mellékszögek:** két olyan közös csúcsú és közös szárú szög, amelyek másik két szára egy egyenest (egyenesszöget) alkot. **Összegük mindig $180^\\circ$!**
- **Csúcsszögek:** két metsző egyenesnél az egymással szemben fekvő szögpárok (száraik egymás meghosszabbításai). **A csúcsszögek mindig egyenlők!**
- **Kiegészítő szögek:** bármely két szög, amelyek összege $180^\\circ$ (akkor is, ha nem szomszédosak!).
- **Pótszögek:** bármely két szög, amelyek összege pontosan egy derékszög ($90^\\circ$).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <IntersectingAnglesFigure
        mode="cross"
        acuteDeg={52}
        labels={{ right: 'α', top: 'β', left: 'α', bottom: 'β' }}
        ariaText="Két metsző egyenes csúcsszögekkel és mellékszögekkel"
      />
    ),
    caption: 'A zöld szögek csúcsszögek (egyenlők: α), a pirosak szintén csúcsszögek (β). Egy zöld és egy piros szomszédos szög mellékszögpár: α + β = 180°.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Szögszámítás egyenesszögnél és közös csúcs körül',
    body: `- **Egyenes egyik oldalán sorakozó szögek:** egy egyenes valamely pontjából ugyanazon oldalra kiinduló félegyenesek által bezárt szögek összege **$180^\\circ$**.
- **Közös pont körüli szögek:** ha egy pontból több félegyenes indul ki minden irányba, a körülötte létrejövő szögek összege egy teljesszög, azaz **$360^\\circ$**.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <AngleCalculationDiagramFigure
        raysDeg={[0, 50, 140, 235]}
        sectors={[
          { startDeg: 0, endDeg: 50, label: '50°', color: EMERALD },
          { startDeg: 50, endDeg: 140, isRight: true, color: INDIGO },
          { startDeg: 140, endDeg: 235, label: '95°', color: AMBER },
          { startDeg: 235, endDeg: 360, label: 'α = 125°', color: ROSE, doubleArc: true },
        ]}
        ariaText="Közös csúcs körüli szögek összege 360 fok"
      />
    ),
    caption: 'Közös csúcs körül minden szög összege 360°: 50° + 90° + 95° + 125° = 360°.',
  },

  // ── 6. Párhuzamos egyenesek szelővel (NYOLCADIK — szigorú 6. o. izoláció) ─
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Párhuzamos egyenesek szelővel: egyállású, váltó- és társszögek',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha két **párhuzamos** egyenest ($e \\parallel f$) egy harmadik, ún. **szelő** ($m$) metsz, akkor a két metszéspontnál $4 + 4 = 8$ szög jön létre. Ha a szelő nem merőleges, pontosan **négy egyenlő hegyesszög** ($\\alpha$) és **négy egyenlő tompaszög** ($\\beta = 180^\\circ - \\alpha$) keletkezik.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egyállású, váltó- és kiegészítő társszögek (F-, Z- és C-szabály)',
    body: `| Szögpár neve | Hol helyezkednek el? | Alakzat-tipp | Összefüggés ($e \\parallel f$ esetén) |
|---|---|---|---|
| **Egyállású szögek** | A párhuzamosokhoz és a szelőhöz képest **ugyanabban a sarokban** (pl. mindkettő jobb felül) | **F-alak** | **Egyenlők** ($\\alpha = \\alpha'$) |
| **Váltószögek** | A szelő **ellenkező** oldalán, mindkettő belül (belső váltó) vagy kívül (külső váltó) | **Z-alak** | **Egyenlők** ($\\alpha = \\alpha'$) |
| **Társszögek (kiegészítő)** | A szelő **ugyanazon** oldalán, mindkettő a két párhuzamos között (belső) vagy kívül (külső) | **C-alak** | **Összegük $180^\\circ$** ($\\alpha + \\beta = 180^\\circ$) |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ParallelTransversalAnglesFigure
        transversalDeg={58}
        topLabels={{ tr: 'α', tl: 'β', bl: 'α', br: 'β' }}
        bottomLabels={{ tr: 'α', tl: 'β', bl: 'α', br: 'β' }}
        ariaText="Két párhuzamos egyenest metsző szelő nyolc szöge"
      />
    ),
    caption: 'Párhuzamos egyeneseknél minden kék (α) szög egyenlő egymással, minden piros (β) szög egyenlő egymással, és α + β = 180°.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Így kerüld el a keverést: nézd meg a két szög típusát!',
    body: `Ha biztos vagy benne, hogy $e \\parallel f$, egy szelő mentén keletkező bármely két szög között **csak két lehetőség** van:
- Ha mindkettő hegyesszög (vagy mindkettő tompaszög) $\\rightarrow$ **egyenlők**!
- Ha az egyik hegyesszög, a másik tompaszög $\\rightarrow$ az összegük **$180^\\circ$**!

*(Figyelem: ez a szabály **csak akkor igaz**, ha a két egyenes valóban **párhuzamos**! Ha nem párhuzamosak, az egyállású és a váltószögek nem egyenlők!)*`,
  },

  // ── 7. Párhuzamos és merőleges szárú szögek (NYOLCADIK) ──────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Párhuzamos és merőleges szárú szögek',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A párhuzamos és a merőleges szárú szögek tétele',
    body: `Két szöget **párhuzamos szárúnak** nevezünk, ha az egyik szög szárai páronként párhuzamosak a másik szög száraival; **merőleges szárúnak** pedig akkor, ha az egyik szög szárai páronként merőlegesek a másik szög száraira. Mindkét esetben ugyanaz a szép szabály igaz:
- A két szög **vagy egyenlő** ($\\alpha = \\beta$), **vagy kiegészítő szögek** ($\\alpha + \\beta = 180^\\circ$)!
- **Mikor melyik?**
  - Ha mindkét szög **hegyesszög** (vagy mindkettő **tompaszög**) $\\implies$ **egyenlők** ($\\alpha = \\beta$).
  - Ha az egyik **hegyesszög**, a másik **tompaszög** $\\implies$ **összegük $180^\\circ$** ($\\beta = 180^\\circ - \\alpha$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ParallelPerpArmsAnglesFigure />,
    caption: 'Párhuzamos (balra) és merőleges (jobbra) szárú szögek esetén mindkét hegyesszög egyenlő: α = β.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mikor kell két választ adni?',
    body: `Ha egy szöveges feladat csak annyit mond, hogy *„egy $54^\\circ$-os szöggel merőleges szárú szög mekkora lehet?”* (és nem mondja meg, hogy hegyes-e vagy tompa), akkor **két válasz** is helyes: **$54^\\circ$** és **$180^\\circ - 54^\\circ = 126^\\circ$**!`,
  },

  // ── 8. Óramutatók által bezárt szögek (Minden szint) ─────────────────────
  { type: 'section', title: 'Óramutatók által bezárt szögek' },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Szögek az óralapon egész órakor',
    body: `Az óralap nagyon jól mutatja a szögek fajtáit. **Egész órakor** a nagymutató felfelé, a $12$-esre mutat:
- **$3$ órakor** és **$9$ órakor** a két mutató pontosan **derékszöget** zár be (a számlap negyedrészét fogja közre).
- **$1$ órakor** és **$2$ órakor** (valamint **$10$** és **$11$ órakor**) a kisebbik közrezárt szög **hegyesszög**.
- **$4$ órakor** és **$5$ órakor** (valamint **$7$** és **$8$ órakor**) a kisebbik közrezárt szög **tompaszög**.`,
  },
  {
    type: 'figure',
    figure: (
      <ClockAngleFigure
        hour={3}
        minute={0}
        showRightAngleMark={true}
        ariaText="Óralap 3 órakor derékszöggel"
      />
    ),
    caption: '3 órakor (és 9 órakor) a nagymutató és a kismutató pontosan derékszöget zár be.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Szögszámítás az óralapon fokokban (egész, fél és tetszőleges perc)',
    body: `A teljes óralap egy $360^\\circ$-os teljesszög, amelyet a számok $12$ egyenlő óraközre osztanak:
- **Egy óraköz:** $\\frac{360^\\circ}{12} = \\mathbf{30^\\circ}$ (pl. $4$ órakor $4 \\cdot 30^\\circ = 120^\\circ$, $5$ órakor $5 \\cdot 30^\\circ = 150^\\circ$).
- **A percmutató sebessége:** $1$ perc alatt $\\frac{360^\\circ}{60} = \\mathbf{6^\\circ}$-ot fordul el.
- **Az óramutató sebessége:** $1$ óra alatt $30^\\circ$-ot, ezért $1$ perc alatt $\\frac{30^\\circ}{60} = \\mathbf{0{,}5^\\circ}$-ot mozdul el!
- **Általános módszer $H$ óra $M$ percre:** mérd mindkét mutató elfordulását a $12$-estől az óramutató járásával megegyező irányban:
  - Óramutató helyzete: $30H + 0{,}5M$ fok.
  - Percmutató helyzete: $6M$ fok.
  - A kettő különbsége: $\\lvert 30H - 5{,}5M \\rvert$. Ha ez nagyobb, mint $180^\\circ$, a kisebbik szöghöz vond ki $360^\\circ$-ból!`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'A fél órás állásnál az óramutató mozgásának elfelejtése',
    wrong: `„$2:30$-kor az óramutató a $2$-esen, a percmutató a $6$-oson áll, így a szögük $4 \\cdot 30^\\circ = 120^\\circ$.”`,
    why: `Miközben a percmutató megtette a fél kört a $6$-osig, az óramutató is továbbhaladt a $2$-es és a $3$-as **feléig** ($30 \\cdot 0{,}5^\\circ = 15^\\circ$-ot)!`,
    right: `A $2$-es és $6$-os közti $120^\\circ$-ból le kell vonni az óramutató $15^\\circ$-os elmozdulását: $120^\\circ - 15^\\circ = \\mathbf{105^\\circ}$.`,
  },

  // ── 9. Szögpáros feladatok egyenlettel és ellenőrzés (FELSO) ─────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Szögpáros feladatok egyenlettel és ellenőrzés',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Arányos és különbséges szögfeladatok megoldása',
    body: `A felvételin gyakran nem adják meg közvetlenül az egyik szöget, hanem csak két szög **arányát** vagy **különbségét**:
1. **Arányos felosztás** (pl. két mellékszög aránya $2 : 7$):
   - Jelöld a szögeket $2x$-szel és $7x$-szel!
   - Írd fel az összegüket: $2x + 7x = 180^\\circ \\implies 9x = 180^\\circ \\implies x = 20^\\circ$.
   - A két szög: $2 \\cdot 20^\\circ = 40^\\circ$ és $7 \\cdot 20^\\circ = 140^\\circ$.
2. **Különbséges vagy többszörösös kapcsolat** (pl. két pótszög közül a nagyobbik $18^\\circ$-kal nagyobb a kisebbiknél):
   - Jelöld a kisebbiket $\\alpha$-val, a nagyobbikat $\\alpha + 18^\\circ$-kal!
   - A pótszögek összege $90^\\circ$: $\\alpha + (\\alpha + 18^\\circ) = 90^\\circ \\implies 2\\alpha = 72^\\circ \\implies \\alpha = 36^\\circ$, a másik $54^\\circ$.`,
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Gyors visszaellenőrzés minden szögszámítás végén',
    body: `Ha kiszámoltad a keresett szögeket, mindig végezz el két villámellenőrzést:
1. **Összegpróba:** pótszögeknél $90^\\circ$-ot, mellékszögeknél és egyenes egyik oldalán $180^\\circ$-ot, pont körül $360^\\circ$-ot kapsz-e?
2. **Szövegpróba:** teljesül-e a feladatban megadott arány, különbség vagy többszörös (pl. valóban $54^\\circ - 36^\\circ = 18^\\circ$)?`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Gyors önellenőrzés ────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik időpontban zár be **derékszöget** a két óramutató?`,
        levels: NEGYEDIK,
        options: ['$2$ órakor', '$3$ órakor', '$5$ órakor'],
        correct: 1,
        feedback: `$3$ órakor a nagymutató felfelé ($12$-es), a kismutató jobbra ($3$-as) mutat — ez pontosan a számlap negyede, azaz **derékszög**.`,
      },
      {
        question: `Egy szög nyílása **nagyobb** a derékszögnél, de még nem egyenes vonal. Milyen szög ez?`,
        levels: NEGYEDIK,
        options: ['Hegyesszög', 'Derékszög', 'Tompaszög'],
        correct: 2,
        feedback: `A derékszögnél nagyobb (tágabb) nyílású szög a **tompaszög**.`,
      },
      {
        question: `Hány derékszög található egy téglalap belsejében?`,
        levels: NEGYEDIK,
        options: ['$2$', '$3$', '$4$'],
        correct: 2,
        feedback: `A téglalapnak $4$ csúcsa van, és mind a $4$ sarkánál derékszög található.`,
      },
      {
        question: `Mennyi $90^\\circ - 32^\\circ 15'$?`,
        levels: FELSO,
        options: ['$57^\\circ 45\'$', '$58^\\circ 45\'$', '$57^\\circ 85\'$'],
        correct: 0,
        feedback: `A $90^\\circ$-ot átírjuk $89^\\circ 60'$-re, majd kivonunk: $89^\\circ - 32^\\circ = 57^\\circ$ és $60' - 15' = 45'$, tehát **$57^\\circ 45'$**.`,
      },
      {
        question: `Két metsző egyenes egyik szöge $64^\\circ$. Hány fokos a vele szemközti **csúcsszög** és a mellette lévő **mellékszög**?`,
        levels: FELSO,
        options: [
          'Csúcsszög: $64^\\circ$, mellékszög: $116^\\circ$',
          'Csúcsszög: $116^\\circ$, mellékszög: $64^\\circ$',
          'Csúcsszög: $64^\\circ$, mellékszög: $26^\\circ$',
        ],
        correct: 0,
        feedback: `A csúcsszögek egyenlők ($64^\\circ$), a mellékszög pedig $180^\\circ$-ra egészíti ki: $180^\\circ - 64^\\circ = 116^\\circ$.`,
      },
      {
        question: `Két párhuzamos egyenest metsz egy szelő. Az egyik belső szög $72^\\circ$. Hány fokos a vele azonos oldalon lévő belső **társszög (kiegészítő szög)**?`,
        levels: NYOLCADIK,
        options: ['$72^\\circ$', '$108^\\circ$', '$18^\\circ$'],
        correct: 1,
        feedback: `Két párhuzamos egyenesnél a szelő azonos oldalán fekvő belső társszögek összege $180^\\circ$: $180^\\circ - 72^\\circ = 108^\\circ$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön, hogyan hasonlítjuk össze a szögeket, és hogyan számoljuk meg a derékszögeket óralapokon és alakzatokban!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Gyakorolj tovább a Kidolgozott feladatok fülön szögmérős, fok–szögperces, óralapos, valamint csúcs- és mellékszöges példákkal!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Lépj át a Kidolgozott feladatok fülre, ahol párhuzamos egyeneses, merőleges szárú, óramutatós és egyenletes felvételi szögszámítási feladatokat találsz!`,
  },
];
