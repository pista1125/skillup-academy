import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleCalculationDiagramFigure,
  AngleTypesFigure,
  ClockAngleFigure,
  IntersectingAnglesFigure,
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
  `**Szögmérő és óralap:** a szögmérőn mindig figyelj arra, melyik skáláról ($0^\\circ$-tól indulva) olvasod le a szöget; az óralapon két szomszédos szám közötti osztás $\\frac{360^\\circ}{12} = 30^\\circ$.`,
  `**Mellékszögek:** közös szárú, egymást egyenesszöggé ($180^\\circ$) kiegészítő szögek, összegük mindig $180^\\circ$.`,
  `**Csúcsszögek és teljes szög:** két metsző egyenesnél a szemközti csúcsszögek **egyenlők**; egy pont körüli szögek összege mindig $360^\\circ$.`,
];

const SUMMARY_NYOLCADIK = [
  `**Szögpárok két metsző egyenesnél:** a **csúcsszögek** egyenlők, a **mellékszögek** összege $180^\\circ$, a **pótszögek** összege $90^\\circ$.`,
  `**Párhuzamos egyeneseket metsző szelő ($e \\parallel f$):** az **egyállású szögek** („F”-helyzet) és a **váltószögek** („Z”-helyzet) **egyenlők**; a **kiegészítő szögek** (belső/külső társszögek, „C”-helyzet) összege **$180^\\circ$**.`,
  `**Kétféle szögméret szabálya:** két párhuzamos egyenest metsző szelőnél összesen csak kétféle szögérték szerepel ($\\alpha$ és $180^\\circ - \\alpha$, ha a szelő nem merőleges).`,
  `**Szögszámítás egyenlettel:** ha a szögek közti összefüggés arányban vagy különbségben adott (pl. $2 : 3$ vagy $\\beta = \\alpha + 24^\\circ$), vezess be ismeretlent ($x$), és írd fel a $180^\\circ$-os vagy $360^\\circ$-os egyenletet!`,
];

/**
 * 7.2 Szögek és szögpárok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szogekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A mindennapi életben mindenütt találkozunk szögekkel: ilyen a kinyitott olló, a füzet sarka, egy háztető csúcsa vagy az óra két mutatója közötti nyílás. A 4. osztályos felvételin a szögek nevét (**hegyesszög, derékszög, tompaszög**) kell biztosan felismerned, össze kell hasonlítanod őket a derékszöggel, és meg kell számolnod a derékszögeket az óralapon vagy különböző alakzatokban.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a szögek világa kiegészül a **pontos fokmértékkel**: megismered az egyenesszöget, a homorúszöget és a teljesszöget, gyakorolod a **szögmérővel való leolvasást** és az óramutatók szögének kiszámítását, valamint két metsző egyenesnél megismerkedsz a **csúcsszögek** és **mellékszögek** tulajdonságaival.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a szögszámítás az egyik leggyakoribb biztos pontszerző témakör. Ehhez az alapfokú szögpárok (**csúcs-, mellék- és pótszögek**) mellett magabiztosan kell alkalmaznod a **párhuzamos egyeneseket metsző szelő** szögpárjait (**egyállású, váltó- és kiegészítő szögek**), és fel kell tudnod állítani egyszerű egyenleteket az ismeretlen szögekre.`,
  },

  // ── 1. A szög fogalma és a szögek fajtái (Minden szint) ──────
  { type: 'section', title: 'A szög fogalma és a szögek fajtái' },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Szög, csúcs és szárak',
    body: `Ha egy közös pontból két félegyenes indul ki, ezek egy **szöget** zárnak be egymással.
- A közös kezdőpont a szög **csúcsa**.
- A két félegyenes a szög két **szára**.
- A szöget a két szár közötti **nyílás** (elfordulás) nagysága jellemzi.`,
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Hegyesszög, derékszög és tompaszög',
    body: `A legfontosabb viszonyítási szögünk a **derékszög** – pont akkora, mint egy téglalap vagy egy füzetlap sarka. A derékszöget a rajzokon egy **negyedkörívvel és a közepén egy ponttal** jelöljük.

| Szög fajtája | Milyen a nyílása? | Hétköznapi példa |
|---|---|---|
| **Derékszög** | Pontosan olyan, mint a füzetlap vagy a négyzetháló sarka | A szekrény vagy a könyv sarka |
| **Hegyesszög** | **Kisebb**, mint a derékszög (szűkebb a nyílása) | Egy enyhén szétnyitott olló két szára |
| **Tompaszög** | **Nagyobb**, mint a derékszög, de még nem egyenes vonal | Egy hátradöntött nyugágy támlája |`,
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
    type: 'definition',
    levels: FELSO,
    term: 'A szög fogalma, jelölése és mértékegysége',
    body: `Egy közös $O$ pontból kiinduló két félegyenes (a szög **szárai**) a síkot két szögtartományra osztja. A közös kezdőpont a szög **csúcsa**. Ha az egyik száron az $A$, a másikon a $B$ pont található, a szöget így jelöljük: $\\sphericalangle AOB$ vagy $AOB\\sphericalangle$ (a csúcs betűje mindig középen áll!), röviden görög kisbetűvel ($\\alpha, \\beta, \\gamma, \\delta$).

A szögek mérésének alapegysége a **fok ($^\\circ$)**, amely a teljes fordulat $\\frac{1}{360}$ része. A **derékszöget** a rajzokon hagyományosan **negyedkörívvel és a közepén egy ponttal** jelöljük.`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'A szögek fajtái nagyságuk szerint',
    body: `| Szög neve | Nagysága | Jellemző tulajdonság |
|---|---|---|
| **Nullszög** | $\\alpha = 0^\\circ$ | A két szár pontosan egybeesik (nincs elfordulás). |
| **Hegyesszög** | $0^\\circ < \\alpha < 90^\\circ$ | Kisebb a derékszögnél. |
| **Derékszög** | $\\alpha = 90^\\circ$ | A teljes szög negyede; szárai merőlegesek egymásra. |
| **Tompaszög** | $90^\\circ < \\alpha < 180^\\circ$ | Nagyobb a derékszögnél, de kisebb az egyenesszögnél. |
| **Egyenesszög** | $\\alpha = 180^\\circ$ | A két szár egyetlen egyenest alkot (ellentétes félegyenesek). |
| **Homorúszög** | $180^\\circ < \\alpha < 360^\\circ$ | Nagyobb az egyenesszögnél, de kisebb a teljes szögnél. |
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

  // ── 2. Szögek összehasonlítása a derékszöggel (4. osztály) ────
  {
    type: 'section',
    title: 'Szögek összehasonlítása a derékszöggel',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Hogyan vizsgáld meg, mekkora egy szög?',
    body: `Ha ránézésre bizonytalan vagy benne, hogy egy szög derékszög-e, használj egy **papírsarkot** (például egy téglalap alakú papírlap sarkát) vagy egy derékszögű vonalzót:
1. Illeszd a papír egyik élét pontosan a szög egyik szárára, a csúcsát pedig a szög csúcsára!
2. Nézd meg, merre halad a szög másik szára:
   - Ha **pontosan a papír másik élére** esik $\\rightarrow$ **derékszög**.
   - Ha a papírlap **belsejébe** esik (befedi a papír) $\\rightarrow$ **hegyesszög**.
   - Ha a papírlapon **kívülre** nyílik $\\rightarrow$ **tompaszög**.`,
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
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'A hosszabb szárú szöget nagyobbnak hisszük',
    wrong: `„A jobb oldali szög szárai hosszabbak, ezért az a nagyobb szög!”`,
    why: `A félegyenesek végtelenül hosszan tovább képzelhetők, az ábrán csak egy darabjukat látjuk. A szög nagysága kizárólag attól függ, **mennyire nyílik szét** a két szár egymástól!`,
    right: `Mindig a két szár közötti **nyílást** hasonlítsd össze, ne a vonalak rajzolt hosszát!`,
  },

  // ── 3. Derékszög az óralapon és a síkidomokban (4. osztály) ───
  {
    type: 'section',
    title: 'Derékszög az óralapon és a síkidomokban',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Óramutatók és síkidomok szögei',
    body: `Az óralap nagyon jól mutatja a szögek fajtáit:
- **Egész órakor** a nagymutató felfelé, a $12$-esre mutat:
  - **$3$ órakor** és **$9$ órakor** a két mutató pontosan **derékszöget** zár be (a számlap negyedrészét fogja közre).
  - **$1$ órakor** és **$2$ órakor** (valamint **$10$** és **$11$ órakor**) a kisebbik közrezárt szög **hegyesszög**.
  - **$4$ órakor** és **$5$ órakor** (valamint **$7$** és **$8$ órakor**) a kisebbik közrezárt szög **tompaszög**.

**Alakzatokban:**
- A **négyzet** és a **téglalap** mind a $4$ sarka **derékszög**.
- Egy **derékszögű háromszögben** pontosan $1$ derékszög van, a másik kettő hegyesszög.
- Egy téglalapba vagy L-alakú sokszögbe rajzolt lépcsős töröttvonalnál a függőleges és vízszintes szakaszok találkozásánál mindig **derékszög** keletkezik!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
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

  // ── 4. Szögek mérése szögmérővel és az óramutatók szöge (6–8. o.) ─
  {
    type: 'section',
    title: 'Szögek mérése szögmérővel és az óramutatók szöge',
    levels: FELSO,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Szög leolvasása szögmérőről',
    body: `A szögmérő egy $0^\\circ$-tól $180^\\circ$-ig beosztott félkör. A pontos mérés menete:
1. Helyezd a szögmérő **középpontját** pontosan a szög csúcsára!
2. Igazítsd a szögmérő $0^\\circ$-os egyenesét az egyik szárhoz!
3. Mindig arról a $0^\\circ$-ról kezdj el számolni, amelyikhez az első szár illeszkedik, és olvasd le, hány foknál metszi a skálát a másik szár!
4. **Ha egyik szár sem $0^\\circ$-on áll:** olvasd le mindkét szárhoz tartozó értéket ugyanarról a skáláról, és vedd a különbségüket ($\\lvert \\beta - \\alpha \\rvert$)!

*Gyors ellenőrzés:* mindig nézd meg szemre, hogy a szög **hegyesszög** ($< 90^\\circ$) vagy **tompaszög** ($> 90^\\circ$) — így sosem kevered össze például a $50^\\circ$-ot és a $130^\\circ$-ot!`,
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
    type: 'rule',
    levels: FELSO,
    title: 'Szögek az óralapon fokokban',
    body: `A teljes óralap egy $360^\\circ$-os teljesszög, amelyet a számok $12$ egyenlő részre osztanak:
- **Két szomszédos szám közötti szög:** $\\frac{360^\\circ}{12} = 30^\\circ$.
- **Egész órakor:** például $4$ órakor $4$ óraköz van a két mutató között, így a kisebbik szög $4 \\cdot 30^\\circ = 120^\\circ$; $5$ órakor $5 \\cdot 30^\\circ = 150^\\circ$.
- **A percmutató $1$ perc alatt:** $\\frac{360^\\circ}{60} = 6^\\circ$-ot fordul el.
- **Az óramutató $1$ óra alatt** $30^\\circ$-ot, ezért **$1$ perc alatt** $\\frac{30^\\circ}{60} = 0{,}5^\\circ$-ot mozdul el! (Például fél $3$-kor, azaz $2:30$-kor az óramutató pontosan félúton jár a $2$-es és a $3$-as között!)`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'A fél órás állásnál az óramutató mozgásának elfelejtése',
    wrong: `„$2:30$-kor az óramutató a $2$-esen, a percmutató a $6$-oson áll, így a szögük $4 \\cdot 30^\\circ = 120^\\circ$.”`,
    why: `Miközben a percmutató megtette a fél kört a $6$-osig, az óramutató is továbbhaladt a $2$-es és a $3$-as **feléig** ($15^\\circ$-ot)!`,
    right: `A $2$-es és $6$-os közti $120^\\circ$-ból le kell vonni az óramutató $15^\\circ$-os elmozdulását: $120^\\circ - 15^\\circ = 105^\\circ$.`,
  },

  // ── 5. Csúcsszögek, mellékszögek és a teljes szög (6–8. o.) ──
  {
    type: 'section',
    title: 'Csúcsszögek, mellékszögek és a teljes szög',
    levels: FELSO,
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Mellékszögek, csúcsszögek és pótszögek',
    body: `Ha két egyenes metszi egymást, a metszéspontnál négy szög keletkezik:
- **Mellékszögek:** két olyan közös csúcsú és közös szárú szög, amelyek másik két szára egy egyenest (egyenesszöget) alkot. **Összegük mindig $180^\\circ$!**
- **Csúcsszögek:** két metsző egyenesnél az egymással szemben fekvő szögpárok (száraik egymás meghosszabbításai). **A csúcsszögek mindig egyenlők!**
- **Pótszögek:** két olyan szög, amelyek összege pontosan egy derékszög ($90^\\circ$).`,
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
- **Közös pont körüli szögek:** ha egy pontból több félegyenes indul ki minden irányba, a körülötte létrejövő szögek összege egy teljes szög, azaz **$360^\\circ$**.`,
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

  // ── 6. Párhuzamos egyenesek szögpárjai (8. osztály) ──────────
  {
    type: 'section',
    title: 'Párhuzamos egyenesek szögpárjai',
    levels: NYOLCADIK,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha két **párhuzamos** egyenest ($e \\parallel f$) egy harmadik, ún. **szelő** ($m$) metsz, akkor a két metszéspontnál $4 + 4 = 8$ szög jön létre. Ha a szelő nem merőleges, pontosan **négy egyenlő hegyesszög** ($\\alpha$) és **négy egyenlő tompaszög** ($\\beta = 180^\\circ - \\alpha$) keletkezik.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egyállású, váltó- és kiegészítő szögek (F-, Z- és C-szabály)',
    body: `| Szögpár neve | Hol helyezkednek el? | Alakzat-tipp | Összefüggés ($e \\parallel f$ esetén) |
|---|---|---|---|
| **Egyállású szögek** | A párhuzamosokhoz és a szelőhöz képest **ugyanabban a sarokban** (pl. mindkettő jobb felül) | **F-alak** | **Egyenlők** ($\\alpha = \\alpha'$) |
| **Váltószögek** | A szelő **ellenkező** oldalán, mindkettő belül (belső váltó) vagy kívül (külső váltó) | **Z-alak** | **Egyenlők** ($\\alpha = \\alpha'$) |
| **Kiegészítő (társ-) szögek** | A szelő **ugyanazon** oldalán, mindkettő a két párhuzamos között (belső) vagy kívül (külső) | **C-alak** | **Összegük $180^\\circ$** ($\\alpha + \\beta = 180^\\circ$) |`,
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

  // ── Összefoglaló kártyák ───────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Gyors önellenőrzés ─────────────────────────────────────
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
        question: `Egy szög nagysága $135^\\circ$. Melyik fajtába tartozik?`,
        levels: FELSO,
        options: ['Hegyesszög', 'Tompaszög', 'Homorúszög'],
        correct: 1,
        feedback: `Mivel $90^\\circ < 135^\\circ < 180^\\circ$, a szög **tompaszög**.`,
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
        question: `Két párhuzamos egyenest metsz egy szelő. Az egyik belső szög $72^\\circ$. Hány fokos a vele azonos oldalon lévő belső **kiegészítő (társ-) szög**?`,
        levels: NYOLCADIK,
        options: ['$72^\\circ$', '$108^\\circ$', '$18^\\circ$'],
        correct: 1,
        feedback: `Két párhuzamos egyenesnél a szelő azonos oldalán fekvő belső kiegészítő szögek összege $180^\\circ$: $180^\\circ - 72^\\circ = 108^\\circ$.`,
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
    body: `Gyakorolj tovább a Kidolgozott feladatok fülön szögmérős, óralapos, valamint csúcs- és mellékszöges példákkal!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Lépj át a Kidolgozott feladatok fülre, ahol párhuzamos egyeneses, arányos és egyenletes felvételi szögszámítási feladatokat találsz!`,
  },
];
