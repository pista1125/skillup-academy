import type { ExamType, LessonBlock } from '../../../types';
import {
  CollinearPointsFigure,
  DistancePointLineFigure,
  LineRaySegmentFigure,
  LocusBandsFigure,
  ParallelDistanceFigure,
  ParallelPerpendicularGridFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Pont:** egyetlen hely a lapon vagy négyzethálón, nincs hosszúsága és szélessége. Nagy nyomtatott betűvel jelöljük (például $P$, $A$, $B$).`,
  `**Egyenes, félegyenes, szakasz:** az **egyenes** mindkét irányba végtelen, a **félegyenes** egy kezdőpontból indul és egy irányba végtelen, a **szakasz** pedig két végpont közötti, mérhető rész.`,
  `**Párhuzamos egyenesek:** ugyanabban a síkban futnak, és bármeddig meghosszabbítva sem metszik egymást (mint a vonatsínek vagy a négyzetháló vízszintes rácsvonalai).`,
  `**Merőleges egyenesek:** olyan metsző egyenesek, amelyek derékszögben (mint a füzetlap vagy a négyzetháló sarka) találkoznak egymással.`,
];

const SUMMARY_HATODIK = [
  `**Alapfogalmak és jelölések:** pont ($A, B$), egyenes ($e, f$), $AB$ szakasz (hossza mérhető, $AB = 4\\text{ cm}$), $OP$ félegyenes ($O$ a kezdőpont, ezért $OP$ és $PO$ különböző!).`,
  `**Illeszkedés és relációk:** $P \\in e$ ($P$ rajta van $e$-n), $Q \\notin e$ ($Q$ nincs rajta $e$-n); párhuzamos egyenesek: $e \\parallel f$; merőleges egyenesek: $g \\perp h$.`,
  `**Pont és egyenes távolsága:** egy $P$ pont és egy $e$ egyenes távolsága a $P$-ből az $e$-re bocsátott **merőleges szakasz hossza** ($PT$), amely mindig a legrövidebb az $e$-hez vezető szakaszok közül.`,
  `**Szerkesztési elv:** merőlegest derékszögű vonalzóval (egyik befogóját az egyenesre illesztve), párhuzamost pedig két vonalzóval (egyik vonalzót a másik mentén elcsúsztatva) rajzolunk.`,
];

const SUMMARY_NYOLCADIK = [
  `**Jelölések és összeszámolás:** egy egyenesen fekvő $n$ pont $\\dfrac{n(n-1)}{2}$ szakaszt és $2n$ félegyenest határoz meg (minden pontból balra és jobbra is indul egy-egy félegyenes).`,
  `**Párhuzamos és merőleges tulajdonságok:** ha $e \\parallel f$ és $g \\perp e$, akkor $g \\perp f$ is teljesül; ha két egyenes ugyanarra az egyenesre merőleges, akkor egymással párhuzamosak.`,
  `**Párhuzamos egyenesek távolsága:** két párhuzamos egyenes távolsága a közös merőlegesük által kimetszett szakasz hossza, amely az egyenesek mentén mindenütt ugyanakkora.`,
  `**Egyszerű ponthalmazok:** adott $O$ ponttól $r$ távolságra lévő pontok egy **$O$ középpontú, $r$ sugarú kört**, adott $e$ egyenestől $d$ távolságra lévő pontok pedig az $e$ két oldalán futó **két párhuzamos egyenest** ($f_1 \\parallel e$, $f_2 \\parallel e$) alkotnak.`,
];

/**
 * 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák.
 */
export const alapfogalmakTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A geometria minden rajza és alakzata ugyanazokból az építőelemekből áll: **pontokból**, **egyenesekből**, **félegyenesekből** és **szakaszokból**. A 4. osztályos felvételin biztosan felismered őket négyzethálón és hétköznapi tárgyakon is, és meg tudod állapítani, mikor **párhuzamos** vagy **merőleges** két vonal.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már fontos a pontos **geometriai jelölés** ($AB$, $e \\parallel f$, $g \\perp h$), a **pont és egyenes távolsága** (a merőleges szakasz hossza), valamint az is, hogyan rajzolunk pontosan párhuzamos és merőleges egyeneseket derékszögű vonalzó segítségével.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az alapfogalmak nemcsak definícióként jelennek meg, hanem **összeszámolási feladatokban** (egy egyenes pontjai hány szakaszt és félegyenest határoznak meg), **távolságfeladatokban** (pont–egyenes és két párhuzamos közti állandó távolság), illetve **egyszerű ponthalmazok metszéspontjainak** meghatározásában.`,
  },

  // ── 1. Pont, egyenes, félegyenes és szakasz (Minden szint) ───────────────
  { type: 'section', title: 'Pont, egyenes, félegyenes és szakasz' },
  {
    type: 'definition',
    term: 'Pont',
    body: `A geometria legegyszerűbb alapeleme: csupán egy **helyet** jelöl a síkon. Nincs hosszúsága, szélessége vagy vastagsága. Általában apró ponttal vagy kis kereszttel rajzoljuk, és **nagy nyomtatott betűvel** nevezzük el (például $P$, $A$, $B$).`,
  },
  {
    type: 'definition',
    term: 'Egyenes, félegyenes és szakasz',
    body: `- **Egyenes:** egyenes vonal, amely **mindkét irányban a végtelenbe nyúlik**, nincs sem kezdőpontja, sem végpontja. Kis betűvel jelöljük (például $e$, $f$).
- **Félegyenes:** egy egyenes olyan része, amelynek van egy **kezdőpontja**, és ettől kezdve **egy irányban a végtelenbe tart** (például mint egy zseblámpa fénycsóvája).
- **Szakasz:** egy egyenes két pontja közötti, mindkét oldalon **lezárt** része. Van kezdő- és végpontja is, ezért a **hossza lemérhető**.`,
  },
  {
    type: 'figure',
    figure: <LineRaySegmentFigure mode="compare" />,
    caption: 'A pontnak nincs kiterjedése; az egyenes mindkét, a félegyenes egy irányba végtelen; a szakasz hossza mérhető.',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Így különböztesd meg őket egy pillanat alatt!',
    body: `Képzelj el egy hosszú, nyílegyenes vasúti pályát:
- Ha egy kicsi állomást jelölsz meg a térképen: az egy **pont**.
- Ha az egyenes sín mindkét irányba végtelenül tovább fut: az az **egyenes** (hossza nem mérhető!).
- Ha egy állomástól elindulsz az egyik irányba, és sosem állsz meg: az a **félegyenes**.
- Ha két állomás közötti útszakaszt méred le: az a **szakasz** (ennek van pontos hossza).`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Pontos jelölések és szabályok',
    body: `| Fogalom | Rajzi kép | Szokásos jelölés | Hossza mérhető? |
|---|---|---|---|
| **Pont** | kis pont vagy kereszt | nagybetű: $A, B, P$ | nincs kiterjedése |
| **Egyenes** | mindkét irányban folytatódik | kisbetű: $e, f$ vagy két pontjával | **nem** (végtelen) |
| **Félegyenes** | $O$ kezdőpontból indul, $P$ felé tart | $OP$ félegyenes (első a kezdőpont!) | **nem** (egyfelé végtelen) |
| **Szakasz** | $A$ és $B$ végpont közti rész | $AB$ szakasz (hossza: $AB = 5\\text{ cm}$) | **igen** (véges) |

- Ha a $P$ pont rajta van az $e$ egyenesen: **$P \\in e$**. Ha nincs rajta: **$Q \\notin e$**.
- Két különböző pont pontosan **egy egyenest** határoz meg ($A$-n és $B$-n át csak egyetlen egyenes húzható).`,
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Vigyázz a félegyenes sorrendjére!',
    body: `Az **$AB$ szakasz** és a **$BA$ szakasz** ugyanazt a szakaszt jelenti, mert a két végpont között fekszik. Viszont az **$AB$ félegyenes** ($A$-ból indul és $B$ felé halad) és a **$BA$ félegyenes** ($B$-ből indul és $A$ felé halad) **két különböző félegyenes**!`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Szakaszok és félegyenesek száma egy egyenesen fekvő n pont esetén',
    body: `Ha egy egyenesen kijelölünk $n$ darab különböző pontot:
- **Félegyenesek száma:** minden egyes pont két irányba indít egy-egy félegyenest (balra és jobbra), tehát összesen **$2n$** különböző félegyenes keletkezik.
- **Szakaszok száma:** bármely két pont meghatároz egy szakaszt, így a szakaszok száma
  $$\\frac{n \\cdot (n - 1)}{2}.$$
Például $4$ pont esetén $2 \\cdot 4 = 8$ félegyenes és $\\frac{4 \\cdot 3}{2} = 6$ szakasz jön létre.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CollinearPointsFigure labels={['A', 'B', 'C', 'D']} title="Négy pont egy egyenesen: 6 szakasz és 8 félegyenes" />,
    caption: 'Az A, B, C, D pontok közötti szakaszok: AB, AC, AD, BC, BD, CD (összesen 6 darab).',
  },
  {
    type: 'mistake',
    title: 'Összekeveri a lerajzolt egyenest a szakasszal',
    wrong: `„A füzetben az $e$ egyenes csak $6\\text{ cm}$ hosszú, tehát rövidebb, mint a $8\\text{ cm}$-es szakasz.”`,
    why: `Papírra sosem tudjuk lerajzolni a végtelen egyenest teljes hosszában, csak egy darabját mutatjuk meg. Ettől még maga az **egyenes végtelen**!`,
    right: `Egy egyenesnek és egy félegyenesnek **nincs véges hossza**, csak a **szakasz** hosszát lehet összehasonlítani vagy megmérni.`,
  },

  // ── 2. Párhuzamos és merőleges egyenesek (Minden szint) ──────────────────
  { type: 'section', title: 'Párhuzamos és merőleges egyenesek' },
  {
    type: 'definition',
    term: 'Párhuzamos egyenesek',
    body: `Két egyenes a síkon **párhuzamos**, ha nincs közös pontjuk (bármeddig meghosszabbítjuk őket, **sosem metszik egymást**), vagy teljesen egybeesnek. Egy irányba haladnak, és a távolságuk végig ugyanannyi.`,
  },
  {
    type: 'definition',
    term: 'Merőleges egyenesek',
    body: `Két metsző egyenes **merőleges** egymásra, ha pontosan **derékszögben** metszik egymást — vagyis a négy létrejövő sarok egyforma, éppen olyan, mint a négyzet vagy a füzetlap sarka.`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelPerpendicularGridFigure
        title="Párhuzamos (e, f) és merőleges (g, h) egyenesek négyzethálón"
        footer="Az e és f egyenes nem metszi egymást (párhuzamosak); g és h derékszögben találkoznak (merőlegesek)."
      />
    ),
    caption: 'A derékszöget a magyar iskolai hagyomány szerint negyedkörívvel és benne egy ponttal jelöljük.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Jelölések és összefüggések a síkon',
    body: `- **Párhuzamosság jele:** $e \\parallel f$ (kiolvasva: az $e$ egyenes párhuzamos az $f$ egyenessel).
- **Merőlegesség jele:** $g \\perp h$ (kiolvasva: a $g$ egyenes merőleges a $h$ egyenesre).
- **Magyar derékszög-jelölés:** két merőleges vonal találkozásánál **negyedkörívet és középpontjában egy pontot** rajzolunk.
- **Láncszabályok:**
  1. Ha $e \\parallel f$ és $f \\parallel g$, akkor **$e \\parallel g$** (párhuzamosság továbbadódik).
  2. Ha $g \\perp e$ és $h \\perp e$, akkor **$g \\parallel h$** (ugyanarra az egyenesre merőleges egyenesek párhuzamosak).
  3. Ha $e \\parallel f$ és $g \\perp e$, akkor **$g \\perp f$** (ami az egyik párhuzamosra merőleges, az a másikra is).`,
  },
  {
    type: 'mistake',
    title: 'Csak a lerajzolt darabot nézi két szakasz metszésénél',
    wrong: `„Ez a két lerajzolt egyenes nem ér össze az ábrán, tehát biztosan párhuzamosak.”`,
    why: `Az egyenesek a rajzon túl is **folytatódnak mindkét irányban**! Ha két egyenes egy kicsit is közeledik egymáshoz, előbb-utóbb metszeni fogják egymást.`,
    right: `Képzeld el (vagy vonalzóval hosszabbítsd meg) mindkét egyenest! Csak akkor párhuzamosak, ha meghosszabbítva sem találkoznak.`,
  },

  // ── 3. Külön 4. osztályos gyakorlati szakasz (NEGYEDIK) ───────────────────
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Párhuzamos és merőleges a négyzethálón és a mindennapokban',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A négyzethálón különösen könnyű felismerni a párhuzamos és a merőleges vonalakat:
- Minden **vízszintes** rácsvonal párhuzamos a többi vízszintes rácsvonallal.
- Minden **függőleges** rácsvonal párhuzamos a többi függőleges rácsvonallal.
- Bármelyik vízszintes és bármelyik függőleges rácsvonal **merőleges** egymásra — találkozásuknál pontos derékszög keletkezik.
- Átlós vonalak is lehetnek párhuzamosak, ha ugyanazzal a lépéssel haladnak (például mindkettő $1$-et jobbra és $1$-et fel megy minden rácskockában)!`,
  },
  {
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Hétköznapi példák és gyors próba a füzet sarkával',
    body: `- **Párhuzamos:** a vonat két sínje, a füzet vonalazása, a zebra csíkjai, az ajtó két függőleges széle.
- **Merőleges:** a fal és a padló találkozása, az ablak sarka, a keresztút két utcája derékszögű kereszteződésben.
- **Gyors próba:** ha nem vagy biztos benne, hogy két vonal derékszögben találkozik-e, illeszd oda képzeletben (vagy valóban) a vonalzód vagy egy téglalap alakú papírlap sarkát!`,
  },

  // ── 4. Pontok és egyenesek távolsága, szerkesztési elvek (FELSO) ─────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Pontok és egyenesek távolsága, szerkesztési elvek',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Két pont, illetve pont és egyenes távolsága',
    body: `- **Két pont ($A$ és $B$) távolsága:** az őket összekötő **$AB$ szakasz hossza**.
- **Egy $P$ pont és egy $e$ egyenes távolsága:** a $P$ pontból az $e$ egyenesre bocsátott **merőleges szakasz hossza** ($PT$), ahol $T \\in e$ a **merőleges talppontja**.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <DistancePointLineFigure showLengths />,
    caption: 'A P pontból az e egyenesre húzott szakaszok közül mindig a PT merőleges szakasz a legrövidebb.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Párhuzamos és merőleges egyenesek szerkesztése vonalzóval',
    body: `1. **Merőleges rajzolása adott ponton át ($P$-ből $e$-re):** illeszd a derékszögű vonalzó egyik derékszögű szárát pontosan az $e$ egyenesre, csúsztasd addig, amíg a másik szár eléri a $P$ pontot, majd húzd meg a vonalat!
2. **Párhuzamos rajzolása adott ponton át ($P$-n át $e$-vel):** illeszd a derékszögű vonalzót az $e$ egyenesre, támaszd meg a másik oldalán egy egyenes vonalzóval (sínnel), majd csúsztasd el a derékszögű vonalzót a sín mentén a $P$ pontig!`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Ferde szakaszt mér a pont és egyenes távolságaként',
    wrong: `„Ha a $P$ pontot összekötöm az $e$ egyenes egy tetszőleges $A$ pontjával, a $PA$ szakasz hossza a pont és az egyenes távolsága.”`,
    why: `A $P$ pontból az $e$ egyenesre végtelen sok ferde szakasz húzható, és mindegyik más hosszúságú. Távolságnak mindig a **legrövidebb utat**, vagyis a **merőlegest** nevezzük.`,
    right: `Mindig a **$PT \\perp e$** merőleges szakasz hosszát mérd! Ha egy feladat több szakaszt is megad ($5{,}4\\text{ cm}$; $3{,}6\\text{ cm}$; $6{,}0\\text{ cm}$), a merőleges biztosan a legkisebb szám.`,
  },

  // ── 5. Párhuzamos egyenesek távolsága és egyszerű ponthalmazok (NYOLCADIK) ─
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Párhuzamos egyenesek távolsága és egyszerű ponthalmazok',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Két párhuzamos egyenes távolsága',
    body: `Ha $e \\parallel f$, akkor az $e$ egyenes bármely pontja **ugyanakkora távolságra** van az $f$ egyenestől. Ezt a közös merőlegesük által kimetszett szakasz hosszával ($d$) mérjük.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ParallelDistanceFigure />,
    caption: 'Párhuzamos egyenesek között a merőleges szakaszok egyenlők (AB = CD = d), a ferde szakasz hosszabb.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két alapvető ponthalmaz a síkon',
    body: `A felvételin gyakran keresünk olyan pontokat, amelyek egy vagy két feltételnek egyszerre felelnek meg:
1. **Adott $O$ ponttól $r$ távolságra lévő pontok halmaza a síkon:** az **$O$ középpontú, $r$ sugarú körvonal** (egy irányban sem maradhat el pont, minden irányban pontosan $r$ távolságra vannak).
2. **Adott $e$ egyenestől $d$ távolságra lévő pontok halmaza a síkon:** **két, az $e$ egyenessel párhuzamos egyenes** ($f_1 \\parallel e$ és $f_2 \\parallel e$), amelyek az $e$ **mindkét oldalán** $d$ távolságra futnak!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <LocusBandsFigure mode="parallel-band" dLabel="d" />,
    caption: 'Mindig két párhuzamos egyenes tartozik a feltételhez — az alapegyenes mindkét oldalán egy-egy!',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mindkét oldalra gondolj!',
    body: `Tipikus felvételi csapda, ha az *„$e$ egyenestől $3\\text{ cm}$ távolságra lévő pontok”* közül csak az egyik oldalon futó egyenest rajzolod fel! Mivel a síkon az egyenesnek **két oldala** van, mindig **két** párhuzamos egyenes teljesíti a feltételt.`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik geometriai alakzatnak van **két végpontja**, és ezért meg lehet mérni a hosszát?`,
        levels: NEGYEDIK,
        options: ['A szakasznak', 'Az egyenesnek', 'A félegyenesnek'],
        correct: 0,
        feedback: `Csak a **szakasznak** van két végpontja; az egyenes mindkét, a félegyenes egy irányban a végtelenbe nyúlik.`,
      },
      {
        question: `Melyik hétköznapi kép mutat **párhuzamos** vonalakat?`,
        levels: NEGYEDIK,
        options: [
          'Egy négyzet két találkozó oldala a sarokban',
          'A nyílegyenes vasúti pálya két sínje',
          'Az olló két szárai nyitott állapotban',
        ],
        correct: 1,
        feedback: `A két sín végig egyforma távolságra fut egymástól és nem metszi egymást, tehát **párhuzamos**.`,
      },
      {
        question: `Egy egyenesen felvettünk két pontot: $A$-t és $B$-t. Igaz-e, hogy az $AB$ félegyenes és a $BA$ félegyenes ugyanaz?`,
        levels: FELSO,
        options: [
          'Igen, mert ugyanazon az egyenesen fekszenek',
          'Nem, mert más a kezdőpontjuk és ellentétes irányba mutatnak',
          'Igen, mert a hosszuk egyenlő',
        ],
        correct: 1,
        feedback: `Az $AB$ félegyenes $A$-ból indul és $B$ felé tart, a $BA$ félegyenes viszont $B$-ből indul és $A$ felé tart — ezért két különböző félegyenesről van szó.`,
      },
      {
        question: `A $P$ pontból az $e$ egyenes egy-egy pontjába húzott három szakasz hossza $7\\text{ cm}$, $4{,}5\\text{ cm}$ és $5{,}2\\text{ cm}$, és ezek között szerepel a merőleges is. Mekkora a $P$ pont és az $e$ egyenes távolsága?`,
        levels: FELSO,
        options: ['$4{,}5\\text{ cm}$', '$5{,}2\\text{ cm}$', '$7\\text{ cm}$'],
        correct: 0,
        feedback: `A pont és az egyenes távolsága a merőleges szakasz hossza, amely mindig a **legrövidebb** az egyeneshez vezető szakaszok közül: $4{,}5\\text{ cm}$.`,
      },
      {
        question: `Hány pont alkotja a síkon azon pontok halmazát, amelyek egy adott $e$ egyenestől pontosan $2\\text{ cm}$ távolságra és egy az $e$ egyenesen fekvő $O$ ponttól $5\\text{ cm}$ távolságra vannak?`,
        levels: NYOLCADIK,
        options: ['$2$ pont', '$4$ pont', 'Végtelen sok pont'],
        correct: 1,
        feedback: `Az $e$-től $2\\text{ cm}$-re futó két párhuzamos egyenes mindegyikét az $O$ körüli $5\\text{ cm}$ sugarú kör (mivel $5 > 2$) **két-két** pontban metszi, így összesen $2 + 2 = \\mathbf{4}$ pontot kapunk.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a négyzethálós, távolságos és ponthalmazos felvételi mintapéldákat!`,
  },
];
