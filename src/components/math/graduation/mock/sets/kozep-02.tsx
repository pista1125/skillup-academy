import type { GradMockExam } from '../types';
import { LadderFigure, PieChart, Plot, PyramidFigure, TrapezoidFigure } from '../figures';

const r = String.raw;
const jet = (x: number) => -0.5 * x * x + 3 * x;

/** 2. próbaérettségi, középszint. Saját feladatok; szerkezet: 12 rövid (30 pont) + 3 (36 pont) + 3 × 17 pont. */
export const kozep2: GradMockExam = {
  level: 'kozep',
  index: 2,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Intervallumok',
      intro: r`Adott az $A=[-2;5[$ és a $B=\;]1;8]$ intervallum. Sorolja fel az $A\cap B$ halmaz egész elemeit!`,
      items: [
        {
          id: '',
          prefix: 'Az egész elemek:',
          points: 3,
          subtopic: 'e-szamhalmazok-intervallumok',
          answer: { kind: 'set', values: [2, 3, 4] },
          explain: r`$A\cap B=\;]1;5[$. Az $1$ nem eleme $B$-nek, az $5$ nem eleme $A$-nak, ezért az egész elemek: $2$, $3$, $4$.`,
        },
      ],
    },
    {
      badge: 'Normálalak',
      intro: r`A fény egy másodperc alatt $3\cdot10^5$ km-t tesz meg, és a Napról $500$ másodperc alatt ér a Földre. A Nap–Föld távolság kilométerben kifejezve, normálalakban: $a\cdot10^k$.`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg az $a$ értékét!`,
          prefix: 'a =',
          points: 1,
          subtopic: 'e-normalalak-kerekites',
          answer: { kind: 'number', value: 1.5 },
          explain: r`$3\cdot10^5\cdot500=1500\cdot10^5=1{,}5\cdot10^8$. A normálalakban $1\le a<10$, ezért $a=1{,}5$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg a $k$ értékét!`,
          prefix: 'k =',
          points: 1,
          subtopic: 'e-normalalak-kerekites',
          answer: { kind: 'number', value: 8 },
          explain: r`$1500\cdot10^5=1{,}5\cdot10^3\cdot10^5=1{,}5\cdot10^8$.`,
        },
      ],
    },
    {
      badge: 'Átlag',
      intro: r`Öt szám átlaga $14$. Ha egy hatodik számot is hozzájuk veszünk, a hat szám átlaga $15$ lesz. Melyik ez a hatodik szám?`,
      items: [
        {
          id: '',
          prefix: 'A hatodik szám:',
          points: 2,
          subtopic: 'e-kozepertekek-szoras',
          answer: { kind: 'number', value: 20 },
          explain: r`Az öt szám összege $5\cdot14=70$, a hat számé $6\cdot15=90$, a hatodik szám $90-70=20$.`,
        },
      ],
    },
    {
      badge: 'Egyenletrendszer',
      intro: r`Oldja meg a következő egyenletrendszert a valós számpárok halmazán! $\quad 3x+2y=16,\quad 5x-y=18$`,
      items: [
        {
          id: 'a',
          prefix: 'x =',
          points: 1,
          subtopic: 'e-egyenletrendszerek',
          answer: { kind: 'number', value: 4 },
          explain: r`A második egyenletből $y=5x-18$. Ezt az elsőbe írva $3x+10x-36=16$, ahonnan $13x=52$, $x=4$.`,
        },
        {
          id: 'b',
          prefix: 'y =',
          points: 1,
          subtopic: 'e-egyenletrendszerek',
          answer: { kind: 'number', value: 2 },
          explain: r`$y=5\cdot4-18=2$. Ellenőrzés: $3\cdot4+2\cdot2=16$.`,
        },
      ],
    },
    {
      badge: 'Thalész-tétel',
      intro: r`Egy kör $AB$ átmérője $26$ cm hosszú. A körvonal $C$ pontjára $AC=10$ cm. Hány centiméter hosszú a $BC$ húr?`,
      items: [
        {
          id: '',
          prefix: 'BC =',
          suffix: 'cm',
          points: 2,
          subtopic: 'e-kor',
          answer: { kind: 'number', value: 24 },
          explain: r`Thalész tétele szerint az $ABC$ háromszögben $C$-nél derékszög van, ezért $BC=\sqrt{26^2-10^2}=\sqrt{576}=24$ cm.`,
        },
      ],
    },
    {
      badge: 'Másodfokú függvény',
      intro: r`Adott a valós számok halmazán értelmezett $f(x)=x^2-6x+5$ függvény.`,
      items: [
        {
          id: 'a',
          prompt: r`Melyik $x$ értéknél van a függvény minimuma?`,
          prefix: 'x =',
          points: 1,
          subtopic: 'e-fuggvenyjellemzes',
          answer: { kind: 'number', value: 3 },
          explain: r`$x^2-6x+5=(x-3)^2-4$, ez $x=3$-nál a legkisebb.`,
        },
        {
          id: 'b',
          prompt: 'Mennyi a függvény minimumának értéke?',
          prefix: 'A minimum értéke:',
          points: 1,
          subtopic: 'e-fuggvenyjellemzes',
          answer: { kind: 'number', value: -4 },
          explain: r`$f(3)=9-18+5=-4$.`,
        },
      ],
    },
    {
      badge: 'Hatványozás',
      intro: r`Melyik $k$ egész számra igaz, hogy $\dfrac{27^5\cdot9^2}{3^{10}}=3^k$?`,
      items: [
        {
          id: '',
          prefix: 'k =',
          points: 2,
          subtopic: 'e-hatvanyozas',
          answer: { kind: 'number', value: 9 },
          explain: r`$27^5=3^{15}$ és $9^2=3^4$, ezért a tört $3^{15+4-10}=3^9$.`,
        },
      ],
    },
    {
      badge: 'Igaz vagy hamis?',
      intro: 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!',
      items: [
        {
          id: 'a',
          prompt: r`Ha egy háromszög derékszögű, akkor van $45^\circ$-os szöge.`,
          points: 1,
          subtopic: 'e-logika',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: r`Ellenpélda a $30^\circ$, $60^\circ$, $90^\circ$ szögű háromszög.`,
        },
        {
          id: 'b',
          prompt: 'Van olyan prímszám, amely páros.',
          points: 1,
          subtopic: 'e-oszthatosag',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: r`A $2$ prímszám és páros.`,
        },
        {
          id: 'c',
          prompt: 'Minden rombusz húrnégyszög.',
          points: 1,
          subtopic: 'e-negyszogek-sokszogek',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: r`A rombusz szemközti szögei egyenlők, összegük csak akkor $180^\circ$, ha a rombusz négyzet.`,
        },
      ],
    },
    {
      badge: 'Vektorok, távolság',
      intro: r`Adott a koordináta-rendszerben az $A(1;-2)$ és a $B(7;6)$ pont.`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg az $\overrightarrow{AB}$ vektor koordinátáit!`,
          points: 1,
          subtopic: 'e-vektorok',
          answer: { kind: 'point', x: 6, y: 8 },
          explain: r`A végpont koordinátáiból vonjuk ki a kezdőpontéit: $(7-1;\,6-(-2))=(6;8)$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg az $AB$ szakasz hosszát!`,
          prefix: 'AB =',
          points: 1,
          subtopic: 'e-pontok-tavolsag',
          answer: { kind: 'number', value: 10 },
          explain: r`$\sqrt{6^2+8^2}=\sqrt{100}=10$.`,
        },
        {
          id: 'c',
          prompt: r`Adja meg az $AB$ szakasz felezőpontjának koordinátáit!`,
          points: 1,
          subtopic: 'e-pontok-tavolsag',
          answer: { kind: 'point', x: 4, y: 2 },
          explain: r`$\left(\dfrac{1+7}{2};\dfrac{-2+6}{2}\right)=(4;2)$.`,
        },
      ],
    },
    {
      badge: 'Kombinatorika',
      intro: r`Egy $8$ tagú diáktanács a tagjai közül elnököt, titkárt és pénztárost választ. Egy diák legfeljebb egy tisztséget tölthet be. Hányféleképpen végződhet a választás?`,
      items: [
        {
          id: '',
          prefix: 'A lehetőségek száma:',
          points: 2,
          subtopic: 'e-permutacio-variacio',
          answer: { kind: 'number', value: 336 },
          explain: r`A tisztségek különbözők, ezért a sorrend számít: $8\cdot7\cdot6=336$.`,
        },
      ],
    },
    {
      badge: 'Hasonló testek',
      intro: r`Egy kocka minden élét $20\%$-kal megnöveljük. Hány százalékkal nő a kocka térfogata? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-gomb-osszetett-testek',
          finals: [{ label: 'A növekedés:', value: 72.8, tol: 0.21, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`Az új él az eredeti $1{,}2$-szerese, ezért az új térfogat az eredeti $1{,}2^3=1{,}728$-szorosa.

A térfogat $72{,}8\%$-kal nő.`,
            rubric: [
              { text: r`Az új él az eredeti $1{,}2$-szerese.`, points: 1 },
              { text: r`A térfogat $1{,}2^3=1{,}728$-szorosára változik.`, points: 1 },
              { text: r`A növekedés $72{,}8\%$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Derékszögű háromszög',
      intro: r`Egy $6{,}5$ m hosszú létrát egy függőleges falnak támasztunk úgy, hogy az alja a vízszintes talajon $2{,}5$ m-re van a faltól. Milyen magasan éri el a létra a falat, és hány fokos szöget zár be a talajjal? Megoldását részletezze!`,
      figure: <LadderFigure />,
      items: [
        {
          id: '',
          points: 4,
          subtopic: 'e-derekszogu-haromszog',
          finals: [
            { label: 'A magasság:', value: 6, tol: 0.01, suffix: 'm' },
            { label: 'A szög:', value: 67.38, tol: 0.4, suffix: '°' },
          ],
          answer: {
            kind: 'self',
            solution: r`A létra, a fal és a talaj derékszögű háromszöget alkot, amelynek átfogója $6{,}5$ m, egyik befogója $2{,}5$ m.

A másik befogó Pitagorasz-tétellel $\sqrt{6{,}5^2-2{,}5^2}=\sqrt{36}=6$ m, ilyen magasan éri el a létra a falat.

A talajjal bezárt $\alpha$ szögre $\cos\alpha=\dfrac{2{,}5}{6{,}5}$, ahonnan $\alpha\approx67{,}4^\circ$.`,
            rubric: [
              { text: r`A Pitagorasz-tétel helyes felírása.`, points: 1 },
              { text: r`A magasság $6$ m.`, points: 1 },
              { text: r`A szög egy szögfüggvényének helyes felírása, pl. $\cos\alpha=\frac{2{,}5}{6{,}5}$.`, points: 1 },
              { text: r`$\alpha\approx67{,}4^\circ$ (a $67^\circ$ is elfogadható).`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. A rész ─────────────
    {
      badge: 'Egyenletek',
      intro: 'Oldja meg az alábbi egyenleteket a valós számok halmazán!',
      items: [
        {
          id: 'a',
          prompt: r`$|2x-3|=x+3$`,
          points: 5,
          subtopic: 'e-gyokos-abszolut-egyenletek',
          finals: [
            { label: 'A kisebb gyök:', value: 0 },
            { label: 'A nagyobb gyök:', value: 6 },
          ],
          answer: {
            kind: 'self',
            solution: r`Két esetet vizsgálunk.

- Ha $x\ge1{,}5$, akkor $2x-3=x+3$, innen $x=6$, ez megfelel a feltételnek.
- Ha $x<1{,}5$, akkor $-(2x-3)=x+3$, innen $3x=0$, $x=0$, ez is megfelel a feltételnek.

Ellenőrzés: $|12-3|=9=6+3$ és $|0-3|=3=0+3$. Az egyenlet megoldásai a $0$ és a $6$.`,
            rubric: [
              { text: r`Az abszolút érték felbontása két esetre.`, points: 1 },
              { text: r`Az első esetben $2x-3=x+3$, innen $x=6$.`, points: 1 },
              { text: r`A második esetben $-(2x-3)=x+3$.`, points: 1 },
              { text: r`Innen $x=0$.`, points: 1 },
              { text: 'Mindkét gyök ellenőrzése (behelyettesítéssel vagy a feltételekkel).', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$3\cdot9^x-28\cdot3^x+9=0$`,
          points: 7,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [
            { label: 'A kisebb gyök:', value: -1 },
            { label: 'A nagyobb gyök:', value: 2 },
          ],
          answer: {
            kind: 'self',
            solution: r`Mivel $9^x=(3^x)^2$, az $y=3^x$ jelöléssel

$$
3y^2-28y+9=0.
$$

A megoldóképletből $y=\dfrac{28\pm\sqrt{784-108}}{6}=\dfrac{28\pm26}{6}$, tehát $y_1=9$ és $y_2=\dfrac13$.

Ha $3^x=9$, akkor $x=2$. Ha $3^x=\dfrac13$, akkor $x=-1$ (az exponenciális függvény szigorúan monoton, ezért más megoldás nincs).

Ellenőrzés: $3\cdot81-28\cdot9+9=0$ és $3\cdot\dfrac19-28\cdot\dfrac13+9=0$. Az egyenlet megoldásai a $-1$ és a $2$.`,
            rubric: [
              { text: r`$9^x=(3^x)^2$ felismerése.`, points: 1 },
              { text: r`A $3y^2-28y+9=0$ egyenlet felírása.`, points: 1 },
              { text: r`$y_1=9$ és $y_2=\frac13$.`, points: 2 },
              { text: r`$3^x=9$-ből $x=2$.`, points: 1 },
              { text: r`$3^x=\frac13$-ból $x=-1$.`, points: 1 },
              { text: 'Ellenőrzés vagy az ekvivalens átalakításokra hivatkozás.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Síkgeometria',
      intro: r`Egy park szimmetrikus trapéz alakú. Az $ABCD$ trapéz párhuzamos oldalai $AB=50$ m és $CD=26$ m, a szárai $20$ m hosszúak.`,
      figure: <TrapezoidFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki a park területét!',
          points: 4,
          subtopic: 'e-kerulet-terulet',
          finals: [{ label: 'A terület:', value: 608, suffix: 'm²' }],
          answer: {
            kind: 'self',
            solution: r`A $D$-ből és a $C$-ből induló magasság az $AB$ alapot egy $26$ m-es és két egyenlő, $\dfrac{50-26}{2}=12$ m-es részre osztja.

A magasság $m=\sqrt{20^2-12^2}=\sqrt{256}=16$ m.

A terület $\dfrac{50+26}{2}\cdot16=608\text{ m}^2$.`,
            rubric: [
              { text: r`A magasság talppontja $12$ m-re van az alap végpontjától.`, points: 1 },
              { text: r`A magasság $16$ m.`, points: 1 },
              { text: 'Helyes behelyettesítés a trapéz területképletébe.', points: 1 },
              { text: r`$608\text{ m}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Mekkorák a trapéz szögei?',
          points: 3,
          subtopic: 'e-derekszogu-haromszog',
          finals: [
            { label: 'A hegyesszög:', value: 53.13, tol: 0.2, suffix: '°' },
            { label: 'A tompaszög:', value: 126.87, tol: 0.2, suffix: '°' },
          ],
          answer: {
            kind: 'self',
            solution: r`Az $A$ csúcsnál lévő $\alpha$ szögre $\cos\alpha=\dfrac{12}{20}=0{,}6$, ahonnan $\alpha\approx53{,}1^\circ$.

A trapéz szimmetrikus, ezért a hosszabb alapon mindkét szög $53{,}1^\circ$, a rövidebb alapon pedig $180^\circ-53{,}1^\circ=126{,}9^\circ$.`,
            rubric: [
              { text: r`$\cos\alpha=\frac{12}{20}$ (vagy más helyes szögfüggvény).`, points: 1 },
              { text: r`$\alpha\approx53{,}1^\circ$.`, points: 1 },
              { text: r`A másik két szög $\approx126{,}9^\circ$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Egy sétaút az $AC$ átló mentén halad. Hány méter hosszú a sétaút?`,
          points: 2,
          subtopic: 'e-haromszogek',
          finals: [{ label: 'A sétaút hossza:', value: 41.2311, tol: 0.25, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`A $C$-ből induló magasság talppontja az $A$ ponttól $12+26=38$ m-re van, ezért $AC=\sqrt{38^2+16^2}=\sqrt{1700}\approx41{,}2$ m.`,
            rubric: [
              { text: r`A derékszögű háromszög befogói $38$ m és $16$ m.`, points: 1 },
              { text: r`$AC\approx41{,}2$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Hány négyzetcentiméter a park területe az $1:500$ méretarányú térképen?`,
          points: 3,
          subtopic: 'e-hasonlosag',
          finals: [{ label: 'A terület a térképen:', value: 24.32, tol: 0.03, suffix: 'cm²' }],
          answer: {
            kind: 'self',
            solution: r`A hasonlóság aránya $\dfrac{1}{500}$, ezért a területek aránya $\dfrac{1}{500^2}=\dfrac{1}{250\,000}$.

$608\text{ m}^2=6\,080\,000\text{ cm}^2$, így a térképen a park területe $\dfrac{6\,080\,000}{250\,000}=24{,}32\text{ cm}^2$.`,
            rubric: [
              { text: r`A területek aránya a hasonlóság arányának négyzete.`, points: 1 },
              { text: 'Helyes mértékegység-átváltás.', points: 1 },
              { text: r`$24{,}32\text{ cm}^2$ (a $24{,}3\text{ cm}^2$ is elfogadható).`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Statisztika',
      intro: r`Egy iskolában $120$ diákot megkérdeztek, hogyan jár iskolába, és mennyi ideig tart az út. Minden diák egy közlekedési módot jelölt meg.

| | gyalog | busszal | kerékpárral | autóval |
|---|---|---|---|---|
| diákok száma | $36$ | $48$ | $24$ | $12$ |
| átlagos utazási idő (perc) | $12$ | $25$ | $15$ | $10$ |`,
      items: [
        {
          id: 'a',
          prompt: 'Ábrázolja kördiagramon a közlekedési módok megoszlását! Adja meg az egyes körcikkek középponti szögét is!',
          points: 4,
          subtopic: 'e-adatok-diagramok',
          finals: [
            { label: 'Gyalog:', value: 108, suffix: '°' },
            { label: 'Busz:', value: 144, suffix: '°' },
            { label: 'Kerékpár:', value: 72, suffix: '°' },
            { label: 'Autó:', value: 36, suffix: '°' },
          ],
          solutionFigure: (
            <PieChart
              parts={[
                { label: 'gyalog', deg: 108, color: '#c4b5fd' },
                { label: 'busz', deg: 144, color: '#7dd3fc' },
                { label: 'kerékpár', deg: 72, color: '#6ee7b7' },
                { label: 'autó', deg: 36, color: '#fcd34d' },
              ]}
            />
          ),
          answer: {
            kind: 'self',
            solution: r`Egy diáknak $\dfrac{360^\circ}{120}=3^\circ$ felel meg. A középponti szögek: gyalog $36\cdot3^\circ=108^\circ$, busz $48\cdot3^\circ=144^\circ$, kerékpár $24\cdot3^\circ=72^\circ$, autó $12\cdot3^\circ=36^\circ$.`,
            rubric: [
              { text: r`Egy diáknak $3^\circ$ felel meg (vagy a relatív gyakoriságok kiszámítása).`, points: 1 },
              { text: r`Legalább három középponti szög helyes.`, points: 1 },
              { text: r`Mind a négy szög helyes: $108^\circ$, $144^\circ$, $72^\circ$, $36^\circ$.`, points: 1 },
              { text: 'Helyes, feliratozott kördiagram.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Számítsa ki a $120$ diák átlagos utazási idejét!`,
          points: 2,
          subtopic: 'e-kozepertekek-szoras',
          finals: [{ label: 'Az átlag:', value: 17.6, suffix: 'perc' }],
          answer: {
            kind: 'self',
            solution: r`Súlyozott átlagot számolunk:

$$
\frac{36\cdot12+48\cdot25+24\cdot15+12\cdot10}{120}=\frac{2112}{120}=17{,}6\text{ (perc)}.
$$`,
            rubric: [
              { text: 'A súlyozott átlag helyes felírása.', points: 1 },
              { text: r`$17{,}6$ perc.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Egy évvel korábban a megkérdezett $150$ diák közül $9$ járt autóval. Hány százalékponttal, illetve hány százalékkal nőtt az autóval járók aránya egy év alatt?`,
          points: 3,
          subtopic: 'e-statisztikai-elemzes',
          finals: [
            { label: 'Százalékpontban:', value: 4 },
            { label: 'Százalékban:', value: 66.667, tol: 0.4, suffix: '%' },
          ],
          answer: {
            kind: 'self',
            solution: r`Az arány egy éve $\dfrac{9}{150}=6\%$, most $\dfrac{12}{120}=10\%$.

A növekedés $10-6=4$ százalékpont.

Mivel $\dfrac{10}{6}\approx1{,}667$, az arány körülbelül $66{,}7\%$-kal nőtt.`,
            rubric: [
              { text: r`A két arány $6\%$ és $10\%$.`, points: 1 },
              { text: r`A növekedés $4$ százalékpont.`, points: 1 },
              { text: r`A növekedés $\approx66{,}7\%$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A $24$ kerékpáros közül $15$ rendszeresen visel bukósisakot. Közülük véletlenszerűen kiválasztanak két diákot. Mekkora a valószínűsége, hogy a két diák közül pontosan az egyik visel rendszeresen bukósisakot?`,
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 135 / 276, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`A $24$ diákból kettőt $\dbinom{24}{2}=276$-féleképpen lehet kiválasztani.

Kedvező, ha az egyik a $15$ sisakos, a másik a $9$ sisak nélküli diák közül kerül ki, ez $15\cdot9=135$ lehetőség.

A valószínűség $\dfrac{135}{276}=\dfrac{45}{92}\approx0{,}489$.`,
            rubric: [
              { text: r`Az összes eset száma $\binom{24}{2}=276$.`, points: 1 },
              { text: r`A kedvező esetek száma $15\cdot9=135$.`, points: 1 },
              { text: r`A valószínűség $\approx0{,}489$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. B rész ─────────────
    {
      badge: 'Függvények, modellezés',
      intro: r`Egy szökőkút vízsugara parabolaív alakú. A víz a talajszinten lévő fúvókából indul, és attól $x$ méter vízszintes távolságban $h(x)=-0{,}5x^2+3x$ méter magasan van.`,
      items: [
        {
          id: 'a',
          prompt: r`Milyen magasan van a vízsugár a fúvókától $1$ m vízszintes távolságban?`,
          points: 2,
          subtopic: 'e-fuggveny-fogalma',
          finals: [{ label: 'A magasság:', value: 2.5, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`$h(1)=-0{,}5+3=2{,}5$, tehát a vízsugár $2{,}5$ m magasan van.`,
            rubric: [
              { text: r`$h(1)$ felírása.`, points: 1 },
              { text: r`$2{,}5$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'A fúvókától milyen messze ér vissza a víz a talajra?',
          points: 3,
          subtopic: 'e-masodfoku-egyenlet',
          finals: [{ label: 'A távolság:', value: 6, suffix: 'm' }],
          answer: {
            kind: 'self',
            solution: r`A talajszinten $h(x)=0$, azaz $-0{,}5x^2+3x=0$.

Kiemeléssel $-0{,}5x(x-6)=0$, innen $x=0$ (ez a fúvóka helye) vagy $x=6$.

A víz $6$ m-re ér vissza a talajra.`,
            rubric: [
              { text: r`$-0{,}5x^2+3x=0$.`, points: 1 },
              { text: r`A gyökök $0$ és $6$.`, points: 1 },
              { text: r`A megfelelő érték kiválasztása: $6$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Milyen magasra jut a vízsugár, és a fúvókától milyen vízszintes távolságban van a legmagasabb pontja?',
          points: 3,
          subtopic: 'e-fuggvenyjellemzes',
          finals: [
            { label: 'A legnagyobb magasság:', value: 4.5, suffix: 'm' },
            { label: 'A vízszintes távolság:', value: 3, suffix: 'm' },
          ],
          answer: {
            kind: 'self',
            solution: r`Teljes négyzetté alakítva $h(x)=-0{,}5(x^2-6x)=-0{,}5(x-3)^2+4{,}5$.

A legnagyobb érték $4{,}5$, ezt $x=3$-nál veszi fel. A vízsugár $4{,}5$ m magasra jut, a fúvókától $3$ m vízszintes távolságban.

*(A zérushelyek számtani közepéből, szimmetriával is megkapható.)*`,
            rubric: [
              { text: 'Teljes négyzetté alakítás, vagy hivatkozás a parabola szimmetriájára.', points: 1 },
              { text: r`A maximum helye $x=3$.`, points: 1 },
              { text: r`A legnagyobb magasság $4{,}5$ m.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A fúvókától mekkora vízszintes távolságokban van a vízsugár legalább $4$ m magasan?`,
          points: 4,
          subtopic: 'e-masodfoku-egyenlotlenseg',
          finals: [
            { label: 'Legalább:', value: 2, suffix: 'm' },
            { label: 'Legfeljebb:', value: 4, suffix: 'm' },
          ],
          solutionFigure: (
            <Plot
              x={[0, 7]}
              y={[0, 5]}
              unit={44}
              curves={[
                { f: jet, from: 0, to: 6 },
                { f: () => 4, color: '#0284c7', dashed: true },
              ]}
              points={[
                { x: 2, y: 4 },
                { x: 4, y: 4 },
              ]}
              label="a vízsugár pályája és a 4 m-es magasság"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`A $-0{,}5x^2+3x\ge4$ egyenlőtlenséget $-2$-vel szorozva (a reláció iránya megfordul) $x^2-6x+8\le0$.

Az $x^2-6x+8=0$ egyenlet gyökei $2$ és $4$. A főegyüttható pozitív, ezért a kifejezés a két gyök között nem pozitív: $2\le x\le4$.

A vízsugár a fúvókától $2$ m és $4$ m közötti távolságban van legalább $4$ m magasan.`,
            rubric: [
              { text: r`$-0{,}5x^2+3x\ge4$.`, points: 1 },
              { text: r`A megfelelő egyenlet gyökei $2$ és $4$.`, points: 1 },
              { text: 'Hivatkozás a parabola állására (vagy ábra).', points: 1 },
              { text: r`$2\le x\le4$.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`A szökőkút vizének klórtartalma a kezelés után $1{,}5$ mg literenként, majd minden nap $12\%$-kal csökken az előző napihoz képest. Hány nappal a kezelés után lesz először $0{,}5$ mg/liter alatt?`,
          points: 5,
          subtopic: 'e-kamatos-kamat',
          finals: [{ label: 'A napok száma:', value: 9, suffix: 'nap' }],
          answer: {
            kind: 'self',
            solution: r`$n$ nap múlva a klórtartalom $1{,}5\cdot0{,}88^n$ (mg/liter). A feltétel $1{,}5\cdot0{,}88^n<0{,}5$, azaz $0{,}88^n<\dfrac13$.

Az $1{,}5\cdot0{,}88^x=0{,}5$ egyenletből

$$
x=\frac{\lg\frac13}{\lg0{,}88}\approx8{,}6.
$$

A klórtartalom folyamatosan csökken, ezért $9$ nappal a kezelés után lesz először $0{,}5$ mg/liter alatt.`,
            rubric: [
              { text: r`A napi szorzó $0{,}88$.`, points: 1 },
              { text: r`$1{,}5\cdot0{,}88^n<0{,}5$ (vagy a megfelelő egyenlet).`, points: 1 },
              { text: 'A logaritmus helyes alkalmazása (vagy a hatványok sorozatos kiszámítása).', points: 1 },
              { text: r`$n\approx8{,}6$.`, points: 1 },
              { text: r`$9$ nappal a kezelés után.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Térgeometria, kombinatorika',
      intro: r`Egy kilátótorony teteje négyzet alapú szabályos gúla, amelynek alapéle $8$ m, magassága $3$ m. A gúla négy oldallapját cseréppel fedik be.`,
      figure: <PyramidFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Hány négyzetméter felületet kell befedni?',
          points: 4,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A felület:', value: 80, suffix: 'm²' }],
          answer: {
            kind: 'self',
            solution: r`Az oldallap magassága annak a derékszögű háromszögnek az átfogója, amelynek befogói a gúla magassága ($3$ m) és az alapél fele ($4$ m): $m_o=\sqrt{3^2+4^2}=5$ m.

A négy oldallap területe $4\cdot\dfrac{8\cdot5}{2}=80\text{ m}^2$.`,
            rubric: [
              { text: r`A megfelelő derékszögű háromszög befogói $3$ m és $4$ m.`, points: 1 },
              { text: r`Az oldallap magassága $5$ m.`, points: 1 },
              { text: r`Egy oldallap területe $20\text{ m}^2$.`, points: 1 },
              { text: r`A befedendő felület $80\text{ m}^2$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hány fokos szöget zárnak be az oldallapok az alaplappal?',
          points: 3,
          subtopic: 'e-terelemek',
          finals: [{ label: 'A szög:', value: 36.87, tol: 0.2, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`A hajlásszög az előző derékszögű háromszögben a $4$ m-es befogó melletti $\beta$ szög, mert mindkét szára merőleges az alapélre.

$\operatorname{tg}\beta=\dfrac34$, innen $\beta\approx36{,}9^\circ$.`,
            rubric: [
              { text: 'A hajlásszög megtalálása.', points: 1 },
              { text: r`$\operatorname{tg}\beta=\frac34$ (vagy más helyes szögfüggvény).`, points: 1 },
              { text: r`$\beta\approx36{,}9^\circ$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Hány köbméteres a tetőtér (a gúla térfogata)?',
          points: 2,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A térfogat:', value: 64, suffix: 'm³' }],
          answer: {
            kind: 'self',
            solution: r`$V=\dfrac{8^2\cdot3}{3}=64\text{ m}^3$.`,
            rubric: [
              { text: 'Helyes behelyettesítés a gúla térfogatképletébe.', points: 1 },
              { text: r`$64\text{ m}^3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Négyzetméterenként $14$ cserépre van szükség, és a törés miatt $5\%$-kal több cserepet rendelnek a számított mennyiségnél. Egy raklapon $240$ cserép van, és csak egész raklapot lehet rendelni. Hány raklap cserepet kell rendelni?`,
          points: 3,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'A raklapok száma:', value: 5 }],
          answer: {
            kind: 'self',
            solution: r`A szükséges cserepek száma $80\cdot14=1120$, a ráhagyással együtt $1120\cdot1{,}05=1176$.

$1176:240=4{,}9$, ezért $5$ raklapot kell rendelni.`,
            rubric: [
              { text: r`$80\cdot14=1120$ cserép.`, points: 1 },
              { text: r`A ráhagyással $1176$ cserép.`, points: 1 },
              { text: r`$5$ raklap (felfelé kerekítés).`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`A torony korlátján hat rúd áll egymás mellett egy sorban. A rudakra $3$ piros, $2$ fehér és $1$ zöld zászlót tűznek, mindegyikre egyet. Hányféle színsorrend lehetséges, ha az azonos színű zászlókat nem különböztetjük meg?`,
          points: 2,
          subtopic: 'e-permutacio-variacio',
          finals: [{ label: 'A színsorrendek száma:', value: 60 }],
          answer: {
            kind: 'self',
            solution: r`Ismétléses permutációról van szó: $\dfrac{6!}{3!\cdot2!\cdot1!}=\dfrac{720}{12}=60$.`,
            rubric: [
              { text: r`$\frac{6!}{3!\cdot2!}$ (vagy más helyes gondolatmenet).`, points: 1 },
              { text: r`$60$.`, points: 1 },
            ],
          },
        },
        {
          id: 'f',
          prompt: 'Ha a zászlókat véletlenszerűen osztják el a rudakon, mekkora a valószínűsége, hogy a két fehér zászló egymás mellé kerül?',
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 1 / 3, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`Mind a $60$ színsorrend egyenlően valószínű.

A két egymás melletti fehér zászlót egy elemnek tekintve $5$ elemet rendezünk sorba, amelyek közül $3$ egyforma (piros): $\dfrac{5!}{3!}=20$ kedvező sorrend.

A valószínűség $\dfrac{20}{60}=\dfrac13$.`,
            rubric: [
              { text: 'A két fehér zászló egy elemként kezelése (vagy a fehérek helyének vizsgálata).', points: 1 },
              { text: r`A kedvező esetek száma $20$ (vagy $5$ a $15$ helypárból).`, points: 1 },
              { text: r`A valószínűség $\frac13$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Sorozat, számelmélet, gráf',
      intro: r`Egy színház nézőterén $20$ széksor van. Az első sorban $18$ szék áll, és minden további sorban $2$-vel több, mint az előtte lévőben.`,
      items: [
        {
          id: 'a',
          prompt: 'Hány szék van az utolsó sorban, és hány szék van összesen a nézőtéren?',
          points: 4,
          subtopic: 'e-szamtani-sorozat',
          finals: [
            { label: 'Az utolsó sorban:', value: 56, suffix: 'szék' },
            { label: 'Összesen:', value: 740, suffix: 'szék' },
          ],
          answer: {
            kind: 'self',
            solution: r`A sorok székszámai számtani sorozatot alkotnak: $a_1=18$, $d=2$, $n=20$.

Az utolsó sorban $a_{20}=18+19\cdot2=56$ szék van, összesen pedig $S_{20}=\dfrac{18+56}{2}\cdot20=740$.`,
            rubric: [
              { text: r`Számtani sorozat, $a_1=18$, $d=2$.`, points: 1 },
              { text: r`$a_{20}=56$.`, points: 1 },
              { text: 'Az összegképlet helyes alkalmazása.', points: 1 },
              { text: r`$S_{20}=740$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Egy előadásra $620$ jegyet adtak el. Egy felnőttjegy $3500$ Ft-ba, egy diákjegy $2000$ Ft-ba került, a teljes bevétel $1\,900\,000$ Ft volt. Hány felnőttjegyet és hány diákjegyet adtak el?`,
          points: 5,
          subtopic: 'e-egyenletrendszerek',
          finals: [
            { label: 'Felnőttjegy:', value: 440, suffix: 'db' },
            { label: 'Diákjegy:', value: 180, suffix: 'db' },
          ],
          answer: {
            kind: 'self',
            solution: r`Ha $x$ felnőttjegyet adtak el, akkor a diákjegyek száma $620-x$. A bevétel alapján

$$
3500x+2000(620-x)=1\,900\,000.
$$

Innen $1500x=660\,000$, $x=440$. Felnőttjegyből $440$, diákjegyből $620-440=180$ darabot adtak el.

Ellenőrzés: $440\cdot3500+180\cdot2000=1\,540\,000+360\,000=1\,900\,000$ Ft.`,
            rubric: [
              { text: 'A két mennyiség helyes jelölése, kapcsolatuk felírása.', points: 1 },
              { text: 'A bevételre vonatkozó egyenlet.', points: 1 },
              { text: r`$440$ felnőttjegy.`, points: 1 },
              { text: r`$180$ diákjegy.`, points: 1 },
              { text: 'Ellenőrzés a szöveg alapján.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az előadás végén a piros reflektor $12$, a kék $18$, a zöld $30$ másodpercenként villan fel. A három reflektor egyszerre villan fel először, és a fényjáték ettől a pillanattól $30$ percig tart. Hányszor villan fel ez idő alatt egyszerre mindhárom reflektor, ha az első és az utolsó pillanatot is beleszámítjuk?`,
          points: 4,
          subtopic: 'e-oszthatosag',
          finals: [{ label: 'A közös felvillanások száma:', value: 11 }],
          answer: {
            kind: 'self',
            solution: r`$12=2^2\cdot3$, $18=2\cdot3^2$, $30=2\cdot3\cdot5$, a legkisebb közös többszörösük $2^2\cdot3^2\cdot5=180$. A három reflektor tehát $180$ másodpercenként villan fel egyszerre.

A fényjáték $30$ perc $=1800$ másodperc hosszú. $1800:180=10$, ehhez hozzáadjuk az első felvillanást, így $11$ közös felvillanás lesz.`,
            rubric: [
              { text: 'A legkisebb közös többszörös szükségességének felismerése.', points: 1 },
              { text: r`$[12;18;30]=180$.`, points: 1 },
              { text: r`$1800:180=10$.`, points: 1 },
              { text: r`Az első felvillanással együtt $11$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A darabban $7$ színész játszik. A rendező szerint mindegyikük pontosan $3$ másikkal szerepel közös jelenetben. Igaza lehet-e a rendezőnek? Válaszát indokolja!`,
          points: 4,
          subtopic: 'e-grafok',
          answer: {
            kind: 'self',
            solution: r`Ábrázoljuk a helyzetet gráffal: a pontok a színészek, és két pontot akkor kötünk össze, ha a két színész szerepel közös jelenetben.

Ha a rendezőnek igaza volna, a $7$ pont mindegyikének $3$ lenne a fokszáma, a fokszámok összege pedig $7\cdot3=21$.

A fokszámok összege azonban az élek számának kétszerese, tehát páros. A $21$ páratlan, ezért a rendezőnek nem lehet igaza.`,
            rubric: [
              { text: 'A helyzet lefordítása gráfra (pontok, élek).', points: 1 },
              { text: r`A fokszámok összege $21$ volna.`, points: 1 },
              { text: 'Hivatkozás arra, hogy a fokszámok összege páros (az élek számának kétszerese).', points: 1 },
              { text: 'A rendezőnek nem lehet igaza.', points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
