import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BasicAndNonSimpleGraph,
  ComplementGraphFig,
  CompleteGraphsFig,
  ConnectivityFig,
  HandshakeTheoremFig,
  IsomorphicVsNonIsomorphicFig,
  TreeVsCycleFig,
  WalkPathCycleFig,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.4 Gráfok alapjai – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const grafokExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Élszám kiszámítása fokszámokból',
    difficulty: 1,
    basedOn: 'A kézfogás-tétel (fokszámok összege)',
    levels: KOZEP,
    problem: `Egy 6 csúcsú egyszerű gráf csúcsainak fokszámai: $1, 2, 2, 3, 3, 5$. Hány éle van a gráfnak?`,
    steps: [
      {
        text: `Adjuk össze a csúcsok fokszámait:
$$
1 + 2 + 2 + 3 + 3 + 5 = 16.
$$`,
        figure: <HandshakeTheoremFig />,
      },
      {
        text: `A kézfogás-tétel szerint a fokszámok összege az élek számának kétszerese ($2|E| = 16$), ezért:
$$
|E| = \\frac{16}{2} = 8.
$$`,
      },
    ],
    answer: `A gráfnak **8 éle** van.`,
  },
  {
    type: 'example',
    title: 'Körmérkőzéses bajnokság hátralévő meccsei',
    difficulty: 1,
    basedOn: 'Teljes gráf és a teljes gráf élszáma',
    problem: `Egy 9 csapatos körmérkőzéses kézilabdabajnokságban minden csapat mindegyikkel pontosan egyszer játszik. Eddig 21 mérkőzést játszottak le. Hány mérkőzés van még hátra?`,
    steps: [
      {
        text: `A teljes bajnokság egy 9 csúcsú teljes gráffal ($K_9$) modellezhető, amelyben minden él egy mérkőzésnek felel meg.`,
        figure: <CompleteGraphsFig />,
      },
      {
        text: `A $K_9$ élszáma:
$$
|E(K_9)| = \\frac{9 \\cdot 8}{2} = 36.
$$`,
      },
      {
        text: `Mivel 21 meccset már lejátszottak, a hátralévő mérkőzések száma: $36 - 21 = 15$.`,
      },
    ],
    answer: `Még **15 mérkőzés** van hátra.`,
  },
  {
    type: 'example',
    title: 'Útlezárások összefüggő úthálózatban',
    difficulty: 1,
    basedOn: 'Kör és fa',
    problem: `Egy megyében 11 várost 15 közvetlen országút köt össze úgy, hogy bármely városból el lehet jutni bármely másikba. Legfeljebb hány utat lehet felújítás miatt lezárni egyszerre úgy, hogy továbbra is minden város elérhető maradjon minden másikból?`,
    steps: [
      {
        text: `A 11 város összefüggő hálózatának legkevesebb élű változata egy **11 csúcsú fa**, amelynek pontosan $n - 1 = 11 - 1 = 10$ éle van.`,
        figure: <TreeVsCycleFig />,
      },
      {
        text: `Mivel jelenleg 15 út van, és legalább 10-nek meg kell maradnia az összefüggőséghez, legfeljebb
$$
15 - 10 = 5
$$
út zárható le (persze úgy megválasztva őket, hogy köröket bontsunk fel, és a hálózat összefüggő maradjon).`,
      },
    ],
    answer: `Legfeljebb **5 út** zárható le egyszerre.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mindenkinek ugyanannyi ismerőse',
    difficulty: 2,
    basedOn: 'A kézfogás-tétel (fokszámok összege)',
    problem: `a) Lehetséges-e, hogy egy 11 fős társaságban mindenkinek pontosan 5 ismerőse van a társaságon belül?
b) És egy 12 fős társaságban lehetséges-e ugyanez?`,
    steps: [
      {
        text: `**a)** Modellezzük a társaságot 11 csúcsú egyszerű gráffal! Ha minden csúcs fokszáma 5 lenne, a fokszámok összege:
$$
11 \\cdot 5 = 55.
$$
Ez **páratlan** szám, ami ellentmond a kézfogás-tételnek ($\\sum d(v) = 2|E|$ mindig páros). Tehát **nem lehetséges**.`,
      },
      {
        text: `**b)** 12 főnél a fokszámok összege $12 \\cdot 5 = 60$ (páros, 30 él). Mivel igazolni kell a létezést, adjunk meg egy **konkrét** gráfot: osszuk a 12 embert két 6 fős csoportra, és mindkét csoporton belül mindenki ismerjen mindenkit ($K_6 \\cup K_6$)! Ekkor mind a 12 embernek pontosan $6 - 1 = 5$ ismerőse van.`,
      },
    ],
    answer: `a) **Nem** lehetséges (a fokszámösszeg páratlan lenne). b) **Igen**, például két különálló $K_6$ teljes gráffal.`,
  },
  {
    type: 'example',
    title: 'A hetedik ember ismerőseinek száma',
    difficulty: 2,
    basedOn: 'Gráf mint modell: ismeretségek és mérkőzések',
    problem: `Egy 7 fős társaságban megkérdeztek 6 embert, hány embert ismer a társaság többi tagja közül. A válaszaik: $6, 5, 4, 3, 2, 1$.
a) Hány ismerőse van a 7. embernek?
b) Hány ismeretség (él) van összesen a társaságban?`,
    steps: [
      {
        text: `Jelöljük a 6 megkérdezett embert a fokszámával: $A(6), B(5), C(4), D(3), E(2), F(1)$, a 7. embert pedig $G$-vel.
- $A(6)$ a többi 6 ember mindegyikét ismeri, tehát $A$ össze van kötve $B, C, D, E, F, G$-vel.
- $F(1)$-nek összesen 1 ismerőse van, ez már megvan ($A$), így $F$ senki mást nem ismer.`,
      },
      {
        text: `- $B(5)$-nek 5 ismerőse van; mivel $F$-et nem ismerheti, a maradék 5 embert mind ismeri ($A, C, D, E, G$).
- $E(2)$-nek már megvan a 2 ismerőse ($A$ és $B$), így $E$ senki mást nem ismer.`,
      },
      {
        text: `- $C(4)$ nem ismerheti sem $F$-et, sem $E$-t, ezért a maradék 4 embert mind ismeri ($A, B, D, G$).
- $D(3)$-nak már megvan a 3 ismerőse ($A, B, C$), így $D$ nem ismeri $G$-t.
Ezzel minden él eldőlt: $G$ pontosan $A$-t, $B$-t és $C$-t ismeri, tehát $d(G) = 3$.`,
      },
      {
        text: `**b)** A fokszámok összege: $6 + 5 + 4 + 3 + 2 + 1 + 3 = 24$, tehát a kézfogás-tétel alapján $|E| = \\frac{24}{2} = 12$ ismeretség van összesen.`,
      },
    ],
    answer: `a) A 7. embernek **3 ismerőse** van; b) összesen **12 ismeretség** van.`,
  },
  {
    type: 'example',
    title: 'Komponensek és élszám',
    difficulty: 2,
    basedOn: 'Összefüggő gráf és komponensek',
    problem: `Egy 8 csúcsú egyszerű gráfnak pontosan 3 komponense van.
a) Legalább hány éle van a gráfnak?
b) Legfeljebb hány éle lehet a gráfnak?`,
    steps: [
      {
        text: `**a)** Ha a 3 komponens csúcsszámai $n_1, n_2, n_3$ ($n_1 + n_2 + n_3 = 8$), akkor az $i$-edik komponens összefüggő, tehát legalább $n_i - 1$ éle van. Összeadva:
$$
|E| \\ge (n_1 - 1) + (n_2 - 1) + (n_3 - 1) = (n_1 + n_2 + n_3) - 3 = 8 - 3 = 5.
$$
Pontosan 5 él akkor van, ha mindhárom komponens fa (erdő).`,
        figure: <ConnectivityFig />,
      },
      {
        text: `**b)** A legtöbb él akkor van, ha minden komponens teljes gráf, és a csúcsokat a lehető **legegyenlőtlenebbül** osztjuk szét: két izolált csúcs ($K_1, K_1$) és egy 6 csúcsú teljes gráf ($K_6$). Ekkor:
$$
|E| = \\binom{6}{2} + 0 + 0 = \\frac{6 \\cdot 5}{2} = 15.
$$
(Ellenőrzés más felosztásokra: $5+2+1 \\to 10+1=11$; $4+3+1 \\to 6+3=9$; $3+3+2 \\to 3+3+1=7$, mind kisebb 15-nél.)`,
      },
    ],
    answer: `a) Legalább **5 él**; b) legfeljebb **15 él**.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Levelek száma egy speciális fában',
    difficulty: 3,
    basedOn: 'Kör és fa',
    problem: `Egy 11 csúcsú fában minden csúcs fokszáma vagy $1$, vagy $4$. Hány 1 fokú (levél) és hány 4 fokú csúcsa van a fának?`,
    steps: [
      {
        text: `Jelölje $x$ az 1 fokú csúcsok (levelek), $y$ pedig a 4 fokú csúcsok számát! A csúcsok száma összesen 11:
$$
x + y = 11.
$$`,
      },
      {
        text: `Egy 11 csúcsú fának $11 - 1 = 10$ éle van, ezért a kézfogás-tétel szerint a fokszámok összege $2 \\cdot 10 = 20$:
$$
1 \\cdot x + 4 \\cdot y = 20.
$$`,
      },
      {
        text: `Vonjuk ki az első egyenletet a másodikból:
$$
3y = 9 \\implies y = 3, \\qquad x = 11 - 3 = 8.
$$
(Létezik is ilyen fa: kössünk össze láncba 3 csúcsot, majd a két végéhez 3-3, a középsőhöz 2 levelet csatoljunk.)`,
      },
    ],
    answer: `A fának **8 levele** (1 fokú csúcsa) és **3 darab 4 fokú** csúcsa van.`,
  },
  {
    type: 'example',
    title: 'Lejátszott és hátralévő mérkőzések konstruálása',
    difficulty: 3,
    basedOn: 'Gráf mint modell: ismeretségek és mérkőzések',
    problem: `Egy 6 csapatos tornán ($A, B, C, D, E, F$) eddig a csapatok rendre $4, 4, 3, 3, 2, 2$ mérkőzést játszottak (minden pár legfeljebb egyszer játszhat).
a) Hány meccset játszottak le eddig, és hány van még hátra?
b) Sorold fel egy lehetséges módon a még hátralévő mérkőzéseket!`,
    steps: [
      {
        text: `**a)** A lejátszott meccsek gráfjában a fokszámok összege $4 + 4 + 3 + 3 + 2 + 2 = 18$, így eddig $\\frac{18}{2} = 9$ meccset játszottak le. Összesen $\\frac{6 \\cdot 5}{2} = 15$ meccs lenne, tehát $15 - 9 = 6$ meccs van hátra.`,
      },
      {
        text: `**b)** Minden csapat összesen 5 meccset játszik, így a még hátralévő meccsek száma csapatonként ($5 - d_i$):
- $A$: $5 - 4 = 1$, $B$: $5 - 4 = 1$,
- $C$: $5 - 3 = 2$, $D$: $5 - 3 = 2$,
- $E$: $5 - 2 = 3$, $F$: $5 - 2 = 3$.`,
      },
      {
        text: `Keressünk 6 olyan élt, amellyel $E$ és $F$ fokszáma 3, $C$ és $D$ fokszáma 2, $A$ és $B$ fokszáma 1:
- $E-F$, $E-C$, $E-A$ (ekkor $d(E) = 3$, $d(A) = 1$),
- $F-D$, $F-B$ (ekkor $d(F) = 3$, $d(B) = 1$),
- $C-D$ (ekkor $d(C) = 2$, $d(D) = 2$).
Ellenőrzés: 6 különböző él, minden fokszám pontosan stimmel.`,
      },
    ],
    answer: `a) **9** lejátszott és **6** hátralévő meccs; b) egy lehetséges hátralévő lista: **$E–F, E–C, E–A, F–D, F–B, C–D$**.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Séta, út, körséta, kör felismerése',
    difficulty: 2,
    basedOn: 'Séta, út, körséta és kör',
    levels: EMELT,
    problem: `Tekintsük az ábra 5 csúcsú gráfját (élei: $AB, BC, AD, BD, BE, CE, DE$). Sorold be az alábbi csúcssorozatokat (séta, út, körséta, kör – mindig a **legszűkebb** kategóriát add meg!):
a) $A - D - B - E - C$
b) $A - B - E - B - C$
c) $B - C - E - D - B$
d) $A - B - D - A - B - E - D - A$`,
    figure: <WalkPathCycleFig />,
    steps: [
      {
        text: `**a) $A - D - B - E - C$:** Minden szomszédos pár között van él, $A \\ne C$ (nyílt), és minden csúcs különböző → **út** (természetesen egyben séta is, de az út a szűkebb kategória).`,
      },
      {
        text: `**b) $A - B - E - B - C$:** Nyílt ($A \\ne C$), és $B$ kétszer szerepel (sőt a $BE$ él is kétszer) → **séta** (nem út és nem vonal).`,
      },
      {
        text: `**c) $B - C - E - D - B$:** Zárt ($B = B$), legalább 3 élből áll (4 él), és a kezdő=végponttól eltekintve minden csúcs és él különböző → **kör**.`,
      },
      {
        text: `**d) $A - B - D - A - B - E - D - A$:** Zárt ($A = A$), de $A, B, D$ is többször szerepel → **körséta** (nem kör).`,
      },
    ],
    answer: `a) **út**; b) **séta**; c) **kör**; d) **körséta**.`,
  },
  {
    type: 'example',
    title: 'Komplementer gráf adatai és fa-tulajdonság',
    difficulty: 3,
    basedOn: 'Komplementer gráf',
    levels: EMELT,
    problem: `Egy 8 csúcsú egyszerű $G$ gráf fokszámsorozata: $6, 5, 5, 4, 4, 3, 3, 2$.
a) Hány éle van $G$-nek és hány éle van $\\overline{G}$-nek?
b) Add meg $\\overline{G}$ fokszámsorozatát!
c) Lehet-e $\\overline{G}$ fa? Indokold!`,
    figure: <ComplementGraphFig />,
    steps: [
      {
        text: `**a)** A fokszámok összege $G$-ben: $6 + 5 + 5 + 4 + 4 + 3 + 3 + 2 = 32$, tehát $|E(G)| = \\frac{32}{2} = 16$.
A 8 csúcsú teljes gráf élszáma $|E(K_8)| = \\frac{8 \\cdot 7}{2} = 28$, ezért:
$$
|E(\\overline{G})| = 28 - 16 = 12.
$$`,
      },
      {
        text: `**b)** Mivel $n - 1 = 7$, minden csúcs komplementerbeli fokszáma $7 - d_G(v)$:
$7-6=1$, $7-5=2$, $7-5=2$, $7-4=3$, $7-4=3$, $7-3=4$, $7-3=4$, $7-2=5$.
Nemnövekvő sorrendben: **$5, 4, 4, 3, 3, 2, 2, 1$**. (Ellenőrzés: az összeg $24 = 2 \\cdot 12$.)`,
      },
      {
        text: `**c)** Egy 8 csúcsú fának pontosan $8 - 1 = 7$ éle van, míg $\\overline{G}$-nek 12 éle van, ezért $\\overline{G}$ **nem lehet fa** (több kört is tartalmaz). Ráadásul egy legalább 2 csúcsú fának legalább két 1 fokú csúcsa van, itt pedig csak egyetlen 1 fokú csúcs van.`,
      },
    ],
    answer: `a) $|E(G)| = 16$, $|E(\\overline{G})| = 12$; b) $(5, 4, 4, 3, 3, 2, 2, 1)$; c) **Nem** lehet fa.`,
  },
  {
    type: 'example',
    title: 'Fokszámsorozatok realizálhatósága',
    difficulty: 3,
    basedOn: 'Fokszámsorozatok vizsgálata és realizálhatóság',
    levels: EMELT,
    problem: `Döntsd el, hogy létezik-e 6 csúcsú egyszerű gráf az alábbi fokszámsorozatokkal!
a) $(5, 4, 4, 3, 2, 2)$
b) $(5, 4, 4, 4, 2, 1)$`,
    steps: [
      {
        text: `**a) $(5, 4, 4, 3, 2, 2)$:** Az összeg $20$ (páros), minden fokszám $\\le 5$. Alkalmazzuk a szisztematikus redukciót (a legnagyobb fokú csúcsot összekötjük a következő legnagyobbakkal):
- Töröljük az $5$-öst, a maradék 5 számból vonjunk ki 1-et: $(3, 3, 2, 1, 1)$.
- Töröljük az első $3$-ast, a következő 3 számból vonjunk ki 1-et: $(2, 1, 0, 1) \\to$ rendezve $(2, 1, 1, 0)$.
- Töröljük a $2$-est, a következő 2 számból vonjunk ki 1-et: $(0, 0, 0)$.
Mivel csupa nullát kaptunk, **létezik** ilyen egyszerű gráf!`,
      },
      {
        text: `**b) $(5, 4, 4, 4, 2, 1)$:** Az összeg szintén $20$ (páros), minden fokszám $\\le 5$, mégsem biztos, hogy létezik! Nézzük közvetlen érveléssel (és redukcióval):
- Az $5$ fokú csúcs ($A$) mind az 5 másik csúccsal össze van kötve.
- Az $1$ fokú csúcs ($F$) tehát **csak $A$-val** van összekötve, senki mással nem.
- A három $4$ fokú csúcs ($B, C, D$) egyike sem lehet összekötve $F$-fel, tehát mindhárman össze vannak kötve a maradék 4 csúccsal, köztük a $2$ fokúnak szánt $E$-vel is!
- Így $E$ össze van kötve $A$-val, $B$-vel, $C$-vel és $D$-vel is, tehát $d(E) \\ge 4$, ami ellentmond annak, hogy $d(E) = 2$.
(Redukcióval ugyanez: $(5,4,4,4,2,1) \\to (3,3,3,1,0) \\to (2,2,0,0) \\to (1,-1,0)$, negatív szám!)`,
      },
    ],
    answer: `a) **Igen**, létezik; b) **Nem** létezik.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A 2-es osztó elfelejtése a kézfogás-tételnél',
    wrong: 'Egy gráf fokszámai $2, 2, 3, 3, 4$, tehát az élek száma $2 + 2 + 3 + 3 + 4 = 14$.',
    why: 'A fokszámok összege **minden élt kétszer** számol (mindkét végpontjánál egyszer).',
    right: 'A kézfogás-tétel szerint $2|E| = 14$, így az élek száma $|E| = \\frac{14}{2} = 7$.',
  },
  {
    type: 'mistake',
    title: 'Kereszteződő élek metszéspontját csúcsnak nézni',
    wrong: 'A $K_4$ átlói középen metszik egymást, ezért a gráfnak 5 csúcsa és 8 éle van.',
    why: 'Egy síkbeli rajzon két él metszéspontja **csak rajzolási baleset**, nem csúcs (hacsak nincs ott külön megjelölt csúcspont).',
    right: 'A $K_4$ gráfnak 4 csúcsa és 6 éle van; a középső kereszteződés nem csúcs (sőt az egyik átlót kívül is el lehetne vezetni kereszteződés nélkül).',
  },
  {
    type: 'mistake',
    title: 'Egyszerű gráfban n fokú csúcsot vagy 0 és n − 1 együttest megengedni',
    wrong: 'Egy 5 csúcsú egyszerű gráf fokszámai lehetnek $5, 3, 2, 1, 1$ (vagy $4, 3, 2, 1, 0$), mert az összeg páros.',
    why: 'Egyszerű gráfban nincs hurokél és többszörös él, ezért minden fokszám legfeljebb $n - 1 = 4$. Továbbá ha van $n - 1 = 4$ fokú csúcs, az mindenkivel össze van kötve, tehát $0$ fokú csúcs nem lehet.',
    right: 'Mindig ellenőrizd a három alapszűrőt: páros összeg, $0 \\le d_i \\le n - 1$, és $0$ meg $n - 1$ nem szerepelhet együtt.',
  },
  {
    type: 'mistake',
    title: 'Azonos fokszámsorozat ⇒ izomorf gráfok tévhit',
    levels: EMELT,
    wrong: 'Mindkét 6 csúcsú gráfnak $(2, 2, 2, 2, 2, 2)$ a fokszámsorozata, ezért a két gráf izomorf.',
    why: 'Az azonos fokszámsorozat csak **szükséges**, de nem elégséges feltétele az izomorfiának. A két gráf szerkezete (pl. komponensek száma, körök hossza) eltérhet.',
    right: 'Ellenőrizd az összefüggőséget, a körök hosszát és a szomszédsági szerkezetet is: $C_6$ összefüggő, míg $K_3 \\cup K_3$ két komponensből áll, tehát **nem izomorfak**.',
  },
  {
    type: 'mistake',
    title: 'A séta és az út összekeverése',
    levels: EMELT,
    wrong: 'Az $A - B - C - B - D$ éllánc egy 4 hosszúságú út $A$-tól $D$-ig.',
    why: 'Az **útban** minden csúcsnak különbözőnek kell lennie, itt viszont $B$ kétszer is szerepel.',
    right: '$A - B - C - B - D$ egy 4 hosszúságú **séta** (mivel csúcs és él is ismétlődik). Ha $B$-ből rögtön $D$-be megyünk, az $A - B - D$ már valóban **út**.',
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Fokszámsorozat és gráfrajzolás (Középszint I. rész)',
    levels: KOZEP,
    points: 4,
    problem: `Egy 7 csúcsú egyszerű gráf hat csúcsának fokszáma: $1, 2, 2, 3, 3, 4$, a hetedik csúcs fokszáma $x$.
a) Mennyi $x$ értéke, ha a gráfnak pontosan 10 éle van?
b) Adj meg egy ilyen fokszámsorozatú 7 csúcsú egyszerű gráfot az élek felsorolásával (a csúcsok legyenek $A, B, C, D, E, F, G$)!`,
    figure: <BasicAndNonSimpleGraph />,
    steps: [
      {
        text: `**a)** A kézfogás-tétel alapján a fokszámok összege $2 \\cdot 10 = 20$:
$$
1 + 2 + 2 + 3 + 3 + 4 + x = 20 \\implies 15 + x = 20 \\implies x = 5.
$$`,
      },
      {
        text: `**b)** Legyenek a kívánt fokszámok: $d(A)=5, d(B)=4, d(C)=3, d(D)=3, d(E)=2, d(F)=2, d(G)=1$.
Közzük össze az éleket szisztematikusan:
- $A$ (5 él): $AB, AC, AD, AE, AF$;
- $B$ (még 3 él kell): $BC, BD, BG$ (ekkor $G$ kész, $d(G)=1$);
- $C$ (még 1 él kell) és $E$ (még 1 él kell): $CE$;
- $D$ (még 1 él kell) és $F$ (még 1 él kell): $DF$.
Ellenőrzés: 10 különböző él, nincs hurok- és többszörös él, a fokszámok rendre $5, 4, 3, 3, 2, 2, 1$.`,
      },
    ],
    answer: `a) $x = 5$; b) például az $AB, AC, AD, AE, AF, BC, BD, BG, CE, DF$ élekkel adott gráf.`,
    scoring: [
      'A kézfogás-tétel felírása ($15 + x = 2 \\cdot 10$): 1 pont.',
      '$x = 5$ kiszámítása: 1 pont.',
      'Helyes, egyszerű 7 csúcsú gráf megadása a megfelelő fokszámokkal: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Iskolai röplabdabajnokság (Középszint II. rész)',
    levels: KOZEP,
    points: 12,
    problem: `Egy iskolai röplabdabajnokságon 8 csapat indul, és körmérkőzést játszanak (minden csapat mindegyikkel pontosan egyszer játszik).
a) Hány mérkőzésből áll a teljes bajnokság?
b) Egy adott napon a 8 csapat eddig lejátszott mérkőzéseinek száma: $6, 5, 5, 4, 4, 3, 3, 2$. Hány mérkőzést játszottak le eddig, és hány mérkőzés van még hátra?
c) A bajnokságban nincs döntetlen: minden mérkőzés győztese 2 pontot, a vesztese 0 pontot kap. Mennyi a 8 csapat pontszámának összege a bajnokság végén?
d) Lehetséges-e, hogy a bajnokság egy korábbi időpontjában pontosan 5 olyan csapat volt, amelyik páratlan számú mérkőzést játszott? Indokold válaszodat!`,
    steps: [
      {
        text: `**a)** A 8 csapat közötti összes mérkőzés a $K_8$ teljes gráf élszáma:
$$
\\frac{8 \\cdot 7}{2} = 28 \\text{ mérkőzés.}
$$`,
      },
      {
        text: `**b)** A lejátszott meccsek gráfjában a fokszámok összege:
$$
6 + 5 + 5 + 4 + 4 + 3 + 3 + 2 = 32.
$$
A kézfogás-tétel szerint eddig $\\frac{32}{2} = 16$ mérkőzést játszottak le, így még $28 - 16 = 12$ mérkőzés van hátra.`,
      },
      {
        text: `**c)** Minden egyes mérkőzésen pontosan $2 + 0 = 2$ pontot osztanak ki. Mivel összesen 28 mérkőzés van, a csapatok pontszámának összege a végén $28 \\cdot 2 = 56$ pont.`,
      },
      {
        text: `**d)** **Nem lehetséges.** Minden mérkőzés két csapat meccsszámát növeli 1-gyel, tehát a lejátszott meccsek gráfjában a fokszámok összege mindig páros ($2|E|$). Emiatt a páratlan fokú csúcsok száma csak **páros** lehet, 5 viszont páratlan.`,
      },
    ],
    answer: `a) **28** mérkőzés; b) **16** lejátszott és **12** hátralévő; c) **56** pont; d) **Nem** lehetséges.`,
    scoring: [
      'a) A $\\frac{8 \\cdot 7}{2} = 28$ mérkőzés kiszámítása: 2 pont.',
      'b) Fokszámok összege ($32$): 1 pont; osztás 2-vel ($16$ lejátszott): 2 pont; hátralévő meccsek ($28 - 16 = 12$): 1 pont.',
      'c) Összpontszám ($28 \\cdot 2 = 56$): 2 pont.',
      'd) A válasz („nem”) megadása: 1 pont; helyes indoklás a fokszámösszeg paritásával / kézfogás-tétellel: 3 pont.',
    ],
  },
  {
    type: 'exam-task',
    title: '3-reguláris 6 csúcsú gráfok és komplementerük (Emelt szint)',
    levels: EMELT,
    points: 14,
    problem: `Egy 6 csúcsú egyszerű $G$ gráf minden csúcsának fokszáma $3$.
a) Határozd meg $G$ és a komplementer $\\overline{G}$ éleinek számát, valamint $\\overline{G}$ fokszámsorozatát!
b) Hány különböző (páronként nem izomorf) ilyen $\\overline{G}$ gráf létezik? Írd le mindegyiket, és indokold, hogy több nincs!
c) Következik-e a fentiekből, hogy $G$ mindenképpen összefüggő? Indokold válaszodat!`,
    figure: <IsomorphicVsNonIsomorphicFig />,
    steps: [
      {
        text: `**a)** $G$-ben a fokszámok összege $6 \\cdot 3 = 18$, tehát $|E(G)| = \\frac{18}{2} = 9$.
A $K_6$ élszáma $\\frac{6 \\cdot 5}{2} = 15$, így $|E(\\overline{G})| = 15 - 9 = 6$.
Mivel $n - 1 = 5$, $\\overline{G}$-ben minden csúcs fokszáma $5 - 3 = 2$, tehát $\\overline{G}$ fokszámsorozata $(2, 2, 2, 2, 2, 2)$.`,
      },
      {
        text: `**b)** Egy egyszerű gráfban, ahol minden csúcs fokszáma $2$, minden összefüggőségi komponens egy **kör** (mert nincs 1 fokú csúcs, minden csúcsból pontosan 2 él indul, így egy csúcsból elindulva visszajutunk a kiindulópontba, és nem ágazhat el). Egyszerű gráfban egy kör hossza legalább 3.
A 6 csúcsot legalább 3-as darabokra pontosan kétféleképpen bonthatjuk:
1. **$6$**: egyetlen 6-os kör ($C_6$);
2. **$3 + 3$**: két különálló háromszög ($K_3 \\cup K_3$).
A kettő nyilván nem izomorf ($C_6$ összefüggő, $K_3 \\cup K_3$ 2 komponensű), és más felosztás nincs. Tehát pontosan **2** nem izomorf $\\overline{G}$ létezik.`,
      },
      {
        text: `**c)** **Igen, $G$ mindenképpen összefüggő.**
- Ha $\\overline{G} \\cong K_3 \\cup K_3$ (nem összefüggő), akkor a komplementer-összefüggőségi tétel miatt $G$ biztosan összefüggő (valójában $K_{3,3}$, ahol az egyik háromszög mindhárom csúcsa össze van kötve a másik háromszög mindhárom csúcsával).
- Ha $\\overline{G} \\cong C_6$ (csúcsai körben $1, 2, 3, 4, 5, 6$), akkor $G$-ben minden csúcs össze van kötve a tőle 2 lépésre lévőkkel ($1-3-5-1$ és $2-4-6-2$ háromszögek) és az átellenessel ($1-4, 2-5, 3-6$), ami egy összefüggő háromszög-hasáb gráf.
(Megjegyzés: közvetlenül is belátható, hogy 6 csúcson minden 3-reguláris egyszerű gráf összefüggő, mert ha lenne 2 komponense, a kisebbikben legfeljebb 3 csúcs volna, így ott a fokszám legfeljebb 2 lehetne!)`,
      },
    ],
    answer: `a) $|E(G)| = 9$, $|E(\\overline{G})| = 6$, $\\overline{G}$ fokszámsorozata $(2,2,2,2,2,2)$; b) pontosan **2** nem izomorf gráf ($C_6$ és $K_3 \\cup K_3$); c) **Igen**, $G$ mindig összefüggő.`,
    scoring: [
      'a) $|E(G)| = 9$ (1 pont), $|E(K_6)| = 15$ és $|E(\\overline{G})| = 6$ (2 pont), $\\overline{G}$ fokszámsorozata (1 pont).',
      'b) Annak igazolása, hogy a 2-reguláris egyszerű gráf körök diszjunkt uniója, körhossz $\\ge 3$ (2 pont); a két eset ($C_6$ és $K_3 \\cup K_3$) megadása (2 pont); nem-izomorfiájuk és a teljesség indoklása (2 pont).',
      'c) Helyes válasz („igen”) és teljes körű, hibátlan indoklás (mindkét eset vagy a legfeljebb 3 csúcsú komponens kizárása): 4 pont.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Fokszámsorozat, fa és a komplementer összefüggősége (Emelt szint)',
    levels: EMELT,
    points: 16,
    problem: `Egy 8 csúcsú egyszerű $G$ gráfban négy csúcs fokszáma $3$, négy csúcs fokszáma pedig $2$.
a) Hány éle van $G$-nek, és hány éle van a komplementer $\\overline{G}$ gráfnak?
b) Tegyük fel, hogy $G$ összefüggő. Hány élt kell elhagyni $G$-ből ahhoz, hogy fát kapjunk?
c) Igaz-e, hogy **minden** ilyen fokszámsorozatú egyszerű gráf összefüggő? Ha igaz, bizonyítsd; ha hamis, adj ellenpéldát!
d) Bizonyítsd be általánosan, hogy bármely $n$ csúcsú egyszerű $H$ gráfra $H$ és $\\overline{H}$ közül legalább az egyik összefüggő!`,
    steps: [
      {
        text: `**a)** $G$ fokszámainak összege $4 \\cdot 3 + 4 \\cdot 2 = 20$, így $|E(G)| = \\frac{20}{2} = 10$.
A $K_8$ élszáma $\\frac{8 \\cdot 7}{2} = 28$, ezért $|E(\\overline{G})| = 28 - 10 = 18$.`,
      },
      {
        text: `**b)** Egy 8 csúcsú fának pontosan $8 - 1 = 7$ éle van. Mivel $G$ összefüggő és 10 élű, pontosan $10 - 7 = 3$ élt kell elhagyni (úgy, hogy a gráf összefüggő maradjon).`,
      },
      {
        text: `**c)** **Hamis.** Ellenpélda: vegyünk két különálló komponenst:
- az első 4 csúcson egy $K_4$ teljes gráfot (itt mind a 4 csúcs fokszáma $3$),
- a másik 4 csúcson egy $C_4$ négyest (itt mind a 4 csúcs fokszáma $2$).
Ez egy 8 csúcsú egyszerű gráf, négy 3 fokú és négy 2 fokú csúccsal, de 2 komponense van, tehát **nem összefüggő**.`,
      },
      {
        text: `**d)** Ha $H$ összefüggő, az állítás teljesül. Tegyük fel, hogy $H$ **nem** összefüggő, azaz legalább két komponense van! Megmutatjuk, hogy ekkor $\\overline{H}$ összefüggő, azaz bármely két $u, v$ csúcs között vezet út $\\overline{H}$-ban:
- **1. eset:** $u$ és $v$ a $H$ gráf **különböző** komponenseiben van. Ekkor $H$-ban nincs köztük él, tehát $\\overline{H}$-ban közvetlen $u - v$ él köti össze őket.
- **2. eset:** $u$ és $v$ a $H$ gráf **ugyanabban** a komponensében van. Mivel $H$ nem összefüggő, létezik olyan $w$ csúcs, amely egy **másik** komponensben van. Ekkor $H$-ban sem $u$–$w$, sem $v$–$w$ között nincs él, tehát $\\overline{H}$-ban mindkét él szerepel, és az $u - w - v$ út összeköti $u$-t és $v$-t.
Így $\\overline{H}$ összefüggő, amivel a tételt igazoltuk.`,
      },
    ],
    answer: `a) $|E(G)| = 10$, $|E(\\overline{G})| = 18$; b) **3** élt; c) **Hamis** (ellenpélda: $K_4 \\cup C_4$); d) esetszétválasztással bizonyítva.`,
    scoring: [
      'a) $|E(G)| = 10$ (1 pont), $|E(K_8)| = 28$ és $|E(\\overline{G})| = 18$ (2 pont).',
      'b) 8 csúcsú fa élszáma $7$ (1 pont), $10 - 7 = 3$ él elhagyása (2 pont).',
      'c) Helyes döntés („hamis”, 1 pont), érvényes, nem összefüggő ellenpélda pl. $K_4 \\cup C_4$ megadása és fokszámainak ellenőrzése (4 pont).',
      'd) Feltevés ($H$ nem összefüggő, legalább 2 komponens): 1 pont; 1. eset (különböző komponensek → közvetlen él): 2 pont; 2. eset (azonos komponens → $u - w - v$ út harmadik komponensbeli $w$-n át): 2 pont.',
    ],
  },
];
