import type { LessonBlock } from '../../../types';
import {
  EquilateralCentersFigure,
  IsoscelesCoincidentLineFigure,
  RightTriangleSpecialLinesFigure,
} from './figures';

/**
 * 9.6 Nevezetes vonalak különleges háromszögekben – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mező karakterre pontosan megegyezik a `theory.tsx` egyik szakaszcímével!
 */
export const kulonlegesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **különleges háromszögek nevezetes vonalai** szinte mindig szögszámítással vagy rövid, okos hossz-számítással jelennek meg: az **egyenlő szárú háromszög** szimmetriatengelye körüli szögek, a **szabályos háromszög** $R = 2r$ és $m = 3r$ kapcsolata, valamint a **derékszögű háromszög** $s_c = R = \\frac{c}{2}$ tulajdonsága és az ebből kapott két egyenlő szárú rész-háromszög.`,
    typicalTasks: [
      'Egyenlő szárú háromszög szögeinek kiszámítása a szimmetriatengely (mint szögfelező és magasság) alapján',
      'Szabályos háromszög magasságának, beírt és köré írt körének sugarának meghatározása ($R : r = 2 : 1$)',
      'Derékszögű háromszög átfogóhoz tartozó súlyvonalának és szögeinek kiszámítása ($s_c = R = c/2$)',
      'Derékszögű háromszög beírt körének sugara ($r = (a + b - c) / 2$) és nevezetes pontok azonosítása',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög: szögszámítás az egybeeső szimmetriatengellyel',
    difficulty: 1,
    basedOn: 'Egyenlő szárú háromszög: az egybeeső szimmetriatengely',
    problem: `Az $ABC$ egyenlő szárú háromszögben ($AC = BC$) a $C$ csúcsból az $AB$ alapra húzott $m_c$ magasság talppontja $T$, és tudjuk, hogy az alaphoz tartozó $\\sphericalangle CAB$ szög $64^\\circ$.
a) Hány fokos az $m_c$ magasság és az $AC$ szár által bezárt $\\sphericalangle ACT$ szög?
b) Hány fokos a teljes $\\sphericalangle ACB$ szárszög?
c) Ha $AB = 10\\text{ cm}$, mekkora az $AT$ szakasz hossza?`,
    figure: (
      <IsoscelesCoincidentLineFigure
        showCenters={false}
        showRightAngle
        baseAngleLabel="64°"
        halfApexLabel="?"
        baseLabel="AB = 10 cm"
        title="Egyenlő szárú háromszög: szimmetriatengely"
        footer="Az alaphoz tartozó magasság egyben szögfelező és súlyvonal is."
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az $m_c = CT$ szakasz merőleges az $AB$ alapra, az $ATC$ háromszög derékszögű ($\\sphericalangle ATC = 90^\\circ$). Ezért:
$$\\sphericalangle ACT = 90^\\circ - 64^\\circ = \\mathbf{26^\\circ}.$$`,
      },
      {
        text: `**b)** Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben a szárszög **szögfelezője** is, tehát a teljes szárszög:
$$\\sphericalangle ACB = 2 \\cdot 26^\\circ = \\mathbf{52^\\circ}.$$`,
      },
      {
        text: `**c)** Ugyanez a vonal egyben **súlyvonal** (és az alap felezőmerőlegese), így $T$ felezi az $AB$ alapot:
$$AT = \\frac{10}{2} = \\mathbf{5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $\\sphericalangle ACT = \\mathbf{26^\\circ}$; b) $\\sphericalangle ACB = \\mathbf{52^\\circ}$; c) $AT = \\mathbf{5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Szabályos háromszög sugarai és magassága',
    difficulty: 1,
    basedOn: 'Szabályos háromszög: közös középpont és a 2 : 1 arány',
    problem: `Egy szabályos háromszög magassága $m = 15\\text{ cm}$. Számítsd ki:
a) a háromszög **beírt körének** sugarát ($r$);
b) a háromszög **köré írt körének** sugarát ($R$)!`,
    figure: (
      <EquilateralCentersFigure
        rLabel="r = ?"
        RLabel="R = ?"
        mLabel="m = 15 cm"
        title="Szabályos háromszög: m = 15 cm"
        footer="A közös középpont 2 : 1 arányban osztja a magasságot."
      />
    ),
    steps: [
      {
        text: `**a)** Szabályos háromszögben mind a négy nevezetes pont egybeesik, így a középpont egyben a **súlypont** is, amely $2 : 1$ arányban osztja a magasságot. A beírt kör sugara a kisebbik, egyharmados rész:
$$r = \\frac{m}{3} = \\frac{15}{3} = \\mathbf{5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A köré írt kör sugara a csúcs felőli kétharmados rész (vagyis $r$ kétszerese):
$$R = \\frac{2}{3}m = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{5\\text{ cm}}$; b) $R = \\mathbf{10\\text{ cm}}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Derékszögű háromszög: átfogóhoz tartozó súlyvonal és szögszámítás',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög: K az átfogó felezőpontja, M a derékszögű csúcs',
    problem: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, $\\sphericalangle CAB = 34^\\circ$, és az $AB$ átfogó hossza $16\\text{ cm}$. Az átfogó felezőpontja $K$.
a) Mekkora a $CK$ súlyvonal hossza?
b) Hány fokos a $\\sphericalangle BCK$ és a $\\sphericalangle AKC$ szög?`,
    figure: (
      <RightTriangleSpecialLinesFigure
        mode="circumcenter"
        angleAtA="34°"
        askedAngle="?"
        askedAngleAt="BCK"
        hypLabel="c = 16 cm"
        medianLabel="sc = ?"
        title="Derékszögű háromszög: K az átfogó felezőpontja"
        footer="Használd fel, hogy KA = KB = KC = c/2!"
      />
    ),
    steps: [
      {
        text: `**a) A súlyvonal hossza:** Derékszögű háromszögben az átfogó $K$ felezőpontja egyben a **köré írt kör középpontja**, így $KA = KB = KC = R = \\frac{c}{2}$:
$$CK = \\frac{16}{2} = \\mathbf{8\\text{ cm}}.$$`,
      },
      {
        text: `**b) Szögszámítás:** Mivel $KA = KC$, az $ACK$ háromszög **egyenlő szárú**, ezért alapon fekvő szögei egyenlők:
$$\\sphericalangle ACK = \\sphericalangle CAB = 34^\\circ.$$
Ebből a $C$-nél lévő derékszögből azonnal megvan $\\sphericalangle BCK$:
$$\\sphericalangle BCK = 90^\\circ - 34^\\circ = \\mathbf{56^\\circ}.$$
Az $ACK$ háromszög szárszöge ($K$-nál):
$$\\sphericalangle AKC = 180^\\circ - (34^\\circ + 34^\\circ) = \\mathbf{112^\\circ}.$$`,
      },
    ],
    answer: `a) $CK = \\mathbf{8\\text{ cm}}$; b) $\\sphericalangle BCK = \\mathbf{56^\\circ}$ és $\\sphericalangle AKC = \\mathbf{112^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög beírt körének sugara és magasságpontja',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög: K az átfogó felezőpontja, M a derékszögű csúcs',
    problem: `Egy derékszögű háromszög oldalai $a = 5\\text{ cm}$, $b = 12\\text{ cm}$ és $c = 13\\text{ cm}$ ($\\sphericalangle C = 90^\\circ$).
a) Mekkora a háromszög **beírt** és **köré írt** körének sugara ($r$ és $R$)?
b) Mekkora távolságra van egymástól a háromszög **magasságpontja ($M$)** és a **köré írt kör középpontja ($K$)**?`,
    figure: (
      <RightTriangleSpecialLinesFigure
        mode="incircle"
        legALabel="a = 5 cm"
        legBLabel="b = 12 cm"
        title="Derékszögű háromszög: a = 5 cm, b = 12 cm, c = 13 cm"
        footer="M = C (derékszögű csúcs), K pedig az átfogó felezőpontja!"
      />
    ),
    steps: [
      {
        text: `**a) A két sugár:**
- A **köré írt kör** sugara az átfogó fele:
$$R = \\frac{c}{2} = \\frac{13}{2} = \\mathbf{6{,}5\\text{ cm}}.$$
- A **beírt kör** sugara a derékszögű háromszög képletével:
$$r = \\frac{a + b - c}{2} = \\frac{5 + 12 - 13}{2} = \\frac{4}{2} = \\mathbf{2\\text{ cm}}.$$`,
      },
      {
        text: `**b) Az $M$ és $K$ pontok távolsága:** Derékszögű háromszögben a magasságpont éppen a derékszögű csúcs ($M = C$), a köré írt kör középpontja pedig az átfogó felezőpontja ($K = F_c$). Így a kért $MK$ távolság pontosan megegyezik a $CK = R$ köré írt sugárral:
$$MK = CK = R = \\mathbf{6{,}5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{2\\text{ cm}}$, $R = \\mathbf{6{,}5\\text{ cm}}$; b) $MK = \\mathbf{6{,}5\\text{ cm}}$.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ─────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög nevezetes pontjai és belső szögei',
    difficulty: 3,
    basedOn: 'Egyenlő szárú háromszög: az egybeeső szimmetriatengely',
    problem: `Az $ABC$ egyenlő szárú háromszögben ($AC = BC$) az $A$ és $B$ csúcsokból induló belső szögfelezők az $O$ pontban (a beírt kör középpontjában) metszik egymást, és tudjuk, hogy $\\sphericalangle AOB = 118^\\circ$.
a) Hány fokos a háromszög $\\gamma$ szárszöge ($\\sphericalangle ACB$)?
b) Mekkora szöget zár be a $C$ csúcsból induló $m_c$ magasságvonal az $AC$ szárral?`,
    steps: [
      {
        text: `**a)** Az $AOB$ háromszög maga is egyenlő szárú ($\\sphericalangle OAB = \\sphericalangle OBA = \\frac{\\alpha}{2}$). Mivel $\\sphericalangle AOB = 118^\\circ$:
$$\\frac{\\alpha}{2} = \\frac{180^\\circ - 118^\\circ}{2} = \\frac{62^\\circ}{2} = 31^\\circ \\implies \\alpha = 2 \\cdot 31^\\circ = 62^\\circ.$$
Mivel az $ABC$ egyenlő szárú ($\\alpha = \\beta = 62^\\circ$), a szárszög:
$$\\gamma = 180^\\circ - (62^\\circ + 62^\\circ) = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `**b)** Egyenlő szárú háromszögben az $m_c$ magasság egybeesik a $\\gamma$ szárszög szögfelezőjével, így a keresett szög a $\\gamma$ fele:
$$\\sphericalangle ACM = \\frac{\\gamma}{2} = \\frac{56^\\circ}{2} = \\mathbf{28^\\circ}.$$`,
      },
    ],
    answer: `a) $\\gamma = \\mathbf{56^\\circ}$; b) $\\mathbf{28^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Különleges háromszögek azonosítása nevezetes pontok alapján',
    difficulty: 3,
    basedOn: 'Összefoglaló összehasonlító táblázat',
    problem: `Három különböző háromszögről ($H_1$, $H_2$, $H_3$) az alábbiakat tudjuk:
- A $H_1$ háromszög egyik oldalának felezőpontja egybeesik a köré írt kör középpontjával ($K$), és a másik két oldala egyenlő hosszú.
- A $H_2$ háromszögben a beírt kör sugara $4\\text{ cm}$, a köré írt kör sugara pedig $8\\text{ cm}$, és a magasságpont egybeesik a súlyponttal.
- A $H_3$ háromszög egyik magassága egybeesik az ugyanonnan induló szögfelezővel, de a másik két csúcsból induló magasság és szögfelező nem esik egybe.
Nevezd meg pontosan mindhárom háromszög típusát, és $H_1$-nél add meg a belső szögeit is!`,
    steps: [
      {
        text: `**$H_1$ elemzése:** Ha a köré írt kör középpontja ($K$) az egyik oldal felezőpontja, akkor az a háromszög **derékszögű** (Thalész-tétel megfordítása). Mivel a másik két oldala (a két befogó) egyenlő, $H_1$ egy **egyenlő szárú derékszögű háromszög**, amelynek belső szögei **$90^\\circ, 45^\\circ, 45^\\circ$**.`,
      },
      {
        text: `**$H_2$ elemzése:** Ha a magasságpont ($M$) és a súlypont ($S$) egybeesik (ráadásul $R = 2r$), akkor a háromszög **szabályos (egyenlő oldalú)** háromszög.`,
      },
      {
        text: `**$H_3$ elemzése:** Ha pontosan egy csúcsból esik egybe a magasság és a szögfelező, akkor az a vonal szimmetriatengelye a háromszögnek, de a másik kettő nem — vagyis $H_3$ **nem szabályos, egyenlő szárú háromszög**.`,
      },
    ],
    answer: `$H_1$: **egyenlő szárú derékszögű háromszög** ($90^\\circ, 45^\\circ, 45^\\circ$); $H_2$: **szabályos háromszög**; $H_3$: **egyenlő szárú (de nem szabályos) háromszög**.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A derékszögű háromszög köré írt és beírt körének összekeverése',
    wrong: `„Derékszögű háromszögben a beírt kör középpontja van az átfogó felezőpontjában.”`,
    why: `Az átfogó felezőpontja mindhárom csúcstól $\\frac{c}{2}$ távolságra van — tehát a **köré írt kör** középpontja ($K$)! A beírt kör középpontja ($O$) mindig a háromszög **belsejében** van.`,
    right: `Derékszögű háromszögben: **$K = F_c$** (átfogó felezőpontja), **$M = C$** (derékszögű csúcs), és **$O$** belül van ($r = \\frac{a + b - c}{2}$).`,
  },
  {
    type: 'tip',
    title: 'Szabályos háromszögben elég egyetlen szám!',
    body: `Ha szabályos háromszögről kapsz egy adatot $m$, $R$, $r$, vagy $S$ távolságok közül, a $2 : 1$ arány miatt fejben azonnal megvan mind a három: ha $r$ az $1$ egység, akkor $R = 2$ egység és $m = 3$ egység!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi minta — Különleges háromszögek nevezetes vonalai és pontjai',
    points: 6,
    problem: `a) Egy $ABC$ derékszögű háromszögben ($\\sphericalangle C = 90^\\circ$) az átfogó hossza $AB = 20\\text{ cm}$, az egyik befogóhoz tartozó szög pedig $\\sphericalangle CAB = 28^\\circ$. Az átfogó felezőpontja $K$. Mekkora a $CK$ szakasz hossza, és hány fokos a $\\sphericalangle BCK$ szög?
b) Egy szabályos háromszög köré írt körének sugara $R = 8\\text{ cm}$. Mekkora a háromszög magassága ($m$) és a beírt körének sugara ($r$)?
c) Egy egyenlő szárú háromszög szárszöge $76^\\circ$. Mekkora szöget zár be az alaphoz tartozó magasság az egyik szárral?`,
    figure: (
      <RightTriangleSpecialLinesFigure
        mode="circumcenter"
        angleAtA="28°"
        askedAngle="?"
        askedAngleAt="BCK"
        hypLabel="20 cm"
        medianLabel="?"
        title="Az a) feladatrész vázlata: K az átfogó felezőpontja"
        footer="Használd a derékszögű háromszög köré írt körének tulajdonságát!"
      />
    ),
    steps: [
      {
        text: `**a)** Derékszögű háromszögben $K$ a köré írt kör középpontja, így $CK = KA = KB = \\frac{20}{2} = \\mathbf{10\\text{ cm}}$.
Mivel az $ACK$ háromszög egyenlő szárú ($KA = KC$), $\\sphericalangle ACK = \\sphericalangle CAB = 28^\\circ$, amiből:
$$\\sphericalangle BCK = 90^\\circ - 28^\\circ = \\mathbf{62^\\circ}.$$`,
      },
      {
        text: `**b)** Szabályos háromszögben $R = 2r$ és $m = 3r$ (vagyis $R = \\frac{2}{3}m$):
$$r = \\frac{R}{2} = \\frac{8}{2} = \\mathbf{4\\text{ cm}}, \\qquad m = R + r = 8 + 4 = \\mathbf{12\\text{ cm}}.$$`,
      },
      {
        text: `**c)** Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben a szárszög szögfelezője is, tehát a keresett szög a szárszög fele:
$$\\frac{76^\\circ}{2} = \\mathbf{38^\\circ}.$$`,
      },
    ],
    answer: `a) $CK = \\mathbf{10\\text{ cm}}$, $\\sphericalangle BCK = \\mathbf{62^\\circ}$; b) $r = \\mathbf{4\\text{ cm}}$, $m = \\mathbf{12\\text{ cm}}$; c) $\\mathbf{38^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $CK = 10\\text{ cm}$ súlyvonalért, 1 pont a $\\sphericalangle BCK = 62^\\circ$ szögért.`,
      `b) 2 pont: 1 pont az $r = 4\\text{ cm}$ beírt sugárért, 1 pont az $m = 12\\text{ cm}$ magasságért.`,
      `c) 2 pont: 1 pont az egybeeső szögfelező tulajdonság alkalmazásáért, 1 pont a $38^\\circ$-os eredményért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni az egyenlő szárú, szabályos és derékszögű háromszögek összehasonlító táblázatát? Kattints vissza a Tananyag fülre!`,
  },
];
