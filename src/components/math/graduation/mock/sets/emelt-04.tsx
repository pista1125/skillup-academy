import type { GradMockExam } from '../types';
import { Plot, PrismPlaneFigure, VennThree } from '../figures';

const r = String.raw;
const parabola = (x: number) => x * x - 4 * x + 3;
const tangent = (x: number) => 4 * x - 13;

/** 4. próbaérettségi, emelt szint. Saját feladatok; szerkezet: I. rész 4 feladat (51 pont), II. rész 5 × 16 pont. */
export const emelt4: GradMockExam = {
  level: 'emelt',
  index: 4,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Egyenletek',
      intro: 'Oldja meg az alábbi egyenleteket a megadott halmazon!',
      items: [
        {
          id: 'a',
          prompt: r`$\sin2x=\cos x$, ahol $x\in[0;2\pi]$`,
          points: 6,
          subtopic: 'e-addicios-tetelek',
          answer: {
            kind: 'self',
            solution: r`A kétszeres szög szinuszára vonatkozó azonossággal $2\sin x\cos x=\cos x$, azaz $\cos x\,(2\sin x-1)=0$.

- Ha $\cos x=0$, akkor a megadott intervallumon $x=\dfrac{\pi}{2}$ vagy $x=\dfrac{3\pi}{2}$.
- Ha $\sin x=\dfrac12$, akkor $x=\dfrac{\pi}{6}$ vagy $x=\dfrac{5\pi}{6}$.

A megoldások: $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$, $\dfrac{5\pi}{6}$, $\dfrac{3\pi}{2}$. Az átalakítások ekvivalensek voltak, ezért mind a négy gyök jó.

(Ha $\cos x$-szel osztunk, elveszítjük a $\cos x=0$ esethez tartozó két megoldást.)`,
            rubric: [
              { text: r`$\sin2x=2\sin x\cos x$ alkalmazása.`, points: 1 },
              { text: r`Szorzattá alakítás: $\cos x\,(2\sin x-1)=0$.`, points: 1 },
              { text: r`$\cos x=0$-ból $x=\frac{\pi}{2}$ és $x=\frac{3\pi}{2}$.`, points: 1 },
              { text: r`$\sin x=\frac12$-ből $x=\frac{\pi}{6}$.`, points: 1 },
              { text: r`$\sin x=\frac12$-ből $x=\frac{5\pi}{6}$.`, points: 1 },
              { text: 'Ellenőrzés vagy ekvivalenciára hivatkozás.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$|2x-5|=x+2$, ahol $x\in\mathbb R$`,
          points: 6,
          subtopic: 'e-gyokos-abszolut-egyenletek',
          answer: {
            kind: 'self',
            solution: r`- Ha $x\ge2{,}5$, akkor $2x-5=x+2$, innen $x=7$. Ez megfelel az $x\ge2{,}5$ feltételnek.
- Ha $x<2{,}5$, akkor $-2x+5=x+2$, innen $x=1$. Ez megfelel az $x<2{,}5$ feltételnek.

Ellenőrzés: $x=7$ esetén mindkét oldal $9$, $x=1$ esetén mindkét oldal $3$. A megoldások: $1$ és $7$.`,
            rubric: [
              { text: r`Esetszétválasztás az $x=2{,}5$ helynél.`, points: 1 },
              { text: r`Az első eset egyenlete: $2x-5=x+2$.`, points: 1 },
              { text: r`$x=7$.`, points: 1 },
              { text: r`A második eset egyenlete: $-2x+5=x+2$.`, points: 1 },
              { text: r`$x=1$.`, points: 1 },
              { text: 'A gyökök ellenőrzése.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Halmazok, valószínűség',
      intro: r`Egy iskola $90$ végzős tanulója közül $62$-en tanulnak angolul, $35$-en németül és $20$-an olaszul. Angolul és németül is $18$-an, angolul és olaszul is $9$-en, németül és olaszul is $7$-en tanulnak. Mindhárom nyelvet $4$ tanuló tanulja.`,
      items: [
        {
          id: 'a',
          prompt: 'Hány olyan végzős van, aki a három nyelv egyikét sem tanulja?',
          points: 4,
          subtopic: 'e-halmazmuveletek',
          finals: [{ label: 'A tanulók száma:', value: 3 }],
          solutionFigure: <VennThree names={['angol', 'német', 'olasz']} values={{ a: 39, b: 14, c: 8, ab: 14, ac: 5, bc: 3, abc: 4, none: 3 }} />,
          answer: {
            kind: 'self',
            solution: r`A logikai szita szerint legalább az egyik nyelvet

$$
62+35+20-18-9-7+4=87
$$

végzős tanulja, tehát $90-87=3$ tanuló egyiket sem.`,
            rubric: [
              { text: 'A logikai szita helyes felírása vagy helyesen kitöltött halmazábra.', points: 2 },
              { text: r`Legalább egy nyelvet $87$-en tanulnak.`, points: 1 },
              { text: r`Egyiket sem $3$ tanuló.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hányan tanulnak pontosan egyet a három nyelv közül?',
          points: 3,
          subtopic: 'e-halmazmuveletek',
          finals: [{ label: 'A tanulók száma:', value: 61 }],
          answer: {
            kind: 'self',
            solution: r`Csak angolul $62-18-9+4=39$, csak németül $35-18-7+4=14$, csak olaszul $20-9-7+4=8$ tanuló tanul.

Összesen $39+14+8=61$.`,
            rubric: [
              { text: r`Legalább az egyik „csak egy nyelv” érték helyes ($39$, $14$ vagy $8$).`, points: 1 },
              { text: 'Mindhárom érték helyes.', points: 1 },
              { text: r`Összesen $61$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Két végzőst véletlenszerűen kiválasztanak. Mekkora a valószínűsége, hogy mindketten pontosan egyet tanulnak a három nyelv közül?',
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 0.45693, tol: 0.006 }],
          answer: {
            kind: 'self',
            solution: r`Az összes eset $\dbinom{90}{2}=4005$, a kedvező $\dbinom{61}{2}=1830$. A valószínűség $\dfrac{1830}{4005}\approx0{,}457$.`,
            rubric: [
              { text: r`Összes eset: $\binom{90}{2}=4005$.`, points: 1 },
              { text: r`Kedvező esetek: $\binom{61}{2}=1830$.`, points: 1 },
              { text: r`$\approx0{,}457$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Egy véletlenszerűen kiválasztott végzősről kiderül, hogy tanul angolul. Mekkora a valószínűsége, hogy németül is tanul?',
          points: 3,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 18 / 62, tol: 0.0031 }],
          answer: {
            kind: 'self',
            solution: r`Feltételes valószínűséget számolunk. A $62$ angolul tanuló közül $18$ tanul németül is, ezért a valószínűség $\dfrac{18}{62}\approx0{,}290$.`,
            rubric: [
              { text: r`Az összes eset most a $62$ angolul tanuló.`, points: 1 },
              { text: r`A kedvező esetek száma $18$.`, points: 1 },
              { text: r`$\approx0{,}290$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Koordináta-geometria',
      intro: r`Adott a $k$ kör: $x^2+y^2-6x-4y-12=0$, és a rajta lévő $B(7;5)$ pont.`,
      items: [
        {
          id: 'a',
          prompt: 'Határozza meg a kör középpontját és sugarát!',
          points: 3,
          subtopic: 'e-kor-egyenlete',
          finals: [
            { label: 'A középpont első koordinátája:', value: 3 },
            { label: 'A középpont második koordinátája:', value: 2 },
            { label: 'A sugár:', value: 5 },
          ],
          answer: {
            kind: 'self',
            solution: r`Teljes négyzetté alakítva $(x-3)^2+(y-2)^2=12+9+4=25$. A középpont $K(3;2)$, a sugár $5$.`,
            rubric: [
              { text: 'Teljes négyzetté alakítás.', points: 1 },
              { text: r`$K(3;2)$.`, points: 1 },
              { text: r`$r=5$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Írja fel a kör $B$ pontbeli érintőjének egyenletét!`,
          points: 3,
          subtopic: 'e-kor-egyenlete',
          answer: {
            kind: 'self',
            solution: r`Az érintő merőleges a $\overrightarrow{KB}=(4;3)$ sugárra, ezért ez normálvektora. Az érintő egyenlete

$$
4x+3y=4\cdot7+3\cdot5=43.
$$`,
            rubric: [
              { text: 'Az érintő merőleges az érintési pontba húzott sugárra.', points: 1 },
              { text: r`A normálvektor $(4;3)$.`, points: 1 },
              { text: r`$4x+3y=43$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az $x+y=4$ egyenletű egyenes a kört az $A$ és a $C$ pontban metszi ($A$ a kisebb első koordinátájú pont). Számítsa ki $A$ és $C$ koordinátáit!`,
          points: 4,
          subtopic: 'e-kor-egyenlete',
          answer: {
            kind: 'self',
            solution: r`Az $y=4-x$ kifejezést a kör $(x-3)^2+(y-2)^2=25$ egyenletébe helyettesítve

$$
(x-3)^2+(2-x)^2=25,\qquad 2x^2-10x-12=0,\qquad x^2-5x-6=0.
$$

Innen $x=-1$ vagy $x=6$. A metszéspontok: $A(-1;5)$ és $C(6;-2)$.`,
            rubric: [
              { text: 'Helyes behelyettesítés.', points: 1 },
              { text: r`$x^2-5x-6=0$.`, points: 1 },
              { text: r`$x=-1$ és $x=6$.`, points: 1 },
              { text: r`$A(-1;5)$ és $C(6;-2)$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Mekkora az $ABC$ háromszög $C$ csúcsánál lévő szöge?`,
          points: 3,
          subtopic: 'e-vektorok',
          finals: [{ label: 'A szög:', value: 53.1301, tol: 0.14, suffix: '°' }],
          solutionFigure: (
            <Plot
              x={[-3, 9]}
              y={[-4, 8]}
              unit={27}
              circles={[{ x: 3, y: 2, r: 5 }]}
              segments={[
                { a: [-1, 5], b: [6, -2] },
                { a: [6, -2], b: [7, 5] },
                { a: [7, 5], b: [-1, 5] },
              ]}
              points={[
                { x: -1, y: 5, name: 'A', dx: -12, dy: -6 },
                { x: 7, y: 5, name: 'B', dx: 14, dy: -6 },
                { x: 6, y: -2, name: 'C', dx: 14, dy: 14 },
                { x: 3, y: 2, name: 'K', dx: 14, dy: -4 },
              ]}
              label="a k kör és az ABC háromszög"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`$\overrightarrow{CA}=(-7;7)$ és $\overrightarrow{CB}=(1;7)$. A két vektor skaláris szorzata $-7+49=42$, hosszuk $7\sqrt2$ és $5\sqrt2$.

$$
\cos\gamma=\frac{42}{7\sqrt2\cdot5\sqrt2}=\frac{42}{70}=0{,}6,
$$

tehát $\gamma\approx53{,}1^\circ$.`,
            rubric: [
              { text: r`A két vektor és skaláris szorzatuk helyes: $42$ (vagy a koszinusztétel helyes felírása).`, points: 1 },
              { text: r`$\cos\gamma=0{,}6$.`, points: 1 },
              { text: r`$\gamma\approx53{,}1^\circ$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Pénzügy, exponenciális folyamat',
      intro: 'Az a) és a b) kérdés egy megtakarításról, a c) és a d) kérdés egy radioaktív anyagról szól.',
      items: [
        {
          id: 'a',
          prompt: r`Valaki tíz éven át minden év elején $200\,000$ Ft-ot tesz egy számlára, amelyen a pénz évente $6\%$-kal kamatozik. (A tőkésítés minden év végén történik.) Mennyi pénze lesz a tizedik év végén?`,
          points: 4,
          subtopic: 'e-hitel-megtakaritas',
          finals: [{ label: 'Az összeg:', value: 2794328.53, tol: 700, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Az első befizetés $10$-szer, az utolsó egyszer kamatozik, így a tizedik év végén az összeg

$$
200\,000\cdot\left(1{,}06+1{,}06^2+\dots+1{,}06^{10}\right)=200\,000\cdot1{,}06\cdot\frac{1{,}06^{10}-1}{0{,}06}\approx2\,794\,329\text{ Ft}.
$$`,
            rubric: [
              { text: r`Az egyes befizetések értéke: $200\,000\cdot1{,}06^k$.`, points: 1 },
              { text: 'Az összeg mértani sorozat első tíz tagjának összege, a kitevők helyesek.', points: 1 },
              { text: 'Az összegképlet helyes alkalmazása.', points: 1 },
              { text: r`$\approx2\,794\,329$ Ft (ésszerű kerekítéssel).`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Legalább hány forintot kellene minden év elején befizetni ahhoz, hogy ugyanilyen feltételekkel a tizedik év végére összegyűljön $5\,000\,000$ Ft? Válaszát ezer forintra felfelé kerekítve adja meg!`,
          points: 3,
          subtopic: 'e-hitel-megtakaritas',
          finals: [{ label: 'Az éves befizetés:', value: 358000, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Ha az éves befizetés $x$ Ft, akkor

$$
x\cdot1{,}06\cdot\frac{1{,}06^{10}-1}{0{,}06}=5\,000\,000,
$$

innen $x\approx357\,868$. Ezer forintra felfelé kerekítve legalább $358\,000$ Ft-ot kell befizetni.`,
            rubric: [
              { text: 'Az egyenlet helyes felírása.', points: 1 },
              { text: r`$x\approx357\,868$.`, points: 1 },
              { text: r`$358\,000$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Egy radioaktív anyag felezési ideje $8$ nap. Az anyag hány százaléka marad meg $30$ nap múlva?`,
          points: 3,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [{ label: 'A megmaradó rész:', value: 7.4325, tol: 0.07, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`$30$ nap alatt $\dfrac{30}{8}=3{,}75$ felezési idő telik el, ezért a megmaradó rész

$$
\left(\frac12\right)^{3{,}75}\approx0{,}0743,
$$

vagyis az anyag körülbelül $7{,}43\%$-a.`,
            rubric: [
              { text: r`A megmaradó hányad $\left(\frac12\right)^{t/8}$.`, points: 1 },
              { text: r`$t=30$ helyes behelyettesítése.`, points: 1 },
              { text: r`$\approx7{,}43\%$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Az előző kérdésben szereplő anyag mennyisége hány nap múlva csökken az eredeti $1\%$-ára?`,
          points: 3,
          subtopic: 'e-logaritmusos-egyenletek',
          finals: [{ label: 'Az eltelt idő:', value: 53.1508, tol: 0.2, suffix: 'nap' }],
          answer: {
            kind: 'self',
            solution: r`$\left(\dfrac12\right)^{\frac t8}=0{,}01$, azaz $2^{\frac t8}=100$. Innen $\dfrac t8=\log_2100\approx6{,}644$, tehát $t\approx53{,}2$ nap.`,
            rubric: [
              { text: 'Az egyenlet helyes felírása.', points: 1 },
              { text: r`$\frac t8=\log_2100$.`, points: 1 },
              { text: r`$t\approx53{,}2$ nap.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. rész ─────────────
    {
      badge: 'Parabola, érintő, integrál',
      intro: r`Adott az $y=x^2-4x+3$ egyenletű parabola és a rajta lévő $E(4;3)$ pont.`,
      items: [
        {
          id: 'a',
          prompt: 'Határozza meg a parabola fókuszpontjának koordinátáit és vezéregyenesének egyenletét!',
          points: 5,
          subtopic: 'e-parabola',
          answer: {
            kind: 'self',
            solution: r`Teljes négyzetté alakítva $y=(x-2)^2-1$, tehát a tengelypont $T(2;-1)$.

A parabola egyenlete $y+1=\dfrac{1}{2p}(x-2)^2$ alakú, ahol $\dfrac{1}{2p}=1$, tehát a paraméter $p=\dfrac12$.

A parabola felfelé nyílik, és a fókusz is, a vezéregyenes is $\dfrac p2=\dfrac14$ távolságra van a tengelyponttól. A fókusz $F\left(2;-\dfrac34\right)$, a vezéregyenes $y=-\dfrac54$.`,
            rubric: [
              { text: r`$y=(x-2)^2-1$.`, points: 1 },
              { text: r`A tengelypont $(2;-1)$.`, points: 1 },
              { text: r`$p=\frac12$.`, points: 1 },
              { text: r`$F\left(2;-\frac34\right)$.`, points: 1 },
              { text: r`A vezéregyenes: $y=-\frac54$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Írja fel a parabola $E$ pontbeli érintőjének egyenletét!`,
          points: 4,
          subtopic: 'e-derivalas',
          answer: {
            kind: 'self',
            solution: r`Az $f(x)=x^2-4x+3$ függvény deriváltja $f'(x)=2x-4$, így az érintő meredeksége $f'(4)=4$.

Az érintő átmegy az $E(4;3)$ ponton: $y-3=4(x-4)$, azaz $y=4x-13$.`,
            rubric: [
              { text: r`$f'(x)=2x-4$.`, points: 1 },
              { text: r`Az érintő meredeksége $f'(4)=4$.`, points: 1 },
              { text: r`Az $E$ ponton átmenő, $4$ meredekségű egyenes felírása.`, points: 1 },
              { text: r`$y=4x-13$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Számítsa ki a parabola, az $E$ pontbeli érintő és az $y$ tengely által határolt síkidom területét!`,
          points: 4,
          subtopic: 'e-integralas',
          finals: [{ label: 'A terület:', value: 64 / 3, tol: 0.05 }],
          solutionFigure: (
            <Plot
              x={[-2, 6]}
              y={[-14, 8]}
              unit={42}
              unitY={18}
              curves={[{ f: parabola }, { f: tangent, color: '#0284c7' }]}
              shade={{ f: parabola, g: tangent, from: 0, to: 4 }}
              points={[{ x: 4, y: 3, name: 'E', dx: -14, dy: -6 }]}
              label="a parabola, az érintő és a közrezárt síkidom (a két tengely beosztása különböző)"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`A parabola a $[0;4]$ intervallumon nincs az érintő alatt, mert $x^2-4x+3-(4x-13)=x^2-8x+16=(x-4)^2\ge0$. A terület

$$
\int_0^4\left(x^2-8x+16\right)dx=\left[\frac{x^3}{3}-4x^2+16x\right]_0^4=\frac{64}{3}-64+64=\frac{64}{3}\approx21{,}33.
$$`,
            rubric: [
              { text: r`A két függvény különbsége $x^2-8x+16$.`, points: 1 },
              { text: r`Az integrálás határai $0$ és $4$.`, points: 1 },
              { text: 'A primitív függvény helyes.', points: 1 },
              { text: r`$\frac{64}{3}\approx21{,}33$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A parabola melyik pontjában párhuzamos az érintő az $y=-2x+5$ egyenletű egyenessel?`,
          points: 3,
          subtopic: 'e-derivalas',
          finals: [
            { label: 'A pont első koordinátája:', value: 1 },
            { label: 'A pont második koordinátája:', value: 0 },
          ],
          answer: {
            kind: 'self',
            solution: r`Az érintő meredeksége $-2$, tehát $2x-4=-2$, innen $x=1$. A pont második koordinátája $1-4+3=0$, vagyis a keresett pont $(1;0)$.

(Az itteni érintő $y=-2x+2$, ez valóban párhuzamos a megadott egyenessel, és nem esik egybe vele.)`,
            rubric: [
              { text: r`Az érintő meredeksége $-2$.`, points: 1 },
              { text: r`$x=1$.`, points: 1 },
              { text: r`A pont $(1;0)$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sorozatok, határérték',
      intro: 'Az alábbi három kérdés egymástól független.',
      items: [
        {
          id: 'a',
          prompt: r`Négy valós szám közül az első három egy mértani sorozat, az utolsó három egy számtani sorozat három egymást követő tagja. A két szélső szám összege $32$, a két középső szám összege $24$. Határozza meg az összes ilyen számnégyest!`,
          points: 7,
          subtopic: 'e-vegyes-sorozatok',
          answer: {
            kind: 'self',
            solution: r`Legyen a harmadik szám $c$. Ekkor a második $24-c$, a negyedik a számtani sorozat miatt $2c-(24-c)=3c-24$, az első pedig $32-(3c-24)=56-3c$.

Az első három szám mértani sorozatot alkot, ezért

$$
(24-c)^2=c\,(56-3c),\qquad 4c^2-104c+576=0,\qquad c^2-26c+144=0.
$$

Innen $c=18$ vagy $c=8$.

- Ha $c=18$, a számok $2$, $6$, $18$, $30$.
- Ha $c=8$, a számok $32$, $16$, $8$, $0$.

Ellenőrzés: az első esetben $q=3$ és $d=12$, a másodikban $q=\dfrac12$ és $d=-8$; az összegek mindkétszer $32$ és $24$.`,
            rubric: [
              { text: r`A számok kifejezése egyetlen (vagy két) ismeretlennel a két összeg alapján.`, points: 1 },
              { text: 'A számtani sorozat tulajdonságának felhasználása.', points: 1 },
              { text: 'A mértani sorozat tulajdonságának felhasználása.', points: 1 },
              { text: r`Rendezett másodfokú egyenlet, pl. $c^2-26c+144=0$.`, points: 1 },
              { text: r`Az első számnégyes: $2,6,18,30$.`, points: 1 },
              { text: r`A második számnégyes: $32,16,8,0$.`, points: 1 },
              { text: 'Ellenőrzés a szöveg alapján.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Számítsa ki az $a_n=\dfrac{2n^2+3n}{5n^2-1}$ és a $b_n=\dfrac{3^{n+1}+2^n}{3^n+5}$ sorozat határértékét!`,
          points: 5,
          subtopic: 'e-hatarertek-folytonossag',
          finals: [
            { label: r`Az aₙ határértéke:`, value: 0.4 },
            { label: r`A bₙ határértéke:`, value: 3 },
          ],
          answer: {
            kind: 'self',
            solution: r`A számlálót és a nevezőt $n^2$-tel osztva

$$
a_n=\frac{2+\frac3n}{5-\frac1{n^2}}\to\frac25.
$$

A második sorozatnál $3^n$-nel osztunk:

$$
b_n=\frac{3+\left(\frac23\right)^n}{1+\frac{5}{3^n}}\to\frac{3+0}{1+0}=3,
$$

mert $\left(\dfrac23\right)^n\to0$ és $\dfrac{5}{3^n}\to0$.`,
            rubric: [
              { text: r`Osztás $n^2$-tel.`, points: 1 },
              { text: r`$a_n\to\frac25$.`, points: 1 },
              { text: r`Osztás $3^n$-nel.`, points: 1 },
              { text: r`$\left(\frac23\right)^n\to0$ felhasználása.`, points: 1 },
              { text: r`$b_n\to3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A $(c_n)$ sorozatban $c_1=10$, és $c_{n+1}=\dfrac{c_n}{2}+3$ minden $n$ pozitív egészre. Igazolja, hogy a $d_n=c_n-6$ sorozat mértani sorozat, majd adja meg a $(c_n)$ sorozat határértékét!`,
          points: 4,
          subtopic: 'e-sorozat-fogalma',
          finals: [{ label: 'A határérték:', value: 6 }],
          answer: {
            kind: 'self',
            solution: r`$$
d_{n+1}=c_{n+1}-6=\frac{c_n}{2}+3-6=\frac{c_n-6}{2}=\frac{d_n}{2}.
$$

Tehát $(d_n)$ mértani sorozat, hányadosa $\dfrac12$, első tagja $d_1=4$.

Ezért $c_n=6+4\cdot\left(\dfrac12\right)^{n-1}$. Mivel $\left(\dfrac12\right)^{n-1}\to0$, a határérték $6$.`,
            rubric: [
              { text: r`$d_{n+1}$ kifejezése $c_n$-nel.`, points: 1 },
              { text: r`$d_{n+1}=\frac{d_n}{2}$, tehát mértani sorozat.`, points: 1 },
              { text: r`$c_n=6+4\cdot\left(\frac12\right)^{n-1}$ vagy $d_n\to0$ indoklással.`, points: 1 },
              { text: r`A határérték $6$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Statisztika, várható érték',
      intro: r`Egy kávépörkölő üzem $500$ grammos csomagokat tölt, és nyereményjátékot is szervez.`,
      items: [
        {
          id: 'a',
          prompt: r`Minden $100$ csomagból $1$ csomagban $10\,000$ Ft-os, $4$ csomagban $2500$ Ft-os, $15$ csomagban $1000$ Ft-os vásárlási utalvány van, a többiben nincs utalvány. Mennyi egy véletlenszerűen választott csomagban lévő utalvány értékének várható értéke?`,
          points: 3,
          subtopic: 'e-varhato-ertek-geometriai',
          finals: [{ label: 'A várható érték:', value: 350, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`$$
0{,}01\cdot10\,000+0{,}04\cdot2500+0{,}15\cdot1000+0{,}8\cdot0=100+100+150=350\text{ Ft}.
$$`,
            rubric: [
              { text: r`A valószínűségek: $0{,}01$; $0{,}04$; $0{,}15$ (és $0{,}8$).`, points: 1 },
              { text: 'A várható érték helyes felírása.', points: 1 },
              { text: r`$350$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy dobozban $100$ csomag van, az a) kérdésben leírt összetételben. Valaki két csomagot vesz ki véletlenszerűen a dobozból. Mekkora a valószínűsége, hogy legalább az egyikben van utalvány?`,
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 0.36162, tol: 0.0021 }],
          answer: {
            kind: 'self',
            solution: r`Az utalvány nélküli csomagok száma $100-20=80$. A komplementer esemény az, hogy egyik csomagban sincs utalvány:

$$
1-\frac{\binom{80}{2}}{\binom{100}{2}}=1-\frac{3160}{4950}\approx0{,}362.
$$`,
            rubric: [
              { text: 'A komplementer esemény felismerése (vagy teljes esetszétválasztás).', points: 1 },
              { text: r`$\frac{\binom{80}{2}}{\binom{100}{2}}$ helyes felírása.`, points: 1 },
              { text: r`$\approx0{,}362$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A töltőgép ellenőrzéséhez lemérték $20$ csomag tömegét. Az eredmény: $2$ csomag $496$ g, $5$ csomag $498$ g, $6$ csomag $500$ g, $4$ csomag $502$ g és $3$ csomag $504$ g. Számítsa ki a mért tömegek átlagát és szórását!`,
          points: 4,
          subtopic: 'e-kozepertekek-szoras',
          finals: [
            { label: 'Az átlag:', value: 500.1, suffix: 'g' },
            { label: 'A szórás:', value: 2.4062, tol: 0.0063, suffix: 'g' },
          ],
          answer: {
            kind: 'self',
            solution: r`Az $500$ grammtól való eltérések összege $2\cdot(-4)+5\cdot(-2)+4\cdot2+3\cdot4=2$, ezért az átlag $500+\dfrac{2}{20}=500{,}1$ g.

Az átlagtól való eltérések négyzetének átlaga

$$
\frac{2\cdot4{,}1^2+5\cdot2{,}1^2+6\cdot0{,}1^2+4\cdot1{,}9^2+3\cdot3{,}9^2}{20}=\frac{115{,}8}{20}=5{,}79,
$$

a szórás $\sqrt{5{,}79}\approx2{,}41$ g.`,
            rubric: [
              { text: 'A súlyozott átlag helyes felírása.', points: 1 },
              { text: r`Az átlag $500{,}1$ g.`, points: 1 },
              { text: 'A szórás helyes felírása.', points: 1 },
              { text: r`A szórás $\approx2{,}41$ g.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Egy csomag $3\%$ valószínűséggel sérült, a többi csomagtól függetlenül. Mekkora a valószínűsége, hogy $40$ csomag között legfeljebb egy sérült van?`,
          points: 3,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A valószínűség:', value: 0.66154, tol: 0.0021 }],
          answer: {
            kind: 'self',
            solution: r`Binomiális eloszlással, $n=40$, $p=0{,}03$:

$$
0{,}97^{40}+\binom{40}{1}\cdot0{,}03\cdot0{,}97^{39}\approx0{,}2957+0{,}3658\approx0{,}662.
$$`,
            rubric: [
              { text: r`$P(0)=0{,}97^{40}$.`, points: 1 },
              { text: r`$P(1)=40\cdot0{,}03\cdot0{,}97^{39}$.`, points: 1 },
              { text: r`Összesen $\approx0{,}662$.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`Legalább hány csomagot kell megvizsgálni ahhoz, hogy legalább $90\%$ valószínűséggel legyen közöttük sérült?`,
          points: 3,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A csomagok száma:', value: 76 }],
          answer: {
            kind: 'self',
            solution: r`Annak valószínűsége, hogy $n$ csomag között nincs sérült, $0{,}97^n$. A feltétel $1-0{,}97^n\ge0{,}9$, azaz $0{,}97^n\le0{,}1$.

Mindkét oldal logaritmusát véve $n\cdot\lg0{,}97\le\lg0{,}1$. Mivel $\lg0{,}97<0$, ezért $n\ge\dfrac{\lg0{,}1}{\lg0{,}97}\approx75{,}6$. Legalább $76$ csomagot kell megvizsgálni.`,
            rubric: [
              { text: r`$1-0{,}97^n\ge0{,}9$.`, points: 1 },
              { text: r`$n\ge75{,}6$ (az egyenlőtlenség iránya is helyes).`, points: 1 },
              { text: r`$76$ csomag.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Térgeometria',
      intro: r`Az $ABCDEFGH$ egyenes hasáb alaplapja az $ABCD$ négyzet, amelynek oldala $6$ cm. A hasáb magassága $8$ cm, oldalélei $AE$, $BF$, $CG$ és $DH$.`,
      figure: <PrismPlaneFigure />,
      items: [
        {
          id: 'a',
          prompt: r`Számítsa ki az $AG$ testátló hosszát és az alaplappal bezárt szögét!`,
          points: 4,
          subtopic: 'e-hasab-henger',
          finals: [
            { label: 'AG =', value: 11.6619, tol: 0.04, suffix: 'cm' },
            { label: 'A szög:', value: 43.3139, tol: 0.12, suffix: '°' },
          ],
          answer: {
            kind: 'self',
            solution: r`Az alaplap átlója $AC=6\sqrt2\approx8{,}49$ cm. Az $ACG$ háromszög $C$-nél derékszögű, ezért

$$
AG=\sqrt{(6\sqrt2)^2+8^2}=\sqrt{136}\approx11{,}66\text{ cm}.
$$

A testátló merőleges vetülete az alaplapon $AC$, így a keresett szögre $\operatorname{tg}\varphi=\dfrac{8}{6\sqrt2}$, tehát $\varphi\approx43{,}3^\circ$.`,
            rubric: [
              { text: r`$AC=6\sqrt2$ cm.`, points: 1 },
              { text: r`$AG\approx11{,}66$ cm.`, points: 1 },
              { text: r`A keresett szög $GAC\sphericalangle$.`, points: 1 },
              { text: r`$\approx43{,}3^\circ$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Mekkora szöget zár be a $BDE$ sík az alaplap síkjával?`,
          points: 4,
          subtopic: 'e-terelemek',
          finals: [{ label: 'A szög:', value: 62.0616, tol: 0.12, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`A két sík metszésvonala $BD$. Legyen $O$ a $BD$ szakasz felezőpontja. Mivel $AB=AD$ és $EB=ED$, az $AO$ és az $EO$ szakasz is merőleges $BD$-re, ezért a két sík szöge $AOE\sphericalangle$.

$AO=3\sqrt2$ cm, $AE=8$ cm, és $EAO\sphericalangle=90^\circ$, így $\operatorname{tg}AOE\sphericalangle=\dfrac{8}{3\sqrt2}$, tehát a szög $\approx62{,}1^\circ$.`,
            rubric: [
              { text: r`A keresett szög $AOE\sphericalangle$, ahol $O$ a $BD$ felezőpontja.`, points: 1 },
              { text: 'Ennek indoklása (merőlegesség a metszésvonalra).', points: 1 },
              { text: r`$AO=3\sqrt2$ cm és a tangens felírása.`, points: 1 },
              { text: r`$\approx62{,}1^\circ$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Milyen messze van az $A$ csúcs a $BDE$ síktól?`,
          points: 5,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A távolság:', value: 3.7482, tol: 0.03, suffix: 'cm' }],
          answer: {
            kind: 'self',
            solution: r`Az $ABDE$ tetraéder térfogata, ha alaplapja az $ABD$ háromszög: $V=\dfrac13\cdot\dfrac{6\cdot6}{2}\cdot8=48\text{ cm}^3$.

A $BDE$ háromszögben $BD=6\sqrt2$, a hozzá tartozó magasság $EO=\sqrt{8^2+(3\sqrt2)^2}=\sqrt{82}$, ezért a területe $\dfrac{6\sqrt2\cdot\sqrt{82}}{2}\approx38{,}42\text{ cm}^2$.

Ugyanaz a térfogat a $BDE$ lappal számolva $48=\dfrac{38{,}42\cdot d}{3}$, innen $d\approx3{,}75$ cm.

(Más út: az $AOE$ derékszögű háromszög átfogóhoz tartozó magassága $\dfrac{8\cdot3\sqrt2}{\sqrt{82}}\approx3{,}75$.)`,
            rubric: [
              { text: r`Célravezető gondolat: a tetraéder térfogata kétféleképpen, vagy az $AOE$ háromszög magassága.`, points: 1 },
              { text: r`$V=48\text{ cm}^3$ (vagy annak indoklása, hogy a magasság merőleges a síkra).`, points: 1 },
              { text: r`$EO=\sqrt{82}$ cm.`, points: 1 },
              { text: r`A távolságot meghatározó egyenlet helyes felírása.`, points: 1 },
              { text: r`$\approx3{,}75$ cm.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Mekkora szöget zár be az $AH$ és a $BE$ kitérő egyenes?`,
          points: 3,
          subtopic: 'e-terelemek',
          finals: [{ label: 'A szög:', value: 50.2082, tol: 0.12, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`Az $AH$ egyenes párhuzamos a $BG$ egyenessel, ezért a keresett szög megegyezik az $EBG$ szöggel (ha az nem tompaszög).

$BE=BG=\sqrt{6^2+8^2}=10$ cm és $EG=6\sqrt2$ cm. Koszinusztétellel

$$
\cos EBG\sphericalangle=\frac{10^2+10^2-72}{2\cdot10\cdot10}=0{,}64,
$$

tehát a szög $\approx50{,}2^\circ$.`,
            rubric: [
              { text: r`Párhuzamos eltolás: a szög megegyezik pl. $EBG\sphericalangle$-gel (vagy vektorok felírása).`, points: 1 },
              { text: r`A koszinusz értéke $0{,}64$.`, points: 1 },
              { text: r`$\approx50{,}2^\circ$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Számelmélet, bizonyítás',
      intro: 'Az alábbi négy kérdés egymástól független.',
      items: [
        {
          id: 'a',
          prompt: r`Bizonyítsa be, hogy négy egymást követő pozitív egész szám szorzatánál $1$-gyel nagyobb szám mindig négyzetszám!`,
          points: 4,
          subtopic: 'e-bizonyitas',
          answer: {
            kind: 'self',
            solution: r`Legyen a legkisebb szám $n$. Párosítsuk a tényezőket:

$$
n(n+3)\cdot(n+1)(n+2)+1=(n^2+3n)(n^2+3n+2)+1.
$$

Az $a=n^2+3n$ jelöléssel ez $a(a+2)+1=a^2+2a+1=(a+1)^2$.

A kifejezés tehát $(n^2+3n+1)^2$, ami egy egész szám négyzete.`,
            rubric: [
              { text: r`A kifejezés felírása: $n(n+1)(n+2)(n+3)+1$.`, points: 1 },
              { text: 'Célravezető párosítás vagy helyes beszorzás.', points: 1 },
              { text: r`Teljes négyzet: $(n^2+3n+1)^2$.`, points: 1 },
              { text: r`Következtetés: $n^2+3n+1$ egész, ezért a szám négyzetszám.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Mely $n$ pozitív egész számokra lesz az $\dfrac{n+14}{n+2}$ tört értéke egész szám?`,
          points: 4,
          subtopic: 'e-oszthatosag',
          answer: {
            kind: 'self',
            solution: r`$\dfrac{n+14}{n+2}=1+\dfrac{12}{n+2}$, ez pontosan akkor egész, ha $n+2$ osztója a $12$-nek.

Mivel $n\ge1$, ezért $n+2\ge3$, vagyis $n+2$ lehetséges értékei $3$, $4$, $6$ és $12$.

A megfelelő számok: $n=1$, $2$, $4$ és $10$.`,
            rubric: [
              { text: r`$1+\frac{12}{n+2}$ alak.`, points: 1 },
              { text: r`$n+2$ osztója a $12$-nek.`, points: 1 },
              { text: r`$n+2\ge3$, a lehetséges értékek $3,4,6,12$.`, points: 1 },
              { text: r`$n=1,2,4,10$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Oldja meg az $xy-3x-2y=1$ egyenletet az egész számpárok halmazán!`,
          points: 4,
          subtopic: 'e-oszthatosag',
          answer: {
            kind: 'self',
            solution: r`Mindkét oldalhoz $6$-ot adva szorzattá alakíthatunk: $(x-2)(y-3)=7$.

A $7$ négyféleképpen írható fel két egész szám szorzataként (a sorrend is számít):

| $x-2$ | $y-3$ | $(x;y)$ |
|---|---|---|
| $1$ | $7$ | $(3;10)$ |
| $7$ | $1$ | $(9;4)$ |
| $-1$ | $-7$ | $(1;-4)$ |
| $-7$ | $-1$ | $(-5;2)$ |

Ez a négy számpár a megoldás.`,
            rubric: [
              { text: r`$(x-2)(y-3)=7$.`, points: 2 },
              { text: r`A pozitív tényezőkből $(3;10)$ és $(9;4)$.`, points: 1 },
              { text: r`A negatív tényezőkből $(1;-4)$ és $(-5;2)$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Bizonyítsa be, hogy a $\sqrt3$ irracionális szám!`,
          points: 4,
          subtopic: 'e-valos-szamok',
          answer: {
            kind: 'self',
            solution: r`Indirekt módon tegyük fel, hogy $\sqrt3=\dfrac ab$, ahol $a$ és $b$ relatív prím pozitív egészek. Ekkor $a^2=3b^2$, tehát $a^2$ osztható $3$-mal.

Mivel a $3$ prímszám, ezért $a$ is osztható $3$-mal: $a=3k$. Behelyettesítve $9k^2=3b^2$, azaz $b^2=3k^2$, így $b$ is osztható $3$-mal.

Ez ellentmond annak, hogy $a$ és $b$ relatív prím. A $\sqrt3$ tehát irracionális.`,
            rubric: [
              { text: r`Indirekt feltevés: $\sqrt3=\frac ab$, ahol $a$ és $b$ relatív prím.`, points: 1 },
              { text: r`$a^2=3b^2$, ezért $a$ osztható $3$-mal.`, points: 1 },
              { text: r`$b$ is osztható $3$-mal.`, points: 1 },
              { text: 'Ellentmondás, a következtetés kimondása.', points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
