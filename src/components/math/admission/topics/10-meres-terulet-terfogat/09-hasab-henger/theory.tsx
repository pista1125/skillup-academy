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

const SUMMARY_NYOLCADIK = [
  `**Egyenes hasáb:** térfogat $V = T_{\\text{alap}} \\cdot m$, palást $P = K_{\\text{alap}} \\cdot m$, teljes felszín $A = 2 T_{\\text{alap}} + P$. (Keresztmetszet $\\times$ hossz medencénél, csatornánál, töltésnél!)`,
  `**Háromszög és trapéz alap:** derékszögű háromszög $T = \\frac{ab}{2}$, egyenlő szárú háromszögnél a magasság Pitagorasz-tétellel $m_a = \\sqrt{b^2 - (a/2)^2}$, trapéz $T = \\frac{a+c}{2}\\cdot m_{\\text{trap}}$.`,
  `**Egyenes körhenger:** $V = r^2\\pi m$ ($1\\text{ dm}^3 = 1\\text{ l}$), palást $P = 2r\\pi m = d\\pi m$, teljes felszín $A = 2r^2\\pi + 2r\\pi m = 2r\\pi(r + m)$. Nyitott edénynél $1$ alapkör, csőnél $0$ alapkör és $V_{\\text{cső}} = (R^2 - r^2)\\pi m$.`,
  `**Fordított feladatok és méretváltoztatás:** $m = \\frac{V}{T_{\\text{alap}}}$, $r = \\sqrt{\\frac{V}{\\pi m}}$. A sugár duplázása **$4$-szeres**, a magasság duplázása **$2$-szeres** térfogatot ad; téglalap feltekerésekor a szélesebb henger térfogata nagyobb!`,
];

/**
 * 10.9 Hasáb és henger – ELMÉLET (Tananyag fül, kizárólag 8. osztályosoknak / '9-osztaly').
 */
export const hasabHengerTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A téglatest valójában egy különleges egyenes hasáb (téglalap alappal). A 8. osztályos felvételin általánosítjuk mindazt, amit a téglatestről tanultunk: megismerjük a **háromszög, trapéz és sokszög alapú egyenes hasábok**, valamint az **egyenes körhenger** felszínét, térfogatát, kiterített palástját, a **fordított feladatokat**, a **méretváltoztatás** hatásait és a mindennapi gyakorlati példákat (tartály, festőhenger, csővezeték, töltés).`,
  },

  // ── 1. szakasz ────────────────────────────────────────────────────────────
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

  // ── 2. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Háromszög alapú egyenes hasáb',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Derékszögű és egyenlő szárú háromszög alap (Pitagorasz-tétellel)',
    body: `A felvételin a háromszög alapú hasábok két leggyakoribb alaptípusa:
1. **Derékszögű háromszög alap** ($a, b$ befogók, $c$ átfogó):
   - $T_{\\text{alap}} = \\dfrac{a \\cdot b}{2}$, és ha hiányzik a harmadik oldal a palásthoz, a **Pitagorasz-tétellel** kapjuk meg: $c = \\sqrt{a^2 + b^2}$ (pl. $3$-$4$-$5$, $6$-$8$-$10$, $5$-$12$-$13$!).
2. **Egyenlő szárú háromszög alap** ($a$ alap, $b$ egyenlő szárak):
   - Az alaphoz tartozó magasság ($m_a$) **felezi** az alapot, ezért a Pitagorasz-tétellel:
$$m_a = \\sqrt{b^2 - \\left(\\frac{a}{2}\\right)^2}, \\qquad T_{\\text{alap}} = \\frac{a \\cdot m_a}{2}, \\qquad K_{\\text{alap}} = a + 2b.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IsoscelesPrismPythagorasFigure />,
    caption: 'Egyenlő szárú háromszög alaplapnál a magasság két egybevágó derékszögű háromszögre vágja az alapot.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri az alaplap magasságát a hasáb testmagasságával',
    wrong: `„A háromszög alapú hasábban csak egy magasság van, ugyanazzal számolom az alapot és a térfogatot is.”`,
    why: `A háromszög vagy trapéz alaplapnak **saját magassága** van ($m_a$ vagy $m_{\\text{trapéz}}$), amellyel az alapterületet ($T_{\\text{alap}}$) számoljuk; a hasábnak pedig külön **testmagassága** ($m$) van, amellyel szorozva a térfogatot kapjuk!`,
    right: `Mindig írd külön: először $T_{\\text{alap}}$ (a síkidom képletével), majd $V = T_{\\text{alap}} \\cdot m_{\\text{hasáb}}$!`,
  },

  // ── 3. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Trapéz és háromszög alapú hasábok a gyakorlatban',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Keresztmetszet × hossz (medence, töltés, csatorna)',
    body: `Sok gyakorlati feladatban a hasáb **fektetve** szerepel: egy **öntözőcsatorna**, **vasúti töltés**, **sátor** vagy **lejtős fenekű úszómedence** valójában egy fekvő egyenes hasáb, amelynek **keresztmetszete** az alaplap ($T_{\\text{alap}}$), a **hossza** pedig a hasáb testmagassága ($m$)!

| Alaplap / keresztmetszet | Alapterület ($T_{\\text{alap}}$) | Alap kerülete ($K_{\\text{alap}}$) |
|---|---|---|
| **Általános háromszög** | $\\dfrac{a \\cdot m_a}{2}$ | $a + b + c$ |
| **Derékszögű háromszög** ($a \\perp b$) | $\\dfrac{a \\cdot b}{2}$ | $a + b + c$ |
| **Trapéz** ($a \\parallel c$) | $\\dfrac{a + c}{2} \\cdot m_{\\text{trap}}$ | $a + b + c + d$ |
| **Rombusz / deltoid** ($e \\perp f$) | $\\dfrac{e \\cdot f}{2}$ | $4a$ vagy $2(a + b)$ |`,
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
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PracticalCylinderTankFigure variant="trapezoid-prism" />,
    caption: 'Fekvő vagy álló trapéz alapú hasábnál is mindig V = T(trapéz) · m(hasáb).',
  },

  // ── 4. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Az egyenes körhenger fogalma és kiterített hálója',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Egyenes körhenger és kiterített hálója',
    body: `Az **egyenes körhenger** két párhuzamos és egybevágó, $r$ sugarú (vagy $d = 2r$ átmérőjű) **kör alaplapból**, valamint a rájuk merőleges, görbült **palástból** áll.
Ha a palástot egy alkotója mentén felvágjuk és kiterítjük az asztalra, pontosan egy **téglalapot** kapunk:
- a téglalap **szélessége** az alapkör kerülete: $K_{\\text{alap}} = 2r\\pi = d\\pi$,
- a téglalap **magassága** a henger testmagassága: $m$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CylinderAndNetFigure />,
    caption: 'A henger palástja kiterítve egy 2rπ szélességű és m magasságú téglalap, ezért P = 2rπ · m.',
  },

  // ── 5. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Az egyenes körhenger felszíne és térfogata',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A zárt, nyitott henger és az üreges cső képletei',
    body: `- **Alapkör:** $T_{\\text{alap}} = r^2\\pi$, $K_{\\text{alap}} = 2r\\pi = d\\pi$.
- **Palást területe:**
$$P = K_{\\text{alap}} \\cdot m = 2r\\pi \\cdot m = d\\pi \\cdot m.$$
- **Zárt henger teljes felszíne** ($2$ körlap + palást):
$$A = 2r^2\\pi + 2r\\pi m = 2r\\pi(r + m).$$
- **Felül nyitott henger** (vödör, pohár, kút — csak $1$ körlap!):
$$A_{\\text{nyitott}} = r^2\\pi + 2r\\pi m.$$
- **Térfogat** (és literre váltás: $1\\text{ dm}^3 = 1\\text{ liter}$):
$$V = T_{\\text{alap}} \\cdot m = r^2\\pi \\cdot m.$$
- **Vastag falú, üreges cső** (külső sugár $R$, belső sugár $r$):
$$V_{\\text{cső}} = (R^2 - r^2)\\pi \\cdot m.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OpenCylinderAndPipeFigure />,
    caption: 'Mindig ellenőrizd a szövegben: zárt henger (2 körlap), felül nyitott edény (1 körlap) vagy cső (0 körlap)!',
  },

  // ── 6. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Fordított feladatok: magasság és sugár keresése',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hogyan számolunk vissza V-ből vagy P-ből?',
    body: `A 8. osztályos felvételin gyakran a térfogat vagy a palást van megadva, és a **magasságot ($m$)** vagy a **sugarat ($r$)** kell megkeresni:
- **Magasság térfogatból:**
$$m = \\frac{V}{T_{\\text{alap}}} = \\frac{V}{r^2\\pi}.$$
- **Magasság palástból:**
$$m = \\frac{P}{2r\\pi}.$$
- **Sugár palástból:**
$$r = \\frac{P}{2\\pi m}.$$
- **Sugár térfogatból:** először fejezd ki $r^2$-et, majd vonj **négyzetgyököt**!
$$r^2 = \\frac{V}{\\pi m} \\implies r = \\sqrt{\\frac{V}{\\pi m}}.$$`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Trükk: egyszerűsíts π-vel, mielőtt szoroznál!',
    body: `Ha a térfogat vagy palást $\\pi$-vel van megadva (pl. $V = 180\\pi\\text{ cm}^3$ és $m = 5\\text{ cm}$), **soha** ne váltsd át $3{,}14$-re! Egyszerűsíts $\\pi$-vel mindkét oldalon: $r^2\\pi \\cdot 5 = 180\\pi \\implies 5r^2 = 180 \\implies r^2 = 36 \\implies r = \\mathbf{6\\text{ cm}}$!`,
  },

  // ── 7. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Gyakorlati hengeres feladatok (tartály, festőhenger, cső)',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Három klasszikus gyakorlati helyzet',
    body: `1. **Vízszint hengeres tartályban:** ha a folyadék $h$ magasan áll a tartályban, a víz térfogata $V_{\\text{víz}} = r^2\\pi h$. Ha belemerítünk egy tárgyat, a vízszint-emelkedés $\\Delta h = \\dfrac{V_{\\text{tárgy}}}{r^2\\pi}$ (ha a tárgy teljesen ellepődik).
2. **Festőhenger / úthenger egy fordulata:** amikor egy $r$ sugarú (vagy $d$ átmérőjű) és $m$ szélességű henger pontosan **egy** teljes fordulatot tesz meg, pontosan a **palástjának** területét ($P = 2r\\pi m = d\\pi m$) festi be!
3. **Konzervdoboz címkéje:** a papírcímke a doboz **palástját** fedi be, ezért területe pontosan $P = 2r\\pi m$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PracticalCylinderTankFigure variant="water-tank" />,
    caption: 'Hengeres tartályban lévő folyadék térfogata: V(víz) = r²·π·h, ahol h a folyadékoszlop magassága.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PracticalCylinderTankFigure variant="roller" rLabel="r = 3,5 cm" mLabel="m = 20 cm" />,
    caption: 'A festőhenger egy teljes fordulata során pontosan a palást területét (2rπ · m) fedi le.',
  },

  // ── 8. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Méretváltoztatás és összehasonlítás',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Sugár vs. magasság duplázása és téglalap feltekerése',
    body: `Mivel a henger térfogata $V = r^2 \\pi m$:
- Ha csak a **magasságot** duplázzuk ($m \\to 2m$), a térfogat **$2$-szeresére** nő ($r^2\\pi \\cdot 2m = 2V$).
- Ha csak a **sugarat** duplázzuk ($r \\to 2r$), a térfogat **$4$-szeresére** nő ($(2r)^2\\pi m = 4r^2\\pi m = 4V$)!
- Ha **mindkettőt** $k$-szorosára növeljük ($r \\to kr, m \\to km$), a felszín **$k^2$-szeresére**, a térfogat **$k^3$-szorosára** nő!
- **Téglalap feltekerése kétféle irányban:** egy $a \\times b$-s ($a > b$) téglalapból kétféle henger hajlítható (mindkettő palástja $a \\cdot b$). A **hosszabbik** oldalra tekert (szélesebb, alacsonyabb) henger térfogata **mindig nagyobb**, pontosan $\\dfrac{a}{b}$-szerese a magasabb hengerének!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CylinderScalingComparisonFigure />,
    caption: 'A sugár a négyzeten szerepel a térfogatképletben, ezért r duplázása 4-szeres, m duplázása csak 2-szeres térfogatot ad.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RolledRectangleTwoWaysFigure />,
    caption: 'A 20 cm × 12 cm-es lapból hajlított két henger térfogatának aránya 20 : 12 = 5 : 3.',
  },

  // ── 9. szakasz ────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tipikus hasáb- és henger-csapdák és gyors ellenőrzés',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Átmérőt ír a sugár helyére a henger képleteiben',
    wrong: `„Egy $12\\text{ cm}$ átmérőjű, $10\\text{ cm}$ magas henger térfogata $12^2 \\cdot \\pi \\cdot 10 = 1440\\pi\\text{ cm}^3$.”`,
    why: `A képletben a **sugár** ($r = d/2$) szerepel! Ha $d$-t emeled négyzetre, a valódi térfogat **négyszeresét** kapod.`,
    right: `Mindig az első lépés legyen: $d = 12\\text{ cm} \\implies r = 6\\text{ cm}$, innen $V = 6^2 \\cdot \\pi \\cdot 10 = \\mathbf{360\\pi\\text{ cm}^3}$!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: '5 pontos gyors ellenőrzőlista hasáb- és hengerfeladatokhoz',
    body: `1. **Sugár vagy átmérő?** Ha $d$ van megadva, azonnal felezd meg ($r = d / 2$)!
2. **Alaplap magassága vs. testmagasság:** írd fel külön: $m_{\\text{alap}}$ és $m_{\\text{hasáb}}$!
3. **Hány alaplap van?** Zárt test ($2$), nyitott tartály ($1$), vagy csak palást / cső ($0$)?
4. **Mértékegységek és liter:** $1\\text{ dm}^3 = 1\\text{ liter}$, $1\\text{ m}^3 = 1000\\text{ liter}$ — válts mindent azonos egységbe szorzás előtt!
5. **Pontos vagy közelítő $\\pi$?** Nézd meg a feladat végét: $\\pi$-vel kifejezve, $\\pi \\approx 3{,}14$-gyel, vagy $\\pi \\approx \\frac{22}{7}$-del kéri-e a választ!`,
  },

  // ── Összefoglaló kártya ───────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés) ───────────────────────────────────────────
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
        question: `Egy egyenes hasáb alaplapjának kerülete $K_{\\text{alap}} = 24\\text{ cm}$, testmagassága $m = 7\\text{ cm}$. Mekkora a hasáb **palástjának** területe?`,
        levels: NYOLCADIK,
        options: ['$84\\text{ cm}^2$', '$168\\text{ cm}^2$', '$336\\text{ cm}^2$'],
        correct: 1,
        feedback: `A palást kiterítve $K_{\\text{alap}} \\times m$ méretű téglalap: $P = 24 \\cdot 7 = \\mathbf{168\\text{ cm}^2}$.`,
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
      {
        question: `Egy $d = 10\\text{ cm}$ átmérőjű, **felül nyitott** henger magassága $m = 6\\text{ cm}$. Mennyi a felszíne $\\pi$-vel?`,
        levels: NYOLCADIK,
        options: ['$85\\pi\\text{ cm}^2$', '$110\\pi\\text{ cm}^2$', '$160\\pi\\text{ cm}^2$'],
        correct: 0,
        feedback: `$r = 5\\text{ cm}$. Egy alapkör $25\\pi$, a palást $2 \\cdot 5\\pi \\cdot 6 = 60\\pi$, összesen $25\\pi + 60\\pi = \\mathbf{85\\pi\\text{ cm}^2}$.`,
      },
      {
        question: `Egy egyenes körhenger térfogata $V = 125\\pi\\text{ cm}^3$, magassága $m = 5\\text{ cm}$. Mekkora az alapkör **sugara** ($r$)?`,
        levels: NYOLCADIK,
        options: ['$5\\text{ cm}$', '$10\\text{ cm}$', '$25\\text{ cm}$'],
        correct: 0,
        feedback: `$r^2\\pi \\cdot 5 = 125\\pi \\implies r^2 = 25 \\implies r = \\mathbf{5\\text{ cm}}$.`,
      },
      {
        question: `Ha egy henger alapkörének **sugarát megkétszerezzük**, a magasságát pedig változatlanul hagyjuk, hányszorosára nő a **térfogata**?`,
        levels: NYOLCADIK,
        options: ['$2$-szeresére', '$4$-szeresére', '$8$-szorosára'],
        correct: 1,
        feedback: `$V' = (2r)^2\\pi m = 4r^2\\pi m = 4V$, tehát pontosan a **$4$-szeresére** nő!`,
      },
      {
        question: `Egy $18\\text{ cm} \\times 10\\text{ cm}$-es téglalapot kétféleképpen hengerítünk palásttá. Melyik henger térfogata a nagyobb?`,
        levels: NYOLCADIK,
        options: ['Amelyiknek az alapkör kerülete $18\\text{ cm}$', 'Amelyiknek az alapkör kerülete $10\\text{ cm}$', 'Egyenlő a térfogatuk'],
        correct: 0,
        feedback: `A hosszabbik oldalra tekert (szélesebb, alacsonyabb) henger térfogata mindig nagyobb (itt $18 : 10 = 1{,}8$-szorosa a másiknak)!`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a háromszög és trapéz alapú hasábos, a hengeres, a fordított, a csővezetékes és a méretváltoztatásos mintapéldákat!`,
  },
];
