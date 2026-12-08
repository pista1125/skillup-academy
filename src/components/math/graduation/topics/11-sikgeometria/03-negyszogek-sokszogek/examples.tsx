import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CyclicQuadFigure,
  KiteRhombusFigure,
  RegularPolygonFigure,
  TangentialQuadFigure,
  TrapezoidFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.3 Négyszögek és sokszögek – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező pontosan egyezik a `theory.tsx` egyik szakaszcímével.
 */
export const negyszogekSokszogekExamples: GradLessonBlock[] = [
  {
    type: 'text',
    body: `Az alábbi kidolgozott mintapéldák a Tananyag fül 11 szakaszát követik sorrendben. Mindegyiknél először érdemes **önállóan** vázlatot rajzolnod és kiszámolnod a választ, és csak ezután lenyitni a lépéseket. A végén 5 klasszikus érettségi hibát és 4 teljes, pontozott érettségi feladatot találsz.`,
  },

  // ── 11 kidolgozott példa ────────────────────────────────────
  { type: 'section', title: 'Kidolgozott mintapéldák' },

  {
    type: 'example',
    title: 'Négyszög szögeinek kiszámítása arányból',
    difficulty: 1,
    basedOn: 'A négyszögek általános tulajdonságai és családfája',
    problem: `Egy négyszög belső szögeinek aránya $2 : 3 : 4 : 6$. Mekkorák a négyszög szögei, és konvex-e a négyszög?`,
    steps: [
      { text: 'Jelöljük a négy szöget $2x$, $3x$, $4x$ és $6x$-szel! Minden négyszög belső szögeinek összege $360^\\circ$.' },
      { text: 'Írjuk fel az egyenletet: $2x + 3x + 4x + 6x = 360^\\circ \\Rightarrow 15x = 360^\\circ \\Rightarrow x = 24^\\circ$.' },
      { text: 'A négy szög: $2 \\cdot 24^\\circ = 48^\\circ$, $3 \\cdot 24^\\circ = 72^\\circ$, $4 \\cdot 24^\\circ = 96^\\circ$ és $6 \\cdot 24^\\circ = 144^\\circ$.' },
      { text: 'Mivel minden belső szög kisebb $180^\\circ$-nál, a négyszög **konvex**. (Ellenőrzés: $48^\\circ + 72^\\circ + 96^\\circ + 144^\\circ = 360^\\circ$.)' },
    ],
    answer: 'A szögek $48^\\circ$, $72^\\circ$, $96^\\circ$ és $144^\\circ$; a négyszög **konvex**.',
  },

  {
    type: 'example',
    title: 'Húrtrapéz magassága, középvonala és területe',
    difficulty: 1,
    basedOn: 'Trapéz és húrtrapéz',
    figure: <TrapezoidFigure maxWidth={440} />,
    problem: `Egy húrtrapéz párhuzamos oldalai $a = 20\\text{ cm}$ és $c = 8\\text{ cm}$, szárai $b = 10\\text{ cm}$ hosszúak. Számítsd ki a trapéz középvonalát, magasságát és területét!`,
    steps: [
      { text: 'A középvonal az alapok számtani közepe: $k = \\dfrac{a + c}{2} = \\dfrac{20 + 8}{2} = 14\\text{ cm}$.' },
      { text: 'A rövidebb alap végpontjaiból bocsássunk magasságokat a hosszabb alapra! A két szélső egybevágó derékszögű háromszög alsó befogója: $\\dfrac{a - c}{2} = \\dfrac{20 - 8}{2} = 6\\text{ cm}$.' },
      { text: 'Pitagorasz-tétellel a magasság: $m = \\sqrt{b^2 - 6^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$.' },
      { text: 'A terület: $T = k \\cdot m = 14 \\cdot 8 = 112\\text{ cm}^2$.' },
    ],
    answer: '$k = 14\\text{ cm}$, $m = 8\\text{ cm}$, $T = 112\\text{ cm}^2$.',
  },

  {
    type: 'example',
    title: 'Paralelogramma szögei és téglalap átlója',
    difficulty: 1,
    basedOn: 'Paralelogramma és téglalap',
    problem: `a) Egy paralelogramma egyik szöge $36^\\circ$-kal nagyobb a szomszédosánál. Mekkorák a szögei?
b) Egy téglalap oldalai $8\\text{ cm}$ és $15\\text{ cm}$. Mekkora az átlója, és mekkora a köré írt körének sugara?`,
    steps: [
      { text: 'a) A paralelogramma szomszédos szögeinek összege $180^\\circ$: $\\alpha + (\\alpha + 36^\\circ) = 180^\\circ \\Rightarrow 2\\alpha = 144^\\circ \\Rightarrow \\alpha = 72^\\circ$.' },
      { text: 'A nagyobb szög $\\beta = 72^\\circ + 36^\\circ = 108^\\circ$. A szemközti szögek egyenlők, így a szögek $72^\\circ, 108^\\circ, 72^\\circ, 108^\\circ$.' },
      { text: 'b) A téglalap átlója Pitagorasz-tétellel: $e = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17\\text{ cm}$.' },
      { text: 'A téglalap köré írt körének átmérője maga az átló, tehát $R = \\dfrac{e}{2} = 8{,}5\\text{ cm}$.' },
    ],
    answer: 'a) $72^\\circ$ és $108^\\circ$; b) $e = 17\\text{ cm}$, $R = 8{,}5\\text{ cm}$.',
  },

  {
    type: 'example',
    title: 'Rombusz oldala, területe és magassága az átlókból',
    difficulty: 2,
    basedOn: 'Deltoid, rombusz és négyzet',
    figure: <KiteRhombusFigure maxWidth={440} />,
    problem: `Egy rombusz két átlója $e = 16\\text{ cm}$ és $f = 12\\text{ cm}$. Számítsd ki a rombusz oldalát, területét és magasságát!`,
    steps: [
      { text: 'A rombusz átlói merőlegesen felezik egymást, így 4 egybevágó derékszögű háromszöget alkotnak, amelyek befogói $\\frac{e}{2} = 8\\text{ cm}$ és $\\frac{f}{2} = 6\\text{ cm}$.' },
      { text: 'A rombusz oldala (az átfogó): $a = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\text{ cm}$.' },
      { text: 'A terület az átlókból: $T = \\dfrac{e \\cdot f}{2} = \\dfrac{16 \\cdot 12}{2} = 96\\text{ cm}^2$.' },
      { text: 'Mivel a rombusz paralelogramma is, $T = a \\cdot m$, ahonnan a magasság: $m = \\dfrac{T}{a} = \\dfrac{96}{10} = 9{,}6\\text{ cm}$.' },
    ],
    answer: '$a = 10\\text{ cm}$, $T = 96\\text{ cm}^2$, $m = 9{,}6\\text{ cm}$.',
  },

  {
    type: 'example',
    title: 'Oldalszám meghatározása a belső szögek összegéből',
    difficulty: 1,
    basedOn: 'Konvex sokszögek belső és külső szögei',
    problem: `Egy konvex sokszög belső szögeinek összege $1620^\\circ$. Hány oldala van a sokszögnek, és mennyi a külső szögeinek összege?`,
    steps: [
      { text: 'A konvex $n$-szög belső szögeinek összege $(n - 2) \\cdot 180^\\circ$.' },
      { text: 'Oldjuk meg az $(n - 2) \\cdot 180^\\circ = 1620^\\circ$ egyenletet: $n - 2 = \\dfrac{1620}{180} = 9 \\Rightarrow n = 11$.' },
      { text: 'Bármely konvex sokszög külső szögeinek összege $n$-től függetlenül mindig $360^\\circ$.' },
    ],
    answer: 'A sokszögnek **11 oldala** van (tizenegyszög), külső szögeinek összege **$360^\\circ$**.',
  },

  {
    type: 'example',
    title: 'Oldalszám visszakeresése az átlók számából',
    difficulty: 2,
    basedOn: 'Sokszögek átlóinak száma',
    problem: `Melyik konvex sokszögnek van pontosan **54 átlója**?`,
    steps: [
      { text: 'Írjuk fel az átlók számának képletét: $\\dfrac{n(n - 3)}{2} = 54$.' },
      { text: 'Szorozzunk 2-vel és rendezzük nullára: $n^2 - 3n - 108 = 0$.' },
      { text: 'Megoldóképlettel: $D = (-3)^2 - 4 \\cdot 1 \\cdot (-108) = 9 + 432 = 441 = 21^2$, tehát $n_{1,2} = \\dfrac{3 \\pm 21}{2}$.' },
      { text: 'A két gyök $n_1 = 12$ és $n_2 = -9$. Mivel $n \\ge 3$ pozitív egész, csak $n = 12$ megoldás. (Ellenőrzés: $\\frac{12 \\cdot 9}{2} = 54$.)' },
    ],
    answer: 'A konvex **12-szögnek** (tizenkétszögnek) van 54 átlója.',
  },

  {
    type: 'example',
    title: 'Szabályos sokszög oldalszáma és átlóinak száma',
    difficulty: 2,
    basedOn: 'Szabályos sokszögek',
    figure: <RegularPolygonFigure maxWidth={420} />,
    problem: `Egy szabályos sokszög minden belső szöge $140^\\circ$. Hány oldala és hány átlója van?`,
    steps: [
      { text: 'Menjünk a külső szögön keresztül! Egy külső szög: $\\beta = 180^\\circ - 140^\\circ = 40^\\circ$.' },
      { text: 'Mivel a külső szögek összege $360^\\circ$, az oldalszám: $n = \\dfrac{360^\\circ}{40^\\circ} = 9$ (szabályos kilencszög).' },
      { text: 'Az átlók száma: $d = \\dfrac{9 \\cdot (9 - 3)}{2} = \\dfrac{9 \\cdot 6}{2} = 27$.' },
    ],
    answer: '**9 oldala** és **27 átlója** van.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Húrnégyszög szögeinek meghatározása arányból',
    difficulty: 2,
    basedOn: 'Húrnégyszög tétele és bizonyítása',
    figure: <CyclicQuadFigure maxWidth={420} />,
    problem: `Egy $ABCD$ húrnégyszög három egymást követő szögének aránya $\\alpha : \\beta : \\gamma = 2 : 5 : 7$. Mekkorák a négyszög belső szögei?`,
    steps: [
      { text: 'Jelöljük a három szöget $\\alpha = 2x$, $\\beta = 5x$, $\\gamma = 7x$-szel! A csúcsok sorrendje miatt $\\alpha$ és $\\gamma$ **szemközti** szögek.' },
      { text: 'A húrnégyszög tétele szerint $\\alpha + \\gamma = 180^\\circ$, vagyis $2x + 7x = 180^\\circ \\Rightarrow 9x = 180^\\circ \\Rightarrow x = 20^\\circ$.' },
      { text: 'Ebből $\\alpha = 40^\\circ$, $\\beta = 100^\\circ$, $\\gamma = 140^\\circ$.' },
      { text: 'A negyedik szög $\\beta$-val szemközti, így $\\delta = 180^\\circ - 100^\\circ = 80^\\circ$. (Ellenőrzés: $40^\\circ + 100^\\circ + 140^\\circ + 80^\\circ = 360^\\circ$.)' },
    ],
    answer: 'A húrnégyszög szögei rendre $40^\\circ$, $100^\\circ$, $140^\\circ$ és $80^\\circ$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Érintőnégyszög negyedik oldala és területe',
    difficulty: 2,
    basedOn: 'Érintőnégyszög tétele és bizonyítása',
    figure: <TangentialQuadFigure maxWidth={440} />,
    problem: `Egy $ABCD$ érintőnégyszög három egymást követő oldala $a = 9\\text{ cm}$, $b = 12\\text{ cm}$ és $c = 15\\text{ cm}$, beírt körének sugara $r = 4\\text{ cm}$. Számítsd ki a negyedik oldalát és a területét!`,
    steps: [
      { text: 'Az érintőnégyszög tétele szerint $a + c = b + d$, vagyis $9 + 15 = 12 + d \\Rightarrow 24 = 12 + d \\Rightarrow d = 12\\text{ cm}$.' },
      { text: 'A négyszög félkerülete: $s = \\dfrac{a + b + c + d}{2} = a + c = 24\\text{ cm}$.' },
      { text: 'A terület a $T = r \\cdot s$ összefüggéssel: $T = 4 \\cdot 24 = 96\\text{ cm}^2$.' },
    ],
    answer: 'A negyedik oldal $d = 12\\text{ cm}$, a terület $T = 96\\text{ cm}^2$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Érintő húrtrapéz beírt körének sugara és területe',
    difficulty: 2,
    basedOn: 'Mely speciális négyszögek húr- és érintőnégyszögek?',
    problem: `Egy húrtrapézba kör írható, párhuzamos oldalai $a = 18\\text{ cm}$ és $c = 8\\text{ cm}$. Számítsd ki a trapéz szárát, beírt körének sugarát és területét!`,
    steps: [
      { text: 'Mivel érintőnégyszög és húrtrapéz ($b = d$), ezért $a + c = 2b \\Rightarrow b = \\dfrac{18 + 8}{2} = 13\\text{ cm}$.' },
      { text: 'A levágott derékszögű háromszög alsó befogója $\\dfrac{a - c}{2} = \\dfrac{18 - 8}{2} = 5\\text{ cm}$, átfogója $b = 13\\text{ cm}$.' },
      { text: 'Pitagorasz-tétellel a magasság: $m = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\text{ cm}$. (Gyors ellenőrzés a mértani közép képlettel: $\\sqrt{18 \\cdot 8} = \\sqrt{144} = 12\\text{ cm}$.)' },
      { text: 'A beírt kör érinti mindkét alapot, így átmérője a magasság: $r = \\dfrac{m}{2} = 6\\text{ cm}$. A terület: $T = \\dfrac{18 + 8}{2} \\cdot 12 = 156\\text{ cm}^2$.' },
    ],
    answer: '$b = 13\\text{ cm}$, $r = 6\\text{ cm}$, $T = 156\\text{ cm}^2$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Szabályos tizenkétszögbe írt négyszög szögei',
    difficulty: 3,
    basedOn: 'Összetett sokszöges és négyszöges feladatok',
    problem: `Egy $A_1 A_2 \\dots A_{12}$ szabályos tizenkétszög csúcsai közül kiválasztjuk az $A_1, A_3, A_7, A_{10}$ pontokat. Mekkorák az $A_1 A_3 A_7 A_{10}$ négyszög belső szögei?`,
    steps: [
      { text: 'A szabályos 12-szög minden csúcsa a köré írt körön fekszik, tehát $A_1 A_3 A_7 A_{10}$ **húrnégyszög**, és egy-egy oldalához $\\dfrac{360^\\circ}{12} = 30^\\circ$-os középponti szög (ív) tartozik.' },
      { text: 'Az $A_1$ csúcsnál lévő kerületi szög az $A_3 A_7 A_{10}$ íven nyugszik, amely $10 - 3 = 7$ oldalnyi, azaz $7 \\cdot 30^\\circ = 210^\\circ$-os. Így $\\angle A_1 = \\dfrac{210^\\circ}{2} = 105^\\circ$.' },
      { text: 'A szemközti $A_7$ csúcsnál lévő szög a húrnégyszög tétele miatt $\\angle A_7 = 180^\\circ - 105^\\circ = 75^\\circ$. (Ellenőrzés: $5$ oldalnyi ív fele $\\frac{150^\\circ}{2} = 75^\\circ$.)' },
      { text: 'Az $A_3$ csúcsnál lévő szög az $A_7 A_{10} A_1$ íven nyugszik, amely $6$ oldalnyi (félkör, $180^\\circ$), így $\\angle A_3 = 90^\\circ$, és szemközti párja $\\angle A_{10} = 180^\\circ - 90^\\circ = 90^\\circ$.' },
    ],
    answer: 'A négyszög szögei rendre $105^\\circ$, $90^\\circ$, $75^\\circ$ és $90^\\circ$.',
  },

  // ── 5 tipikus érettségi hiba ────────────────────────────────
  { type: 'section', title: 'Tipikus érettségi hibák' },

  {
    type: 'mistake',
    title: 'A paralelogramma átlóinak egyenlőnek vagy merőlegesnek vélése',
    wrong: '„A paralelogramma átlói egyenlők és merőlegesek egymásra, ezért a területe $T = \\frac{e \\cdot f}{2}$.”',
    why: 'Általános paralelogrammában az átlók **csak felezik egymást**! Egyenlővé csak a **téglalapnál**, merőlegessé csak a **rombusznál** válnak.',
    right: 'Paralelogrammában az átlók felezik egymást, de általában $e \\ne f$ és nem merőlegesek. Terület: $T = a \\cdot m_a = a \\cdot b \\cdot \\sin \\alpha$. A $T = \\frac{e \\cdot f}{2}$ csak merőleges átlójú négyszögeknél (deltoid, rombusz, négyzet) igaz!',
  },

  {
    type: 'mistake',
    title: 'Rombusz nem paralelogramma vagy négyzet nem téglalap tévhit',
    wrong: '„A rombusz nem paralelogramma, mert az oldalai egyenlők; a négyzet pedig nem téglalap, hanem négyzet.”',
    why: 'A matematikában a definíciók **tartalmazási (halmazos)** viszonyban állnak, nem kizáróak: a téglalap definíciója nem tiltja, hogy az oldalai egyenlők legyenek!',
    right: 'Minden négyzet egyben téglalap, rombusz, paralelogramma, deltoid és trapéz is; minden rombusz egyben paralelogramma és deltoid is.',
  },

  {
    type: 'mistake',
    title: 'Átlók számánál a 2-vel való osztás elhagyása',
    wrong: '„Egy tízszög minden csúcsából $10 - 3 = 7$ átló indul, tehát összesen $10 \\cdot 7 = 70$ átlója van.”',
    why: 'Minden egyes átlónak **két végpontja** van, így a $10 \\cdot 7$ szorzat minden átlót pontosan kétszer számol meg ($A_1 A_4$-et és $A_4 A_1$-et külön).',
    right: 'Mindig osztani kell 2-vel: $d = \\dfrac{n(n - 3)}{2} = \\dfrac{10 \\cdot 7}{2} = 35$.',
  },

  {
    type: 'mistake',
    title: 'Külső szögek összege függ az oldalszámtól tévhit',
    wrong: '„Egy 12-szögnek 12 külső szöge van, tehát a külső szögeinek összege nagyobb, mint egy háromszögé.”',
    why: 'Ahogy nő az oldalszám, több külső szög van, de mindegyik egyre kisebb lesz – az összegük pontosan kiegyenlíti egymást.',
    right: 'Minden konvex $n$-szög külső szögeinek összege **$n$-től függetlenül mindig $360^\\circ$**.',
  },

  {
    type: 'mistake',
    levels: EMELT,
    title: 'Húrnégyszög és érintőnégyszög feltételének felcserélése',
    wrong: '„A húrnégyszögben a szemközti oldalak összege egyenlő, az érintőnégyszögben pedig a szemközti szögek összege $180^\\circ$.”',
    why: 'A két tétel pontosan fordítva van! Könnyű összekeverni, ha nem kötöd vizuálisan a körhöz.',
    right: '**Húr**négyszög $\\rightarrow$ csúcsok a körön $\\rightarrow$ kerületi **szögek** ($\\alpha + \\gamma = 180^\\circ$). **Érintő**négyszög $\\rightarrow$ **oldalak** érintik a kört $\\rightarrow$ érintőszakaszok ($a + c = b + d$).',
  },

  // ── 4 pontozott érettségi feladat ───────────────────────────
  { type: 'section', title: 'Érettségi feladatok pontozással' },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Szabályos sokszög oldalszáma és átlói',
    points: 4,
    problem: `Egy szabályos sokszög minden belső szöge $150^\\circ$.
a) Hány oldala van ennek a szabályos sokszögnek?
b) Hány átlója van ennek a sokszögnek?`,
    steps: [
      { text: 'a) Egy külső szög nagysága: $180^\\circ - 150^\\circ = 30^\\circ$.' },
      { text: 'Mivel a külső szögek összege $360^\\circ$, az oldalszám: $n = \\dfrac{360^\\circ}{30^\\circ} = 12$.' },
      { text: 'b) A 12-szög átlóinak száma: $d = \\dfrac{12 \\cdot (12 - 3)}{2} = \\dfrac{12 \\cdot 9}{2} = 54$.' },
    ],
    answer: 'a) 12 oldala van; b) 54 átlója van.',
    scoring: [
      'a) A külső szög ($30^\\circ$) meghatározása vagy a $\\frac{(n-2)\\cdot 180^\\circ}{n} = 150^\\circ$ egyenlet felírása: **1 pont**',
      'a) Az $n = 12$ helyes megadása: **1 pont**',
      'b) Az $\\frac{n(n-3)}{2}$ képlet helyes alkalmazása $n = 12$-vel: **1 pont**',
      'b) Az 54 átló helyes kiszámítása: **1 pont**',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Húrtrapéz alakú virágágyás',
    points: 12,
    problem: `Egy parkban húrtrapéz alakú virágágyást alakítanak ki. A párhuzamos oldalai $a = 26\\text{ m}$ és $c = 10\\text{ m}$, a két egyenlő szára $b = 17\\text{ m}$ hosszú.
a) Hány méter szegélykő szükséges a virágágyás teljes körbekerítéséhez?
b) Mekkora a virágágyás területe?
c) Mekkorák a húrtrapéz belső szögei? (Válaszodat egész fokra kerekítve add meg!)`,
    steps: [
      { text: 'a) A kerület: $K = a + c + 2b = 26 + 10 + 2 \\cdot 17 = 70\\text{ m}$.' },
      { text: 'b) A rövidebb alap végpontjaiból magasságot bocsátunk a hosszabb alapra. A szélső derékszögű háromszög alsó befogója: $x = \\dfrac{26 - 10}{2} = 8\\text{ m}$.' },
      { text: 'Pitagorasz-tétellel a magasság: $m = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\text{ m}$.' },
      { text: 'A terület: $T = \\dfrac{26 + 10}{2} \\cdot 15 = 18 \\cdot 15 = 270\\text{ m}^2$.' },
      { text: 'c) A szélső derékszögű háromszögben a hosszabb alapon fekvő $\\alpha$ szögre: $\\cos \\alpha = \\dfrac{8}{17} \\approx 0{,}4706$, ahonnan $\\alpha \\approx 61{,}9^\\circ \\approx 62^\\circ$.' },
      { text: 'Az egy száron fekvő szögek összege $180^\\circ$, ezért a másik szög $\\delta = 180^\\circ - 62^\\circ = 118^\\circ$. A húrtrapéz szögei tehát $62^\\circ, 62^\\circ, 118^\\circ, 118^\\circ$.' },
    ],
    answer: 'a) $70\\text{ m}$ szegélykő; b) $270\\text{ m}^2$; c) $62^\\circ$, $62^\\circ$, $118^\\circ$ és $118^\\circ$.',
    scoring: [
      'a) A kerület helyes kiszámítása ($70\\text{ m}$): **2 pont**',
      'b) A levágott szakasz ($8\\text{ m}$) meghatározása: **1 pont**',
      'b) Pitagorasz-tétel felírása és a magasság ($15\\text{ m}$) kiszámítása: **2 pont**',
      'b) A terület helyes kiszámítása ($270\\text{ m}^2$): **2 pont**',
      'c) Szögfüggvény (pl. $\\cos \\alpha = \\frac{8}{17}$ vagy $\\sin \\alpha = \\frac{15}{17}$) helyes felírása: **2 pont**',
      'c) Az $\\alpha \\approx 62^\\circ$ meghatározása: **1 pont**',
      'c) A $\\delta \\approx 118^\\circ$ és mind a négy szög helyes megadása: **2 pont**',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint II. rész – Húr- és érintődeltoid',
    points: 14,
    problem: `Egy $ABCD$ konvex deltoid oldalai $AB = AD = 15\\text{ cm}$ és $CB = CD = 20\\text{ cm}$, továbbá $\\angle ABC = 90^\\circ$.
a) Bizonyítsd be, hogy az $ABCD$ deltoid egyszerre **húrnégyszög** és **érintőnégyszög** is!
b) Számítsd ki a deltoid köré írt körének sugarát ($R$) és mindkét átlójának hosszát!
c) Számítsd ki a deltoid beírt körének sugarát ($r$)!`,
    steps: [
      { text: 'a) A deltoid az $AC$ átlóra szimmetrikus, így $\\angle ADC = \\angle ABC = 90^\\circ$. Ezért $\\angle ABC + \\angle ADC = 90^\\circ + 90^\\circ = 180^\\circ$, tehát a húrnégyszög tétele miatt $ABCD$ **húrnégyszög**.' },
      { text: 'A szemközti oldalak összege: $AB + CD = 15 + 20 = 35\\text{ cm}$ és $AD + CB = 15 + 20 = 35\\text{ cm}$. Mivel $AB + CD = AD + CB$, az érintőnégyszög tétele miatt $ABCD$ **érintőnégyszög** is.' },
      { text: 'b) Az $ABC$ háromszög derékszögű ($\\angle B = 90^\\circ$), így $AC = \\sqrt{15^2 + 20^2} = \\sqrt{625} = 25\\text{ cm}$. Thalész-tétel megfordítása miatt $AC$ a köré írt kör átmérője, tehát $R = \\dfrac{25}{2} = 12{,}5\\text{ cm}$.' },
      { text: 'A deltoid területe a két egybevágó derékszögű háromszögből: $T = 2 \\cdot \\dfrac{15 \\cdot 20}{2} = 300\\text{ cm}^2$. Mivel az átlók merőlegesek, $T = \\dfrac{AC \\cdot BD}{2} \\Rightarrow 300 = \\dfrac{25 \\cdot BD}{2} \\Rightarrow BD = 24\\text{ cm}$.' },
      { text: 'c) A deltoid félkerülete $s = 15 + 20 = 35\\text{ cm}$. A $T = r \\cdot s$ összefüggésből $300 = 35r \\Rightarrow r = \\dfrac{300}{35} = \\dfrac{60}{7}\\text{ cm} \\approx 8{,}57\\text{ cm}$.' },
    ],
    answer: 'a) Bizonyítva; b) $R = 12{,}5\\text{ cm}$, $AC = 25\\text{ cm}$, $BD = 24\\text{ cm}$; c) $r = \\dfrac{60}{7}\\text{ cm} \\approx 8{,}57\\text{ cm}$.',
    scoring: [
      'a) Húrnégyszög-tulajdonság igazolása ($\\angle B + \\angle D = 180^\\circ$): **2 pont**',
      'a) Érintőnégyszög-tulajdonság igazolása ($AB + CD = AD + CB$): **2 pont**',
      'b) $AC = 25\\text{ cm}$ és $R = 12{,}5\\text{ cm}$ (Thalész-tétel megfordítása): **2 pont**',
      'b) A terület ($300\\text{ cm}^2$) és a $BD = 24\\text{ cm}$ átló kiszámítása: **3 pont**',
      'c) A félkerület ($s = 35\\text{ cm}$) és a $T = r \\cdot s$ egyenlet felírása: **3 pont**',
      'c) $r = \\frac{60}{7}\\text{ cm}$ helyes kiszámítása: **2 pont**',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint II. rész – Érintő húrtrapéz beírt és köré írt köre',
    points: 16,
    problem: `Egy $ABCD$ érintő húrtrapéz alapjai $a = 32\\text{ cm}$ és $c = 18\\text{ cm}$.
a) Bizonyítsd be általánosan, hogy minden $a, c$ alapú érintő húrtrapéz magassága $m = \\sqrt{ac}$!
b) Számítsd ki az adott trapéz szárát, magasságát, beírt körének sugarát ($r$) és területét ($T$)!
c) Számítsd ki a trapéz köré írt körének sugarát ($R$) két tizedesjegyre kerekítve!`,
    steps: [
      { text: 'a) Mivel a húrtrapéz ($b = d$) érintőnégyszög, $a + c = 2b \\Rightarrow b = \\dfrac{a + c}{2}$.' },
      { text: 'A levágott derékszögű háromszögben Pitagorasz-tétellel: $m^2 = b^2 - \\left(\\dfrac{a - c}{2}\\right)^2 = \\dfrac{(a + c)^2 - (a - c)^2}{4} = \\dfrac{4ac}{4} = ac$, tehát $m = \\sqrt{ac}$.' },
      { text: 'b) $b = \\dfrac{32 + 18}{2} = 25\\text{ cm}$; $\\;m = \\sqrt{32 \\cdot 18} = \\sqrt{576} = 24\\text{ cm}$; $\\;r = \\dfrac{m}{2} = 12\\text{ cm}$.' },
      { text: 'A terület: $T = \\dfrac{32 + 18}{2} \\cdot 24 = 25 \\cdot 24 = 600\\text{ cm}^2$.' },
      { text: 'c) A trapéz köré írt köre megegyezik az $ABD$ háromszög köré írt körével. A $D$-ből bocsátott magasság talppontja ($T_D$) $x = \\frac{32 - 18}{2} = 7\\text{ cm}$-re van $A$-tól, így $T_D B = 32 - 7 = 25\\text{ cm}$.' },
      { text: 'A $BD$ átló hossza Pitagorasz-tétellel: $BD = \\sqrt{25^2 + 24^2} = \\sqrt{625 + 576} = \\sqrt{1201}\\text{ cm}$.' },
      { text: 'Az $AT_D D$ derékszögű háromszögben $\\sin \\alpha = \\dfrac{m}{b} = \\dfrac{24}{25}$. Az $ABD$ háromszögre felírt szinusztétellel: $2R = \\dfrac{BD}{\\sin \\alpha} = \\dfrac{\\sqrt{1201}}{24/25} = \\dfrac{25\\sqrt{1201}}{24}$, tehát $R = \\dfrac{25\\sqrt{1201}}{48} \\approx 18{,}05\\text{ cm}$.' },
    ],
    answer: 'a) Bizonyítva; b) $b = 25\\text{ cm}$, $m = 24\\text{ cm}$, $r = 12\\text{ cm}$, $T = 600\\text{ cm}^2$; c) $R = \\dfrac{25\\sqrt{1201}}{48} \\approx 18{,}05\\text{ cm}$.',
    scoring: [
      'a) $b = \\frac{a+c}{2}$ felírása az érintőnégyszög-tételből: **2 pont**',
      'a) Pitagorasz-tétel felírása és algebrai rendezése $m = \\sqrt{ac}$-ig: **3 pont**',
      'b) $b = 25\\text{ cm}$ és $m = 24\\text{ cm}$ kiszámítása: **2 pont**',
      'b) $r = 12\\text{ cm}$ és $T = 600\\text{ cm}^2$ kiszámítása: **4 pont**',
      'c) $BD = \\sqrt{1201}\\text{ cm}$ átló meghatározása: **2 pont**',
      'c) $\\sin \\alpha = \\frac{24}{25}$ és a szinusztétel alkalmazása ($R \\approx 18{,}05\\text{ cm}$): **3 pont**',
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik képletet vagy bizonyítást fel szeretnéd frissíteni, ugorj vissza a **Tananyag** fülre!',
  },
];
