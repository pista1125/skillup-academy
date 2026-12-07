import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DegreeSequenceRealizabilityFigure,
  GraphOrComplementConnectedFigure,
  HandshakingOddParityFigure,
  LongestPathLeafFigure,
  RamseyK6Figure,
  SameDegreePigeonholeFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

export const workedExamples: GradLessonBlock[] = [
  // =========================================================================
  // ALAPFELADATOK (1)
  // =========================================================================
  {
    type: 'section',
    title: 'Alapfeladatok',
  },
  {
    type: 'example',
    title: 'Mérkőzések száma fokszámokból',
    difficulty: 1,
    basedOn: 'A fokszámok összege (kézfogás-tétel) és bizonyítása',
    problem:
      'Egy 12 csapatos bajnokság közben megállapítják, hogy 5 csapat eddig 4–4, 4 csapat 3–3, a többi csapat pedig 2–2 mérkőzést játszott le (bármely két csapat legfeljebb egyszer játszott egymással). Hány mérkőzést játszottak le eddig összesen?',
    figure: <HandshakingOddParityFigure />,
    steps: [
      {
        text: 'Modellezzük a helyzetet egy 12 csúcsú egyszerű gráffal: a csúcsok a csapatok, az élek a lejátszott mérkőzések. Egy csúcs fokszáma a csapat által lejátszott mérkőzések száma.',
      },
      {
        text: 'A „többi csapat” száma $12 - 5 - 4 = 3$, tehát a fokszámok összege:\n$$\\sum d(v) = 5 \\cdot 4 + 4 \\cdot 3 + 3 \\cdot 2 = 20 + 12 + 6 = 38.$$',
      },
      {
        text: 'Ellenőrizzük a paritást: a 38 páros (és a páratlan fokú csúcsok száma 4, ami szintén páros). A kézfogás-tétel szerint $2e = 38$, innen $e = 19$.',
      },
    ],
    answer: 'Eddig összesen **$19$ mérkőzést** játszottak le.',
  },
  {
    type: 'example',
    title: 'Lehetséges-e a 15 fős társaság?',
    difficulty: 1,
    basedOn: 'A páratlan fokú csúcsok száma páros',
    problem:
      'Lehetséges-e, hogy egy 15 fős társaságban mindenki pontosan 7 másik embert ismer (az ismeretség kölcsönös)? Indokold válaszodat!',
    steps: [
      {
        text: 'Tekintsük az ismeretségi gráfot: $n = 15$ csúcs, minden csúcs fokszáma $d(v) = 7$ (páratlan).',
      },
      {
        text: 'A fokszámok összege $15 \\cdot 7 = 105$ lenne, ami páratlan szám. A kézfogás-tétel szerint viszont minden gráfban $\\sum d(v) = 2e$ páros!',
      },
      {
        text: 'Rövidebben a páratlan fokú csúcsok tételével: 15 darab páratlan fokú csúcs lenne, de a páratlan fokú csúcsok száma mindig páros.',
      },
    ],
    answer: '**Nem lehetséges**, mert a páratlan fokú csúcsok száma $15$ (páratlan) lenne, ami ellentmond a kézfogás-tételnek.',
  },
  {
    type: 'example',
    title: 'Körmentes hálózat összekapcsolása',
    difficulty: 1,
    basedOn: 'Az n csúcsú fa éleinek száma n − 1',
    problem:
      'Egy irodaházban 18 számítógép hálózatát úgy kötötték össze kábelekkel, hogy a hálózat körmentes, de 3 különálló (egymással össze nem kötött) alhálózatból áll. Hány kábel van jelenleg, és legalább hány új kábel szükséges ahhoz, hogy bármely két gép kommunikálhasson egymással?',
    steps: [
      {
        text: 'A körmentes gráf erdő, amely $c = 3$ összefüggőségi komponensből (fából) áll, összesen $n = 18$ csúccsal.',
      },
      {
        text: 'Az erdő élszám-képlete alapján a jelenlegi kábelek száma:\n$$e = n - c = 18 - 3 = 15.$$',
      },
      {
        text: 'Ahhoz, hogy a 18 csúcsú hálózat összefüggő legyen, legalább $n - 1 = 17$ kábelre van szükség (ekkor fát alkot). Így legalább $17 - 15 = 2$ új kábelt kell behúzni (a 3 komponenst 2 híddal összekötve).',
      },
    ],
    answer: 'Jelenleg **$15$ kábel** van, és legalább **$2$ új kábel** szükséges az összefüggőséghez.',
  },

  // =========================================================================
  // KÖZEPES FELADATOK (2)
  // =========================================================================
  {
    type: 'section',
    title: 'Közepes feladatok',
  },
  {
    type: 'example',
    title: 'A kérdező ismerőseinek száma (skatulyaelv fordítva)',
    difficulty: 2,
    basedOn: 'Két azonos fokszámú csúcs tétele',
    problem:
      'Egy 8 fős konferencián Anna megkérdezi a másik 7 résztvevőtől, hogy hány embert ismernek a 8 fős társaságból, és csupa különböző választ kap. Hány embert ismer maga Anna?',
    figure: <SameDegreePigeonholeFigure />,
    steps: [
      {
        text: 'A 8 csúcsú egyszerű gráfban a lehetséges fokszámok $\\{0, 1, 2, 3, 4, 5, 6, 7\\}$, de **$0$ és $7$ nem fordulhat elő egyszerre**.',
      },
      {
        text: 'Mivel a 7 megkérdezett csupa különböző számot mondott, ez csak kétféleképpen lehetséges:\n- **1. eset:** a 7 válasz $\\{1, 2, 3, 4, 5, 6, 7\\}$ (nincs $0$ fokú csúcs).\n- **2. eset:** a 7 válasz $\\{0, 1, 2, 3, 4, 5, 6\\}$ (nincs $7$ fokú csúcs).',
      },
      {
        text: '**1. eset elemzése ($1, 2, 3, 4, 5, 6, 7$):**\n- A $7$ fokú ember mindenkit ismer → Annát **ismeri**.\n- Az $1$ fokú ember csak a $7$ fokút ismeri → Annát **nem ismeri**.\n- A $6$ fokú ember az $1$ fokún kívül mindenkit ismer → Annát **ismeri**.\n- A $2$ fokú csak a $7$ és $6$ fokút ismeri → Annát **nem ismeri**.\n- Az $5$ fokú az $1, 2$ fokún kívül mindenkit ismer → Annát **ismeri**.\n- A $3$ fokú csak a $7, 6, 5$ fokút ismeri → Annát **nem ismeri**.\n- A $4$ fokú az $1, 2, 3$ fokún kívül mindenkit ismer → Annát **ismeri**.\nÍgy Annát a $7, 6, 5, 4$ fokúak ismerik: Anna fokszáma **$4$**.',
      },
      {
        text: '**2. eset elemzése ($0, 1, 2, 3, 4, 5, 6$):**\nA $0$ fokú senkit sem ismer, a $6$ fokú a $0$-son kívül mindenkit (így Annát is). Ugyanezzel a párosítással Annát a $6, 5, 4$ fokúak ismerik, míg a $0, 1, 2, 3$ fokúak nem: Anna fokszáma **$3$**.',
      },
    ],
    answer: 'Anna **$3$ vagy $4$** embert ismer a társaságból (mindkét eset megvalósítható).',
  },
  {
    type: 'example',
    title: 'Levelek száma fokszám-egyenlettel',
    difficulty: 2,
    basedOn: 'Fák: miért van minden fában levél?',
    problem:
      'Egy fában kizárólag $1$, $3$ és $4$ fokú csúcsok fordulnak elő. Tudjuk, hogy pontosan $5$ darab $3$ fokú és $2$ darab $4$ fokú csúcsa van. Hány levele van a fának?',
    steps: [
      {
        text: 'Jelölje a levelek ($1$ fokú csúcsok) számát $L$! Ekkor a csúcsok teljes száma:\n$$n = L + 5 + 2 = L + 7.$$',
      },
      {
        text: 'Mivel a gráf fa, éleinek száma $e = n - 1 = L + 6$. A kézfogás-tétel szerint a fokszámok összege $2e = 2(L + 6) = 2L + 12$.',
      },
      {
        text: 'Írjuk fel a fokszámok összegét közvetlenül is:\n$$L \\cdot 1 + 5 \\cdot 3 + 2 \\cdot 4 = L + 15 + 8 = L + 23.$$',
      },
      {
        text: 'Egyenlővé téve a két kifejezést:\n$$L + 23 = 2L + 12 \\implies L = 11.$$\nEllenőrzés: $n = 18$, $e = 17$, $\\sum d = 11 + 15 + 8 = 34 = 2 \\cdot 17$.',
      },
    ],
    answer: 'A fának pontosan **$11$ levele** van.',
  },
  {
    type: 'example',
    title: 'Létezik-e ilyen fokszámsorozatú egyszerű gráf?',
    difficulty: 2,
    basedOn: 'Fokszámsorozat megvalósíthatósága',
    problem:
      'Döntsd el, hogy létezik-e 6 csúcsú egyszerű gráf az alábbi fokszámsorozatokkal:\na) $(5, 5, 4, 3, 2, 1)$\nb) $(4, 3, 3, 2, 2, 2)$',
    figure: <DegreeSequenceRealizabilityFigure />,
    steps: [
      {
        text: '**a) eset:** A fokszámok összege $5 + 5 + 4 + 3 + 2 + 1 = 20$ (páros), tehát a kézfogás-tétel nem zárja ki. Viszont **két darab $5$ fokú csúcs** van 6 csúcson!',
      },
      {
        text: 'Mindkét $5$ fokú csúcs az összes többi 5 csúccsal össze van kötve, ezért a maradék 4 csúcs mindegyike legalább $2$ szomszéddal rendelkezik. Így **$1$ fokú csúcs nem létezhet** → a) lehetetlen!',
      },
      {
        text: '**b) eset:** A fokszámok összege $4 + 3 + 3 + 2 + 2 + 2 = 16$ (páros, $e = 8$). Konstruáljunk egy konkrét 6 csúcsú egyszerű gráfot $A, B, C, D, E, F$ csúcsokkal:\n- $A$ (4 fokú) legyen összekötve $B, C, D, E$-vel.\n- $B$ és $C$ legyen összekötve egymással és $F$-fel (ekkor $d(B)=3$, $d(C)=3$, $d(F)=2$).\n- $D$ és $E$ legyen összekötve egymással (ekkor $d(D)=2$, $d(E)=2$).',
      },
      {
        text: 'Ellenőrzés: $A$: $\\{B,C,D,E\\}$ (4), $B$: $\\{A,C,F\\}$ (3), $C$: $\\{A,B,F\\}$ (3), $D$: $\\{A,E\\}$ (2), $E$: $\\{A,D\\}$ (2), $F$: $\\{B,C\\}$ (2). Hurok- és többszörös él nincs, tehát b) megvalósítható!',
      },
    ],
    answer: 'a) **Nem létezik** (két 5 fokú csúcs mellett nem lehet 1 fokú). b) **Létezik** (pl. a fenti 8 élű gráffal).',
  },

  // =========================================================================
  // NEHEZEBB FELADATOK (3)
  // =========================================================================
  {
    type: 'section',
    title: 'Nehezebb feladatok',
  },
  {
    type: 'example',
    title: 'Körmentesítés több komponens esetén',
    difficulty: 3,
    basedOn: 'A fák ekvivalens jellemzései',
    problem:
      'Egy 10 csúcsú, 13 élű egyszerű gráfnak pontosan 2 összefüggőségi komponense van. Bizonyítsd be, hogy a gráf biztosan tartalmaz kört, és határozd meg, legalább hány élet kell törölni belőle ahhoz, hogy körmentessé váljon!',
    steps: [
      {
        text: 'Ha a 10 csúcsú, 2 komponensű gráf körmentes (erdő) lenne, akkor éleinek száma pontosan $n - c = 10 - 2 = 8$ lenne.',
      },
      {
        text: 'Mivel a gráfnak $13 > 8$ éle van, **biztosan tartalmaz kört**.',
      },
      {
        text: 'Amíg van kör a gráfban, egy körből tetszőleges élet törölhetünk anélkül, hogy a komponensek száma növekedne. Így a 2 komponens megmarad, és pontosan $8$ élnél szűnik meg minden kör.',
      },
      {
        text: 'A minimálisan törlendő élek száma tehát $13 - 8 = 5$. (Ennél kevesebb él törlése esetén legalább $9$ él maradna, ami $10$ csúcson és legalább $2$ komponenssel biztosan tartalmazna kört, mert $e > n - c$.)',
      },
    ],
    answer: 'Mivel $13 > 10 - 2 = 8$, a gráf biztosan tartalmaz kört, és legalább **$5$ él** törlésével tehető körmentessé.',
  },
  {
    type: 'example',
    title: 'Fokszámfeltétel és összefüggőség (indirekt bizonyítás)',
    difficulty: 3,
    basedOn: 'Klasszikus gráfelméleti bizonyítások',
    problem:
      'Bizonyítsd be, hogy ha egy 7 csúcsú egyszerű gráfban minden csúcs fokszáma legalább 3, akkor a gráf biztosan összefüggő! Igaz marad-e az állítás 8 csúcs esetén?',
    steps: [
      {
        text: '**Bizonyítás indirekt módon:** Tegyük fel, hogy a 7 csúcsú $G$ gráf **nem összefüggő**, vagyis legalább $2$ összefüggőségi komponense van.',
      },
      {
        text: 'Mivel a komponensek csúcsszámainak összege $7$, a legkisebb komponens csúcsszáma $k \\le \\lfloor 7/2 \\rfloor = 3$.',
      },
      {
        text: 'Ebben a legfeljebb 3 csúcsú komponensben egy csúcs csak a saját komponensén belüli többi csúccsal lehet összekötve (egyszerű gráf!), tehát fokszáma legfeljebb $k - 1 \\le 2$.',
      },
      {
        text: 'Ez ellentmond annak a feltételnek, hogy minden csúcs foka legalább $3$. Tehát $G$ biztosan összefüggő!',
      },
      {
        text: '**8 csúcs esetén nem igaz:** Két diszjunkt 4 csúcsú teljes gráf ($K_4 \\cup K_4$) összesen $8$ csúcsú, minden csúcs foka $3$, a gráf mégsem összefüggő.',
      },
    ],
    answer: '7 csúcsra a fenti indirekt bizonyítás igazolja az összefüggőséget; **8 csúcsra már nem igaz** (ellenpélda: két különálló $K_4$).',
  },
  {
    type: 'example',
    title: 'Legalább 2 fokú csúcsok → biztosan van kör',
    difficulty: 3,
    basedOn: 'Fák: miért van minden fában levél?',
    problem:
      'Bizonyítsd be, hogy ha egy véges egyszerű gráfban minden csúcs fokszáma legalább $2$, akkor a gráf biztosan tartalmaz kört!',
    figure: <LongestPathLeafFigure />,
    steps: [
      {
        text: '**1. bizonyítás (leghosszabb úttal):** Tekintsük a gráf egy leghosszabb útját: $v_1 - v_2 - \\dots - v_k$. Mivel $d(v_k) \\ge 2$, a $v_k$ csúcsnak van a $v_{k-1}$-től különböző $w$ szomszédja.',
      },
      {
        text: 'Ha $w$ nem szerepelne az úton, a $v_1 - \\dots - v_k - w$ út hosszabb lenne – ellentmondás! Tehát $w = v_i$ valamely $1 \\le i \\le k - 2$-re, így $v_i - v_{i+1} - \\dots - v_k - v_i$ egy **kör**.',
      },
      {
        text: '**2. bizonyítás (élszámmal, indirekt):** Ha $G$ körmentes ($n$ csúcsú, $c \\ge 1$ komponensű erdő) lenne, akkor $e = n - c \\le n - 1$, így $\\sum d(v) = 2e \\le 2n - 2$. Másrészt $d(v) \\ge 2$ miatt $\\sum d(v) \\ge 2n$, ami ellentmondás!',
      },
    ],
    answer: 'Mindkét bizonyítás igazolja, hogy a gráf biztosan tartalmaz kört.',
  },

  // =========================================================================
  // TIPIKUS HIBÁK
  // =========================================================================
  {
    type: 'section',
    title: 'Tipikus hibák',
  },
  {
    type: 'mistake',
    title: 'A 0 és az n − 1 kizárásának elhagyása',
    wrong: 'Egy $n$ csúcsú egyszerű gráfban a fokszámok $0, 1, \\dots, n - 1$ lehetnek, tehát a skatulyaelv miatt van két azonos fokszámú csúcs.',
    why: 'A $\\{0, 1, \\dots, n - 1\\}$ halmazban pontosan **$n$ darab** különböző érték van! $n$ csúcsot $n$ skatulyába még el lehetne helyezni ismétlődés nélkül.',
    right: 'Külön ki kell mondani és indokolni, hogy a **$0$ és az $n - 1$ fokszám nem fordulhat elő egyszerre**, ezért valójában legfeljebb **$n - 1$ skatulya** áll rendelkezésre az $n$ csúcs számára.',
  },
  {
    type: 'mistake',
    title: 'Páratlan csúcsok száma vs. csúcsok száma',
    wrong: 'Egy 9 csúcsú egyszerű gráf nem létezhet, mert a kézfogás-tétel szerint a csúcsok száma páros.',
    why: 'A tétel nem a csúcsok számára, hanem a **páratlan fokszámú csúcsok számára** vonatkozik! 9 csúcson például egy 9-szög ($C_9$) minden csúcsa 2 fokú (0 páratlan fokú csúcs).',
    right: 'Mindig a **páratlan fokú csúcsok darabszámát** vizsgáld: annak kell párosnak lennie (0, 2, 4, …).',
  },
  {
    type: 'mistake',
    title: 'Az e = n − 1 feltétel önmagában nem garantál fát',
    wrong: 'Mivel a 7 csúcsú gráfnak 6 éle van, biztosan fa.',
    why: 'Egy 7 csúcsú, 6 élű gráf állhat például egy háromszögből ($C_3$, 3 él), egy másik háromszögből ($C_3$, 3 él) és egy izolált csúcsból – ez nem összefüggő és nem is körmentes!',
    right: 'A fa jellemzéséhez az három tulajdonság közül (**összefüggő**, **körmentes**, **$e = n - 1$**) mindig legalább **kettő** szükséges.',
  },
  {
    type: 'mistake',
    title: 'Tetszőleges csúcs törlése az indukciós lépésben',
    wrong: 'A $k + 1$ csúcsú fából elhagyunk egy tetszőleges csúcsot és a hozzá tartozó éleket, így kapunk egy $k$ csúcsú fát…',
    why: 'Ha egy $2$ vagy nagyobb fokú belső csúcsot hagyunk el, a fa több komponensre szakad szét (nem lesz fa!), ráadásul több mint 1 élet törlünk.',
    right: 'Kifejezetten egy **levelet** ($1$ fokú csúcsot) kell elhagyni (amelynek létezését a leghosszabb úttal igazoltuk), és meg kell indokolni, hogy a maradék gráf összefüggő és körmentes marad.',
  },
  {
    type: 'mistake',
    title: 'A fokszámösszeg párossága elégségesnek tekintése',
    wrong: 'A $(4, 4, 2, 2, 0)$ fokszámok összege $12$, ami páros, tehát létezik ilyen 5 csúcsú egyszerű gráf.',
    why: 'A páros fokszámösszeg csak **szükséges** feltétel! 5 csúcson a $4$ fokú csúcs mindenkivel össze van kötve, így nem maradhat $0$ fokú csúcs.',
    right: 'Páros összeg után mindig ellenőrizd a szélső értékeket ($0$ és $n-1$ ütközése, több nagy fokú csúcs) és próbáld meg konkrétan felrajzolni vagy Havel–Hakimivel redukálni a sorozatot!',
  },

  // =========================================================================
  // ÍGY JÖHET AZ ÉRETTSÉGIN
  // =========================================================================
  {
    type: 'section',
    title: 'Így jöhet az érettségin',
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: '1. érettségi feladat – Ismeretségi gráf és azonos fokszámok',
    points: 12,
    problem:
      'Egy nemzetközi diákcserén $n$ tanuló vesz részt ($n \\ge 2$). Az ismeretségek kölcsönösek, és egyszerű gráffal modellezzük őket.\n\na) Ha $n = 11$, lehetséges-e, hogy minden tanuló pontosan 3 vagy pontosan 5 másikat ismer a csoportból? Indokold válaszodat! *(4 pont)*\nb) Bizonyítsd be, hogy tetszőleges $n \\ge 2$ esetén biztosan van két olyan tanuló a csoportban, akik ugyanannyi embert ismernek! *(5 pont)*\nc) Ha $n = 6$, létezhet-e, hogy a tanulók ismerőseinek száma $5, 4, 4, 2, 2, 1$? Ha igen, rajzolj (vagy adj meg éllistával) egy ilyen gráfot; ha nem, bizonyítsd be, hogy lehetetlen! *(3 pont)*',
    steps: [
      {
        text: '**a) rész:** Ha minden tanuló 3 vagy 5 embert ismer, akkor mind a $11$ csúcs fokszáma **páratlan**. Így a páratlan fokú csúcsok száma $11$ (páratlan) lenne – vagy a fokszámok összege $11$ darab páratlan szám összegeként páratlan lenne. A kézfogás-tétel szerint $\\sum d(v) = 2e$ páros, tehát ez **nem lehetséges**.',
      },
      {
        text: '**b) rész:** Az $n$ csúcsú egyszerű gráfban minden csúcs fokszáma a $\\{0, 1, \\dots, n - 1\\}$ halmazból való. A $0$ és az $n - 1$ fokszám nem fordulhat elő egyszerre: ha van $n - 1$ fokú csúcs, ő mindenki mással össze van kötve, tehát minden másik csúcs foka legalább $1$.\nÍgy két eset van:\n- ha van $0$ fokú csúcs, a fokszámok $\\{0, 1, \\dots, n - 2\\}$-ből valók ($n - 1$ lehetséges érték);\n- ha nincs $0$ fokú csúcs, a fokszámok $\\{1, 2, \\dots, n - 1\\}$-ből valók ($n - 1$ lehetséges érték).\nMindkét esetben $n$ csúcsra legfeljebb $n - 1$ különböző fokszám jut, tehát a **skatulyaelv** szerint biztosan van két azonos fokszámú csúcs.',
      },
      {
        text: '**c) rész:** A $(5, 4, 4, 2, 2, 1)$ sorozat összege $18$ (páros). Ellenőrizzük a létezését:\n- A $5$ fokú csúcs ($A$) mind a másik 5 csúccsal össze van kötve ($B, C, D, E, F$).\n- Az $1$ fokú csúcs ($F$) tehát **csak** $A$-val van összekötve!\n- A maradék 4 csúcs ($B, C, D, E$) közül $B$ és $C$ foka 4: $A$-val már össze vannak kötve, $F$-fel nem lehetnek, tehát mindkettőjüknek össze kell kapcsolódnia a maradék 3 csúccsal ($B$-$C$, $B$-$D$, $B$-$E$ és $C$-$D$, $C$-$E$).\n- Nézzük meg $D$ és $E$ fokszámát: mindkettő kapcsolódik $A$-hoz, $B$-hez és $C$-hez, tehát $d(D) \\ge 3$ és $d(E) \\ge 3$! Ez ellentmond annak, hogy $d(D) = 2$ és $d(E) = 2$. Tehát **nem létezik** ilyen gráf.',
      },
    ],
    answer: 'a) **Nem lehetséges.** b) **Igazoltuk** (skatulyaelv + $0$ és $n-1$ kizárása). c) **Nem létezik** ilyen 6 csúcsú egyszerű gráf.',
    scoring: [
      'a) A páratlan fokú csúcsok számának (11) vagy a fokszámösszeg paritásának felismerése: **2 pont**',
      'a) Hivatkozás a kézfogás-tételre és helyes következtetés: **2 pont**',
      'b) A lehetséges fokszámok ($0, \\dots, n-1$) megadása: **1 pont**',
      'b) Annak precíz indoklása, hogy $0$ és $n-1$ nem fordulhat elő egyszerre: **2 pont**',
      'b) Esetszétválasztás ($n-1$ skatulya) és a skatulyaelv alkalmazása: **2 pont**',
      'c) Az $5$ fokú és az $1$ fokú csúcs szomszédainak rögzítése: **1 pont**',
      'c) A két $4$ fokú csúcs éleinek behúzása és az ellentmondás ($d(D), d(E) \\ge 3$) kimondása: **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: '2. érettségi feladat – Fák tulajdonságai és fokszám-egyenlet',
    points: 14,
    problem:
      'a) Bizonyítsd be teljes indukcióval, hogy minden $n \\ge 1$ csúcsú fa éleinek száma $n - 1$! (A bizonyításban felhasználhatod, de mondd is ki, hogy minden legalább kétpontú fában van levél.) *(6 pont)*\nb) Egy 20 csúcsú fában minden csúcs foka $1$, $2$ vagy $5$. A $2$ fokú csúcsok száma pontosan $6$. Hány levele és hány $5$ fokú csúcsa van ennek a fának? *(4 pont)*\nc) Egy 20 csúcsú körmentes gráfnak 16 éle van. Hány összefüggőségi komponensből áll, és legfeljebb hány komponensében lehet egynél több csúcs? *(4 pont)*',
    steps: [
      {
        text: '**a) rész:**\n- *Alapeset ($n = 1$):* 1 csúcsú egyszerű gráfnak $0 = 1 - 1$ éle van.\n- *Indukciós feltevés:* Minden $k$ csúcsú fának $k - 1$ éle van ($k \\ge 1$).\n- *Indukciós lépés ($k + 1$ csúcs):* A $T$, $k+1$ csúcsú fában ($k+1 \\ge 2$) van $v$ levél ($d(v)=1$) és a hozzá tartozó $e$ él. Elhagyva $v$-t és $e$-t, a kapott $T\'$ gráf $k$ csúcsú, körmentes (új kör nem keletkezett) és **összefüggő** (két $T\'$-beli csúcs közötti út nem mehetett át az $1$ fokú $v$ csúcson). Tehát $T\'$ fa, így $k - 1$ éle van; $e$-vel együtt $T$-nek $(k-1) + 1 = k$ éle van.',
      },
      {
        text: '**b) rész:** Jelölje a levelek ($1$ fokú csúcsok) számát $x$, az $5$ fokú csúcsok számát $y$.\n- Csúcsszám-egyenlet: $x + 6 + y = 20 \\implies x + y = 14$.\n- Fokszámösszeg (20 csúcsú fa ⇒ $e = 19$, $\\sum d = 38$):\n$$1 \\cdot x + 2 \\cdot 6 + 5 \\cdot y = 38 \\implies x + 5y = 26.$$\nKivonva az első egyenletet a másodikból: $4y = 12 \\implies y = 3$, innen $x = 14 - 3 = 11$.\nEllenőrzés: $11 + 6 + 3 = 20$ csúcs; $11\\cdot 1 + 6\\cdot 2 + 3\\cdot 5 = 11 + 12 + 15 = 38 = 2\\cdot 19$.',
      },
      {
        text: '**c) rész:** Erdőre $e = n - c \\implies 16 = 20 - c \\implies c = 4$ összefüggőségi komponensből áll.\nMivel minden nem izolált (legalább 2 csúcsú) komponens legalább 2 csúcsot igényel, és $4 \\cdot 2 = 8 \\le 20$, **mind a 4 komponens** tartalmazhat egynél több csúcsot! (Például négy darab 5 csúcsú fa: $4 \\cdot 5 = 20$ csúcs, $4 \\cdot 4 = 16$ él.)',
      },
    ],
    answer: 'a) Teljes indukcióval igazoltuk. b) **$11$ levele** és **$3$ darab $5$ fokú csúcsa** van. c) **$4$ komponensből** áll, és legfeljebb mind a **$4$ komponensben** lehet egynél több csúcs.',
    scoring: [
      'a) Alapeset ($n = 1$) és indukciós feltevés pontos leírása: **1 pont**',
      'a) Levél létezésének kimondása és a levél + él elhagyása: **2 pont**',
      'a) Körmentesség ÉS összefüggőség megmaradásának indoklása: **2 pont**',
      'a) Az indukciós feltevés alkalmazása és lezárás: **1 pont**',
      'b) Mindkét egyenlet ($x + y = 14$ és $x + 5y = 26$) helyes felírása: **2 pont**',
      'b) Az egyenletrendszer megoldása ($x = 11, y = 3$) és ellenőrzés: **2 pont**',
      'c) Komponensek számának ($c = 20 - 16 = 4$) kiszámítása: **2 pont**',
      'c) A maximum (4) megadása és konkrét példával való igazolása: **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: '3. érettségi feladat – Színezett teljes gráf és komplementer összefüggőség',
    points: 16,
    problem:
      'a) Egy 6 csúcsú teljes gráf ($K_6$) minden élét kiszínezzük pirossal vagy kékkel. Bizonyítsd be, hogy a színezéstől függetlenül mindig keletkezik egyszínű háromszög! *(6 pont)*\nb) Mutass konkrét példát (leírással vagy éllistával) arra, hogy $K_5$ élei kiszínezhetők pirossal és kékkel úgy, hogy ne legyen egyszínű háromszög! *(4 pont)*\nc) Legyen $G$ tetszőleges egyszerű gráf, $\\overline{G}$ pedig a komplementer gráfja. Bizonyítsd be, hogy $G$ és $\\overline{G}$ közül legalább az egyik összefüggő! *(6 pont)*',
    figure: <RamseyK6Figure />,
    steps: [
      {
        text: '**a) rész:** Válasszunk ki egy tetszőleges $v_1$ csúcsot! Ebből $5$ él indul a többi csúcsba, és $2$ színnel vannak színezve. A skatulyaelv miatt van egy szín (tegyük fel, a piros), amelyből legalább $3$ él indul $v_1$-ből; jelölje ezek végpontjait $v_2, v_3, v_4$.\nVizsgáljuk a $v_2 v_3$, $v_3 v_4$, $v_2 v_4$ éleket:\n- Ha legalább egy közülük piros (pl. $v_2 v_3$), akkor $v_1 v_2 v_3$ piros háromszög.\n- Ha egyik sem piros, akkor mindhárom kék, így $v_2 v_3 v_4$ kék háromszög.',
      },
      {
        text: '**b) rész:** Tekintsük a $K_5$ csúcsait egy szabályos ötszög csúcsaiként ($1, 2, 3, 4, 5$ sorrendben). Színezzük **pirosra** az ötszög oldalait ($12, 23, 34, 45, 51$) és **kékre** az ötszög átlóit ($13, 35, 52, 24, 41$). Mind a piros, mind a kék élek egy-egy 5 hosszúságú kört ($C_5$) alkotnak, amelyek egyikében sincs háromszög ($C_3$).',
      },
      {
        text: '**c) rész:** Ha $G$ összefüggő, készen vagyunk. Ha $G$ **nem összefüggő**, akkor van legalább két összefüggőségi komponense. Legyen $u$ és $v$ két tetszőleges különböző csúcs:\n- Ha $u$ és $v$ különböző komponensben van $G$-ben, akkor $G$-ben nincs köztük él, így $\\overline{G}$-ben a $uv$ él közvetlenül összeköti őket.\n- Ha $u$ és $v$ ugyanabban a komponensben van $G$-ben, válasszunk egy másik komponensből egy $w$ csúcsot. Sem $uw$, sem $vw$ nincs benne $G$-ben, így mindkettő benne van $\\overline{G}$-ben, tehát $u - w - v$ út vezet közöttük $\\overline{G}$-ben.\nMinden csúcspár között van út $\\overline{G}$-ben, tehát $\\overline{G}$ összefüggő.',
      },
    ],
    answer: 'a) Skatulyaelvvel és esetszétválasztással igazoltuk. b) Külső $C_5$ piros, belső átlók kékek. c) Ha $G$ nem összefüggő, akkor $\\overline{G}$ biztosan összefüggő.',
    scoring: [
      'a) Egy $v_1$ csúcs kiválasztása és a skatulyaelv alkalmazása az 5 élre (legalább 3 azonos színű): **3 pont**',
      'a) A három szomszéd közötti élek mindkét esetének (van piros / mind kék) pontos lezárása: **3 pont**',
      'b) Helyes $K_5$-színezés megadása (külső $C_5$ + belső átlók): **2 pont**',
      'b) Indoklás, hogy sem a piros, sem a kék részgráf nem tartalmaz háromszöget: **2 pont**',
      'c) Feltevés, hogy $G$ nem összefüggő (legalább 2 komponens): **1 pont**',
      'c) 1. eset: különböző komponensű $u, v$ közvetlen összekötése $\\overline{G}$-ben: **2 pont**',
      'c) 2. eset: azonos komponensű $u, v$ összekötése egy másik komponensbeli $w$ csúcson át ($u - w - v$): **3 pont**',
    ],
  },
  {
    type: 'figure',
    figure: <GraphOrComplementConnectedFigure />,
    caption: 'Emlékeztető a 3. c) feladathoz: két külön komponens között minden keresztél megjelenik Ḡ-ben.',
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Szeretnéd újra áttekinteni a bizonyítások pontos lépéseit és a szóbeli vázat? Ugorj vissza a **Tananyag** fülre!',
  },
];
