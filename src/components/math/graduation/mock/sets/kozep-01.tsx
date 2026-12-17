import type { GradMockExam } from '../types';
import { BookChart, BoxPlot, CupFigure, Plot, VennThree } from '../figures';

const r = String.raw;

/** 1. próbaérettségi, középszint. Saját feladatok; szerkezet: 12 rövid (30 pont) + 3 (36 pont) + 3 × 17 pont. */
export const kozep1: GradMockExam = {
  level: 'kozep',
  index: 1,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Halmazműveletek',
      intro: r`Legyen $A$ a $18$ pozitív osztóinak, $B$ pedig a $24$ pozitív osztóinak a halmaza. Sorolja fel az $A \setminus B$ halmaz elemeit!`,
      items: [
        {
          id: '',
          prefix: 'Az elemek:',
          points: 2,
          subtopic: 'e-halmazmuveletek',
          answer: { kind: 'set', values: [9, 18] },
          explain: r`$A=\{1;2;3;6;9;18\}$, $B=\{1;2;3;4;6;8;12;24\}$. Az $A$ azon elemei kellenek, amelyek nincsenek benne $B$-ben: $\{9;18\}$.`,
        },
      ],
    },
    {
      badge: 'Százalékszámítás',
      intro: r`Egy kerékpár árát $20\%$-kal csökkentették, így most $148\,000$ Ft-ba kerül. Hány forint volt a kerékpár eredeti ára?`,
      items: [
        {
          id: '',
          prefix: 'Eredeti ár:',
          suffix: 'Ft',
          points: 2,
          subtopic: 'e-szazalekszamitas',
          answer: { kind: 'number', value: 185000 },
          explain: r`$148\,000$ Ft az eredeti ár $80\%$-a, ezért az eredeti ár $148\,000 : 0{,}8 = 185\,000$ Ft.`,
        },
      ],
    },
    {
      badge: 'Gráfok',
      intro: r`Egy hatpontú gráfban a pontok fokszáma $1$, $2$, $2$, $3$, $3$ és $5$. Hány éle van a gráfnak?`,
      items: [
        {
          id: '',
          prefix: 'Az élek száma:',
          points: 2,
          subtopic: 'e-grafok',
          answer: { kind: 'number', value: 8 },
          explain: r`A fokszámok összege $1+2+2+3+3+5=16$, ez az élek számának kétszerese, tehát $8$ él van.`,
        },
      ],
    },
    {
      badge: 'Mértani sorozat',
      intro: r`Egy mértani sorozat második tagja $6$, ötödik tagja $162$.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg a sorozat hányadosát!',
          prefix: 'q =',
          points: 1,
          subtopic: 'e-mertani-sorozat',
          answer: { kind: 'number', value: 3 },
          explain: r`$q^3=\dfrac{162}{6}=27$, ezért $q=3$.`,
        },
        {
          id: 'b',
          prompt: 'Adja meg a sorozat első tagját!',
          prefix: 'a₁ =',
          points: 1,
          subtopic: 'e-mertani-sorozat',
          answer: { kind: 'number', value: 2 },
          explain: r`$a_1=\dfrac{6}{3}=2$.`,
        },
        {
          id: 'c',
          prompt: 'Mennyi az első hat tag összege?',
          prefix: 'S₆ =',
          points: 1,
          subtopic: 'e-mertani-sorozat',
          answer: { kind: 'number', value: 728 },
          explain: r`$S_6=2\cdot\dfrac{3^6-1}{3-1}=3^6-1=728$.`,
        },
      ],
    },
    {
      badge: 'Logaritmus',
      intro: r`Adja meg az $x$ értékét, ha $\log_3 x=-2$. A választ közönséges tört alakban írja be!`,
      items: [
        {
          id: '',
          prefix: 'x =',
          points: 2,
          subtopic: 'e-logaritmus',
          answer: { kind: 'number', value: 1 / 9 },
          explain: r`A logaritmus definíciója szerint $x=3^{-2}=\dfrac{1}{9}$.`,
        },
      ],
    },
    {
      badge: 'Igaz vagy hamis?',
      intro: 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!',
      items: [
        {
          id: 'a',
          prompt: r`Ha egy pozitív egész szám osztható $4$-gyel és $6$-tal is, akkor osztható $24$-gyel is.`,
          points: 1,
          subtopic: 'e-oszthatosag',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: r`Ellenpélda a $12$: osztható $4$-gyel és $6$-tal, de $24$-gyel nem.`,
        },
        {
          id: 'b',
          prompt: 'Minden négyzet rombusz.',
          points: 1,
          subtopic: 'e-negyszogek-sokszogek',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: 'A négyzet minden oldala egyenlő, tehát rombusz is.',
        },
        {
          id: 'c',
          prompt: r`Van olyan egyenlő szárú háromszög, amelynek az egyik szöge $100^\circ$-os.`,
          points: 1,
          subtopic: 'e-logika',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: r`Például a $100^\circ$, $40^\circ$, $40^\circ$ szögű háromszög.`,
        },
      ],
    },
    {
      badge: 'Függvény grafikonja',
      intro: 'Az ábrán egy, a valós számok halmazán értelmezett függvény grafikonjának egy részlete látható. Melyik a függvény hozzárendelési szabálya?',
      figure: <Plot x={[-5, 4]} y={[-3, 4]} curves={[{ f: (x) => Math.abs(x + 1) - 2 }]} label="egy függvény grafikonja" />,
      items: [
        {
          id: '',
          points: 2,
          subtopic: 'e-fuggvenytranszformaciok',
          answer: { kind: 'choice', options: [r`$x\mapsto|x-1|-2$`, r`$x\mapsto|x+1|-2$`, r`$x\mapsto|x-2|-1$`, r`$x\mapsto|x+2|-1$`], correct: 1 },
          explain: r`A grafikon csúcsa a $(-1;-2)$ pont: az $|x|$ grafikonját $1$ egységgel balra, $2$ egységgel lefelé toltuk el.`,
        },
      ],
    },
    {
      badge: 'A kör egyenlete',
      intro: r`Egy kör egyenlete $(x-3)^2+(y+1)^2=49$.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg a kör középpontjának koordinátáit!',
          points: 1,
          subtopic: 'e-kor-egyenlete',
          answer: { kind: 'point', x: 3, y: -1 },
          explain: r`Az $(x-u)^2+(y-v)^2=r^2$ alakból $u=3$, $v=-1$.`,
        },
        {
          id: 'b',
          prompt: 'Adja meg a kör sugarát!',
          prefix: 'r =',
          points: 1,
          subtopic: 'e-kor-egyenlete',
          answer: { kind: 'number', value: 7 },
          explain: r`$r^2=49$, ezért $r=7$.`,
        },
      ],
    },
    {
      badge: 'Koszinusztétel',
      intro: r`Egy háromszög két oldala $7$ cm és $8$ cm hosszú, az általuk bezárt szög $120^\circ$-os. Hány centiméter hosszú a háromszög harmadik oldala? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-szinusz-koszinusztetel',
          finals: [{ label: 'A harmadik oldal:', value: 13, suffix: 'cm' }],
          answer: {
            kind: 'self',
            solution: r`A harmadik oldalt $c$-vel jelölve a koszinusztétel szerint

$$
c^2=7^2+8^2-2\cdot7\cdot8\cdot\cos120^\circ=49+64+56=169,
$$

ezért a harmadik oldal $c=13$ cm hosszú.`,
            rubric: [
              { text: 'A koszinusztétel helyes felírása a megadott adatokkal.', points: 2 },
              { text: r`A harmadik oldal $13$ cm.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Számrendszerek',
      intro: r`Írja fel a tízes számrendszerbeli $45$-öt kettes számrendszerben!`,
      items: [
        {
          id: '',
          prefix: 'Kettes számrendszerben:',
          points: 2,
          subtopic: 'e-szamrendszerek',
          answer: { kind: 'text', accept: ['101101', '101101₂', '101101_2', '(101101)2'] },
          explain: r`$45=32+8+4+1=2^5+2^3+2^2+2^0$, tehát $45=101101_2$.`,
        },
      ],
    },
    {
      badge: 'Kombinatorika',
      intro: r`Az $1$, $2$, $3$, $4$, $5$ számjegyekből négyjegyű számokat képezünk úgy, hogy egy számban minden számjegy legfeljebb egyszer szerepelhet. Hány páros szám képezhető így?`,
      items: [
        {
          id: '',
          prefix: 'A páros számok száma:',
          points: 3,
          subtopic: 'e-permutacio-variacio',
          answer: { kind: 'number', value: 48 },
          explain: r`Az utolsó jegy $2$ vagy $4$ ($2$ lehetőség), a többi három helyet a megmaradt négy számjegyből $4\cdot3\cdot2=24$-féleképpen tölthetjük ki. Összesen $2\cdot24=48$.`,
        },
      ],
    },
    {
      badge: 'Valószínűség',
      intro: r`Két szabályos dobókockát egyszerre feldobunk. Mekkora annak a valószínűsége, hogy a dobott számok szorzata legalább $20$? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 4,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 2 / 9, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`A két kockát megkülönböztetve $6\cdot6=36$ egyenlően valószínű kimenetel van.

A szorzat legalább $20$, ha a dobott számok: $(4;5)$, $(5;4)$, $(4;6)$, $(6;4)$, $(5;5)$, $(5;6)$, $(6;5)$, $(6;6)$. Ez $8$ kedvező eset.

A keresett valószínűség $\dfrac{8}{36}=\dfrac{2}{9}\approx0{,}222$.`,
            rubric: [
              { text: r`Az összes eset száma $36$.`, points: 1 },
              { text: r`A megfelelő számpárok megtalálása ($4$ és $5$; $4$ és $6$; $5$ és $5$; $5$ és $6$; $6$ és $6$).`, points: 1 },
              { text: r`A sorrendet is figyelembe véve a kedvező esetek száma $8$.`, points: 1 },
              { text: r`A valószínűség $\frac{8}{36}=\frac29\approx0{,}222$.`, points: 1 },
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
          prompt: r`$\dfrac{2x-1}{3}-\dfrac{x+2}{4}=\dfrac54$`,
          points: 5,
          subtopic: 'e-elsofoku-egyenletek',
          finals: [{ label: 'x =', value: 5 }],
          answer: {
            kind: 'self',
            solution: r`Mindkét oldalt megszorozzuk $12$-vel: $4(2x-1)-3(x+2)=15$.

A zárójeleket felbontva $8x-4-3x-6=15$, összevonva $5x-10=15$, ahonnan $x=5$.

Ellenőrzés: $\dfrac{9}{3}-\dfrac{7}{4}=3-\dfrac74=\dfrac54$, tehát az $x=5$ valóban megoldás.`,
            rubric: [
              { text: r`Szorzás a közös nevezővel: $4(2x-1)-3(x+2)=15$.`, points: 1 },
              { text: r`Zárójelfelbontás helyes előjelekkel: $8x-4-3x-6=15$.`, points: 1 },
              { text: r`Összevonás: $5x-10=15$.`, points: 1 },
              { text: r`$x=5$.`, points: 1 },
              { text: 'Ellenőrzés behelyettesítéssel vagy hivatkozás az ekvivalens átalakításokra.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`$\sqrt{x+10}=x-2$`,
          points: 7,
          subtopic: 'e-gyokos-abszolut-egyenletek',
          finals: [{ label: 'x =', value: 6 }],
          answer: {
            kind: 'self',
            solution: r`Négyzetre emelve: $x+10=(x-2)^2=x^2-4x+4$.

Rendezve $x^2-5x-6=0$, ennek gyökei $x_1=6$ és $x_2=-1$.

A négyzetre emelés nem ekvivalens átalakítás, ezért ellenőrizni kell:

- $x=6$: a bal oldal $\sqrt{16}=4$, a jobb oldal $6-2=4$, ez megoldás;
- $x=-1$: a bal oldal $\sqrt{9}=3$, a jobb oldal $-3$, ez nem megoldás.

Az egyenlet egyetlen megoldása $x=6$.`,
            rubric: [
              { text: r`Négyzetre emelés: $x+10=(x-2)^2$.`, points: 1 },
              { text: r`$(x-2)^2=x^2-4x+4$.`, points: 1 },
              { text: r`Nullára rendezés: $x^2-5x-6=0$.`, points: 1 },
              { text: r`A másodfokú egyenlet gyökei: $6$ és $-1$.`, points: 2 },
              { text: r`Az $x=6$ ellenőrzése: megoldás.`, points: 1 },
              { text: r`Az $x=-1$ kizárása (ellenőrzéssel vagy az $x\ge2$ feltétellel).`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Statisztika',
      intro: r`Egy $20$ fős könyvklub tagjait megkérdezték, hány könyvet olvastak el a nyáron. A válaszokat az oszlopdiagram mutatja.`,
      figure: <BookChart counts={[2, 4, 5, 4, 3, 2]} />,
      items: [
        {
          id: 'a',
          prompt: 'Számítsa ki az elolvasott könyvek számának átlagát és szórását!',
          points: 4,
          subtopic: 'e-kozepertekek-szoras',
          finals: [
            { label: 'Átlag:', value: 2.4 },
            { label: 'Szórás:', value: 1.46287, tol: 0.04 },
          ],
          answer: {
            kind: 'self',
            solution: r`Az átlag

$$
\frac{2\cdot0+4\cdot1+5\cdot2+4\cdot3+3\cdot4+2\cdot5}{20}=\frac{48}{20}=2{,}4.
$$

A szórás

$$
\sqrt{\frac{2\cdot2{,}4^2+4\cdot1{,}4^2+5\cdot0{,}4^2+4\cdot0{,}6^2+3\cdot1{,}6^2+2\cdot2{,}6^2}{20}}=\sqrt{\frac{42{,}8}{20}}\approx1{,}46.
$$`,
            rubric: [
              { text: r`A diagram helyes leolvasása, az összes könyv száma $48$.`, points: 1 },
              { text: r`Az átlag $2{,}4$.`, points: 1 },
              { text: r`A szórás $\approx1{,}46$ (számológéppel, részletezés nélkül is elfogadható).`, points: 2 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Határozza meg az adatsokaság mediánját és kvartiliseit, és ábrázolja az adatokat dobozdiagramon!',
          points: 4,
          subtopic: 'e-adatok-diagramok',
          finals: [
            { label: 'Alsó kvartilis:', value: 1 },
            { label: 'Medián:', value: 2 },
            { label: 'Felső kvartilis:', value: 3.5 },
          ],
          solutionFigure: <BoxPlot min={0} q1={1} med={2} q3={3.5} max={5} to={5} />,
          answer: {
            kind: 'self',
            solution: r`A $20$ adatot nagyság szerint sorba rendezve:

- a medián a 10. és a 11. adat átlaga: $\dfrac{2+2}{2}=2$;
- az alsó kvartilis az alsó tíz adat mediánja, vagyis az 5. és a 6. adat átlaga: $\dfrac{1+1}{2}=1$;
- a felső kvartilis a felső tíz adat mediánja, vagyis a 15. és a 16. adat átlaga: $\dfrac{3+4}{2}=3{,}5$.

A legkisebb adat $0$, a legnagyobb $5$.`,
            rubric: [
              { text: r`A medián $2$.`, points: 1 },
              { text: r`Az alsó kvartilis $1$.`, points: 1 },
              { text: r`A felső kvartilis $3{,}5$.`, points: 1 },
              { text: r`Helyes dobozdiagram (a két szélső érték $0$ és $5$).`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A könyvklub tagjai közül véletlenszerűen kiválasztanak kettőt. Mekkora a valószínűsége, hogy mindketten legalább $3$ könyvet olvastak el?`,
          points: 4,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 18 / 95, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`Legalább $3$ könyvet $4+3+2=9$ tag olvasott el.

Két tagot összesen $\dbinom{20}{2}=190$-féleképpen, a $9$ tag közül $\dbinom{9}{2}=36$-féleképpen választhatunk ki.

A keresett valószínűség $\dfrac{36}{190}=\dfrac{18}{95}\approx0{,}189$.`,
            rubric: [
              { text: r`$9$ tag olvasott el legalább $3$ könyvet.`, points: 1 },
              { text: r`Az összes eset száma $\binom{20}{2}=190$.`, points: 1 },
              { text: r`A kedvező esetek száma $\binom{9}{2}=36$.`, points: 1 },
              { text: r`A valószínűség $\frac{36}{190}\approx0{,}189$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Halmazok, logika, gráf',
      intro: r`Egy $30$ fős osztályban három sportkör közül lehet választani, akár többet is. Röplabdázni $17$, kosarazni $12$, focizni $9$ diák jár. Röplabdázik és kosarazik $6$, röplabdázik és focizik $5$, kosarazik és focizik $3$ diák; ezek közül $2$ diák mindhárom sportkörre jár.`,
      figure: <VennThree names={['röplabda', 'kosárlabda', 'foci']} />,
      items: [
        {
          id: 'a',
          prompt: 'Írja be a halmazábra minden tartományába a megfelelő létszámot! Hány diák nem jár egyik sportkörre sem?',
          points: 5,
          subtopic: 'e-halmazmuveletek',
          finals: [{ label: 'Egyik sportkörre sem jár:', value: 4, suffix: 'diák' }],
          solutionFigure: <VennThree names={['röplabda', 'kosárlabda', 'foci']} values={{ a: 8, b: 5, c: 3, ab: 4, ac: 3, bc: 1, abc: 2, none: 4 }} />,
          answer: {
            kind: 'self',
            solution: r`Belülről kifelé haladunk.

- Mindhárom sportkörre $2$ diák jár.
- Pontosan két sportkörre: röplabda és kosárlabda $6-2=4$, röplabda és foci $5-2=3$, kosárlabda és foci $3-2=1$.
- Csak röplabdázik $17-4-3-2=8$, csak kosarazik $12-4-1-2=5$, csak focizik $9-3-1-2=3$ diák.

A három halmaz uniójának elemszáma $8+5+3+4+3+1+2=26$, ezért egyik sportkörre sem jár $30-26=4$ diák.`,
            rubric: [
              { text: r`A hármas metszetben $2$ diák.`, points: 1 },
              { text: r`A pontosan két sportkörre járók: $4$, $3$ és $1$.`, points: 1 },
              { text: r`A csak egy sportkörre járók: $8$, $5$ és $3$.`, points: 2 },
              { text: r`Egyikre sem jár $4$ diák.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Az osztályból véletlenszerűen kiválasztanak egy diákot. Mekkora a valószínűsége, hogy pontosan egy sportkörre jár?',
          points: 2,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 16 / 30, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`Pontosan egy sportkörre $8+5+3=16$ diák jár, így a valószínűség $\dfrac{16}{30}=\dfrac{8}{15}\approx0{,}533$.`,
            rubric: [
              { text: r`Pontosan egy sportkörre $16$ diák jár.`, points: 1 },
              { text: r`A valószínűség $\frac{16}{30}\approx0{,}533$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Melyik az alábbi állítás tagadása? *„Minden olyan diák, aki kosarazik, röplabdázik is.”*',
          points: 2,
          subtopic: 'e-logika',
          answer: {
            kind: 'choice',
            options: [
              'Aki kosarazik, az nem röplabdázik.',
              'Minden olyan diák, aki röplabdázik, kosarazik is.',
              'Van olyan diák, aki kosarazik, de nem röplabdázik.',
              'Nincs olyan diák, aki kosarazik és röplabdázik is.',
            ],
            correct: 2,
          },
          explain: 'A „minden … olyan” állítás tagadása: van legalább egy, amelyre nem teljesül.',
        },
        {
          id: 'd',
          prompt: r`Az iskola kosárlabda-bajnokságán $6$ osztály csapata indul, és bármely két csapat pontosan egyszer játszik egymással. Eddig minden csapat pontosan $3$ mérkőzést játszott. Hány mérkőzés van még hátra?`,
          points: 3,
          subtopic: 'e-grafok',
          finals: [{ label: 'Hátralévő mérkőzések:', value: 6 }],
          answer: {
            kind: 'self',
            solution: r`A bajnokságon összesen $\dfrac{6\cdot5}{2}=15$ mérkőzés lesz.

Eddig $\dfrac{6\cdot3}{2}=9$ mérkőzést játszottak le, hiszen minden mérkőzést két csapatnál számolunk.

Hátravan $15-9=6$ mérkőzés.`,
            rubric: [
              { text: r`Összesen $15$ mérkőzés lesz.`, points: 1 },
              { text: r`Eddig $9$ mérkőzés volt.`, points: 1 },
              { text: r`$6$ mérkőzés van hátra.`, points: 1 },
            ],
          },
        },
      ],
    },
    // ───────────── II. B rész ─────────────
    {
      badge: 'Koordinátageometria',
      intro: r`Egy háromszög csúcsai a derékszögű koordináta-rendszerben $A(-3;-2)$, $B(5;2)$ és $C(-2;6)$.`,
      items: [
        {
          id: 'a',
          prompt: r`Írja fel az $AB$ oldal egyenesének egyenletét!`,
          points: 3,
          subtopic: 'e-egyenes-egyenlete',
          answer: {
            kind: 'self',
            solution: r`Az egyenes egy irányvektora $\overrightarrow{AB}=(8;4)$, ezért $(2;1)$ is irányvektor, $(1;-2)$ pedig normálvektor.

Az $A$ ponton átmenő egyenes egyenlete $x-2y=-3-2\cdot(-2)$, azaz $x-2y=1$ (más alakban $y=\frac12x-\frac12$).`,
            rubric: [
              { text: r`Irányvektor, normálvektor vagy meredekség helyes megadása, pl. $m=\frac12$.`, points: 1 },
              { text: 'Egy pont koordinátáinak helyes behelyettesítése.', points: 1 },
              { text: r`Az egyenes egyenlete $x-2y=1$ (bármely ekvivalens alakban).`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Igazolja, hogy a háromszög egyenlő szárú!',
          points: 3,
          subtopic: 'e-pontok-tavolsag',
          answer: {
            kind: 'self',
            solution: r`$AC=\sqrt{(-2+3)^2+(6+2)^2}=\sqrt{1+64}=\sqrt{65}$,

$BC=\sqrt{(-2-5)^2+(6-2)^2}=\sqrt{49+16}=\sqrt{65}$.

Mivel $AC=BC$, a háromszög egyenlő szárú.`,
            rubric: [
              { text: r`$AC=\sqrt{65}$.`, points: 1 },
              { text: r`$BC=\sqrt{65}$.`, points: 1 },
              { text: r`$AC=BC$, ezért a háromszög egyenlő szárú.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Számítsa ki a háromszög területét!',
          points: 4,
          subtopic: 'e-pontok-tavolsag',
          finals: [{ label: 'T =', value: 30 }],
          answer: {
            kind: 'self',
            solution: r`Az egyenlő szárú háromszög $C$-ből induló magassága az $AB$ alap $F$ felezőpontjába fut: $F\left(\dfrac{-3+5}{2};\dfrac{-2+2}{2}\right)$, azaz $F(1;0)$.

$CF=\sqrt{3^2+6^2}=\sqrt{45}$ és $AB=\sqrt{8^2+4^2}=\sqrt{80}$.

A terület $T=\dfrac{\sqrt{80}\cdot\sqrt{45}}{2}=\dfrac{\sqrt{3600}}{2}=30$ területegység.`,
            rubric: [
              { text: r`$AB=\sqrt{80}$.`, points: 1 },
              { text: r`Az $AB$ felezőpontja $(1;0)$, és a $C$-ből induló magasság itt éri el az alapot.`, points: 1 },
              { text: r`A magasság $\sqrt{45}$.`, points: 1 },
              { text: r`A terület $30$ (más helyes módszer is teljes értékű, pl. befoglaló téglalap).`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Írja fel az $AB$ átmérőjű kör egyenletét, és számítsa ki azoknak a pontoknak a koordinátáit, amelyekben ez a kör metszi az $x=3$ egyenletű egyenest!`,
          points: 7,
          subtopic: 'e-kor-egyenlete',
          finals: [
            { label: 'A metszéspontok y koordinátája: a nagyobb', value: 4 },
            { label: 'a kisebb', value: -4 },
          ],
          solutionFigure: (
            <Plot
              x={[-5, 7]}
              y={[-5, 7]}
              unit={30}
              circles={[{ x: 1, y: 0, r: Math.sqrt(20) }]}
              segments={[
                { a: [-3, -2], b: [5, 2] },
                { a: [5, 2], b: [-2, 6] },
                { a: [-2, 6], b: [-3, -2] },
                { a: [3, -5], b: [3, 7], dashed: true, color: '#0284c7' },
              ]}
              points={[
                { x: -3, y: -2, name: 'A', dx: -13, dy: 12 },
                { x: 5, y: 2, name: 'B', dx: 14, dy: 4 },
                { x: -2, y: 6, name: 'C', dx: -12 },
                { x: 1, y: 0, name: 'F', dx: 12, dy: 18 },
                { x: 3, y: 4 },
                { x: 3, y: -4 },
              ]}
              label="a háromszög, az AB átmérőjű kör és az x = 3 egyenes"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`A kör középpontja az $AB$ szakasz felezőpontja, $F(1;0)$, sugara $r=\dfrac{AB}{2}=\dfrac{\sqrt{80}}{2}=\sqrt{20}$.

A kör egyenlete $(x-1)^2+y^2=20$.

Az $x=3$ helyettesítéssel $4+y^2=20$, azaz $y^2=16$, ahonnan $y=4$ vagy $y=-4$.

A metszéspontok $(3;4)$ és $(3;-4)$.`,
            rubric: [
              { text: r`A kör középpontja $(1;0)$.`, points: 1 },
              { text: r`A sugár négyzete $20$ (vagy $r=\sqrt{20}$).`, points: 2 },
              { text: r`A kör egyenlete $(x-1)^2+y^2=20$.`, points: 1 },
              { text: r`Behelyettesítés: $(3-1)^2+y^2=20$.`, points: 1 },
              { text: r`$y^2=16$, tehát $y=\pm4$.`, points: 1 },
              { text: r`A metszéspontok $(3;4)$ és $(3;-4)$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Megtakarítás, sorozatok',
      intro: r`Dóra $1\,200\,000$ Ft-ot helyez el egy befektetési számlán, ahol a pénze évente $6\%$-kal kamatozik, és a kamatot minden év végén a tőkéhez írják.`,
      items: [
        {
          id: 'a',
          prompt: 'Hány forint lesz a számlán az ötödik év végén? Válaszát ezer forintra kerekítve adja meg!',
          points: 3,
          subtopic: 'e-kamatos-kamat',
          finals: [{ label: 'Az összeg:', value: 1606000, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`Az összeg évente $1{,}06$-szorosára nő: $1\,200\,000\cdot1{,}06^5\approx1\,605\,871$, ezer forintra kerekítve $1\,606\,000$ Ft.`,
            rubric: [
              { text: r`Az évi növekedés szorzója $1{,}06$.`, points: 1 },
              { text: r`Az $1\,200\,000\cdot1{,}06^5$ felírása.`, points: 1 },
              { text: r`$1\,606\,000$ Ft, jól kerekítve.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hányadik év végén lesz először a számlán legalább kétszer annyi pénz, mint amennyit Dóra elhelyezett?',
          points: 5,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [{ label: 'Az év sorszáma:', value: 12 }],
          answer: {
            kind: 'self',
            solution: r`Keressük a legkisebb $n$ pozitív egész számot, amelyre $1{,}06^n\ge2$.

Az $1{,}06^x=2$ egyenletből $x=\dfrac{\lg2}{\lg1{,}06}\approx11{,}9$.

Az $x\mapsto1{,}06^x$ függvény szigorúan monoton növekvő, ezért a 12. év végén lesz először legalább kétszeres az összeg.`,
            rubric: [
              { text: r`Az $1{,}06^n\ge2$ (vagy $=2$) felírása.`, points: 1 },
              { text: 'Áttérés a logaritmusra (vagy a szomszédos évek módszeres kipróbálása).', points: 1 },
              { text: r`$n\approx11{,}9$.`, points: 1 },
              { text: 'Hivatkozás a monotonitásra vagy a két szomszédos év ellenőrzése.', points: 1 },
              { text: 'Válasz: a 12. év végén.', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Bence havonta tesz félre pénzt: az első hónapban $20\,000$ Ft-ot, utána minden hónapban $1500$ Ft-tal többet, mint az előzőben. Összesen hány forintot tesz félre $2$ év alatt?`,
          points: 4,
          subtopic: 'e-szamtani-sorozat',
          finals: [{ label: 'Összesen:', value: 894000, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`A havi összegek számtani sorozatot alkotnak: $a_1=20\,000$, $d=1500$, $n=24$.

$a_{24}=20\,000+23\cdot1500=54\,500$, így

$$
S_{24}=\frac{20\,000+54\,500}{2}\cdot24=894\,000.
$$

Bence két év alatt $894\,000$ Ft-ot tesz félre.`,
            rubric: [
              { text: r`Számtani sorozat felismerése, $a_1=20\,000$, $d=1500$.`, points: 1 },
              { text: r`$n=24$.`, points: 1 },
              { text: 'Helyes behelyettesítés az összegképletbe.', points: 1 },
              { text: r`$894\,000$ Ft.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Hányadik hónapban éri el Bence félretett pénze összesen az $500\,000$ Ft-ot?`,
          points: 5,
          subtopic: 'e-szamtani-sorozat',
          finals: [{ label: 'A hónap sorszáma:', value: 16 }],
          answer: {
            kind: 'self',
            solution: r`Az első $n$ hónap összege

$$
S_n=\frac{2\cdot20\,000+(n-1)\cdot1500}{2}\cdot n=500\,000.
$$

Rendezve $1500n^2+38\,500n-1\,000\,000=0$, azaz $3n^2+77n-2000=0$.

A megoldóképletből $n=\dfrac{-77\pm\sqrt{29\,929}}{6}=\dfrac{-77\pm173}{6}$, a pozitív gyök $n=16$.

Bence félretett pénze a 16. hónapban éri el az $500\,000$ Ft-ot.`,
            rubric: [
              { text: r`Az $S_n=500\,000$ egyenlet (vagy egyenlőtlenség) felírása $n$-nel.`, points: 1 },
              { text: r`Nullára rendezett másodfokú egyenlet, pl. $3n^2+77n-2000=0$.`, points: 2 },
              { text: r`A pozitív gyök $16$ (a negatív nem felel meg).`, points: 1 },
              { text: 'Válasz: a 16. hónapban.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Térgeometria, valószínűség',
      intro: r`Egy limonádéárus csonka kúp alakú papírpoharakat használ. A felül nyitott pohár átmérője felül $8$ cm, alul $6$ cm, magassága $10$ cm. (A papír vastagságától eltekintünk.)`,
      figure: <CupFigure />,
      items: [
        {
          id: 'a',
          prompt: r`Belefér-e $4$ dl limonádé egy ilyen pohárba? Válaszát számítással indokolja!`,
          points: 4,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A pohár térfogata:', value: 387.463, tol: 1, suffix: 'cm³' }],
          answer: {
            kind: 'self',
            solution: r`Az alapkörök sugara $4$ cm és $3$ cm, ezért

$$
V=\frac{10\pi}{3}\left(4^2+4\cdot3+3^2\right)=\frac{370\pi}{3}\approx387{,}5\ (\text{cm}^3).
$$

$4$ dl $=400\text{ cm}^3$, ez több a pohár térfogatánál, tehát $4$ dl limonádé nem fér bele.`,
            rubric: [
              { text: r`A sugarak $4$ cm és $3$ cm, behelyettesítés a csonka kúp térfogatképletébe.`, points: 1 },
              { text: r`$V\approx387{,}5\text{ cm}^3$.`, points: 1 },
              { text: r`$4$ dl $=400\text{ cm}^3$ (vagy $387{,}5\text{ cm}^3\approx3{,}9$ dl).`, points: 1 },
              { text: 'Válasz: nem fér bele.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány négyzetméter papír kell $1000$ pohár elkészítéséhez, ha a felhasznált papír $12\%$-a hulladék?`,
          points: 6,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A papír területe:', value: 28.3276, tol: 0.15, suffix: 'm²' }],
          answer: {
            kind: 'self',
            solution: r`A csonka kúp alkotója a sugarak különbségéből és a magasságból, Pitagorasz-tétellel: $a=\sqrt{10^2+(4-3)^2}=\sqrt{101}\approx10{,}05$ cm.

A palást területe $\pi(4+3)\cdot\sqrt{101}\approx221{,}0\text{ cm}^2$, az alaplapé $3^2\pi\approx28{,}3\text{ cm}^2$. Egy pohárhoz (fedőlap nincs) összesen $\approx249{,}3\text{ cm}^2$ papír épül be.

Ez a felhasznált papírnak csak a $88\%$-a, ezért egy pohárhoz $\dfrac{249{,}3}{0{,}88}\approx283{,}3\text{ cm}^2$ papír kell.

$1000$ pohárhoz $\approx283\,300\text{ cm}^2\approx28{,}3\text{ m}^2$ papír szükséges.`,
            rubric: [
              { text: r`Az alkotó $\sqrt{101}\approx10{,}05$ cm.`, points: 1 },
              { text: r`A palást területe $\approx221\text{ cm}^2$.`, points: 1 },
              { text: r`Az alaplappal együtt $\approx249{,}3\text{ cm}^2$ (fedőlap nincs).`, points: 1 },
              { text: r`A beépített rész a papír $88\%$-a, ezért $0{,}88$-dal osztunk.`, points: 2 },
              { text: r`$1000$ pohárhoz $\approx28{,}3\text{ m}^2$, helyes mértékegység-átváltással.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'A limonádéhoz hatféle gyümölcsből három különbözőt kell választani, és el kell dönteni, hogy mentalevéllel vagy anélkül kérjük. Hányféle limonádé állítható össze, ha a gyümölcsök sorrendje nem számít?',
          points: 3,
          subtopic: 'e-kombinacio',
          finals: [{ label: 'A lehetőségek száma:', value: 40 }],
          answer: {
            kind: 'self',
            solution: r`A három gyümölcsöt $\dbinom63=20$-féleképpen választhatjuk ki. Mindegyikhez kétféleképpen dönthetünk a mentáról, így $20\cdot2=40$-féle limonádé állítható össze.`,
            rubric: [
              { text: r`A gyümölcsök kiválasztása $\binom63=20$-féle.`, points: 2 },
              { text: r`A mentával együtt $20\cdot2=40$ lehetőség.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A gyártó szerint minden pohár a többitől függetlenül $0{,}04$ valószínűséggel hibás. Mekkora a valószínűsége, hogy $8$ pohár között van legalább egy hibás?`,
          points: 4,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 0.27861, tol: 0.003 }],
          answer: {
            kind: 'self',
            solution: r`A „legalább egy hibás” esemény komplementere az, hogy mind a $8$ pohár hibátlan.

Egy pohár $0{,}96$ valószínűséggel hibátlan, a függetlenség miatt mind a $8$ pohár $0{,}96^8\approx0{,}721$ valószínűséggel hibátlan.

A keresett valószínűség $1-0{,}96^8\approx0{,}279$.`,
            rubric: [
              { text: 'A komplementer esemény felismerése (mind hibátlan).', points: 1 },
              { text: r`Egy pohár $0{,}96$ valószínűséggel hibátlan.`, points: 1 },
              { text: r`$0{,}96^8\approx0{,}721$.`, points: 1 },
              { text: r`A keresett valószínűség $\approx0{,}279$.`, points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
