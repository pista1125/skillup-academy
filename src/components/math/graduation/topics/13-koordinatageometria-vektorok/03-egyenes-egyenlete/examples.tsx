import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AngleBetweenLinesFigure,
  LineIntersectionFigure,
  ParallelPerpendicularFigure,
  PointReflectionLineFigure,
  SlopeAngleFigure,
  TriangleLinesFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.3 Az egyenes egyenlete – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const egyenesEgyenleteExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Egyenes egyenlete pontból és normálvektorból, tengelymetszetek',
    difficulty: 1,
    basedOn: 'Az egyenes normálvektoros egyenlete',
    problem: `Írd fel annak az $e$ egyenesnek az egyenletét, amely átmegy a $P_0(3; -2)$ ponton, és normálvektora $\\mathbf{n}(2; -5)$! Add meg az egyenes meredekségét és tengelymetszeteit is!`,
    steps: [
      {
        text: `A normálvektoros egyenlet $Ax + By = Ax_0 + By_0$, ahol $A = 2$, $B = -5$, $x_0 = 3$, $y_0 = -2$:
$$
2x - 5y = 2 \\cdot 3 - 5 \\cdot (-2) = 6 + 10 = 16 \\quad \\Longrightarrow \\quad e: 2x - 5y = 16.
$$`,
      },
      {
        text: `A meredekséget $y$-ra rendezve olvassuk le:
$$
5y = 2x - 16 \\quad \\Longrightarrow \\quad y = \\frac{2}{5}x - \\frac{16}{5},
$$
tehát $m = \\frac{2}{5} = 0{,}4$.`,
      },
      {
        text: `Tengelymetszetek:
- $x$-tengelymetszet ($y = 0$): $2x = 16 \\implies x = 8$, tehát $X(8; 0)$.
- $y$-tengelymetszet ($x = 0$): $-5y = 16 \\implies y = -3{,}2$, tehát $Y(0; -3{,}2)$.`,
      },
    ],
    answer: `$e: 2x - 5y = 16$; $m = \\frac{2}{5}$; tengelymetszetek: $(8; 0)$ és $(0; -3{,}2)$.`,
  },

  {
    type: 'example',
    title: 'Két ponton átmenő egyenes egyenlete és irányszöge',
    difficulty: 1,
    basedOn: 'Irányvektoros és két ponton átmenő egyenes egyenlete',
    problem: `Írd fel az $A(-2; 5)$ és $B(4; -1)$ pontokon átmenő egyenes egyenletét, majd határozd meg a meredekségét és az irányszögét!`,
    steps: [
      {
        text: `Az egyenes irányvektora az $\\overrightarrow{AB}$ vektor:
$$
\\mathbf{v} = \\overrightarrow{AB} = (4 - (-2);\\ -1 - 5) = (6; -6) \\parallel (1; -1).
$$`,
      },
      {
        text: `A $\\mathbf{v}(1; -1)$ irányvektorra merőleges normálvektor $\\mathbf{n}(1; 1)$. Behelyettesítve az $A(-2; 5)$ pontot:
$$
1 \\cdot x + 1 \\cdot y = -2 + 5 = 3 \\quad \\Longrightarrow \\quad x + y = 3.
$$
*(Ellenőrzés $B(4; -1)$-gyel: $4 + (-1) = 3$, stimmel!)*`,
      },
      {
        text: `Iránytényezős alak: $y = -x + 3$, így a meredekség $m = -1$. Mivel $\\operatorname{tg}\\alpha = -1$ és $0^\\circ \\le \\alpha < 180^\\circ$, az irányszög:
$$
\\alpha = 180^\\circ - 45^\\circ = 135^\\circ.
$$`,
      },
    ],
    answer: `Egyenlet: $x + y = 3$ (vagy $y = -x + 3$); $m = -1$; $\\alpha = 135^\\circ$.`,
  },

  {
    type: 'example',
    title: 'Egyenes egyenlete adott irányszögből és pontból',
    difficulty: 1,
    basedOn: 'Az egyenes iránytényezős alakja és speciális egyenesek',
    problem: `Egy egyenes irányszöge $\\alpha = 60^\\circ$, és átmegy a $P_0(2; 3\\sqrt{3})$ ponton. Írd fel az egyenes iránytényezős egyenletét, és add meg a tengelymetszeteit!`,
    figure: <SlopeAngleFigure maxWidth={480} />,
    steps: [
      {
        text: `A meredekség az irányszög tangense:
$$
m = \\operatorname{tg} 60^\\circ = \\sqrt{3}.
$$`,
      },
      {
        text: `A pont–meredekség képletet ($y - y_0 = m(x - x_0)$) alkalmazva:
$$
y - 3\\sqrt{3} = \\sqrt{3}(x - 2) = \\sqrt{3}x - 2\\sqrt{3} \\quad \\Longrightarrow \\quad y = \\sqrt{3}x + \\sqrt{3}.
$$`,
      },
      {
        text: `Tengelymetszetek:
- $y$-tengelymetszet ($x = 0$): $(0; \\sqrt{3})$.
- $x$-tengelymetszet ($y = 0$): $\\sqrt{3}x + \\sqrt{3} = 0 \\implies x = -1$, tehát $(-1; 0)$.`,
      },
    ],
    answer: `$y = \\sqrt{3}x + \\sqrt{3}$; tengelymetszetek: $(-1; 0)$ és $(0; \\sqrt{3})$.`,
  },

  {
    type: 'example',
    title: 'Adott egyenessel párhuzamos és rá merőleges egyenes',
    difficulty: 2,
    basedOn: 'Párhuzamos és merőleges egyenesek',
    problem: `Adott az $e: 3x - 4y = 12$ egyenes és a $P(2; -1)$ pont. Írd fel a $P$ ponton átmenő, $e$-vel **párhuzamos** ($p$) és $e$-re **merőleges** ($m$) egyenes egyenletét!`,
    figure: <ParallelPerpendicularFigure maxWidth={480} />,
    steps: [
      {
        text: `Az $e$ egyenes normálvektora $\\mathbf{n}_e(3; -4)$. A párhuzamos $p$ egyenesnek ugyanez a normálvektora, így a bal oldal változatlan, csak $P(2; -1)$-et kell behelyettesíteni:
$$
p: 3x - 4y = 3 \\cdot 2 - 4 \\cdot (-1) = 6 + 4 = 10 \\quad \\Longrightarrow \\quad p: 3x - 4y = 10.
$$`,
      },
      {
        text: `A merőleges $m$ egyenes normálvektora merőleges $\\mathbf{n}_e(3; -4)$-re, tehát $\\mathbf{n}_m(4; 3)$. Behelyettesítve $P(2; -1)$-et:
$$
m: 4x + 3y = 4 \\cdot 2 + 3 \\cdot (-1) = 8 - 3 = 5 \\quad \\Longrightarrow \\quad m: 4x + 3y = 5.
$$`,
      },
      {
        text: `Ellenőrzés meredekségekkel: $m_e = m_p = \\frac{3}{4}$, $m_m = -\\frac{4}{3}$, szorzatuk $\\frac{3}{4} \\cdot \\left(-\\frac{4}{3}\\right) = -1$.`,
      },
    ],
    answer: `Párhuzamos: $p: 3x - 4y = 10$; merőleges: $m: 4x + 3y = 5$.`,
  },

  {
    type: 'example',
    title: 'Két egyenes metszéspontja egyenletrendszerrel',
    difficulty: 2,
    basedOn: 'Két egyenes kölcsönös helyzete és metszéspontja',
    problem: `Határozd meg az $e_1: 2x + 3y = 13$ és az $e_2: x - 2y = -4$ egyenesek metszéspontjának koordinátáit!`,
    figure: <LineIntersectionFigure maxWidth={480} />,
    steps: [
      {
        text: `A második egyenletből $x$ egyszerűen kifejezhető:
$$
x = 2y - 4.
$$`,
      },
      {
        text: `Ezt az első egyenletbe helyettesítve:
$$
2(2y - 4) + 3y = 13 \\implies 4y - 8 + 3y = 13 \\implies 7y = 21 \\implies y = 3.
$$`,
      },
      {
        text: `Visszahelyettesítve: $x = 2 \\cdot 3 - 4 = 2$.
*(Ellenőrzés: $2 \\cdot 2 + 3 \\cdot 3 = 13$ és $2 - 2 \\cdot 3 = -4$, mindkét egyenlet teljesül!)*`,
      },
    ],
    answer: `A metszéspont: $M(2; 3)$.`,
  },

  {
    type: 'example',
    title: 'Háromszög magasságvonala, oldalfelező merőlegese és súlyvonala',
    difficulty: 2,
    basedOn: 'Háromszög nevezetes egyenesei koordinátákkal',
    problem: `Egy háromszög csúcsai $A(-1; 1)$, $B(5; 3)$ és $C(2; 6)$. Írd fel a $C$-ből induló magasságvonal ($m_c$), az $AB$ oldalfelező merőlegese ($f_{AB}$) és a $C$-ből induló súlyvonal ($s_c$) egyenletét!`,
    figure: <TriangleLinesFigure maxWidth={480} />,
    steps: [
      {
        text: `Számítsuk ki az $\\overrightarrow{AB}$ vektort és az $AB$ oldal $F_{AB}$ felezőpontját:
$$
\\overrightarrow{AB} = (5 - (-1);\\ 3 - 1) = (6; 2) \\parallel (3; 1), \\qquad F_{AB}\\left(\\frac{-1 + 5}{2};\\ \\frac{1 + 3}{2}\\right) = F_{AB}(2; 2).
$$`,
      },
      {
        text: `A magasságvonal ($m_c$) merőleges $AB$-re, tehát normálvektora $\\mathbf{n}(3; 1)$, és átmegy $C(2; 6)$-on:
$$
m_c: 3x + y = 3 \\cdot 2 + 6 = 12 \\quad \\Longrightarrow \\quad 3x + y = 12.
$$`,
      },
      {
        text: `Az $AB$ oldalfelező merőlegesének ($f_{AB}$) normálvektora szintén $\\mathbf{n}(3; 1)$, és átmegy $F_{AB}(2; 2)$-n:
$$
f_{AB}: 3x + y = 3 \\cdot 2 + 2 = 8 \\quad \\Longrightarrow \\quad 3x + y = 8.
$$`,
      },
      {
        text: `A $C$-ből induló súlyvonal ($s_c$) átmegy $C(2; 6)$-on és $F_{AB}(2; 2)$-n. Mivel a két pont $x$-koordinátája megegyezik ($x = 2$), a súlyvonal függőleges egyenes:
$$
s_c: x = 2.
$$`,
      },
    ],
    answer: `$m_c: 3x + y = 12$, $f_{AB}: 3x + y = 8$, $s_c: x = 2$.`,
  },

  {
    type: 'example',
    title: 'Háromszög körülírt körének középpontja és sugara',
    difficulty: 3,
    basedOn: 'Háromszög nevezetes egyenesei koordinátákkal',
    problem: `Határozd meg az $A(0; 0)$, $B(6; 0)$ és $C(2; 4)$ csúcsú háromszög körülírt körének $O$ középpontját és $R$ sugarát!`,
    steps: [
      {
        text: `Az $O$ középpont az oldalfelező merőlegesek metszéspontja. Először írjuk fel az $AB$ oldalfelező merőlegesét ($f_{AB}$):
$F_{AB}(3; 0)$, $\\overrightarrow{AB} = (6; 0) \\parallel (1; 0)$, tehát $f_{AB}$ függőleges egyenes:
$$
f_{AB}: x = 3.
$$`,
      },
      {
        text: `Most írjuk fel az $AC$ oldalfelező merőlegesét ($f_{AC}$):
$F_{AC}(1; 2)$, $\\overrightarrow{AC} = (2; 4) \\parallel (1; 2)$. Ez a normálvektor, így:
$$
f_{AC}: x + 2y = 1 + 2 \\cdot 2 = 5 \\quad \\Longrightarrow \\quad x + 2y = 5.
$$`,
      },
      {
        text: `A két oldalfelező merőleges metszéspontja ($x = 3$ behelyettesítésével):
$$
3 + 2y = 5 \\implies y = 1 \\quad \\Longrightarrow \\quad O(3; 1).
$$`,
      },
      {
        text: `A körülírt kör sugara az $OA$ távolság:
$$
R = OA = \\sqrt{(3 - 0)^2 + (1 - 0)^2} = \\sqrt{9 + 1} = \\sqrt{10}.
$$
*(Ellenőrzés: $OB = \\sqrt{3^2 + (-1)^2} = \\sqrt{10}$ és $OC = \\sqrt{(-1)^2 + 3^2} = \\sqrt{10}$, mindhárom csúcs egyenlő távol van $O$-tól!)*`,
      },
    ],
    answer: `$O(3; 1)$ és $R = \\sqrt{10}$.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Két egyenes hajlásszöge normálvektorokkal',
    difficulty: 2,
    basedOn: 'Két egyenes hajlásszöge',
    problem: `Számítsd ki az $e_1: 2x - y = 3$ és az $e_2: x + 3y = 7$ egyenesek hajlásszögét tizedfokra kerekítve!`,
    figure: <AngleBetweenLinesFigure maxWidth={480} />,
    steps: [
      {
        text: `Leolvassuk a két egyenes normálvektorát és kiszámítjuk a hosszukat:
$$
\\mathbf{n}_1(2; -1), \\quad |\\mathbf{n}_1| = \\sqrt{2^2 + (-1)^2} = \\sqrt{5}; \\qquad
\\mathbf{n}_2(1; 3), \\quad |\\mathbf{n}_2| = \\sqrt{1^2 + 3^2} = \\sqrt{10}.
$$`,
      },
      {
        text: `A normálvektorok skaláris szorzata:
$$
\\mathbf{n}_1 \\cdot \\mathbf{n}_2 = 2 \\cdot 1 + (-1) \\cdot 3 = 2 - 3 = -1.
$$`,
      },
      {
        text: `A hajlásszög koszinusza (abszolútértékkel, hogy $0^\\circ \\le \\varphi \\le 90^\\circ$ legyen):
$$
\\cos\\varphi = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{|\\mathbf{n}_1| \\cdot |\\mathbf{n}_2|} = \\frac{|-1|}{\\sqrt{5} \\cdot \\sqrt{10}} = \\frac{1}{\\sqrt{50}} = \\frac{\\sqrt{2}}{10} \\approx 0{,}1414.
$$
Innen $\\varphi \\approx 81{,}87^\\circ \\approx 81{,}9^\\circ$.`,
      },
    ],
    answer: `A két egyenes hajlásszöge $\\varphi \\approx 81{,}9^\\circ$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Két metsző egyenes szögfelező egyenesei',
    difficulty: 2,
    basedOn: 'Szögfelező egyenesek és ponthalmazok egyenlete',
    problem: `Írd fel a $3x - 4y + 2 = 0$ és a $4x + 3y - 6 = 0$ egyenesektől egyenlő távolságra lévő pontok halmazának (szögfelező egyenespárjának) egyenletét!`,
    steps: [
      {
        text: `A $P(x; y)$ pont egyenlő távolságra van a két egyenestől:
$$
\\frac{|3x - 4y + 2|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|4x + 3y - 6|}{\\sqrt{4^2 + 3^2}}.
$$
Mivel mindkét nevező $\\sqrt{25} = 5$, egyszerűsíthetünk $5$-tel:
$$
|3x - 4y + 2| = |4x + 3y - 6|.
$$`,
      },
      {
        text: `Az abszolútérték két egyenesre bontja a ponthalmazt:
- **1. eset ($+$ előjel):** $3x - 4y + 2 = 4x + 3y - 6 \\implies x + 7y = 8$.
- **2. eset ($-$ előjel):** $3x - 4y + 2 = -4x - 3y + 6 \\implies 7x - y = 4$.`,
      },
      {
        text: `Ellenőrzés: a két szögfelező normálvektora $(1; 7)$ és $(7; -1)$, skaláris szorzatuk $1 \\cdot 7 + 7 \\cdot (-1) = 0$, tehát valóban merőlegesek egymásra.`,
      },
    ],
    answer: `A két szögfelező egyenes: $s_1: x + 7y = 8$ és $s_2: 7x - y = 4$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Pont tükörképe egyenesre paraméteres egyenlettel',
    difficulty: 3,
    basedOn: 'Paraméteres egyenesegyenlet és pont tükörképe egyenesre',
    problem: `Határozd meg a $P(5; 1)$ pont tükörképét ($P'$) az $e: x + 2y = 2$ egyenesre!`,
    figure: <PointReflectionLineFigure maxWidth={480} />,
    steps: [
      {
        text: `Az $e$ egyenes normálvektora $\\mathbf{n}_e(1; 2)$, amely a $P$-ből $e$-re bocsátott $m$ merőleges egyenes **irányvektora**. Így $m$ paraméteres egyenlete:
$$
x = 5 + t, \\qquad y = 1 + 2t \\qquad (t \\in \\mathbb{R}).
$$`,
      },
      {
        text: `A $T = e \\cap m$ talppontot úgy kapjuk, hogy $x$-et és $y$-t behelyettesítjük $e$ egyenletébe:
$$
(5 + t) + 2(1 + 2t) = 2 \\implies 7 + 5t = 2 \\implies 5t = -5 \\implies t = -1.
$$
Innen a talppont: $T(5 + (-1);\\ 1 + 2 \\cdot (-1)) = T(4; -1)$.`,
      },
      {
        text: `Mivel $T$ a $PP'$ szakasz felezőpontja, a tükörkép:
$$
P' = 2T - P = (2 \\cdot 4 - 5;\\ 2 \\cdot (-1) - 1) = (3; -3).
$$
*(Ellenőrzés: $P$ és $P'$ felezőpontja $(4; -1) \\in e$, és $\\overrightarrow{PP'} = (-2; -4) \\parallel \\mathbf{n}_e(1; 2)$.)*`,
      },
    ],
    answer: `A tükörkép koordinátái: $P'(3; -3)$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Adott egyenessel 45°-os szöget bezáró egyenesek adott ponton át',
    difficulty: 3,
    basedOn: 'Két egyenes hajlásszöge',
    problem: `Írd fel annak a két egyenesnek az egyenletét, amely átmegy a $P(1; 2)$ ponton, és $45^\\circ$-os szöget zár be az $e: 3x - y = 1$ egyenessel!`,
    steps: [
      {
        text: `Az $e$ egyenes meredeksége $m_1 = 3$. Keressük a $P(1; 2)$-n átmenő egyenes $m$ meredekségét a tangens-képlettel ($\\operatorname{tg} 45^\\circ = 1$):
$$
\\left|\\frac{m - 3}{1 + 3m}\\right| = 1.
$$`,
      },
      {
        text: `Oldjuk meg mindkét előjelű esetet:
- **1. eset:** $\\frac{m - 3}{1 + 3m} = 1 \\implies m - 3 = 1 + 3m \\implies -2m = 4 \\implies m = -2$.
  Egyenes: $y - 2 = -2(x - 1) \\implies y = -2x + 4$ (vagy $2x + y = 4$).
- **2. eset:** $\\frac{m - 3}{1 + 3m} = -1 \\implies m - 3 = -1 - 3m \\implies 4m = 2 \\implies m = \\frac{1}{2}$.
  Egyenes: $y - 2 = \\frac{1}{2}(x - 1) \\implies x - 2y = -3$.`,
      },
      {
        text: `Ellenőrzés: a két keresett egyenes meredekségének szorzata $(-2) \\cdot \\frac{1}{2} = -1$, tehát merőlegesek egymásra (ahogyan két, ugyanahhoz az egyeneshez $\\pm 45^\\circ$-kal forgatott egyenesnek lennie kell!).`,
      },
    ],
    answer: `A két keresett egyenes: $2x + y = 4$ és $x - 2y = -3$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Irányvektor és normálvektor összekeverése az Ax + By = C egyenletben',
    wrong: `Ha az egyenes irányvektora $\\mathbf{v}(3; -2)$ és átmegy $P(1; 4)$-en, akkor egyenlete $3x - 2y = 3 \\cdot 1 - 2 \\cdot 4 = -5$.`,
    why: `Az $Ax + By = C$ egyenletben az $x$ és $y$ együtthatói a **normálvektor** koordinátái, nem az irányvektoréi! A fenti egyenlet a $\\mathbf{v}$-re merőleges egyenest adja meg.`,
    right: `Először válts át normálvektorra: $\\mathbf{v}(3; -2) \\implies \\mathbf{n}(2; 3)$, így az egyenlet $2x + 3y = 2 \\cdot 1 + 3 \\cdot 4 = 14$.`,
  },
  {
    type: 'mistake',
    title: 'Meredekség fordított hányadosa (v₁/v₂ helyett v₂/v₁)',
    wrong: `A $\\mathbf{v}(3; 6)$ irányvektorú egyenes meredeksége $m = \\frac{3}{6} = \\frac{1}{2}$.`,
    why: `A meredekség mindig az $y$-változás és az $x$-változás hányadosa ($\\frac{\\Delta y}{\\Delta x} = \\frac{v_2}{v_1}$), nem fordítva!`,
    right: `$m = \\frac{v_2}{v_1} = \\frac{6}{3} = 2$.`,
  },
  {
    type: 'mistake',
    title: 'Függőleges egyenesnél meredekség keresése',
    wrong: `Az $A(4; 1)$ és $B(4; 7)$ pontokon átmenő egyenes meredeksége $m = \\frac{7 - 1}{4 - 4} = 0$, ezért $y = 4$.`,
    why: `Nullával nem szabad osztani! Mivel mindkét pont $x$-koordinátája $4$, az egyenes **függőleges**, nincs meredeksége, és egyenletében csak $x$ szerepel.`,
    right: `Az $A(4; 1)$ és $B(4; 7)$ pontokon átmenő egyenes függőleges, egyenlete $x = 4$.`,
  },
  {
    type: 'mistake',
    title: 'Merőleges egyenes meredekségénél hiányzó mínuszjel vagy reciprok',
    wrong: `Az $y = 2x + 1$ egyenesre merőleges egyenes meredeksége $m_2 = -2$ (vagy $m_2 = \\frac{1}{2}$).`,
    why: `Merőlegességhez a meredekségek szorzatának $-1$-nek kell lennie ($m_1 \\cdot m_2 = -1$): a reciprokot **és** az ellentett előjelet is meg kell venni egyszerre!`,
    right: `$m_1 = 2$ esetén a merőleges meredeksége $m_2 = -\\frac{1}{2}$ (hiszen $2 \\cdot \\left(-\\frac{1}{2}\\right) = -1$).`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Két egyenes hajlásszögénél tompaszög megadása hegyesszög helyett',
    wrong: `A normálvektorokból $\\cos\\varphi = \\frac{\\mathbf{n}_1 \\cdot \\mathbf{n}_2}{|\\mathbf{n}_1||\\mathbf{n}_2|} = -0{,}5$, ezért a két egyenes hajlásszöge $120^\\circ$.`,
    why: `Két egyenes hajlásszöge definíció szerint **mindig hegyesszög vagy derékszög** ($0^\\circ \\le \\varphi \\le 90^\\circ$), ezért a skaláris szorzat **abszolútértékét** kell venni!`,
    right: `$\\cos\\varphi = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{|\\mathbf{n}_1||\\mathbf{n}_2|} = 0{,}5 \\implies \\varphi = 60^\\circ$ (a $120^\\circ$ kiegészítő szöge).`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat (2 KOZEP + 2 EMELT) ─
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Két ponton átmenő és rá merőleges egyenes',
    points: 4,
    problem: `Adott a síkban az $A(-2; 1)$, a $B(4; 5)$ és a $P(3; 0)$ pont.
a) Írd fel az $A$ és $B$ pontokon átmenő egyenes egyenletét!
b) Írd fel annak az egyenesnek az egyenletét, amely átmegy a $P$ ponton, és merőleges az $AB$ egyenesre!`,
    steps: [
      {
        text: `**a)** Az $AB$ egyenes irányvektora:
$$
\\mathbf{v} = \\overrightarrow{AB} = (4 - (-2);\\ 5 - 1) = (6; 4) \\parallel (3; 2).
$$
Normálvektora $\\mathbf{n}(2; -3)$. Behelyettesítve $A(-2; 1)$-et:
$$
2x - 3y = 2 \\cdot (-2) - 3 \\cdot 1 = -7 \\quad \\Longrightarrow \\quad 2x - 3y = -7.
$$`,
      },
      {
        text: `**b)** Az $AB$-re merőleges egyenes normálvektora éppen az $AB$ irányvektora, azaz $\\mathbf{n}_\\perp(3; 2)$. Behelyettesítve $P(3; 0)$-t:
$$
3x + 2y = 3 \\cdot 3 + 2 \\cdot 0 = 9 \\quad \\Longrightarrow \\quad 3x + 2y = 9.
$$`,
      },
    ],
    answer: `a) $2x - 3y = -7$. b) $3x + 2y = 9$.`,
    scoring: [
      'a) Az $\\overrightarrow{AB}$ irányvektor (vagy meredekség $m = \\frac{2}{3}$) kiszámítása: **1 pont**; az egyenes egyenlete ($2x - 3y = -7$ vagy $y = \\frac{2}{3}x + \\frac{7}{3}$): **1 pont**.',
      'b) A merőleges normálvektorának (vagy $m_\\perp = -\\frac{3}{2}$ meredekségének) megadása: **1 pont**; az egyenes egyenlete ($3x + 2y = 9$): **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Háromszög nevezetes egyenesei és területe',
    points: 12,
    problem: `Az $ABC$ háromszög csúcsai $A(-2; 0)$, $B(4; 2)$ és $C(1; 5)$.
a) Írd fel az $AB$ oldalegyenes és az $AB$ oldalfelező merőlegese ($f_{AB}$) egyenletét!
b) Írd fel a $C$ csúcsból induló magasságvonal ($m_c$) egyenletét, és határozd meg a magasságvonal $T_c$ talppontjának koordinátáit!
c) Számítsd ki az $ABC$ háromszög területét!`,
    steps: [
      {
        text: `**a)** $\\overrightarrow{AB} = (6; 2) \\parallel (3; 1)$.
- Az $AB$ egyenes normálvektora $\\mathbf{n}_{AB}(1; -3)$, $A(-2; 0)$-n át:
$$
AB: x - 3y = -2.
$$
- Az $AB$ oldal felezőpontja $F_{AB}\\left(\\frac{-2 + 4}{2};\\ \\frac{0 + 2}{2}\\right) = (1; 1)$. Az $f_{AB}$ normálvektora $(3; 1)$, így:
$$
f_{AB}: 3x + y = 3 \\cdot 1 + 1 = 4 \\quad \\Longrightarrow \\quad 3x + y = 4.
$$`,
      },
      {
        text: `**b)** A $C(1; 5)$-ből induló magasságvonal normálvektora szintén $(3; 1)$:
$$
m_c: 3x + y = 3 \\cdot 1 + 5 = 8 \\quad \\Longrightarrow \\quad 3x + y = 8.
$$
A $T_c$ talppont az $AB$ és $m_c$ metszéspontja. Az $AB$ egyenletéből $x = 3y - 2$, ezt $m_c$-be írva:
$$
3(3y - 2) + y = 8 \\implies 10y = 14 \\implies y = 1{,}4, \\qquad x = 3 \\cdot 1{,}4 - 2 = 2{,}2.
$$
Tehát $T_c(2{,}2; 1{,}4)$.`,
      },
      {
        text: `**c)** Az $AB$ oldal hossza és a $CT_c$ magasság:
$$
AB = \\sqrt{6^2 + 2^2} = \\sqrt{40} = 2\\sqrt{10},
$$
$$
m_c = CT_c = \\sqrt{(2{,}2 - 1)^2 + (1{,}4 - 5)^2} = \\sqrt{1{,}44 + 12{,}96} = \\sqrt{14{,}4} = \\frac{6\\sqrt{10}}{5}.
$$
A háromszög területe:
$$
T = \\frac{AB \\cdot m_c}{2} = \\frac{2\\sqrt{10} \\cdot \\frac{6\\sqrt{10}}{5}}{2} = \\frac{60}{5} = 12.
$$`,
      },
    ],
    answer: `a) $AB: x - 3y = -2$, $f_{AB}: 3x + y = 4$. b) $m_c: 3x + y = 8$, $T_c(2{,}2; 1{,}4)$. c) $T = 12$.`,
    scoring: [
      'a) Az $AB$ oldalegyenes ($x - 3y = -2$): **2 pont**; $F_{AB}(1; 1)$ és $f_{AB}: 3x + y = 4$: **2 pont**.',
      'b) $m_c: 3x + y = 8$: **2 pont**; az egyenletrendszer megoldása és $T_c(2{,}2; 1{,}4)$: **3 pont**.',
      'c) $AB = 2\\sqrt{10}$ és $CT_c = \\sqrt{14{,}4}$: **2 pont**; $T = 12$: **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Két egyenes hajlásszöge, pont tükörképe és terület',
    points: 14,
    problem: `Adott az $e_1: x - 2y = -1$ és az $e_2: 3x - y = 7$ egyenes, valamint a $P(3; 7)$ pont.
a) Határozd meg az $e_1$ és $e_2$ egyenesek $A$ metszéspontját és $\\varphi$ hajlásszögét!
b) Számítsd ki a $P$ pont távolságát az $e_1$ egyenestől, és határozd meg $P$-nek az $e_1$-re vett $P'$ tükörképét!
c) Számítsd ki az $APP'$ háromszög területét!`,
    steps: [
      {
        text: `**a)** Az $e_1$-ből $x = 2y - 1$. Behelyettesítve $e_2$-be:
$$
3(2y - 1) - y = 7 \\implies 5y = 10 \\implies y = 2, \\qquad x = 3 \\quad \\Longrightarrow \\quad A(3; 2).
$$
A normálvektorok $\\mathbf{n}_1(1; -2)$ ($|\\mathbf{n}_1| = \\sqrt{5}$) és $\\mathbf{n}_2(3; -1)$ ($|\\mathbf{n}_2| = \\sqrt{10}$):
$$
\\cos\\varphi = \\frac{|1 \\cdot 3 + (-2) \\cdot (-1)|}{\\sqrt{5} \\cdot \\sqrt{10}} = \\frac{5}{5\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\quad \\Longrightarrow \\quad \\varphi = 45^\\circ.
$$`,
      },
      {
        text: `**b)** Az $e_1$ nullára rendezett alakja $x - 2y + 1 = 0$. A Hesse-képlettel:
$$
d(P; e_1) = \\frac{|3 - 2 \\cdot 7 + 1|}{\\sqrt{1^2 + (-2)^2}} = \\frac{|-10|}{\\sqrt{5}} = 2\\sqrt{5}.
$$
A $P$-ből $e_1$-re bocsátott merőleges paraméteres egyenlete ($\\mathbf{n}_1(1; -2)$ irányban): $x = 3 + t$, $y = 7 - 2t$.
Behelyettesítve $e_1$-be:
$$
(3 + t) - 2(7 - 2t) = -1 \\implies 5t - 11 = -1 \\implies t = 2.
$$
A talppont $T(5; 3)$, a tükörkép:
$$
P' = 2T - P = (2 \\cdot 5 - 3;\\ 2 \\cdot 3 - 7) = (7; -1).
$$`,
      },
      {
        text: `**c)** Mivel $A \\in e_1$ és $T \\in e_1$, az $AT$ szakasz merőleges a $PP'$ szakaszra, így $AT$ az $APP'$ háromszög $PP'$ oldalhoz tartozó magassága:
$$
PP' = 2 \\cdot d(P; e_1) = 4\\sqrt{5}, \\qquad AT = \\sqrt{(5 - 3)^2 + (3 - 2)^2} = \\sqrt{5}.
$$
A terület:
$$
T_{\\triangle APP'} = \\frac{PP' \\cdot AT}{2} = \\frac{4\\sqrt{5} \\cdot \\sqrt{5}}{2} = 10.
$$`,
      },
    ],
    answer: `a) $A(3; 2)$, $\\varphi = 45^\\circ$. b) $d = 2\\sqrt{5}$, $P'(7; -1)$. c) $T = 10$.`,
    scoring: [
      'a) $A(3; 2)$ metszéspont: **2 pont**; $\\cos\\varphi = \\frac{\\sqrt{2}}{2}$ és $\\varphi = 45^\\circ$: **3 pont**.',
      `b) $d(P; e_1) = 2\\sqrt{5}$: **2 pont**; talppont $T(5; 3)$: **2 pont**; tükörkép $P'(7; -1)$: **2 pont**.`,
      `c) $PP' = 4\\sqrt{5}$ és $AT = \\sqrt{5}$ felismerése (vagy vektoros területképlet): **2 pont**; $T = 10$: **1 pont**.`,
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Ponthalmaz és paraméteres egyenessereg',
    points: 15,
    problem: `Adott az $A(-1; 2)$ és a $B(5; 4)$ pont, valamint az $e_k: (k + 1)x + (2k - 3)y = 5k$ egyenessereg ($k \\in \\mathbb{R}$).
a) Írd fel az $A$ és $B$ pontoktól egyenlő távolságra lévő pontok halmazának ($f$) egyenletét!
b) Határozd meg $k$ értékét úgy, hogy az $e_k$ egyenes párhuzamos legyen $f$-fel, illetve úgy, hogy merőleges legyen $f$-re!
c) Igazold, hogy az $e_k$ egyenessereg minden egyenese átmegy egy közös $Q$ fixponton, és határozd meg $Q$ koordinátáit!`,
    steps: [
      {
        text: `**a)** Az $A$ és $B$ pontoktól egyenlő távolságra lévő pontok halmaza az $AB$ szakasz felezőmerőlegese ($f$):
$$
F_{AB}\\left(\\frac{-1 + 5}{2};\\ \\frac{2 + 4}{2}\\right) = (2; 3), \\qquad \\overrightarrow{AB} = (6; 2) \\parallel (3; 1).
$$
A normálvektor $(3; 1)$, $F_{AB}(2; 3)$-at behelyettesítve:
$$
f: 3x + y = 3 \\cdot 2 + 3 = 9 \\quad \\Longrightarrow \\quad f: 3x + y = 9.
$$`,
      },
      {
        text: `**b)** Az $f$ normálvektora $\\mathbf{n}_f(3; 1)$, az $e_k$ normálvektora $\\mathbf{n}_k(k + 1;\\ 2k - 3)$.
- **Párhuzamosság** ($\\mathbf{n}_k \\parallel \\mathbf{n}_f$):
$$
\\frac{k + 1}{3} = \\frac{2k - 3}{1} \\implies k + 1 = 6k - 9 \\implies 5k = 10 \\implies k = 2.
$$
*(Ellenőrzés: $e_2: 3x + y = 10$, valóban párhuzamos $f$-fel és nem esik egybe vele.)*
- **Merőlegesség** ($\\mathbf{n}_k \\cdot \\mathbf{n}_f = 0$):
$$
3(k + 1) + 1 \\cdot (2k - 3) = 0 \\implies 3k + 3 + 2k - 3 = 0 \\implies 5k = 0 \\implies k = 0.
$$
*(Ellenőrzés: $e_0: x - 3y = 0$, valóban merőleges $3x + y = 9$-re.)*`,
      },
      {
        text: `**c)** Rendezzük az $e_k$ egyenletét $k$ szerint:
$$
kx + x + 2ky - 3y - 5k = 0 \\quad \\Longleftrightarrow \\quad k(x + 2y - 5) + (x - 3y) = 0.
$$
Ez akkor és csak akkor teljesül **minden** $k \\in \\mathbb{R}$ esetén, ha a $k$ együtthatója és a $k$-tól független tag is nulla:
$$
\\begin{cases} x + 2y = 5 \\\\ x - 3y = 0 \\end{cases}
$$
A másodikból $x = 3y$, az elsőbe írva $5y = 5 \\implies y = 1$, $x = 3$.
Ellenőrzés: $(k + 1) \\cdot 3 + (2k - 3) \\cdot 1 = 3k + 3 + 2k - 3 = 5k$ minden $k \\in \\mathbb{R}$-re azonosság! Tehát a közös fixpont $Q(3; 1)$.`,
      },
    ],
    answer: `a) $f: 3x + y = 9$. b) Párhuzamos: $k = 2$; merőleges: $k = 0$. c) A közös fixpont $Q(3; 1)$.`,
    scoring: [
      'a) A felezőmerőleges felismerése (vagy $PA^2 = PB^2$ felírása): **2 pont**; $f: 3x + y = 9$: **2 pont**.',
      'b) Párhuzamossági feltétel és $k = 2$: **3 pont**; merőlegességi feltétel és $k = 0$: **3 pont**.',
      'c) $k$ szerinti rendezés és a két egyenlet felírása: **2 pont**; $Q(3; 1)$ kiszámítása: **2 pont**; visszahelyettesítéses ellenőrzés: **1 pont**.',
    ],
  },
];
