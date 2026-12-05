import type { PracticeQuizSet } from '../../../../types';
import {
  CompassDisplacementFigure,
  GridPathFigure,
  ShortestPathsGridFigure,
} from '../figures';

/**
 * 6.1 Tájékozódás négyzethálón, helymeghatározás – gyakorló kvíz a 8. osztályosoknak (9. évfolyamra felvételi, '9-osztaly').
 * Relatív elmozdulások összevonása, nettó elmozdulás vs. megtett út, Pascal-rácsos útszámlálás akadályokkal, sakktábla-logika, átmenet a koordináta-rendszerbe.
 */
export const negyzetaloQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'nh8-e-1',
      question: `Egy robot a négyzethálón végrehajtja a következő lépéseket: **$5$ jobbra, $2$ fel, $8$ balra, $1$ fel**. Mi a robot **eredő (nettó) elmozdulása**?`,
      options: [
        '$3$ balra, $3$ fel',
        '$3$ jobbra, $3$ fel',
        '$13$ balra, $3$ fel',
        '$3$ balra, $1$ fel',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $+5 - 8 = -3$, vagyis **$3$ balra**. Függőlegesen: $+2 + 1 = +3$, vagyis **$3$ fel**.`,
      questionTypeBadge: 'Elmozdulás összevonása',
    },
    {
      id: 'nh8-e-2',
      question: `Egy bábu lépései sorban: **$6$ jobbra, $4$ fel, $2$ balra, $4$ le**. Mekkora az **összes megtett út**, és hány rácslépésre van a végpont a starttól?`,
      options: [
        'Összes út: $16$ lépés; távolság: $4$ lépés',
        'Összes út: $4$ lépés; távolság: $16$ lépés',
        'Összes út: $16$ lépés; távolság: $8$ lépés',
        'Összes út: $12$ lépés; távolság: $4$ lépés',
      ],
      correctAnswer: 0,
      explanation: `Összes megtett út: $6 + 4 + 2 + 4 = \\mathbf{16}$ lépés. Az eredő elmozdulás: $+6 - 2 = 4$ jobbra, $+4 - 4 = 0$ függőlegesen, így a távolság **$4$ lépés**.`,
      questionTypeBadge: 'Megtett út vs. eredő',
    },
    {
      id: 'nh8-e-3',
      question: `Az ábrán látható négy egymást követő elmozdulás összevonása után mennyi lesz az **eredő elmozdulás**?`,
      options: [
        '$4$ jobbra, $3$ fel',
        '$10$ jobbra, $7$ fel',
        '$4$ balra, $3$ fel',
        '$4$ jobbra, $3$ le',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $+7 - 3 = +4$ ($4$ jobbra). Függőlegesen: $+5 - 2 = +3$ ($3$ fel).`,
      questionTypeBadge: 'Elmozdulás összevonása',
      figure: (
        <CompassDisplacementFigure
          mode="displacement"
          steps={[
            { label: '+7 jobbra', tone: 'indigo' },
            { label: '−3 balra', tone: 'rose' },
            { label: '+5 fel', tone: 'emerald' },
            { label: '−2 le', tone: 'amber' },
          ]}
          hideNet
          ariaLabel="Négy egymást követő elmozdulási szakasz összevonása"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'nh8-e-4',
      question: `Ha a $(0; 0)$ kezdőpontból **balra** és **lefelé** lépő elmozdulásokat negatív előjellel írjuk le, melyik számpár adja meg a *„$4$ balra, $3$ le”* elmozdulás végpontját?`,
      options: ['$(4; -3)$', '$(-4; 3)$', '$(-4; -3)$', '$(-3; -4)$'],
      correctAnswer: 2,
      explanation: `Az első koordináta a vízszintes ($4$ balra $\\to -4$), a második a függőleges ($3$ le $\\to -3$), így a végpont **$(-4; -3)$**.`,
      questionTypeBadge: 'Előjeles jelölés',
    },
    {
      id: 'nh8-e-5',
      question: `Egy $3 \\times 1$-es rácson ($0 \\le x \\le 3$, $0 \\le y \\le 1$) hány különböző legrövidebb út vezet $(0; 0)$-ból $(3; 1)$-be csak **jobbra és felfelé** lépve?`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 1,
      explanation: `A $4$ lépésből pontosan $1$ lépés felfelé történik (az $1$., $2$., $3$. vagy $4$. lépésként): $\\text{FJJJ}, \\text{JFJJ}, \\text{JJFJ}, \\text{JJJF}$ — összesen **$4$** út.`,
      questionTypeBadge: 'Utak számlálása',
    },
    {
      id: 'nh8-e-6',
      question: `A **$(-2; 5)$** pontból indulva lépünk **$6$-ot jobbra** és **$8$-at le**. Melyik pontba érkezünk?`,
      options: ['$(4; -3)$', '$(-8; -3)$', '$(4; 13)$', '$(-4; -3)$'],
      correctAnswer: 0,
      explanation: `Első koordináta: $-2 + 6 = 4$. Második koordináta: $5 - 8 = -3$. A célpont **$(4; -3)$**.`,
      questionTypeBadge: 'Relatív elmozdulás',
    },
    {
      id: 'nh8-e-7',
      question: `Egy sakk-huszár egy $8 \\times 8$-as sakktábla **sötét** mezőjén áll. **Legkorábban hány** huszárlépés múlva állhat ismét egy **sötét** mezőn (nem feltétlenül ugyanazon)?`,
      options: [
        '$1$ lépés múlva',
        '$2$ lépés múlva',
        '$3$ lépés múlva',
        'Soha nem állhat sötét mezőn',
      ],
      correctAnswer: 1,
      explanation: `A huszár minden egyes lépésével $2 + 1 = 3$ (páratlan) távolságot vált, ezért minden lépésben **színt vált**. Sötétből világosra, majd a **2. lépéssel** újra sötét mezőre juthat.`,
      questionTypeBadge: 'Sakktábla-paritás',
    },
    {
      id: 'nh8-e-8',
      question: `Egy $2 \\times 2$-es rács bal alsó sarkából $(0; 0)$ a jobb felsőbe $(2; 2)$ csak **jobbra és felfelé** lépve hány különböző legrövidebb út vezet, ha a **középső $(1; 1)$ csomópont le van zárva**?`,
      options: ['$1$', '$2$', '$4$', '$6$'],
      correctAnswer: 1,
      explanation: `Ha $(1; 1) = 0$, akkor csak a külső peremeken mehetünk végig: $(0; 0) \\to (0; 2) \\to (2; 2)$ és $(0; 0) \\to (2; 0) \\to (2; 2)$, vagyis **$2$** út.`,
      questionTypeBadge: 'Akadályos útszámlálás',
    },
    {
      id: 'nh8-e-9',
      question: `Ha egy drón a $(3; -2)$ pontból elrepül a $(-1; 4)$ pontba, milyen elmozdulást tett meg?`,
      options: [
        '$4$ balra, $6$ fel',
        '$4$ jobbra, $6$ fel',
        '$2$ balra, $2$ fel',
        '$4$ balra, $2$ fel',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $-1 - 3 = -4$ ($4$ balra). Függőlegesen: $4 - (-2) = +6$ ($6$ fel).`,
      questionTypeBadge: 'Elmozdulás számítása',
    },
    {
      id: 'nh8-e-10',
      question: `Melyik állítás igaz a **Pascal-rácsos** útszámlálásra, ha csak jobbra és felfelé léphetünk?`,
      options: [
        'Minden csomópont értéke a bal oldali és az alsó szomszédjának szorzata',
        'Minden csomópont értéke a bal oldali és az alsó szomszédjának összege',
        'A lezárt csomópontokba $1$-est írunk',
        'Az alsó sorba mindig növekvő számokat ($1, 2, 3\\dots$) írunk',
      ],
      correctAnswer: 1,
      explanation: `Minden csomópontba vagy balról, vagy alulról érkezhetünk, ezért az odavezető utak száma a két szomszédos csomópont értékének **összege** (a lezárt csomópontok értéke $0$).`,
      questionTypeBadge: 'Pascal-módszer',
    },
  ],
  medium: [
    {
      id: 'nh8-m-1',
      question: `Az ábrán látható $3 \\times 2$-es rácson hány különböző legrövidebb útvonal vezet $S$-ből $C$-be, ha minden lépésben csak **jobbra vagy felfelé** haladhatunk?`,
      options: ['$6$', '$8$', '$10$', '$12$'],
      correctAnswer: 2,
      explanation: `Pascal-összeadással soronként: alsó sor $1, 1, 1, 1$; középső sor $1, 2, 3, 4$; felső sor $1, 3, 6, \\mathbf{10}$. Összesen **$10$** különböző út.`,
      questionTypeBadge: 'Pascal-rács',
      figure: (
        <ShortestPathsGridFigure
          cols={3}
          rows={2}
          counts={{ '0,0': 1, '3,2': '?' }}
          ariaLabel="3x2-es rács útszámláláshoz S és C ponttal"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'nh8-m-2',
      question: `Egy robot **négyszer egymás után** végrehajtja a *„$3$ jobbra, $1$ fel, $1$ balra”* ciklust a $(0; 0)$ pontból indulva. Hol áll a $4$. ciklus végén, és hány lépést tett meg összesen?`,
      options: [
        '$(8; 4)$, összesen $20$ lépés',
        '$(12; 4)$, összesen $20$ lépés',
        '$(8; 4)$, összesen $12$ lépés',
        '$(4; 8)$, összesen $20$ lépés',
      ],
      correctAnswer: 0,
      explanation: `Egy ciklus nettó elmozdulása: $3 - 1 = 2$ jobbra és $1$ fel; hossza $3 + 1 + 1 = 5$ lépés. $4$ ciklus után a hely: $(4 \\cdot 2; 4 \\cdot 1) = \\mathbf{(8; 4)}$, a megtett út $4 \\cdot 5 = \\mathbf{20}$ lépés.`,
      questionTypeBadge: 'Ismétlődő parancs',
    },
    {
      id: 'nh8-m-3',
      question: `Az ábrán látható $3 \\times 3$-as rácson a **$(1; 1)$** csomópont le van zárva. Hány különböző legrövidebb út vezet $S$-ből $C$-be csak **jobbra és felfelé** lépve?`,
      options: ['$6$', '$8$', '$10$', '$12$'],
      correctAnswer: 1,
      explanation: `Írjuk be a Pascal-számokat $(1; 1) = 0$-val: $r=0$: $1, 1, 1, 1$; $r=1$: $1, 0, 1, 2$; $r=2$: $1, 1, 2, 4$; $r=3$: $1, 2, 4, \\mathbf{8}$. Tehát **$8$** út vezet $S$-ből $C$-be.`,
      questionTypeBadge: 'Akadályos Pascal-rács',
      figure: (
        <ShortestPathsGridFigure
          cols={3}
          rows={3}
          blockedNodes={[[1, 1]]}
          hideCounts
          ariaLabel="3x3-as rács egy lezárt csomóponttal"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'nh8-m-4',
      question: `Egy sakk-huszár az **$A1$** mezőről indul (szabályos L-ugrásokkal a $8 \\times 8$-as táblán belül). **Legkevesebb hány** huszárlépéssel juthat el a **$C3$** mezőre?`,
      options: ['$2$ lépéssel', '$3$ lépéssel', '$4$ lépéssel', '$5$ lépéssel'],
      correctAnswer: 2,
      explanation: `$A1$ és $C3$ is sötét mező, ezért páratlan ($1$ vagy $3$) lépéssel nem érhető el. $2$ huszárlépéssel $(+2; +2)$ elmozdulás nem hozható ki (ellenőrizhető: $A1$-ből $1$ lépésre $C2$ és $B3$ van, ahonnan $C3$ nincs ugrásra). $4$ lépésből viszont elérhető: pl. $A1 \\to C2 \\to A3 \\to B5 \\to C3$.`,
      questionTypeBadge: 'Huszárvándorlás',
    },
    {
      id: 'nh8-m-5',
      question: `Egy négyzethálón a $(0; 0)$ pontból az $(5; 3)$ pontba szeretnénk eljutni csak **jobbra és felfelé** lépve úgy, hogy **kötelezően áthaladjunk a $(2; 1)$ ponton**. Hány ilyen legrövidebb útvonal van?`,
      options: ['$13$', '$20$', '$30$', '$56$'],
      correctAnswer: 2,
      explanation: `$(0; 0)$-ból $(2; 1)$-be $3$ út vezet ($\\text{JJF}, \\text{JFJ}, \\text{FJJ}$). $(2; 1)$-ből $(5; 3)$-ba ($3 \\times 2$-es rács) $10$ út vezet. A szorzási szabály alapján: $3 \\cdot 10 = \\mathbf{30}$ út.`,
      questionTypeBadge: 'Kötelező köztes pont',
    },
    {
      id: 'nh8-m-6',
      question: `Az $A(-3; 2)$ pontból melyik elmozdulással jutunk át a $B(4; -1)$ pontba?`,
      options: [
        '$7$ jobbra, $3$ le',
        '$1$ jobbra, $1$ fel',
        '$7$ balra, $3$ fel',
        '$7$ jobbra, $1$ le',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $4 - (-3) = +7$ ($7$ jobbra). Függőlegesen: $-1 - 2 = -3$ ($3$ le).`,
      questionTypeBadge: 'Elmozdulás két pont között',
    },
    {
      id: 'nh8-m-7',
      question: `Egy robot az alábbi parancsokat hajtja végre: **$4$ É, $3$ K, $6$ D, $5$ Ny, $2$ É, $2$ K**. Milyen messze van a kiindulópontjától rácslépésben a séta végén?`,
      options: [
        '$0$ lépésre (visszatért a startpontra)',
        '$2$ lépésre',
        '$4$ lépésre',
        '$6$ lépésre',
      ],
      correctAnswer: 0,
      explanation: `É–D irányban: $+4 - 6 + 2 = 0$. K–Ny irányban: $+3 - 5 + 2 = 0$. Mindkét irányban $0$ az eredő, tehát **visszatért a startpontra** ($0$ lépésre van).`,
      questionTypeBadge: 'Eredő elmozdulás',
    },
    {
      id: 'nh8-m-8',
      question: `Az ábrán látható $3 \\times 3$-as rácson **két** csomópont, a $(2; 1)$ és az $(1; 2)$ le van zárva. Hány különböző legrövidebb út vezet $S$-ből $C$-be csak **jobbra és felfelé** lépve?`,
      options: ['$2$', '$4$', '$6$', '$8$'],
      correctAnswer: 0,
      explanation: `Mivel $(2; 1) = 0$ és $(1; 2) = 0$, a középső $(2; 2)$ csomópont értéke is $0 + 0 = 0$ lesz! Így az egyik út a legfelső szélén ($S \\to (0;3) \\to C$), a másik a legalsó szélén ($S \\to (3;0) \\to C$) vezet — összesen **$2$** út.`,
      questionTypeBadge: 'Akadályos Pascal-rács',
      figure: (
        <ShortestPathsGridFigure
          cols={3}
          rows={3}
          blockedNodes={[
            [2, 1],
            [1, 2],
          ]}
          hideCounts
          ariaLabel="3x3-as rács két szimmetrikus lezárt csomóponttal"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'nh8-m-9',
      question: `Egy drón az $S(1; 2)$ pontból elmozdul a $T$ pontba $(-4; +5)$ lépéssel ($4$ balra, $5$ fel), majd onnan az $U$ pontba $(+7; -3)$ lépéssel. Mik az $U$ pont koordinátái, és merre van $S$-hez képest?`,
      options: [
        '$U(4; 4)$, amely $S$-től $3$ jobbra és $2$ fel van',
        '$U(4; 4)$, amely $S$-től $11$ jobbra és $8$ fel van',
        '$U(-3; 7)$, amely $S$-től $4$ balra és $5$ fel van',
        '$U(3; 2)$, amely $S$-től $2$ jobbra és $0$ fel van',
      ],
      correctAnswer: 0,
      explanation: `Összevont elmozdulás $S$-től: $(-4 + 7; +5 - 3) = (+3; +2)$, vagyis **$3$ jobbra és $2$ fel**. Így $U = (1 + 3; 2 + 2) = \\mathbf{(4; 4)}$.`,
      questionTypeBadge: 'Összetett elmozdulás',
    },
    {
      id: 'nh8-m-10',
      question: `Egy sakk-bástya az $A1$ mezőről pontosan **két** lépéssel (vagyis egy köztes megállással) szeretne eljutni a $H8$ mezőre (a köztes mező nem lehet $A1$ vagy $H8$). Hány különböző ilyen **kétlépéses** útvonala van?`,
      options: ['$2$ útvonal', '$7$ útvonal', '$14$ útvonal', '$49$ útvonal'],
      correctAnswer: 0,
      explanation: `Az $A1$-ből egyetlen lépéssel az $A$ oszlopba vagy az $1$. sorba léphet; ahonnan $1$ lépéssel $H8$-ba jut, az vagy a $8$. sor, vagy a $H$ oszlop. A két feltétel metszése csak az **$A8$** és a **$H1$** mező — tehát **$2$ útvonal** létezik.`,
      questionTypeBadge: 'Bástya-útvonalak',
    },
  ],
  hard: [
    {
      id: 'nh8-h-1',
      question: `Az ábrán látható $4 \\times 3$-as rácson a **$(2; 1)$** és a **$(2; 2)$** csomópontok le vannak zárva. Hány különböző legrövidebb útvonal vezet $S$-ből $C$-be csak **jobbra és felfelé** lépve?`,
      options: ['$6$', '$8$', '$10$', '$12$'],
      correctAnswer: 1,
      explanation: `A $2$. oszlopban csak $(2; 0)$ és $(2; 3)$ járható át! 1) $(2; 0)$-n át: $S \\to (2; 0)$ $1$ út, majd $(2; 0) \\to (3; 0) \\to C$ ($1 \\times 3$-as rács) $4$ út $\\implies 1 \\cdot 4 = 4$. 2) $(2; 3)$-on át: $S \\to (1; 3)$ ($1 \\times 3$-as rács) $4$ út, majd $(1; 3) \\to (2; 3) \\to C$ $1$ út $\\implies 4 \\cdot 1 = 4$. Összesen $4 + 4 = \\mathbf{8}$ út.`,
      questionTypeBadge: 'Akadályos Pascal-rács',
      figure: (
        <ShortestPathsGridFigure
          cols={4}
          rows={3}
          blockedNodes={[
            [2, 1],
            [2, 2],
          ]}
          hideCounts
          ariaLabel="4x3-as rács két egymás feletti lezárt csomóponttal"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'nh8-h-2',
      question: `Egy $4 \\times 4$-es rácson ($0 \\le x \\le 4$, $0 \\le y \\le 4$) az összes legrövidebb út száma $(0; 0)$-ból $(4; 4)$-be $70$. Hány legrövidebb út **marad**, ha a **$(1; 1)$** csomópontot lezárjuk?`,
      options: ['$30$ út marad', '$40$ út marad', '$50$ út marad', '$35$ út marad'],
      correctAnswer: 0,
      explanation: `Számoljuk meg a $(1; 1)$-en áthaladó utakat: $(0; 0) \\to (1; 1)$ ($2$ út) és $(1; 1) \\to (4; 4)$ ($3 \\times 3$-as rács, $20$ út), vagyis $2 \\cdot 20 = 40$ út tiltott. Marad $70 - 40 = \\mathbf{30}$ út.`,
      questionTypeBadge: 'Komplementer számolás',
    },
    {
      id: 'nh8-h-3',
      question: `Egy robot egy ismétlődő parancsot futtat: minden körben lép **$3$-at jobbra, $2$-t fel, $1$-et balra, $4$-et le**. A $(2; 10)$ pontból indulva **hányadik kör végén** lesz először negatív a második koordinátája?`,
      options: [
        'Az $5$. kör végén',
        'A $6$. kör végén',
        'A $4$. kör végén',
        'A $7$. kör végén',
      ],
      correctAnswer: 1,
      explanation: `Egy kör függőleges elmozdulása: $+2 - 4 = -2$. Az $5$. kör végén a második koordináta $10 - 5 \\cdot 2 = 0$ (még nem negatív!), így a **6. kör végén** ($0 - 2 = -2$) lesz először negatív.`,
      questionTypeBadge: 'Ciklikus elmozdulás',
    },
    {
      id: 'nh8-h-4',
      question: `Egy $4 \\times 3$-as rácson ($(0; 0)$-ból $(4; 3)$-ba csak jobbra és felfelé lépve) hány olyan legrövidebb út van, amely **áthalad a $(2; 1)$ ponton, DE kikerüli a $(3; 2)$ pontot**?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 1,
      explanation: `$(0; 0) \\to (2; 1)$ ($2 \\times 1$-es rács): $3$ út. $(2; 1) \\to (4; 3)$ ($2 \\times 2$-es rács a középső $(3; 2)$ pont nélkül): $2$ út. Összesen $3 \\cdot 2 = \\mathbf{6}$ út.`,
      questionTypeBadge: 'Feltételes útszámlálás',
    },
    {
      id: 'nh8-h-5',
      question: `Két bábu egyszerre indul: az első az $A(1; 1)$ pontból másodpercenként **$1$-et jobbra és $1$-et fel** lép, a második a $B(9; 1)$ pontból másodpercenként **$1$-et balra és $1$-et fel** lép. Hány másodperc múlva és melyik pontban találkoznak?`,
      options: [
        '$4$ másodperc múlva az $(5; 5)$ pontban',
        '$5$ másodperc múlva a $(6; 6)$ pontban',
        '$4$ másodperc múlva a $(4; 5)$ pontban',
        '$3$ másodperc múlva a $(4; 4)$ pontban',
      ],
      correctAnswer: 0,
      explanation: `$t$ másodperc múlva az első helye $(1 + t; 1 + t)$, a másodiké $(9 - t; 1 + t)$. Egyenlőség: $1 + t = 9 - t \\implies 2t = 8 \\implies t = \\mathbf{4}$ másodperc, a találkozási pont **$(5; 5)$**.`,
      questionTypeBadge: 'Mozgás rácson',
    },
    {
      id: 'nh8-h-6',
      question: `Az ábrán látható kék útvonalon $S$-ből a kérdőjelig haladva mennyi az **összes megtett út** és mekkora a start és a cél közötti **legrövidebb rácsút** hossza?`,
      options: [
        'Összes út: $12$ lépés; legrövidebb út: $4$ lépés',
        'Összes út: $10$ lépés; legrövidebb út: $4$ lépés',
        'Összes út: $12$ lépés; legrövidebb út: $6$ lépés',
        'Összes út: $14$ lépés; legrövidebb út: $2$ lépés',
      ],
      correctAnswer: 0,
      explanation: `Az útvonal szakaszai sorban: $3$ jobbra $+$ $2$ fel $+$ $2$ balra $+$ $3$ le $+$ $2$ jobbra $= \\mathbf{12}$ lépés. Az eredő elmozdulás: $3 - 2 + 2 = 3$ jobbra és $2 - 3 = -1$ ($1$ le), így a legrövidebb távolság $3 + 1 = \\mathbf{4}$ lépés.`,
      questionTypeBadge: 'Útvonal elemzése',
      figure: (
        <GridPathFigure
          cols={5}
          rows={4}
          start={{ c: 1, r: 2, label: 'S' }}
          end={{ c: 4, r: 1, isQuestion: true }}
          paths={[
            {
              nodes: [
                [1, 2],
                [4, 2],
                [4, 4],
                [2, 4],
                [2, 1],
                [4, 1],
              ],
              tone: 'indigo',
              showArrows: true,
            },
          ]}
          ariaLabel="Többszakaszos kék útvonal az S ponttól a kérdőjelig"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'nh8-h-7',
      question: `Egy $8 \\times 8$-as sakktábla $A1$ és $H8$ mezőjén egy-egy bástya áll. Mindkettő tesz **egyetlen** lépést úgy, hogy **ugyanarra** a mezőre érkeznek (és egyikük sem marad helyben). Hány ilyen közös érkezési mező létezik?`,
      options: ['$2$ mező ($A8$ és $H1$)', '$4$ mező', '$8$ mező', '$14$ mező'],
      correctAnswer: 0,
      explanation: `Az $A1$-en álló bástya csak az $A$ oszlopba vagy az $1$. sorba léphet; a $H8$-on álló csak a $H$ oszlopba vagy a $8$. sorba. A két halmaznak pontosan $2$ közös mezője van: az **$A8$** és a **$H1$**.`,
      questionTypeBadge: 'Sakktábla-metszéspont',
    },
    {
      id: 'nh8-h-8',
      question: `Egy $3 \\times 2$-es rácson $(0; 0)$-ból $(3; 2)$-be haladunk csak jobbra és felfelé. Hány olyan legrövidebb út létezik, amelyben **nincs két egymást követő „fel” lépés**?`,
      options: ['$4$', '$6$', '$8$', '$10$'],
      correctAnswer: 1,
      explanation: `A $3$ „jobbra” (J) lépés $4$ helyet nyit meg a $2$ „fel” (F) lépés számára (elöl, közöttük vagy hátul): $\\_\\,J\\,\\_\\,J\\,\\_\\,J\\,\\_$. A $4$ helyből $2$-t $\\binom{4}{2} = \\mathbf{6}$-féleképpen választhatunk ki.`,
      questionTypeBadge: 'Feltételes sorozatok',
    },
    {
      id: 'nh8-h-9',
      question: `Egy $5 \\times 3$-as rácson ($0 \\le x \\le 5$, $0 \\le y \\le 3$) hány olyan legrövidebb út vezet $(0; 0)$-ból $(5; 3)$-ba, amelynek az **első lépése felfelé**, az **utolsó lépése pedig jobbra** irányul?`,
      options: ['$10$', '$15$', '$20$', '$28$'],
      correctAnswer: 1,
      explanation: `Az első lépés után a $(0; 1)$ pontban vagyunk, és az utolsó lépés előtt a $(4; 3)$ pontba kell érnünk. Közöttük egy $4 \\times 2$-es rács van ($4$ jobbra, $2$ fel $= 6$ lépés): ennek az útjai száma $\\binom{6}{2} = \\frac{6 \\cdot 5}{2} = \\mathbf{15}$.`,
      questionTypeBadge: 'Kötött végű utak',
    },
    {
      id: 'nh8-h-10',
      question: `Egy $4 \\times 4$-es táblán az **$A1$** mezőn áll egy bábu, amely minden lépésben csak $1$-et jobbra vagy $1$-et fel léphet szomszédos mezőre. Hány lépésből áll az útja a **$C3$** mezőre, és hány különböző úton érhet oda, ha a **$B2$** mező le van zárva?`,
      options: [
        '$4$ lépés, $2$ különböző út',
        '$4$ lépés, $6$ különböző út',
        '$5$ lépés, $2$ különböző út',
        '$4$ lépés, $4$ különböző út',
      ],
      correctAnswer: 0,
      explanation: `$A1$-ből $C3$-ba $2$ jobbra $+$ $2$ fel $= \\mathbf{4}$ lépés az út. A $B2$ akadály miatt csak a széleken haladhat: $A1 \\to A2 \\to A3 \\to B3 \\to C3$ és $A1 \\to B1 \\to C1 \\to C2 \\to C3$ — vagyis **$2$ különböző út**.`,
      questionTypeBadge: 'Táblázat és akadály',
    },
  ],
  cheatSheets: [
    {
      title: 'Megtett út és eredő elmozdulás',
      items: [
        '**Összes megtett út:** minden szakasz hosszának összege (mindig pozitív számok összege).',
        '**Eredő elmozdulás:** a vízszintes ($+$ jobbra, $-$ balra) és függőleges ($+$ fel, $-$ le) lépések előjeles összege.',
        'Ha egy lépéssorozatban mindkét irány összege $0$, visszatértünk a kiindulópontra!',
      ],
    },
    {
      title: 'Legrövidebb utak száma (Pascal-rács)',
      items: [
        'Csak jobbra és felfelé lépve: kezdőpont $= 1$, minden csomópont $=$ bal oldali $+$ alsó szomszéd.',
        'Lezárt (akadályozott) csomópont értéke mindig **$0$**!',
        'Köztes $P$ ponton átvezető utak száma: $\\text{utak}(S \\to P) \\cdot \\text{utak}(P \\to C)$.',
      ],
    },
    {
      title: 'Sakktábla-paritás és koordináta-átmenet',
      items: [
        'A huszár minden lépéssel mezőszínt vált ($2 + 1 = 3$ páratlan), így azonos színre csak **páros** számú lépéssel érhet.',
        'A negatív előjeles lépések ($-$ balra, $-$ le) vezetnek át közvetlenül a következő lecke derékszögű koordináta-rendszerébe!',
      ],
    },
  ],
};
