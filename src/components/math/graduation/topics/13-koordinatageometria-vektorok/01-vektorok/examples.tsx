import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DotProductAngleFigure,
  PerpendicularRotateFigure,
  Vector3DBoxFigure,
  VectorCoordsLengthFigure,
  VectorDecompositionFigure,
  VectorProofFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.1 Vektorok, műveletek, skaláris szorzat – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const vektorokExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Paralelogramma negyedik csúcsának meghatározása vektorokkal',
    difficulty: 1,
    basedOn: 'Vektorok összeadása és kivonása',
    problem: `Az $ABCD$ paralelogramma három csúcsa $A(-2; 1)$, $B(4; 3)$ és $D(0; 6)$. Határozd meg a $C$ csúcs koordinátáit vektorok segítségével!`,
    steps: [
      {
        text: `Paralelogrammában a szemközti oldalak egyenlő és azonos irányítású vektorokat határoznak meg, tehát $\\overrightarrow{AB} = \\overrightarrow{DC}$ (vagy ekvivalensen $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$). Először számoljuk ki az $\\overrightarrow{AB}$ vektort:
$$
\\overrightarrow{AB} = B - A = (4 - (-2);\\; 3 - 1) = (6;\\; 2).
$$`,
      },
      {
        text: `Mivel $\\overrightarrow{DC} = \\overrightarrow{AB}$, a $C$ pont helyvektorát úgy kapjuk meg, hogy a $D$ pontból elindulva felmérjük az $\\overrightarrow{AB}$ vektort:
$$
\\mathbf{c} = \\mathbf{d} + \\overrightarrow{AB} = (0;\\; 6) + (6;\\; 2) = (6;\\; 8).
$$`,
      },
      {
        text: `Ellenőrzés a másik oldalpárral: $\\overrightarrow{AD} = (2; 5)$ és $\\overrightarrow{BC} = (6 - 4;\\; 8 - 3) = (2; 5)$, tehát valóban $\\overrightarrow{AD} = \\overrightarrow{BC}$.`,
      },
    ],
    answer: `A negyedik csúcs $C(6; 8)$.`,
  },

  {
    type: 'example',
    title: 'Lineáris kombináció és párhuzamossági paraméter meghatározása',
    difficulty: 1,
    basedOn: 'Vektor szorzása skalárral és párhuzamosság',
    problem: `Adottak az $\\mathbf{a}(3; -2)$ és $\\mathbf{b}(-1; 5)$ vektorok.
a) Számítsd ki a $\\mathbf{c} = 2\\mathbf{a} - 3\\mathbf{b}$ vektor koordinátáit!
b) Milyen $k$ valós szám esetén párhuzamos a $\\mathbf{d}(k; 10)$ vektor az $\\mathbf{a}(3; -2)$ vektorral?`,
    steps: [
      {
        text: `**a)** A skalárral való szorzást és a kivonást koordinátánként végezzük el:
$$
2\\mathbf{a} = (6;\\; -4), \\qquad 3\\mathbf{b} = (-3;\\; 15),
$$
$$
\\mathbf{c} = 2\\mathbf{a} - 3\\mathbf{b} = (6 - (-3);\\; -4 - 15) = (9;\\; -19).
$$`,
      },
      {
        text: `**b)** A $\\mathbf{d}(k; 10)$ és $\\mathbf{a}(3; -2)$ vektorok pontosan akkor párhuzamosak, ha koordinátáik aránya egyenlő (azaz $a_1 d_2 - a_2 d_1 = 0$):
$$
3 \\cdot 10 - (-2) \\cdot k = 0 \\quad \\Longrightarrow \\quad 30 + 2k = 0 \\quad \\Longrightarrow \\quad k = -15.
$$
*(Ellenőrzés: $\\mathbf{d}(-15; 10) = -5 \\cdot (3; -2) = -5\\mathbf{a}$.)*`,
      },
    ],
    answer: `a) $\\mathbf{c}(9; -19)$. b) $k = -15$.`,
  },

  {
    type: 'example',
    title: 'Két pont közötti vektor, hossza és egységvektor képzése',
    difficulty: 1,
    basedOn: 'Helyvektor, két pont közötti vektor, koordináták és hossz',
    problem: `Adottak az $A(-1; 4)$ és $B(5; -4)$ pontok. Határozd meg az $\\overrightarrow{AB}$ vektor koordinátáit, hosszát, valamint a vele azonos irányítású $\\mathbf{e}$ egységvektort!`,
    figure: <VectorCoordsLengthFigure maxWidth={480} />,
    steps: [
      {
        text: `A „Végpont mínusz Kezdőpont” szabály szerint:
$$
\\overrightarrow{AB} = B - A = (5 - (-1);\\; -4 - 4) = (6;\\; -8).
$$`,
      },
      {
        text: `A vektor hossza a Pitagorasz-tétellel:
$$
\\lvert \\overrightarrow{AB} \\rvert = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10.
$$`,
      },
      {
        text: `Az azonos irányítású egységvektort úgy kapjuk, hogy a vektort elosztjuk a saját hosszával:
$$
\\mathbf{e} = \\frac{1}{10}\\overrightarrow{AB} = \\left(\\frac{6}{10};\\; -\\frac{8}{10}\\right) = (0{,}6;\\; -0{,}8).
$$
*(Ellenőrzés: $\\sqrt{0{,}6^2 + (-0{,}8)^2} = \\sqrt{0{,}36 + 0{,}64} = 1$.)*`,
      },
    ],
    answer: `$\\overrightarrow{AB}(6; -8)$, $\\lvert \\overrightarrow{AB} \\rvert = 10$, $\\mathbf{e}(0{,}6; -0{,}8)$.`,
  },

  {
    type: 'example',
    title: 'Skaláris szorzat kiszámítása definícióból és koordinátákból',
    difficulty: 1,
    basedOn: 'A skaláris szorzat definíciója és koordinátás alakja',
    problem: `a) Az $\\mathbf{a}$ és $\\mathbf{b}$ vektorok hossza $\\lvert \\mathbf{a} \\rvert = 6$, $\\lvert \\mathbf{b} \\rvert = 5$, hajlásszögük $\\gamma = 120^\\circ$. Mennyi $\\mathbf{a} \\cdot \\mathbf{b}$?
b) Számítsd ki az $\\mathbf{u}(4; -3)$ és $\\mathbf{v}(-2; -5)$ vektorok skaláris szorzatát, és döntsd el, hogy hajlásszögük hegyes-, derék- vagy tompaszög-e!`,
    figure: <DotProductAngleFigure maxWidth={500} />,
    steps: [
      {
        text: `**a)** A skaláris szorzat definíciója alapján ($\\cos 120^\\circ = -\\frac{1}{2}$):
$$
\\mathbf{a} \\cdot \\mathbf{b} = \\lvert \\mathbf{a} \\rvert \\cdot \\lvert \\mathbf{b} \\rvert \\cdot \\cos 120^\\circ = 6 \\cdot 5 \\cdot \\left(-\\frac{1}{2}\\right) = -15.
$$`,
      },
      {
        text: `**b)** Koordinátás alakkal:
$$
\\mathbf{u} \\cdot \\mathbf{v} = 4 \\cdot (-2) + (-3) \\cdot (-5) = -8 + 15 = 7.
$$
Mivel $\\mathbf{u} \\cdot \\mathbf{v} = 7 > 0$ (és a két vektor nem párhuzamos), a hajlásszögük **hegyesszög**.`,
      },
    ],
    answer: `a) $\\mathbf{a} \\cdot \\mathbf{b} = -15$. b) $\\mathbf{u} \\cdot \\mathbf{v} = 7$, a hajlásszög hegyesszög.`,
  },

  {
    type: 'example',
    title: 'Merőlegesség paraméterrel és négyzet hiányzó csúcsai elforgatással',
    difficulty: 2,
    basedOn: 'Merőlegesség és a 90°-kal elforgatott normálvektor',
    problem: `a) Milyen $p$ valós számra merőleges a $\\mathbf{u}(p + 1;\\; 3)$ és a $\\mathbf{v}(2;\\; p - 4)$ vektor?
b) Egy $ABCD$ négyzet két szomszédos csúcsa $A(1; 2)$ és $B(5; 4)$. Határozd meg a $C$ és $D$ csúcs koordinátáit, ha a csúcsok pozitív (óramutatóval ellentétes) körüljárásúak!`,
    figure: <PerpendicularRotateFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** A merőlegesség feltétele $\\mathbf{u} \\cdot \\mathbf{v} = 0$:
$$
(p + 1) \\cdot 2 + 3 \\cdot (p - 4) = 0 \\quad \\Longrightarrow \\quad 2p + 2 + 3p - 12 = 0 \\quad \\Longrightarrow \\quad 5p = 10 \\quad \\Longrightarrow \\quad p = 2.
$$`,
      },
      {
        text: `**b)** Az $\\overrightarrow{AB}$ oldalvektor:
$$
\\overrightarrow{AB} = B - A = (5 - 1;\\; 4 - 2) = (4;\\; 2).
$$
Pozitív körüljárás esetén az $\\overrightarrow{AD}$ vektor az $\\overrightarrow{AB}$ vektor $+90^\\circ$-os elforgatottja:
$$
\\overrightarrow{AD} = (-2;\\; 4).
$$`,
      },
      {
        text: `Innen a hiányzó két csúcs:
$$
\\mathbf{d} = \\mathbf{a} + \\overrightarrow{AD} = (1; 2) + (-2; 4) = (-1;\\; 6),
$$
$$
\\mathbf{c} = \\mathbf{b} + \\overrightarrow{AD} = (5; 4) + (-2; 4) = (3;\\; 8).
$$`,
      },
    ],
    answer: `a) $p = 2$. b) $C(3; 8)$ és $D(-1; 6)$.`,
  },

  {
    type: 'example',
    title: 'Háromszög belső szögének kiszámítása skaláris szorzattal',
    difficulty: 2,
    basedOn: 'Két vektor hajlásszögének kiszámítása',
    problem: `Az $ABC$ háromszög csúcsai $A(1; -1)$, $B(5; 2)$ és $C(2; 6)$. Számítsd ki az $A$ csúcsnál lévő $\\alpha$ belső szöget tizedfokra kerekítve!`,
    steps: [
      {
        text: `Mindkét oldalvektort az **$A$ csúcsból indítva** írjuk fel:
$$
\\overrightarrow{AB} = B - A = (4;\\; 3), \\qquad \\overrightarrow{AC} = C - A = (1;\\; 7).
$$`,
      },
      {
        text: `Kiszámítjuk a skaláris szorzatukat és a hosszukat:
$$
\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4 \\cdot 1 + 3 \\cdot 7 = 4 + 21 = 25,
$$
$$
\\lvert \\overrightarrow{AB} \\rvert = \\sqrt{4^2 + 3^2} = 5, \\qquad \\lvert \\overrightarrow{AC} \\rvert = \\sqrt{1^2 + 7^2} = \\sqrt{50} = 5\\sqrt{2}.
$$`,
      },
      {
        text: `Behelyettesítünk a hajlásszög koszinuszának képletébe:
$$
\\cos\\alpha = \\frac{25}{5 \\cdot 5\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\quad \\Longrightarrow \\quad \\alpha = 45^\\circ.
$$`,
      },
    ],
    answer: `Az $A$ csúcsnál lévő belső szög pontosan $\\alpha = 45^\\circ$.`,
  },

  {
    type: 'example',
    title: 'Tompaszögű vektorpár hajlásszögének meghatározása',
    difficulty: 2,
    basedOn: 'Két vektor hajlásszögének kiszámítása',
    problem: `Számítsd ki az $\\mathbf{a}(2; -1)$ és $\\mathbf{b}(-3; 4)$ vektorok hajlásszögét tizedfokra kerekítve!`,
    steps: [
      {
        text: `Skaláris szorzat és hosszak:
$$
\\mathbf{a} \\cdot \\mathbf{b} = 2 \\cdot (-3) + (-1) \\cdot 4 = -6 - 4 = -10,
$$
$$
\\lvert \\mathbf{a} \\rvert = \\sqrt{2^2 + (-1)^2} = \\sqrt{5}, \\qquad \\lvert \\mathbf{b} \\rvert = \\sqrt{(-3)^2 + 4^2} = 5.
$$`,
      },
      {
        text: `A hajlásszög koszinusza:
$$
\\cos\\gamma = \\frac{-10}{\\sqrt{5} \\cdot 5} = -\\frac{2}{\\sqrt{5}} \\approx -0{,}8944.
$$
Számológéppel (DEG módban $\\cos^{-1}(-0{,}8944)$): $\\gamma \\approx 153{,}4^\\circ$. *(A negatív előjel miatt valóban tompaszöget kaptunk!)*`,
      },
    ],
    answer: `A két vektor hajlásszöge $\\gamma \\approx 153{,}4^\\circ$.`,
  },

  // ── 8–11. Emelt példák ───────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Vektor felbontása adott bázisra és szakaszarány paralelogrammában',
    difficulty: 2,
    basedOn: 'Vektorfelbontás két nem párhuzamos irányra',
    problem: `Az $ABCD$ paralelogrammában legyen $\\overrightarrow{AB} = \\mathbf{a}$ és $\\overrightarrow{AD} = \\mathbf{b}$. A $BC$ oldal felezőpontja $F$, a $CD$ oldalon pedig a $P$ pont úgy helyezkedik el, hogy $CP : PD = 1 : 2$. Fejezd ki $\\mathbf{a}$ és $\\mathbf{b}$ segítségével az $\\overrightarrow{AF}$, $\\overrightarrow{AP}$ és $\\overrightarrow{FP}$ vektorokat!`,
    figure: <VectorDecompositionFigure maxWidth={480} />,
    steps: [
      {
        text: `Mivel $ABCD$ paralelogramma, $\\overrightarrow{BC} = \\mathbf{b}$ és $\\overrightarrow{DC} = \\mathbf{a}$ (tehát $\\overrightarrow{CD} = -\\mathbf{a}$). Az $F$ pont a $BC$ felezőpontja, így $\\overrightarrow{BF} = \\frac{1}{2}\\mathbf{b}$:
$$
\\overrightarrow{AF} = \\overrightarrow{AB} + \\overrightarrow{BF} = \\mathbf{a} + \\frac{1}{2}\\mathbf{b}.
$$`,
      },
      {
        text: `A $P$ pont a $CD$ oldalt $C$-től $1 : 2$ arányban osztja, tehát $D$-től $2 : 1$ arányban, vagyis $\\overrightarrow{DP} = \\frac{2}{3}\\overrightarrow{DC} = \\frac{2}{3}\\mathbf{a}$:
$$
\\overrightarrow{AP} = \\overrightarrow{AD} + \\overrightarrow{DP} = \\frac{2}{3}\\mathbf{a} + \\mathbf{b}.
$$`,
      },
      {
        text: `Végül $\\overrightarrow{FP} = \\overrightarrow{AP} - \\overrightarrow{AF}$:
$$
\\overrightarrow{FP} = \\left(\\frac{2}{3}\\mathbf{a} + \\mathbf{b}\\right) - \\left(\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\right) = -\\frac{1}{3}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}.
$$`,
      },
    ],
    answer: `$\\overrightarrow{AF} = \\mathbf{a} + \\frac{1}{2}\\mathbf{b}$, $\\overrightarrow{AP} = \\frac{2}{3}\\mathbf{a} + \\mathbf{b}$, $\\overrightarrow{FP} = -\\frac{1}{3}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Kocka testátlójának és lapátlójának hajlásszöge 3D vektorokkal',
    difficulty: 2,
    basedOn: 'Vektorok a térben: koordináták, hossz és skaláris szorzat',
    problem: `Egy $a$ élhosszúságú $ABCDEFGH$ kockában határozd meg térbeli vektorok segítségével az $\\overrightarrow{AG}$ testátló és az $\\overrightarrow{AC}$ alaplap-átló hajlásszögét, valamint igazold, hogy a $\\overrightarrow{BD}$ lapátló merőleges az $\\overrightarrow{AG}$ testátlóra!`,
    figure: <Vector3DBoxFigure maxWidth={480} />,
    steps: [
      {
        text: `Válasszuk a koordináta-rendszert úgy, hogy $A(0; 0; 0)$, $B(a; 0; 0)$, $D(0; a; 0)$ és $E(0; 0; a)$ legyen! Ekkor $C(a; a; 0)$ és $G(a; a; a)$, így:
$$
\\overrightarrow{AG} = (a;\\; a;\\; a), \\qquad \\overrightarrow{AC} = (a;\\; a;\\; 0), \\qquad \\overrightarrow{BD} = D - B = (-a;\\; a;\\; 0).
$$`,
      },
      {
        text: `Az $\\overrightarrow{AG}$ és $\\overrightarrow{AC}$ vektorok skaláris szorzata és hossza:
$$
\\overrightarrow{AG} \\cdot \\overrightarrow{AC} = a^2 + a^2 + 0 = 2a^2, \\qquad
\\lvert \\overrightarrow{AG} \\rvert = a\\sqrt{3}, \\qquad \\lvert \\overrightarrow{AC} \\rvert = a\\sqrt{2}.
$$
A hajlásszögük koszinusza:
$$
\\cos\\varphi = \\frac{2a^2}{a\\sqrt{3} \\cdot a\\sqrt{2}} = \\frac{2}{\\sqrt{6}} = \\frac{\\sqrt{6}}{3} \\approx 0{,}8165 \\quad \\Longrightarrow \\quad \\varphi \\approx 35{,}26^\\circ.
$$`,
      },
      {
        text: `A $\\overrightarrow{BD}$ és $\\overrightarrow{AG}$ vektorok skaláris szorzata:
$$
\\overrightarrow{BD} \\cdot \\overrightarrow{AG} = (-a)\\cdot a + a \\cdot a + 0 \\cdot a = -a^2 + a^2 + 0 = 0,
$$
tehát a $\\overrightarrow{BD}$ lapátló valóban **merőleges** az $\\overrightarrow{AG}$ testátlóra!`,
      },
    ],
    answer: `A hajlásszög $\\varphi \\approx 35{,}3^\\circ$ ($\\cos\\varphi = \\frac{\\sqrt{6}}{3}$), és $\\overrightarrow{BD} \\cdot \\overrightarrow{AG} = 0$, tehát merőlegesek.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Lineáris kombináció hossza koordináták nélkül',
    difficulty: 3,
    basedOn: 'A skaláris szorzat algebrai tulajdonságai',
    problem: `Az $\\mathbf{a}$ és $\\mathbf{b}$ vektorok hossza $\\lvert \\mathbf{a} \\rvert = 4$, $\\lvert \\mathbf{b} \\rvert = 3$, hajlásszögük $60^\\circ$. Számítsd ki a $\\mathbf{v} = 2\\mathbf{a} - 3\\mathbf{b}$ vektor hosszát pontos alakban!`,
    steps: [
      {
        text: `Először meghatározzuk $\\mathbf{a}$ és $\\mathbf{b}$ skaláris szorzatát:
$$
\\mathbf{a} \\cdot \\mathbf{b} = \\lvert \\mathbf{a} \\rvert \\cdot \\lvert \\mathbf{b} \\rvert \\cdot \\cos 60^\\circ = 4 \\cdot 3 \\cdot \\frac{1}{2} = 6.
$$`,
      },
      {
        text: `A $\\mathbf{v}$ vektor hosszának négyzetét a skaláris szorzat algebrai tulajdonságaival fejtjük ki:
$$
\\lvert \\mathbf{v} \\rvert^2 = (2\\mathbf{a} - 3\\mathbf{b})^2 = 4\\lvert \\mathbf{a} \\rvert^2 - 12(\\mathbf{a} \\cdot \\mathbf{b}) + 9\\lvert \\mathbf{b} \\rvert^2.
$$`,
      },
      {
        text: `Behelyettesítve a kapott értékeket:
$$
\\lvert \\mathbf{v} \\rvert^2 = 4 \\cdot 16 - 12 \\cdot 6 + 9 \\cdot 9 = 64 - 72 + 81 = 73 \\quad \\Longrightarrow \\quad \\lvert \\mathbf{v} \\rvert = \\sqrt{73}.
$$`,
      },
    ],
    answer: `$\\lvert 2\\mathbf{a} - 3\\mathbf{b} \\rvert = \\sqrt{73}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Háromszög magasságvonalainak egy pontban való metszése',
    difficulty: 3,
    basedOn: 'Geometriai bizonyítások skaláris szorzattal',
    problem: `Bizonyítsd be skaláris szorzat segítségével, hogy egy tetszőleges $ABC$ háromszög három magasságvonala egy pontban metszi egymást!`,
    figure: <VectorProofFigure maxWidth={480} />,
    steps: [
      {
        text: `Metsze egymást az $A$-ból és a $B$-ből induló két magasságvonal a $M$ pontban! Válasszuk a helyvektorok kezdőpontjának ezt az $M$ pontot, és jelöljük a csúcsok helyvektorait így: $\\overrightarrow{MA} = \\mathbf{a}$, $\\overrightarrow{MB} = \\mathbf{b}$, $\\overrightarrow{MC} = \\mathbf{c}$.`,
      },
      {
        text: `Mivel $MA \\perp BC$ és $MB \\perp AC$, a megfelelő oldalvektorok ($\\overrightarrow{BC} = \\mathbf{c} - \\mathbf{b}$ és $\\overrightarrow{CA} = \\mathbf{a} - \\mathbf{c}$) skaláris szorzata nulla:
$$
\\mathbf{a} \\cdot (\\mathbf{c} - \\mathbf{b}) = 0 \\quad \\Longrightarrow \\quad \\mathbf{a}\\cdot\\mathbf{c} - \\mathbf{a}\\cdot\\mathbf{b} = 0,
$$
$$
\\mathbf{b} \\cdot (\\mathbf{a} - \\mathbf{c}) = 0 \\quad \\Longrightarrow \\quad \\mathbf{b}\\cdot\\mathbf{a} - \\mathbf{b}\\cdot\\mathbf{c} = 0.
$$`,
      },
      {
        text: `Adjuk össze a két egyenletet (kihasználva, hogy $\\mathbf{a}\\cdot\\mathbf{b} = \\mathbf{b}\\cdot\\mathbf{a}$):
$$
\\mathbf{a}\\cdot\\mathbf{c} - \\mathbf{b}\\cdot\\mathbf{c} = 0 \\quad \\Longrightarrow \\quad \\mathbf{c} \\cdot (\\mathbf{a} - \\mathbf{b}) = 0 \\quad \\Longrightarrow \\quad \\overrightarrow{MC} \\cdot \\overrightarrow{BA} = 0.
$$
Ez pontosan azt jelenti, hogy $MC \\perp AB$, vagyis a $C$ csúcsból induló harmadik magasságvonal is átmegy az $M$ ponton!`,
      },
    ],
    answer: `A $\\overrightarrow{MC} \\cdot \\overrightarrow{BA} = 0$ egyenlőség igazolja, hogy a harmadik magasságvonal is áthalad az első kettő $M$ metszéspontján.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Két pont közötti vektor irányának felcserélése',
    wrong: `Ha $A(1; 4)$ és $B(6; 2)$, akkor $\\overrightarrow{AB} = A - B = (1 - 6;\\; 4 - 2) = (-5;\\; 2)$.`,
    why: `A kezdőpontból vontad ki a végpontot, így valójában a $\\overrightarrow{BA}$ (ellentett) vektort kaptad meg!`,
    right: `Mindig **Végpont mínusz Kezdőpont**: $\\overrightarrow{AB} = B - A = (6 - 1;\\; 2 - 4) = (5;\\; -2)$.`,
  },
  {
    type: 'mistake',
    title: 'A skaláris szorzatot vektornak tekinteni',
    wrong: `Az $\\mathbf{a}(3; -2)$ és $\\mathbf{b}(5; 4)$ vektorok skaláris szorzata $\\mathbf{a} \\cdot \\mathbf{b} = (15;\\; -8)$.`,
    why: `A skaláris szorzat eredménye **nem vektor**, hanem egyetlen valós szám (skalár): a koordináták szorzatait össze kell adni!`,
    right: `$\\mathbf{a} \\cdot \\mathbf{b} = 3 \\cdot 5 + (-2) \\cdot 4 = 15 - 8 = 7$.`,
  },
  {
    type: 'mistake',
    title: 'Merőlegesség és párhuzamosság feltételének összekeverése',
    wrong: `A $\\mathbf{u}(2; 6)$ és $\\mathbf{v}(3; 9)$ vektorok merőlegesek, mert $2 \\cdot 9 - 6 \\cdot 3 = 0$.`,
    why: `A keresztbeszorzás különbsége ($u_1 v_2 - u_2 v_1 = 0$) a **párhuzamosság** feltétele! Valóban, $\\mathbf{v} = 1{,}5\\mathbf{u}$.`,
    right: `Merőlegességhez a **skaláris szorzat** legyen nulla: $u_1 v_1 + u_2 v_2 = 0$ (pl. $(2; 6) \\perp (-6; 2)$).`,
  },
  {
    type: 'mistake',
    title: 'Hajlásszög számítása nem közös kezdőpontból',
    wrong: `Az $ABC$ háromszög $B$ csúcsánál lévő belső szöghöz az $\\overrightarrow{AB}$ és $\\overrightarrow{BC}$ vektorok hajlásszögét számolom ki.`,
    why: `Az $\\overrightarrow{AB}$ a $B$-be érkezik, a $\\overrightarrow{BC}$ pedig a $B$-ből indul — ha közös kezdőpontba toljuk őket, a hajlásszögük a **$B$-nél lévő külső szög** ($180^\\circ - \\beta$) lesz!`,
    right: `Mindkét vektort a **$B$ csúcsból** indítsd: $\\overrightarrow{BA}$ és $\\overrightarrow{BC}$ hajlásszöge adja a $\\beta$ belső szöget.`,
  },
  {
    type: 'mistake',
    title: 'Negatív skaláris szorzat tompaszögének félreértelmezése',
    wrong: `Mivel $\\cos\\gamma = -0{,}5$, a két vektor hajlásszöge $\\gamma = -60^\\circ$ vagy $60^\\circ$.`,
    why: `Két vektor hajlásszöge mindig $0^\\circ$ és $180^\\circ$ közötti nemnegatív szög! A negatív koszinusz **tompaszöget** jelent ($90^\\circ < \\gamma \\le 180^\\circ$).`,
    right: `$\\cos\\gamma = -0{,}5 \\implies \\gamma = 180^\\circ - 60^\\circ = 120^\\circ$.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Háromszög vizsgálata vektorokkal',
    points: 12,
    problem: `A koordináta-rendszerben adottak az $A(-1; 1)$, $B(5; 3)$ és $C(3; 9)$ pontok.
a) Számítsd ki az $ABC$ háromszög oldalainak hosszát vektorok segítségével!
b) Igazold skaláris szorzattal, hogy a háromszög derékszögű, és add meg, melyik csúcsánál van a derékszög!
c) Határozd meg annak a $D$ pontnak a koordinátáit, amellyel az $ABCD$ négyszög négyzetet alkot!`,
    steps: [
      {
        text: `**a)** Az oldalvektorok és hosszaik:
$$
\\overrightarrow{AB} = (6;\\; 2), \\quad \\lvert \\overrightarrow{AB} \\rvert = \\sqrt{36 + 4} = \\sqrt{40} = 2\\sqrt{10},
$$
$$
\\overrightarrow{BC} = (-2;\\; 6), \\quad \\lvert \\overrightarrow{BC} \\rvert = \\sqrt{4 + 36} = \\sqrt{40} = 2\\sqrt{10},
$$
$$
\\overrightarrow{AC} = (4;\\; 8), \\quad \\lvert \\overrightarrow{AC} \\rvert = \\sqrt{16 + 64} = \\sqrt{80} = 4\\sqrt{5}.
$$`,
      },
      {
        text: `**b)** Vizsgáljuk a $B$ csúcsból induló $\\overrightarrow{BA} = (-6; -2)$ és $\\overrightarrow{BC} = (-2; 6)$ vektorok skaláris szorzatát:
$$
\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = (-6)\\cdot(-2) + (-2)\\cdot 6 = 12 - 12 = 0.
$$
Tehát $BA \\perp BC$, a háromszög valóban derékszögű, a derékszög a **$B$ csúcsnál** van (ráadásul egyenlő szárú is, mert $AB = BC = 2\\sqrt{10}$).`,
      },
      {
        text: `**c)** Mivel $AB = BC$ és $AB \\perp BC$, az $ABCD$ négyszög pontosan akkor négyzet, ha $\\overrightarrow{AD} = \\overrightarrow{BC}$:
$$
\\mathbf{d} = \\mathbf{a} + \\overrightarrow{BC} = (-1;\\; 1) + (-2;\\; 6) = (-3;\\; 7).
$$`,
      },
    ],
    answer: `a) $AB = BC = 2\\sqrt{10}$, $AC = 4\\sqrt{5}$. b) $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$, a derékszög $B$-nél van. c) $D(-3; 7)$.`,
    scoring: [
      'a) A három oldalvektor koordinátái: **2 pont**; a három oldalhossz pontos kiszámítása: **3 pont**.',
      'b) A $\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = 0$ skaláris szorzat kiszámítása: **2 pont**; a derékszög $B$ csúcsának megállapítása: **1 pont**.',
      'c) A $\\overrightarrow{AD} = \\overrightarrow{BC}$ vektoros összefüggés felírása: **2 pont**; $D(-3; 7)$ kiszámítása: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Paraméteres vektorok és hajlásszög',
    points: 12,
    problem: `Adottak a síkban az $\\mathbf{a}(2; -4)$ és a $\\mathbf{b}(t; 6)$ vektorok ($t \\in \\mathbb{R}$).
a) Milyen $t$ érték esetén párhuzamos a két vektor?
b) Milyen $t$ érték esetén merőleges a két vektor?
c) Legyen $t = 2$! Számítsd ki ekkor az $\\mathbf{a}$ és $\\mathbf{b}$ vektorok hajlásszögét tizedfokra kerekítve, valamint az $\\mathbf{a} + \\mathbf{b}$ vektor hosszát!`,
    steps: [
      {
        text: `**a)** Párhuzamosság feltétele: $2 \\cdot 6 - (-4) \\cdot t = 0 \\implies 12 + 4t = 0 \\implies t = -3$.`,
      },
      {
        text: `**b)** Merőlegesség feltétele: $\\mathbf{a} \\cdot \\mathbf{b} = 2t + (-4)\\cdot 6 = 2t - 24 = 0 \\implies t = 12$.`,
      },
      {
        text: `**c)** Ha $t = 2$, akkor $\\mathbf{b}(2; 6)$. Ekkor:
$$
\\mathbf{a} \\cdot \\mathbf{b} = 2\\cdot 2 + (-4)\\cdot 6 = 4 - 24 = -20,
$$
$$
\\lvert \\mathbf{a} \\rvert = \\sqrt{4 + 16} = \\sqrt{20}, \\qquad \\lvert \\mathbf{b} \\rvert = \\sqrt{4 + 36} = \\sqrt{40}.
$$
Innen:
$$
\\cos\\gamma = \\frac{-20}{\\sqrt{20} \\cdot \\sqrt{40}} = \\frac{-20}{20\\sqrt{2}} = -\\frac{1}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{2} \\quad \\Longrightarrow \\quad \\gamma = 135^\\circ.
$$
Az összegvektor: $\\mathbf{a} + \\mathbf{b} = (2 + 2;\\; -4 + 6) = (4;\\; 2)$, hossza $\\lvert \\mathbf{a} + \\mathbf{b} \\rvert = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4{,}47$.`,
      },
    ],
    answer: `a) $t = -3$. b) $t = 12$. c) $\\gamma = 135^\\circ$, $\\lvert \\mathbf{a} + \\mathbf{b} \\rvert = 2\\sqrt{5}$.`,
    scoring: [
      'a) A párhuzamossági egyenlet felírása és $t = -3$: **3 pont**.',
      'b) A merőlegességi egyenlet ($\\mathbf{a}\\cdot\\mathbf{b} = 0$) és $t = 12$: **3 pont**.',
      'c) $\\mathbf{a}\\cdot\\mathbf{b} = -20$ és a hosszak: **2 pont**; $\\cos\\gamma = -\\frac{\\sqrt{2}}{2}$ és $\\gamma = 135^\\circ$: **2 pont**; $\\mathbf{a}+\\mathbf{b} = (4; 2)$ és hossza $2\\sqrt{5}$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Térbeli téglatest csúcsai és szögei',
    points: 14,
    problem: `Egy téglatest csúcsai a térbeli derékszögű koordináta-rendszerben $A(0; 0; 0)$, $B(6; 0; 0)$, $D(0; 4; 0)$ és $E(0; 0; 3)$. Legyen $F$ a $CG$ él felezőpontja, $M$ pedig az $AB$ él $A$-hoz közelebbi harmadolópontja!
a) Add meg a $C$, $G$, $F$ és $M$ pontok koordinátáit!
b) Számítsd ki az $\\overrightarrow{MF}$ és az $\\overrightarrow{AG}$ vektorok hajlásszögét tizedfokra kerekítve!
c) Határozd meg a $DG$ élen azt a $P$ pontot, amelyre $MP \\perp AG$!`,
    steps: [
      {
        text: `**a)** A téglatest élei mentén: $C(6; 4; 0)$ és $G(6; 4; 3)$. A $CG$ él felezőpontja $F(6; 4; 1{,}5)$, az $AB$ él $A$-hoz közelebbi harmadolópontja $M(2; 0; 0)$.`,
      },
      {
        text: `**b)** A két vektor koordinátái:
$$
\\overrightarrow{MF} = F - M = (4;\\; 4;\\; 1{,}5), \\qquad \\overrightarrow{AG} = (6;\\; 4;\\; 3).
$$
Skaláris szorzatuk és hosszaik:
$$
\\overrightarrow{MF} \\cdot \\overrightarrow{AG} = 4\\cdot 6 + 4\\cdot 4 + 1{,}5\\cdot 3 = 24 + 16 + 4{,}5 = 44{,}5,
$$
$$
\\lvert \\overrightarrow{MF} \\rvert = \\sqrt{16 + 16 + 2{,}25} = \\sqrt{34{,}25}, \\qquad \\lvert \\overrightarrow{AG} \\rvert = \\sqrt{36 + 16 + 9} = \\sqrt{61}.
$$
$$
\\cos\\gamma = \\frac{44{,}5}{\\sqrt{34{,}25} \\cdot \\sqrt{61}} = \\frac{44{,}5}{\\sqrt{2089{,}25}} \\approx 0{,}9736 \\quad \\Longrightarrow \\quad \\gamma \\approx 13{,}2^\\circ.
$$`,
      },
      {
        text: `**c)** A $DG$ él pontjai $\\mathbf{p} = \\mathbf{d} + t \\cdot \\overrightarrow{DG}$ alakúak ($t \\in [0; 1]$), ahol $D(0; 4; 0)$ és $\\overrightarrow{DG} = (6; 0; 3)$, így $P(6t;\\; 4;\\; 3t)$. Ekkor:
$$
\\overrightarrow{MP} = P - M = (6t - 2;\\; 4;\\; 3t).
$$
Az $\\overrightarrow{MP} \\perp \\overrightarrow{AG}$ feltétel:
$$
6(6t - 2) + 4 \\cdot 4 + 3(3t) = 0 \\implies 36t - 12 + 16 + 9t = 0 \\implies 45t = -4 \\implies t = -\\frac{4}{45}.
$$
Mivel $t < 0$, a $DG$ **szakaszon** nincs ilyen $P$ pont, csak a $DG$ egyenes $D$-n túli meghosszabbításán: $P\\left(-\\frac{8}{15};\\; 4;\\; -\\frac{4}{15}\\right)$.`,
      },
    ],
    answer: `a) $C(6; 4; 0)$, $G(6; 4; 3)$, $F(6; 4; 1{,}5)$, $M(2; 0; 0)$. b) $\\gamma \\approx 13{,}2^\\circ$. c) A $DG$ élen nincs ilyen pont ($t = -\\frac{4}{45} \\notin [0; 1]$); a $DG$ egyenesen $P\\left(-\\frac{8}{15}; 4; -\\frac{4}{15}\\right)$.`,
    scoring: [
      'a) A négy pont ($C, G, F, M$) helyes koordinátái: **3 pont**.',
      'b) $\\overrightarrow{MF}$ és $\\overrightarrow{AG}$ koordinátái: **2 pont**; skaláris szorzat ($44{,}5$) és hosszak: **2 pont**; $\\gamma \\approx 13{,}2^\\circ$: **2 pont**.',
      'c) $P(6t; 4; 3t)$ paraméterezése: **2 pont**; $\\overrightarrow{MP}\\cdot\\overrightarrow{AG} = 0$ megoldása ($t = -\\frac{4}{45}$): **2 pont**; annak megállapítása, hogy a $DG$ szakaszon nincs ilyen pont: **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Vektorfelbontás és merőlegesség bizonyítása',
    points: 14,
    problem: `Az $ABCD$ paralelogrammában $\\overrightarrow{AB} = \\mathbf{a}$, $\\overrightarrow{AD} = \\mathbf{b}$, és tudjuk, hogy $\\lvert \\mathbf{a} \\rvert = 6$, $\\lvert \\mathbf{b} \\rvert = 4$, valamint a $BAD\\sphericalangle = 60^\\circ$. A $BC$ oldal felezőpontja $F$, a $CD$ oldal felezőpontja $G$.
a) Fejezd ki $\\mathbf{a}$ és $\\mathbf{b}$ segítségével az $\\overrightarrow{AF}$ és $\\overrightarrow{AG}$ vektorokat!
b) Számítsd ki az $\\overrightarrow{AF}$ és $\\overrightarrow{AG}$ vektorok hosszát és skaláris szorzatát!
c) Határozd meg a $FAG\\sphericalangle$ szög nagyságát tizedfokra kerekítve!`,
    steps: [
      {
        text: `**a)** Mivel $F$ a $BC$ és $G$ a $CD$ oldal felezőpontja:
$$
\\overrightarrow{AF} = \\mathbf{a} + \\frac{1}{2}\\mathbf{b}, \\qquad \\overrightarrow{AG} = \\frac{1}{2}\\mathbf{a} + \\mathbf{b}.
$$`,
      },
      {
        text: `**b)** Először kiszámítjuk $\\mathbf{a} \\cdot \\mathbf{b}$-t:
$$
\\mathbf{a} \\cdot \\mathbf{b} = 6 \\cdot 4 \\cdot \\cos 60^\\circ = 24 \\cdot \\frac{1}{2} = 12.
$$
A hosszak négyzetei:
$$
\\lvert \\overrightarrow{AF} \\rvert^2 = \\left(\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\right)^2 = \\lvert \\mathbf{a} \\rvert^2 + \\mathbf{a}\\cdot\\mathbf{b} + \\frac{1}{4}\\lvert \\mathbf{b} \\rvert^2 = 36 + 12 + 4 = 52 \\implies \\lvert \\overrightarrow{AF} \\rvert = \\sqrt{52} = 2\\sqrt{13},
$$
$$
\\lvert \\overrightarrow{AG} \\rvert^2 = \\left(\\frac{1}{2}\\mathbf{a} + \\mathbf{b}\\right)^2 = \\frac{1}{4}\\lvert \\mathbf{a} \\rvert^2 + \\mathbf{a}\\cdot\\mathbf{b} + \\lvert \\mathbf{b} \\rvert^2 = 9 + 12 + 16 = 37 \\implies \\lvert \\overrightarrow{AG} \\rvert = \\sqrt{37}.
$$
A skaláris szorzatuk:
$$
\\overrightarrow{AF} \\cdot \\overrightarrow{AG} = \\left(\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\right) \\cdot \\left(\\frac{1}{2}\\mathbf{a} + \\mathbf{b}\\right) = \\frac{1}{2}\\lvert \\mathbf{a} \\rvert^2 + \\frac{5}{4}(\\mathbf{a}\\cdot\\mathbf{b}) + \\frac{1}{2}\\lvert \\mathbf{b} \\rvert^2 = 18 + 15 + 8 = 41.
$$`,
      },
      {
        text: `**c)** A $FAG\\sphericalangle = \\varphi$ szög koszinusza:
$$
\\cos\\varphi = \\frac{41}{\\sqrt{52} \\cdot \\sqrt{37}} = \\frac{41}{\\sqrt{1924}} \\approx 0{,}9347 \\quad \\Longrightarrow \\quad \\varphi \\approx 20{,}8^\\circ.
$$`,
      },
    ],
    answer: `a) $\\overrightarrow{AF} = \\mathbf{a} + \\frac{1}{2}\\mathbf{b}$, $\\overrightarrow{AG} = \\frac{1}{2}\\mathbf{a} + \\mathbf{b}$. b) $\\lvert \\overrightarrow{AF} \\rvert = 2\\sqrt{13}$, $\\lvert \\overrightarrow{AG} \\rvert = \\sqrt{37}$, $\\overrightarrow{AF}\\cdot\\overrightarrow{AG} = 41$. c) $FAG\\sphericalangle \\approx 20{,}8^\\circ$.`,
    scoring: [
      'a) $\\overrightarrow{AF}$ és $\\overrightarrow{AG}$ felírása $\\mathbf{a}$ és $\\mathbf{b}$ segítségével: **2 pont**.',
      'b) $\\mathbf{a}\\cdot\\mathbf{b} = 12$: **2 pont**; $\\lvert \\overrightarrow{AF} \\rvert = 2\\sqrt{13}$ és $\\lvert \\overrightarrow{AG} \\rvert = \\sqrt{37}$: **4 pont**; $\\overrightarrow{AF}\\cdot\\overrightarrow{AG} = 41$: **3 pont**.',
      'c) $\\cos\\varphi = \\frac{41}{\\sqrt{1924}}$ felírása és $\\varphi \\approx 20{,}8^\\circ$: **3 pont**.',
    ],
  },
];
