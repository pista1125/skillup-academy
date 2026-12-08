import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CirclePartsAreaFigure,
  CommonHeightRatioFigure,
  CompositeShapeFigure,
  TangentialQuadAreaFigure,
  TrapezoidDiagonalsAreaFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.7 Síkidomok kerülete és területe – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező pontosan egyezik a `theory.tsx` egyik szakaszcímével.
 */
export const keruletTeruletExamples: GradLessonBlock[] = [
  {
    type: 'text',
    body: `Az alábbi 11 kidolgozott mintapélda a Tananyag fül 11 szakaszát követi sorrendben. Érdemes először **önállóan** felírni a megfelelő képletet és elvégezni a számítást, majd ellenőrizni a lépéseket. A végén 5 klasszikus érettségi hibát és 4 teljes, pontozott érettségi feladatot találsz.`,
  },

  // ── 11 kidolgozott példa ────────────────────────────────────
  { type: 'section', title: 'Kidolgozott mintapéldák' },

  {
    type: 'example',
    title: 'Téglalap alakú telek területe hektárban és kerítése',
    difficulty: 1,
    basedOn: 'Kerület és terület alapfogalmai, egységváltás',
    problem: `Egy téglalap alakú szántóföld oldalai $150\\text{ m}$ és $80\\text{ m}$. Hány hektár a területe, és hány méter kerítés szükséges a bekerítéséhez, ha egy $4\\text{ m}$ széles kapunak kihagyják a helyet?`,
    steps: [
      { text: 'A téglalap területe négyzetméterben: $T = 150 \\cdot 80 = 12\\,000\\text{ m}^2$.' },
      { text: 'Átváltás hektárra ($1\\text{ ha} = 10\\,000\\text{ m}^2$): $T = \\dfrac{12\\,000}{10\\,000} = 1{,}2\\text{ ha}$.' },
      { text: 'A teljes kerület: $K = 2(150 + 80) = 2 \\cdot 230 = 460\\text{ m}$.' },
      { text: 'A $4\\text{ m}$-es kapu helyét levonva a kerítés hossza: $460 - 4 = 456\\text{ m}$.' },
    ],
    answer: 'A telek területe $1{,}2\\text{ hektár}$, a szükséges kerítés hossza $456\\text{ m}$.',
  },

  {
    type: 'example',
    title: 'Háromszög területe és magassága két oldalból és közbezárt szögből',
    difficulty: 1,
    basedOn: 'Háromszög kerülete és területképletei',
    problem: `Egy háromszög két oldala $a = 12\\text{ cm}$ és $b = 10\\text{ cm}$, a közbezárt szögük $\\gamma = 30^\\circ$. Számítsd ki a háromszög területét és az $a$ oldalhoz tartozó magasságát!`,
    steps: [
      { text: 'Használjuk a trigonometrikus területképletet: $T = \\dfrac{a \\cdot b \\cdot \\sin \\gamma}{2}$.' },
      { text: 'Mivel $\\sin 30^\\circ = \\dfrac{1}{2}$, ezért $T = \\dfrac{12 \\cdot 10 \\cdot 0{,}5}{2} = 30\\text{ cm}^2$.' },
      { text: 'A kétszeres terület módszerével: $T = \\dfrac{a \\cdot m_a}{2} \\Rightarrow m_a = \\dfrac{2T}{a} = \\dfrac{60}{12} = 5\\text{ cm}$.' },
    ],
    answer: '$T = 30\\text{ cm}^2$, és $m_a = 5\\text{ cm}$.',
  },

  {
    type: 'example',
    title: 'Paralelogramma második magasságának kiszámítása',
    difficulty: 1,
    basedOn: 'Téglalap, négyzet és paralelogramma',
    problem: `Egy paralelogramma oldalai $a = 14\\text{ cm}$ és $b = 10\\text{ cm}$, az $a$ oldalhoz tartozó magassága $m_a = 6\\text{ cm}$. Számítsd ki a paralelogramma kerületét, területét és a $b$ oldalhoz tartozó $m_b$ magasságát!`,
    steps: [
      { text: 'A kerület: $K = 2(a + b) = 2(14 + 10) = 48\\text{ cm}$.' },
      { text: 'A terület az $a$ oldal és a hozzá tartozó magasság szorzata: $T = a \\cdot m_a = 14 \\cdot 6 = 84\\text{ cm}^2$.' },
      { text: 'Ugyanez a terület a $b$ oldallal is felírható: $T = b \\cdot m_b \\Rightarrow m_b = \\dfrac{T}{b} = \\dfrac{84}{10} = 8{,}4\\text{ cm}$.' },
    ],
    answer: '$K = 48\\text{ cm}$, $T = 84\\text{ cm}^2$, $m_b = 8{,}4\\text{ cm}$.',
  },

  {
    type: 'example',
    title: 'Húrtrapéz magassága, területe és kerülete',
    difficulty: 1,
    basedOn: 'Rombusz, deltoid és trapéz',
    problem: `Egy húrtrapéz párhuzamos oldalai $a = 22\\text{ cm}$ és $c = 10\\text{ cm}$, szárai $b = 10\\text{ cm}$ hosszúak. Számítsd ki a trapéz kerületét, magasságát és területét!`,
    steps: [
      { text: 'A kerület: $K = a + c + 2b = 22 + 10 + 2 \\cdot 10 = 52\\text{ cm}$.' },
      { text: 'A rövidebb alap végpontjaiból magasságokat bocsátva a két szélső derékszögű háromszög alsó befogója: $\\dfrac{a - c}{2} = \\dfrac{22 - 10}{2} = 6\\text{ cm}$.' },
      { text: 'Pitagorasz-tétellel a magasság: $m = \\sqrt{b^2 - 6^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$.' },
      { text: 'A trapéz területe: $T = \\dfrac{a + c}{2} \\cdot m = \\dfrac{22 + 10}{2} \\cdot 8 = 16 \\cdot 8 = 128\\text{ cm}^2$.' },
    ],
    answer: '$K = 52\\text{ cm}$, $m = 8\\text{ cm}$, $T = 128\\text{ cm}^2$.',
  },

  {
    type: 'example',
    title: 'Szabályos hatszög területe a kerületéből',
    difficulty: 1,
    basedOn: 'Szabályos háromszög, hatszög és szabályos sokszögek',
    problem: `Egy szabályos hatszög kerülete $48\\text{ cm}$. Számítsd ki a hatszög pontos területét, valamint két tizedesjegyre kerekített értékét!`,
    steps: [
      { text: 'A szabályos hatszög 6 egyenlő oldalú, ezért $a = \\dfrac{K}{6} = \\dfrac{48}{6} = 8\\text{ cm}$.' },
      { text: 'A hatszög 6 egybevágó, $8\\text{ cm}$ oldalú szabályos háromszögből áll: $T = 6 \\cdot \\dfrac{a^2\\sqrt{3}}{4} = \\dfrac{3a^2\\sqrt{3}}{2}$.' },
      { text: 'Behelyettesítve: $T = \\dfrac{3 \\cdot 64 \\cdot \\sqrt{3}}{2} = 96\\sqrt{3}\\text{ cm}^2 \\approx 166{,}28\\text{ cm}^2$.' },
    ],
    answer: '$T = 96\\sqrt{3}\\text{ cm}^2 \\approx 166{,}28\\text{ cm}^2$.',
  },

  {
    type: 'example',
    title: 'Körcikk kerülete és a hozzá tartozó körszelet területe',
    difficulty: 2,
    basedOn: 'Kör, körcikk, körszelet és körgyűrű',
    figure: <CirclePartsAreaFigure maxWidth={480} />,
    problem: `Egy $r = 12\\text{ cm}$ sugarú körben tekintsünk egy $\\alpha = 60^\\circ$-os körcikket! Számítsd ki:
a) a körcikk kerületét és területét,
b) a hozzá tartozó körszelet területét két tizedesjegyre kerekítve!`,
    steps: [
      { text: 'a) A körív hossza: $i = 2r\\pi \\cdot \\dfrac{60^\\circ}{360^\\circ} = 24\\pi \\cdot \\dfrac{1}{6} = 4\\pi \\approx 12{,}57\\text{ cm}$.' },
      { text: 'A körcikk kerülete az ív és a két sugár összege: $K_{\\text{cikk}} = i + 2r = 4\\pi + 24 \\approx 36{,}57\\text{ cm}$.' },
      { text: 'A körcikk területe: $T_{\\text{cikk}} = r^2\\pi \\cdot \\dfrac{60^\\circ}{360^\\circ} = 144\\pi \\cdot \\dfrac{1}{6} = 24\\pi \\approx 75{,}40\\text{ cm}^2$.' },
      { text: 'b) A $60^\\circ$-os középponti szögű háromszög szabályos, területe $T_{\\triangle} = \\dfrac{r^2 \\sin 60^\\circ}{2} = \\dfrac{144 \\cdot \\sqrt{3}/2}{2} = 36\\sqrt{3} \\approx 62{,}35\\text{ cm}^2$.' },
      { text: 'A körszelet területe: $T_{\\text{szelet}} = T_{\\text{cikk}} - T_{\\triangle} = 24\\pi - 36\\sqrt{3} \\approx 13{,}04\\text{ cm}^2$.' },
    ],
    answer: 'a) $K_{\\text{cikk}} \\approx 36{,}57\\text{ cm}$, $T_{\\text{cikk}} \\approx 75{,}40\\text{ cm}^2$; b) $T_{\\text{szelet}} \\approx 13{,}04\\text{ cm}^2$.',
  },

  {
    type: 'example',
    title: 'Négyzetből kivágott négy negyedkör maradékának területe és kerülete',
    difficulty: 2,
    basedOn: 'Összetett síkidomok felbontással és kiegészítéssel',
    figure: <CompositeShapeFigure maxWidth={460} />,
    problem: `Egy $12\\text{ cm}$ oldalú négyzet négy csúcsa körül $6\\text{ cm}$ sugarú negyedköröket vágunk ki. Számítsd ki a középen megmaradó síkidom területét és kerületét két tizedesjegyre kerekítve!`,
    steps: [
      { text: 'A négy egybevágó, $r = 6\\text{ cm}$ sugarú negyedkör együtt pontosan egy teljes, $r = 6\\text{ cm}$ sugarú kört alkot.' },
      { text: 'A négyzet területe $T_{\\text{négyzet}} = 12^2 = 144\\text{ cm}^2$, a négy negyedkör összes területe $T_{\\text{kör}} = 6^2\\pi = 36\\pi \\approx 113{,}10\\text{ cm}^2$.' },
      { text: 'A maradék síkidom területe kiegészítéssel: $T = 144 - 36\\pi \\approx 30{,}90\\text{ cm}^2$.' },
      { text: 'A maradék síkidomot négy darab negyedkörív határolja (a négyzet oldalainak teljes hossza elfogyott, mert $6 + 6 = 12$), ezért a kerülete egyetlen $6\\text{ cm}$ sugarú kör kerülete: $K = 2 \\cdot 6\\pi = 12\\pi \\approx 37{,}70\\text{ cm}$.' },
    ],
    answer: '$T = (144 - 36\\pi)\\text{ cm}^2 \\approx 30{,}90\\text{ cm}^2$, $K = 12\\pi\\text{ cm} \\approx 37{,}70\\text{ cm}$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Általános konvex négyszög területképlete az átlókkal',
    difficulty: 2,
    basedOn: 'Területképletek levezetése és bizonyítása',
    problem: `Bizonyítsd be, hogy egy $e$ és $f$ átlójú, $\\varphi$ átló-hajlásszögű konvex négyszög területe $T = \\dfrac{ef\\sin \\varphi}{2}$, majd számítsd ki a területet $e = 10\\text{ cm}$, $f = 14\\text{ cm}$, $\\varphi = 60^\\circ$ esetén!`,
    steps: [
      { text: 'Az átlók $M$ metszéspontja az $e$ átlót $e_1 + e_2 = e$, az $f$ átlót $f_1 + f_2 = f$ részekre bontja; az $M$-nél keletkező négy szög $\\varphi$, $180^\\circ - \\varphi$, $\\varphi$ és $180^\\circ - \\varphi$.' },
      { text: 'Mivel $\\sin(180^\\circ - \\varphi) = \\sin \\varphi$, a négy részháromszög területének összege: $T = \\dfrac{1}{2}e_1 f_1 \\sin \\varphi + \\dfrac{1}{2}e_1 f_2 \\sin \\varphi + \\dfrac{1}{2}e_2 f_1 \\sin \\varphi + \\dfrac{1}{2}e_2 f_2 \\sin \\varphi$.' },
      { text: 'Kiemeléssel: $T = \\dfrac{1}{2}(e_1 + e_2)(f_1 + f_2)\\sin \\varphi = \\dfrac{ef\\sin \\varphi}{2}$.' },
      { text: 'Behelyettesítve: $T = \\dfrac{10 \\cdot 14 \\cdot \\sin 60^\\circ}{2} = 70 \\cdot \\dfrac{\\sqrt{3}}{2} = 35\\sqrt{3}\\text{ cm}^2 \\approx 60{,}62\\text{ cm}^2$.' },
    ],
    answer: '$T = 35\\sqrt{3}\\text{ cm}^2 \\approx 60{,}62\\text{ cm}^2$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Háromszög területe Hérón-képlettel és beírt körének sugara',
    difficulty: 2,
    basedOn: 'Hérón-képlet és a beírt körös területképlet',
    problem: `Egy háromszög oldalai $a = 13\\text{ cm}$, $b = 14\\text{ cm}$ és $c = 15\\text{ cm}$. Számítsd ki a háromszög területét, a beírt körének sugarát és a legkisebb magasságát!`,
    steps: [
      { text: 'A félkerület: $s = \\dfrac{13 + 14 + 15}{2} = \\dfrac{42}{2} = 21\\text{ cm}$.' },
      { text: 'Hérón-képlettel: $T = \\sqrt{21(21 - 13)(21 - 14)(21 - 15)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84\\text{ cm}^2$.' },
      { text: 'A beírt kör sugara a $T = r \\cdot s$ képletből: $r = \\dfrac{T}{s} = \\dfrac{84}{21} = 4\\text{ cm}$.' },
      { text: 'A legkisebb magasság a leghosszabb ($c = 15\\text{ cm}$) oldalhoz tartozik: $m_c = \\dfrac{2T}{c} = \\dfrac{168}{15} = 11{,}2\\text{ cm}$.' },
    ],
    answer: '$T = 84\\text{ cm}^2$, $r = 4\\text{ cm}$, $m_{\\min} = 11{,}2\\text{ cm}$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Párhuzamos egyenessel levágott háromszög és trapéz területe',
    difficulty: 2,
    basedOn: 'Közös magasságú és hasonló háromszögek területarányai',
    figure: <CommonHeightRatioFigure maxWidth={460} />,
    problem: `Egy $ABC$ háromszög területe $75\\text{ cm}^2$. Az $AB$ oldallal párhuzamos egyenes a $CA$ oldalt $D$-ben, a $CB$ oldalt $E$-ben metszi úgy, hogy $CD : DA = 2 : 3$. Számítsd ki a $CDE$ háromszög és az $ABED$ trapéz területét!`,
    steps: [
      { text: 'Mivel $DE \\parallel AB$, a $CDE$ és $CAB$ háromszögek hasonlók.' },
      { text: 'A hasonlóság aránya a $C$ csúcstól mérve: $\\lambda = \\dfrac{CD}{CA} = \\dfrac{2}{2 + 3} = \\dfrac{2}{5}$. (Vigyázat: nem $2/3$!)' },
      { text: 'A területek aránya a hasonlósági arány négyzete: $T_{CDE} = \\lambda^2 \\cdot T_{ABC} = \\left(\\dfrac{2}{5}\\right)^2 \\cdot 75 = \\dfrac{4}{25} \\cdot 75 = 12\\text{ cm}^2$.' },
      { text: 'A maradó trapéz területe: $T_{ABED} = T_{ABC} - T_{CDE} = 75 - 12 = 63\\text{ cm}^2$.' },
    ],
    answer: '$T_{CDE} = 12\\text{ cm}^2$, $T_{ABED} = 63\\text{ cm}^2$.',
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Trapéz négy részháromszögének területe egyetlen részből',
    difficulty: 3,
    basedOn: 'Háromszögek és trapézok darabolása súlyvonallal, átlókkal',
    figure: <TrapezoidDiagonalsAreaFigure maxWidth={460} />,
    problem: `Az $ABCD$ trapéz párhuzamos alapjai $AB = 18\\text{ cm}$ és $CD = 12\\text{ cm}$, átlói az $M$ pontban metszik egymást. A $CDM$ háromszög területe $20\\text{ cm}^2$. Számítsd ki a másik három részháromszög és a teljes trapéz területét!`,
    steps: [
      { text: 'Az $ABM$ és $CDM$ háromszögek hasonlók, a hasonlóság aránya $\\lambda = \\dfrac{AB}{CD} = \\dfrac{18}{12} = \\dfrac{3}{2}$.' },
      { text: 'A területarány $\\lambda^2 = \\dfrac{9}{4}$, így $T_{ABM} = \\dfrac{9}{4} \\cdot T_{CDM} = \\dfrac{9}{4} \\cdot 20 = 45\\text{ cm}^2$.' },
      { text: 'A két oldalsó háromszög területe egyenlő, és a két alapra illeszkedő terület mértani közepe: $T_{ADM} = T_{BCM} = \\sqrt{45 \\cdot 20} = \\sqrt{900} = 30\\text{ cm}^2$.' },
      { text: 'A teljes trapéz területe: $T = 45 + 20 + 30 + 30 = 125\\text{ cm}^2$.' },
    ],
    answer: '$T_{ABM} = 45\\text{ cm}^2$, $T_{ADM} = T_{BCM} = 30\\text{ cm}^2$, $T_{ABCD} = 125\\text{ cm}^2$.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus érettségi hibák – ezeket kerüld el!' },

  {
    type: 'mistake',
    title: 'Paralelogramma területénél oldal × oldal szorzása',
    wrong: 'Egy $10\\text{ cm}$ és $6\\text{ cm}$ oldalú paralelogramma területe $T = 10 \\cdot 6 = 60\\text{ cm}^2$.',
    why: 'A két szomszédos oldal szorzata csak akkor adja a területet, ha a közbezárt szög $90^\\circ$ (téglalap). Egy „megdöntött” paralelogramma magassága kisebb a másik oldalnál, ezért a területe is kisebb.',
    right: 'Használd a magasságot ($T = a \\cdot m_a$) vagy a közbezárt szöget ($T = a \\cdot b \\cdot \\sin \\alpha$)!',
  },

  {
    type: 'mistake',
    title: 'A 2-vel való osztás elfelejtése rombusz és deltoid területénél',
    wrong: 'Egy $12\\text{ cm}$ és $16\\text{ cm}$ átlójú rombusz területe $T = 12 \\cdot 16 = 192\\text{ cm}^2$.',
    why: 'Az $e \\cdot f$ szorzat a deltoid köré rajzolt **befoglaló téglalap** területét adja meg, amely pontosan kétszerese a deltoid/rombusz területének.',
    right: 'Merőleges átlójú négyszögnél MINDIG osztunk $2$-vel: $T = \\dfrac{e \\cdot f}{2} = \\dfrac{12 \\cdot 16}{2} = 96\\text{ cm}^2$.',
  },

  {
    type: 'mistake',
    title: 'Összetett síkidom kerületébe a belső elválasztó vonalak beleszámolása',
    wrong: 'Egy $10\\text{ cm} \\times 6\\text{ cm}$-es téglalaphoz csatlakozó $3\\text{ cm}$ sugarú félkör kerülete $K = 2(10 + 6) + 3\\pi = 32 + 3\\pi\\text{ cm}$.',
    why: 'A téglalap és a félkör közös $6\\text{ cm}$-es érintkezési szakasza az összetett síkidom **belsejébe** kerül, így nem része a külső határvonalnak!',
    right: 'Mindig járd körbe a külső határt: $K = 10 + 6 + 10 + 3\\pi = 26 + 3\\pi\\text{ cm}$.',
  },

  {
    type: 'mistake',
    levels: EMELT,
    title: 'Hérón-képletben a félkerület (s) helyett a teljes kerület (K) beírása',
    wrong: 'A $3, 4, 5$ oldalú háromszögnél $K = 12$, így $T = \\sqrt{12(12-3)(12-4)(12-5)}$.',
    why: 'A Hérón-képletben $s = \\dfrac{a + b + c}{2}$ a **félkerület**! A teljes kerület beírása teljesen hibás (túl nagy) eredményt ad.',
    right: 'Először mindig felezd meg a kerületet: $s = \\dfrac{3 + 4 + 5}{2} = 6$, és $T = \\sqrt{6 \\cdot 3 \\cdot 2 \\cdot 1} = 6$.',
  },

  {
    type: 'mistake',
    levels: EMELT,
    title: 'Trapéz átlós darabolásánál a területarány összekeverése az oldalaránnyal',
    wrong: 'Ha egy trapéz alapjai $a = 12$ és $c = 4$, akkor $T_{ABM} : T_{CDM} = 12 : 4 = 3 : 1$.',
    why: 'Az $ABM$ és $CDM$ háromszögek **hasonlók** ($\\lambda = a/c = 3$), tehát az alapjuk ÉS a magasságuk is 3-szorosára nő, így a területarány négyzetes!',
    right: 'Hasonló háromszögeknél négyzetes az arány: $T_{ABM} : T_{CDM} = a^2 : c^2 = 9 : 1$. (A lineáris $3 : 1$ arány a szomszédos, közös magasságú $T_{ABM} : T_{BCM}$ párra igaz!)',
  },

  // ── 4 teljes érettségi feladat pontozással ──────────────────
  { type: 'section', title: 'Érettségi feladatok pontozással' },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Fém alátét (körgyűrű)',
    points: 4,
    problem: `Egy körgyűrű alakú fém alátét külső sugara $R = 8\\text{ cm}$, belső sugara $r = 5\\text{ cm}$. Számítsd ki az alátét területét és a teljes határvonalának (külső és belső kerületének) összegét egy tizedesjegyre kerekítve!`,
    steps: [
      { text: 'A körgyűrű területe a két kör területének különbsége: $T = R^2\\pi - r^2\\pi = (8^2 - 5^2)\\pi = (64 - 25)\\pi = 39\\pi \\approx 122{,}5\\text{ cm}^2$.' },
      { text: 'A teljes kerület a külső és a belső kör kerületének összege: $K = 2R\\pi + 2r\\pi = 2\\pi(8 + 5) = 26\\pi \\approx 81{,}7\\text{ cm}$.' },
    ],
    answer: 'Az alátét területe $122{,}5\\text{ cm}^2$, teljes kerülete $81{,}7\\text{ cm}$.',
    scoring: [
      'A körgyűrű területképletének felírása és behelyettesítés: 1 pont',
      'Helyes terület ($39\\pi \\approx 122{,}5\\text{ cm}^2$): 1 pont',
      'Mindkét határoló kör kerületének összeadása: 1 pont',
      'Helyes kerület ($26\\pi \\approx 81{,}7\\text{ cm}$): 1 pont',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Virágágyás és kavicsos sétány',
    points: 12,
    problem: `Egy közpark virágágyása egy $16\\text{ m}$ hosszú, $10\\text{ m}$ széles téglalap, amelynek két rövidebb oldalához kifelé egy-egy félkör csatlakozik. A virágágyás körül mindenhol $2\\text{ m}$ széles kavicsos sétány fut.
a) Számítsd ki a virágágyás területét és kerületét két tizedesjegyre kerekítve!
b) Számítsd ki a kavicsos sétány területét két tizedesjegyre kerekítve!
c) $1\\text{ m}^2$ sétány kavicsozásához $45\\text{ kg}$ kavics szükséges. Legalább hány darab $25\\text{ kg}$-os zsák kavicsot kell megvásárolni?`,
    steps: [
      { text: 'a) A két félkör sugara $r = 10 / 2 = 5\\text{ m}$; együtt egy teljes $5\\text{ m}$ sugarú kört alkotnak.' },
      { text: 'A virágágyás területe: $T_{\\text{ágyás}} = 16 \\cdot 10 + 5^2\\pi = 160 + 25\\pi \\approx 238{,}54\\text{ m}^2$.' },
      { text: 'A virágágyás kerülete a két hosszabb téglalapoldal és a két félkörív (egy teljes kör kerülete) összege: $K_{\\text{ágyás}} = 2 \\cdot 16 + 2 \\cdot 5\\pi = 32 + 10\\pi \\approx 63{,}42\\text{ m}$.' },
      { text: 'b) A sétány külső határa egy $16\\text{ m} \\times 14\\text{ m}$-es téglalapból és két $R = 5 + 2 = 7\\text{ m}$ sugarú félkörből áll. Összterület: $T_{\\text{össz}} = 16 \\cdot 14 + 7^2\\pi = 224 + 49\\pi$.' },
      { text: 'A sétány területe kiegészítéssel: $T_{\\text{sétány}} = T_{\\text{össz}} - T_{\\text{ágyás}} = (224 - 160) + (49 - 25)\\pi = 64 + 24\\pi \\approx 139{,}40\\text{ m}^2$.' },
      { text: 'c) Szükséges kavicsmennyiség: $(64 + 24\\pi) \\cdot 45 \\approx 6272{,}92\\text{ kg}$. A zsákok száma: $6272{,}92 / 25 \\approx 250{,}92$, ezért felfelé kerekítve **251 zsák** kavics kell.' },
    ],
    answer: 'a) $T_{\\text{ágyás}} \\approx 238{,}54\\text{ m}^2$, $K_{\\text{ágyás}} \\approx 63{,}42\\text{ m}$; b) $T_{\\text{sétány}} \\approx 139{,}40\\text{ m}^2$; c) $251$ zsák kavics szükséges.',
    scoring: [
      'a) Félkörök sugarának megállapítása ($r = 5\\text{ m}$) és összevonása egy körré: 1 pont',
      'a) Virágágyás területe ($160 + 25\\pi \\approx 238{,}54\\text{ m}^2$): 2 pont',
      'a) Virágágyás kerülete (belső $10\\text{ m}$-es oldalak elhagyásával, $63{,}42\\text{ m}$): 2 pont',
      'b) Külső alakzat méretei ($16\\text{ m} \\times 14\\text{ m}$, $R = 7\\text{ m}$): 2 pont',
      'b) Sétány területe ($64 + 24\\pi \\approx 139{,}40\\text{ m}^2$): 2 pont',
      'c) Szükséges kavics tömege ($\\approx 6273\\text{ kg}$): 1 pont',
      'c) Zsákok számának kiszámítása és felfelé kerekítése ($251$ zsák): 2 pont',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Érintő húrtrapéz és átlós darabolás',
    points: 14,
    figure: <TangentialQuadAreaFigure maxWidth={440} />,
    problem: `Egy érintő húrtrapéz párhuzamos alapjai $a = 24\\text{ cm}$ és $c = 6\\text{ cm}$.
a) Számítsd ki a trapéz szárát, magasságát, beírt körének sugarát, területét és az alapon fekvő szögét (két tizedesjegyre kerekítve)!
b) A trapéz átlói négy háromszögre bontják a trapézt. Számítsd ki mind a négy háromszög pontos területét!`,
    steps: [
      { text: 'a) Mivel érintőnégyszög, a szemközti oldalak összege egyenlő: $a + c = 2b \\Rightarrow 24 + 6 = 2b \\Rightarrow b = 15\\text{ cm}$.' },
      { text: 'Húrtrapézban a magasságok által levágott szakasz $\\dfrac{a - c}{2} = \\dfrac{24 - 6}{2} = 9\\text{ cm}$. Pitagorasz-tétellel: $m = \\sqrt{15^2 - 9^2} = \\sqrt{144} = 12\\text{ cm}$.' },
      { text: 'A beírt kör átmérője a két párhuzamos alap távolsága, tehát $r = \\dfrac{m}{2} = 6\\text{ cm}$.' },
      { text: 'A trapéz területe: $T = \\dfrac{a + c}{2} \\cdot m = 15 \\cdot 12 = 180\\text{ cm}^2$ (ellenőrzés: $T = r(a + c) = 6 \\cdot 30 = 180\\text{ cm}^2$).' },
      { text: 'Az alapon fekvő hegyesszög: $\\sin \\alpha = \\dfrac{m}{b} = \\dfrac{12}{15} = 0{,}8 \\Rightarrow \\alpha \\approx 53{,}13^\\circ$.' },
      { text: 'b) Az átlók $M$ metszéspontjával az $ABM$ és $CDM$ háromszögek hasonlók, arányuk $\\lambda = \\dfrac{24}{6} = 4$, így területarányuk $\\lambda^2 = 16$.' },
      { text: 'Legyen $T_{CDM} = x$; ekkor $T_{ABM} = 16x$, és a két oldalsó háromszög $T_{ADM} = T_{BCM} = \\sqrt{16x \\cdot x} = 4x$.' },
      { text: 'A négy terület összege $16x + x + 4x + 4x = 25x = 180 \\Rightarrow x = 7{,}2\\text{ cm}^2$. Így $T_{CDM} = 7{,}2\\text{ cm}^2$, $T_{ABM} = 115{,}2\\text{ cm}^2$, $T_{ADM} = T_{BCM} = 28{,}8\\text{ cm}^2$.' },
    ],
    answer: 'a) $b = 15\\text{ cm}$, $m = 12\\text{ cm}$, $r = 6\\text{ cm}$, $T = 180\\text{ cm}^2$, $\\alpha \\approx 53{,}13^\\circ$; b) $7{,}2\\text{ cm}^2$, $115{,}2\\text{ cm}^2$, $28{,}8\\text{ cm}^2$, $28{,}8\\text{ cm}^2$.',
    scoring: [
      'a) Érintőnégyszög-tétel alkalmazása ($b = 15\\text{ cm}$): 2 pont',
      'a) Magasság ($m = 12\\text{ cm}$) és beírt kör sugara ($r = 6\\text{ cm}$): 3 pont',
      'a) Terület ($180\\text{ cm}^2$) és szög ($\\alpha \\approx 53{,}13^\\circ$): 3 pont',
      'b) Hasonlósági arány ($4$) és négyzetes területarány ($16 : 1$) igazolása: 2 pont',
      'b) Oldalsó háromszögek egyenlőségének és arányának ($4x$) levezetése: 2 pont',
      'b) A négy pontos terület kiszámítása ($7{,}2$; $115{,}2$; $28{,}8$; $28{,}8\\text{ cm}^2$): 2 pont',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Hérón-képlet, oldalosztás és súlypont',
    points: 16,
    problem: `Egy $ABC$ háromszög oldalai $AB = 21\\text{ cm}$, $BC = 17\\text{ cm}$ és $CA = 10\\text{ cm}$.
a) Számítsd ki a háromszög területét, beírt körének sugarát és az $AB$ oldalhoz tartozó magasságát!
b) Az $AB$ oldalon felvesszük a $D$ pontot úgy, hogy $AD : DB = 1 : 2$, a $BC$ oldalon pedig az $E$ pontot úgy, hogy $BE : EC = 3 : 1$. Számítsd ki a $BDE$ háromszög és az $ADEC$ négyszög területét!
c) Jelölje $F$ az $AB$ oldal felezőpontját, $S$ pedig a háromszög súlypontját! Határozd meg az $AFC$ és az $SAB$ háromszög területét!`,
    steps: [
      { text: 'a) A félkerület: $s = \\dfrac{21 + 17 + 10}{2} = 24\\text{ cm}$.' },
      { text: 'Hérón-képlettel: $T = \\sqrt{24(24 - 21)(24 - 17)(24 - 10)} = \\sqrt{24 \\cdot 3 \\cdot 7 \\cdot 14} = \\sqrt{7056} = 84\\text{ cm}^2$.' },
      { text: 'A beírt kör sugara: $r = \\dfrac{T}{s} = \\dfrac{84}{24} = 3{,}5\\text{ cm}$.' },
      { text: 'Az $AB$ oldalhoz tartozó magasság: $m_c = \\dfrac{2T}{AB} = \\dfrac{168}{21} = 8\\text{ cm}$.' },
      { text: 'b) A $BDE$ és $BAC$ háromszögeknek közös a $B$-nél lévő $\\beta$ szöge, ezért a területeik aránya a szöget közrefogó oldalak szorzatának aránya.' },
      { text: 'Mivel $\\dfrac{BD}{BA} = \\dfrac{2}{3}$ és $\\dfrac{BE}{BC} = \\dfrac{3}{4}$, ezért $T_{BDE} = \\dfrac{2}{3} \\cdot \\dfrac{3}{4} \\cdot T_{ABC} = \\dfrac{1}{2} \\cdot 84 = 42\\text{ cm}^2$.' },
      { text: 'Az $ADEC$ négyszög területe: $T_{ADEC} = T_{ABC} - T_{BDE} = 84 - 42 = 42\\text{ cm}^2$.' },
      { text: 'c) A $CF$ súlyvonal felezi a területet: $T_{AFC} = \\dfrac{84}{2} = 42\\text{ cm}^2$. A súlypont a háromszöget három egyenlő területű részre bontja: $T_{SAB} = \\dfrac{84}{3} = 28\\text{ cm}^2$.' },
    ],
    answer: 'a) $T = 84\\text{ cm}^2$, $r = 3{,}5\\text{ cm}$, $m_c = 8\\text{ cm}$; b) $T_{BDE} = 42\\text{ cm}^2$, $T_{ADEC} = 42\\text{ cm}^2$; c) $T_{AFC} = 42\\text{ cm}^2$, $T_{SAB} = 28\\text{ cm}^2$.',
    scoring: [
      'a) Félkerület ($s = 24\\text{ cm}$) és Hérón-képlet felírása, $T = 84\\text{ cm}^2$: 4 pont',
      'a) Beírt kör sugara ($r = 3{,}5\\text{ cm}$) és $m_c = 8\\text{ cm}$: 3 pont',
      'b) Közös szögű háromszögek területarányának (vagy két lépéses közös magasságú aránynak) felírása: 3 pont',
      'b) $T_{BDE} = 42\\text{ cm}^2$ és $T_{ADEC} = 42\\text{ cm}^2$: 2 pont',
      'c) Súlyvonal területfelező tulajdonsága ($T_{AFC} = 42\\text{ cm}^2$): 2 pont',
      'c) Súlypont területharmadoló tulajdonsága ($T_{SAB} = 28\\text{ cm}^2$): 2 pont',
    ],
  },
];
