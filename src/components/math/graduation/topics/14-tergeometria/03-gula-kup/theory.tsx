import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ConeAxialSectionFigure,
  ConeNetSectorFigure,
  FrustumSimilarityFigure,
  PyramidAnglesTrigFigure,
  RegularTetrahedronFigure,
  SquarePyramidTrianglesFigure,
  TruncatedConeSectionFigure,
  TruncatedPyramidFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.3 Gúla, kúp és csonka testek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const gulaKupTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **gúla, forgáskúp, csonka gúla és csonka kúp** a középszintű érettségi térgeometriai feladatainak egyik legkedveltebb területe. Az I. részben rendszeresen kérdeznek **szabályos négyzet alapú gúla** vagy **forgáskúp** felszínét, térfogatát, magasságát, alkotóját, illetve a **kúp palástjának kiterítésekor** kapott körcikk középponti szögét. A II. részben gyakoriak a gyakorlati szöveges feladatok: sátor, tető, virágcserép, vödör, tölcsér vagy pohár **űrtartalma** (literbe átszámítva!) és **anyagigénye** (csonka kúp palástja, nyitott edény felszíne). A biztos siker kulcsa, hogy minden testnél azonnal felismerd a **jellegzetes derékszögű háromszögeket**, és ne keverd össze a testmagasságot ($m$) az oldallap-magassággal ($m_o$) vagy az alkotóval ($a$).`,
    typicalTasks: [
      'Egy szabályos négyzet alapú gúla alapéle $12\\text{ cm}$, testmagassága $8\\text{ cm}$. Számítsd ki a gúla oldallapjának magasságát, felszínét és térfogatát!',
      'Egy forgáskúp alapkörének sugara $6\\text{ cm}$, alkotója $10\\text{ cm}$. Számítsd ki a kúp magasságát, felszínét, térfogatát és a kiterített palást középponti szögét!',
      'Egy $12\\text{ cm}$ sugarú félkörből kúppalástot hajtogatunk. Mekkora a keletkező kúp alapkörének sugara, magassága és térfogata?',
      'Egy vödör csonka kúp alakú, alsó sugara $10\\text{ cm}$, felső sugara $15\\text{ cm}$, magassága $24\\text{ cm}$. Hány liter víz fér bele, és mennyi lemez kell a nyitott vödör elkészítéséhez?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű képletbiztonságon túl elvárják a **csonka gúla és csonka kúp térfogat- és palástképletének levezetését** a test teljes gúlává vagy kúppá való kiegészítésével és **hasonlósággal**. Gyakoriak a **szögfüggvényes térgeometriai feladatok** (oldallap és oldalél hajlásszöge az alapsíkkal, szomszédos oldallapok hajlásszöge, tengelymetszet csúcsszöge), a **térfogatarányos és vízszint-feladatok** (hasonló testek térfogataránya $k^3$), valamint a **szélsőérték-feladatok** (pl. adott alkotójú kúp maximális térfogata, vagy kúpba írt henger/gömb optimalizálása).`,
    typicalTasks: [
      'Vezesd le a csonka kúp $V = \\frac{\\pi m}{3}(R^2 + Rr + r^2)$ térfogatképletét a teljes kúp és a levágott kúp hasonlóságával!',
      'Egy szabályos négyzet alapú gúla oldallapjai $60^\\circ$-os szöget zárnak be az alapsíkkal, alapéle $10\\text{ cm}$. Számítsd ki az oldalél hajlásszögét, a gúla felszínét és térfogatát!',
      'Egy kúp alakú pohár magassága $12\\text{ cm}$. Milyen magasra kell tölteni vízzel, hogy a benne lévő víz térfogata a pohár térfogatának pontosan a fele legyen?',
      'Egy $a = 15\\text{ cm}$ alkotójú forgáskúp térfogata mikor maximális? Határozd meg a maximális térfogatú kúp sugarát, magasságát és nyílásszögét!',
    ],
  },
  {
    type: 'text',
    body: `A hasábok és a hengerek két párhuzamos, egybevágó alappal rendelkeznek, ezért térfogatuk egyszerűen $T_a \\cdot m$. A **gúlák** és a **kúpok** ezzel szemben egyetlen alaplapból „csúcsosodnak ki” egy külső pontba — emiatt térfogatuk pontosan az azonos alapú és magasságú hasáb vagy henger térfogatának **harmadrésze** ($\\frac{1}{3}T_a \\cdot m$). Ha egy gúlából vagy kúpból az alapsíkkal párhuzamos síkkal levágjuk a csúcsát, **csonka gúlát**, illetve **csonka kúpot** kapunk.`,
  },

  // ── 1. A gúla fogalma és a szabályos gúlák jellegzetes derékszögű háromszögei ──
  { type: 'section', title: 'A gúla fogalma és a szabályos gúlák jellegzetes derékszögű háromszögei' },
  {
    type: 'definition',
    term: 'Gúla, egyenes gúla és szabályos gúla',
    body: `Ha egy síkban fekvő sokszög (**alaplap**) minden pontját összekötjük a síkon kívül fekvő $M$ ponttal (**csúcs**), akkor az így kapott poliédert **gúlának** nevezzük.
- A csúcsnak az alapsíktól való távolsága a gúla **testmagassága** ($m$).
- A csúcsból az alaplap csúcsaiba húzott szakaszok az **oldalélek** ($b$), az alaplap oldalai fölötti háromszögek az **oldallapok**.
- **Szabályos $n$-oldalú gúla:** az alaplap szabályos $n$-szög, és a csúcs merőleges vetülete (a magasság $O$ talppontja) pontosan az alaplap középpontja. Ekkor minden oldalél egyenlő, és az oldallapok egybevágó **egyenlő szárú háromszögek**, amelyek magasságát **oldallap-magasságnak** ($m_o$) nevezzük.`,
  },
  {
    type: 'rule',
    title: 'Jellegzetes derékszögű háromszögek szabályos gúlákban',
    body: `Szabályos gúlákban szinte minden számítás két-három **derékszögű háromszög** Pitagorasz-tételére (vagy szögfüggvényeire) épül. Jelölje $r_a$ az alaplapba írt kör sugarát, $R_a$ az alaplap köré írt kör sugarát, $a$ az alapélt, $b$ az oldalélt, $m$ a testmagasságot, $m_o$ az oldallap magasságát:
1. **Testmagasság – beírt kör sugara – oldallap-magasság** ($OMF$ háromszög, ahol $F$ egy alapél felezőpontja):
$$
m^2 + r_a^2 = m_o^2.
$$
2. **Testmagasság – körülírt kör sugara – oldalél** ($OMA$ háromszög, ahol $A$ az alaplap egy csúcsa):
$$
m^2 + R_a^2 = b^2.
$$
3. **Egy oldallap fele** ($MFA$ háromszög, az oldallap magassága felezi az alapélt):
$$
m_o^2 + \\left(\\frac{a}{2}\\right)^2 = b^2.
$$

| Szabályos alaplap (él: $a$) | Alapterület ($T_a$) | Beírt kör sugara ($r_a$) | Körülírt kör sugara ($R_a$) |
| :--- | :--- | :--- | :--- |
| Szabályos háromszög | $\\dfrac{a^2\\sqrt{3}}{4}$ | $\\dfrac{a\\sqrt{3}}{6}$ | $\\dfrac{a\\sqrt{3}}{3}$ |
| Négyzet | $a^2$ | $\\dfrac{a}{2}$ | $\\dfrac{a\\sqrt{2}}{2}$ |
| Szabályos hatszög | $\\dfrac{3a^2\\sqrt{3}}{2}$ | $\\dfrac{a\\sqrt{3}}{2}$ | $a$ |`,
  },
  {
    type: 'figure',
    figure: <SquarePyramidTrianglesFigure />,
    caption: 'A szabályos négyzet alapú gúla két legfontosabb derékszögű háromszöge: balra az OMF (m, a/2, m_o), jobbra az OMC (m, a√2/2, b).',
  },
  {
    type: 'rule',
    title: 'Szabályos tetraéder speciális képletei',
    body: `A **szabályos tetraéder** olyan szabályos háromszög alapú gúla, amelynek mind a 6 éle egyenlő ($a$), vagyis mind a 4 lapja egybevágó szabályos háromszög. Mivel $R_a = \\frac{a\\sqrt{3}}{3}$ és $b = a$:
- **Magassága:** $m = \\sqrt{a^2 - \\left(\\frac{a\\sqrt{3}}{3}\\right)^2} = \\sqrt{\\frac{2}{3}a^2} = \\dfrac{a\\sqrt{6}}{3}$.
- **Felszíne:** $A = 4 \\cdot \\dfrac{a^2\\sqrt{3}}{4} = a^2\\sqrt{3}$.
- **Térfogata:** $V = \\dfrac{1}{3} \\cdot \\dfrac{a^2\\sqrt{3}}{4} \\cdot \\dfrac{a\\sqrt{6}}{3} = \\dfrac{a^3\\sqrt{2}}{12}$.`,
  },
  {
    type: 'figure',
    figure: <RegularTetrahedronFigure />,
    caption: 'A szabályos tetraéder minden éle a; a magasság talppontja az alapháromszög S súlypontja, ahonnan a csúcsok távolsága R = a√3/3.',
  },
  {
    type: 'tip',
    title: 'Ne magolj, rajzolj ki egyetlen derékszögű háromszöget!',
    body: `Gúla feladatoknál az első lépés mindig az, hogy külön síkban felrajzolod a keresett adatot tartalmazó **derékszögű háromszöget** (pl. $m$, $a/2$, $m_o$ vagy $m$, $a\\sqrt{2}/2$, $b$). Figyelj arra, hogy a **négyzet alapú gúlánál** az oldallap magassága ($m_o$) **mindig nagyobb**, mint a testmagasság ($m$), mert $m_o$ az átfogó az $OMF$ derékszögű háromszögben!`,
  },

  // ── 2. A gúla felszíne és térfogata ───────────────────────────
  { type: 'section', title: 'A gúla felszíne és térfogata' },
  {
    type: 'rule',
    title: 'A gúla felszíne és térfogata',
    body: `Bármely (akár ferde, akár szabályos) gúla esetén:
$$
A = T_a + T_p, \\qquad V = \\frac{1}{3} T_a \\cdot m,
$$
ahol $T_a$ az alaplap területe, $T_p$ a palást (az oldallapok területének összege), $m$ pedig a testmagasság.

**Szabályos $n$-oldalú gúla palástja:** mivel az $n$ darab oldallap egybevágó, $a$ alapú és $m_o$ magasságú háromszög:
$$
T_p = n \\cdot \\frac{a \\cdot m_o}{2} = \\frac{K_a \\cdot m_o}{2},
$$
ahol $K_a = n \\cdot a$ az alaplap kerülete. Speciálisan **szabályos négyzet alapú gúlánál**:
$$
A = a^2 + 2 a m_o, \\qquad V = \\frac{1}{3} a^2 m.
$$`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a felszínnél, hogy az alaplap bele tartozik-e!',
    body: `Szöveges érettségi feladatokban (pl. gúla alakú sátorponyva, tetőfedés, nyitott tölcsér) gyakran **csak a palást ($T_p$)** kell, az alaplap nem! Mindig olvasd el figyelmesen, hogy a feladat a teljes felszínt vagy csak a palást területét kérdezi.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy szabályos négyzet alapú gúla alapéle $a = 10\\text{ cm}$, testmagassága $m = 12\\text{ cm}$. Mekkora az oldallap magassága ($m_o$)?`,
        options: ['$13\\text{ cm}$', '$\\sqrt{244}\\text{ cm}$', '$11\\text{ cm}$', '$17\\text{ cm}$'],
        correct: 0,
        feedback: `Az $OMF$ derékszögű háromszög befogói $m = 12$ és $a/2 = 5$, így $m_o = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\text{ cm}$.`,
      },
      {
        question: `Mekkora az előző ($a = 10\\text{ cm}$, $m = 12\\text{ cm}$) négyzet alapú gúla térfogata?`,
        options: ['$1200\\text{ cm}^3$', '$400\\text{ cm}^3$', '$600\\text{ cm}^3$', '$433\\text{ cm}^3$'],
        correct: 1,
        feedback: `$V = \\frac{1}{3} a^2 m = \\frac{1}{3} \\cdot 10^2 \\cdot 12 = 400\\text{ cm}^3$. Ne felejtsd el az $\\frac{1}{3}$-os szorzót!`,
      },
      {
        question: `Egy szabályos tetraéder éle $a = 6\\text{ cm}$. Mennyi a felszíne?`,
        options: ['$18\\sqrt{3}\\text{ cm}^2$', '$72\\sqrt{3}\\text{ cm}^2$', '$36\\sqrt{3}\\text{ cm}^2$', '$36\\text{ cm}^2$'],
        correct: 2,
        feedback: `A szabályos tetraéder 4 egybevágó szabályos háromszögből áll: $A = a^2\\sqrt{3} = 6^2\\sqrt{3} = 36\\sqrt{3}\\text{ cm}^2$.`,
      },
    ],
  },

  // ── 3. A forgáskúp fogalma, alkotója, felszíne és térfogata ──
  { type: 'section', title: 'A forgáskúp fogalma, alkotója, felszíne és térfogata' },
  {
    type: 'definition',
    term: 'Egyenes körkúp (forgáskúp)',
    body: `Az **egyenes körkúp (forgáskúp)** olyan forgástest, amely egy derékszögű háromszög egyik befogója (a **tengely**) körüli megforgatásával keletkezik.
- A forgástengely hossza a kúp **magassága** ($m$).
- A másik befogó az alapkör **sugara** ($r$).
- Az átfogó a kúp **alkotója** ($a$).
- A kúp tengelyén átmenő síkmetszet (a **tengelymetszet**) egy $2r$ alapú, $a$ szárú, $m$ magasságú **egyenlő szárú háromszög**.`,
  },
  {
    type: 'rule',
    title: 'A forgáskúp alkotója, felszíne és térfogata',
    body: `Az $r$ alapkör-sugarú, $m$ magasságú forgáskúp alapvető összefüggései:
1. **Alkotó (Pitagorasz-tétel a tengelymetszet felében):**
$$
a = \\sqrt{r^2 + m^2} \\qquad (a^2 = r^2 + m^2).
$$
2. **Alapterület, palástterület és teljes felszín:**
$$
T_a = r^2\\pi, \\qquad T_p = r\\pi a, \\qquad A = r^2\\pi + r\\pi a = r\\pi(r + a).
$$
3. **Térfogat:**
$$
V = \\frac{1}{3} r^2\\pi m.
$$`,
  },
  {
    type: 'figure',
    figure: <ConeAxialSectionFigure />,
    caption: 'A forgáskúp (balra) és tengelymetszete (jobbra): a tengelymetszet egyenlő szárú háromszög, amelyet a magasság két egybevágó r, m, a derékszögű háromszögre bont.',
  },
  {
    type: 'tip',
    title: 'Pitagoraszi számhármasok és tengelymetszet típusfeladatok',
    body: `Az érettségin a kúp $(r; m; a)$ adatai gyakran pitagoraszi számhármasok: $(3; 4; 5)$, $(6; 8; 10)$, $(5; 12; 13)$, $(8; 15; 17)$. Különösen figyelj két gyakori megfogalmazásra:
- **„Szabályos háromszög a tengelymetszete”** $\\implies$ az alap ($2r$) egyenlő a szárral ($a$), vagyis **$a = 2r$** és $m = r\\sqrt{3}$!
- **„Derékszögű háromszög a tengelymetszete”** $\\implies$ a csúcsszög $90^\\circ$, tehát a tengelymetszet fele $45^\\circ$-os derékszögű háromszög, vagyis **$m = r$** és $a = r\\sqrt{2}$!`,
  },

  // ── 4. A forgáskúp palástjának kiterítése körcikké ────────────
  { type: 'section', title: 'A forgáskúp palástjának kiterítése körcikké' },
  {
    type: 'rule',
    title: 'A kiterített palást körcikkének sugara, ívhossza és középponti szöge',
    body: `Ha egy forgáskúp palástját egy alkotója mentén felvágjuk és síkba terítjük, egy **körcikket** kapunk, amelynek:
- **sugara** a kúp **alkotója** ($R_{\\text{körcikk}} = a$),
- **ívhossza** megegyezik a kúp **alapkörének kerületével** ($i = 2r\\pi$).

Ebből azonnal következik a körcikk **$\\varphi$ középponti szöge** (fokban és radiánban):
$$
\\frac{\\varphi}{360^\\circ} = \\frac{2r\\pi}{2a\\pi} = \\frac{r}{a} \\quad \\Longrightarrow \\quad \\varphi = \\frac{r}{a} \\cdot 360^\\circ \\qquad \\left(\\text{radiánban: } \\varphi = \\frac{2r\\pi}{a}\\right).
$$
A körcikk területe pontosan megadja a kúp palástképletét:
$$
T_p = \\frac{i \\cdot a}{2} = \\frac{2r\\pi \\cdot a}{2} = r\\pi a.
$$`,
  },
  {
    type: 'figure',
    figure: <ConeNetSectorFigure />,
    caption: 'A kúp palástjának kiterítésekor a körcikk sugara az alkotó (a), ívhossza pedig az alapkör kerülete (2rπ).',
  },
  {
    type: 'tip',
    title: 'Visszaalakítás körcikkből kúppá (érettségi kedvenc!)',
    body: `Ha a feladat egy $R$ sugarú, $\\varphi$ középponti szögű körcikkből (pl. félkörből, negyedkörből, $120^\\circ$-os körcikkből) hajtogat kúpot, mindig ebben a sorrendben haladj:
1. A kúp alkotója a körcikk sugara: **$a = R$**.
2. A kúp alapkörének sugara a középponti szög arányából: **$r = a \\cdot \\dfrac{\\varphi}{360^\\circ}$**. (Félkörnél $\\varphi = 180^\\circ \\implies r = \\frac{a}{2}$; negyedkörnél $\\varphi = 90^\\circ \\implies r = \\frac{a}{4}$.)
3. Ezután a kúp magassága: **$m = \\sqrt{a^2 - r^2}$**.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy forgáskúp alapkörének sugara $r = 5\\text{ cm}$, magassága $m = 12\\text{ cm}$. Mennyi a palástjának területe?`,
        options: ['$60\\pi\\text{ cm}^2$', '$65\\pi\\text{ cm}^2$', '$90\\pi\\text{ cm}^2$', '$130\\pi\\text{ cm}^2$'],
        correct: 1,
        feedback: `Az alkotó $a = \\sqrt{5^2 + 12^2} = 13\\text{ cm}$, így a palást területe $T_p = r\\pi a = 5\\cdot 13\\pi = 65\\pi\\text{ cm}^2$.`,
      },
      {
        question: `Mekkora a kiterített palást középponti szöge egy olyan kúpnak, amelynek tengelymetszete szabályos háromszög?`,
        options: ['$90^\\circ$', '$120^\\circ$', '$180^\\circ$', '$240^\\circ$'],
        correct: 2,
        feedback: `Szabályos háromszög tengelymetszetnél $a = 2r$, ezért $\\varphi = \\frac{r}{a}\\cdot 360^\\circ = \\frac{1}{2}\\cdot 360^\\circ = 180^\\circ$ (félkör!).`,
      },
      {
        question: `Egy $12\\text{ cm}$ sugarú, $120^\\circ$-os körcikkből kúppalástot hajtogatunk. Mekkora a keletkező kúp alapkörének sugara?`,
        options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$4\\text{ cm}$'],
        correct: 3,
        feedback: `$a = 12\\text{ cm}$, és $r = a \\cdot \\frac{120^\\circ}{360^\\circ} = 12 \\cdot \\frac{1}{3} = 4\\text{ cm}$.`,
      },
    ],
  },

  // ── 5. A csonka gúla fogalma, felszíne és térfogata ───────────
  { type: 'section', title: 'A csonka gúla fogalma, felszíne és térfogata' },
  {
    type: 'definition',
    term: 'Csonka gúla',
    body: `Ha egy gúlát az alapsíkjával párhuzamos síkkal elmetsszük, és a csúcsot tartalmazó részt elhagyjuk, a megmaradó testet **csonka gúlának** nevezzük.
- A két párhuzamos, egymáshoz hasonló sokszög az **alsó alaplap** ($T_1$) és a **felső fedőlap** ($T_2$).
- A két párhuzamos sík távolsága a csonka gúla **magassága** ($m$).
- Az oldallapok **trapézok**; szabályos csonka gúla esetén egybevágó **húrtrapézok**, amelyek magassága az oldallap-magasság ($m_o$).`,
  },
  {
    type: 'rule',
    title: 'A csonka gúla felszíne, térfogata és jellegzetes derékszögű háromszögei',
    body: `Bármely csonka gúla ($T_1$ alsó alapterület, $T_2$ felső alapterület, $m$ magasság) esetén:
$$
A = T_1 + T_2 + T_p, \\qquad V = \\frac{m}{3}\\left(T_1 + \\sqrt{T_1 T_2} + T_2\\right).
$$

**Szabályos négyzet alapú csonka gúla** ($a_1 > a_2$ alapélekkel, $T_1 = a_1^2$, $T_2 = a_2^2$, $\\sqrt{T_1 T_2} = a_1 a_2$):
- **Térfogat:** $V = \\dfrac{m}{3}\\left(a_1^2 + a_1 a_2 + a_2^2\\right)$.
- **Oldallap-magasság ($m_o$):** a trapéz oldallap és a testmagasság derékszögű háromszögéből:
$$
m_o^2 = m^2 + \\left(\\frac{a_1 - a_2}{2}\\right)^2.
$$
- **Palástterület (4 egybevágó húrtrapéz):**
$$
T_p = 4 \\cdot \\frac{a_1 + a_2}{2} \\cdot m_o = 2(a_1 + a_2)m_o.
$$
- **Oldalél ($b$):** az oldalél-hármas derékszögű háromszögéből: $b^2 = m_o^2 + \\left(\\frac{a_1 - a_2}{2}\\right)^2 = m^2 + \\frac{(a_1 - a_2)^2}{2}$.`,
  },
  {
    type: 'figure',
    figure: <TruncatedPyramidFigure />,
    caption: 'Szabályos négyzet alapú csonka gúla: a jobb oldali derékszögű háromszög befogói m és (a₁ − a₂)/2, átfogója a trapéz oldallap m_o magassága.',
  },
  {
    type: 'tip',
    title: 'Ne hagyd ki a középső √(T₁T₂) tagot!',
    body: `A csonka gúla térfogatképletében a $T_1$ és $T_2$ mellett ott van a **mértani közepük** ($\\sqrt{T_1 T_2}$) is! Gyors önellenőrzés: ha $T_2 = 0$ (visszakapjuk a teljes gúlát), a képlet $V = \\frac{m}{3}T_1$-et ad; ha $T_2 = T_1$ (hasáb), akkor $\\frac{m}{3}(T_1 + T_1 + T_1) = T_1 m$-et ad — mindkét határeset stimmel!`,
  },

  // ── 6. A csonka kúp fogalma, alkotója, felszíne és térfogata ──
  { type: 'section', title: 'A csonka kúp fogalma, alkotója, felszíne és térfogata' },
  {
    type: 'definition',
    term: 'Egyenes csonka kúp',
    body: `Az **egyenes csonka kúp** egy derékszögű trapéz merőleges szára (a **tengely**) körüli megforgatásával — vagy egy forgáskúp alapsíkkal párhuzamos síkkal való elmetszésével — keletkező forgástest.
- Alsó alapkörének sugara $R$, felső fedőkörének sugara $r$ ($R > r$), magassága $m$, alkotója $a$.
- **Tengelymetszete** egy $2R$ és $2r$ alapú, $a$ szárú, $m$ magasságú **húrtrapéz**.`,
  },
  {
    type: 'rule',
    title: 'A csonka kúp alkotója, felszíne és térfogata',
    body: `Az $R$ és $r$ sugarú ($R > r$), $m$ magasságú egyenes csonka kúp képletei:
1. **Alkotó** (a tengelymetszet húrtrapézának szélén levágott derékszögű háromszögből):
$$
a = \\sqrt{m^2 + (R - r)^2} \\qquad \\bigl(a^2 = m^2 + (R - r)^2\\bigr).
$$
2. **Palástterület és teljes felszín:**
$$
T_p = \\pi(R + r)a, \\qquad A = R^2\\pi + r^2\\pi + \\pi(R + r)a = \\pi\\bigl(R^2 + r^2 + (R + r)a\\bigr).
$$
3. **Térfogat:**
$$
V = \\frac{\\pi m}{3}\\left(R^2 + Rr + r^2\\right).
$$`,
  },
  {
    type: 'figure',
    figure: <TruncatedConeSectionFigure />,
    caption: 'A csonka kúp (balra) és húrtrapéz tengelymetszete (jobbra): az alkotó a derékszögű háromszög átfogója, befogói m és R − r.',
  },
  {
    type: 'tip',
    title: 'R − r az alkotóban, R + r a palástban!',
    body: `Sok érettségiző összekeveri az előjelet a csonka kúp két képletében:
- Az **alkotónál** a sugarak **különbsége** kell: $a = \\sqrt{m^2 + (R - r)^2}$ (hiszen ha $R = r$, henger lesz, és $a = m$).
- A **palástnál** a sugarak **összege** kell: $T_p = \\pi(R + r)a$ (hiszen ha $R = r$, henger lesz, és $T_p = 2r\\pi m$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy csonka kúp sugarai $R = 9\\text{ cm}$ és $r = 3\\text{ cm}$, magassága $m = 8\\text{ cm}$. Mekkora az alkotója?`,
        options: ['$10\\text{ cm}$', '$\\sqrt{208}\\text{ cm}$', '$14\\text{ cm}$', '$\\sqrt{100} = 12\\text{ cm}$'],
        correct: 0,
        feedback: `$R - r = 9 - 3 = 6\\text{ cm}$, így $a = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ cm}$.`,
      },
      {
        question: `Mennyi az előző ($R = 9\\text{ cm}$, $r = 3\\text{ cm}$, $a = 10\\text{ cm}$) csonka kúp palástjának területe?`,
        options: ['$60\\pi\\text{ cm}^2$', '$120\\pi\\text{ cm}^2$', '$90\\pi\\text{ cm}^2$', '$240\\pi\\text{ cm}^2$'],
        correct: 1,
        feedback: `$T_p = \\pi(R + r)a = \\pi(9 + 3)\\cdot 10 = 120\\pi\\text{ cm}^2$.`,
      },
      {
        question: `Egy csonka gúla alsó alapterülete $T_1 = 36\\text{ cm}^2$, felső alapterülete $T_2 = 16\\text{ cm}^2$, magassága $m = 6\\text{ cm}$. Mekkora a térfogata?`,
        options: ['$104\\text{ cm}^3$', '$156\\text{ cm}^3$', '$152\\text{ cm}^3$', '$228\\text{ cm}^3$'],
        correct: 2,
        feedback: `$\\sqrt{T_1 T_2} = \\sqrt{36 \\cdot 16} = 24$, így $V = \\frac{6}{3}(36 + 24 + 16) = 2 \\cdot 76 = 152\\text{ cm}^3$.`,
      },
    ],
  },

  // ── 7. EMELT: A csonka gúla és a csonka kúp térfogatképletének levezetése ──
  {
    type: 'section',
    levels: EMELT,
    title: 'A csonka gúla és a csonka kúp térfogatképletének levezetése',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Levezetés kiegészítéssel és hasonlósággal',
    body: `Egészítsük ki a csonka gúlát (vagy csonka kúpot) teljes gúlává (kúppá)! Jelölje $h$ a levágott felső kis test magasságát, így a teljes test magassága $M = m + h$.

1. **Csonka kúp térfogata ($R > r$):** A tengelymetszetben a kis kúp és a nagy kúp hasonló, ezért:
$$
\\frac{h}{m + h} = \\frac{r}{R} \\implies hR = mr + hr \\implies h = \\frac{mr}{R - r}, \\qquad m + h = \\frac{mR}{R - r}.
$$
A csonka kúp térfogata a nagy és a kis kúp térfogatának különbsége:
$$
V = \\frac{1}{3}R^2\\pi(m + h) - \\frac{1}{3}r^2\\pi h = \\frac{\\pi m}{3} \\cdot \\frac{R^3 - r^3}{R - r}.
$$
Az $R^3 - r^3 = (R - r)(R^2 + Rr + r^2)$ nevezetes azonossággal egyszerűsítve:
$$
V = \\frac{\\pi m}{3}\\left(R^2 + Rr + r^2\\right).
$$

2. **Csonka kúp palástja:** Ha a kis kúp alkotója $x$, akkor $\\frac{x}{x + a} = \\frac{r}{R} \\implies x = \\frac{ar}{R - r}$ és $x + a = \\frac{aR}{R - r}$. Innen:
$$
T_p = R\\pi(x + a) - r\\pi x = \\pi a \\cdot \\frac{R^2 - r^2}{R - r} = \\pi(R + r)a.
$$

3. **Általános csonka gúla térfogata ($T_1 > T_2$):** A két alaplap hasonló, területeik aránya a hasonlósági arány négyzete:
$$
\\frac{h}{m + h} = \\sqrt{\\frac{T_2}{T_1}} \\implies h = \\frac{m\\sqrt{T_2}}{\\sqrt{T_1} - \\sqrt{T_2}}, \\qquad m + h = \\frac{m\\sqrt{T_1}}{\\sqrt{T_1} - \\sqrt{T_2}}.
$$
Innen $V = \\frac{1}{3}T_1(m + h) - \\frac{1}{3}T_2 h = \\frac{m}{3} \\cdot \\frac{(\\sqrt{T_1})^3 - (\\sqrt{T_2})^3}{\\sqrt{T_1} - \\sqrt{T_2}} = \\frac{m}{3}\\left(T_1 + \\sqrt{T_1 T_2} + T_2\\right)$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <FrustumSimilarityFigure />,
    caption: 'A csonka kúp kiegészítése teljes kúppá: a hasonlósági arányból kifejezett h és h + m segítségével az R³ − r³ azonosság azonnal megadja a térfogatképletet.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A kiegészítés nem csak bizonyításra, számolásra is jó!',
    body: `Ha egy emelt szintű feladatban a csonka test **eredeti csúcsára** vagy a **levágott rész arányára** kérdeznek rá, azonnal használd a $h = \\frac{mr}{R - r}$ (csonka gúlánál $h = \\frac{m a_2}{a_1 - a_2}$) összefüggést! Így két sor alatt megkapod a teljes kúp/gúla magasságát.`,
  },

  // ── 8. EMELT: Gúla és kúp szögfüggvényes feladatai ────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Gúla és kúp szögfüggvényes feladatai: hajlásszögek és tengelymetszet',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hajlásszögek gúlában és kúpban',
    body: `Térgeometriai szögszámításnál mindig a pontos **definíció** szerinti derékszögű háromszöget (vagy síkmetszetet) kell megtalálni:
1. **Egyenes és sík hajlásszöge** (pl. gúla oldalélének $\\beta$ hajlásszöge az alapsíkkal): az egyenes és az alapsíkra ejtett merőleges vetülete közötti szög. Szabályos gúlában az $OMA$ derékszögű háromszögben:
$$
\\operatorname{tg}\\beta = \\frac{m}{R_a}, \\qquad \\sin\\beta = \\frac{m}{b}, \\qquad \\cos\\beta = \\frac{R_a}{b}.
$$
2. **Két sík hajlásszöge** (pl. gúla oldallapjának $\\alpha$ hajlásszöge az alapsíkkal): a metszésvonalra (az alapélre) mindkét síkban merőleges egyenesek szöge. Szabályos gúlában az $OMF$ derékszögű háromszögben:
$$
\\operatorname{tg}\\alpha = \\frac{m}{r_a}, \\qquad \\sin\\alpha = \\frac{m}{m_o}, \\qquad \\cos\\alpha = \\frac{r_a}{m_o}.
$$
Speciálisan **négyzet alapú gúlánál** $r_a = \\frac{a}{2}$ és $R_a = \\frac{a\\sqrt{2}}{2}$, ezért mindig igaz: $\\operatorname{tg}\\alpha = \\sqrt{2}\\cdot\\operatorname{tg}\\beta$, tehát $\\alpha > \\beta$!
3. **Két szomszédos oldallap hajlásszöge ($\\delta$):** a közös $b$ oldalél egy $P$ pontjában mindkét oldallapban merőlegest állítunk az oldalélre — az így kapott $A P C$ (négyzet alapúnál $AC = a\\sqrt{2}$ alapú) egyenlő szárú háromszög csúcsszöge $\\delta$, amelyre a koszinusztétellel: $\\cos\\delta = 1 - \\frac{AC^2}{2 m_b^2}$, ahol $m_b$ az oldallap $b$ oldaléléhez tartozó magassága.
4. **Forgáskúp szögei:** ha az alkotó hajlásszöge az alapsíkkal $\\alpha$, a tengelymetszet fél-csúcsszöge $\\omega = 90^\\circ - \\alpha$, akkor:
$$
\\operatorname{tg}\\alpha = \\frac{m}{r}, \\qquad \\sin\\omega = \\frac{r}{a} = \\cos\\alpha, \\qquad \\varphi_{\\text{palást}} = \\frac{r}{a}\\cdot 360^\\circ = 360^\\circ \\cdot \\sin\\omega.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PyramidAnglesTrigFigure />,
    caption: 'Szabályos négyzet alapú gúlában az oldallap α hajlásszöge az OMF, az oldalél β hajlásszöge az OMA derékszögű háromszögben jelenik meg.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szomszédos oldallapok hajlásszöge: ne az alapsíkon mérd!',
    body: `Gyakori emelt hiba, hogy két szomszédos oldallap hajlásszögét a két alapél szögének (négyzetnél $90^\\circ$-nak) hiszik. A két oldallap metszésvonala a közös **oldalél** ($b$), ezért a metszésvonalra merőleges síkkal kell metszeni! Az oldallap területéből kétféleképpen felírva azonnal megvan az $m_b$ magasság: $a \\cdot m_o = b \\cdot m_b \\implies m_b = \\frac{a \\cdot m_o}{b}$.`,
  },

  // ── 9. EMELT: Csonka testek metszése, térfogatarányok és vízszint-feladatok ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Csonka testek metszése, térfogatarányok és vízszint-feladatok',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hasonlósági arányok: hossz (k), felszín (k²), térfogat (k³)',
    body: `Ha egy gúlát vagy kúpot az alapsíkjával párhuzamos síkkal elmetsszük úgy, hogy a csúcstól mért távolság $h$, a teljes magasság pedig $M$, akkor a levágott csúcs-test és a teljes test **hasonló**, a hasonlóság aránya:
$$
k = \\frac{h}{M} \\quad (0 < k < 1).
$$
Ekkor minden megfelelő **hosszméret** (sugár, alapél, alkotó) $k$-szoros, minden **terület** (metszetterület, palást, felszín) $k^2$-szeres, és a **térfogat** $k^3$-szeres:
$$
\\frac{r_h}{R} = k, \\qquad \\frac{T_h}{T_a} = k^2, \\qquad \\frac{V_{\\text{csúcs}}}{V_{\\text{teljes}}} = k^3, \\qquad \\frac{V_{\\text{csonka}}}{V_{\\text{teljes}}} = 1 - k^3.
$$

**Klasszikus térfogatfelezés:** Ha egy gúlát vagy kúpot az alapsíkkal párhuzamos síkkal két egyenlő térfogatú részre vágunk, akkor $k^3 = \\frac{1}{2} \\implies k = \\frac{1}{\\sqrt[3]{2}} \\approx 0{,}7937$, vagyis a metszősík a **csúcstól** a teljes magasság kb. $79{,}4\\%$-ára, az **alaptól** pedig kb. $20{,}6\\%$-ára van!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Csúcsával lefelé vagy felfelé áll az edény?',
    body: `Vízszint-feladatoknál (pl. kúp alakú pohár vagy tölcsér) életbevágó, hogy a víz a **csúcsnál** (kis kúp, arány $k^3$) vagy az **alapnál** (csonka kúp, arány $1 - k^3$) helyezkedik-e el!
- Ha csúcsával **lefelé** áll a kúp és $x$ magasságig töltjük vízzel: $\\frac{V_{\\text{víz}}}{V} = \\left(\\frac{x}{M}\\right)^3$.
- Ha csúcsával **felfelé** áll a kúp és $x$ magasságig áll a víz, akkor a felül maradó **levegő** képez kis kúpot $M - x$ magassággal: $\\frac{V_{\\text{levegő}}}{V} = \\left(\\frac{M - x}{M}\\right)^3$.`,
  },

  // ── 10. EMELT: Összetett térgeometriai és szélsőérték-feladatok ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Összetett térgeometriai és szélsőérték-feladatok gúlával és kúppal',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Beírt testek és szélsőérték-feladatok megoldási menete',
    body: `Az emelt szintű érettségi II. részében gyakran jelenik meg **kúpba vagy gúlába írt** másik test (pl. henger, kocka, gömb) vagy **térfogat/felszín optimalizálása**:
1. **Tengelymetszetbe redukálás:** Forgástestek (kúpba írt henger vagy gömb) esetén a 3D feladat teljes egészében visszavezethető a **2D tengelymetszetre** (egyenlő szárú háromszögbe írt téglalap vagy kör).
2. **Kúpba írt henger:** Ha az $R$ sugarú, $M$ magasságú kúpba $r$ sugarú, $m$ magasságú hengert írunk, a hasonló háromszögekből:
$$
\\frac{M - m}{M} = \\frac{r}{R} \\quad \\Longrightarrow \\quad m = M\\left(1 - \\frac{r}{R}\\right).
$$
Ezzel a henger térfogata egyváltozós függvény: $V(r) = r^2\\pi M\\left(1 - \\frac{r}{R}\\right)$, amelynek maximumát **deriválással** ($V'(r) = 0$) keressük ($r = \\frac{2}{3}R$, $m = \\frac{1}{3}M$, $V_{\\max} = \\frac{4}{9}V_{\\text{kúp}}$).
3. **Adott alkotójú ($a$) kúp maximális térfogata:** $r^2 = a^2 - m^2$, így $V(m) = \\frac{\\pi}{3}(a^2 m - m^3)$. Deriválva: $V'(m) = \\frac{\\pi}{3}(a^2 - 3m^2) = 0 \\implies m = \\frac{a}{\\sqrt{3}}$, $r = a\\sqrt{\\frac{2}{3}}$, vagyis $\\operatorname{tg}\\omega = \\frac{r}{m} = \\sqrt{2}$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy csonka kúp sugarai $R = 10\\text{ cm}$, $r = 4\\text{ cm}$, magassága $m = 9\\text{ cm}$. Mekkora a csonka kúpból kiegészítéssel kapott teljes kúp magassága?`,
        options: ['$12\\text{ cm}$', '$15\\text{ cm}$', '$18\\text{ cm}$', '$22{,}5\\text{ cm}$'],
        correct: 1,
        feedback: `A levágott kúp magassága $h = \\frac{mr}{R - r} = \\frac{9\\cdot 4}{10 - 4} = 6\\text{ cm}$, így a teljes magasság $M = m + h = 9 + 6 = 15\\text{ cm}$.`,
      },
      {
        question: `Egy szabályos négyzet alapú gúla oldallapjának hajlásszöge az alapsíkkal $\\alpha$, oldalélének hajlásszöge $\\beta$. Melyik összefüggés igaz mindig?`,
        options: [
          '$\\operatorname{tg}\\alpha = 2\\operatorname{tg}\\beta$',
          '$\\operatorname{tg}\\beta = \\sqrt{2}\\operatorname{tg}\\alpha$',
          '$\\operatorname{tg}\\alpha = \\sqrt{2}\\operatorname{tg}\\beta$',
          '$\\sin\\alpha = \\sqrt{2}\\sin\\beta$',
        ],
        correct: 2,
        feedback: `$\\operatorname{tg}\\alpha = \\frac{m}{a/2} = \\frac{2m}{a}$ és $\\operatorname{tg}\\beta = \\frac{m}{a\\sqrt{2}/2} = \\frac{\\sqrt{2}m}{a}$, tehát $\\operatorname{tg}\\alpha = \\sqrt{2}\\operatorname{tg}\\beta$.`,
      },
      {
        question: `Egy gúlát az alapsíkkal párhuzamos, a magasságot felező síkkal elmetsszük. Hányadrésze a felső (csúcsot tartalmazó) kis gúla térfogata az alsó csonka gúla térfogatának?`,
        options: ['$\\dfrac{1}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{7}$', '$\\dfrac{1}{3}$'],
        correct: 2,
        feedback: `A kis gúla a teljes térfogat $(1/2)^3 = 1/8$-a, az alsó csonka gúla pedig $1 - 1/8 = 7/8$-a. Így az arányuk $\\frac{1/8}{7/8} = \\frac{1}{7}$!`,
      },
      {
        question: `Egy $R = 6\\text{ cm}$ sugarú, $M = 9\\text{ cm}$ magasságú forgáskúpba írt legnagyobb térfogatú henger sugara:`,
        options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$4{,}5\\text{ cm}$', '$2\\sqrt{3}\\text{ cm}$'],
        correct: 1,
        feedback: `A kúpba írt maximális térfogatú henger sugara $r = \\frac{2}{3}R = \\frac{2}{3}\\cdot 6 = 4\\text{ cm}$ (magassága $m = \\frac{1}{3}M = 3\\text{ cm}$).`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Gúla:** $A = T_a + T_p$, $V = \\frac{1}{3}T_a \\cdot m$. Szabályos négyzet alapú gúlánál: $m^2 + (a/2)^2 = m_o^2$, $m^2 + (a\\sqrt{2}/2)^2 = b^2$, $A = a^2 + 2am_o$, $V = \\frac{1}{3}a^2 m$.',
      '**Forgáskúp:** $a = \\sqrt{r^2 + m^2}$, $T_p = r\\pi a$, $A = r^2\\pi + r\\pi a$, $V = \\frac{1}{3}r^2\\pi m$.',
      '**Kiterített kúppalást:** $a$ sugarú körcikk, ívhossza $2r\\pi$, középponti szöge $\\varphi = \\frac{r}{a}\\cdot 360^\\circ$. Visszahajtogatásnál: $a = R_{\\text{körcikk}}$ és $r = a\\cdot\\frac{\\varphi}{360^\\circ}$.',
      '**Csonka gúla és csonka kúp:** Csonka gúla $V = \\frac{m}{3}(T_1 + \\sqrt{T_1 T_2} + T_2)$; csonka kúp $a = \\sqrt{m^2 + (R - r)^2}$, $T_p = \\pi(R + r)a$, $V = \\frac{\\pi m}{3}(R^2 + Rr + r^2)$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** gúla, szabályos tetraéder, forgáskúp, kiterített palást, csonka gúla és csonka kúp felszín-, térfogat- és alkotóképletei.',
      '**Képletek levezetése:** csonka test kiegészítése teljes testté ($h = \\frac{mr}{R - r}$), majd különbségtérfogat az $R^3 - r^3 = (R - r)(R^2 + Rr + r^2)$ azonossággal.',
      '**Szögfüggvények térben:** oldallap hajlásszöge ($\\operatorname{tg}\\alpha = m / r_a$), oldalél hajlásszöge ($\\operatorname{tg}\\beta = m / R_a$), szomszédos oldallapok hajlásszöge ($m_b = \\frac{a m_o}{b}$ és koszinusztétel), kúp nyílásszöge ($\\sin\\omega = r/a$).',
      '**Hasonlóság és szélsőértékek:** párhuzamos metszésnél $T_h / T_a = k^2$, $V_{\\text{csúcs}} / V = k^3$, $V_{\\text{csonka}} / V = 1 - k^3$; beírt testeknél tengelymetszetből kifejezett egyváltozós térfogatfüggvény deriválása.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
