import type { GradMockExam } from '../types';
import { FrustumFigure, Plot, StreetGrid, SurveyFigure } from '../figures';

const r = String.raw;
const cap = (x: number) => 12 - x * x;

/** 2. próbaérettségi, emelt szint. Saját feladatok; szerkezet: 4 feladat (51 pont) + 5 × 16 pont, ebből 4. */
export const emelt2: GradMockExam = {
  level: 'emelt',
  index: 2,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Egyenlet, egyenlőtlenség',
      intro: 'Oldja meg a valós számok halmazán!',
      items: [
        {
          id: 'a',
          prompt: r`$\sqrt{2x+3}-\sqrt{x-2}=2$`,
          points: 7,
          subtopic: 'e-gyokos-abszolut-egyenletek',
          finals: [
            { label: 'A kisebb gyök:', value: 3 },
            { label: 'A nagyobb gyök:', value: 11 },
          ],
          answer: {
            kind: 'self',
            solution: r`A négyzetgyökök értelmezése miatt $x\ge2$.

Az egyenletet $\sqrt{2x+3}=2+\sqrt{x-2}$ alakba írjuk. Mindkét oldal nemnegatív, ezért a négyzetre emelés ekvivalens átalakítás:

$$
2x+3=4+4\sqrt{x-2}+x-2,\quad\text{azaz}\quad x+1=4\sqrt{x-2}.
$$

Az $x\ge2$ feltétel mellett ismét mindkét oldal nemnegatív. Négyzetre emelve $x^2+2x+1=16x-32$, rendezve $x^2-14x+33=0$, ennek gyökei $3$ és $11$.

Ellenőrzés: $\sqrt9-\sqrt1=2$ és $\sqrt{25}-\sqrt9=2$. Mindkét szám megoldás.`,
            rubric: [
              { text: r`Értelmezési tartomány: $x\ge2$ (vagy a gyökök későbbi ellenőrzése).`, points: 1 },
              { text: 'Célszerű rendezés és helyes négyzetre emelés.', points: 2 },
              { text: r`$x+1=4\sqrt{x-2}$.`, points: 1 },
              { text: r`$x^2-14x+33=0$.`, points: 1 },
              { text: r`A gyökök $3$ és $11$.`, points: 1 },
              { text: 'Mindkét gyök igazolása (ellenőrzés vagy ekvivalencia).', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$\log_{\frac13}(x-1)\ge-2$`,
          points: 6,
          subtopic: 'e-logaritmusos-egyenletek',
          finals: [
            { label: 'A megoldáshalmaz alsó határa:', value: 1 },
            { label: 'felső határa:', value: 10 },
          ],
          answer: {
            kind: 'self',
            solution: r`A logaritmus értelmezése miatt $x-1>0$, azaz $x>1$.

Mivel $-2=\log_{\frac13}\left(\frac13\right)^{-2}=\log_{\frac13}9$, az egyenlőtlenség $\log_{\frac13}(x-1)\ge\log_{\frac13}9$ alakú.

Az $\dfrac13$ alapú logaritmusfüggvény szigorúan monoton csökkenő (az alap $1$-nél kisebb), ezért $x-1\le9$, azaz $x\le10$.

A megoldáshalmaz $]1;10]$.`,
            rubric: [
              { text: r`Értelmezési tartomány: $x>1$.`, points: 1 },
              { text: r`$-2=\log_{\frac13}9$.`, points: 1 },
              { text: 'Hivatkozás arra, hogy a logaritmusfüggvény szigorúan monoton csökkenő.', points: 1 },
              { text: r`A reláció iránya megfordul: $x-1\le9$.`, points: 1 },
              { text: r`$x\le10$.`, points: 1 },
              { text: r`A megoldás $1<x\le10$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Várható érték',
      intro: r`Egy iskolai vásáron a következő játékot lehet játszani. Egy urnában $5$ piros, $3$ kék és $2$ fehér golyó van, ezekből a játékos egyszerre, véletlenszerűen húz kettőt. Ha mindkét golyó fehér, $2000$ Ft-ot nyer; ha mindkettő piros vagy mindkettő kék, $400$ Ft-ot nyer; különben nem nyer semmit. Egy játék ára $200$ Ft.`,
      items: [
        {
          id: 'a',
          prompt: 'Mekkora a valószínűsége, hogy a két kihúzott golyó azonos színű?',
          points: 4,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 14 / 45, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`A $10$ golyóból kettőt $\dbinom{10}{2}=45$-féleképpen lehet kihúzni.

Két pirosat $\dbinom52=10$, két kéket $\dbinom32=3$, két fehéret $\dbinom22=1$-féleképpen húzhatunk, ez összesen $14$ kedvező eset.

A valószínűség $\dfrac{14}{45}\approx0{,}311$.`,
            rubric: [
              { text: r`Az összes eset száma $45$.`, points: 1 },
              { text: r`A kedvező esetek színenként: $10$, $3$ és $1$.`, points: 2 },
              { text: r`$\frac{14}{45}\approx0{,}311$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Mennyi a kifizetett nyeremény várható értéke egy játékban?',
          points: 4,
          subtopic: 'e-varhato-ertek-geometriai',
          finals: [{ label: 'A várható érték:', value: 160, tol: 1, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`A $2000$ Ft-os nyeremény valószínűsége $\dfrac{1}{45}$, a $400$ Ft-osé $\dfrac{10+3}{45}=\dfrac{13}{45}$, különben a nyeremény $0$ Ft.

A várható érték

$$
2000\cdot\frac{1}{45}+400\cdot\frac{13}{45}=\frac{7200}{45}=160\text{ (Ft)}.
$$`,
            rubric: [
              { text: r`$P(2000)=\frac{1}{45}$.`, points: 1 },
              { text: r`$P(400)=\frac{13}{45}$.`, points: 1 },
              { text: 'A várható érték helyes felírása.', points: 1 },
              { text: r`$160$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Várhatóan mennyi nyereséget hoz a vásár szervezőinek $300$ játék?`,
          points: 2,
          subtopic: 'e-varhato-ertek-geometriai',
          finals: [{ label: 'A várható nyereség:', value: 12000, tol: 300, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Egy játékon a szervezők várható nyeresége $200-160=40$ Ft, $300$ játékon $300\cdot40=12\,000$ Ft.`,
            rubric: [
              { text: r`Játékonként $40$ Ft a várható nyereség.`, points: 1 },
              { text: r`$12\,000$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Mennyi legyen a két fehér golyóért járó nyeremény, hogy a játék igazságos legyen, vagyis a nyeremény várható értéke megegyezzen a játék árával? (A többi nyeremény nem változik.)`,
          points: 2,
          subtopic: 'e-varhato-ertek-geometriai',
          finals: [{ label: 'A nyeremény:', value: 3800, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Ha a nyeremény $x$ Ft, akkor $\dfrac{x+13\cdot400}{45}=200$, innen $x=9000-5200=3800$.

A két fehér golyóért $3800$ Ft-nak kell járnia.`,
            rubric: [
              { text: r`$\frac{x+5200}{45}=200$.`, points: 1 },
              { text: r`$3800$ Ft.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Trigonometria',
      intro: r`Vízszintes terepen az $A$ és a $B$ megfigyelőpont $400$ m-re van egymástól. A $C$ pontban egy függőleges torony áll. Méréssel megállapították, hogy $CAB\sphericalangle=70^\circ$ és $ABC\sphericalangle=50^\circ$. (Az $A$, a $B$ és a $C$ pont egy vízszintes síkban van.)`,
      figure: <SurveyFigure />,
      items: [
        {
          id: 'a',
          prompt: r`Milyen messze van a torony talppontja az $A$, illetve a $B$ ponttól?`,
          points: 5,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [
            { label: 'AC =', value: 353.82, tol: 1, suffix: 'm' },
            { label: 'BC =', value: 434.03, tol: 1.1, suffix: 'm' },
          ],
          answer: {
            kind: 'self',
            solution: r`A háromszög harmadik szöge $180^\circ-70^\circ-50^\circ=60^\circ$.

A szinusztétel szerint

$$
AC=400\cdot\frac{\sin50^\circ}{\sin60^\circ}\approx353{,}8\text{ m},\qquad BC=400\cdot\frac{\sin70^\circ}{\sin60^\circ}\approx434{,}0\text{ m}.
$$`,
            rubric: [
              { text: r`$ACB\sphericalangle=60^\circ$.`, points: 1 },
              { text: r`A szinusztétel helyes felírása az $AC$ oldalra.`, points: 1 },
              { text: r`$AC\approx354$ m.`, points: 1 },
              { text: r`A szinusztétel (vagy koszinusztétel) helyes felírása a $BC$ oldalra.`, points: 1 },
              { text: r`$BC\approx434$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy egyenes út halad át az $A$ és a $B$ ponton. Milyen messze van a torony talppontja az úttól?`,
          points: 3,
          subtopic: 'e-derekszogu-haromszog',
          finals: [{ label: 'A távolság:', value: 332.48, tol: 1.2, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`A keresett távolság az $ABC$ háromszög $AB$ oldalához tartozó magassága. Mivel az $A$-nál és a $B$-nél is hegyesszög van, a talppont az $AB$ szakaszon van.

$m=AC\cdot\sin70^\circ\approx353{,}8\cdot0{,}9397\approx332{,}5$ m.`,
            rubric: [
              { text: r`A távolság a háromszög $AB$ oldalhoz tartozó magassága.`, points: 1 },
              { text: r`$m=AC\cdot\sin70^\circ$ (vagy $BC\cdot\sin50^\circ$).`, points: 1 },
              { text: r`$\approx332$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az $A$ pontból a torony csúcsa $8^\circ$-os emelkedési szögben látszik. Milyen magas a torony?`,
          points: 3,
          subtopic: 'e-terelemek',
          finals: [{ label: 'A torony magassága:', value: 49.726, tol: 0.4, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`A torony merőleges a vízszintes síkra, ezért az $A$ pont, a $C$ pont és a torony csúcsa derékszögű háromszöget alkot.

$\operatorname{tg}8^\circ=\dfrac{h}{AC}$, innen $h\approx353{,}8\cdot\operatorname{tg}8^\circ\approx49{,}7$ m.`,
            rubric: [
              { text: 'A megfelelő derékszögű háromszög felismerése.', points: 1 },
              { text: r`$\operatorname{tg}8^\circ=\frac{h}{AC}$.`, points: 1 },
              { text: r`$h\approx50$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Mekkora emelkedési szögben látszik a torony csúcsa a $B$ pontból?`,
          points: 2,
          subtopic: 'e-derekszogu-haromszog',
          finals: [{ label: 'A szög:', value: 6.536, tol: 0.1, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`$\operatorname{tg}\beta=\dfrac{h}{BC}\approx\dfrac{49{,}7}{434{,}0}\approx0{,}1145$, innen $\beta\approx6{,}5^\circ$.`,
            rubric: [
              { text: r`$\operatorname{tg}\beta=\frac{h}{BC}$.`, points: 1 },
              { text: r`$\beta\approx6{,}5^\circ$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Parabola, érintő',
      intro: r`Adott az $y=\dfrac14x^2$ egyenletű parabola és rajta a $P(4;4)$ pont.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg a parabola fókuszpontjának koordinátáit és vezéregyenesének egyenletét!',
          points: 3,
          subtopic: 'e-parabola',
          answer: {
            kind: 'self',
            solution: r`Az origó csúcspontú, felfelé nyíló parabola egyenlete $y=\dfrac{1}{2p}x^2$. Innen $2p=4$, azaz $p=2$.

A fókuszpont $F\left(0;\dfrac p2\right)=F(0;1)$, a vezéregyenes $y=-\dfrac p2$, azaz $y=-1$.`,
            rubric: [
              { text: r`A parabola paramétere $p=2$.`, points: 1 },
              { text: r`$F(0;1)$.`, points: 1 },
              { text: r`A vezéregyenes $y=-1$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Írja fel a parabola $P$ pontbeli érintőjének egyenletét!`,
          points: 4,
          subtopic: 'e-derivalas',
          answer: {
            kind: 'self',
            solution: r`Az $f(x)=\dfrac14x^2$ függvény deriváltja $f'(x)=\dfrac12x$, ezért az érintő meredeksége a $P$ pontban $f'(4)=2$.

Az érintő egyenlete $y-4=2(x-4)$, azaz $y=2x-4$.`,
            rubric: [
              { text: r`$f'(x)=\frac12x$.`, points: 1 },
              { text: r`A meredekség $2$.`, points: 1 },
              { text: r`A $P$ ponton átmenő, $2$ meredekségű egyenes felírása.`, points: 1 },
              { text: r`$y=2x-4$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az $F$ fókuszponton és a $P$ ponton átmenő egyenes a parabolát a $P$-től különböző $Q$ pontban is metszi. Számítsa ki a $Q$ pont koordinátáit és a $PQ$ szakasz hosszát!`,
          points: 4,
          subtopic: 'e-egyenes-egyenlete',
          finals: [
            { label: 'A Q első koordinátája:', value: -1 },
            { label: 'második koordinátája:', value: 0.25 },
            { label: 'PQ =', value: 6.25 },
          ],
          solutionFigure: (
            <Plot
              x={[-4, 6]}
              y={[-2, 6]}
              unit={36}
              curves={[
                { f: (x) => (x * x) / 4 },
                { f: (x) => 0.75 * x + 1, color: '#0284c7' },
                { f: () => -1, color: '#64748b', dashed: true },
              ]}
              circles={[{ x: 1.5, y: 2.125, r: 3.125 }]}
              points={[
                { x: 4, y: 4, name: 'P', dx: 14, dy: 12 },
                { x: -1, y: 0.25, name: 'Q', dx: -4, dy: 30 },
                { x: 0, y: 1, name: 'F', dx: 14, dy: 16 },
              ]}
              label="a parabola, a fókuszon átmenő húr és a PQ átmérőjű kör"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`Az $F(0;1)$ és a $P(4;4)$ ponton átmenő egyenes egyenlete $y=\dfrac34x+1$.

A közös pontokra $\dfrac14x^2=\dfrac34x+1$, azaz $x^2-3x-4=0$, ennek gyökei $4$ és $-1$. A $4$ a $P$ ponthoz tartozik, ezért $Q\left(-1;\dfrac14\right)$.

$PQ=\sqrt{5^2+3{,}75^2}=\sqrt{39{,}0625}=6{,}25$.`,
            rubric: [
              { text: r`Az $FP$ egyenes egyenlete $y=\frac34x+1$.`, points: 1 },
              { text: r`$x^2-3x-4=0$.`, points: 1 },
              { text: r`$Q\left(-1;\frac14\right)$.`, points: 1 },
              { text: r`$PQ=6{,}25$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Igazolja, hogy a $PQ$ átmérőjű kör érinti a parabola vezéregyenesét!`,
          points: 2,
          subtopic: 'e-kor-egyenlete',
          answer: {
            kind: 'self',
            solution: r`A kör középpontja a $PQ$ szakasz felezőpontja, $K(1{,}5;\,2{,}125)$, sugara $\dfrac{6{,}25}{2}=3{,}125$.

A $K$ pont távolsága az $y=-1$ egyenestől $2{,}125+1=3{,}125$, ez megegyezik a sugárral, ezért a kör érinti a vezéregyenest.`,
            rubric: [
              { text: r`A középpont második koordinátája $2{,}125$, a sugár $3{,}125$.`, points: 1 },
              { text: r`A középpont távolsága a vezéregyenestől $3{,}125$, ami egyenlő a sugárral.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. rész ─────────────
    {
      badge: 'Integrál, szélsőérték',
      intro: r`Adott a valós számok halmazán értelmezett $f(x)=12-x^2$ és $g(x)=x$ függvény.`,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki a két függvény grafikonjának közös pontjait!',
          points: 3,
          subtopic: 'e-masodfoku-egyenlet',
          answer: {
            kind: 'self',
            solution: r`$12-x^2=x$, rendezve $x^2+x-12=0$, ennek gyökei $-4$ és $3$.

A közös pontok $(-4;-4)$ és $(3;3)$.`,
            rubric: [
              { text: r`$12-x^2=x$.`, points: 1 },
              { text: r`A gyökök $-4$ és $3$.`, points: 1 },
              { text: r`A közös pontok $(-4;-4)$ és $(3;3)$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Számítsa ki a két grafikon által közrezárt korlátos síkidom területét!',
          points: 6,
          subtopic: 'e-integralas',
          finals: [{ label: 'A terület:', value: 343 / 6, tol: 0.1 }],
          solutionFigure: (
            <Plot
              x={[-5, 5]}
              y={[-5, 13]}
              unit={22}
              curves={[{ f: cap }, { f: (x) => x, color: '#0284c7' }]}
              shade={{ f: cap, g: (x) => x, from: -4, to: 3 }}
              points={[
                { x: -4, y: -4 },
                { x: 3, y: 3 },
              ]}
              label="az f és a g függvény grafikonja a közrezárt síkidommal"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`A $\left]-4;3\right[$ intervallumon $f(x)>g(x)$ (például $f(0)=12>0=g(0)$), ezért a terület

$$
\int_{-4}^{3}\left(12-x^2-x\right)dx=\left[12x-\frac{x^3}{3}-\frac{x^2}{2}\right]_{-4}^{3}.
$$

A felső határnál $36-9-4{,}5=22{,}5$, az alsónál $-48+\dfrac{64}{3}-8=-\dfrac{104}{3}$.

A terület $22{,}5+\dfrac{104}{3}=\dfrac{343}{6}\approx57{,}17$ területegység.`,
            rubric: [
              { text: r`A terület a $12-x^2-x$ függvény integrálja.`, points: 1 },
              { text: r`Az integrálás határai $-4$ és $3$.`, points: 1 },
              { text: 'A primitív függvény helyes.', points: 2 },
              { text: 'A Newton–Leibniz-tétel helyes alkalmazása.', points: 1 },
              { text: r`$\frac{343}{6}\approx57{,}17$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az $f$ grafikonja és az $x$ tengely által határolt síkidomba olyan téglalapokat írunk, amelyeknek két csúcsa az $x$ tengelyen, másik két csúcsa az $f$ grafikonján van. Mekkora a legnagyobb területű ilyen téglalap területe?`,
          points: 7,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [{ label: 'A legnagyobb terület:', value: 32 }],
          answer: {
            kind: 'self',
            solution: r`Az $f$ páros függvény, ezért a téglalap szimmetrikus az $y$ tengelyre. Ha a jobb oldali csúcsok első koordinátája $x$, akkor $0<x<\sqrt{12}$, a téglalap oldalai $2x$ és $12-x^2$, a területe

$$
T(x)=2x(12-x^2)=24x-2x^3.
$$

$T'(x)=24-6x^2$, ennek zérushelye a vizsgált intervallumon $x=2$.

Ha $0<x<2$, akkor $T'(x)>0$, ha $2<x<\sqrt{12}$, akkor $T'(x)<0$, ezért $T$-nek $x=2$-nél abszolút maximuma van.

A legnagyobb terület $T(2)=48-16=32$ területegység.`,
            rubric: [
              { text: r`A téglalap oldalai $2x$ és $12-x^2$ (a szimmetria felhasználásával).`, points: 2 },
              { text: r`$T(x)=24x-2x^3$, ahol $0<x<\sqrt{12}$.`, points: 1 },
              { text: r`$T'(x)=24-6x^2$.`, points: 1 },
              { text: r`$T'(x)=0$, ha $x=2$.`, points: 1 },
              { text: 'Annak igazolása, hogy itt maximum van.', points: 1 },
              { text: r`A legnagyobb terület $32$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Bizonyítás, számelmélet',
      intro: 'Az alábbi három kérdés egymástól független.',
      items: [
        {
          id: 'a',
          prompt: r`Bizonyítsa be teljes indukcióval, hogy minden $n$ pozitív egész számra

$$
1\cdot2+2\cdot3+3\cdot4+\dots+n(n+1)=\frac{n(n+1)(n+2)}{3}.
$$`,
          points: 6,
          subtopic: 'e-bizonyitas',
          answer: {
            kind: 'self',
            solution: r`Ha $n=1$, akkor a bal oldal $1\cdot2=2$, a jobb oldal $\dfrac{1\cdot2\cdot3}{3}=2$, az állítás igaz.

Tegyük fel, hogy valamely $k$ pozitív egészre igaz az állítás. Ekkor az első $k+1$ tag összege

$$
\frac{k(k+1)(k+2)}{3}+(k+1)(k+2)=(k+1)(k+2)\left(\frac k3+1\right)=\frac{(k+1)(k+2)(k+3)}{3}.
$$

Ez éppen az állítás $n=k+1$ esetén, tehát az állítás öröklődik. A teljes indukció elve szerint minden pozitív egész $n$-re igaz.`,
            rubric: [
              { text: r`Az állítás igazolása $n=1$-re.`, points: 1 },
              { text: r`Az indukciós feltevés kimondása $k$-ra.`, points: 1 },
              { text: r`A $(k+1)$-edik tag helyes hozzáadása: $(k+1)(k+2)$.`, points: 1 },
              { text: 'Az indukciós feltevés felhasználása.', points: 1 },
              { text: r`Átalakítás az $\frac{(k+1)(k+2)(k+3)}{3}$ alakra.`, points: 1 },
              { text: 'A következtetés megfogalmazása.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Határozza meg az összes olyan $n$ pozitív egész számot, amelyre $n^2-10n+21$ értéke prímszám!`,
          points: 5,
          subtopic: 'e-nevezetes-azonossagok',
          finals: [
            { label: 'A kisebb ilyen szám:', value: 2 },
            { label: 'A nagyobb ilyen szám:', value: 8 },
          ],
          answer: {
            kind: 'self',
            solution: r`Szorzattá alakítva $n^2-10n+21=(n-3)(n-7)$.

Két egész szám szorzata csak akkor lehet prímszám, ha az egyik tényező $1$ vagy $-1$.

- $n-3=1$, azaz $n=4$: a szorzat $1\cdot(-3)=-3$, nem prím.
- $n-3=-1$, azaz $n=2$: a szorzat $(-1)\cdot(-5)=5$, prím.
- $n-7=1$, azaz $n=8$: a szorzat $5\cdot1=5$, prím.
- $n-7=-1$, azaz $n=6$: a szorzat $3\cdot(-1)=-3$, nem prím.

A keresett számok a $2$ és a $8$.`,
            rubric: [
              { text: r`$n^2-10n+21=(n-3)(n-7)$.`, points: 1 },
              { text: r`Az egyik tényező csak $1$ vagy $-1$ lehet.`, points: 1 },
              { text: r`$n=8$ megfelelő.`, points: 1 },
              { text: r`$n=2$ megfelelő.`, points: 1 },
              { text: r`Az $n=4$ és az $n=6$ kizárása.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Egy pozitív egész szám a $7$-es számrendszerben felírva $\overline{abc}_7$, a $9$-es számrendszerben felírva $\overline{cba}_9$ alakú (mindkettő háromjegyű). Melyik ez a szám a tízes számrendszerben?`,
          points: 5,
          subtopic: 'e-szamrendszerek',
          finals: [{ label: 'A szám:', value: 248 }],
          answer: {
            kind: 'self',
            solution: r`A feltétel szerint $49a+7b+c=81c+9b+a$, ahol $a$, $b$, $c$ értéke legfeljebb $6$, továbbá $a$ és $c$ nem $0$.

Rendezve $48a=80c+2b$, azaz $b=24a-40c=8(3a-5c)$.

Eszerint $b$ osztható $8$-cal, és mivel $0\le b\le6$, csak $b=0$ lehet. Ekkor $3a=5c$, és a számjegyekre vonatkozó feltételek mellett $a=5$, $c=3$.

A szám $503_7=5\cdot49+3=248$. Ellenőrzés: $305_9=3\cdot81+5=248$.`,
            rubric: [
              { text: r`$49a+7b+c=81c+9b+a$.`, points: 1 },
              { text: r`$b=24a-40c$ (vagy ezzel egyenértékű alak).`, points: 1 },
              { text: r`$b=0$, az oszthatóság és a számjegyekre vonatkozó feltétel alapján.`, points: 1 },
              { text: r`$a=5$, $c=3$.`, points: 1 },
              { text: r`A szám $248$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Kombinatorika, gráfok',
      intro: r`Egy városrész utcahálózata $5\times4$ egybevágó, négyzet alakú háztömbből áll. Az $A$ kereszteződésből a $B$-be a legrövidebb utak valamelyikén megyünk, vagyis mindig csak keletre (jobbra) vagy északra (felfelé) haladunk.`,
      figure: <StreetGrid />,
      items: [
        {
          id: 'a',
          prompt: r`Hány ilyen legrövidebb út vezet $A$-ból $B$-be?`,
          points: 3,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'Az utak száma:', value: 126 }],
          answer: {
            kind: 'self',
            solution: r`Minden legrövidebb út $5$ keleti és $4$ északi lépésből áll. Azt kell eldönteni, hogy a $9$ lépés közül melyik $4$ legyen északi: $\dbinom94=126$ út van.`,
            rubric: [
              { text: r`Minden út $5$ keleti és $4$ északi lépésből áll.`, points: 1 },
              { text: r`$\binom94$ (vagy $\frac{9!}{5!\cdot4!}$).`, points: 1 },
              { text: r`$126$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány ilyen út halad át a $P$ kereszteződésen?`,
          points: 3,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'Az utak száma:', value: 60 }],
          answer: {
            kind: 'self',
            solution: r`$A$-ból $P$-be $2$ keleti és $2$ északi lépéssel jutunk: $\dbinom42=6$ út.

$P$-ből $B$-be $3$ keleti és $2$ északi lépéssel jutunk: $\dbinom52=10$ út.

A $P$-n átmenő utak száma $6\cdot10=60$.`,
            rubric: [
              { text: r`$A$-ból $P$-be $6$ út.`, points: 1 },
              { text: r`$P$-ből $B$-be $10$ út.`, points: 1 },
              { text: r`Összeszorozva $60$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az összes legrövidebb út közül véletlenszerűen választunk egyet. Mekkora a valószínűsége, hogy ez elkerüli a $P$ kereszteződést?`,
          points: 2,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 11 / 21, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`$126-60=66$ út kerüli el a $P$ kereszteződést, ezért a valószínűség $\dfrac{66}{126}=\dfrac{11}{21}\approx0{,}524$.`,
            rubric: [
              { text: r`A kedvező utak száma $66$ (vagy a komplementer esemény használata).`, points: 1 },
              { text: r`$\approx0{,}524$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Egy tízpontú egyszerű gráfnak $37$ éle van. Bizonyítsa be, hogy a gráf összefüggő!`,
          points: 5,
          subtopic: 'e-graf-bizonyitasok',
          answer: {
            kind: 'self',
            solution: r`Tegyük fel indirekt módon, hogy a gráf nem összefüggő. Ekkor a pontjai két nem üres csoportba oszthatók úgy, hogy a két csoport között nem vezet él. Legyen az egyik csoportban $k$, a másikban $10-k$ pont ($1\le k\le9$).

A két csoport között $k(10-k)$ él hiányzik a teljes gráfhoz képest. Ennek értéke $k=1$, illetve $k=9$ esetén $9$, a többi esetben $16$, $21$, $24$ vagy $25$, vagyis legalább $9$ él hiányzik.

A tízpontú teljes gráfnak $\dfrac{10\cdot9}{2}=45$ éle van, ezért a gráfnak legfeljebb $45-9=36$ éle lehetne.

Ez ellentmond annak, hogy $37$ éle van, tehát a gráf összefüggő.`,
            rubric: [
              { text: 'Indirekt feltevés: a pontok két olyan csoportra oszthatók, amelyek között nincs él.', points: 1 },
              { text: r`A két csoport között $k(10-k)$ él hiányzik (vagy a két csoport éleinek számbavétele).`, points: 1 },
              { text: r`Legalább $9$ él hiányzik, minden lehetséges $k$-ra.`, points: 1 },
              { text: r`A gráfnak legfeljebb $45-9=36$ éle lehetne.`, points: 1 },
              { text: 'Ellentmondás, tehát a gráf összefüggő.', points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`Legfeljebb hány olyan pontja lehet egy tízpontú, $37$ élű egyszerű gráfnak, amely az összes többi ponttal össze van kötve?`,
          points: 3,
          subtopic: 'e-grafok',
          finals: [{ label: 'A pontok száma legfeljebb:', value: 5 }],
          answer: {
            kind: 'self',
            solution: r`A teljes gráfhoz képest $45-37=8$ él hiányzik. A hiányzó élek végpontjai nincsenek minden más ponttal összekötve, a többi pont igen.

$m$ pont között legfeljebb $\dbinom m2$ él hiányozhat. Mivel $\dbinom42=6<8$, a $8$ hiányzó élnek legalább $5$ különböző végpontja van, így legfeljebb $10-5=5$ pont lehet az összes többivel összekötve.

Ez el is érhető: $\dbinom52=10\ge8$, tehát a $8$ hiányzó él elfér $5$ pont között (és mind az öt pontból hiányzik él).`,
            rubric: [
              { text: r`$8$ él hiányzik a teljes gráfhoz képest.`, points: 1 },
              { text: r`A hiányzó éleknek legalább $5$ végpontjuk van, mert $\binom42<8$.`, points: 1 },
              { text: r`Legfeljebb $5$ ilyen pont van, és ez megvalósítható.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Térgeometria',
      intro: r`Egy szobor betontalapzata négyzet alapú szabályos csonkagúla. Az alaplap éle $12$ dm, a fedőlap éle $4$ dm, a csonkagúla magassága $3$ dm.`,
      figure: <FrustumFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Hány köbdeciméter a talapzat térfogata?',
          points: 3,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A térfogat:', value: 208, suffix: 'dm³' }],
          answer: {
            kind: 'self',
            solution: r`Az alaplap területe $144$, a fedőlapé $16\text{ dm}^2$. A csonkagúla térfogata

$$
V=\frac{3\cdot\left(144+\sqrt{144\cdot16}+16\right)}{3}=144+48+16=208\ (\text{dm}^3).
$$`,
            rubric: [
              { text: r`Az alaplap és a fedőlap területe $144$ és $16\text{ dm}^2$.`, points: 1 },
              { text: 'Helyes behelyettesítés a térfogatképletbe.', points: 1 },
              { text: r`$208\text{ dm}^3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hány négyzetdeciméter a csonkagúla felszíne?',
          points: 4,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A felszín:', value: 320, suffix: 'dm²' }],
          answer: {
            kind: 'self',
            solution: r`Az oldallapok szimmetrikus trapézok. A trapéz magassága annak a derékszögű háromszögnek az átfogója, amelynek befogói a testmagasság ($3$ dm) és a két alapél különbségének a fele ($\frac{12-4}{2}=4$ dm): $\sqrt{3^2+4^2}=5$ dm.

Egy oldallap területe $\dfrac{12+4}{2}\cdot5=40\text{ dm}^2$.

A felszín $144+16+4\cdot40=320\text{ dm}^2$.`,
            rubric: [
              { text: r`A megfelelő derékszögű háromszög befogói $3$ dm és $4$ dm.`, points: 1 },
              { text: r`Az oldallap magassága $5$ dm.`, points: 1 },
              { text: r`Egy oldallap területe $40\text{ dm}^2$.`, points: 1 },
              { text: r`A felszín $320\text{ dm}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Mekkora szöget zárnak be a csonkagúla oldalélei az alaplap síkjával?',
          points: 3,
          subtopic: 'e-terelemek',
          finals: [{ label: 'A szög:', value: 27.938, tol: 0.2, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`Az oldalél merőleges vetülete az alaplapon a két átló különbségének a fele: $\dfrac{12\sqrt2-4\sqrt2}{2}=4\sqrt2\approx5{,}66$ dm.

$\operatorname{tg}\varphi=\dfrac{3}{4\sqrt2}\approx0{,}530$, innen $\varphi\approx27{,}9^\circ$.`,
            rubric: [
              { text: r`Az oldalél vetülete $4\sqrt2$ dm.`, points: 1 },
              { text: r`$\operatorname{tg}\varphi=\frac{3}{4\sqrt2}$.`, points: 1 },
              { text: r`$\varphi\approx27{,}9^\circ$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Mekkora annak a gúlának a magassága, amelynek az alaplappal párhuzamos kettévágásával ez a csonkagúla keletkezett?',
          points: 3,
          subtopic: 'e-hasonlosag',
          finals: [{ label: 'A gúla magassága:', value: 4.5, suffix: 'dm' }],
          answer: {
            kind: 'self',
            solution: r`Legyen a teljes gúla magassága $M$ (dm). A levágott kis gúla magassága $M-3$, és hasonló az eredetihez, a hasonlóság aránya az alapélek aránya: $\dfrac{M-3}{M}=\dfrac{4}{12}=\dfrac13$.

Innen $3M-9=M$, azaz $M=4{,}5$ dm.`,
            rubric: [
              { text: 'A két gúla hasonlóságának felismerése.', points: 1 },
              { text: r`$\frac{M-3}{M}=\frac{4}{12}$.`, points: 1 },
              { text: r`$M=4{,}5$ dm.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: 'A talapzat anyagából ugyanekkora térfogatú, gömb alakú díszt is önthettek volna. Mekkora lett volna ennek a gömbnek a sugara?',
          points: 3,
          subtopic: 'e-gomb-osszetett-testek',
          finals: [{ label: 'A sugár:', value: 3.6756, tol: 0.03, suffix: 'dm' }],
          answer: {
            kind: 'self',
            solution: r`$\dfrac{4r^3\pi}{3}=208$, innen $r^3=\dfrac{3\cdot208}{4\pi}\approx49{,}66$, tehát $r\approx3{,}68$ dm.`,
            rubric: [
              { text: r`$\frac{4r^3\pi}{3}=208$.`, points: 1 },
              { text: r`$r^3\approx49{,}66$.`, points: 1 },
              { text: r`$r\approx3{,}68$ dm.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Paraméteres egyenlet',
      intro: r`Adott az $x^2-2px+p^2+p-6=0$ egyenlet, ahol $p$ valós paraméter.`,
      items: [
        {
          id: 'a',
          prompt: r`A $p$ paraméter mely értékei esetén van az egyenletnek két különböző valós gyöke?`,
          points: 4,
          subtopic: 'e-kozepertekek-parameter',
          answer: {
            kind: 'self',
            solution: r`Két különböző valós gyök pontosan akkor van, ha a diszkrimináns pozitív.

$D=4p^2-4(p^2+p-6)=24-4p$.

$24-4p>0$ pontosan akkor, ha $p<6$.`,
            rubric: [
              { text: r`A feltétel: $D>0$.`, points: 1 },
              { text: r`$D=4p^2-4(p^2+p-6)$.`, points: 1 },
              { text: r`$D=24-4p$.`, points: 1 },
              { text: r`$p<6$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Határozza meg a $p$ értékét úgy, hogy a két különböző valós gyök négyzetének összege $36$ legyen!`,
          points: 5,
          subtopic: 'e-masodfoku-egyenlet',
          finals: [
            { label: 'A kisebb érték:', value: -3 },
            { label: 'A nagyobb érték:', value: 4 },
          ],
          answer: {
            kind: 'self',
            solution: r`A Viète-formulák szerint $x_1+x_2=2p$ és $x_1x_2=p^2+p-6$, ezért

$$
x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4p^2-2(p^2+p-6)=2p^2-2p+12.
$$

A $2p^2-2p+12=36$ egyenletből $p^2-p-12=0$, innen $p=4$ vagy $p=-3$.

Mindkettő kisebb $6$-nál, tehát mindkettő megfelelő.`,
            rubric: [
              { text: r`$x_1+x_2=2p$ és $x_1x_2=p^2+p-6$.`, points: 1 },
              { text: r`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$.`, points: 1 },
              { text: r`$2p^2-2p+12=36$.`, points: 1 },
              { text: r`$p=4$ vagy $p=-3$.`, points: 1 },
              { text: r`Annak ellenőrzése, hogy mindkettőre $p<6$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A $p<6$ feltétel mellett mennyi a gyökök négyzetösszegének legkisebb értéke?`,
          points: 3,
          subtopic: 'e-fuggvenyjellemzes',
          finals: [{ label: 'A legkisebb érték:', value: 11.5 }],
          answer: {
            kind: 'self',
            solution: r`$2p^2-2p+12=2\left(p-\dfrac12\right)^2+11{,}5$.

Ez $p=\dfrac12$-nél a legkisebb, és $\dfrac12<6$, ezért a legkisebb érték $11{,}5$.`,
            rubric: [
              { text: 'Teljes négyzetté alakítás (vagy deriválás).', points: 1 },
              { text: r`A minimum helye $p=\frac12$, és ez megfelel a $p<6$ feltételnek.`, points: 1 },
              { text: r`A legkisebb érték $11{,}5$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Bizonyítsa be, hogy ha $a$ és $b$ pozitív valós számok, akkor $(a+b)\left(\dfrac1a+\dfrac1b\right)\ge4$! Mikor áll fenn egyenlőség?`,
          points: 4,
          subtopic: 'e-kozepertekek-parameter',
          answer: {
            kind: 'self',
            solution: r`A szorzást elvégezve

$$
(a+b)\left(\frac1a+\frac1b\right)=2+\frac ab+\frac ba.
$$

Azt kell belátni, hogy $\dfrac ab+\dfrac ba\ge2$. Mivel $ab>0$, ez ekvivalens az $a^2+b^2\ge2ab$, azaz az $(a-b)^2\ge0$ egyenlőtlenséggel, ami minden valós $a$, $b$ esetén igaz.

Az átalakítások megfordíthatók, ezért az eredeti állítás is igaz. Egyenlőség pontosan akkor áll fenn, ha $a=b$.

*(A számtani és a mértani közép közötti egyenlőtlenséggel is bizonyítható.)*`,
            rubric: [
              { text: r`$2+\frac ab+\frac ba$.`, points: 1 },
              { text: r`Visszavezetés az $(a-b)^2\ge0$ (vagy a számtani–mértani közép) egyenlőtlenségre.`, points: 1 },
              { text: 'Hivatkozás a pozitivitásra és az átalakítások megfordíthatóságára.', points: 1 },
              { text: r`Egyenlőség pontosan akkor, ha $a=b$.`, points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
