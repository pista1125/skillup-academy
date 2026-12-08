import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AnnulusSegmentFigure,
  ArcSectorFigure,
  CentralInscribedFigure,
  ThalesFigure,
  TwoTangentsFigure,
  ViewingArcFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.4 A kör – KIDOLGOZOTT FELADATOK (példák, tipikus hibák, pontozott érettségi feladatok).
 * Minden `basedOn` pontosan egyezik a `theory.tsx` egyik szakaszcímével!
 */
export const korExamples: GradLessonBlock[] = [
  {
    type: 'section',
    title: 'Kidolgozott példák',
  },

  // ── 1. példa (A kör részei és egyenes–kör kölcsönös helyzete) ──
  {
    type: 'example',
    title: 'Egyenes és kör kölcsönös helyzete',
    difficulty: 1,
    basedOn: 'A kör részei és egyenes–kör kölcsönös helyzete',
    problem: `Egy kör átmérője $14\\text{ cm}$. Hány közös pontja van a körnek az $e$, $f$ és $g$ egyenesekkel, ha a középpont távolsága tőlük rendre $d_e = 5\\text{ cm}$, $d_f = 7\\text{ cm}$ és $d_g = 9\\text{ cm}$?`,
    steps: [
      {
        text: `Először váltsuk át az átmérőt sugárra: $r = \\dfrac{d}{2} = \\dfrac{14}{2} = 7\\text{ cm}$.`,
      },
      {
        text: `Hasonlítsuk össze a távolságokat $r = 7\\text{ cm}$-rel:
- $d_e = 5 < 7$: az $e$ egyenes **szelő**, **2 közös pontja** van a körrel.
- $d_f = 7 = r$: az $f$ egyenes **érintő**, **1 közös pontja** van a körrel.
- $d_g = 9 > 7$: a $g$ egyenes **külső egyenes**, **0 közös pontja** van a körrel.`,
      },
    ],
    answer: `$e$: 2 közös pont (szelő); $f$: 1 közös pont (érintő); $g$: 0 közös pont (külső egyenes).`,
  },

  // ── 2. példa (A kör érintője és a külső pontból húzott érintők) ──
  {
    type: 'example',
    title: 'Külső pontból húzott érintőszakasz és bezárt szög',
    difficulty: 1,
    basedOn: 'A kör érintője és a külső pontból húzott érintők',
    problem: `Egy $r = 5\\text{ cm}$ sugarú kör $O$ középpontjától $10\\text{ cm}$ távolságra lévő $P$ pontból két érintőt húzunk a körhöz ($T_1$, $T_2$). Számítsd ki a $PT_1$ érintőszakasz hosszát és a két érintő által bezárt $\\angle T_1PT_2$ szöget!`,
    figure: <TwoTangentsFigure maxWidth={400} />,
    steps: [
      {
        text: `Az érintő merőleges az érintési sugárra ($OT_1 \\perp PT_1$), ezért az $OT_1P$ háromszög derékszögű, átfogója $OP = 10\\text{ cm}$.`,
      },
      {
        text: `Pitagorasz-tétellel:
$$
PT_1 = \\sqrt{OP^2 - r^2} = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3} \\approx 8{,}66\\text{ cm}.
$$`,
      },
      {
        text: `A fél érintőszög ($\\varphi = \\angle T_1PO$) szinusza: $\\sin\\varphi = \\dfrac{OT_1}{OP} = \\dfrac{5}{10} = \\dfrac{1}{2}$, tehát $\\varphi = 30^\\circ$. Mivel $OP$ szögfelező, $\\angle T_1PT_2 = 2 \\cdot 30^\\circ = 60^\\circ$.`,
      },
    ],
    answer: `$PT_1 = 5\\sqrt{3}\\text{ cm} \\approx 8{,}66\\text{ cm}$, és $\\angle T_1PT_2 = 60^\\circ$.`,
  },

  // ── 3. példa (Húr és a húr felezőmerőlegese) ──
  {
    type: 'example',
    title: 'Húr hossza és távolsága a középponttól',
    difficulty: 1,
    basedOn: 'Húr és a húr felezőmerőlegese',
    problem: `Egy $13\\text{ cm}$ sugarú körben egy húr hossza $24\\text{ cm}$. Milyen messze van a húr a kör középpontjától?`,
    steps: [
      {
        text: `A középpontból a húrra bocsátott merőleges felezi a húrt, ezért a fél húr hossza $\\dfrac{h}{2} = \\dfrac{24}{2} = 12\\text{ cm}$.`,
      },
      {
        text: `A keletkező derékszögű háromszögben az átfogó a sugár ($r = 13\\text{ cm}$), az egyik befogó $12\\text{ cm}$:
$$
m = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = \\sqrt{25} = 5\\text{ cm}.
$$`,
      },
    ],
    answer: `A húr $5\\text{ cm}$ távolságra van a kör középpontjától.`,
  },

  // ── 4. példa (A Thalész-tétel és megfordítása) ──
  {
    type: 'example',
    title: 'Derékszögű háromszög a Thalész-körben',
    difficulty: 2,
    basedOn: 'A Thalész-tétel és megfordítása',
    problem: `Az $AB$ átmérőjű kör sugara $r = 8{,}5\\text{ cm}$. A körvonal egy $C$ pontjára $AC = 8\\text{ cm}$. Számítsd ki a $BC$ húr hosszát és az $ABC$ háromszög területét!`,
    figure: <ThalesFigure maxWidth={380} />,
    steps: [
      {
        text: `A kör átmérője $AB = 2r = 17\\text{ cm}$. A Thalész-tétel miatt $\\angle ACB = 90^\\circ$, tehát $ABC$ derékszögű háromszög, átfogója $AB = 17\\text{ cm}$.`,
      },
      {
        text: `Pitagorasz-tétellel a másik befogó:
$$
BC = \\sqrt{AB^2 - AC^2} = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\text{ cm}.
$$`,
      },
      {
        text: `A derékszögű háromszög területe: $T = \\dfrac{AC \\cdot BC}{2} = \\dfrac{8 \\cdot 15}{2} = 60\\text{ cm}^2$.`,
      },
    ],
    answer: `$BC = 15\\text{ cm}$, az $ABC$ háromszög területe $60\\text{ cm}^2$.`,
  },

  // ── 5. példa (Középponti és kerületi szög) ──
  {
    type: 'example',
    title: 'Középponti és kerületi szög kiegészítő ívekkel',
    difficulty: 2,
    basedOn: 'Középponti és kerületi szög',
    problem: `Egy $O$ középpontú kör $A$ és $B$ pontjaihoz tartozó kisebbik középponti szög $\\angle AOB = 112^\\circ$. Mekkora az $\\angle ACB$ szög, ha $C$ a **nagyobbik** $AB$ íven van, és mekkora $\\angle ADB$, ha $D$ a **kisebbik** $AB$ íven van?`,
    figure: <CentralInscribedFigure maxWidth={380} />,
    steps: [
      {
        text: `Ha $C$ a nagyobbik $AB$ íven van, akkor $\\angle ACB$ a **kisebbik** $AB$ ívre néz, amelynek középponti szöge $112^\\circ$. Ezért:
$$
\\angle ACB = \\frac{112^\\circ}{2} = 56^\\circ.
$$`,
      },
      {
        text: `Ha $D$ a kisebbik $AB$ íven van, akkor $\\angle ADB$ a **nagyobbik** $AB$ ívre néz, amelynek homorú középponti szöge $360^\\circ - 112^\\circ = 248^\\circ$:
$$
\\angle ADB = \\frac{248^\\circ}{2} = 124^\\circ.
$$
(Ellenőrzés: $56^\\circ + 124^\\circ = 180^\\circ$, mert $ACBD$ húrnégyszög!)`,
      },
    ],
    answer: `$\\angle ACB = 56^\\circ$ és $\\angle ADB = 124^\\circ$.`,
  },

  // ── 6. példa (A kerületi és középponti szögek tételének bizonyítása – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Szögszámítás a középpont helyzetének felhasználásával',
    difficulty: 2,
    basedOn: 'A kerületi és középponti szögek tételének bizonyítása',
    problem: `Egy $O$ középpontú körön az $A$, $B$, $C$ pontok úgy helyezkednek el, hogy $\\angle OAC = 22^\\circ$ és $\\angle OBC = 37^\\circ$, az $O$ pont pedig az $\\angle ACB$ szög belsejében van. Határozd meg az $\\angle ACB$ és az $\\angle AOB$ szögeket!`,
    steps: [
      {
        text: `Mivel $OA = OC = r$, az $OAC$ háromszög egyenlő szárú, így $\\angle OCA = \\angle OAC = 22^\\circ$.`,
      },
      {
        text: `Hasonlóan $OB = OC = r$ miatt az $OBC$ háromszög is egyenlő szárú, ezért $\\angle OCB = \\angle OBC = 37^\\circ$.`,
      },
      {
        text: `Mivel $O$ az $\\angle ACB$ belsejében van, a két részszög összeadódik:
$$
\\angle ACB = \\angle OCA + \\angle OCB = 22^\\circ + 37^\\circ = 59^\\circ.
$$
A kerületi és középponti szögek tétele alapján $\\angle AOB = 2 \\cdot 59^\\circ = 118^\\circ$.`,
      },
    ],
    answer: `$\\angle ACB = 59^\\circ$ és $\\angle AOB = 118^\\circ$.`,
  },

  // ── 7. példa (Érintőszárú kerületi szög – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Érintőszárú szög és háromszög szögei',
    difficulty: 2,
    basedOn: 'Érintőszárú kerületi szög',
    problem: `Egy $ABC$ háromszög köré írt körhöz az $A$ csúcsban érintőt húzunk. Az érintő az $AB$ oldallal (a $C$-vel ellentétes oldalon) $54^\\circ$-os, az $AC$ oldallal $71^\\circ$-os szöget zár be. Mekkorák az $ABC$ háromszög belső szögei?`,
    steps: [
      {
        text: `Az érintőszárú kerületi szög tétele szerint az $A$-beli érintő és az $AB$ húr szöge egyenlő a velük szemközti kerületi szöggel: $\\gamma = \\angle ACB = 54^\\circ$.`,
      },
      {
        text: `Ugyanígy az érintő és az $AC$ húr szöge egyenlő a $\\beta$ szöggel: $\\beta = \\angle ABC = 71^\\circ$.`,
      },
      {
        text: `A harmadik szög: $\\alpha = 180^\\circ - 54^\\circ - 71^\\circ = 55^\\circ$ (ami az $A$ pontnál lévő egyenesszögből is azonnal adódik!).`,
      },
    ],
    answer: `$\\alpha = 55^\\circ$, $\\beta = 71^\\circ$, $\\gamma = 54^\\circ$.`,
  },

  // ── 8. példa (Látószögkörív – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Látószögkörív sugarának és középpont-távolságának számítása',
    difficulty: 3,
    basedOn: 'Látószögkörív',
    problem: `Az $AB = 12\\text{ cm}$ szakasz $60^\\circ$-os látószögkörívének mekkora a sugara, és milyen messze van a kör $O_1$ középpontja az $AB$ szakasztól?`,
    figure: <ViewingArcFigure maxWidth={380} />,
    steps: [
      {
        text: `A $60^\\circ$-os kerületi szöghöz tartozó középponti szög $\\angle AO_1B = 2 \\cdot 60^\\circ = 120^\\circ$.`,
      },
      {
        text: `Az $O_1AB$ egyenlő szárú háromszög szimmetriamagassága ($m$) felezi a $120^\\circ$-os szöget ($60^\\circ$) és az $AB = 12\\text{ cm}$ alapot ($6\\text{ cm}$).`,
      },
      {
        text: `A keletkező $30^\\circ\\text{--}60^\\circ\\text{--}90^\\circ$-os derékszögű háromszögben:
$$
r = \\frac{6}{\\sin 60^\\circ} = \\frac{6}{\\frac{\\sqrt{3}}{2}} = 4\\sqrt{3} \\approx 6{,}93\\text{ cm}, \\qquad m = \\frac{6}{\\tan 60^\\circ} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3} \\approx 3{,}46\\text{ cm}.
$$`,
      },
    ],
    answer: `A látószögkörív sugara $4\\sqrt{3}\\text{ cm} \\approx 6{,}93\\text{ cm}$, a középpont távolsága $2\\sqrt{3}\\text{ cm} \\approx 3{,}46\\text{ cm}$.`,
  },

  // ── 9. példa (Két kör kölcsönös helyzete) ──
  {
    type: 'example',
    title: 'Két kör helyzete a centrális függvényében',
    difficulty: 2,
    basedOn: 'Két kör kölcsönös helyzete',
    problem: `Két kör sugara $R = 9\\text{ cm}$ és $r = 4\\text{ cm}$. Milyen a két kör kölcsönös helyzete, ha középpontjaik távolsága: a) $d = 13\\text{ cm}$, b) $d = 10\\text{ cm}$, c) $d = 5\\text{ cm}$, d) $d = 3\\text{ cm}$?`,
    steps: [
      {
        text: `Számítsuk ki a két küszöbértéket: $R + r = 9 + 4 = 13\\text{ cm}$ és $R - r = 9 - 4 = 5\\text{ cm}$.`,
      },
      {
        text: `Hasonlítsuk össze $d$-t ezekkel:
- a) $d = 13 = R + r$: **kívülről érintik egymást** (1 közös pont).
- b) $5 < 10 < 13$: **metszik egymást** (2 közös pont).
- c) $d = 5 = R - r$: **belülről érintik egymást** (1 közös pont).
- d) $d = 3 < R - r$: a kisebb kör a nagyobb **belsejében** van (0 közös pont).`,
      },
    ],
    answer: `a) külső érintés; b) metszik egymást; c) belső érintés; d) egyik a másik belsejében.`,
  },

  // ── 10. példa (Körív hossza és körcikk területe) ──
  {
    type: 'example',
    title: 'Körcikk területe, kerülete és visszafelé szögkeresés',
    difficulty: 2,
    basedOn: 'Körív hossza és körcikk területe',
    problem: `Egy $r = 9\\text{ cm}$ sugarú körcikk területe $27\\pi\\text{ cm}^2$. Számítsd ki a körcikk középponti szögét, ívhosszát és kerületét!`,
    figure: <ArcSectorFigure maxWidth={420} />,
    steps: [
      {
        text: `A teljes kör területe $T_{\\text{kör}} = 9^2\\pi = 81\\pi\\text{ cm}^2$. A körcikk ennek $\\dfrac{27\\pi}{81\\pi} = \\dfrac{1}{3}$ része.`,
      },
      {
        text: `Ezért a középponti szög: $\\alpha = \\dfrac{1}{3} \\cdot 360^\\circ = 120^\\circ$.`,
      },
      {
        text: `Az ívhossz a teljes kerület $\\frac{1}{3}$-a: $i = \\dfrac{2 \\cdot 9\\pi}{3} = 6\\pi\\text{ cm}$ (ellenőrzés: $T = \\frac{r \\cdot i}{2} = \\frac{9 \\cdot 6\\pi}{2} = 27\\pi$). A kerülethez a két sugarat is hozzáadjuk:
$$
K = i + 2r = 6\\pi + 18 \\approx 36{,}85\\text{ cm}.
$$`,
      },
    ],
    answer: `$\\alpha = 120^\\circ$, $i = 6\\pi\\text{ cm} \\approx 18{,}85\\text{ cm}$, $K = (6\\pi + 18)\\text{ cm} \\approx 36{,}85\\text{ cm}$.`,
  },

  // ── 11. példa (Körszelet és körgyűrű) ──
  {
    type: 'example',
    title: 'Körszelet területe 60°-os középponti szögnél',
    difficulty: 2,
    basedOn: 'Körszelet és körgyűrű',
    problem: `Egy $r = 6\\text{ cm}$ sugarú körben egy $6\\text{ cm}$ hosszú húr levág egy kisebbik körszeletet. Mekkora ennek a körszeletnek a területe (két tizedesjegyre)?`,
    figure: <AnnulusSegmentFigure maxWidth={420} />,
    steps: [
      {
        text: `Mivel $OA = OB = AB = 6\\text{ cm}$, az $OAB$ háromszög **szabályos**, tehát a középponti szög $\\alpha = 60^\\circ$.`,
      },
      {
        text: `A $60^\\circ$-os körcikk területe: $T_{\\text{cikk}} = 6^2\\pi \\cdot \\dfrac{60^\\circ}{360^\\circ} = 6\\pi\\text{ cm}^2$.`,
      },
      {
        text: `A szabályos háromszög területe: $T_{\\triangle OAB} = \\dfrac{6^2\\sqrt{3}}{4} = 9\\sqrt{3}\\text{ cm}^2$ (ugyanez a $\\frac{1}{2}r^2\\sin 60^\\circ$ képlettel is!).`,
      },
      {
        text: `A körszelet területe a kettő különbsége:
$$
T_{\\text{szelet}} = 6\\pi - 9\\sqrt{3} \\approx 18{,}85 - 15{,}59 = 3{,}26\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$T_{\\text{szelet}} = (6\\pi - 9\\sqrt{3})\\text{ cm}^2 \\approx 3{,}26\\text{ cm}^2$.`,
  },

  // ─────────────────────────────────────────────────────────────
  // Tipikus hibák (5 db)
  // ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    title: 'Tipikus érettségi hibák',
  },
  {
    type: 'mistake',
    title: 'Középponti és kerületi szög felcserélése (2× vs ½)',
    wrong: `Az $AB$ ívhez tartozó középponti szög $70^\\circ$, ezért a kerületi szög $2 \\cdot 70^\\circ = 140^\\circ$.`,
    why: `Pont fordítva! A **középponti** szög a nagyobb (a középpont közelebb van az ívhez, ezért „szélesebbre” nyílik a két szár), a **kerületi** szög a kisebb (a fele).`,
    right: `A kerületi szög a középponti szög fele: $\\alpha = \\dfrac{70^\\circ}{2} = 35^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'Szemközti íven lévő kerületi szögek egyenlőnek vélése',
    wrong: `Az $A, B, C, D$ pontok egy körön vannak ebben a sorrendben; $\\angle ABC = 65^\\circ$, tehát $\\angle ADC = 65^\\circ$.`,
    why: `A $B$ és $D$ pontok az $AC$ húr **két különböző oldalán** fekszenek, ezért $\\angle ABC$ és $\\angle ADC$ nem ugyanarra az ívre néznek, hanem két kiegészítő ívre!`,
    right: `Mivel $ABCD$ húrnégyszög, a szemközti szögek összege $180^\\circ$: $\\angle ADC = 180^\\circ - 65^\\circ = 115^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'Körgyűrűnél π(R − r)² használata π(R² − r²) helyett',
    wrong: `Egy $R = 10\\text{ cm}$ és $r = 6\\text{ cm}$ sugarú körgyűrű területe $\\pi(10 - 6)^2 = 16\\pi\\text{ cm}^2$.`,
    why: `A $\\pi(R - r)^2$ egy $4\\text{ cm}$ sugarú kis kör területe, nem pedig a $10\\text{ cm}$-es és a $6\\text{ cm}$-es kör különbsége!`,
    right: `Két körlap területének különbsége: $T = \\pi(R^2 - r^2) = \\pi(100 - 36) = 64\\pi\\text{ cm}^2$.`,
  },
  {
    type: 'mistake',
    title: 'Körcikk kerületéből a két sugár (+2r) lehagyása',
    wrong: `Egy $r = 8\\text{ cm}$ sugarú, $90^\\circ$-os körcikk kerülete $K = 2 \\cdot 8\\pi \\cdot \\frac{90^\\circ}{360^\\circ} = 4\\pi\\text{ cm}$.`,
    why: `A $4\\pi\\text{ cm}$ csak a **körív hossza**! A körcikket ezen kívül két $r$ hosszú egyenes oldal (sugár) is határolja.`,
    right: `A körcikk kerülete: $K = i + 2r = 4\\pi + 16 \\approx 28{,}57\\text{ cm}$.`,
  },
  {
    type: 'mistake',
    title: 'Sugár és átmérő összekeverése',
    wrong: `Egy $20\\text{ cm}$ átmérőjű pizza területe $T = 20^2\\pi = 400\\pi\\text{ cm}^2$.`,
    why: `A $20\\text{ cm}$ az **átmérő** ($d$), míg a területképletbe a **sugár** ($r = d / 2 = 10\\text{ cm}$) kerül — a tévedés **négyszeres** területet ad!`,
    right: `Előbb $r = 10\\text{ cm}$, majd $T = 10^2\\pi = 100\\pi \\approx 314{,}2\\text{ cm}^2$.`,
  },

  // ─────────────────────────────────────────────────────────────
  // Érettségi feladatok OH-stílusú pontozással (2 KOZEP + 2 EMELT)
  // ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    title: 'Így jöhet az érettségin',
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Húr és körcikk',
    points: 4,
    problem: `Egy $O$ középpontú körben egy $8\\text{ cm}$ hosszú $AB$ húr távolsága a kör középpontjától $3\\text{ cm}$.
a) Számítsd ki a kör sugarát!
b) Számítsd ki a kör $72^\\circ$-os középponti szögű körcikkének területét egy tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `**a)** A középpontból a húrra bocsátott merőleges felezi a húrt, így a fél húr $4\\text{ cm}$. Pitagorasz-tétellel:
$$
r = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5\\text{ cm}.
$$`,
      },
      {
        text: `**b)** A $72^\\circ$-os körcikk területe:
$$
T = r^2\\pi \\cdot \\frac{72^\\circ}{360^\\circ} = 25\\pi \\cdot \\frac{1}{5} = 5\\pi \\approx 15{,}7\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $r = 5\\text{ cm}$; b) $T \\approx 15{,}7\\text{ cm}^2$.`,
    scoring: [
      'A fél húr ($4\\text{ cm}$) felismerése és Pitagorasz-tétel felírása: 1 pont.',
      'A sugár helyes kiszámítása ($r = 5\\text{ cm}$): 1 pont.',
      'A körcikk területképletének helyes felírása ($25\\pi \\cdot 72/360$): 1 pont.',
      'A helyes, kerekített terület ($15{,}7\\text{ cm}^2$): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Kerti dísztó, sétány és híd',
    points: 12,
    problem: `Egy kör alakú, $12\\text{ m}$ átmérőjű dísztó körül mindenütt $2\\text{ m}$ széles kavicsos sétány fut.
a) Számítsd ki a kavicsos sétány területét egész $\\text{m}^2$-re kerekítve!
b) A tó egyik $120^\\circ$-os középponti szögű körcikkénél stéget építenek a vízpart mentén. Milyen hosszú a vízparti körív, és mekkora ennek a körcikknek a területe (egy tizedesjegyre)?
c) A stég két part menti végpontját ($A$ és $B$) egyenes gyaloghíd köti össze a víz fölött. Milyen hosszú a híd, és milyen messze van a híd a tó középpontjától (egy tizedesjegyre)?`,
    steps: [
      {
        text: `**a)** A tó sugara $r = \\dfrac{12}{2} = 6\\text{ m}$, a sétány külső sugara $R = 6 + 2 = 8\\text{ m}$. A sétány egy körgyűrű, területe:
$$
T_{\\text{gyűrű}} = \\pi(R^2 - r^2) = \\pi(8^2 - 6^2) = 28\\pi \\approx 88\\text{ m}^2.
$$`,
      },
      {
        text: `**b)** A $120^\\circ$ a teljes kör $\\dfrac{1}{3}$ része:
$$
i = 2 \\cdot 6\\pi \\cdot \\frac{1}{3} = 4\\pi \\approx 12{,}6\\text{ m}, \\qquad T_{\\text{cikk}} = 6^2\\pi \\cdot \\frac{1}{3} = 12\\pi \\approx 37{,}7\\text{ m}^2.
$$`,
      },
      {
        text: `**c)** Az $OAB$ háromszög egyenlő szárú ($OA = OB = 6\\text{ m}$, $\\angle AOB = 120^\\circ$). A középpontból az $AB$ húrra bocsátott $m$ merőleges felezi a $120^\\circ$-os szöget ($60^\\circ$) és a húrt ($h / 2$):
$$
m = 6 \\cdot \\cos 60^\\circ = 3\\text{ m}, \\qquad \\frac{h}{2} = 6 \\cdot \\sin 60^\\circ = 3\\sqrt{3}\\text{ m} \\implies h = 6\\sqrt{3} \\approx 10{,}4\\text{ m}.
$$`,
      },
    ],
    answer: `a) $88\\text{ m}^2$; b) $i \\approx 12{,}6\\text{ m}$, $T \\approx 37{,}7\\text{ m}^2$; c) $h \\approx 10{,}4\\text{ m}$, $m = 3\\text{ m}$.`,
    scoring: [
      'a) A két sugár meghatározása ($r = 6\\text{ m}$, $R = 8\\text{ m}$): 2 pont.',
      'a) A körgyűrű területének felírása és kiszámítása ($28\\pi \\approx 88\\text{ m}^2$): 2 pont.',
      'b) Az ívhossz ($4\\pi \\approx 12{,}6\\text{ m}$) és a körcikk területének ($12\\pi \\approx 37{,}7\\text{ m}^2$) kiszámítása: 2 + 2 pont.',
      'c) Az $OAB$ háromszög felbontása derékszögű háromszögekre: 1 pont.',
      'c) A távolság ($m = 3\\text{ m}$) és a híd hosszának ($6\\sqrt{3} \\approx 10{,}4\\text{ m}$) kiszámítása: 1 + 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Kerületi szög, érintőszárú szög és körszeletek',
    points: 14,
    problem: `Egy $O$ középpontú, $r = 10\\text{ cm}$ sugarú körön az $A$, $B$, $C$ pontok úgy helyezkednek el, hogy az $AB$ húr hossza $10\\sqrt{2}\\text{ cm}$, a $C$ pont a nagyobbik $AB$ íven fekszik, és $\\angle CAB = 70^\\circ$.
a) Határozd meg a kisebbik $AB$ ívhez tartozó középponti szöget, valamint az $ABC$ háromszög összes belső szögét!
b) Mekkora hegyesszöget zár be az $A$ pontban a körhöz húzott érintő az $AC$ húrral?
c) Számítsd ki az $AB$ húr által levágott kisebbik és nagyobbik körszelet területét két tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `**a)** Az $OAB$ háromszög oldalai $10\\text{ cm}$, $10\\text{ cm}$ és $10\\sqrt{2}\\text{ cm}$. Mivel $10^2 + 10^2 = 200 = (10\\sqrt{2})^2$, a Pitagorasz-tétel megfordítása miatt $\\angle AOB = 90^\\circ$.`,
      },
      {
        text: `A kisebbik $AB$ ívhez tartozó kerületi szög $\\angle ACB = \\dfrac{90^\\circ}{2} = 45^\\circ$. A háromszög harmadik szöge: $\\angle ABC = 180^\\circ - 70^\\circ - 45^\\circ = 65^\\circ$.`,
      },
      {
        text: `**b)** Az érintőszárú kerületi szög tétele szerint az $A$-ban húzott érintő és az $AC$ húr hegyesszöge egyenlő a velük szemközti $AC$ ívhez tartozó kerületi szöggel, azaz $\\angle ABC = 65^\\circ$.`,
      },
      {
        text: `**c)** A kisebbik ($90^\\circ$-os) körszelet területe:
$$
T_1 = T_{\\text{cikk}} - T_{\\triangle OAB} = \\frac{10^2\\pi}{4} - \\frac{10 \\cdot 10}{2} = 25\\pi - 50 \\approx 28{,}54\\text{ cm}^2.
$$
A nagyobbik körszelet területe a teljes körlap és $T_1$ különbsége:
$$
T_2 = 100\\pi - (25\\pi - 50) = 75\\pi + 50 \\approx 285{,}62\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $\\angle AOB = 90^\\circ$, az $ABC$ szögei $70^\\circ, 65^\\circ, 45^\\circ$; b) $65^\\circ$; c) $T_1 \\approx 28{,}54\\text{ cm}^2$, $T_2 \\approx 285{,}62\\text{ cm}^2$.`,
    scoring: [
      'a) $\\angle AOB = 90^\\circ$ igazolása (Pitagorasz megfordítása vagy koszinusztétel): 2 pont.',
      'a) $\\angle ACB = 45^\\circ$ (kerületi szög) és $\\angle ABC = 65^\\circ$: 2 + 1 pont.',
      'b) Az érintőszárú kerületi szög tételének alkalmazása ($65^\\circ$): 3 pont.',
      'c) A kisebbik körszelet területének kiszámítása ($25\\pi - 50 \\approx 28{,}54\\text{ cm}^2$): 4 pont.',
      'c) A nagyobbik körszelet területének kiszámítása ($75\\pi + 50 \\approx 285{,}62\\text{ cm}^2$): 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Két kívülről érintkező kör és közös érintőjük',
    points: 16,
    problem: `Két kör, $k_1$ ($R = 9\\text{ cm}$) és $k_2$ ($r = 3\\text{ cm}$) kívülről érinti egymást az $E$ pontban. A két kör egyik közös külső érintője $k_1$-et az $A$, $k_2$-t a $B$ pontban érinti.
a) Számítsd ki az $AB$ érintőszakasz hosszát és a két középpontot összekötő $O_1O_2$ egyenes által az $AB$ érintővel bezárt hegyesszöget!
b) Határozd meg az $\\angle AO_1E$ és a $\\angle BO_2E$ középponti szögeket!
c) Számítsd ki a két körív ($AE$, $BE$) és az $AB$ érintőszakasz által közbezárt síkidom területét két tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `**a)** Külső érintés miatt $O_1O_2 = R + r = 12\\text{ cm}$. Mivel $O_1A \\perp AB$ és $O_2B \\perp AB$, az $O_1ABO_2$ négyszög derékszögű trapéz. Bocsássunk $O_2$-ből merőlegest $O_1A$-ra (talppontja $F$)! Ekkor $O_1F = R - r = 6\\text{ cm}$ és $FO_2 = AB$.`,
      },
      {
        text: `Az $O_1FO_2$ derékszögű háromszögben:
$$
AB = \\sqrt{12^2 - 6^2} = \\sqrt{108} = 6\\sqrt{3} \\approx 10{,}39\\text{ cm}, \\qquad \\sin\\varphi = \\frac{6}{12} = \\frac{1}{2} \\implies \\varphi = 30^\\circ.
$$`,
      },
      {
        text: `**b)** Az $O_1FO_2$ derékszögű háromszögben $\\angle AO_1E = \\angle FO_1O_2 = 90^\\circ - 30^\\circ = 60^\\circ$. Mivel $O_1A \\parallel O_2B$, az egy oldalon fekvő belső szögek összege $180^\\circ$, tehát $\\angle BO_2E = 180^\\circ - 60^\\circ = 120^\\circ$.`,
      },
      {
        text: `**c)** A derékszögű trapéz területe:
$$
T_{\\text{trap}} = \\frac{R + r}{2} \\cdot AB = \\frac{9 + 3}{2} \\cdot 6\\sqrt{3} = 36\\sqrt{3} \\approx 62{,}35\\text{ cm}^2.
$$
A két körcikk területe:
$$
T_1 = 9^2\\pi \\cdot \\frac{60^\\circ}{360^\\circ} = 13{,}5\\pi, \\qquad T_2 = 3^2\\pi \\cdot \\frac{120^\\circ}{360^\\circ} = 3\\pi.
$$
A közbezárt terület:
$$
T = T_{\\text{trap}} - T_1 - T_2 = 36\\sqrt{3} - 16{,}5\\pi \\approx 62{,}3538 - 51{,}8363 \\approx 10{,}52\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $AB = 6\\sqrt{3}\\text{ cm} \\approx 10{,}39\\text{ cm}$, $\\varphi = 30^\\circ$; b) $60^\\circ$ és $120^\\circ$; c) $T \\approx 10{,}52\\text{ cm}^2$.`,
    scoring: [
      'a) A derékszögű trapéz és az $O_1FO_2$ segédháromszög ($O_1O_2 = 12$, $O_1F = 6$) felírása: 2 pont.',
      'a) $AB = 6\\sqrt{3}\\text{ cm}$ és a $30^\\circ$-os szög meghatározása: 2 + 2 pont.',
      'b) $\\angle AO_1E = 60^\\circ$ és $\\angle BO_2E = 120^\\circ$ indoklással: 2 + 2 pont.',
      'c) A trapéz területének ($36\\sqrt{3}$) és a két körcikk területének ($13{,}5\\pi$ és $3\\pi$) kiszámítása: 2 + 2 pont.',
      'c) A kivonás és a pontos kerekített eredmény ($10{,}52\\text{ cm}^2$): 2 pont.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik képletet vagy bizonyítást felelevenítenéd, ugorj vissza a **Tananyag** fülre!',
  },
];
