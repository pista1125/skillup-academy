import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AmbiguousCaseFig,
  GeneralTriangle,
  QuadDiagonalSplit,
  SurveyingNavigation,
  TriangleAreaFig,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.3 Szinusztétel, koszinusztétel, a háromszög területe – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const szinuszKoszinusztetelExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Oldal és körülírt kör sugara szinusztétellel',
    difficulty: 1,
    basedOn: 'A szinusztétel és a körülírt kör',
    levels: KOZEP,
    problem: `Egy $ABC$ háromszögben $a = 10\\text{ cm}$, $\\alpha = 40^\\circ$ és $\\beta = 65^\\circ$.
a) Számítsd ki a $b$ oldal hosszát!
b) Mekkora a háromszög köré írt kör $R$ sugara? (Válaszaidat két tizedesjegyre kerekítsd!)`,
    figure: <GeneralTriangle sideA="a = 10 cm" sideB="b = ?" sideC="c" angleA="40°" angleB="65°" angleC="γ" />,
    steps: [
      { text: `Ismerünk egy oldal–szög párt ($a = 10\\text{ cm}$ és $\\alpha = 40^\\circ$), ezért a **szinusztételt** használjuk.` },
      {
        text: `**a)** Az ismeretlen $b$ oldal kerüljön a számlálóba:
$$
\\frac{b}{\\sin 65^\\circ} = \\frac{10}{\\sin 40^\\circ} \\Rightarrow b = \\frac{10 \\cdot \\sin 65^\\circ}{\\sin 40^\\circ} \\approx \\frac{10 \\cdot 0{,}9063}{0{,}6428} \\approx 14{,}10\\text{ cm}.
$$`,
      },
      {
        text: `**b)** A szinusztétel bővített alakjából $2R = \\frac{a}{\\sin\\alpha}$, tehát:
$$
R = \\frac{a}{2\\sin\\alpha} = \\frac{10}{2 \\cdot \\sin 40^\\circ} \\approx \\frac{5}{0{,}6428} \\approx 7{,}78\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $b \\approx 14{,}10\\text{ cm}$; b) $R \\approx 7{,}78\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Harmadik oldal tompaszögű koszinusztétellel',
    difficulty: 1,
    basedOn: 'A koszinusztétel',
    levels: KOZEP,
    problem: `Egy háromszög két oldala $a = 7\\text{ cm}$ és $b = 8\\text{ cm}$, a közbezárt szögük $\\gamma = 120^\\circ$. Számítsd ki pontosan a $c$ oldal hosszát!`,
    steps: [
      { text: `Két oldal és a közbezárt szög adott (OszO), ezért a **koszinusztételt** írjuk fel $c$-re: $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$.` },
      {
        text: `Mivel $\\cos 120^\\circ = -\\frac{1}{2}$ (negatív!), a harmadik tag **pozitív** lesz:
$$
c^2 = 7^2 + 8^2 - 2 \\cdot 7 \\cdot 8 \\cdot \\left(-\\frac{1}{2}\\right) = 49 + 64 + 56 = 169.
$$`,
      },
      { text: `Mivel az oldal hossza pozitív, $c = \\sqrt{169} = 13\\text{ cm}$.` },
    ],
    answer: `$c = 13\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Háromszög területe két oldal és közbezárt szög segítségével',
    difficulty: 1,
    basedOn: 'A háromszög területe két oldal és közbezárt szög segítségével',
    problem: `Egy háromszög két oldala $a = 8\\text{ cm}$ és $b = 11\\text{ cm}$, közbezárt szögük $\\gamma = 55^\\circ$. Számítsd ki a háromszög területét két tizedesjegyre kerekítve!`,
    figure: <TriangleAreaFig sideA="a = 8 cm" sideB="b = 11 cm" angle="55°" showHeight={false} />,
    steps: [
      { text: `Az adott szög pontosan a két ismert oldal közbezárt szöge, így közvetlenül használható a trigonometrikus területképlet.` },
      {
        text: `$$
T = \\frac{1}{2}ab\\sin\\gamma = \\frac{1}{2} \\cdot 8 \\cdot 11 \\cdot \\sin 55^\\circ = 44 \\cdot 0{,}8192 \\approx 36{,}04\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$T \\approx 36{,}04\\text{ cm}^2$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Három oldalból a legnagyobb szög és a típus',
    difficulty: 2,
    basedOn: 'A koszinusztétel',
    problem: `Egy háromszög oldalai $a = 6\\text{ cm}$, $b = 9\\text{ cm}$ és $c = 13\\text{ cm}$.
a) Döntsd el, hogy a háromszög hegyes-, derék- vagy tompaszögű!
b) Számítsd ki a háromszög legnagyobb szögét tizedfokra kerekítve!`,
    steps: [
      { text: `**a)** A legnagyobb szög a leghosszabb oldallal ($c = 13\\text{ cm}$) szemben van. Hasonlítsuk össze $a^2 + b^2$-et és $c^2$-et: $6^2 + 9^2 = 36 + 81 = 117 < 169 = 13^2$. Mivel $a^2 + b^2 < c^2$, a háromszög **tompaszögű**.` },
      {
        text: `**b)** A koszinusztételt $\\cos\\gamma$-ra rendezve:
$$
\\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{36 + 81 - 169}{2 \\cdot 6 \\cdot 9} = \\frac{-52}{108} = -\\frac{13}{27} \\approx -0{,}4815.
$$`,
      },
      { text: `Innen $\\gamma = \\arccos\\left(-\\frac{13}{27}\\right) \\approx 118{,}8^\\circ$. Valóban tompaszög ✓.` },
    ],
    answer: `a) Tompaszögű; b) $\\gamma \\approx 118{,}8^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Háromszög teljes megoldása (OszO)',
    difficulty: 2,
    basedOn: 'Mikor szinusztétel, mikor koszinusztétel?',
    levels: KOZEP,
    problem: `Egy háromszögben $a = 8\\text{ cm}$, $b = 5\\text{ cm}$ és $\\gamma = 60^\\circ$. Számítsd ki a harmadik oldalt és a hiányzó két szöget (tizedfokra kerekítve)!`,
    steps: [
      { text: `Nincs ismert oldal–szög pár (OszO), ezért **koszinusztétellel** kezdünk: $c^2 = 8^2 + 5^2 - 2 \\cdot 8 \\cdot 5 \\cdot \\cos 60^\\circ = 64 + 25 - 40 = 49$, tehát $c = 7\\text{ cm}$.` },
      {
        text: `Most már ismerjük mindhárom oldalt. A kisebbik hiányzó szöget ($\\beta$, mert $b = 5$ a legrövidebb oldal, így $\\beta$ biztosan hegyesszög!) szinusztétellel vagy koszinusztétellel számolhatjuk:
$$
\\sin\\beta = \\frac{b\\sin\\gamma}{c} = \\frac{5 \\cdot \\frac{\\sqrt{3}}{2}}{7} = \\frac{5\\sqrt{3}}{14} \\approx 0{,}6186 \\Rightarrow \\beta \\approx 38{,}2^\\circ.
$$`,
      },
      { text: `A harmadik szög a szögösszegből: $\\alpha = 180^\\circ - 60^\\circ - 38{,}2^\\circ = 81{,}8^\\circ$. (Ellenőrzés: a legnagyobb oldal $a = 8$, vele szemben a legnagyobb szög $\\alpha \\approx 81{,}8^\\circ$ ✓.)` },
    ],
    answer: `$c = 7\\text{ cm}$, $\\beta \\approx 38{,}2^\\circ$, $\\alpha \\approx 81{,}8^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Általános négyszög területe átlós felbontással',
    difficulty: 2,
    basedOn: 'Négyszögek és sokszögek területe',
    problem: `Egy konvex $ABCD$ négyszög oldalai $AB = 8\\text{ cm}$, $AD = 6\\text{ cm}$, $BC = 7\\text{ cm}$, $CD = 5\\text{ cm}$, továbbá $\\angle BAD = 60^\\circ$. Számítsd ki a $BD$ átló hosszát és a négyszög területét két tizedesjegyre kerekítve!`,
    figure: <QuadDiagonalSplit ab="8 cm" da="6 cm" bc="7 cm" cd="5 cm" diag="e = ?" angleA="60°" angleC="γ" />,
    steps: [
      { text: `A $BD = e$ átló behúzásával nem vágjuk ketté az ismert $60^\\circ$-os szöget. Az $ABD$ háromszögben koszinusztétellel: $e^2 = 8^2 + 6^2 - 2 \\cdot 8 \\cdot 6 \\cdot \\cos 60^\\circ = 64 + 36 - 48 = 52$, tehát $e = \\sqrt{52} = 2\\sqrt{13} \\approx 7{,}21\\text{ cm}$.` },
      { text: `Az $ABD$ háromszög területe: $T_1 = \\frac{1}{2} \\cdot 8 \\cdot 6 \\cdot \\sin 60^\\circ = 24 \\cdot \\frac{\\sqrt{3}}{2} = 12\\sqrt{3} \\approx 20{,}78\\text{ cm}^2$.` },
      {
        text: `A $BCD$ háromszögben mindhárom oldal ismert ($7$, $5$, $\\sqrt{52}$), így koszinusztétellel megkapjuk $\\gamma = \\angle BCD$-t:
$$
\\cos\\gamma = \\frac{7^2 + 5^2 - 52}{2 \\cdot 7 \\cdot 5} = \\frac{49 + 25 - 52}{70} = \\frac{22}{70} = \\frac{11}{35} \\approx 0{,}3143 \\Rightarrow \\gamma \\approx 71{,}68^\\circ.
$$`,
      },
      { text: `A $BCD$ háromszög területe: $T_2 = \\frac{1}{2} \\cdot 7 \\cdot 5 \\cdot \\sin 71{,}68^\\circ \\approx 17{,}5 \\cdot 0{,}9493 \\approx 16{,}61\\text{ cm}^2$. (Vagy pontosan $\\sin\\gamma = \\frac{\\sqrt{35^2 - 11^2}}{35} = \\frac{\\sqrt{1104}}{35}$.)` },
      { text: `A teljes terület: $T = T_1 + T_2 \\approx 20{,}78 + 16{,}61 = 37{,}39\\text{ cm}^2$ (pontosabb közbülső értékekkel $37{,}40\\text{ cm}^2$).` },
    ],
    answer: `$BD = 2\\sqrt{13} \\approx 7{,}21\\text{ cm}$; $T \\approx 37{,}40\\text{ cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Torony távolsága a folyó túlpartján',
    difficulty: 2,
    basedOn: 'Gyakorlati alkalmazások: földmérés és navigáció',
    levels: KOZEP,
    problem: `Egy egyenes folyóparton kijelölünk két mérőpontot, $A$-t és $B$-t, egymástól $120\\text{ m}$ távolságra. A túlparton álló $C$ torony irányát megmérve $\\angle CAB = 64^\\circ$ és $\\angle CBA = 48^\\circ$. Milyen messze van a torony az $A$ ponttól (egész méterre kerekítve)?`,
    figure: <SurveyingNavigation baseLabel="AB = 120 m" angleA="64°" angleB="48°" targetLabel="C (torony)" sideAC="AC = ?" />,
    steps: [
      { text: `A $C$ csúcsnál lévő szög a szögösszegből: $\\gamma = 180^\\circ - 64^\\circ - 48^\\circ = 68^\\circ$.` },
      { text: `Így már ismerjük a $c = 120\\text{ m}$ oldalt és a vele szemközti $\\gamma = 68^\\circ$ szöget. A keresett $b = AC$ oldal a $\\beta = 48^\\circ$ szöggel van szemben.` },
      {
        text: `Szinusztétellel:
$$
\\frac{AC}{\\sin 48^\\circ} = \\frac{120}{\\sin 68^\\circ} \\Rightarrow AC = \\frac{120 \\cdot \\sin 48^\\circ}{\\sin 68^\\circ} \\approx \\frac{120 \\cdot 0{,}7431}{0{,}9272} \\approx 96{,}18\\text{ m}.
$$`,
      },
    ],
    answer: `A torony kb. $96\\text{ m}$ távolságra van az $A$ ponttól.`,
  },

  // ── Emelt szintű és összetett feladatok ────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'A szinusztétel kétértelmű esete: két háromszög',
    difficulty: 2,
    basedOn: 'A szinusztétel kétértelmű esete',
    levels: EMELT,
    problem: `Egy háromszögben $b = 12\\text{ cm}$, $a = 8\\text{ cm}$ és $\\alpha = 35^\\circ$. Határozd meg a lehetséges háromszögek összes szögét és a $c$ oldal hosszát (egy tizedesjegyre kerekítve)!`,
    figure: <AmbiguousCaseFig />,
    steps: [
      { text: `Mivel $\\alpha < 90^\\circ$ és $a < b$, megvizsgáljuk a magasságot: $m = b\\sin 35^\\circ \\approx 6{,}88\\text{ cm}$. Mivel $6{,}88 < a = 8 < 12 = b$, **két** különböző háromszög létezik!` },
      {
        text: `Szinusztétellel:
$$
\\sin\\beta = \\frac{b\\sin\\alpha}{a} = \\frac{12 \\cdot \\sin 35^\\circ}{8} \\approx 0{,}8604.
$$
A két megoldás: $\\beta_1 \\approx 59{,}4^\\circ$ és $\\beta_2 = 180^\\circ - 59{,}4^\\circ = 120{,}6^\\circ$.`,
      },
      { text: `**1. háromszög:** $\\beta_1 \\approx 59{,}4^\\circ$, $\\gamma_1 = 180^\\circ - 35^\\circ - 59{,}4^\\circ = 85{,}6^\\circ$. Innen $c_1 = \\frac{8 \\cdot \\sin 85{,}6^\\circ}{\\sin 35^\\circ} \\approx 13{,}9\\text{ cm}$.` },
      { text: `**2. háromszög:** $\\alpha + \\beta_2 = 155{,}6^\\circ < 180^\\circ$ ✓, így $\\gamma_2 = 24{,}4^\\circ$. Innen $c_2 = \\frac{8 \\cdot \\sin 24{,}4^\\circ}{\\sin 35^\\circ} \\approx 5{,}8\\text{ cm}$.` },
    ],
    answer: `1. megoldás: $\\beta_1 \\approx 59{,}4^\\circ$, $\\gamma_1 \\approx 85{,}6^\\circ$, $c_1 \\approx 13{,}9\\text{ cm}$; 2. megoldás: $\\beta_2 \\approx 120{,}6^\\circ$, $\\gamma_2 \\approx 24{,}4^\\circ$, $c_2 \\approx 5{,}8\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Kétértelmű eset másodfokú egyenlettel',
    difficulty: 3,
    basedOn: 'A szinusztétel kétértelmű esete',
    levels: EMELT,
    problem: `Egy háromszögben $a = 7\\text{ cm}$, $b = 8\\text{ cm}$ és $\\alpha = 60^\\circ$. Számítsd ki a $c$ oldal lehetséges pontos értékeit!`,
    steps: [
      { text: `Írjuk fel a koszinusztételt az ismert $\\alpha = 60^\\circ$ szöggel szemközti $a$ oldalra: $a^2 = b^2 + c^2 - 2bc\\cos\\alpha$.` },
      {
        text: `Behelyettesítve ($\\cos 60^\\circ = \\frac{1}{2}$):
$$
49 = 64 + c^2 - 2 \\cdot 8 \\cdot c \\cdot \\frac{1}{2} \\Rightarrow c^2 - 8c + 15 = 0.
$$`,
      },
      { text: `Szorzattá bontva: $(c - 3)(c - 5) = 0$, ahonnan $c_1 = 3\\text{ cm}$ és $c_2 = 5\\text{ cm}$. Mindkettő pozitív, és teljesíti a háromszög-egyenlőtlenséget ($3 + 7 > 8$, $5 + 7 > 8$) ✓.` },
    ],
    answer: `$c_1 = 3\\text{ cm}$ vagy $c_2 = 5\\text{ cm}$ (két különböző háromszög).`,
  },
  {
    type: 'example',
    title: 'Húrnégyszög szöge és területe',
    difficulty: 3,
    basedOn: 'Összetett sík- és térgeometriai számítások',
    levels: EMELT,
    problem: `Egy $ABCD$ húrnégyszög oldalai $AB = 4\\text{ cm}$, $BC = 5\\text{ cm}$, $CD = 6\\text{ cm}$ és $DA = 3\\text{ cm}$. Számítsd ki $\\cos\\alpha$-t ($\\alpha = \\angle DAB$) és a húrnégyszög pontos területét!`,
    steps: [
      { text: `Húzzuk be a $BD$ átlót! Húrnégyszögben $\\alpha + \\gamma = 180^\\circ$, tehát $\\cos\\gamma = -\\cos\\alpha$ és $\\sin\\gamma = \\sin\\alpha$.` },
      {
        text: `Írjuk fel $BD^2$-et mindkét háromszögben koszinusztétellel:
$$
BD^2 = 4^2 + 3^2 - 2 \\cdot 4 \\cdot 3 \\cdot \\cos\\alpha = 25 - 24\\cos\\alpha,
$$
$$
BD^2 = 5^2 + 6^2 - 2 \\cdot 5 \\cdot 6 \\cdot (-\\cos\\alpha) = 61 + 60\\cos\\alpha.
$$`,
      },
      { text: `A két kifejezést egyenlővé téve: $25 - 24\\cos\\alpha = 61 + 60\\cos\\alpha \\Rightarrow 84\\cos\\alpha = -36 \\Rightarrow \\cos\\alpha = -\\frac{3}{7}$.` },
      { text: `Innen $\\sin\\alpha = \\sqrt{1 - \\frac{9}{49}} = \\frac{\\sqrt{40}}{7} = \\frac{2\\sqrt{10}}{7}$ (mert $0^\\circ < \\alpha < 180^\\circ$).` },
      {
        text: `A terület a két háromszög területének összege ($\\sin\\gamma = \\sin\\alpha$):
$$
T = \\frac{1}{2}(4 \\cdot 3 + 5 \\cdot 6)\\sin\\alpha = 21 \\cdot \\frac{2\\sqrt{10}}{7} = 6\\sqrt{10}\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$\\cos\\alpha = -\\frac{3}{7}$, $T = 6\\sqrt{10}\\text{ cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Szabályos négyoldalú gúla oldallapjainak hajlásszöge',
    difficulty: 3,
    basedOn: 'Összetett sík- és térgeometriai számítások',
    levels: EMELT,
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 6\\text{ cm}$, oldaléle $b = 5\\text{ cm}$. Számítsd ki két szomszédos oldallap hajlásszögét tizedfokra kerekítve!`,
    steps: [
      { text: `Egy oldallap $5\\text{ cm}, 5\\text{ cm}, 6\\text{ cm}$ oldalú egyenlő szárú háromszög. Az alapélhez tartozó magassága a Pitagorasz-tételből $m_a = \\sqrt{5^2 - 3^2} = 4\\text{ cm}$, így egy oldallap területe $T_{\\text{lap}} = \\frac{6 \\cdot 4}{2} = 12\\text{ cm}^2$.` },
      { text: `A két szomszédos oldallap hajlásszögét ($\\varphi$) a közös oldalélre bocsátott két $m$ magasság zárja be. Mivel $T_{\\text{lap}} = \\frac{b \\cdot m}{2}$, innen $m = \\frac{2 \\cdot 12}{5} = 4{,}8\\text{ cm}$.` },
      { text: `A két $m$ magasság talppontja a közös oldalélen ugyanabba a pontba esik (szimmetria miatt), a másik végpontjaik pedig a négyzet alap $d = 6\\sqrt{2}\\text{ cm}$ hosszú átlójának végpontjai.` },
      {
        text: `Az $m, m, d$ oldalú háromszögben koszinusztétellel:
$$
\\cos\\varphi = \\frac{4{,}8^2 + 4{,}8^2 - (6\\sqrt{2})^2}{2 \\cdot 4{,}8 \\cdot 4{,}8} = \\frac{46{,}08 - 72}{46{,}08} = -\\frac{25{,}92}{46{,}08} = -\\frac{9}{16} = -0{,}5625.
$$
Innen $\\varphi \\approx 124{,}2^\\circ$.`,
      },
    ],
    answer: `A két szomszédos oldallap hajlásszöge kb. $124{,}2^\\circ$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Előjelhiba tompaszög koszinuszánál',
    wrong: `„$a = 3$, $b = 5$, $\\gamma = 120^\\circ$. Mivel $\\cos 60^\\circ = 0{,}5$, $c^2 = 9 + 25 - 2 \\cdot 3 \\cdot 5 \\cdot 0{,}5 = 19$, tehát $c = \\sqrt{19}$.”`,
    why: `A $120^\\circ$ **tompaszög**, ezért $\\cos 120^\\circ = -0{,}5$, nem $+0{,}5$! A képletben szereplő $-2ab\\cos\\gamma$ tag a kettős mínusz miatt **hozzáadódik** $a^2 + b^2$-hez.`,
    right: `$c^2 = 9 + 25 - 2 \\cdot 3 \\cdot 5 \\cdot (-0{,}5) = 34 + 15 = 49$, tehát $c = 7$. Ellenőrzés: tompaszöggel szemben mindig $c^2 > a^2 + b^2$.`,
  },
  {
    type: 'mistake',
    title: 'A 2-es szorzó elhagyása a koszinusztételben',
    wrong: `„$a = 5$, $b = 8$, $\\gamma = 60^\\circ$, tehát $c^2 = 25 + 64 - 5 \\cdot 8 \\cdot \\cos 60^\\circ = 89 - 20 = 69$.”`,
    why: `A koszinusztétel korrekciós tagja $-2ab\\cos\\gamma$ (és a szögre rendezett alak nevezője is $2ab$), nem $-ab\\cos\\gamma$. A 2-es szorzó elhagyása az egyik leggyakoribb számolási hiba.`,
    right: `$c^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot 0{,}5 = 89 - 40 = 49$, tehát $c = 7$.`,
  },
  {
    type: 'mistake',
    title: 'Rossz oldal–szög párosítás a szinusztételben',
    wrong: `„Egy háromszögben $c = 12$, $\\alpha = 50^\\circ$, $\\beta = 70^\\circ$. Szinusztétellel $\\frac{a}{\\sin 50^\\circ} = \\frac{12}{\\sin 70^\\circ}$.”`,
    why: `A $c = 12$ oldallal szemben a **$\\gamma$** szög áll, nem a $\\beta = 70^\\circ$! A szinusztételben mindig az egymással **szemközti** oldal és szög alkot párt.`,
    right: `Előbb $\\gamma = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$, majd $\\frac{a}{\\sin 50^\\circ} = \\frac{12}{\\sin 60^\\circ}$.`,
  },
  {
    type: 'mistake',
    title: 'Nem a közbezárt szög használata a területképletben',
    wrong: `„Egy háromszögben $a = 10$, $b = 6$ és $\\alpha = 30^\\circ$. A területe $T = \\frac{1}{2} \\cdot 10 \\cdot 6 \\cdot \\sin 30^\\circ = 15$.”`,
    why: `Az $\\alpha$ szög az $a$ oldallal **szemben** van, nem az $a$ és $b$ oldal közbezárt szöge! A $T = \\frac{1}{2}ab\\sin\\gamma$ képletbe a $\\gamma$ szög kell.`,
    right: `Előbb szinusztétellel $\\sin\\beta = \\frac{6 \\cdot 0{,}5}{10} = 0{,}3 \\Rightarrow \\beta \\approx 17{,}46^\\circ$ ($a > b$ miatt egyértelmű), innen $\\gamma \\approx 132{,}54^\\circ$, és $T = \\frac{1}{2} \\cdot 10 \\cdot 6 \\cdot \\sin 132{,}54^\\circ \\approx 22{,}10$.`,
  },
  {
    type: 'mistake',
    title: 'A 180° − β második megoldás elfelejtése',
    levels: EMELT,
    wrong: `„$b = 10$, $a = 6$, $\\alpha = 30^\\circ$. Szinusztétellel $\\sin\\beta = \\frac{10 \\cdot 0{,}5}{6} = \\frac{5}{6} \\Rightarrow \\beta \\approx 56{,}4^\\circ$. Ez az egyetlen megoldás.”`,
    why: `A $\\sin\\beta = \\frac{5}{6}$ egyenletnek a $(0^\\circ;\\,180^\\circ)$ intervallumon **két** megoldása van: $\\beta_1 \\approx 56{,}4^\\circ$ és $\\beta_2 = 180^\\circ - 56{,}4^\\circ = 123{,}6^\\circ$. Mivel $\\alpha + \\beta_2 = 153{,}6^\\circ < 180^\\circ$, a második is érvényes háromszöget ad!`,
    right: `Mindig ellenőrizd $\\beta_2 = 180^\\circ - \\beta_1$-et is: ha $\\alpha + \\beta_2 < 180^\\circ$, mindkét háromszöget ki kell számolni!`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Háromszög oldala és területe (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `Egy háromszög két oldala $9\\text{ cm}$ és $14\\text{ cm}$, közbezárt szögük $120^\\circ$.
a) Számítsd ki a háromszög harmadik oldalának hosszát két tizedesjegyre kerekítve! (2 pont)
b) Számítsd ki a háromszög területét két tizedesjegyre kerekítve! (2 pont)`,
    steps: [
      {
        text: `**a)** Koszinusztétellel ($\\cos 120^\\circ = -0{,}5$):
$$
c^2 = 9^2 + 14^2 - 2 \\cdot 9 \\cdot 14 \\cdot (-0{,}5) = 81 + 196 + 126 = 403 \\Rightarrow c = \\sqrt{403} \\approx 20{,}07\\text{ cm}.
$$`,
      },
      {
        text: `**b)** A trigonometrikus területképlettel:
$$
T = \\frac{1}{2} \\cdot 9 \\cdot 14 \\cdot \\sin 120^\\circ = 63 \\cdot \\frac{\\sqrt{3}}{2} \\approx 54{,}56\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $c \\approx 20{,}07\\text{ cm}$; b) $T \\approx 54{,}56\\text{ cm}^2$.`,
    scoring: [
      `a) 2 pont: 1 pont a koszinusztétel helyes felírásáért és $\\cos 120^\\circ = -0{,}5$ helyettesítéséért; 1 pont a $c \\approx 20{,}07\\text{ cm}$ eredményért. *Ha a vizsgázó $+0{,}5$-tel számol, legfeljebb 1 pont adható.*`,
      `b) 2 pont: 1 pont a $T = \\frac{1}{2}ab\\sin\\gamma$ képlet helyes alkalmazásáért; 1 pont az $54{,}56\\text{ cm}^2$ értékért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Két hajó távolsága és háromszög alakú öböl (II. rész)',
    points: 12,
    levels: KOZEP,
    problem: `Egy $K$ kikötőből egyszerre két hajó indul egyenes vonalban, egymással $72^\\circ$-os szöget bezáró irányban. Az első hajó $18\\text{ km/h}$, a második $24\\text{ km/h}$ állandó sebességgel halad.
a) Milyen messze van egymástól a két hajó 2 óra múlva? (4 pont)
b) Mekkora szöget zár be ekkor a két hajót összekötő egyenes az első hajó útvonalával? (4 pont)
c) Mekkora annak a háromszögnek a területe, amelyet a kikötő és a két hajó 2 óra múlva alkot, és mekkora a háromszög köré írt kör sugara? (4 pont)
(A hosszúságokat és területeket egy tizedesjegyre, a szöget tizedfokra kerekítsd!)`,
    steps: [
      { text: `**a)** 2 óra alatt az első hajó $a = 18 \\cdot 2 = 36\\text{ km}$-t, a második $b = 24 \\cdot 2 = 48\\text{ km}$-t tesz meg. A közbezárt szög $\\gamma = 72^\\circ$.` },
      {
        text: `Koszinusztétellel a két hajó $c$ távolsága:
$$
c^2 = 36^2 + 48^2 - 2 \\cdot 36 \\cdot 48 \\cdot \\cos 72^\\circ \\approx 1296 + 2304 - 3456 \\cdot 0{,}3090 \\approx 2532{,}04 \\Rightarrow c \\approx 50{,}3\\text{ km}.
$$`,
      },
      {
        text: `**b)** A keresett szög a $b = 48\\text{ km}$ oldallal szemközti $\\beta$ szög. Koszinusztétellel:
$$
\\cos\\beta = \\frac{36^2 + 50{,}32^2 - 48^2}{2 \\cdot 36 \\cdot 50{,}32} \\approx \\frac{1296 + 2532{,}04 - 2304}{3623{,}04} \\approx 0{,}4206 \\Rightarrow \\beta \\approx 65{,}1^\\circ.
$$`,
      },
      { text: `**c)** A terület: $T = \\frac{1}{2} \\cdot 36 \\cdot 48 \\cdot \\sin 72^\\circ \\approx 864 \\cdot 0{,}9511 \\approx 821{,}7\\text{ km}^2$.` },
      { text: `A körülírt kör sugara a szinusztételből: $R = \\frac{c}{2\\sin 72^\\circ} \\approx \\frac{50{,}32}{2 \\cdot 0{,}9511} \\approx 26{,}5\\text{ km}$.` },
    ],
    answer: `a) $50{,}3\\text{ km}$; b) $65{,}1^\\circ$; c) $T \\approx 821{,}7\\text{ km}^2$, $R \\approx 26{,}5\\text{ km}$.`,
    scoring: [
      `a) 4 pont: 1 pont a 2 óra alatti utak kiszámításáért ($36\\text{ km}$ és $48\\text{ km}$); 1 pont a koszinusztétel felírásáért; 1 pont a $c^2 \\approx 2532$ értékért; 1 pont a $c \\approx 50{,}3\\text{ km}$ válaszért.`,
      `b) 4 pont: 1 pont a keresett szög helyes azonosításáért ($\\beta$ a $48\\text{ km}$-rel szemben); 2 pont a koszinusztétel (vagy szinusztétel) helyes alkalmazásáért; 1 pont a $65{,}1^\\circ$ eredményért.`,
      `c) 4 pont: 2 pont a területért ($821{,}7\\text{ km}^2$); 2 pont a körülírt kör sugaráért ($R = \\frac{c}{2\\sin\\gamma} \\approx 26{,}5\\text{ km}$). *Az átmérő ($2R$) megadása 1 pontot ér.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Kétértelmű háromszög, beírt és körülírt kör',
    points: 14,
    levels: EMELT,
    problem: `Egy $ABC$ háromszögben $a = 14\\text{ cm}$, $b = 16\\text{ cm}$ és $\\alpha = 60^\\circ$.
a) Határozd meg a $c$ oldal lehetséges pontos értékeit! (5 pont)
b) Igazold, hogy a két lehetséges háromszög köré írt körének sugara egyenlő, és add meg ennek pontos értékét! (4 pont)
c) Számítsd ki a nagyobb területű háromszög területét és beírt körének $r$ sugarát pontosan! (5 pont)`,
    steps: [
      { text: `**a)** Koszinusztétellel az $a$ oldalra: $14^2 = 16^2 + c^2 - 2 \\cdot 16 \\cdot c \\cdot \\cos 60^\\circ \\Rightarrow 196 = 256 + c^2 - 16c \\Rightarrow c^2 - 16c + 60 = 0$.` },
      { text: `Szorzattá bontva: $(c - 6)(c - 10) = 0$, tehát $c_1 = 6\\text{ cm}$ és $c_2 = 10\\text{ cm}$. Mindkettő pozitív, és teljesíti a háromszög-egyenlőtlenséget ($6 + 14 > 16$, $10 + 14 > 16$) ✓.` },
      { text: `**b)** A szinusztétel szerint $R = \\frac{a}{2\\sin\\alpha}$, amely csak $a$-tól és $\\alpha$-tól függ — márpedig ezek mindkét háromszögben azonosak! Pontos értéke: $R = \\frac{14}{2 \\cdot \\frac{\\sqrt{3}}{2}} = \\frac{14}{\\sqrt{3}} = \\frac{14\\sqrt{3}}{3}\\text{ cm}$.` },
      { text: `**c)** Mivel $T = \\frac{1}{2}bc\\sin\\alpha$, a nagyobb $c_2 = 10\\text{ cm}$ adja a nagyobb területet: $T = \\frac{1}{2} \\cdot 16 \\cdot 10 \\cdot \\frac{\\sqrt{3}}{2} = 40\\sqrt{3}\\text{ cm}^2$.` },
      { text: `A félkerület $s = \\frac{14 + 16 + 10}{2} = 20\\text{ cm}$, így a beírt kör sugara $r = \\frac{T}{s} = \\frac{40\\sqrt{3}}{20} = 2\\sqrt{3}\\text{ cm}$.` },
    ],
    answer: `a) $c_1 = 6\\text{ cm}$, $c_2 = 10\\text{ cm}$; b) $R = \\frac{14\\sqrt{3}}{3}\\text{ cm}$; c) $T = 40\\sqrt{3}\\text{ cm}^2$, $r = 2\\sqrt{3}\\text{ cm}$.`,
    scoring: [
      `a) 5 pont: 1 pont a koszinusztétel felírásáért; 1 pont a $c^2 - 16c + 60 = 0$ egyenletért; 2 pont a két gyökért ($6$ és $10$); 1 pont a létezés/háromszög-egyenlőtlenség ellenőrzéséért. *Szinusztételes megoldás esetén is teljes pontszám jár, ha mindkét szöget ($\\beta_1, \\beta_2$) megvizsgálja.*`,
      `b) 4 pont: 2 pont az egyenlőség indoklásáért ($R = \\frac{a}{2\\sin\\alpha}$ csak az adott $a$-tól és $\\alpha$-tól függ); 2 pont a pontos $\\frac{14\\sqrt{3}}{3}\\text{ cm}$ értékért.`,
      `c) 5 pont: 1 pont a nagyobb $c = 10$ kiválasztásáért; 2 pont a $T = 40\\sqrt{3}\\text{ cm}^2$ területért; 1 pont az $s = 20\\text{ cm}$ félkerületért; 1 pont az $r = 2\\sqrt{3}\\text{ cm}$ sugárért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Bizonyítás és húrnégyszög átlója',
    points: 16,
    levels: EMELT,
    problem: `a) Bizonyítsd be, hogy bármely $ABC$ háromszögben $\\frac{a}{\\sin\\alpha} = 2R$, ahol $R$ a háromszög köré írt kör sugara! (Térj ki a hegyes-, derék- és tompaszögű esetre is!) (7 pont)
b) Egy $ABCD$ húrnégyszögben $AB = 5\\text{ cm}$, $BC = 6\\text{ cm}$, $CD = 7\\text{ cm}$, $DA = 4\\text{ cm}$. Számítsd ki a $BD$ átló pontos hosszát és a húrnégyszög köré írt körének sugarát (két tizedesjegyre kerekítve)! (9 pont)`,
    steps: [
      { text: `**a)** Húzzuk be a körülírt kör $CA'$ átmérőjét ($CA' = 2R$). **1. $\\alpha < 90^\\circ$:** Thalész-tétel miatt $\\angle A'BC = 90^\\circ$, kerületi szögek miatt $\\angle BA'C = \\alpha$, innen $\\sin\\alpha = \\frac{a}{2R}$. **2. $\\alpha = 90^\\circ$:** $a = 2R = 2R\\sin 90^\\circ$. **3. $\\alpha > 90^\\circ$:** $ABA'C$ húrnégyszög, $\\angle BA'C = 180^\\circ - \\alpha$, így $\\sin(180^\\circ - \\alpha) = \\sin\\alpha = \\frac{a}{2R}$. Mindhárom esetben $\\frac{a}{\\sin\\alpha} = 2R$. $\\blacksquare$` },
      {
        text: `**b)** Húrnégyszögben $\\angle A + \\angle C = 180^\\circ \\Rightarrow \\cos C = -\\cos A$. A $BD$ átlóra két koszinusztételt írunk fel:
$$
BD^2 = 5^2 + 4^2 - 2 \\cdot 5 \\cdot 4 \\cdot \\cos A = 41 - 40\\cos A,
$$
$$
BD^2 = 6^2 + 7^2 - 2 \\cdot 6 \\cdot 7 \\cdot (-\\cos A) = 85 + 84\\cos A.
$$`,
      },
      { text: `Egyenlővé téve: $41 - 40\\cos A = 85 + 84\\cos A \\Rightarrow 124\\cos A = -44 \\Rightarrow \\cos A = -\\frac{11}{31}$.` },
      { text: `Visszahelyettesítve: $BD^2 = 41 - 40 \\cdot \\left(-\\frac{11}{31}\\right) = \\frac{1271 + 440}{31} = \\frac{1711}{31}$, tehát $BD = \\sqrt{\\frac{1711}{31}} \\approx 7{,}43\\text{ cm}$.` },
      { text: `A húrnégyszög köré írt köre az $ABD$ háromszög köré írt köre is! Mivel $\\sin A = \\sqrt{1 - \\left(-\\frac{11}{31}\\right)^2} = \\frac{\\sqrt{840}}{31} \\approx 0{,}9349$, a szinusztételből $R = \\frac{BD}{2\\sin A} \\approx \\frac{7{,}429}{2 \\cdot 0{,}9349} \\approx 3{,}97\\text{ cm}$.` },
    ],
    answer: `a) lásd a bizonyítást; b) $BD = \\sqrt{\\frac{1711}{31}} \\approx 7{,}43\\text{ cm}$, $R \\approx 3{,}97\\text{ cm}$.`,
    scoring: [
      `a) 7 pont: 1 pont a $CA' = 2R$ átmérő behúzásáért és a Thalész-tételért; 2 pont a hegyesszögű eset levezetéséért; 1 pont a derékszögű esetért; 3 pont a tompaszögű esetért (húrnégyszög + $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$).`,
      `b) 9 pont: 1 pont a $\\cos C = -\\cos A$ összefüggésért; 2 pont a két koszinusztétel felírásáért; 2 pont a $\\cos A = -\\frac{11}{31}$ értékért; 2 pont a $BD = \\sqrt{\\frac{1711}{31}}$ értékért; 2 pont a körülírt kör $R \\approx 3{,}97\\text{ cm}$ sugaráért.`,
    ],
  },
];
