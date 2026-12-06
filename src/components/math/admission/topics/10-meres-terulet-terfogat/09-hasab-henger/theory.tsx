import type { ExamType, LessonBlock } from '../../../types';
import {
  CylinderAndNetFigure,
  PracticalCylinderTankFigure,
  PrismLateralNetFigure,
  TriangularPrismFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Egyenes hasáb térfogata:** $V = T_{\\text{alap}} \\cdot m$ (mindig az alaplap területe szorozva a test magasságával!).`,
  `**Egyenes hasáb felszíne:** $A = 2 T_{\\text{alap}} + P$, ahol a palást kiterítve egy téglalap: $P = K_{\\text{alap}} \\cdot m$.`,
  `**Egyenes körhenger térfogata:** $V = T_{\\text{alap}} \\cdot m = r^2\\pi \\cdot m$ ($r = \\frac{d}{2}$).`,
  `**Egyenes körhenger palástja és felszíne:** $P = 2r\\pi \\cdot m = d\\pi \\cdot m$, teljes felszín $A = 2r^2\\pi + 2r\\pi m = 2r\\pi(r + m)$. (Felül nyitott edénynél csak $1$ alapkör van!)`,
];

/**
 * 10.9 Hasáb és henger – ELMÉLET (Tananyag fül, kizárólag 8. osztályosoknak / '9-osztaly').
 */
export const hasabHengerTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A téglatest valójában egy különleges egyenes hasáb (téglalap alappal). A 8. osztályos felvételin általánosítjuk mindazt, amit a téglatestről tanultunk: megismerjük a **háromszög és trapéz alapú egyenes hasábok**, valamint az **egyenes körhenger** felszínét, térfogatát, kiterített palástját és a mindennapi gyakorlati feladatokat (tartály, festőhenger, csővezeték).`,
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Az egyenes hasáb térfogata és felszíne',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Egyenes hasáb (alaplap, palást, magasság)',
    body: `Az **egyenes hasáb** két párhuzamos és egybevágó sokszög alaplapját ($T_{\\text{alap}}$) a rájuk merőleges oldalélek kötik össze ($m$ a hasáb **testmagassága**). Oldallapjai téglalapok, amelyek együtt alkotják a hasáb **palástját** ($P$).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az egyenes hasáb általános képletei',
    body: `Bármilyen sokszög alapú (háromszög, téglalap, trapéz, hatszög) egyenes hasábra igaz:
- **Térfogat:**
$$V = T_{\\text{alap}} \\cdot m$$
- **Palást területe** (kiterítve egy $K_{\\text{alap}}$ szélességű és $m$ magasságú nagy téglalap!):
$$P = K_{\\text{alap}} \\cdot m$$
- **Teljes felszín** ($2$ alaplap + palást):
$$A = 2 \\cdot T_{\\text{alap}} + P = 2 \\cdot T_{\\text{alap}} + K_{\\text{alap}} \\cdot m.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangularPrismFigure variant="right-triangle" />,
    caption: 'Derékszögű háromszög alapú egyenes hasáb: az alaplap területe a két befogó szorzatának fele.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PrismLateralNetFigure baseType="triangle" />,
    caption: 'A hasáb palástja kiterítve egyetlen téglalap, amelynek egyik oldala K(alap), a másik pedig m.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri az alaplap magasságát a hasáb testmagasságával',
    wrong: `„A háromszög alapú hasábban csak egy magasság van, ugyanazzal számolom az alapot és a térfogatot is.”`,
    why: `A háromszög vagy trapéz alaplapnak **saját magassága** van ($m_a$ vagy $m_{\\text{trapéz}}$), amellyel az alapterületet ($T_{\\text{alap}}$) számoljuk; a hasábnak pedig külön **testmagassága** ($m$) van, amellyel szorozva a térfogatot kapjuk!`,
    right: `Mindig írd külön: először $T_{\\text{alap}}$ (a síkidom képletével), majd $V = T_{\\text{alap}} \\cdot m_{\\text{hasáb}}$!`,
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Trapéz és háromszög alapú hasábok a gyakorlatban',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Melyik területképlet kell az alaplaphoz?',
    body: `| Alaplap típusa | Alapterület ($T_{\\text{alap}}$) | Alap kerülete ($K_{\\text{alap}}$) |
|---|---|---|
| **Általános háromszög** | $\\dfrac{a \\cdot m_a}{2}$ | $a + b + c$ |
| **Derékszögű háromszög** ($a \\perp b$) | $\\dfrac{a \\cdot b}{2}$ | $a + b + c$ |
| **Trapéz** ($a \\parallel c$) | $\\dfrac{a + c}{2} \\cdot m_{\\text{trap}}$ | $a + b + c + d$ |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PrismLateralNetFigure
        baseType="trapezoid"
        mLabel="m = 8 cm"
        title="Trapéz alapú egyenes hasáb kiterített hálója"
        footer="A palást itt 4 téglalapból áll, szélességük összege a trapéz kerülete."
      />
    ),
    caption: 'Trapéz alapú hasábnál a palást téglalapjának szélessége a trapéz négy oldalának összege.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Az egyenes körhenger felszíne és térfogata',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Egyenes körhenger',
    body: `Az **egyenes körhenger** két párhuzamos és egybevágó, $r$ sugarú (vagy $d = 2r$ átmérőjű) **kör alaplapból**, valamint a rájuk merőleges, görbült **palástból** áll. Ha a palástot egy alkotója mentén felvágjuk és kiterítjük, pontosan egy **$2r\\pi \\times m$ méretű téglalapot** kapunk!`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A körhenger pontos képletei',
    body: `- **Alapkör területe:** $T_{\\text{alap}} = r^2\\pi$, kerülete: $K_{\\text{alap}} = 2r\\pi = d\\pi$.
- **Térfogat:**
$$V = T_{\\text{alap}} \\cdot m = r^2\\pi \\cdot m$$
- **Palást területe** (a kiterített téglalap területe!):
$$P = K_{\\text{alap}} \\cdot m = 2r\\pi \\cdot m = d\\pi \\cdot m$$
- **Teljes felszín** ($2$ körlap + palást):
$$A = 2r^2\\pi + 2r\\pi m = 2r\\pi(r + m).$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CylinderAndNetFigure />,
    caption: 'A henger palástja kiterítve egy 2rπ szélességű és m magasságú téglalap, ezért P = 2rπ · m.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Gyakorlati hengeres feladatok (tartály, festőhenger, cső)',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Három gyakori gyakorlati helyzet',
    body: `1. **Felül nyitott edény / kút / konzervdoboz tető nélkül:** a felszínhez csak **egy** alapkört számolunk: $A_{\\text{nyitott}} = r^2\\pi + 2r\\pi m$.
2. **Festőhenger / úthenger egy fordulata:** amikor egy $r$ sugarú és $m$ szélességű henger pontosan **egy** teljes fordulatot tesz meg a falon vagy az úton, pontosan a **palástjának** területét ($P = 2r\\pi m$) festi be vagy hengerli le!
3. **Kétoldalt nyitott cső vagy alagút:** itt **egyik** körlap sem szerepel a palástfelületben, csak $P = 2r\\pi m$ (vastag falú cső térfogata pedig a külső és a belső henger térfogatának különbsége: $V = (R^2 - r^2)\\pi m$)!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PracticalCylinderTankFigure variant="water-tank" />,
    caption: 'Hengeres tartályban lévő folyadék térfogata: V(víz) = r²·π·h, ahol h a folyadékoszlop magassága.',
  },

  // ── Összefoglaló kártya ───────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy egyenes hasáb alaplapja egy $3\\text{ cm}$, $4\\text{ cm}$, $5\\text{ cm}$ oldalú derékszögű háromszög, a hasáb magassága $10\\text{ cm}$. Mekkora a hasáb **térfogata**?`,
        levels: NYOLCADIK,
        options: ['$60\\text{ cm}^3$', '$120\\text{ cm}^3$', '$132\\text{ cm}^3$'],
        correct: 0,
        feedback: `A derékszögű háromszög területe $T_{\\text{alap}} = \\frac{3 \\cdot 4}{2} = 6\\text{ cm}^2$. Így a térfogat $V = 6 \\cdot 10 = \\mathbf{60\\text{ cm}^3}$.`,
      },
      {
        question: `Mekkora egy $r = 3\\text{ cm}$ sugarú és $m = 5\\text{ cm}$ magasságú henger **palástjának** területe ($\\pi$-vel kifejezve)?`,
        levels: NYOLCADIK,
        options: ['$15\\pi\\text{ cm}^2$', '$30\\pi\\text{ cm}^2$', '$45\\pi\\text{ cm}^2$'],
        correct: 1,
        feedback: `A palást $P = 2r\\pi \\cdot m = 2 \\cdot 3 \\cdot \\pi \\cdot 5 = \\mathbf{30\\pi\\text{ cm}^2}$.`,
      },
      {
        question: `Egy $r = 4\\text{ cm}$ sugarú és $m = 10\\text{ cm}$ magasságú egyenes körhenger **térfogata** $\\pi$-vel kifejezve:`,
        levels: NYOLCADIK,
        options: ['$40\\pi\\text{ cm}^3$', '$80\\pi\\text{ cm}^3$', '$160\\pi\\text{ cm}^3$'],
        correct: 2,
        feedback: `$V = r^2\\pi \\cdot m = 4^2 \\cdot \\pi \\cdot 10 = 16 \\cdot 10\\pi = \\mathbf{160\\pi\\text{ cm}^3}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a háromszög és trapéz alapú hasábos, a hengeres, a festőhengeres és a vizes tartályos mintapéldákat!`,
  },
];
