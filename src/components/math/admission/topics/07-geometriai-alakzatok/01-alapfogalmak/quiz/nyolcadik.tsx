import type { PracticeQuizSet } from '../../../../types';
import {
  CollinearPointsFigure,
  LocusBandsFigure,
  ParallelDistanceFigure,
  ParallelPerpendicularGridFigure,
} from '../figures';

/**
 * 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges – 8. osztályos kvíz ('9-osztaly').
 * Jelölések, egyenes pontjai által meghatározott szakaszok/félegyenesek, párhuzamosok távolsága, egyszerű ponthalmazok.
 */
export const alapfogalmakQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'galap8-e-1',
      question: `Az $e$ egyenesen felvettünk **$5$ különböző pontot**. Hány különböző **szakasz** határozható meg e pontokkal?`,
      options: ['$5$', '$8$', '$10$', '$20$'],
      correctAnswer: 2,
      explanation: `Az egyenesen fekvő $n = 5$ pont által meghatározott szakaszok száma: $\\frac{5 \\cdot 4}{2} = \\mathbf{10}$.`,
      questionTypeBadge: 'Szakaszok számolása',
      figure: (
        <CollinearPointsFigure
          labels={['A', 'B', 'C', 'D', 'E']}
          lineName="e"
          ariaLabel="Öt különböző pont az e egyenesen"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'galap8-e-2',
      question: `Az $f$ egyenesen **$7$ különböző pontot** jelöltünk ki. Hány különböző **félegyenes** indul ki ezekből a pontokból az $f$ egyenesen?`,
      options: ['$7$', '$14$', '$21$', '$42$'],
      correctAnswer: 1,
      explanation: `Minden pont két irányba (balra és jobbra) indít egy-egy félegyenest az $f$ egyenes mentén, így $2 \\cdot 7 = \\mathbf{14}$ félegyenes jön létre.`,
      questionTypeBadge: 'Félegyenesek',
    },
    {
      id: 'galap8-e-3',
      question: `Milyen ponthalmazt alkotnak a síkon azok a $P$ pontok, amelyek egy adott $e$ egyenestől pontosan **$3\\text{ cm}$ távolságra** vannak?`,
      options: [
        'Egyetlen, $e$-vel párhuzamos egyenest',
        'Két, az $e$ egyenessel párhuzamos egyenest (az $e$ két oldalán)',
        'Egy $3\\text{ cm}$ sugarú kört',
        'Egy $e$-re merőleges egyenest',
      ],
      correctAnswer: 1,
      explanation: `Az egyenes mindkét oldalán mérhetünk $3\\text{ cm}$-es merőleges távolságot, ezért a ponthalmaz **két, az $e$-vel párhuzamos egyenes**.`,
      questionTypeBadge: 'Ponthalmazok',
      figure: (
        <LocusBandsFigure
          mode="parallel-band"
          dLabel="3 cm"
          quizPromptMode={true}
          ariaLabel="Az e egyenes és tőle 3 cm távolságra megjelölt kérdőjel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'galap8-e-4',
      question: `Milyen ponthalmazt alkotnak a síkon azok a pontok, amelyek egy adott $O$ ponttól pontosan **$4\\text{ cm}$ távolságra** vannak?`,
      options: [
        'Az $O$ középpontú, $4\\text{ cm}$ sugarú körvonalat',
        'Az $O$-n áthaladó két merőleges egyenest',
        'Az $O$ középpontú, $2\\text{ cm}$ sugarú körvonalat',
        'Csak négy pontot az $O$ körül',
      ],
      correctAnswer: 0,
      explanation: `A síkon egy adott $O$ ponttól adott $r = 4\\text{ cm}$ távolságra lévő pontok halmaza az **$O$ középpontú, $4\\text{ cm}$ sugarú körvonal**.`,
      questionTypeBadge: 'Ponthalmazok',
    },
    {
      id: 'galap8-e-5',
      question: `Két párhuzamos egyenes ($e \\parallel f$) távolsága $5\\text{ cm}$. Az $e$ egyenes egy $A$ és egy $C$ pontjából merőlegest bocsátunk $f$-re ($B \\in f$, $D \\in f$). Mekkora a $CD$ szakasz hossza, ha $AB = 5\\text{ cm}$?`,
      options: [
        'Nagyobb, mint $5\\text{ cm}$',
        'Kisebb, mint $5\\text{ cm}$',
        'Pontosan $5\\text{ cm}$',
        'Csak az $A$ és $C$ távolságától függ',
      ],
      correctAnswer: 2,
      explanation: `Két párhuzamos egyenes közti merőleges távolság az egyenesek mentén **mindenhol állandó**, tehát $CD = AB = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Párhuzamosok távolsága',
      figure: (
        <ParallelDistanceFigure
          firstLabel="5 cm"
          secondLabel="?"
          showOblique={false}
          hideFooter={true}
          ariaLabel="Két párhuzamos egyenes (e és f) két közös merőleges szakasszal: AB (5 cm) és CD (?)"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'galap8-e-6',
      question: `Az $e$ és $f$ párhuzamos egyenesek távolsága $d = 3{,}5\\text{ cm}$. Az $E \\in e$ és $F \\in f$ pontokat összekötő $EF$ szakasz nem merőleges az egyenesekre. Mit tudunk biztosan az $EF$ hosszáról?`,
      options: [
        '$EF < 3{,}5\\text{ cm}$',
        '$EF = 3{,}5\\text{ cm}$',
        '$EF > 3{,}5\\text{ cm}$',
        '$EF = 7\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `A két párhuzamos közti legrövidebb távolság a merőleges szakasz ($3{,}5\\text{ cm}$), így bármely ferde összekötő szakasz biztosan hosszabb: **$EF > 3{,}5\\text{ cm}$**.`,
      questionTypeBadge: 'Párhuzamosok távolsága',
    },
    {
      id: 'galap8-e-7',
      question: `Melyik reláció igaz biztosan a síkon, ha $a \\parallel b$, $b \\parallel c$ és $d \\perp c$?`,
      options: ['$d \\parallel a$', '$d \\perp a$', '$a \\perp b$', '$c \\perp a$'],
      correctAnswer: 1,
      explanation: `Mivel $a \\parallel b$ és $b \\parallel c$, ezért $a \\parallel c$. Ha pedig $d \\perp c$, akkor a párhuzamosság miatt **$d \\perp a$** is teljesül.`,
      questionTypeBadge: 'Logikai lánc',
    },
    {
      id: 'galap8-e-8',
      question: `Hány közös pontja lehet **két különböző egyenesnek** a síkon?`,
      options: [
        'Csak $1$',
        '$0$ vagy $1$',
        '$0$, $1$ vagy $2$',
        'Akár végtelen sok is, ha különböznek',
      ],
      correctAnswer: 1,
      explanation: `Két különböző síkbeli egyenes vagy párhuzamos ($0$ közös pont), vagy metsző ($1$ közös pont).`,
      questionTypeBadge: 'Kölcsönös helyzet',
    },
    {
      id: 'galap8-e-9',
      question: `Az egyenesen $6$ pont van. Melyik képlet adja meg a pontok által meghatározott **szakaszok** számát?`,
      options: [
        '$6 \\cdot 5 = 30$',
        '$2 \\cdot 6 = 12$',
        '$\\dfrac{6 \\cdot 5}{2} = 15$',
        '$\\dfrac{6 \\cdot 4}{2} = 12$',
      ],
      correctAnswer: 2,
      explanation: `Az $n$ kollineáris pont közti szakaszok száma $\\frac{n(n-1)}{2} = \\frac{6 \\cdot 5}{2} = \\mathbf{15}$.`,
      questionTypeBadge: 'Szakaszok számolása',
    },
    {
      id: 'galap8-e-10',
      question: `Ha egy $O$ középpontú, $5\\text{ cm}$ sugarú kör középpontja ($O$) az $e$ egyenestől **$7\\text{ cm}$** távolságra van, hány közös pontja van a körnek és az $e$ egyenesnek?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 0,
      explanation: `A kör minden pontja pontosan $5\\text{ cm}$-re van $O$-tól, az $e$ egyenes legközelebbi pontja viszont $7\\text{ cm}$-re van $O$-tól ($7 > 5$), így nincs közös pontjuk (**$0$**).`,
      questionTypeBadge: 'Ponthalmazok',
    },
  ],
  medium: [
    {
      id: 'galap8-m-1',
      question: `Egy egyenesen felvett pontok összesen **$15$ különböző szakaszt** határoznak meg. Hány pont van az egyenesen?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 1,
      explanation: `Keressük azt az $n$ egész számot, amelyre $\\frac{n(n-1)}{2} = 15$, vagyis $n(n-1) = 30$. Mivel $6 \\cdot 5 = 30$, az egyenesen **$6$ pont** van.`,
      questionTypeBadge: 'Fordított számlálás',
    },
    {
      id: 'galap8-m-2',
      question: `Az $e$ és $f$ párhuzamos egyenesek távolsága **$6\\text{ cm}$**. A síkon felveszünk egy $P$ pontot, amelynek távolsága az $e$ egyenestől **$2\\text{ cm}$**. Mekkora lehet a $P$ pont távolsága az $f$ egyenestől?`,
      options: [
        'Csak $4\\text{ cm}$',
        'Csak $8\\text{ cm}$',
        '$4\\text{ cm}$ vagy $8\\text{ cm}$',
        '$2\\text{ cm}$ vagy $6\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `Ha $P$ az $e$ és $f$ közötti sávban van, akkor $f$-től $6 - 2 = \\mathbf{4\\text{ cm}}$-re van. Ha pedig az $e$ túlsó (külső) oldalán van, akkor $6 + 2 = \\mathbf{8\\text{ cm}}$-re van $f$-től.`,
      questionTypeBadge: 'Két eset',
    },
    {
      id: 'galap8-m-3',
      question: `Adott egy $e$ egyenes és egy $O \\in e$ pont. Hány olyan $P$ pont van a síkon, amely az $e$ egyenestől **$2\\text{ cm}$**, az $O$ ponttól pedig **$5\\text{ cm}$** távolságra van?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 3,
      explanation: `Az $e$-től $2\\text{ cm}$-re futó két párhuzamos egyenes ($f_1, f_2$) mindegyikét az $O$ körüli $5\\text{ cm}$ sugarú kör ($5 > 2$) két-két pontban metszi, így összesen $2 + 2 = \\mathbf{4}$ pont van.`,
      questionTypeBadge: 'Ponthalmazok metszete',
    },
    {
      id: 'galap8-m-4',
      question: `Az $e$ egyenes és az $O$ pont távolsága **$3\\text{ cm}$**. Hány olyan pont van a síkon, amely az $e$ egyenestől **$1\\text{ cm}$**, az $O$ ponttól pedig **$2\\text{ cm}$** távolságra található?`,
      options: ['$0$', '$1$', '$2$', '$4$'],
      correctAnswer: 1,
      explanation: `Az $e$-től $1\\text{ cm}$-re lévő közelebbi párhuzamos egyenes távolsága az $O$ ponttól $3 - 1 = 2\\text{ cm}$, ami pontosan egyenlő a kör sugarával ($2\\text{ cm}$), így ezen az egyenesen **$1$** közös pont van. A távolabbi párhuzamos $3 + 1 = 4\\text{ cm}$-re van $O$-tól ($> 2\\text{ cm}$), ott $0$ pont van. Összesen **$1$ pont**.`,
      questionTypeBadge: 'Ponthalmazok metszete',
    },
    {
      id: 'galap8-m-5',
      question: `Egy egyenesen fekvő pontokból összesen **$18$ különböző félegyenes** indul ki az egyenes mentén. Hány **szakaszt** határoznak meg ezek a pontok?`,
      options: ['$18$', '$28$', '$36$', '$45$'],
      correctAnswer: 2,
      explanation: `Ha $18$ félegyenes van, akkor $2n = 18 \\implies n = 9$ pont van az egyenesen. A szakaszok száma: $\\frac{9 \\cdot 8}{2} = \\mathbf{36}$.`,
      questionTypeBadge: 'Kombinált számlálás',
    },
    {
      id: 'galap8-m-6',
      question: `A négyzethálón az $a$ és $b$ párhuzamos egyenesek között melyik állítás igaz a berajzolt $P$ és $Q$ pontokra nézve?`,
      options: [
        'A $P$ pont közelebb van a $b$ egyeneshez, mint a $Q$ az $a$ egyeneshez',
        'A $PQ$ szakasz merőleges az $a$ és a $b$ egyenesre is',
        'A $PQ$ szakasz hossza mindig nagyobb, mint az $a$ és $b$ egyenes távolsága',
        'A $P$ és $Q$ pontok közötti távolság kisebb, mint az $a$ és $b$ egyenes távolsága',
      ],
      correctAnswer: 1,
      explanation: `Az $a$ és $b$ egyenes vízszintes, a $P(3; 4)$ és $Q(3; 1)$ pontokat összekötő $PQ$ szakasz pedig pontosan függőleges rácsvonalon halad, így **merőleges** mindkét párhuzamos egyenesre (és hossza pontosan a távolságuk, $3$ egység).`,
      questionTypeBadge: 'Rács és távolság',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={6}
          rows={5}
          lines={[
            { x1: 0.5, y1: 4, x2: 5.5, y2: 4, label: 'a', labelPos: 'end', labelDy: -8, tone: 'indigo', arrows: true },
            { x1: 0.5, y1: 1, x2: 5.5, y2: 1, label: 'b', labelPos: 'end', labelDy: 16, tone: 'indigo', arrows: true },
            { x1: 3, y1: 1, x2: 3, y2: 4, tone: 'emerald', endpoints: true },
          ]}
          points={[
            { x: 3, y: 4, label: 'P', dx: 8, dy: -8, tone: 'rose' },
            { x: 3, y: 1, label: 'Q', dx: 8, dy: 16, tone: 'rose' },
          ]}
          rightAngles={[]}
          ariaLabel="Két vízszintes párhuzamos egyenes (a és b) a P és Q pontokkal összekötve"
          maxWidth={350}
        />
      ),
    },
    {
      id: 'galap8-m-7',
      question: `Egy síkon **$4$ egyenest** húzunk meg úgy, hogy semelyik kettő nem párhuzamos és semelyik három nem megy át ugyanazon a ponton. Hány metszéspontjuk van?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 1,
      explanation: `Minden egyenespár pontosan egyszer metszi egymást, és nincs hármas metszéspont, így $\\frac{4 \\cdot 3}{2} = \\mathbf{6}$ metszéspont keletkezik.`,
      questionTypeBadge: 'Metszéspontok',
    },
    {
      id: 'galap8-m-8',
      question: `Egy síkon adott két **egymást metsző** egyenes ($e$ és $f$). Hány olyan pont van a síkon, amely az $e$-től $2\\text{ cm}$-re, és egyben az $f$-től is $2\\text{ cm}$-re van?`,
      options: ['$1$', '$2$', '$4$', 'Végtelen sok'],
      correctAnswer: 2,
      explanation: `Az $e$-től $2\\text{ cm}$-re futó két párhuzamos egyenes és az $f$-től $2\\text{ cm}$-re futó két párhuzamos egyenes (mivel $e$ és $f$ metszik egymást) négy különböző pontban metszi egymást!`,
      questionTypeBadge: 'Ponthalmazok metszete',
    },
    {
      id: 'galap8-m-9',
      question: `Az $e$, $f$ és $g$ egyenesek párhuzamosak egymással ($e \\parallel f \\parallel g$). Az $e$ és $f$ távolsága $3\\text{ cm}$, az $f$ és $g$ távolsága $5\\text{ cm}$. Mekkora lehet az $e$ és $g$ egyenesek távolsága?`,
      options: [
        'Csak $8\\text{ cm}$',
        'Csak $2\\text{ cm}$',
        '$2\\text{ cm}$ vagy $8\\text{ cm}$',
        '$3\\text{ cm}$ vagy $5\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `Ha $f$ van $e$ és $g$ között, akkor a távolság $3 + 5 = \\mathbf{8\\text{ cm}}$. Ha viszont $e$ van $f$ és $g$ között (vagy $g$ van $e$ és $f$ között — itt $5 > 3$, tehát $e$ lehet $f$ és $g$ között), akkor $5 - 3 = \\mathbf{2\\text{ cm}}$.`,
      questionTypeBadge: 'Két eset',
    },
    {
      id: 'galap8-m-10',
      question: `A síkon felvettünk **$5$ pontot**, amelyek közül **semelyik három** nem esik egy egyenesre. Hány különböző egyenest határoznak meg páronként?`,
      options: ['$5$', '$8$', '$10$', '$20$'],
      correctAnswer: 2,
      explanation: `Minden pontpár egy egyedi egyenest határoz meg, és nincs három kollineáris pont, tehát $\\frac{5 \\cdot 4}{2} = \\mathbf{10}$ egyenes húzható.`,
      questionTypeBadge: 'Pontok és egyenesek',
    },
  ],
  hard: [
    {
      id: 'galap8-h-1',
      question: `Adott két párhuzamos egyenes ($e \\parallel f$), amelyek távolsága $4\\text{ cm}$. Egy $O$ pont az $e$ és $f$ **között** helyezkedik el, az $e$-től $1\\text{ cm}$-re. Hány olyan pont van a síkon, amely az $e$-től $2\\text{ cm}$-re, és az $O$ ponttól $3\\text{ cm}$-re található?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `Az $e$-től $2\\text{ cm}$-re két párhuzamos egyenes fut:
- Az egyik az $O$ oldalán ($O$-tól $2 - 1 = 1\\text{ cm}$-re): mivel $1 < 3$, a $3\\text{ cm}$-es kör **$2$ pontban** metszi.
- A másik az $e$ túlsó oldalán ($O$-tól $2 + 1 = 3\\text{ cm}$-re): mivel $3 = 3$, a kör pontosan **$1$ pontban** érinti (egyetlen közös pont).
Összesen $2 + 1 = \\mathbf{3}$ pont van! *(Az $f$ egyenes itt csak figyelemelterelő adat volt, de az ellenőrzésben nem szerepel.)*`,
      questionTypeBadge: 'Ponthalmazok metszete',
    },
    {
      id: 'galap8-h-2',
      question: `Egy egyenesen $A, B, C, D$ pontok sorrendben követik egymást. Tudjuk, hogy $AC = 9\\text{ cm}$, $BD = 11\\text{ cm}$ és $AD = 14\\text{ cm}$. Mekkora a **$BC$** szakasz hossza?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$6\\text{ cm}$', '$7\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az $AC + BD$ összegben az $AB + BC + BC + CD = AD + BC$ szerepel! Tehát $9 + 11 = 14 + BC \\implies BC = 20 - 14 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Átfedő szakaszok',
    },
    {
      id: 'galap8-h-3',
      question: `Egy egyenesen felvettünk $n$ pontot, majd hozzávettünk még **$2$ új pontot** ugyanerre az egyenesre. Ennek hatására a meghatározható szakaszok száma **$15$-tel** nőtt meg. Mennyi volt $n$ eredetileg?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `Ha $n$ pont után jön egy $(n+1)$-edik pont, az $n$ új szakaszt hoz; a következő $(n+2)$-edik pont pedig $(n+1)$ új szakaszt hoz. Így a növekedés: $n + (n + 1) = 15 \\implies 2n = 14 \\implies n = \\mathbf{7}$. (Ellenőrzés: $\\frac{9\\cdot 8}{2} - \\frac{7\\cdot 6}{2} = 36 - 21 = 15$.)`,
      questionTypeBadge: 'Számlálás egyenlettel',
    },
    {
      id: 'galap8-h-4',
      question: `A síkon **$6$ egyenes** van, amelyek közül pontosan **$2$ párhuzamos** egymással, a többi között nincs párhuzamos, és nincs olyan pont, amelyen háromnál vagy kettőnél több egyenes menne át (azaz legfeljebb két egyenes metsz egy pontot). Hány metszéspont van összesen?`,
      options: ['$12$', '$13$', '$14$', '$15$'],
      correctAnswer: 2,
      explanation: `Ha egyik kettő sem lenne párhuzamos, $\\frac{6 \\cdot 5}{2} = 15$ metszéspont lenne. Mivel pontosan egy pár párhuzamos, az az $1$ metszéspont hiányzik: $15 - 1 = \\mathbf{14}$ metszéspont.`,
      questionTypeBadge: 'Metszéspontok',
    },
    {
      id: 'galap8-h-5',
      question: `A síkon adottak az $e \\parallel f$ egyenesek, távolságuk **$6\\text{ cm}$**. Hány olyan pont van a síkon, amely $e$-től **$3\\text{ cm}$**-re, és $f$-től is **$3\\text{ cm}$**-re van?`,
      options: [
        '$0$ pont',
        '$2$ pont',
        'Egy egyenes (végtelen sok pont)',
        'Két egyenes',
      ],
      correctAnswer: 2,
      explanation: `Az $e$-től $3\\text{ cm}$-re futó közbenső párhuzamos egyenes pontosan feleúton van $e$ és $f$ között, ezért minden pontja $6 - 3 = 3\\text{ cm}$-re van $f$-től is! Így a két köztes egyenes egybeesik — a megoldás **egyetlen egyenes** (végtelen sok pont).`,
      questionTypeBadge: 'Ponthalmazok',
    },
    {
      id: 'galap8-h-6',
      question: `Egy síkon adott $5$ pont. Négy közülük ($A, B, C, D$) **egy egyenesen** fekszik, az ötödik ($E$) pedig **nincs rajta** ezen az egyenesen. Hány különböző egyenest határoz meg ez az $5$ pont?`,
      options: ['$4$', '$5$', '$6$', '$10$'],
      correctAnswer: 1,
      explanation: `Az $A, B, C, D$ pontok együtt csak **$1$** közös egyenest adnak. Az $E$ pontot összekötve a négy pont mindegyikével ($EA, EB, EC, ED$) további **$4$** egyenest kapunk. Összesen $1 + 4 = \\mathbf{5}$ különböző egyenes van.`,
      questionTypeBadge: 'Pontok és egyenesek',
    },
    {
      id: 'galap8-h-7',
      question: `Két pont, $A$ és $B$ távolsága **$6\\text{ cm}$**. Hány olyan pont van a síkon, amely $A$-tól **$4\\text{ cm}$**-re, $B$-től pedig **$2\\text{ cm}$**-re van?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Mivel $4 + 2 = 6 = AB$, a két távolság összege pontosan az $AB$ szakasz hossza! Ez csak az $AB$ szakaszon fekvő **egyetlen** pontban teljesülhet (külső pontra az összeg mindig nagyobb lenne $6$-nál).`,
      questionTypeBadge: 'Két kör metszete',
    },
    {
      id: 'galap8-h-8',
      question: `Két pont, $A$ és $B$ távolsága **$8\\text{ cm}$**. Hány olyan pont van a síkon, amely $A$-tól **$3\\text{ cm}$**-re, $B$-től pedig **$4\\text{ cm}$**-re van?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 0,
      explanation: `Mivel $3 + 4 = 7 < 8 = AB$, az $A$ körüli $3\\text{ cm}$ sugarú kör és a $B$ körüli $4\\text{ cm}$ sugarú kör nem éri el egymást — tehát **$0$** ilyen pont van.`,
      questionTypeBadge: 'Két kör metszete',
    },
    {
      id: 'galap8-h-9',
      question: `Az $e$ egyenestől $2\\text{ cm}$-re, és egy adott $O$ ponttól $5\\text{ cm}$-re lévő pontok halmazát keressük. Mekkora legyen az $O$ pont és az $e$ egyenes közötti távolság, hogy pontosan **$2$** ilyen pont létezzen?`,
      options: [
        '$0\\text{ cm}$ (vagyis $O \\in e$)',
        '$3\\text{ cm}$',
        '$4\\text{ cm}$',
        '$7\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `Ha $O$ távolsága $e$-től $4\\text{ cm}$, akkor a közelebbi párhuzamos $4 - 2 = 2\\text{ cm}$-re ($< 5$, így **$2$** metszéspont), a távolabbi párhuzamos pedig $4 + 2 = 6\\text{ cm}$-re ($> 5$, így **$0$** metszéspont) van $O$-tól — ez összesen pontosan **$2$ pont**! ($0$-nál $4$ pont, $3$-nál $2+1=3$ pont, $7$-nél $1+0=1$ pont lenne.)`,
      questionTypeBadge: 'Paraméteres ponthalmaz',
    },
    {
      id: 'galap8-h-10',
      question: `Egy egyenesen felvettünk $10$ pontot. Hány olyan **szakasz** van ezek között, amely tartalmazza a balról számított $4$. pontot végpontként vagy belső pontként?`,
      options: ['$18$', '$24$', '$27$', '$45$'],
      correctAnswer: 2,
      explanation: `Jelöljük a $10$ pontot $P_1, P_2, \\dots, P_{10}$-zel! A $P_4$ ponttól balra $3$ pont ($P_1, P_2, P_3$), jobbra $6$ pont ($P_5, \\dots, P_{10}$) van.
- Amelyeknek $P_4$ az egyik **végpontja**: $P_4$-et a többi $9$ pont bármelyikével összeköthetjük ($9$ db).
- Amelyeknek $P_4$ **belső pontja**: a bal oldali $3$ pont bármelyikét kötjük a jobb oldali $6$ pont bármelyikével ($3 \\cdot 6 = 18$ db).
Összesen $9 + 18 = \\mathbf{27}$ ilyen szakasz van. (Ellenőrzés: az összes $\\frac{10 \\cdot 9}{2} = 45$ szakaszból kivonjuk a $P_4$-et elkerülőket: $45 - \\frac{3\\cdot 2}{2} - \\frac{6\\cdot 5}{2} = 45 - 3 - 15 = 27$.)`,
      questionTypeBadge: 'Haladó számlálás',
    },
  ],
  cheatSheets: [
    {
      title: 'Szakaszok és félegyenesek (n kollineáris pont)',
      items: [
        '**Szakaszok száma:** $\\dfrac{n(n-1)}{2}$ (minden pontpár egy szakasz).',
        '**Félegyenesek száma:** $2n$ (minden pontból balra és jobbra is indul egy).',
        'Átfedő szakaszoknál: $AC + BD = AD + BC$ (ha $A, B, C, D$ a sorrend).',
      ],
    },
    {
      title: 'Párhuzamosok távolsága és többes esetek',
      items: [
        'Két párhuzamos egyenes távolsága a közös merőleges szakasz hossza ($d$), ami mindenhol állandó.',
        'Ha $P$ az $e$-től $a$ távolságra van és $e \\parallel f$ távolsága $d$: $P$ az $f$-től $\\lvert d - a \\rvert$ (közöttük) vagy $d + a$ (kívül) távolságra lehet.',
      ],
    },
    {
      title: 'Egyszerű ponthalmazok a síkon',
      items: [
        'Adott $O$ ponttól $r$ távolságra: **$O$ középpontú, $r$ sugarú körvonal**.',
        'Adott $e$ egyenestől $d$ távolságra: **két, az $e$-vel párhuzamos egyenes** ($e$ mindkét oldalán!).',
        'Két feltétel együttes teljesülése: a két ponthalmaz **közös pontjai (metszete)**.',
      ],
    },
  ],
};
