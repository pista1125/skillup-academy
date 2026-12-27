import type { GradMockExam } from '../types';
import { CanPackingFigure, DelayDots, Plot, TriangleLotFigure, VennTwo } from '../figures';

const r = String.raw;
const GRAPH_OPTIONS = [r`$x\mapsto x^2$`, r`$x\mapsto 2^x$`, r`$x\mapsto\log_2x$`, r`$x\mapsto\dfrac1x$`, r`$x\mapsto\sqrt{x}$`];

/** 3. próbaérettségi, középszint. Saját feladatok; szerkezet: 12 rövid (30 pont) + 3 (36 pont) + 3 × 17 pont. */
export const kozep3: GradMockExam = {
  level: 'kozep',
  index: 3,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Halmazok elemszáma',
      intro: r`Az $A$ halmaznak $14$, a $B$ halmaznak $11$, az $A\cup B$ halmaznak $19$ eleme van.`,
      items: [
        {
          id: 'a',
          prompt: r`Hány eleme van az $A\cap B$ halmaznak?`,
          points: 1,
          subtopic: 'e-halmazmuveletek',
          answer: { kind: 'number', value: 6 },
          explain: r`A $14+11=25$ összegben a közös elemeket kétszer számoltuk, ezért $|A\cap B|=25-19=6$.`,
        },
        {
          id: 'b',
          prompt: r`Hány eleme van az $A\setminus B$ halmaznak?`,
          points: 1,
          subtopic: 'e-halmazmuveletek',
          answer: { kind: 'number', value: 8 },
          explain: r`Az $A$ elemei közül elhagyjuk a közös elemeket: $14-6=8$.`,
        },
      ],
    },
    {
      badge: 'Arányosság',
      intro: r`Négy egyforma teljesítményű szivattyú $9$ óra alatt üríti ki egy medencét. Hány óra alatt ürítené ki ugyanezt a medencét hat ilyen szivattyú?`,
      items: [
        {
          id: '',
          suffix: 'óra',
          points: 2,
          subtopic: 'e-aranyossag',
          answer: { kind: 'number', value: 6 },
          explain: r`A szivattyúk száma és az idő fordítottan arányos: $4\cdot9=36$, ezért hat szivattyúnak $36:6=6$ óra kell.`,
        },
      ],
    },
    {
      badge: 'Gráfok',
      intro: r`Egy nyolcpontú teljes gráfból elhagyunk $5$ élt. Hány éle marad a gráfnak?`,
      items: [
        {
          id: '',
          prefix: 'Az élek száma:',
          points: 2,
          subtopic: 'e-grafok',
          answer: { kind: 'number', value: 23 },
          explain: r`A nyolcpontú teljes gráfnak $\dfrac{8\cdot7}{2}=28$ éle van, ebből $28-5=23$ marad.`,
        },
      ],
    },
    {
      badge: 'Exponenciális egyenlet',
      intro: r`Melyik valós szám a megoldása a $2^{3x-1}=32$ egyenletnek?`,
      items: [
        {
          id: '',
          prefix: 'x =',
          points: 2,
          subtopic: 'e-exponencialis-egyenletek',
          answer: { kind: 'number', value: 2 },
          explain: r`$32=2^5$, ezért $3x-1=5$, ahonnan $x=2$.`,
        },
      ],
    },
    {
      badge: 'Algebrai tört',
      intro: r`Melyik kifejezéssel egyenlő az $\dfrac{x^2-25}{x^2+5x}$ tört, ha $x\ne0$ és $x\ne-5$?`,
      items: [
        {
          id: '',
          points: 2,
          subtopic: 'e-algebrai-tortek',
          answer: { kind: 'choice', options: [r`$-\dfrac5x$`, r`$\dfrac{x+5}{x}$`, r`$\dfrac{x-5}{x}$`, r`$\dfrac{x-5}{x+5}$`], correct: 2 },
          explain: r`$\dfrac{(x-5)(x+5)}{x(x+5)}=\dfrac{x-5}{x}$. Csak szorzótényezővel egyszerűsíthetünk, az $x^2$ tagokkal nem.`,
        },
      ],
    },
    {
      badge: 'Alapfüggvények',
      intro: r`Az ábrán az $f$, a $g$ és a $h$ függvény grafikonjának egy-egy részlete látható. Válassza ki mindegyik függvény hozzárendelési szabályát!`,
      figure: (
        <Plot
          x={[-4, 5]}
          y={[-4, 4]}
          curves={[
            { f: (x) => 2 ** x },
            { f: (x) => Math.log2(x), from: 0.05, color: '#0284c7' },
            { f: (x) => 1 / x, to: -0.2, color: '#059669' },
            { f: (x) => 1 / x, from: 0.2, color: '#059669' },
          ]}
          points={[
            { x: 1, y: 2, name: 'f', dx: 14, dy: 5 },
            { x: 4, y: 2, name: 'g' },
            { x: -1, y: -1, name: 'h', dx: -10, dy: 18 },
          ]}
          label="az f, a g és a h függvény grafikonja"
        />
      ),
      items: [
        {
          id: 'a',
          prompt: r`Az $f$ függvény:`,
          points: 1,
          subtopic: 'e-alapfuggvenyek',
          answer: { kind: 'choice', options: GRAPH_OPTIONS, correct: 1 },
          explain: r`A grafikon átmegy a $(0;1)$ és az $(1;2)$ ponton, és végig az $x$ tengely fölött van: ez a $2^x$.`,
        },
        {
          id: 'b',
          prompt: r`A $g$ függvény:`,
          points: 1,
          subtopic: 'e-alapfuggvenyek',
          answer: { kind: 'choice', options: GRAPH_OPTIONS, correct: 2 },
          explain: r`A grafikon átmegy az $(1;0)$ és a $(4;2)$ ponton, hiszen $\log_21=0$ és $\log_24=2$. A $\sqrt x$ grafikonja is átmegy a $(4;2)$ ponton, de az $(1;0)$ ponton nem.`,
        },
        {
          id: 'c',
          prompt: r`A $h$ függvény:`,
          points: 1,
          subtopic: 'e-alapfuggvenyek',
          answer: { kind: 'choice', options: GRAPH_OPTIONS, correct: 3 },
          explain: r`A kétágú görbe (hiperbola) átmegy az $(1;1)$ és a $(-1;-1)$ ponton: ez az $\dfrac1x$.`,
        },
      ],
    },
    {
      badge: 'Igaz vagy hamis?',
      intro: 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!',
      items: [
        {
          id: 'a',
          prompt: r`Ha egy pozitív egész szám osztható $4$-gyel és $6$-tal, akkor $24$-gyel is osztható.`,
          points: 1,
          subtopic: 'e-oszthatosag',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: r`Ellenpélda a $12$. A két feltételből csak a $[4;6]=12$-vel való oszthatóság következik.`,
        },
        {
          id: 'b',
          prompt: 'Minden téglalap átlói egyenlő hosszúak.',
          points: 1,
          subtopic: 'e-negyszogek-sokszogek',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: r`Az $a$ és $b$ oldalú téglalap mindkét átlója $\sqrt{a^2+b^2}$ hosszú.`,
        },
        {
          id: 'c',
          prompt: 'Öt különböző szám mediánja mindig az öt szám egyike.',
          points: 1,
          subtopic: 'e-kozepertekek-szoras',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: 'Páratlan sok adat mediánja a nagyság szerint rendezett sor középső eleme, itt a harmadik szám.',
        },
      ],
    },
    {
      badge: 'Téglatest',
      intro: r`Egy téglatest alakú, üres akvárium alaplapjának belső méretei $50$ cm és $30$ cm. Hány centiméter magasan áll benne a víz, ha $24$ liter vizet öntünk bele?`,
      items: [
        {
          id: '',
          suffix: 'cm',
          points: 2,
          subtopic: 'e-hasab-henger',
          answer: { kind: 'number', value: 16 },
          explain: r`$24$ liter $=24\,000\text{ cm}^3$, az alaplap területe $50\cdot30=1500\text{ cm}^2$, a vízmagasság $24\,000:1500=16$ cm.`,
        },
      ],
    },
    {
      badge: 'Paralelogramma, vektorok',
      intro: r`Az $ABCD$ paralelogramma három csúcsa $A(-2;1)$, $B(4;3)$ és $D(-1;5)$.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg az átlók metszéspontjának koordinátáit!',
          points: 1,
          subtopic: 'e-pontok-tavolsag',
          answer: { kind: 'point', x: 1.5, y: 4 },
          explain: r`Az átlók felezik egymást, ezért a metszéspont a $BD$ átló felezőpontja: $\left(\dfrac{4-1}{2};\dfrac{3+5}{2}\right)=(1{,}5;4)$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg a $C$ csúcs koordinátáit!`,
          points: 2,
          subtopic: 'e-vektorok',
          answer: { kind: 'point', x: 5, y: 7 },
          explain: r`$\overrightarrow{AB}=(6;2)$, és $\overrightarrow{DC}=\overrightarrow{AB}$, ezért $C(-1+6;\,5+2)=(5;7)$.`,
        },
      ],
    },
    {
      badge: 'Kombináció',
      intro: r`Egy cukrászdában $9$-féle fagylalt kapható. Hányféleképpen választhatunk ki közülük $3$ különbözőt, ha a sorrend nem számít?`,
      items: [
        {
          id: '',
          prefix: 'A lehetőségek száma:',
          points: 2,
          subtopic: 'e-kombinacio',
          answer: { kind: 'number', value: 84 },
          explain: r`$\dbinom93=\dfrac{9\cdot8\cdot7}{3\cdot2\cdot1}=84$.`,
        },
      ],
    },
    {
      badge: 'Százalékszámítás',
      intro: r`Egy kabát árát először $30\%$-kal, majd a már csökkentett árat további $15\%$-kal csökkentették. Összesen hány százalékkal lett olcsóbb a kabát az eredeti árhoz képest? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'A csökkenés:', value: 40.5, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`Az első csökkentés után az ár az eredeti $0{,}7$-szerese, a második után ennek a $0{,}85$-szorosa: $0{,}7\cdot0{,}85=0{,}595$.

Az új ár az eredeti $59{,}5\%$-a, tehát a kabát $40{,}5\%$-kal lett olcsóbb. (A két százalék nem adható össze, mert más az alapjuk.)`,
            rubric: [
              { text: r`A két szorzó $0{,}7$ és $0{,}85$.`, points: 1 },
              { text: r`Az új ár az eredeti $0{,}7\cdot0{,}85=0{,}595$-szöröse.`, points: 1 },
              { text: r`A csökkenés $40{,}5\%$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Valószínűség',
      intro: r`Negyven egyforma kártyára felírták az egész számokat $1$-től $40$-ig, mindegyikre egyet. Véletlenszerűen kihúzunk egy kártyát. Mekkora a valószínűsége, hogy a rajta lévő szám osztható $4$-gyel vagy $5$-tel? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 4,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 0.4 }],
          answer: {
            kind: 'self',
            solution: r`Az összes eset száma $40$.

A $4$ többszöröseiből $10$, az $5$ többszöröseiből $8$ van $40$-ig. Mindkettővel a $20$ többszörösei oszthatók, ezekből $2$ van ($20$ és $40$), ezeket kétszer számoltuk.

A kedvező esetek száma $10+8-2=16$, a valószínűség $\dfrac{16}{40}=0{,}4$.`,
            rubric: [
              { text: r`$10$ szám osztható $4$-gyel, és $8$ szám osztható $5$-tel.`, points: 1 },
              { text: r`Mindkettővel $2$ szám osztható.`, points: 1 },
              { text: r`A kedvező esetek száma $16$.`, points: 1 },
              { text: r`A valószínűség $\frac{16}{40}=0{,}4$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. A rész ─────────────
    {
      badge: 'Egyenlet, egyenletrendszer',
      intro: 'Oldja meg az alábbi feladatokat!',
      items: [
        {
          id: 'a',
          prompt: r`Oldja meg a valós számok halmazán a $(2x-1)(x+3)=x^2+4x+9$ egyenletet!`,
          points: 5,
          subtopic: 'e-masodfoku-egyenlet',
          finals: [
            { label: 'A kisebb gyök:', value: -4 },
            { label: 'A nagyobb gyök:', value: 3 },
          ],
          answer: {
            kind: 'self',
            solution: r`A bal oldalon felbontjuk a zárójeleket: $2x^2+5x-3=x^2+4x+9$.

Nullára rendezve $x^2+x-12=0$. A megoldóképletből

$$
x=\frac{-1\pm\sqrt{1+48}}{2}=\frac{-1\pm7}{2},
$$

tehát $x_1=3$ és $x_2=-4$.

Ellenőrzés: $x=3$ esetén mindkét oldal $30$, $x=-4$ esetén mindkét oldal $9$.`,
            rubric: [
              { text: r`Zárójelfelbontás: $2x^2+5x-3$.`, points: 1 },
              { text: r`Nullára rendezés: $x^2+x-12=0$.`, points: 1 },
              { text: r`A gyökök $3$ és $-4$.`, points: 2 },
              { text: 'Ellenőrzés vagy az ekvivalens átalakításokra hivatkozás.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy papírboltban $3$ füzet és $5$ toll együtt $2950$ Ft-ba kerül. A következő héten a füzet ára $20\%$-kal csökken, a toll ára $10\%$-kal nő, így $5$ füzetért és $2$ tollért összesen $2504$ Ft-ot kell fizetni. Mennyibe került eredetileg egy füzet, illetve egy toll?`,
          points: 7,
          subtopic: 'e-egyenletrendszerek',
          finals: [
            { label: 'Egy füzet:', value: 450, suffix: 'Ft' },
            { label: 'Egy toll:', value: 320, suffix: 'Ft' },
          ],
          answer: {
            kind: 'self',
            solution: r`Legyen egy füzet eredeti ára $x$ Ft, egy tollé $y$ Ft. Ekkor $3x+5y=2950$.

Az új árak $0{,}8x$ és $1{,}1y$, ezért $5\cdot0{,}8x+2\cdot1{,}1y=2504$, azaz $4x+2{,}2y=2504$.

Az első egyenlet $4$-szereséből kivonjuk a második $3$-szorosát:

$$
20y-6{,}6y=11\,800-7512,\qquad 13{,}4y=4288,\qquad y=320.
$$

Az első egyenletbe helyettesítve $3x=2950-1600=1350$, tehát $x=450$.

Ellenőrzés: $3\cdot450+5\cdot320=2950$, az új árak $360$ Ft és $352$ Ft, és $5\cdot360+2\cdot352=2504$. Egy füzet $450$ Ft-ba, egy toll $320$ Ft-ba került.`,
            rubric: [
              { text: r`Az ismeretlenek bevezetése, $3x+5y=2950$.`, points: 1 },
              { text: r`Az új árak $0{,}8x$ és $1{,}1y$.`, points: 1 },
              { text: r`A második egyenlet: $4x+2{,}2y=2504$.`, points: 1 },
              { text: 'Az egyik ismeretlen helyes kiküszöbölése.', points: 1 },
              { text: r`A toll ára $320$ Ft.`, points: 1 },
              { text: r`A füzet ára $450$ Ft.`, points: 1 },
              { text: 'Ellenőrzés a szöveg alapján.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Háromszög',
      intro: r`Egy háromszög alakú telek $AB$ oldala $60$ m hosszú, az $A$ csúcsnál $48^\circ$-os, a $B$ csúcsnál $75^\circ$-os szög van.`,
      figure: <TriangleLotFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki a telek másik két oldalának hosszát!',
          points: 4,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [
            { label: 'AC =', value: 69.104, tol: 0.11, suffix: 'm' },
            { label: 'BC =', value: 53.166, tol: 0.11, suffix: 'm' },
          ],
          answer: {
            kind: 'self',
            solution: r`A $C$ csúcsnál lévő szög $180^\circ-48^\circ-75^\circ=57^\circ$.

A szinusztétel szerint

$$
AC=60\cdot\frac{\sin75^\circ}{\sin57^\circ}\approx69{,}1\text{ m},\qquad BC=60\cdot\frac{\sin48^\circ}{\sin57^\circ}\approx53{,}2\text{ m}.
$$`,
            rubric: [
              { text: r`A harmadik szög $57^\circ$.`, points: 1 },
              { text: 'A szinusztétel helyes felírása.', points: 1 },
              { text: r`$AC\approx69{,}1$ m.`, points: 1 },
              { text: r`$BC\approx53{,}2$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hány négyzetméter a telek területe?',
          points: 3,
          subtopic: 'e-kerulet-terulet',
          finals: [{ label: 'A terület:', value: 1540.63, tol: 4, suffix: 'm²' }],
          answer: {
            kind: 'self',
            solution: r`Két oldalból és a közbezárt szögből:

$$
T=\frac{AB\cdot AC\cdot\sin48^\circ}{2}\approx\frac{60\cdot69{,}1\cdot\sin48^\circ}{2}\approx1541\text{ m}^2.
$$`,
            rubric: [
              { text: 'A megfelelő területképlet (vagy egy magasság helyes felírása).', points: 1 },
              { text: 'Helyes behelyettesítés.', points: 1 },
              { text: r`$T\approx1541\text{ m}^2$ (a kerekítésekből adódó kis eltérés elfogadható).`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A $C$ csúcsból egyenes ösvény vezet az $AB$ oldal $F$ felezőpontjához. Milyen hosszú az ösvény?`,
          points: 4,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [{ label: 'Az ösvény hossza:', value: 53.861, tol: 0.15, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`Az $AFC$ háromszögben $AF=30$ m, $AC\approx69{,}1$ m, a közbezárt szög $48^\circ$. A koszinusztétel szerint

$$
CF^2\approx30^2+69{,}1^2-2\cdot30\cdot69{,}1\cdot\cos48^\circ\approx2901,
$$

ahonnan $CF\approx53{,}9$ m.`,
            rubric: [
              { text: r`Az $AFC$ (vagy a $BFC$) háromszög kiválasztása, $AF=30$ m.`, points: 1 },
              { text: 'A koszinusztétel helyes felírása.', points: 1 },
              { text: r`$CF^2\approx2901$.`, points: 1 },
              { text: r`$CF\approx53{,}9$ m.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Két adatsor összehasonlítása',
      intro: r`Tíz egymást követő munkanapon feljegyezték, hány percet késett reggel az A és a B buszjárat.

| nap | 1. | 2. | 3. | 4. | 5. | 6. | 7. | 8. | 9. | 10. |
|---|---|---|---|---|---|---|---|---|---|---|
| A járat | $4$ | $3$ | $5$ | $4$ | $2$ | $4$ | $6$ | $3$ | $5$ | $4$ |
| B járat | $1$ | $8$ | $0$ | $4$ | $10$ | $2$ | $5$ | $1$ | $6$ | $3$ |`,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki mindkét járat késéseinek átlagát és szórását! Ezek alapján melyik járat közlekedik kiszámíthatóbban? Válaszát indokolja!',
          points: 5,
          subtopic: 'e-kozepertekek-szoras',
          finals: [
            { label: 'Az A járat átlaga:', value: 4, suffix: 'perc' },
            { label: 'A B járat átlaga:', value: 4, suffix: 'perc' },
            { label: 'Az A járat szórása:', value: 1.0954, tol: 0.006, suffix: 'perc' },
            { label: 'A B járat szórása:', value: 3.0984, tol: 0.006, suffix: 'perc' },
          ],
          solutionFigure: <DelayDots a={[4, 3, 5, 4, 2, 4, 6, 3, 5, 4]} b={[1, 8, 0, 4, 10, 2, 5, 1, 6, 3]} mean={4} />,
          answer: {
            kind: 'self',
            solution: r`Mindkét járat késéseinek összege $40$ perc, ezért mindkét átlag $4$ perc.

Az átlagtól való eltérések négyzetösszege az A járatnál $12$, a B járatnál $96$, így a szórások

$$
\sigma_A=\sqrt{\frac{12}{10}}\approx1{,}10\text{ perc},\qquad \sigma_B=\sqrt{\frac{96}{10}}\approx3{,}10\text{ perc}.
$$

Az átlagos késés azonos, de az A járat szórása kisebb, ezért az A járat közlekedik kiszámíthatóbban.`,
            rubric: [
              { text: r`Mindkét átlag $4$ perc.`, points: 2 },
              { text: r`Az A járat szórása $\approx1{,}10$ perc (számológéppel, részletezés nélkül is elfogadható).`, points: 1 },
              { text: r`A B járat szórása $\approx3{,}10$ perc.`, points: 1 },
              { text: 'Az A járat a kiszámíthatóbb, indoklás a kisebb szórással.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Adja meg a B járat késéseinek mediánját, valamint mindkét járat késéseinek terjedelmét!',
          points: 3,
          subtopic: 'e-kozepertekek-szoras',
          finals: [
            { label: 'A B járat mediánja:', value: 3.5, suffix: 'perc' },
            { label: 'Az A járat terjedelme:', value: 4, suffix: 'perc' },
            { label: 'A B járat terjedelme:', value: 10, suffix: 'perc' },
          ],
          answer: {
            kind: 'self',
            solution: r`A B járat adatai sorba rendezve: $0$, $1$, $1$, $2$, $3$, $4$, $5$, $6$, $8$, $10$. A két középső adat a $3$ és a $4$, a medián $3{,}5$ perc.

A terjedelem az A járatnál $6-2=4$ perc, a B járatnál $10-0=10$ perc.`,
            rubric: [
              { text: 'A B járat adatainak rendezése, a két középső adat megtalálása.', points: 1 },
              { text: r`A medián $3{,}5$ perc.`, points: 1 },
              { text: r`A terjedelmek $4$ perc és $10$ perc.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A 11. munkanap adatával együtt a B járat átlagos késése $5$ percre nőtt. Hány percet késett a B járat a 11. napon?`,
          points: 2,
          subtopic: 'e-kozepertekek-szoras',
          finals: [{ label: 'A késés:', value: 15, suffix: 'perc' }],
          answer: {
            kind: 'self',
            solution: r`A $11$ nap késéseinek összege $11\cdot5=55$ perc, az első $10$ napé $40$ perc. A 11. napon a késés $55-40=15$ perc volt.`,
            rubric: [
              { text: r`A $11$ adat összege $55$.`, points: 1 },
              { text: r`A késés $15$ perc.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A táblázatban szereplő $10$ nap közül véletlenszerűen kiválasztunk két különbözőt. Mekkora a valószínűsége, hogy a B járat mindkét napon legalább $5$ percet késett?`,
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 6 / 45, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`A B járat $4$ napon késett legalább $5$ percet ($5$, $6$, $8$ és $10$ percet).

Az összes eset száma $\dbinom{10}{2}=45$, a kedvezőké $\dbinom42=6$.

A valószínűség $\dfrac{6}{45}=\dfrac{2}{15}\approx0{,}133$.`,
            rubric: [
              { text: r`$4$ megfelelő nap van.`, points: 1 },
              { text: r`Az összes eset száma $45$, a kedvezőké $6$.`, points: 1 },
              { text: r`A valószínűség $\approx0{,}133$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. B rész ─────────────
    {
      badge: 'Összeszámlálás, halmazok',
      intro: r`Egy szabadulószobában háromjegyű kóddal nyíló számzárat használnak. A kód mindhárom helyén a $0,1,2,\dots,9$ számjegyek bármelyike állhat (az első helyen a $0$ is).`,
      items: [
        {
          id: 'a',
          prompt: 'Hány olyan kód van, amelyben legalább két számjegy megegyezik?',
          points: 3,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'A kódok száma:', value: 280 }],
          answer: {
            kind: 'self',
            solution: r`Összesen $10^3=1000$ kód van. Csupa különböző számjegyből $10\cdot9\cdot8=720$ kód áll.

A többi $1000-720=280$ kódban van legalább két azonos számjegy.`,
            rubric: [
              { text: r`Az összes kód száma $1000$.`, points: 1 },
              { text: r`A csupa különböző számjegyű kódok száma $720$.`, points: 1 },
              { text: r`$280$ kód.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy csapat megtudta, hogy a kód számjegyeinek szorzata $12$. Hány ilyen kód van?`,
          points: 5,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'A kódok száma:', value: 15 }],
          answer: {
            kind: 'self',
            solution: r`A $12$-t három számjegy szorzatára bontjuk, a sorrendtől eltekintve: $1\cdot2\cdot6$, $1\cdot3\cdot4$ és $2\cdot2\cdot3$. (Az $1\cdot1\cdot12$ nem jó, mert a $12$ nem számjegy.)

- Az $1,2,6$ számjegyek $3!=6$-féle sorrendben állhatnak.
- Az $1,3,4$ számjegyek szintén $6$-féle sorrendben állhatnak.
- A $2,2,3$ számjegyek $3$-féle sorrendben állhatnak.

Összesen $6+6+3=15$ ilyen kód van.`,
            rubric: [
              { text: 'Legalább két megfelelő számjegyhármas megtalálása.', points: 1 },
              { text: 'Mindhárom számjegyhármas megtalálása, több nincs.', points: 1 },
              { text: r`A különböző számjegyekből $6$–$6$ kód készíthető.`, points: 1 },
              { text: r`A $2,2,3$ számjegyekből $3$ kód készíthető.`, points: 1 },
              { text: r`Összesen $15$ kód.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Múlt hónapban $90$ csapatot kérdeztek meg a két legnépszerűbb szobáról. A Piramis szobát $52$, a Laboratórium szobát $45$ csapat próbálta már ki, $11$ csapat pedig egyiket sem. Hány csapat próbálta ki mindkét szobát?`,
          points: 3,
          subtopic: 'e-halmazmuveletek',
          finals: [{ label: 'Mindkettőt kipróbálta:', value: 18, suffix: 'csapat' }],
          solutionFigure: <VennTwo names={['Piramis', 'Laboratórium']} values={[34, 18, 27, 11]} />,
          answer: {
            kind: 'self',
            solution: r`Legalább az egyik szobát $90-11=79$ csapat próbálta ki.

Az $52+45=97$ összegben a mindkét szobát kipróbálókat kétszer számoltuk, ezért számuk $97-79=18$.`,
            rubric: [
              { text: r`Legalább az egyik szobát $79$ csapat próbálta ki.`, points: 1 },
              { text: 'A logikai szita (vagy a halmazábra) helyes alkalmazása.', points: 1 },
              { text: r`$18$ csapat.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A $90$ csapat közül véletlenszerűen kisorsolnak kettőt. Mekkora a valószínűsége, hogy mindkét kisorsolt csapat pontosan az egyik szobát próbálta ki a kettő közül?`,
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 1830 / 4005, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`Pontosan az egyik szobát $79-18=61$ csapat próbálta ki.

A valószínűség

$$
\frac{\binom{61}{2}}{\binom{90}{2}}=\frac{1830}{4005}\approx0{,}457.
$$`,
            rubric: [
              { text: r`Pontosan az egyik szobát $61$ csapat próbálta ki.`, points: 1 },
              { text: r`Az összes eset $\binom{90}{2}=4005$, a kedvező $\binom{61}{2}=1830$.`, points: 1 },
              { text: r`A valószínűség $\approx0{,}457$.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: 'Az egyik szobában öt különböző rejtvényt kell megoldani, köztük a térképet és a széfet. A rejtvények sorrendje tetszőleges, de a térképet a széf előtt (nem feltétlenül közvetlenül előtte) kell megoldani. Hányféle sorrend lehetséges?',
          points: 3,
          subtopic: 'e-permutacio-variacio',
          finals: [{ label: 'A sorrendek száma:', value: 60 }],
          answer: {
            kind: 'self',
            solution: r`Az öt rejtvénynek $5!=120$ sorrendje van.

A térkép és a széf felcserélésével a sorrendek párokba állíthatók, és minden párból pontosan az egyikben van a térkép előbb. A megfelelő sorrendek száma $120:2=60$.`,
            rubric: [
              { text: r`Az összes sorrend száma $120$.`, points: 1 },
              { text: 'Annak indoklása, hogy a sorrendek fele megfelelő (vagy más helyes gondolatmenet).', points: 1 },
              { text: r`$60$ sorrend.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Henger és hasáb',
      intro: r`Egy konzervgyár henger alakú dobozokat készít. A doboz alapkörének sugara $4$ cm, magassága $11$ cm. (A lemez vastagságától eltekintünk.) A dobozokat tizenkettesével, egy rétegben, $3$ sorban és $4$ oszlopban, szorosan egymás mellé állítva téglatest alakú kartondobozba csomagolják; a kartondoboz belső magassága is $11$ cm.`,
      figure: <CanPackingFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Belefér-e fél liter paradicsomlé egy konzervdobozba? Válaszát számítással indokolja!',
          points: 3,
          subtopic: 'e-hasab-henger',
          finals: [{ label: 'A doboz térfogata:', value: 552.92, tol: 1, suffix: 'cm³' }],
          answer: {
            kind: 'self',
            solution: r`A doboz térfogata $V=4^2\pi\cdot11=176\pi\approx552{,}9\text{ cm}^3$.

Fél liter $=500\text{ cm}^3$, ez kisebb a térfogatnál, tehát belefér.`,
            rubric: [
              { text: r`$V\approx552{,}9\text{ cm}^3$.`, points: 1 },
              { text: r`Fél liter $=500\text{ cm}^3$ (vagy a térfogat literben).`, points: 1 },
              { text: 'Válasz: belefér.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy konzervdoboz elkészítéséhez az illesztések miatt a felszínénél $8\%$-kal több lemez kell. Legfeljebb hány konzervdobozhoz elegendő $20\text{ m}^2$ lemez?`,
          points: 5,
          subtopic: 'e-hasab-henger',
          finals: [
            { label: 'Egy doboz felszíne:', value: 376.99, tol: 1, suffix: 'cm²' },
            { label: 'A dobozok száma:', value: 491 },
          ],
          answer: {
            kind: 'self',
            solution: r`A doboz felszíne $A=2\cdot4\pi\cdot(4+11)=120\pi\approx377{,}0\text{ cm}^2$.

Egy dobozhoz $377{,}0\cdot1{,}08\approx407{,}2\text{ cm}^2$ lemez kell.

$20\text{ m}^2=200\,000\text{ cm}^2$, és $200\,000:407{,}2\approx491{,}2$, tehát a lemez legfeljebb $491$ dobozhoz elegendő.`,
            rubric: [
              { text: 'A henger felszínképletének helyes alkalmazása.', points: 1 },
              { text: r`A felszín $\approx377\text{ cm}^2$.`, points: 1 },
              { text: r`Egy dobozhoz $\approx407{,}2\text{ cm}^2$ lemez kell.`, points: 1 },
              { text: r`$20\text{ m}^2=200\,000\text{ cm}^2$.`, points: 1 },
              { text: r`$491$ doboz (lefelé kerekítve).`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A kartondoboz belső térfogatának hány százaléka marad üresen, amikor benne van a $12$ konzervdoboz?`,
          points: 4,
          subtopic: 'e-hasab-henger',
          finals: [{ label: 'Az üres rész:', value: 21.46, tol: 0.3, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`Egy konzervdoboz átmérője $8$ cm, ezért a kartondoboz belső alapélei $3\cdot8=24$ cm és $4\cdot8=32$ cm.

A kartondoboz térfogata $24\cdot32\cdot11=8448\text{ cm}^3$, a $12$ konzervdobozé $12\cdot176\pi\approx6635\text{ cm}^3$.

Az üres rész aránya $1-\dfrac{6635}{8448}\approx0{,}215$, tehát a térfogat körülbelül $21{,}5\%$-a marad üresen.`,
            rubric: [
              { text: r`Az alapélek $24$ cm és $32$ cm.`, points: 1 },
              { text: r`A kartondoboz térfogata $8448\text{ cm}^3$.`, points: 1 },
              { text: r`A $12$ konzervdoboz térfogata $\approx6635\text{ cm}^3$.`, points: 1 },
              { text: r`Az üres rész $\approx21{,}5\%$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Elfér-e az üres, lezárt kartondobozban egy $41$ cm hosszú, egyenes, vékony pálca? Válaszát számítással indokolja!`,
          points: 2,
          subtopic: 'e-hasab-henger',
          finals: [{ label: 'A testátló:', value: 41.485, tol: 0.09, suffix: 'cm' }],
          answer: {
            kind: 'self',
            solution: r`A téglatestben elhelyezhető leghosszabb szakasz a testátló: $\sqrt{24^2+32^2+11^2}=\sqrt{1721}\approx41{,}5$ cm.

Ez nagyobb $41$ cm-nél, tehát a pálca elfér (a testátló mentén).`,
            rubric: [
              { text: r`A testátló $\approx41{,}5$ cm.`, points: 1 },
              { text: 'Válasz: elfér.', points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: 'A gyár egy kisebb, az eredetihez hasonló konzervdobozt is tervez, amelynek térfogata az eredeti fele. Hány centiméter magas a kisebb doboz?',
          points: 3,
          subtopic: 'e-hasonlosag',
          finals: [{ label: 'A magasság:', value: 8.7307, tol: 0.05, suffix: 'cm' }],
          answer: {
            kind: 'self',
            solution: r`Hasonló testek térfogatának aránya a hasonlóság arányának köbe: $\lambda^3=\dfrac12$, ahonnan $\lambda=\sqrt[3]{0{,}5}\approx0{,}794$.

A kisebb doboz magassága $11\cdot0{,}794\approx8{,}7$ cm.`,
            rubric: [
              { text: r`$\lambda^3=\frac12$ (a térfogatok aránya a hasonlóság arányának köbe).`, points: 1 },
              { text: r`$\lambda\approx0{,}794$.`, points: 1 },
              { text: r`A magasság $\approx8{,}7$ cm.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sorozatok',
      intro: r`Andris és Bea $20$ hetes futóedzésbe kezd. Andris az első héten $12$ km-t fut, és minden további héten $1{,}5$ km-rel többet, mint az előzőn. Bea az első héten $10$ km-t fut, és minden további héten $8\%$-kal többet, mint az előzőn.`,
      items: [
        {
          id: 'a',
          prompt: r`Hány kilométert fut Andris a 20. héten, és hány kilométert a $20$ hét alatt összesen?`,
          points: 4,
          subtopic: 'e-szamtani-sorozat',
          finals: [
            { label: 'A 20. héten:', value: 40.5, suffix: 'km' },
            { label: 'Összesen:', value: 525, suffix: 'km' },
          ],
          answer: {
            kind: 'self',
            solution: r`Andris heti távjai számtani sorozatot alkotnak: $a_1=12$, $d=1{,}5$.

A 20. héten $a_{20}=12+19\cdot1{,}5=40{,}5$ km-t fut.

Összesen $S_{20}=\dfrac{12+40{,}5}{2}\cdot20=525$ km-t fut.`,
            rubric: [
              { text: r`Számtani sorozat, $a_1=12$, $d=1{,}5$.`, points: 1 },
              { text: r`$a_{20}=40{,}5$ km.`, points: 1 },
              { text: 'Az összegképlet helyes alkalmazása.', points: 1 },
              { text: r`$S_{20}=525$ km.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány kilométert fut Bea a $20$ hét alatt összesen? Válaszát egész kilométerre kerekítve adja meg!`,
          points: 3,
          subtopic: 'e-mertani-sorozat',
          finals: [{ label: 'Összesen:', value: 458, suffix: 'km' }],
          answer: {
            kind: 'self',
            solution: r`Bea heti távjai mértani sorozatot alkotnak: $a_1=10$, $q=1{,}08$. Az első $20$ tag összege

$$
S_{20}=10\cdot\frac{1{,}08^{20}-1}{1{,}08-1}\approx457{,}6,
$$

tehát Bea összesen körülbelül $458$ km-t fut.`,
            rubric: [
              { text: r`Mértani sorozat, $q=1{,}08$.`, points: 1 },
              { text: 'Helyes behelyettesítés az összegképletbe.', points: 1 },
              { text: r`$\approx458$ km.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Hányadik héten fut Bea először $30$ km-nél többet?`,
          points: 5,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [{ label: 'A hét sorszáma:', value: 16 }],
          answer: {
            kind: 'self',
            solution: r`Az $n$. héten Bea $10\cdot1{,}08^{n-1}$ km-t fut. A $10\cdot1{,}08^{n-1}>30$ egyenlőtlenségből $1{,}08^{n-1}>3$.

A tízes alapú logaritmusfüggvény szigorúan növekvő, ezért

$$
n-1>\frac{\lg3}{\lg1{,}08}\approx14{,}27,\qquad n>15{,}27.
$$

Bea a 16. héten fut először $30$ km-nél többet. (Ellenőrzés: a 15. héten kb. $29{,}4$ km-t, a 16. héten kb. $31{,}7$ km-t fut.)`,
            rubric: [
              { text: r`Az $n$. heti táv $10\cdot1{,}08^{n-1}$ km.`, points: 1 },
              { text: r`$1{,}08^{n-1}>3$ (vagy a megfelelő egyenlet).`, points: 1 },
              { text: 'A logaritmus helyes alkalmazása (vagy a szomszédos hetek kiszámítása).', points: 1 },
              { text: r`$n-1\approx14{,}27$.`, points: 1 },
              { text: r`Válasz: a 16. héten.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Andris egyenletes tempóban fut, egy kilométert $5$ perc $20$ másodperc alatt tesz meg. Hány perc alatt fut le $10{,}5$ km-t, és hány km/h a sebessége?`,
          points: 3,
          subtopic: 'e-aranyossag',
          finals: [
            { label: 'Az idő:', value: 56, suffix: 'perc' },
            { label: 'A sebesség:', value: 11.25, tol: 0.051, suffix: 'km/h' },
          ],
          answer: {
            kind: 'self',
            solution: r`$5$ perc $20$ másodperc $=320$ másodperc.

A $10{,}5$ km megtételéhez $10{,}5\cdot320=3360$ másodperc, azaz $56$ perc kell.

Egy óra $3600$ másodperc, ezért a sebesség $3600:320=11{,}25$ km/h.`,
            rubric: [
              { text: r`Helyes időátváltás ($320$ másodperc vagy $\frac{16}{3}$ perc).`, points: 1 },
              { text: r`$56$ perc.`, points: 1 },
              { text: r`$11{,}25$ km/h.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`Bea a hét hét napjából (hétfőtől vasárnapig) $3$ futónapot jelöl ki úgy, hogy a héten belül ne legyen két egymást követő futónap. Hányféleképpen teheti ezt meg?`,
          points: 2,
          subtopic: 'e-osszeszamlalas',
          finals: [{ label: 'A lehetőségek száma:', value: 10 }],
          answer: {
            kind: 'self',
            solution: r`A $4$ pihenőnap mellett $5$ hely van (előttük, közöttük és utánuk), és mindegyik helyre legfeljebb egy futónap kerülhet. A $3$ futónap helyét $\dbinom53=10$-féleképpen választhatjuk ki.

(A tíz lehetőség rendszerezett felsorolása is teljes értékű megoldás.)`,
            rubric: [
              { text: 'Helyes gondolatmenet vagy rendszerezett felsorolás.', points: 1 },
              { text: r`$10$ lehetőség.`, points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
