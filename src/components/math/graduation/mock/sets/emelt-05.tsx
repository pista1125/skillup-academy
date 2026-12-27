import type { GradMockExam } from '../types';
import { HexBarFigure, MeetingSquare, PerpMediansFigure, Plot } from '../figures';

const r = String.raw;
const profit = (x: number) => (-(x ** 3) + 9 * x * x + 48 * x - 50) / 100;

/** 5. próbaérettségi, emelt szint. Saját feladatok; szerkezet: I. rész 4 feladat (51 pont), II. rész 5 × 16 pont. */
export const emelt5: GradMockExam = {
  level: 'emelt',
  index: 5,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Egyenletek, egyenlőtlenség',
      intro: 'Oldja meg az alábbi feladatokat a valós számok, illetve a valós számpárok halmazán!',
      items: [
        {
          id: 'a',
          prompt: r`$\left(\log_3x\right)^2-\log_3x^2=3$, ahol $x>0$`,
          points: 5,
          subtopic: 'e-logaritmusos-egyenletek',
          answer: {
            kind: 'self',
            solution: r`Mivel $x>0$, ezért $\log_3x^2=2\log_3x$. A $t=\log_3x$ jelöléssel $t^2-2t-3=0$, innen $t=3$ vagy $t=-1$.

$\log_3x=3$-ból $x=27$, $\log_3x=-1$-ből $x=\dfrac13$. Mindkettő pozitív, és behelyettesítve kielégíti az egyenletet ($9-6=3$, illetve $1+2=3$).`,
            rubric: [
              { text: r`$\log_3x^2=2\log_3x$.`, points: 1 },
              { text: r`$t^2-2t-3=0$, gyökei $3$ és $-1$.`, points: 1 },
              { text: r`$x=27$.`, points: 1 },
              { text: r`$x=\frac13$.`, points: 1 },
              { text: 'Ellenőrzés vagy ekvivalenciára hivatkozás.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$2^x+3^y=17,\quad 2^{x+1}-3^y=7$`,
          points: 4,
          subtopic: 'e-egyenletrendszerek',
          finals: [
            { label: 'x =', value: 3 },
            { label: 'y =', value: 2 },
          ],
          answer: {
            kind: 'self',
            solution: r`A két egyenletet összeadva $2^x+2\cdot2^x=24$, azaz $3\cdot2^x=24$, $2^x=8$, $x=3$.

Az első egyenletből $3^y=17-8=9$, tehát $y=2$. Ellenőrzés: $8+9=17$ és $16-9=7$.`,
            rubric: [
              { text: r`$2^{x+1}=2\cdot2^x$ felhasználása és az egyik ismeretlen kiküszöbölése.`, points: 1 },
              { text: r`$2^x=8$ és $3^y=9$.`, points: 1 },
              { text: r`$x=3$ és $y=2$.`, points: 1 },
              { text: 'Ellenőrzés vagy ekvivalenciára hivatkozás.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`$\dfrac{x+3}{x-2}\ge2$`,
          points: 4,
          subtopic: 'e-algebrai-tortek',
          answer: {
            kind: 'self',
            solution: r`$x\ne2$. Nullára rendezve

$$
\frac{x+3-2(x-2)}{x-2}\ge0,\qquad\text{azaz}\qquad\frac{7-x}{x-2}\ge0.
$$

A tört értéke akkor nemnegatív, ha a számláló $0$, vagy ha a számláló és a nevező előjele megegyezik. Mindkettő pozitív, ha $2<x<7$, mindkettő negatív viszont nem lehet; a számláló $0$, ha $x=7$.

A megoldás: $2<x\le7$.`,
            rubric: [
              { text: r`$x\ne2$ figyelembevétele.`, points: 1 },
              { text: r`Nullára rendezés: $\frac{7-x}{x-2}\ge0$ (vagy helyes esetszétválasztás a nevező előjele szerint).`, points: 1 },
              { text: 'Helyes előjelvizsgálat.', points: 1 },
              { text: r`$2<x\le7$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Kombinatorika',
      intro: r`Egy sakk-kör $12$ tagja közül $7$ lány és $5$ fiú.`,
      items: [
        {
          id: 'a',
          prompt: r`Hányféleképpen választható ki négy tag egy versenyre úgy, hogy közöttük pontosan két fiú legyen?`,
          points: 3,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'A lehetőségek száma:', value: 210 }],
          answer: {
            kind: 'self',
            solution: r`Két fiút $\dbinom52=10$-féleképpen, két lányt $\dbinom72=21$-féleképpen választhatunk, ez összesen $10\cdot21=210$ lehetőség.`,
            rubric: [
              { text: r`$\binom52=10$.`, points: 1 },
              { text: r`$\binom72=21$.`, points: 1 },
              { text: r`A szorzat: $210$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hányféleképpen választható ki négy tag úgy, hogy legalább egy fiú legyen közöttük?`,
          points: 3,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'A lehetőségek száma:', value: 460 }],
          answer: {
            kind: 'self',
            solution: r`Összesen $\dbinom{12}{4}=495$-féleképpen választható ki négy tag. Ezek közül $\dbinom74=35$ esetben csak lányok szerepelnek, ezért a lehetőségek száma $495-35=460$.`,
            rubric: [
              { text: r`Összes eset: $\binom{12}{4}=495$.`, points: 1 },
              { text: r`Csak lányok: $\binom74=35$.`, points: 1 },
              { text: r`$460$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'A tagok maguk közül elnököt, titkárt és pénztárost választanak; egy tag legfeljebb egy tisztséget tölthet be. Hányféle eredmény lehetséges, ha az elnök lány?',
          points: 3,
          subtopic: 'e-permutacio-variacio',
          finals: [{ label: 'A lehetőségek száma:', value: 770 }],
          answer: {
            kind: 'self',
            solution: r`Az elnök $7$-féle lehet. Ezután a titkár a megmaradt $11$, a pénztáros a megmaradt $10$ tag közül kerülhet ki: $7\cdot11\cdot10=770$.`,
            rubric: [
              { text: r`Az elnök $7$-féle lehet.`, points: 1 },
              { text: r`A másik két tisztségre $11\cdot10$ lehetőség.`, points: 1 },
              { text: r`$770$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Edzéshez a $12$ tag három darab négyfős csoportra oszlik. Hányféleképpen tehetik ezt meg, ha csak az számít, hogy ki kivel kerül egy csoportba?`,
          points: 4,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'A lehetőségek száma:', value: 5775 }],
          answer: {
            kind: 'self',
            solution: r`Ha a csoportokat megkülönböztetnénk, $\dbinom{12}{4}\cdot\dbinom84\cdot\dbinom44=495\cdot70\cdot1=34\,650$ lehetőség volna.

A három csoport sorrendje azonban nem számít, így minden beosztást $3!=6$-szor számoltunk. A lehetőségek száma $34\,650:6=5775$.`,
            rubric: [
              { text: r`$\binom{12}{4}$ és $\binom84$ felírása.`, points: 1 },
              { text: r`A szorzat: $34\,650$.`, points: 1 },
              { text: r`Annak felismerése, hogy $3!$-sal osztani kell.`, points: 1 },
              { text: r`$5775$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Hasáb, henger',
      intro: r`Egy $6$ cm sugarú, $20$ cm magas, tömör fahengerből a lehető legnagyobb térfogatú, $20$ cm magas szabályos hatszög alapú egyenes hasábot faragják ki. Az ábrán felülnézet látható; a szaggatott kör a c) kérdésben szereplő furatot jelöli.`,
      figure: <HexBarFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Mekkora a hasáb térfogata?',
          points: 4,
          subtopic: 'e-hasab-henger',
          finals: [{ label: 'A térfogat:', value: 1870.615, tol: 1.5, suffix: 'cm³' }],
          answer: {
            kind: 'self',
            solution: r`A legnagyobb hatszög a $6$ cm sugarú körbe írt szabályos hatszög. Ezt az átlói hat darab $6$ cm oldalú szabályos háromszögre bontják, ezért a területe

$$
T=6\cdot\frac{6^2\sqrt3}{4}=54\sqrt3\approx93{,}53\text{ cm}^2.
$$

A térfogat $V=54\sqrt3\cdot20\approx1870{,}6\text{ cm}^3$.`,
            rubric: [
              { text: r`A hatszög oldala $6$ cm.`, points: 1 },
              { text: 'A hatszög felbontása hat szabályos háromszögre (vagy más helyes módszer).', points: 1 },
              { text: r`$T\approx93{,}53\text{ cm}^2$.`, points: 1 },
              { text: r`$V\approx1870{,}6\text{ cm}^3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'A henger térfogatának hány százaléka lesz hulladék?',
          points: 3,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'A hulladék:', value: 17.3007, tol: 0.31, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`A henger térfogata $6^2\pi\cdot20\approx2261{,}9\text{ cm}^3$. A hulladék $2261{,}9-1870{,}6=391{,}3\text{ cm}^3$, ez a henger térfogatának $\dfrac{391{,}3}{2261{,}9}\approx0{,}173$ része, vagyis körülbelül $17{,}3\%$-a.`,
            rubric: [
              { text: r`A henger térfogata $\approx2261{,}9\text{ cm}^3$ (vagy a területek arányával számol).`, points: 1 },
              { text: 'A hulladék arányának helyes felírása.', points: 1 },
              { text: r`$\approx17{,}3\%$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A kész hasábot a tengelye mentén, teljes hosszában átfúrják; a furat átmérője $4$ cm. Mekkora az átfúrt test felszíne (a furat belső falával együtt)?`,
          points: 5,
          subtopic: 'e-gomb-osszetett-testek',
          finals: [{ label: 'A felszín:', value: 1133.256, tol: 1, suffix: 'cm²' }],
          answer: {
            kind: 'self',
            solution: r`- A hasáb palástja $6\cdot6\cdot20=720\text{ cm}^2$.
- A két alaplapból egy-egy $2$ cm sugarú kör hiányzik: $2\cdot(54\sqrt3-4\pi)\approx161{,}9\text{ cm}^2$.
- A furat fala egy henger palástja: $2\cdot2\cdot\pi\cdot20=80\pi\approx251{,}3\text{ cm}^2$.

A felszín összesen $\approx1133\text{ cm}^2$.`,
            rubric: [
              { text: r`A hasáb palástja $720\text{ cm}^2$.`, points: 1 },
              { text: 'Az alaplapokból levonja a körök területét.', points: 1 },
              { text: r`A két alaplap megmaradó területe $\approx161{,}9\text{ cm}^2$.`, points: 1 },
              { text: r`A furat fala $\approx251{,}3\text{ cm}^2$.`, points: 1 },
              { text: r`Összesen $\approx1133\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Függvények, paraméter',
      intro: r`Az a) és a b) kérdésben $f(x)=\dfrac{2x+1}{x-3}$ (ahol $x\ne3$ valós szám) és $g(x)=\sqrt{x-1}$ (ahol $x\ge1$).`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg az $f$ függvény inverzének hozzárendelési szabályát és értelmezési tartományát!`,
          points: 4,
          subtopic: 'e-osszetett-inverz',
          answer: {
            kind: 'self',
            solution: r`Az $y=\dfrac{2x+1}{x-3}$ egyenletből fejezzük ki $x$-et: $xy-3y=2x+1$, azaz $x(y-2)=3y+1$, tehát ha $y\ne2$, akkor $x=\dfrac{3y+1}{y-2}$.

($y=2$ esetén $0=7$ adódna, ezért a $2$ nem függvényérték.)

A betűket felcserélve $f^{-1}(x)=\dfrac{3x+1}{x-2}$, értelmezési tartománya $\mathbb R\setminus\{2\}$.`,
            rubric: [
              { text: r`$xy-3y=2x+1$ (vagy a betűcsere után ennek megfelelő alak).`, points: 1 },
              { text: r`$x$ kiemelése: $x(y-2)=3y+1$.`, points: 1 },
              { text: r`$f^{-1}(x)=\frac{3x+1}{x-2}$.`, points: 1 },
              { text: r`Az értelmezési tartomány $\mathbb R\setminus\{2\}$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Írja fel a $g(f(x))$ összetett függvényt, és határozza meg a valós számok legbővebb olyan részhalmazát, amelyen értelmezhető!`,
          points: 4,
          subtopic: 'e-osszetett-inverz',
          answer: {
            kind: 'self',
            solution: r`$$
g(f(x))=\sqrt{\frac{2x+1}{x-3}-1}=\sqrt{\frac{x+4}{x-3}}.
$$

A gyök alatti kifejezés nem lehet negatív: $\dfrac{x+4}{x-3}\ge0$. Ez akkor teljesül, ha $x\le-4$ (a számláló nem pozitív, a nevező negatív) vagy $x>3$ (mindkettő pozitív).

A keresett halmaz $]-\infty;-4]\,\cup\,]3;\infty[$.`,
            rubric: [
              { text: r`$g(f(x))=\sqrt{\frac{2x+1}{x-3}-1}$.`, points: 1 },
              { text: r`A feltétel: $\frac{x+4}{x-3}\ge0$.`, points: 1 },
              { text: r`$x\le-4$.`, points: 1 },
              { text: r`$x>3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A $p$ valós paraméter mely értékeire van az $x^2-(p+2)x+2p+1=0$ egyenletnek két különböző pozitív gyöke?`,
          points: 5,
          subtopic: 'e-kozepertekek-parameter',
          answer: {
            kind: 'self',
            solution: r`Két különböző valós gyök akkor van, ha a diszkrimináns pozitív:

$$
(p+2)^2-4(2p+1)=p^2-4p>0,\quad\text{azaz}\quad p<0\text{ vagy }p>4.
$$

A két gyök pontosan akkor pozitív, ha az összegük és a szorzatuk is pozitív. A gyökök és együtthatók összefüggése szerint $p+2>0$ és $2p+1>0$, ez együtt $p>-\dfrac12$.

A megoldás: $-\dfrac12<p<0$ vagy $p>4$.`,
            rubric: [
              { text: r`A diszkrimináns: $p^2-4p$.`, points: 1 },
              { text: r`$p<0$ vagy $p>4$.`, points: 1 },
              { text: 'A gyökök összege és szorzata is pozitív.', points: 1 },
              { text: r`Ebből $p>-\frac12$.`, points: 1 },
              { text: r`$-\frac12<p<0$ vagy $p>4$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. rész ─────────────
    {
      badge: 'Gazdasági szélsőérték',
      intro: r`Egy műhely hátizsákokat gyárt. Ha havonta $x$ száz darabot készítenek ($0<x\le20$, $x$ nem csak egész lehet), a havi költség tízezer forintban mérve $K(x)=x^3-12x^2+60x+50$. Az összes elkészült hátizsákot el tudják adni, ha egy darab árát $108-3x$ száz forintban állapítják meg.`,
      items: [
        {
          id: 'a',
          prompt: r`Igazolja, hogy a havi nyereség tízezer forintban mérve $P(x)=-x^3+9x^2+48x-50$!`,
          points: 3,
          subtopic: 'e-fuggveny-fogalma',
          answer: {
            kind: 'self',
            solution: r`A bevétel $100x$ darab hátizsákból, darabonként $100\cdot(108-3x)$ Ft-tal számolva $10\,000\cdot x(108-3x)$ Ft, vagyis tízezer forintban $108x-3x^2$.

A nyereség a bevétel és a költség különbsége:

$$
P(x)=108x-3x^2-\left(x^3-12x^2+60x+50\right)=-x^3+9x^2+48x-50.
$$`,
            rubric: [
              { text: r`A bevétel tízezer forintban $x(108-3x)$, a mértékegységek indoklásával.`, points: 1 },
              { text: 'A nyereség a bevétel és a költség különbsége.', points: 1 },
              { text: 'A helyes összevonás.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Havonta hány hátizsák gyártása esetén a legnagyobb a nyereség? Hány forint ekkor a nyereség, és mennyi egy hátizsák ára?',
          points: 6,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [
            { label: 'A darabszám:', value: 800 },
            { label: 'A nyereség:', value: 3980000, suffix: 'Ft' },
            { label: 'Az ár:', value: 8400, suffix: 'Ft' },
          ],
          solutionFigure: (
            <Plot
              x={[0, 14]}
              y={[-2, 5]}
              unit={26}
              unitY={32}
              curves={[{ f: profit, from: 0 }]}
              points={[{ x: 8, y: profit(8) }]}
              label="a havi nyereség millió forintban a gyártott mennyiség (száz darab) függvényében"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`$P'(x)=-3x^2+18x+48=-3(x^2-6x-16)=-3(x-8)(x+2)$.

A $0<x\le20$ feltétel mellett a derivált egyetlen zérushelye $x=8$. Ha $0<x<8$, akkor $P'(x)>0$, ha $8<x\le20$, akkor $P'(x)<0$, ezért itt abszolút maximum van.

$P(8)=-512+576+384-50=398$, tehát $800$ hátizsák esetén a legnagyobb a nyereség, $3\,980\,000$ Ft.

Egy hátizsák ára ekkor $108-24=84$ száz forint, azaz $8400$ Ft.

(Az ábrán a nyereség millió forintban látható.)`,
            rubric: [
              { text: r`$P'(x)=-3x^2+18x+48$.`, points: 1 },
              { text: r`$x=8$ (a $-2$ nem felel meg).`, points: 1 },
              { text: 'A maximum igazolása.', points: 1 },
              { text: r`$800$ hátizsák.`, points: 1 },
              { text: r`A nyereség $3\,980\,000$ Ft.`, points: 1 },
              { text: r`Az ár $8400$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Igazolja, hogy a $K$ költségfüggvény a $]0;20]$ intervallumon szigorúan növekvő!`,
          points: 3,
          subtopic: 'e-derivalas',
          answer: {
            kind: 'self',
            solution: r`$K'(x)=3x^2-24x+60=3(x^2-8x+16)+12=3(x-4)^2+12$.

Ez minden $x$-re legalább $12$, vagyis pozitív, ezért $K$ szigorúan növekvő.`,
            rubric: [
              { text: r`$K'(x)=3x^2-24x+60$.`, points: 1 },
              { text: r`$K'(x)>0$ igazolása (teljes négyzettel vagy a negatív diszkriminánssal).`, points: 1 },
              { text: 'Következtetés a monotonitásra.', points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Tegyük fel, hogy a műhely csak egész száz darabot tud gyártani. Legfeljebb hány darabot készíthet havonta, ha nem akar veszteséges lenni?',
          points: 4,
          subtopic: 'e-fuggvenyvizsgalat',
          finals: [{ label: 'A darabszám:', value: 1200 }],
          answer: {
            kind: 'self',
            solution: r`$P(12)=-1728+1296+576-50=94>0$, viszont $P(13)=-2197+1521+624-50=-102<0$.

A b) kérdés szerint $P$ a $[8;20]$ intervallumon szigorúan csökkenő, ezért $13$-nál nagyobb értékekre is veszteséges a gyártás. Legfeljebb $1200$ darab készülhet.`,
            rubric: [
              { text: r`$P(12)=94$, nyereséges.`, points: 1 },
              { text: r`$P(13)=-102$, veszteséges.`, points: 1 },
              { text: 'Hivatkozás a monoton csökkenésre.', points: 1 },
              { text: r`$1200$ darab.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Síkgeometria, bizonyítás',
      intro: r`Az $ABC$ háromszög oldalait a szokásos módon $a$, $b$, $c$ jelöli. Az a) és a b) kérdésben az $A$-ból és a $B$-ből induló súlyvonal merőleges egymásra; $S$ a háromszög súlypontja, $F$ a $BC$, $G$ az $AC$ oldal felezőpontja.`,
      figure: <PerpMediansFigure />,
      items: [
        {
          id: 'a',
          prompt: r`Bizonyítsa be, hogy $a^2+b^2=5c^2$!`,
          points: 6,
          subtopic: 'e-bizonyitas',
          answer: {
            kind: 'self',
            solution: r`A súlypont a súlyvonalakat $2:1$ arányban osztja. Legyen $SF=u$, $SA=2u$, $SG=v$, $SB=2v$. Az $ABS$, a $BFS$ és az $AGS$ háromszög $S$-nél derékszögű, ezért a Pitagorasz-tétel szerint

$$
c^2=4u^2+4v^2,\qquad\left(\frac a2\right)^2=u^2+4v^2,\qquad\left(\frac b2\right)^2=4u^2+v^2.
$$

Az utolsó kettőt összeadva $\dfrac{a^2+b^2}{4}=5(u^2+v^2)=\dfrac{5c^2}{4}$, tehát $a^2+b^2=5c^2$.`,
            rubric: [
              { text: r`A súlypont $2:1$ arányú osztása, jelölések bevezetése.`, points: 1 },
              { text: r`$c^2=4u^2+4v^2$.`, points: 1 },
              { text: r`$\left(\frac a2\right)^2=u^2+4v^2$.`, points: 1 },
              { text: r`$\left(\frac b2\right)^2=4u^2+v^2$.`, points: 1 },
              { text: 'A két utóbbi egyenlet összeadása.', points: 1 },
              { text: r`Az $a^2+b^2=5c^2$ állítás levezetésének befejezése.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Legyen $a=7$ cm és $b=4$ cm. Számítsa ki a $c$ oldal hosszát és a háromszög területét!`,
          points: 5,
          subtopic: 'e-kerulet-terulet',
          finals: [
            { label: 'c =', value: Math.sqrt(13), tol: 0.007, suffix: 'cm' },
            { label: 'A terület:', value: 3 * Math.sqrt(3), tol: 0.02, suffix: 'cm²' },
          ],
          answer: {
            kind: 'self',
            solution: r`Az a) kérdés szerint $c^2=\dfrac{49+16}{5}=13$, tehát $c=\sqrt{13}\approx3{,}61$ cm.

A $C$-nél lévő szögre a koszinusztétellel $\cos\gamma=\dfrac{49+16-13}{2\cdot7\cdot4}=\dfrac{52}{56}=\dfrac{13}{14}$, innen

$$
\sin\gamma=\sqrt{1-\frac{169}{196}}=\frac{3\sqrt3}{14}.
$$

A terület $\dfrac{7\cdot4\cdot\sin\gamma}{2}=3\sqrt3\approx5{,}20\text{ cm}^2$.`,
            rubric: [
              { text: r`$c^2=13$.`, points: 1 },
              { text: r`$c\approx3{,}61$ cm.`, points: 1 },
              { text: r`Célravezető módszer a területhez (egy szög kiszámítása, Hérón-képlet vagy a súlyvonalak).`, points: 1 },
              { text: r`Helyes részeredmény, pl. $\cos\gamma=\frac{13}{14}$.`, points: 1 },
              { text: r`A terület $\approx5{,}20\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Bizonyítsa be, hogy ha egy konvex négyszög átlói merőlegesek egymásra, akkor az oldalfelező pontjai egy téglalap csúcsai!',
          points: 5,
          subtopic: 'e-negyszogek-sokszogek',
          answer: {
            kind: 'self',
            solution: r`Legyenek a $PQRT$ négyszög $PQ$, $QR$, $RT$, $TP$ oldalának felezőpontjai rendre $K$, $L$, $M$, $N$.

A $PQR$ háromszögben $KL$ középvonal, ezért $KL\parallel PR$ és $KL=\dfrac{PR}{2}$. Ugyanígy a $PRT$ háromszögben $NM\parallel PR$ és $NM=\dfrac{PR}{2}$. Így $KL$ és $NM$ párhuzamos és egyenlő, tehát $KLMN$ paralelogramma.

A $QRT$ háromszögben $LM$ középvonal, ezért $LM\parallel QT$. Mivel $PR\perp QT$, ezért $KL\perp LM$. Egy paralelogramma, amelynek van derékszöge, téglalap.`,
            rubric: [
              { text: 'Középvonal felismerése egy átló által levágott háromszögben.', points: 1 },
              { text: 'Két szemközti szakasz párhuzamos és egyenlő (vagy mindkét szemközti pár párhuzamos).', points: 1 },
              { text: 'A felezőpontok paralelogrammát alkotnak.', points: 1 },
              { text: 'A szomszédos oldalak a két átlóval párhuzamosak, ezért merőlegesek.', points: 1 },
              { text: 'Következtetés: a paralelogramma téglalap.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Gráfok, valószínűség',
      intro: r`Az a) és a b) kérdésben egy kézilabdatornán $7$ csapat vesz részt, és bármely két csapat pontosan egyszer játszik egymással.`,
      items: [
        {
          id: 'a',
          prompt: r`Eddig $11$ mérkőzést játszottak le. Bizonyítsa be, hogy van olyan csapat, amelyik már legalább $4$ mérkőzést játszott!`,
          points: 3,
          subtopic: 'e-graf-bizonyitasok',
          answer: {
            kind: 'self',
            solution: r`Szemléltessük a mérkőzéseket gráffal: a pontok a csapatok, az élek a lejátszott mérkőzések. A fokszámok összege az élek számának kétszerese, $22$.

Ha minden csapat legfeljebb $3$ mérkőzést játszott volna, az összeg legfeljebb $7\cdot3=21$ lenne. Ez ellentmondás, tehát van legalább $4$ mérkőzést játszó csapat.`,
            rubric: [
              { text: r`A fokszámok (csapatonkénti mérkőzésszámok) összege $22$.`, points: 1 },
              { text: r`Ha mindenki legfeljebb $3$-at játszott, az összeg legfeljebb $21$.`, points: 1 },
              { text: 'Ellentmondás, következtetés.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Előfordulhat-e a torna során, hogy egy adott pillanatig minden csapat pontosan $3$ mérkőzést játszott le? Válaszát indokolja!`,
          points: 3,
          subtopic: 'e-grafok',
          answer: {
            kind: 'self',
            solution: r`Nem fordulhat elő. A megfelelő gráfban a fokszámok összege $7\cdot3=21$ lenne, ez viszont páratlan. A fokszámok összege mindig páros, mert az élek számának kétszerese.`,
            rubric: [
              { text: r`A fokszámok összege $21$ lenne.`, points: 1 },
              { text: 'A fokszámok összege minden gráfban páros.', points: 1 },
              { text: 'Válasz: nem fordulhat elő.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Egy lapra $5$ pontot rajzolunk, majd minden pontpárnál feldobunk egy szabályos érmét: fej esetén összekötjük a két pontot, írás esetén nem. Mekkora a valószínűsége, hogy a kapott gráfnak pontosan $3$ éle lesz?`,
          points: 3,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A valószínűség:', value: 120 / 1024, tol: 0.0013 }],
          answer: {
            kind: 'self',
            solution: r`A pontpárok száma $\dbinom52=10$, ennyiszer dobunk. Pontosan három fej valószínűsége

$$
\binom{10}{3}\cdot\left(\frac12\right)^{10}=\frac{120}{1024}\approx0{,}117.
$$`,
            rubric: [
              { text: r`A pontpárok száma $10$.`, points: 1 },
              { text: r`$\binom{10}{3}\cdot\left(\frac12\right)^{10}$.`, points: 1 },
              { text: r`$\approx0{,}117$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Az előző eljárást $5$ helyett $4$ ponttal végezzük el. Mekkora a valószínűsége, hogy a kapott gráf összefüggő?`,
          points: 4,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 38 / 64, tol: 0.0063 }],
          answer: {
            kind: 'self',
            solution: r`A pontpárok száma $6$, így $2^6=64$ egyenlően valószínű gráf keletkezhet. Összefüggő gráfhoz legalább $3$ él kell.

- $3$ él: $\dbinom63=20$ gráf, ezek közül csak az a $4$ nem összefüggő, amelyik egy háromszögből és egy izolált pontból áll. Marad $16$.
- $4$ él: $\dbinom64=15$ gráf. Mind összefüggő, mert egy izolált pont mellett legfeljebb $3$, két különálló pontpárnál legfeljebb $2$ él lehet.
- $5$ él: $6$ gráf, $6$ él: $1$ gráf, ezek is összefüggők.

Összesen $16+15+6+1=38$ kedvező eset van, a valószínűség $\dfrac{38}{64}\approx0{,}594$.`,
            rubric: [
              { text: r`Az összes eset száma $64$.`, points: 1 },
              { text: r`Három éllel $16$ összefüggő gráf van.`, points: 1 },
              { text: r`Négy, öt és hat éllel $15+6+1=22$ összefüggő gráf van.`, points: 1 },
              { text: r`$\frac{38}{64}\approx0{,}594$.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`Egy $10$ pontú fagráf pontjai közül véletlenszerűen kiválasztunk kettőt. Mekkora a valószínűsége, hogy ezeket él köti össze?`,
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 0.2 }],
          answer: {
            kind: 'self',
            solution: r`A $10$ pontú fának $9$ éle van. A pontpárok száma $\dbinom{10}{2}=45$, így a valószínűség $\dfrac{9}{45}=0{,}2$.`,
            rubric: [
              { text: r`A fának $9$ éle van.`, points: 1 },
              { text: r`A pontpárok száma $45$.`, points: 1 },
              { text: r`$0{,}2$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Geometriai valószínűség',
      intro: 'Az a) és a d) kérdés önálló, a b) és a c) kérdés ugyanarra a téglalapra vonatkozik.',
      items: [
        {
          id: 'a',
          prompt: r`Két barát 17 és 18 óra között, egymástól függetlenül, véletlenszerű időpontban érkezik egy kávézóba. Aki előbb érkezik, $15$ percet vár a másikra, aztán elmegy (akár 18 óra után is). Mekkora a valószínűsége, hogy találkoznak?`,
          points: 5,
          subtopic: 'e-varhato-ertek-geometriai',
          finals: [{ label: 'A valószínűség:', value: 0.4375, tol: 0.0026 }],
          solutionFigure: <MeetingSquare />,
          answer: {
            kind: 'self',
            solution: r`Jelölje $x$ és $y$ a két érkezés 17 óra után eltelt idejét percben. Az $(x;y)$ pont egyenletesen helyezkedik el a $60$ egység oldalú négyzetben, amelynek területe $3600$.

Akkor találkoznak, ha $|x-y|\le15$. A négyzetből ekkor két olyan egyenlő szárú derékszögű háromszög marad ki, amelynek befogói $45$ egység hosszúak, együttes területük $45^2=2025$.

A valószínűség $\dfrac{3600-2025}{3600}=\dfrac{7}{16}=0{,}4375$.`,
            rubric: [
              { text: r`Az érkezési időpárok szemléltetése egy $60\times60$-as négyzettel.`, points: 1 },
              { text: r`A találkozás feltétele: $|x-y|\le15$.`, points: 1 },
              { text: r`A kedvezőtlen rész két $45$ egység befogójú derékszögű háromszög.`, points: 1 },
              { text: r`A kedvező terület $1575$ (a kedvezőtlen $2025$).`, points: 1 },
              { text: r`$0{,}4375$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Véletlenszerűen kiválasztunk egy pontot abból a téglalapból, amelynek csúcsai $(0;0)$, $(2;0)$, $(2;4)$ és $(0;4)$. Mekkora a valószínűsége, hogy a pont az $y=x^2$ egyenletű parabola alatt van?`,
          points: 4,
          subtopic: 'e-integralas',
          finals: [{ label: 'A valószínűség:', value: 1 / 3, tol: 0.0035 }],
          solutionFigure: (
            <Plot
              x={[-1, 3]}
              y={[-1, 5]}
              unit={56}
              curves={[{ f: (x) => x * x, from: 0, to: 2 }]}
              shade={{ f: (x) => x * x, from: 0, to: 2 }}
              segments={[
                { a: [2, 0], b: [2, 4] },
                { a: [2, 4], b: [0, 4] },
              ]}
              label="a téglalap és a parabola alatti rész"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`A téglalap területe $2\cdot4=8$. A parabola átmegy a téglalap $(2;4)$ csúcsán, az alatta lévő rész területe

$$
\int_0^2x^2\,dx=\left[\frac{x^3}{3}\right]_0^2=\frac83.
$$

A valószínűség $\dfrac83:8=\dfrac13$.`,
            rubric: [
              { text: r`A téglalap területe $8$.`, points: 1 },
              { text: r`A kedvező terület $\int_0^2x^2\,dx$.`, points: 1 },
              { text: r`Az integrál értéke $\frac83$.`, points: 1 },
              { text: r`$\frac13$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Mekkora a valószínűsége, hogy a b) kérdésben kiválasztott pont legfeljebb $2$ egységre van az origótól?`,
          points: 3,
          subtopic: 'e-varhato-ertek-geometriai',
          finals: [{ label: 'A valószínűség:', value: Math.PI / 8, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`A megfelelő pontok az origó középpontú, $2$ sugarú körlap első síknegyedbe eső negyedét alkotják; ez teljes egészében a téglalapban van. Területe $\dfrac{2^2\pi}{4}=\pi$.

A valószínűség $\dfrac{\pi}{8}\approx0{,}393$.`,
            rubric: [
              { text: r`A kedvező rész egy $2$ sugarú negyedkör.`, points: 1 },
              { text: r`Területe $\pi$.`, points: 1 },
              { text: r`$\approx0{,}393$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Egy $20$ cm sugarú, kör alakú céltábla közepén $5$ cm sugarú belső kör van. Egy játékos minden dobása eltalálja a táblát, a becsapódás helye egyenletes eloszlású a táblán, és a dobások függetlenek. Mekkora a valószínűsége, hogy öt dobásból legalább egy a belső körbe esik?`,
          points: 4,
          subtopic: 'e-binomialis-eloszlas',
          finals: [{ label: 'A valószínűség:', value: 0.2758, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`Egy dobás a területek aránya alapján $\dfrac{5^2\pi}{20^2\pi}=\dfrac1{16}$ valószínűséggel esik a belső körbe.

A komplementer esemény az, hogy mind az öt dobás a belső körön kívülre esik, ezért a keresett valószínűség

$$
1-\left(\frac{15}{16}\right)^5\approx0{,}276.
$$`,
            rubric: [
              { text: r`A területek aránya $\frac1{16}$.`, points: 1 },
              { text: 'A komplementer esemény felismerése.', points: 1 },
              { text: r`$1-\left(\frac{15}{16}\right)^5$.`, points: 1 },
              { text: r`$\approx0{,}276$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Végtelen sor, teljes indukció',
      intro: 'Az alábbi négy kérdés egymástól független.',
      items: [
        {
          id: 'a',
          prompt: r`Végtelen mértani sor segítségével írja fel a $0{,}363636\dots$ végtelen szakaszos tizedes törtet két egész szám hányadosaként!`,
          points: 3,
          subtopic: 'e-vegtelen-mertani-sor',
          answer: {
            kind: 'self',
            solution: r`$0{,}363636\dots=0{,}36+0{,}0036+0{,}000036+\dots$ olyan végtelen mértani sor, amelynek első tagja $0{,}36$, hányadosa $0{,}01$. Mivel $|q|<1$, a sor összege

$$
\frac{0{,}36}{1-0{,}01}=\frac{36}{99}=\frac{4}{11}.
$$`,
            rubric: [
              { text: r`Az első tag $0{,}36$, a hányados $0{,}01$.`, points: 1 },
              { text: 'Az összegképlet helyes alkalmazása.', points: 1 },
              { text: r`$\frac{4}{11}$ (vagy $\frac{36}{99}$).`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy labdát $2$ méter magasról leejtünk. Minden pattanás után az előző magasság $\frac34$-éig emelkedik. A modellben a labda végtelen sokszor pattan. Hány méter utat tesz meg összesen (a függőleges mozgást tekintve)?`,
          points: 4,
          subtopic: 'e-vegtelen-mertani-sor',
          finals: [{ label: 'Az út:', value: 14, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`Az első esés $2$ m. Ezután minden pattanásnál a labda felfelé és lefelé is ugyanannyit mozog, az emelkedések hossza $1{,}5$; $1{,}125$; … méter, ez $\dfrac34$ hányadosú mértani sorozat.

Az emelkedések összege $\dfrac{1{,}5}{1-\frac34}=6$ m, így a teljes út $2+2\cdot6=14$ m.`,
            rubric: [
              { text: r`Az emelkedések $1{,}5$ első tagú, $\frac34$ hányadosú mértani sorozatot alkotnak.`, points: 1 },
              { text: r`Ezek összege $6$ m.`, points: 1 },
              { text: 'Minden emelkedést ugyanakkora esés követ, az első esés külön számít.', points: 1 },
              { text: r`$14$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Mely $x$ valós számokra konvergens az $1+(x-2)+(x-2)^2+(x-2)^3+\dots$ végtelen mértani sor, és mely $x$ esetén lesz az összege $4$?`,
          points: 4,
          subtopic: 'e-vegtelen-mertani-sor',
          finals: [{ label: 'Az összeg 4, ha x =', value: 2.75 }],
          answer: {
            kind: 'self',
            solution: r`A sor hányadosa $x-2$, ezért akkor konvergens, ha $|x-2|<1$, azaz $1<x<3$. (Ha $x=2$, a sor összege $1$.)

Az összege $\dfrac{1}{1-(x-2)}=\dfrac{1}{3-x}$. Ez akkor $4$, ha $3-x=\dfrac14$, tehát $x=2{,}75$. Ez beleesik az $]1;3[$ intervallumba.`,
            rubric: [
              { text: r`A konvergencia feltétele $|x-2|<1$.`, points: 1 },
              { text: r`$1<x<3$.`, points: 1 },
              { text: r`Az összeg $\frac{1}{3-x}$.`, points: 1 },
              { text: r`$x=2{,}75$, és ez megfelel a feltételnek.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Bizonyítsa be teljes indukcióval, hogy $3^{2n+1}+2^{n+2}$ minden $n$ pozitív egész szám esetén osztható $7$-tel!`,
          points: 5,
          subtopic: 'e-bizonyitas',
          answer: {
            kind: 'self',
            solution: r`Ha $n=1$, akkor $3^3+2^3=35$, ez osztható $7$-tel.

Tegyük fel, hogy valamely $k$ pozitív egészre $3^{2k+1}+2^{k+2}$ osztható $7$-tel. Az állítás $n=k+1$ esetén:

$$
3^{2k+3}+2^{k+3}=9\cdot3^{2k+1}+2\cdot2^{k+2}=7\cdot3^{2k+1}+2\left(3^{2k+1}+2^{k+2}\right).
$$

Az első tag osztható $7$-tel, a második az indukciós feltevés miatt szintén, tehát az összeg is. Az állítás öröklődik, így minden pozitív egész $n$-re igaz.`,
            rubric: [
              { text: r`Az állítás igazolása $n=1$-re.`, points: 1 },
              { text: r`Az indukciós feltevés kimondása $k$-ra.`, points: 1 },
              { text: r`$3^{2k+3}+2^{k+3}=9\cdot3^{2k+1}+2\cdot2^{k+2}$.`, points: 1 },
              { text: 'Célravezető átalakítás az indukciós feltevés felhasználásával.', points: 1 },
              { text: 'A következtetés megfogalmazása.', points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
