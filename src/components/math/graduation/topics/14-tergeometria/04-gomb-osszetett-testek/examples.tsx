import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompositeCapsuleFigure,
  ConeCircumInSphereFigure,
  CylinderInSphereFigure,
  HollowedSolidFigure,
  RotatedRightTriangleFigure,
  SphereCrossSectionFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.4 Gömb, összetett és hasonló testek – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const gombOsszetettTestekExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Gömb síkmetszetének sugara és területe',
    difficulty: 1,
    basedOn: 'A gömb és gömbfelület fogalma, síkmetszet',
    problem: `Egy $13\\text{ cm}$ sugarú gömböt a középpontjától $5\\text{ cm}$ távolságra elmetsszük egy síkkal. Számítsd ki a keletkező metszetkör sugarát, kerületét és területét!`,
    figure: <SphereCrossSectionFigure maxWidth={460} />,
    steps: [
      {
        text: `A gömb sugara $R = 13\\text{ cm}$, a metszősík távolsága a középponttól $d = 5\\text{ cm}$. Az $r^2 + d^2 = R^2$ Pitagorasz-összefüggésből:
$$
r = \\sqrt{R^2 - d^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}.
$$`,
      },
      {
        text: `A metszetkör kerülete és területe:
$$
K = 2r\\pi = 2 \\cdot 12\\pi = 24\\pi \\approx 75{,}4\\text{ cm},
$$
$$
T = r^2\\pi = 12^2\\pi = 144\\pi \\approx 452{,}4\\text{ cm}^2.
$$`,
      },
    ],
    answer: `A metszetkör sugara $r = 12\\text{ cm}$, kerülete $24\\pi \\approx 75{,}4\\text{ cm}$, területe $144\\pi \\approx 452{,}4\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Gömb sugarának visszaszámolása térfogatból és félgömb felszíne',
    difficulty: 1,
    basedOn: 'A gömb és a félgömb felszíne és térfogata',
    problem: `Egy tömör gömb térfogata $V = 288\\pi\\text{ cm}^3$.
a) Számítsd ki a gömb sugarát és felszínét!
b) A gömböt kettévágjuk egy főkör mentén. Mekkora egyetlen tömör félgömb teljes felszíne?`,
    steps: [
      {
        text: `**a)** A gömb térfogatképletéből kifejezzük $R^3$-t:
$$
\\frac{4}{3}R^3\\pi = 288\\pi \\quad \\Big/ :\\pi \\implies \\frac{4}{3}R^3 = 288 \\implies R^3 = 288 \\cdot \\frac{3}{4} = 216 \\implies R = \\sqrt[3]{216} = 6\\text{ cm}.
$$
A gömb felszíne:
$$
A_{\\text{gömb}} = 4R^2\\pi = 4 \\cdot 6^2\\pi = 144\\pi \\approx 452{,}4\\text{ cm}^2.
$$`,
      },
      {
        text: `**b)** Egy tömör félgömb felszíne a domború felület ($2R^2\\pi$) és a vágással megjelenő sík főkörlap ($R^2\\pi$) összege:
$$
A_{\\text{félgömb}} = 3R^2\\pi = 3 \\cdot 36\\pi = 108\\pi \\approx 339{,}3\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $R = 6\\text{ cm}$, $A_{\\text{gömb}} = 144\\pi \\approx 452{,}4\\text{ cm}^2$. b) $A_{\\text{félgömb}} = 108\\pi \\approx 339{,}3\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Összetett test: henger és kúp (gabonasiló) térfogata és felszíne',
    difficulty: 2,
    basedOn: 'Összetett testek térfogata és felszíne',
    problem: `Egy gabonasiló egy $r = 3\\text{ m}$ alapkörsugarú, $m_1 = 8\\text{ m}$ magasságú hengerből és a tetejére illesztett, azonos sugarú, $m_2 = 4\\text{ m}$ magasságú egyenes körkúpból áll. Számítsd ki a siló térfogatát és teljes külső felszínét (az alsó alaplapot is beleértve)!`,
    figure: <CompositeCapsuleFigure maxWidth={480} />,
    steps: [
      {
        text: `A teljes térfogat a henger és a kúp térfogatának összege:
$$
V = V_{\\text{henger}} + V_{\\text{kúp}} = r^2\\pi m_1 + \\frac{1}{3}r^2\\pi m_2 = 9\\pi \\cdot 8 + \\frac{1}{3} \\cdot 9\\pi \\cdot 4 = 72\\pi + 12\\pi = 84\\pi \\approx 263{,}9\\text{ m}^3.
$$`,
      },
      {
        text: `A kúp palástjához kiszámítjuk az alkotót:
$$
a = \\sqrt{r^2 + m_2^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ m}.
$$`,
      },
      {
        text: `A külső felszín az alsó alapkörből, a henger palástjából és a kúp palástjából áll (a közös belső körlapot NEM számoljuk bele!):
$$
A = r^2\\pi + 2r\\pi m_1 + r\\pi a = 9\\pi + 2\\cdot 3\\pi \\cdot 8 + 3\\pi \\cdot 5 = 9\\pi + 48\\pi + 15\\pi = 72\\pi \\approx 226{,}2\\text{ m}^2.
$$`,
      },
    ],
    answer: `$V = 84\\pi \\approx 263{,}9\\text{ m}^3$, $A = 72\\pi \\approx 226{,}2\\text{ m}^2$.`,
  },

  {
    type: 'example',
    title: 'Kivájt test: hengerből kivájt kúp térfogata és felszíne',
    difficulty: 2,
    basedOn: 'Kivájt testek térfogata és felszíne',
    problem: `Egy $r = 5\\text{ cm}$ sugarú, $m = 12\\text{ cm}$ magasságú tömör fahengerből a felső alapkör mentén kivájunk egy azonos sugarú és azonos magasságú egyenes körkúpot. Számítsd ki a megmaradó test térfogatát és teljes felszínét!`,
    figure: <HollowedSolidFigure maxWidth={480} />,
    steps: [
      {
        text: `A megmaradó test térfogata a henger és a kivájt kúp térfogatának különbsége:
$$
V = r^2\\pi m - \\frac{1}{3}r^2\\pi m = \\frac{2}{3}r^2\\pi m = \\frac{2}{3} \\cdot 25\\pi \\cdot 12 = 200\\pi \\approx 628{,}3\\text{ cm}^3.
$$`,
      },
      {
        text: `A kivájt kúp alkotója:
$$
a = \\sqrt{r^2 + m^2} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ cm}.
$$`,
      },
      {
        text: `A felszínnél a felső körlap eltűnt, de a kivájással megjelent a **belső kúppalást**, amelyet **hozzá kell adni** az alsó körlaphoz és a henger palástjához:
$$
A = r^2\\pi + 2r\\pi m + r\\pi a = 25\\pi + 120\\pi + 65\\pi = 210\\pi \\approx 659{,}7\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$V = 200\\pi \\approx 628{,}3\\text{ cm}^3$, $A = 210\\pi \\approx 659{,}7\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Hasonló testek: szobor makettje, festékigény és tömeg',
    difficulty: 2,
    basedOn: 'Hasonló testek él-, felszín- és térfogataránya',
    problem: `Egy szobrász elkészítette egy tervezett bronzszobor $1 : 5$ arányú kicsinyített makettjét ugyanabból az anyagból. A makett külső felszíne $0{,}48\\text{ m}^2$, tömege $12\\text{ kg}$. Mekkora lesz a valódi szobor felszíne és tömege?`,
    steps: [
      {
        text: `A valódi szobor és a makett hasonló testek, a nagyítási (hasonlósági) arány $\\lambda = 5$.`,
      },
      {
        text: `A felszínek aránya $\\lambda^2 = 5^2 = 25$, így a valódi szobor felszíne:
$$
A_{\\text{valódi}} = 25 \\cdot 0{,}48 = 12\\text{ m}^2.
$$`,
      },
      {
        text: `Azonos anyag esetén a tömeg arányos a térfogattal, így a tömegek aránya $\\lambda^3 = 5^3 = 125$:
$$
m_{\\text{valódi}} = 125 \\cdot 12 = 1500\\text{ kg} = 1{,}5\\text{ tonna}.
$$`,
      },
    ],
    answer: `A valódi szobor felszíne $12\\text{ m}^2$, tömege $1500\\text{ kg}$ ($1{,}5\\text{ tonna}$).`,
  },

  {
    type: 'example',
    title: 'Beolvasztás: kis fémgolyókból öntött nagy gömb',
    difficulty: 2,
    basedOn: 'Hasonló testek él-, felszín- és térfogataránya',
    problem: `Beolvasztunk $64$ darab, egyenként $1{,}5\\text{ cm}$ sugarú tömör acélgolyót, és az anyagból egyetlen nagy gömböt öntünk (veszteség nélkül). Mekkora lesz a nagy gömb sugara, és hány százalékkal csökken az összes felület a beolvasztás során?`,
    steps: [
      {
        text: `A térfogat megmarad: $V_{\\text{nagy}} = 64 \\cdot V_{\\text{kis}}$. Mivel a gömbök hasonlók, a térfogatarány $\\lambda^3 = 64 \\implies \\lambda = \\sqrt[3]{64} = 4$. Tehát a nagy gömb sugara:
$$
R = 4 \\cdot 1{,}5 = 6\\text{ cm}.
$$`,
      },
      {
        text: `A $64$ kis golyó együttes felszíne: $A_{\\text{össz, kis}} = 64 \\cdot 4r^2\\pi$.
A nagy gömb felszíne: $A_{\\text{nagy}} = 4R^2\\pi = 4(4r)^2\\pi = 16 \\cdot 4r^2\\pi$.`,
      },
      {
        text: `A kettő aránya:
$$
\\frac{A_{\\text{nagy}}}{A_{\\text{össz, kis}}} = \\frac{16}{64} = \\frac{1}{4} = 25\\%,
$$
vagyis az összes felület $100\\% - 25\\% = 75\\%$-kal csökkent.`,
      },
    ],
    answer: `A nagy gömb sugara $R = 6\\text{ cm}$, az összfelület $75\\%$-kal csökken.`,
  },

  {
    type: 'example',
    title: 'Teniszlabdák hengeres dobozban',
    difficulty: 2,
    basedOn: 'Gömb illeszkedése kockához és hengerhez',
    problem: `Egy henger alakú dobozba pontosan $4$ darab, egyenként $d = 6{,}6\\text{ cm}$ átmérőjű teniszlabda fér el egymás fölé szorosan. Számítsd ki a doboz térfogatát és a labdák által üresen hagyott légtér térfogatát!`,
    steps: [
      {
        text: `Egy labda sugara $R = \\frac{6{,}6}{2} = 3{,}3\\text{ cm}$. A henger alapkörének sugara $r = R = 3{,}3\\text{ cm}$, magassága pedig a $4$ labda átmérőjének összege: $m = 4 \\cdot 6{,}6 = 26{,}4\\text{ cm}$.`,
      },
      {
        text: `A hengeres doboz térfogata:
$$
V_{\\text{doboz}} = r^2\\pi m = 3{,}3^2 \\cdot \\pi \\cdot 26{,}4 = 287{,}496\\pi \\approx 903{,}2\\text{ cm}^3.
$$`,
      },
      {
        text: `Mivel minden labda a saját henger-szakaszának pontosan $\\frac{2}{3}$-át foglalja el, az üres térfogat a doboz térfogatának pontosan az $\\frac{1}{3}$-a:
$$
V_{\\text{üres}} = \\frac{1}{3}V_{\\text{doboz}} = 95{,}832\\pi \\approx 301{,}1\\text{ cm}^3.
$$`,
      },
    ],
    answer: `A doboz térfogata kb. $903{,}2\\text{ cm}^3$, az üres légtér térfogata kb. $301{,}1\\text{ cm}^3$.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Egyenes körkúp köré írt és beírt gömbjének sugara',
    difficulty: 2,
    basedOn: 'Testek köré írt gömbje',
    problem: `Egy egyenes körkúp alapkörének sugara $r = 9\\text{ cm}$, magassága $m = 12\\text{ cm}$. Számítsd ki a kúp köré írt gömb ($R$) és a kúpba írt gömb ($\\rho$) sugarát!`,
    figure: <ConeCircumInSphereFigure maxWidth={480} />,
    steps: [
      {
        text: `Először kiszámítjuk a kúp alkotóját:
$$
a = \\sqrt{r^2 + m^2} = \\sqrt{9^2 + 12^2} = \\sqrt{225} = 15\\text{ cm}.
$$`,
      },
      {
        text: `**Köré írt gömb ($R$):** a tengelymetszetből $r^2 + (m - R)^2 = R^2$, ahonnan:
$$
R = \\frac{a^2}{2m} = \\frac{15^2}{2 \\cdot 12} = \\frac{225}{24} = 9{,}375\\text{ cm}.
$$`,
      },
      {
        text: `**Beírt gömb ($\\rho$):** a $\\rho = \\frac{3V}{A} = \\frac{r \\cdot m}{r + a}$ képletből:
$$
\\rho = \\frac{9 \\cdot 12}{9 + 15} = \\frac{108}{24} = 4{,}5\\text{ cm}.
$$`,
      },
    ],
    answer: `A köré írt gömb sugara $R = 9{,}375\\text{ cm}$, a beírt gömb sugara $\\rho = 4{,}5\\text{ cm}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Szabályos négyoldalú gúlába írt gömb sugara',
    difficulty: 2,
    basedOn: 'Testek beírt gömbje',
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 10\\text{ cm}$, magassága $m = 12\\text{ cm}$. Határozd meg a gúlába írt gömb sugarát és felszínét!`,
    steps: [
      {
        text: `Az alap egy $a = 10\\text{ cm}$ oldalú négyzet, így az alapba írt kör sugara $r_b = \\frac{a}{2} = 5\\text{ cm}$, az alapterület $T_a = 100\\text{ cm}^2$. Az oldallap magassága:
$$
m_o = \\sqrt{r_b^2 + m^2} = \\sqrt{5^2 + 12^2} = 13\\text{ cm}.
$$`,
      },
      {
        text: `A gúla térfogata és felszíne:
$$
V = \\frac{1}{3}T_a m = \\frac{1}{3} \\cdot 100 \\cdot 12 = 400\\text{ cm}^3,
$$
$$
A = T_a + 4 \\cdot \\frac{a \\cdot m_o}{2} = 100 + 2 \\cdot 10 \\cdot 13 = 360\\text{ cm}^2.
$$`,
      },
      {
        text: `A $V = \\frac{1}{3}A \\cdot \\rho$ tételből:
$$
\\rho = \\frac{3V}{A} = \\frac{1200}{360} = \\frac{10}{3} \\approx 3{,}33\\text{ cm}.
$$
*(Ellenőrzés a tengelymetszetből: $\\rho = \\frac{r_b \\cdot m}{r_b + m_o} = \\frac{5 \\cdot 12}{5 + 13} = \\frac{60}{18} = \\frac{10}{3}\\text{ cm}$.)*
A beírt gömb felszíne:
$$
A_{\\text{gömb}} = 4\\rho^2\\pi = 4 \\cdot \\frac{100}{9}\\pi = \\frac{400\\pi}{9} \\approx 139{,}6\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$\\rho = \\frac{10}{3} \\approx 3{,}33\\text{ cm}$, a beírt gömb felszíne $\\frac{400\\pi}{9} \\approx 139{,}6\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Derékszögű háromszög megforgatása az átfogója körül',
    difficulty: 3,
    basedOn: 'Forgástestek: sokszögek megforgatása tengely körül',
    problem: `Egy derékszögű háromszög befogói $a = 15\\text{ cm}$ és $b = 20\\text{ cm}$. A háromszöget megforgatjuk az átfogója körül. Számítsd ki a keletkező forgástest térfogatát és felszínét!`,
    figure: <RotatedRightTriangleFigure maxWidth={480} />,
    steps: [
      {
        text: `Az átfogó hossza a Pitagorasz-tételből:
$$
c = \\sqrt{15^2 + 20^2} = \\sqrt{225 + 400} = \\sqrt{625} = 25\\text{ cm}.
$$`,
      },
      {
        text: `A megforgatással két közös alapkörű egyenes körkúp keletkezik, közös sugaruk az átfogóhoz tartozó magasság:
$$
r = m_c = \\frac{a \\cdot b}{c} = \\frac{15 \\cdot 20}{25} = 12\\text{ cm}.
$$`,
      },
      {
        text: `A két kúp magasságának összege $p + q = c = 25\\text{ cm}$, alkotóik pedig a befogók ($a = 15\\text{ cm}$ és $b = 20\\text{ cm}$). Ezért:
$$
V = \\frac{1}{3}r^2\\pi c = \\frac{1}{3} \\cdot 144\\pi \\cdot 25 = 1200\\pi \\approx 3769{,}9\\text{ cm}^3,
$$
$$
A = r\\pi(a + b) = 12\\pi \\cdot (15 + 20) = 420\\pi \\approx 1319{,}5\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$V = 1200\\pi \\approx 3769{,}9\\text{ cm}^3$, $A = 420\\pi \\approx 1319{,}5\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Gömbbe írt maximális térfogatú egyenes körhenger',
    difficulty: 3,
    basedOn: 'Gömbbe írt testek és szélsőérték-feladatok',
    problem: `Egy $R = 6\\text{ cm}$ sugarú gömbbe egyenes körhengert írunk. Mekkora a legnagyobb térfogatú ilyen henger magassága, alapkörének sugara és térfogata?`,
    figure: <CylinderInSphereFigure maxWidth={460} />,
    steps: [
      {
        text: `Jelölje $m$ a henger magasságát ($0 < m < 12$), $r$ pedig az alapkörének sugarát! A tengelymetszetből:
$$
r^2 + \\left(\\frac{m}{2}\\right)^2 = 6^2 \\implies r^2 = 36 - \\frac{m^2}{4}.
$$`,
      },
      {
        text: `A henger térfogata $m$ függvényeként:
$$
V(m) = r^2\\pi m = \\pi\\left(36m - \\frac{m^3}{4}\\right), \\qquad m \\in (0;\\; 12).
$$
Deriváljuk $m$ szerint, és keressük a zérushelyet:
$$
V'(m) = \\pi\\left(36 - \\frac{3}{4}m^2\\right) = 0 \\implies \\frac{3}{4}m^2 = 36 \\implies m^2 = 48 \\implies m = \\sqrt{48} = 4\\sqrt{3} \\approx 6{,}93\\text{ cm}.
$$`,
      },
      {
        text: `Maximum igazolása: $V''(m) = -\\frac{3\\pi}{2}m < 0$ minden $m > 0$ esetén, így $m = 4\\sqrt{3}\\text{ cm}$-nél szigorú maximum van.
Ekkor $r^2 = 36 - \\frac{48}{4} = 24 \\implies r = 2\\sqrt{6} \\approx 4{,}90\\text{ cm}$, és a maximális térfogat:
$$
V_{\\max} = 24\\pi \\cdot 4\\sqrt{3} = 96\\sqrt{3}\\pi \\approx 522{,}4\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$m = 4\\sqrt{3} \\approx 6{,}93\\text{ cm}$, $r = 2\\sqrt{6} \\approx 4{,}90\\text{ cm}$, $V_{\\max} = 96\\sqrt{3}\\pi \\approx 522{,}4\\text{ cm}^3$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Összetett test felszínénél a közös lap kétszeri beszámítása',
    wrong: `Egy henger és a tetejére illesztett kúp felszíne $A = A_{\\text{henger}} + A_{\\text{kúp}} = (2r^2\\pi + 2r\\pi m) + (r^2\\pi + r\\pi a)$.`,
    why: `A két test összeillesztésénél a henger felső és a kúp alsó alapköre **egymásra fekszik**, így a test belsejébe kerül — egyik sem része a külső felszínnek!`,
    right: `Mindkettőt ki kell hagyni (azaz $2r^2\\pi$-t levonni): $A = r^2\\pi + 2r\\pi m + r\\pi a$.`,
  },
  {
    type: 'mistake',
    title: 'Kivájt test felszínénél a belső felület kivonása hozzáadás helyett',
    wrong: `Ha egy hengerből kivájunk egy kúpot, a felszín $A = A_{\\text{henger}} - A_{\\text{kúp}}$.`,
    why: `Kivájásnál a **térfogat** csökken, de a **felszín** nőhet is! A kivájással eltűnik a nyílás körlapja ($-r^2\\pi$), de megjelenik az új belső kúppalást ($+r\\pi a$), amit ecsettel be lehetne festeni.`,
    right: `$A = A_{\\text{külső}} - T_{\\text{nyílás}} + A_{\\text{belső fal}} = r^2\\pi + 2r\\pi m + r\\pi a$.`,
  },
  {
    type: 'mistake',
    title: 'Hasonló testeknél térfogatarányra λ² használata λ³ helyett',
    wrong: `Ha egy gömb sugarát $3$-szorosára növeljük, akkor a térfogata $3^2 = 9$-szeresére nő.`,
    why: `A $\\lambda^2$ a **felszínek** aránya! A térfogat három dimenzióban növekszik, ezért mindig a **köbére** ($\\lambda^3$) emeljük a hasonlósági arányt.`,
    right: `Felszín: $3^2 = 9$-szeres; térfogat: $3^3 = 27$-szeres!`,
  },
  {
    type: 'mistake',
    title: 'Tömör félgömb felszínénél a főkör lapjának elfelejtése',
    wrong: `Egy $R$ sugarú tömör félgömb felszíne a gömb felszínének fele, azaz $A = 2R^2\\pi$.`,
    why: `A $2R^2\\pi$ csak a domború félgömbfelület! Ha a félgömb **tömör** (zárt), akkor a vágás síkjában ott van a $R^2\\pi$ területű sík főkörlap is.`,
    right: `Tömör félgömb felszíne: $A = 2R^2\\pi + R^2\\pi = 3R^2\\pi$.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Gömbbe írt kúpnál a kúp magasságát R-nek hinni',
    wrong: `Ha egy egyenes körkúpot $R$ sugarú gömbbe írunk, akkor a kúp magassága $m = R$ és alapkörének sugara $r = R$.`,
    why: `Ez csak egyetlen speciális kúp (a félgömbbe írt kúp)! Általában a kúp magassága bármilyen $0 < m < 2R$ érték lehet, és a kúp alapköre a gömb egy **síkmetszete** ($r^2 + (m - R)^2 = R^2$).`,
    right: `Használd mindig az $r^2 + (m - R)^2 = R^2 \\iff r^2 = 2Rm - m^2$ összefüggést!`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Kapszula alakú gáztartály és makett',
    points: 12,
    problem: `Egy ipari gáztartály egy $r = 1{,}5\\text{ m}$ sugarú, $m = 5\\text{ m}$ hosszúságú hengerből és a két végére illesztett, szintén $r = 1{,}5\\text{ m}$ sugarú félgömbökből áll.
a) Számítsd ki a tartály térfogatát köbméterben, egy tizedesjegyre kerekítve!
b) A tartály teljes külső felületét korróziógátló festékkel kétszer lekenik. $1\\text{ liter}$ festék $8\\text{ m}^2$ felület egyszeri lefestésére elegendő. Hány egész liter festéket kell vásárolni?
c) Készítenek a tartályról egy $1 : 10$ arányú kicsinyített kiállítási modellt. Hány literes a modell térfogata?`,
    steps: [
      {
        text: `**a)** A két félgömb együtt egy $r = 1{,}5\\text{ m}$ sugarú teljes gömböt alkot:
$$
V = V_{\\text{henger}} + V_{\\text{gömb}} = r^2\\pi m + \\frac{4}{3}r^3\\pi = 1{,}5^2\\pi \\cdot 5 + \\frac{4}{3} \\cdot 1{,}5^3\\pi = 11{,}25\\pi + 4{,}5\\pi = 15{,}75\\pi \\approx 49{,}5\\text{ m}^3.
$$`,
      },
      {
        text: `**b)** A külső felszín a henger palástja és a teljes gömb felszínének összege (a két közös körlap belső):
$$
A = 2r\\pi m + 4r^2\\pi = 2 \\cdot 1{,}5\\pi \\cdot 5 + 4 \\cdot 2{,}25\\pi = 15\\pi + 9\\pi = 24\\pi \\approx 75{,}40\\text{ m}^2.
$$
Kétszeri festéshez szükséges felület: $2A = 48\\pi \\approx 150{,}80\\text{ m}^2$.
Szükséges festékmennyiség: $\\frac{150{,}80}{8} \\approx 18{,}85\\text{ liter}$, tehát **$19\\text{ liter}$** festéket kell vásárolni.`,
      },
      {
        text: `**c)** A hasonlósági arány $\\lambda = \\frac{1}{10}$, így a térfogatok aránya $\\lambda^3 = \\frac{1}{1000}$.
Mivel $1\\text{ m}^3 = 1000\\text{ liter}$, a modell térfogata:
$$
V_{\\text{modell}} = \\frac{49{,}48\\text{ m}^3}{1000} = 0{,}04948\\text{ m}^3 \\approx 49{,}5\\text{ liter}.
$$`,
      },
    ],
    answer: `a) $V \\approx 49{,}5\\text{ m}^3$. b) $19\\text{ liter}$ festék. c) Kb. $49{,}5\\text{ liter}$.`,
    scoring: [
      'a) A henger ($11{,}25\\pi$) és a két félgömb ($4{,}5\\pi$) térfogata, összeg $49{,}5\\text{ m}^3$: **4 pont**.',
      'b) Külső felszín ($24\\pi \\approx 75{,}4\\text{ m}^2$): **3 pont**; kétszeri festés és $19\\text{ liter}$ megadása: **2 pont**.',
      'c) A $\\lambda^3 = 10^{-3}$ arány felismerése és a $49{,}5\\text{ liter}$ kiszámítása: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Kivájt kocka és beolvasztott gömbök',
    points: 12,
    problem: `Egy $12\\text{ cm}$ élű tömör alumíniumkocka egyik lapjának közepéből kivájunk egy $r = 4\\text{ cm}$ sugarú félgömb alakú üreget.
a) Számítsd ki a megmaradó alumíniumtest térfogatát!
b) Számítsd ki a megmaradó test teljes felszínét!
c) A kivájt alumíniumanyagot beolvasztják, és $1\\text{ cm}$ sugarú kis golyókat öntenek belőle. Legfeljebb hány egész golyó készíthető?`,
    steps: [
      {
        text: `**a)** A kocka térfogata $V_{\\text{kocka}} = 12^3 = 1728\\text{ cm}^3$. A kivájt félgömb térfogata:
$$
V_{\\text{félgömb}} = \\frac{2}{3} \\cdot 4^3\\pi = \\frac{128\\pi}{3} \\approx 134{,}04\\text{ cm}^3.
$$
A megmaradó test térfogata:
$$
V = 1728 - 134{,}04 \\approx 1594{,}0\\text{ cm}^3.
$$`,
      },
      {
        text: `**b)** A kocka eredeti felszíne $6 \\cdot 12^2 = 864\\text{ cm}^2$. A kivájással eltűnik egy $r^2\\pi = 16\\pi$ területű körlap, de megjelenik a $2r^2\\pi = 32\\pi$ területű belső félgömbfelület! Tehát:
$$
A = 864 - 16\\pi + 32\\pi = 864 + 16\\pi \\approx 864 + 50{,}27 = 914{,}3\\text{ cm}^2.
$$`,
      },
      {
        text: `**c)** Egy $1\\text{ cm}$ sugarú kis golyó térfogata $V_{\\text{kis}} = \\frac{4}{3}\\cdot 1^3\\pi = \\frac{4\\pi}{3}$.
A darabszám:
$$
n = \\frac{V_{\\text{félgömb}}}{V_{\\text{kis}}} = \\frac{\\frac{128\\pi}{3}}{\\frac{4\\pi}{3}} = \\frac{128}{4} = 32.
$$
Tehát pontosan **$32$ darab** kis golyó készíthető.`,
      },
    ],
    answer: `a) $V \\approx 1594{,}0\\text{ cm}^3$. b) $A \\approx 914{,}3\\text{ cm}^2$. c) $32$ darab golyó.`,
    scoring: [
      'a) Kocka ($1728$) és félgömb ($134{,}04$) térfogata, különbség $1594{,}0\\text{ cm}^3$: **4 pont**.',
      'b) Kocka felszíne ($864$), a nyílás levonása ($-16\\pi$) és a belső félgömbfelület hozzáadása ($+32\\pi$), eredmény $914{,}3\\text{ cm}^2$: **5 pont**.',
      'c) Térfogatok hányadosa és $32$ darab: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Húrtrapéz megforgatása és köré írt gömb',
    points: 14,
    problem: `Egy szimmetrikus trapéz (húrtrapéz) alapjai $a = 16\\text{ cm}$ és $c = 6\\text{ cm}$, magassága $m = 12\\text{ cm}$.
a) A trapézt megforgatjuk a hosszabbik ($a$) alapja körül. Számítsd ki a keletkező forgástest térfogatát és felszínét!
b) A trapézt megforgatjuk a szimmetriatengelye körül, így egy csonka kúpot kapunk. Számítsd ki a csonka kúp köré írt gömb sugarát!`,
    steps: [
      {
        text: `**a)** A hosszabbik alapra merőlegesen behúzva a magasságokat, a trapéz egy $6 \\times 12$-es téglalapra és két egybevágó, $5\\text{ cm}$ és $12\\text{ cm}$ befogójú derékszögű háromszögre bomlik (mert $\\frac{16 - 6}{2} = 5\\text{ cm}$). A trapéz szára:
$$
b = \\sqrt{5^2 + 12^2} = 13\\text{ cm}.
$$
Az $a$ alap körüli megforgatáskor középen egy $r = 12\\text{ cm}$ sugarú, $m_h = 6\\text{ cm}$ magasságú **henger**, a két oldalán pedig egy-egy $r = 12\\text{ cm}$ sugarú, $m_k = 5\\text{ cm}$ magasságú, $b = 13\\text{ cm}$ alkotójú **kúp** keletkezik.
$$
V = r^2\\pi m_h + 2 \\cdot \\frac{1}{3}r^2\\pi m_k = 144\\pi \\cdot 6 + \\frac{2}{3} \\cdot 144\\pi \\cdot 5 = 864\\pi + 480\\pi = 1344\\pi \\approx 4222{,}3\\text{ cm}^3,
$$
$$
A = 2r\\pi m_h + 2 \\cdot r\\pi b = 2 \\cdot 12\\pi \\cdot 6 + 2 \\cdot 12\\pi \\cdot 13 = 144\\pi + 312\\pi = 456\\pi \\approx 1432{,}6\\text{ cm}^2.
$$`,
      },
      {
        text: `**b)** A szimmetriatengely körüli megforgatással kapott csonka kúp alapköreinek sugarai $r_1 = 8\\text{ cm}$ és $r_2 = 3\\text{ cm}$, magassága $m = 12\\text{ cm}$.
A köré írt gömb $O$ középpontja a tengelyen fekszik; legyen a távolsága az alsó alapkörtől $x$, a felsőtől pedig $12 - x$ (előjelesen). A két derékszögű háromszögből:
$$
R^2 = 8^2 + x^2 = 3^2 + (12 - x)^2.
$$
Kibontva:
$$
64 + x^2 = 9 + 144 - 24x + x^2 \\implies 24x = 89 \\implies x = \\frac{89}{24} \\approx 3{,}708\\text{ cm}.
$$
Innen a köré írt gömb sugara:
$$
R = \\sqrt{64 + \\left(\\frac{89}{24}\\right)^2} = \\sqrt{64 + \\frac{7921}{576}} = \\frac{\\sqrt{44785}}{24} \\approx 8{,}82\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $V = 1344\\pi \\approx 4222{,}3\\text{ cm}^3$, $A = 456\\pi \\approx 1432{,}6\\text{ cm}^2$. b) $R = \\frac{\\sqrt{44785}}{24} \\approx 8{,}82\\text{ cm}$.`,
    scoring: [
      'a) A test bontása (henger + 2 kúp) és a $b = 13\\text{ cm}$ szár: **3 pont**; $V = 1344\\pi$: **2 pont**; $A = 456\\pi$: **3 pont**.',
      'b) Az $8^2 + x^2 = 3^2 + (12 - x)^2$ egyenlet felírása: **3 pont**; $x = \\frac{89}{24}$ és $R \\approx 8{,}82\\text{ cm}$: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Gömbbe írt kúp szélsőértéke és aránya',
    points: 14,
    problem: `Egy $R = 9\\text{ cm}$ sugarú gömbbe egyenes körkúpot írunk.
a) Fejezd ki a kúp alapkörének $r^2$ négyzetét és a kúp $V(m)$ térfogatát a kúp $m$ magasságának függvényében, és add meg $m$ értelmezési tartományát!
b) Határozd meg, mekkora $m$ magasság esetén maximális a kúp térfogata, és igazold, hogy ezen a helyen valóban maximum van!
c) A maximális térfogatú kúp térfogata hány százaléka a gömb térfogatának?`,
    steps: [
      {
        text: `**a)** A kúp magassága $m \\in (0;\\; 18)$. A tengelymetszetből $r^2 + (m - 9)^2 = 9^2$:
$$
r^2 = 81 - (m^2 - 18m + 81) = 18m - m^2.
$$
A kúp térfogata:
$$
V(m) = \\frac{1}{3}r^2\\pi m = \\frac{\\pi}{3}\\left(18m^2 - m^3\\right).
$$`,
      },
      {
        text: `**b)** Deriváljuk $V(m)$-et:
$$
V'(m) = \\frac{\\pi}{3}(36m - 3m^2) = \\pi m(12 - m).
$$
A $V'(m) = 0$ egyenlet megoldása a $(0; 18)$ intervallumban $m = 12\\text{ cm}$.
Előjelvizsgálat: ha $0 < m < 12$, akkor $V'(m) > 0$ ($V$ szigorúan növekszik); ha $12 < m < 18$, akkor $V'(m) < 0$ ($V$ szigorúan csökken). Tehát $m = 12\\text{ cm}$-nél szigorú globális maximum van!`,
      },
      {
        text: `**c)** A maximális térfogatú kúp térfogata ($m = 12$, $r^2 = 18\\cdot 12 - 144 = 72$):
$$
V_{\\max} = \\frac{1}{3} \\cdot 72\\pi \\cdot 12 = 288\\pi\\text{ cm}^3.
$$
A gömb térfogata:
$$
V_{\\text{gömb}} = \\frac{4}{3} \\cdot 9^3\\pi = 972\\pi\\text{ cm}^3.
$$
Az arányuk:
$$
\\frac{V_{\\max}}{V_{\\text{gömb}}} = \\frac{288\\pi}{972\\pi} = \\frac{8}{27} \\approx 29{,}63\\%.
$$`,
      },
    ],
    answer: `a) $r^2 = 18m - m^2$, $V(m) = \\frac{\\pi}{3}(18m^2 - m^3)$, $m \\in (0; 18)$. b) $m = 12\\text{ cm}$. c) $\\frac{8}{27} \\approx 29{,}63\\%$.`,
    scoring: [
      'a) Értelmezési tartomány $m \\in (0; 18)$: **1 pont**; $r^2 = 18m - m^2$ és $V(m)$ felírása: **3 pont**.',
      'b) $V\'(m) = \\pi m(12 - m)$ és $m = 12\\text{ cm}$: **4 pont**; maximum igazolása előjelvizsgálattal vagy második deriválttal: **2 pont**.',
      'c) $V_{\\max} = 288\\pi$, $V_{\\text{gömb}} = 972\\pi$ és az arány $\\frac{8}{27} \\approx 29{,}63\\%$: **4 pont**.',
    ],
  },
];
