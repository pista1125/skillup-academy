import type { PracticeQuizSet } from '../../../../types';
import {
  QuizForestSchemaFigure,
  QuizHandshakingGraphFigure,
  QuizPigeonholeBoxesFigure,
  QuizRamseyStarFigure,
  QuizTreeLeavesSchemaFigure,
} from './emelt-figures';

export const emelt: PracticeQuizSet = {
  easy: [
    {
      id: 'grb-e-e-1',
      questionTypeBadge: 'Kézfogás-tétel',
      figure: <QuizHandshakingGraphFigure />,
      question: 'Hány páratlan fokszámú csúcsa van az ábrán látható 6 csúcsú egyszerű gráfnak?',
      options: ['2', '3', '4', '6'],
      correctAnswer: 2,
      explanation:
        'Olvassuk le a csúcsok fokszámait: $d(A) = 2$, $d(B) = 3$, $d(C) = 3$, $d(D) = 3$, $d(E) = 3$, $d(F) = 2$. A páratlan fokú csúcsok $B, C, D, E$, azaz pontosan **4 darab** (ami a tétel szerint páros). A 3 azért sem lehetne jó, mert a páratlan fokú csúcsok száma soha nem páratlan; a 2 a páros fokú csúcsok száma; a 6 az összes csúcs száma.',
    },
    {
      id: 'grb-e-e-2',
      questionTypeBadge: 'Kézfogás-tétel',
      question: 'Egy egyszerű gráf csúcsainak fokszámai: $5, 4, 3, 3, 3, 2$. Hány éle van a gráfnak?',
      options: ['10', '20', '12', '8'],
      correctAnswer: 0,
      explanation:
        'A fokszámok összege $5 + 4 + 3 + 3 + 3 + 2 = 20$. A kézfogás-tétel szerint $\\sum d(v) = 2e$, így $e = 20 / 2 = 10$. A 20 a fokszámok összege (a 2-vel való osztás elmaradt), a 12 és a 8 számolási hibából adódik.',
    },
    {
      id: 'grb-e-e-3',
      questionTypeBadge: 'Paritási tétel',
      question: 'Melyik fokszámsorozat **biztosan lehetetlen** egy véges gráfban a páratlan fokú csúcsok tétele alapján?',
      options: ['$(4, 3, 2, 2, 1)$', '$(3, 3, 3, 2, 2)$', '$(4, 2, 2, 2, 2)$', '$(3, 3, 1, 1, 0)$'],
      correctAnswer: 1,
      explanation:
        'A $(3, 3, 3, 2, 2)$ sorozatban **3 darab** páratlan fokú csúcs van (a fokszámok összege $13$, páratlan), ami ellentmond annak, hogy a páratlan fokú csúcsok száma mindig páros. A többi sorozatban 2, 0, illetve 4 páratlan szám szerepel (páros fokszámösszeggel).',
    },
    {
      id: 'grb-e-e-4',
      questionTypeBadge: 'Fa élszáma',
      question: 'Hány éle van egy $25$ csúcsú fának?',
      options: ['25', '26', '23', '24'],
      correctAnswer: 3,
      explanation:
        'Minden $n$ csúcsú fa élszáma $n - 1$, tehát $n = 25$ esetén $25 - 1 = 24$ éle van. A 25 a csúcsok száma (egy 25 csúcsú körnek lenne 25 éle), a 26 és 23 pedig téves képletből adódik.',
    },
    {
      id: 'grb-e-e-5',
      questionTypeBadge: 'Erdő komponensei',
      figure: <QuizForestSchemaFigure />,
      question: 'Egy $14$ csúcsú körmentes gráfnak (erdőnek) $10$ éle van. Hány összefüggőségi komponensből áll?',
      options: ['3', '4', '5', '10'],
      correctAnswer: 1,
      explanation:
        'Körmentes gráfra (erdőre) teljesül az $e = n - c$ összefüggés, ahol $c$ a komponensek száma. Innen $10 = 14 - c \\implies c = 4$. A 3 és az 5 a $+1 / -1$ eltévesztéséből, a 10 az élszám ismétléséből adódik.',
    },
    {
      id: 'grb-e-e-6',
      questionTypeBadge: 'Levél létezése',
      question: 'Legalább hány levele ($1$ fokú csúcsa) van minden $10$ csúcsú fának?',
      options: ['1', '2', '3', '9'],
      correctAnswer: 1,
      explanation:
        'Minden $n \\ge 2$ csúcsú fában van legalább **2 levél** (a leghosszabb út két különböző végpontja). Ez éles is: a $P_{10}$ útgráfnak pontosan 2 levele van. Az 1 túl kevés, a 3 nem mindig teljesül (pl. $P_{10}$), a 9 pedig a maximum (a csillaggráf leveleinek száma).',
    },
    {
      id: 'grb-e-e-7',
      questionTypeBadge: 'Skatulyaelv',
      figure: <QuizPigeonholeBoxesFigure />,
      question: 'Egy $7$ csúcsú egyszerű gráfban legfeljebb hány **különböző** fokszám fordulhat elő egyszerre?',
      options: ['7', '5', '6', '4'],
      correctAnswer: 2,
      explanation:
        'A lehetséges fokszámok $0, 1, 2, 3, 4, 5, 6$, de a $0$ és a $6$ nem szerepelhet egyszerre ugyanabban az egyszerű gráfban. Ezért legfeljebb $7 - 1 = 6$ különböző fokszám fordulhat elő (ez a két azonos fokszámú csúcs tételének kulcsa). A 7 figyelmen kívül hagyja a $0$ és $6$ kizárását.',
    },
    {
      id: 'grb-e-e-8',
      questionTypeBadge: 'Kézfogás-tétel',
      question: 'Egy $13$ fős társaságban mindenki pontosan $k$ másik embert ismer (kölcsönösen). Melyik lehet $k$ értéke?',
      options: ['3', '5', '6', '13'],
      correctAnswer: 2,
      explanation:
        'Mivel $n = 13$ páratlan, ha $k$ páratlan lenne ($3$ vagy $5$), akkor $13$ páratlan fokú csúcs lenne, ami lehetetlen. A $k = 13$ azért lehetetlen, mert egy 13 csúcsú egyszerű gráfban a maximális fokszám $12$. A $k = 6$ viszont páros és $\\le 12$, megvalósítható.',
    },
    {
      id: 'grb-e-e-9',
      questionTypeBadge: 'Fa jellemzése',
      question: 'Melyik feltétel **nem** elégséges önmagában ahhoz, hogy egy $n$ csúcsú egyszerű gráf biztosan fa legyen?',
      options: [
        'Összefüggő és körmentes.',
        'Összefüggő és $n - 1$ éle van.',
        'Körmentes és $n - 1$ éle van.',
        'Pontosan $n - 1$ éle van.',
      ],
      correctAnswer: 3,
      explanation:
        'Önmagában az $e = n - 1$ élszám nem garantál fát (pl. $n = 4$ csúcson egy háromszög + egy izolált csúcs 3 élű, mégsem fa). A három tulajdonság (összefüggő, körmentes, $n - 1$ él) közül bármely kettő viszont már biztosan fát határoz meg.',
    },
    {
      id: 'grb-e-e-10',
      questionTypeBadge: 'Ramsey-tétel',
      figure: <QuizRamseyStarFigure />,
      question: 'A $K_6$ teljes gráf éleit pirosra és kékre színezzük. Egy $v_1$ csúcsból kiinduló $5$ él közül a skatulyaelv szerint legalább hány biztosan azonos színű?',
      options: ['3', '2', '4', '5'],
      correctAnswer: 0,
      explanation:
        '$5$ élet osztunk el $2$ szín (skatulya) között. Ha mindkét színből legfeljebb $2$ lenne, az összesen legfeljebb $4$ él lenne. Tehát legalább $\\lceil 5/2 \\rceil = 3$ él azonos színű. A 4 és 5 nem garantálható (lehet 3 piros és 2 kék).',
    },
  ],

  medium: [
    {
      id: 'grb-e-m-1',
      questionTypeBadge: 'Levelek száma',
      figure: <QuizTreeLeavesSchemaFigure />,
      question: 'Egy fának pontosan $3$ belső csúcsa van, amelyek fokszáma $3, 4$ és $3$, minden más csúcsa levél ($1$ fokú). Hány levele van a fának?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 1,
      explanation:
        'Ha a levelek száma $L$, akkor a csúcsok száma $n = L + 3$, az élek száma $n - 1 = L + 2$, tehát a fokszámok összege $2(L + 2) = 2L + 4$. Másrészt $\\sum d = L \\cdot 1 + 3 + 4 + 3 = L + 10$. Innen $L + 10 = 2L + 4 \\implies L = 6$. (Az 5 és 7 a $2(n-1)$ helyett $2n$ vagy $n-1$ hibás használatából ered.)',
    },
    {
      id: 'grb-e-m-2',
      questionTypeBadge: 'Bizonyítási lépés',
      question: 'Miért nem fordulhat elő egyszerre $0$ és $n - 1$ fokszámú csúcs egy $n \\ge 2$ csúcsú egyszerű gráfban?',
      options: [
        'Mert egy egyszerű gráfban a fokszámok összege mindig páros.',
        'Mert egy $n$ csúcsú gráfban legfeljebb $n - 2$ él indulhat egy csúcsból.',
        'Mert ha van $n - 1$ fokú csúcs, ő minden más csúccsal össze van kötve, így minden más csúcs foka legalább $1$.',
        'Mert egy egyszerű gráf mindig összefüggő.',
      ],
      correctAnswer: 2,
      explanation:
        'Az $n - 1$ fokú csúcsnak a maradék $n - 1$ csúcs mindegyikéhez fut éle (hurok- és többszörös él nincs), ezért egyetlen másik csúcs sem maradhat $0$ fokú (izolált). A többi válasz hamis vagy nem indokolja a kizárást.',
    },
    {
      id: 'grb-e-m-3',
      questionTypeBadge: 'Leghosszabb út',
      question: 'A „minden $n \\ge 2$ csúcsú fában van legalább 2 levél” tétel bizonyításakor vesszük a $v_1 - v_2 - \\dots - v_k$ leghosszabb utat. Miért nem lehet $v_k$-nak a $v_{k-1}$-től különböző $w$ szomszédja?',
      options: [
        'Mert ha $w$ nincs az úton, hosszabb utat kapnánk; ha az úton van, kör keletkezne.',
        'Mert akkor a gráfnak $n$-nél több éle lenne.',
        'Mert egy fában minden csúcs foka legfeljebb $2$.',
        'Mert akkor a gráf szétesne két komponensre.',
      ],
      correctAnswer: 0,
      explanation:
        'Ez a leghosszabb út bizonyításának lényege: új csúcsra lépve megsértenénk a leghosszabb út maximalitását, míg egy korábbi $v_i$ csúcsra ($i \\le k - 2$) visszalépve kört kapnánk, ami ellentmond a fa körmentességének.',
    },
    {
      id: 'grb-e-m-4',
      questionTypeBadge: 'Teljes indukció',
      question: 'Az $n$ csúcsú fa élszámának ($n - 1$) teljes indukciós bizonyításában miért **levelet** hagyunk el a $k + 1$ csúcsú fából, és nem tetszőleges csúcsot?',
      options: [
        'Mert a levelek száma mindig páros.',
        'Mert a levél elhagyása után biztosan kör keletkezik, amit könnyű megszámolni.',
        'Mert egy fában csak leveleket szabad elhagyni, belső csúcs nem törölhető.',
        'Mert $1$ fokú csúcs és éle elhagyásakor a maradék gráf biztosan összefüggő és körmentes (tehát fa) marad, és pontosan $1$ él vész el.',
      ],
      correctAnswer: 3,
      explanation:
        'Ha egy $2$ vagy nagyobb fokú csúcsot hagynánk el, a fa több komponensre esne szét (nem lenne fa), így nem alkalmazhatnánk rá az indukciós feltevést. Levél ($d(v) = 1$) esetén két másik csúcs közötti út nem mehetett át rajta, ezért az összefüggőség megmarad.',
    },
    {
      id: 'grb-e-m-5',
      questionTypeBadge: 'Fokszámsorozat',
      question: 'Melyik fokszámsorozat **valósítható meg** egy $5$ csúcsú egyszerű gráffal?',
      options: ['$(4, 4, 2, 2, 0)$', '$(4, 3, 2, 2, 1)$', '$(4, 4, 3, 1, 0)$', '$(3, 3, 3, 2, 2)$'],
      correctAnswer: 1,
      explanation:
        'A $(4, 3, 2, 2, 1)$ megvalósítható: $A(4)$ mindenki mással, $B(3)$ még $C$-vel és $D$-vel van összekötve ($E$ csak $A$-val → $1$ fokú; $C, D$ csak $A$-val és $B$-vel → $2$ fokúak). A $(4,4,2,2,0)$ és $(4,4,3,1,0)$ azért lehetetlen, mert $4$ és $0$ nem szerepelhet egyszerre; a $(3,3,3,2,2)$ összege pedig páratlan ($13$).',
    },
    {
      id: 'grb-e-m-6',
      questionTypeBadge: 'Fa fokszámsorozata',
      question: 'Melyik sorozat lehet egy $7$ csúcsú **fa** fokszámsorozata?',
      options: [
        '$(4, 3, 2, 1, 1, 1, 0)$',
        '$(3, 3, 2, 2, 1, 1, 1)$',
        '$(4, 2, 2, 1, 1, 1, 1)$',
        '$(5, 2, 2, 2, 1, 1, 1)$',
      ],
      correctAnswer: 2,
      explanation:
        'Egy $7$ csúcsú fa fokszámsorozatában minden szám $\\ge 1$, és az összegük pontosan $2(7 - 1) = 12$. A $(4,2,2,1,1,1,1)$ összege $12$ és minden tagja pozitív, tehát létezik ilyen fa! Az elsőben $0$ van (nem összefüggő), a második összege $13$, a negyediké $14$.',
    },
    {
      id: 'grb-e-m-7',
      questionTypeBadge: 'Feszítőfa',
      question: 'Egy $12$ csúcsú, összefüggő egyszerű gráfnak $19$ éle van. Pontosan hány élet kell törölni belőle ahhoz, hogy feszítőfát kapjunk?',
      options: ['7', '8', '9', '11'],
      correctAnswer: 1,
      explanation:
        'Egy $12$ csúcsú feszítőfa élszáma $12 - 1 = 11$. A $19$ élből tehát pontosan $19 - 11 = 8$ élet kell (körökből) elhagyni. A 7 a $19 - 12$ téves számolásból, a 11 pedig magának a feszítőfának az élszáma.',
    },
    {
      id: 'grb-e-m-8',
      questionTypeBadge: 'Komplementer gráf',
      question: 'Egy $9$ csúcsú egyszerű $G$ gráfnak $3$ összefüggőségi komponense van. Mit állíthatunk biztosan a $\\overline{G}$ komplementer gráfról?',
      options: [
        '$\\overline{G}$ biztosan összefüggő, és bármely két csúcsa elérhető legfeljebb $2$ lépésben.',
        '$\\overline{G}$ biztosan fa.',
        '$\\overline{G}$ biztosan körmentes.',
        '$\\overline{G}$-nek szintén $3$ komponense van.',
      ],
      correctAnswer: 0,
      explanation:
        'Mivel $G$ nem összefüggő, a klasszikus tétel szerint $\\overline{G}$ biztosan összefüggő: különböző komponensű csúcsok között közvetlen él van $\\overline{G}$-ben, azonos komponensűek pedig egy másik komponensbeli csúcson át $2$ lépésben elérhetők. Fa vagy körmentes viszont nem feltétlenül lesz.',
    },
    {
      id: 'grb-e-m-9',
      questionTypeBadge: 'Fa fokszám-egyenlet',
      question: 'Egy $17$ csúcsú fában minden csúcs foka vagy $1$, vagy $4$. Hány $4$ fokú csúcsa van a fának?',
      options: ['4', '5', '6', '12'],
      correctAnswer: 1,
      explanation:
        'Jelölje az $1$ fokúak számát $x$, a $4$ fokúakét $y$! Ekkor $x + y = 17$, és a fokszámok összege $x + 4y = 2(17 - 1) = 32$. Kivonva az első egyenletet a másodikból: $3y = 15 \\implies y = 5$. A 12 a levelek ($x$) száma!',
    },
    {
      id: 'grb-e-m-10',
      questionTypeBadge: 'Paritás komplementerben',
      question: 'Egy $10$ csúcsú egyszerű $G$ gráfban $6$ páratlan fokú csúcs van. Hány páratlan fokú csúcsa van a $\\overline{G}$ komplementer gráfnak?',
      options: ['6', '3', '4', '5'],
      correctAnswer: 2,
      explanation:
        '10 csúcsú egyszerű gráfban minden $v$ csúcsra $d_G(v) + d_{\\overline{G}}(v) = 9$ (páratlan). Ezért $d_G(v)$ és $d_{\\overline{G}}(v)$ paritása ellentétes! Mivel $G$-ben $6$ páratlan és $10 - 6 = 4$ páros fokú csúcs van, $\\overline{G}$-ben pontosan **4** páratlan fokú csúcs lesz. (A 3 és 5 páratlan, ezért eleve lehetetlen.)',
    },
  ],

  hard: [
    {
      id: 'grb-e-h-1',
      questionTypeBadge: 'Skatulyaelv fordítva',
      question: 'Egy $10$ fős konferencián Béla megkérdezi a másik $9$ résztvevőtől, hány embert ismernek a $10$ fős társaságból, és $9$ különböző számot hall. Hány embert ismerhet maga Béla?',
      options: ['Csak 4-et', 'Csak 5-öt', '4-et vagy 5-öt', '3-at vagy 6-ot'],
      correctAnswer: 2,
      explanation:
        'A $0$ és a $9$ nem szerepelhet egyszerre, így a 9 különböző válasz vagy $\\{1,2,\\dots,9\\}$, vagy $\\{0,1,\\dots,8\\}$. Az első esetben a $9,8,7,6,5$ fokúak ismerik Bélát (fokszáma **5**), a második esetben a $8,7,6,5$ fokúak ismerik Bélát (fokszáma **4**). Mindkét eset megvalósítható!',
    },
    {
      id: 'grb-e-h-2',
      questionTypeBadge: 'Körmentesítés',
      question: 'Egy $15$ csúcsú, $19$ élű egyszerű gráfnak $3$ összefüggőségi komponense van. Legalább hány élet kell törölni belőle, hogy körmentessé (erdővé) váljon?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 2,
      explanation:
        'Egy $15$ csúcsú, $3$ komponensű erdő élszáma $e_{\\text{erdő}} = n - c = 15 - 3 = 12$. Ha körökből törlünk éleket, a komponensek száma nem nő, így pontosan $19 - 12 = 7$ él törlése szükséges és elégséges. (Az 5 az $e = n - 1 = 14$ téves használatából adódik, figyelmen kívül hagyva a 3 komponenst.)',
    },
    {
      id: 'grb-e-h-3',
      questionTypeBadge: 'Összefüggőség feltétele',
      question: 'Mi a legkisebb olyan $d$ szám, amelyre igaz, hogy ha egy $9$ csúcsú egyszerű gráfban minden csúcs fokszáma legalább $d$, akkor a gráf **biztosan összefüggő**?',
      options: ['3', '4', '5', '8'],
      correctAnswer: 1,
      explanation:
        'Ha egy 9 csúcsú egyszerű gráf nem összefüggő, a legkisebb komponense legfeljebb $\\lfloor 9/2 \\rfloor = 4$ csúcsú, így ott minden csúcs foka legfeljebb $4 - 1 = 3$. Ezért $d = 4$ már **biztosan** összefüggővé teszi! A $d = 3$ még nem elég (ellenpélda: $K_4 \\cup K_5$, ahol minden fokszám $\\ge 3$, mégsem összefüggő).',
    },
    {
      id: 'grb-e-h-4',
      questionTypeBadge: 'Fokszámsorozat',
      question: 'Melyik $6$ csúcsú fokszámsorozat **nem** valósítható meg egyszerű gráffal?',
      options: [
        '$(5, 4, 3, 2, 2, 2)$',
        '$(5, 4, 4, 2, 2, 1)$',
        '$(4, 4, 3, 3, 2, 2)$',
        '$(3, 3, 3, 3, 2, 2)$',
      ],
      correctAnswer: 1,
      explanation:
        'A $(5, 4, 4, 2, 2, 1)$ sorozatban az $5$ fokú csúcs mindenkivel össze van kötve, tehát az $1$ fokú csúcsnak más szomszédja már nincs. A két $4$ fokú csúcsnak így a maradék 4 csúcs mindegyikéhez (egymáshoz és a két $2$ fokúhoz is) kapcsolódnia kell – ezáltal a két $2$ fokú csúcs foka legalább $3$ lenne, ami ellentmondás! A másik három sorozat megvalósítható.',
    },
    {
      id: 'grb-e-h-5',
      questionTypeBadge: 'Ramsey-ellenpélda',
      question: 'Miért nem igaz a „kétszínezett $K_n$-ben mindig van egyszínű háromszög” tétel $n = 5$ csúcs esetén?',
      options: [
        'Mert $K_5$ élei felbonthatók két élidegen $5$-hosszúságú körre ($C_5$), amelyek egyikében sincs háromszög.',
        'Mert $K_5$-ben minden csúcs foka páros ($4$), ezért nem alkalmazható a kézfogás-tétel.',
        'Mert $K_5$-nek páratlan számú éle van.',
        'Mert $K_5$ nem összefüggő.',
      ],
      correctAnswer: 0,
      explanation:
        'A $K_5$-nek $10$ éle van: a szabályos ötszög 5 külső oldala (piros $C_5$) és 5 átlója (kék $C_5$) két háromszögmentes részgráfra bontja a teljes gráfot. Így létezik egyszínű háromszög nélküli kétszínezés!',
    },
    {
      id: 'grb-e-h-6',
      questionTypeBadge: 'Kör létezése',
      question: 'Egy $n \\ge 3$ csúcsú egyszerű gráfban minden csúcs fokszáma legalább $2$. Melyik állítás **biztosan igaz**?',
      options: [
        'A gráf biztosan összefüggő.',
        'A gráf biztosan tartalmaz kört.',
        'A gráfnak pontosan $n$ éle van.',
        'A gráfban van legalább két levél.',
      ],
      correctAnswer: 1,
      explanation:
        'Ha a gráf körmentes (erdő) lenne, éleinek száma legfeljebb $n - 1$, így fokszámösszege legfeljebb $2n - 2$ lenne – ez ellentmond annak, hogy $\\sum d(v) \\ge 2n$. Tehát biztosan tartalmaz kört! Összefüggő nem biztos (pl. két különálló $C_3$), élszáma lehet nagyobb $n$-nél (pl. $K_n$), és levele ($1$ fokú csúcsa) biztosan nincs.',
    },
    {
      id: 'grb-e-h-7',
      questionTypeBadge: 'Útgráf jellemzése',
      question: 'Egy $11$ csúcsú fában pontosan $2$ levél van. Hány $2$ fokú csúcsa van ennek a fának?',
      options: ['8', '9', '10', 'Nem határozható meg egyértelműen'],
      correctAnswer: 1,
      explanation:
        'A 11 csúcsú fa fokszámainak összege $2(11 - 1) = 20$. A két levél összege $1 + 1 = 2$, így a maradék $9$ csúcs fokszámösszege $18$. Mivel ezek nem levelek, mindegyikük foka legalább $2$, tehát $9$ darab legalább $2$-es szám összege csak úgy lehet $18$, ha **mind a 9 csúcs foka pontosan 2** (a fa egy $P_{11}$ útgráf).',
    },
    {
      id: 'grb-e-h-8',
      questionTypeBadge: 'Feltételek szerepe',
      question: 'Ha elhagyjuk az „egyszerű gráf” feltételt és megengedünk többszörös éleket (hurokél nélkül), melyik állítás marad **továbbra is mindig igaz**?',
      options: [
        'A páratlan fokú csúcsok száma páros.',
        'Minden $n \\ge 2$ csúcsú gráfban van két azonos fokszámú csúcs.',
        'Minden csúcs fokszáma legfeljebb $n - 1$.',
        'A gráfnak legfeljebb $\\binom{n}{2}$ éle van.',
      ],
      correctAnswer: 0,
      explanation:
        'Minden egyes élnek többszörös élek esetén is pontosan $2$ végpontja van, így a kézfogás-tétel ($\\sum d = 2e$) és a páratlan fokú csúcsok párossága érvényben marad! Ezzel szemben többszörös élekkel a fokszám meghaladhatja az $n - 1$-et, az élszám a $\\binom{n}{2}$-t, és 3 csúcson $(3, 2, 1)$ csupa különböző fokszám is megvalósítható.',
    },
    {
      id: 'grb-e-h-9',
      questionTypeBadge: 'Élszám és összefüggőség',
      question: 'Egy $8$ csúcsú egyszerű gráfnak $22$ éle van. Biztosan összefüggő-e ez a gráf?',
      options: [
        'Igen, mert egy nem összefüggő $8$ csúcsú egyszerű gráfnak legfeljebb $21$ éle lehet.',
        'Nem biztos, mert a $K_1 \\cup K_7$ gráfnak pontosan $22$ éle van.',
        'Nem biztos, mert összefüggőséghez legalább $28$ él szükséges.',
        'Igen, mert minden $7$-nél több élű $8$ csúcsú gráf összefüggő.',
      ],
      correctAnswer: 0,
      explanation:
        'Egy nem összefüggő $8$ csúcsú egyszerű gráfnak akkor van a legtöbb éle, ha egy $1$ és egy $7$ csúcsú teljes gráfra ($K_1 \\cup K_7$) esik szét: ekkor $\\binom{7}{2} = 21$ éle van. Mivel $22 > 21$, a gráf **biztosan összefüggő**! A negyedik válasz hamis, mert pl. $K_1 \\cup K_7$ (21 él > 7) még nem összefüggő.',
    },
    {
      id: 'grb-e-h-10',
      questionTypeBadge: 'Levelek minimuma',
      question: 'Egy $10$ csúcsú fában az egyik csúcs fokszáma $6$. Legalább hány levele ($1$ fokú csúcsa) van biztosan ennek a fának?',
      options: ['2', '5', '6', '7'],
      correctAnswer: 2,
      explanation:
        'A $6$ fokú csúcsból $6$ különböző irányba (részfába) indul él, és mind a $6$ elágazásnak legalább egy-egy levélben kell végződnie (képlettel: $L = 2 + \\sum_{d(v) \\ge 3}(d(v)-2) \\ge 2 + (6 - 2) = 6$). A 6 el is érhető (3 darab 1 élű és 3 darab 2 élű ággal), így a minimum pontosan **6**.',
    },
  ],

  cheatSheets: [
    {
      title: 'Alaptételek és paritás',
      items: [
        '**Kézfogás-tétel:** $\\sum_{v \\in V} d(v) = 2e$ (minden él $2$ élvéget ad).',
        '**Páratlan csúcsok:** A páratlan fokú csúcsok száma mindig **páros** ($0, 2, 4, \\dots$).',
        '**Két azonos fokszám:** $n \\ge 2$ egyszerű gráfban $0$ és $n-1$ nem fordulhat elő egyszerre ⇒ legfeljebb $n-1$ skatulya $n$ csúcsra ⇒ skatulyaelv.',
      ],
    },
    {
      title: 'Fák és erdők bizonyításai',
      items: [
        '**Levél létezése:** Minden $n \\ge 2$ csúcsú fában van legalább $2$ levél (a leghosszabb út végpontjai).',
        '**Élszám:** $n$ csúcsú fa élszáma $e = n - 1$ (teljes indukció: levél elhagyásakor összefüggő és körmentes marad!).',
        '**Erdő ($c$ komponens):** $e = n - c$.',
        '**Ekvivalenciák:** Összefüggő + körmentes $\\iff$ összefüggő + $n-1$ él $\\iff$ körmentes + $n-1$ él.',
      ],
    },
    {
      title: 'Klasszikus bizonyítások és fokszámsorozat',
      items: [
        '**$G$ vagy $\\overline{G}$ összefüggő:** Ha $G$ nem összefüggő, $\\overline{G}$-ben minden két csúcs elérhető legfeljebb $2$ lépésben.',
        '**Ramsey $R(3,3) = 6$:** Kétszínű $K_6$-ban $v_1$-ből $\\ge 3$ egyszínű él indul ⇒ mindig van egyszínű háromszög ($K_5$-re még nem igaz: két $C_5$).',
        '**Fa fokszámsorozat:** $d_i \\ge 1$ és $\\sum d_i = 2(n-1)$ szükséges és elégséges.',
      ],
    },
  ],
};
