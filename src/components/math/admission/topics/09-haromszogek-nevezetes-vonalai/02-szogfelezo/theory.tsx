import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleBisectorConstructionFigure,
  AngleBisectorDefinitionFigure,
  AngleBisectorLocusFigure,
  BisectorAngleCalcFigure,
  IncenterTriangleFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Definíció:** egy szög **szögfelezője** az a csúcsból induló félegyenes, amely a szöget két **egyenlő nagyságú** részre osztja ($\\frac{\\alpha}{2}$ és $\\frac{\\alpha}{2}$).`,
  `**Szimmetriatengely:** a szögfelező a szög **szimmetriatengelye** (ha összehajtjuk mentén a lapot, a két szár pontosan fedi egymást).`,
  `**Szerkesztés körzővel és vonalzóval:** 1. Ív a csúcsból ($P$ és $Q$ metszéspontok a két száron); 2. Azonos sugarú ívek $P$-ből és $Q$-ból ($M$ metszéspont); 3. Az $OM$ félegyenes megrajzolása.`,
  `**Mellékszögek szögfelezői:** két mellékszög (összegük $180^\\circ$) szögfelezői mindig **merőlegesek egymásra** ($\\frac{\\alpha}{2} + \\frac{\\beta}{2} = 90^\\circ$).`,
];

const SUMMARY_NYOLCADIK = [
  `**Ponthalmaz (mértani hely):** egy szög belső tartományának azon pontjai, amelyek **egyenlő távolságra vannak a két száregyenestől**, pontosan a szög **szögfelezőjén** helyezkednek el (a távolságot mindig merőlegesen mérjük!).`,
  `**A beírt kör középpontja ($O$):** egy háromszög három **belső szögfelezője** mindig **egy pontban ($O$)** metszi egymást, amely mindig a háromszög **belsejében** van.`,
  `**A beírt kör sugara ($r$):** az $O$ pont mindhárom oldaltól egyenlő ($r$) távolságra van, ezért a belsejébe rajzolható $O$ középpontú, $r$ sugarú kör mindhárom oldalt **érinti** (a sugár az érintési pontban merőleges az oldalra).`,
  `**Szögszámítási képlet két belső szögfelezővel:** ha az $A$ és $B$ csúcsból húzott belső szögfelezők $O$-ban találkoznak, akkor $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$.`,
];

/**
 * 9.2 Szögfelező, a beírt kör – ELMÉLET (Tananyag fül).
 */
export const szogfelezoTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ahogy a szakaszt a szakaszfelező merőleges, úgy a szöget a **szögfelező** osztja pontosan két egyenlő részre. A 6. osztályos felvételin biztosan tudnod kell, hogyan szerkesszük meg körzővel és vonalzóval, miért zárnak be derékszöget két mellékszög szögfelezői, és hogyan használjuk szögszámításokban.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szögfelezőt **ponthalmazként** is értelmezzük: pontosan azok a belső pontok vannak rajta, amelyek **egyenlő távolságra vannak a két szártól**. Ebből következik a háromszög egyik legfontosabb tétele: a három belső szögfelező metszéspontja a **beírt kör középpontja ($O$)**. Emellett a felvételi egyik kedvenc szögszámítós témája a két vagy három szögfelező találkozásánál kialakuló szögek kiszámítása.`,
  },

  // ── 6. OSZTÁLY: 1. Fogalom és tulajdonság ────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'A szögfelező fogalma és tulajdonsága',
  },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Szögfelező',
    body: `Egy szög **szögfelezője** az a szög csúcsából kiinduló, a szög belsejében haladó $f$ félegyenes, amely a szöget két **egyenlő nagyságú** részre osztja. Ha a teljes szög $\\alpha$, akkor mindkét félszög nagysága:
$$\\frac{\\alpha}{2}.$$`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AngleBisectorDefinitionFigure />,
    caption: 'Az f szögfelező két egyenlő részre osztja az AOB szöget; egyben a szög szimmetriatengelye is.',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Mit tudunk a szögfelezőről?',
    body: `- Ha az eredeti szög $\\alpha$, akkor a szögfelező két $\\frac{\\alpha}{2}$ nagyságú szögre bontja.
- Megfordítva: ha az egyik félszög $\\varphi$, akkor a teljes szög $2\\varphi$.
- A szögfelező a szög **szimmetriatengelye**: ha a szögfelező mentén félbehajtjuk a rajzot, a két szár pontosan fedi egymást!`,
  },

  // ── 6. OSZTÁLY: 2. Szerkesztés ───────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'A szögfelező szerkesztése körzővel és vonalzóval',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Szerkesztési lépések (3 lépés)',
    body: `Adott az $\\sphericalangle AOB$ szög. Így szerkeszd meg a szögfelezőjét:
1. Szúrd a körzőt a szög **$O$ csúcsába**, és tetszőleges nyílással rajzolj körívet úgy, hogy mindkét szárat metssze! Jelöld a metszéspontokat $P$-vel és $Q$-val ($OP = OQ$).
2. Vedd fel a körzőbe a $PQ$ távolság felénél **nagyobb** nyílást, és **ugyanazzal a nyílással** rajzolj körívet $P$-ből és $Q$-ból is a szög belseje felé! A két ív metszéspontja legyen $M$.
3. Vonalzóval húzd meg az $O$ csúcsból induló, $M$-en áthaladó félegyenest — ez az $f$ **szögfelező**!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AngleBisectorConstructionFigure />,
    caption: 'Először O-ból metsszük el a két szárat (P és Q), majd P-ből és Q-ból azonos sugárral kapjuk az M pontot.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Különböző nyílással rajzol körívet P-ből és Q-ból',
    wrong: `„Miután megjelöltem a $P$ és $Q$ pontokat, $P$-ből kisebb, $Q$-ból nagyobb körzőnyílással metszem el egymást.”`,
    why: `Ha a két körzőnyílás nem egyenlő, akkor $M$ közelebb lesz az egyik szárhoz, így az $OM$ félegyenes **ferde lesz**, nem felezi a szöget!`,
    right: `A $P$ és $Q$ pontból húzott második két körívhez **mindig pontosan ugyanazt a körzőnyílást** használd!`,
  },

  // ── 6. OSZTÁLY: 3. Szögszámítás ──────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'Szögszámítás szögfelezővel és mellékszögekkel',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Két gyakori felvételi szabály',
    body: `1. **Mellékszögek szögfelezői:** két mellékszög összege $180^\\circ$ ($\\alpha + \\beta = 180^\\circ$). Ha mindkettőnek megrajzoljuk a szögfelezőjét ($f_1$ és $f_2$), akkor a két szögfelező által bezárt szög:
$$\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\frac{\\alpha + \\beta}{2} = \\frac{180^\\circ}{2} = \\mathbf{90^\\circ}.$$
Tehát **két mellékszög szögfelezője mindig merőleges egymásra**!
2. **Háromszögben szögfelezővel:** ha az $ABC$ háromszög $A$ csúcsánál lévő $\\alpha$ szöget az $AD$ szögfelező kettéosztja, akkor az $ABD$ vagy az $ACD$ rész-háromszögben az $\\frac{\\alpha}{2}$ félszög segítségével és a $180^\\circ$-os szögösszeggel könnyedén kiszámíthatjuk a hiányzó szögeket.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AngleBisectorDefinitionFigure mode="supplementary" />,
    caption: 'Két mellékszög (α + β = 180°) szögfelezői (f₁ és f₂) mindig 90°-os szöget zárnak be egymással.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <BisectorAngleCalcFigure
        alphaLabel="70°"
        gammaLabel="50°"
        askedLabel="85°"
        title="Szögfelező az ABC háromszögben"
        footer="∠CAD = 35°, így ∠ADC = 95°, mellékszöge ∠ADB = 85°."
      />
    ),
    caption: 'A szögfelező két rész-háromszögre bontja a nagy háromszöget, amelyekben a 180°-os szögösszeggel számolunk.',
  },

  // ── 8. OSZTÁLY: 1. Ponthalmaz ────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A szögfelező mint ponthalmaz (távolság a száraktól)',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Szögfelező mint mértani hely',
    body: `Egy szög belső tartományában azon pontok **halmaza**, amelyek **egyenlő távolságra vannak a szög két szárának egyenesétől**, pontosan a szög **szögfelezője**!
- Ha $P$ rajta van az $f$ szögfelezőn, és $PT_1 \\perp OA$, $PT_2 \\perp OB$, akkor **$PT_1 = PT_2$**.
- Megfordítva: ha egy belső $P$ pont ugyanakkora merőleges távolságra van mindkét szártól ($PT_1 = PT_2$), akkor $P$ biztosan rajta van a szögfelezőn!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AngleBisectorLocusFigure />,
    caption: 'Egy pont és egy egyenes távolságát mindig merőlegesen mérjük: PT₁ ⊥ OA, PT₂ ⊥ OB, és PT₁ = PT₂ = d.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Két metsző egyenes szögfelezői',
    body: `Ha nem csak egy szögtartományt, hanem két **egymást metsző teljes egyenest** nézünk, akkor négy szög (két-két csúcsszög, illetve mellékszög) alakul ki. A két egyenestől egyenlő távolságra lévő pontok halmaza **két, egymásra merőleges egyenes**: a két szögfelező egyenes!`,
  },

  // ── 8. OSZTÁLY: 2. Belső szögfelezők és beírt kör ────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A belső szögfelezők metszéspontja és a beírt kör',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tétel: a háromszögbe írt kör középpontja (O)',
    body: `Egy $ABC$ háromszög mindhárom belső szögéhez megrajzoljuk a szögfelezőt ($f_\\alpha, f_\\beta, f_\\gamma$).

**Miért metszik egymást egyetlen $O$ pontban?**
1. Az $f_\\alpha$ és $f_\\beta$ szögfelezők metszéspontja legyen $O$.
2. Mivel $O \\in f_\\alpha$, az $O$ pont egyenlő távolságra van az $AB$ és $AC$ oldalaktól ($d_{AB} = d_{AC}$).
3. Mivel $O \\in f_\\beta$, az $O$ pont egyenlő távolságra van az $AB$ és $BC$ oldalaktól ($d_{AB} = d_{BC}$).
4. Tehát $d_{AB} = d_{AC} = d_{BC} = r$, vagyis $O$ mindhárom oldaltól ugyanakkora $r$ távolságra van — ezért rajta van a harmadik belső szögfelezőn ($f_\\gamma$) is!

Mivel az $O$ középpontú, $r$ sugarú kör mindhárom oldalt **érinti** (az érintési pontokban a sugár merőleges az oldalra), ez a háromszög **beírt köre**. Az $O$ pont **minden háromszögben (hegyes-, derék- és tompaszögűben is) a háromszög belsejében** helyezkedik el!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IncenterTriangleFigure mode="incenter" />,
    caption: 'A három belső szögfelező az O pontban metszi egymást. A beírt kör mindhárom oldalt érinti, sugara az oldalakra bocsátott merőleges (r).',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a beírt és a köré írt kört',
    wrong: `„Tompaszögű háromszögben a beírt kör középpontja is kívülre kerülhet, és a beírt kör érinti a csúcsokat.”`,
    why: `A belső szögfelezők mindig a háromszög belsejébe mutatnak, így az $O$ metszéspontjuk **soha nem mehet ki** a háromszögből! A csúcsokra illeszkedő kör a **köré írt kör**, az oldalakat érintő kör pedig a **beírt kör**.`,
    right: `**Beírt kör ($O$):** belső szögfelezők metszéspontja, mindig **belül** van, $O$ az **oldalaktól** van egyenlő ($r$) távolságra.`,
  },

  // ── 8. OSZTÁLY: 3. Szögszámítás szögfelezőkkel ───────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Szögszámítás háromszög szögfelezőivel',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két szögfelező által bezárt szög a háromszögben',
    body: `Az $ABC$ háromszögben az $A$ és $B$ csúcsból induló belső szögfelezők az $O$ pontban metszik egymást. Számoljuk ki az $\\sphericalangle AOB$ szöget $\\gamma = \\sphericalangle ACB$ segítségével!
1. Az $ABC$ háromszögben $\\alpha + \\beta + \\gamma = 180^\\circ$, tehát $\\alpha + \\beta = 180^\\circ - \\gamma$.
2. Az $AOB$ háromszögben a két alsó szög $\\frac{\\alpha}{2}$ és $\\frac{\\beta}{2}$, amelyek összege:
$$\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\frac{180^\\circ - \\gamma}{2} = 90^\\circ - \\frac{\\gamma}{2}.$$
3. Így az $O$-nál lévő szög:
$$\\sphericalangle AOB = 180^\\circ - \\left(90^\\circ - \\frac{\\gamma}{2}\\right) = \\mathbf{90^\\circ + \\frac{\\gamma}{2}}.$$
*(Ezt ne csak bemagold, hanem mindig tudd $2$ sorban levezetni is!)*`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <IncenterTriangleFigure
        mode="angle-chasing"
        gammaLabel="γ = 64°"
        askedAobLabel="∠AOB = 122°"
        title="Példa: γ = 64° esetén ∠AOB = 90° + 64°/2 = 122°"
        footer="α/2 + β/2 = 58°, így ∠AOB = 180° − 58° = 122°."
      />
    ),
    caption: 'Két belső szögfelező metszéspontjánál lévő tompaszög mindig 90° + γ/2.',
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy $116^\\circ$-os szög szögfelezője két egyenlő részre osztja a szöget. Mekkora az egyik félszög?`,
        levels: HATODIK,
        options: ['$53^\\circ$', '$58^\\circ$', '$64^\\circ$'],
        correct: 1,
        feedback: `A szögfelező megfelezi a szöget: $\\frac{116^\\circ}{2} = \\mathbf{58^\\circ}$.`,
      },
      {
        question: `Két mellékszög közül az egyik $130^\\circ$, a másik $50^\\circ$. Mekkora szöget zár be egymással a két szög szögfelezője?`,
        levels: HATODIK,
        options: ['$40^\\circ$', '$65^\\circ$', '$90^\\circ$'],
        correct: 2,
        feedback: `A két félszög összege $\\frac{130^\\circ}{2} + \\frac{50^\\circ}{2} = 65^\\circ + 25^\\circ = \\mathbf{90^\\circ}$. Két mellékszög szögfelezője mindig merőleges!`,
      },
      {
        question: `Mitől van egyenlő távolságra egy háromszög belső szögfelezőinek $O$ metszéspontja?`,
        levels: NYOLCADIK,
        options: [
          'A háromszög három csúcsától',
          'A háromszög három oldalának egyenesétől',
          'Csak az alap két végpontjától',
        ],
        correct: 1,
        feedback: `A belső szögfelezők metszéspontja ($O$) a beírt kör középpontja, amely a **háromszög három oldalától** van egyenlő ($r$) távolságra.`,
      },
      {
        question: `Egy $ABC$ háromszögben $\\gamma = 70^\\circ$. Az $A$ és $B$ csúcsból induló belső szögfelezők az $O$ pontban metszik egymást. Mekkora az $\\sphericalangle AOB$ szög?`,
        levels: NYOLCADIK,
        options: ['$110^\\circ$', '$125^\\circ$', '$140^\\circ$'],
        correct: 1,
        feedback: `Használjuk az összefüggést: $\\sphericalangle AOB = 90^\\circ + \\frac{70^\\circ}{2} = 90^\\circ + 35^\\circ = \\mathbf{125^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szögfelezős és mellékszöges szögszámítási mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szögfelezős szögszámításokat és a beírt körös mintapéldákat!`,
  },
];
