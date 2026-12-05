import type { PracticeQuizSet } from '../../../../types';
import {
  CollinearPointsFigure,
  DistancePointLineFigure,
  ParallelPerpendicularGridFigure,
} from '../figures';

/**
 * 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges – 6. osztályos kvíz ('6-osztaly').
 * Pontos jelölések, távolság (pont és egyenes távolsága), párhuzamos és merőleges egyenesek szerkesztési elvei.
 */
export const alapfogalmakQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'galap6-e-1',
      question: `Mit jelent a **$P \\in e$** matematikai jelölés?`,
      options: [
        'A $P$ pont párhuzamos az $e$ egyenessel',
        'A $P$ pont rajta van (illeszkedik) az $e$ egyenesen',
        'A $P$ pont nincs rajta az $e$ egyenesen',
        'A $P$ pont merőleges az $e$ egyenesre',
      ],
      correctAnswer: 1,
      explanation: `A $\\in$ jel az illeszkedést jelöli: $P \\in e$ azt jelenti, hogy a $P$ pont az $e$ egyenes egyik pontja.`,
      questionTypeBadge: 'Jelölések',
    },
    {
      id: 'galap6-e-2',
      question: `Melyik jelölés fejezi ki helyesen, hogy a $g$ és $h$ egyenes **merőleges** egymásra?`,
      options: ['$g \\parallel h$', '$g \\in h$', '$g \\perp h$', '$g \\notin h$'],
      correctAnswer: 2,
      explanation: `A merőlegesség jele a $\\perp$ (fordított T betűre hasonlító jel), a párhuzamosságé pedig a $\\parallel$.`,
      questionTypeBadge: 'Jelölések',
    },
    {
      id: 'galap6-e-3',
      question: `Mit jelöl az **$e \\parallel f$** írásmód?`,
      options: [
        'Az $e$ és az $f$ egyenes merőlegesek egymásra',
        'Az $e$ és az $f$ egyenes egyetlen pontban metszik egymást',
        'Az $e$ és az $f$ egyenes párhuzamosak egymással',
        'Az $e$ egyenes rövidebb, mint az $f$ egyenes',
      ],
      correctAnswer: 2,
      explanation: `A $\\parallel$ jel a **párhuzamosság** jele: $e \\parallel f$ jelentése, hogy az $e$ és $f$ egyenes párhuzamos.`,
      questionTypeBadge: 'Jelölések',
    },
    {
      id: 'galap6-e-4',
      question: `Hogyan határozzuk meg egy $P$ pont és egy $e$ egyenes **távolságát**?`,
      options: [
        'A $P$-ből az $e$-hez húzott leghosszabb szakasz hosszával',
        'A $P$-ből az $e$-re bocsátott merőleges szakasz hosszával',
        'A $P$-ből az $e$ bármely pontjába húzott szakasz hosszával',
        'Az $e$ egyenes hosszának felével',
      ],
      correctAnswer: 1,
      explanation: `Egy pont és egy egyenes távolsága mindig a pontból az egyenesre bocsátott **merőleges szakasz hossza** — ez a legrövidebb távolság.`,
      questionTypeBadge: 'Távolság fogalma',
    },
    {
      id: 'galap6-e-5',
      question: `Az alábbi jelölések közül melyik jelenti azt, hogy a $Q$ pont **nincs rajta** az $f$ egyenesen?`,
      options: ['$Q \\in f$', '$Q \\parallel f$', '$Q \\perp f$', '$Q \\notin f$'],
      correctAnswer: 3,
      explanation: `Az áthúzott $\\notin$ jel azt jelenti, hogy a $Q$ pont nem illeszkedik az $f$ egyenesre.`,
      questionTypeBadge: 'Jelölések',
    },
    {
      id: 'galap6-e-6',
      question: `Az alábbi négyzethálós ábrán melyik reláció **igaz**?`,
      options: ['$e \\perp f$', '$g \\parallel h$', '$e \\parallel f$', '$e \\parallel g$'],
      correctAnswer: 2,
      explanation: `Az $e$ és az $f$ egyenes egyaránt vízszintes, ezért párhuzamosak ($e \\parallel f$). A $g$ és $h$ merőleges ($g \\perp h$).`,
      questionTypeBadge: 'Relációk ábrán',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={10}
          rows={6}
          rightAngles={[{ vx: 7.5, vy: 2, ux: 1, uy: 0, wx: 0, wy: 1, color: 'slate' }]}
          ariaLabel="Négyzetháló négy egyenessel: e, f, g és h"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'galap6-e-7',
      question: `Melyik eszközpárossal rajzolunk pontosan **párhuzamos egyenest** egy adott egyeneshez egy külső ponton át?`,
      options: [
        'Csak egy ceruzával szabad kézzel',
        'Egy derékszögű vonalzóval és mellette megtámasztott egyenes vonalzóval (sínnel)',
        'Szögmérővel mérés nélkül',
        'Csak egyetlen rövid vonalzóval becsléssel',
      ],
      correctAnswer: 1,
      explanation: `A párhuzamos eltoláshoz a derékszögű vonalzót egy másik egyenes vonalzóhoz (sínhez) támasztjuk, és úgy csúsztatjuk el a kívánt pontig.`,
      questionTypeBadge: 'Szerkesztési elv',
    },
    {
      id: 'galap6-e-8',
      question: `Az $e$ egyenesen az $A, B, C$ pontok ebben a sorrendben helyezkednek el. Ha $AB = 3{,}4\\text{ cm}$ és $BC = 5{,}6\\text{ cm}$, mennyi az $AC$ szakasz hossza?`,
      options: ['$2{,}2\\text{ cm}$', '$8{,}0\\text{ cm}$', '$9{,}0\\text{ cm}$', '$18{,}0\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $B$ az $A$ és $C$ között van, $AC = AB + BC = 3{,}4 + 5{,}6 = \\mathbf{9{,}0\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszok hossza',
    },
    {
      id: 'galap6-e-9',
      question: `Hogyan nevezzük a $P$ pontból az $e$ egyenesre állított merőleges és az $e$ egyenes metszéspontját ($T$)?`,
      options: [
        'Kezdőpontnak',
        'A merőleges talppontjának',
        'Végpontnak',
        'Párhuzamos pontnak',
      ],
      correctAnswer: 1,
      explanation: `A $P$-ből az $e$-re bocsátott merőleges és az $e$ egyenes metszéspontját a **merőleges talppontjának** hívjuk.`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'galap6-e-10',
      question: `Melyik állítás igaz az **$AB$ szakaszra** és a **$BA$ szakaszra**?`,
      options: [
        'Különböző szakaszok, mert fordított a betűrend',
        'Ugyanaz a szakasz, mert a két végpont ugyanaz',
        'Az $AB$ hosszabb, mint a $BA$',
        'Csak akkor egyeznek meg, ha függőlegesek',
      ],
      correctAnswer: 1,
      explanation: `A szakaszt a két végpontja határozza meg, sorrend nélkül — tehát az $AB$ és a $BA$ szakasz **teljesen azonos**.`,
      questionTypeBadge: 'Jelölések',
    },
  ],
  medium: [
    {
      id: 'galap6-m-1',
      question: `Igaz-e, hogy az **$AB$ félegyenes** és a **$BA$ félegyenes** ugyanazt a ponthalmazt jelenti?`,
      options: [
        'Igen, mert ugyanazon az egyenesen fekszenek',
        'Igen, ha $A$ és $B$ távolsága $5\\text{ cm}$',
        'Nem, mert az $AB$ kezdőpontja $A$, a $BA$ kezdőpontja viszont $B$',
        'Csak akkor nem, ha függőleges egyenesen vannak',
      ],
      correctAnswer: 2,
      explanation: `A félegyenes jelölésében mindig az **első betű a kezdőpont**! Az $AB$ félegyenes $A$-ból $B$ felé tart, a $BA$ viszont $B$-ből $A$ felé — teljesen más irányba mutatnak.`,
      questionTypeBadge: 'Félegyenesek',
    },
    {
      id: 'galap6-m-2',
      question: `Az ábrán a $P$ pontból három szakaszt húztunk az $e$ egyenesre: $PA = 5{,}4\\text{ cm}$, $PT = 3{,}6\\text{ cm}$ és $PB = 6{,}0\\text{ cm}$. Mekkora a $P$ pont és az $e$ egyenes távolsága?`,
      options: ['$5{,}4\\text{ cm}$', '$6{,}0\\text{ cm}$', '$3{,}6\\text{ cm}$', '$4{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A $T$ pontnál magyar derékszög-jelölés (negyedkörív + pont) van, tehát $PT \\perp e$. A pont és az egyenes távolsága a merőleges szakasz hossza: $PT = \\mathbf{3{,}6\\text{ cm}}$.`,
      questionTypeBadge: 'Pont–egyenes távolság',
      figure: (
        <DistancePointLineFigure
          showLengths={false}
          questionTarget="?"
          ariaLabel="P pontból e egyenesre húzott PA, PT és PB szakaszok, T-nél derékszög-jelöléssel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'galap6-m-3',
      question: `Egy $P$ pont távolsága az $e$ egyenestől $4\\text{ cm}$. Lehet-e egy az $e$ egyenesen fekvő $A$ ponttól mért $PA$ távolság **$3{,}2\\text{ cm}$**?`,
      options: [
        'Igen, ha $A$ nagyon közel van a talpponthoz',
        'Nem, mert a merőleges szakasz a legrövidebb, minden más szakasz hosszabb $4\\text{ cm}$-nél',
        'Igen, ha az $e$ egyenes ferdén áll',
        'Nem lehet eldönteni',
      ],
      correctAnswer: 1,
      explanation: `A $P$ pontból az $e$-re állított merőleges ($4\\text{ cm}$) a legrövidebb összekötő szakasz; minden más pont ($A \\neq T$) szigorúan messzebb van $4\\text{ cm}$-nél.`,
      questionTypeBadge: 'Legrövidebb távolság',
    },
    {
      id: 'galap6-m-4',
      question: `A síkon adottak az $e$, $f$ és $g$ egyenesek. Tudjuk, hogy **$e \\perp g$** és **$f \\perp g$** (és $e \\neq f$). Milyen viszonyban van az $e$ és az $f$ egyenes?`,
      options: ['$e \\perp f$', '$e \\parallel f$', 'Metszik egymást egyetlen pontban', 'Nem állapítható meg'],
      correctAnswer: 1,
      explanation: `Ha a síkon két különböző egyenes ugyanarra a harmadik ($g$) egyenesre merőleges, akkor az a két egyenes **párhuzamos egymással** ($e \\parallel f$).`,
      questionTypeBadge: 'Egyenesek kapcsolata',
    },
    {
      id: 'galap6-m-5',
      question: `Egy egyenesen a $K$, $L$, $M$ pontok ebben a sorrendben vannak. Tudjuk, hogy $KM = 11{,}2\\text{ cm}$ és $KL = 4{,}7\\text{ cm}$. Mennyi az $LM$ szakasz hossza?`,
      options: ['$15{,}9\\text{ cm}$', '$6{,}5\\text{ cm}$', '$7{,}5\\text{ cm}$', '$5{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $L$ a $K$ és $M$ között helyezkedik el, $LM = KM - KL = 11{,}2 - 4{,}7 = \\mathbf{6{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszok hossza',
    },
    {
      id: 'galap6-m-6',
      question: `Hány különböző **félegyenes** indul ki az ábrán látható $A, B, C$ pontokból az $e$ egyenes mentén?`,
      options: ['$3$', '$4$', '$6$', '$9$'],
      correctAnswer: 2,
      explanation: `Mind a $3$ pontból balra és jobbra is indul egy-egy félegyenes, tehát $3 \\cdot 2 = \\mathbf{6}$ különböző félegyenes van.`,
      questionTypeBadge: 'Félegyenesek számolása',
      figure: (
        <CollinearPointsFigure
          labels={['A', 'B', 'C']}
          lineName="e"
          ariaLabel="Három pont az e egyenesen"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap6-m-7',
      question: `Ha két egyenesnek a síkon **pontosan egy közös pontja** van, hogyan nevezzük őket?`,
      options: ['Párhuzamos egyeneseknek', 'Egybeeső egyeneseknek', 'Metsző egyeneseknek', 'Kitérő egyeneseknek'],
      correctAnswer: 2,
      explanation: `Ha két egyenes egyetlen közös pontban találkozik, akkor **metsző egyenesek** (a közös pont a metszéspont).`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'galap6-m-8',
      question: `Az $AB$ szakasz hossza $9{,}6\\text{ cm}$, és a $F$ pont pontosan a szakasz **felezőpontja**. Mekkora az $AF$ szakasz hossza?`,
      options: ['$4{,}3\\text{ cm}$', '$4{,}8\\text{ cm}$', '$19{,}2\\text{ cm}$', '$5{,}8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A felezőpont két egyenlő részre osztja a szakaszt: $AF = \\frac{9{,}6}{2} = \\mathbf{4{,}8\\text{ cm}}$.`,
      questionTypeBadge: 'Szakasz felezése',
    },
    {
      id: 'galap6-m-9',
      question: `Melyik állítás **igaz** a négyzethálón látható $m$ és $n$ szakaszokról?`,
      options: [
        'Az $m$ és $n$ szakasz párhuzamos, mert azonos irányban haladnak ($2$ jobbra, $1$ fel)',
        'Az $m$ és $n$ szakasz merőleges egymásra',
        'Az $m$ függőleges, az $n$ vízszintes',
        'Az $m$ és $n$ hossza egyenlő',
      ],
      correctAnswer: 0,
      explanation: `Az $m$ szakasz $(1;1)$-ből $(3;2)$-be megy ($2$ jobbra, $1$ fel), az $n$ pedig $(2;3)$-ból $(6;5)$-be ($4$ jobbra, $2$ fel, ami pontosan kétszerese az előző lépcsőnek), így ugyanabban az irányban futnak — **párhuzamosak**!`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={7}
          rows={6}
          lines={[
            { x1: 1, y1: 1, x2: 3, y2: 2, label: 'm', labelPos: 'mid', labelDy: 15, tone: 'indigo', endpoints: true },
            { x1: 2, y1: 3, x2: 6, y2: 5, label: 'n', labelPos: 'mid', labelDy: -8, tone: 'emerald', endpoints: true },
          ]}
          rightAngles={[]}
          ariaLabel="Két ferde szakasz a négyzethálón: m és n"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap6-m-10',
      question: `Ha $e \\parallel f$ és $f \\parallel g$, akkor biztosan teljesül, hogy:`,
      options: ['$e \\perp g$', '$e \\parallel g$', '$e$ és $g$ metszik egymást', '$e$ rövidebb $g$-nél'],
      correctAnswer: 1,
      explanation: `A párhuzamosság továbbadódik: ha $e$ párhuzamos $f$-fel és $f$ párhuzamos $g$-vel, akkor **$e \\parallel g$**.`,
      questionTypeBadge: 'Egyenesek kapcsolata',
    },
  ],
  hard: [
    {
      id: 'galap6-h-1',
      question: `Az $e$ egyenesen $A, B, C, D$ pontok sorrendben helyezkednek el. Tudjuk, hogy $AB = 3\\text{ cm}$, $BC = 5\\text{ cm}$ és $AD = 12\\text{ cm}$. Mekkora a **$BD$** szakasz hossza?`,
      options: ['$4\\text{ cm}$', '$7\\text{ cm}$', '$9\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $AD = AB + BD$, ezért $BD = AD - AB = 12 - 3 = \\mathbf{9\\text{ cm}}$ (ebből $CD = 9 - 5 = 4\\text{ cm}$).`,
      questionTypeBadge: 'Szakaszok hossza',
    },
    {
      id: 'galap6-h-2',
      question: `Egy $P$ ponton át hány olyan egyenest tudunk húzni a síkon, amely **merőleges** egy adott $e$ egyenesre?`,
      options: ['Egyet sem, ha $P \\in e$', 'Pontosan egyet', 'Pontosan kettőt', 'Végtelen sokat'],
      correctAnswer: 1,
      explanation: `Akár rajta van a $P$ pont az $e$ egyenesen, akár kívül van rajta, a síkon **pontosan egy** olyan egyenes húzható $P$-n át, amely merőleges $e$-re.`,
      questionTypeBadge: 'Szerkesztési elv',
    },
    {
      id: 'galap6-h-3',
      question: `Egy $P$ ponton át, amely **nincs rajta** az $e$ egyenesen ($P \\notin e$), hány olyan egyenes húzható a síkon, amely **párhuzamos** az $e$ egyenessel?`,
      options: ['Egyet sem', 'Pontosan egy', 'Pontosan kettő', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Külső ponton át egy adott egyenessel a síkon **pontosan egy** párhuzamos egyenes húzható.`,
      questionTypeBadge: 'Szerkesztési elv',
    },
    {
      id: 'galap6-h-4',
      question: `Az $A, B, C$ pontok egy egyenesen vannak (nem feltétlenül ebben a sorrendben!). Ha $AB = 7\\text{ cm}$ és $BC = 3\\text{ cm}$, mekkora lehet az $AC$ szakasz hossza?`,
      options: [
        'Csak $10\\text{ cm}$',
        'Csak $4\\text{ cm}$',
        '$4\\text{ cm}$ vagy $10\\text{ cm}$',
        '$3\\text{ cm}$ vagy $7\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `Ha $B$ van $A$ és $C$ között, akkor $AC = 7 + 3 = 10\\text{ cm}$. Ha viszont $C$ van $A$ és $B$ között, akkor $AC = 7 - 3 = 4\\text{ cm}$. Mindkét sorrend lehetséges!`,
      questionTypeBadge: 'Két eset',
    },
    {
      id: 'galap6-h-5',
      question: `A síkon adottak az $a, b, c, d$ egyenesek: $a \\parallel b$, $c \\perp a$ és $d \\perp c$. Melyik állítás biztosan **igaz** a $b$ és a $d$ egyenesről?`,
      options: ['$b \\perp d$', '$b \\parallel d$', '$b$ és $d$ egyetlen pontban metszik egymást', 'Nem dönthető el'],
      correctAnswer: 1,
      explanation: `Mivel $c \\perp a$ és $d \\perp c$, ezért $d \\parallel a$. Mivel $a \\parallel b$ is teljesül, a párhuzamosság miatt **$b \\parallel d$**!`,
      questionTypeBadge: 'Logikai lánc',
    },
    {
      id: 'galap6-h-6',
      question: `Négy különböző pontot veszünk fel az $e$ egyenesen. Hány különböző **szakasz** határozható meg ezekkel a pontokkal?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `A négy pont közötti szakaszok száma: $3 + 2 + 1 = \\mathbf{6}$ ($AB, AC, AD, BC, BD, CD$).`,
      questionTypeBadge: 'Szakaszok számolása',
    },
    {
      id: 'galap6-h-7',
      question: `Egy $P$ pontból az $e$ egyenesre bocsátott merőleges talppontja $T$, és $PT = 5\\text{ cm}$. Az $e$ egyenesen felvettünk egy $Q$ pontot úgy, hogy $TQ = 2\\text{ cm}$. Mi mondható a $PQ$ szakasz hosszáról?`,
      options: [
        '$PQ = 3\\text{ cm}$',
        '$PQ = 5\\text{ cm}$',
        '$PQ > 5\\text{ cm}$',
        '$PQ < 5\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `Mivel $T$ a merőleges talppontja és $Q \\neq T$, a $PT = 5\\text{ cm}$ szakasz szigorúan rövidebb minden ferde szakasnál, tehát biztosan **$PQ > 5\\text{ cm}$**.`,
      questionTypeBadge: 'Pont–egyenes távolság',
    },
    {
      id: 'galap6-h-8',
      question: `Egy négyzethálón az $A$ pontból az $(1; 1)$ csomópontból indulunk, és a $B(4; 3)$ pontba húzunk egy szakaszt. Melyik szakasz **merőleges** az $AB$ szakaszra?`,
      options: [
        'Amelyik $3$-at jobbra és $2$-t fel lép',
        'Amelyik $2$-t jobbra és $3$-at le lép',
        'Amelyik $3$-at jobbra és $2$-t le lép',
        'Amelyik $6$-ot jobbra és $4$-et fel lép',
      ],
      correctAnswer: 1,
      explanation: `Az $AB$ szakasz $3$-at jobbra és $2$-t fel halad. Ha ezt elforgatjuk egy derékszöggel, a „$3$ jobbra, $2$ fel” lépcsőből „**$2$ jobbra, $3$ le**” (vagy „$2$ balra, $3$ fel”) lépcső lesz!`,
      questionTypeBadge: 'Merőleges irány',
    },
    {
      id: 'galap6-h-9',
      question: `Az $AB$ szakasz hossza $14\\text{ cm}$. A $P$ pont az $AB$ szakaszon van, és $AP = 3 \\cdot PB$. Milyen hosszú a **$PB$** szakasz?`,
      options: ['$3\\text{ cm}$', '$3{,}5\\text{ cm}$', '$4{,}5\\text{ cm}$', '$10{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $AB$ szakasz $3 + 1 = 4$ egyenlő részből áll, ezért $PB = \\frac{14}{4} = \\mathbf{3{,}5\\text{ cm}}$ (és $AP = 10{,}5\\text{ cm}$).`,
      questionTypeBadge: 'Szakaszok aránya',
    },
    {
      id: 'galap6-h-10',
      question: `Három különböző egyenes van a síkon. Legfeljebb hány metszéspontjuk lehet összesen?`,
      options: ['$1$', '$2$', '$3$', '$6$'],
      correctAnswer: 2,
      explanation: `Három egyenes páronként legfeljebb egyszer metszi egymást: az 1.–2., az 1.–3. és a 2.–3. egyenes találkozása összesen legfeljebb **$3$ metszéspontot** ad.`,
      questionTypeBadge: 'Metszéspontok',
    },
  ],
  cheatSheets: [
    {
      title: 'Fontos geometriai jelölések',
      items: [
        '$P \\in e$: a $P$ pont rajta van az $e$ egyenesen; $Q \\notin e$: nincs rajta.',
        '$e \\parallel f$: párhuzamos egyenesek; $g \\perp h$: merőleges egyenesek.',
        '$AB$ szakasz $= BA$ szakasz; viszont az **$OP$ félegyenes** mindig $O$-ból indul!',
      ],
    },
    {
      title: 'Pont és egyenes távolsága',
      items: [
        'Mindig a $P$-ből az $e$-re bocsátott **merőleges szakasz hossza** ($PT$).',
        'A $T$ pont a merőleges **talppontja**; bármely ferde $PA$ szakaszra $PA > PT$.',
      ],
    },
    {
      title: 'Párhuzamosok és merőlegesek kapcsolata',
      items: [
        'Ha $e \\parallel f$ és $f \\parallel g$, akkor $e \\parallel g$.',
        'Ha $e \\perp g$ és $f \\perp g$, akkor $e \\parallel f$.',
        'Ha $e \\parallel f$ és $g \\perp e$, akkor $g \\perp f$.',
      ],
    },
  ],
};
