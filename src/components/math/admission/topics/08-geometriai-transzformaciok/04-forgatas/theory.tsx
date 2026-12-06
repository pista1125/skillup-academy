import type { LessonBlock } from '../../../types';
import {
  EquilateralRotation60Figure,
  GridRotationFigure,
  RotatedAngleFigure,
  Rotation270EquivFigure,
  RotationDirectionCompareFigure,
  RotationalSymmetryFigure,
  RotationDefinitionFigure,
  RotationPropertiesTriangleFigure,
  SuccessiveRotationFigure,
  TwoIntersectingAxesRotationFigure,
} from './figures';

/**
 * 8.4 Forgatás – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák – átnevezéskor ott is javítsd!
 */
export const forgatasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A **forgatás** a négy alapvető egybevágósági transzformáció egyike (a tengelyes tükrözés, az eltolás és a középpontos tükrözés mellett). A 8. osztályos központi felvételin leggyakrabban **négyzethálón** ($90^\\circ$-os, $180^\\circ$-os és $270^\\circ$-os elforgatás), **forgásszimmetrikus alakzatok** legkisebb forgatási szögének meghatározásánál, valamint **szögszámítási feladatokban** (amikor egy háromszöget, négyzetet vagy szakaszt egy pont körül elforgatnak) találkozol vele.`,
  },

  // ── 1. A forgatás fogalma: középpont, szög és irány ───────
  { type: 'section', title: 'A forgatás fogalma: középpont, szög és irány' },
  {
    type: 'definition',
    term: 'Forgatás a síkban',
    body: `Adott a síkban egy rögzített **$O$ pont** (a **forgatás középpontja**) és egy irányított **$\\varphi$ szög** (a **forgatás szöge** és iránya).
- Egy tetszőleges $P$ pont ($P \\neq O$) képe az a $P'$ pont, amelyre:
  1. **$OP = OP'$** (a középponttól mért távolsága változatlan marad, vagyis $P'$ az $O$ középpontú, $OP$ sugarú körön van), és
  2. az irányított szög **$\\sphericalangle POP' = \\varphi$**.
- Maga az $O$ középpont **helyben marad** ($O' = O$).
- **Pozitív forgatási irány ($+$):** az óramutató járásával **ellentétes** irány (pl. $+90^\\circ$, $+60^\\circ$).
- **Negatív forgatási irány ($-$):** az óramutató járásával **megegyező** irány (pl. $-90^\\circ$, $-45^\\circ$).`,
  },
  {
    type: 'figure',
    figure: (
      <RotationDefinitionFigure
        angleDeg={90}
        startDeg={8}
        angleLabel="+90°"
        title="Forgatás az O pont körül +90°-kal (pozitív irány)"
        footer="OP = OP' és POP'∠ = 90° (óramutató járásával ellentétes irány)"
      />
    ),
    caption: 'A P pont +90°-os elforgatottja az O pont körül az óramutató járásával ellentétesen haladva érhető el ugyanakkora OP = OP′ sugáron; O-nál derékszög keletkezik.',
  },
  {
    type: 'figure',
    figure: (
      <RotationDirectionCompareFigure
        title="Pozitív (+90°) és negatív (−90°) forgatási irány összevetése"
        footer="Pozitív (+): óramutató járásával ellentétes | Negatív (−): óramutató járásával megegyező"
      />
    ),
    caption: 'Ugyanaz a P pont +90°-kal felfelé (óra ellenében), −90°-kal pedig lefelé (óra járásával egyezően) fordul el az O középpont körül.',
  },
  {
    type: 'tip',
    title: 'Hogyan ne keverd össze a pozitív és a negatív forgatási irányt?',
    body: `Képzelj el egy analóg órát: a mutatók $12 \\to 3 \\to 6 \\to 9$ irányban járnak — ez a **negatív ($-$)** irány. Matematikában viszont az óramutató járásával **szembe** ($3 \\to 12 \\to 9 \\to 6$) haladunk **pozitív ($+$)** irányban! Ha egy feladat csak annyit mond, hogy *„forgasd el $+60^\\circ$-kal”* vagy *„pozitív irányban $90^\\circ$-kal”*, az mindig óramutatóval **ellentétes** fordulás.`,
  },

  // ── 2. A forgatás tulajdonságai ───────────────────────────
  { type: 'section', title: 'A forgatás tulajdonságai' },
  {
    type: 'rule',
    title: 'A forgatás alapvető tulajdonságai',
    body: `Mivel a forgatás **egybevágósági transzformáció**, az alábbi tulajdonságok minden $\\varphi$ forgatási szögre igazak:

| Tulajdonság | Mit jelent a forgatásnál? | Megjegyzés / kivétel |
|---|---|---|
| **Távolságtartó** | $A'B' = AB$ minden szakaszra, és $OP' = OP$ | A forgatott alakzat mérete, kerülete és területe változatlan |
| **Szögtartó** | $\\sphericalangle A'B'C' = \\sphericalangle ABC$ | Minden belső és külső szög változatlan marad |
| **Körüljárási irány** | **Megtartja** a körüljárást | Az $A \\to B \\to C$ sorrend nem fordul meg (ellentétben a tengelyes tükrözéssel) |
| **Fixpontok** | $0^\\circ < \\lvert \\varphi \\rvert < 360^\\circ$ esetén **csak az $O$ középpont** | $0^\\circ$-nál vagy $360^\\circ$-nál a sík minden pontja fixpont |
| **Körök képe** | Az $O$ középpontú körök önmagukra képződnek | Minden más kör képe egy vele egyenlő sugarú kör |`,
  },
  {
    type: 'figure',
    figure: (
      <RotationPropertiesTriangleFigure
        mode="right-triangle-congruence"
        angleDeg={90}
        showAngleLabel
        title="Derékszögű háromszög +90°-os elforgatása az O pont körül"
        footer="ABC△ ≅ A'B'C'△: a derékszög, az oldalak és a körüljárási irány is megmarad"
      />
    ),
    caption: 'A forgatás egybevágó képháromszöget ad: a derékszög, az átfogó hossza és az A → B → C körüljárási irány is pontosan megmarad.',
  },
  {
    type: 'tip',
    title: 'Mitől más a forgatás, mint a tengelyes tükrözés vagy az eltolás?',
    body: `- A **tengelyes tükrözés** megfordítja a körüljárást és egy egész egyenesnyi (végtelen sok) fixpontja van; a **forgatás** megtartja a körüljárást, és csak **$1$ fixpontja** van ($O$, ha $\\varphi$ nem $360^\\circ$ többszöröse).
- Az **eltolásnál** minden szakasz párhuzamos a képével ($AB \\parallel A'B'$), és nincs fixpont; a **forgatásnál** a képszakasz iránya általában elfordul a $\\varphi$ szöggel.`,
  },

  // ── 3. Forgatás 90°-kal négyzethálón: az L-lépés módszer ──
  { type: 'section', title: 'Forgatás 90°-kal négyzethálón: az L-lépés módszer' },
  {
    type: 'rule',
    title: 'Az L-lépés módszer négyzethálón (+90° és −90°)',
    body: `Négyzethálón szögmérő és körző nélkül, **L-alakú lépésszámlálással** tudsz hajszálpontosan forgatni az $O$ rácspont körül! Indulj el $O$-ból a kérdéses $P$ csúcs felé vízszintesen és függőlegesen, majd forgasd el magát az L-lépést:

| Forgatás | Ha $O$-ból $P$-be: $j$ jobbra, $f$ fel | Mit jelent $O$-ból $P'$-be? |
|---|---|---|
| **$+90^\\circ$** (óra elleni) | $j$ jobbra, $f$ fel | **$f$ balra, $j$ fel** |
| **$-90^\\circ$** (óra szerinti) | $j$ jobbra, $f$ fel | **$f$ jobbra, $j$ le** |

**Miért könnyű megjegyezni?** Képzeld el, hogy a *„jobbra”* lépést elforgatod $+90^\\circ$-kal $\\implies$ *„fel”* lesz belőle; a *„fel”* lépést elforgatod $+90^\\circ$-kal $\\implies$ *„balra”* lesz belőle! Tehát **$90^\\circ$-os forgatásnál a vízszintes és a függőleges lépésszám mindig helyet cserél!**
- Sokszög elforgatásánál egyszerűen csúcsonként alkalmazd az L-lépést, majd kösd össze $A'$-t, $B'$-t, $C'$-t!`,
  },
  {
    type: 'figure',
    figure: (
      <GridRotationFigure
        cols={10}
        rows={8}
        origin={[5, 4]}
        shape={[
          { x: 7, y: 5, label: 'A' },
          { x: 9, y: 5, label: 'B' },
          { x: 8, y: 7, label: 'C' },
        ]}
        angleDeg={90}
        showStepsForVertex={0}
        title="ABC háromszög +90°-os elforgatása négyzethálón"
        footer="O→A: 2 jobbra, 1 fel ⇒ O→A': 1 balra, 2 fel (AOA'∠ = 90°)"
      />
    ),
    caption: 'A négyzethálón minden csúcsot külön viszünk át az L-lépéssel: A (2 jobbra, 1 fel) → A′ (1 balra, 2 fel). Látható, hogy az OA és OA′ szakasz merőleges egymásra.',
  },
  {
    type: 'mistake',
    title: 'A lépésszámok felcserélésének elmulasztása 90°-os forgatásnál',
    wrong: `„$O$-ból $A$-ba $3$ jobbra és $1$ fel kell menni. $+90^\\circ$-os forgatás után $3$ balra és $1$ fel megyek.”`,
    why: `Ha csak a vízszintes irányt fordítod meg, az egy **tengelyes tükrözés** a függőleges tengelyre! $90^\\circ$-os forgatásnál a vízszintes és a függőleges lépésszám **helyet cserél** egymással.`,
    right: `$+90^\\circ$-nál ($3$ jobbra, $1$ fel) helyett **$1$ balra, $3$ fel** lesz az új lépés ($O \\to A'$).`,
  },

  // ── 4. Forgatás 180°-kal és 270°-kal ──────────────────────
  { type: 'section', title: 'Forgatás 180°-kal és 270°-kal' },
  {
    type: 'rule',
    title: '180° = középpontos tükrözés, és +270° = −90°',
    body: `A teljes fordulat $360^\\circ$, ezért a $90^\\circ$ többszörösei között két rendkívül hasznos egyenlőség teljesül:
1. **$180^\\circ$-os forgatás = középpontos tükrözés $O$-ra:**
   - Mindegy, hogy $+180^\\circ$-kal vagy $-180^\\circ$-kal forgatunk: mindkettő ugyanabba a $P'$ pontba visz, ahol $O$ a $PP'$ szakasz felezőpontja.
   - Négyzethálón: ha $O \\to P$ *$j$ jobbra, $f$ fel*, akkor $O \\to P'$ pontosan **$j$ balra, $f$ le** (itt NEM cserélődnek fel a számok, csak mindkét irány megfordul!).
2. **$270^\\circ$-os forgatás = ellenkező irányú $90^\\circ$-os forgatás:**
   - **$+270^\\circ$** (háromnegyed fordulat óra ellenében) pontosan ugyanaz, mint **$-90^\\circ$** (negyed fordulat óra szerint)!
   - **$-270^\\circ$** (háromnegyed fordulat óra szerint) pontosan ugyanaz, mint **$+90^\\circ$** (negyed fordulat óra ellenében)!

| Megadott forgatási szög | Egyszerűbb egyenértékű forgatás | Lépés $O$-ból ($j$ jobbra, $f$ fel esetén) |
|---|---|---|
| **$+90^\\circ$ vagy $-270^\\circ$** | $+90^\\circ$ (óra elleni negyed) | $f$ balra, $j$ fel |
| **$-90^\\circ$ vagy $+270^\\circ$** | $-90^\\circ$ (óra szerinti negyed) | $f$ jobbra, $j$ le |
| **$+180^\\circ$ vagy $-180^\\circ$** | Középpontos tükrözés $O$-ra | $j$ balra, $f$ le |
| **$0^\\circ$ vagy $\\pm 360^\\circ$** | Helyben maradás (identitás) | $j$ jobbra, $f$ fel |`,
  },
  {
    type: 'figure',
    figure: (
      <Rotation270EquivFigure
        title="+270° = −90° (ugyanaz a P' pont), 180° = középpontos tükrözés"
        footer="A hosszú +270°-os és a rövid −90°-os forgatás ugyanarra a P' pontra viszi P-t"
      />
    ),
    caption: 'Háromnegyed fordulat pozitív irányba (+270°) pontosan ugyanoda juttatja a P pontot, mint egy negyed fordulat negatív irányba (−90°).',
  },
  {
    type: 'figure',
    figure: (
      <GridRotationFigure
        cols={10}
        rows={8}
        origin={[5, 4]}
        shape={[
          { x: 7, y: 5, label: 'A' },
          { x: 9, y: 5, label: 'B' },
          { x: 8, y: 7, label: 'C' },
        ]}
        angleDeg={180}
        showStepsForVertex={0}
        title="180°-os forgatás négyzethálón (= középpontos tükrözés)"
        footer="O→A: 2 jobbra, 1 fel ⇒ O→A': 2 balra, 1 le (O felezi AA'-t)"
      />
    ),
    caption: '180°-os forgatásnál nem cserélődnek fel a lépésszámok, csak mindkét irány az ellentettjére fordul: (2 jobbra, 1 fel) → (2 balra, 1 le).',
  },

  // ── 5. Forgásszimmetrikus alakzatok és legkisebb forgatási szög ──
  { type: 'section', title: 'Forgásszimmetrikus alakzatok és legkisebb forgatási szög' },
  {
    type: 'definition',
    term: 'Forgásszimmetrikus alakzat',
    body: `Egy síkidom **forgásszimmetrikus**, ha létezik olyan $O$ pont (a szimmetria középpontja) és olyan $0^\\circ < \\varphi < 360^\\circ$ szög, amelyre az $O$ körüli $\\varphi$ szögű forgatás az alakzatot **önmagába viszi át**.
- Az ilyen legkisebb pozitív szöget nevezzük az alakzat **legkisebb forgatási szögének** ($\\varphi_{\\min}$).
- Minden olyan többszöröse ($2\\varphi_{\\min}, 3\\varphi_{\\min}, \\dots$), amely $360^\\circ$-nál kisebb, szintén önmagába viszi át az alakzatot.`,
  },
  {
    type: 'text',
    body: `**Szabályos $n$-szögeknél** a $360^\\circ$-os teljes szög $n$ egyenlő részre oszlik a középpont körül, ezért a legkisebb forgatási szög egyszerűen **$\\frac{360^\\circ}{n}$**. Az alábbi táblázat foglalja össze a felvételin előforduló leggyakoribb alakzatokat:

| Alakzat | Forgásszimmetrikus? | Legkisebb forgatási szög | Önmagába vivő szögek ($0^\\circ < \\varphi < 360^\\circ$) |
|---|---|---|---|
| **Szabályos háromszög** ($n=3$) | Igen | **$120^\\circ$** | $120^\\circ, 240^\\circ$ ($2$ db) |
| **Négyzet** ($n=4$) | Igen | **$90^\\circ$** | $90^\\circ, 180^\\circ, 270^\\circ$ ($3$ db) |
| **Szabályos ötszög** ($n=5$) | Igen | **$72^\\circ$** | $72^\\circ, 144^\\circ, 216^\\circ, 288^\\circ$ ($4$ db) |
| **Szabályos hatszög** ($n=6$) | Igen | **$60^\\circ$** | $60^\\circ, 120^\\circ, 180^\\circ, 240^\\circ, 300^\\circ$ ($5$ db) |
| **Szabályos nyolcszög** ($n=8$) | Igen | **$45^\\circ$** | $45^\\circ, 90^\\circ, \\dots, 315^\\circ$ ($7$ db) |
| **Paralelogramma, téglalap, rombusz** | Igen | **$180^\\circ$** | Csak $180^\\circ$ (középpontosan szimmetrikus) |
| **Kör** | Igen | **Bármely $\\varphi$** | Végtelen sok forgatási szögre |
| **Egyenlő szárú háromszög, deltoid, egyenlő szárú trapéz** | **Nem** | Nincs ($360^\\circ$) | Csak a teljes fordulat viszi önmagába |`,
  },
  {
    type: 'figure',
    figure: (
      <RotationalSymmetryFigure
        shape="pentagon"
        angleLabel="72°"
        title="Szabályos ötszög legkisebb forgatási szöge: 360° : 5 = 72°"
        footer="Páratlan oldalszám miatt forgásszimmetrikus, de NEM középpontosan szimmetrikus"
      />
    ),
    caption: 'A szabályos ötszög O középpontja körül 72°-kal elforgatva minden csúcs pontosan a következő csúcs helyére kerül.',
  },
  {
    type: 'figure',
    figure: (
      <RotationalSymmetryFigure
        shape="pinwheel"
        angleLabel="90°"
        title="Négyágú szélkerék: 90°-os forgásszimmetria, 0 szimmetriatengely"
        footer="Egy alakzat lehet forgásszimmetrikus akkor is, ha egyetlen szimmetriatengelye sincs"
      />
    ),
    caption: 'A szélkerék minden 90°-os elforgatásnál önmagát fedi le, de a szárnyak egyirányú hajlása miatt nincs szimmetriatengelye.',
  },
  {
    type: 'mistake',
    title: 'A forgásszimmetria és a középpontos szimmetria összekeverése',
    wrong: `„A szabályos háromszög és a szabályos ötszög forgásszimmetrikus, ezért középpontosan szimmetrikus is.”`,
    why: `A középpontos szimmetria kizárólag a **$180^\\circ$-os** elforgatást jelenti! Mivel $180^\\circ$ nem osztható sem $120^\\circ$-kal, sem $72^\\circ$-kal, a páratlan oldalszámú szabályos sokszögek **nem** középpontosan szimmetrikusak.`,
    right: `Minden középpontosan szimmetrikus alakzat forgásszimmetrikus ($180^\\circ$-kal), de fordítva ez nem mindig igaz: a szabályos háromszög ($120^\\circ$) és ötszög ($72^\\circ$) forgásszimmetrikus, mégsem középpontosan szimmetrikus.`,
  },

  // ── 6. Szögek és háromszögek forgatás után ────────────────
  { type: 'section', title: 'Szögek és háromszögek forgatás után' },
  {
    type: 'rule',
    title: 'Az egyenlő szárú OPP′ háromszög és a két kiemelt eset (90° és 60°)',
    body: `Ha egy $P$ pontot az $O$ pont körül $\\varphi$ ($0^\\circ < \\varphi < 180^\\circ$) szöggel elforgatunk $P'$-be, akkor a forgatás definíciója miatt **$OP = OP'$** és **$\\sphericalangle POP' = \\varphi$**. Ezért az $\\triangle OPP'$ háromszög **mindig egyenlő szárú**!
1. **Általános $\\varphi$ szög esetén:** az alapon fekvő két szög egyenlő:
   $$\\sphericalangle OPP' = \\sphericalangle OP'P = \\frac{180^\\circ - \\varphi}{2}$$
2. **Kiemelt eset: $\\varphi = 90^\\circ$ (derékszögű egyenlő szárú háromszög):**
   - $\\sphericalangle POP' = 90^\\circ$ és $OP = OP'$, így az alapszögek pontosan **$45^\\circ$-osak** ($90^\\circ, 45^\\circ, 45^\\circ$)!
   - A $PP'$ átfogó hossza Pitagorasz tételével: $PP' = OP \\cdot \\sqrt{2}$.
3. **Kiemelt eset: $\\varphi = 60^\\circ$ (szabályos háromszög!):**
   - Ha $OP = OP'$ és a közbezárt szög $60^\\circ$, akkor az alapszögek is $\\frac{180^\\circ - 60^\\circ}{2} = 60^\\circ$-osak!
   - Tehát az $\\triangle OPP'$ háromszög **szabályos háromszög**, vagyis **$PP' = OP = OP'$**!`,
  },
  {
    type: 'figure',
    figure: (
      <RotatedAngleFigure
        variant="isosceles-sweep"
        angleDeg={50}
        alphaLabel="+50°"
        baseAngleLabel="65°"
        title="OP = OP' miatt az OPP' háromszög egyenlő szárú"
        footer="Ha POP'∠ = 50°, akkor OPP'∠ = OP'P∠ = (180° − 50°) : 2 = 65°"
      />
    ),
    caption: 'A forgatás definíciójából (OP = OP′) azonnal következik az egyenlő szárú OPP′ háromszög, amelyet a szögszámításban azonnal használhatsz.',
  },
  {
    type: 'figure',
    figure: (
      <EquilateralRotation60Figure
        sideLabel="r"
        title="60°-os forgatásnál az OPP' háromszög szabályos!"
        footer="OP = OP' és POP'∠ = 60° ⇒ minden szöge 60° és PP' = OP = OP'"
      />
    ),
    caption: 'Különösen kedvelt felvételi és versenytrükk: 60°-os forgatásnál a pont és a képe pontosan olyan messze van egymástól, mint a forgatási középponttól!',
  },
  {
    type: 'tip',
    title: 'A 45°-os négyzet-trükk szögszámításnál',
    body: `Ha egy négyzet vagy derékszögű csúcs körül forgatnak $+90^\\circ$-kal egy belső $P$ pontot $P'$-be, azonnal kösd össze $P$-t és $P'$-t! Az $\\triangle APP'$ háromszög **mindig derékszögű egyenlő szárú**, így szögei automatikusan $90^\\circ, 45^\\circ, 45^\\circ$ — ez adja meg a legtöbb 8. osztályos nehezebb feladat kulcsát.`,
  },

  // ── 7. Egyenesek és szakaszok szöge elforgatás után ───────
  { type: 'section', title: 'Egyenesek és szakaszok szöge elforgatás után' },
  {
    type: 'rule',
    title: 'Mennyivel fordul el egy egyenes vagy szakasz iránya?',
    body: `Ha egy $e$ egyenest (vagy $AB$ szakaszt) egy tetszőleges $O$ pont körül $\\varphi$ szöggel elforgatunk $e'$ (illetve $A'B'$) helyzetbe — **akkor is, ha $O$ nincs rajta az egyenesen!** —, a két egyenes bezárt szöge pontosan a forgatás szögéből adódik:
- **Általános esetben ($0^\\circ < \\varphi \\le 90^\\circ$):** az $e$ és $e'$ egyenesek hajlásszöge éppen **$\\varphi$** (ha $90^\\circ < \\varphi < 180^\\circ$, akkor a hegyesszögű hajlásszög $180^\\circ - \\varphi$).
- **$\\pm 90^\\circ$-os forgatásnál — MERŐLEGES KÉP:** a képegyenes és a képszakasz mindig **merőleges** az eredetire:
  $$AB \\perp A'B' \\qquad \\text{és} \\qquad AB = A'B'$$
- **$180^\\circ$-os forgatásnál — PÁRHUZAMOS KÉP:** a képegyenes párhuzamos az eredetivel ($AB \\parallel A'B'$, vagy egybeesnek, ha $O$ rajta van az egyenesen).`,
  },
  {
    type: 'figure',
    figure: (
      <RotationPropertiesTriangleFigure
        mode="perpendicular-segments"
        title="90°-os forgatás után a képszakasz merőleges az eredetire"
        footer="AOA'∠ = 90° és az AB, A'B' egyenesek M metszéspontjánál is 90°-os szög van"
      />
    ),
    caption: 'Az AB szakaszt az O pont körül +90°-kal elforgatva az A′B′ szakasz egyenese pontosan merőleges lesz AB egyenesére (az M metszéspontnál derékszög jelenik meg).',
  },
  {
    type: 'tip',
    title: 'Villámellenőrzés négyzethálós 90°-os forgatásnál',
    body: `A $90^\\circ$-os merőlegesség kiváló hibaellenőrző: ha az eredeti alakzatban volt egy **vízszintes** oldal, annak a képe $90^\\circ$-os forgatás után biztosan **függőleges** lesz — és fordítva! Ha nem így lett, biztosan elszámoltad az egyik csúcsot.`,
  },

  // ── 8. Egymás utáni forgatások és kapcsolat a tengelyes tükrözéssel ──
  { type: 'section', title: 'Egymás utáni forgatások és kapcsolat a tengelyes tükrözéssel' },
  {
    type: 'rule',
    title: 'Azonos középpont körüli forgatások összege és két metsző tükörtengely',
    body: `1. **Egymás utáni forgatások azonos $O$ pont körül:**
   Ha egy alakzatot először $\\varphi_1$, majd ugyanazon $O$ pont körül $\\varphi_2$ szöggel forgatunk el, a két lépés helyettesíthető egyetlen **$\\varphi_1 + \\varphi_2$** (előjeles összeg!) forgatással $O$ körül.
   - Ha az összeg nagyobb, mint $360^\\circ$ (vagy kisebb, mint $-360^\\circ$), egyszerűen vonj le (vagy adj hozzá) $360^\\circ$-ot (**modulo $360^\\circ$**)!
   - Például: $+210^\\circ + 240^\\circ = +450^\\circ$, ami ugyanaz, mint $450^\\circ - 360^\\circ = \\mathbf{+90^\\circ}$.
   - Ha az összeg $0^\\circ$ (pl. $+75^\\circ$ majd $-75^\\circ$), az alakzat pontosan visszakerül az eredeti helyére.

2. **Két metsző tengelyre való egymás utáni tükrözés = forgatás!**
   Ha két $t_1$ és $t_2$ tükörtengely az $O$ pontban **$\\alpha$ szögben** metszi egymást, és egy $P$ pontot először $t_1$-re, majd $t_2$-re tükrözünk, akkor a végeredmény egy **$O$ körüli $2\\alpha$ szögű forgatás** (a $t_1$-től $t_2$ felé mutató irányban)!
   - Különleges eset: ha $t_1 \\perp t_2$ ($\\alpha = 90^\\circ$), akkor $2\\alpha = 180^\\circ$, vagyis pontosan **középpontos tükrözést** kapunk!`,
  },
  {
    type: 'figure',
    figure: (
      <SuccessiveRotationFigure
        angle1Deg={55}
        angle2Deg={35}
        label1="+55°"
        label2="+35°"
        totalLabel="Összesen: +90°"
        title="Egymás utáni forgatások ugyanazon O pont körül"
        footer="+55° majd +35° elforgatás = egyetlen +90°-os forgatás (POP''∠ = 90°)"
      />
    ),
    caption: 'Azonos középpont körüli egymás utáni forgatások szögei előjelesen összeadódnak: +55° + 35° = +90°.',
  },
  {
    type: 'figure',
    figure: (
      <TwoIntersectingAxesRotationFigure
        axisAngleDeg={40}
        axisAngleLabel="40°"
        rotAngleLabel="+80°"
        title="Két metsző tengelyre tükrözés = 2α szögű forgatás O körül"
        footer="t₁ és t₂ szöge 40° ⇒ t₁, majd t₂ tengelyre tükrözés = +80°-os forgatás O körül"
      />
    ),
    caption: 'A t₁, majd a vele 40°-os szöget bezáró t₂ tengelyre való tükrözés pontosan +80°-os (2 · 40°) elforgatást ad az O metszéspont körül.',
  },
  {
    type: 'tip',
    title: 'Számít a két tükörtengely sorrendje?',
    body: `**Igen!** Ha először $t_1$-re, majd $t_2$-re tükrözöl, a forgatás iránya $t_1$-től $t_2$ felé mutat ($+2\\alpha$). Ha fordított sorrendben ($t_2$, majd $t_1$) tükrözöl, ugyanakkora szögű, de **ellentétes irányú** ($-2\\alpha$) forgatást kapsz! Csak akkor mindegy a sorrend, ha a két tengely merőleges ($\\alpha = 90^\\circ$), mert $+180^\\circ$ és $-180^\\circ$ ugyanaz.`,
  },

  // ── 9. Forgatásos felvételi feladatok ellenőrzése és tipikus csapdák ──
  { type: 'section', title: 'Forgatásos felvételi feladatok ellenőrzése és tipikus csapdák' },
  {
    type: 'mistake',
    title: 'A forgatási irány eltévesztése (+90° helyett −90°)',
    wrong: `„Pozitív irányban $90^\\circ$-kal forgatok, tehát úgy fordítom el az alakzatot, ahogy az óra jár.”`,
    why: `A hétköznapi életben az óramutató járását érezzük „természetesnek”, de a matematikában az óramutató járásával **megegyező** irány a **negatív ($-$)**, és az **ellentétes** a **pozitív ($+$)**!`,
    right: `Rajzolj egy apró íves nyilat a feladat mellé: **$+$ = óra ellenében (balra fel)**, **$-$ = óra szerint (jobbra le)**, és csak ezután számold ki a képcsúcsokat!`,
  },
  {
    type: 'mistake',
    title: 'A forgatási középpontot mindig a síkidom egyik csúcsának hiszik',
    wrong: `„Ha egy háromszöget elforgatunk, akkor az egyik csúcsa biztosan helyben marad.”`,
    why: `Csak akkor marad helyben a háromszög egyik csúcsa, ha az $O$ forgatási középpont **pontosan az a csúcs**! Ha $O$ külső vagy belső pont, akkor a háromszög egyik csúcsa sem fixpont.`,
    right: `Mindig karikázd be az ábrán az **$O$ forgatási középpontot**, és kizárólag belőle indítsd a sugarakat vagy az L-lépéseket!`,
  },
  {
    type: 'tip',
    title: '4 lépéses ellenőrzési lista forgatásos felvételi feladatokhoz',
    body: `Mielőtt továbblépsz a következő feladatra, ellenőrizd ezt a 4 pontot:
1. **Irány:** Jól olvastad le a $+$ (óra elleni) vagy $-$ (óra szerinti) irányt?
2. **Távolság a középponttól:** Minden csúcsra teljesül, hogy $OA = OA'$ (négyzethálón ugyanaz a két lépésszám, csak felcserélve/előjelezve)?
3. **Merőlegesség ($90^\\circ$-nál):** A vízszintes élek függőlegesek, a függőlegesek vízszintesek lettek?
4. **Körüljárás és egybevágóság:** Az alakzat nem „fordult át” tükörképbe, és minden oldala ugyanakkora maradt?`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Forgatás ($O$, $\\varphi$):** $OP = OP'$ és $\\sphericalangle POP' = \\varphi$. Pozitív ($+$): óramutatóval ellentétes; negatív ($-$): óramutatóval egyező.`,
      `**Tulajdonságok:** távolság-, szög- és területtartó, **megtartja a körüljárást**; $0^\\circ < \\lvert \\varphi \\rvert < 360^\\circ$ esetén csak $O$ fixpont.`,
      `**Négyzethálón (L-lépés):** $O \\to P$ $(j\\text{ jobbra}, f\\text{ fel})$ esetén $+90^\\circ \\mapsto (f\\text{ balra}, j\\text{ fel})$, $-90^\\circ \\mapsto (f\\text{ jobbra}, j\\text{ le})$, $180^\\circ \\mapsto (j\\text{ balra}, f\\text{ le})$.`,
      `**$180^\\circ$ és $270^\\circ$:** $180^\\circ$ = középpontos tükrözés $O$-ra; $+270^\\circ = -90^\\circ$ és $-270^\\circ = +90^\\circ$.`,
      `**Forgásszimmetria:** szabályos $n$-szög legkisebb forgatási szöge $\\frac{360^\\circ}{n}$ ($120^\\circ, 90^\\circ, 72^\\circ, 60^\\circ$), a paralelogrammáé/téglalapé/rombuszé $180^\\circ$, a köré bármely szög.`,
      `**Szögszámítás és merőlegesség:** $\\triangle OPP'$ mindig egyenlő szárú ($90^\\circ$-nál $45^\\circ$-os alapszögek, $60^\\circ$-nál szabályos háromszög!); $90^\\circ$-os forgatásnál $AB \\perp A'B'$.`,
      `**Összetett forgatás:** azonos $O$ körül a szögek összeadódnak modulo $360^\\circ$; két $\\alpha$ szögben metsző tengelyre tükrözés = $2\\alpha$ szögű forgatás $O$ körül.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás **IGAZ** egy $+90^\\circ$-os elforgatásra az $O$ pont körül?`,
        options: [
          'Megváltoztatja a háromszög körüljárási irányát',
          'Minden pont fixpont marad',
          'Az $O$-n kívül nincs más fixpontja, és megtartja a körüljárást',
          'Az óramutató járásával megegyező irányba forgat',
        ],
        correct: 2,
        feedback: `A forgatás megtartja a körüljárási irányt, pozitív ($+$) irányban az óramutató járásával ellentétesen forgat, és $0^\\circ < \\varphi < 360^\\circ$ esetén kizárólag az $O$ középpont fixpont.`,
      },
      {
        question: `Egy négyzethálón az $O$ pontból a $P$ pontba $4$ lépés jobbra és $1$ lépés felfelé vezet. Hogyan jutsz el $O$-ból a $+90^\\circ$-kal elforgatott $P'$ pontba?`,
        options: [
          '$1$ balra, $4$ fel',
          '$1$ jobbra, $4$ le',
          '$4$ balra, $1$ fel',
          '$4$ balra, $1$ le',
        ],
        correct: 0,
        feedback: `$+90^\\circ$-os (óramutatóval ellentétes) forgatásnál a „$j$ jobbra, $f$ fel” lépésből **„$f$ balra, $j$ fel”** lesz, tehát **$1$ balra, $4$ fel**.`,
      },
      {
        question: `Melyik egyszerűbb elforgatással egyenértékű az $O$ pont körüli $+270^\\circ$-os forgatás?`,
        options: ['$+90^\\circ$', '$-90^\\circ$', '$180^\\circ$', '$-270^\\circ$'],
        correct: 1,
        feedback: `Mivel $+270^\\circ - 360^\\circ = \\mathbf{-90^\\circ}$, a $+270^\\circ$-os (óra elleni háromnegyed) fordulat pontosan ugyanoda visz, mint a $-90^\\circ$-os (óra szerinti negyed) fordulat.`,
      },
      {
        question: `Mekkora egy szabályos ötszög legkisebb forgatási szöge?`,
        options: ['$60^\\circ$', '$72^\\circ$', '$90^\\circ$', '$108^\\circ$'],
        correct: 1,
        feedback: `A szabályos $n$-szög legkisebb forgatási szöge $\\frac{360^\\circ}{n}$, így az ötszögé $\\frac{360^\\circ}{5} = \\mathbf{72^\\circ}$.`,
      },
      {
        question: `Az $OP$ szakaszt ($OP = 8\\text{ cm}$) az $O$ pont körül $+60^\\circ$-kal elforgatjuk az $OP'$ szakaszba. Mekkora a $PP'$ szakasz hossza?`,
        options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
        correct: 1,
        feedback: `$OP = OP' = 8\\text{ cm}$ és $\\sphericalangle POP' = 60^\\circ$ miatt az $\\triangle OPP'$ háromszög **szabályos**, ezért $PP' = OP = \\mathbf{8\\text{ cm}}$.`,
      },
      {
        question: `Az $OP$ szakaszt az $O$ pont körül $70^\\circ$-kal elforgatjuk az $OP'$ szakaszba. Hány fokos az $\\sphericalangle OPP'$ szög?`,
        options: ['$35^\\circ$', '$55^\\circ$', '$70^\\circ$', '$110^\\circ$'],
        correct: 1,
        feedback: `$OP = OP'$ miatt az $\\triangle OPP'$ háromszög egyenlő szárú, az $O$-nál lévő szárszöge $70^\\circ$, ezért $\\sphericalangle OPP' = \\frac{180^\\circ - 70^\\circ}{2} = \\mathbf{55^\\circ}$.`,
      },
      {
        question: `Az $O$ pont körül egy alakzatot először $+125^\\circ$-kal, majd ugyanazon $O$ pont körül $-35^\\circ$-kal forgatunk el. Milyen egyetlen forgatással helyettesíthető a két művelet?`,
        options: ['$+90^\\circ$-os forgatással', '$+160^\\circ$-os forgatással', '$-90^\\circ$-os forgatással', '$180^\\circ$-os forgatással'],
        correct: 0,
        feedback: `Azonos középpont körüli forgatások előjelesen összeadódnak: $+125^\\circ + (-35^\\circ) = \\mathbf{+90^\\circ}$.`,
      },
      {
        question: `Két tükörtengely az $O$ pontban $35^\\circ$-os szögben metszi egymást. Ha egy alakzatot először az egyik, majd a másik tengelyre tükrözünk, hány fokos forgatást kapunk $O$ körül?`,
        options: ['$35^\\circ$', '$70^\\circ$', '$140^\\circ$', '$180^\\circ$'],
        correct: 1,
        feedback: `Két $\\alpha$ szögben metsző tengelyre való egymás utáni tükrözés a metszéspont körüli **$2\\alpha$** szögű forgatással egyenlő: $2 \\cdot 35^\\circ = \\mathbf{70^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: négyzethálós $+90^\\circ$/$-90^\\circ$/$180^\\circ$/$+270^\\circ$ forgatás, szabályos sokszögek forgásszimmetriája, $60^\\circ$-os szabályos háromszög, négyzetben elforgatott pont, két metsző tükörtengely és pontozott 8. osztályos felvételi feladatok.`,
  },
];
