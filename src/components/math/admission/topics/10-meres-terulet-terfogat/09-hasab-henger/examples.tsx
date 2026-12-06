import type { ExamType, LessonBlock } from '../../../types';
import {
  CylinderAndNetFigure,
  CylinderScalingComparisonFigure,
  IsoscelesPrismPythagorasFigure,
  OpenCylinderAndPipeFigure,
  PracticalCylinderTankFigure,
  PrismLateralNetFigure,
  RolledRectangleTwoWaysFigure,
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
    body: `A 8. osztályos felvételin a hasáb és henger feladatai az általános képletekre épülnek ($V = T_{\\text{alap}} \\cdot m$, $A = 2 T_{\\text{alap}} + K_{\\text{alap}} \\cdot m$), különös tekintettel a **derékszögű és egyenlő szárú háromszög (Pitagorasz-tétel!) és trapéz alapú hasábokra**, a **henger kiterített palástjára**, a **fordított feladatokra** ($m$ vagy $r$ keresése), a **méretváltoztatásra**, valamint a gyakorlati szöveges feladatokra (nyitott tartály, vízszint, festőhenger, üreges cső). Ügyelj arra, hogy a feladat $\\pi$-vel kifejezve vagy $\\pi \\approx 3{,}14$-gyel közelítve kéri-e a választ!`,
    typicalTasks: [
      'Számítsd ki egy derékszögű, egyenlő szárú háromszög vagy trapéz alapú egyenes hasáb felszínét és térfogatát!',
      'Határozd meg egy zárt vagy nyitott henger palástját, felszínét, térfogatát, illetve számolj vissza $V$-ből vagy $P$-ből $r$-re / $m$-re!',
      'Oldj meg gyakorlati vagy arányossági feladatot (festőhenger, tartály, üreges cső, téglalap feltekerése kétféleképpen)!',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 4 példa ───────────────────────────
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
  {
    type: 'example',
    title: 'Konzervdoboz címkéje és űrtartalma literben',
    difficulty: 1,
    basedOn: 'Az egyenes körhenger fogalma és kiterített hálója',
    levels: NYOLCADIK,
    problem: `Egy henger alakú konzervdoboz sugara $r = 5\\text{ cm}$, magassága $m = 12\\text{ cm}$. Használd a $\\pi \\approx 3{,}14$ közelítést!
a) Hány $\\text{cm}^2$ papír szükséges a doboz oldalára ragasztott címkéhez (átfedés nélkül)?
b) Hány **liter** (vagy $\\text{dl}$) folyadék fér el a dobozban színültig töltve?`,
    figure: <CylinderAndNetFigure rLabel="r = 5 cm" mLabel="m = 12 cm" title="Konzervdoboz és kiterített palástja (címke)" />,
    steps: [
      {
        text: `**a)** A címke a henger **palástját** fedi le:
$$P = 2r\\pi m \\approx 2 \\cdot 5 \\cdot 3{,}14 \\cdot 12 = 120 \\cdot 3{,}14 = \\mathbf{376{,}8\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** A doboz térfogata:
$$V = r^2\\pi m \\approx 5^2 \\cdot 3{,}14 \\cdot 12 = 25 \\cdot 12 \\cdot 3{,}14 = 300 \\cdot 3{,}14 = 942\\text{ cm}^3.$$
Mivel $1000\\text{ cm}^3 = 1\\text{ liter}$ ($100\\text{ cm}^3 = 1\\text{ dl}$), ez **$0{,}942\\text{ liter}$** (azaz $9{,}42\\text{ dl}$).`,
      },
    ],
    answer: `a) **$376{,}8\\text{ cm}^2$** papír; b) **$0{,}942\\text{ liter}$** ($942\\text{ cm}^3$).`,
  },
  {
    type: 'example',
    title: 'Henger magasságának kiszámítása térfogatból (fordított feladat)',
    difficulty: 1,
    basedOn: 'Fordított feladatok: magasság és sugár keresése',
    levels: NYOLCADIK,
    problem: `Egy egyenes körhenger alapkörének sugara $r = 6\\text{ cm}$, térfogata pedig $V = 360\\pi\\text{ cm}^3$.
a) Mekkora a henger **magassága** ($m$)?
b) Mekkora a henger **palástja** ($P$) $\\pi$-vel kifejezve?`,
    steps: [
      {
        text: `**a)** Írjuk fel a térfogat képletét és egyszerűsítsünk $\\pi$-vel:
$$V = r^2\\pi \\cdot m \\implies 360\\pi = 6^2\\pi \\cdot m \\implies 360 = 36 \\cdot m \\implies m = \\mathbf{10\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A palást területe:
$$P = 2r\\pi \\cdot m = 2 \\cdot 6\\pi \\cdot 10 = \\mathbf{120\\pi\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $m = \\mathbf{10\\text{ cm}}$; b) $P = \\mathbf{120\\pi\\text{ cm}^2}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 5 példa ───────────────────────
  { type: 'section', title: 'Közepes feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög alapú hasáb Pitagorasz-tétellel',
    difficulty: 2,
    basedOn: 'Háromszög alapú egyenes hasáb',
    levels: NYOLCADIK,
    problem: `Egy egyenes hasáb alaplapja egy egyenlő szárú háromszög, amelynek alapja $a = 12\\text{ cm}$, szárai $b = 10\\text{ cm}$ hosszúak. A hasáb testmagassága $m = 15\\text{ cm}$.
Számítsd ki a hasáb **térfogatát** és teljes **felszínét**!`,
    figure: <IsoscelesPrismPythagorasFigure />,
    steps: [
      {
        text: `Először keressük meg az alaplap $m_a$ magasságát a Pitagorasz-tétellel! A magasság felezi a $12\\text{ cm}$-es alapot ($a/2 = 6\\text{ cm}$):
$$m_a = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = \\mathbf{8\\text{ cm}}.$$`,
      },
      {
        text: `Az alaplap területe és kerülete:
$$T_{\\text{alap}} = \\frac{12 \\cdot 8}{2} = 48\\text{ cm}^2, \\qquad K_{\\text{alap}} = 12 + 10 + 10 = 32\\text{ cm}.$$`,
      },
      {
        text: `Innen a hasáb térfogata és felszíne:
$$V = 48 \\cdot 15 = \\mathbf{720\\text{ cm}^3},$$
$$P = 32 \\cdot 15 = 480\\text{ cm}^2 \\implies A = 2 \\cdot 48 + 480 = 96 + 480 = \\mathbf{576\\text{ cm}^2}.$$`,
      },
    ],
    answer: `$V = \\mathbf{720\\text{ cm}^3}$, $A = \\mathbf{576\\text{ cm}^2}$.`,
  },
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
  {
    type: 'example',
    title: 'Henger sugarának keresése térfogatból és felszínből',
    difficulty: 2,
    basedOn: 'Fordított feladatok: magasság és sugár keresése',
    levels: NYOLCADIK,
    problem: `Egy egyenes körhenger térfogata $V = 245\\pi\\text{ cm}^3$, magassága $m = 5\\text{ cm}$.
a) Mekkora a henger alapkörének **sugara** ($r$)?
b) Számítsd ki a henger **teljes felszínét** $\\pi$-vel kifejezve!`,
    steps: [
      {
        text: `**a)** Használjuk a térfogatképletet és osszunk $\\pi$-vel:
$$r^2\\pi \\cdot 5 = 245\\pi \\implies 5r^2 = 245 \\implies r^2 = 49 \\implies r = \\sqrt{49} = \\mathbf{7\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A teljes felszín $A = 2r\\pi(r + m)$:
$$A = 2 \\cdot 7\\pi \\cdot (7 + 5) = 14\\pi \\cdot 12 = \\mathbf{168\\pi\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{7\\text{ cm}}$; b) $A = \\mathbf{168\\pi\\text{ cm}^2}$.`,
  },
  {
    type: 'example',
    title: 'Sugár és magasság változtatása: hányszorosára nő a térfogat?',
    difficulty: 2,
    basedOn: 'Méretváltoztatás és összehasonlítás',
    levels: NYOLCADIK,
    problem: `Egy henger alakú bögre térfogata $250\\text{ ml}$.
a) Hány $\\text{ml}$ fér egy olyan bögrébe, amelynek a **magassága kétszer akkora**, a sugara változatlan?
b) Hány $\\text{ml}$ fér egy olyan bögrébe, amelynek a **sugara kétszer akkora**, a magassága pedig a **fele** az eredetinek?`,
    figure: <CylinderScalingComparisonFigure title="Sugár és magasság változtatásának hatása a térfogatra" />,
    steps: [
      {
        text: `**a)** Ha $m' = 2m$ és $r' = r$:
$$V' = r^2\\pi \\cdot (2m) = 2 \\cdot (r^2\\pi m) = 2 \\cdot 250 = \\mathbf{500\\text{ ml}}.$$`,
      },
      {
        text: `**b)** Ha $r'' = 2r$ és $m'' = \\frac{1}{2}m$:
$$V'' = (2r)^2\\pi \\cdot \\frac{1}{2}m = 4r^2\\pi \\cdot \\frac{1}{2}m = 2 \\cdot (r^2\\pi m) = 2 \\cdot 250 = \\mathbf{500\\text{ ml}}!$$
A sugár duplázása $4$-szeresre növeli, a magasság felezése elosztja $2$-vel, így végeredményben **$2$-szeres** lesz a térfogat!`,
      },
    ],
    answer: `a) **$500\\text{ ml}$**; b) szintén **$500\\text{ ml}$** ($4 \\cdot \\frac{1}{2} = 2$-szeres).`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 5 példa ────────────────────────
  { type: 'section', title: 'Haladó feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Üreges betoncső anyagának térfogata és tömege',
    difficulty: 3,
    basedOn: 'Az egyenes körhenger felszíne és térfogata',
    levels: NYOLCADIK,
    problem: `Egy $2\\text{ m}$ hosszú henger alakú betoncső külső átmérője $D = 60\\text{ cm}$, a falvastagsága pedig $10\\text{ cm}$ (tehát belső átmérője $d = 40\\text{ cm}$). Használd a $\\pi \\approx 3{,}14$ közelítést!
a) Hány $\\text{dm}^3$ betonból készült a cső?
b) Mekkora a cső tömege kilogrammban, ha $1\\text{ dm}^3$ beton tömege $2{,}4\\text{ kg}$?`,
    figure: <OpenCylinderAndPipeFigure title="Üreges cső: külső sugár R = 3 dm, belső sugár r = 2 dm" />,
    steps: [
      {
        text: `**a)** Váltsunk mindent deciméterbe, mert $\\text{dm}^3$-t kér a feladat!
- Külső sugár: $R = 30\\text{ cm} = 3\\text{ dm}$.
- Belső sugár: $r = 20\\text{ cm} = 2\\text{ dm}$.
- Cső hossza: $m = 2\\text{ m} = 20\\text{ dm}$.
A csőfal térfogata a külső és a belső henger térfogatának különbsége:
$$V = (R^2 - r^2)\\pi \\cdot m = (3^2 - 2^2) \\cdot \\pi \\cdot 20 = (9 - 4) \\cdot 20\\pi = 100\\pi \\approx \\mathbf{314\\text{ dm}^3}.$$`,
      },
      {
        text: `**b)** A beton tömege:
$$314 \\cdot 2{,}4 = \\mathbf{753{,}6\\text{ kg}}.$$`,
      },
    ],
    answer: `a) **$314\\text{ dm}^3$** beton; b) **$753{,}6\\text{ kg}$**.`,
  },
  {
    type: 'example',
    title: 'Lejtős fenekű úszómedence térfogata (fekvő trapéz hasáb)',
    difficulty: 3,
    basedOn: 'Trapéz és háromszög alapú hasábok a gyakorlatban',
    levels: NYOLCADIK,
    problem: `Egy $25\\text{ m}$ hosszú és $10\\text{ m}$ széles úszómedence feneke egyenletesen mélyül: a sekély végén $1{,}2\\text{ m}$, a mély végén $2{,}8\\text{ m}$ mély.
a) Hány $\\text{m}^3$ (és hány liter) víz fér a medencébe, ha színültig töltjük?
b) Hány óra alatt telik meg, ha percenként $500\\text{ liter}$ víz folyik bele?`,
    steps: [
      {
        text: `**a)** Oldalról nézve a medence hosszmetszete egy **derékszögű trapéz**, amelynek párhuzamos alapjai a két mélység ($a = 2{,}8\\text{ m}$, $c = 1{,}2\\text{ m}$), magassága pedig a medence hossza ($m_{\\text{trap}} = 25\\text{ m}$)!
$$T_{\\text{trapéz}} = \\frac{2{,}8 + 1{,}2}{2} \\cdot 25 = 2 \\cdot 25 = 50\\text{ m}^2.$$
A medence tulajdonképpen egy $10\\text{ m}$ „testmagasságú” (szélességű) trapéz alapú hasáb:
$$V = T_{\\text{trapéz}} \\cdot 10 = 50 \\cdot 10 = \\mathbf{500\\text{ m}^3} = \\mathbf{500\\,000\\text{ liter}}.$$`,
      },
      {
        text: `**b)** A feltöltés ideje percben:
$$\\frac{500\\,000}{500} = 1000\\text{ perc} = \\mathbf{16\\text{ óra } 40\\text{ perc}}.$$`,
      },
    ],
    answer: `a) **$500\\text{ m}^3$** ($500\\,000\\text{ liter}$); b) **$16\\text{ óra } 40\\text{ perc}$**.`,
  },
  {
    type: 'example',
    title: 'Téglalapból hajlított kétféle henger térfogatának összehasonlítása',
    difficulty: 3,
    basedOn: 'Méretváltoztatás és összehasonlítás',
    levels: NYOLCADIK,
    problem: `Adott egy $20\\text{ cm} \\times 12\\text{ cm}$-es téglalap alakú kartonlap.
- Az **első esetben** a $20\\text{ cm}$-es oldalát hajlítjuk körbe (így az alapkör kerülete $20\\text{ cm}$, a henger magassága $12\\text{ cm}$ lesz).
- A **második esetben** a $12\\text{ cm}$-es oldalát hajlítjuk körbe (az alapkör kerülete $12\\text{ cm}$, a magasság $20\\text{ cm}$).
Melyik henger **térfogata** lesz nagyobb, és hányadrésze a kisebbik a nagyobbnak? (Számolj pontosan $\\pi$-vel!)`,
    figure: <RolledRectangleTwoWaysFigure />,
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
  {
    type: 'example',
    title: 'Derékszögű háromszög alapú hasáb hiányzó befogóval (Pitagorasz + palást)',
    difficulty: 3,
    basedOn: 'Háromszög alapú egyenes hasáb',
    levels: NYOLCADIK,
    problem: `Egy derékszögű háromszög alapú egyenes hasáb alaplapjának egyik befogója $a = 5\\text{ cm}$, átfogója $c = 13\\text{ cm}$. A hasáb térfogata $V = 300\\text{ cm}^3$.
a) Számítsd ki az alaplap másik befogóját ($b$) és területét ($T_{\\text{alap}}$)!
b) Mekkora a hasáb testmagassága ($m$) és teljes **felszíne** ($A$)?`,
    figure: (
      <PrismLateralNetFigure
        baseType="triangle"
        s1Label="a = 5"
        s2Label="b = ?"
        s3Label="c = 13"
        mLabel="m = ?"
        title="5 cm, b, 13 cm-es háromszög alapú hasáb hálója"
      />
    ),
    steps: [
      {
        text: `**a)** A Pitagorasz-tétellel a másik befogó:
$$b = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = \\mathbf{12\\text{ cm}}.$$
Az alaplap területe és kerülete:
$$T_{\\text{alap}} = \\frac{5 \\cdot 12}{2} = \\mathbf{30\\text{ cm}^2}, \\qquad K_{\\text{alap}} = 5 + 12 + 13 = 30\\text{ cm}.$$`,
      },
      {
        text: `**b)** A testmagasság a térfogatból:
$$m = \\frac{V}{T_{\\text{alap}}} = \\frac{300}{30} = \\mathbf{10\\text{ cm}}.$$
A palást $P = 30 \\cdot 10 = 300\\text{ cm}^2$, a teljes felszín:
$$A = 2 \\cdot 30 + 300 = 60 + 300 = \\mathbf{360\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $b = \\mathbf{12\\text{ cm}}$, $T_{\\text{alap}} = \\mathbf{30\\text{ cm}^2}$; b) $m = \\mathbf{10\\text{ cm}}$, $A = \\mathbf{360\\text{ cm}^2}$.`,
  },

  // ── Tipikus hibák (4 mistake blokk) ───────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák', levels: NYOLCADIK },
  {
    type: 'mistake',
    title: 'Összekeveri az átmérőt (d) a sugárral (r) a henger térfogatában',
    levels: NYOLCADIK,
    wrong: `„Egy $10\\text{ cm}$ átmérőjű henger alapkörének területe $10^2 \\cdot \\pi = 100\\pi\\text{ cm}^2$.”`,
    why: `A területképletben a **sugár** ($r = \\frac{d}{2}$) szerepel, nem az átmérő! Ha az átmérővel számolsz, a valódi térfogat **négyszeresét** kapod.`,
    right: `Ha $d = 10\\text{ cm}$, akkor $r = 5\\text{ cm}$, így $T_{\\text{alap}} = 5^2\\pi = \\mathbf{25\\pi\\text{ cm}^2}$!`,
  },
  {
    type: 'mistake',
    title: 'Zárt felszínképletet használ nyitott vödörnél vagy csőnél',
    levels: NYOLCADIK,
    wrong: `„Egy felül nyitott hengeres hordóhoz $2r^2\\pi + 2r\\pi m$ lemez kell.”`,
    why: `A felül nyitott edénynek nincs teteje, tehát csak **$1$ alapköre** van! Kétoldalt nyitott csőnél pedig **egyik** körlap sincs jelen.`,
    right: `Felül nyitott henger: $A_{\\text{nyitott}} = r^2\\pi + 2r\\pi m$; kétoldalt nyitott cső palástja: $P = 2r\\pi m$.`,
  },
  {
    type: 'mistake',
    title: 'A hasáb felszínénél csak 1 alaplapot számol 2 helyett',
    levels: NYOLCADIK,
    wrong: `„A háromszög alapú hasáb felszíne $A = T_{\\text{alap}} + K_{\\text{alap}} \\cdot m$.”`,
    why: `Minden zárt hasábnak **két** egybevágó alaplapja van (alul és felül)!`,
    right: `Zárt egyenes hasáb teljes felszíne mindig $A = \\mathbf{2} \\cdot T_{\\text{alap}} + K_{\\text{alap}} \\cdot m$!`,
  },
  {
    type: 'mistake',
    title: 'Üreges csőnél (R - r)²-tel számol (R² - r²) helyett',
    levels: NYOLCADIK,
    wrong: `„A $3\\text{ dm}$ külső és $2\\text{ dm}$ belső sugarú cső keresztmetszete $(3 - 2)^2\\pi = 1\\pi\\text{ dm}^2$.”`,
    why: `A körgyűrű területe a két kör területének **különbsége** ($R^2\\pi - r^2\\pi$), nem a falvastagság sugárként négyzetre emelve!`,
    right: `Helyesen: $(3^2 - 2^2)\\pi = (9 - 4)\\pi = \\mathbf{5\\pi\\text{ dm}^2}$!`,
  },

  // ── Így jöhet a felvételin (érintetlenül megőrzött exam-task) ─────────────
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
    body: `Szeretnéd átismételni a hasábok és a henger képleteit, a fordított feladatokat, a méretváltoztatást vagy a gyakorlati trükköket? Kattints vissza a Tananyag fülre!`,
  },
];
