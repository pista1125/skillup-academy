import type { GradMockExam } from '../types';
import { FriendGraph, Histogram, Plot, SiloFigure, VennThree } from '../figures';

const r = String.raw;
const absF = (x: number) => Math.abs(x + 2) - 3;

/** 4. próbaérettségi, középszint. Saját feladatok; szerkezet: 12 rövid (30 pont) + 3 (36 pont) + 3 × 17 pont. */
export const kozep4: GradMockExam = {
  level: 'kozep',
  index: 4,
  tasks: [
    // ───────────── I. rész ─────────────
    {
      badge: 'Osztó, többszörös',
      intro: r`Adott két szám: $84$ és $120$.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg a két szám legnagyobb közös osztóját!',
          points: 1,
          subtopic: 'e-oszthatosag',
          answer: { kind: 'number', value: 12 },
          explain: r`$84=2^2\cdot3\cdot7$ és $120=2^3\cdot3\cdot5$, ezért $(84;120)=2^2\cdot3=12$.`,
        },
        {
          id: 'b',
          prompt: 'Adja meg a két szám legkisebb közös többszörösét!',
          points: 1,
          subtopic: 'e-oszthatosag',
          answer: { kind: 'number', value: 840 },
          explain: r`$[84;120]=2^3\cdot3\cdot5\cdot7=840$.`,
        },
      ],
    },
    {
      badge: 'Arányos osztás',
      intro: r`Egy $96$ cm hosszú szalagot két részre vágunk úgy, hogy a részek hosszának aránya $3:5$. Hány centiméter hosszú a hosszabb rész?`,
      items: [
        {
          id: '',
          suffix: 'cm',
          points: 2,
          subtopic: 'e-aranyossag',
          answer: { kind: 'number', value: 60 },
          explain: r`Összesen $3+5=8$ egyenlő rész van, egy rész $96:8=12$ cm. A hosszabb darab $5\cdot12=60$ cm.`,
        },
      ],
    },
    {
      badge: 'Nevezetes azonosság',
      intro: r`Minden valós $x$ számra igaz, hogy $(3x-2)^2=9x^2+bx+c$.`,
      items: [
        {
          id: 'a',
          prompt: r`Adja meg a $b$ értékét!`,
          prefix: 'b =',
          points: 1,
          subtopic: 'e-nevezetes-azonossagok',
          answer: { kind: 'number', value: -12 },
          explain: r`A kétszeres szorzat $-2\cdot3x\cdot2=-12x$, ezért $b=-12$.`,
        },
        {
          id: 'b',
          prompt: r`Adja meg a $c$ értékét!`,
          prefix: 'c =',
          points: 1,
          subtopic: 'e-nevezetes-azonossagok',
          answer: { kind: 'number', value: 4 },
          explain: r`$(-2)^2=4$.`,
        },
      ],
    },
    {
      badge: 'Számtani sorozat',
      intro: r`Egy számtani sorozat harmadik tagja $11$, nyolcadik tagja $31$.`,
      items: [
        {
          id: 'a',
          prompt: 'Adja meg a sorozat differenciáját!',
          prefix: 'd =',
          points: 1,
          subtopic: 'e-szamtani-sorozat',
          answer: { kind: 'number', value: 4 },
          explain: r`$a_8-a_3=5d=20$, ezért $d=4$.`,
        },
        {
          id: 'b',
          prompt: 'Adja meg a sorozat első tagját!',
          points: 1,
          subtopic: 'e-szamtani-sorozat',
          answer: { kind: 'number', value: 3 },
          explain: r`$a_1=a_3-2d=11-8=3$.`,
        },
      ],
    },
    {
      badge: 'Sokszögek',
      intro: r`Egy konvex sokszög belső szögeinek összege $1440^\circ$. Hány oldala van a sokszögnek?`,
      items: [
        {
          id: '',
          prefix: 'Az oldalak száma:',
          points: 2,
          subtopic: 'e-negyszogek-sokszogek',
          answer: { kind: 'number', value: 10 },
          explain: r`$(n-2)\cdot180^\circ=1440^\circ$, innen $n-2=8$, $n=10$.`,
        },
      ],
    },
    {
      badge: 'Hatvány, gyök, logaritmus',
      intro: 'Adja meg az alábbi kifejezések pontos értékét!',
      items: [
        {
          id: 'a',
          prompt: r`$8^{-\frac13}$`,
          points: 1,
          subtopic: 'e-hatvanyozas',
          answer: { kind: 'number', value: 0.5 },
          explain: r`$8^{-\frac13}=\dfrac{1}{\sqrt[3]8}=\dfrac12$.`,
        },
        {
          id: 'b',
          prompt: r`$\sqrt{12}\cdot\sqrt3$`,
          points: 1,
          subtopic: 'e-gyokok',
          answer: { kind: 'number', value: 6 },
          explain: r`$\sqrt{12}\cdot\sqrt3=\sqrt{36}=6$.`,
        },
        {
          id: 'c',
          prompt: r`$\log_64+\log_69$`,
          points: 1,
          subtopic: 'e-logaritmus',
          answer: { kind: 'number', value: 2 },
          explain: r`$\log_64+\log_69=\log_6(4\cdot9)=\log_636=2$.`,
        },
      ],
    },
    {
      badge: 'Igaz vagy hamis?',
      intro: 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!',
      items: [
        {
          id: 'a',
          prompt: 'Ha két valós szám abszolút értéke egyenlő, akkor a két szám is egyenlő.',
          points: 1,
          subtopic: 'e-logika',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: r`Ellenpélda: $|3|=|-3|$, de $3\ne-3$.`,
        },
        {
          id: 'b',
          prompt: 'Van két olyan irracionális szám, amelynek az összege racionális.',
          points: 1,
          subtopic: 'e-valos-szamok',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 0 },
          explain: r`Például $\sqrt2+(-\sqrt2)=0$.`,
        },
        {
          id: 'c',
          prompt: 'Minden háromszögre igaz, hogy a köré írt kör középpontja a háromszög belsejében van.',
          points: 1,
          subtopic: 'e-haromszogek',
          answer: { kind: 'choice', options: ['igaz', 'hamis'], correct: 1 },
          explain: 'Derékszögű háromszögben az átfogó felezőpontja, tompaszögű háromszögben a háromszögön kívül van.',
        },
      ],
    },
    {
      badge: 'Értelmezési tartomány',
      intro: r`Melyik a legnagyobb egész szám, amelyre értelmezhető a $\sqrt{10-2x}$ kifejezés?`,
      items: [
        {
          id: '',
          points: 2,
          subtopic: 'e-fuggveny-fogalma',
          answer: { kind: 'number', value: 5 },
          explain: r`$10-2x\ge0$, innen $x\le5$. Az $x=5$ is megfelel, mert $\sqrt0=0$.`,
        },
      ],
    },
    {
      badge: 'Összeszámlálás',
      intro: r`Hány olyan kétjegyű pozitív egész szám van, amelyben a számjegyek összege $9$?`,
      items: [
        {
          id: '',
          points: 2,
          subtopic: 'e-osszeszamlalas',
          answer: { kind: 'number', value: 9 },
          explain: r`Az első számjegy $1$-től $9$-ig bármi lehet, a második ekkor egyértelmű: $18, 27, 36, 45, 54, 63, 72, 81, 90$.`,
        },
      ],
    },
    {
      badge: 'Derékszögű háromszög',
      intro: r`Egy derékszögű háromszög átfogója $17$ cm, egyik befogója $8$ cm hosszú. Hány négyzetcentiméter a háromszög területe? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-derekszogu-haromszog',
          finals: [{ label: 'A terület:', value: 60, suffix: 'cm²' }],
          answer: {
            kind: 'self',
            solution: r`A másik befogó a Pitagorasz-tétellel $\sqrt{17^2-8^2}=\sqrt{225}=15$ cm.

A terület $\dfrac{8\cdot15}{2}=60\text{ cm}^2$.`,
            rubric: [
              { text: 'A Pitagorasz-tétel helyes felírása.', points: 1 },
              { text: r`A másik befogó $15$ cm.`, points: 1 },
              { text: r`A terület $60\text{ cm}^2$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Százalékszámítás',
      intro: r`Egy szám $35\%$-a $84$. Mennyi ugyanennek a számnak a $120\%$-a? Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 3,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'Az eredmény:', value: 288 }],
          answer: {
            kind: 'self',
            solution: r`A szám $84:0{,}35=240$.

Ennek $120\%$-a $240\cdot1{,}2=288$.`,
            rubric: [
              { text: r`A $84:0{,}35$ művelet (vagy más helyes következtetés) felírása.`, points: 1 },
              { text: r`A szám $240$.`, points: 1 },
              { text: r`A $120\%$-a $288$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Mértani sorozat',
      intro: r`Egy pozitív tagokból álló mértani sorozat első tagja $5$, harmadik tagja $45$. Számítsa ki a sorozat első hat tagjának összegét! Megoldását részletezze!`,
      items: [
        {
          id: '',
          points: 4,
          subtopic: 'e-mertani-sorozat',
          finals: [{ label: 'Az összeg:', value: 1820 }],
          answer: {
            kind: 'self',
            solution: r`$a_3=a_1q^2$, ezért $5q^2=45$, $q^2=9$. A tagok pozitívak, ezért $q=3$.

Az első hat tag összege

$$
S_6=5\cdot\frac{3^6-1}{3-1}=5\cdot364=1820.
$$`,
            rubric: [
              { text: r`$5q^2=45$, azaz $q^2=9$.`, points: 1 },
              { text: r`$q=3$ (a $-3$ kizárása).`, points: 1 },
              { text: 'Helyes behelyettesítés az összegképletbe (vagy a hat tag felsorolása).', points: 1 },
              { text: r`Az összeg $1820$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. A rész ─────────────
    {
      badge: 'Függvények',
      intro: r`Adott a $[-6;4]$ zárt intervallumon értelmezett $f(x)=|x+2|-3$ függvény.`,
      items: [
        {
          id: 'a',
          prompt: r`Ábrázolja az $f$ függvényt derékszögű koordináta-rendszerben!`,
          points: 3,
          subtopic: 'e-fuggvenytranszformaciok',
          solutionFigure: (
            <Plot
              x={[-7, 5]}
              y={[-4, 4]}
              curves={[{ f: absF, from: -6, to: 4 }]}
              points={[{ x: -6, y: 1 }, { x: -2, y: -3 }, { x: 4, y: 3 }]}
              label="az f függvény grafikonja"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`Az $|x|$ függvény grafikonját $2$ egységgel balra, majd $3$ egységgel lefelé toljuk. A V alakú grafikon csúcsa a $(-2;-3)$ pont.

Az intervallum két végpontjában $f(-6)=1$ és $f(4)=3$; a két végpont is a grafikonhoz tartozik.`,
            rubric: [
              { text: r`V alakú grafikon, az ágak meredeksége $-1$ és $1$.`, points: 1 },
              { text: r`A csúcs a $(-2;-3)$ pont.`, points: 1 },
              { text: r`A grafikon a $[-6;4]$ intervallumra van leszűkítve.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Adja meg az $f$ zérushelyeit, legkisebb és legnagyobb értékét, valamint azt a legbővebb intervallumot, amelyen $f$ szigorúan csökkenő!`,
          points: 4,
          subtopic: 'e-fuggvenyjellemzes',
          finals: [
            { label: 'A kisebb zérushely:', value: -5 },
            { label: 'A nagyobb zérushely:', value: 1 },
            { label: 'A legkisebb érték:', value: -3 },
            { label: 'A legnagyobb érték:', value: 3 },
          ],
          answer: {
            kind: 'self',
            solution: r`A zérushelyeken $|x+2|=3$, innen $x+2=3$ vagy $x+2=-3$, azaz $x=1$ vagy $x=-5$. Mindkettő az értelmezési tartományban van.

A legkisebb érték $-3$ (az $x=-2$ helyen), a legnagyobb érték $3$ (az $x=4$ helyen).

A függvény a $[-6;-2]$ intervallumon szigorúan csökkenő.`,
            rubric: [
              { text: r`A zérushelyek $-5$ és $1$.`, points: 1 },
              { text: r`A legkisebb érték $-3$.`, points: 1 },
              { text: r`A legnagyobb érték $3$.`, points: 1 },
              { text: r`Szigorúan csökkenő a $[-6;-2]$ intervallumon (nyílt végpontokkal is elfogadható).`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Oldja meg a $[-6;4]$ intervallumon az $|x+2|-3=\dfrac12x+1$ egyenletet!`,
          points: 5,
          subtopic: 'e-gyokos-abszolut-egyenletek',
          finals: [
            { label: 'A kisebb gyök:', value: -4 },
            { label: 'A nagyobb gyök:', value: 4 },
          ],
          solutionFigure: (
            <Plot
              x={[-7, 5]}
              y={[-4, 4]}
              curves={[{ f: absF, from: -6, to: 4 }, { f: (x) => x / 2 + 1, from: -6, to: 4, color: '#0284c7' }]}
              points={[{ x: -4, y: -1 }, { x: 4, y: 3 }]}
              label="a két oldal grafikonja és a két metszéspont"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`Két esetet vizsgálunk.

- Ha $x\ge-2$, akkor $x+2-3=\dfrac12x+1$, innen $\dfrac12x=2$, $x=4$. Ez megfelel a feltételnek.
- Ha $x<-2$, akkor $-x-2-3=\dfrac12x+1$, innen $-\dfrac32x=6$, $x=-4$. Ez is megfelel a feltételnek.

Mindkét szám eleme a $[-6;4]$ intervallumnak. Ellenőrzés: $x=4$ esetén mindkét oldal $3$, $x=-4$ esetén mindkét oldal $-1$.

(Grafikusan is megoldható: az $x\mapsto\frac12x+1$ egyenese a $(-4;-1)$ és a $(4;3)$ pontban metszi $f$ grafikonját.)`,
            rubric: [
              { text: 'Az abszolút érték felbontása két esetre (vagy a jobb oldal helyes ábrázolása).', points: 2 },
              { text: r`$x=4$.`, points: 1 },
              { text: r`$x=-4$.`, points: 1 },
              { text: 'Mindkét gyök ellenőrzése.', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Koordinátageometria',
      intro: r`Egy háromszög csúcsai a derékszögű koordináta-rendszerben $A(1;1)$, $B(5;3)$ és $C(-3;9)$.`,
      items: [
        {
          id: 'a',
          prompt: r`Vektorok segítségével igazolja, hogy a háromszögnek az $A$ csúcsnál derékszöge van!`,
          points: 3,
          subtopic: 'e-vektorok',
          finals: [{ label: 'Az AB és AC vektor skaláris szorzata:', value: 0 }],
          answer: {
            kind: 'self',
            solution: r`$\overrightarrow{AB}=(4;2)$ és $\overrightarrow{AC}=(-4;8)$.

A két vektor skaláris szorzata $4\cdot(-4)+2\cdot8=0$. Egyik vektor sem nullvektor, ezért merőlegesek egymásra, tehát az $A$ csúcsnál derékszög van.`,
            rubric: [
              { text: r`$\overrightarrow{AB}=(4;2)$ és $\overrightarrow{AC}=(-4;8)$.`, points: 1 },
              { text: r`A skaláris szorzat $0$.`, points: 1 },
              { text: 'Helyes következtetés a merőlegességre.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Számítsa ki a háromszög területét!',
          points: 2,
          subtopic: 'e-pontok-tavolsag',
          finals: [{ label: 'A terület:', value: 20, suffix: 'területegység' }],
          answer: {
            kind: 'self',
            solution: r`A befogók hossza $AB=\sqrt{4^2+2^2}=\sqrt{20}$ és $AC=\sqrt{4^2+8^2}=\sqrt{80}$.

A terület $\dfrac{\sqrt{20}\cdot\sqrt{80}}{2}=\dfrac{\sqrt{1600}}{2}=20$.`,
            rubric: [
              { text: r`$AB=\sqrt{20}$ és $AC=\sqrt{80}$.`, points: 1 },
              { text: r`A terület $20$.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Írja fel az $A$ csúcsból induló magasság egyenesének egyenletét!`,
          points: 3,
          subtopic: 'e-egyenes-egyenlete',
          finals: [{ label: 'Az egyenes meredeksége:', value: 4 / 3, tol: 0.01 }],
          answer: {
            kind: 'self',
            solution: r`A magasság merőleges a $BC$ oldalra, ezért a $\overrightarrow{BC}=(-8;6)$ vektor a magasság egyenesének normálvektora. Egyszerűbb normálvektor a $(4;-3)$.

Az egyenes átmegy az $A(1;1)$ ponton: $4x-3y=4\cdot1-3\cdot1$, azaz $4x-3y=1$.`,
            rubric: [
              { text: r`A $\overrightarrow{BC}$ vektor normálvektorként való felhasználása.`, points: 1 },
              { text: r`Az $A$ pont koordinátáinak helyes behelyettesítése.`, points: 1 },
              { text: r`Az egyenlet $4x-3y=1$ (bármely ekvivalens alakban).`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Írja fel a háromszög köré írt kör egyenletét!',
          points: 4,
          subtopic: 'e-kor-egyenlete',
          finals: [
            { label: 'A középpont első koordinátája:', value: 1 },
            { label: 'A középpont második koordinátája:', value: 6 },
            { label: 'A sugár:', value: 5 },
          ],
          solutionFigure: (
            <Plot
              x={[-5, 7]}
              y={[-1, 12]}
              unit={26}
              circles={[{ x: 1, y: 6, r: 5 }]}
              segments={[{ a: [1, 1], b: [5, 3] }, { a: [5, 3], b: [-3, 9] }, { a: [-3, 9], b: [1, 1] }]}
              points={[{ x: 1, y: 1, name: 'A', dx: 12, dy: 17 }, { x: 5, y: 3, name: 'B', dx: 13, dy: 8 }, { x: -3, y: 9, name: 'C', dx: -12 }, { x: 1, y: 6, name: 'K', dx: 9, dy: -8 }]}
              label="a háromszög és a köré írt kör"
            />
          ),
          answer: {
            kind: 'self',
            solution: r`Thalész tételének megfordítása szerint a derékszögű háromszög köré írt kör középpontja a $BC$ átfogó felezőpontja: $K\left(\dfrac{5-3}{2};\dfrac{3+9}{2}\right)=K(1;6)$.

A sugár az átfogó fele: $r=\dfrac{\sqrt{8^2+6^2}}{2}=\dfrac{10}{2}=5$.

A kör egyenlete $(x-1)^2+(y-6)^2=25$.`,
            rubric: [
              { text: 'A középpont az átfogó felezőpontja (indoklás vagy hivatkozás).', points: 1 },
              { text: r`A középpont $(1;6)$.`, points: 1 },
              { text: r`A sugár $5$.`, points: 1 },
              { text: r`Az egyenlet $(x-1)^2+(y-6)^2=25$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Halmazok, valószínűség',
      intro: r`Az $U$ alaphalmaz az $1$-nél nem kisebb és $30$-nál nem nagyobb egész számok halmaza. Ennek három részhalmaza: $A$ a $3$-mal osztható számok, $B$ a páratlan számok, $C$ pedig a $30$ pozitív osztóinak halmaza.`,
      figure: <VennThree names={['A', 'B', 'C']} />,
      items: [
        {
          id: 'a',
          prompt: r`Sorolja fel a $C$, az $A\cap C$ és a $(B\cap C)\setminus A$ halmaz elemeit!`,
          points: 3,
          subtopic: 'e-halmazmuveletek',
          answer: {
            kind: 'self',
            solution: r`$C=\{1;2;3;5;6;10;15;30\}$.

Ezek közül $3$-mal osztható: $A\cap C=\{3;6;15;30\}$.

A $C$ páratlan elemei $1,3,5,15$; ezek közül a $3$-mal nem oszthatók: $(B\cap C)\setminus A=\{1;5\}$.`,
            rubric: [
              { text: r`$C=\{1;2;3;5;6;10;15;30\}$.`, points: 1 },
              { text: r`$A\cap C=\{3;6;15;30\}$.`, points: 1 },
              { text: r`$(B\cap C)\setminus A=\{1;5\}$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Írja be a halmazábra minden tartományába, hogy hány szám tartozik oda! Hány olyan szám van az alaphalmazban, amely a három halmaz egyikének sem eleme?`,
          points: 4,
          subtopic: 'e-halmazmuveletek',
          finals: [{ label: 'Egyik halmaznak sem eleme:', value: 8, suffix: 'szám' }],
          solutionFigure: <VennThree names={['A', 'B', 'C']} values={{ a: 3, b: 8, c: 2, ab: 3, ac: 2, bc: 2, abc: 2, none: 8 }} />,
          answer: {
            kind: 'self',
            solution: r`$|A|=10$, $|B|=15$, $|C|=8$. Belülről kifelé haladunk.

- Mindhárom halmaznak eleme a $3$ és a $15$, ez $2$ szám.
- Pontosan két halmaznak eleme: $A$ és $B$ esetén $9,21,27$ ($3$ szám), $A$ és $C$ esetén $6,30$ ($2$ szám), $B$ és $C$ esetén $1,5$ ($2$ szám).
- Csak $A$-nak $10-3-2-2=3$, csak $B$-nek $15-3-2-2=8$, csak $C$-nek $8-2-2-2=2$ szám eleme.

Az unió elemszáma $2+3+2+2+3+8+2=22$, ezért egyik halmaznak sem eleme $30-22=8$ szám.`,
            rubric: [
              { text: r`A hármas metszet elemszáma $2$.`, points: 1 },
              { text: r`A pontosan két halmazhoz tartozók: $3$, $2$ és $2$.`, points: 1 },
              { text: r`A pontosan egy halmazhoz tartozók: $3$, $8$ és $2$.`, points: 1 },
              { text: r`Egyik halmaznak sem eleme $8$ szám.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Az $U$ halmazból véletlenszerűen kiválasztunk egy számot. Mekkora a valószínűsége, hogy a szám a három halmaz közül pontosan kettőnek eleme?`,
          points: 2,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 7 / 30, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`Pontosan két halmaznak $3+2+2=7$ szám eleme, ezért a valószínűség $\dfrac{7}{30}\approx0{,}233$.`,
            rubric: [
              { text: r`A kedvező esetek száma $7$.`, points: 1 },
              { text: r`A valószínűség $\frac{7}{30}\approx0{,}233$.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`Az $U$ halmazból egyszerre két számot választunk ki véletlenszerűen. Mekkora a valószínűsége, hogy a két szám szorzata páratlan?`,
          points: 3,
          subtopic: 'e-klasszikus-valoszinuseg',
          finals: [{ label: 'A valószínűség:', value: 105 / 435, tol: 0.004 }],
          answer: {
            kind: 'self',
            solution: r`Két egész szám szorzata pontosan akkor páratlan, ha mindkét szám páratlan. Az alaphalmazban $15$ páratlan szám van.

A valószínűség

$$
\frac{\binom{15}{2}}{\binom{30}{2}}=\frac{105}{435}=\frac{7}{29}\approx0{,}241.
$$`,
            rubric: [
              { text: 'A szorzat pontosan akkor páratlan, ha mindkét szám páratlan.', points: 1 },
              { text: r`Az összes eset száma $435$, a kedvezőké $105$.`, points: 1 },
              { text: r`A valószínűség $\approx0{,}241$.`, points: 1 },
            ],
          },
        },
      ],
    },

    // ───────────── II. B rész ─────────────
    {
      badge: 'Exponenciális folyamat, kamat',
      intro: r`Egy teázóban a frissen kitöltött tea hőmérséklete $t$ perccel a kitöltés után $T(t)=20+70\cdot0{,}93^{\,t}$ Celsius-fok, ahol $t\ge0$.`,
      items: [
        {
          id: 'a',
          prompt: r`Hány fokos a tea a kitöltés pillanatában, és hány fokos $10$ perccel később?`,
          points: 3,
          subtopic: 'e-fuggveny-fogalma',
          finals: [
            { label: 'Kitöltéskor:', value: 90, suffix: '°C' },
            { label: '10 perc múlva:', value: 53.879, tol: 0.13, suffix: '°C' },
          ],
          answer: {
            kind: 'self',
            solution: r`$T(0)=20+70\cdot1=90$, tehát kitöltéskor $90$ °C-os a tea.

$T(10)=20+70\cdot0{,}93^{10}\approx53{,}9$, tehát $10$ perc múlva körülbelül $53{,}9$ °C-os.`,
            rubric: [
              { text: r`$T(0)=90$.`, points: 1 },
              { text: r`Helyes behelyettesítés $t=10$ esetén.`, points: 1 },
              { text: r`$\approx53{,}9$ °C.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`Hány perccel a kitöltés után hűl le a tea $40$ °C-ra?`,
          points: 5,
          subtopic: 'e-exponencialis-egyenletek',
          finals: [{ label: 'Az idő:', value: 17.263, tol: 0.27, suffix: 'perc' }],
          answer: {
            kind: 'self',
            solution: r`A $20+70\cdot0{,}93^{\,t}=40$ egyenletből $0{,}93^{\,t}=\dfrac{20}{70}=\dfrac27$.

Mindkét oldal tízes alapú logaritmusát véve

$$
t=\frac{\lg\frac27}{\lg0{,}93}\approx17{,}3.
$$

A tea körülbelül $17{,}3$ perccel a kitöltés után hűl le $40$ °C-ra.`,
            rubric: [
              { text: r`$20+70\cdot0{,}93^{\,t}=40$.`, points: 1 },
              { text: r`$0{,}93^{\,t}=\frac27$.`, points: 1 },
              { text: 'Áttérés a logaritmusra, a megfelelő azonosság alkalmazása.', points: 2 },
              { text: r`$t\approx17{,}3$ perc.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A képlet szerint lehűlhet-e a tea $20$ °C-ra vagy annál hidegebbre? Válaszát indokolja!`,
          points: 2,
          subtopic: 'e-fuggvenyjellemzes',
          answer: {
            kind: 'self',
            solution: r`Nem. A $0{,}93^{\,t}$ hatvány minden $t$ esetén pozitív, ezért $70\cdot0{,}93^{\,t}>0$, és így $T(t)>20$. (A hőmérséklet egyre jobban megközelíti a $20$ °C-ot, de nem éri el.)`,
            rubric: [
              { text: r`Hivatkozás arra, hogy $0{,}93^{\,t}$ mindig pozitív.`, points: 1 },
              { text: r`Helyes következtetés: $T(t)>20$, tehát nem.`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: r`A teázó tulajdonosa $800\,000$ Ft-ot köt le $4$ évre évi $5{,}5\%$-os kamatos kamatra. Mennyi pénze lesz a $4$ év végén? Válaszát ezer forintra kerekítve adja meg!`,
          points: 3,
          subtopic: 'e-kamatos-kamat',
          finals: [{ label: 'Az összeg:', value: 991000, suffix: 'Ft' }],
          answer: {
            kind: 'self',
            solution: r`$800\,000\cdot1{,}055^4\approx991\,060$, tehát ezer forintra kerekítve $991\,000$ Ft-ja lesz.`,
            rubric: [
              { text: r`Az évi szorzó $1{,}055$.`, points: 1 },
              { text: r`A $800\,000\cdot1{,}055^4$ felírása.`, points: 1 },
              { text: r`$991\,000$ Ft, jól kerekítve.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: r`Legalább hány százalékos évi kamatra lett volna szükség ahhoz, hogy a $800\,000$ Ft a $4$ év alatt elérje az $1\,000\,000$ Ft-ot? Válaszát két tizedesjegyre, felfelé kerekítve adja meg!`,
          points: 4,
          subtopic: 'e-kamatos-kamat',
          finals: [{ label: 'Az évi kamat:', value: 5.74, suffix: '%' }],
          answer: {
            kind: 'self',
            solution: r`Ha az évi szorzó $q$, akkor $800\,000\cdot q^4\ge1\,000\,000$, azaz $q^4\ge1{,}25$.

Mivel $q>0$, innen $q\ge\sqrt[4]{1{,}25}\approx1{,}05737$.

Legalább $5{,}74\%$-os évi kamatra lett volna szükség.`,
            rubric: [
              { text: r`$800\,000\cdot q^4=1\,000\,000$ (vagy a megfelelő egyenlőtlenség).`, points: 1 },
              { text: r`$q^4=1{,}25$.`, points: 1 },
              { text: r`$q\approx1{,}0574$ (negyedik gyökvonással).`, points: 1 },
              { text: r`$5{,}74\%$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Összetett test',
      intro: r`Egy gabonasiló középső része henger, amelynek sugara $3$ m, magassága $8$ m. A henger tetején félgömb alakú kupola, az alján csúcsával lefelé álló, $4$ m magas kúp alakú tölcsér van; mindkettő sugara megegyezik a hengerével. (A fal vastagságától eltekintünk.)`,
      figure: <SiloFigure />,
      items: [
        {
          id: 'a',
          prompt: 'Hány köbméter a siló térfogata?',
          points: 5,
          subtopic: 'e-gomb-osszetett-testek',
          finals: [{ label: 'A térfogat:', value: 320.44, tol: 0.6, suffix: 'm³' }],
          answer: {
            kind: 'self',
            solution: r`- A henger térfogata $3^2\pi\cdot8=72\pi\text{ m}^3$.
- A félgömb térfogata $\dfrac12\cdot\dfrac43\cdot3^3\pi=18\pi\text{ m}^3$.
- A kúp térfogata $\dfrac{3^2\pi\cdot4}{3}=12\pi\text{ m}^3$.

A siló térfogata $72\pi+18\pi+12\pi=102\pi\approx320{,}4\text{ m}^3$.`,
            rubric: [
              { text: r`A henger térfogata $72\pi\approx226{,}2\text{ m}^3$.`, points: 1 },
              { text: r`A félgömb térfogata $18\pi\approx56{,}5\text{ m}^3$.`, points: 2 },
              { text: r`A kúp térfogata $12\pi\approx37{,}7\text{ m}^3$.`, points: 1 },
              { text: r`A siló térfogata $\approx320{,}4\text{ m}^3$.`, points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: r`A siló teljes külső felületét két rétegben festik le. Egy liter festék egy rétegben $7\text{ m}^2$ felületre elég, és a festéket $5$ literes vödrökben árulják. Hány vödör festéket kell venni?`,
          points: 6,
          subtopic: 'e-gomb-osszetett-testek',
          finals: [
            { label: 'A külső felület:', value: 254.47, tol: 0.6, suffix: 'm²' },
            { label: 'A vödrök száma:', value: 15 },
          ],
          answer: {
            kind: 'self',
            solution: r`- A henger palástja $2\cdot3\pi\cdot8=48\pi\text{ m}^2$.
- A félgömb felszíne $\dfrac12\cdot4\cdot3^2\pi=18\pi\text{ m}^2$.
- A kúp alkotója $\sqrt{3^2+4^2}=5$ m, palástja $3\pi\cdot5=15\pi\text{ m}^2$.

A külső felület $48\pi+18\pi+15\pi=81\pi\approx254{,}5\text{ m}^2$.

A két réteghez $\dfrac{2\cdot254{,}5}{7}\approx72{,}7$ liter festék kell. Mivel $72{,}7:5\approx14{,}5$, összesen $15$ vödröt kell venni.`,
            rubric: [
              { text: r`A henger palástja $48\pi\approx150{,}8\text{ m}^2$.`, points: 1 },
              { text: r`A félgömb felszíne $18\pi\approx56{,}5\text{ m}^2$.`, points: 1 },
              { text: r`A kúp alkotója $5$ m.`, points: 1 },
              { text: r`A kúp palástja $15\pi\approx47{,}1\text{ m}^2$.`, points: 1 },
              { text: r`A két réteghez $\approx72{,}7$ liter festék kell.`, points: 1 },
              { text: r`$15$ vödör (felfelé kerekítve).`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`A silót térfogatának $85\%$-áig töltik búzával. Egy köbméter búza tömege $0{,}75$ tonna. Legalább hány fordulóval tudja elszállítani a búzát egy teherautó, amelyre egyszerre legfeljebb $24$ tonna rakható?`,
          points: 3,
          subtopic: 'e-szazalekszamitas',
          finals: [{ label: 'A fordulók száma:', value: 9 }],
          answer: {
            kind: 'self',
            solution: r`A búza térfogata $320{,}4\cdot0{,}85\approx272{,}4\text{ m}^3$, tömege $272{,}4\cdot0{,}75\approx204{,}3$ tonna.

Mivel $204{,}3:24\approx8{,}5$, legalább $9$ forduló kell.`,
            rubric: [
              { text: r`A búza térfogata $\approx272{,}4\text{ m}^3$.`, points: 1 },
              { text: r`A búza tömege $\approx204{,}3$ tonna.`, points: 1 },
              { text: r`$9$ forduló (felfelé kerekítve).`, points: 1 },
            ],
          },
        },
        {
          id: 'd',
          prompt: 'Mekkora a kúp alakú tölcsér nyílásszöge (a tengelymetszet csúcsnál lévő szöge)?',
          points: 3,
          subtopic: 'e-gula-kup',
          finals: [{ label: 'A nyílásszög:', value: 73.74, tol: 0.75, suffix: '°' }],
          answer: {
            kind: 'self',
            solution: r`A kúp tengelye, egy sugara és egy alkotója derékszögű háromszöget alkot. A nyílásszög $\varphi$ felére $\operatorname{tg}\dfrac{\varphi}{2}=\dfrac34$, innen $\dfrac{\varphi}{2}\approx36{,}87^\circ$.

A nyílásszög $\varphi\approx73{,}7^\circ$.`,
            rubric: [
              { text: 'A megfelelő derékszögű háromszög megtalálása.', points: 1 },
              { text: r`A nyílásszög fele $\approx36{,}9^\circ$.`, points: 1 },
              { text: r`A nyílásszög $\approx73{,}7^\circ$.`, points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Statisztika, kombinatorika, gráf',
      intro: r`Egy iskolai könyvtárban $40$ diákot kérdeztek meg arról, hetente hány órát olvasnak. A válaszokat osztályokba sorolták; minden osztályba az alsó határ beletartozik, a felső nem.

| olvasási idő (óra) | $0$–$2$ | $2$–$4$ | $4$–$6$ | $6$–$8$ | $8$–$10$ |
|---|---|---|---|---|---|
| diákok száma | $6$ | $10$ | $14$ | $7$ | $3$ |`,
      items: [
        {
          id: 'a',
          prompt: 'Ábrázolja az adatokat hisztogramon!',
          points: 3,
          subtopic: 'e-adatok-diagramok',
          solutionFigure: <Histogram counts={[6, 10, 14, 7, 3]} width={2} xLabel="olvasási idő (óra)" yLabel="diákok száma" />,
          answer: {
            kind: 'self',
            solution: r`A vízszintes tengelyen az osztályhatárok ($0,2,4,6,8,10$) szerepelnek. Az oszlopok egyenlő szélesek és hézag nélkül csatlakoznak egymáshoz, magasságuk rendre $6$, $10$, $14$, $7$ és $3$.`,
            rubric: [
              { text: 'Megfelelő, feliratozott tengelyek az osztályhatárokkal.', points: 1 },
              { text: 'Az oszlopok magassága helyes.', points: 1 },
              { text: 'Az oszlopok hézag nélkül csatlakoznak.', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Becsülje meg az osztályközepek segítségével, hogy átlagosan hány órát olvas hetente egy megkérdezett diák!',
          points: 3,
          subtopic: 'e-kozepertekek-szoras',
          finals: [{ label: 'Az átlag:', value: 4.55, tol: 0.051, suffix: 'óra' }],
          answer: {
            kind: 'self',
            solution: r`Az osztályközepek $1$, $3$, $5$, $7$ és $9$. A becsült átlag

$$
\frac{6\cdot1+10\cdot3+14\cdot5+7\cdot7+3\cdot9}{40}=\frac{182}{40}=4{,}55\text{ (óra)}.
$$`,
            rubric: [
              { text: r`Az osztályközepek $1,3,5,7,9$.`, points: 1 },
              { text: 'A súlyozott átlag helyes felírása.', points: 1 },
              { text: r`$4{,}55$ óra.`, points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: r`Melyik osztályba esik a $40$ adat mediánja?`,
          points: 2,
          subtopic: 'e-kozepertekek-szoras',
          answer: { kind: 'choice', options: ['0–2 óra', '2–4 óra', '4–6 óra', '6–8 óra', '8–10 óra'], correct: 2 },
          explain: r`A medián a rendezett sor 20. és 21. adatának átlaga. Az első két osztályban $6+10=16$, az első háromban $30$ adat van, ezért mindkét középső adat a $4$–$6$ órás osztályba esik.`,
        },
        {
          id: 'd',
          prompt: r`Az olvasókör hat tagja – Anna, Bori, Csaba, Dani, Emma és Feri – könyveket cserélt egymással; bármely két tag legfeljebb egyszer cserélt. Anna $5$, Bori $4$, Csaba $3$, Dani $2$, Emma $1$ társával cserélt. Hány társával cserélt Feri? Válaszát indokolja!`,
          points: 4,
          subtopic: 'e-grafok',
          finals: [{ label: 'Feri cseréinek száma:', value: 3 }],
          solutionFigure: <FriendGraph />,
          answer: {
            kind: 'self',
            solution: r`Szemléltessük a cseréket gráffal: a pontok a tagok, az élek a cserék.

- Anna mind az öt társával cserélt, így Emma egyetlen cseréje Annával történt.
- Bori négy társával cserélt, Emmával nem, tehát Annával, Csabával, Danival és Ferivel igen.
- Ezzel Dani két cseréje megvan (Anna, Bori).
- Csaba három cseréjéből kettő Annával és Borival történt. Danival és Emmával nem cserélhetett, ezért a harmadik Ferivel történt.

Feri tehát $3$ társával cserélt: Annával, Borival és Csabával.`,
            rubric: [
              { text: 'A helyzet szemléltetése gráffal, vagy Anna és Emma cseréinek helyes megállapítása.', points: 1 },
              { text: 'Bori cseréinek helyes megállapítása.', points: 1 },
              { text: 'Csaba harmadik cseréje Ferivel történt.', points: 1 },
              { text: r`Feri $3$ társával cserélt.`, points: 1 },
            ],
          },
        },
        {
          id: 'e',
          prompt: 'Egy könyvbemutatón a hat tag egymás mellé ül egy hatszékes sorba. Hányféle olyan ülésrend van, amelyben Anna és Bori egymás mellett ül?',
          points: 3,
          subtopic: 'e-permutacio-variacio',
          finals: [{ label: 'Az ülésrendek száma:', value: 240 }],
          answer: {
            kind: 'self',
            solution: r`Annát és Borit egyetlen elemnek tekintjük, így $5$ elemet kell sorba rendezni: ez $5!=120$ lehetőség.

Anna és Bori egymás között kétféleképpen ülhet, ezért összesen $2\cdot120=240$ ülésrend van.`,
            rubric: [
              { text: 'Anna és Bori egy elemként kezelése (vagy más helyes gondolatmenet).', points: 1 },
              { text: r`$5!=120$.`, points: 1 },
              { text: r`$2\cdot120=240$.`, points: 1 },
            ],
          },
        },
        {
          id: 'f',
          prompt: 'Mekkora a valószínűsége, hogy véletlenszerű ülésrend esetén Anna és Bori nem ül egymás mellett?',
          points: 2,
          subtopic: 'e-esemenyek',
          finals: [{ label: 'A valószínűség:', value: 2 / 3, tol: 0.007 }],
          answer: {
            kind: 'self',
            solution: r`Összesen $6!=720$ ülésrend van, ezek közül $720-240=480$ a megfelelő.

A valószínűség $\dfrac{480}{720}=\dfrac23\approx0{,}667$.`,
            rubric: [
              { text: r`Az összes ülésrend száma $720$.`, points: 1 },
              { text: r`A valószínűség $\frac23\approx0{,}667$.`, points: 1 },
            ],
          },
        },
      ],
    },
  ],
};
