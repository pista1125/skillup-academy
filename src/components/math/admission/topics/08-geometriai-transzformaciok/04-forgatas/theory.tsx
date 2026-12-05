import type { LessonBlock } from '../../../types';
import {
  GridRotationFigure,
  RotatedAngleFigure,
  RotationalSymmetryFigure,
  RotationDefinitionFigure,
  RotationPropertiesTriangleFigure,
  SuccessiveRotationFigure,
} from './figures';

/**
 * 8.4 Forgatás – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const forgatasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A **forgatás** a négy alapvető egybevágósági transzformáció egyike (a tengelyes tükrözés, az eltolás és a középpontos tükrözés mellett). A 8. osztályos központi felvételin leggyakrabban **négyzethálón** ($90^\\circ$-os és $180^\\circ$-os elforgatás), **forgásszimmetrikus alakzatok** legkisebb forgásszögének meghatározásánál, valamint **szögszámítási feladatokban** (amikor egy háromszöget vagy szakaszt egy csúcs körül elforgatnak) találkozol vele.`,
  },

  // ── 1. A forgatás fogalma, iránya és tulajdonságai ────────
  { type: 'section', title: 'A forgatás fogalma, iránya és tulajdonságai' },
  {
    type: 'definition',
    term: 'Forgatás a síkban',
    body: `Adott a síkban egy rögzített **$O$ pont** (a **forgatás középpontja**) és egy irányított **$\\alpha$ szög** (a **forgatás szöge**).
- Egy tetszőleges $P$ pont ($P \\neq O$) képe az a $P'$ pont, amelyre:
  1. **$OP = OP'$** (a középponttól mért távolsága változatlan marad), és
  2. az irányított szög **$\\sphericalangle POP' = \\alpha$**.
- Maga az $O$ középpont **helyben marad** ($O' = O$).
- **Pozitív forgatási irány ($+$):** az óramutató járásával **ellentétes** irány (pl. $+90^\\circ$).
- **Negatív forgatási irány ($-$):** az óramutató járásával **megegyező** irány (pl. $-90^\\circ$).`,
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
    caption: 'A P pont +90°-os elforgatottja az O pont körül az óramutató járásával ellentétesen haladva érhető el ugyanakkora OP = OP\' sugáron; O-nál derékszög keletkezik.',
  },
  {
    type: 'rule',
    title: 'A forgatás alapvető tulajdonságai',
    body: `Mivel a forgatás **egybevágósági transzformáció**, az alábbi tulajdonságok minden szögre igazak:

| Tulajdonság | Mit jelent a forgatásnál? | Megjegyzés / kivétel |
|---|---|---|
| **Távolságtartó** | $A'B' = AB$ minden szakaszra | A forgatott alakzat mérete pontosan ugyanakkora |
| **Szögtartó** | $\\sphericalangle A'B'C' = \\sphericalangle ABC$ | Minden belső és külső szög változatlan marad |
| **Körüljárási irány** | **Megtartja** a körüljárást | Az $A \\to B \\to C$ sorrend nem fordul meg (ellentétben a tengelyes tükrözéssel) |
| **Fixpontok** | $0^\\circ < \\lvert \\alpha \\rvert < 360^\\circ$ esetén **csak az $O$ középpont** | $0^\\circ$-nál vagy $360^\\circ$-nál a sík minden pontja fixpont |
| **Különleges eset: $180^\\circ$** | A $+180^\\circ$-os és $-180^\\circ$-os forgatás azonos | Megegyezik az $O$ pontra vett **középpontos tükrözéssel** |`,
  },
  {
    type: 'tip',
    title: 'Hogyan ne keverd össze a +90° és a -90° irányt?',
    body: `Képzelj el egy analóg órát: a mutatók $12 \\to 3 \\to 6 \\to 9$ irányban járnak — ez a **negatív ($-$)** irány. Matematikában viszont az óramutató járásával **szembe** ($3 \\to 12 \\to 9 \\to 6$) haladunk **pozitív ($+$)** irányban! Ha a feladat csak annyit mond, hogy *„pozitív irányban $90^\\circ$-kal”*, az mindig az óramutató járásával **ellentétes** fordulás.`,
  },

  // ── 2. Forgatás négyzethálón 90°-kal és 180°-kal ──────────
  { type: 'section', title: 'Forgatás négyzethálón 90°-kal és 180°-kal' },
  {
    type: 'rule',
    title: 'A „derékszögű lépcső” módszer négyzethálón',
    body: `Négyzethálón szögmérő és körző nélkül, **lépések számolásával** tudsz pontosan forgatni az $O$ rácspont körül! Indulj el $O$-ból a kérdéses $P$ csúcs felé vízszintesen és függőlegesen, majd fordítsd el magát a két lépésirányt:

| Forgatás | Ha $O$-ból $P$-be: $j$ jobbra, $f$ fel | Mit jelent $O$-ból $P'$-be? |
|---|---|---|
| **$+90^\\circ$** (óra elleni) | $j$ jobbra, $f$ fel | **$f$ balra, $j$ fel** |
| **$-90^\\circ$** (óra szerinti) | $j$ jobbra, $f$ fel | **$f$ jobbra, $j$ le** |
| **$180^\\circ$** (félfordulat) | $j$ jobbra, $f$ fel | **$j$ balra, $f$ le** |

*Minden $90^\\circ$-os forgatásnál a „jobbra” lépésből „fel” ($+$) vagy „le” ($-$) lesz, tehát a két irány szerepe **felcserélődik**!*`,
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
    caption: 'A négyzethálón minden csúcsot külön viszünk át a lépésszabállyal: A (2 jobbra, 1 fel) → A\' (1 balra, 2 fel). Látható, hogy az OA és OA\' szakasz merőleges egymásra.',
  },
  {
    type: 'rule',
    title: 'Mit okoz a 90°-os forgatás a szakaszokkal?',
    body: `Ha egy alakzatot vagy egy $AB$ szakaszt **$\\pm 90^\\circ$-kal** elforgatunk az $O$ pont körül $A'B'$-be, akkor:
- az eredeti és a képszakasz **egyenlő hosszúságú** ($AB = A'B'$), és
- a két szakasz egyenese **merőleges egymásra**: **$AB \\perp A'B'$**!
Ez akkor is igaz, ha az $O$ forgatási középpont nem esik rá az $AB$ szakaszra.`,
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
    caption: 'Az AB szakaszt az O pont körül +90°-kal elforgatva az A\'B\' szakasz pontosan merőleges lesz AB-re (az M metszéspontnál derékszög jelenik meg).',
  },
  {
    type: 'mistake',
    title: 'A lépésszámok felcserélésének elmulasztása 90°-os forgatásnál',
    wrong: `„$O$-ból $A$-ba $3$ jobbra és $1$ fel kell menni. $+90^\\circ$-os forgatás után $3$ balra és $1$ fel megyek.”`,
    why: `Ha csak a vízszintes irányt fordítod meg, az egy **tengelyes tükrözés** a függőleges tengelyre! $90^\\circ$-os forgatásnál a vízszintes és a függőleges lépésszám **helyet cserél** egymással.`,
    right: `$+90^\\circ$-nál ($3$ jobbra, $1$ fel) helyett **$1$ balra, $3$ fel** lesz az új lépés ($O \\to A'$).`,
  },

  // ── 3. Forgásszimmetrikus alakzatok és legkisebb forgásszög ──
  { type: 'section', title: 'Forgásszimmetrikus alakzatok és legkisebb forgásszög' },
  {
    type: 'definition',
    term: 'Forgásszimmetrikus alakzat',
    body: `Egy síkidom **forgásszimmetrikus**, ha létezik olyan $O$ pont (a szimmetria középpontja) és olyan $0^\\circ < \\alpha < 360^\\circ$ szög, amelyre az $O$ körüli $\\alpha$ szögű forgatás az alakzatot **önmagába viszi át**.
- Az ilyen legkisebb pozitív szöget nevezzük az alakzat **legkisebb forgásszögének** (vagy a forgásszimmetria szögének).
- Minden olyan többszöröse ($2\\alpha, 3\\alpha, \\dots$), amely $360^\\circ$-nál kisebb, szintén önmagába viszi át az alakzatot.`,
  },
  {
    type: 'text',
    body: `Szabályos $n$-szögeknél a legkisebb forgásszög egyszerűen $\\frac{360^\\circ}{n}$. Az alábbi táblázat foglalja össze a felvételin előforduló leggyakoribb alakzatokat:

| Alakzat | Forgásszimmetrikus? | Legkisebb forgásszög | Hány fokonként ismétlődik ($< 360^\\circ$)? |
|---|---|---|---|
| **Szabályos háromszög** ($n=3$) | Igen | **$120^\\circ$** | $120^\\circ, 240^\\circ$ |
| **Négyzet** ($n=4$) | Igen | **$90^\\circ$** | $90^\\circ, 180^\\circ, 270^\\circ$ |
| **Szabályos ötszög** ($n=5$) | Igen | **$72^\\circ$** | $72^\\circ, 144^\\circ, 216^\\circ, 288^\\circ$ |
| **Szabályos hatszög** ($n=6$) | Igen | **$60^\\circ$** | $60^\\circ, 120^\\circ, 180^\\circ, 240^\\circ, 300^\\circ$ |
| **Szabályos nyolcszög** ($n=8$) | Igen | **$45^\\circ$** | $45^\\circ, 90^\\circ, \\dots, 315^\\circ$ |
| **Paralelogramma, téglalap, rombusz** | Igen | **$180^\\circ$** | Csak $180^\\circ$ (középpontosan szimmetrikus) |
| **Kör** | Igen | **Tetszőleges $\\alpha$** | Végtelen sok forgatási szögre |
| **Egyenlő szárú háromszög, deltoid, egyenlő szárú trapéz** | **Nem** | Nincs ($360^\\circ$) | Csak a teljes fordulat viszi önmagába |`,
  },
  {
    type: 'figure',
    figure: (
      <RotationalSymmetryFigure
        shape="pentagon"
        angleLabel="72°"
        title="Szabályos ötszög legkisebb forgásszöge: 360° : 5 = 72°"
        footer="Páratlan oldalszám miatt forgásszimmetrikus, de NEM középpontosan szimmetrikus"
      />
    ),
    caption: 'A szabályos ötszög O középpontja körül 72°-kal elforgatva minden csúcs pontosan a következő csúcs helyére kerül.',
  },
  {
    type: 'mistake',
    title: 'A forgásszimmetria és a középpontos szimmetria összekeverése',
    wrong: `„A szabályos háromszög és a szabályos ötszög forgásszimmetrikus, ezért középpontosan szimmetrikus is.”`,
    why: `A középpontos szimmetria kizárólag a **$180^\\circ$-os** elforgatást jelenti! Mivel $180^\\circ$ nem osztható sem $120^\\circ$-kal, sem $72^\\circ$-kal, a páratlan oldalszámú szabályos sokszögek **nem** középpontosan szimmetrikusak.`,
    right: `Minden középpontosan szimmetrikus alakzat forgásszimmetrikus ($180^\\circ$-kal), de fordítva ez nem mindig igaz: a szabályos háromszög ($120^\\circ$) és ötszög ($72^\\circ$) forgásszimmetrikus, mégsem középpontosan szimmetrikus.`,
  },

  // ── 4. Szögszámítás forgatás után és egymás utáni forgatások ──
  { type: 'section', title: 'Szögszámítás forgatás után és egymás utáni forgatások' },
  {
    type: 'rule',
    title: 'Három kulcseszköz forgatásos szögszámításhoz',
    body: `Ha egy feladatban elforgatnak egy szakaszt, háromszöget vagy négyzetet, szinte mindig ezekre van szükséged:
1. **Egyenlő szárú háromszög keletkezik:** Mivel $OP = OP'$ és $\\sphericalangle POP' = \\alpha$, az $\\triangle OPP'$ háromszög **egyenlő szárú**! Alapon fekvő szögei:
   $$\\sphericalangle OPP' = \\sphericalangle OP'P = \\frac{180^\\circ - \\alpha}{2}$$
   Különleges eset: ha $\\alpha = 90^\\circ$, akkor $\\triangle OPP'$ **derékszögű egyenlő szárú** háromszög, így alapszögei **$45^\\circ$**-osak!
2. **Szögtartás:** Az elforgatott háromszög szögei pontosan megegyeznek az eredeti háromszög megfelelő szögeivel.
3. **Egymás utáni forgatások azonos $O$ pont körül:** Ha egy alakzatot először $\\alpha_1$, majd ugyanazon $O$ pont körül $\\alpha_2$ szöggel forgatunk el, a két lépés helyettesíthető egyetlen $\\alpha_1 + \\alpha_2$ (előjeles összeg!) forgatással.`,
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
    caption: 'A forgatás definíciójából (OP = OP\') azonnal következik az egyenlő szárú OPP\' háromszög, amelyet a szögszámításban azonnal használhatsz.',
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
    type: 'tip',
    title: 'Gyors ellenőrzés szögszámításnál: nézd a csúcsok összegét vagy a 45°-os trükköt',
    body: `Ha egy négyzet vagy derékszögű csúcs körül forgatnak $+90^\\circ$-kal egy belső $P$ pontot $P'$-be, azonnal kösd össze $P$-t és $P'$-t! Az $\\triangle APP'$ háromszög **mindig derékszögű egyenlő szárú**, így szögei automatikusan $90^\\circ, 45^\\circ, 45^\\circ$ — ez adja meg a legtöbb 8. osztályos nehezebb feladat kulcsát.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Forgatás ($O$, $\\alpha$):** $OP = OP'$ és $\\sphericalangle POP' = \\alpha$. Pozitív ($+$): óramutatóval ellentétes; negatív ($-$): óramutatóval egyező.`,
      `**Tulajdonságok:** távolságtartó, szögtartó, **megtartja a körüljárást**; $0^\\circ < \\lvert \\alpha \\rvert < 360^\\circ$ esetén csak $O$ fixpont; $180^\\circ$ = középpontos tükrözés.`,
      `**Négyzethálón:** $O \\to P$ $(j\\text{ jobbra}, f\\text{ fel})$ esetén $+90^\\circ \\mapsto (f\\text{ balra}, j\\text{ fel})$, $-90^\\circ \\mapsto (f\\text{ jobbra}, j\\text{ le})$, $180^\\circ \\mapsto (j\\text{ balra}, f\\text{ le})$.`,
      `**$90^\\circ$-os merőlegesség:** $90^\\circ$-kal elforgatott szakasz merőleges az eredetire ($AB \\perp A'B'$).`,
      `**Forgásszimmetria:** szabályos $n$-szög legkisebb forgásszöge $\\frac{360^\\circ}{n}$ ($120^\\circ, 90^\\circ, 72^\\circ, 60^\\circ$), a paralelogrammáé $180^\\circ$.`,
      `**Szögszámítás:** az $\\triangle OPP'$ háromszög mindig egyenlő szárú ($OP = OP'$); $90^\\circ$-nál alapszögei $45^\\circ$-osak.`,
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
        feedback: `A forgatás megtartja a körüljárási irányt, pozitív ($+$) irányban az óramutató járásával ellentétesen forgat, és $0^\\circ < \\alpha < 360^\\circ$ esetén kizárólag az $O$ középpont fixpont.`,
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
        question: `Mekkora egy szabályos ötszög legkisebb forgásszöge?`,
        options: ['$60^\\circ$', '$72^\\circ$', '$90^\\circ$', '$108^\\circ$'],
        correct: 1,
        feedback: `A szabályos $n$-szög legkisebb forgásszöge $\\frac{360^\\circ}{n}$, így az ötszögé $\\frac{360^\\circ}{5} = \\mathbf{72^\\circ}$.`,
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
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: négyzethálós $+90^\\circ$/$-90^\\circ$/$180^\\circ$ forgatás, szabályos sokszögek forgásszimmetriája, négyzetben elforgatott háromszög és pontozott 8. osztályos felvételi feladatok.`,
  },
];
