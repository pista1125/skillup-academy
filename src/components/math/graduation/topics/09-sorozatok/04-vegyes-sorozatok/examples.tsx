import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  FourTermChainOverlap,
  LogBridgeDiagram,
  ModifyArithToGeo,
  PickedTermsDiagram,
  SymmetricChoiceDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.4 Számtani és mértani sorozat együtt – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN!
 */
export const vegyesExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Három szám összege adott, módosítva mértani',
    difficulty: 1,
    basedOn: 'Számtaniból mértani sorozat módosítással',
    problem: `Három szám ebben a sorrendben számtani sorozatot alkot, összegük $15$. Ha a középső számból $1$-et kivonunk, a kapott három szám ebben a sorrendben mértani sorozatot alkot. Melyik ez a három szám?`,
    steps: [
      {
        text: `Jelöljük a számtani sorozat három tagját szimmetrikusan: $a - d$, $a$, $a + d$. Az összegük:
$$
(a - d) + a + (a + d) = 3a = 15 \\;\\Rightarrow\\; a = 5.
$$
A három eredeti szám tehát $5 - d$, $5$, $5 + d$.`,
        figure: <SymmetricChoiceDiagram mode="arith" />,
      },
      {
        text: `A középsőből $1$-et kivonva a módosított számok: $5 - d$, $4$, $5 + d$. Ezek mértani sorozatot alkotnak, így a középső négyzete a két szélső szorzata:
$$
4^2 = (5 - d)(5 + d) \\;\\Rightarrow\\; 16 = 25 - d^2 \\;\\Rightarrow\\; d^2 = 9 \\;\\Rightarrow\\; d_1 = 3, \\quad d_2 = -3.
$$`,
      },
      {
        text: `**Ellenőrzés:**
- $d = 3$: a számok $2, 5, 8$ (összeg $15$, számtani); módosítva $2, 4, 8$ (mértani, $q = 2$, nincs nulla tag) ✓.
- $d = -3$: a számok $8, 5, 2$ (összeg $15$, számtani); módosítva $8, 4, 2$ (mértani, $q = \\frac{1}{2}$) ✓.`,
      },
    ],
    answer: `A három szám $2, 5, 8$ vagy fordított sorrendben $8, 5, 2$.`,
  },
  {
    type: 'example',
    title: 'Mértani sorozatból számtani levonással',
    difficulty: 1,
    basedOn: 'Mértaniból számtani sorozat módosítással',
    problem: `Három szám ebben a sorrendben mértani sorozatot alkot, szorzatuk $216$. Ha a harmadik számból $3$-at kivonunk, számtani sorozatot kapunk. Határozd meg a három számot!`,
    steps: [
      {
        text: `Mivel a szorzat adott, jelöljük a mértani sorozat tagjait szimmetrikusan: $\\frac{b}{q}$, $b$, $bq$ ($q \\ne 0$). Szorzatuk:
$$
\\frac{b}{q} \\cdot b \\cdot bq = b^3 = 216 \\;\\Rightarrow\\; b = 6.
$$`,
        figure: <SymmetricChoiceDiagram mode="geo" />,
      },
      {
        text: `A módosított számok $\\frac{6}{q}$, $6$, $6q - 3$ számtani sorozatot alkotnak:
$$
2 \\cdot 6 = \\frac{6}{q} + 6q - 3 \\;\\Rightarrow\\; 15 = \\frac{6}{q} + 6q.
$$
Szorozzuk meg $q$-val ($q \\ne 0$), és osszuk el $3$-mal: $2q^2 - 5q + 2 = 0$, azaz $(2q - 1)(q - 2) = 0$. A gyökök: $q_1 = 2$, $q_2 = \\frac{1}{2}$.`,
      },
      {
        text: `**Ellenőrzés:**
- $q = 2$: eredeti $3, 6, 12$ (szorzat $216$); módosítva $3, 6, 9$ (számtani, $d = 3$) ✓.
- $q = \\frac{1}{2}$: eredeti $12, 6, 3$ (szorzat $216$); módosítva $12, 6, 0$ (számtani, $d = -6$) ✓.`,
      },
    ],
    answer: `A három szám $3, 6, 12$ vagy $12, 6, 3$.`,
  },
  {
    type: 'example',
    title: 'Szimmetrikus jelölés: számtani sorozatból mértani',
    difficulty: 1,
    basedOn: 'Az ügyes ismeretlenválasztás művészete',
    levels: KOZEP,
    problem: `Három szám számtani sorozatot alkot, összegük $24$. Ha a harmadik taghoz $4$-et adunk, mértani sorozatot kapunk. Add meg a három számot!`,
    steps: [
      { text: `Az $a - d$, $a$, $a + d$ jelöléssel $3a = 24$, tehát $a = 8$. A számok $8 - d$, $8$, $8 + d$.` },
      {
        text: `A harmadikhoz $4$-et adva a módosított számok $8 - d$, $8$, $12 + d$. A mértani sorozat feltétele:
$$
8^2 = (8 - d)(12 + d) \\;\\Rightarrow\\; 64 = 96 - 4d - d^2 \\;\\Rightarrow\\; d^2 + 4d - 32 = 0.
$$
Szorzattá alakítva $(d + 8)(d - 4) = 0$, így $d_1 = 4$, $d_2 = -8$.`,
        figure: (
          <ModifyArithToGeo
            before={['4', '8', '12']}
            deltas={['0', '0', '+4']}
            after={['4', '8', '16']}
            beforeNote="Számtani: +4, +4"
            afterNote="Mértani: ·2, ·2"
          />
        ),
      },
      {
        text: `**Ellenőrzés:**
- $d = 4$: eredeti $4, 8, 12$ (összeg $24$); módosítva $4, 8, 16$ ($q = 2$) ✓.
- $d = -8$: eredeti $16, 8, 0$ (összeg $24$, számtaniban a $0$ megengedett!); módosítva $16, 8, 4$ ($q = \\frac{1}{2}$, nincs $0$ tag!) ✓.`,
      },
    ],
    answer: `Két megoldás van: $4, 8, 12$, illetve $16, 8, 0$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Két megoldás: állandó és nem állandó sorozat',
    difficulty: 2,
    basedOn: 'Egyenletrendszerek és a gyökök ellenőrzése',
    problem: `Egy számtani sorozat első tagja $a_1 = 4$, és az első, a második, valamint az ötödik tagja ebben a sorrendben mértani sorozatot alkot. Határozd meg a számtani sorozat különbségét és első öt tagját!`,
    steps: [
      { text: `A számtani sorozat tagjai $a_1 = 4$, $a_2 = 4 + d$, $a_5 = 4 + 4d$.` },
      {
        text: `A mértani sorozat feltétele: $a_2^2 = a_1 \\cdot a_5$, vagyis
$$
(4 + d)^2 = 4(4 + 4d) \\;\\Rightarrow\\; 16 + 8d + d^2 = 16 + 16d \\;\\Rightarrow\\; d^2 - 8d = 0 \\;\\Rightarrow\\; d(d - 8) = 0.
$$
**Fontos:** nem osztunk $d$-vel, hanem kiemelünk! Két gyök: $d_1 = 0$ és $d_2 = 8$.`,
      },
      {
        text: `**Ellenőrzés:** A feladat nem zárta ki az állandó sorozatot, ezért mindkét esetet megvizsgáljuk:
- $d = 0$: a sorozat $4, 4, 4, 4, 4$; a kiemelt tagok $4, 4, 4$ (mértani, $q = 1$, nincs $0$ tag) ✓.
- $d = 8$: a sorozat $4, 12, 20, 28, 36$; a kiemelt tagok $4, 12, 36$ (mértani, $q = 3$) ✓.`,
      },
    ],
    answer: `Két megoldás van: $d = 0$ (tagok: $4, 4, 4, 4, 4$), illetve $d = 8$ (tagok: $4, 12, 20, 28, 36$).`,
  },
  {
    type: 'example',
    title: 'Négy szám: az első három számtani, az utolsó három mértani',
    difficulty: 2,
    basedOn: 'Négy szám vegyes sorozatban',
    problem: `Négy szám közül az első három számtani, az utolsó három mértani sorozatot alkot. A két szélső szám összege $14$, a két középső szám összege $12$. Melyik ez a négy szám?`,
    steps: [
      {
        text: `Jelöljük az utolsó három (mértani) számot $b$, $bq$, $bq^2$-nel ($b \\ne 0$, $q \\ne 0$). Mivel az első három számtani, a különbség $d = bq - b$, így az első szám $b - (bq - b) = b(2 - q)$. A négy szám:
$$
b(2 - q), \\quad b, \\quad bq, \\quad bq^2.
$$`,
        figure: <FourTermChainOverlap />,
      },
      {
        text: `A két összegfeltétel:
$$
b(1 + q) = 12, \\qquad b(2 - q + q^2) = 14.
$$
Mivel $b(1 + q) = 12 \\ne 0$, eloszthatjuk a második egyenletet az elsővel ($b$ kiesik):
$$
\\frac{2 - q + q^2}{1 + q} = \\frac{14}{12} = \\frac{7}{6} \\;\\Rightarrow\\; 12 - 6q + 6q^2 = 7 + 7q \\;\\Rightarrow\\; 6q^2 - 13q + 5 = 0.
$$`,
      },
      {
        text: `A másodfokú egyenlet megoldóképlettel: $q = \\frac{13 \\pm \\sqrt{169 - 120}}{12} = \\frac{13 \\pm 7}{12}$, így $q_1 = \\frac{5}{3}$ és $q_2 = \\frac{1}{2}$.
- $q = \\frac{1}{2}$ esetén $b \\cdot \\frac{3}{2} = 12 \\Rightarrow b = 8$. A négy szám: $12, 8, 4, 2$.
- $q = \\frac{5}{3}$ esetén $b \\cdot \\frac{8}{3} = 12 \\Rightarrow b = 4{,}5$. A négy szám: $1{,}5;\\ 4{,}5;\\ 7{,}5;\\ 12{,}5$.`,
      },
      {
        text: `**Ellenőrzés:**
- $12, 8, 4, 2$: első három számtani ($d = -4$), utolsó három mértani ($q = \\frac{1}{2}$); $12 + 2 = 14$, $8 + 4 = 12$ ✓.
- $1{,}5;\\ 4{,}5;\\ 7{,}5;\\ 12{,}5$: első három számtani ($d = 3$), utolsó három mértani ($q = \\frac{5}{3}$); $1{,}5 + 12{,}5 = 14$, $4{,}5 + 7{,}5 = 12$ ✓.`,
      },
    ],
    answer: `Két megoldás van: $12, 8, 4, 2$, illetve $1{,}5;\\ 4{,}5;\\ 7{,}5;\\ 12{,}5$.`,
  },
  {
    type: 'example',
    title: 'Háromszög szögei vegyes feltétellel',
    difficulty: 2,
    basedOn: 'Geometriai és szöveges vegyes feladatok',
    levels: KOZEP,
    problem: `Egy háromszög belső szögei nagyság szerint növekvő számtani sorozatot alkotnak. Ha a legkisebb szöghöz $10^\\circ$-ot hozzáadunk, a kapott három szögérték ebben a sorrendben mértani sorozatot alkot. Mekkorák a háromszög szögei?`,
    steps: [
      { text: `A háromszög szögei $60^\\circ - d$, $60^\\circ$, $60^\\circ + d$ ($d \\ge 0$), mert a belső szögek összege $3\\alpha = 180^\\circ \\Rightarrow \\alpha = 60^\\circ$.` },
      {
        text: `A legkisebbhez $10^\\circ$-ot adva a módosított értékek (fokban): $70 - d$, $60$, $60 + d$. A mértani sorozat feltétele:
$$
60^2 = (70 - d)(60 + d) \\;\\Rightarrow\\; 3600 = 4200 + 10d - d^2 \\;\\Rightarrow\\; d^2 - 10d - 600 = 0.
$$
Szorzattá alakítva $(d - 30)(d + 20) = 0$, így $d_1 = 30$ és $d_2 = -20$.`,
      },
      { text: `Mivel a sorozat növekvő ($d \\ge 0$), a $d = -20$ kiesik. Így $d = 30^\\circ$, a háromszög szögei $30^\\circ$, $60^\\circ$, $90^\\circ$. **Ellenőrzés:** $30^\\circ + 60^\\circ + 90^\\circ = 180^\\circ$, és $40^\\circ, 60^\\circ, 90^\\circ$ valóban mértani sorozat ($q = 1{,}5$) ✓.` },
    ],
    answer: `A háromszög szögei $30^\\circ$, $60^\\circ$ és $90^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Téglatest élei mértani és számtani feltétellel',
    difficulty: 2,
    basedOn: 'Geometriai és szöveges vegyes feladatok',
    problem: `Egy téglatest egy csúcsból induló három különböző éle (cm-ben) mértani sorozatot alkot, a téglatest térfogata $64\\text{ cm}^3$. Ha a leghosszabb élből $2\\text{ cm}$-t levágunk, az így kapott három hosszúság számtani sorozatot alkot. Mekkorák a téglatest élei, és mennyi a felszíne?`,
    steps: [
      { text: `Jelöljük az éleket növekvő sorrendben $\\frac{b}{q}$, $b$, $bq$-val ($b > 0$, $q > 1$, mert az élek különbözőek). A térfogat: $V = \\frac{b}{q} \\cdot b \\cdot bq = b^3 = 64 \\Rightarrow b = 4\\text{ cm}$.` },
      {
        text: `A leghosszabb élből $2$-t levágva a $\\frac{4}{q}$, $4$, $4q - 2$ számok számtani sorozatot alkotnak:
$$
2 \\cdot 4 = \\frac{4}{q} + 4q - 2 \\;\\Rightarrow\\; 10 = \\frac{4}{q} + 4q \\;\\Rightarrow\\; 4q^2 - 10q + 4 = 0 \\;\\Rightarrow\\; 2q^2 - 5q + 2 = 0.
$$
Gyökök: $q_1 = 2$ és $q_2 = \\frac{1}{2}$. Mivel $q > 1$ (a leghosszabb él a $bq$), csak $q = 2$ jön szóba.`,
      },
      { text: `Az élek: $2\\text{ cm}$, $4\\text{ cm}$, $8\\text{ cm}$. **Ellenőrzés:** $V = 2 \\cdot 4 \\cdot 8 = 64\\text{ cm}^3$, és $2, 4, 6$ számtani sorozat ($d = 2$) ✓. A felszín: $A = 2(2 \\cdot 4 + 4 \\cdot 8 + 2 \\cdot 8) = 2(8 + 32 + 16) = 112\\text{ cm}^2$.` },
    ],
    answer: `Az élek $2\\text{ cm}$, $4\\text{ cm}$ és $8\\text{ cm}$; a téglatest felszíne $112\\text{ cm}^2$.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Egy számtani sorozat 1., 3. és 9. tagja mértani',
    difficulty: 2,
    basedOn: 'Kiemelt tagok egy számtani sorozatból',
    levels: EMELT,
    problem: `Egy nem állandó számtani sorozat első 5 tagjának összege $45$. A sorozat 1., 3. és 9. tagja ebben a sorrendben mértani sorozatot alkot. Határozd meg a számtani sorozat első tagját és különbségét!`,
    steps: [
      {
        text: `Az első 5 tag összege a középső taggal: $S_5 = 5 a_3 = 45 \\Rightarrow a_3 = 9$, tehát $a_1 + 2d = 9$.`,
        figure: <PickedTermsDiagram indices={[1, 3, 9]} total={9} />,
      },
      {
        text: `Az $a_1$, $a_3 = a_1 + 2d$, $a_9 = a_1 + 8d$ tagok mértani sorozatot alkotnak, és $d \\ne 0$ (mert a sorozat nem állandó):
$$
(a_1 + 2d)^2 = a_1(a_1 + 8d) \\;\\Rightarrow\\; a_1^2 + 4a_1 d + 4d^2 = a_1^2 + 8a_1 d \\;\\Rightarrow\\; 4d(d - a_1) = 0.
$$
Mivel $d \\ne 0$, kapjuk: $d = a_1$. (Gyors ellenőrzés a villámképlettel: $q = \\frac{9 - 3}{3 - 1} = 3$, tehát $a_3 = 3a_1 \\Rightarrow a_1 + 2d = 3a_1 \\Rightarrow d = a_1$.)`,
      },
      { text: `Visszaírva az $a_1 + 2d = 9$ egyenletbe: $3a_1 = 9 \\Rightarrow a_1 = 3$, így $d = 3$. **Ellenőrzés:** $a_1 = 3$, $a_3 = 9$, $a_9 = 27$ (mértani, $q = 3$), és $S_5 = 3 + 6 + 9 + 12 + 15 = 45$ ✓.` },
    ],
    answer: `$a_1 = 3$ és $d = 3$.`,
  },
  {
    type: 'example',
    title: 'Paraméteres vegyes sorozat Viète-formulákkal',
    difficulty: 3,
    basedOn: 'Többfeltételes és paraméteres vegyes rendszerek',
    levels: EMELT,
    problem: `Az $x^2 - 10x + c = 0$ másodfokú egyenletnek két különböző valós gyöke van, $x_1 < x_2$. Tudjuk, hogy $x_1$, $x_2$ és $32$ ebben a sorrendben mértani sorozatot alkot.
a) Határozd meg a $c$ paraméter értékét!
b) Melyik $k$ szám esetén alkot $x_1$, $x_2$ és $k$ ebben a sorrendben számtani sorozatot?`,
    steps: [
      { text: `**a)** A Viète-formulák szerint $x_1 + x_2 = 10$ és $x_1 x_2 = c$. A mértani sorozat feltétele: $x_2^2 = 32 x_1$ (és $x_1, x_2 \\ne 0$).` },
      {
        text: `Az $x_1 = 10 - x_2$ kifejezést behelyettesítve:
$$
x_2^2 = 32(10 - x_2) \\;\\Rightarrow\\; x_2^2 + 32x_2 - 320 = 0 \\;\\Rightarrow\\; (x_2 - 8)(x_2 + 40) = 0.
$$
A gyökök: $x_2 = 8$ vagy $x_2 = -40$.`,
      },
      { text: `Ellenőrizzük az $x_1 < x_2$ feltételt:
- $x_2 = -40 \\Rightarrow x_1 = 50 > x_2$: **nem felel meg**, elvetjük.
- $x_2 = 8 \\Rightarrow x_1 = 2 < x_2$ ✓. Ekkor $c = x_1 x_2 = 16$ (a diszkrimináns $100 - 64 = 36 > 0$, valóban két valós gyök; $2, 8, 32$ mértani, $q = 4$ ✓).` },
      { text: `**b)** A $2, 8, k$ számtani sorozat feltétele: $2 \\cdot 8 = 2 + k \\Rightarrow k = 14$ ($d = 6$).` },
    ],
    answer: `a) $c = 16$ (a gyökök $2$ és $8$); b) $k = 14$.`,
  },
  {
    type: 'example',
    title: 'Logaritmusos vegyes sorozatfeladat',
    difficulty: 2,
    basedOn: 'Logaritmus híd: mértani és számtani kapcsolat',
    levels: EMELT,
    problem: `Egy pozitív tagú $(a_n)$ mértani sorozatban $\\log_2 a_1 + \\log_2 a_2 + \\dots + \\log_2 a_7 = 21$ és $a_6 = 32 a_1$. Határozd meg a sorozat első tagját és hányadosát!`,
    steps: [
      {
        text: `Mivel $a_n > 0$, a $b_n = \\log_2 a_n$ sorozat **számtani sorozat**. Páratlan sok (7) tag összege a középső tag hétszerese:
$$
7 b_4 = 21 \\;\\Rightarrow\\; b_4 = 3 \\;\\Rightarrow\\; \\log_2 a_4 = 3 \\;\\Rightarrow\\; a_4 = 2^3 = 8.
$$`,
        figure: <LogBridgeDiagram />,
      },
      { text: `A második feltételből: $a_6 = a_1 q^5 = 32 a_1$. Mivel $a_1 > 0$, oszthatunk $a_1$-gyel: $q^5 = 32 \\Rightarrow q = 2$.` },
      { text: `Innen $a_1 = \\frac{a_4}{q^3} = \\frac{8}{2^3} = 1$. **Ellenőrzés:** a sorozat $1, 2, 4, 8, 16, 32, 64$; a kettes alapú logaritmusok $0 + 1 + 2 + 3 + 4 + 5 + 6 = 21$, és $a_6 = 32 = 32 \\cdot 1$ ✓.` },
    ],
    answer: `$a_1 = 1$ és $q = 2$.`,
  },
  {
    type: 'example',
    title: 'Összegfeltétel számtani és mértani sorozatra együtt',
    difficulty: 3,
    basedOn: 'Összegfeltételek és összetett érettségi stratégiák',
    levels: EMELT,
    problem: `Egy számtani $(a_n)$ és egy mértani $(b_n)$ sorozat első két tagja megegyezik: $a_1 = b_1 = 2$ és $a_2 = b_2$. Tudjuk továbbá, hogy a mértani sorozat első három tagjának összege $2$-vel nagyobb, mint a számtani sorozat első három tagjának összege. Határozd meg a két sorozatot!`,
    steps: [
      { text: `Fejezzük ki $d$-t a $q$ hányadossal ($q \\ne 0$): $a_2 = b_2 \\Rightarrow 2 + d = 2q \\Rightarrow d = 2q - 2$.` },
      {
        text: `Írjuk fel mindkét sorozat első három tagjának összegét:
$$
S_3^{(a)} = 2 + (2 + d) + (2 + 2d) = 6 + 3d = 6 + 3(2q - 2) = 6q,
$$
$$
S_3^{(b)} = 2 + 2q + 2q^2.
$$`,
      },
      {
        text: `A feltétel $S_3^{(b)} = S_3^{(a)} + 2$:
$$
2 + 2q + 2q^2 = 6q + 2 \\;\\Rightarrow\\; 2q^2 - 4q = 0 \\;\\Rightarrow\\; 2q(q - 2) = 0.
$$
Mivel mértani sorozatban $q \\ne 0$, az egyetlen megoldás $q = 2$, és ebből $d = 2 \\cdot 2 - 2 = 2$.`,
      },
      { text: `**Ellenőrzés:** számtani sorozat $2, 4, 6$ ($S_3^{(a)} = 12$); mértani sorozat $2, 4, 8$ ($S_3^{(b)} = 14 = 12 + 2$) ✓.` },
    ],
    answer: `Számtani sorozat: $a_1 = 2$, $d = 2$; mértani sorozat: $b_1 = 2$, $q = 2$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Az állandó sorozat (d = 0, q = 1) elfelejtése vagy bent hagyása',
    wrong: `„Három különböző szám számtani sorozat, és $a_1, a_2, a_5$ mértani: $d(d - 8) = 0$, tehát $d = 0$ és $d = 8$ is megoldás.”`,
    why: `Két irányban szokás elrontani: ha a feladat **nem** tiltja az egyenlő tagokat, sokan elfelejtik a $d = 0$ ($q = 1$) megoldást; ha viszont „**különböző** számokat” vagy „**nem állandó** sorozatot” kér, akkor a $d = 0$-t **ki kell zárni**, különben pontot veszítünk.`,
    right: `Mindig oldd meg az egyenletet $d = 0$-ra is, majd nézd meg a feladat szövegét: ha engedi az egyenlő számokat, hagyd meg megoldásnak; ha nem, indoklással vesd el!`,
  },
  {
    type: 'mistake',
    title: 'Osztás d-vel vagy a₁-gyel gyökvesztéssel',
    wrong: `„$(4 + d)^2 = 4(4 + 4d) \\Rightarrow d^2 = 8d$, osztok $d$-vel: $d = 8$.”`,
    why: `Ismeretlennel való osztáskor **eltűnik az a gyök**, ahol az osztó $0$ (itt $d = 0$). Ha a $d = 0$ is érvényes megoldás volt, elvesztetted a feladat felét; ha nem volt az, akkor is pont jár az indokolt kizárásért.`,
    right: `Rendezd nullára és emelj ki: $d(d - 8) = 0 \\Rightarrow d = 0$ vagy $d = 8$, majd vizsgáld meg mindkettőt.`,
  },
  {
    type: 'mistake',
    title: 'Negatív hányados indokolatlan eldobása',
    wrong: `„A mértani sorozat hányadosára $q^2 = 4$ jött ki, tehát $q = 2$ (a negatív nem jó).”`,
    why: `A mértani sorozat hányadosa **lehet negatív**! Csak akkor dobhatod el a $q = -2$-t, ha a feladat szövege előírja a pozitív tagokat (pl. oldalhosszak, pozitív számok, növő sorozat).`,
    right: `Ellenőrizd a feladat feltételeit: ha a tagok lehetnek negatívak is, a $q = -2$ ágat is számold végig!`,
  },
  {
    type: 'mistake',
    title: 'A módosított tagok sorrendjének felcserélése',
    wrong: `„A $5 - d$, $5$, $5 + d$ számtani sorozat első tagjából $1$-et kivonva mértanit kapunk, tehát $(4 - d)^2 = 5(5 + d)$.”`,
    why: `A $b^2 = ac$ képletben **mindig a középső tag** kerül a négyzetre! Ha az első tagot módosítjuk, a középső továbbra is $5$ marad, nem az első tag lett a középső.`,
    right: `Írd le egymás mellé a három módosított számot: $4 - d$, $5$, $5 + d$, és a középsőt emeld négyzetre: $5^2 = (4 - d)(5 + d)$.`,
  },
  {
    type: 'mistake',
    title: 'A gyökök utólagos ellenőrzésének elhagyása',
    wrong: `„A $(x + 1)^2 = (x - 3)(3x + 3)$ egyenletből $x = -1$ és $x = 5$, tehát mindkettő jó.”`,
    why: `A $b^2 = ac$ egyenletet a $0$-t tartalmazó számhármasok is kielégítik ($x = -1$ esetén $-4, 0, 0$), pedig mértani sorozatban **egyetlen tag sem lehet $0$**!`,
    right: `Minden kapott gyököt helyettesíts vissza az eredeti és a módosított számokba is, és ellenőrizd a $0$-tól való különbözést és a feladat minden kikötését.`,
  },

  // ── Érettségi feladatok OH-pontozással ─────────────────────
  { type: 'section', title: 'Érettségi feladatok (OH-pontozással)' },
  {
    type: 'exam-task',
    title: 'Három szám módosítása és mértani összeg',
    points: 12,
    levels: KOZEP,
    problem: `Három szám ebben a sorrendben számtani sorozatot alkot, összegük $15$. Ha a harmadik számhoz $16$-ot hozzáadunk, az így kapott három szám ebben a sorrendben mértani sorozatot alkot.
a) Mennyi az eredeti három szám közül a középső? (2 pont)
b) Határozd meg az eredeti három számot! (Minden megoldást adj meg!) (6 pont)
c) Tekintsük azt a növekvő mértani sorozatot, amelynek első három tagja a b) részben kapott pozitív tagú módosított hármas. Mennyi ennek a mértani sorozatnak az első $6$ tagjának összege? (4 pont)`,
    steps: [
      { text: `**a)** Az $a - d$, $a$, $a + d$ jelöléssel az összeg $3a = 15$, tehát a középső szám $a = 5$.` },
      {
        text: `**b)** A módosított számok: $5 - d$, $5$, $21 + d$. A mértani sorozat feltétele:
$$
5^2 = (5 - d)(21 + d) \\;\\Rightarrow\\; 25 = 105 - 16d - d^2 \\;\\Rightarrow\\; d^2 + 16d - 80 = 0.
$$
Megoldóképlettel vagy szorzattá alakítással $(d + 20)(d - 4) = 0$, így $d_1 = 4$ és $d_2 = -20$.
- $d = 4$: eredeti $1, 5, 9$ (módosított $1, 5, 25$, $q = 5$) ✓.
- $d = -20$: eredeti $25, 5, -15$ (módosított $25, 5, 1$, $q = \\frac{1}{5}$) ✓.`,
      },
      {
        text: `**c)** A növekvő mértani sorozat: $b_1 = 1$, $q = 5$. Az első $6$ tag összege:
$$
S_6 = 1 \\cdot \\frac{5^6 - 1}{5 - 1} = \\frac{15\\,625 - 1}{4} = \\frac{15\\,624}{4} = 3906.
$$`,
      },
    ],
    answer: `a) $5$; b) $1, 5, 9$ vagy $25, 5, -15$; c) $S_6 = 3906$.`,
    scoring: [
      `a) 2 pont: 1 pont a számtani sorozat szimmetrikus felírásáért vagy $3a = 15$-ért; 1 pont az $a = 5$ eredményért.`,
      `b) 6 pont: 1 pont a módosított számok ($5 - d, 5, 21 + d$) felírásáért; 1 pont a $25 = (5 - d)(21 + d)$ egyenletért; 1 pont a $d^2 + 16d - 80 = 0$ rendezett alakért; 1 pont a két gyökért ($d = 4$ és $d = -20$); 1 pont mindkét számhármas megadásáért; 1 pont az ellenőrzésért. *Ha csak az egyik megoldást adja meg, legfeljebb 4 pont jár.*`,
      `c) 4 pont: 1 pont a $b_1 = 1$, $q = 5$ azonosításáért; 2 pont az összegképlet helyes alkalmazásáért; 1 pont az $S_6 = 3906$ végeredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Négy szám: mértani és számtani lánc',
    points: 12,
    levels: KOZEP,
    problem: `Négy szám közül az első három ebben a sorrendben mértani, az utolsó három ebben a sorrendben számtani sorozatot alkot. A két szélső szám összege $21$, a két középső szám összege $18$. Határozd meg a négy számot! (Minden megoldást adj meg!)`,
    steps: [
      {
        text: `Jelöljük az első három (mértani) tagot $\\frac{b}{q}$, $b$, $bq$-val ($b \\ne 0$, $q \\ne 0$). Mivel az utolsó három ($b, bq, x_4$) számtani sorozat, a különbség $d = bq - b$, tehát a negyedik tag $x_4 = bq + (bq - b) = b(2q - 1)$.`,
      },
      {
        text: `A két összegfeltétel:
$$
b(1 + q) = 18, \\qquad b\\left(\\frac{1}{q} + 2q - 1\\right) = 21.
$$
Mivel $b(1 + q) = 18 \\ne 0$, osszuk el a második egyenletet az elsővel:
$$
\\frac{2q^2 - q + 1}{q(1 + q)} = \\frac{21}{18} = \\frac{7}{6} \\;\\Rightarrow\\; 12q^2 - 6q + 6 = 7q + 7q^2 \\;\\Rightarrow\\; 5q^2 - 13q + 6 = 0.
$$`,
      },
      {
        text: `A másodfokú egyenlet gyökei: $q = \\frac{13 \\pm \\sqrt{169 - 120}}{10} = \\frac{13 \\pm 7}{10}$, azaz $q_1 = 2$ és $q_2 = \\frac{3}{5}$.
- $q = 2$: $3b = 18 \\Rightarrow b = 6$. A négy szám: $3, 6, 12, 18$.
- $q = \\frac{3}{5}$: $b \\cdot \\frac{8}{5} = 18 \\Rightarrow b = 11{,}25$. A négy szám: $18{,}75;\\ 11{,}25;\\ 6{,}75;\\ 2{,}25$.`,
      },
      {
        text: `**Ellenőrzés:**
- $3, 6, 12, 18$: első három mértani ($q = 2$), utolsó három számtani ($d = 6$); $3 + 18 = 21$, $6 + 12 = 18$ ✓.
- $18{,}75;\\ 11{,}25;\\ 6{,}75;\\ 2{,}25$: első három mértani ($q = \\frac{3}{5}$), utolsó három számtani ($d = -4{,}5$); $18{,}75 + 2{,}25 = 21$, $11{,}25 + 6{,}75 = 18$ ✓.`,
      },
    ],
    answer: `Két megoldás van: $3, 6, 12, 18$, illetve $18{,}75;\\ 11{,}25;\\ 6{,}75;\\ 2{,}25$.`,
    scoring: [
      `2 pont: a négy szám két ismeretlennel történő helyes felírásáért (pl. $\\frac{b}{q}, b, bq, b(2q-1)$ vagy $a, aq, aq^2, a(2q^2-q)$).`,
      `2 pont: a két összegfeltétel felírásáért.`,
      `3 pont: $b$ kiküszöböléséért és az $5q^2 - 13q + 6 = 0$ másodfokú egyenletért.`,
      `2 pont: mindkét gyök ($q = 2$ és $q = \\frac{3}{5}$) kiszámításáért.`,
      `2 pont: mindkét szám-négyes meghatározásáért ($3, 6, 12, 18$ és $18{,}75;\\ 11{,}25;\\ 6{,}75;\\ 2{,}25$).`,
      `1 pont: mindkét megoldás ellenőrzéséért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Kiemelt tagok, összeg és exponenciális összehasonlítás',
    points: 15,
    levels: EMELT,
    problem: `Egy nem állandó $(a_n)$ számtani sorozat 1., 2. és 5. tagja ebben a sorrendben mértani sorozatot alkot, és $a_1 + a_2 + a_5 = 26$.
a) Határozd meg a számtani sorozat első tagját és különbségét! (6 pont)
b) Mennyi a számtani sorozat első $20$ tagjának összege? (3 pont)
c) Legyen $(b_n)$ az a mértani sorozat, amelynek első tagja $b_1 = 2$, hányadosa $q = 3$. Melyik a legkisebb $n$ pozitív egész, amelyre $b_n > S_n^{(a)}$ (ahol $S_n^{(a)}$ az $(a_n)$ első $n$ tagjának összege)? (6 pont)`,
    steps: [
      {
        text: `**a)** Mivel $a_1$, $a_1 + d$, $a_1 + 4d$ mértani sorozat,
$$
(a_1 + d)^2 = a_1(a_1 + 4d) \\;\\Rightarrow\\; d^2 - 2a_1 d = 0 \\;\\Rightarrow\\; d(d - 2a_1) = 0.
$$
Mivel a sorozat nem állandó ($d \\ne 0$), kapjuk: $d = 2a_1$. Ekkor $a_2 = 3a_1$ és $a_5 = 9a_1$. Az összegfeltételből: $a_1 + 3a_1 + 9a_1 = 13a_1 = 26 \\Rightarrow a_1 = 2$, tehát $d = 4$. Ellenőrzés: $2, 6, 18$ ($q = 3$, összeg $26$) ✓.`,
      },
      { text: `**b)** $a_{20} = 2 + 19 \\cdot 4 = 78$, így $S_{20}^{(a)} = \\frac{2 + 78}{2} \\cdot 20 = 800$.` },
      {
        text: `**c)** Általánosan $a_n = 2 + 4(n - 1) = 4n - 2$, így $S_n^{(a)} = \\frac{2 + (4n - 2)}{2} \\cdot n = 2n^2$. A mértani sorozat $n$-edik tagja $b_n = 2 \\cdot 3^{n-1}$. A feltétel:
$$
2 \\cdot 3^{n-1} > 2n^2 \\;\\iff\\; 3^{n-1} > n^2.
$$
Értéktáblázattal az első néhány $n$-re:
- $n = 1$: $1 > 1$ (hamis);
- $n = 2$: $3 > 4$ (hamis);
- $n = 3$: $9 > 9$ (hamis);
- $n = 4$: $27 > 16$ (igaz).

A legkisebb ilyen pozitív egész $n = 4$.`,
      },
    ],
    answer: `a) $a_1 = 2$, $d = 4$; b) $S_{20}^{(a)} = 800$; c) $n = 4$.`,
    scoring: [
      `a) 6 pont: 1 pont a $(a_1 + d)^2 = a_1(a_1 + 4d)$ feltételért; 1 pont a $d(d - 2a_1) = 0$ egyenletért; 1 pont $d = 0$ indokolt kizárásáért és $d = 2a_1$-ért; 1 pont a $13a_1 = 26$ egyenletért; 1 pont $a_1 = 2, d = 4$-ért; 1 pont az ellenőrzésért.`,
      `b) 3 pont: 1 pont $a_{20} = 78$-ért (vagy a közvetlen összegképletért); 2 pont $S_{20}^{(a)} = 800$-ért.`,
      `c) 6 pont: 2 pont $S_n^{(a)} = 2n^2$ felírásáért; 1 pont $b_n = 2 \\cdot 3^{n-1}$-ért; 1 pont a $3^{n-1} > n^2$ egyenlőtlenségért; 1 pont az $n = 1, 2, 3$ esetek kizárásáért; 1 pont az $n = 4$ ellenőrzéséért és a válaszért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Logaritmus híd és mértani szorzat',
    points: 16,
    levels: EMELT,
    problem: `Egy pozitív tagú $(a_n)$ mértani sorozat tagjaiból képezzük a $b_n = \\log_3 a_n$ sorozatot.
a) Bizonyítsd be, hogy $(b_n)$ számtani sorozat, és add meg a különbségét a $(a_n)$ sorozat $q$ hányadosával! (4 pont)
b) Tudjuk, hogy $b_1 + b_2 + \\dots + b_9 = 27$ és $a_3 + a_4 = 12$. Határozd meg $a_1$-et és $q$-t! (7 pont)
c) Add meg az $(a_n)$ sorozat első $9$ tagjának szorzatát ($a_1 \\cdot a_2 \\cdots a_9$) $3$-as alapú hatványként! (5 pont)`,
    steps: [
      {
        text: `**a)** Mivel $(a_n)$ pozitív tagú mértani sorozat, $a_n > 0$ és $q > 0$, továbbá $a_{n+1} = a_n \\cdot q$. Ezért minden $n \\ge 1$ esetén:
$$
b_{n+1} - b_n = \\log_3 a_{n+1} - \\log_3 a_n = \\log_3 \\frac{a_{n+1}}{a_n} = \\log_3 q,
$$
ami $n$-től független állandó. Tehát $(b_n)$ számtani sorozat, különbsége $d = \\log_3 q$. $\\blacksquare$`,
      },
      {
        text: `**b)** A $(b_n)$ számtani sorozat első $9$ tagjának összege a középső tag $9$-szerese:
$$
9 b_5 = 27 \\;\\Rightarrow\\; b_5 = 3 \\;\\Rightarrow\\; \\log_3 a_5 = 3 \\;\\Rightarrow\\; a_5 = 3^3 = 27.
$$
Ebből $a_4 = \\frac{27}{q}$ és $a_3 = \\frac{27}{q^2}$. Beírva az $a_3 + a_4 = 12$ egyenletbe:
$$
\\frac{27}{q^2} + \\frac{27}{q} = 12 \\;\\Rightarrow\\; 4q^2 - 9q - 9 = 0 \\;\\Rightarrow\\; q = \\frac{9 \\pm \\sqrt{81 + 144}}{8} = \\frac{9 \\pm 15}{8}.
$$
A gyökök $q_1 = 3$ és $q_2 = -\\frac{3}{4}$. Mivel $(a_n)$ pozitív tagú, $q > 0$, így $q = -\\frac{3}{4}$ kiesik. Tehát $q = 3$, és $a_1 = \\frac{a_5}{q^4} = \\frac{27}{81} = \\frac{1}{3}$.
Ellenőrzés: $a_3 = 3$, $a_4 = 9$, összegük $12$ ✓.`,
      },
      {
        text: `**c)** A logaritmus szorzat-azonosságával:
$$
\\log_3(a_1 \\cdot a_2 \\cdots a_9) = \\log_3 a_1 + \\log_3 a_2 + \\dots + \\log_3 a_9 = b_1 + b_2 + \\dots + b_9 = 27.
$$
Tehát $a_1 \\cdot a_2 \\cdots a_9 = 3^{27}$. (Ellenőrzés: $a_5^9 = (3^3)^9 = 3^{27}$ ✓.)`,
      },
    ],
    answer: `a) $b_{n+1} - b_n = \\log_3 q$ állandó; b) $a_1 = \\frac{1}{3}$, $q = 3$; c) $3^{27}$.`,
    scoring: [
      `a) 4 pont: 1 pont $a_n > 0, q > 0$ említéséért; 2 pont a $b_{n+1} - b_n = \\log_3 \\frac{a_{n+1}}{a_n} = \\log_3 q$ levezetésért; 1 pont a következtetésért ($n$-től független, tehát számtani, $d = \\log_3 q$).`,
      `b) 7 pont: 2 pont $b_5 = 3 \\Rightarrow a_5 = 27$-ért; 1 pont $a_3 = \\frac{27}{q^2}, a_4 = \\frac{27}{q}$ felírásáért; 1 pont a $4q^2 - 9q - 9 = 0$ egyenletért; 1 pont a két gyökért; 1 pont $q = -\\frac{3}{4}$ indokolt elvetéséért; 1 pont $a_1 = \\frac{1}{3}$-ért és az ellenőrzésért.`,
      `c) 5 pont: 2 pont a logaritmus-összeg és a szorzat kapcsolatának felírásáért (vagy $a_5^9$ felismeréséért); 2 pont a $27$ kitevőért; 1 pont a $3^{27}$ válaszért.`,
    ],
  },
];
