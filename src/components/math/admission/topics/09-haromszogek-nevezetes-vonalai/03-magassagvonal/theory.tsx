import type { ExamType, LessonBlock } from '../../../types';
import {
  AltitudeAngleChasingFigure,
  AltitudeDefinitionFigure,
  AltitudeInverseSideFigure,
  AltitudeTypesComparisonFigure,
  OrthocenterLocationFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Magasságvonal és magasságszakasz:** a háromszög egy csúcsából a szemközti oldal **egyenesére** bocsátott merőleges egyenes a **magasságvonal**, a csúcs és a talppont közötti szakasz pedig a **magasságszakasz** ($m_a, m_b, m_c$).`,
  `**Hány magassága van?** Minden háromszögnek **$3$** magassága van, mindegyik oldalhoz tartozik egy-egy magasság.`,
  `**Hol van a talppont?** Hegyesszögű háromszögben az oldalon **belül**; derékszögű háromszögben a két befogó **maga is magasság**; tompaszögű háromszögben két magasság az oldal **meghosszabbítására** (kívülre) esik.`,
  `**Szögszámítás és magasság szerepe:** a magasság két **derékszögű háromszögre** bonthatja a háromszöget ($\\alpha + \\sphericalangle ACT_c = 90^\\circ$). Egy adott alaphoz mindig a rá **merőleges** magasság tartozik (a hosszabb oldalhoz rövidebb magasság jár).`,
];

const SUMMARY_NYOLCADIK = [
  `**Magasságpont ($M$):** a háromszög három magasságvonala mindig **egyetlen pontban**, a **magasságpontban** metszi egymást.`,
  `**A magasságpont helye:** hegyesszögű háromszögben a háromszög **belsejében**, derékszögű háromszögben a **derékszögű csúcsban**, tompaszögű háromszögben a háromszögön **kívül** található.`,
  `**Szögszámítási összefüggés:** két magasság ($AT_a, BT_b$) talppontjainál két derékszög keletkezik, ezért a $CT_bMT_a$ négyszögből $\\sphericalangle AMB = \\sphericalangle T_bMT_a = 180^\\circ - \\gamma$ (hegyesszögű háromszögben).`,
  `**Oldalak és magasságok fordított aránya:** ugyanabban a háromszögben $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$, ezért a **hosszabb oldalhoz rövidebb magasság** tartozik ($a : b = m_b : m_a$).`,
];

/**
 * 9.3 Magasságvonal, magasságpont – ELMÉLET (Tananyag fül).
 */
export const magassagTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Amikor egy hegy csúcsának a magasságát mérjük a talajszinthez képest, nem a hegyoldal lejtőjét mérjük le, hanem **függőlegesen, derékszögben** mérjük a távolságot a vízszintes talaj egyenesétől. Ugyanígy működik a háromszög magassága is! A 6. osztályos felvételin megtanuljuk felismerni és megrajzolni a háromszög magasságait (még tompaszög esetén is!), és egyszerű szögszámításban is használjuk a merőlegességet.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin már mindhárom magasságvonalat együtt vizsgáljuk: megértjük, hol helyezkedik el a **magasságpont** ($M$) hegyes-, derék- és tompaszögű háromszögekben, használjuk a magasságvonalak által létrehozott derékszögű háromszögeket és négyszögeket **szögszámításban**, valamint kihasználjuk az oldalak és a hozzájuk tartozó magasságok **fordított arányosságát**.`,
  },

  // ══════════════════════════════════════════════════════════
  // 6. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: HATODIK,
    title: 'A háromszög magassága és magasságvonala',
  },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Magasságvonal és magasságszakasz',
    body: `A háromszög egy csúcsából a szemközti oldal **egyenesére** bocsátott merőleges egyenest a háromszög **magasságvonalának** nevezzük.
- A csúcstól a szemközti oldal egyenesével való metszéspontig (**talppontig**, pl. $T_c$) tartó szakasz a **magasságszakasz** (röviden **magasság**).
- Jelölés: az $a$ oldalhoz tartozó magasság $m_a$, a $b$ oldalhoz tartozó $m_b$, a $c$ oldalhoz tartozó $m_c$.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AltitudeDefinitionFigure />,
    caption: 'A C csúcsból az AB (vagyis c) oldal egyenesére bocsátott merőleges szakasza az mc magasság.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A ferde oldalt vagy a felezőszakaszt hiszi magasságnak',
    wrong: `„Elég a $C$ csúcsot összekötni az $AB$ oldal középpontjával, az máris a magasság.”`,
    why: `A csúcsot az oldal középpontjával összekötő szakasz általában **ferde** az oldalra, nem zár be vele $90^\\circ$-ot!`,
    right: `A magasság **mindig merőleges ($90^\\circ$)** a szemközti oldal egyenesére — csak szimmetrikus esetben esik az oldal közepére.`,
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'A magasság megrajzolása és helyzete',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Hogyan rajzolunk magasságot derékszögű vonalzóval?',
    body: `1. Illeszd a derékszögű vonalzó egyik befogóját (vagy merőleges segédvonalát) pontosan a kiszemelt oldal **egyenesére**!
2. Csúsztasd a vonalzót az oldal mentén addig, amíg a merőleges éle át nem halad a **szemközti csúcson**!
3. Ha a talppont az oldalon kívülre esne, **hosszabbítsd meg** szaggatott vonallal az oldalt, és húzd meg a merőlegest a csúcsból a meghosszabbított egyenesre!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AltitudeTypesComparisonFigure mode="all" />,
    caption: 'Hegyesszög esetén a magasság belül halad, derékszög esetén a befogó maga a magasság, tompaszög esetén pedig az oldal meghosszabbítására esik.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <AltitudeTypesComparisonFigure
        mode="obtuse-single"
        title="Tompaszög esetén a magasság kívülre esik"
      />
    ),
    caption: 'Ha az egyik alapon fekvő szög tompaszög (B-nél), akkor a C csúcsból bocsátott merőleges az AB meghosszabbítását metszi.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Derékszögű háromszög különleges esete',
    body: `Derékszögű háromszögben a két befogó már eleve **merőleges** egymásra ($90^\\circ$-ot zárnak be). Ezért ha az egyik befogót választod alapnak, a **másik befogó** pontosan a hozzá tartozó magasság — nem is kell újat rajzolni!`,
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Szögek és a magasság szerepe a háromszögben',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'A magasság mint távolság és a derékszögű segédháromszög',
    body: `- **Merőleges távolság:** a $m_c$ magasság pontosan a $C$ csúcs és az $AB$ oldal egyenesének távolsága. Ezért határozza meg a magasság, milyen „magas” a háromszög egy adott alapról nézve!
- **Hosszabb oldal – rövidebb magasság:** ugyanannak a háromszögnek minél hosszabb egy oldala, annál **rövidebb** a hozzá tartozó magasság ($a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$).
- **Szögszámítás:** ha a magasság a háromszögön belül fut, két **derékszögű háromszögre** bontja azt. Az $AT_cC$ derékszögű háromszögben a két hegyesszög összege mindig **$90^\\circ$**!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <AltitudeAngleChasingFigure
        variant="single-altitude"
        alphaLabel="52°"
        askedLabel="?"
        title="Az mc magasság derékszögű háromszöget hoz létre"
      />
    ),
    caption: 'Mivel CTc ⊥ AB, az ATcC háromszögben ∡ATcC = 90°, így a hiányzó felső szög azonnal 90° − α.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <AltitudeInverseSideFigure
        sideALabel="a (hosszabb)"
        sideBLabel="b (rövidebb)"
        maLabel="ma (rövidebb)"
        mbLabel="mb (hosszabb)"
        title="Hosszabb oldalhoz rövidebb magasság tartozik"
        footer="Mivel BC > AC, az a oldalhoz tartozó ma rövidebb, mint mb."
      />
    ),
    caption: 'Ugyanazon háromszög különböző oldalaihoz különböző hosszúságú magasságok tartoznak.',
  },

  // ══════════════════════════════════════════════════════════
  // 8. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A magasságvonalak és a magasságpont',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Magasságvonal és magasságpont (M)',
    body: `A háromszög **magasságvonala** a csúcsból a szemközti oldal egyenesére bocsátott merőleges egyenes, a csúcs és a talppont közötti szakasz pedig a **magasságszakasz** ($m_a, m_b, m_c$).
- Bármely háromszög három magasságvonala **egyetlen pontban** metszi egymást: ez a háromszög **magasságpontja** (jele általában **$M$**).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AltitudeDefinitionFigure />,
    caption: 'Az AB oldalhoz tartozó mc magasság a C csúcs és az AB egyenes közötti merőleges távolság.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrthocenterLocationFigure triangleType="acute" />,
    caption: 'Hegyesszögű háromszögben mindhárom talppont az oldalakra esik, és a magasságpont (M) belül található.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A magasságpont helye hegyes-, derék- és tompaszögű háromszögben',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hol van a magasságpont (M)?',
    body: `| Háromszög típusa | A magasságvonalak viselkedése | A magasságpont ($M$) helye |
|---|---|---|
| **Hegyesszögű** | Mindhárom magasságszakasz a háromszögön belül fut | A háromszög **belsejében** |
| **Derékszögű** | A két befogó maga is magasságvonal | A **derékszögű csúcsban** ($M = C$) |
| **Tompaszögű** | Két magasság az oldal meghosszabbítására esik | A háromszögön **kívül** (a tompaszögű csúcs „mögött”) |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrthocenterLocationFigure triangleType="right" />,
    caption: 'Derékszögű háromszögben az AC és BC befogók merőlegesek egymásra, ezért a magasságpont pontosan a C csúcs.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrthocenterLocationFigure triangleType="obtuse" />,
    caption: 'Tompaszögű háromszögben a három magasságvonal meghosszabbítva a háromszögön kívül, az M pontban találkozik.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a magasságpont helyét derékszögű háromszögben',
    wrong: `„Derékszögű háromszögben a magasságpont az átfogó felezőpontjában van.”`,
    why: `Az átfogó felezőpontja a köré írt kör középpontja, **nem** a magasságpont! A két befogó éppen a derékszögű csúcsban metszi egymást merőlegesen.`,
    right: `Derékszögű háromszög **magasságpontja** mindig a **derékszögű csúcs**!`,
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Szögszámítás magasságvonalakkal és a magasságponttal',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két alapmódszer magasságos szögszámításhoz',
    body: `1. **Derékszögű háromszögben ($90^\\circ$-os kiegészítő szögek):** a $CT_c$ magasság miatt az $AT_cC$ és $BT_cC$ háromszögek derékszögűek, így $\\sphericalangle ACT_c = 90^\\circ - \\alpha$ és $\\sphericalangle BCT_c = 90^\\circ - \\beta$.
2. **Négyszög a magasságpontnál ($CT_bMT_a$):** ha az $AT_a$ és $BT_b$ magasságok metszéspontja $M$, akkor a $CT_bMT_a$ négyszögben két szög derékszög ($90^\\circ$), ezért a négyszög $360^\\circ$-os szögösszegéből:
$$\\sphericalangle T_bMT_a = 360^\\circ - 90^\\circ - 90^\\circ - \\gamma = 180^\\circ - \\gamma.$$
Mivel $\\sphericalangle AMB$ ennek a csúcsszöge, hegyesszögű háromszögben $\\sphericalangle AMB = \\mathbf{180^\\circ - \\gamma}$!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AltitudeAngleChasingFigure
        variant="orthocenter-quad"
        gammaLabel="64°"
        askedLabel="?"
        title="A magasságpontnál keletkező szög kiszámítása"
      />
    ),
    caption: 'A CTbMTa négyszögben a két talppontnál 90°-os szög van, ezért ∡AMB = 180° − γ.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Oldalhossz és magasság fordított kapcsolata',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért teljesül az a · mₐ = b · mᵦ egyenlőség?',
    body: `Egy háromszög minden oldalához tartozó $m$ magasság a szemközti csúcs merőleges távolságát méri az adott oldaltól. Mivel a háromszög mérete rögzített, az oldal és a hozzá tartozó magasság szorzata mindig ugyanakkora ($a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$):
- **A leghosszabb oldalhoz** tartozik a **legrövidebb magasság**, és a **legrövidebb oldalhoz** a **leghosszabb magasság**.
- Arányossági alakban: $\\dfrac{a}{b} = \\dfrac{m_b}{m_a}$ (fordított arányosság).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AltitudeInverseSideFigure
        sideALabel="a = 12 cm"
        sideBLabel="b = 8 cm"
        maLabel="ma = 4 cm"
        mbLabel="mb = 6 cm"
        title="Fordított arányosság: 12 · 4 = 8 · 6 = 48"
        footer="A 12 cm-es oldalhoz 4 cm, a 8 cm-es oldalhoz 6 cm magasság tartozik."
      />
    ),
    caption: 'Ha az egyik oldal másfélszer akkora, mint a másik (12 : 8 = 3 : 2), akkor a hozzá tartozó magasság a másfél része lesz (4 : 6 = 2 : 3).',
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Milyen szöget zár be a háromszög magasságvonala a szemközti oldal egyenesével?`,
        levels: HATODIK,
        options: ['$45^\\circ$-ot', '$60^\\circ$-ot', '$90^\\circ$-ot (derékszöget)'],
        correct: 2,
        feedback: `A magasságvonal definíció szerint **merőleges** a szemközti oldal egyenesére, tehát mindig **$90^\\circ$-os** szöget zár be vele.`,
      },
      {
        question: `Egy tompaszögű háromszögben hol helyezkedhet el a hegyesszögű csúcsból induló magasság talppontja?`,
        levels: HATODIK,
        options: [
          'Mindig az oldal felezőpontjában',
          'A szemközti oldal meghosszabbításán, az oldalszakaszon kívül',
          'Mindig az oldalszakasz belsejében',
        ],
        correct: 1,
        feedback: `Ha a szemközti oldal egyik szomszédos szöge tompa, akkor a merőleges talppontja az oldal **meghosszabbítására** (az oldalon kívülre) esik.`,
      },
      {
        question: `Hol található egy derékszögű háromszög **magasságpontja**?`,
        levels: NYOLCADIK,
        options: [
          'Az átfogó felezőpontjában',
          'A derékszögű csúcsban',
          'A háromszög belsejében',
        ],
        correct: 1,
        feedback: `A két befogó merőleges egymásra, így mindkettő magasságvonal — ezért mindhárom magasságvonal a **derékszögű csúcsban** metszi egymást.`,
      },
      {
        question: `Egy hegyesszögű $ABC$ háromszögben $\\gamma = 70^\\circ$. Mekkora szöget zár be az $A$ és $B$ csúcsból húzott magasságvonal ($\\sphericalangle AMB$)?`,
        levels: NYOLCADIK,
        options: ['$70^\\circ$', '$110^\\circ$', '$140^\\circ$'],
        correct: 1,
        feedback: `A $CT_bMT_a$ négyszög két derékszöge miatt $\\sphericalangle AMB = 180^\\circ - \\gamma = 180^\\circ - 70^\\circ = \\mathbf{110^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a magasság felismeréséről, a tompaszögű háromszög magasságáról és a magassággal végzett szögszámításról szóló mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a magasságpont helyzetéről, a magasságpontos szögszámításról és az oldal–magasság kapcsolatról szóló mintapéldákat!`,
  },
];
