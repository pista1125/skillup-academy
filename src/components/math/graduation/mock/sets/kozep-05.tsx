import type { GradMockExam } from '../types';
import { BoxPlots, OctagonFigure, Plot, PoolFigure } from '../figures';

const r = String.raw;
const BOX_A = { name: 'A', min: 12, q1: 20, med: 27, q3: 34, max: 45 };
const BOX_B = { name: 'B', min: 15, q1: 23, med: 29, q3: 37, max: 47 };

/** 5. próbaérettségi, középszint. Saját feladatok; szerkezet: 12 rövid (30 pont) + 3 (36 pont) + 3 × 17 pont. */
export const kozep5: GradMockExam = {
  level: 'kozep',
  index: 5,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Részhalmazok',
      intro: r`Hány részhalmaza van a $H=\{2;3;5;7;11\}$ halmaznak?`,
      items: [
        {
          id: '',
          prefix: 'A részhalmazok száma:',
          points: 2,
          subtopic: 'e-halmazmuveletek',
          answer: { kind: 'number', value: 32 },
          explain: r`Minden elemről külön dönthetünk, hogy benne legyen-e a részhalmazban: $2^5=32$. (Az üres halmaz és maga $H$ is részhalmaz.)`,
        },
      ],
    },
    {
      badge: 'Normálalak',
      intro: r`A $(6\cdot10^7)\cdot(4\cdot10^{-3})$ szorzat normálalakja $a\cdot10^k$.`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg az $a$ értékét!`,
          prefix: 'a =',
          points: 1,
          subtopic: 'e-normalalak-kerekites',
          answer: { kind: 'number', value: 2.4 },
          explain: r`$6\cdot4\cdot10^{7-3}=24\cdot10^4=2{,}4\cdot10^5$, ezért $a=2{,}4$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg a $k$ értékét!`,
          prefix: 'k =',
          points: 1,
          subtopic: 'e-normalalak-kerekites',
          answer: { kind: 'number', value: 5 },
          explain: r`$24\cdot10^4=2{,}4\cdot10\cdot10^4=2{,}4\cdot10^5$.`,
        },
      ],
    },
    {
      badge: 'Medián, módusz',
      intro: r`Hét adat: $4$; $9$; $7$; $4$; $6$; $12$; $10$.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg az adatok mediánját!',
          points: 1,
          subtopic: 'e-kozepertekek-szoras',
          answer: { kind: 'number', value: 7 },
          explain: r`Rendezve: $4,4,6,7,9,10,12$. A középső (negyedik) adat a $7$.`,
        },
        {
          id: 'b',
          prompt: 'Adja meg az adatok móduszát!',
          points: 1,
          subtopic: 'e-kozepertekek-szoras',
          answer: { kind: 'number', value: 4 },
          explain: r`A leggyakoribb adat a $4$, ez kétszer fordul elő.`,
        },
      ],
    },
    {
      badge: 'Gráfok',
      intro: r`Egy társaság minden tagja pontosan $4$ másik tagot ismer (az ismeretségek kölcsönösek). A társaságban összesen $14$ ismeretség van. Hány tagú a társaság?`,
      items: [
        {
          id: '',
          suffix: 'tagú',
          points: 2,
          subtopic: 'e-grafok',
          answer: { kind: 'number', value: 7 },
          explain: r`Az ismeretségi gráfban a fokszámok összege az élek számának kétszerese: $4n=2\cdot14=28$, ezért $n=7$.`,
        },
      ],
    },
    {
      badge: 'Hasonlóság',
      intro: r`Egy háromszög oldalai $6$ cm, $8$ cm és $12$ cm hosszúak. Egy hozzá hasonló háromszög kerülete $39$ cm. Hány centiméter hosszú a hasonló háromszög leghosszabb oldala?`,
      items: [
        {
          id: '',
          suffix: 'cm',
          points: 2,
          subtopic: 'e-hasonlosag',
          answer: { kind: 'number', value: 18 },
          explain: r`Az eredeti kerület $26$ cm, a hasonlóság aránya $39:26=1{,}5$, a leghosszabb oldal $1{,}5\cdot12=18$ cm.`,
        },
      ],
    },
    {
      badge: 'Igaz vagy hamis?',
      intro: 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!',
      items: [
        {
          id: 'a',
          prompt: 'Minden pozitív négyzetszámnak páratlan sok pozitív osztója van.',
          points: 1,
          subtopic: 'e-oszthatosag',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: r`Az osztók párokba állíthatók úgy, hogy a pár szorzata a szám legyen; négyzetszámnál a négyzetgyök önmaga párja. Például a $9$ osztói: $1,3,9$.`,
        },
        {
          id: 'b',
          prompt: 'Ha egy négyszög átlói merőlegesek egymásra, akkor a négyszög rombusz.',
          points: 1,
          subtopic: 'e-negyszogek-sokszogek',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: 'Ellenpélda egy olyan deltoid, amelynek a szomszédos oldalai nem mind egyenlők.',
        },
        {
          id: 'c',
          prompt: r`Van olyan $x$ valós szám, amelyre $x^2<x$.`,
          points: 1,
          subtopic: 'e-logika',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: r`Például $x=\dfrac12$ esetén $x^2=\dfrac14<\dfrac12$.`,
        },
      ],
    },
    {
      badge: 'Függvény grafikonja',
      intro: 'Az ábrán egy, a valós számok halmazán értelmezett másodfokú függvény grafikonjának egy részlete látható. Melyik a függvény hozzárendelési szabálya?',
      figure: <Plot x={[-6, 3]} y={[-4, 4]} curves={[{ f: (x) => (x + 2) ** 2 - 3 }]} label="egy másodfokú függvény grafikonja" />,
      items: [
        {
          id: '',
          points: 2,
          subtopic: 'e-fuggvenytranszformaciok',
          answer: { kind: 'choice', options: [r`$x\mapsto(x-2)^2-3$`, r`$x\mapsto(x+3)^2-2$`, r`$x\mapsto(x-3)^2+2$`, r`$x\mapsto(x+2)^2-3$`], correct: 3 },
          explain: r`A parabola tengelypontja $(-2;-3)$: az $x^2$ grafikonját $2$ egységgel balra, $3$ egységgel lefelé toltuk el.`,
        },
      ],
    },
    {
      badge: 'Vektorok',
      intro: r`Adott az $\mathbf{a}(3;-1)$ és a $\mathbf{b}(-2;5)$ vektor.`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg a $2\mathbf{a}+\mathbf{b}$ vektor koordinátáit!`,
          points: 2,
          subtopic: 'e-vektorok',
          answer: { kind: 'point', x: 4, y: 3 },
          explain: r`$2\mathbf{a}=(6;-2)$, ezért $2\mathbf{a}+\mathbf{b}=(6-2;\,-2+5)=(4;3)$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg a $2\mathbf{a}+\mathbf{b}$ vektor hosszát!`,
          points: 1,
          subtopic: 'e-vektorok',
          answer: { kind: 'number', value: 5 },
          explain: r`$\sqrt{4^2+3^2}=5$.`,
        },
      ],
    },
    {
      badge: 'Egyenes',
      intro: r`Egy egyenes egyenlete $3x+4y=24$.`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg az egyenes és az $x$ tengely metszéspontjának koordinátáit!`,
          points: 1,
          subtopic: 'e-egyenes-egyenlete',
          answer: { kind: 'point', x: 8, y: 0 },
          explain: r`Az $x$ tengelyen $y=0$, ezért $3x=24$, $x=8$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg az egyenes és az $y$ tengely metszéspontjának koordinátáit!`,
          points: 1,
          subtopic: 'e-egyenes-egyenlete',
          answer: { kind: 'point', x: 0, y: 6 },
          explain: r`Az $y$ tengelyen $x=0$, ezért $4y=24$, $y=6$.`,
        },
      ],
    },
    {
      badge: 'Gömb',
      intro: r`Egy gömb felszíne $144\pi\text{ cm}^2$. Hány köbcentiméter a gömb térfogata? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-gomb-osszetett-testek',
          finals: [{ label: 'A térfogat:', value: 904.78, tol: 0.8, suffix: 'cm³' }],
          answer: {
            kind: 'self',
            solution: r`$4r^2\pi=144\pi$, innen $r^2=36$, $r=6$ cm.

A térfogat $\dfrac{4\cdot6^3\pi}{3}=288\pi\approx904{,}8\text{ cm}^3$.`,
            rubric: [
              { text: r`A $4r^2\pi=144\pi$ egyenlet felírása.`, points: 1 },
              { text: r`$r=6$ cm.`, points: 1 },
              { text: r`$V=288\pi\approx904{,}8\text{ cm}^3$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Szöveges feladat',
      intro: r`Egy apa $38$, a fia $8$ éves. Hány év múlva lesz az apa háromszor annyi idős, mint a fia? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-elsofoku-egyenletek',
          finals: [{ label: 'Az eltelt idő:', value: 7, suffix: 'év' }],
          answer: {
            kind: 'self',
            solution: r`$x$ év múlva az apa $38+x$, a fia $8+x$ éves lesz: $38+x=3(8+x)$.

Innen $38+x=24+3x$, azaz $2x=14$, $x=7$.

Ellenőrzés: $7$ év múlva az apa $45$, a fia $15$ éves lesz, és $45=3\cdot15$.`,
            rubric: [
              { text: r`A $38+x=3(8+x)$ egyenlet felírása.`, points: 1 },
              { text: r`$x=7$.`, points: 1 },
              { text: 'Ellenőrzés a szöveg alapján.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Valószínűség',
      intro: 'Egy szabályos pénzérmét négyszer egymás után feldobunk. Mekkora a valószínűsége, hogy pontosan két fejet dobunk? Megoldását részletezze!',
      items: [
        {
          id: '',
          points: 4,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 0.375, tol: 0.0051 }],
          answer: {
            kind: 'self',
            solution: r`A négy dobásnak $2^4=16$ egyenlően valószínű kimenetele van.

A két fej helyét $\dbinom42=6$-féleképpen választhatjuk ki (FFII, FIFI, FIIF, IFFI, IFIF, IIFF).

A valószínűség $\dfrac{6}{16}=0{,}375$.`,
            rubric: [
              { text: r`Az összes eset száma $16$.`, points: 1 },
              { text: 'A kedvező esetek helyes megszámlálási módja (kombináció vagy felsorolás).', points: 1 },
              { text: r`A kedvező esetek száma $6$.`, points: 1 },
              { text: r`A valószínűség $0{,}375$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. A rész ─────────────
    {
      badge: 'Egyenlet, egyenlőtlenségek',
      intro: 'Oldja meg az alábbi feladatokat a valós számok halmazán!',
      items: [
        {
          id: 'a',
          prompt: r`$2^{x+2}+2^x=40$`,
          points: 4,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [{ label: 'x =', value: 3 }],
          answer: {
            kind: 'self',
            solution: r`$2^{x+2}=4\cdot2^x$, ezért $4\cdot2^x+2^x=40$, azaz $5\cdot2^x=40$.

Innen $2^x=8=2^3$. Az exponenciális függvény szigorúan monoton, ezért $x=3$.

Ellenőrzés: $2^5+2^3=32+8=40$.`,
            rubric: [
              { text: r`$2^{x+2}=4\cdot2^x$.`, points: 1 },
              { text: r`$2^x=8$.`, points: 1 },
              { text: r`$x=3$.`, points: 1 },
              { text: 'Ellenőrzés vagy hivatkozás a monotonitásra.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$\left(\dfrac13\right)^{2x-5}\ge27$`,
          points: 4,
          subtopic: 'e-exponencialis-egyenletek',
          answer: {
            kind: 'self',
            solution: r`$\left(\dfrac13\right)^{2x-5}=3^{5-2x}$ és $27=3^3$, ezért $3^{5-2x}\ge3^3$.

A $3$-as alapú exponenciális függvény szigorúan növekvő, ezért $5-2x\ge3$, ahonnan $x\le1$.

(Ha $\frac13$-os alappal dolgozunk, a függvény szigorúan csökkenő, így a kitevőkre áttérve a reláció megfordul: $2x-5\le-3$.)`,
            rubric: [
              { text: 'Mindkét oldal felírása azonos alapú hatványként.', points: 1 },
              { text: r`A kitevőkre helyes irányú egyenlőtlenség, pl. $5-2x\ge3$.`, points: 1 },
              { text: 'Indoklás a függvény monotonitásával.', points: 1 },
              { text: r`$x\le1$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Hány olyan egész szám van, amely az $x^2+x-6\le0$ egyenlőtlenségnek és a b) feladat egyenlőtlenségének is megoldása?`,
          points: 3,
          subtopic: 'e-masodfoku-egyenlotlenseg',
          finals: [{ label: 'Az egész számok száma:', value: 5 }],
          answer: {
            kind: 'self',
            solution: r`Az $x^2+x-6=0$ egyenlet gyökei $-3$ és $2$. A főegyüttható pozitív, ezért az egyenlőtlenség megoldása $-3\le x\le2$.

Az $x\le1$ feltétellel együtt $-3\le x\le1$. Az egész számok: $-3,-2,-1,0,1$, ez $5$ szám.`,
            rubric: [
              { text: r`A gyökök $-3$ és $2$.`, points: 1 },
              { text: r`A megoldás $-3\le x\le2$ (hivatkozás a parabola állására).`, points: 1 },
              { text: r`A közös egész megoldások száma $5$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sorozatok',
      intro: r`Három szám egy számtani sorozat három egymást követő tagja, összegük $36$. Ha a harmadik számot $2$-vel megnöveljük, egy mértani sorozat három egymást követő tagját kapjuk.`,
      items: [
        {
          id: 'a',
          prompt: 'Határozza meg a három eredeti számot! Adja meg az összes lehetőséget!',
          points: 7,
          subtopic: 'e-szamtani-sorozat',
          // a beviteli mezők nem árulhatják el, hogy két megoldás van
          finals: [{ label: 'A középső szám:', value: 12 }],
          answer: {
            kind: 'self',
            solution: r`Legyen a három szám $12-d$, $12$, $12+d$, hiszen összegük a középső háromszorosa, így a középső szám $36:3=12$.

A mértani sorozat tagjai $12-d$, $12$, $14+d$. A középső tag négyzete a két szélső szorzata:

$$
(12-d)(14+d)=144.
$$

Felbontva $168-2d-d^2=144$, azaz $d^2+2d-24=0$. A gyökök $d=4$ és $d=-6$.

- Ha $d=4$, a számok $8$, $12$, $16$; a mértani sorozat $8$, $12$, $18$ ($q=1{,}5$).
- Ha $d=-6$, a számok $18$, $12$, $6$; a mértani sorozat $18$, $12$, $8$ ($q=\frac23$).

Mindkét számhármas megfelel a feltételeknek.`,
            rubric: [
              { text: r`A középső szám $12$.`, points: 1 },
              { text: r`A számok felírása egy ismeretlennel: $12-d$, $12$, $12+d$.`, points: 1 },
              { text: r`A $(12-d)(14+d)=144$ egyenlet.`, points: 1 },
              { text: r`Nullára rendezve $d^2+2d-24=0$.`, points: 1 },
              { text: r`$d=4$ és $d=-6$.`, points: 1 },
              { text: r`A két számhármas: $8,12,16$ és $18,12,6$.`, points: 1 },
              { text: 'Ellenőrzés a szöveg alapján.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy számtani sorozat első tagja $8$, differenciája $4$. Legkevesebb hány tagot kell összeadni a sorozat elejétől kezdve, hogy az összeg nagyobb legyen $1000$-nél?`,
          points: 5,
          subtopic: 'e-szamtani-sorozat',
          finals: [{ label: 'A tagok száma:', value: 21 }],
          answer: {
            kind: 'self',
            solution: r`Az első $n$ tag összege $S_n=\dfrac{2\cdot8+(n-1)\cdot4}{2}\cdot n=2n^2+6n$.

A $2n^2+6n>1000$ egyenlőtlenségből $n^2+3n-500>0$. A megfelelő egyenlet pozitív gyöke

$$
n=\frac{-3+\sqrt{2009}}{2}\approx20{,}9.
$$

Mivel $n$ pozitív egész, legalább $21$ tagot kell összeadni. (Ellenőrzés: $S_{20}=920$ és $S_{21}=1008$.)`,
            rubric: [
              { text: r`Az összegképlet helyes felírása: $S_n=2n^2+6n$.`, points: 1 },
              { text: r`A $2n^2+6n>1000$ egyenlőtlenség (vagy a megfelelő egyenlet).`, points: 1 },
              { text: r`A pozitív gyök $\approx20{,}9$ (vagy $S_{20}$ és $S_{21}$ kiszámítása).`, points: 2 },
              { text: r`Válasz: $21$ tagot.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sokszög, körcikk',
      intro: r`Egy tér közepén szabályos nyolcszög alakú szökőkút áll. A nyolcszög köré írt kör sugara $5$ m.`,
      figure: <OctagonFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki a nyolcszög területét!',
          points: 4,
          subtopic: 'e-kerulet-terulet',
          finals: [{ label: 'A terület:', value: 70.71, tol: 0.3, suffix: 'm²' }],
          answer: {
            kind: 'self',
            solution: r`A középpontból a csúcsokhoz húzott sugarak a nyolcszöget $8$ egybevágó egyenlő szárú háromszögre bontják. Ezek szára $5$ m, szárszöge $360^\circ:8=45^\circ$.

A terület

$$
8\cdot\frac{5\cdot5\cdot\sin45^\circ}{2}\approx70{,}7\text{ m}^2.
$$`,
            rubric: [
              { text: r`Felbontás $8$ egybevágó háromszögre.`, points: 1 },
              { text: r`A szárszög $45^\circ$.`, points: 1 },
              { text: r`Egy háromszög területe $\approx8{,}84\text{ m}^2$.`, points: 1 },
              { text: r`A nyolcszög területe $\approx70{,}7\text{ m}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hány méter a nyolcszög kerülete?',
          points: 3,
          subtopic: 'e-derekszogu-haromszog',
          finals: [{ label: 'A kerület:', value: 30.615, tol: 0.12, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`Az egyenlő szárú háromszöget a magassága két derékszögű háromszögre bontja, ezek átfogója $5$ m, egyik szöge $22{,}5^\circ$.

A nyolcszög oldala $2\cdot5\cdot\sin22{,}5^\circ\approx3{,}83$ m, a kerülete $8\cdot3{,}83\approx30{,}6$ m.`,
            rubric: [
              { text: r`A megfelelő derékszögű háromszög a $22{,}5^\circ$-os szöggel (vagy a koszinusztétel felírása).`, points: 1 },
              { text: r`Az oldal $\approx3{,}83$ m.`, points: 1 },
              { text: r`A kerület $\approx30{,}6$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Hány átlója van egy konvex nyolcszögnek?',
          points: 2,
          subtopic: 'e-negyszogek-sokszogek',
          finals: [{ label: 'Az átlók száma:', value: 20 }],
          answer: {
            kind: 'self',
            solution: r`Egy csúcsból $8-3=5$ átló indul. Minden átlót két csúcsnál számolunk, ezért az átlók száma $\dfrac{8\cdot5}{2}=20$.`,
            rubric: [
              { text: r`Egy csúcsból $5$ átló indul (vagy a képlet helyes felírása).`, points: 1 },
              { text: r`$20$ átló.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A tér egyik sarkában körcikk alakú virágágyás van, amelynek sugara $6$ m, középponti szöge $135^\circ$. Hány négyzetméter a virágágyás területe, és hány méter hosszú szegély kell a teljes körbekerítéséhez?`,
          points: 4,
          subtopic: 'e-kor',
          finals: [
            { label: 'A terület:', value: 42.41, tol: 0.1, suffix: 'm²' },
            { label: 'A szegély hossza:', value: 26.137, tol: 0.05, suffix: 'm' },
          ],
          answer: {
            kind: 'self',
            solution: r`A körcikk a teljes kör $\dfrac{135}{360}=\dfrac38$ része.

A terület $\dfrac38\cdot6^2\pi=13{,}5\pi\approx42{,}4\text{ m}^2$.

Az ív hossza $\dfrac38\cdot2\cdot6\pi=4{,}5\pi\approx14{,}1$ m. A szegélyhez a két sugár is hozzátartozik: $14{,}1+2\cdot6=26{,}1$ m.`,
            rubric: [
              { text: r`A körcikk a kör $\frac38$ része (vagy a megfelelő képlet).`, points: 1 },
              { text: r`A terület $\approx42{,}4\text{ m}^2$.`, points: 1 },
              { text: r`Az ív hossza $\approx14{,}1$ m.`, points: 1 },
              { text: r`A szegély $\approx26{,}1$ m (a két sugárral együtt).`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. B rész ─────────────
    {
      badge: 'Hasáb, arányosság, százalék',
      intro: r`Egy úszómedence hossza $25$ m, szélessége $12$ m. A medence alja egyenletesen lejt: a víz mélysége az egyik végén $1{,}2$ m, a másik végén $2$ m, amikor a medence színültig van.`,
      figure: <PoolFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Hány köbméter víz van a színültig töltött medencében?',
          points: 4,
          subtopic: 'e-hasab-henger',
          finals: [{ label: 'A térfogat:', value: 480, suffix: 'm³' }],
          answer: {
            kind: 'self',
            solution: r`A víz egyenes hasáb alakú: az alaplapja a medence oldalfala, egy derékszögű trapéz, a magassága a medence $12$ m-es szélessége.

A trapéz területe $\dfrac{1{,}2+2}{2}\cdot25=40\text{ m}^2$, a térfogat $40\cdot12=480\text{ m}^3$.`,
            rubric: [
              { text: 'A test trapéz alapú hasábként való felismerése (vagy más helyes felbontás).', points: 1 },
              { text: 'A trapéz területképletének helyes alkalmazása.', points: 1 },
              { text: r`A trapéz területe $40\text{ m}^2$.`, points: 1 },
              { text: r`A térfogat $480\text{ m}^3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Három egyforma csap a medencét $16$ óra alatt tölti meg. Hány óra alatt töltené meg négy ilyen csap, és hány liter víz folyik ki egy csapból percenként?`,
          points: 4,
          subtopic: 'e-aranyossag',
          finals: [
            { label: 'Négy csappal:', value: 12, suffix: 'óra' },
            { label: 'Egy csapból percenként:', value: 166.667, tol: 0.7, suffix: 'liter' },
          ],
          answer: {
            kind: 'self',
            solution: r`A csapok száma és az idő fordítottan arányos: $3\cdot16=48$, ezért négy csapnak $48:4=12$ óra kell.

Egy csap $48$ óra alatt töltené meg a medencét. $480\text{ m}^3=480\,000$ liter, $48$ óra $=2880$ perc, ezért egy csapból percenként $480\,000:2880\approx167$ liter víz folyik ki.`,
            rubric: [
              { text: 'A fordított arányosság felismerése.', points: 1 },
              { text: r`$12$ óra.`, points: 1 },
              { text: r`Helyes átváltás: $480\,000$ liter és $2880$ perc (vagy ezzel egyenértékű számítás).`, points: 1 },
              { text: r`$\approx167$ liter percenként.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A medence alját és oldalfalait csempével burkolják. A burkolandó felületnél $10\%$-kal több csempét rendelnek. Egy doboz csempe $1{,}5\text{ m}^2$ felületre elég. Hány dobozt kell rendelni?`,
          points: 6,
          subtopic: 'e-hasab-henger',
          finals: [
            { label: 'A burkolandó felület:', value: 418.55, tol: 0.3, suffix: 'm²' },
            { label: 'A dobozok száma:', value: 307 },
          ],
          answer: {
            kind: 'self',
            solution: r`- A két hosszú oldalfal (trapéz) együtt $2\cdot40=80\text{ m}^2$.
- A két rövid oldalfal $12\cdot1{,}2+12\cdot2=38{,}4\text{ m}^2$.
- A lejtős alj hossza Pitagorasz-tétellel $\sqrt{25^2+0{,}8^2}\approx25{,}01$ m, területe $25{,}01\cdot12\approx300{,}1\text{ m}^2$.

A burkolandó felület $80+38{,}4+300{,}1=418{,}5\text{ m}^2$.

A rendelt mennyiség $418{,}5\cdot1{,}1\approx460{,}4\text{ m}^2$. Mivel $460{,}4:1{,}5\approx306{,}9$, összesen $307$ dobozt kell rendelni.`,
            rubric: [
              { text: r`A két hosszú oldalfal $80\text{ m}^2$.`, points: 1 },
              { text: r`A két rövid oldalfal $38{,}4\text{ m}^2$.`, points: 1 },
              { text: r`A lejtős alj hossza $\approx25{,}01$ m.`, points: 1 },
              { text: r`A teljes felület $\approx418{,}5\text{ m}^2$.`, points: 1 },
              { text: r`A ráhagyással $\approx460{,}4\text{ m}^2$.`, points: 1 },
              { text: r`$307$ doboz (felfelé kerekítve).`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A medence vizének minden hét végén $15\%$-át leengedik, és friss vízzel pótolják; a víz mindig teljesen elkeveredik. Az eredeti víznek hány százaléka van még a medencében a negyedik vízcsere után?`,
          points: 3,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'Az eredeti víz aránya:', value: 52.2, tol: 0.21, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`Minden vízcsere után az addig meglévő eredeti víz $85\%$-a marad a medencében.

Négy vízcsere után az arány $0{,}85^4\approx0{,}522$, tehát az eredeti víz körülbelül $52{,}2\%$-a van még a medencében.`,
            rubric: [
              { text: r`Egy vízcsere után a szorzó $0{,}85$.`, points: 1 },
              { text: r`A $0{,}85^4$ felírása.`, points: 1 },
              { text: r`$\approx52{,}2\%$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Dobozdiagram, események',
      intro: r`Két osztály ugyanazt az $50$ pontos dolgozatot írta meg. A $24$ fős A osztály eredményeit a dobozdiagram mutatja.

A B osztályból $12$ tanuló írta meg a dolgozatot, pontszámaik: 24; 47; 18; 31; 36; 15; 28; 41; 22; 30; 24; 38.`,
      figure: <BoxPlots boxes={[BOX_A]} to={50} label="pontszám" />,
      items: [
        {
          id: 'a',
          prompt: 'Olvassa le a dobozdiagramról az A osztály pontszámainak mediánját, terjedelmét és interkvartilis terjedelmét (a két kvartilis különbségét)!',
          points: 3,
          subtopic: 'e-adatok-diagramok',
          finals: [
            { label: 'Medián:', value: 27 },
            { label: 'Terjedelem:', value: 33 },
            { label: 'Interkvartilis terjedelem:', value: 14 },
          ],
          answer: {
            kind: 'self',
            solution: r`A medián $27$ pont.

A terjedelem $45-12=33$ pont.

Az alsó kvartilis $20$, a felső $34$ pont, az interkvartilis terjedelem $34-20=14$ pont.`,
            rubric: [
              { text: r`A medián $27$.`, points: 1 },
              { text: r`A terjedelem $33$.`, points: 1 },
              { text: r`Az interkvartilis terjedelem $14$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Határozza meg a B osztály pontszámainak mediánját és kvartiliseit, és készítse el a dobozdiagramot!',
          points: 5,
          subtopic: 'e-adatok-diagramok',
          finals: [
            { label: 'Alsó kvartilis:', value: 23 },
            { label: 'Medián:', value: 29 },
            { label: 'Felső kvartilis:', value: 37 },
          ],
          solutionFigure: <BoxPlots boxes={[BOX_A, BOX_B]} to={50} label="pontszám" />,
          answer: {
            kind: 'self',
            solution: r`Rendezve: $15,18,22,24,24,28,30,31,36,38,41,47$.

- A medián a 6. és a 7. adat átlaga: $\dfrac{28+30}{2}=29$.
- Az alsó kvartilis az alsó hat adat mediánja: $\dfrac{22+24}{2}=23$.
- A felső kvartilis a felső hat adat mediánja: $\dfrac{36+38}{2}=37$.

A legkisebb adat $15$, a legnagyobb $47$.`,
            rubric: [
              { text: 'Az adatok rendezése.', points: 1 },
              { text: r`A medián $29$.`, points: 1 },
              { text: r`A kvartilisek $23$ és $37$.`, points: 1 },
              { text: r`A dobozdiagram dobozának helyes ábrázolása.`, points: 1 },
              { text: r`A szélső értékek ($15$ és $47$) helyes ábrázolása.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Melyik állítás következik biztosan az A osztály dobozdiagramjából?`,
          points: 2,
          subtopic: 'e-statisztikai-elemzes',
          answer: {
            kind: 'choice',
            options: [
              'Az osztály átlaga 27 pont.',
              'Legalább 6 tanuló ért el legalább 34 pontot.',
              'A leggyakoribb pontszám a 27 volt.',
              'Senki sem ért el pontosan 30 pontot.',
            ],
            correct: 1,
          },
          explain: r`A felső kvartilis a felső $12$ adat mediánja, ezért közülük legalább $6$ adat legalább $34$. Az átlagról, a móduszról és az egyes pontszámok előfordulásáról a dobozdiagram nem ad információt.`,
        },
        {
          id: 'd',
          prompt: r`A dolgozat végén $5$ igaz-hamis kérdés volt. Egy tanuló mind az ötre találomra válaszolt. Mekkora a valószínűsége, hogy legalább $4$ kérdésre jól válaszolt?`,
          points: 4,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.1875, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`Az öt kérdésre $2^5=32$-féleképpen lehet válaszolni, ezek egyenlően valószínűek.

Mind az öt válasz $1$ esetben jó. Pontosan négy jó válasz $5$ esetben van, mert az egyetlen rossz válasz öt helyen lehet.

A valószínűség $\dfrac{1+5}{32}=\dfrac{6}{32}\approx0{,}188$.`,
            rubric: [
              { text: r`Az összes eset száma $32$.`, points: 1 },
              { text: r`Pontosan $4$ jó válasz $5$ esetben van.`, points: 1 },
              { text: r`Mind az $5$ válasz $1$ esetben jó.`, points: 1 },
              { text: r`A valószínűség $\frac{6}{32}\approx0{,}188$.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`A B osztály $12$ dolgozata közül véletlenszerűen kiválasztanak kettőt. Mekkora a valószínűsége, hogy a két dolgozat közül legalább az egyik legalább $30$ pontos?`,
          points: 3,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 51 / 66, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`$6$ dolgozat legalább $30$ pontos, $6$ pedig $30$ pontnál gyengébb.

A komplementer esemény: mindkét dolgozat $30$ pontnál gyengébb. Ennek valószínűsége $\dfrac{\binom62}{\binom{12}2}=\dfrac{15}{66}$.

A keresett valószínűség $1-\dfrac{15}{66}=\dfrac{51}{66}\approx0{,}773$.`,
            rubric: [
              { text: r`$6$ dolgozat legalább $30$ pontos, $6$ gyengébb.`, points: 1 },
              { text: 'A komplementer esemény (vagy a két kedvező eset) helyes kezelése.', points: 1 },
              { text: r`A valószínűség $\approx0{,}773$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Hitel, függvénymodell',
      intro: r`Lili kerékpárkölcsönzőt nyit, ehhez $2\,000\,000$ Ft hitelt vesz fel. A bank minden hónap végén a fennálló tartozás $1\%$-át számítja fel kamatként, Lili pedig közvetlenül ezután befizeti a havi törlesztőrészletet.`,
      items: [
        {
          id: 'a',
          prompt: r`Mennyi lenne Lili tartozása a második törlesztés után, ha havonta $100\,000$ Ft-ot fizetne be?`,
          points: 3,
          subtopic: 'e-hitel-megtakaritas',
          finals: [{ label: 'A tartozás:', value: 1839200, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Az első hónap végén a tartozás $2\,000\,000\cdot1{,}01-100\,000=1\,920\,000$ Ft.

A második hónap végén $1\,920\,000\cdot1{,}01-100\,000=1\,839\,200$ Ft.`,
            rubric: [
              { text: r`A havi szorzó $1{,}01$.`, points: 1 },
              { text: r`Az első törlesztés után $1\,920\,000$ Ft.`, points: 1 },
              { text: r`A második törlesztés után $1\,839\,200$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Lili végül $24$ egyenlő havi részletben fizeti vissza a hitelt. A havi törlesztőrészlet: $t=H\cdot q^n\cdot\dfrac{q-1}{q^n-1}$, ahol $H$ a felvett hitel, $q$ a havi szorzó, $n$ a hónapok száma. Mekkora a havi törlesztőrészlet, és összesen mennyivel fizet vissza többet Lili a felvett összegnél? A törlesztőrészletet egész forintra kerekítse!`,
          points: 4,
          subtopic: 'e-hitel-megtakaritas',
          finals: [
            { label: 'A törlesztőrészlet:', value: 94147, tol: 1, suffix: 'Ft' },
            { label: 'A többlet:', value: 259528, tol: 25, suffix: 'Ft' },
          ],
          answer: {
            kind: 'self',
            solution: r`$H=2\,000\,000$, $q=1{,}01$, $n=24$:

$$
t=2\,000\,000\cdot1{,}01^{24}\cdot\frac{0{,}01}{1{,}01^{24}-1}\approx94\,147\text{ (Ft)}.
$$

Lili összesen $24\cdot94\,147=2\,259\,528$ Ft-ot fizet vissza, ez $259\,528$ Ft-tal több a felvett hitelnél.`,
            rubric: [
              { text: 'Helyes behelyettesítés a képletbe.', points: 1 },
              { text: r`$t\approx94\,147$ Ft.`, points: 1 },
              { text: r`Az összes befizetés $2\,259\,528$ Ft.`, points: 1 },
              { text: r`A többlet $259\,528$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A felmérések szerint ha egy kerékpár napi bérleti díja $x$ ezer forint ($0\le x\le10$), akkor naponta átlagosan $40-4x$ kerékpárt bérelnek ki. Mekkora bérleti díj mellett lenne a legnagyobb az átlagos napi bevétel, és mennyi lenne ez a bevétel?`,
          points: 4,
          subtopic: 'e-fuggvenyjellemzes',
          finals: [
            { label: 'A bérleti díj:', value: 5, suffix: 'ezer Ft' },
            { label: 'A napi bevétel:', value: 100, suffix: 'ezer Ft' },
          ],
          answer: {
            kind: 'self',
            solution: r`A napi bevétel ezer forintban $b(x)=x(40-4x)=-4x^2+40x$.

Teljes négyzetté alakítva $b(x)=-4(x-5)^2+100$. Ennek maximuma $x=5$-nél van, értéke $100$. (Az $x=5$ eleme a $[0;10]$ intervallumnak.)

A bevétel $5000$ Ft-os bérleti díj mellett a legnagyobb, ekkor naponta $100\,000$ Ft.`,
            rubric: [
              { text: r`A bevétel felírása: $b(x)=x(40-4x)$.`, points: 1 },
              { text: 'Teljes négyzetté alakítás, vagy hivatkozás a két zérushely felezőpontjára.', points: 1 },
              { text: r`A bérleti díj $5000$ Ft.`, points: 1 },
              { text: r`A legnagyobb bevétel $100\,000$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Milyen bérleti díjak mellett éri el az átlagos napi bevétel a $84\,000$ Ft-ot?`,
          points: 3,
          subtopic: 'e-masodfoku-egyenlotlenseg',
          finals: [
            { label: 'Legalább:', value: 3, suffix: 'ezer Ft' },
            { label: 'Legfeljebb:', value: 7, suffix: 'ezer Ft' },
          ],
          answer: {
            kind: 'self',
            solution: r`A $-4x^2+40x\ge84$ egyenlőtlenséget rendezve $x^2-10x+21\le0$.

A megfelelő egyenlet gyökei $3$ és $7$. A főegyüttható pozitív, ezért $3\le x\le7$.

A bérleti díj legalább $3000$ Ft és legfeljebb $7000$ Ft.`,
            rubric: [
              { text: r`$-4x^2+40x\ge84$.`, points: 1 },
              { text: r`A gyökök $3$ és $7$.`, points: 1 },
              { text: r`$3000$ Ft és $7000$ Ft között (a határokat is beleértve).`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`Minden kerékpár azonosítója két különböző betűből és utána két számjegyből áll. A betűket az $A,B,C,D,E$ közül választják, a sorrendjük számít; a két számjegy összege $5$ (a $0$ is szerepelhet). Legfeljebb hány különböző azonosító készíthető?`,
          points: 3,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'Az azonosítók száma:', value: 120 }],
          answer: {
            kind: 'self',
            solution: r`A két különböző betű $5\cdot4=20$-féleképpen választható ki, a sorrendet is figyelembe véve.

A két számjegy $05$, $14$, $23$, $32$, $41$ vagy $50$ lehet, ez $6$ lehetőség.

Összesen $20\cdot6=120$ azonosító készíthető.`,
            rubric: [
              { text: r`A betűk $20$-féleképpen választhatók.`, points: 1 },
              { text: r`A számjegyekre $6$ lehetőség van.`, points: 1 },
              { text: r`$120$ azonosító.`, points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
