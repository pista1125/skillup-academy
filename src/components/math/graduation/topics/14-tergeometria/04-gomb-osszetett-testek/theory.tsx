import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompositeCapsuleFigure,
  ConeCircumInSphereFigure,
  CylinderInSphereFigure,
  HemisphereSurfaceFigure,
  HollowedSolidFigure,
  RotatedRightTriangleFigure,
  SimilarSolidsFigure,
  SphereCrossSectionFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.4 Gömb, összetett és hasonló testek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const gombOsszetettTestekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **gömb, az összetett testek és a hasonló testek** a középszintű érettségi legkedveltebb gyakorlati térgeometriai témái. Az I. részben rendszeresen előfordul a **gömb felszínének és térfogatának** kiszámítása, visszaszámolása a sugárra ($R$), illetve a **hasonló testek aránya** ($\\lambda$, $\\lambda^2$, $\\lambda^3$ — például kis és nagy gömb, makett, nagyított szobor tömege és festékigénye). A II. részben klasszikusak a **gyógyszerkapszula, siló, fagylalttölcsér, víztartály** típusú **összetett vagy kivájt testek**, valamint a **beolvasztási és átöntési** feladatok, ahol a térfogat megmarad.`,
    typicalTasks: [
      'Egy gömb térfogata $288\\pi\\text{ cm}^3$. Számítsd ki a gömb sugarát és felszínét!',
      'Egy $10\\text{ cm}$ sugarú gömböt a középpontjától $6\\text{ cm}$ távolságra elmetsszük egy síkkal. Mekkora a metszetkör területe?',
      'Egy henger alakú tartály mindkét végére egy-egy azonos sugarú félgömböt illesztünk (kapszula). Számítsd ki a tartály térfogatát és külső felszínét!',
      'Egy $1 : 25$ méretarányú épületmakett térfogata $1{,}6\\text{ dm}^3$, külső felülete $12\\text{ dm}^2$. Mekkora a valódi épület térfogata és felülete?',
      'Hány darab $2\\text{ cm}$ sugarú kis ólomgolyót önthetünk egyetlen $6\\text{ cm}$ sugarú nagy ólomgömb beolvasztásából?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű ismeretek kiegészülnek a **testek köré írt és beírt gömbjével** (kocka, téglatest, szabályos gúla, egyenes körkúp — mindig a **tengelymetszetre** visszavezetve, valamint a $V = \\frac{1}{3}A\\cdot \\rho$ térfogat-felszín összefüggéssel), a **forgástestekkel** (háromszög, trapéz, deltoid megforgatása oldal vagy átló körül, összetett kúp/henger/csonka kúp bontás), a **gömbbe írt testek szélsőérték-feladataival** (deriválással vagy másodfokú kifejezéssel), valamint a **gömbszelet, gömbsüveg és gömbi övezet** alapképleteivel.`,
    typicalTasks: [
      'Egy egyenes körkúp alapkörének sugara $6\\text{ cm}$, magassága $8\\text{ cm}$. Számítsd ki a kúp köré írt és a kúpba írt gömb sugarát!',
      'Egy derékszögű háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$. Számítsd ki a keletkező forgástest felszínét és térfogatát, ha a háromszöget az átfogója körül forgatjuk meg!',
      'Egy szabályos négyoldalú gúla alapéle $10\\text{ cm}$, magassága $12\\text{ cm}$. Határozd meg a gúlába írt gömb sugarát a tengelymetszet és a $V = \\frac{1}{3}A\\cdot \\rho$ képlet segítségével!',
      'Egy $R$ sugarú gömbbe írt egyenes körhengerek közül melyiknek legnagyobb a térfogata? Add meg a maximális térfogatot $R$ függvényében!',
    ],
  },
  {
    type: 'text',
    body: `A gömb a térgeometria legszimmetrikusabb teste: minden irányból ugyanúgy néz ki, és adott térfogat mellett neki a legkisebb a felszíne (ezért gömb alakú a szappanbuborék vagy a súlytalanságban lebegő vízcsepp). A gyakorlati mérnöki és érettségi feladatokban a gömböt gyakran más testekkel kombináljuk, kivájjuk vagy arányosan felnagyítjuk.`,
  },

  // ── 1. A gömb és gömbfelület fogalma, síkmetszet ──────────────
  { type: 'section', title: 'A gömb és gömbfelület fogalma, síkmetszet' },
  {
    type: 'definition',
    term: 'Gömb, gömbfelület, sugár és főkör',
    body: `Adott a térben egy $O$ pont (középpont) és egy $R > 0$ távolság (sugár).
- A **gömbfelület** (gömbhéj) a tér azon pontjainak halmaza, amelyek az $O$ ponttól pontosan $R$ távolságra vannak.
- A **gömb** (tömör gömb) a tér azon pontjainak halmaza, amelyek az $O$ ponttól **legfeljebb** $R$ távolságra vannak.
- A gömb **átmérője** $d_0 = 2R$.
- A középponton áthaladó síkkal vett metszet a gömb **főköre**, amelynek sugara megegyezik a gömb $R$ sugarával.`,
  },
  {
    type: 'rule',
    title: 'A gömb síkmetszete és a Pitagorasz-összefüggés',
    body: `Ha egy $R$ sugarú gömböt az $O$ középponttól $d$ távolságra ($0 \\le d < R$) elmetszünk egy síkkal, akkor a metszet egy $r$ sugarú **körlap**, amelynek $M$ középpontja az $O$ pont merőleges vetülete a síkra. Az $OMP$ derékszögű háromszögben (ahol $P$ a metszetkör tetszőleges pontja):
$$
r^2 + d^2 = R^2 \\quad \\Longrightarrow \\quad r = \\sqrt{R^2 - d^2}.
$$
- Ha $d = 0$, a metszet **főkör** ($r = R$).
- Ha $d = R$, a sík **érinti** a gömböt egyetlen pontban (érintősík, amely merőleges az érintési pontba húzott sugárra).
- Ha $d > R$, a sík és a gömb nem metszi egymást.`,
  },
  {
    type: 'figure',
    figure: <SphereCrossSectionFigure />,
    caption: 'A gömb síkmetszete: a középpont távolsága (d), a metszetkör sugara (r) és a gömb sugara (R) derékszögű háromszöget alkot.',
  },
  {
    type: 'tip',
    title: 'Mindig rajzolj főkör-metszetet!',
    body: `A gömb síkmetszetével kapcsolatos feladatokban nem kell 3D-s ábrát rajzolnod: a középponton átmenő, a metszősíkra merőleges síkmetszetben a gömb egy $R$ sugarú **kör**, a metszősík egy $2r$ hosszúságú **húr**, a $d$ pedig a húr távolsága a kör középpontjától. Így a feladat azonnal síkgeometriai Pitagorasz-feladattá válik!`,
  },

  // ── 2. A gömb és a félgömb felszíne és térfogata ──────────────
  { type: 'section', title: 'A gömb és a félgömb felszíne és térfogata' },
  {
    type: 'rule',
    title: 'A gömb felszíne és térfogata',
    body: `Egy $R$ sugarú gömb felszíne és térfogata (mindkettő szerepel a függvénytáblázatban!):
$$
A = 4R^2\\pi, \\qquad V = \\frac{4}{3}R^3\\pi.
$$
Átmérővel ($D = 2R$) kifejezve:
$$
A = D^2\\pi, \\qquad V = \\frac{1}{6}D^3\\pi.
$$
**Visszaszámolás a sugárra:**
- Felszínből: $R = \\sqrt{\\dfrac{A}{4\\pi}}$.
- Térfogatból: $R = \\sqrt[3]{\\dfrac{3V}{4\\pi}}$.`,
  },
  {
    type: 'rule',
    title: 'A tömör félgömb felszíne és térfogata',
    body: `Egy $R$ sugarú **tömör félgömb** térfogata a gömb térfogatának pontosan a fele, viszont a **felszíne NEM a gömb felszínének fele**, mert az elvágással megjelenik a sík **főkörlap** ($R^2\\pi$) is!
$$
V_{\\text{félgömb}} = \\frac{2}{3}R^3\\pi,
$$
$$
A_{\\text{tömör félgömb}} = \\underbrace{2R^2\\pi}_{\\text{domború felület}} + \\underbrace{R^2\\pi}_{\\text{sík főkörlap}} = 3R^2\\pi.
$$
Ha viszont egy **nyitott félgömb alakú kupola vagy tál** külső felületét kérdezik (nincs lezárva alul), akkor csak a $2R^2\\pi$ domború felület számít.`,
  },
  {
    type: 'figure',
    figure: <HemisphereSurfaceFigure />,
    caption: 'A tömör félgömb teljes felszíne 3R²π: a 2R²π domború részhez hozzá kell adni az R²π területű sík alaplapot is.',
  },
  {
    type: 'tip',
    title: 'Különböztesd meg a 4R²π és a (4/3)R³π kitevőit!',
    body: `A dimenzió mindig segít ellenőrizni: a **felszín** terület ($\\text{cm}^2$), ezért $R^2$ szerepel benne ($4R^2\\pi$); a **térfogat** köbmérték ($\\text{cm}^3$), ezért $R^3$ szerepel benne ($\\frac{4}{3}R^3\\pi$). Emellett figyelj arra, hogy a feladat **sugarat** ($R$) vagy **átmérőt** ($2R$) adott-e meg!`,
  },

  // ── 3. Összetett testek térfogata és felszíne ─────────────────
  { type: 'section', title: 'Összetett testek térfogata és felszíne' },
  {
    type: 'rule',
    title: 'Összeillesztett testek alapszabálya',
    body: `Ha két vagy több alaptesetet (hengert, kúpot, félgömböt, hasábot, gúlát) egy-egy lapjuk mentén egymáshoz illesztünk, akkor:
1. **Térfogat:** a részek térfogatának egyszerű **összege**:
$$
V = V_1 + V_2 + \\dots
$$
2. **Felszín:** CSAK a kívülről látható (szabad) felületek összege! Az összeillesztésnél egymásra fekvő **közös lapokat NEM szabad beszámítani** (se az egyik, se a másik testnél):
$$
A = A_1 + A_2 - 2 \\cdot T_{\\text{közös}}.
$$
Ha a két összeillesztett lap eltérő nagyságú (pl. egy kisebb kocka egy nagyobb téglatest tetején), akkor a közös érintkezési terület kétszeresét ($2 \\cdot T_{\\text{érintkezés}}$) kell levonni az $A_1 + A_2$ összegből.`,
  },
  {
    type: 'figure',
    figure: <CompositeCapsuleFigure />,
    caption: 'Henger és kúp összeillesztése: a térfogat a két rész összege, a felszínnél viszont a közös körlap nem jelenik meg.',
  },
  {
    type: 'tip',
    title: 'A „festékes ecset” szabály',
    body: `Összetett test felszínénél mindig kérdezd meg magadtól: **„Ha a testet bemártanám festékbe, mely felületek lennének festékesek?”** Írd fel a külső részeket darabonként (pl. alsó körlap + hengerpalást + kúppalást), ahelyett hogy a teljes felszínek összegéből próbálnál utólag levonogatni — így sokkal kevesebb a hibalehetőség!`,
  },

  // ── 4. Kivájt testek térfogata és felszíne ─────────────────────
  { type: 'section', title: 'Kivájt testek térfogata és felszíne' },
  {
    type: 'rule',
    title: 'Kivájt (kifúrt, üreges) testek alapszabálya',
    body: `Ha egy külső testből kivájunk egy belső részt (pl. hengerből kúpot vagy félgömböt, kockából hengeres furatot):
1. **Térfogat:** a kivájt rész térfogatát **kivonjuk**:
$$
V = V_{\\text{külső}} - V_{\\text{kivájt}}.
$$
2. **Felszín:** az eltávolított nyílás(ok) területét **levonjuk**, de a kivájással keletkező **új belső felületet HOZZÁADJUK** a felszínhez!
$$
A = A_{\\text{külső}} - T_{\\text{nyílás}} + A_{\\text{belső fal}}.
$$
Például ha egy $r$ sugarú, $m$ magasságú tömör hengerből az egyik alapkör mentén kivájunk egy azonos $r$ sugarú, $m$ magasságú kúpot, akkor a felső körlap eltűnik, helyette megjelenik a belső kúppalást ($r\\pi a$), tehát $A = r^2\\pi + 2r\\pi m + r\\pi a$.`,
  },
  {
    type: 'figure',
    figure: <HollowedSolidFigure />,
    caption: 'Kivájt test: a kivájt kúp térfogata csökkenti a térfogatot, de a belső kúppalást növeli a test felszínét.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $5\\text{ cm}$ sugarú gömböt a középpontjától $3\\text{ cm}$ távolságra elmetsszük egy síkkal. Mekkora a metszetkör sugara?`,
        options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$\\sqrt{34}\\text{ cm}$', '$8\\text{ cm}$'],
        correct: 1,
        feedback: `A Pitagorasz-összefüggésből $r = \\sqrt{R^2 - d^2} = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\text{ cm}$.`,
      },
      {
        question: `Mekkora egy $6\\text{ cm}$ sugarú **tömör félgömb** teljes felszíne?`,
        options: ['$72\\pi\\text{ cm}^2$', '$144\\pi\\text{ cm}^2$', '$108\\pi\\text{ cm}^2$', '$36\\pi\\text{ cm}^2$'],
        correct: 2,
        feedback: `A tömör félgömb felszíne $A = 3R^2\\pi = 3 \\cdot 36\\pi = 108\\pi\\text{ cm}^2$ (domború $72\\pi$ + főkörlap $36\\pi$).`,
      },
      {
        question: `Egy $r$ sugarú, $m$ magasságú henger mindkét végére egy-egy $r$ sugarú félgömböt illesztünk (kapszula). Mi a kapszula teljes felszíne?`,
        options: [
          '$2r\\pi m + 4r^2\\pi$',
          '$2r\\pi m + 6r^2\\pi$',
          '$2r\\pi m + 2r^2\\pi$',
          '$r^2\\pi m + 4r^2\\pi$',
        ],
        correct: 0,
        feedback: `A két félgömb domború része együtt egy teljes gömb ($4r^2\\pi$), ehhez jön a henger palástja ($2r\\pi m$); a két közös körlap belső!`,
      },
    ],
  },

  // ── 5. Hasonló testek él-, felszín- és térfogataránya ─────────
  { type: 'section', title: 'Hasonló testek él-, felszín- és térfogataránya' },
  {
    type: 'definition',
    term: 'Hasonló testek és hasonlósági arány',
    body: `Két test **hasonló**, ha az egyik a másikból egybevágósági transzformációkkal és egy $\\lambda > 0$ arányú középpontos hasonlósággal (egyenletes nagyítással vagy kicsinyítéssel) megkapható. Minden gömb hasonló minden más gömbhöz; minden kocka hasonló minden más kockához; minden szabályos tetraéder hasonló minden más szabályos tetraéderhez.`,
  },
  {
    type: 'rule',
    title: 'Hosszúság-, felszín- és térfogatarány hasonló testeknél',
    body: `Ha két hasonló test megfelelő lineáris méreteinek (él, sugár, magasság, átló) aránya $\\lambda$, akkor:
- **Minden lineáris méret aránya:** $\\dfrac{a_2}{a_1} = \\lambda$,
- **A felszínek (és minden megfelelő részfelület) aránya:** $\\dfrac{A_2}{A_1} = \\lambda^2$,
- **A térfogatok (és azonos anyag esetén a tömegek!) aránya:** $\\dfrac{V_2}{V_1} = \\lambda^3$.

**Visszafelé való számolás:**
- Ha a felszínek aránya ismert: $\\lambda = \\sqrt{\\dfrac{A_2}{A_1}}$, innen $\\dfrac{V_2}{V_1} = \\left(\\sqrt{\\dfrac{A_2}{A_1}}\\right)^3$.
- Ha a térfogatok (vagy tömegek) aránya ismert: $\\lambda = \\sqrt[3]{\\dfrac{V_2}{V_1}}$, innen $\\dfrac{A_2}{A_1} = \\left(\\sqrt[3]{\\dfrac{V_2}{V_1}}\\right)^2$.`,
  },
  {
    type: 'figure',
    figure: <SimilarSolidsFigure />,
    caption: 'Hasonló testeknél kétszeres élhossz (λ = 2) négyszeres felszínt (λ² = 4) és nyolcszoros térfogatot (λ³ = 8) eredményez.',
  },
  {
    type: 'tip',
    title: 'Beolvasztás, átöntés és makett-feladatok',
    body: `- **Beolvasztás / átöntés:** a teljes **térfogat** megmarad! Ha $n$ darab $r$ sugarú kis golyót olvasztunk be egy $R$ sugarú nagy gömbbé, akkor $n \\cdot \\frac{4}{3}r^3\\pi = \\frac{4}{3}R^3\\pi \\implies n = \\left(\\frac{R}{r}\\right)^3$.
- **Makett / méretarány ($1 : k$):** a valódi méret $k$-szorosa a makettének, így a valódi felület $k^2$-szerese, a valódi térfogat (és azonos anyagból a tömeg) pedig $k^3$-szerese! Figyelj a **mértékegység-váltásra** ($1\\text{ m}^2 = 100\\text{ dm}^2 = 10\\,000\\text{ cm}^2$, $1\\text{ m}^3 = 1000\\text{ dm}^3 = 10^6\\text{ cm}^3$)!`,
  },

  // ── 6. Gömb illeszkedése kockához és hengerhez ────────────────
  { type: 'section', title: 'Gömb illeszkedése kockához és hengerhez' },
  {
    type: 'rule',
    title: 'Alapvető belefoglalások: kocka és henger',
    body: `A középszintű érettségin is előforduló legegyszerűbb illeszkedések (pl. teniszlabdák hengeres dobozban, gömb kocka alakú dobozban):
1. **$a$ élű kockába írt gömb** (a gömb érinti a kocka mind a 6 lapját):
$$
2R = a \\quad \\Longrightarrow \\quad R = \\frac{a}{2}.
$$
2. **$R$ sugarú gömb köré írt henger** (az ún. egyenlő oldalú henger, amelynek alaplapjait és palástját is érinti a gömb):
$$
r_{\\text{henger}} = R, \\qquad m_{\\text{henger}} = 2R.
$$
Ennek térfogata $V_{\\text{henger}} = 2R^3\\pi$, tehát a gömb a köré írt henger térfogatának pontosan a **kétharmadát** ($\\frac{2}{3}$) tölti ki (Arkhimédész híres tétele!).
3. **$n$ darab $R$ sugarú labda szorosan egy hengeres csőben:** a cső alapkörének sugara $r = R$, magassága $m = 2nR$, a labdák a cső térfogatának pontosan $\\frac{2}{3}$-át foglalják el (és $\\frac{1}{3}$ marad üresen)!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két hasonló test felszínének aránya $4 : 9$. Mi a térfogatuk aránya?`,
        options: ['$4 : 9$', '$8 : 27$', '$16 : 81$', '$2 : 3$'],
        correct: 1,
        feedback: `$\\lambda^2 = \\frac{4}{9} \\implies \\lambda = \\frac{2}{3}$, ezért a térfogatok aránya $\\lambda^3 = \\left(\\frac{2}{3}\\right)^3 = \\frac{8}{27}$.`,
      },
      {
        question: `Hány darab $3\\text{ cm}$ sugarú fémgolyót lehet kiönteni egyetlen $9\\text{ cm}$ sugarú fémgömbből (veszteség nélkül)?`,
        options: ['$3$', '$9$', '$27$', '$81$'],
        correct: 2,
        feedback: `A sugarak aránya $\\lambda = \\frac{9}{3} = 3$, így a térfogatok aránya $\\lambda^3 = 3^3 = 27$.`,
      },
      {
        question: `Egy henger alakú dobozba pontosan $3$ darab, egyenként $4\\text{ cm}$ sugarú teniszlabda fér egymás fölé szorosan. A doboz térfogatának hány százalékát töltik ki a labdák?`,
        options: ['$50\\%$', '$66{,}7\\%$', '$75\\%$', '$33{,}3\\%$'],
        correct: 1,
        feedback: `Minden labda a saját $2R$ magasságú hengerszeletének pontosan $\\frac{2}{3}$-át tölti ki, tehát a $3$ labda is a teljes doboz $\\frac{2}{3} \\approx 66{,}7\\%$-át!`,
      },
    ],
  },

  // ── 7. Testek köré írt gömbje (EMELT) ─────────────────────────
  { type: 'section', levels: EMELT, title: 'Testek köré írt gömbje' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Test köré írt gömbje',
    body: `Egy test **köré írt gömbjének** nevezzük azt a gömböt, amelynek gömbfelületére illeszkedik a test minden csúcsa (forgástesteknél a körlapok kerülete és a csúcs). A köré írt gömb $O$ középpontja minden csúcstól egyenlő ($R$) távolságra van.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Köré írt gömb sugara: kocka, téglatest, henger, gúla, kúp',
    body: `1. **Kocka ($a$ élű) és téglatest ($a, b, c$ élű):** a köré írt gömb középpontja a test középpontja, átmérője a **testátló**:
$$
R_{\\text{kocka}} = \\frac{a\\sqrt{3}}{2}, \\qquad R_{\\text{téglatest}} = \\frac{\\sqrt{a^2 + b^2 + c^2}}{2}.
$$
2. **Egyenes körhenger ($r$ sugarú, $m$ magasságú):** tengelymetszete $2r \\times m$ téglalap, így a köré írt gömb sugara a téglalap átlójának fele:
$$
R = \\sqrt{r^2 + \\left(\\frac{m}{2}\\right)^2}.
$$
3. **Egyenes körkúp ($r$ sugarú, $m$ magasságú, $a$ alkotójú):** a köré írt gömb középpontja a tengelyen van, a tengelymetszet egyenlő szárú háromszögének köré írt köre a gömb főköre! A tengelyen lévő derékszögű háromszögből:
$$
r^2 + (m - R)^2 = R^2 \\quad \\Longrightarrow \\quad R = \\frac{r^2 + m^2}{2m} = \\frac{a^2}{2m}.
$$
4. **Szabályos gúla ($r_0$ alap köré írt kör sugara, $m$ magasság, $b$ oldalél):** teljesen azonos módon, az oldalélen és magasságon átmenő síkmetszetben:
$$
r_0^2 + (m - R)^2 = R^2 \\quad \\Longrightarrow \\quad R = \\frac{r_0^2 + m^2}{2m} = \\frac{b^2}{2m}.
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mi történik, ha a kúp vagy gúla lapos (m < r)?',
    body: `Az $r^2 + (m - R)^2 = R^2$ egyenlet akkor is **pontosan ugyanúgy érvényes**, ha a gömb középpontja a kúp/gúla alaplapján **kívülre** esik ($R > m$), mert $(m - R)^2 = (R - m)^2$! Ezért a $R = \\frac{r^2 + m^2}{2m}$ képlet minden egyenes körkúpra és szabályos gúlára általánosan működik.`,
  },

  // ── 8. Testek beírt gömbje (EMELT) ────────────────────────────
  { type: 'section', levels: EMELT, title: 'Testek beírt gömbje' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Beírt gömb sugara és a V = (1/3)A·ρ tétel',
    body: `Egy test **beírt gömbje** belülről érinti a test minden határoló lapját (kúpnál az alapkört és a palástot is).
1. **Általános térfogat-felszín képlet** (minden olyan poliéderre, amelybe gömb írható, sőt az egyenes körkúpra is!): ha a beírt gömb középpontját összekötjük a csúcsokkal, a test olyan gúlákra bomlik, amelyek magassága egyaránt $\\rho$:
$$
V = \\frac{1}{3}A \\cdot \\rho \\quad \\Longrightarrow \\quad \\rho = \\frac{3V}{A}.
$$
2. **Egyenes körkúp ($r, m, a$):** a tengelymetszet egyenlő szárú háromszögének beírt köre a gömb főköre! Mivel $V = \\frac{1}{3}r^2\\pi m$ és $A = r\\pi(r + a)$:
$$
\\rho = \\frac{3V}{A} = \\frac{r \\cdot m}{r + a}.
$$
3. **Szabályos gúla:** ha az alapba írt kör sugara $r_b$ és az oldallap magassága $m_o$, akkor a $V = \\frac{1}{3}A\\cdot\\rho$ képletből (vagy az $r_b, m, m_o$ derékszögű háromszög szögfelezőjéből):
$$
\\rho = \\frac{r_b \\cdot m}{r_b + m_o}.
$$
4. **Szabályos tetraéder ($a$ élű):** $R = \\dfrac{a\\sqrt{6}}{4}$ és $\\rho = \\dfrac{a\\sqrt{6}}{12}$, tehát $R = 3\\rho$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ConeCircumInSphereFigure />,
    caption: 'Egyenes körkúp köré írt (balra) és beírt (jobbra) gömbjének tengelymetszete: mindkettő síkgeometriai derékszögű háromszögekre vezethető vissza.',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mekkora egy $6\\text{ cm}$ élű kocka köré írt gömbjének sugara?`,
        options: ['$3\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$', '$3\\sqrt{3}\\text{ cm}$', '$6\\sqrt{3}\\text{ cm}$'],
        correct: 2,
        feedback: `A kocka testátlója $a\\sqrt{3} = 6\\sqrt{3}\\text{ cm}$, ennek fele a köré írt gömb sugara: $R = 3\\sqrt{3}\\text{ cm}$.`,
      },
      {
        question: `Egy egyenes körkúp alapkörének sugara $r = 6\\text{ cm}$, magassága $m = 8\\text{ cm}$ (alkotója $a = 10\\text{ cm}$). Mekkora a kúpba írt gömb sugara?`,
        options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$2{,}4\\text{ cm}$', '$3{,}5\\text{ cm}$'],
        correct: 0,
        feedback: `$\\rho = \\frac{r \\cdot m}{r + a} = \\frac{6 \\cdot 8}{6 + 10} = \\frac{48}{16} = 3\\text{ cm}$.`,
      },
      {
        question: `Ugyanennek a ($r = 6\\text{ cm}$, $m = 8\\text{ cm}$, $a = 10\\text{ cm}$) kúpnak mekkora a köré írt gömbjének sugara?`,
        options: ['$5\\text{ cm}$', '$6{,}25\\text{ cm}$', '$7{,}5\\text{ cm}$', '$8\\text{ cm}$'],
        correct: 1,
        feedback: `$R = \\frac{a^2}{2m} = \\frac{100}{16} = 6{,}25\\text{ cm}$. (Ellenőrzés: $6^2 + (8 - 6{,}25)^2 = 36 + 3{,}0625 = 39{,}0625 = 6{,}25^2$.)`,
      },
    ],
  },

  // ── 9. Forgástestek (EMELT) ───────────────────────────────────
  { type: 'section', levels: EMELT, title: 'Forgástestek: sokszögek megforgatása tengely körül' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Síkidomok megforgatásának alapvető esetei',
    body: `Ha egy síkidomot a síkjában fekvő tengely körül $360^\\circ$-kal megforgatunk, **forgástest** keletkezik, amely hengerekre, kúpokra és csonka kúpokra (illetve azok különbségére) bontható:
1. **Derékszögű háromszög befogója körül:** egyenes körkúp ($r = $ másik befogó, $m = $ tengelyen lévő befogó, $a = $ átfogó).
2. **Derékszögű háromszög átfogója körül:** két, közös alapkörű egyenes körkúp (kettős kúp), ahol a közös sugár az átfogóhoz tartozó magasság ($r = m_c = \\frac{ab}{c}$), a magasságok összege $p + q = c$:
$$
V = \\frac{1}{3}r^2\\pi p + \\frac{1}{3}r^2\\pi q = \\frac{1}{3}r^2\\pi c, \\qquad A = r\\pi a + r\\pi b = r\\pi(a + b).
$$
3. **Tompaszögű háromszög egyik rövidebb oldala körül:** egy nagy kúp, amelyből ki van vájva egy kisebb kúp ($V = V_{\\text{nagy}} - V_{\\text{kis}}$, viszont a felszínhez a két kúppalást **összege** + az esetleges szabad alaplap kell!).
4. **Húrtrapéz szimmetriatengelye körül:** csonka kúp; **derékszögű trapéz** merőleges szára körül: csonka kúp; **szimmetrikus trapéz** hosszabb alapja körül: henger + két oldalt egy-egy kúp; rövidebb alapja körül: henger, amelynek két végéből ki van vájva egy-egy kúp.
5. **Deltoid (vagy rombusz) szimmetriaátlója körül:** kettős kúp ($r = \\frac{f}{2}$, ahol $f$ a másik átló, $V = \\frac{1}{3}r^2\\pi e$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <RotatedRightTriangleFigure />,
    caption: 'Derékszögű háromszög megforgatása az átfogója körül: a közös sugár az átfogóhoz tartozó magasság (r = ab/c), a felszín a két kúppalást összege.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mindig tükrözd át a síkidomot a tengelyre!',
    body: `Forgástest-feladatnál az első lépés mindig az, hogy a síkidomot **tükrözöd a forgástengelyre**! Így azonnal látod a test **tengelymetszetét**, és egy pillantással eldöntheted, hogy melyik rész összeadódik (kifelé domborodik), és melyik rész van **kivájva** (befelé mélyed, tehát térfogatnál kivonandó, felszínnél viszont hozzáadandó!).`,
  },

  // ── 10. Gömbbe írt testek és szélsőérték-feladatok (EMELT) ────
  { type: 'section', levels: EMELT, title: 'Gömbbe írt testek és szélsőérték-feladatok' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Gömbbe írt henger és kúp szélsőérték-feladatai',
    body: `Az emelt érettségi kedvelt összetett (differenciálszámítással kombinált) feladata egy adott $R$ sugarú gömbbe írt test térfogatának vagy palástjának maximalizálása:
1. **Gömbbe írt egyenes körhenger:** a tengelymetszetből $r^2 + \\left(\\frac{m}{2}\\right)^2 = R^2 \\implies r^2 = R^2 - \\frac{m^2}{4}$, ahol $0 < m < 2R$. A henger térfogata:
$$
V(m) = r^2\\pi m = \\pi\\left(R^2 m - \\frac{m^3}{4}\\right).
$$
Deriválva: $V'(m) = \\pi\\left(R^2 - \\frac{3}{4}m^2\\right) = 0 \\implies m = \\dfrac{2R}{\\sqrt{3}}$, ekkor $r = R\\sqrt{\\dfrac{2}{3}}$ és $V_{\\max} = \\dfrac{4\\pi R^3}{3\\sqrt{3}}$.
2. **Gömbbe írt egyenes körkúp:** a tengelymetszetből $r^2 + (m - R)^2 = R^2 \\implies r^2 = 2Rm - m^2$, ahol $0 < m < 2R$. A kúp térfogata:
$$
V(m) = \\frac{1}{3}r^2\\pi m = \\frac{\\pi}{3}\\left(2Rm^2 - m^3\\right).
$$
Deriválva: $V'(m) = \\frac{\\pi}{3}(4Rm - 3m^2) = 0 \\implies m = \\dfrac{4}{3}R$, ekkor $r = \\dfrac{2\\sqrt{2}}{3}R$ és $V_{\\max} = \\dfrac{32}{81}R^3\\pi$ (ami a gömb térfogatának $\\frac{8}{27}$-e!).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CylinderInSphereFigure />,
    caption: 'Gömbbe írt henger tengelymetszete: az r² + (m/2)² = R² kapcsolat egyetlen változóra (m-re) redukálja a térfogatfüggvényt.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne felejtsd el az értelmezési tartományt és a maximum igazolását!',
    body: `Emelt szintű szélsőérték-feladatban a pontozás megköveteli:
1. a változó **értelmezési tartományának** megadását (pl. $0 < m < 2R$),
2. a derivált zérushelyének megkeresését ($V'(m) = 0$),
3. annak **igazolását**, hogy itt valóban maximum van (előjelváltás $+$ -ból $-$ -ba, vagy $V''(m) < 0$).`,
  },

  // ── 11. Gömbszelet, gömbsüveg és gömbi övezet alapjai (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Gömbszelet, gömbsüveg és gömbi övezet alapjai' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Gömbsüveg, gömbszelet és gömbi övezet képletei',
    body: `Ha egy $R$ sugarú gömböt elmetszünk egy síkkal, a gömb két **gömbszeletre**, a gömbfelület két **gömbsüvegre** bomlik. Két párhuzamos sík között **gömbréteg** (és felületén **gömbi övezet**) keletkezik. Ha a gömbszelet (vagy gömbréteg) magassága $m$:
- **Gömbsüveg** (vagy **gömbi övezet**) görbe felülete:
$$
A_{\\text{süveg}} = 2R\\pi m.
$$
*(Csak a gömb sugarától és a magasságtól függ!)*
- **Tömör gömbszelet** teljes felszíne: $A = 2R\\pi m + r^2\\pi$ (ahol $r^2 = m(2R - m)$).
- **Gömbszelet térfogata:**
$$
V_{\\text{szelet}} = \\frac{\\pi m^2}{3}(3R - m).
$$
*(Ezek a képletek a függvénytáblázatban is megtalálhatók — ha egy tartály félig vagy részben van töltve vízzel, ezzel számolható a folyadék térfogata!)*`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy $3\\text{ cm}$ és $4\\text{ cm}$ befogójú derékszögű háromszöget megforgatunk az átfogója körül. Mekkora a keletkező kettős kúp közös alapkörének sugara?`,
        options: ['$2{,}4\\text{ cm}$', '$2{,}5\\text{ cm}$', '$3\\text{ cm}$', '$1{,}2\\text{ cm}$'],
        correct: 0,
        feedback: `Az átfogó $c = 5\\text{ cm}$, a közös sugár az átfogóhoz tartozó magasság: $r = \\frac{ab}{c} = \\frac{3 \\cdot 4}{5} = 2{,}4\\text{ cm}$.`,
      },
      {
        question: `Egy $R$ sugarú gömbbe írt maximális térfogatú egyenes körkúp magassága:`,
        options: ['$m = R$', '$m = \\frac{3}{2}R$', '$m = \\frac{4}{3}R$', '$m = \\frac{2R}{\\sqrt{3}}$'],
        correct: 2,
        feedback: `$V(m) = \\frac{\\pi}{3}(2Rm^2 - m^3)$ deriváltja $4Rm - 3m^2 = 0$, ahonnan $m = \\frac{4}{3}R$.`,
      },
      {
        question: `Egy $10\\text{ cm}$ sugarú gömbből levágunk egy $m = 3\\text{ cm}$ magasságú gömbszeletet. Mekkora a gömbsüveg (görbe felület) területe?`,
        options: ['$30\\pi\\text{ cm}^2$', '$60\\pi\\text{ cm}^2$', '$90\\pi\\text{ cm}^2$', '$120\\pi\\text{ cm}^2$'],
        correct: 1,
        feedback: `A gömbsüveg területe $A_{\\text{süveg}} = 2R\\pi m = 2 \\cdot 10 \\cdot \\pi \\cdot 3 = 60\\pi\\text{ cm}^2$.`,
      },
      {
        question: `Egy $10\\text{ cm}$ oldalú szabályos tetraéder köré írt gömbje ($R$) és beírt gömbje ($\\rho$) sugarának aránya ($R : \\rho$):`,
        options: ['$2 : 1$', '$3 : 1$', '$\\sqrt{3} : 1$', '$4 : 1$'],
        correct: 1,
        feedback: `Szabályos tetraéderben $R = \\frac{a\\sqrt{6}}{4}$ és $\\rho = \\frac{a\\sqrt{6}}{12}$, tehát $R : \\rho = 3 : 1$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Gömb képletei:** $A = 4R^2\\pi$, $V = \\dfrac{4}{3}R^3\\pi$; síkmetszetnél $r^2 + d^2 = R^2$ (főkörnél $d = 0, r = R$).',
      '**Tömör félgömb:** $V = \\dfrac{2}{3}R^3\\pi$, $A = 2R^2\\pi + R^2\\pi = 3R^2\\pi$ (a sík főkörlapot ne felejtsd el!).',
      '**Összetett és kivájt testek:** összeillesztésnél $V = V_1 + V_2$, a közös lapot kihagyjuk a felszínből; kivájásnál $V = V_{\\text{külső}} - V_{\\text{kivájt}}$, de a keletkező **belső felületet hozzáadjuk** a felszínhez!',
      '**Hasonló testek és illeszkedések:** él $\\lambda$, felszín $\\lambda^2$, térfogat és tömeg $\\lambda^3$; beolvasztásnál a térfogat megmarad; kockába írt gömb $R = \\frac{a}{2}$, gömb a köré írt henger térfogatának $\\frac{2}{3}$-a.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** gömb ($4R^2\\pi$, $\\frac{4}{3}R^3\\pi$), síkmetszet ($r^2 + d^2 = R^2$), félgömb ($3R^2\\pi$), összetett/kivájt testek, hasonló testek ($\\lambda, \\lambda^2, \\lambda^3$).',
      '**Köré írt gömb:** kockánál $R = \\frac{a\\sqrt{3}}{2}$, téglatestnél $R = \\frac{\\sqrt{a^2+b^2+c^2}}{2}$, hengernél $R = \\sqrt{r^2 + (m/2)^2}$, kúpnál és szabályos gúlánál $r^2 + (m - R)^2 = R^2 \\implies R = \\frac{a^2}{2m}$.',
      '**Beírt gömb:** $V = \\frac{1}{3}A\\cdot\\rho \\implies \\rho = \\frac{3V}{A}$; egyenes körkúpnál $\\rho = \\frac{rm}{r+a}$; szabályos tetraéderben $R = 3\\rho$.',
      '**Forgástestek, szélsőérték és gömbrészek:** tükrözéssel kapjuk a tengelymetszetet (derékszögű háromszög átfogó körül: $r = \\frac{ab}{c}$, $V = \\frac{1}{3}r^2\\pi c$, $A = r\\pi(a+b)$); gömbbe írt max. henger $m = \\frac{2R}{\\sqrt{3}}$, max. kúp $m = \\frac{4}{3}R$; gömbsüveg $2R\\pi m$, gömbszelet $\\frac{\\pi m^2}{3}(3R - m)$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
