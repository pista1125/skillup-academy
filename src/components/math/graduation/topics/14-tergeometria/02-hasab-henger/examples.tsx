import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CuboidAndNetFigure,
  CylinderAndNetFigure,
  HollowPipeAndWaterFigure,
  InscribedPrismTopViewFigure,
  ObliquePrismCavalieriFigure,
  OptimalCanFigure,
  RegularPrismsFigure,
  ShortestPathNetFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.2 Hasáb és henger – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const hasabHengerExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Téglatest felszíne, térfogata és testátlója adott élarányból',
    difficulty: 1,
    basedOn: 'Egyenes hasáb fogalma, kocka és téglatest felszíne és térfogata',
    problem: `Egy téglatest egy csúcsból induló éleinek aránya $a : b : c = 2 : 3 : 6$, térfogata pedig $V = 288\\text{ cm}^3$. Számítsd ki a téglatest éleit, felszínét és testátlójának hosszát!`,
    figure: <CuboidAndNetFigure maxWidth={500} />,
    steps: [
      {
        text: `Vezessünk be $x > 0$ arányossági tényezőt: $a = 2x$, $b = 3x$, $c = 6x$. A térfogatból:
$$
V = a \\cdot b \\cdot c = 2x \\cdot 3x \\cdot 6x = 36x^3 = 288 \\implies x^3 = 8 \\implies x = 2\\text{ cm}.
$$
Így az élek hossza: $a = 4\\text{ cm}$, $b = 6\\text{ cm}$, $c = 12\\text{ cm}$.`,
      },
      {
        text: `A téglatest felszíne:
$$
A = 2(ab + bc + ac) = 2(4 \\cdot 6 + 6 \\cdot 12 + 4 \\cdot 12) = 2(24 + 72 + 48) = 2 \\cdot 144 = 288\\text{ cm}^2.
$$`,
      },
      {
        text: `A testátló hossza a térbeli Pitagorasz-tétellel:
$$
D = \\sqrt{a^2 + b^2 + c^2} = \\sqrt{4^2 + 6^2 + 12^2} = \\sqrt{16 + 36 + 144} = \\sqrt{196} = 14\\text{ cm}.
$$`,
      },
    ],
    answer: `Az élek $4\\text{ cm}$, $6\\text{ cm}$, $12\\text{ cm}$; a felszín $A = 288\\text{ cm}^2$; a testátló $D = 14\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Szabályos hatszög alapú egyenes hasáb felszíne és térfogata',
    difficulty: 1,
    basedOn: 'Általános egyenes hasáb felszíne és térfogata',
    problem: `Egy szabályos hatszög alapú egyenes hasáb alapéle $a = 6\\text{ cm}$, magassága $m = 10\\text{ cm}$. Számítsd ki a hasáb pontos és két tizedesjegyre kerekített felszínét és térfogatát!`,
    figure: <RegularPrismsFigure maxWidth={480} />,
    steps: [
      {
        text: `A szabályos hatszög $6$ darab $6\\text{ cm}$ oldalú szabályos háromszögre bontható, ezért az alapterület és az alapkerület:
$$
T_a = 6 \\cdot \\frac{a^2\\sqrt{3}}{4} = 6 \\cdot \\frac{36\\sqrt{3}}{4} = 54\\sqrt{3}\\text{ cm}^2 \\approx 93{,}53\\text{ cm}^2,
$$
$$
k_a = 6a = 6 \\cdot 6 = 36\\text{ cm}.
$$`,
      },
      {
        text: `A palást területe $T_p = k_a \\cdot m = 36 \\cdot 10 = 360\\text{ cm}^2$, így a teljes felszín:
$$
A = 2T_a + T_p = 108\\sqrt{3} + 360 \\approx 187{,}06 + 360 = 547{,}06\\text{ cm}^2.
$$`,
      },
      {
        text: `A térfogat:
$$
V = T_a \\cdot m = 54\\sqrt{3} \\cdot 10 = 540\\sqrt{3}\\text{ cm}^3 \\approx 935{,}31\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$A = 360 + 108\\sqrt{3} \\approx 547{,}06\\text{ cm}^2$, $V = 540\\sqrt{3} \\approx 935{,}31\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    title: 'Forgáshenger felszíne és térfogata tengelymetszetéből',
    difficulty: 1,
    basedOn: 'A forgáshenger fogalma, felszíne és térfogata',
    problem: `Egy egyenes körhenger tengelymetszete olyan téglalap, amelynek területe $120\\text{ cm}^2$, az alapkör átmérője pedig $12\\text{ cm}$. Számítsd ki a henger felszínét és térfogatát!`,
    figure: <CylinderAndNetFigure maxWidth={500} />,
    steps: [
      {
        text: `Az alapkör átmérője $d = 2r = 12\\text{ cm}$, tehát a sugár $r = 6\\text{ cm}$. A tengelymetszet egy $2r \\times m$ méretű téglalap, amelynek területe:
$$
T_{\\text{tm}} = 2r \\cdot m = 12m = 120 \\implies m = 10\\text{ cm}.
$$`,
      },
      {
        text: `A henger felszíne:
$$
A = 2r^2\\pi + 2r\\pi m = 2 \\cdot 36\\pi + 2 \\cdot 6 \\cdot 10\\pi = 72\\pi + 120\\pi = 192\\pi\\text{ cm}^2 \\approx 603{,}19\\text{ cm}^2.
$$`,
      },
      {
        text: `A henger térfogata:
$$
V = r^2\\pi m = 36\\pi \\cdot 10 = 360\\pi\\text{ cm}^3 \\approx 1130{,}97\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$A = 192\\pi \\approx 603{,}19\\text{ cm}^2$, $V = 360\\pi \\approx 1130{,}97\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    title: 'Legrövidebb út egy forgáshenger palástján',
    difficulty: 2,
    basedOn: 'Hasáb és henger testhálója, legrövidebb út a paláston',
    problem: `Egy $d = 10\\text{ cm}$ átmérőjű, $m = 24\\text{ cm}$ magas henger alakú oszlop aljáról indulva egy dekorációs szalagot pontosan **kétszer** tekerünk körbe egyenletesen a paláston a legfelső peremig. Legalább hány centiméter hosszú szalagra van szükség?`,
    figure: <ShortestPathNetFigure maxWidth={500} />,
    steps: [
      {
        text: `Az alapkör sugara $r = 5\\text{ cm}$, kerülete $k = 2r\\pi = 10\\pi\\text{ cm} \\approx 31{,}42\\text{ cm}$.`,
      },
      {
        text: `Mivel a szalag pontosan **kétszer** kerüli meg a palástot, kétszer egymás mellé terítjük ki a palásttéglalapot: a nagy téglalap vízszintes oldala $2 \\cdot 10\\pi = 20\\pi\\text{ cm}$, magassága $m = 24\\text{ cm}$.`,
      },
      {
        text: `A legrövidebb szalaghossz a kétszeres kiterített téglalap átlója:
$$
s = \\sqrt{(20\\pi)^2 + 24^2} = \\sqrt{400\\pi^2 + 576} \\approx \\sqrt{3947{,}84 + 576} = \\sqrt{4523{,}84} \\approx 67{,}26\\text{ cm}.
$$`,
      },
    ],
    answer: `Legalább $67{,}3\\text{ cm}$ hosszú szalagra van szükség.`,
  },

  {
    type: 'example',
    title: 'Acélhenger tömege és hengeres tartály űrtartalma',
    difficulty: 2,
    basedOn: 'Űrtartalom, mértékegység-átváltás és tömeg–sűrűség–térfogat',
    problem: `a) Egy tömör acélhenger átmérője $8\\text{ cm}$, hossza $50\\text{ cm}$. Az acél sűrűsége $\\rho = 7{,}85\\text{ g/cm}^3$. Hány kilogramm a henger tömege?
b) Egy $60\\text{ cm}$ átmérőjű hengeres hordóban $120\\text{ liter}$ víz van. Hány centiméter magasan áll a víz a hordóban?`,
    steps: [
      {
        text: `**a)** A henger sugara $r = 4\\text{ cm}$, magassága $m = 50\\text{ cm}$. Térfogata $\\text{cm}^3$-ben:
$$
V = r^2\\pi m = 4^2 \\cdot \\pi \\cdot 50 = 800\\pi \\approx 2513{,}27\\text{ cm}^3.
$$
A tömeg grammban, majd kilogrammban:
$$
m_{\\text{tömeg}} = \\rho \\cdot V = 7{,}85 \\cdot 2513{,}27 \\approx 19\\,729{,}2\\text{ g} \\approx 19{,}73\\text{ kg}.
$$`,
      },
      {
        text: `**b)** Váltsunk deciméterre: $d = 6\\text{ dm} \\implies r = 3\\text{ dm}$, és $V = 120\\text{ l} = 120\\text{ dm}^3$. A $V = r^2\\pi h$ képletből:
$$
h = \\frac{V}{r^2\\pi} = \\frac{120}{9\\pi} \\approx 4{,}244\\text{ dm} \\approx 42{,}4\\text{ cm}.
$$`,
      },
    ],
    answer: `a) Kb. $19{,}73\\text{ kg}$. b) Kb. $42{,}4\\text{ cm}$ magasan áll a víz.`,
  },

  {
    type: 'example',
    title: 'Üreges rézcső anyagtérfogata és tömege',
    difficulty: 2,
    basedOn: 'Nyitott tartályok, csövek és folyadékszint-emelkedés',
    problem: `Egy $2\\text{ m}$ hosszú rézcső külső átmérője $4\\text{ cm}$, falvastagsága $0{,}5\\text{ cm}$. A réz sűrűsége $\\rho = 8{,}9\\text{ g/cm}^3$. Számítsd ki a cső tömegét kilogrammban, két tizedesjegyre kerekítve!`,
    figure: <HollowPipeAndWaterFigure maxWidth={500} />,
    steps: [
      {
        text: `Minden méretet váltsunk centiméterre: a hossz $m = 200\\text{ cm}$, a külső sugár $R = 4 / 2 = 2\\text{ cm}$, a belső sugár pedig $r = R - d = 2 - 0{,}5 = 1{,}5\\text{ cm}$.`,
      },
      {
        text: `A cső fémfalának térfogata a külső és a belső henger térfogatának különbsége:
$$
V = (R^2 - r^2)\\pi m = (2^2 - 1{,}5^2)\\pi \\cdot 200 = (4 - 2{,}25)\\pi \\cdot 200 = 1{,}75 \\cdot 200\\pi = 350\\pi \\approx 1099{,}56\\text{ cm}^3.
$$`,
      },
      {
        text: `A cső tömege:
$$
m_{\\text{tömeg}} = \\rho \\cdot V = 8{,}9 \\cdot 1099{,}56 \\approx 9786{,}1\\text{ g} \\approx 9{,}79\\text{ kg}.
$$`,
      },
    ],
    answer: `A rézcső tömege körülbelül $9{,}79\\text{ kg}$.`,
  },

  {
    type: 'example',
    title: 'Folyadékszint-emelkedés kocka bemerítésekor',
    difficulty: 2,
    basedOn: 'Nyitott tartályok, csövek és folyadékszint-emelkedés',
    problem: `Egy $10\\text{ cm}$ belső sugarú, $25\\text{ cm}$ magas hengeres edényben $18\\text{ cm}$ magasan áll a víz. Beleejtünk egy $8\\text{ cm}$ élű tömör vaskockát, amely teljesen elmerül. Kifolyik-e a víz az edényből, és milyen magasra emelkedik a vízszint?`,
    steps: [
      {
        text: `A bemerített kocka térfogata $V_{\\text{kocka}} = 8^3 = 512\\text{ cm}^3$. A hengeres edény alapterülete $T_{\\text{edény}} = 10^2\\pi = 100\\pi \\approx 314{,}16\\text{ cm}^2$.`,
      },
      {
        text: `A vízszint emelkedése:
$$
\\Delta h = \\frac{V_{\\text{kocka}}}{T_{\\text{edény}}} = \\frac{512}{100\\pi} \\approx 1{,}63\\text{ cm}.
$$`,
      },
      {
        text: `Az új vízszint $h_1 = 18 + 1{,}63 = 19{,}63\\text{ cm} < 25\\text{ cm}$, tehát a víz **nem folyik ki** az edényből.`,
      },
    ],
    answer: `A víz nem folyik ki; a vízszint $1{,}63\\text{ cm}$-rel, $19{,}63\\text{ cm}$ magasságra emelkedik.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Ferde hasáb térfogata oldalél és hajlásszög alapján',
    difficulty: 2,
    basedOn: 'Ferde hasáb és a Cavalieri-elv',
    problem: `Egy ferde hasáb alaplapja $a = 8\\text{ cm}$ oldalú rombusz, amelynek egyik belső szöge $60^\\circ$. A hasáb oldaléle $b = 12\\text{ cm}$, és $45^\\circ$-os szöget zár be az alapsíkkal. Számítsd ki a ferde hasáb pontos térfogatát!`,
    figure: <ObliquePrismCavalieriFigure maxWidth={500} />,
    steps: [
      {
        text: `A rombusz alaplap területe:
$$
T_a = a^2 \\sin 60^\\circ = 8^2 \\cdot \\frac{\\sqrt{3}}{2} = 32\\sqrt{3}\\text{ cm}^2.
$$`,
      },
      {
        text: `A ferde hasáb merőleges magassága a $b = 12\\text{ cm}$ oldalél és az $\\alpha = 45^\\circ$ hajlásszög segítségével:
$$
m = b \\sin 45^\\circ = 12 \\cdot \\frac{\\sqrt{2}}{2} = 6\\sqrt{2}\\text{ cm}.
$$`,
      },
      {
        text: `A Cavalieri-elv alapján a térfogat $V = T_a \\cdot m$:
$$
V = 32\\sqrt{3} \\cdot 6\\sqrt{2} = 192\\sqrt{6}\\text{ cm}^3 \\approx 470{,}30\\text{ cm}^3.
$$`,
      },
    ],
    answer: `A ferde hasáb térfogata $V = 192\\sqrt{6}\\text{ cm}^3 \\approx 470{,}30\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Henger tengellyel párhuzamos síkmetszete',
    difficulty: 3,
    basedOn: 'Síkmetszetek hasábban és hengerben',
    problem: `Egy $m = 15\\text{ cm}$ magas forgáshengert a tengelyével párhuzamos síkkal metszünk el. A metszet olyan téglalap, amelynek területe $180\\text{ cm}^2$, és a metszősík a henger tengelyétől $8\\text{ cm}$ távolságra halad. Számítsd ki a henger alapkörének sugarát és térfogatát!`,
    steps: [
      {
        text: `A tengellyel párhuzamos metszet $h \\times m$ méretű téglalap, ahol $h$ az alapkörben kimetszett húr hossza. A területből:
$$
h \\cdot 15 = 180 \\implies h = 12\\text{ cm}.
$$`,
      },
      {
        text: `A felülnézeti alapkörben a húr fele $h/2 = 6\\text{ cm}$, a tengelytől való távolság $t = 8\\text{ cm}$. A középpont–húrfelezőpont–húrvégpont derékszögű háromszögben:
$$
r = \\sqrt{t^2 + \\left(\\frac{h}{2}\\right)^2} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ cm}.
$$`,
      },
      {
        text: `A henger térfogata:
$$
V = r^2\\pi m = 10^2\\pi \\cdot 15 = 1500\\pi\\text{ cm}^3 \\approx 4712{,}39\\text{ cm}^3.
$$`,
      },
    ],
    answer: `A henger sugara $r = 10\\text{ cm}$, térfogata $V = 1500\\pi \\approx 4712{,}39\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Hengerbe írt szabályos négyzet alapú hasáb és hulladékarány',
    difficulty: 3,
    basedOn: 'Összetett testek hasábbal és hengerrel',
    problem: `Egy $r$ sugarú, $m$ magasságú hengeres fatörzsből a lehető legnagyobb, vele azonos magasságú, négyzet alapú gerendát (hasábot) fűrészelik ki.
a) A fatörzs térfogatának hány százaléka vész el hulladékként?
b) Mennyi a gerenda és a fatörzs palástterületének aránya?`,
    figure: <InscribedPrismTopViewFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Felülnézetben a négyzet az $r$ sugarú körbe írt legnagyobb négyzet, amelynek átlója $2r$, így oldala $a = r\\sqrt{2}$, területe $T_{\\text{négyzet}} = a^2 = 2r^2$. Mivel a magasságok egyenlők, a térfogatarány megegyezik az alapterületek arányával:
$$
\\frac{V_{\\text{hasáb}}}{V_{\\text{henger}}} = \\frac{2r^2 m}{r^2\\pi m} = \\frac{2}{\\pi} \\approx 0{,}6366 = 63{,}66\\%.
$$
A hulladék aránya: $100\\% - 63{,}66\\% = 36{,}34\\%$.`,
      },
      {
        text: `**b)** A palástterületek aránya az alapkerületek arányával egyenlő:
$$
\\frac{T_{p,\\text{hasáb}}}{T_{p,\\text{henger}}} = \\frac{4a \\cdot m}{2r\\pi \\cdot m} = \\frac{4r\\sqrt{2}}{2r\\pi} = \\frac{2\\sqrt{2}}{\\pi} \\approx 0{,}9003 \\quad (90{,}0\\%).
$$`,
      },
    ],
    answer: `a) Kb. $36{,}34\\%$ vész el hulladékként. b) A palástok aránya $\\frac{2\\sqrt{2}}{\\pi} \\approx 0{,}900$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Minimális felszínű 1 literes konzervdoboz méretei',
    difficulty: 3,
    basedOn: 'Szélsőérték-feladatok hasábbal és hengerrel',
    problem: `Egy $V = 1\\text{ literes}$ ($1000\\text{ cm}^3$-es) zárt, forgáshenger alakú konzervdobozt úgy szeretnénk megtervezni, hogy a felszíne (a lemezfelhasználás) a lehető legkisebb legyen. Határozd meg az optimális sugarat, magasságot és a minimális felszínt!`,
    figure: <OptimalCanFigure maxWidth={500} />,
    steps: [
      {
        text: `A mellékfeltétel $V = r^2\\pi m = 1000$ ($r > 0$), innen $m = \\dfrac{1000}{r^2\\pi}$. Behelyettesítve a felszínbe:
$$
A(r) = 2r^2\\pi + 2r\\pi \\cdot \\frac{1000}{r^2\\pi} = 2r^2\\pi + \\frac{2000}{r}, \\qquad r \\in (0; +\\infty).
$$`,
      },
      {
        text: `Deriváljuk $A(r)$-et $r$ szerint és tegyük egyenlővé nullával:
$$
A'(r) = 4r\\pi - \\frac{2000}{r^2} = 0 \\implies 4r^3\\pi = 2000 \\implies r^3 = \\frac{500}{\\pi} \\implies r = \\sqrt[3]{\\frac{500}{\\pi}} \\approx 5{,}42\\text{ cm}.
$$`,
      },
      {
        text: `A második derivált $A''(r) = 4\\pi + \\dfrac{4000}{r^3} > 0$ minden $r > 0$ esetén, így $r \\approx 5{,}42\\text{ cm}$-nél valóban **globális minimum** van. A hozzá tartozó magasság:
$$
m = \\frac{1000}{r^2\\pi} = \\frac{2r^3\\pi}{r^2\\pi} = 2r \\approx 10{,}84\\text{ cm}.
$$
A minimális felszín: $A_{\\min} = 2r^2\\pi + 2r\\pi(2r) = 6r^2\\pi \\approx 6 \\cdot 5{,}419^2 \\cdot \\pi \\approx 553{,}6\\text{ cm}^2$.`,
      },
    ],
    answer: `$r \\approx 5{,}42\\text{ cm}$, $m = 2r \\approx 10{,}84\\text{ cm}$, $A_{\\min} \\approx 553{,}6\\text{ cm}^2$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Átmérő és sugár összekeverése a hengernél',
    wrong: `Egy $12\\text{ cm}$ átmérőjű, $10\\text{ cm}$ magas henger térfogata $V = 12^2\\pi \\cdot 10 = 1440\\pi\\text{ cm}^3$.`,
    why: `A $12\\text{ cm}$ az átmérő ($d = 2r$), nem a sugár! Így $r^2$ helyett $(2r)^2 = 4r^2$-nel számoltál, ami **négyszeres** térfogatot ad!`,
    right: `Először mindig felezd meg az átmérőt: $r = 12 / 2 = 6\\text{ cm}$, így $V = 6^2\\pi \\cdot 10 = 360\\pi\\text{ cm}^3$.`,
  },
  {
    type: 'mistake',
    title: 'Nyitott tetejű tartálynál két alapkör számítása',
    wrong: `Egy nyitott tetejű, $r = 3\\text{ m}$ sugarú és $m = 4\\text{ m}$ magas hengeres medence belső felülete $A = 2 \\cdot 3^2\\pi + 2 \\cdot 3 \\cdot 4\\pi = 42\\pi\\text{ m}^2$.`,
    why: `A medence teteje **nyitott**, nincs fedőlapja — a $2r^2\\pi$ taggal a vízfelszínt is „befestetted”!`,
    right: `Nyitott henger esetén csak egy alapkör van: $A = r^2\\pi + 2r\\pi m = 9\\pi + 24\\pi = 33\\pi\\text{ m}^2$.`,
  },
  {
    type: 'mistake',
    title: 'Térfogat-mértékegységek 100-as váltása 1000 helyett',
    wrong: `Egy $2\\text{ m}^3$-es tartályba $200\\text{ liter}$ víz fér, mert $1\\text{ m} = 10\\text{ dm}$ és $10^2 = 100$.`,
    why: `A $100$-as váltószám a **területre** ($\\text{m}^2 \\to \\text{dm}^2$) érvényes! Térfogatnál három dimenzió van, tehát $10^3 = 1000$ a váltószám.`,
    right: `$1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ liter}$, tehát $2\\text{ m}^3 = 2000\\text{ liter}$.`,
  },
  {
    type: 'mistake',
    title: 'Kiterített hengerpalást alapjának r·π írása 2r·π helyett',
    wrong: `Az $r = 5\\text{ cm}$ sugarú henger palástját kiterítve a téglalap alapja $5\\pi\\text{ cm}$.`,
    why: `A kör kerülete $2r\\pi$ (vagy $d\\pi$), nem $r\\pi$! Az $r\\pi$ csak a félkör ívhossza.`,
    right: `A kiterített palásttéglalap alapja a teljes alapkör kerülete: $k = 2r\\pi = 10\\pi\\text{ cm}$.`,
  },
  {
    type: 'mistake',
    title: 'Ferde hasáb térfogatánál oldalél használata merőleges magasság helyett',
    wrong: `Egy $20\\text{ cm}^2$ alapterületű ferde hasáb oldaléle $10\\text{ cm}$, hajlásszöge $30^\\circ$, tehát $V = 20 \\cdot 10 = 200\\text{ cm}^3$.`,
    why: `Ferde hasábnál az oldalél **nem merőleges** az alapsíkra, ezért hosszabb a valódi $m$ magasságnál!`,
    right: `Először számold ki a merőleges magasságot: $m = 10 \\cdot \\sin 30^\\circ = 5\\text{ cm}$, majd $V = 20 \\cdot 5 = 100\\text{ cm}^3$.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Hengeres esővízgyűjtő tartály',
    points: 12,
    problem: `Egy kertészetben felül nyitott, egyenes körhenger alakú esővízgyűjtő tartályt használnak, amelynek belső átmérője $1{,}2\\text{ m}$, belső magassága $1{,}5\\text{ m}$.
a) Hány liter víz fér el a tartályban, ha a felső peremtől $10\\text{ cm}$-rel lejjebb töltik meg?
b) A tartály belső felületét (az alját és a palástját) vízszigetelő festékkel kenik le. Egy doboz festék $5\\text{ m}^2$-re elegendő. Hány doboz festéket kell vásárolni?
c) Ha a tartályba percenként $25\\text{ liter}$ víz folyik be, hány perc alatt éri el a víz az a) részben szereplő szintet?`,
    steps: [
      {
        text: `**a)** Váltsunk deciméterre: $d = 12\\text{ dm} \\implies r = 6\\text{ dm}$. A víz magassága $h = 15 - 1 = 14\\text{ dm}$.
$$
V = r^2\\pi h = 6^2 \\cdot \\pi \\cdot 14 = 504\\pi \\approx 1583{,}36\\text{ dm}^3 \\approx 1583\\text{ liter}.
$$`,
      },
      {
        text: `**b)** Méterben $r = 0{,}6\\text{ m}$, $m = 1{,}5\\text{ m}$. A nyitott henger belső felülete:
$$
A = r^2\\pi + 2r\\pi m = 0{,}36\\pi + 2 \\cdot 0{,}6 \\cdot 1{,}5\\pi = 0{,}36\\pi + 1{,}8\\pi = 2{,}16\\pi \\approx 6{,}79\\text{ m}^2.
$$
Mivel $6{,}79 / 5 \\approx 1{,}36$, ezért legalább **$2$ doboz** festéket kell vásárolni.`,
      },
      {
        text: `**c)** A feltöltési idő:
$$
t = \\frac{1583{,}36}{25} \\approx 63{,}3\\text{ perc}.
$$`,
      },
    ],
    answer: `a) Kb. $1583\\text{ liter}$. b) $A \\approx 6{,}79\\text{ m}^2$, tehát $2$ doboz festék kell. c) Kb. $63{,}3\\text{ perc}$.`,
    scoring: [
      'a) $r = 6\\text{ dm}$ és $h = 14\\text{ dm}$: **2 pont**; $V = 504\\pi \\approx 1583\\text{ liter}$: **3 pont**.',
      'b) Nyitott henger képlete ($r^2\\pi + 2r\\pi m$) és $A \\approx 6{,}79\\text{ m}^2$: **3 pont**; $2$ doboz megállapítása: **1 pont**.',
      'c) $1583{,}36 / 25 \\approx 63{,}3\\text{ perc}$: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Trapéz keresztmetszetű betoncsatorna',
    points: 12,
    problem: `Egy $20\\text{ m}$ hosszú, egyenes hasáb alakú betongát keresztmetszete szimmetrikus trapéz, amelynek alsó alapja $4\\text{ m}$, felső alapja $2\\text{ m}$, magassága $2{,}4\\text{ m}$.
a) Számítsd ki a trapéz keresztmetszet területét és a gát térfogatát!
b) A beton sűrűsége $2400\\text{ kg/m}^3$. Hány tonna betonra van szükség a gát megépítéséhez?
c) Mekkora a gát külső (felső lap + két ferde oldallap) burkolandó felülete?`,
    steps: [
      {
        text: `**a)** A trapéz keresztmetszet területe:
$$
T_a = \\frac{4 + 2}{2} \\cdot 2{,}4 = 3 \\cdot 2{,}4 = 7{,}2\\text{ m}^2.
$$
A gát térfogata ($m = 20\\text{ m}$):
$$
V = T_a \\cdot m = 7{,}2 \\cdot 20 = 144\\text{ m}^3.
$$`,
      },
      {
        text: `**b)** A beton tömege:
$$
m_{\\text{tömeg}} = 2400 \\cdot 144 = 345\\,600\\text{ kg} = 345{,}6\\text{ tonna}.
$$`,
      },
      {
        text: `**c)** A szimmetrikus trapéz szárának hossza Pitagorasz-tétellel (a két oldalán levágott szakasz $\\frac{4-2}{2} = 1\\text{ m}$):
$$
b = \\sqrt{1^2 + 2{,}4^2} = \\sqrt{1 + 5{,}76} = \\sqrt{6{,}76} = 2{,}6\\text{ m}.
$$
A felső lap ($2\\text{ m}$) és a két ferde oldallap ($2 \\cdot 2{,}6\\text{ m}$) összfelülete:
$$
A_{\\text{külső}} = (2 + 2 \\cdot 2{,}6) \\cdot 20 = 7{,}2 \\cdot 20 = 144\\text{ m}^2.
$$`,
      },
    ],
    answer: `a) $T_a = 7{,}2\\text{ m}^2$, $V = 144\\text{ m}^3$. b) $345{,}6\\text{ tonna}$. c) $144\\text{ m}^2$.`,
    scoring: [
      'a) $T_a = 7{,}2\\text{ m}^2$: **2 pont**; $V = 144\\text{ m}^3$: **2 pont**.',
      'b) $m_{\\text{tömeg}} = 345\\,600\\text{ kg} = 345{,}6\\text{ t}$: **3 pont**.',
      'c) A trapéz szárának kiszámítása ($b = 2{,}6\\text{ m}$): **3 pont**; külső felület $144\\text{ m}^2$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Félhenger tetejű raktárcsarnok',
    points: 14,
    problem: `Egy raktárcsarnok alsó része $10\\text{ m}$ széles, $24\\text{ m}$ hosszú és $5\\text{ m}$ magas téglatest, amelynek tetejére a $10\\text{ m}$-es szélesség fölé teljes hosszában egy $r = 5\\text{ m}$ sugarú **félhenger** alakú boltív épül.
a) Számítsd ki a csarnok teljes belső térfogatát köbméterben (egészre kerekítve)!
b) Mekkora a csarnok külső, levegővel érintkező felülete (a talajon fekvő alaplap nélkül), négyzetméterre kerekítve?
c) A félhenger boltívben a csarnok hossztengelyével párhuzamosan, a boltív alapsíkja fölött $3\\text{ m}$ magasságban vízszintes acélhuzalokat feszítenek ki faltól falig. Mekkora egy ilyen huzal hossza?`,
    steps: [
      {
        text: `**a)** A téglatest térfogata $V_1 = 10 \\cdot 24 \\cdot 5 = 1200\\text{ m}^3$. A félhenger ($r = 5\\text{ m}$, $h = 24\\text{ m}$) térfogata:
$$
V_2 = \\frac{1}{2} r^2\\pi h = \\frac{1}{2} \\cdot 25\\pi \\cdot 24 = 300\\pi \\approx 942{,}48\\text{ m}^3.
$$
Teljes térfogat: $V = 1200 + 300\\pi \\approx 2142\\text{ m}^3$.`,
      },
      {
        text: `**b)** A téglatest négy függőleges fala: $A_{\\text{fal}} = 2(10 + 24) \\cdot 5 = 340\\text{ m}^2$. A két végen lévő két félkör egyetlen teljes kört alkot: $A_{\\text{végek}} = r^2\\pi = 25\\pi \\approx 78{,}54\\text{ m}^2$. A félhenger palástja: $A_{\\text{tető}} = \\frac{1}{2} \\cdot 2r\\pi h = 5 \\cdot 24\\pi = 120\\pi \\approx 376{,}99\\text{ m}^2$.
$$
A_{\\text{külső}} = 340 + 145\\pi \\approx 340 + 455{,}53 \\approx 796\\text{ m}^2.
$$`,
      },
      {
        text: `**c)** A boltív keresztmetszete $r = 5\\text{ m}$ sugarú félkör. A félkör középpontjától $t = 3\\text{ m}$ magasságban húzott vízszintes húr hossza Pitagorasz-tétellel:
$$
L = 2\\sqrt{r^2 - t^2} = 2\\sqrt{5^2 - 3^2} = 2 \\cdot 4 = 8\\text{ m}.
$$`,
      },
    ],
    answer: `a) Kb. $2142\\text{ m}^3$. b) Kb. $796\\text{ m}^2$. c) $8\\text{ m}$.`,
    scoring: [
      'a) $V_1 = 1200\\text{ m}^3$ és $V_2 = 300\\pi$: **3 pont**; $V \\approx 2142\\text{ m}^3$: **1 pont**.',
      'b) Függőleges falak ($340\\text{ m}^2$): **2 pont**; két félkör ($25\\pi$) és félpalást ($120\\pi$): **3 pont**; összeg $796\\text{ m}^2$: **1 pont**.',
      'c) Felülnézeti/keresztmetszeti derékszögű háromszög ($r=5, t=3$): **2 pont**; $L = 8\\text{ m}$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Maximális térfogatú nyitott doboz lemezből',
    points: 14,
    problem: `Egy $24\\text{ cm} \\times 24\\text{ cm}$-es négyzet alakú kartonlap négy sarkából egybevágó, $x\\text{ cm}$ oldalú négyzeteket vágunk ki, majd a maradék füleket felhajtva egy felül nyitott téglatest alakú dobozt készítünk.
a) Add meg $x$ értelmezési tartományát, és írd fel a doboz $V(x)$ térfogatát $x$ függvényeként!
b) Határozd meg, mekkora $x$ esetén lesz a doboz térfogata maximális, és igazold is a maximum meglétét!
c) Számítsd ki a maximális térfogatot, valamint azt, hogy ekkor a doboz belső felszíne hány százaléka az eredeti kartonlap területének!`,
    steps: [
      {
        text: `**a)** Mivel két $x$ oldalt vágunk ki a $24\\text{ cm}$-es oldalból, $0 < x < 12$. A doboz alapja $(24 - 2x) \\times (24 - 2x)$-es négyzet, magassága $x$:
$$
V(x) = x(24 - 2x)^2 = 4x^3 - 96x^2 + 576x, \\qquad x \\in (0; 12).
$$`,
      },
      {
        text: `**b)** Deriváljuk $V(x)$-et:
$$
V'(x) = 12x^2 - 192x + 576 = 12(x^2 - 16x + 48) = 12(x - 4)(x - 12).
$$
A $V'(x) = 0$ egyenlet egyetlen megoldása a $(0; 12)$ intervallumon $x = 4\\text{ cm}$.
A második derivált: $V''(x) = 24x - 192$, amelyre $V''(4) = 96 - 192 = -96 < 0$ (illetve $V'$ pozitívból negatívba vált $x = 4$-nél), tehát $x = 4\\text{ cm}$-nél **globális maximum** van.`,
      },
      {
        text: `**c)** A maximális térfogat:
$$
V(4) = 4 \\cdot (24 - 8)^2 = 4 \\cdot 256 = 1024\\text{ cm}^3.
$$
Az eredeti karton területe $24^2 = 576\\text{ cm}^2$, a kivágott 4 sarok területe $4 \\cdot 4^2 = 64\\text{ cm}^2$, így a doboz belső felszíne $576 - 64 = 512\\text{ cm}^2$. Aránya: $\\frac{512}{576} = \\frac{8}{9} \\approx 88{,}89\\%$.`,
      },
    ],
    answer: `a) $x \\in (0; 12)$, $V(x) = x(24-2x)^2$. b) $x = 4\\text{ cm}$. c) $V_{\\max} = 1024\\text{ cm}^3$; a belső felszín $88{,}89\\%$-a az eredeti lapnak.`,
    scoring: [
      'a) $0 < x < 12$ értelmezési tartomány: **1 pont**; $V(x) = x(24-2x)^2 = 4x^3 - 96x^2 + 576x$: **2 pont**.',
      `b) $V'(x)$ helyes kiszámítása: **2 pont**; $x = 4$ meghatározása: **2 pont**; maximum igazolása ($V''(4) < 0$ vagy előjelváltás): **3 pont**.`,
      'c) $V_{\\max} = 1024\\text{ cm}^3$: **2 pont**; belső felszín $512\\text{ cm}^2$ és $88{,}89\\%$: **2 pont**.',
    ],
  },
];
