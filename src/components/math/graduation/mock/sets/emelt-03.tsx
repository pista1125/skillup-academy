import type { GradMockExam } from '../types';
import { ComplementGraph, OpenBoxFigure, Plot, QuadLotFigure } from '../figures';

const r = String.raw;
const quartic = (x: number) => x ** 4 - 8 * x * x;

/** 3. próbaérettségi, emelt szint. Saját feladatok; szerkezet: I. rész 4 feladat (51 pont), II. rész 5 × 16 pont. */
export const emelt3: GradMockExam = {
  level: 'emelt',
  index: 3,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Egyenlet, egyenletrendszer',
      intro: 'Oldja meg az alábbi feladatokat a valós számok, illetve a valós számpárok halmazán!',
      items: [
        {
          id: 'a',
          prompt: r`$5^{x+1}+5^{1-x}=26$`,
          points: 6,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [
            { label: 'A kisebb gyök:', value: -1 },
            { label: 'A nagyobb gyök:', value: 1 },
          ],
          answer: {
            kind: 'self',
            solution: r`Az $y=5^x$ jelöléssel ($y>0$) az egyenlet $5y+\dfrac5y=26$. Mindkét oldalt $y$-nal szorozva $5y^2-26y+5=0$.

A gyökök $y=\dfrac{26\pm\sqrt{676-100}}{10}=\dfrac{26\pm24}{10}$, azaz $y_1=5$ és $y_2=\dfrac15$. Mindkettő pozitív.

Az exponenciális függvény szigorúan monoton, ezért $5^x=5$-ből $x=1$, $5^x=\dfrac15$-ből $x=-1$.

Ellenőrzés: mindkét esetben a bal oldal $25+1=26$.`,
            rubric: [
              { text: r`$5^{x+1}=5\cdot5^x$ és $5^{1-x}=\frac{5}{5^x}$.`, points: 1 },
              { text: r`Az $5y^2-26y+5=0$ egyenlet felírása.`, points: 1 },
              { text: r`$y_1=5$ és $y_2=\frac15$.`, points: 1 },
              { text: r`$x=1$.`, points: 1 },
              { text: r`$x=-1$.`, points: 1 },
              { text: 'Ellenőrzés vagy az ekvivalens átalakításokra hivatkozás.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$x^2+y^2=25,\quad xy=12$`,
          points: 7,
          subtopic: 'e-egyenletrendszerek',
          answer: {
            kind: 'self',
            solution: r`Az első egyenlethez a második kétszeresét adva $(x+y)^2=25+24=49$, tehát $x+y=7$ vagy $x+y=-7$.

- Ha $x+y=7$ és $xy=12$, akkor $x$ és $y$ a $t^2-7t+12=0$ egyenlet gyökei: $3$ és $4$.
- Ha $x+y=-7$ és $xy=12$, akkor $x$ és $y$ a $t^2+7t+12=0$ egyenlet gyökei: $-3$ és $-4$.

A megoldások: $(3;4)$, $(4;3)$, $(-3;-4)$, $(-4;-3)$. Mind a négy számpár kielégíti mindkét egyenletet.

(Behelyettesítéssel az $x^4-25x^2+144=0$ egyenlethez jutunk, innen $x^2=9$ vagy $x^2=16$.)`,
            rubric: [
              { text: r`Egyismeretlenes egyenlethez vezető helyes lépés, pl. $(x+y)^2=49$ vagy $x^4-25x^2+144=0$.`, points: 2 },
              { text: r`Mindkét eset: $x+y=\pm7$ (vagy $x^2=9$ és $x^2=16$).`, points: 1 },
              { text: r`A $(3;4)$ és a $(4;3)$ megoldás.`, points: 1 },
              { text: r`A $(-3;-4)$ és a $(-4;-3)$ megoldás.`, points: 1 },
              { text: 'Nincs hiányzó vagy hamis megoldás.', points: 1 },
              { text: 'Ellenőrzés vagy ekvivalenciára hivatkozás.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Statisztika',
      intro: 'Az alábbi három kérdés egymástól független.',
      items: [
        {
          id: 'a',
          prompt: r`Öt pozitív egész szám mediánja $7$, egyetlen módusza $9$, átlaga $6$, terjedelme $8$. Melyik ez az öt szám? Válaszát indokolja!`,
          points: 5,
          subtopic: 'e-kozepertekek-szoras',
          answer: {
            kind: 'self',
            solution: r`Nagyság szerint rendezve a középső szám $7$. A módusz $9$, ez legalább kétszer szerepel, ezért a két legnagyobb szám $9$ és $9$.

A terjedelem $8$, így a legkisebb szám $9-8=1$.

Az öt szám összege $5\cdot6=30$, ezért a hiányzó szám $30-(1+7+9+9)=4$.

Az öt szám: $1$, $4$, $7$, $9$, $9$. Ezek minden feltételnek megfelelnek.`,
            rubric: [
              { text: r`A rendezett sor középső tagja $7$.`, points: 1 },
              { text: r`A két legnagyobb szám $9$ (indoklással).`, points: 1 },
              { text: r`A legkisebb szám $1$.`, points: 1 },
              { text: r`Az összeg $30$, ezért a hiányzó szám $4$.`, points: 1 },
              { text: r`Az öt szám $1,4,7,9,9$, a feltételek ellenőrzése.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Húsz adat átlaga $12$, szórása $3$. Az adatokhoz hozzáveszünk még két adatot, mindkettő $12$. Mennyi a $22$ adat szórása?`,
          points: 4,
          subtopic: 'e-kozepertekek-szoras',
          finals: [{ label: 'A szórás:', value: 2.8604, tol: 0.011 }],
          answer: {
            kind: 'self',
            solution: r`A két új adat megegyezik az átlaggal, ezért az átlag $12$ marad.

A húsz adat átlagtól való eltéréseinek négyzetösszege $20\cdot3^2=180$. A két új adat eltérése $0$, így a négyzetösszeg nem változik.

Az új szórás $\sqrt{\dfrac{180}{22}}\approx2{,}86$.`,
            rubric: [
              { text: r`Az átlag továbbra is $12$.`, points: 1 },
              { text: r`Az eltérések négyzetösszege $20\cdot9=180$.`, points: 1 },
              { text: 'A négyzetösszeg nem változik.', points: 1 },
              { text: r`Az új szórás $\approx2{,}86$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Húsz adat átlaga $12$, szórása $3$. Minden adatot megszorzunk $1{,}5$-del, majd mindegyikhez hozzáadunk $4$-et. Mennyi az így kapott adatok átlaga és szórása?`,
          points: 3,
          subtopic: 'e-kozepertekek-szoras',
          finals: [
            { label: 'Az új átlag:', value: 22 },
            { label: 'Az új szórás:', value: 4.5 },
          ],
          answer: {
            kind: 'self',
            solution: r`Az átlag ugyanúgy változik, mint az adatok: $12\cdot1{,}5+4=22$.

A szorzás az átlagtól való eltéréseket is $1{,}5$-szeresére változtatja, a hozzáadás viszont nem változtat rajtuk. Az új szórás $3\cdot1{,}5=4{,}5$.`,
            rubric: [
              { text: r`Az új átlag $22$.`, points: 1 },
              { text: r`A $4$ hozzáadása a szórást nem változtatja meg.`, points: 1 },
              { text: r`Az új szórás $4{,}5$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Négyszög',
      intro: r`Egy konvex négyszög alakú telek csúcsai $A$, $B$, $C$ és $D$. Tudjuk, hogy $AB=50$ m, $AD=80$ m, $BAD\sphericalangle=60^\circ$, $CBD\sphericalangle=45^\circ$ és $BDC\sphericalangle=75^\circ$.`,
      figure: <QuadLotFigure />,
      items: [
        {
          id: 'a',
          prompt: r`Igazolja, hogy a $BD$ átló $70$ m hosszú!`,
          points: 3,
          subtopic: 'e-szinusz-koszinusztetel',
          answer: {
            kind: 'self',
            solution: r`Az $ABD$ háromszögben a koszinusztétel szerint

$$
BD^2=50^2+80^2-2\cdot50\cdot80\cdot\cos60^\circ=2500+6400-4000=4900,
$$

tehát $BD=70$ m.`,
            rubric: [
              { text: 'A koszinusztétel helyes felírása.', points: 2 },
              { text: r`$BD^2=4900$, tehát $BD=70$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Számítsa ki a $BC$ és a $CD$ oldal hosszát!`,
          points: 4,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [
            { label: 'BC =', value: 78.075, tol: 0.11, suffix: 'm' },
            { label: 'CD =', value: 57.155, tol: 0.11, suffix: 'm' },
          ],
          answer: {
            kind: 'self',
            solution: r`$BCD\sphericalangle=180^\circ-45^\circ-75^\circ=60^\circ$. A $BCD$ háromszögben a szinusztétel szerint

$$
BC=70\cdot\frac{\sin75^\circ}{\sin60^\circ}\approx78{,}1\text{ m},\qquad CD=70\cdot\frac{\sin45^\circ}{\sin60^\circ}\approx57{,}2\text{ m}.
$$`,
            rubric: [
              { text: r`$BCD\sphericalangle=60^\circ$.`, points: 1 },
              { text: 'A szinusztétel helyes felírása.', points: 1 },
              { text: r`$BC\approx78{,}1$ m.`, points: 1 },
              { text: r`$CD\approx57{,}2$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Hány négyzetméter a telek területe?',
          points: 3,
          subtopic: 'e-kerulet-terulet',
          finals: [{ label: 'A terület:', value: 3664.3, tol: 6, suffix: 'm²' }],
          answer: {
            kind: 'self',
            solution: r`$T_{ABD}=\dfrac{50\cdot80\cdot\sin60^\circ}{2}\approx1732\text{ m}^2$.

$T_{BCD}=\dfrac{BD\cdot BC\cdot\sin45^\circ}{2}\approx1932\text{ m}^2$.

A telek területe $\approx3664\text{ m}^2$.`,
            rubric: [
              { text: r`$T_{ABD}\approx1732\text{ m}^2$.`, points: 1 },
              { text: r`$T_{BCD}\approx1932\text{ m}^2$.`, points: 1 },
              { text: r`A telek területe $\approx3664\text{ m}^2$ (a kerekítésekből adódó kis eltérés elfogadható).`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Milyen hosszú az $AC$ átló?`,
          points: 3,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [{ label: 'AC =', value: 115.2, tol: 0.25, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`Az $ABD$ háromszögben $\cos ABD\sphericalangle=\dfrac{50^2+70^2-80^2}{2\cdot50\cdot70}=\dfrac17$, ezért $ABD\sphericalangle\approx81{,}8^\circ$, és $ABC\sphericalangle\approx81{,}8^\circ+45^\circ=126{,}8^\circ$.

Az $ABC$ háromszögben

$$
AC^2\approx50^2+78{,}1^2-2\cdot50\cdot78{,}1\cdot\cos126{,}8^\circ\approx13\,280,
$$

tehát $AC\approx115{,}2$ m.`,
            rubric: [
              { text: r`$ABD\sphericalangle\approx81{,}8^\circ$.`, points: 1 },
              { text: r`$ABC\sphericalangle\approx126{,}8^\circ$ és a koszinusztétel felírása.`, points: 1 },
              { text: r`$AC\approx115{,}2$ m.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sorozatok',
      intro: 'Az alábbi három kérdés egymástól független.',
      items: [
        {
          id: 'a',
          prompt: r`Egy számtani sorozat első tíz tagjának összege $160$, a következő tíz tag összege $360$. Határozza meg a sorozat első tagját és differenciáját!`,
          points: 5,
          subtopic: 'e-szamtani-sorozat',
          finals: [
            { label: 'Az első tag:', value: 7 },
            { label: 'A differencia:', value: 2 },
          ],
          answer: {
            kind: 'self',
            solution: r`A második tíz tag mindegyike $10d$-vel nagyobb az első tíz tag közül a neki megfelelőnél, ezért $360-160=10\cdot10d$, innen $d=2$.

Az első tíz tag összege $\dfrac{2a_1+9d}{2}\cdot10=10a_1+45d=160$, tehát $10a_1+90=160$, $a_1=7$.

Ellenőrzés: $S_{10}=160$ és $S_{20}=20\cdot7+190\cdot2=520=160+360$.`,
            rubric: [
              { text: r`$10a_1+45d=160$.`, points: 1 },
              { text: r`Második összefüggés, pl. $100d=200$ vagy $20a_1+190d=520$.`, points: 2 },
              { text: r`$d=2$.`, points: 1 },
              { text: r`$a_1=7$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy mértani sorozat első és harmadik tagjának összege $20$, második és negyedik tagjának összege $60$. Legkevesebb hány tagot kell összeadni a sorozat elejétől, hogy az összeg nagyobb legyen egymilliónál?`,
          points: 5,
          subtopic: 'e-mertani-sorozat',
          finals: [{ label: 'A tagok száma:', value: 13 }],
          answer: {
            kind: 'self',
            solution: r`$a_1+a_1q^2=20$ és $q(a_1+a_1q^2)=60$, ezért $q=3$, és $10a_1=20$-ból $a_1=2$.

Az első $n$ tag összege $S_n=2\cdot\dfrac{3^n-1}{3-1}=3^n-1$.

A $3^n-1>10^6$ egyenlőtlenségből $n>\dfrac{\lg1\,000\,001}{\lg3}\approx12{,}58$ (a logaritmusfüggvény szigorúan növekvő).

Legkevesebb $13$ tagot kell összeadni.`,
            rubric: [
              { text: r`$q=3$.`, points: 1 },
              { text: r`$a_1=2$.`, points: 1 },
              { text: r`$S_n=3^n-1$.`, points: 1 },
              { text: r`A $3^n-1>10^6$ egyenlőtlenség helyes megoldása ($n>12{,}58$).`, points: 1 },
              { text: r`Válasz: $13$ tagot.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A $(b_n)$ pozitív tagú mértani sorozat. Igazolja, hogy a $c_n=\lg b_n$ sorozat számtani sorozat!`,
          points: 3,
          subtopic: 'e-vegyes-sorozatok',
          answer: {
            kind: 'self',
            solution: r`A $(b_n)$ sorozat tagjai pozitívak, ezért $\lg b_n$ mindig értelmezhető, és a hányados is pozitív: $q>0$.

Két szomszédos tag különbsége

$$
c_{n+1}-c_n=\lg b_{n+1}-\lg b_n=\lg\frac{b_{n+1}}{b_n}=\lg q.
$$

Ez nem függ $n$-től, tehát $(c_n)$ számtani sorozat, differenciája $\lg q$.`,
            rubric: [
              { text: r`A $c_{n+1}-c_n$ különbség felírása.`, points: 1 },
              { text: r`A logaritmus azonosságával $\lg q$.`, points: 1 },
              { text: r`A különbség állandó, ezért a sorozat számtani.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. rész ─────────────
    {
      badge: 'Függvényvizsgálat, integrál',
      intro: r`Adott a valós számok halmazán értelmezett $f(x)=x^4-8x^2$ függvény.`,
      items: [
        {
          id: 'a',
          prompt: r`Vizsgálja meg az $f$ függvényt monotonitás és szélsőérték szempontjából!`,
          points: 6,
          subtopic: 'e-fuggvenyvizsgalat',
          answer: {
            kind: 'self',
            solution: r`$f'(x)=4x^3-16x=4x(x-2)(x+2)$, zérushelyei $-2$, $0$ és $2$.

| $x$ | $x<-2$ | $-2$ | $-2<x<0$ | $0$ | $0<x<2$ | $2$ | $x>2$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | csökken | min. | nő | max. | csökken | min. | nő |

Az $f$ szigorúan csökkenő a $]-\infty;-2]$ és a $[0;2]$, szigorúan növekvő a $[-2;0]$ és a $[2;\infty[$ intervallumon.

Az $x=-2$ és az $x=2$ helyen minimuma van, értéke $f(\pm2)=16-32=-16$. Az $x=0$ helyen helyi maximuma van, értéke $f(0)=0$.`,
            rubric: [
              { text: r`$f'(x)=4x^3-16x$.`, points: 1 },
              { text: r`A derivált zérushelyei $-2$, $0$, $2$.`, points: 1 },
              { text: 'A derivált előjelének helyes vizsgálata.', points: 1 },
              { text: 'A monotonitási intervallumok helyes megadása.', points: 1 },
              { text: r`Minimumhelyek $\pm2$, értékük $-16$.`, points: 1 },
              { text: r`Helyi maximumhely $0$, értéke $0$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Melyik intervallumon konkáv az $f$ függvény? Adja meg az inflexiós pontok első koordinátáját!`,
          points: 4,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [
            { label: 'A kisebb inflexiós hely:', value: -1.1547, tol: 0.006 },
            { label: 'A nagyobb inflexiós hely:', value: 1.1547, tol: 0.006 },
          ],
          answer: {
            kind: 'self',
            solution: r`$f''(x)=12x^2-16$, zérushelyei $x=\pm\sqrt{\dfrac43}=\pm\dfrac{2}{\sqrt3}\approx\pm1{,}155$.

$f''(x)<0$, ha $-\dfrac{2}{\sqrt3}<x<\dfrac{2}{\sqrt3}$, ezért $f$ a $\left[-\dfrac{2}{\sqrt3};\dfrac{2}{\sqrt3}\right]$ intervallumon konkáv.

A második derivált mindkét zérushelyén előjelet vált, ezért itt inflexiós pont van.`,
            rubric: [
              { text: r`$f''(x)=12x^2-16$.`, points: 1 },
              { text: r`A zérushelyek $\pm\frac{2}{\sqrt3}$.`, points: 1 },
              { text: 'A konkáv szakasz helyes megadása.', points: 1 },
              { text: 'Az inflexiós helyek indoklása az előjelváltással.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Számítsa ki az $f$ grafikonja és az $x$ tengely által közrezárt korlátos síkidom területét!`,
          points: 6,
          subtopic: 'e-integralas',
          finals: [{ label: 'A terület:', value: 48.272, tol: 0.08 }],
          solutionFigure: (
            <Plot
              x={[-4, 4]}
              y={[-17, 5]}
              unit={40}
              unitY={13}
              curves={[{ f: quartic }]}
              shade={{ f: quartic, from: -Math.sqrt(8), to: Math.sqrt(8) }}
              points={[{ x: -2, y: -16 }, { x: 2, y: -16 }, { x: 0, y: 0 }]}
              label="az f függvény grafikonja a közrezárt síkidommal (a két tengely beosztása különböző)"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`$x^4-8x^2=x^2(x^2-8)=0$, ha $x=0$ vagy $x=\pm\sqrt8=\pm2\sqrt2$. A két szélső zérushely között $f(x)\le0$, és a függvény páros, ezért a terület

$$
T=-2\int_0^{2\sqrt2}\left(x^4-8x^2\right)dx=-2\left[\frac{x^5}{5}-\frac{8x^3}{3}\right]_0^{2\sqrt2}.
$$

Mivel $(2\sqrt2)^5=128\sqrt2$ és $(2\sqrt2)^3=16\sqrt2$,

$$
T=-2\left(\frac{128\sqrt2}{5}-\frac{128\sqrt2}{3}\right)=\frac{512\sqrt2}{15}\approx48{,}27.
$$`,
            rubric: [
              { text: r`A zérushelyek $0$ és $\pm2\sqrt2$.`, points: 1 },
              { text: r`$f(x)\le0$ a két szélső zérushely között, ezért az integrál ellentettje kell.`, points: 1 },
              { text: 'Az integrál helyes felírása.', points: 1 },
              { text: 'A primitív függvény helyes.', points: 1 },
              { text: 'A Newton–Leibniz-tétel helyes alkalmazása.', points: 1 },
              { text: r`$T=\frac{512\sqrt2}{15}\approx48{,}27$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Összeszámlálás, halmazok',
      intro: r`Az a) és a b) kérdésben ötjegyű pozitív egész számokat készítünk a $0,1,2,3,4,5$ számjegyekből úgy, hogy egy számban minden számjegy legfeljebb egyszer szerepelhet.`,
      items: [
        {
          id: 'a',
          prompt: r`Hány $5$-tel osztható szám készíthető?`,
          points: 4,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'A számok száma:', value: 216 }],
          answer: {
            kind: 'self',
            solution: r`Az utolsó számjegy $0$ vagy $5$.

- Ha az utolsó számjegy $0$, az első négy helyre $5\cdot4\cdot3\cdot2=120$-féleképpen választhatunk.
- Ha az utolsó számjegy $5$, az első helyen nem állhat $0$, így $4\cdot4\cdot3\cdot2=96$ lehetőség van.

Összesen $120+96=216$ ilyen szám készíthető.`,
            rubric: [
              { text: r`Az utolsó számjegy $0$ vagy $5$, esetszétválasztás.`, points: 1 },
              { text: r`$0$-ra végződik $120$ szám.`, points: 1 },
              { text: r`$5$-re végződik $96$ szám.`, points: 1 },
              { text: r`Összesen $216$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány $3$-mal osztható szám készíthető?`,
          points: 4,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'A számok száma:', value: 216 }],
          answer: {
            kind: 'self',
            solution: r`A hat számjegy összege $15$, ebből egyet hagyunk el. A megmaradók összege akkor osztható $3$-mal, ha az elhagyott számjegy $0$ vagy $3$.

- Ha a $0$ marad ki, az $1,2,3,4,5$ számjegyekből $5!=120$ szám készíthető.
- Ha a $3$ marad ki, a $0,1,2,4,5$ számjegyekből $4\cdot4!=96$ szám készíthető, mert az első helyen nem állhat $0$.

Összesen $120+96=216$ ilyen szám készíthető.`,
            rubric: [
              { text: r`Az elhagyott számjegy $0$ vagy $3$ (oszthatósági szabály).`, points: 2 },
              { text: r`A két esetben $120$, illetve $96$ szám.`, points: 1 },
              { text: r`Összesen $216$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Hány olyan $1000$-nél nem nagyobb pozitív egész szám van, amely sem $2$-vel, sem $3$-mal, sem $5$-tel nem osztható?`,
          points: 4,
          subtopic: 'e-halmazmuveletek',
          finals: [{ label: 'A számok száma:', value: 266 }],
          answer: {
            kind: 'self',
            solution: r`$1000$-ig $500$ szám osztható $2$-vel, $333$ szám $3$-mal, $200$ szám $5$-tel; $166$ szám $6$-tal, $100$ szám $10$-zel, $66$ szám $15$-tel; $33$ szám $30$-cal.

A logikai szita szerint a három szám közül legalább az egyikkel osztható

$$
500+333+200-166-100-66+33=734
$$

szám. A keresett számok száma $1000-734=266$.`,
            rubric: [
              { text: r`Az egy számmal oszthatók: $500$, $333$, $200$.`, points: 1 },
              { text: r`A két, illetve három számmal oszthatók: $166$, $100$, $66$ és $33$.`, points: 1 },
              { text: 'A logikai szita helyes alkalmazása.', points: 1 },
              { text: r`$266$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Egy $8$ elemű halmaznak hány olyan részhalmaza van, amely legalább $3$ elemű?`,
          points: 4,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'A részhalmazok száma:', value: 219 }],
          answer: {
            kind: 'self',
            solution: r`A halmaznak összesen $2^8=256$ részhalmaza van. Ezek közül $0$ elemű $1$, $1$ elemű $8$, $2$ elemű $\dbinom82=28$.

Legalább $3$ elemű $256-1-8-28=219$ részhalmaz.`,
            rubric: [
              { text: r`Az összes részhalmaz száma $256$.`, points: 1 },
              { text: r`A $0$ és $1$ eleműek száma $1$ és $8$.`, points: 1 },
              { text: r`A $2$ eleműek száma $28$.`, points: 1 },
              { text: r`$219$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Térgeometria, szélsőérték',
      intro: r`Egy üzem kétféle tartályt gyárt. Az egyik felül nyitott, négyzet alapú egyenes hasáb, amelynek térfogata $32\text{ dm}^3$. A másik zárt, egyenes körhenger, amelynek térfogata $1000\text{ cm}^3$. (A falak vastagságától eltekintünk.)`,
      figure: <OpenBoxFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Mekkorának válasszák a nyitott hasáb alapélét és magasságát, hogy a legkevesebb anyag kelljen hozzá, vagyis a felülete (az alaplap és a négy oldallap területének összege) a lehető legkisebb legyen?',
          points: 7,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [
            { label: 'Az alapél:', value: 4, suffix: 'dm' },
            { label: 'A magasság:', value: 2, suffix: 'dm' },
          ],
          answer: {
            kind: 'self',
            solution: r`Legyen az alapél $x$, a magasság $m$ (dm-ben). Ekkor $x^2m=32$, tehát $m=\dfrac{32}{x^2}$.

A felület $A(x)=x^2+4xm=x^2+\dfrac{128}{x}$, ahol $x>0$.

$A'(x)=2x-\dfrac{128}{x^2}=0$, ha $x^3=64$, azaz $x=4$.

Ha $0<x<4$, akkor $A'(x)<0$; ha $x>4$, akkor $A'(x)>0$. Ezért $x=4$ abszolút minimumhely.

Az alapél $4$ dm, a magasság $m=\dfrac{32}{16}=2$ dm (a felület ekkor $48\text{ dm}^2$).`,
            rubric: [
              { text: r`$m=\frac{32}{x^2}$.`, points: 1 },
              { text: r`$A(x)=x^2+\frac{128}{x}$.`, points: 2 },
              { text: r`$A'(x)=2x-\frac{128}{x^2}$.`, points: 1 },
              { text: r`$x=4$.`, points: 1 },
              { text: 'A minimum igazolása (előjelváltással vagy a második deriválttal).', points: 1 },
              { text: r`A magasság $2$ dm.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Mekkorának válasszák a zárt henger sugarát, hogy a felszíne a lehető legkisebb legyen? Mekkora ez a legkisebb felszín?',
          points: 6,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [
            { label: 'A sugár:', value: 5.4193, tol: 0.03, suffix: 'cm' },
            { label: 'A legkisebb felszín:', value: 553.58, tol: 0.6, suffix: 'cm²' },
          ],
          answer: {
            kind: 'self',
            solution: r`$r^2\pi m=1000$, ezért $m=\dfrac{1000}{r^2\pi}$. A felszín

$$
F(r)=2r^2\pi+2r\pi m=2r^2\pi+\frac{2000}{r}\qquad(r>0).
$$

$F'(r)=4r\pi-\dfrac{2000}{r^2}=0$, ha $r^3=\dfrac{500}{\pi}$, azaz $r\approx5{,}42$.

A derivált ettől balra negatív, jobbra pozitív, ezért itt abszolút minimum van.

A sugár körülbelül $5{,}42$ cm, a legkisebb felszín $F\approx553{,}6\text{ cm}^2$.`,
            rubric: [
              { text: r`$m=\frac{1000}{r^2\pi}$.`, points: 1 },
              { text: r`$F(r)=2r^2\pi+\frac{2000}{r}$.`, points: 1 },
              { text: r`$F'(r)=4r\pi-\frac{2000}{r^2}$.`, points: 1 },
              { text: r`$r=\sqrt[3]{\frac{500}{\pi}}\approx5{,}42$ cm.`, points: 1 },
              { text: 'A minimum igazolása.', points: 1 },
              { text: r`A felszín $\approx553{,}6\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Igazolja, hogy a legkisebb felszínű henger tengelymetszete négyzet!',
          points: 3,
          subtopic: 'e-hasab-henger',
          answer: {
            kind: 'self',
            solution: r`A tengelymetszet olyan téglalap, amelynek oldalai $2r$ és $m$. Azt kell igazolni, hogy $m=2r$.

A minimumhelyen $r^3\pi=500$, ezért

$$
m=\frac{1000}{r^2\pi}=\frac{2\cdot500}{r^2\pi}=\frac{2r^3\pi}{r^2\pi}=2r.
$$

A tengelymetszet tehát négyzet.`,
            rubric: [
              { text: r`A tengelymetszet oldalai $2r$ és $m$.`, points: 1 },
              { text: r`Az $r^3\pi=500$ összefüggés felhasználása.`, points: 1 },
              { text: r`$m=2r$ (pusztán kerekített értékek összevetése nem elegendő).`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Valószínűség',
      intro: r`Egy betegség a lakosság $2\%$-át érinti. A szűrőteszt a betegek $95\%$-ánál ad pozitív eredményt, az egészségeseknél viszont $10\%$ valószínűséggel tévesen szintén pozitív.`,
      items: [
        {
          id: 'a',
          prompt: 'Mekkora a valószínűsége, hogy egy véletlenszerűen kiválasztott ember tesztje pozitív?',
          points: 3,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.117, tol: 0.0011 }],
          answer: {
            kind: 'self',
            solution: r`A teszt beteg vagy egészséges embernél lehet pozitív:

$$
0{,}02\cdot0{,}95+0{,}98\cdot0{,}10=0{,}019+0{,}098=0{,}117.
$$`,
            rubric: [
              { text: r`Beteg és pozitív: $0{,}019$.`, points: 1 },
              { text: r`Egészséges és pozitív: $0{,}098$.`, points: 1 },
              { text: r`Összesen $0{,}117$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Egy ember tesztje pozitív lett. Mekkora a valószínűsége, hogy valóban beteg?',
          points: 3,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.019 / 0.117, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`Feltételes valószínűséget számolunk:

$$
P(\text{beteg}\mid\text{pozitív})=\frac{0{,}019}{0{,}117}\approx0{,}162.
$$

Pozitív teszt esetén tehát csak körülbelül $16\%$ a betegség valószínűsége, mert az egészségesek jóval többen vannak.`,
            rubric: [
              { text: 'A feltételes valószínűség felismerése.', points: 1 },
              { text: r`A hányados helyes felírása: $\frac{0{,}019}{0{,}117}$.`, points: 1 },
              { text: r`$\approx0{,}162$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Tíz egészséges embert egymástól függetlenül tesztelnek. Mekkora a valószínűsége, hogy legalább kettőjük tesztje tévesen pozitív?`,
          points: 4,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A valószínűség:', value: 0.2639, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`A téves pozitív eredmények száma binomiális eloszlású, $n=10$, $p=0{,}1$. A komplementer esemény: legfeljebb egy téves pozitív eredmény van.

$$
1-0{,}9^{10}-\binom{10}{1}\cdot0{,}1\cdot0{,}9^9\approx1-0{,}3487-0{,}3874=0{,}2639.
$$`,
            rubric: [
              { text: 'A binomiális eloszlás felismerése.', points: 1 },
              { text: 'A komplementer esemény felírása.', points: 1 },
              { text: r`A két tag értéke $\approx0{,}3487$ és $\approx0{,}3874$.`, points: 1 },
              { text: r`$\approx0{,}264$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Mennyi a téves pozitív eredmények számának várható értéke, ha $50$ egészséges embert tesztelnek?`,
          points: 2,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A várható érték:', value: 5 }],
          answer: {
            kind: 'self',
            solution: r`A binomiális eloszlás várható értéke $n\cdot p=50\cdot0{,}1=5$.`,
            rubric: [
              { text: r`Az $n\cdot p$ összefüggés alkalmazása.`, points: 1 },
              { text: r`$5$.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: 'Egy ember két tesztje is pozitív lett. (Egy adott embernél, akár beteg, akár egészséges, a két teszt eredménye független egymástól.) Mekkora a valószínűsége, hogy valóban beteg?',
          points: 4,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.01805 / 0.02785, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`Beteg, és mindkét teszt pozitív: $0{,}02\cdot0{,}95^2=0{,}01805$.

Egészséges, és mindkét teszt pozitív: $0{,}98\cdot0{,}1^2=0{,}0098$.

A keresett feltételes valószínűség

$$
\frac{0{,}01805}{0{,}01805+0{,}0098}=\frac{0{,}01805}{0{,}02785}\approx0{,}648.
$$`,
            rubric: [
              { text: r`Beteg, két pozitív teszttel: $0{,}01805$.`, points: 1 },
              { text: r`Egészséges, két pozitív teszttel: $0{,}0098$.`, points: 1 },
              { text: 'A feltételes valószínűség helyes felírása.', points: 1 },
              { text: r`$\approx0{,}648$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Gráfok, logika',
      intro: 'Az alábbi kérdésekben egyszerű gráfokról van szó.',
      items: [
        {
          id: 'a',
          prompt: 'Döntse el, hogy igaz-e a következő állítás! Válaszát indokolja! *„Ha egy gráf minden pontjának fokszáma 2, akkor a gráf egyetlen kör.”*',
          points: 2,
          subtopic: 'e-logika',
          answer: {
            kind: 'self',
            solution: r`Az állítás hamis. Ellenpélda az a hatpontú gráf, amely két különálló háromszögből áll: minden pontjának fokszáma $2$, de a gráf nem összefüggő, így nem lehet egyetlen kör.`,
            rubric: [
              { text: 'Az állítás hamis.', points: 1 },
              { text: 'Helyes ellenpélda.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Van-e olyan hétpontú gráf, amelyben a pontok fokszáma $6,6,5,4,3,2,2$? Válaszát indokolja!`,
          points: 5,
          subtopic: 'e-grafok',
          answer: {
            kind: 'self',
            solution: r`Nincs ilyen gráf. (A fokszámok összege $28$, vagyis páros, ez tehát önmagában nem zárja ki.)

Tegyük fel, hogy van ilyen gráf. A két hatodfokú pont az összes többi ponttal össze van kötve. Hagyjuk el ezt a két pontot és a belőlük induló éleket! A megmaradó öt pont mindegyikének fokszáma $2$-vel csökken, így az új fokszámok $3,2,1,0,0$.

A harmadfokú pont három szomszédjának mindegyike legalább elsőfokú, de rajta kívül csak két olyan pont van, amelynek a fokszáma nem $0$. Ez ellentmondás.`,
            rubric: [
              { text: 'A hatodfokú pontok minden más ponttal össze vannak kötve.', points: 1 },
              { text: 'A két hatodfokú pont szerepének helyes figyelembevétele a többi pontnál.', points: 1 },
              { text: r`A megmaradó fokszámok: $3,2,1,0,0$ (vagy ezzel egyenértékű észrevétel).`, points: 1 },
              { text: 'Az ellentmondás megtalálása és indoklása.', points: 1 },
              { text: 'Válasz: nincs ilyen gráf.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Bizonyítsa be, hogy minden legalább kétpontú gráfban van két azonos fokszámú pont!`,
          points: 5,
          subtopic: 'e-graf-bizonyitasok',
          answer: {
            kind: 'self',
            solution: r`Legyen a gráf pontjainak száma $n\ge2$. Egy pont fokszáma $0,1,2,\dots,n-1$ lehet, ez $n$ különböző érték.

Indirekt módon tegyük fel, hogy az $n$ pont fokszáma mind különböző. Ekkor mind az $n$ lehetséges érték pontosan egyszer fordul elő, tehát van $0$ fokszámú és $n-1$ fokszámú pont is.

Az $n-1$ fokszámú pont minden más ponttal össze van kötve, a $0$ fokszámúval is. A $0$ fokszámú pontból viszont nem indul él. Ez ellentmondás, tehát van két azonos fokszámú pont.`,
            rubric: [
              { text: r`A lehetséges fokszámok $0,1,\dots,n-1$.`, points: 1 },
              { text: 'Indirekt feltevés: minden fokszám különböző.', points: 1 },
              { text: r`Ekkor van $0$ és $n-1$ fokszámú pont is.`, points: 1 },
              { text: 'A két pont egyszerre nem létezhet, indoklással.', points: 1 },
              { text: 'A következtetés kimondása.', points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Egy ötpontú gráf izomorf a komplementerével. Hány éle van a gráfnak? Adjon meg egy ilyen gráfot!',
          points: 4,
          subtopic: 'e-grafok',
          finals: [{ label: 'Az élek száma:', value: 5 }],
          solutionFigure: <ComplementGraph />,
          answer: {
            kind: 'self',
            solution: r`A gráf és a komplementere együtt az ötpontú teljes gráfot adja, amelynek $\dfrac{5\cdot4}{2}=10$ éle van. Izomorf gráfok éleinek száma egyenlő, ezért a gráfnak $5$ éle van.

Megfelelő példa az ötpontú kör: a komplementere egy ötágú csillag alakú gráf, amely szintén ötpontú kör.`,
            rubric: [
              { text: r`A két gráfnak együtt $10$ éle van.`, points: 1 },
              { text: r`A gráfnak $5$ éle van.`, points: 1 },
              { text: 'Megfelelő gráf megadása.', points: 1 },
              { text: 'Annak indoklása, hogy a komplementere izomorf vele.', points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
