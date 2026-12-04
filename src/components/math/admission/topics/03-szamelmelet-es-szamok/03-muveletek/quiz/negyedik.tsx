import type { PracticeQuizSet } from '../../../../types';
import {
  IntegerNumberLine,
  NumberPyramid,
  OperationTableGrid,
  OrderStepsLadder,
} from '../figures';

/**
 * 3.3 Műveletek, műveleti sorrend, egész számok – gyakorló kvíz a 4. osztályosoknak ('8-osztaly').
 * Alapműveletek és tagjaik, műveleti sorrend (zárójel, balról jobbra), ügyes számolás,
 * maradékos osztás, számpiramis és hiányzó szám keresése – negatív számok nélkül.
 */
export const muveletekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'muv4-e-1',
      question: `Mennyi a $45 - 7 \\cdot 5$ kifejezés értéke?`,
      options: ['$190$', '$10$', '$15$', '$20$'],
      correctAnswer: 1,
      explanation: `Előbb a szorzást végezzük el: $7 \\cdot 5 = 35$, utána a kivonást: $45 - 35 = 10$. A $190$ a hibás balról jobbra haladásból ($38 \\cdot 5$) adódna.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'muv4-e-2',
      question: `Számítsd ki: $24 : 3 \\cdot 2$!`,
      options: ['$4$', '$12$', '$16$', '$18$'],
      correctAnswer: 2,
      explanation: `Az osztás és a szorzás azonos rangú műveletek, ezért **balról jobbra** haladunk: $24 : 3 = 8$, majd $8 \\cdot 2 = 16$. (A $4$ akkor jönne ki, ha előbb szoroznál: $24 : 6$.)`,
      questionTypeBadge: 'Balról jobbra',
      figure: <OrderStepsLadder level="4" maxWidth={340} />,
    },
    {
      id: 'muv4-e-3',
      question: `Mennyi az $(18 + 12) : 6$ műveletsor eredménye?`,
      options: ['$20$', '$6$', '$15$', '$5$'],
      correctAnswer: 3,
      explanation: `Mindig a zárójellel kezdünk: $18 + 12 = 30$, majd $30 : 6 = 5$. A $20$ a zárójel elhagyásából ($18 + 12 : 6$) adódna.`,
      questionTypeBadge: 'Zárójel',
    },
    {
      id: 'muv4-e-4',
      question: `Mennyi a $4 \\cdot 19 \\cdot 25$ szorzat értéke?`,
      options: ['$1900$', '$190$', '$760$', '$1925$'],
      correctAnswer: 0,
      explanation: `Ügyes csoportosítással: $(4 \\cdot 25) \\cdot 19 = 100 \\cdot 19 = 1900$.`,
      questionTypeBadge: 'Ügyes számolás',
    },
    {
      id: 'muv4-e-5',
      question: `Melyik számot rejti a $\\square$, ha $\\square + 38 = 95$?`,
      options: ['$133$', '$57$', '$47$', '$67$'],
      correctAnswer: 1,
      explanation: `Összeadásnál a hiányzó összeadandót kivonással kapjuk meg: $\\square = 95 - 38 = 57$. Ellenőrzés: $57 + 38 = 95$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'muv4-e-6',
      question: `Egy kivonásban a **kisebbítendő** $120$, a **kivonandó** $45$. Mennyi a **különbség**?`,
      options: ['$165$', '$85$', '$75$', '$65$'],
      correctAnswer: 2,
      explanation: `A különbség a kisebbítendő és a kivonandó különbsége: $120 - 45 = 75$.`,
      questionTypeBadge: 'Műveletek nevei',
    },
    {
      id: 'muv4-e-7',
      question: `Mennyi a $82 : 9$ maradékos osztás eredménye?`,
      options: ['$8$, maradék $10$', '$9$, maradék $2$', '$8$, maradék $2$', '$9$, maradék $1$'],
      correctAnswer: 3,
      explanation: `$9 \\cdot 9 = 81$, és $82 - 81 = 1$, tehát a hányados $9$, a maradék $1$ (kisebb, mint az osztó $9$).`,
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'muv4-e-8',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **?** helyére?`,
      options: ['$26$', '$64$', '$24$', '$36$'],
      correctAnswer: 0,
      explanation: `A felső tégla a két alsó összege, tehát $? + 19 = 45 \\implies ? = 45 - 19 = 26$. Ellenőrzés: $26 + 19 = 45$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['45'],
            ['?', '19'],
          ]}
          maxWidth={280}
        />
      ),
    },
    {
      id: 'muv4-e-9',
      question: `Számold ki fejben: $37 + 68 + 63$!`,
      options: ['$158$', '$168$', '$178$', '$148$'],
      correctAnswer: 1,
      explanation: `A $37$ és a $63$ összege kerek $100$: $(37 + 63) + 68 = 100 + 68 = 168$.`,
      questionTypeBadge: 'Ügyes számolás',
    },
    {
      id: 'muv4-e-10',
      question: `Melyik számot rejti a $\\square$, ha $72 : \\square = 8$?`,
      options: ['$8$', '$64$', '$9$', '$576$'],
      correctAnswer: 2,
      explanation: `Az osztót keressük: $\\square = 72 : 8 = 9$. Ellenőrzés: $72 : 9 = 8$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
  ],
  medium: [
    {
      id: 'muv4-m-1',
      question: `Számítsd ki: $48 : 8 \\cdot 3 + 5$!`,
      options: ['$7$', '$48$', '$23$', '$28$'],
      correctAnswer: 2,
      explanation: `Előbb balról jobbra az osztás és a szorzás: $48 : 8 = 6$, majd $6 \\cdot 3 = 18$. Végül az összeadás: $18 + 5 = 23$.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'muv4-m-2',
      question: `Mennyi a $75 - (14 + 6 \\cdot 3)$ kifejezés értéke?`,
      options: ['$43$', '$15$', '$55$', '$33$'],
      correctAnswer: 0,
      explanation: `A zárójelen belül a szorzás az első: $6 \\cdot 3 = 18$, majd $14 + 18 = 32$. Végül $75 - 32 = 43$.`,
      questionTypeBadge: 'Zárójel',
      figure: <OrderStepsLadder level="4" maxWidth={340} />,
    },
    {
      id: 'muv4-m-3',
      question: `Mennyi a $8 \\cdot 27 \\cdot 125$ szorzat értéke?`,
      options: ['$2700$', '$27\\,000$', '$270\\,000$', '$2160$'],
      correctAnswer: 1,
      explanation: `Mivel $8 \\cdot 125 = 1000$, ügyes csoportosítással $(8 \\cdot 125) \\cdot 27 = 1000 \\cdot 27 = 27\\,000$.`,
      questionTypeBadge: 'Ügyes számolás',
    },
    {
      id: 'muv4-m-4',
      question: `Melyik számot rejti a $\\square$, ha $140 - \\square = 58$?`,
      options: ['$198$', '$92$', '$72$', '$82$'],
      correctAnswer: 3,
      explanation: `A kivonandót keressük: $\\square = 140 - 58 = 82$. A $198$ tipikus hiba (összeadás kivonás helyett).`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'muv4-m-5',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **?** helyére?`,
      options: ['$14$', '$15$', '$16$', '$25$'],
      correctAnswer: 1,
      explanation: `A $27$ alatti két szám a $12$ és a $?$, ezért $? = 27 - 12 = 15$. Ellenőrzés a jobb oldalon is: $15 + 22 = 37$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['64'],
            ['27', '37'],
            ['12', '?', '22'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv4-m-6',
      question: `Számold ki ügyesen: $380 - 47 - 53$!`,
      options: ['$280$', '$386$', '$270$', '$290$'],
      correctAnswer: 0,
      explanation: `A két kivonandó összege $47 + 53 = 100$, így $380 - (47 + 53) = 380 - 100 = 280$.`,
      questionTypeBadge: 'Ügyes számolás',
    },
    {
      id: 'muv4-m-7',
      question: `Mennyi a $140$ és a $260$ **összegének** a **negyede**?`,
      options: ['$205$', '$150$', '$100$', '$80$'],
      correctAnswer: 2,
      explanation: `Először az összeg: $140 + 260 = 400$, ennek a negyede: $400 : 4 = 100$. (A $205$ a $140 + 260 : 4$ hibás sorrendből adódna.)`,
      questionTypeBadge: 'Szöveges kifejezés',
    },
    {
      id: 'muv4-m-8',
      question: `Az összeadótáblázatban a belső mezők a sor és az oszlop fejlécének összegei. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$43$', '$57$', '$37$', '$47$'],
      correctAnswer: 3,
      explanation: `A második sor fejléce a $15$-ös oszlopból: $34 - 15 = 19$. Így a jobb alsó mező: $19 + 28 = 47$.`,
      questionTypeBadge: 'Műveleti táblázat',
      figure: (
        <OperationTableGrid
          opSymbol="+"
          headersTop={['15', '28']}
          headersLeft={['12', '?']}
          cells={[
            ['27', '40'],
            ['34', '?'],
          ]}
          maxWidth={260}
        />
      ),
    },
    {
      id: 'muv4-m-9',
      question: `Anna $2000$ Ft-tal ment a boltba. Vett $4$ darab $290$ Ft-os kiflit és egy $420$ Ft-os tejet. Hány forintja maradt?`,
      options: ['$420$ Ft', '$520$ Ft', '$320$ Ft', '$1290$ Ft'],
      correctAnswer: 0,
      explanation: `A $4$ kifli ára $4 \\cdot 290 = 1160$ Ft. A tejjel együtt $1160 + 420 = 1580$ Ft-ot fizetett. Maradt: $2000 - 1580 = 420$ Ft.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'muv4-m-10',
      question: `Egy számot megszoroztunk $4$-gyel, majd hozzáadtunk $15$-öt, és $51$-et kaptunk. Melyik ez a szám?`,
      options: ['$16$', '$9$', '$8$', '$12$'],
      correctAnswer: 1,
      explanation: `Visszafelé számolunk: $51 - 15 = 36$, majd $36 : 4 = 9$. Ellenőrzés: $9 \\cdot 4 + 15 = 36 + 15 = 51$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
  ],
  hard: [
    {
      id: 'muv4-h-1',
      question: `Melyik számot rejti a $\\square$, ha $120 - (\\square \\cdot 5 + 15) = 45$?`,
      options: ['$15$', '$9$', '$12$', '$18$'],
      correctAnswer: 2,
      explanation: `A zárójel értéke $120 - 45 = 75$. Tehát $\\square \\cdot 5 + 15 = 75 \\implies \\square \\cdot 5 = 60 \\implies \\square = 60 : 5 = 12$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'muv4-h-2',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **jobb alsó** sarokba?`,
      options: ['$33$', '$25$', '$42$', '$31$'],
      correctAnswer: 0,
      explanation: `A második sor bal téglája $100 - 58 = 42$. A harmadik sor középső téglája $42 - 17 = 25$. Így a jobb alsó sarok $58 - 25 = 33$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['100'],
            ['?', '58'],
            ['17', '?', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv4-h-3',
      question: `Hova tegyünk egy zárójelpárt az $50 - 30 : 5 + 5$ kifejezésbe, hogy az értéke **$9$** legyen?`,
      options: [
        '$50 - 30 : (5 + 5)$',
        '$(50 - 30) : 5 + 5$',
        '$50 - (30 : 5 + 5)$',
        '$(50 - 30 : 5) + 5$',
      ],
      correctAnswer: 1,
      explanation: `$(50 - 30) : 5 + 5 = 20 : 5 + 5 = 4 + 5 = 9$. A többi zárójelezés eredménye sorrendben $47$, $39$ és $49$.`,
      questionTypeBadge: 'Zárójelezés',
    },
    {
      id: 'muv4-h-4',
      question: `A számegyenesen a $14$-ről indulva először jobbra ugrunk $18$-at (ahogy az ábra mutatja), majd onnan **balra** lépünk $9$-et. Hova jutunk végül?`,
      options: ['$32$', '$21$', '$25$', '$23$'],
      correctAnswer: 3,
      explanation: `Az első ugrás után $14 + 18 = 32$-re érünk, majd onnan $9$-et balra lépve $32 - 9 = 23$-ra jutunk.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <IntegerNumberLine
          from={0}
          to={40}
          step={5}
          start={14}
          jump={18}
          hideResult={true}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'muv4-h-5',
      question: `A szorzótáblázatban minden belső mező a sor és az oszlop fejlécének szorzata. Melyik szám kerül a **jobb alsó** sarokba?`,
      options: ['$63$', '$81$', '$72$', '$64$'],
      correctAnswer: 2,
      explanation: `Az első sorból $5 \\cdot ? = 35 \\implies$ a középső oszlop $7$. A második sorból $? \\cdot 7 = 56 \\implies$ a második sor fejléce $8$. Így a jobb alsó mező $8 \\cdot 9 = 72$.`,
      questionTypeBadge: 'Műveleti táblázat',
      figure: (
        <OperationTableGrid
          opSymbol="·"
          headersTop={['4', '?', '9']}
          headersLeft={['5', '?']}
          cells={[
            ['20', '35', '45'],
            ['?', '56', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv4-h-6',
      question: `Mennyi a $15$ és az $5$ **összegének**, valamint **különbségének** a **szorzata**?`,
      options: ['$200$', '$100$', '$70$', '$250$'],
      correctAnswer: 0,
      explanation: `Az összeg $15 + 5 = 20$, a különbség $15 - 5 = 10$. A kettő szorzata: $20 \\cdot 10 = 200$.`,
      questionTypeBadge: 'Műveletek nevei',
    },
    {
      id: 'muv4-h-7',
      question: `Egy számot $6$-tal elosztva a hányados $14$, a maradék pedig a **lehető legnagyobb**. Melyik ez a szám?`,
      options: ['$84$', '$90$', '$85$', '$89$'],
      correctAnswer: 3,
      explanation: `A $6$-tal való osztásnál a legnagyobb lehetséges maradék $5$ (kisebbnek kell lennie az osztónál). A szám: $14 \\cdot 6 + 5 = 84 + 5 = 89$.`,
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'muv4-h-8',
      question: `Két szám összege $64$, a különbségük $18$. Melyik a **nagyobbik** szám?`,
      options: ['$23$', '$41$', '$46$', '$32$'],
      correctAnswer: 1,
      explanation: `Ha az összeghez hozzáadjuk a különbséget, a nagyobb szám kétszeresét kapjuk: $(64 + 18) : 2 = 82 : 2 = 41$. Ellenőrzés: a másik szám $64 - 41 = 23$, és $41 - 23 = 18$.`,
      questionTypeBadge: 'Összeg és különbség',
    },
    {
      id: 'muv4-h-9',
      question: `Számold ki ügyesen: $25 \\cdot 16 \\cdot 125 \\cdot 2$!`,
      options: ['$10\\,000$', '$50\\,000$', '$100\\,000$', '$200\\,000$'],
      correctAnswer: 2,
      explanation: `Bontsuk fel a $16$-ot $4 \\cdot 4$-re: $(25 \\cdot 4) \\cdot (125 \\cdot 4 \\cdot 2) = (25 \\cdot 4) \\cdot (125 \\cdot 8) = 100 \\cdot 1000 = 100\\,000$.`,
      questionTypeBadge: 'Ügyes számolás',
    },
    {
      id: 'muv4-h-10',
      question: `Gondoltam egy számra. Elosztottam $3$-mal, a kapott számhoz hozzáadtam $12$-t, majd az eredményt megszoroztam $4$-gyel, így $80$-at kaptam. Melyik számra gondoltam?`,
      options: ['$24$', '$16$', '$28$', '$36$'],
      correctAnswer: 0,
      explanation: `Visszafelé végezzük a fordított műveleteket: $80 : 4 = 20$, majd $20 - 12 = 8$, végül $8 \\cdot 3 = 24$. Ellenőrzés: $(24 : 3 + 12) \\cdot 4 = (8 + 12) \\cdot 4 = 80$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
  ],
  cheatSheets: [
    {
      title: 'A műveleti sorrend',
      items: [
        '1. Zárójelek: mindig a zárójelen belüli résszel kezdd!',
        '2. Szorzás és osztás: magasabb rendű, egymás mellett balról jobbra haladj (24 : 4 · 2 = 12).',
        '3. Összeadás és kivonás: egymás mellett balról jobbra haladj.',
      ],
    },
    {
      title: 'A műveletek tagjai',
      items: [
        'Összeadás: összeadandó + összeadandó = összeg.',
        'Kivonás: kisebbítendő − kivonandó = különbség.',
        'Szorzás: tényező · tényező = szorzat. Osztás: osztandó : osztó = hányados.',
        'Nullával osztani tilos!',
      ],
    },
    {
      title: 'Ügyes számolás fejben',
      items: [
        'Összeadás és szorzás felcserélhető és csoportosítható.',
        'Kerek szorzatok: 2 · 5 = 10, 4 · 25 = 100, 8 · 125 = 1000.',
        'Két szám egymás utáni kivonása: 150 − 37 − 63 = 150 − (37 + 63) = 50.',
      ],
    },
    {
      title: 'Hiányzó számok és ellenőrzés',
      items: [
        'Ha a kivonandó hiányzik (70 − □ = 28), kivonással számolunk: □ = 70 − 28.',
        'Ha az osztó hiányzik (72 : □ = 8), osztással számolunk: □ = 72 : 8.',
        'Maradékos osztásnál a maradék mindig kisebb az osztónál.',
      ],
    },
  ],
};
