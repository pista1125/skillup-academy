import type { PracticeQuizSet } from '../../../../types';
import { AsymmetryCompareBars, MultiplierMachine } from '../figures';

/**
 * 5.5 Százalékos változás – gyakorló kvíz a 8. osztályosoknak (4 évfolyamos gimnáziumi felvételi, '9-osztaly').
 * Témakörök: szorzó-módszer (· 1,2, · 0,8, · 1,05, · 2,2), visszaszámolás az eredeti értékre osztással,
 * százalék vs. százalékpont, relatív összehasonlítás aszimmetriája (A és B viszonya).
 */
export const valtozasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szvalt8-e-1',
      question: `Melyik szorzóval kapjuk meg egy mennyiség **$20\\%$-os növelése** utáni új értékét?`,
      options: ['$\\cdot 0{,}2$', '$\\cdot 2{,}0$', '$\\cdot 1{,}2$', '$\\cdot 1{,}02$'],
      correctAnswer: 2,
      explanation: `A növelés után az új érték az eredeti $100\\% + 20\\% = 120\\%$-a lesz, ami tizedestörtként $1{,}2$.`,
      questionTypeBadge: 'Szorzó-módszer',
    },
    {
      id: 'szvalt8-e-2',
      question: `Melyik szorzóval kapjuk meg egy összeg **$5\\%$-os növelése** utáni új értékét?`,
      options: ['$\\cdot 1{,}05$', '$\\cdot 1{,}5$', '$\\cdot 0{,}95$', '$\\cdot 0{,}05$'],
      correctAnswer: 0,
      explanation: `$100\\% + 5\\% = 105\\% = 1{,}05$. (Az $1{,}5$ az $50\\%$-os növekedés szorzója lenne!)`,
      questionTypeBadge: 'Szorzó-módszer',
    },
    {
      id: 'szvalt8-e-3',
      question: `Ha egy termék eredeti árát megszorozzuk $0{,}85$-tel, akkor hány százalékkal változott az ára?`,
      options: ['$85\\%$-kal csökkent', '$15\\%$-kal csökkent', '$15\\%$-kal nőtt', '$8{,}5\\%$-kal csökkent'],
      correctAnswer: 1,
      explanation: `A $0{,}85 = 85\\%$, ami az eredeti $100\\%$-hoz képest $100\\% - 85\\% = 15\\%$-os csökkenést jelent.`,
      questionTypeBadge: 'Szorzó értelmezése',
    },
    {
      id: 'szvalt8-e-4',
      question: `Egy gyűjtői kártya ára **$120\\%$-kal nőtt**. Melyik szorzóval számolhatjuk ki közvetlenül az új árát?`,
      options: ['$\\cdot 1{,}2$', '$\\cdot 1{,}12$', '$\\cdot 0{,}2$', '$\\cdot 2{,}2$'],
      correctAnswer: 3,
      explanation: `Az eredeti $100\\%$-hoz hozzáadódik a $120\\%$-os növekedés: $100\\% + 120\\% = 220\\% = 2{,}2$.`,
      questionTypeBadge: 'Szorzó-módszer',
    },
    {
      id: 'szvalt8-e-5',
      question: `Egy bankszámlára $100\\,000\\text{ Ft}$-ot helyezünk el évi $5\\%$-os kamatra. Mennyi pénzünk lesz $1$ év múlva?`,
      options: ['$150\\,000\\text{ Ft}$', '$105\\,000\\text{ Ft}$', '$110\\,000\\text{ Ft}$', '$100\\,500\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `Az $5\\%$-os növekedés szorzója $1{,}05$: $100\\,000 \\cdot 1{,}05 = 105\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Kamat szorzóval',
    },
    {
      id: 'szvalt8-e-6',
      question: `A szorzó-gép ábrája alapján egy termék ára $20\\%$-os leértékelés után $8000\\text{ Ft}$. Mennyi volt az eredeti ára?`,
      options: ['$10\\,000\\text{ Ft}$', '$9600\\text{ Ft}$', '$6400\\text{ Ft}$', '$12\\,000\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `A $20\\%$-os csökkentés szorzója $0{,}80$. Visszafelé osztunk vele: $8000 : 0{,}80 = 10\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás osztással',
      figure: (
        <MultiplierMachine
          mode="decrease"
          percentLabel="−20%"
          multiplierLabel="· 0,80"
          inverseLabel=": 0,80"
          originalValue="?"
          newValue="8 000 Ft"
          warningText="Visszafelé osztunk 0,80-nal — NEM 20%-ot adunk hozzá!"
          hideUnknown="original"
        />
      ),
    },
    {
      id: 'szvalt8-e-7',
      question: `Egy monitor árát $40\\,000\\text{ Ft}$-ról $46\\,000\\text{ Ft}$-ra emelték. Hány százalékos volt az áremelés, és mekkora a növekedési szorzó?`,
      options: ['$12\\%$ és $\\cdot 1{,}12$', '$20\\%$ és $\\cdot 1{,}2$', '$15\\%$ és $\\cdot 1{,}15$', '$15\\%$ és $\\cdot 0{,}85$'],
      correctAnswer: 2,
      explanation: `Az új és az eredeti ár hányadosa: $\\frac{46\\,000}{40\\,000} = 1{,}15$, tehát a szorzó $1{,}15$, ami $15\\%$-os áremelést jelent ($6000\\text{ Ft}$ növekedés).`,
      questionTypeBadge: 'Százalékos emelés',
    },
    {
      id: 'szvalt8-e-8',
      question: `Egy megtakarítási számla kamata $6\\%$-ról $8\\%$-ra nőtt. Hány **százalékponttal** nőtt a kamat?`,
      options: ['$25$ százalékponttal', '$33{,}3$ százalékponttal', '$14$ százalékponttal', '$2$ százalékponttal'],
      correctAnswer: 3,
      explanation: `A százalékpont a két százalékszám közvetlen különbsége: $8 - 6 = 2$ százalékpont.`,
      questionTypeBadge: 'Százalékpont',
    },
    {
      id: 'szvalt8-e-9',
      question: `Egy $12\\,000\\text{ Ft}$-os fülhallgató ára $15\\%$-kal csökkent. Mennyi lett az akciós ára?`,
      options: ['$10\\,000\\text{ Ft}$', '$10\\,200\\text{ Ft}$', '$10\\,800\\text{ Ft}$', '$9800\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $15\\%$-os csökkentés szorzója $0{,}85$: $12\\,000 \\cdot 0{,}85 = 10\\,200\\text{ Ft}$.`,
      questionTypeBadge: 'Szorzó-módszer',
    },
    {
      id: 'szvalt8-e-10',
      question: `Ha az $A$ mennyiség $25\\%$-kal több a $B$ mennyiségnél, akkor hogyan fejezhető ki $A$ a $B$ segítségével?`,
      options: ['$A = 0{,}25 B$', '$A = 0{,}75 B$', '$A = 1{,}25 B$', '$A = 2{,}5 B$'],
      correctAnswer: 2,
      explanation: `Itt $B$ a $100\\%$ alap, $A$ ennél $25\\%$-kal nagyobb, tehát $A = 125\\% \\cdot B = 1{,}25 B$.`,
      questionTypeBadge: 'Relatív összehasonlítás',
    },
  ],
  medium: [
    {
      id: 'szvalt8-m-1',
      question: `A szorzó-gép ábrája szerint egy termék ára $20\\%$-os áremelés után $14\\,400\\text{ Ft}$ lett. Mennyi volt az eredeti ára?`,
      options: ['$11\\,520\\text{ Ft}$', '$12\\,000\\text{ Ft}$', '$12\\,400\\text{ Ft}$', '$11\\,200\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $+20\\%$ szorzója $1{,}20$. Visszafelé osztunk vele: $14\\,400 : 1{,}20 = 12\\,000\\text{ Ft}$. (Ellenőrzés: $12\\,000 \\cdot 1{,}20 = 14\\,400\\text{ Ft}$.)`,
      questionTypeBadge: 'Visszaszámolás osztással',
      figure: (
        <MultiplierMachine
          mode="increase"
          percentLabel="+20%"
          multiplierLabel="· 1,20"
          inverseLabel=": 1,20"
          originalValue="?"
          newValue="14 400 Ft"
          hideUnknown="original"
        />
      ),
    },
    {
      id: 'szvalt8-m-2',
      question: `Egy gyümölcsösben a termés $12\\%$-át a fagy elvitte, így $616\\text{ kg}$ egészséges alma maradt. Hány kilogramm alma lett volna fagykár nélkül?`,
      options: ['$700\\text{ kg}$', '$690\\text{ kg}$', '$688\\text{ kg}$', '$720\\text{ kg}$'],
      correctAnswer: 0,
      explanation: `Az egészséges alma a teljes termés $100\\% - 12\\% = 88\\%$-a, vagyis a szorzó $0{,}88$. Osztással visszaszámolva: $616 : 0{,}88 = 700\\text{ kg}$.`,
      questionTypeBadge: 'Visszaszámolás osztással',
    },
    {
      id: 'szvalt8-m-3',
      question: `Egy bankban a kamatláb $10\\%$-ról $12\\%$-ra emelkedett. Hány **százalékponttal** és hány **százalékkal** nőtt a kamat?`,
      options: [
        '$20$ százalékponttal és $2\\%$-kal',
        '$2$ százalékponttal és $2\\%$-kal',
        '$2$ százalékponttal és $16{,}7\\%$-kal',
        '$2$ százalékponttal és $20\\%$-kal',
      ],
      correctAnswer: 3,
      explanation: `Közvetlen különbség: $12 - 10 = 2$ százalékpont. Relatív növekedés az eredeti $10\\%$-hoz viszonyítva: $\\frac{2}{10} = 20\\%$.`,
      questionTypeBadge: 'Százalék vs. százalékpont',
    },
    {
      id: 'szvalt8-m-4',
      question: `Egy táborban a fiúk száma $25\\%$-kal több, mint a lányoké. Az ábra segítségével mondd meg: hány százalékkal kevesebb a lányok száma a fiúkénál?`,
      options: ['$25\\%$-kal', '$15\\%$-kal', '$20\\%$-kal', '$30\\%$-kal'],
      correctAnswer: 2,
      explanation: `Ha a lányok száma $4$ rész, akkor a fiúké $5$ rész. A különbség $1$ rész, ami a fiúk $5$ részéhez képest $\\frac{1}{5} = 20\\%$.`,
      questionTypeBadge: 'Aszimmetria',
      figure: <AsymmetryCompareBars labelA="Fiúk" labelB="Lányok" blocksA={5} blocksB={4} hideUnknown />,
    },
    {
      id: 'szvalt8-m-5',
      question: `Egy kerékpáros sisak ára $15\\%$-os áremelés után $13\\,800\\text{ Ft}$ lett. Mennyi volt a sisak eredeti ára?`,
      options: ['$11\\,730\\text{ Ft}$', '$12\\,000\\text{ Ft}$', '$12\\,200\\text{ Ft}$', '$11\\,500\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $+15\\%$ szorzója $1{,}15$. Az eredeti ár: $13\\,800 : 1{,}15 = 12\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás osztással',
    },
    {
      id: 'szvalt8-m-6',
      question: `Egy sportcipő ára $35\\%$-os leértékelés után $11\\,700\\text{ Ft}$. Mennyi volt a cipő eredeti ára?`,
      options: ['$18\\,000\\text{ Ft}$', '$15\\,795\\text{ Ft}$', '$17\\,500\\text{ Ft}$', '$19\\,500\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `A $-35\\%$ szorzója $0{,}65$. Az eredeti ár: $11\\,700 : 0{,}65 = 18\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás osztással',
    },
    {
      id: 'szvalt8-m-7',
      question: `Az első árut megszorozzuk $1{,}36$-tal, a másodikat $0{,}64$-gyel. Hány százalékos változást jelent az egyik, illetve a másik?`,
      options: [
        '$+36\\%$ és $-64\\%$',
        '$+136\\%$ és $-64\\%$',
        '$+3{,}6\\%$ és $-3{,}6\\%$',
        '$+36\\%$ és $-36\\%$',
      ],
      correctAnswer: 3,
      explanation: `$1{,}36 - 1 = +0{,}36 \\implies +36\\%$; $0{,}64 - 1 = -0{,}36 \\implies -36\\%$.`,
      questionTypeBadge: 'Szorzó értelmezése',
    },
    {
      id: 'szvalt8-m-8',
      question: `Egy termék ára $8000\\text{ Ft}$-ról $10\\,400\\text{ Ft}$-ra emelkedett. Hány százalékos volt az áremelés?`,
      options: ['$24\\%$', '$25\\%$', '$30\\%$', '$23\\%$'],
      correctAnswer: 2,
      explanation: `A hányados: $\\frac{10\\,400}{8000} = 1{,}30$, vagyis a növekedés $+30\\%$.`,
      questionTypeBadge: 'Százalékos emelés',
    },
    {
      id: 'szvalt8-m-9',
      question: `Egy városi közvélemény-kutatáson egy javaslat támogatottsága $16\\%$-ról $20\\%$-ra nőtt. Hány **százalékkal** (relatíve) nőtt a támogatottság?`,
      options: ['$4\\%$-kal', '$25\\%$-kal', '$20\\%$-kal', '$16\\%$-kal'],
      correctAnswer: 1,
      explanation: `A növekedés $20 - 16 = 4$ százalékpont, ami az eredeti $16\\%$-hoz képest $\\frac{4}{16} = \\frac{1}{4} = 25\\%$-os relatív emelkedés.`,
      questionTypeBadge: 'Százalék vs. százalékpont',
    },
    {
      id: 'szvalt8-m-10',
      question: `Egy kisbolt árai $20\\%$-kal alacsonyabbak a nagyáruház árainál. Hány százalékkal **drágább** a nagyáruház a kisbolthoz képest?`,
      options: ['$25\\%$-kal', '$20\\%$-kal', '$16{,}7\\%$-kal', '$30\\%$-kal'],
      correctAnswer: 0,
      explanation: `Legyen a nagyáruház ára $100\\text{ Ft}$, ekkor a kisbolt ára $80\\text{ Ft}$. A kisbolthoz ($80\\text{ Ft}$) viszonyítva a nagyáruház többlete $\\frac{20}{80} = \\frac{1}{4} = 25\\%$.`,
      questionTypeBadge: 'Aszimmetria',
    },
  ],
  hard: [
    {
      id: 'szvalt8-h-1',
      question: `Egy könyv ára $12\\%$-os áremelés után $4480\\text{ Ft}$. Mennyibe kerülne ugyanez a könyv, ha az eredeti árából $15\\%$ kedvezményt adnának?`,
      options: ['$3808\\text{ Ft}$', '$3600\\text{ Ft}$', '$3400\\text{ Ft}$', '$3200\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `Eredeti ár: $4480 : 1{,}12 = 4000\\text{ Ft}$. Ebből $15\\%$ kedvezménnyel ($\\cdot 0{,}85$): $4000 \\cdot 0{,}85 = 3400\\text{ Ft}$.`,
      questionTypeBadge: 'Szorzó és visszaszámolás',
    },
    {
      id: 'szvalt8-h-2',
      question: `Egy osztályban a fiúk száma $50\\%$-kal több a lányok számánál. Az osztály tanulóinak hány százaléka lány?`,
      options: ['$33{,}3\\%$', '$40\\%$', '$50\\%$', '$45\\%$'],
      correctAnswer: 1,
      explanation: `Ha a lányok száma $L$, akkor a fiúké $1{,}5 L$, összesen $2{,}5 L$ diák van. A lányok aránya: $\\frac{L}{2{,}5 L} = \\frac{1}{2{,}5} = 0{,}40 = 40\\%$.`,
      questionTypeBadge: 'Relatív arány egészhez',
    },
    {
      id: 'szvalt8-h-3',
      question: `Egy $20\\%$-os akcióban $16\\,000\\text{ Ft}$-ért kínált kabát eredeti árát valaki tévesen $16\\,000 \\cdot 1{,}20$-nal számolja ki a helyes $16\\,000 : 0{,}80$ helyett. Mennyivel tér el a téves számítás a valódi eredeti ártól?`,
      options: [
        'Ugyanannyi ($19\\,200\\text{ Ft}$)',
        '$800\\text{ Ft}$-tal többet kap',
        '$1600\\text{ Ft}$-tal kevesebbet kap',
        '$800\\text{ Ft}$-tal kevesebbet kap',
      ],
      correctAnswer: 3,
      explanation: `Téves számítás: $16\\,000 \\cdot 1{,}20 = 19\\,200\\text{ Ft}$. Valódi eredeti ár: $16\\,000 : 0{,}80 = 20\\,000\\text{ Ft}$. A téves eredmény $800\\text{ Ft}$-tal kevesebb.`,
      questionTypeBadge: 'Visszaszámolási csapda',
    },
    {
      id: 'szvalt8-h-4',
      question: `Egy üdítő ára egy boltban $25\\%$-kal drágult, így ott $750\\text{ Ft}$-ba kerül. Egy másik boltban az eredetivel azonos árat $10\\%$-kal csökkentették. Mennyibe kerül az üdítő a második boltban?`,
      options: ['$540\\text{ Ft}$', '$562{,}5\\text{ Ft}$', '$600\\text{ Ft}$', '$500\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `Az eredeti ár: $750 : 1{,}25 = 600\\text{ Ft}$. A második boltban $10\\%$ csökkentés után: $600 \\cdot 0{,}90 = 540\\text{ Ft}$.`,
      questionTypeBadge: 'Szorzó és visszaszámolás',
    },
    {
      id: 'szvalt8-h-5',
      question: `Egy futóversenyen a nevezők száma tavalyról idénre $12{,}5\\%$-kal nőtt, így idén $180$ fő indult. Hányan indultak **tavaly**?`,
      options: ['$157$ fő', '$158$ fő', '$160$ fő', '$165$ fő'],
      correctAnswer: 2,
      explanation: `A $12{,}5\\%$-os növekedés szorzója $1{,}125 = \\frac{9}{8}$. Így a tavalyi létszám: $180 : \\frac{9}{8} = 180 \\cdot \\frac{8}{9} = 160$ fő.`,
      questionTypeBadge: 'Visszaszámolás osztással',
    },
    {
      id: 'szvalt8-h-6',
      question: `Az „A” termék ára $8\\%$-os emelés után $16\\,200\\text{ Ft}$ lett, a „B” termék ára pedig $8\\%$-os csökkentés után $13\\,800\\text{ Ft}$. Melyik termék volt drágább **eredetileg**, és mennyivel?`,
      options: [
        'Az „A” termék volt drágább $2400\\text{ Ft}$-tal',
        'Mindkettő pontosan ugyanannyiba került ($15\\,000\\text{ Ft}$)',
        'A „B” termék volt drágább $300\\text{ Ft}$-tal',
        'Az „A” termék volt drágább $1200\\text{ Ft}$-tal',
      ],
      correctAnswer: 1,
      explanation: `„A” eredeti ára: $16\\,200 : 1{,}08 = 15\\,000\\text{ Ft}$. „B” eredeti ára: $13\\,800 : 0{,}92 = 15\\,000\\text{ Ft}$. Eredetileg pontosan ugyanannyiba kerültek!`,
      questionTypeBadge: 'Két eredeti ár összehasonlítása',
    },
    {
      id: 'szvalt8-h-7',
      question: `Egy sós oldat töménysége $12\\%$ volt, majd bepárlással a töménysége relatíve $25\\%$-kal nőtt. Hány **százalékponttal** emelkedett az oldat töménysége?`,
      options: ['$25$ százalékponttal', '$15$ százalékponttal', '$37$ százalékponttal', '$3$ százalékponttal'],
      correctAnswer: 3,
      explanation: `Az új töménység: $12\\% \\cdot 1{,}25 = 15\\%$. A növekedés tehát $15 - 12 = 3$ százalékpont.`,
      questionTypeBadge: 'Százalék vs. százalékpont',
    },
    {
      id: 'szvalt8-h-8',
      question: `Ha $B$ értéke $40\\%$-kal kevesebb, mint $A$, akkor $A$ hány százalékkal több, mint $B$?`,
      options: ['$66\\frac{2}{3}\\%$-kal', '$40\\%$-kal', '$60\\%$-kal', '$50\\%$-kal'],
      correctAnswer: 0,
      explanation: `Ha $A = 100$, akkor $B = 60$. A különbség $40$, ami a $B = 60$-hoz viszonyítva $\\frac{40}{60} = \\frac{2}{3} = 66\\frac{2}{3}\\%$.`,
      questionTypeBadge: 'Aszimmetria',
    },
    {
      id: 'szvalt8-h-9',
      question: `Egy bolt januári bevétele $10\\%$-kal volt kevesebb a decemberinél, a februári bevétele pedig $20\\%$-kal volt több a decemberinél. Hány százalékkal volt nagyobb a februári bevétel a **januárinál**?`,
      options: ['$30\\%$-kal', '$25\\%$-kal', '$33\\frac{1}{3}\\%$-kal', '$35\\%$-kal'],
      correctAnswer: 2,
      explanation: `Legyen a decemberi bevétel $100$. Ekkor január $90$, február $120$. A februári többlet januárhoz képest: $\\frac{120 - 90}{90} = \\frac{30}{90} = \\frac{1}{3} = 33\\frac{1}{3}\\%$.`,
      questionTypeBadge: 'Közös alapú összehasonlítás',
    },
    {
      id: 'szvalt8-h-10',
      question: `Egy elektronikai eszköz árából $18\\%$ kedvezményt adtak, ami forintban pontosan $5400\\text{ Ft}$-ot jelentett. Mennyibe kerül az eszköz **akciósan**?`,
      options: ['$30\\,000\\text{ Ft}$', '$24\\,600\\text{ Ft}$', '$25\\,200\\text{ Ft}$', '$26\\,400\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `Ha az eredeti ár $18\\%$-a $5400\\text{ Ft}$, akkor az eredeti ár $5400 : 0{,}18 = 30\\,000\\text{ Ft}$. Az akciós ár ($82\\%$): $30\\,000 - 5400 = 24\\,600\\text{ Ft}$.`,
      questionTypeBadge: 'Kedvezményből akciós ár',
    },
  ],
  cheatSheets: [
    {
      title: 'Szorzó-módszer előre és visszafelé',
      items: [
        `Növekedés $+p\\% \\implies \\text{új} = \\text{eredeti} \\cdot \\left(1 + \\frac{p}{100}\\right)$ (pl. $+20\\% \\to \\cdot 1{,}2$; $+5\\% \\to \\cdot 1{,}05$; $+120\\% \\to \\cdot 2{,}2$).`,
        `Csökkenés $-p\\% \\implies \\text{új} = \\text{eredeti} \\cdot \\left(1 - \\frac{p}{100}\\right)$ (pl. $-20\\% \\to \\cdot 0{,}8$; $-15\\% \\to \\cdot 0{,}85$).`,
        `Visszaszámolás: $\\text{eredeti} = \\text{új} : \\text{szorzó}$ (soha ne az ellentett százalékkal számolj!).`,
      ],
    },
    {
      title: 'Százalék vagy százalékpont?',
      items: [
        `**Százalékpont:** két százalékos érték közvetlen különbsége ($10\\%$-ról $12\\%$-ra $= +2$ százalékpont).`,
        `**Százalék (relatív változás):** a változást elosztjuk az eredeti százalékkal ($\\frac{2}{10} = +20\\%$).`,
      ],
    },
    {
      title: 'Relatív összehasonlítás aszimmetriája',
      items: [
        `Mindig az a $100\\%$ alap, akihez hasonlítunk (a *-nál / -nél* ragos szó)!`,
        `$A$ $25\\%$-kal több $B$-nél ($A = 1{,}25 B$) $\\iff B$ **$20\\%$-kal kevesebb** $A$-nál ($B = 0{,}8 A$).`,
        `$A$ $50\\%$-kal több $B$-nél $\\iff B$ **$33\\frac{1}{3}\\%$-kal kevesebb** $A$-nál.`,
      ],
    },
    {
      title: 'Gyakori hibák elkerülése (OH 6. feladat)',
      items: [
        `Ellenőrizd az alapot: a $+5\\%$ szorzója $1{,}05$, **nem** $1{,}5$!`,
        `Százalékos változás keresésekor mindig az **eredeti értékkel** ossz: $\\frac{\\text{új} - \\text{eredeti}}{\\text{eredeti}} \\cdot 100\\%$.`,
      ],
    },
  ],
};
