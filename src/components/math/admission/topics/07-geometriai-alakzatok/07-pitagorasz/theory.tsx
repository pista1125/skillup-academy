import type { LessonBlock } from '../../../types';
import {
  BrokenTreeFigure,
  CircleChordTangentFigure,
  DoubleRightTriangleFigure,
  GridSegmentPythagorasFigure,
  IsoscelesHeightFigure,
  LadderWallFigure,
  PythagorasBasicFigure,
  PythagorasSquaresVisualFigure,
  RectangleDiagonalFigure,
  RhombusDiagonalsFigure,
  RightTrapezoidFigure,
  TriangleTypeCompareFigure,
} from './figures';

/**
 * 7.7 Pitagorasz-tétel – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const pitagoraszTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A **Pitagorasz-tétel** a síkgeometria egyik leghíresebb és legtöbbször használt tétele, amely a 8. osztályos központi felvételin is rendszeresen előfordul — önálló derékszögű háromszögben, téglalapban, négyzetben és rombuszban, egyenlő szárú háromszögben és trapézban, kör húrjánál vagy érintőjénél, négyzethálón, illetve hétköznapi szöveges távolságfeladatban. Segítségével két ismert oldalhosszból ki tudod számítani a harmadikat, sőt a tétel megfordításával az oldalhosszak alapján azt is eldöntheted, hogy egy háromszög derékszögű, hegyesszögű vagy tompaszögű-e.`,
  },

  // ── 1. A Pitagorasz-tétel és a derékszögű háromszög oldalai ──
  { type: 'section', title: 'A Pitagorasz-tétel és a derékszögű háromszög oldalai' },
  {
    type: 'definition',
    term: 'Befogók és átfogó',
    body: `A **derékszögű háromszögnek** egy derékszöge ($90^\\circ$) és két hegyesszöge van. Oldalainak külön elnevezése van:
- **Befogók ($a$ és $b$):** a derékszöget közrefogó két rövidebb oldal.
- **Átfogó ($c$):** a derékszöggel **szemben** fekvő oldal — ez mindig a háromszög **leghosszabb** oldala ($c > a$ és $c > b$).`,
  },
  {
    type: 'figure',
    figure: <PythagorasBasicFigure />,
    caption: 'A derékszöggel szemben lévő c oldal az átfogó, a derékszöget bezáró a és b oldalak a befogók.',
  },
  {
    type: 'rule',
    title: 'A Pitagorasz-tétel kimondása',
    body: `**Pitagorasz-tétel:** Minden derékszögű háromszögben a két befogó hosszának négyzetösszege egyenlő az átfogó hosszának négyzetével:
$$a^2 + b^2 = c^2$$

*Geometriai jelentése:* ha a derékszögű háromszög mindhárom oldalára kifelé egy-egy négyzetet rajzolunk, akkor a két befogóra rajzolt négyzet egységnégyzeteinek száma együtt pontosan annyi, mint az átfogóra rajzolt négyzeté (pl. $3^2 + 4^2 = 9 + 16 = 25 = 5^2$).`,
  },
  {
    type: 'figure',
    figure: <PythagorasSquaresVisualFigure />,
    caption: 'A 3, 4 és 5 egység oldalú derékszögű háromszög oldalaira rajzolt rácsnégyzetekben pontosan 9, 16 és 25 kis négyzetecske található: 9 + 16 = 25, azaz 3² + 4² = 5².',
  },

  // ── 2. Átfogó és befogó kiszámítása — összeadás vagy kivonás? ──
  { type: 'section', title: 'Átfogó és befogó kiszámítása — összeadás vagy kivonás?' },
  {
    type: 'rule',
    title: 'Mikor adunk össze, és mikor vonunk ki?',
    body: `Az $a^2 + b^2 = c^2$ összefüggésből bármelyik hiányzó oldal kiszámítható — csak arra figyelj, hogy **a keresett oldal a leghosszabb (átfogó)**, vagy az egyik **rövidebb (befogó)**!

| Mit keresünk? | Mit ismerünk? | Művelet | Képlet |
|---|---|---|---|
| **Átfogó ($c$)** | Mindkét befogót ($a, b$) | **Összeadás** | $c = \\sqrt{a^2 + b^2}$ |
| **Egyik befogó ($a$)** | Az átfogót ($c$) és a másik befogót ($b$) | **Kivonás** | $a = \\sqrt{c^2 - b^2}$ |
| **Másik befogó ($b$)** | Az átfogót ($c$) és az egyik befogót ($a$) | **Kivonás** | $b = \\sqrt{c^2 - a^2}$ |

**Figyelj a pontos gyökös alakra is!** Nem minden Pitagorasz-feladat eredménye egész szám. Ha például $c = \\sqrt{50}$, akkor a tényező kiemelésével egyszerűsítheted: $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$ (vagy kerekíted, ha a feladat tizedesjegyekre kérdez).`,
  },
  {
    type: 'mistake',
    title: 'Befogó keresésénél összeadás kivonás helyett',
    wrong: `„A derékszögű háromszög átfogója $10\\text{ cm}$, egyik befogója $6\\text{ cm}$, tehát a másik befogó $\\sqrt{10^2 + 6^2} = \\sqrt{136}\\text{ cm}$.”`,
    why: `A $10\\text{ cm}$ az **átfogó** ($c$), tehát a leghosszabb oldal! A másik befogó nem lehet hosszabb az átfogónál ($\\sqrt{136} \\approx 11{,}66 > 10$).`,
    right: `Mindig azonosítsd előbb a derékszöget és a vele szemközti átfogót: $b = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = \\mathbf{8\\text{ cm}}$.`,
  },
  {
    type: 'tip',
    title: 'A „négyzetre emelem → összeadom/kivonom → gyököt vonok” háromlépéses rutin',
    body: `A Pitagorasz-tételt soha nem szabad összekeverni az oldalak egyszerű összeadásával ($a + b \\neq c$)! Mindig három lépésből áll: **1.** négyzetre emelés, **2.** összeadás (átfogónál) vagy kivonás (befogónál), **3.** négyzetgyökvonás a legvégén.`,
  },
  {
    type: 'text',
    body: `**Gyakori pontos gyökös alakok (tényező kiemelése négyzetgyök alól):**
Ha a négyzetgyök alatt nem négyzetszám marad, érdemes kiemelni a legnagyobb négyzetszám-osztót:

| Gyökös kifejezés | Felbontás | Egyszerűsített alak | Közelítő érték |
|---|---|---|---|
| $\\sqrt{8}$ | $\\sqrt{4 \\cdot 2}$ | $2\\sqrt{2}$ | $\\approx 2{,}83$ |
| $\\sqrt{12}$ | $\\sqrt{4 \\cdot 3}$ | $2\\sqrt{3}$ | $\\approx 3{,}46$ |
| $\\sqrt{18}$ | $\\sqrt{9 \\cdot 2}$ | $3\\sqrt{2}$ | $\\approx 4{,}24$ |
| $\\sqrt{20}$ | $\\sqrt{4 \\cdot 5}$ | $2\\sqrt{5}$ | $\\approx 4{,}47$ |
| $\\sqrt{32}$ | $\\sqrt{16 \\cdot 2}$ | $4\\sqrt{2}$ | $\\approx 5{,}66$ |
| $\\sqrt{48}$ | $\\sqrt{16 \\cdot 3}$ | $4\\sqrt{3}$ | $\\approx 6{,}93$ |
| $\\sqrt{50}$ | $\\sqrt{25 \\cdot 2}$ | $5\\sqrt{2}$ | $\\approx 7{,}07$ |
| $\\sqrt{72}$ | $\\sqrt{36 \\cdot 2}$ | $6\\sqrt{2}$ | $\\approx 8{,}49$ |`,
  },

  // ── 3. Pitagoraszi számhármasok és többszöröseik ──────────
  { type: 'section', title: 'Pitagoraszi számhármasok és többszöröseik' },
  {
    type: 'definition',
    term: 'Pitagoraszi számhármas',
    body: `Ha egy derékszögű háromszög mindhárom oldala **pozitív egész szám** ($a, b, c \\in \\mathbb{N}^+$ és $a^2 + b^2 = c^2$), akkor ezt a számhármast **pitagoraszi számhármasnak** nevezzük. Ha egy pitagoraszi számhármas minden tagját megszorozzuk ugyanazzal a pozitív $k$ számmal (pl. $2$-vel, $3$-mal vagy akár $0{,}5$-del), a kapott $(ka; kb; kc)$ hármas **szintén** derékszögű háromszöget ad!`,
  },
  {
    type: 'text',
    body: `A 8. osztályos felvételin az egész eredményű Pitagorasz-feladatok túlnyomó többsége az alábbi **négy alap számhármasra** vagy azok többszöröseire épül. Ha ezeket fejből felismered, rengeteg időt és számolási hibát spórolsz meg:

| Alap számhármas | Gyakori többszörösei ($\\cdot 2$, $\\cdot 3$, $\\cdot 4$, $\\cdot 5$) | Ellenőrzés ($a^2 + b^2 = c^2$) |
|---|---|---|
| **$3; 4; 5$** | $6; 8; 10$, $\\ 9; 12; 15$, $\\ 12; 16; 20$, $\\ 15; 20; 25$ | $3^2 + 4^2 = 9 + 16 = 25 = 5^2$ |
| **$5; 12; 13$** | $10; 24; 26$, $\\ 15; 36; 39$ | $5^2 + 12^2 = 25 + 144 = 169 = 13^2$ |
| **$8; 15; 17$** | $16; 30; 34$ | $8^2 + 15^2 = 64 + 225 = 289 = 17^2$ |
| **$7; 24; 25$** | $14; 48; 50$ | $7^2 + 24^2 = 49 + 576 = 625 = 25^2$ |`,
  },
  {
    type: 'tip',
    title: 'Nagy számoknál előbb ossz közös osztóval!',
    body: `Ha például egy derékszögű háromszög befogói $18\\text{ cm}$ és $24\\text{ cm}$, ne számolj $18^2 + 24^2$-nel! Oszd el mindkettőt $6$-tal: $18 : 6 = 3$ és $24 : 6 = 4$. A **$3; 4; 5$** alaphármasból az átfogó $5 \\cdot 6 = \\mathbf{30\\text{ cm}}$! Ugyanígy működik tizedes törteknél is: $1{,}5\\text{ m}$ és $2\\text{ m}$ a $3; 4; 5$ fele, így az átfogó $2{,}5\\text{ m}$.`,
  },

  // ── 4. A Pitagorasz-tétel megfordítása (derékszögű, hegyesszögű vagy tompaszögű?) ──
  { type: 'section', title: 'A Pitagorasz-tétel megfordítása (derékszögű, hegyesszögű vagy tompaszögű?)' },
  {
    type: 'rule',
    title: 'A háromszög szögtípusának eldöntése az oldalhosszakból',
    body: `A Pitagorasz-tétel megfordítása is igaz, sőt általánosítható is! Ha egy szerkeszthető háromszög három oldalának hossza $a$, $b$ és $c$, ahol **$c$ a leghosszabb oldal** ($a \\le b \\le c$, és $a + b > c$):
- Ha **$a^2 + b^2 = c^2$**, akkor a háromszög **derékszögű** (a $90^\\circ$-os szög a $c$ oldallal szemben fekszik).
- Ha **$a^2 + b^2 > c^2$**, akkor a legnagyobb szög $90^\\circ$-nál kisebb, tehát a háromszög **hegyesszögű**.
- Ha **$a^2 + b^2 < c^2$**, akkor a legnagyobb szög $90^\\circ$-nál nagyobb, tehát a háromszög **tompaszögű**.`,
  },
  {
    type: 'figure',
    figure: <TriangleTypeCompareFigure />,
    caption: 'Mindig a leghosszabb oldal négyzetét (c²) vetjük össze a két rövidebb oldal négyzetének összegével (a² + b²).',
  },
  {
    type: 'tip',
    title: 'Mindig rendezd sorba a három oldalt, és ellenőrizd a háromszög-egyenlőtlenséget!',
    body: `Ha a feladat összekevert sorrendben adja meg az oldalakat (pl. $17\\text{ cm}$, $8\\text{ cm}$, $15\\text{ cm}$), **első lépésként keresd meg a legnagyobb számot** ($17$): csak ez lehet $c$! A két rövidebb négyzetösszege $8^2 + 15^2 = 289 = 17^2$, tehát derékszögű. Arra is figyelj, hogy előbb teljesüljön $a + b > c$ — például $3, 4, 8$-ból nem is létezik háromszög!`,
  },
  {
    type: 'mistake',
    title: 'Nem szerkeszthető oldalhármast tompaszögű háromszögnek minősítenek',
    wrong: `„A $3\\text{ cm},\\ 4\\text{ cm},\\ 8\\text{ cm}$ oldalakra $3^2 + 4^2 = 25 < 64 = 8^2$, tehát ez egy tompaszögű háromszög.”`,
    why: `A Pitagorasz-tétel megfordítása csak **valóban létező** háromszögre alkalmazható! Itt $3 + 4 = 7 < 8$, tehát a háromszög-egyenlőtlenség ($a + b > c$) nem teljesül: ebből a három szakaszból **egyáltalán nem szerkeszthető háromszög**.`,
    right: `Mindig két lépésben vizsgálj: **1.** $a + b > c$? (Létezik-e?) **2.** Csak ha igen, akkor hasonlítsd össze $a^2 + b^2$-et $c^2$-tel!`,
  },

  // ── 5. Alkalmazás négyzetben, téglalapban és rombuszban ───
  { type: 'section', title: 'Alkalmazás négyzetben, téglalapban és rombuszban' },
  {
    type: 'rule',
    title: 'Téglalap és négyzet átlója',
    body: `A téglalap minden belső szöge derékszög, ezért egy $d$ átlója két egybevágó derékszögű háromszögre vágja, amelyek befogói a szomszédos oldalak ($a$ és $b$), átfogója pedig a $d$ átló:
$$d = \\sqrt{a^2 + b^2}$$

**Különleges eset — négyzet ($b = a$):**
$$d = \\sqrt{a^2 + a^2} = \\sqrt{2a^2} = a\\sqrt{2} \\qquad \\Longleftrightarrow \\qquad a = \\frac{d}{\\sqrt{2}} = \\frac{d\\sqrt{2}}{2}$$
Ha például egy négyzet oldala $5\\text{ cm}$, akkor az átlója $5\\sqrt{2}\\text{ cm}$; ha pedig az átlója $10\\text{ cm}$, akkor $2a^2 = 100 \\implies a^2 = 50 \\implies a = 5\\sqrt{2}\\text{ cm}$.`,
  },
  {
    type: 'figure',
    figure: <RectangleDiagonalFigure />,
    caption: 'A téglalap a és b oldalai derékszöget zárnak be, ezért a d átló a kiemelt derékszögű háromszög átfogója.',
  },
  {
    type: 'rule',
    title: 'Rombusz átlói és oldalhossza',
    body: `A **rombusz** minden oldala egyenlő ($a$), és az átlói ($e$ és $f$) **merőlegesen felezik egymást**. Emiatt a két átló négy egyforma derékszögű háromszögre bontja a rombuszt:
- A derékszögű háromszög két **befogója** a két **félátló**: $\\frac{e}{2}$ és $\\frac{f}{2}$.
- A derékszögű háromszög **átfogója** maga a rombusz **$a$ oldala**.

A Pitagorasz-tétel ezekre a részekre:
$$\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2$$`,
  },
  {
    type: 'figure',
    figure: <RhombusDiagonalsFigure />,
    caption: 'A rombusz átlói derékszögben metszik egymást az M pontban: a kiemelt CMD háromszög befogói e/2 és f/2, átfogója a rombusz a oldala.',
  },
  {
    type: 'mistake',
    title: 'A rombusznál a teljes átlókkal számolnak a félátlók helyett',
    wrong: `„Egy rombusz átlói $12\\text{ cm}$ és $16\\text{ cm}$, ezért az oldala $a = \\sqrt{12^2 + 16^2} = 20\\text{ cm}$.”`,
    why: `A derékszögű háromszöget a rombusz oldala nem a teljes átlókkal, hanem az átlók **felével** alkotja, mert az átlók felezik egymást!`,
    right: `Előbb felezd el az átlókat: $\\frac{12}{2} = 6\\text{ cm}$ és $\\frac{16}{2} = 8\\text{ cm}$. Ezután $a = \\sqrt{6^2 + 8^2} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
  },

  // ── 6. Alkalmazás egyenlő szárú és szabályos háromszögben ──
  { type: 'section', title: 'Alkalmazás egyenlő szárú és szabályos háromszögben' },
  {
    type: 'rule',
    title: 'Egyenlő szárú és szabályos háromszög magasságszakasza',
    body: `Ha egy **egyenlő szárú háromszögben** a két egyenlő szár ($b$) közötti csúcsból merőleges szakaszt (magasságszakaszt, $m$) húzunk az $a$ alapra, akkor ez a szakasz **felezi az alapot**, és két egybevágó derékszögű háromszögre bontja az alakzatot:
- egyik befogó: a magasságszakasz ($m$),
- másik befogó: az alap fele ($\\frac{a}{2}$),
- átfogó: a szár ($b$):
$$m^2 + \\left(\\frac{a}{2}\\right)^2 = b^2$$

**Szabályos háromszögben ($b = a$):**
$$m = \\sqrt{a^2 - \\left(\\frac{a}{2}\\right)^2} = \\sqrt{\\frac{3}{4}a^2} = \\frac{a\\sqrt{3}}{2}$$
Ugyanebből adódik a nevezetes **$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os** derékszögű háromszög oldalainak aránya (amely pontosan egy fél szabályos háromszög): a $30^\\circ$-kal szemközti befogó az átfogó fele ($\\frac{a}{2}$), a $60^\\circ$-kal szemközti befogó pedig $\\frac{a\\sqrt{3}}{2}$.`,
  },
  {
    type: 'figure',
    figure: <IsoscelesHeightFigure variant="triangle" />,
    caption: 'Az egyenlő szárú háromszögben a C csúcsból az alapra bocsátott CT merőleges szakasz felezi az AB alapot, így m, a/2 és b derékszögű háromszöget alkot.',
  },
  {
    type: 'text',
    body: `**Két nevezetes derékszögű háromszög oldalarányai (a négyzet és a szabályos háromszög fele):**

| Háromszög szögei | Honnan származik? | Oldalak aránya | Gyors számolási példa |
|---|---|---|---|
| **$45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$** | Fél négyzet (átló mentén) | $a : a : a\\sqrt{2}$ | Befogó $6\\text{ cm}$ $\\implies$ átfogó $6\\sqrt{2}\\text{ cm}$ |
| **$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$** | Fél szabályos háromszög (magasság mentén) | $\\frac{a}{2} : \\frac{a\\sqrt{3}}{2} : a$ | Átfogó $10\\text{ cm}$ $\\implies$ befogók $5\\text{ cm}$ és $5\\sqrt{3}\\text{ cm}$ |`,
  },

  // ── 7. Alkalmazás derékszögű és egyenlő szárú trapézban ────
  { type: 'section', title: 'Alkalmazás derékszögű és egyenlő szárú trapézban' },
  {
    type: 'rule',
    title: 'Derékszögű trapéz vs. egyenlő szárú trapéz bontása',
    body: `Trapézoknál a rövidebb ($c$) alap végpontjaiból bocsátunk merőleges magasságszakaszokat ($m$) a hosszabb ($a$) alapra. Nagyon fontos megkülönböztetni a két esetet:
1. **Derékszögű trapéz:** az egyik szár maga merőleges az alapokra (hossza $m$), így **csak egy** derékszögű háromszög vágódik le a másik oldalon! Ennek vízszintes befogója a teljes különbség: **$a - c$** (NEM osztjuk $2$-vel!):
   $$m^2 + (a - c)^2 = b^2$$
2. **Egyenlő szárú trapéz:** mindkét szár egyenlő ($b$), ezért a két oldalon **két egybevágó** derékszögű háromszög keletkezik, így a különbség **feleződik**: **$\\frac{a - c}{2}$**:
   $$m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2$$`,
  },
  {
    type: 'figure',
    figure: <RightTrapezoidFigure />,
    caption: 'Derékszögű trapéznál a CT merőleges egy téglalapot és egyetlen derékszögű háromszöget vág le: az alsó befogó teljes (a − c).',
  },
  {
    type: 'figure',
    figure: <IsoscelesHeightFigure variant="trapezoid" />,
    caption: 'Egyenlő szárú trapéznál két szimmetrikus derékszögű háromszög keletkezik, ezért az alsó befogó (a − c) / 2.',
  },
  {
    type: 'mistake',
    title: 'Derékszögű és egyenlő szárú trapéz összekeverése',
    wrong: `„Egy derékszögű trapéz alapjai $18\\text{ cm}$ és $10\\text{ cm}$, ezért a levágott derékszögű háromszög alsó befogója $\\frac{18 - 10}{2} = 4\\text{ cm}$.”`,
    why: `A $\\frac{a - c}{2}$ képlet csak **egyenlő szárú** trapéznál érvényes, ahol a két szélen két szimmetrikus háromszög vágódik le! **Derékszögű** trapéznál az egyik szár már merőleges az alapra, így a teljes különbség ($a - c$) az egyetlen ferde oldal alá kerül.`,
    right: `Derékszögű trapéznál $TB = a - c = 18 - 10 = \\mathbf{8\\text{ cm}}$, egyenlő szárú trapéznál pedig $TB = \\frac{18 - 10}{2} = \\mathbf{4\\text{ cm}}$.`,
  },

  // ── 8. Alkalmazás körben (húr hossza, érintőszakasz) és négyzethálón ──
  { type: 'section', title: 'Alkalmazás körben (húr hossza, érintőszakasz) és négyzethálón' },
  {
    type: 'rule',
    title: 'Kör húrja és körhöz húzott érintőszakasz',
    body: `Körös feladatokban két klasszikus helyen bukkan fel derékszögű háromszög:
1. **Kör húrjának hossza ($h$) és távolsága ($d$) az $O$ középponttól:**
   Ha az $O$ középpontból merőleges szakaszt ($OT = d$) bocsátunk az $AB$ húrra, az **felezi a húrt** ($AT = TB = \\frac{h}{2}$). Az $OB = r$ sugárral együtt derékszögű háromszöget alkotnak:
   $$d^2 + \\left(\\frac{h}{2}\\right)^2 = r^2$$
2. **Külső $P$ pontból húzott érintőszakasz ($PT = t$):**
   Az érintési pontba húzott $OT = r$ sugár **merőleges az érintőre** ($OT \\perp PT$), ezért az $\\triangle OTP$ derékszögű háromszögben az **$OP$ szakasz az átfogó**:
   $$r^2 + t^2 = OP^2$$`,
  },
  {
    type: 'figure',
    figure: <CircleChordTangentFigure variant="chord" />,
    caption: 'A kör középpontjából a húrra bocsátott OT merőleges felezi a húrt: befogók d és h/2, átfogó az r sugár.',
  },
  {
    type: 'figure',
    figure: <CircleChordTangentFigure variant="tangent" />,
    caption: 'Az érintési pontban (T) derékszög van: a sugár (r) és az érintőszakasz (t) a befogók, a középpont távolsága (OP) az átfogó.',
  },
  {
    type: 'mistake',
    title: 'Érintőszakasznál az érintőt tekintik átfogónak OP helyett',
    wrong: `„Egy $6\\text{ cm}$ sugarú kör középpontjától $10\\text{ cm}$-re lévő $P$ pontból húzott érintőszakasz hossza $\\sqrt{10^2 + 6^2}$.”`,
    why: `Az érintési pontban ($T$) van a derékszög ($OT \\perp PT$), tehát a derékszöggel szemben fekvő **$OP$ szakasz az átfogó** ($10\\text{ cm}$), nem a $PT$ érintőszakasz!`,
    right: `A keresett érintőszakasz befogó, ezért kivonunk: $PT = \\sqrt{10^2 - 6^2} = \\sqrt{64} = \\mathbf{8\\text{ cm}}$.`,
  },
  {
    type: 'rule',
    title: 'Ferde szakasz hossza négyzethálón (rács-Pitagorasz)',
    body: `Négyzethálón (vagy koordináta-rendszerben) egy ferde $AB$ szakasz hosszát soha ne mérd vonalzóval!
1. Számold le, hány rács-egységet kell menni **vízszintesen** ($\\Delta x$) és hányat **függőlegesen** ($\\Delta y$) $A$-ból $B$-be!
2. Ez a két szakasz egy derékszögű háromszög két befogója, a ferde $AB$ szakasz pedig az átfogója:
$$AB = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$$`,
  },
  {
    type: 'figure',
    figure: <GridSegmentPythagorasFigure />,
    caption: 'Négyzethálón minden ferde rácspont-szakasz egy tengelypárhuzamos derékszögű háromszög átfogójaként számítható ki.',
  },

  // ── 9. Szöveges, hétköznapi Pitagorasz-feladatok és ellenőrzés ──
  { type: 'section', title: 'Szöveges, hétköznapi Pitagorasz-feladatok és ellenőrzés' },
  {
    type: 'rule',
    title: 'Három klasszikus szöveges és összetett Pitagorasz-feladattípus',
    body: `A felvételin gyakran hétköznapi történetbe vagy összetett vázlatba rejtik a derékszögű háromszöget:
1. **Falnak támasztott létra / kifeszített kötél:** a függőleges fal és a vízszintes talaj zár be derékszöget; a ferde létra (vagy kötél) az **átfogó**. Ha a létra elcsúszik, az **átfogó hossza változatlan marad**!
2. **Szélben eltört fa:** a törzs állva maradt függőleges része ($x$) és a talajon mért távolság ($d$) a két befogó, a letört, földre érő felső rész ($H - x$) pedig az **átfogó**! Itt egy egyszerű egyenlet adja meg $x$-et: $x^2 + d^2 = (H - x)^2$.
3. **Kettős (láncolt) derékszögű háromszögek:** két derékszögű háromszög egy közös oldalon kapcsolódik össze — az első háromszögben kiszámolt oldal (pl. $AC$ átfogó) a második háromszögben már ismert adat (gyakran befogó) lesz!`,
  },
  {
    type: 'figure',
    figure: (
      <LadderWallFigure
        title="1. klasszikus: Falnak támasztott létra"
        ladderLabel="5 m (átfogó)"
        groundLabel="3 m"
        wallLabel="4 m"
        footer="Elcsúszáskor a létra hossza (átfogó) nem változik!"
      />
    ),
    caption: 'A függőleges és vízszintes irány találkozásánál van a derékszög — mindig a vázlatrajzzal kezdj!',
  },
  {
    type: 'figure',
    figure: <BrokenTreeFigure />,
    caption: 'Eltört fa feladatnál az álló törzs (x) és a letört rész (16 − x) együtt adják a fa eredeti magasságát.',
  },
  {
    type: 'figure',
    figure: (
      <DoubleRightTriangleFigure
        abLabel="6 cm"
        bcLabel="8 cm"
        cdLabel="24 cm"
        adLabel="26 cm"
      />
    ),
    caption: 'Kettős derékszögű háromszögnél előbb az ABC-ből kapjuk meg AC = 10 cm-t, majd az ACD-ből AD = 26 cm-t.',
  },
  {
    type: 'tip',
    title: 'Gyors valószerűségi ellenőrzés minden Pitagorasz-feladat végén',
    body: `Mielőtt leírod a végső választ, ellenőrizd ezt a három dolgot:
- **Az átfogó-próba:** a kapott átfogó biztosan **nagyobb** mindkét befogónál, de **kisebb** az összegüknél ($a, b < c < a + b$)?
- **Mértékegység:** azonos mértékegységbe váltottál-e (pl. $\\text{m}$ és $\\text{cm}$ keveredése)?
- **Felezés / kétszerezés:** rombusznál, egyenlő szárú háromszögnél vagy kör húrjánál visszaadtad-e a **teljes** átlót / alapot / húrt, ha azt kérdezték (és nem csak a felét)?`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Pitagorasz-tétel:** derékszögű háromszögben a két befogó négyzetének összege egyenlő az átfogó négyzetével: **$a^2 + b^2 = c^2$**.`,
      `**Átfogó vagy befogó?** Átfogónál összeadunk ($c = \\sqrt{a^2 + b^2}$), befogónál kivonunk ($a = \\sqrt{c^2 - b^2}$).`,
      `**Pitagoraszi számhármasok:** $3;4;5$, $\\ 5;12;13$, $\\ 8;15;17$, $\\ 7;24;25$ és többszöröseik — nagy számoknál előbb egyszerűsíts!`,
      `**Megfordítás ($c$ a leghosszabb):** $a^2 + b^2 = c^2$ (derékszögű), $a^2 + b^2 > c^2$ (hegyesszögű), $a^2 + b^2 < c^2$ (tompaszögű).`,
      `**Téglalap, négyzet, rombusz:** téglalap átlója $d = \\sqrt{a^2 + b^2}$, négyzeté $d = a\\sqrt{2}$; rombusznál $\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2$.`,
      `**Háromszögek és trapézok:** egyenlő szárú háromszögnél $m^2 + \\left(\\frac{a}{2}\\right)^2 = b^2$, szabályosnál $m = \\frac{a\\sqrt{3}}{2}$; derékszögű trapéznál $m^2 + (a - c)^2 = b^2$, egyenlő szárú trapéznál $m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2$.`,
      `**Kör és négyzetháló:** húrnál $d^2 + \\left(\\frac{h}{2}\\right)^2 = r^2$; érintőnél $r^2 + t^2 = OP^2$; négyzethálón $AB = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy derékszögű háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$. Hány centiméter az átfogója?`,
        options: ['$10\\text{ cm}$', '$14\\text{ cm}$', '$100\\text{ cm}$'],
        correct: 0,
        feedback: `Az átfogó: $c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $13\\text{ cm}$, egyik befogója $5\\text{ cm}$. Mennyi a másik befogó?`,
        options: ['$8\\text{ cm}$', '$12\\text{ cm}$', '$\\sqrt{194}\\text{ cm}$'],
        correct: 1,
        feedback: `Mivel a $13\\text{ cm}$ az átfogó, kivonunk: $b = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = \\mathbf{12\\text{ cm}}$.`,
      },
      {
        question: `Milyen típusú az a háromszög, amelynek oldalai $5\\text{ cm}$, $6\\text{ cm}$ és $9\\text{ cm}$?`,
        options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű'],
        correct: 2,
        feedback: `A leghosszabb oldal $9\\text{ cm}$. Mivel $5^2 + 6^2 = 25 + 36 = 61 < 81 = 9^2$, a háromszög **tompaszögű**!`,
      },
      {
        question: `Egy rombusz két átlója $10\\text{ cm}$ és $24\\text{ cm}$. Hány centiméter a rombusz oldala?`,
        options: ['$26\\text{ cm}$', '$13\\text{ cm}$', '$17\\text{ cm}$'],
        correct: 1,
        feedback: `A félátlók $5\\text{ cm}$ és $12\\text{ cm}$, így a rombusz oldala $a = \\sqrt{5^2 + 12^2} = \\sqrt{169} = \\mathbf{13\\text{ cm}}$.`,
      },
      {
        question: `Egy $13\\text{ cm}$ sugarú körben egy húr távolsága a középponttól $5\\text{ cm}$. Hány centiméter a **teljes** húr hossza?`,
        options: ['$12\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$'],
        correct: 2,
        feedback: `A félhúr $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\text{ cm}$, ezért a teljes húr $2 \\cdot 12 = \\mathbf{24\\text{ cm}}$!`,
      },
      {
        question: `Egy négyzethálón az $A$ pontból $6$ egységet jobbra és $8$ egységet felfelé lépve jutunk a $B$ pontba. Mekkora az $AB$ szakasz hossza?`,
        options: ['$10$ egység', '$14$ egység', '$48$ egység'],
        correct: 0,
        feedback: `$AB = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10}$ egység.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: 14 lépésről lépésre megoldott feladat (befogó/átfogó, számhármasok, megfordítás, téglalap, rombusz, háromszögek, trapézok, kör húrja és érintője, négyzetháló, eltört fa, kettős háromszög) és pontozott vizsgafeladatok.`,
  },
];
