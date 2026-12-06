import type { ExamType, LessonBlock } from '../../../types';
import {
  CollinearPointsFigure,
  DistancePointLineFigure,
  GridSlopeParallelPerpFigure,
  LinePositionsFigure,
  LineRaySegmentFigure,
  LocusBandsFigure,
  MaxIntersectionsFigure,
  ParallelDistanceFigure,
  ParallelPerpendicularGridFigure,
  RulerConstructionFigure,
  SegmentMidpointFigure,
  TransitivityLinesFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Pont:** egyetlen hely a lapon vagy négyzethálón, nincs hosszúsága és szélessége. Nagy nyomtatott betűvel jelöljük (például $P$, $A$, $B$).`,
  `**Egyenes, félegyenes, szakasz:** az **egyenes** mindkét irányba végtelen, a **félegyenes** egy kezdőpontból indul és egy irányba végtelen, a **szakasz** pedig két végpont közötti, mérhető rész.`,
  `**Szakasz felezőpontja:** a szakasz pontosan középső pontja, amely két egyenlő hosszú darabra osztja azt ($AF = FB$).`,
  `**Párhuzamos egyenesek:** ugyanabban a síkban futnak, és bármeddig meghosszabbítva sem metszik egymást (mint a vonatsínek vagy a négyzetháló vízszintes rácsvonalai).`,
  `**Merőleges egyenesek:** olyan metsző egyenesek, amelyek derékszögben (negyedkörív + pont jelöléssel) találkoznak egymással.`,
];

const SUMMARY_HATODIK = [
  `**Alapfogalmak és jelölések:** pont ($A, B$), egyenes ($e, f$), $AB$ szakasz (hossza mérhető, $AB = 4\\text{ cm}$), $OP$ félegyenes ($O$ a kezdőpont, ezért $OP$ és $PO$ különböző!).`,
  `**Illeszkedés és relációk:** $P \\in e$ ($P$ rajta van $e$-n), $Q \\notin e$ ($Q$ nincs rajta $e$-n); párhuzamos egyenesek: $e \\parallel f$; merőleges egyenesek: $g \\perp h$.`,
  `**Pont és egyenes távolsága:** egy $P$ pont és egy $e$ egyenes távolsága a $P$-ből az $e$-re bocsátott **merőleges szakasz hossza** ($PT$), amely mindig a legrövidebb az $e$-hez vezető szakaszok közül.`,
  `**Párhuzamosok távolsága és láncszabályok:** két párhuzamos egyenes távolsága mindenütt ugyanakkora; ha $e \\parallel f$ és $m \\perp e$, akkor $m \\perp f$; ha $g \\perp e$ és $h \\perp e$, akkor $g \\parallel h$.`,
  `**Szerkesztési elv:** merőlegest derékszögű vonalzóval (egyik befogóját az egyenesre illesztve), párhuzamost pedig két vonalzóval (sín mentén elcsúsztatva) rajzolunk.`,
];

const SUMMARY_NYOLCADIK = [
  `**Jelölések és összeszámolás:** egy egyenesen fekvő $n$ pont $\\dfrac{n(n-1)}{2}$ szakaszt és $2n$ félegyenest határoz meg; $n$ általános helyzetű egyenes legfeljebb $\\dfrac{n(n-1)}{2}$ pontban metszi egymást.`,
  `**Párhuzamos és merőleges tulajdonságok:** ha $e \\parallel f$ és $f \\parallel g$, akkor $e \\parallel g$; ha $e \\parallel f$ és $g \\perp e$, akkor $g \\perp f$; ha két egyenes ugyanarra merőleges, akkor egymással párhuzamosak.`,
  `**Párhuzamos egyenesek távolsága:** két párhuzamos egyenes távolsága a közös merőlegesük által kimetszett szakasz hossza, amely az egyenesek mentén mindenütt ugyanakkora.`,
  `**Egyszerű ponthalmazok:** adott $O$ ponttól $r$ távolságra lévő pontok egy **$O$ középpontú, $r$ sugarú kört**, adott $e$ egyenestől $d$ távolságra lévő pontok pedig az $e$ két oldalán futó **két párhuzamos egyenest** ($f_1 \\parallel e$, $f_2 \\parallel e$) alkotnak.`,
  `**Lépcsőszabály négyzethálón:** azonos lépcsőlépésű egyenesek párhuzamosak, míg $(a, b)$ és $(-b, a)$ lépésű egyenesek pontosan merőlegesek egymásra.`,
];

/**
 * 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák.
 */
export const alapfogalmakTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A geometria minden rajza és alakzata ugyanazokból az építőelemekből áll: **pontokból**, **egyenesekből**, **félegyenesekből** és **szakaszokból**. A 4. osztályos felvételin biztosan felismered őket négyzethálón és hétköznapi tárgyakon is, meg tudod mérni a szakaszok hosszát és felezőpontját, és el tudod dönteni, mikor **párhuzamos** vagy **merőleges** két vonal.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már fontos a pontos **geometriai jelölés** ($AB$, $OP$ félegyenes, $P \\in e$, $e \\parallel f$, $g \\perp h$), a **szakaszfelezőpont** és a **pont–egyenes távolság** (a merőleges szakasz hossza), a párhuzamossági–merőlegességi **láncszabályok**, valamint a derékszögű vonalzóval történő pontos szerkesztés.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az alapfogalmak nemcsak definícióként jelennek meg, hanem **összeszámolási feladatokban** (egy egyenes pontjai hány szakaszt és félegyenest határoznak meg, illetve $n$ egyenes legfeljebb hány pontban metszi egymást), **távolságfeladatokban** (pont–egyenes és két párhuzamos közti állandó távolság), valamint **egyszerű ponthalmazok metszéspontjainak** meghatározásában.`,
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
    title: 'Pontos jelölések és illeszkedési szabályok',
    body: `| Fogalom | Rajzi kép | Szokásos jelölés | Hossza mérhető? |
|---|---|---|---|
| **Pont** | kis pont vagy kereszt | nagybetű: $A, B, P$ | nincs kiterjedése |
| **Egyenes** | mindkét irányban folytatódik | kisbetű: $e, f$ vagy két pontjával ($AB$ egyenes) | **nem** (végtelen) |
| **Félegyenes** | $O$ kezdőpontból indul, $P$ felé tart | $OP$ félegyenes (első a kezdőpont!) | **nem** (egyfelé végtelen) |
| **Szakasz** | $A$ és $B$ végpont közti rész | $AB$ szakasz (hossza: $AB = 5\\text{ cm}$) | **igen** (véges) |

- Ha a $P$ pont rajta van az $e$ egyenesen: **$P \\in e$** (illeszkedik $e$-re). Ha nincs rajta: **$Q \\notin e$**.
- **Alapigazság:** két különböző pont pontosan **egyetlen egyenest** határoz meg ($A$-n és $B$-n át csak egy egyenes húzható), míg egyetlen ponton át **végtelen sok** egyenes halad át.`,
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Vigyázz a félegyenes sorrendjére!',
    body: `Az **$AB$ szakasz** és a **$BA$ szakasz** ugyanazt a szakaszt jelenti, mert a két végpont között fekszik. Viszont az **$AB$ félegyenes** ($A$-ból indul és $B$ felé halad) és a **$BA$ félegyenes** ($B$-ből indul és $A$ felé halad) **két különböző félegyenes**!`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a lerajzolt egyenest a szakasszal',
    wrong: `„A füzetben az $e$ egyenes csak $6\\text{ cm}$ hosszú, tehát rövidebb, mint a $8\\text{ cm}$-es szakasz.”`,
    why: `Papírra sosem tudjuk lerajzolni a végtelen egyenest teljes hosszában, csak egy darabját mutatjuk meg. Ettől még maga az **egyenes végtelen**!`,
    right: `Egy egyenesnek és egy félegyenesnek **nincs véges hossza**, csak a **szakasz** hosszát lehet összehasonlítani vagy megmérni.`,
  },

  // ── 2. Szakaszok hossza, felezőpontja és összemérése (Minden szint) ─────
  { type: 'section', title: 'Szakaszok hossza, felezőpontja és összemérése' },
  {
    type: 'definition',
    term: 'Szakasz hossza és felezőpontja',
    body: `- A két végpont ($A$ és $B$) közötti távolságot az **$AB$ szakasz hosszának** nevezzük.
- Az $AB$ szakasz **felezőpontja** az a szakaszra illeszkedő $F$ pont, amely a szakaszt **két egyenlő hosszú részre** osztja:
  $$AF = FB = \\frac{AB}{2}.$$
- Ha az $A, B, C$ pontok ebben a sorrendben egy egyenesen fekszenek, akkor a két részszakasz összege a teljes szakasz: **$AC = AB + BC$**.`,
  },
  {
    type: 'figure',
    figure: <SegmentMidpointFigure mode="both" />,
    caption: 'Az F felezőpont két egyenlő részre osztja az AB szakaszt; egymás melletti szakaszok hossza összeadódik.',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Szakaszok mérése vonalzóval és összehasonlítása',
    body: `- **Mérés vonalzóval:** a szakasz egyik végpontját a vonalzó **$0$-ás** jeléhez illesztjük, és a másik végpontnál leolvassuk a hosszt ($\\text{cm}$-ben vagy $\\text{mm}$-ben).
- **Ha a vonalzó vége letört:** akkor is tudsz mérni! Illeszd az egyik végpontot például a $2\\text{ cm}$-hez; ha a másik végpont a $7\\text{ cm}$-nél áll, a szakasz hossza $7 - 2 = \\mathbf{5\\text{ cm}}$.
- **Összemérés négyzethálón:** vízszintes vagy függőleges szakaszoknál egyszerűen számold meg a rácsegységeket (kockák oldalait)!`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Számítások felezőponttal és egymás melletti szakaszokkal',
    body: `- Ha $F$ az $AB$ szakasz felezőpontja és $AB = 9{,}6\\text{ cm}$, akkor $AF = FB = 9{,}6 : 2 = 4{,}8\\text{ cm}$.
- **Két egymás melletti szakasz felezőpontjainak távolsága:** ha $A, B, C$ ebben a sorrendben fekszenek egy egyenesen, és $F_1$ az $AB$, $F_2$ pedig a $BC$ felezőpontja, akkor
  $$F_1F_2 = F_1B + BF_2 = \\frac{AB}{2} + \\frac{BC}{2} = \\frac{AC}{2}.$$
  Vagyis a két felezőpont távolsága mindig a **teljes $AC$ szakasz fele**, függetlenül attól, hol van a $B$ pont!`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a pontok sorrendjét az egyenesen!',
    body: `Ha a feladat csak annyit mond, hogy $A, B, C$ egy egyenesen vannak, $AB = 5\\text{ cm}$ és $BC = 3\\text{ cm}$, de **nem adja meg a sorrendjüket**, akkor **két eset** is lehetséges: ha $B$ van középen, $AC = 5 + 3 = 8\\text{ cm}$; ha viszont $C$ esik az $A$ és $B$ közé, akkor $AC = 5 - 3 = 2\\text{ cm}$!`,
  },

  // ── 3. Egyenesek kölcsönös helyzete (Minden szint) ───────────────────────
  { type: 'section', title: 'Egyenesek kölcsönös helyzete: metsző, párhuzamos és merőleges' },
  {
    type: 'definition',
    term: 'Metsző, párhuzamos és merőleges egyenesek',
    body: `Egy síkon két különböző egyenes kölcsönös helyzete kétféle lehet: vagy **metszik egymást**, vagy **párhuzamosak**:
- **Metsző egyenesek:** pontosan **egy közös pontjuk** (metszéspontjuk) van.
- **Párhuzamos egyenesek:** nincs közös pontjuk — bármeddig meghosszabbítva **sosem találkoznak** (vagy teljesen egybeesnek). Távolságuk végig állandó.
- **Merőleges egyenesek:** a metsző egyenesek különleges esete, amikor pontosan **derékszögben** metszik egymást (a négy keletkező sarok mindegyike egyforma, mint a füzetlap sarka).`,
  },
  {
    type: 'figure',
    figure: <LinePositionsFigure />,
    caption: 'A síkon két egyenes lehet metsző (1 közös pont), párhuzamos (0 közös pont) vagy merőleges (derékszögben metsző).',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'A párhuzamosság és merőlegesség jelei',
    body: `- **Párhuzamosság jele:** $e \\parallel f$ (kiolvasva: az $e$ egyenes párhuzamos az $f$ egyenessel).
- **Merőlegesség jele:** $g \\perp h$ (kiolvasva: a $g$ egyenes merőleges a $h$ egyenesre).
- **Magyar derékszög-jelölés:** két merőleges vonal találkozásánál mindig **negyedkörívet és középpontjában egy pontot** rajzolunk.
- **Egybeeső egyenesek:** ha két egyenesnek kettőnél több (akár már $2$ különböző) közös pontja van, akkor minden pontjuk közös — vagyis **egybeesnek** (egy speciális párhuzamos eset).`,
  },
  {
    type: 'mistake',
    title: 'Csak a lerajzolt darabot nézi két egyenes metszésénél',
    wrong: `„Ez a két lerajzolt egyenes nem ér össze az ábrán, tehát biztosan párhuzamosak.”`,
    why: `Az egyenesek a rajzon túl is **folytatódnak mindkét irányban**! Ha két egyenes egy kicsit is közeledik egymáshoz, előbb-utóbb metszeni fogják egymást.`,
    right: `Képzeld el (vagy vonalzóval hosszabbítsd meg) mindkét egyenest! Csak akkor párhuzamosak, ha meghosszabbítva sem találkoznak.`,
  },

  // ── 4. Párhuzamosok és merőlegesek felismerése négyzethálón (Minden szint) ─
  { type: 'section', title: 'Párhuzamosok és merőlegesek felismerése négyzethálón' },
  {
    type: 'text',
    body: `A négyzethálón különösen könnyű — és a felvételin is nagyon gyakori — a párhuzamos és a merőleges vonalak vizsgálata:
- Minden **vízszintes** rácsvonal párhuzamos a többi vízszintes rácsvonallal.
- Minden **függőleges** rácsvonal párhuzamos a többi függőleges rácsvonallal.
- Bármelyik vízszintes és bármelyik függőleges rácsvonal **merőleges** egymásra — találkozásuknál pontos derékszög keletkezik.`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelPerpendicularGridFigure
        title="Párhuzamos (e, f) és merőleges (g, h) egyenesek négyzethálón"
        footer="Az e és f egyenes nem metszi egymást (párhuzamosak); g és h derékszögben találkoznak (merőlegesek)."
      />
    ),
    caption: 'Vízszintes és függőleges rácsvonalakon azonnal látható a párhuzamosság és a derékszög.',
  },
  {
    type: 'rule',
    title: 'A „lépcsőszabály” átlós vonalaknál',
    body: `Ferde (átlós) vonalaknál számold meg, hogyan jutsz el egyik rácspontból a következőbe a négyzethálón!
- **Párhuzamos átlós vonalak:** pontosan **ugyanazzal a lépéssel** (vagy annak többszörösével) haladnak. Például ha az $e$ egyenes **$2$-t jobbra és $1$-et fel** lép, akkor az $f$ is pontosan **$2$-t jobbra és $1$-et fel** (vagy $4$-et jobbra, $2$-t fel) lép.
- **Merőleges átlós vonalak:** a lépés két száma **felcserélődik**, és az egyik irány megfordul! Például a **„$2$-t jobbra, $1$-et fel”** lépésre pontosan a **„$1$-et balra, $2$-t fel”** (vagy „$1$-et jobbra, $2$-t le”) lépés merőleges.`,
  },
  {
    type: 'figure',
    figure: <GridSlopeParallelPerpFigure />,
    caption: 'Azonos lépcsőlépésnél az egyenesek párhuzamosak (e ∥ f); felcserélt és ellenkező lépésnél merőlegesek (p ⊥ q).',
  },
  {
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Hétköznapi példák és gyors próba a füzet sarkával',
    body: `- **Párhuzamos:** a vonat két sínje, a füzet vonalazása, a zebra csíkjai, az ajtó két függőleges széle.
- **Merőleges:** a fal és a padló találkozása, az ablak sarka, a keresztút két utcája derékszögű kereszteződésben.
- **Gyors próba:** ha nem vagy biztos benne, hogy két vonal derékszögben találkozik-e, illeszd oda képzeletben (vagy valóban) a vonalzód vagy egy téglalap alakú papírlap sarkát!`,
  },

  // ── 5. Pont és egyenes távolsága: a merőleges talppont (FELSO) ───────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Pont és egyenes távolsága: a merőleges talppont',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Két pont, illetve pont és egyenes távolsága',
    body: `- **Két pont ($A$ és $B$) távolsága:** az őket összekötő **$AB$ szakasz hossza**.
- **Egy $P$ pont és egy $e$ egyenes távolsága:** a $P$ pontból az $e$ egyenesre bocsátott **merőleges szakasz hossza** ($PT$), ahol $T \\in e$ a **merőleges talppontja**.
- Ha a $P$ pont maga is rajta van az $e$ egyenesen ($P \\in e$), akkor a távolsága $e$-től **$0$**.`,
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
    title: 'A legrövidebb út szabálya',
    body: `Egy külső $P$ pontból az $e$ egyenes pontjaiba végtelen sok szakaszt húzhatunk, de ezek közül **mindig a merőleges szakasz ($PT$) a legrövidebb**:
$$PT < PA \\quad \\text{és} \\quad PT < PB$$
minden olyan $A, B \\in e$ pontra, amely különbözik a $T$ talpponttól. Felvételi feladatban tehát ha egy pontból több szakasz hosszát is megadják egy egyeneshez, és köztük van a merőleges is, az biztosan a **legkisebb szám**!`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Ferde szakaszt mér a pont és egyenes távolságaként',
    wrong: `„Ha a $P$ pontot összekötöm az $e$ egyenes egy tetszőleges $A$ pontjával, a $PA$ szakasz hossza a pont és az egyenes távolsága.”`,
    why: `A $P$ pontból az $e$ egyenesre végtelen sok ferde szakasz húzható, és mindegyik más hosszúságú. Távolságnak mindig a **legrövidebb utat**, vagyis a **merőlegest** nevezzük.`,
    right: `Mindig a **$PT \\perp e$** merőleges szakasz hosszát mérd! Ha egy feladat több szakaszt is megad ($5{,}4\\text{ cm}$; $3{,}6\\text{ cm}$; $6{,}0\\text{ cm}$), a merőleges biztosan a legkisebb szám ($3{,}6\\text{ cm}$).`,
  },

  // ── 6. Párhuzamos egyenesek távolsága és a tranzitivitás (FELSO) ─────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Párhuzamos egyenesek távolsága és a tranzitivitás',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Két párhuzamos egyenes távolsága',
    body: `Ha $e \\parallel f$, akkor az $e$ egyenes bármely pontja **ugyanakkora távolságra** van az $f$ egyenestől. Ezt a közös merőlegesük által kimetszett szakasz hosszával ($d$) mérjük. A ferde összekötő szakaszok mindig hosszabbak ennél a távolságnál.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <ParallelDistanceFigure />,
    caption: 'Párhuzamos egyenesek között a merőleges szakaszok egyenlők (AB = CD = d), a ferde szakasz hosszabb.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Párhuzamossági és merőlegességi láncszabályok (tranzitivitás)',
    body: `Egy síkon fekvő egyenesek között három kulcsfontosságú következtetés mindig igaz:
1. **Párhuzamosság tranzitivitása:** ha $e \\parallel f$ és $f \\parallel g$, akkor **$e \\parallel g$** (ami az egyikkel párhuzamos, a másikkal is az).
2. **Közös merőleges szabálya:** ha $e \\parallel f$ és $m \\perp e$, akkor **$m \\perp f$** is teljesül (ami az egyik párhuzamosra merőleges, a másikra is merőleges).
3. **Két merőleges párhuzamossága:** ha $g \\perp e$ és $h \\perp e$, akkor **$g \\parallel h$** (ugyanarra az egyenesre merőleges egyenesek egymással párhuzamosak).

*Figyelem:* a merőlegesség **nem** tranzitív! Ha $g \\perp e$ és $e \\perp h$, akkor $g$ és $h$ **párhuzamosak**, nem merőlegesek!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <TransitivityLinesFigure />,
    caption: 'Balra: közös merőleges két párhuzamosra. Jobbra: ugyanarra az egyenesre merőleges egyenesek párhuzamosak.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két alapvető ponthalmaz a síkon',
    body: `A 8. osztályos felvételin gyakran keresünk olyan pontokat, amelyek egy vagy két távolságfeltételnek egyszerre felelnek meg:
1. **Adott $O$ ponttól $r$ távolságra lévő pontok halmaza a síkon:** az **$O$ középpontú, $r$ sugarú körvonal**.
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

  // ── 7. Egyenesen fekvő pontok és metszéspontok száma (FELSO) ─────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Egyenesen fekvő pontok és metszéspontok száma',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Egy egyenesen fekvő (kollineáris) pontok',
    body: `Több pontot **kollineárisnak** (egy egyenesre illeszkedőnek) nevezünk, ha létezik olyan egyenes, amely mindegyikükön áthalad. Két pont mindig egy egyenesre esik, de három vagy több pont már nem feltétlenül!`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Szakaszok és félegyenesek száma egy egyenesen fekvő n pont esetén',
    body: `Ha egy egyenesen kijelölünk $n$ darab különböző pontot:
- **Félegyenesek száma:** minden egyes pont két irányba indít egy-egy félegyenest (balra és jobbra), tehát összesen **$2n$** különböző félegyenes keletkezik.
- **Szakaszok száma:** bármely két pont pontosan egy szakaszt határoz meg, így a szakaszok száma
  $$(n - 1) + (n - 2) + \\dots + 1 = \\frac{n \\cdot (n - 1)}{2}.$$

| Pontok száma ($n$) | Félegyenesek száma ($2n$) | Szakaszok száma ($\\frac{n(n-1)}{2}$) |
|---|---|---|
| $3$ | $6$ | $3$ |
| $4$ | $8$ | $6$ |
| $5$ | $10$ | $10$ |
| $6$ | $12$ | $15$ |`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <CollinearPointsFigure labels={['A', 'B', 'C', 'D']} title="Négy pont egy egyenesen: 6 szakasz és 8 félegyenes" />,
    caption: 'Az A, B, C, D pontok közötti szakaszok: AB, AC, AD, BC, BD, CD (összesen 6 darab).',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Metszéspontok maximális száma n egyenesnél',
    body: `Hány pontban metszheti egymást **legfeljebb** $n$ darab különböző egyenes a síkon?
- Akkor kapjuk a legtöbb metszéspontot, ha **nincs két párhuzamos** egyenes (minden pár metszi egymást) és **nincs három egy ponton áthaladó** egyenes (minden metszéspont különböző).
- Mivel minden egyenespár $1$ metszéspontot ad, a maximális metszéspont-szám pontosan annyi, ahány pár választható ki $n$ egyenesből:
  $$\\frac{n \\cdot (n - 1)}{2}.$$
- Ugyanez a képlet adja meg azt is, hogy $n$ pont (amelyek közül semelyik három nincs egy egyenesen) legfeljebb hány különböző egyenest határoz meg!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MaxIntersectionsFigure />,
    caption: '3 általános helyzetű egyenes 3, 4 általános helyzetű egyenes 6 metszéspontot hoz létre.',
  },

  // ── 8. Síkbeli szerkesztési alapok (Minden szint) ────────────────────────
  {
    type: 'section',
    title: 'Síkbeli szerkesztési alapok vonalzóval és derékszögű vonalzóval',
  },
  {
    type: 'rule',
    title: 'Merőleges és párhuzamos rajzolása két vonalzóval',
    body: `Pontos merőleges és párhuzamos egyeneseket két egyszerű eszközzel — egy **egyenes vonalzóval** és egy **derékszögű vonalzóval** — bármikor megrajzolhatsz:
1. **Merőleges rajzolása adott $P$ ponton át az $e$ egyenesre:**
   - Illeszd a derékszögű vonalzó egyik derékszöget bezáró élét pontosan az $e$ egyenesre!
   - Csúsztasd az $e$ mentén addig, amíg a másik derékszögű él pontosan áthalad a $P$ ponton!
   - Húzd meg a vonalat a $P$ ponton át, és jelöld be a talppontnál a derékszöget (negyedkörív + pont)!
2. **Párhuzamos rajzolása adott $P$ ponton át az $e$ egyenessel:**
   - Illeszd a derékszögű vonalzó egyik élét az $e$ egyenesre!
   - A derékszögű vonalzó egy másik oldalához szoríts oda egy **egyenes vonalzót** (ez lesz a **sín**), és tartsd mozdulatlanul!
   - Csúsztasd el a derékszögű vonalzót a sín mentén a $P$ pontig, majd húzd meg az $f$ egyenest!`,
  },
  {
    type: 'figure',
    figure: <RulerConstructionFigure />,
    caption: 'Balra: merőleges szerkesztése derékszögű vonalzóval. Jobbra: párhuzamos eltolás sínvonalzó mentén.',
  },
  {
    type: 'tip',
    title: 'Hogyan ellenőrizd a rajzod pontosságát?',
    body: `- **Merőlegesnél:** fordítsd meg a derékszögű vonalzót a másik oldalra is — ha mindkét oldalon pontosan rásimul a két vonalra, a szerkesztés tökéletes!
- **Párhuzamosnál:** mérd meg a két egyenes távolságát két távolabbi pontban is — ha mindkét helyen pontosan ugyanannyi milliméter, akkor párhuzamosak.`,
  },

  // ── 9. Tipikus alapfogalmi csapdák és ellenőrzés (Minden szint) ──────────
  { type: 'section', title: 'Tipikus alapfogalmi csapdák és ellenőrzés' },
  {
    type: 'rule',
    title: 'Gyors ellenőrzőlista felvételi feladatokhoz',
    body: `Mielőtt beírod a végső választ egy geometriai alapfogalmas feladatnál, fuss végig ezen az 5 ponton:
1. **Egyenes, félegyenes vagy szakasz?** Csak a szakasznak van mérhető hossza; a félegyenesnél az **első betű a kezdőpont**.
2. **Meghosszabbítottad képzeletben az egyeneseket?** Két lerajzolt darab attól még metsző, hogy a metszéspontjuk a képen kívülre esik!
3. **Valóban a merőlegest mérted?** Távolságnál mindig a derékszögű, legrövidebb szakaszt válaszd!
4. **Minden esetet figyelembe vettél?** Egyenesen lévő pontok sorrendjénél (összeadás vagy kivonás), illetve egyenestől adott távolságnál (mindkét oldal!) gyakran **két eset** van.
5. **Számolásnál módszeres voltál?** Szakaszok számlálásakor haladj balról jobbra minden ponttól minden tőle jobbra lévő pontig, hogy egyet se hagyj ki!`,
  },
  {
    type: 'mistake',
    title: 'Három pont mindig három különböző egyenest határoz meg?',
    wrong: `„Bármely $3$ különböző pont $3$ különböző egyenest határoz meg a síkon.”`,
    why: `Ez csak akkor igaz, ha a három pont **nincs egy egyenesen**! Ha a $3$ pont egyetlen egyenesre esik (kollineárisak), akkor mindhárom párjuk **ugyanazt az egyetlen egyenest** adja.`,
    right: `Három különböző pont **vagy $1$ egyenest** (ha egy egyenesen fekszenek), **vagy $3$ egyenest** (ha nem esnek egy egyenesre) határoz meg.`,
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
          'Az olló két szára nyitott állapotban',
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
    body: `Nézd meg a Kidolgozott feladatok fülön a négyzethálós, szakaszfelezőpontos, távolságos és ponthalmazos felvételi mintapéldákat!`,
  },
];
