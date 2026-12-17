import type { GradMockExam } from '../types';
import { ConeCylinderFigure, CyclicQuadFigure, NestedTriangles, Plot } from '../figures';

const r = String.raw;
const cubic = (x: number) => (x - 1) * (x - 4) ** 2;

/** 1. próbaérettségi, emelt szint. Saját feladatok; szerkezet: 4 feladat (51 pont) + 5 × 16 pont, ebből 4. */
export const emelt1: GradMockExam = {
  level: 'emelt',
  index: 1,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Egyenletek',
      intro: 'Oldja meg az alábbi egyenleteket!',
      items: [
        {
          id: 'a',
          prompt: r`$\log_2(x+1)+\log_2(x-5)=4$, ahol $x$ valós szám`,
          points: 6,
          subtopic: 'e-logaritmusos-egyenletek',
          finals: [{ label: 'x =', value: 7 }],
          answer: {
            kind: 'self',
            solution: r`A logaritmus értelmezése miatt $x+1>0$ és $x-5>0$, tehát $x>5$.

Az azonos alapú logaritmusok összege a szorzat logaritmusa: $\log_2\big((x+1)(x-5)\big)=4$, ezért $(x+1)(x-5)=2^4=16$.

Rendezve $x^2-4x-21=0$, ennek gyökei $7$ és $-3$.

Az $x>5$ feltételnek csak a $7$ felel meg. Az átalakítások ezen a halmazon ekvivalensek (ellenőrzés: $\log_28+\log_22=3+1=4$), tehát az egyetlen megoldás $x=7$.`,
            rubric: [
              { text: r`Értelmezési tartomány: $x>5$ (vagy a gyökök későbbi ellenőrzése).`, points: 1 },
              { text: r`$\log_2\big((x+1)(x-5)\big)=4$.`, points: 1 },
              { text: r`$(x+1)(x-5)=16$.`, points: 1 },
              { text: r`$x^2-4x-21=0$.`, points: 1 },
              { text: r`A gyökök $7$ és $-3$.`, points: 1 },
              { text: r`A $-3$ kizárása, az $x=7$ igazolása (ellenőrzés vagy ekvivalencia).`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$2\cos^2x+3\sin x=3$, ahol $x\in[0;2\pi]$`,
          points: 7,
          subtopic: 'e-trig-fuggvenyek-egyenletek',
          answer: {
            kind: 'self',
            solution: r`A $\cos^2x=1-\sin^2x$ helyettesítéssel $2-2\sin^2x+3\sin x=3$, azaz

$$
2\sin^2x-3\sin x+1=0.
$$

Ez $\sin x$-ben másodfokú egyenlet, innen $\sin x=1$ vagy $\sin x=\dfrac12$.

A $[0;2\pi]$ intervallumon

- $\sin x=1$, ha $x=\dfrac{\pi}{2}$;
- $\sin x=\dfrac12$, ha $x=\dfrac{\pi}{6}$ vagy $x=\dfrac{5\pi}{6}$.

Az átalakítások ekvivalensek voltak, így a megoldások: $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$ és $\dfrac{5\pi}{6}$.`,
            rubric: [
              { text: r`$\cos^2x=1-\sin^2x$ alkalmazása.`, points: 1 },
              { text: r`$2\sin^2x-3\sin x+1=0$.`, points: 1 },
              { text: r`$\sin x=1$ vagy $\sin x=\frac12$.`, points: 2 },
              { text: r`$x=\frac{\pi}{2}$.`, points: 1 },
              { text: r`$x=\frac{\pi}{6}$.`, points: 1 },
              { text: r`$x=\frac{5\pi}{6}$, és nincs az intervallumon kívüli vagy hamis gyök.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Hiteltörlesztés',
      intro: r`Egy család $15\,000\,000$ Ft lakáshitelt vesz fel. A bank minden hónap végén a fennálló tartozás $0{,}6\%$-át számítja fel kamatként, majd a család ezután befizeti a havi törlesztőrészletet, amely minden hónapban ugyanakkora.`,
      items: [
        {
          id: 'a',
          prompt: r`Hány forint a havi törlesztőrészlet, ha a család $180$ hónap alatt fizeti vissza a hitelt? Válaszát egész forintra kerekítve adja meg!`,
          points: 5,
          subtopic: 'e-hitel-megtakaritas',
          finals: [{ label: 'Havi részlet:', value: 136507, tol: 5, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Legyen $q=1{,}006$ és $t$ a havi részlet. Az $n$-edik befizetés után a tartozás

$$
15\,000\,000\cdot q^n-t\left(q^{n-1}+q^{n-2}+\dots+q+1\right)=15\,000\,000\cdot q^n-t\cdot\frac{q^n-1}{q-1}.
$$

A $180.$ befizetés után ez $0$, ezért

$$
t=15\,000\,000\cdot q^{180}\cdot\frac{q-1}{q^{180}-1}=15\,000\,000\cdot1{,}006^{180}\cdot\frac{0{,}006}{1{,}006^{180}-1}\approx136\,507.
$$

A havi törlesztőrészlet $136\,507$ Ft.`,
            rubric: [
              { text: r`A havi szorzó $1{,}006$, a tartozás alakulásának helyes felírása az első hónapokra.`, points: 1 },
              { text: r`A $180$ hónap utáni tartozás felírása mértani sorozat összegével.`, points: 1 },
              { text: r`Az összegképlet helyes alkalmazása, a tartozás $0$ a végén.`, points: 1 },
              { text: r`A $t$ kifejezése.`, points: 1 },
              { text: r`$t\approx136\,507$ Ft (a függvénytáblázat képletével is teljes értékű).`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány hónap alatt fizethetnék vissza a hitelt, ha havonta $150\,000$ Ft-ot törlesztenének? (Az utolsó részlet kisebb is lehet.)`,
          points: 5,
          subtopic: 'e-hitel-megtakaritas',
          finals: [{ label: 'A hónapok száma:', value: 154 }],
          answer: {
            kind: 'self',
            solution: r`Az a legkisebb $n$ kell, amelyre a tartozás már nem pozitív:

$$
15\,000\,000\cdot1{,}006^n\le150\,000\cdot\frac{1{,}006^n-1}{0{,}006}=25\,000\,000\cdot\left(1{,}006^n-1\right).
$$

Rendezve $10\,000\,000\cdot1{,}006^n\ge25\,000\,000$, azaz $1{,}006^n\ge2{,}5$.

Mivel a tízes alapú logaritmusfüggvény szigorúan monoton növekvő, $n\ge\dfrac{\lg2{,}5}{\lg1{,}006}\approx153{,}2$.

A hitelt $154$ hónap alatt fizetnék vissza (az utolsó részlet már kisebb).`,
            rubric: [
              { text: r`Az egyenlet vagy egyenlőtlenség felírása $n$-re.`, points: 1 },
              { text: r`$1{,}006^n$-re rendezés.`, points: 1 },
              { text: r`$1{,}006^n=2{,}5$ (vagy $\ge2{,}5$).`, points: 1 },
              { text: r`$n\approx153{,}2$ logaritmussal.`, points: 1 },
              { text: r`Válasz: $154$ hónap.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Összesen hány forintot fizet vissza a család az a) feladat szerinti esetben, és ez hány százaléka a felvett hitelnek?`,
          points: 2,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'A felvett hitel ennyi százaléka:', value: 163.8, tol: 0.9, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`Összesen $180\cdot136\,507=24\,571\,260$ Ft-ot fizet vissza. Ez a felvett hitel $\dfrac{24\,571\,260}{15\,000\,000}\approx1{,}638$-szorosa, vagyis körülbelül $164\%$-a.`,
            rubric: [
              { text: r`$\approx24{,}57$ millió Ft.`, points: 1 },
              { text: r`$\approx164\%$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Húrnégyszög',
      intro: r`Az $ABCD$ húrnégyszögben $AB=7$ cm, $BC=8$ cm, $CD=15$ cm, és a $B$ csúcsnál lévő belső szög $120^\circ$-os. (Az ábra vázlat.)`,
      figure: <CyclicQuadFigure />,
      items: [
        {
          id: 'a',
          prompt: r`Igazolja, hogy az $AC$ átló $13$ cm hosszú!`,
          points: 3,
          subtopic: 'e-szinusz-koszinusztetel',
          answer: {
            kind: 'self',
            solution: r`Az $ABC$ háromszögben a koszinusztétel szerint

$$
AC^2=7^2+8^2-2\cdot7\cdot8\cdot\cos120^\circ=49+64+56=169,
$$

tehát $AC=13$ cm.`,
            rubric: [
              { text: r`A koszinusztétel felírása az $ABC$ háromszögre.`, points: 1 },
              { text: r`$\cos120^\circ=-\frac12$, így $AC^2=169$.`, points: 1 },
              { text: r`$AC=13$ cm.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Határozza meg az $AD$ oldal lehetséges hosszait!`,
          points: 5,
          subtopic: 'e-kor',
          finals: [
            { label: 'A kisebb érték:', value: 7, suffix: 'cm' },
            { label: 'a nagyobb érték:', value: 8, suffix: 'cm' },
          ],
          answer: {
            kind: 'self',
            solution: r`A húrnégyszög szemközti szögeinek összege $180^\circ$, ezért a $D$ csúcsnál $60^\circ$-os szög van.

Az $ACD$ háromszögben $AD=x$ jelöléssel a koszinusztétel szerint $13^2=x^2+15^2-2\cdot15\cdot x\cdot\cos60^\circ$, azaz $169=x^2+225-15x$.

Rendezve $x^2-15x+56=0$, ennek gyökei $x=7$ és $x=8$.

Mindkét érték lehetséges: a $7$, $13$, $15$ és a $8$, $13$, $15$ oldalhosszakkal is van háromszög, és a $B$ és a $D$ csúcs az $AC$ egyenes két különböző oldalán helyezkedik el. Az $AD$ oldal tehát $7$ cm vagy $8$ cm.`,
            rubric: [
              { text: r`A $D$-nél lévő szög $60^\circ$ (húrnégyszögtétel).`, points: 1 },
              { text: r`A koszinusztétel felírása az $ACD$ háromszögre.`, points: 1 },
              { text: r`$x^2-15x+56=0$.`, points: 1 },
              { text: r`$x=7$ vagy $x=8$.`, points: 1 },
              { text: 'Annak megállapítása, hogy mindkét érték megfelel.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Számítsa ki a négyszög területét, ha $AD=7$ cm!`,
          points: 3,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [{ label: 'T =', value: 69.715, tol: 0.2, suffix: 'cm²' }],
          answer: {
            kind: 'self',
            solution: r`Az $AC$ átló két háromszögre bontja a négyszöget:

$$
T=\frac{7\cdot8\cdot\sin120^\circ}{2}+\frac{7\cdot15\cdot\sin60^\circ}{2}=14\sqrt3+\frac{105\sqrt3}{4}=\frac{161\sqrt3}{4}\approx69{,}7\ (\text{cm}^2).
$$`,
            rubric: [
              { text: r`Az $ABC$ háromszög területe $14\sqrt3\approx24{,}2\text{ cm}^2$.`, points: 1 },
              { text: r`Az $ACD$ háromszög területe $\frac{105\sqrt3}{4}\approx45{,}5\text{ cm}^2$.`, points: 1 },
              { text: r`A négyszög területe $\approx69{,}7\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Mekkora a négyszög köré írt kör sugara?',
          points: 2,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [{ label: 'R =', value: 7.50555, tol: 0.02, suffix: 'cm' }],
          answer: {
            kind: 'self',
            solution: r`A kör az $ABC$ háromszögnek is körülírt köre, ezért $AC=2R\sin120^\circ$. Innen $R=\dfrac{13}{2\sin120^\circ}=\dfrac{13}{\sqrt3}\approx7{,}51$ cm.`,
            rubric: [
              { text: r`$AC=2R\sin120^\circ$ felírása.`, points: 1 },
              { text: r`$R\approx7{,}51$ cm.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Valószínűség',
      intro: r`Egy webáruház telefontöltőit két beszállítótól, A-tól és B-től szerzi be. A készlet $40\%$-a az A, $60\%$-a a B beszállítótól származik. Az A beszállító töltőinek $5\%$-a, a B beszállító töltőinek $2\%$-a hibás.`,
      items: [
        {
          id: 'a',
          prompt: 'Mekkora a valószínűsége, hogy a készletből véletlenszerűen kiválasztott töltő hibás?',
          points: 3,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.032 }],
          answer: {
            kind: 'self',
            solution: r`A teljes valószínűség tétele szerint $0{,}4\cdot0{,}05+0{,}6\cdot0{,}02=0{,}02+0{,}012=0{,}032$.`,
            rubric: [
              { text: r`Az A-tól származó és hibás töltő valószínűsége $0{,}02$.`, points: 1 },
              { text: r`A B-től származó és hibás töltő valószínűsége $0{,}012$.`, points: 1 },
              { text: r`A keresett valószínűség $0{,}032$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Egy véletlenszerűen kiválasztott töltőről kiderül, hogy hibás. Mekkora a valószínűsége, hogy az A beszállítótól származik?',
          points: 3,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.625 }],
          answer: {
            kind: 'self',
            solution: r`Feltételes valószínűséget számolunk:

$$
P(A\mid\text{hibás})=\frac{P(A\text{ és hibás})}{P(\text{hibás})}=\frac{0{,}02}{0{,}032}=0{,}625.
$$`,
            rubric: [
              { text: 'Annak felismerése, hogy feltételes valószínűségről van szó.', points: 1 },
              { text: 'Helyes behelyettesítés.', points: 1 },
              { text: r`$0{,}625$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A B beszállító nagy tételéből véletlenszerűen kiválasztanak $50$ töltőt. Mekkora a valószínűsége, hogy legfeljebb egy hibás van közöttük? (A kiválasztás visszatevéses mintavétellel modellezhető.)`,
          points: 4,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A valószínűség:', value: 0.73577, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`A hibás töltők száma binomiális eloszlású, $n=50$ és $p=0{,}02$ paraméterekkel.

$P(0)=0{,}98^{50}\approx0{,}364$ és $P(1)=50\cdot0{,}02\cdot0{,}98^{49}\approx0{,}372$.

A keresett valószínűség $\approx0{,}736$.`,
            rubric: [
              { text: 'A binomiális modell felismerése; a „legfeljebb egy” a 0 és az 1 hibás eset összege.', points: 1 },
              { text: r`$0{,}98^{50}\approx0{,}364$.`, points: 1 },
              { text: r`$50\cdot0{,}02\cdot0{,}98^{49}\approx0{,}372$.`, points: 1 },
              { text: r`$\approx0{,}736$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Az A beszállító nagy tételéből legalább hány töltőt kell véletlenszerűen kiválasztani ahhoz, hogy legalább $95\%$ valószínűséggel legyen közöttük hibás? (Most is visszatevéses mintavétellel számolhat.)`,
          points: 3,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A töltők száma:', value: 59 }],
          answer: {
            kind: 'self',
            solution: r`Annak a valószínűsége, hogy $n$ töltő között nincs hibás, $0{,}95^n$. A feltétel: $1-0{,}95^n\ge0{,}95$, azaz $0{,}95^n\le0{,}05$.

Mivel $\lg0{,}95<0$, az osztáskor az egyenlőtlenség iránya megfordul: $n\ge\dfrac{\lg0{,}05}{\lg0{,}95}\approx58{,}4$.

Legalább $59$ töltőt kell kiválasztani.`,
            rubric: [
              { text: r`$1-0{,}95^n\ge0{,}95$ felírása.`, points: 1 },
              { text: r`$n\ge58{,}4$, az egyenlőtlenség irányának helyes kezelésével.`, points: 1 },
              { text: r`Legalább $59$ töltő.`, points: 1 },
            ],
          },
        },
      ],
    },
    // ───────────── II. rész ─────────────
    {
      badge: 'Analízis',
      intro: r`Adott az $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^3-9x^2+24x-16$ függvény.`,
      items: [
        {
          id: 'a',
          prompt: r`Vizsgálja meg az $f$ függvényt monotonitás és szélsőérték szempontjából! Adja meg a szélsőértékek helyét, fajtáját és értékét!`,
          points: 6,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [
            { label: 'Lokális maximum helye:', value: 2 },
            { label: 'Lokális maximum értéke:', value: 4 },
            { label: 'Lokális minimum helye:', value: 4 },
            { label: 'Lokális minimum értéke:', value: 0 },
          ],
          answer: {
            kind: 'self',
            solution: r`$f'(x)=3x^2-18x+24=3(x-2)(x-4)$, ennek zérushelyei $2$ és $4$.

| $x$ | $x<2$ | $2$ | $2<x<4$ | $4$ | $x>4$ |
|---|---|---|---|---|---|
| $f'(x)$ | pozitív | $0$ | negatív | $0$ | pozitív |
| $f$ | nő | lok. max. | csökken | lok. min. | nő |

Az $f$ szigorúan monoton növekvő a $]-\infty;2]$ és a $[4;\infty[$ intervallumon, szigorúan monoton csökkenő a $[2;4]$ intervallumon.

Lokális maximumhelye $2$, értéke $f(2)=4$; lokális minimumhelye $4$, értéke $f(4)=0$. Abszolút szélsőértéke nincs.`,
            rubric: [
              { text: r`$f'(x)=3x^2-18x+24$.`, points: 1 },
              { text: r`A derivált zérushelyei $2$ és $4$.`, points: 1 },
              { text: 'A derivált előjelének vizsgálata (pl. táblázattal).', points: 1 },
              { text: 'A monotonitási intervallumok helyes megadása.', points: 1 },
              { text: r`Lokális maximum a $2$ helyen, értéke $4$.`, points: 1 },
              { text: r`Lokális minimum a $4$ helyen, értéke $0$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Igazolja, hogy $f(x)=(x-1)(x-4)^2$ minden valós $x$ esetén!`,
          points: 2,
          subtopic: 'e-nevezetes-azonossagok',
          answer: {
            kind: 'self',
            solution: r`$(x-1)(x-4)^2=(x-1)(x^2-8x+16)=x^3-8x^2+16x-x^2+8x-16=x^3-9x^2+24x-16=f(x)$.`,
            rubric: [
              { text: r`$(x-4)^2=x^2-8x+16$.`, points: 1 },
              { text: 'A szorzás elvégzése és az összevonás.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Számítsa ki annak a korlátos síkidomnak a területét, amelyet az $f$ függvény grafikonja és az $x$ tengely közrezár!`,
          points: 5,
          subtopic: 'e-integralas',
          finals: [{ label: 'T =', value: 6.75 }],
          solutionFigure: <Plot x={[0, 6]} y={[-2, 5]} unit={44} unitDx={10} curves={[{ f: cubic }]} shade={{ f: cubic, from: 1, to: 4 }} points={[{ x: 2, y: 4 }, { x: 4, y: 0 }]} label="az f függvény grafikonja a kérdezett síkidommal" />,
          answer: {
            kind: 'self',
            solution: r`A b) rész szerint az $f$ zérushelyei $1$ és $4$, és az $[1;4]$ intervallumon $f(x)\ge0$. A terület

$$
\int_1^4\left(x^3-9x^2+24x-16\right)dx=\left[\frac{x^4}{4}-3x^3+12x^2-16x\right]_1^4.
$$

A felső határnál $64-192+192-64=0$, az alsónál $\dfrac14-3+12-16=-6{,}75$, így a terület $0-(-6{,}75)=6{,}75$ területegység.`,
            rubric: [
              { text: r`A zérushelyek $1$ és $4$, a terület az $[1;4]$ intervallumon vett integrál.`, points: 1 },
              { text: r`$f(x)\ge0$ ezen az intervallumon.`, points: 1 },
              { text: 'A primitív függvény helyes.', points: 1 },
              { text: 'A Newton–Leibniz-tétel helyes alkalmazása.', points: 1 },
              { text: r`A terület $6{,}75$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Mely valós $p$ számok esetén van az $f(x)=p$ egyenletnek pontosan három különböző valós megoldása?`,
          points: 3,
          subtopic: 'e-fuggvenyvizsgalat',
          answer: {
            kind: 'self',
            solution: r`Az egyenlet megoldásainak száma megegyezik az $f$ grafikonjának és az $y=p$ egyenletű, vízszintes egyenesnek a közös pontjainak számával.

Az a) rész szerint $f$ a $2$-ig nő (a $-\infty$-ből $4$-ig), majd $4$-ről $0$-ra csökken, végül $0$-tól a $\infty$-ig nő. Mivel $f$ folytonos, mindhárom szakaszon pontosan akkor veszi fel a $p$ értéket három különböző helyen, ha $0<p<4$.`,
            rubric: [
              { text: 'A grafikon és egy vízszintes egyenes metszéspontjainak vizsgálata.', points: 1 },
              { text: r`A két lokális szélsőérték ($0$ és $4$) szerepének felismerése.`, points: 1 },
              { text: r`$0<p<4$ (a két végpont nem megoldás).`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Számelmélet',
      intro: 'Az alábbi kérdések a pozitív egész számokra vonatkoznak.',
      items: [
        {
          id: 'a',
          prompt: r`Igazolja, hogy $n^3+5n$ minden pozitív egész $n$ esetén osztható $6$-tal!`,
          points: 5,
          subtopic: 'e-oszthatosag',
          answer: {
            kind: 'self',
            solution: r`$n^3+5n=(n^3-n)+6n=(n-1)n(n+1)+6n$.

Az első tag három egymást követő egész szám szorzata. Ezek között van páros és van $3$-mal osztható is, és mivel a $2$ és a $3$ relatív prímek, a szorzat osztható $6$-tal.

A $6n$ is osztható $6$-tal, ezért az összeg is.

*(Teljes indukcióval vagy a hatos maradékok végignézésével is bizonyítható.)*`,
            rubric: [
              { text: r`$n^3+5n=(n^3-n)+6n$ (vagy teljes indukció kezdőlépése, illetve a maradékosztályok felvétele).`, points: 1 },
              { text: r`$n^3-n=(n-1)n(n+1)$.`, points: 1 },
              { text: r`A szorzat osztható $2$-vel.`, points: 1 },
              { text: r`A szorzat osztható $3$-mal.`, points: 1 },
              { text: r`Mindkét tag osztható $6$-tal, tehát az összeg is.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány pozitív osztója van a $7200$-nak, és ezek közül hány négyzetszám?`,
          points: 5,
          subtopic: 'e-oszthatosag',
          finals: [
            { label: 'Az osztók száma:', value: 54 },
            { label: 'ebből négyzetszám:', value: 12 },
          ],
          answer: {
            kind: 'self',
            solution: r`$7200=2^5\cdot3^2\cdot5^2$, ezért a pozitív osztók száma $(5+1)(2+1)(2+1)=54$.

Egy osztó pontosan akkor négyzetszám, ha prímtényezős felbontásában minden kitevő páros. A $2$ kitevője $0$, $2$ vagy $4$, a $3$ és az $5$ kitevője $0$ vagy $2$ lehet, ez $3\cdot2\cdot2=12$ négyzetszám.`,
            rubric: [
              { text: r`$7200=2^5\cdot3^2\cdot5^2$.`, points: 1 },
              { text: r`Az osztók száma $6\cdot3\cdot3=54$.`, points: 1 },
              { text: 'Négyzetszámban minden kitevő páros.', points: 1 },
              { text: r`A lehetséges kitevők: $0,2,4$; $0,2$; $0,2$.`, points: 1 },
              { text: r`$12$ négyzetszám.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Adja meg az összes olyan $(a;b)$ pozitív egész számpárt, amelyre $a<b$, a két szám legnagyobb közös osztója $12$, legkisebb közös többszöröse pedig $720$!`,
          points: 6,
          subtopic: 'e-oszthatosag',
          finals: [{ label: 'A számpárok száma:', value: 4 }],
          answer: {
            kind: 'self',
            solution: r`Legyen $a=12x$ és $b=12y$, ahol $x$ és $y$ relatív prímek, $x<y$. Ekkor a legkisebb közös többszörös $12xy=720$, tehát $xy=60=2^2\cdot3\cdot5$.

Mivel $x$ és $y$ relatív prímek, a $4$, a $3$ és az $5$ tényezők mindegyike teljes egészében az egyik számhoz tartozik. Az $x<y$ feltétellel a lehetőségek: $(1;60)$, $(3;20)$, $(4;15)$, $(5;12)$.

A keresett számpárok: $(12;720)$, $(36;240)$, $(48;180)$, $(60;144)$.`,
            rubric: [
              { text: r`$a=12x$, $b=12y$, ahol $x$ és $y$ relatív prímek.`, points: 1 },
              { text: r`$xy=60$.`, points: 1 },
              { text: r`A relatív prím szorzótényezőpárok megtalálása: $1\cdot60$, $3\cdot20$, $4\cdot15$, $5\cdot12$ (ha legalább három megvan, jár a pont).`, points: 1 },
              { text: r`Mind a négy pár megvan, és nincs hibás (pl. a $2\cdot30$ és a $6\cdot10$ kizárása).`, points: 1 },
              { text: r`A számpárok helyes felírása: $(12;720)$, $(36;240)$, $(48;180)$, $(60;144)$.`, points: 2 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sorozatok',
      intro: r`Egy $8$ cm oldalú szabályos háromszög oldalfelező pontjait összekötve újabb szabályos háromszöget kapunk. Ennek az oldalfelező pontjait is összekötjük, és az eljárást a végtelenségig folytatjuk. (Az ábra az első öt háromszöget mutatja.)`,
      figure: <NestedTriangles />,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki az így kapott végtelen sok háromszög (az eredetit is beleértve) területének összegét!',
          points: 5,
          subtopic: 'e-vegtelen-mertani-sor',
          finals: [{ label: 'A területek összege:', value: 36.9504, tol: 0.1, suffix: 'cm²' }],
          answer: {
            kind: 'self',
            solution: r`Az eredeti háromszög területe $t_1=\dfrac{8^2\sqrt3}{4}=16\sqrt3\text{ cm}^2$.

A középvonalak hossza az oldal fele, ezért minden háromszög $\dfrac12$ arányú hasonló kicsinyített képe az előzőnek, a területe az előző $\dfrac14$-e.

A területek végtelen mértani sort alkotnak, amely a $|q|=\dfrac14<1$ miatt konvergens:

$$
\frac{16\sqrt3}{1-\frac14}=\frac{64\sqrt3}{3}\approx36{,}95\ (\text{cm}^2).
$$`,
            rubric: [
              { text: r`Az első háromszög területe $16\sqrt3\approx27{,}7\text{ cm}^2$.`, points: 1 },
              { text: r`A hasonlóság aránya $\frac12$ (középvonal).`, points: 1 },
              { text: r`A területek hányadosa $\frac14$.`, points: 1 },
              { text: r`Konvergens végtelen mértani sor ($|q|<1$), az összegképlet alkalmazása.`, points: 1 },
              { text: r`$\approx36{,}95\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`A háromszögek kerületét egymás után összeadjuk. Legkevesebb hány háromszög kerületét kell összeadni, hogy az összeg nagyobb legyen $47{,}9$ cm-nél?`,
          points: 4,
          subtopic: 'e-mertani-sorozat',
          finals: [{ label: 'A háromszögek száma:', value: 9 }],
          answer: {
            kind: 'self',
            solution: r`A kerületek mértani sorozatot alkotnak, első tagja $24$, hányadosa $\dfrac12$. Az első $n$ kerület összege

$$
S_n=24\cdot\frac{1-\left(\frac12\right)^n}{1-\frac12}=48\left(1-\frac{1}{2^n}\right).
$$

$S_n>47{,}9$ pontosan akkor, ha $\dfrac{48}{2^n}<0{,}1$, azaz $2^n>480$.

$2^8=256$ és $2^9=512$, ezért legkevesebb $9$ háromszög kerületét kell összeadni.`,
            rubric: [
              { text: r`$k_1=24$, $q=\frac12$.`, points: 1 },
              { text: r`$S_n=48\left(1-\frac{1}{2^n}\right)$.`, points: 1 },
              { text: r`$2^n>480$.`, points: 1 },
              { text: r`Legkevesebb $9$ háromszög.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Adott az $a_n=\dfrac{3n-1}{n+2}$ $(n\in\mathbb{N}^+)$ sorozat. Igazolja, hogy a sorozat szigorúan monoton növekvő, és adja meg a határértékét!`,
          points: 4,
          subtopic: 'e-vegtelen-mertani-sor',
          finals: [{ label: 'A határérték:', value: 3 }],
          answer: {
            kind: 'self',
            solution: r`$a_n=\dfrac{3(n+2)-7}{n+2}=3-\dfrac{7}{n+2}$.

Ha $n$ nő, akkor $n+2$ is nő, ezért a pozitív $\dfrac{7}{n+2}$ szigorúan csökken, így $a_n$ szigorúan monoton növekvő.

Mivel $\dfrac{7}{n+2}\to0$, a sorozat határértéke $3$.`,
            rubric: [
              { text: r`Célszerű átalakítás: $a_n=3-\frac{7}{n+2}$ (vagy az $a_{n+1}-a_n$ különbség felírása).`, points: 1 },
              { text: r`$\frac{7}{n+2}$ szigorúan csökken (vagy a különbség $\frac{7}{(n+2)(n+3)}$).`, points: 1 },
              { text: 'Tehát a sorozat szigorúan monoton növekvő.', points: 1 },
              { text: r`A határérték $3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A sorozat hányadik tagjától kezdve tér el a tagok értéke a határértéktől $0{,}01$-nál kevesebbel?`,
          points: 3,
          subtopic: 'e-vegtelen-mertani-sor',
          finals: [{ label: 'A tag sorszáma:', value: 699 }],
          answer: {
            kind: 'self',
            solution: r`$|a_n-3|=\dfrac{7}{n+2}<0{,}01$ pontosan akkor, ha $n+2>700$, azaz $n>698$.

A $699.$ tagtól kezdve teljesül a feltétel.`,
            rubric: [
              { text: r`$|a_n-3|=\frac{7}{n+2}<0{,}01$.`, points: 1 },
              { text: r`$n>698$.`, points: 1 },
              { text: r`A $699.$ tagtól kezdve.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Gráfok, kombinatorika',
      intro: r`Tekintsük a következő állítást: *„Ha egy nyolcpontú egyszerű gráfban minden pont fokszáma legalább $4$, akkor a gráf összefüggő.”*`,
      items: [
        {
          id: 'a',
          prompt: 'Bizonyítsa be, hogy az állítás igaz!',
          points: 4,
          subtopic: 'e-graf-bizonyitasok',
          answer: {
            kind: 'self',
            solution: r`Indirekt módon tegyük fel, hogy a gráf nem összefüggő. Ekkor legalább két komponense van, és mivel összesen $8$ pont van, az egyik komponensben legfeljebb $4$ pont található.

Ebben a komponensben egy pontból csak a komponens többi, legfeljebb $3$ pontjához vezethet él, tehát minden pontjának a fokszáma legfeljebb $3$.

Ez ellentmond annak, hogy minden fokszám legalább $4$. A gráf tehát összefüggő.`,
            rubric: [
              { text: 'Indirekt feltevés: a gráf nem összefüggő, legalább két komponense van.', points: 1 },
              { text: r`Van olyan komponens, amelynek legfeljebb $4$ pontja van.`, points: 1 },
              { text: r`Ebben a pontok fokszáma legfeljebb $3$.`, points: 1 },
              { text: 'Ellentmondás, tehát az állítás igaz.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Fogalmazza meg az állítás megfordítását, és döntse el, hogy a megfordítás igaz vagy hamis! Válaszát indokolja!',
          points: 3,
          subtopic: 'e-logika',
          answer: {
            kind: 'self',
            solution: r`A megfordítás: *„Ha egy nyolcpontú egyszerű gráf összefüggő, akkor minden pontjának a fokszáma legalább $4$.”*

Ez hamis. Ellenpélda egy nyolcpontú fa, például egy út: összefüggő, de a két végpontjának fokszáma $1$.`,
            rubric: [
              { text: 'A megfordítás helyes megfogalmazása.', points: 1 },
              { text: 'A megfordítás hamis.', points: 1 },
              { text: 'Helyes ellenpélda.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Egy kupa negyeddöntőjébe $8$ csapat jutott. Sorsolással négy párt alakítanak ki belőlük. Hányféle párosítás lehetséges, ha sem a párok sorrendje, sem a párokon belüli sorrend nem számít?`,
          points: 3,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'A párosítások száma:', value: 105 }],
          answer: {
            kind: 'self',
            solution: r`Az első csapat párja $7$-féle lehet. A megmaradt $6$ csapat közül az első párja $5$-féle, a következő lépésben $3$-féle, végül $1$ lehetőség marad. A párosítások száma $7\cdot5\cdot3\cdot1=105$.

*(Másképp: $\dfrac{\binom82\binom62\binom42\binom22}{4!}=\dfrac{2520}{24}=105$.)*`,
            rubric: [
              { text: 'Helyes gondolatmenet a párok egymás utáni kialakítására.', points: 1 },
              { text: 'A párok sorrendjének helyes kezelése (nem számoljuk többször).', points: 1 },
              { text: r`$105$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A $8$ csapat közül $3$ magyar. Mekkora a valószínűsége, hogy a sorsoláskor nem kerül egymással párba két magyar csapat?`,
          points: 6,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 4 / 7, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`Az összes párosítás száma a c) rész szerint $105$, ezek egyenlően valószínűek.

Kedvező esetben mindhárom magyar csapat külföldi ellenfelet kap. A három magyar csapathoz az $5$ külföldi közül $5\cdot4\cdot3=60$-féleképpen rendelhetünk különböző ellenfeleket. A megmaradó két külföldi csapat egymással játszik, ez $1$ lehetőség.

A keresett valószínűség $\dfrac{60}{105}=\dfrac47\approx0{,}571$.`,
            rubric: [
              { text: r`Az összes eset száma $105$.`, points: 1 },
              { text: 'Kedvező, ha mindhárom magyar csapat külföldi ellenfelet kap.', points: 1 },
              { text: r`Az ellenfelek kiválasztása $5\cdot4\cdot3=60$-féleképpen lehetséges.`, points: 2 },
              { text: r`A megmaradó két csapat párosítása $1$-féle.`, points: 1 },
              { text: r`$\frac{60}{105}=\frac47\approx0{,}571$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Térgeometria, szélsőérték',
      intro: r`Egy tömör, egyenes körkúp alapkörének sugara $6$ cm, magassága $12$ cm. A kúpból olyan forgáshengert esztergálnak ki, amelynek tengelye a kúp tengelyére illeszkedik, alaplapja a kúp alaplapján van, fedőlapjának határoló köre pedig a kúp palástjára esik. (Az ábra a tengelymetszet vázlata.)`,
      figure: <ConeCylinderFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki a kúp felszínét!',
          points: 4,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A =', value: 365.9907, tol: 1, suffix: 'cm²' }],
          answer: {
            kind: 'self',
            solution: r`A kúp alkotója Pitagorasz-tétellel $a=\sqrt{6^2+12^2}=\sqrt{180}\approx13{,}42$ cm.

A felszín $r\pi(r+a)=6\pi\left(6+\sqrt{180}\right)\approx366\ (\text{cm}^2)$.`,
            rubric: [
              { text: r`$a=\sqrt{6^2+12^2}$.`, points: 1 },
              { text: r`$a\approx13{,}42$ cm.`, points: 1 },
              { text: 'Helyes behelyettesítés a felszínképletbe.', points: 1 },
              { text: r`$\approx366\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Mekkora a kúp nyílásszöge (a tengelymetszet csúcsánál lévő szög)?',
          points: 2,
          subtopic: 'e-derekszogu-haromszog',
          finals: [{ label: 'A nyílásszög:', value: 53.13, tol: 0.15, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`A nyílásszög felét $\varphi$-vel jelölve $\operatorname{tg}\varphi=\dfrac{6}{12}=0{,}5$, innen $\varphi\approx26{,}57^\circ$. A nyílásszög $2\varphi\approx53{,}1^\circ$.`,
            rubric: [
              { text: r`$\operatorname{tg}\varphi=\frac{6}{12}$.`, points: 1 },
              { text: r`A nyílásszög $\approx53{,}1^\circ$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Mekkorának válasszák a henger sugarát és magasságát, hogy a henger térfogata a lehető legnagyobb legyen?',
          points: 8,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [
            { label: 'A henger sugara:', value: 4, suffix: 'cm' },
            { label: 'magassága:', value: 4, suffix: 'cm' },
          ],
          answer: {
            kind: 'self',
            solution: r`Legyen a henger sugara $r$, magassága $m$ (cm-ben). A tengelymetszetben a henger fölötti kis kúp hasonló az eredetihez: $\dfrac{12-m}{r}=\dfrac{12}{6}$, ezért $m=12-2r$, ahol $0<r<6$.

A henger térfogata

$$
V(r)=r^2\pi(12-2r)=\pi\left(12r^2-2r^3\right).
$$

$V'(r)=\pi\left(24r-6r^2\right)=6\pi r(4-r)$, ennek a $]0;6[$ intervallumon egyetlen zérushelye $r=4$.

Ha $0<r<4$, akkor $V'(r)>0$, ha $4<r<6$, akkor $V'(r)<0$, tehát $V$ az $r=4$ helyen veszi fel a legnagyobb értékét az intervallumon.

A henger sugara $4$ cm, magassága $m=12-8=4$ cm.`,
            rubric: [
              { text: 'A hasonlóság (vagy a nyílásszög) felhasználása.', points: 1 },
              { text: r`$m=12-2r$.`, points: 1 },
              { text: r`$V(r)=r^2\pi(12-2r)$.`, points: 1 },
              { text: r`$V'(r)=\pi(24r-6r^2)$.`, points: 1 },
              { text: r`$V'(r)=0$, ha $r=4$ (az $r=0$ nem megfelelő).`, points: 1 },
              { text: 'Annak igazolása, hogy itt maximum van (előjelváltás vagy második derivált).', points: 2 },
              { text: r`A sugár $4$ cm, a magasság $4$ cm.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'A kúp térfogatának hány százaléka a legnagyobb térfogatú henger térfogata?',
          points: 2,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A százalék:', value: 44.444, tol: 0.5, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`A henger térfogata $4^2\pi\cdot4=64\pi$, a kúpé $\dfrac{6^2\pi\cdot12}{3}=144\pi$ köbcentiméter. Az arány $\dfrac{64}{144}=\dfrac49$, vagyis körülbelül $44{,}4\%$.`,
            rubric: [
              { text: r`A két térfogat $64\pi$ és $144\pi\text{ cm}^3$.`, points: 1 },
              { text: r`$\approx44{,}4\%$.`, points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
