import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CuboidDiagonalsFigure,
  DihedralAngleFigure,
  LinePlaneAngleFigure,
  PyramidEdgeAngleFigure,
  SkewLinesDistanceFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.1 Térelemek, szögek és távolságok a térben – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const terelemekExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Kocka éleinek és lapátlójának kölcsönös helyzete',
    difficulty: 1,
    basedOn: 'Két egyenes kölcsönös helyzete a térben',
    problem: `Az $ABCDEFGH$ kockában ($ABCD$ az alsó, $EFGH$ a felső lap, ahol $AE, BF, CG, DH$ a függőleges élek):
a) Sorold fel az $AB$ éllel párhuzamos, az azt metsző és a vele kitérő éleket!
b) Hány él kitérő az $AC$ alaplap-átlóval? Sorold fel őket!`,
    steps: [
      {
        text: `**a)** Az $AB$ él irányával megegyező élek (párhuzamosak): $CD$, $EF$ és $HG$ ($3$ él).
Az $AB$ él két végpontjából ($A$ és $B$) induló többi él metszi $AB$-t: $AD$, $AE$, $BC$ és $BF$ ($4$ él).
A kocka összesen $12$ éléből a fennmaradó $12 - 1 - 3 - 4 = 4$ él nem metszi $AB$-t és nem is párhuzamos vele, tehát **kitérő**: $CG$, $DH$, $EH$ és $FG$.`,
      },
      {
        text: `**b)** Vizsgáljuk a kocka $12$ élét az $AC$ átlóhoz képest!
- Az $A$ vagy $C$ csúcsra illeszkedő élek metszik $AC$-t: $AB, AD, AE, CB, CD, CG$ ($6$ él).
- Az $AC$-vel párhuzamos él nincs a kocka élei között (csak az $EG$ lapátló párhuzamos vele).
- A maradék $12 - 6 = 6$ él tehát **kitérő** az $AC$ átlóval: a felső lap négy éle ($EF, FG, GH, HE$) és a $B, D$ csúcsokból induló függőleges élek ($BF, DH$).`,
      },
    ],
    answer: `a) Párhuzamos: $CD, EF, HG$; metsző: $AD, AE, BC, BF$; kitérő: $CG, DH, EH, FG$. b) $6$ él kitérő $AC$-vel: $EF, FG, GH, HE, BF, DH$.`,
  },

  {
    type: 'example',
    title: 'Egyenes merőlegessége síkra téglatestben',
    difficulty: 1,
    basedOn: 'Egyenes és sík kölcsönös helyzete, merőlegesség síkra',
    problem: `Az $ABCDEFGH$ téglatest élei $AB = 6\\text{ cm}$, $BC = 8\\text{ cm}$ és $AE = 5\\text{ cm}$.
a) Indokold meg, miért merőleges az $AE$ él az $ABCD$ alaplapra, és miért merőleges a $BD$ lapátlóra!
b) Számítsd ki az $EC$ testátló hosszát!`,
    steps: [
      {
        text: `**a)** Mivel a téglatest oldallapjai téglalapok, $AE \\perp AB$ és $AE \\perp AD$. Az $AB$ és $AD$ két egymást metsző egyenes az $ABCD$ síkban, ezért a síkra való merőlegesség kritériuma alapján $AE \\perp (ABCD)$.
Mivel $AE$ merőleges az $ABCD$ síkra, merőleges a sík **minden** egyenesére, így a $BD$ lapátlóra is ($AE \\perp BD$, annak ellenére, hogy $AE$ és $BD$ kitérő egyenesek!).`,
      },
      {
        text: `**b)** Mivel $AE \\perp (ABCD)$, teljesül $AE \\perp AC$ is, tehát az $EAC$ háromszög derékszögű az $A$ csúcsnál. Először az $AC$ lapátlót számoljuk ki:
$$
AC = \\sqrt{AB^2 + BC^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ cm}.
$$
Innen az $EAC$ derékszögű háromszögben:
$$
EC = \\sqrt{AC^2 + AE^2} = \\sqrt{10^2 + 5^2} = \\sqrt{125} = 5\\sqrt{5} \\approx 11{,}18\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $AE \\perp AB$ és $AE \\perp AD \\implies AE \\perp (ABCD) \\implies AE \\perp BD$. b) $EC = 5\\sqrt{5} \\approx 11{,}18\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Téglatest lapátlója, testátlója és hajlásszöge az alaplappal',
    difficulty: 1,
    basedOn: 'Kocka és téglatest lapátlója, testátlója és hajlásszögei',
    problem: `Egy téglatest élei $a = 6\\text{ cm}$, $b = 8\\text{ cm}$ és $c = 10\\text{ cm}$. Számítsd ki az alaplap átlóját, a testátló hosszát és a testátló alaplappal bezárt hajlásszögét!`,
    figure: <CuboidDiagonalsFigure maxWidth={480} />,
    steps: [
      {
        text: `Az alaplap téglalap, átlója Pitagorasz-tétellel:
$$
d_1 = \\sqrt{a^2 + b^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}.
$$`,
      },
      {
        text: `A testátló a térbeli Pitagorasz-tétellel:
$$
d = \\sqrt{a^2 + b^2 + c^2} = \\sqrt{d_1^2 + c^2} = \\sqrt{10^2 + 10^2} = \\sqrt{200} = 10\\sqrt{2} \\approx 14{,}14\\text{ cm}.
$$`,
      },
      {
        text: `Az $AG$ testátló merőleges vetülete az $ABCD$ alaplapra az $AC = d_1$ lapátló, így a hajlásszög az $ACG$ derékszögű háromszögben:
$$
\\operatorname{tg}\\alpha = \\frac{c}{d_1} = \\frac{10}{10} = 1 \\quad \\Longrightarrow \\quad \\alpha = 45^\\circ.
$$`,
      },
    ],
    answer: `$d_1 = 10\\text{ cm}$, $d = 10\\sqrt{2} \\approx 14{,}14\\text{ cm}$, $\\alpha = 45^\\circ$.`,
  },

  {
    type: 'example',
    title: 'Kocka testátlójának és lapátlójának hajlásszöge az alaplappal',
    difficulty: 2,
    basedOn: 'Merőleges vetület, egyenes és sík hajlásszöge',
    problem: `Egy $a = 6\\text{ cm}$ élű $ABCDEFGH$ kockában számítsd ki:
a) az $AF$ lapátló és az $ABCD$ alaplap hajlásszögét;
b) az $AG$ testátló és az $ABCD$ alaplap hajlásszögét tizedfokra kerekítve!`,
    figure: <LinePlaneAngleFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Az $AF$ egyenes $A$ pontja benne van az alaplapban, az $F$ pont merőleges vetülete az alaplapra pedig $B$ (mert $FB \\perp (ABCD)$). Így $AF$ vetülete az $AB$ él, a hajlásszög pedig az $ABF$ egyenlő szárú derékszögű háromszögben:
$$
\\operatorname{tg}\\alpha_1 = \\frac{FB}{AB} = \\frac{6}{6} = 1 \\quad \\Longrightarrow \\quad \\alpha_1 = 45^\\circ.
$$`,
      },
      {
        text: `**b)** A $G$ csúcs merőleges vetülete az alaplapra $C$, így az $AG$ testátló vetülete az $AC = 6\\sqrt{2}\\text{ cm}$ lapátló. Az $ACG$ derékszögű háromszögben:
$$
\\operatorname{tg}\\alpha_2 = \\frac{CG}{AC} = \\frac{6}{6\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\approx 0{,}7071 \\quad \\Longrightarrow \\quad \\alpha_2 \\approx 35{,}3^\\circ.
$$
*(Észrevétel: ez az eredmény független a kocka $a$ élhosszától!)*`,
      },
    ],
    answer: `a) $\\alpha_1 = 45^\\circ$. b) $\\alpha_2 \\approx 35{,}3^\\circ$.`,
  },

  {
    type: 'example',
    title: 'Szabályos négyoldalú gúla magassága és oldalélének hajlásszöge',
    difficulty: 2,
    basedOn: 'Gúla oldalélének hajlásszöge az alaplappal',
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 10\\text{ cm}$, oldaléle $b = 13\\text{ cm}$. Számítsd ki a gúla magasságát és az oldalél alaplappal bezárt hajlásszögét tizedfokra kerekítve!`,
    figure: <PyramidEdgeAngleFigure maxWidth={480} />,
    steps: [
      {
        text: `Az alaplap $a = 10\\text{ cm}$ oldalú négyzet, átlója $d = 10\\sqrt{2}\\text{ cm}$, félátlója tehát:
$$
R = AT = \\frac{d}{2} = 5\\sqrt{2}\\text{ cm} \\approx 7{,}07\\text{ cm}.
$$`,
      },
      {
        text: `Az $ATM$ derékszögű háromszögben ($MT \\perp (ABCD)$) a gúla magassága Pitagorasz-tétellel:
$$
m = \\sqrt{b^2 - R^2} = \\sqrt{13^2 - (5\\sqrt{2})^2} = \\sqrt{169 - 50} = \\sqrt{119} \\approx 10{,}91\\text{ cm}.
$$`,
      },
      {
        text: `Az $MA$ oldalél merőleges vetülete az alaplapra $AT = R$, így a keresett $\\alpha = MAT\\sphericalangle$ hajlásszögre:
$$
\\cos\\alpha = \\frac{R}{b} = \\frac{5\\sqrt{2}}{13} \\approx 0{,}5439 \\quad \\Longrightarrow \\quad \\alpha \\approx 57{,}0^\\circ.
$$`,
      },
    ],
    answer: `$m = \\sqrt{119} \\approx 10{,}91\\text{ cm}$, $\\alpha \\approx 57{,}0^\\circ$.`,
  },

  {
    type: 'example',
    title: 'Téglatest éleinek meghatározása testátlóból és hajlásszögekből',
    difficulty: 2,
    basedOn: 'Kocka és téglatest lapátlója, testátlója és hajlásszögei',
    problem: `Egy téglatest testátlója $d = 20\\text{ cm}$. A testátló az alaplappal $30^\\circ$-os, az egyik oldallappal $45^\\circ$-os szöget zár be. Határozd meg a téglatest éleinek pontos hosszát!`,
    steps: [
      {
        text: `Legyenek a téglatest élei $a, b, c$, ahol $c$ az alaplapra merőleges magasság. Mivel a testátló az alaplappal $\\alpha = 30^\\circ$-os szöget zár be:
$$
\\sin 30^\\circ = \\frac{c}{d} \\quad \\Longrightarrow \\quad c = 20 \\cdot \\frac{1}{2} = 10\\text{ cm}.
$$`,
      },
      {
        text: `Hasonlóan, az $ac$ oldallapra merőleges $b$ élre a $\\beta = 45^\\circ$-os hajlásszögből:
$$
\\sin 45^\\circ = \\frac{b}{d} \\quad \\Longrightarrow \\quad b = 20 \\cdot \\frac{\\sqrt{2}}{2} = 10\\sqrt{2}\\text{ cm}.
$$`,
      },
      {
        text: `A harmadik $a$ élt a $d^2 = a^2 + b^2 + c^2$ összefüggésből kapjuk:
$$
a = \\sqrt{d^2 - b^2 - c^2} = \\sqrt{20^2 - (10\\sqrt{2})^2 - 10^2} = \\sqrt{400 - 200 - 100} = \\sqrt{100} = 10\\text{ cm}.
$$`,
      },
    ],
    answer: `A téglatest élei $a = 10\\text{ cm}$, $b = 10\\sqrt{2}\\text{ cm}$ és $c = 10\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Két párhuzamos sík közötti szakasz vetülete és hajlásszöge',
    difficulty: 2,
    basedOn: 'Két sík kölcsönös helyzete a térben',
    problem: `Két párhuzamos sík ($S_1 \\parallel S_2$) távolsága $12\\text{ cm}$. Egy $15\\text{ cm}$ hosszú $AB$ szakasz egyik végpontja az $S_1$, másik végpontja az $S_2$ síkban fekszik.
a) Mekkora az $AB$ szakasz merőleges vetülete az $S_1$ síkra?
b) Mekkora szöget zár be az $AB$ egyenes az $S_1$ síkkal?`,
    steps: [
      {
        text: `**a)** Legyen $A \\in S_1$ és $B \\in S_2$, a $B$ pont merőleges vetülete $S_1$-re pedig $T$. Ekkor $BT$ a két párhuzamos sík távolsága, azaz $BT = 12\\text{ cm}$, az $AT$ szakasz pedig az $AB$ merőleges vetülete. Az $ATB$ derékszögű háromszögben:
$$
AT = \\sqrt{AB^2 - BT^2} = \\sqrt{15^2 - 12^2} = \\sqrt{225 - 144} = \\sqrt{81} = 9\\text{ cm}.
$$`,
      },
      {
        text: `**b)** Az $AB$ egyenes és az $S_1$ sík hajlásszöge $\\varphi = BAT\\sphericalangle$:
$$
\\sin\\varphi = \\frac{BT}{AB} = \\frac{12}{15} = 0{,}8 \\quad \\Longrightarrow \\quad \\varphi \\approx 53{,}1^\\circ.
$$`,
      },
    ],
    answer: `a) $9\\text{ cm}$. b) $\\varphi \\approx 53{,}1^\\circ$.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Téglatest átlós síkmetszetének hajlásszöge az alaplappal',
    difficulty: 2,
    basedOn: 'Két sík hajlásszöge (lapszög)',
    problem: `Az $ABCDEFGH$ téglatest élei $AB = 6\\text{ cm}$, $BC = 8\\text{ cm}$ és $CG = 6\\text{ cm}$. Számítsd ki az $ABGH$ átlós sík és az $ABCD$ alaplap hajlásszögét tizedfokra kerekítve!`,
    figure: <DihedralAngleFigure maxWidth={480} />,
    steps: [
      {
        text: `A két sík ($ABGH$ és $ABCD$) közös metszésvonala az $AB$ egyenes. A lapszöghöz mindkét síkban merőlegest kell állítanunk az $AB$ metszésvonalra.`,
      },
      {
        text: `Mivel $AB \\perp BC$ és $AB \\perp BF$, ezért $AB \\perp (BCGF)$, vagyis a $BCGF$ oldallap minden egyenese merőleges $AB$-re! Így a $B$ pontban $BC \\perp AB$ (az $ABCD$ síkban) és $BG \\perp AB$ (az $ABGH$ síkban).`,
      },
      {
        text: `A keresett lapszög tehát a $CBG\\sphericalangle = \\varphi$ szög a $BCG$ derékszögű háromszögben:
$$
\\operatorname{tg}\\varphi = \\frac{CG}{BC} = \\frac{6}{8} = 0{,}75 \\quad \\Longrightarrow \\quad \\varphi \\approx 36{,}9^\\circ.
$$`,
      },
    ],
    answer: `Az $ABGH$ és $ABCD$ síkok hajlásszöge $\\varphi \\approx 36{,}9^\\circ$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Pont és egyenes távolsága a három merőleges tételével',
    difficulty: 2,
    basedOn: 'A három merőleges tétele',
    problem: `Az $ABCDEFGH$ téglatest élei $AB = 6\\text{ cm}$, $AD = 8\\text{ cm}$ és $AE = 5\\text{ cm}$. Határozd meg az $E$ csúcs távolságát a $BD$ alaplap-átló egyenesétől!`,
    steps: [
      {
        text: `Az $E$ pont merőleges vetülete az $ABCD$ alaplapra az $A$ csúcs ($EA \\perp (ABCD)$). Bocsássunk merőlegest az $A$ pontból a $BD$ egyenesre, a talppont legyen $Q$!`,
      },
      {
        text: `Az $ABD$ derékszögű háromszögben $BD = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. Az átfogóhoz tartozó $AQ$ magasság a terület kétféle felírásából:
$$
AQ = \\frac{AB \\cdot AD}{BD} = \\frac{6 \\cdot 8}{10} = 4{,}8\\text{ cm}.
$$`,
      },
      {
        text: `Mivel $EA \\perp (ABCD)$ és $AQ \\perp BD$, a **három merőleges tétele** miatt $EQ \\perp BD$ is teljesül! Tehát az $E$ csúcs és a $BD$ egyenes távolsága éppen az $EQ$ szakasz hossza az $EAQ$ derékszögű háromszögben:
$$
EQ = \\sqrt{EA^2 + AQ^2} = \\sqrt{5^2 + 4{,}8^2} = \\sqrt{25 + 23{,}04} = \\sqrt{48{,}04} \\approx 6{,}93\\text{ cm}.
$$`,
      },
    ],
    answer: `Az $E$ csúcs távolsága a $BD$ egyenestől $\\sqrt{48{,}04} \\approx 6{,}93\\text{ cm}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Szabályos négyoldalú gúla oldallapjainak hajlásszögei',
    difficulty: 3,
    basedOn: 'Szabályos gúla oldallapjainak hajlásszögei',
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 12\\text{ cm}$, magassága $m = 8\\text{ cm}$. Számítsd ki tizedfokra kerekítve:
a) az oldallap és az alaplap hajlásszögét ($\\beta$);
b) két szomszédos oldallap hajlásszögét ($\\delta$)!`,
    steps: [
      {
        text: `**a)** Az alaplapba írt kör sugara $r = \\frac{a}{2} = 6\\text{ cm}$. Az $MTF$ derékszögű háromszögben (ahol $F$ az $AB$ alapél felezőpontja, $TF \\perp AB$ és $MF \\perp AB$):
$$
\\operatorname{tg}\\beta = \\frac{m}{r} = \\frac{8}{6} = \\frac{4}{3} \\quad \\Longrightarrow \\quad \\beta \\approx 53{,}1^\\circ.
$$
Az oldallap alapélhez tartozó magassága: $m_o = MF = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$.`,
      },
      {
        text: `**b)** A szomszédos $ABM$ és $BCM$ oldallapok közös éle $BM$. Először kiszámoljuk az oldalél hosszát az $FBM$ derékszögű háromszögből:
$$
b = BM = \\sqrt{m_o^2 + \\left(\\frac{a}{2}\\right)^2} = \\sqrt{10^2 + 6^2} = \\sqrt{136} = 2\\sqrt{34}\\text{ cm}.
$$
Az $ABM$ oldallap $BM$ oldalélhez tartozó $m_b = AK$ magassága a terület kétféle felírásából:
$$
m_b = \\frac{a \\cdot m_o}{b} = \\frac{12 \\cdot 10}{2\\sqrt{34}} = \\frac{60}{\\sqrt{34}}\\text{ cm}.
$$`,
      },
      {
        text: `A szimmetria miatt $CK = AK = m_b$ és $CK \\perp BM$, így a keresett lapszög $\\delta = AKC\\sphericalangle$. Az $AKC$ egyenlő szárú háromszög alapja $AC = 12\\sqrt{2}\\text{ cm}$, fele $6\\sqrt{2}\\text{ cm}$, ezért:
$$
\\sin\\frac{\\delta}{2} = \\frac{AC / 2}{m_b} = \\frac{6\\sqrt{2}}{60 / \\sqrt{34}} = \\frac{\\sqrt{68}}{10} = \\frac{\\sqrt{17}}{5} \\approx 0{,}8246.
$$
Innen $\\frac{\\delta}{2} \\approx 55{,}55^\\circ$, tehát $\\delta \\approx 111{,}1^\\circ$.`,
      },
    ],
    answer: `a) $\\beta \\approx 53{,}1^\\circ$. b) $\\delta \\approx 111{,}1^\\circ$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Kitérő egyenesek hajlásszöge és távolsága kockában és tetraéderben',
    difficulty: 3,
    basedOn: 'Kitérő egyenesek hajlásszöge és távolsága',
    problem: `a) Egy $a = 8\\text{ cm}$ élű $ABCDEFGH$ kockában határozd meg az $AB$ és $CG$, valamint az $AC$ és $BF$ kitérő egyenesek hajlásszögét és távolságát!
b) Egy $a = 8\\text{ cm}$ élű szabályos tetraéder két szemközti élének távolságát számítsd ki!`,
    figure: <SkewLinesDistanceFigure maxWidth={480} />,
    steps: [
      {
        text: `**a) $AB$ és $CG$:** Ha $AB$-t eltoljuk $DC$-be, $DC \\perp CG$, így hajlásszögük $90^\\circ$. Mivel $BC \\perp AB$ és $BC \\perp CG$, a $BC$ él a normáltranszverzális, tehát $d(AB; CG) = BC = 8\\text{ cm}$.`,
      },
      {
        text: `**a) $AC$ és $BF$:** Mivel $BF \\perp (ABCD)$, $BF$ merőleges az $ABCD$ sík minden egyenesére, így $AC$-re is: hajlásszögük $90^\\circ$. A $BF$ egyenes merőleges vetülete az alaplapra a $B$ pont, így a távolság $B$ távolsága az $AC$ átlótól (azaz a négyzet félátlója):
$$
d(AC; BF) = \\frac{a\\sqrt{2}}{2} = 4\\sqrt{2} \\approx 5{,}66\\text{ cm}.
$$`,
      },
      {
        text: `**b)** Legyen $F_1$ az $AB$, $F_2$ pedig a szemközti $CD$ él felezőpontja az $a = 8\\text{ cm}$ élű szabályos tetraéderben. A $CF_1$ és $DF_1$ szakaszok szabályos háromszögek magasságai, hosszuk $\\frac{a\\sqrt{3}}{2} = 4\\sqrt{3}\\text{ cm}$. A $CDF_1$ egyenlő szárú háromszögben $F_1 F_2 \\perp CD$ (és szimmetria miatt $F_1 F_2 \\perp AB$ is), hossza a $CF_2 F_1$ derékszögű háromszögben:
$$
F_1 F_2 = \\sqrt{CF_1^2 - CF_2^2} = \\sqrt{(4\\sqrt{3})^2 - 4^2} = \\sqrt{48 - 16} = \\sqrt{32} = 4\\sqrt{2} \\approx 5{,}66\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $AB$ és $CG$: $90^\\circ$, $8\\text{ cm}$; $AC$ és $BF$: $90^\\circ$, $4\\sqrt{2}\\text{ cm}$. b) $4\\sqrt{2}\\text{ cm}$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Kitérő és párhuzamos egyenesek összekeverése',
    wrong: `Az $AB$ és $CG$ egyenesek a kockában párhuzamosak, mert nincs közös pontjuk.`,
    why: `A térben a közös pont hiánya még **nem elég** a párhuzamossághoz! A párhuzamos egyeneseknek **egy síkban** is kell lenniük — az $AB$ és $CG$ egyenesekre viszont nem illeszkedik közös sík.`,
    right: `Mindig két dolgot ellenőrizz: $0$ közös pont + **van közös sík** $\\Rightarrow$ párhuzamos; $0$ közös pont + **nincs közös sík** $\\Rightarrow$ **kitérő** ($AB$ és $CG$ kitérő!).`,
  },
  {
    type: 'mistake',
    title: 'Egyenes és sík hajlásszögénél rossz vetület választása',
    wrong: `Egy kocka $AG$ testátlójának és $ABCD$ alaplapjának hajlásszöge a $BAG\\sphericalangle$ szög.`,
    why: `Az $AB$ él **nem** merőleges vetülete az $AG$ testátlónak az alaplapra, mert $GB$ nem merőleges az $ABCD$ síkra ($GB$ ferde lapátló)!`,
    right: `A $G$ csúcs merőleges vetülete az alaplapra $C$ (mert $GC \\perp (ABCD)$), így az $AG$ vetülete az $AC$ **lapátló**, a hajlásszög pedig $CAG\\sphericalangle \\approx 35{,}3^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'Téglatest testátlójánál a magasság és lapátló felcserélése',
    wrong: `Egy $a = 3, b = 4, c = 12$ élű téglatest testátlójának hajlásszöge az alaplappal $\\operatorname{tg}\\alpha = \\frac{5}{12}$.`,
    why: `A tangens a **szemközti befogó (magasság, $c$)** és a **szomszédos befogó (lapátló, $d_1$)** hányadosa! Ha felcseréled őket, a $90^\\circ - \\alpha$ pótszöget kapod.`,
    right: `Az $ACG$ háromszögben a hajlásszöggel szemben mindig a függőleges $c = 12$ magasság van, mellette a $d_1 = 5$ lapátló: $\\operatorname{tg}\\alpha = \\frac{c}{d_1} = \\frac{12}{5} = 2{,}4 \\implies \\alpha \\approx 67{,}4^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'Két sík hajlásszögénél nem a metszésvonalra merőleges egyenesek szögének mérése',
    wrong: `A szabályos négyoldalú gúla két szomszédos oldallapjának ($ABM$ és $BCM$) hajlásszöge az $ABC\\sphericalangle = 90^\\circ$ szög.`,
    why: `Az $AB$ és $BC$ élek nem merőlegesek a két oldallap $BM$ metszésvonalára! A lapszöghöz **mindkét** egyenesnek merőlegesnek kell lennie a metszésvonalra.`,
    right: `Bocsáss merőlegest $A$-ból és $C$-ből a $BM$ közös oldalélre ($K$ talppont): a lapszög az $AKC\\sphericalangle$ tompaszög!`,
  },
  {
    type: 'mistake',
    title: 'Négyzet alapú gúla oldalél- és oldallap-hajlásszögének összekeverése',
    wrong: `Szabályos négyoldalú gúlában az oldalél alaplappal bezárt szögére $\\operatorname{tg}\\alpha = \\frac{m}{a/2}$.`,
    why: `A $\\frac{a}{2}$ a beírt kör sugara ($r = TF$), amely az **oldallap** hajlásszögéhez ($\\beta$) tartozik! Az **oldalél** vetülete a négyzet **félátlója** ($R = AT = \\frac{a\\sqrt{2}}{2}$).`,
    right: `Oldalél–alaplap szög: $\\operatorname{tg}\\alpha = \\frac{m}{a\\sqrt{2}/2}$ ($\\triangle ATM$). Oldallap–alaplap szög: $\\operatorname{tg}\\beta = \\frac{m}{a/2}$ ($\\triangle FTM$).`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Téglatest átlói, hajlásszöge és kitérő élei',
    points: 12,
    problem: `Az $ABCDEFGH$ téglatest élei $AB = 12\\text{ cm}$, $BC = 9\\text{ cm}$ és $CG = 8\\text{ cm}$.
a) Számítsd ki az $AC$ alaplap-átló és az $AG$ testátló hosszát!
b) Számítsd ki az $AG$ testátló és az $ABCD$ alaplap hajlásszögét tizedfokra kerekítve!
c) Sorold fel az $ABCDEFGH$ téglatest azon éleit, amelyek az $AB$ éllel kitérőek, és add meg az $AB$ és $CG$ egyenesek hajlásszögét!`,
    steps: [
      {
        text: `**a)** Az $ABC$ derékszögű háromszögben az $AC$ lapátló:
$$
AC = \\sqrt{12^2 + 9^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15\\text{ cm}.
$$
Az $ACG$ derékszögű háromszögben a testátló:
$$
AG = \\sqrt{AC^2 + CG^2} = \\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = 17\\text{ cm}.
$$`,
      },
      {
        text: `**b)** Mivel $CG \\perp (ABCD)$, az $AG$ testátló vetülete az alaplapra $AC$, így a keresett hajlásszög $\\alpha = CAG\\sphericalangle$:
$$
\\sin\\alpha = \\frac{CG}{AG} = \\frac{8}{17} \\approx 0{,}4706 \\quad \\Longrightarrow \\quad \\alpha \\approx 28{,}1^\\circ.
$$`,
      },
      {
        text: `**c)** Az $AB$ éllel kitérő élek: $CG$, $DH$, $EH$, $FG$ ($4$ darab él).
Ha $AB$-t párhuzamosan eltoljuk a $DC$ élbe, akkor $DC \\perp CG$, így az $AB$ és $CG$ kitérő egyenesek hajlásszöge $90^\\circ$.`,
      },
    ],
    answer: `a) $AC = 15\\text{ cm}$, $AG = 17\\text{ cm}$. b) $\\alpha \\approx 28{,}1^\\circ$. c) Kitérő élek: $CG, DH, EH, FG$; hajlásszög $90^\\circ$.`,
    scoring: [
      'a) $AC = 15\\text{ cm}$ kiszámítása: **2 pont**; $AG = 17\\text{ cm}$ kiszámítása: **2 pont**.',
      'b) A vetület ($AC$) és a $\\triangle ACG$ derékszögű háromszög azonosítása: **2 pont**; $\\sin\\alpha = \\frac{8}{17}$ és $\\alpha \\approx 28{,}1^\\circ$: **2 pont**.',
      'c) A 4 kitérő él pontos felsorolása: **2 pont**; a $90^\\circ$-os hajlásszög indoklása és megadása: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Szabályos négyoldalú gúla oldalélének hajlásszöge',
    points: 12,
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 16\\text{ cm}$, az oldalélek az alaplappal $60^\\circ$-os szöget zárnak be.
a) Számítsd ki az alaplap átlóját és félátlóját pontos gyökös alakban!
b) Számítsd ki a gúla magasságát és oldalélének hosszát egy tizedesjegyre kerekítve!
c) Számítsd ki egy oldallap alapélhez tartozó magasságát egy tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `**a)** A $16\\text{ cm}$ oldalú négyzet átlója $d = 16\\sqrt{2}\\text{ cm}$, félátlója:
$$
R = AT = \\frac{d}{2} = 8\\sqrt{2}\\text{ cm}.
$$`,
      },
      {
        text: `**b)** Az $ATM$ derékszögű háromszögben ($MAT\\sphericalangle = 60^\\circ$):
$$
m = R \\cdot \\operatorname{tg} 60^\\circ = 8\\sqrt{2} \\cdot \\sqrt{3} = 8\\sqrt{6} \\approx 19{,}6\\text{ cm},
$$
$$
b = \\frac{R}{\\cos 60^\\circ} = \\frac{8\\sqrt{2}}{0{,}5} = 16\\sqrt{2} \\approx 22{,}6\\text{ cm}.
$$`,
      },
      {
        text: `**c)** Az oldallap egyenlő szárú háromszög ($a = 16\\text{ cm}$, szárak $b = 16\\sqrt{2}\\text{ cm}$). Az alapélhez tartozó $m_o$ magasság Pitagorasz-tétellel:
$$
m_o = \\sqrt{b^2 - \\left(\\frac{a}{2}\\right)^2} = \\sqrt{(16\\sqrt{2})^2 - 8^2} = \\sqrt{512 - 64} = \\sqrt{448} = 8\\sqrt{7} \\approx 21{,}2\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $d = 16\\sqrt{2}\\text{ cm}$, $R = 8\\sqrt{2}\\text{ cm}$. b) $m \\approx 19{,}6\\text{ cm}$, $b \\approx 22{,}6\\text{ cm}$. c) $m_o \\approx 21{,}2\\text{ cm}$.`,
    scoring: [
      'a) $d = 16\\sqrt{2}\\text{ cm}$ és $R = 8\\sqrt{2}\\text{ cm}$: **2 pont**.',
      'b) Az $ATM$ derékszögű háromszög felismerése: **2 pont**; $m = 8\\sqrt{6} \\approx 19{,}6\\text{ cm}$: **2 pont**; $b = 16\\sqrt{2} \\approx 22{,}6\\text{ cm}$: **2 pont**.',
      'c) Pitagorasz-tétel felírása az oldallapban (vagy $\\triangle FTM$-ben): **2 pont**; $m_o = 8\\sqrt{7} \\approx 21{,}2\\text{ cm}$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Szabályos gúla összes nevezetes hajlásszöge',
    points: 14,
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 10\\text{ cm}$, oldallapjai az alaplappal $60^\\circ$-os szöget zárnak be.
a) Számítsd ki a gúla magasságát és az oldallap alapélhez tartozó magasságát!
b) Számítsd ki a gúla oldalélének hosszát és az oldalél alaplappal bezárt hajlásszögét tizedfokra kerekítve!
c) Számítsd ki két szomszédos oldallap hajlásszögét tizedfokra kerekítve!`,
    steps: [
      {
        text: `**a)** Az alaplapba írt kör sugara $r = \\frac{a}{2} = 5\\text{ cm}$. Az $MTF$ derékszögű háromszögben ($MFT\\sphericalangle = 60^\\circ$):
$$
m = r \\cdot \\operatorname{tg} 60^\\circ = 5\\sqrt{3} \\approx 8{,}66\\text{ cm}, \\qquad m_o = \\frac{r}{\\cos 60^\\circ} = \\frac{5}{0{,}5} = 10\\text{ cm}.
$$`,
      },
      {
        text: `**b)** Az oldalél az $FBM$ derékszögű háromszögből:
$$
b = \\sqrt{m_o^2 + 5^2} = \\sqrt{100 + 25} = \\sqrt{125} = 5\\sqrt{5} \\approx 11{,}18\\text{ cm}.
$$
Az oldalél alaplappal bezárt $\\alpha$ szögéhez $R = 5\\sqrt{2}\\text{ cm}$, így az $ATM$ háromszögben:
$$
\\operatorname{tg}\\alpha = \\frac{m}{R} = \\frac{5\\sqrt{3}}{5\\sqrt{2}} = \\sqrt{\\frac{3}{2}} \\approx 1{,}2247 \\quad \\Longrightarrow \\quad \\alpha \\approx 50{,}8^\\circ.
$$`,
      },
      {
        text: `**c)** Az oldallap $BM$ oldalélhez tartozó magassága ($m_b = AK = CK$):
$$
m_b = \\frac{a \\cdot m_o}{b} = \\frac{10 \\cdot 10}{5\\sqrt{5}} = \\frac{20}{\\sqrt{5}} = 4\\sqrt{5}\\text{ cm}.
$$
Az $AKC$ egyenlő szárú háromszögben $AC / 2 = 5\\sqrt{2}\\text{ cm}$, ezért a $\\delta = AKC\\sphericalangle$ lapszögre:
$$
\\sin\\frac{\\delta}{2} = \\frac{5\\sqrt{2}}{4\\sqrt{5}} = \\frac{\\sqrt{10}}{4} \\approx 0{,}7906 \\implies \\frac{\\delta}{2} \\approx 52{,}24^\\circ \\implies \\delta \\approx 104{,}5^\\circ.
$$`,
      },
    ],
    answer: `a) $m = 5\\sqrt{3}\\text{ cm}$, $m_o = 10\\text{ cm}$. b) $b = 5\\sqrt{5}\\text{ cm}$, $\\alpha \\approx 50{,}8^\\circ$. c) $\\delta \\approx 104{,}5^\\circ$.`,
    scoring: [
      'a) $r = 5\\text{ cm}$, $m = 5\\sqrt{3}\\text{ cm}$ és $m_o = 10\\text{ cm}$: **3 pont**.',
      'b) $b = 5\\sqrt{5}\\text{ cm}$: **2 pont**; $R = 5\\sqrt{2}\\text{ cm}$ és $\\operatorname{tg}\\alpha = \\sqrt{3/2} \\implies \\alpha \\approx 50{,}8^\\circ$: **3 pont**.',
      'c) A lapszög ($AKC\\sphericalangle$) helyes azonosítása: **2 pont**; $m_b = 4\\sqrt{5}\\text{ cm}$ kiszámítása: **2 pont**; $\\sin\\frac{\\delta}{2} = \\frac{\\sqrt{10}}{4} \\implies \\delta \\approx 104{,}5^\\circ$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kocka átlós síkmetszete és kitérő egyenesei',
    points: 14,
    problem: `Adott egy $a = 6\\text{ cm}$ élű $ABCDEFGH$ kocka.
a) Számítsd ki a $BDG$ sík és az $ABCD$ alaplap hajlásszögét tizedfokra kerekítve!
b) Határozd meg a $C$ csúcs távolságát a $BDG$ síktól pontos gyökös alakban!
c) Határozd meg az $AB$ és $EG$ kitérő egyenesek hajlásszögét és távolságát!`,
    steps: [
      {
        text: `**a)** A két sík metszésvonala a $BD$ egyenes. Legyen $O$ az $ABCD$ négyzet középpontja! Mivel az alaplap négyzet, $CO \\perp BD$ és $CO = \\frac{6\\sqrt{2}}{2} = 3\\sqrt{2}\\text{ cm}$.
Mivel $GC \\perp (ABCD)$ és $CO \\perp BD$, a **három merőleges tétele** miatt $GO \\perp BD$ is teljesül! Így a keresett lapszög $\\varphi = COG\\sphericalangle$:
$$
\\operatorname{tg}\\varphi = \\frac{CG}{CO} = \\frac{6}{3\\sqrt{2}} = \\sqrt{2} \\approx 1{,}4142 \\quad \\Longrightarrow \\quad \\varphi \\approx 54{,}7^\\circ.
$$`,
      },
      {
        text: `**b)** Mivel $BD \\perp CO$ és $BD \\perp GO$, a $BD$ egyenes merőleges az $OCG$ síkra, tehát $(OCG) \\perp (BDG)$. Ezért a $C$ pont $BDG$ síktól mért távolsága az $OCG$ derékszögű háromszög $OG$ átfogójához tartozó $m_c$ magassága!
$$
OG = \\sqrt{CO^2 + CG^2} = \\sqrt{(3\\sqrt{2})^2 + 6^2} = \\sqrt{18 + 36} = \\sqrt{54} = 3\\sqrt{6}\\text{ cm},
$$
$$
d(C; (BDG)) = \\frac{CO \\cdot CG}{OG} = \\frac{3\\sqrt{2} \\cdot 6}{3\\sqrt{6}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}\\text{ cm}.
$$`,
      },
      {
        text: `**c)** Toljuk el $AB$-t párhuzamosan az $EF$ élbe: az $EF$ és az $EG$ egy négyzet oldala és átlója, így hajlásszögük $45^\\circ$.
Mivel $AB \\subset (ABCD)$, $EG \\subset (EFGH)$ és $(ABCD) \\parallel (EFGH)$, a két kitérő egyenes távolsága a két párhuzamos lap távolsága: $d(AB; EG) = 6\\text{ cm}$.`,
      },
    ],
    answer: `a) $\\varphi \\approx 54{,}7^\\circ$. b) $d(C; (BDG)) = 2\\sqrt{3}\\text{ cm}$. c) Hajlásszög $45^\\circ$, távolság $6\\text{ cm}$.`,
    scoring: [
      'a) $CO \\perp BD$ és a három merőleges tételével $GO \\perp BD$ indoklása: **3 pont**; $\\operatorname{tg}\\varphi = \\sqrt{2} \\implies \\varphi \\approx 54{,}7^\\circ$: **2 pont**.',
      'b) Annak igazolása, hogy a távolság az $OCG$ háromszög $OG$-hez tartozó magassága: **2 pont**; $OG = 3\\sqrt{6}\\text{ cm}$ és $d = 2\\sqrt{3}\\text{ cm}$: **3 pont**.',
      'c) Párhuzamos eltolással a $45^\\circ$-os hajlásszög meghatározása: **2 pont**; párhuzamos síkokkal a $6\\text{ cm}$-es távolság indoklása: **2 pont**.',
    ],
  },
];
