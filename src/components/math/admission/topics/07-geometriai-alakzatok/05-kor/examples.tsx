import type { ExamType, LessonBlock } from '../../../types';
import {
  CircleAngleQuizFigure,
  CircleTangentFigure,
  TwoCirclesRelationFigure,
} from './figures';

// Szintek (a 7.5 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const korExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a kör témaköréből leggyakrabban a **sugár és átmérő** oda-vissza számítását ($d = 2r$), a **húrok hosszának** összehasonlítását, a **körlapon belüli és kívüli pontok** távolságát, valamint a **közös középpontú vagy egymás mellé helyezett körök** méreteit kérik számon.`,
    typicalTasks: [
      'Mekkora a kör sugara/átmérője, és létezhet-e benne adott hosszúságú húr?',
      'Mely pontok tartoznak a körvonalhoz, illetve a körlaphoz?',
      'Mekkora távolságra van egymástól két közös középpontú vagy egyenes mentén elhelyezett kör?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbelin a kör részei és a **Thalész-tétel** elsősorban **szögszámítási feladatokban** jelennek meg. A kulcs mindig két felismerés: az **átmérő fölötti szög $90^\\circ$**, az **érintő merőleges a sugárra ($90^\\circ$)**, valamint a középpontból húzott sugarak egyenlősége ($OA = OB = OC = r$) miatt kialakuló **egyenlő szárú háromszögek**.`,
    typicalTasks: [
      'Számítsd ki az átmérő fölötti derékszögű háromszög hiányzó hegyesszögét!',
      'Használd fel, hogy az érintési sugár merőleges az érintőre (90°)!',
      'Kombináld a Thalész-tételt a középpontból húzott sugarak egyenlő szárú háromszögeivel!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Sugár, átmérő és a leghosszabb húr',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'A kör és a körlap, középpont, sugár, átmérő',
    problem: `Egy $O$ középpontú kör átmérője $d = 13\\text{ cm}$.
a) Hány centiméterre kell kinyitni a körzőt a kör megrajzolásához?
b) Rajzolható-e ebbe a körbe $12\\text{ cm}$-es, illetve $14\\text{ cm}$-es húr?`,
    steps: [
      {
        text: `**a)** A körzőnyílás a kör **sugara**, amely az átmérő fele:
$$
r = \\frac{d}{2} = \\frac{13}{2} = \\mathbf{6{,}5\\text{ cm}}
$$`,
      },
      {
        text: `**b)** Egy körben a leghosszabb húr maga az átmérő ($13\\text{ cm}$).
- Mivel $12\\text{ cm} < 13\\text{ cm}$, **$12\\text{ cm}$-es húr rajzolható** bele.
- Mivel $14\\text{ cm} > 13\\text{ cm}$, **$14\\text{ cm}$-es húr nem létezhet** ebben a körben.`,
      },
    ],
    answer: `a) 6,5 cm; b) 12 cm-es igen, 14 cm-es nem.`,
  },
  {
    type: 'example',
    title: 'Pontok elhelyezkedése a körvonalhoz és a körlaphoz képest',
    difficulty: 1,
    basedOn: 'Húrok, körívek és körzővel rajzolás',
    problem: `Egy $O$ középpontú kör sugara $r = 5\\text{ cm}$. Négy pontnak az $O$ középponttól mért távolsága: $OA = 3{,}8\\text{ cm}$, $OB = 5\\text{ cm}$, $OC = 5{,}4\\text{ cm}$, $OD = 0\\text{ cm}$.
a) Melyik pont van pontosan a körvonalon?
b) Mely pontok tartoznak a körlaphoz?`,
    steps: [
      {
        text: `**a)** A körvonalhoz csak azok a pontok tartoznak, amelyeknek a középponttól mért távolsága **pontosan $r = 5\\text{ cm}$**. Ez egyedül a **$B$ pontra** teljesül ($OB = 5\\text{ cm}$).`,
      },
      {
        text: `**b)** A körlaphoz a körvonal és a belső pontok is hozzátartoznak ($OP \\le 5\\text{ cm}$):
- $OA = 3{,}8\\text{ cm} < 5\\text{ cm}$ (belső pont ✓)
- $OB = 5\\text{ cm} = 5\\text{ cm}$ (körvonalon lévő pont ✓)
- $OC = 5{,}4\\text{ cm} > 5\\text{ cm}$ (külső pont ✗)
- $OD = 0\\text{ cm} < 5\\text{ cm}$ (ez maga az $O$ középpont, belső pont ✓)`,
      },
    ],
    answer: `a) B; b) A, B és D.`,
  },
  {
    type: 'example',
    title: 'Körcikk, körszelet és a középponti szög részei',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'Körcikk és körszelet, középponti szög',
    problem: `Egy $O$ középpontú, $r = 6\\text{ cm}$ sugarú körlapból kivágunk egy $90^\\circ$-os középponti szögű **körcikket**, majd egy másik helyen egy $AB$ húrral levágunk egy **körszeletet**.
a) A teljes körlap hanyadrésze a $90^\\circ$-os körcikk?
b) Mi határolja a körcikket, és mi határolja a körszeletet?
c) Milyen hosszú az a húr, amelynek középponti szöge $60^\\circ$?`,
    steps: [
      {
        text: `**a)** A teljes kör középponti szöge $360^\\circ$, ezért a $90^\\circ$-os körcikk a körlap
$$
\\frac{90^\\circ}{360^\\circ} = \\mathbf{\\frac{1}{4}} \\text{ része (negyedkör).}
$$`,
      },
      {
        text: `**b)** A **körcikket** két sugár és a köztük lévő körív határolja; a **körszeletet** egy húr és a hozzátartozó körív.`,
      },
      {
        text: `**c)** Ha a középponti szög $60^\\circ$, akkor az $OA = OB = 6\\text{ cm}$ szárú egyenlő szárú háromszög alapszögei is $\\frac{180^\\circ - 60^\\circ}{2} = 60^\\circ$-osak, vagyis az $OAB$ háromszög **szabályos**. Így a húr hossza pontosan egyenlő a sugárral: **$6\\text{ cm}$**.`,
      },
    ],
    answer: `a) Negyedrésze (1/4); b) körcikk: 2 sugár + ív, körszelet: 1 húr + ív; c) 6 cm.`,
  },
  {
    type: 'example',
    title: 'Egyenes és kör kölcsönös helyzete a távolság alapján',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Egyenes és kör kölcsönös helyzete: külső, érintő, szelő',
    problem: `Egy $O$ középpontú kör átmérője $d_{\\text{kör}} = 14\\text{ cm}$. Három egyenesnek az $O$ középponttól mért távolsága:
- $e$ egyenes: $6\\text{ cm}$
- $f$ egyenes: $7\\text{ cm}$
- $g$ egyenes: $8{,}5\\text{ cm}$

Állapítsd meg mindhárom egyenesről, hogy külső egyenes, érintő vagy szelő-e, és hány közös pontja van a körrel!`,
    steps: [
      {
        text: `Először számítsuk ki a kör **sugarát** az átmérőből:
$$
r = \\frac{14\\text{ cm}}{2} = \\mathbf{7\\text{ cm}}.
$$`,
      },
      {
        text: `Hasonlítsuk össze az egyes távolságokat $r = 7\\text{ cm}$-rel:
- **$e$ egyenes ($6\\text{ cm} < 7\\text{ cm}$):** $d < r$, tehát **szelő** ($2$ közös pont).
- **$f$ egyenes ($7\\text{ cm} = 7\\text{ cm}$):** $d = r$, tehát **érintő** ($1$ közös pont).
- **$g$ egyenes ($8{,}5\\text{ cm} > 7\\text{ cm}$):** $d > r$, tehát **külső egyenes** ($0$ közös pont).`,
      },
    ],
    answer: `e: szelő (2 pont), f: érintő (1 pont), g: külső egyenes (0 pont).`,
  },
  {
    type: 'example',
    title: 'Szögszámítás Thalész-tétellel – az alaphelyzet',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'A Thalész-tétel és alkalmazása szögszámításban',
    problem: `Az $AB$ szakasz egy $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja. A rajzon $CAB\\sphericalangle = 38^\\circ$. Számítsd ki az $ACB\\sphericalangle$ és a $CBA\\sphericalangle$ szögeket!`,
    figure: (
      <CircleAngleQuizFigure
        kind="thales-right"
        label1="38°"
        label2="?"
        showRightAngle={false}
        maxWidth={370}
        ariaLabel="AB átmérő fölötti ABC háromszög 38 fokos A csúcsú szöggel"
      />
    ),
    steps: [
      {
        text: `Mivel $AB$ a kör **átmérője** és $C$ a körvonalon van, a Thalész-tétel alapján:
$$
ACB\\sphericalangle = \\mathbf{90^\\circ}
$$`,
      },
      {
        text: `Az $ABC$ derékszögű háromszög két hegyesszögének összege $90^\\circ$, ezért:
$$
CBA\\sphericalangle = 90^\\circ - 38^\\circ = \\mathbf{52^\\circ}
$$`,
      },
    ],
    answer: `ACB∠ = 90°, CBA∠ = 52°.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Közös középpontú körök közötti távolság',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Két kör kölcsönös helyzete',
    problem: `Két közös középpontú (koncentrikus) kör közül a kisebbik sugara $r_1 = 5\\text{ cm}$, a nagyobbiké $r_2 = 9\\text{ cm}$.
a) Hány centiméter a két körvonal közötti távolság?
b) Mennyi a nagyobbik kör átmérőjének és a kisebbik kör átmérőjének különbsége?`,
    figure: (
      <TwoCirclesRelationFigure
        mode="concentric-quiz"
        maxWidth={340}
        ariaLabel="Két koncentrikus kör 5 cm és 9 cm sugárral"
      />
    ),
    steps: [
      {
        text: `**a)** Egy $O$-ból induló közös félegyenesen a kisebb kör $5\\text{ cm}$-re, a nagyobb kör $9\\text{ cm}$-re van $O$-tól, így a két körvonal közötti szakasz hossza:
$$
9 - 5 = \\mathbf{4\\text{ cm}}
$$`,
      },
      {
        text: `**b)** Számítsuk ki a két átmérőt ($d = 2r$):
- $d_2 = 2 \\cdot 9 = 18\\text{ cm}$
- $d_1 = 2 \\cdot 5 = 10\\text{ cm}$
Különbségük: $18 - 10 = \\mathbf{8\\text{ cm}}$ (vagyis pontosan kétszerese a körvonalak közötti távolságnak, hiszen az átmérő két oldalon nyúlik túl!).`,
      },
    ],
    answer: `a) 4 cm; b) 8 cm.`,
  },
  {
    type: 'example',
    title: 'Egyenes mentén elhelyezett körök középpontjainak távolsága',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Két kör kölcsönös helyzete',
    problem: `Egy egyenes mentén két kört rajzolunk szorosan egymás mellé úgy, hogy pontosan egy pontban találkoznak kívülről (nem fedik át egymást). Az első kör sugara $r_1 = 6\\text{ cm}$, a másodiké $r_2 = 4\\text{ cm}$.
a) Hány centiméterre van egymástól a két kör középpontja ($O_1$ és $O_2$)?
b) Mekkora a két körvonal legtávolabbi két pontjának távolsága?`,
    figure: (
      <TwoCirclesRelationFigure
        mode="row-circles"
        maxWidth={380}
        ariaLabel="Egy egyenesen egymás mellé rajzolt két kör 6 cm és 4 cm sugárral"
      />
    ),
    steps: [
      {
        text: `**a)** A két középpont közötti szakaszon belül pontosan az első kör egy sugara ($r_1$) és a második kör egy sugara ($r_2$) fekszik:
$$
O_1O_2 = r_1 + r_2 = 6 + 4 = \\mathbf{10\\text{ cm}}
$$`,
      },
      {
        text: `**b)** A legtávolabbi két pont a közös egyenesen található, távolságuk a két átmérő összege:
$$
d_1 + d_2 = 2 \\cdot 6 + 2 \\cdot 4 = 12 + 8 = \\mathbf{20\\text{ cm}}
$$`,
      },
    ],
    answer: `a) 10 cm; b) 20 cm.`,
  },
  {
    type: 'example',
    title: 'Három egymás mellé helyezett kör teljes szélessége',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Két kör kölcsönös helyzete',
    problem: `Egy téglalap alakú dobozba pontosan belefér három egyforma, egymással szorosan érintkező, egy sorba rendezett korong (körlap). Ha a doboz hossza $36\\text{ cm}$, mekkora egy-egy korong **átmérője** és **sugara**?`,
    steps: [
      {
        text: `A három egyforma korong egymás mellett pontosan $3$ **átmérő** hosszúságú helyet foglal el:
$$
3 \\cdot d = 36\\text{ cm} \\implies d = 36 : 3 = \\mathbf{12\\text{ cm}}.
$$`,
      },
      {
        text: `A korong sugara az átmérő fele:
$$
r = \\frac{12\\text{ cm}}{2} = \\mathbf{6\\text{ cm}}.
$$`,
      },
    ],
    answer: `Egy korong átmérője 12 cm, sugara 6 cm.`,
  },
  {
    type: 'example',
    title: 'Két kör kölcsönös helyzete a centrális és a sugarak alapján',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Két kör kölcsönös helyzete',
    problem: `Két kör sugara $r_1 = 9\\text{ cm}$ és $r_2 = 4\\text{ cm}$. Állapítsd meg a két kör kölcsönös helyzetét és közös pontjainak számát, ha a középpontjaik távolsága:
a) $d = 13\\text{ cm}$,
b) $d = 5\\text{ cm}$,
c) $d = 10\\text{ cm}$,
d) $d = 3\\text{ cm}$!`,
    steps: [
      {
        text: `Számítsuk ki a két sugár összegét és különbségét:
$$
r_1 + r_2 = 9 + 4 = 13\\text{ cm}, \\qquad \\lvert r_1 - r_2 \\rvert = 9 - 4 = 5\\text{ cm}.
$$`,
      },
      {
        text: `Vessük össze a megadott $d$ távolságokat $5$-tel és $13$-mal:
- **a) $d = 13 = r_1 + r_2$:** kívülről érintkeznek (**$1$ közös pont**).
- **b) $d = 5 = \\lvert r_1 - r_2 \\rvert$:** belülről érintkeznek (**$1$ közös pont**).
- **c) $5 < 10 < 13$:** metszik egymást (**$2$ közös pont**).
- **d) $d = 3 < 5$:** a kisebbik kör teljes egészében a nagyobbikon belül van (**$0$ közös pont**).`,
      },
    ],
    answer: `a) kívülről érintkező (1 pont); b) belülről érintkező (1 pont); c) metsző (2 pont); d) egymáson belül különálló (0 pont).`,
  },
  {
    type: 'example',
    title: 'Szögszámítás külső pontból húzott két érintőnél',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Az érintő merőlegessége a sugárra és az érintőszakaszok egyenlősége',
    problem: `Az $O$ középpontú körhöz a külső $P$ pontból két érintőt húzunk, az érintési pontok $A$ és $B$. Tudjuk, hogy $AOB\\sphericalangle = 116^\\circ$. Hány fokos a két érintő által bezárt $APB\\sphericalangle$ szög?`,
    figure: (
      <CircleAngleQuizFigure
        kind="tangent-quad"
        label1="116°"
        label2="?"
        maxWidth={360}
        ariaLabel="Külső P pontból húzott PA és PB érintő, középponti 116 fokos szöggel"
      />
    ),
    steps: [
      {
        text: `Mivel az érintő merőleges az érintési pontba húzott sugárra, az $OAPB$ négyszög $A$ és $B$ csúcsánál is derékszög van:
$$
OAP\\sphericalangle = 90^\\circ \\qquad \\text{és} \\qquad OBP\\sphericalangle = 90^\\circ
$$`,
      },
      {
        text: `Minden négyszög belső szögeinek összege $360^\\circ$, ezért:
$$
APB\\sphericalangle = 360^\\circ - 116^\\circ - 90^\\circ - 90^\\circ = 180^\\circ - 116^\\circ = \\mathbf{64^\\circ}
$$`,
      },
    ],
    answer: `APB∠ = 64°.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög a körben a húr segítségével',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Húrok és egyenlő szárú sugár-háromszögek',
    problem: `Egy $O$ középpontú körben az $AB$ húrhoz tartozó két sugár $104^\\circ$-os szöget zár be egymással ($AOB\\sphericalangle = 104^\\circ$). Hány fokos az $OAB\\sphericalangle$ szög?`,
    figure: (
      <CircleTangentFigure
        mode="chord-isosceles"
        givenAngle="104°"
        unknownLabel="?"
        maxWidth={370}
        ariaLabel="OAB egyenlő szárú háromszög 104 fokos O csúcsú szöggel"
      />
    ),
    steps: [
      {
        text: `Mivel $OA$ és $OB$ ugyanannak a körnek a sugarai, hosszuk egyenlő ($OA = OB = r$). Így az $OAB$ háromszög **egyenlő szárú**, alapja az $AB$ húr.`,
      },
      {
        text: `Az egyenlő szárú háromszög alapon fekvő szögei egyenlők ($OAB\\sphericalangle = OBA\\sphericalangle$), így:
$$
OAB\\sphericalangle = \\frac{180^\\circ - 104^\\circ}{2} = \\frac{76^\\circ}{2} = \\mathbf{38^\\circ}
$$`,
      },
    ],
    answer: `OAB∠ = 38°.`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Metsző körök és a sugarakból összeállított háromszög',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'Húrok, körívek és körzővel rajzolás',
    problem: `Két kör két pontban, $P$-ben és $Q$-ban metszi egymást. Az első kör középpontja $O_1$, átmérője $d_1 = 14\\text{ cm}$. A második kör középpontja $O_2$, sugara $r_2 = 5\\text{ cm}$. A két középpont távolsága $O_1O_2 = 9\\text{ cm}$.
a) Mennyi az $O_1P$ és az $O_2P$ szakasz hossza?
b) Milyen messze lehet egymástól az $O_1$ középpont és az első kör egy tetszőleges $M$ pontja, illetve mekkora lehet legfeljebb két pont távolsága az első körlapon belül?`,
    steps: [
      {
        text: `**a)** A $P$ pont mindkét körvonalon rajta van!
- Az első kör sugara $r_1 = d_1 : 2 = 14 : 2 = 7\\text{ cm}$, tehát $O_1P = \\mathbf{7\\text{ cm}}$.
- A második kör sugara $r_2 = 5\\text{ cm}$, tehát $O_2P = \\mathbf{5\\text{ cm}}$.`,
      },
      {
        text: `**b)** Mivel az $M$ pont az első körvonalon van, az $O_1$-től mért távolsága **mindig pontosan $r_1 = 7\\text{ cm}$**.
Az első körlapon belüli két pont közötti **legnagyobb** távolság az átmérő, azaz $d_1 = \\mathbf{14\\text{ cm}}$ (akkor ennyi, ha a két pont egy átmérő két végpontja).`,
      },
    ],
    answer: `a) O₁P = 7 cm, O₂P = 5 cm; b) O₁M = 7 cm, a legnagyobb távolság a körlapon belül 14 cm.`,
  },
  {
    type: 'example',
    title: 'Thalész-tétel és egyenlő szárú háromszögek összekapcsolása',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'A Thalész-tétel és alkalmazása szögszámításban',
    problem: `Az $AB$ szakasz az $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja úgy, hogy $CAB\\sphericalangle = 29^\\circ$. Húzzuk be az $OC$ sugarat!
a) Hány fokos az $OCA\\sphericalangle$ és az $OCB\\sphericalangle$ szög?
b) Hány fokos az $AOC\\sphericalangle$ és a $BOC\\sphericalangle$ szög?`,
    figure: (
      <CircleAngleQuizFigure
        kind="thales-with-radius"
        label1="29°"
        label2="?"
        maxWidth={370}
        ariaLabel="AB átmérő fölötti ABC háromszög az OC sugárral és 29 fokos CAB szöggel"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $OA = OC = r$, az $OAC$ háromszög egyenlő szárú, ezért:
$$
OCA\\sphericalangle = OAC\\sphericalangle = \\mathbf{29^\\circ}
$$
A Thalész-tétel szerint $ACB\\sphericalangle = 90^\\circ$, így a maradék szög:
$$
OCB\\sphericalangle = 90^\\circ - 29^\\circ = \\mathbf{61^\\circ}
$$`,
      },
      {
        text: `**b)** Az $OAC$ háromszögben a harmadik szög:
$$
AOC\\sphericalangle = 180^\\circ - 2 \\cdot 29^\\circ = 180^\\circ - 58^\\circ = \\mathbf{122^\\circ}
$$
Mivel az $A, O, B$ pontok egy egyenesen vannak ($AOB\\sphericalangle = 180^\\circ$ egyenesszög), a mellékszög:
$$
BOC\\sphericalangle = 180^\\circ - 122^\\circ = \\mathbf{58^\\circ}
$$
*(Ellenőrzés az $OBC$ egyenlő szárú háromszögben: $180^\\circ - 2 \\cdot 61^\\circ = 58^\\circ$ ✓)*`,
      },
    ],
    answer: `a) OCA∠ = 29°, OCB∠ = 61°; b) AOC∠ = 122°, BOC∠ = 58°.`,
  },
  {
    type: 'example',
    title: 'Külső pontból húzott érintőszakaszok és a húrral bezárt szög',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Az érintő merőlegessége a sugárra és az érintőszakaszok egyenlősége',
    problem: `Az $O$ középpontú körhöz a külső $P$ pontból két érintőt húzunk ($A$ és $B$ érintési pontokkal). A két érintő egymással $52^\\circ$-os szöget zár be ($APB\\sphericalangle = 52^\\circ$), és az egyik érintőszakasz hossza $PA = 11\\text{ cm}$.
a) Milyen hosszú a $PB$ érintőszakasz?
b) Hány fokos az $AOB\\sphericalangle$ középponti szög?
c) Húzzuk be az $AB$ húrt! Hány fokos a $PAB\\sphericalangle$ és az $OAB\\sphericalangle$ szög?`,
    steps: [
      {
        text: `**a)** Külső pontból egy körhöz húzott két érintőszakasz mindig egyenlő hosszú:
$$
PB = PA = \\mathbf{11\\text{ cm}}.
$$`,
      },
      {
        text: `**b)** Az $OAPB$ deltoidban $OAP\\sphericalangle = OBP\\sphericalangle = 90^\\circ$, ezért $AOB\\sphericalangle$ és $APB\\sphericalangle$ összege $180^\\circ$:
$$
AOB\\sphericalangle = 180^\\circ - 52^\\circ = \\mathbf{128^\\circ}.
$$`,
      },
      {
        text: `**c)** Mivel $PA = PB$, a $PAB$ háromszög egyenlő szárú, szárszöge $52^\\circ$:
$$
PAB\\sphericalangle = \\frac{180^\\circ - 52^\\circ}{2} = \\frac{128^\\circ}{2} = \\mathbf{64^\\circ}.
$$
Az $OAP\\sphericalangle = 90^\\circ$ miatt az $OAB\\sphericalangle$ szög:
$$
OAB\\sphericalangle = 90^\\circ - 64^\\circ = \\mathbf{26^\\circ}.
$$
*(Ellenőrzés az $OAB$ egyenlő szárú háromszögben: $\\frac{180^\\circ - 128^\\circ}{2} = 26^\\circ$. ✓)*`,
      },
    ],
    answer: `a) PB = 11 cm; b) AOB∠ = 128°; c) PAB∠ = 64°, OAB∠ = 26°.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Minden kört ugyanakkora nyílással vagy átmérővel próbál rajzolni',
    wrong: `„Ha két kör közül az egyik átmérője $8\\text{ cm}$, a másiké $12\\text{ cm}$, akkor a két sugár különbsége $12 - 8 = 4\\text{ cm}$.”`,
    why: `A $12 - 8 = 4\\text{ cm}$ az **átmérők** különbsége! A sugarak ennek pontosan a felei ($r_1 = 4\\text{ cm}$ és $r_2 = 6\\text{ cm}$), így a sugarak különbsége is csak feleannyi.`,
    right: `A két sugár különbsége $6 - 4 = 2\\text{ cm}$ (az átmérők különbségének fele).`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A kör belsejében lévő pontot is a körvonalhoz sorolja',
    wrong: `„A $P$ pont $3\\text{ cm}$-re van az $O$ középponttól az $r = 5\\text{ cm}$ sugarú körben, tehát rajta van a körvonalon.”`,
    why: `A **körvonal** csak azokat a pontokat tartalmazza, amelyek **pontosan** $r = 5\\text{ cm}$-re vannak $O$-tól ($OP = r$). A $3\\text{ cm} < 5\\text{ cm}$ távolságú pont a kör **belsejében** van!`,
    right: `A $P$ pont a **körlaphoz** hozzátartozik ($OP \\le r$), de a **körvonalhoz nem** ($OP \\neq r$).`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Akkor is Thalész-tételt alkalmaz, amikor a háromszög oldala nem átmérő',
    wrong: `„Az $A, B, C$ pontok a körvonalon vannak, ezért a $C$ csúcsnál biztosan $90^\\circ$ van.”`,
    why: `A Thalész-tétel **csak akkor** garantál $90^\\circ$-os szöget a $C$ csúcsnál, ha a szemközti $AB$ oldal a kör **átmérője** (vagyis áthalad az $O$ középponton)! Egy tetszőleges $AB$ húr fölötti szög lehet hegyes- vagy tompaszög is.`,
    right: `Mindig ellenőrizd a szövegben vagy a rajzon, hogy az $AB$ szakasz átmegy-e az $O$ **középponton** (átmérő-e)!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Elfelejti, hogy a középpontból húzott két sugár egyenlő szárú háromszöget ad',
    wrong: `„Az $OAB$ háromszögben csak az $AOB\\sphericalangle = 100^\\circ$ ismert, tehát nem lehet kiszámítani az $OAB\\sphericalangle$ szöget.”`,
    why: `Ha $A$ és $B$ a körvonalon vannak, akkor $OA$ és $OB$ egyaránt a kör **sugara** ($OA = OB = r$), még akkor is, ha a feladat szövege nem írja le külön, hogy egyenlők!`,
    right: `Mindig használd ki, hogy $OAB$ **egyenlő szárú**, ezért $OAB\\sphericalangle = OBA\\sphericalangle = \\dfrac{180^\\circ - 100^\\circ}{2} = \\mathbf{40^\\circ}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés: húr vagy átmérő, sugár vagy körív?',
    body: `Képzeld el a szakasz két végpontját!
- Ha **mindkettő** a körvonalon van $\\implies$ **húr** (ha átmegy $O$-n, akkor **átmérő**).
- Ha az **egyik** $O$, a másik a körvonalon van $\\implies$ **sugár**.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kör, körlap, húrok és koncentrikus körök (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Egy $O$ középpontú kör sugara $r_1 = 5{,}5\\text{ cm}$.
a) Mennyi ennek a körnek az átmérője ($d_1$), és létezhet-e benne $12\\text{ cm}$ hosszú húr? Indokold a válaszodat!
b) Három pontról tudjuk a középponttól mért távolságát: $OP = 4{,}2\\text{ cm}$, $OQ = 5{,}5\\text{ cm}$, $OR = 6{,}1\\text{ cm}$. Mely pontok tartoznak a **körvonalhoz**, és melyek tartoznak a **körlaphoz**?
c) Az $O$ középpont körül rajzolunk egy második kört is, amelynek sugara $r_2 = 8\\text{ cm}$. Hány centiméter a két körvonal közötti távolság?`,
    steps: [
      {
        text: `**a)** Az átmérő a sugár kétszerese: $d_1 = 2 \\cdot 5{,}5 = \\mathbf{11\\text{ cm}}$.
Mivel egy körben a leghosszabb húr az átmérő, **$12\\text{ cm}$ hosszú húr nem létezhet** ebben a körben ($12 > 11$).`,
      },
      {
        text: `**b)** A körvonal pontjai pontosan $5{,}5\\text{ cm}$-re vannak $O$-tól, ez csak a **$Q$ pont**.
A körlap pontjainak távolsága legfeljebb $5{,}5\\text{ cm}$, így a körlaphoz a **$P$ és a $Q$ pont** tartozik ($R$ a körön kívül van, mert $6{,}1 > 5{,}5$).`,
      },
      {
        text: `**c)** A két közös középpontú kör közötti távolság a két sugár különbsége:
$$
r_2 - r_1 = 8 - 5{,}5 = \\mathbf{2{,}5\\text{ cm}}
$$`,
      },
    ],
    answer: `a) d₁ = 11 cm, nem létezhet (mert a leghosszabb húr 11 cm); b) körvonalon: Q, körlapon: P és Q; c) 2,5 cm.`,
    scoring: [
      `a) 2 pont: 1 pont a d₁ = 11 cm értékért, 1 pont a helyes nemleges válaszért és indoklásért.`,
      `b) 2 pont: 1 pont a körvonal pontjának (Q), 1 pont a körlap pontjainak (P és Q) pontos megadásáért.`,
      `c) 1 pont: a 2,5 cm távolság helyes kiszámításáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Thalész-tétel, középponti sugár és érintő szögszámítása (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az $AB$ szakasz egy $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja úgy, hogy $CAB\\sphericalangle = 34^\\circ$.
a) Határozd meg indoklással az $ACB\\sphericalangle$ és a $CBA\\sphericalangle$ szögek nagyságát!
b) Húzd be az $OC$ sugarat! Hány fokos a $BOC\\sphericalangle$ szög?
c) A kör $B$ pontjában húzott érintő merőleges az $OB$ sugárra. Hány fokos hegyesszöget zár be ez az érintő a $BC$ húrral, ha a $BC$ húr az $OB$ sugár és az érintő egyik félegyenese között halad?`,
    figure: (
      <CircleAngleQuizFigure
        kind="thales-with-radius"
        label1="34°"
        label2="?"
        showRightAngle={false}
        maxWidth={370}
        ariaLabel="AB átmérő, C pont a körvonalon, OC sugár, 34 fokos CAB szög"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $AB$ átmérő és $C$ a körvonalon fekszik, a Thalész-tétel szerint $ACB\\sphericalangle = \\mathbf{90^\\circ}$.
Az $ABC$ derékszögű háromszögben a másik hegyesszög:
$$
CBA\\sphericalangle = 90^\\circ - 34^\\circ = \\mathbf{56^\\circ}
$$`,
      },
      {
        text: `**b)** Az $OBC$ háromszögben $OB = OC = r$, tehát egyenlő szárú:
$$
OCB\\sphericalangle = OBC\\sphericalangle = 56^\\circ
$$
Így a harmadik szög:
$$
BOC\\sphericalangle = 180^\\circ - 2 \\cdot 56^\\circ = 180^\\circ - 112^\\circ = \\mathbf{68^\\circ}
$$`,
      },
      {
        text: `**c)** Az érintő és az $OB$ sugár derékszöget ($90^\\circ$) zár be, a $BC$ húr és az $OB$ sugár szöge pedig $OBC\\sphericalangle = 56^\\circ$. Ezért az érintő és a $BC$ húr közötti hegyesszög:
$$
90^\\circ - 56^\\circ = \\mathbf{34^\\circ}
$$`,
      },
    ],
    answer: `a) ACB∠ = 90°, CBA∠ = 56°; b) BOC∠ = 68°; c) 34°.`,
    scoring: [
      `a) 2 pont: 1 pont a Thalész-tételre hivatkozó 90°-ért, 1 pont az 56° kiszámításáért.`,
      `b) 2 pont: 1 pont az OBC egyenlő szárú háromszög felismeréséért (OCB∠ = 56°), 1 pont a 68°-ért.`,
      `c) 2 pont: 1 pont a sugár-érintő derékszögének felírásáért, 1 pont a 34° eredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha szeretnéd átismételni a sugár, átmérő, húr vagy a két kör helyzete közötti összefüggéseket, lépj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha elakadtál az érintő merőlegességénél vagy a Thalész-tétel egyenlő szárú háromszöges bizonyításánál, nézd át újra a Tananyag fület!`,
  },
];
