import type { PracticeQuizSet } from '../../../../types';
import {
  MixtureBeakerDiagram,
  RatioChainLink,
  RatioPartsBar,
  RatioSimplifyCard,
} from '../figures';

/**
 * 5.2 Arány, arányos osztás – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Többtagú, törtes és tizedes arányok, arányok összekapcsolása (LKKT), keverékek hígítása/dúsítása, geometria és átlag.
 */
export const aranyQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'arany8-e-1',
      question: `Hozd a legegyszerűbb egész számokból álló alakra a $\\frac{1}{2} : \\frac{1}{5}$ arányt!`,
      options: ['$1 : 3$', '$2 : 5$', '$5 : 2$', '$1 : 10$'],
      correctAnswer: 2,
      explanation: `Szorozzuk meg mindkét tagot a nevezők legkisebb közös többszörösével ($10$-zel): $\\left(\\frac{1}{2} \\cdot 10\\right) : \\left(\\frac{1}{5} \\cdot 10\\right) = \\mathbf{5 : 2}$.`,
      questionTypeBadge: 'Törtes arány',
    },
    {
      id: 'arany8-e-2',
      question: `Egyszerűsítsd a lehető legkisebb egész számokra a $12 : 18 : 30$ háromtagú arányt!`,
      options: ['$2 : 3 : 5$', '$4 : 6 : 10$', '$6 : 9 : 15$', '$1 : 2 : 3$'],
      correctAnswer: 0,
      explanation: `Mindhárom tag osztható $6$-tal ($\\text{LNKO}(12; 18; 30) = 6$). Elosztva $6$-tal: $\\mathbf{2 : 3 : 5}$.`,
      questionTypeBadge: 'Háromtagú arány',
    },
    {
      id: 'arany8-e-3',
      question: `Írd fel a legegyszerűbb egész számokkal a $0{,}4 : 1{,}2$ arányt!`,
      options: ['$2 : 3$', '$1 : 3$', '$3 : 1$', '$4 : 12$'],
      correctAnswer: 1,
      explanation: `Szorozzunk $10$-zel ($4 : 12$), majd osszunk $4$-gyel: $\\mathbf{1 : 3}$.`,
      questionTypeBadge: 'Tizedes arány',
    },
    {
      id: 'arany8-e-4',
      question: `Három szám aránya $2 : 3 : 5$, és az összegük $90$. Mekkora a **középső** szám?`,
      options: ['$9$', '$18$', '$25$', '$27$'],
      correctAnswer: 3,
      explanation: `Összesen $2 + 3 + 5 = 10\\text{ rész} = 90$, tehát $1\\text{ rész} = 9$. A középső szám $3 \\cdot 9 = \\mathbf{27}$.`,
      questionTypeBadge: 'Háromtagú osztás',
    },
    {
      id: 'arany8-e-5',
      question: `Kövesd az ábra lépését! Melyik egész számokból álló arány egyenlő a $\\frac{3}{4} : \\frac{1}{2}$ aránnyal?`,
      options: ['$2 : 3$', '$3 : 2$', '$3 : 4$', '$6 : 2$'],
      correctAnswer: 1,
      explanation: `A nevezők legkisebb közös többszöröse $4$. Mindkét tagot $4$-gyel szorozva: $\\left(\\frac{3}{4} \\cdot 4\\right) : \\left(\\frac{1}{2} \\cdot 4\\right) = \\mathbf{3 : 2}$.`,
      questionTypeBadge: 'Törtes arány',
      figure: (
        <RatioSimplifyCard
          title="Törtes arány egyszerűsítése LKKT-val"
          steps={[
            { ratioText: '3/4 : 1/2', badge: 'nevezők: 4 és 2' },
            { ratioText: '? : ?', opText: 'szorzás 4-gyel (· 4)', badge: 'egész alak' },
          ]}
          hideUnknown
          maxWidth={390}
        />
      ),
    },
    {
      id: 'arany8-e-6',
      question: `Egy háromszög belső szögeinek aránya $1 : 2 : 3$. Mekkora a háromszög **legnagyobb** szöge?`,
      options: ['$60^\\circ$', '$75^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `A háromszög szögeinek összege $180^\\circ$, ami $1 + 2 + 3 = 6\\text{ rész}$. Így $1\\text{ rész} = 30^\\circ$, a legnagyobb szög pedig $3 \\cdot 30^\\circ = \\mathbf{90^\\circ}$.`,
      questionTypeBadge: 'Háromszög szögei',
    },
    {
      id: 'arany8-e-7',
      question: `Ha $a : b = 2 : 3$ és $b : c = 3 : 5$, mennyi az $a : b : c$ arány?`,
      options: ['$2 : 3 : 5$', '$4 : 6 : 5$', '$2 : 9 : 5$', '$6 : 9 : 10$'],
      correctAnswer: 0,
      explanation: `A közös $b$ tag már mindkét arányban $3$, így azonnal összeolvasható: $a : b : c = \\mathbf{2 : 3 : 5}$.`,
      questionTypeBadge: 'Arányok kapcsolása',
    },
    {
      id: 'arany8-e-8',
      question: `Mennyi a $75\\text{ cm} : 3\\text{ m}$ arány legegyszerűbb alakja?`,
      options: ['$25 : 1$', '$1 : 3$', '$3 : 4$', '$1 : 4$'],
      correctAnswer: 3,
      explanation: `Váltsuk át $3\\text{ m} = 300\\text{ cm}$-re: $75 : 300 \\xrightarrow{:75} \\mathbf{1 : 4}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
    },
    {
      id: 'arany8-e-9',
      question: `Három testvér $1 : 3 : 4$ arányban oszt el $6400\\text{ Ft}$-ot. Mennyit kap, aki a legkevesebbet kapja?`,
      options: ['$640\\text{ Ft}$', '$800\\text{ Ft}$', '$1600\\text{ Ft}$', '$2400\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `Összesen $1 + 3 + 4 = 8\\text{ rész} = 6400\\text{ Ft}$, ezért $1\\text{ rész} = \\mathbf{800\\text{ Ft}}$.`,
      questionTypeBadge: 'Háromtagú osztás',
    },
    {
      id: 'arany8-e-10',
      question: `A szalagdiagramon $150$ egységet osztunk el $2 : 3 : 5$ arányban. Mennyi $1\\text{ rész}$ értéke?`,
      options: ['$10$', '$12$', '$15$', '$30$'],
      correctAnswer: 2,
      explanation: `Összesen $2 + 3 + 5 = 10$ egyforma doboz van, tehát $1\\text{ rész} = 150 : 10 = \\mathbf{15}$.`,
      questionTypeBadge: 'Egységrész-diagram',
      figure: (
        <RatioPartsBar
          parts={[2, 3, 5]}
          labels={['A (2 rész)', 'B (3 rész)', 'C (5 rész)']}
          totalLabel="150"
          partValueLabel="1 rész = ?"
          hideUnknown={false}
          maxWidth={410}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'arany8-m-1',
      question: `Az ábra segítségével kapcsold össze a két arányt: ha $A : B = 2 : 3$ és $B : C = 4 : 7$, mennyi az $A : B : C$ arány legegyszerűbb egész számokkal?`,
      options: ['$2 : 12 : 7$', '$6 : 12 : 21$', '$8 : 12 : 21$', '$8 : 12 : 14$'],
      correctAnswer: 2,
      explanation: `A közös $B$ tag LKKT-ja $\\text{LKKT}(3; 4) = 12$. Az első arányt $4$-gyel ($8 : 12$), a másodikat $3$-mal ($12 : 21$) szorozzuk, így $A : B : C = \\mathbf{8 : 12 : 21}$.`,
      questionTypeBadge: 'Arányok kapcsolása',
      figure: (
        <RatioChainLink a1={2} b1={3} b2={4} c2={7} labels={['A', 'B', 'C']} hideUnknown maxWidth={410} />
      ),
    },
    {
      id: 'arany8-m-2',
      question: `Hozd a legegyszerűbb egész számokból álló alakra: $\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{4}$!`,
      options: ['$6 : 4 : 3$', '$4 : 3 : 2$', '$12 : 8 : 6$', '$3 : 4 : 6$'],
      correctAnswer: 0,
      explanation: `Szorozzunk a nevezők legkisebb közös többszörösével, $\\text{LKKT}(2; 3; 4) = 12$-vel: $6 : 4 : 3$.`,
      questionTypeBadge: 'Törtes arány',
    },
    {
      id: 'arany8-m-3',
      question: `Három szám aránya $3 : 5 : 7$, és a három szám **átlaga** $40$. Mekkora a legnagyobb szám?`,
      options: ['$28$', '$40$', '$49$', '$56$'],
      correctAnswer: 3,
      explanation: `Ha $3$ szám átlaga $40$, akkor az összegük $3 \\cdot 40 = 120$. Összesen $3 + 5 + 7 = 15\\text{ rész} = 120 \\implies 1\\text{ rész} = 8$. A legnagyobb szám $7 \\cdot 8 = \\mathbf{56}$.`,
      questionTypeBadge: 'Átlag és arány',
    },
    {
      id: 'arany8-m-4',
      question: `Egy téglalap két szomszédos oldalának aránya $2 : 5$, a kerülete pedig $56\\text{ cm}$. Mekkora a téglalap **területe**?`,
      options: ['$80\\text{ cm}^2$', '$160\\text{ cm}^2$', '$320\\text{ cm}^2$', '$640\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A félkerület $a + b = 56 : 2 = 28\\text{ cm}$, ami $2 + 5 = 7\\text{ rész}$. Így $1\\text{ rész} = 4\\text{ cm}$, az oldalak $8\\text{ cm}$ és $20\\text{ cm}$. A terület $8 \\cdot 20 = \\mathbf{160\\text{ cm}^2}$.`,
      questionTypeBadge: 'Geometriai arány',
    },
    {
      id: 'arany8-m-5',
      question: `Írd fel a legegyszerűbb egész számokkal az $1\\frac{1}{4} : 2\\frac{1}{2}$ arányt!`,
      options: ['$1 : 2$', '$2 : 5$', '$5 : 8$', '$3 : 5$'],
      correctAnswer: 0,
      explanation: `Alakítsuk át közönséges törtekké: $\\frac{5}{4} : \\frac{5}{2}$. Szorozzunk $4$-gyel ($5 : 10$), majd osszunk $5$-tel: $\\mathbf{1 : 2}$.`,
      questionTypeBadge: 'Vegyes szám aránya',
    },
    {
      id: 'arany8-m-6',
      question: `Két kiegészítő szög (amelyek összege $180^\\circ$) aránya $4 : 5$. Hány fok a két szög különbsége?`,
      options: ['$10^\\circ$', '$18^\\circ$', '$20^\\circ$', '$40^\\circ$'],
      correctAnswer: 2,
      explanation: `Összesen $4 + 5 = 9\\text{ rész} = 180^\\circ$, tehát $1\\text{ rész} = 20^\\circ$. A különbségük $5 - 4 = 1\\text{ rész}$, azaz $\\mathbf{20^\\circ}$.`,
      questionTypeBadge: 'Geometriai arány',
    },
    {
      id: 'arany8-m-7',
      question: `Szárazbeton készítéséhez homokot, sódert és cementet $3 : 5 : 2$ arányban kevernek (lásd az ábrát). Hány kg **sóder** kell $200\\text{ kg}$ keverékhez?`,
      options: ['$40\\text{ kg}$', '$60\\text{ kg}$', '$80\\text{ kg}$', '$100\\text{ kg}$'],
      correctAnswer: 3,
      explanation: `Összesen $3 + 5 + 2 = 10\\text{ rész} = 200\\text{ kg}$, tehát $1\\text{ rész} = 20\\text{ kg}$. A sóder $5\\text{ rész}$, vagyis $5 \\cdot 20 = \\mathbf{100\\text{ kg}}$.`,
      questionTypeBadge: 'Háromtagú keverék',
      figure: (
        <MixtureBeakerDiagram
          title="200 kg szárazbeton 3 : 5 : 2 arányban"
          components={[
            { label: 'Homok', amountLabel: '? kg', parts: 3, color: 'amber' },
            { label: 'Sóder', amountLabel: '? kg', parts: 5, color: 'indigo' },
            { label: 'Cement', amountLabel: '? kg', parts: 2, color: 'purple' },
          ]}
          totalLabel="200 kg (10 rész)"
          ratioLabel="3 : 5 : 2"
          hideUnknown
          maxWidth={400}
        />
      ),
    },
    {
      id: 'arany8-m-8',
      question: `Ha $a : b = 3 : 5$ és $b : c = 2 : 3$, akkor mennyi az **$a : c$** arány legegyszerűbb alakban?`,
      options: ['$1 : 2$', '$2 : 5$', '$3 : 5$', '$6 : 15$'],
      correctAnswer: 1,
      explanation: `Közös $b$: $\\text{LKKT}(5; 2) = 10$. Így $a : b = 6 : 10$ és $b : c = 10 : 15$. Tehát $a : c = 6 : 15 \\xrightarrow{:3} \\mathbf{2 : 5}$.`,
      questionTypeBadge: 'Arányok kapcsolása',
    },
    {
      id: 'arany8-m-9',
      question: `Egy versenyen három díjazott $4 : 7 : 9$ arányban osztja el a pénzdíjat. A legtöbbet és a legkevesebbet kapó versenyző díja között $30\\,000\\text{ Ft}$ a különbség. Mennyi volt a **teljes pénzdíj**?`,
      options: ['$90\\,000\\text{ Ft}$', '$100\\,000\\text{ Ft}$', '$120\\,000\\text{ Ft}$', '$150\\,000\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A különbség $9 - 4 = 5\\text{ rész} = 30\\,000\\text{ Ft}$, így $1\\text{ rész} = 6000\\text{ Ft}$. A teljes pénzdíj $4 + 7 + 9 = 20\\text{ rész}$, vagyis $20 \\cdot 6000 = \\mathbf{120\\,000\\text{ Ft}}$.`,
      questionTypeBadge: 'Különbségből az egész',
    },
    {
      id: 'arany8-m-10',
      question: `Mennyi a $0{,}45\\text{ óra} : 18\\text{ perc}$ arány legegyszerűbb egész számokkal felírt alakja?`,
      options: ['$3 : 2$', '$2 : 3$', '$5 : 2$', '$9 : 4$'],
      correctAnswer: 0,
      explanation: `Váltsuk át a $0{,}45\\text{ órát}$ percbe: $0{,}45 \\cdot 60 = 27\\text{ perc}$. Így $27 : 18 \\xrightarrow{:9} \\mathbf{3 : 2}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
    },
  ],
  hard: [
    {
      id: 'arany8-h-1',
      question: `Az ábra alapján $A : B = 3 : 5$ és $B : C = 4 : 3$. Ha $A + B + C = 141$, mekkora **$B$** értéke?`,
      options: ['$36$', '$45$', '$60$', '$75$'],
      correctAnswer: 2,
      explanation: `A közös $B$ LKKT-ja $\\text{LKKT}(5; 4) = 20$: $A : B = 12 : 20$ és $B : C = 20 : 15$, így $A : B : C = 12 : 20 : 15$. Összesen $47\\text{ rész} = 141 \\implies 1\\text{ rész} = 3$, tehát $B = 20 \\cdot 3 = \\mathbf{60}$.`,
      questionTypeBadge: 'Aránylánc és osztás',
      figure: (
        <RatioChainLink a1={3} b1={5} b2={4} c2={3} labels={['A', 'B', 'C']} hideUnknown maxWidth={410} />
      ),
    },
    {
      id: 'arany8-h-2',
      question: `Egy $18\\text{ dl}$-es kancsóban szörp és víz $1 : 5$ arányú keveréke van. Hány dl **szörpöt** kell hozzáönteni, hogy a szörp és a víz aránya $2 : 5$ legyen?`,
      options: ['$2\\text{ dl}$', '$3\\text{ dl}$', '$4\\text{ dl}$', '$6\\text{ dl}$'],
      correctAnswer: 1,
      explanation: `Eredetileg $1 + 5 = 6\\text{ rész} = 18\\text{ dl} \\implies 1\\text{ rész} = 3\\text{ dl}$, tehát $3\\text{ dl}$ szörp és $15\\text{ dl}$ víz van benne. A víz mennyisége ($15\\text{ dl}$) nem változik! Az új $2 : 5$ aránynál $5\\text{ rész} = 15\\text{ dl} \\implies 2\\text{ rész} = 6\\text{ dl}$ szörp kell, tehát még $6 - 3 = \\mathbf{3\\text{ dl}}$ szörpöt kell beleönteni.`,
      questionTypeBadge: 'Keverék dúsítása',
    },
    {
      id: 'arany8-h-3',
      question: `Egy háromszög oldalainak aránya $\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{4}$, a kerülete pedig $52\\text{ cm}$. Milyen hosszú a háromszög **legrövidebb** oldala?`,
      options: ['$12\\text{ cm}$', '$16\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Szorozzuk az arányt $12$-vel: $6 : 4 : 3$. Összesen $6 + 4 + 3 = 13\\text{ rész} = 52\\text{ cm} \\implies 1\\text{ rész} = 4\\text{ cm}$. A legrövidebb oldal $3 \\cdot 4 = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Törtes arány geometriában',
    },
    {
      id: 'arany8-h-4',
      question: `Négy szám aránya $1 : 2 : 4 : 5$, és a négy szám átlaga $21$. Mennyi a **legnagyobb** és a **legkisebb** szám szorzata?`,
      options: ['$120$', '$175$', '$210$', '$245$'],
      correctAnswer: 3,
      explanation: `A négy szám összege $4 \\cdot 21 = 84$. Összesen $1 + 2 + 4 + 5 = 12\\text{ rész} = 84 \\implies 1\\text{ rész} = 7$. A legkisebb szám $7$, a legnagyobb $5 \\cdot 7 = 35$. Szorzatuk: $7 \\cdot 35 = \\mathbf{245}$.`,
      questionTypeBadge: 'Átlag és négytagú arány',
    },
    {
      id: 'arany8-h-5',
      question: `Anna és Cili pénzének aránya $2 : 3$, míg Bea és Cili pénzének aránya $5 : 4$. Ha Beának $14\\,000\\text{ Ft}$-tal több pénze van, mint Annának, hány forintja van **Cilinek**?`,
      options: ['$16\\,000\\text{ Ft}$', '$24\\,000\\text{ Ft}$', '$28\\,000\\text{ Ft}$', '$30\\,000\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `Itt **Cili** a közös szereplő! $\\text{LKKT}(3; 4) = 12$: Anna : Cili $= 8 : 12$, Bea : Cili $= 15 : 12$, tehát Anna : Bea : Cili $= 8 : 15 : 12$. Bea és Anna különbsége $15 - 8 = 7\\text{ rész} = 14\\,000\\text{ Ft} \\implies 1\\text{ rész} = 2000\\text{ Ft}$. Cilinek $12 \\cdot 2000 = \\mathbf{24\\,000\\text{ Ft}}$ van.`,
      questionTypeBadge: 'Közös tag trükkös sorrendben',
    },
    {
      id: 'arany8-h-6',
      question: `Egy téglalap területe $135\\text{ cm}^2$, két szomszédos oldalának aránya pedig $3 : 5$. Mekkora a téglalap **kerülete**?`,
      options: ['$24\\text{ cm}$', '$36\\text{ cm}$', '$48\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Legyen az egyik oldal $3x$, a másik $5x$. A terület $3x \\cdot 5x = 15x^2 = 135 \\implies x^2 = 9 \\implies x = 3\\text{ cm}$. Az oldalak $9\\text{ cm}$ és $15\\text{ cm}$, így a kerület $2 \\cdot (9 + 15) = \\mathbf{48\\text{ cm}}$.`,
      questionTypeBadge: 'Terület és arány',
    },
    {
      id: 'arany8-h-7',
      question: `Két pozitív szám aránya $3 : 4$. Ha mindkét számhoz hozzáadunk $5$-öt, az új arányuk $4 : 5$ lesz. Mennyi volt a két szám **eredeti összege**?`,
      options: ['$35$', '$28$', '$42$', '$49$'],
      correctAnswer: 0,
      explanation: `Mivel mindkét számhoz ugyanannyit adtunk hozzá, a különbségük változatlan ($4 - 3 = 1$ rész és $5 - 4 = 1$ rész, tehát mindkét arányban ugyanakkora $1$ egységrész szerepel!). Minden szám $1$ résszel, azaz $5$-tel nőtt, így $1\\text{ rész} = 5$. A két szám eredetileg $15$ és $20$ volt, összegük $\\mathbf{35}$.`,
      questionTypeBadge: 'Állandó különbség elve',
    },
    {
      id: 'arany8-h-8',
      question: `Egy $24\\text{ dl}$-es gyümölcskoktélban a narancs-, mangó- és ananászlé aránya $3 : 2 : 1$ (lásd az ábrát). Hány dl **ananászlevet** kell még hozzáönteni, hogy az **ananászlé és a narancslé** aránya $1 : 2$ legyen?`,
      options: ['$1\\text{ dl}$', '$2\\text{ dl}$', '$3\\text{ dl}$', '$4\\text{ dl}$'],
      correctAnswer: 1,
      explanation: `Összesen $6\\text{ rész} = 24\\text{ dl} \\implies 1\\text{ rész} = 4\\text{ dl}$. Így $12\\text{ dl}$ narancs-, $8\\text{ dl}$ mangó- és $4\\text{ dl}$ ananászlé van benne. A narancslé ($12\\text{ dl}$) marad: az $1 : 2$ arányhoz $12 : 2 = 6\\text{ dl}$ ananászlé kell, tehát még $6 - 4 = \\mathbf{2\\text{ dl}}$-t kell hozzáönteni.`,
      questionTypeBadge: 'Többfázisú keverék',
      figure: (
        <MixtureBeakerDiagram
          title="24 dl koktél 3 : 2 : 1 arányban"
          components={[
            { label: 'Narancs', amountLabel: '? dl', parts: 3, color: 'amber' },
            { label: 'Mangó', amountLabel: '? dl', parts: 2, color: 'purple' },
            { label: 'Ananász', amountLabel: '? dl', parts: 1, color: 'emerald' },
          ]}
          totalLabel="24 dl (6 rész)"
          ratioLabel="3 : 2 : 1"
          hideUnknown
          maxWidth={400}
        />
      ),
    },
    {
      id: 'arany8-h-9',
      question: `Egy derékszögű háromszög két hegyesszögének aránya $2 : 7$. Hány fokkal nagyobb a nagyobbik hegyesszög a kisebbiknél?`,
      options: ['$20^\\circ$', '$35^\\circ$', '$40^\\circ$', '$50^\\circ$'],
      correctAnswer: 3,
      explanation: `A derékszögű háromszög két hegyesszögének összege $180^\\circ - 90^\\circ = 90^\\circ$. Ez $2 + 7 = 9\\text{ rész}$, tehát $1\\text{ rész} = 10^\\circ$. A különbségük $7 - 2 = 5\\text{ rész} = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'arany8-h-10',
      question: `Egy dobozban $48$ golyó van (piros, kék és zöld). A piros és kék golyók aránya $2 : 3$, a zöld golyók száma pedig a pirosakénak pontosan a $1{,}5$-szerese. Hány **kék** golyó van a dobozban?`,
      options: ['$12$', '$16$', '$18$', '$24$'],
      correctAnswer: 2,
      explanation: `Ha a piros $2\\text{ rész}$, akkor a kék $3\\text{ rész}$, a zöld pedig $1{,}5 \\cdot 2 = 3\\text{ rész}$. Így $\\text{piros} : \\text{kék} : \\text{zöld} = 2 : 3 : 3$. Összesen $8\\text{ rész} = 48 \\implies 1\\text{ rész} = 6$, ezért a kék golyók száma $3 \\cdot 6 = \\mathbf{18}$.`,
      questionTypeBadge: 'Összetett feltétel aránnyá',
    },
  ],
  cheatSheets: [
    {
      title: 'Törtes és tizedes arányok',
      items: [
        'Törteknél szorozz minden tagot a nevezők LKKT-jával: 1/2 : 1/3 = 3 : 2 (· 6).',
        'Vegyes számot előbb írj át közönséges törtté!',
        'Tizedes törteknél szorozz 10-zel / 100-zal, majd egyszerűsíts: 0,6 : 1,5 = 6 : 15 = 2 : 5.',
      ],
    },
    {
      title: 'Arányok összekapcsolása',
      items: [
        'Ha A : B és B : C adott, keresd a közös B tag két értékének LKKT-ját!',
        'Mindkét arány MINDKÉT tagját szorozd meg ugyanannyival, ne csak a közös B-t!',
        'Példa: A : B = 2 : 3 és B : C = 4 : 5 → LKKT(3; 4) = 12 → A : B : C = 8 : 12 : 15.',
      ],
    },
    {
      title: 'Geometriai és átlagos trükkök',
      items: [
        'Háromszög belső szögei: az arányrészek összege = 180° (derékszögűben a két hegyesszög = 90°).',
        'Téglalap kerületéből: előbb felezd a kerületet (a + b = K : 2), és azt oszd el (a + b) részre!',
        'Adott átlagból: összeg = darabszám · átlag; csak utána oszd az arányrészek összegével.',
      ],
    },
    {
      title: 'Keverékek és utólagos változtatás',
      items: [
        'Ha csak az egyik összetevőt öntjük hozzá (pl. vizet vagy szörpöt), a másik összetevő változatlan marad!',
        'A változatlan összetevőből számold ki az új 1 egységrész értékét.',
        'Végül mindig ellenőrizd: stimmel-e az új arány és az összes feltétel!',
      ],
    },
  ],
};
