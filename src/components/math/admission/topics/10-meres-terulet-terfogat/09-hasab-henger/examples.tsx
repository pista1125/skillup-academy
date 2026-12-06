import type { ExamType, LessonBlock } from '../../../types';
import {
  CylinderAndNetFigure,
  PracticalCylinderTankFigure,
  PrismLateralNetFigure,
  TriangularPrismFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 10.9 Hasáb és henger – KIDOLGOZOTT FELADATOK (kizárólag 8. osztályosoknak / '9-osztaly').
 */
export const hasabHengerExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a hasáb és henger feladatai az általános képletekre épülnek ($V = T_{\\text{alap}} \\cdot m$, $A = 2 T_{\\text{alap}} + K_{\\text{alap}} \\cdot m$), különös tekintettel a **derékszögű háromszög és trapéz alapú hasábokra**, a **henger kiterített palástjára**, valamint a gyakorlati szöveges feladatokra (nyitott tartály, vízszint, festőhenger, csatorna). Ügyelj arra, hogy a feladat $\\pi$-vel kifejezve vagy $\\pi \\approx 3{,}14$-gyel közelítve kéri-e a választ!`,
    typicalTasks: [
      'Számítsd ki egy derékszögű háromszög vagy trapéz alapú egyenes hasáb felszínét és térfogatát!',
      'Határozd meg egy henger palástját, teljes felszínét és térfogatát adott sugárból (vagy átmérőből) és magasságból!',
      'Oldj meg gyakorlati feladatot (nyitott kút/tartály, festőhenger, kiterített téglalapból hajtott henger)!',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Derékszögű háromszög alapú hasáb felszíne és térfogata',
    difficulty: 1,
    basedOn: 'Az egyenes hasáb térfogata és felszíne',
    levels: NYOLCADIK,
    problem: `Egy egyenes hasáb alaplapja egy $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$ oldalú derékszögű háromszög, a hasáb testmagassága pedig $m = 12\\text{ cm}$.
a) Számítsd ki a hasáb **térfogatát** ($V$)!
b) Számítsd ki a hasáb **palástjának** ($P$) és teljes **felszínének** ($A$) a területét!`,
    figure: (
      <TriangularPrismFigure
        variant="right-triangle"
        aLabel="a = 6 cm"
        bLabel="b = 8 cm"
        cLabel="c = 10 cm"
        mLabel="m = 12 cm"
        title="6 cm, 8 cm, 10 cm-es háromszög alapú hasáb"
      />
    ),
    steps: [
      {
        text: `**a)** A derékszögű háromszög alaplap két befogója $6\\text{ cm}$ és $8\\text{ cm}$ ($6^2 + 8^2 = 10^2$):
$$T_{\\text{alap}} = \\frac{6 \\cdot 8}{2} = 24\\text{ cm}^2.$$
Ebből a hasáb térfogata:
$$V = T_{\\text{alap}} \\cdot m = 24 \\cdot 12 = \\mathbf{288\\text{ cm}^3}.$$`,
      },
      {
        text: `**b)** Az alaplap kerülete $K_{\\text{alap}} = 6 + 8 + 10 = 24\\text{ cm}$. Így a palást területe:
$$P = K_{\\text{alap}} \\cdot m = 24 \\cdot 12 = \\mathbf{288\\text{ cm}^2}.$$
A teljes felszín ($2$ alaplap + palást):
$$A = 2 \\cdot 24 + 288 = 48 + 288 = \\mathbf{336\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $V = \\mathbf{288\\text{ cm}^3}$; b) $P = \\mathbf{288\\text{ cm}^2}$, $A = \\mathbf{336\\text{ cm}^2}$.`,
  },
  {
    type: 'example',
    title: 'Egyenes körhenger felszíne és térfogata (π-vel)',
    difficulty: 1,
    basedOn: 'Az egyenes körhenger felszíne és térfogata',
    levels: NYOLCADIK,
    problem: `Egy egyenes körhenger alapkörének átmérője $d = 10\\text{ cm}$, magassága $m = 8\\text{ cm}$.
Számítsd ki $\\pi$-vel kifejezve a henger:
a) térfogatát ($V$)!
b) palástját ($P$) és teljes felszínét ($A$)!`,
    figure: (
      <CylinderAndNetFigure
        rLabel="r = 5 cm (d = 10 cm)"
        mLabel="m = 8 cm"
        showNet={false}
        title="10 cm átmérőjű, 8 cm magas egyenes körhenger"
        footer="Először mindig felezd meg az átmérőt, hogy megkapd a sugarat: r = d / 2!"
      />
    ),
    steps: [
      {
        text: `**a)** Vigyázat: az átmérő $d = 10\\text{ cm}$, ezért a sugár $r = \\frac{10}{2} = 5\\text{ cm}$!
Az alapkör területe $T_{\\text{alap}} = r^2\\pi = 5^2\\pi = 25\\pi\\text{ cm}^2$.
A térfogat:
$$V = 25\\pi \\cdot 8 = \\mathbf{200\\pi\\text{ cm}^3}.$$`,
      },
      {
        text: `**b)** A palást területe:
$$P = 2r\\pi \\cdot m = 2 \\cdot 5\\pi \\cdot 8 = \\mathbf{80\\pi\\text{ cm}^2}.$$
A teljes felszín:
$$A = 2 \\cdot 25\\pi + 80\\pi = 50\\pi + 80\\pi = \\mathbf{130\\pi\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $V = \\mathbf{200\\pi\\text{ cm}^3}$; b) $P = \\mathbf{80\\pi\\text{ cm}^2}$, $A = \\mathbf{130\\pi\\text{ cm}^2}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Trapéz alapú hasáb (öntözőcsatorna)',
    difficulty: 2,
    basedOn: 'Trapéz és háromszög alapú hasábok a gyakorlatban',
    levels: NYOLCADIK,
    problem: `Egy $2\\text{ m}$ hosszú (hasábmagasságú) betongyűjtő vályú keresztmetszete egy egyenlő szárú trapéz: párhuzamos alapjai $a = 10\\text{ dm}$ és $c = 6\\text{ dm}$, a trapéz magassága $m_{\\text{trap}} = 4\\text{ dm}$, két szára pedig $5\\text{ dm}$-es.
a) Hány liter víz fér el a csatornában, ha színültig van?
b) Hány $\\text{dm}^2$ a hasáb palástjának (a $4$ oldallapnak) a területe?`,
    figure: (
      <PracticalCylinderTankFigure
        variant="trapezoid-prism"
        extraLabel="a = 10 dm, c = 6 dm"
        mLabel="m = 20 dm"
        title="Trapéz alapú egyenes hasáb (vályú)"
        footer="Ne felejtsd el a 2 m-t deciméterre átváltani (2 m = 20 dm)!"
      />
    ),
    steps: [
      {
        text: `**a)** Váltsuk át a csatorna hosszát deciméterbe: $m = 2\\text{ m} = 20\\text{ dm}$.
A trapéz alaplap területe:
$$T_{\\text{alap}} = \\frac{a + c}{2} \\cdot m_{\\text{trap}} = \\frac{10 + 6}{2} \\cdot 4 = 8 \\cdot 4 = 32\\text{ dm}^2.$$
A térfogat:
$$V = T_{\\text{alap}} \\cdot m = 32 \\cdot 20 = 640\\text{ dm}^3 = \\mathbf{640\\text{ liter}}.$$`,
      },
      {
        text: `**b)** A trapéz alap kerülete: $K_{\\text{alap}} = 10 + 6 + 5 + 5 = 26\\text{ dm}$.
A palást területe:
$$P = K_{\\text{alap}} \\cdot m = 26 \\cdot 20 = \\mathbf{520\\text{ dm}^2}.$$`,
      },
    ],
    answer: `a) **$640\\text{ liter}$** víz fér bele; b) a palást **$520\\text{ dm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Festőhenger és kiterített téglalap',
    difficulty: 2,
    basedOn: 'Gyakorlati hengeres feladatok (tartály, festőhenger, cső)',
    levels: NYOLCADIK,
    problem: `Egy festőhenger alapkörének átmérője $d = 7\\text{ cm}$, a henger szélessége (magassága) $m = 20\\text{ cm}$. Használjuk a $\\pi \\approx \\frac{22}{7}$ közelítést!
a) Hány $\\text{cm}^2$ falfelületet fest be a henger **egyetlen** teljes körbefordulása alatt?
b) Hány teljes fordulatot kell megtennie a hengernek egy $4{,}4\\text{ m}^2$-es fal teljes lefestéséhez?`,
    figure: (
      <PracticalCylinderTankFigure
        variant="roller"
        rLabel="r = 3,5 cm (d = 7 cm)"
        mLabel="m = 20 cm"
        title="Festőhenger egy fordulata = palástterület"
        footer="Egy fordulat alatt pontosan a palást területét (d · π · m) fedi le!"
      />
    ),
    steps: [
      {
        text: `**a)** Egy teljes fordulat alatt a festőhenger pontosan a **palástjának** ($P$) területét festi be:
$$P = d \\cdot \\pi \\cdot m \\approx 7 \\cdot \\frac{22}{7} \\cdot 20 = 22 \\cdot 20 = \\mathbf{440\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** Váltsuk át a fal területét $\\text{cm}^2$-be: $4{,}4\\text{ m}^2 = 4{,}4 \\cdot 10\\,000 = 44\\,000\\text{ cm}^2$.
A szükséges fordulatok száma:
$$\\frac{44\\,000}{440} = \\mathbf{100\\text{ fordulat}}.$$`,
      },
    ],
    answer: `a) Egy fordulattal **$440\\text{ cm}^2$**; b) **$100$ fordulat** szükséges.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Téglalapból hajlított kétféle henger térfogatának összehasonlítása',
    difficulty: 3,
    basedOn: 'Az egyenes körhenger felszíne és térfogata',
    levels: NYOLCADIK,
    problem: `Adott egy $20\\text{ cm} \\times 12\\text{ cm}$-es téglalap alakú kartonlap.
- Az **első esetben** a $20\\text{ cm}$-es oldalát hajlítjuk körbe (így az alapkör kerülete $20\\text{ cm}$, a henger magassága $12\\text{ cm}$ lesz).
- A **második esetben** a $12\\text{ cm}$-es oldalát hajlítjuk körbe (az alapkör kerülete $12\\text{ cm}$, a magasság $20\\text{ cm}$).
Melyik henger **térfogata** lesz nagyobb, és hányadrésze a kisebbik a nagyobbnak? (Számolj pontosan $\\pi$-vel!)`,
    figure: (
      <CylinderAndNetFigure
        rLabel="K = 20 vagy 12"
        mLabel="m = 12 vagy 20"
        circumferenceLabel="2rπ"
        title="Ugyanaz a palástlap kétféleképpen hengerítve"
        footer="Mindkét henger palástja 240 cm², de a sugaraik különbözőek!"
      />
    ),
    steps: [
      {
        text: `**1. henger:** $K_1 = 2r_1\\pi = 20 \\implies r_1 = \\frac{10}{\\pi}\\text{ cm}$, $m_1 = 12\\text{ cm}$.
$$V_1 = r_1^2 \\pi \\cdot m_1 = \\left(\\frac{10}{\\pi}\\right)^2 \\pi \\cdot 12 = \\frac{100}{\\pi^2} \\cdot \\pi \\cdot 12 = \\frac{1200}{\\pi}\\text{ cm}^3.$$`,
      },
      {
        text: `**2. henger:** $K_2 = 2r_2\\pi = 12 \\implies r_2 = \\frac{6}{\\pi}\\text{ cm}$, $m_2 = 20\\text{ cm}$.
$$V_2 = r_2^2 \\pi \\cdot m_2 = \\left(\\frac{6}{\\pi}\\right)^2 \\pi \\cdot 20 = \\frac{36}{\\pi} \\cdot 20 = \\frac{720}{\\pi}\\text{ cm}^3.$$`,
      },
      {
        text: `Hasonlítsuk össze a két térfogatot: $V_1 > V_2$ (a szélesebb, alacsonyabb henger térfogata a nagyobb!). Arányuk:
$$\\frac{V_2}{V_1} = \\frac{720 / \\pi}{1200 / \\pi} = \\frac{720}{1200} = \\frac{3}{5}.$$`,
      },
    ],
    answer: `Az **első henger** (amelynek a hosszabbik, $20\\text{ cm}$-es oldala az alapkör kerülete) térfogata nagyobb; a kisebbik térfogat a nagyobbiknak pontosan az **$\\frac{3}{5}$-öd** része.`,
  },
  {
    type: 'example',
    title: 'Vízszint-emelkedés hengeres tartályba merített hasábtól',
    difficulty: 3,
    basedOn: 'Gyakorlati hengeres feladatok (tartály, festőhenger, cső)',
    levels: NYOLCADIK,
    problem: `Egy $r = 10\\text{ cm}$ sugarú henger alakú vödörben $12\\text{ cm}$ magasan áll a víz (használd $\\pi \\approx 3{,}14$-et). Beleállítunk függőlegesen egy $5\\text{ cm} \\times 4\\text{ cm}$ alapú, $20\\text{ cm}$ magas tömör fémhasábot úgy, hogy a hasáb alja leér a vödör fenekére, és egy része kilóg a vízből.
Hány centiméterre emelkedik meg a vízszint a vödörben? (Kerekíts két tizedesjegyre!)`,
    steps: [
      {
        text: `Számoljuk ki a vödör alapkörének területét:
$$T_{\\text{henger}} = r^2\\pi \\approx 10^2 \\cdot 3{,}14 = 314\\text{ cm}^2.$$
A vödörben lévő víz térfogata:
$$V_{\\text{víz}} = 314 \\cdot 12 = 3768\\text{ cm}^3.$$`,
      },
      {
        text: `Amikor beleállítjuk a $5 \\times 4 = 20\\text{ cm}^2$ alapterületű tömör hasábot (amely magasabb, mint a vízszint!), a víz mostantól csak a maradék szabad gyűrű alakú alapterületen tud elhelyezkedni:
$$T_{\\text{szabad}} = T_{\\text{henger}} - T_{\\text{hasáb}} = 314 - 20 = 294\\text{ cm}^2.$$`,
      },
      {
        text: `Mivel a víz térfogata változatlan ($3768\\text{ cm}^3$), az új vízmagasság:
$$h' = \\frac{3768}{294} \\approx \\mathbf{12{,}82\\text{ cm}}.$$
(Ellenőrzés: $12{,}82\\text{ cm} < 20\\text{ cm}$, tehát a hasáb valóban kilóg a vízből!)`,
      },
    ],
    answer: `A vízszint körülbelül **$12{,}82\\text{ cm}$-re** emelkedik.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák', levels: NYOLCADIK },
  {
    type: 'mistake',
    title: 'Összekeveri az átmérőt (d) a sugárral (r) a henger térfogatában',
    levels: NYOLCADIK,
    wrong: `„Egy $10\\text{ cm}$ átmérőjű henger alapkörének területe $10^2 \\cdot \\pi = 100\\pi\\text{ cm}^2$.”`,
    why: `A területképletben a **sugár** ($r = \\frac{d}{2}$) szerepel, nem az átmérő! Ha az átmérővel számolsz, a valódi térfogat **négyszeresét** kapod.`,
    right: `Ha $d = 10\\text{ cm}$, akkor $r = 5\\text{ cm}$, így $T_{\\text{alap}} = 5^2\\pi = \\mathbf{25\\pi\\text{ cm}^2}$!`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin', levels: NYOLCADIK },
  {
    type: 'exam-task',
    title: 'Háromszög alapú hasáb és henger összehasonlítása (8. osztályos felvételi)',
    points: 7,
    levels: NYOLCADIK,
    problem: `a) Egy egyenes hasáb alaplapja egy olyan egyenlő szárú háromszög, amelynek alapja $a = 12\\text{ cm}$, szárainak hossza $b = 10\\text{ cm}$, az alaphoz tartozó magassága pedig $m_a = 8\\text{ cm}$. A hasáb testmagassága $m = 15\\text{ cm}$. Számítsd ki a hasáb **térfogatát** és **felszínét**!
b) Egy felül nyitott, henger alakú esővízgyűjtő hordó alapkörének átmérője $d = 6\\text{ dm}$, magassága $m = 10\\text{ dm}$. Számítsd ki ($\\pi \\approx 3{,}14$-gyel), hány **liter** víz fér bele színültig, és hány $\\text{dm}^2$ bádogból készült a hordó!`,
    steps: [
      {
        text: `**a)** Az alaplap területe és kerülete:
$$T_{\\text{alap}} = \\frac{12 \\cdot 8}{2} = 48\\text{ cm}^2, \\qquad K_{\\text{alap}} = 12 + 10 + 10 = 32\\text{ cm}.$$
Ebből a hasáb térfogata és felszíne:
$$V = 48 \\cdot 15 = \\mathbf{720\\text{ cm}^3},$$
$$P = 32 \\cdot 15 = 480\\text{ cm}^2 \\implies A = 2 \\cdot 48 + 480 = 96 + 480 = \\mathbf{576\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** A hordó sugara $r = \\frac{6}{2} = 3\\text{ dm}$.
Térfogata (űrtartalma):
$$V_{\\text{hordó}} = r^2\\pi \\cdot m \\approx 3^2 \\cdot 3{,}14 \\cdot 10 = 9 \\cdot 31{,}4 = \\mathbf{282{,}6\\text{ dm}^3 = 282{,}6\\text{ liter}}.$$
Mivel a hordó **felül nyitott**, csak $1$ alapkörrel ($3^2 \\cdot 3{,}14 = 28{,}26\\text{ dm}^2$) és a palásttal ($2 \\cdot 3 \\cdot 3{,}14 \\cdot 10 = 188{,}4\\text{ dm}^2$) számolunk:
$$A_{\\text{nyitott}} = 28{,}26 + 188{,}4 = \\mathbf{216{,}66\\text{ dm}^2}.$$`,
      },
    ],
    answer: `a) $V = \\mathbf{720\\text{ cm}^3}$, $A = \\mathbf{576\\text{ cm}^2}$; b) **$282{,}6\\text{ liter}$** és **$216{,}66\\text{ dm}^2$**.`,
    scoring: [
      `a) 3 pont: 1 pont a $T_{\\text{alap}} = 48\\text{ cm}^2$ kiszámításáért, 1 pont a $V = 720\\text{ cm}^3$-ért, 1 pont a teljes felszínért ($576\\text{ cm}^2$).`,
      `b) 4 pont: 1 pont az $r = 3\\text{ dm}$ sugárért, 1 pont a $282{,}6\\text{ liter}$ térfogatért, 2 pont a felül nyitott felszín ($216{,}66\\text{ dm}^2$) kiszámításáért.`,
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a hasábok és a henger képleteit, a kiterített palástot vagy a gyakorlati trükköket? Kattints vissza a Tananyag fülre!`,
  },
];
