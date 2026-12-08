import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AltitudeTheoremFigure,
  LegTheoremFigure,
  ParallelSecantsFigure,
  PerimeterAreaRatioFigure,
  RightTriangleDecompositionFigure,
  SegmentDivisionFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.6 Hasonlóság, magasság- és befogótétel – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const hasonlosagExamples: GradLessonBlock[] = [
  // ── 1–8. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Középpontos hasonlóság negatív arányszámmal',
    difficulty: 1,
    basedOn: 'Középpontos hasonlóság',
    problem: `Az $O$ középpontú, $\\lambda = -2{,}5$ arányú középpontos hasonlóság az $A$ és $B$ pontokat az $A'$ és $B'$ pontokba viszi át. Tudjuk, hogy $OA = 4\\text{ cm}$ és $AB = 6\\text{ cm}$. Számítsd ki az $OA'$, az $AA'$ és az $A'B'$ szakaszok hosszát!`,
    steps: [
      {
        text: `A középpontos hasonlóság definíciója szerint $OA' = |\\lambda| \\cdot OA$:
$$
OA' = |-2{,}5| \\cdot 4 = 10\\text{ cm}.
$$`,
      },
      {
        text: `Mivel $\\lambda < 0$, az $A$ és $A'$ pontok az $O$ középpont **ellentétes oldalán** fekszenek ugyanazon az egyenesen, így $O$ az $AA'$ szakasz belső pontja:
$$
AA' = OA + OA' = 4 + 10 = 14\\text{ cm}.
$$`,
      },
      {
        text: `A távolságarány tulajdonsága szerint bármely szakasz hossza $|\\lambda|$-szorosára változik:
$$
A'B' = |-2{,}5| \\cdot 6 = 15\\text{ cm}.
$$`,
      },
    ],
    answer: `$OA' = 10\\text{ cm}$, $AA' = 14\\text{ cm}$ és $A'B' = 15\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Fa magasságának meghatározása árnyékból',
    difficulty: 1,
    basedOn: 'Hasonló háromszögek és a hasonlóság alapesetei',
    problem: `Egy napsütéses napon egy függőlegesen leszúrt $1{,}8\\text{ m}$ magas karó árnyéka $1{,}2\\text{ m}$ hosszú. Ugyanebben a pillanatban egy közeli fa árnyéka $8\\text{ m}$ hosszú. Milyen magas a fa?`,
    steps: [
      {
        text: `A párhuzamos napsugarak miatt a karó és az árnyéka, valamint a fa és az árnyéka két **hasonló derékszögű háromszöget** alkot (Sz–Sz alapeset: mindkettőben van egy $90^\\circ$-os szög és egyenlő a napsugarak beesési szöge).`,
      },
      {
        text: `Írjuk fel a megfelelő befogók (magasság / árnyék) arányát! Jelölje $h$ a fa magasságát:
$$
\\frac{h}{1{,}8} = \\frac{8}{1{,}2}.
$$`,
      },
      {
        text: `Rendezzük az egyenletet $h$-ra:
$$
h = 1{,}8 \\cdot \\frac{8}{1{,}2} = 1{,}5 \\cdot 8 = 12\\text{ m}.
$$`,
      },
    ],
    answer: `A fa magassága $12\\text{ m}$.`,
  },

  {
    type: 'example',
    title: 'Párhuzamos szelők tétele A-alakban',
    difficulty: 1,
    basedOn: 'Párhuzamos szelők tétele',
    figure: <ParallelSecantsFigure />,
    problem: `Az $ABC$ háromszögben a $BC$ oldallal párhuzamos $DE$ szakasz az $AB$ oldalt $AD = 8\\text{ cm}$ és $DB = 4\\text{ cm}$ részekre osztja. Tudjuk továbbá, hogy $AE = 10\\text{ cm}$ és $BC = 18\\text{ cm}$. Számítsd ki az $EC$ és a $DE$ szakaszok hosszát!`,
    steps: [
      {
        text: `A szárakon lévő részek arányából (rész–rész arány) azonnal adódik $EC$:
$$
\\frac{AD}{DB} = \\frac{AE}{EC} \\quad \\Longrightarrow \\quad \\frac{8}{4} = \\frac{10}{EC} \\quad \\Longrightarrow \\quad 2 = \\frac{10}{EC} \\quad \\Longrightarrow \\quad EC = 5\\text{ cm}.
$$`,
      },
      {
        text: `A párhuzamos $DE$ és $BC$ szakaszokhoz a **kis háromszög / nagy háromszög** arányt kell felírni! Előbb kiszámítjuk a teljes $AB$ oldalt: $AB = AD + DB = 8 + 4 = 12\\text{ cm}$.`,
      },
      {
        text: `A $\\triangle ADE \\sim \\triangle ABC$ hasonlóságból:
$$
\\frac{DE}{BC} = \\frac{AD}{AB} \\quad \\Longrightarrow \\quad \\frac{DE}{18} = \\frac{8}{12} = \\frac{2}{3} \\quad \\Longrightarrow \\quad DE = 18 \\cdot \\frac{2}{3} = 12\\text{ cm}.
$$`,
      },
    ],
    answer: `$EC = 5\\text{ cm}$ és $DE = 12\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Trapéz átlóinak metszéspontja (X-alak)',
    difficulty: 2,
    basedOn: 'Párhuzamos szelők tétele',
    problem: `Egy $ABCD$ trapéz párhuzamos alapjai $AB = 15\\text{ cm}$ és $CD = 10\\text{ cm}$, a trapéz magassága $m = 10\\text{ cm}$. Az átlók metszéspontja $M$. Számítsd ki az $ABM$ és a $CDM$ háromszögek magasságát és területét!`,
    steps: [
      {
        text: `Mivel $AB \\parallel CD$, az átlók metszéspontjánál X-alakú hasonlóság keletkezik: $\\triangle ABM \\sim \\triangle CDM$ (csúcsszögek $M$-nél és váltószögek a csúcsoknál). A hasonlóság aránya:
$$
\\lambda = \\frac{AB}{CD} = \\frac{15}{10} = \\frac{3}{2}.
$$`,
      },
      {
        text: `A két háromszög magasságának ($m_1$ és $m_2$) aránya szintén $\\lambda = \\frac{3}{2}$, összegük pedig a trapéz magassága ($m_1 + m_2 = 10\\text{ cm}$):
$$
m_1 = \\frac{3}{5} \\cdot 10 = 6\\text{ cm}, \\qquad m_2 = \\frac{2}{5} \\cdot 10 = 4\\text{ cm}.
$$`,
      },
      {
        text: `A két háromszög területe:
$$
T_{ABM} = \\frac{15 \\cdot 6}{2} = 45\\text{ cm}^2, \\qquad T_{CDM} = \\frac{10 \\cdot 4}{2} = 20\\text{ cm}^2.
$$
Ellenőrzés: $\\frac{45}{20} = \\frac{9}{4} = \\left(\\frac{3}{2}\\right)^2 = \\lambda^2$.`,
      },
    ],
    answer: `A magasságok $6\\text{ cm}$ és $4\\text{ cm}$, a területek $T_{ABM} = 45\\text{ cm}^2$ és $T_{CDM} = 20\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Térképes távolság- és területszámítás',
    difficulty: 2,
    basedOn: 'Hasonló alakzatok kerülete és területe',
    figure: <PerimeterAreaRatioFigure />,
    problem: `Egy $1 : 25\\,000$ méretarányú turistatérképen egy egyenes erdei út $6{,}4\\text{ cm}$ hosszú, egy tó területe pedig $8\\text{ cm}^2$. Mekkora a valóságban az út hossza kilométerben, és hány hektár a tó területe?`,
    steps: [
      {
        text: `Előbb váltsuk át az $1\\text{ cm}$-es térképi egységet valós távolságra!
$$
1\\text{ cm} \\longleftrightarrow 25\\,000\\text{ cm} = 250\\text{ m} = 0{,}25\\text{ km}.
$$`,
      },
      {
        text: `Az út valóságos hossza:
$$
s = 6{,}4 \\cdot 0{,}25\\text{ km} = 1{,}6\\text{ km}.
$$`,
      },
      {
        text: `A területek aránya a hasonlósági arány **négyzete**, ezért $1\\text{ cm}^2$ a térképen:
$$
1\\text{ cm}^2 \\longleftrightarrow (250\\text{ m})^2 = 62\\,500\\text{ m}^2 = 6{,}25\\text{ ha} \\quad (1\\text{ ha} = 10\\,000\\text{ m}^2).
$$
Így a $8\\text{ cm}^2$-es tó valóságos területe $T = 8 \\cdot 6{,}25 = 50\\text{ ha}$ ($= 0{,}5\\text{ km}^2$).`,
      },
    ],
    answer: `Az út valóságos hossza $1{,}6\\text{ km}$, a tó területe $50\\text{ ha}$.`,
  },

  {
    type: 'example',
    title: 'Derékszögű háromszög vetületei és magassága befogókból',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög felbontása magassággal',
    figure: <RightTriangleDecompositionFigure />,
    problem: `Egy derékszögű háromszög két befogója $a = 15\\text{ cm}$ és $b = 20\\text{ cm}$. Számítsd ki az átfogót, az átfogóhoz tartozó magasságot és a befogók átfogóra eső vetületeit!`,
    steps: [
      {
        text: `Az átfogó a Pitagorasz-tételből:
$$
c = \\sqrt{a^2 + b^2} = \\sqrt{15^2 + 20^2} = \\sqrt{225 + 400} = \\sqrt{625} = 25\\text{ cm}.
$$`,
      },
      {
        text: `A két vetületet a befogótételből kapjuk meg:
$$
p = \\frac{a^2}{c} = \\frac{225}{25} = 9\\text{ cm}, \\qquad q = \\frac{b^2}{c} = \\frac{400}{25} = 16\\text{ cm}.
$$
Ellenőrzés: $p + q = 9 + 16 = 25 = c$.`,
      },
      {
        text: `A magasság a magasságtételből (vagy a terület kétféle felírásából: $m = \\frac{ab}{c}$):
$$
m = \\sqrt{p \\cdot q} = \\sqrt{9 \\cdot 16} = \\sqrt{144} = 12\\text{ cm}.
$$`,
      },
    ],
    answer: `$c = 25\\text{ cm}$, $m = 12\\text{ cm}$, a vetületek $p = 9\\text{ cm}$ és $q = 16\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Magasság és befogók kiszámítása a vetületekből',
    difficulty: 1,
    basedOn: 'A magasságtétel',
    figure: <AltitudeTheoremFigure />,
    problem: `Egy derékszögű háromszög átfogójához tartozó magassága az átfogót $p = 4\\text{ cm}$ és $q = 9\\text{ cm}$ hosszú szeletekre bontja. Számítsd ki a magasságot, a két befogót és a háromszög területét!`,
    steps: [
      {
        text: `A magasságtételből:
$$
m = \\sqrt{p \\cdot q} = \\sqrt{4 \\cdot 9} = \\sqrt{36} = 6\\text{ cm}.
$$`,
      },
      {
        text: `A teljes átfogó $c = p + q = 4 + 9 = 13\\text{ cm}$. A befogótételből:
$$
a = \\sqrt{c \\cdot p} = \\sqrt{13 \\cdot 4} = 2\\sqrt{13}\\text{ cm}, \\qquad b = \\sqrt{c \\cdot q} = \\sqrt{13 \\cdot 9} = 3\\sqrt{13}\\text{ cm}.
$$`,
      },
      {
        text: `A háromszög területe az átfogóval és a magassággal:
$$
T = \\frac{c \\cdot m}{2} = \\frac{13 \\cdot 6}{2} = 39\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$m = 6\\text{ cm}$, $a = 2\\sqrt{13}\\text{ cm}$, $b = 3\\sqrt{13}\\text{ cm}$, $T = 39\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Átfogó és másik befogó keresése befogótétellel',
    difficulty: 2,
    basedOn: 'A befogótétel',
    figure: <LegTheoremFigure />,
    problem: `Egy derékszögű háromszög egyik befogója $a = 10\\text{ cm}$, ennek az átfogóra eső merőleges vetülete $p = 5\\text{ cm}$. Határozd meg az átfogót, a másik befogót és az átfogóhoz tartozó magasságot!`,
    steps: [
      {
        text: `A befogótétel szerint $a^2 = c \\cdot p$, ebből az átfogó:
$$
10^2 = c \\cdot 5 \\quad \\Longrightarrow \\quad c = \\frac{100}{5} = 20\\text{ cm}.
$$`,
      },
      {
        text: `A másik befogó vetülete $q = c - p = 20 - 5 = 15\\text{ cm}$. A befogótételből:
$$
b = \\sqrt{c \\cdot q} = \\sqrt{20 \\cdot 15} = \\sqrt{300} = 10\\sqrt{3}\\text{ cm}.
$$`,
      },
      {
        text: `A magasságtételből:
$$
m = \\sqrt{p \\cdot q} = \\sqrt{5 \\cdot 15} = \\sqrt{75} = 5\\sqrt{3}\\text{ cm}.
$$
*(Észrevehető, hogy ez egy $30^\\circ - 60^\\circ - 90^\\circ$-os derékszögű háromszög, mert $a = \\frac{c}{2}$!)*`,
      },
    ],
    answer: `$c = 20\\text{ cm}$, $b = 10\\sqrt{3}\\text{ cm}$ és $m = 5\\sqrt{3}\\text{ cm}$.`,
  },

  // ── 9–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    title: 'Szakasz belső és külső osztópontja adott arányban',
    difficulty: 2,
    levels: EMELT,
    basedOn: 'Szakasz adott arányú felosztása',
    figure: <SegmentDivisionFigure />,
    problem: `Az $AB$ szakasz hossza $24\\text{ cm}$. Határozd meg az $AB$ egyenes azon $T$ (belső) és $K$ (külső) pontjainak az $A$-tól mért távolságát, amelyekre $AT : TB = 3 : 5$ és $AK : KB = 3 : 5$!`,
    steps: [
      {
        text: `A **belső** $T$ osztópont az $AB$ szakaszon belül van ($AT + TB = 24$), így $AT$ a szakasz $\\frac{3}{3 + 5} = \\frac{3}{8}$ része:
$$
AT = \\frac{3}{8} \\cdot 24 = 9\\text{ cm} \\qquad (TB = 15\\text{ cm}).
$$`,
      },
      {
        text: `A **külső** $K$ osztópontnál $AK < KB$, ezért $K$ az $AB$ szakasz $A$-n túli meghosszabbításán fekszik, tehát $KB = KA + 24$. Felírjuk az arányt:
$$
\\frac{KA}{KA + 24} = \\frac{3}{5}.
$$`,
      },
      {
        text: `Megoldjuk az egyenletet $KA$-ra:
$$
5 \\cdot KA = 3 \\cdot KA + 72 \\quad \\Longrightarrow \\quad 2 \\cdot KA = 72 \\quad \\Longrightarrow \\quad KA = 36\\text{ cm}.
$$
Ellenőrzés: $KB = 36 + 24 = 60\\text{ cm}$, és $36 : 60 = 3 : 5$.`,
      },
    ],
    answer: `A belső osztópont távolsága $AT = 9\\text{ cm}$, a külső osztóponté $KA = 36\\text{ cm}$ (az $A$-n túli meghosszabbításon).`,
  },

  {
    type: 'example',
    title: 'Kúp elmetszése párhuzamos síkkal (térfogatarány)',
    difficulty: 3,
    levels: EMELT,
    basedOn: 'Terület- és térfogatarány összetett feladatokban',
    problem: `Egy $12\\text{ cm}$ magas, $540\\text{ cm}^3$ térfogatú egyenes körkúpot az alaplapjával párhuzamos síkkal elmetsszük a csúcstól $8\\text{ cm}$ távolságra. Számítsd ki a levágott kis kúp és a maradó csonkakúp térfogatát, valamint térfogatuk arányát!`,
    steps: [
      {
        text: `A levágott kis kúp hasonló az eredeti nagy kúphoz; a hasonlósági arány a magasságok hányadosa:
$$
\\lambda = \\frac{8}{12} = \\frac{2}{3}.
$$`,
      },
      {
        text: `A térfogatok aránya $\\lambda^3 = \\left(\\frac{2}{3}\\right)^3 = \\frac{8}{27}$, ezért a kis kúp térfogata:
$$
V_{\\text{kis}} = \\frac{8}{27} \\cdot 540 = 8 \\cdot 20 = 160\\text{ cm}^3.
$$`,
      },
      {
        text: `A csonkakúp térfogata a különbség:
$$
V_{\\text{csonka}} = 540 - 160 = 380\\text{ cm}^3.
$$
A két rész térfogatának aránya: $160 : 380 = 8 : 19$ (ami közvetlenül is adódik: $8 : (27 - 8) = 8 : 19$).`,
      },
    ],
    answer: `$V_{\\text{kis}} = 160\\text{ cm}^3$, $V_{\\text{csonka}} = 380\\text{ cm}^3$, arányuk $8 : 19$.`,
  },

  {
    type: 'example',
    title: 'A magasság reciprok-négyzet összefüggésének bizonyítása',
    difficulty: 3,
    levels: EMELT,
    basedOn: 'A magasság-, befogó- és Pitagorasz-tétel bizonyítása',
    problem: `Bizonyítsd be, hogy minden derékszögű háromszögben, amelynek befogói $a$ és $b$, az átfogóhoz tartozó magassága pedig $m$, fennáll a
$$
\\frac{1}{m^2} = \\frac{1}{a^2} + \\frac{1}{b^2}
$$
egyenlőség!`,
    steps: [
      {
        text: `Jelölje $c$ az átfogót, $p$ és $q$ pedig az $a$, illetve $b$ befogó átfogóra eső merőleges vetületét ($p + q = c$).`,
      },
      {
        text: `A befogótétel szerint $a^2 = c \\cdot p$ és $b^2 = c \\cdot q$, a magasságtétel szerint pedig $m^2 = p \\cdot q$. Helyettesítsük ezeket a jobb oldalba:`,
      },
      {
        text: `$$
\\frac{1}{a^2} + \\frac{1}{b^2} = \\frac{1}{c \\cdot p} + \\frac{1}{c \\cdot q} = \\frac{q + p}{c \\cdot p \\cdot q} = \\frac{c}{c \\cdot p \\cdot q} = \\frac{1}{p \\cdot q} = \\frac{1}{m^2}.
$$
Ezzel az állítást igazoltuk.`,
      },
    ],
    answer: `A befogótétel ($a^2 = cp, b^2 = cq$) és a magasságtétel ($m^2 = pq$) behelyettesítésével közös nevezőre hozás után azonnal adódik a $\\frac{1}{m^2} = \\frac{1}{a^2} + \\frac{1}{b^2}$ azonosság.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Területaránynak λ-t írni λ² helyett',
    wrong: `Két hasonló háromszög oldalainak aránya $1 : 3$, a kisebbik területe $10\\text{ cm}^2$, tehát a nagyobbik területe $3 \\cdot 10 = 30\\text{ cm}^2$.`,
    why: `A hasonlósági arány ($\\lambda = 3$) a **hosszak** (oldalak, kerület, magasság) aránya. A terület kétdimenziós mennyiség (alap $\\times$ magasság), így mindkét tényező $\\lambda$-szorosára nő!`,
    right: `A területek aránya $\\lambda^2 = 3^2 = 9$, tehát a nagyobbik háromszög területe $T' = 9 \\cdot 10 = 90\\text{ cm}^2$.`,
  },
  {
    type: 'mistake',
    title: 'Párhuzamos szakaszokhoz a rész hosszt használni az egész oldal helyett',
    wrong: `A-alakban $DE \\parallel BC$, $AD = 4$, $DB = 6$, $BC = 15$, tehát $\\frac{DE}{15} = \\frac{4}{6} \\implies DE = 10$.`,
    why: `A $\\frac{4}{6} = \\frac{AD}{DB}$ a szár két **részének** aránya, de $DB$ nem oldala a nagy $\\triangle ABC$ háromszögnek! A párhuzamos szakaszok a $\\triangle ADE \\sim \\triangle ABC$ hasonlóságból adódnak.`,
    right: `Mindig a **kis háromszög / nagy háromszög** arányt írd fel: $AB = 4 + 6 = 10$, tehát $\\frac{DE}{15} = \\frac{4}{10} \\implies DE = 6$.`,
  },
  {
    type: 'mistake',
    title: 'Befogótételnél a távolabbi vetülettel szorozni',
    wrong: `$p = 4$ (az $a$ befogó alatti szelet) és $q = 9$ (a $b$ befogó alatti szelet), ezért $a^2 = 13 \\cdot 9 = 117$.`,
    why: `A befogótételben minden befogóhoz a **saját**, vele szomszédos (alatta lévő) vetülete tartozik, nem a másik befogóé!`,
    right: `Az $a$ befogó vetülete $p = 4$, ezért $a^2 = c \\cdot p = 13 \\cdot 4 = 52 \\implies a = 2\\sqrt{13}$ (a $117$ a $b^2$ értéke).`,
  },
  {
    type: 'mistake',
    title: 'Magasságtételnél gyökvonás elhagyása (m = p · q)',
    wrong: `Ha $p = 4\\text{ cm}$ és $q = 9\\text{ cm}$, akkor a magasság $m = 4 \\cdot 9 = 36\\text{ cm}$.`,
    why: `A magasságtétel $m^2 = p \\cdot q$, nem pedig $m = p \\cdot q$! Mértékegység-ellenőrzéssel azonnal látszik a hiba: $\\text{cm} \\cdot \\text{cm} = \\text{cm}^2$, nem $\\text{cm}$!`,
    right: `A szorzatból mindig **négyzetgyököt** kell vonni: $m = \\sqrt{p \\cdot q} = \\sqrt{4 \\cdot 9} = \\sqrt{36} = 6\\text{ cm}$.`,
  },
  {
    type: 'mistake',
    title: 'Hasonló háromszögek megfelelő oldalainak felcserélése',
    wrong: `Ha $\\triangle ABC \\sim \\triangle DEF$, $AB = 6, BC = 8$ és $DE = 9, EF = x$, akkor $\\frac{6}{x} = \\frac{8}{9}$.`,
    why: `A keresztbe kevert törtben $AB$-t nem a neki megfelelő $DE$-vel, hanem $EF$-fel párosítottuk.`,
    right: `Rendezett aránypárral ($AB \\leftrightarrow DE$, $BC \\leftrightarrow EF$): $\\frac{6}{9} = \\frac{8}{x} \\implies x = \\frac{72}{6} = 12$.`,
  },

  // ── 4 Érettségi feladat (2 KOZEP + 2 EMELT) ──────────────────
  {
    type: 'exam-task',
    title: 'Hasonló háromszögek kerülete és területe (I. rész)',
    levels: KOZEP,
    points: 4,
    problem: `Két hasonló háromszög kerülete $18\\text{ cm}$, illetve $30\\text{ cm}$. A kisebbik háromszög területe $18\\text{ cm}^2$. Számítsd ki a nagyobbik háromszög területét!`,
    steps: [
      {
        text: `A hasonlósági arány a kerületek hányadosa:
$$
\\lambda = \\frac{k_2}{k_1} = \\frac{30}{18} = \\frac{5}{3}.
$$`,
      },
      {
        text: `A területek aránya a hasonlósági arány négyzete:
$$
\\frac{T_2}{T_1} = \\lambda^2 = \\left(\\frac{5}{3}\\right)^2 = \\frac{25}{9}.
$$`,
      },
      {
        text: `Ebből a nagyobbik háromszög területe:
$$
T_2 = 18 \\cdot \\frac{25}{9} = 2 \\cdot 25 = 50\\text{ cm}^2.
$$`,
      },
    ],
    answer: `A nagyobbik háromszög területe $50\\text{ cm}^2$.`,
    scoring: [
      'A hasonlósági arány ($\\lambda = \\frac{5}{3}$ vagy $\\frac{3}{5}$) meghatározása: **1 pont**',
      'A területarány ($\\lambda^2 = \\frac{25}{9}$) felírása: **2 pont**',
      'A helyes végeredmény ($50\\text{ cm}^2$) kiszámítása: **1 pont**',
    ],
  },

  {
    type: 'exam-task',
    title: 'Derékszögű háromszög magasság-, befogótétellel és párhuzamos szelővel',
    levels: KOZEP,
    points: 12,
    problem: `Egy $ABC$ derékszögű háromszögben ($\\gamma = 90^\\circ$) az átfogóhoz tartozó $CD$ magasság az $AB$ átfogót $AD = 9\\text{ cm}$ és $DB = 16\\text{ cm}$ hosszú részekre osztja.
a) Számítsd ki a $CD$ magasságot, a két befogót ($AC$ és $BC$), valamint az $ABC$ háromszög területét!
b) Az $AC$ oldal $E$ belső pontján át párhuzamost húzunk az $AB$ átfogóval, amely a $BC$ oldalt az $F$ pontban metszi. Tudjuk, hogy $CE = 6\\text{ cm}$. Számítsd ki az $EF$ szakasz hosszát és a $CEF$ háromszög területét!`,
    steps: [
      {
        text: `**a) rész:** Az átfogó hossza $c = AD + DB = 9 + 16 = 25\\text{ cm}$. A magasságtételből:
$$
m = CD = \\sqrt{9 \\cdot 16} = \\sqrt{144} = 12\\text{ cm}.
$$`,
      },
      {
        text: `A befogótételből:
$$
AC = b = \\sqrt{25 \\cdot 9} = 15\\text{ cm}, \\qquad BC = a = \\sqrt{25 \\cdot 16} = 20\\text{ cm}.
$$
Az $ABC$ háromszög területe:
$$
T_{ABC} = \\frac{c \\cdot m}{2} = \\frac{25 \\cdot 12}{2} = 150\\text{ cm}^2.
$$`,
      },
      {
        text: `**b) rész:** Mivel $EF \\parallel AB$, a párhuzamos szelők tétele miatt $\\triangle CEF \\sim \\triangle CAB$. A hasonlósági arány:
$$
\\lambda = \\frac{CE}{CA} = \\frac{6}{15} = \\frac{2}{5} = 0{,}4.
$$`,
      },
      {
        text: `Innen az $EF$ szakasz hossza és a $CEF$ háromszög területe:
$$
EF = \\lambda \\cdot AB = 0{,}4 \\cdot 25 = 10\\text{ cm},
$$
$$
T_{CEF} = \\lambda^2 \\cdot T_{ABC} = 0{,}4^2 \\cdot 150 = 0{,}16 \\cdot 150 = 24\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $CD = 12\\text{ cm}$, $AC = 15\\text{ cm}$, $BC = 20\\text{ cm}$, $T_{ABC} = 150\\text{ cm}^2$. b) $EF = 10\\text{ cm}$, $T_{CEF} = 24\\text{ cm}^2$.`,
    scoring: [
      'a) $c = 25\\text{ cm}$ és a magasságtétel helyes alkalmazása ($CD = 12\\text{ cm}$): **2 pont**',
      'a) Mindkét befogó ($15\\text{ cm}, 20\\text{ cm}$) meghatározása befogó- vagy Pitagorasz-tétellel: **3 pont**',
      'a) $T_{ABC} = 150\\text{ cm}^2$ kiszámítása: **1 pont**',
      'b) $\\triangle CEF \\sim \\triangle CAB$ felismerése és $\\lambda = \\frac{2}{5}$: **2 pont**',
      'b) $EF = 10\\text{ cm}$ kiszámítása: **2 pont**',
      'b) $T_{CEF} = 24\\text{ cm}^2$ kiszámítása ($\\lambda^2$-tel vagy $CF = 8\\text{ cm}$-rel): **2 pont**',
    ],
  },

  {
    type: 'exam-task',
    title: 'Trapéz átlóinak és szárainak metszéspontja (X- és A-alak)',
    levels: EMELT,
    points: 14,
    problem: `Az $ABCD$ trapéz ($AB \\parallel CD$) alapjai $AB = 18\\text{ cm}$ és $CD = 12\\text{ cm}$, magassága $m = 10\\text{ cm}$. Jelölje $M$ az átlók metszéspontját, $E$ pedig az $AD$ és $BC$ szárak egyeneseinek metszéspontját!
a) Számítsd ki az $ABM$, a $CDM$ és a $BCM$ háromszögek területét!
b) Milyen távol van az $E$ pont a $CD$ alaptól, és mekkora az $EAB$ háromszög területe?`,
    steps: [
      {
        text: `**a) rész:** Az $AB \\parallel CD$ miatt $\\triangle ABM \\sim \\triangle CDM$ (X-alak), hasonlósági arányuk $\\lambda = \\frac{18}{12} = \\frac{3}{2}$. A két magasság összege $10\\text{ cm}$, arányuk $3 : 2$, így $m_{ABM} = 6\\text{ cm}$ és $m_{CDM} = 4\\text{ cm}$.`,
      },
      {
        text: `A két alapra jutó háromszög területe:
$$
T_{ABM} = \\frac{18 \\cdot 6}{2} = 54\\text{ cm}^2, \\qquad T_{CDM} = \\frac{12 \\cdot 4}{2} = 24\\text{ cm}^2.
$$`,
      },
      {
        text: `A trapéz teljes területe $T_{ABCD} = \\frac{18 + 12}{2} \\cdot 10 = 150\\text{ cm}^2$. Mivel $T_{ABC} = T_{ABD}$ (közös $AB$ alap, azonos $m$ magasság), $T_{ABM}$ kivonásával $T_{BCM} = T_{ADM}$, tehát:
$$
T_{BCM} = \\frac{150 - 54 - 24}{2} = 36\\text{ cm}^2.
$$`,
      },
      {
        text: `**b) rész:** Az $A$-alakú $\\triangle EDC \\sim \\triangle EAB$ hasonlóságból (jelölje $h$ az $E$ távolságát $CD$-től):
$$
\\frac{h}{h + 10} = \\frac{12}{18} = \\frac{2}{3} \\quad \\Longrightarrow \\quad 3h = 2h + 20 \\quad \\Longrightarrow \\quad h = 20\\text{ cm}.
$$
Az $EAB$ háromszög magassága $h + 10 = 30\\text{ cm}$, területe:
$$
T_{EAB} = \\frac{18 \\cdot 30}{2} = 270\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $T_{ABM} = 54\\text{ cm}^2$, $T_{CDM} = 24\\text{ cm}^2$, $T_{BCM} = 36\\text{ cm}^2$. b) $h = 20\\text{ cm}$, $T_{EAB} = 270\\text{ cm}^2$.`,
    scoring: [
      'a) $\\triangle ABM \\sim \\triangle CDM$ indoklása és $\\lambda = \\frac{3}{2}$: **2 pont**',
      'a) A magasságok ($6\\text{ cm}, 4\\text{ cm}$) és a két terület ($54\\text{ cm}^2, 24\\text{ cm}^2$) kiszámítása: **4 pont**',
      'a) $T_{BCM} = T_{ADM}$ indoklása és $T_{BCM} = 36\\text{ cm}^2$ meghatározása: **3 pont**',
      'b) $\\triangle EDC \\sim \\triangle EAB$ felírása és $h = 20\\text{ cm}$ kiszámítása: **3 pont**',
      'b) $T_{EAB} = 270\\text{ cm}^2$ kiszámítása: **2 pont**',
    ],
  },

  {
    type: 'exam-task',
    title: 'Háromszögbe írt négyzet és területfelező párhuzamos',
    levels: EMELT,
    points: 16,
    problem: `Egy hegyesszögű $ABC$ háromszög $AB$ alapja $c = 12\\text{ cm}$, az alaphoz tartozó magassága $m = 8\\text{ cm}$.
a) A háromszögbe egy $PQRS$ négyzetet írunk úgy, hogy $P$ és $Q$ az $AB$ oldalon, $R$ a $BC$ oldalon, $S$ pedig az $AC$ oldalon fekszik. Számítsd ki a négyzet $x$ oldalát!
b) Milyen $d$ távolságra húzzunk a $C$ csúcstól az $AB$ oldallal párhuzamos egyenest ahhoz, hogy az a háromszög területét két egyenlő részre ossza?
c) Bizonyítsd be, hogy tetszőleges $c$ alapú és $m$ magasságú hegyesszögű háromszögbe az a) rész szerint írt négyzet oldala $x = \\frac{c \\cdot m}{c + m}$!`,
    steps: [
      {
        text: `**a) rész:** Mivel $SR \\parallel AB$, a párhuzamos szelők tétele alapján $\\triangle SRC \\sim \\triangle ABC$. A felső $\\triangle SRC$ háromszög alapja $SR = x$, magassága pedig $m - x = 8 - x$.`,
      },
      {
        text: `A megfelelő alapok és magasságok arányából:
$$
\\frac{x}{12} = \\frac{8 - x}{8} \\quad \\Longrightarrow \\quad 8x = 96 - 12x \\quad \\Longrightarrow \\quad 20x = 96 \\quad \\Longrightarrow \\quad x = 4{,}8\\text{ cm}.
$$`,
      },
      {
        text: `**b) rész:** A $C$ csúcstól $d$ távolságra lévő párhuzamos által levágott kis háromszög hasonló az $ABC$-hez, arányszáma $\\lambda = \\frac{d}{8}$. Mivel területe az eredeti fele:
$$
\\left(\\frac{d}{8}\\right)^2 = \\frac{1}{2} \\quad \\Longrightarrow \\quad \\frac{d}{8} = \\frac{1}{\\sqrt{2}} \\quad \\Longrightarrow \\quad d = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2} \\approx 5{,}66\\text{ cm}.
$$`,
      },
      {
        text: `**c) rész (általános bizonyítás):** Az $SR \\parallel AB$ miatt $\\triangle SRC \\sim \\triangle ABC$ minden hegyesszögű háromszögben (az $m$ magasság a háromszög belsejében halad). A hasonlóságból:
$$
\\frac{x}{c} = \\frac{m - x}{m} \\quad \\Longrightarrow \\quad m \\cdot x = c \\cdot m - c \\cdot x \\quad \\Longrightarrow \\quad x(c + m) = c \\cdot m \\quad \\Longrightarrow \\quad x = \\frac{c \\cdot m}{c + m}.
$$`,
      },
    ],
    answer: `a) $x = 4{,}8\\text{ cm}$. b) $d = 4\\sqrt{2} \\approx 5{,}66\\text{ cm}$. c) A $\\triangle SRC \\sim \\triangle ABC$ hasonlóságból $x = \\frac{cm}{c+m}$.`,
    scoring: [
      'a) $\\triangle SRC \\sim \\triangle ABC$ indoklása és a felső magasság ($8 - x$) megadása: **2 pont**',
      'a) Az egyenlet felírása és $x = 4{,}8\\text{ cm}$ kiszámítása: **4 pont**',
      'b) A területarány $\\left(\\frac{d}{8}\\right)^2 = \\frac{1}{2}$ felírása: **3 pont**',
      'b) $d = 4\\sqrt{2} \\approx 5{,}66\\text{ cm}$ pontos és közelítő megadása: **2 pont**',
      'c) Általános arányosság felírása ($\\frac{x}{c} = \\frac{m-x}{m}$): **3 pont**',
      'c) Helyes algebrai átrendezés $x = \\frac{cm}{c+m}$ alakra: **2 pont**',
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik tételt vagy aránypárt felfrissítenéd, ugorj vissza a **Tananyag** fülre, vagy tedd próbára magad a **Gyakorló kvíz** 30–30 feladatával!`,
  },
];
