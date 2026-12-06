import type { PracticeQuizSet } from '../../../../types';
import {
  BalanceMeanFigure,
  ModeFrequencyBars,
  RangeAndOutlierLine,
  SortedMedianStrip,
  WeightedMeanTable,
} from '../figures';

/**
 * 11.3 Középértékek – gyakorló kvíz a 8. osztályosoknak (4 évfolyamos gimnáziumi felvételi, '9-osztaly').
 * Átlag, medián (páratlan/páros), módusz, terjedelem, súlyozott és egyesített átlag, transzformációk és kiugró érték.
 */
export const kozepertekekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kozep8-e-1',
      question: `Mennyi a $14; 5; 9; 2; 11$ adatsor mediánja?`,
      options: ['$5$', '$8{,}2$', '$9$', '$11$'],
      correctAnswer: 2,
      explanation: `Növekvő sorba rendezve: $2; 5; 9; 11; 14$. Öt adatnál a $3.$ elem a középső, tehát a medián **$9$**.`,
      questionTypeBadge: 'Medián (páratlan)',
    },
    {
      id: 'kozep8-e-2',
      question: `Mennyi a $12; 4; 8; 16; 6; 10$ adatsor mediánja?`,
      options: ['$8$', '$9$', '$9{,}3$', '$10$'],
      correctAnswer: 1,
      explanation: `Sorba rendezve: $4; 6; 8; 10; 12; 16$. Hat adatnál a $3.$ és $4.$ elem átlaga a medián: $(8 + 10) : 2 = \\mathbf{9}$.`,
      questionTypeBadge: 'Medián (páros)',
    },
    {
      id: 'kozep8-e-3',
      question: `Mennyi az ábrán látható, már növekvő sorba rendezett adatsor mediánja?`,
      options: ['$7$', '$9$', '$9{,}5$', '$11$'],
      correctAnswer: 1,
      explanation: `Hat adat van, ezért a két középső elem ($7$ és $11$) számtani átlaga adja a mediánt: $(7 + 11) : 2 = \\mathbf{9}$.`,
      questionTypeBadge: 'Medián ábráról',
      figure: (
        <SortedMedianStrip
          values={[3, 5, 7, 11, 14, 18]}
          highlightMedian={false}
          title="Rendezett adatsor (n = 6)"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep8-e-4',
      question: `Mennyi az $5; 8; 11; 12; 14$ számok számtani átlaga?`,
      options: ['$9$', '$10$', '$11$', '$12$'],
      correctAnswer: 1,
      explanation: `Összegük $5 + 8 + 11 + 12 + 14 = 50$, elosztva $5$-tel: $50 : 5 = \\mathbf{10}$.`,
      questionTypeBadge: 'Számtani átlag',
    },
    {
      id: 'kozep8-e-5',
      question: `Mennyi a $-5; -2; 0; 3; 7$ adatsor terjedelme?`,
      options: ['$2$', '$7$', '$10$', '$12$'],
      correctAnswer: 3,
      explanation: `A terjedelem $\\max - \\min = 7 - (-5) = 7 + 5 = \\mathbf{12}$.`,
      questionTypeBadge: 'Terjedelem',
    },
    {
      id: 'kozep8-e-6',
      question: `A diagram egy röpdolgozat pontszámainak eloszlását mutatja. Mi az adatsor módusza?`,
      options: ['$5$', '$6$ és $8$', '$7$', 'Nincs módusz'],
      correctAnswer: 1,
      explanation: `A $6$ pontos és a $8$ pontos oszlop is $5$ fővel a legmagasabb, ezért két módusz van: **$6$ és $8$**.`,
      questionTypeBadge: 'Módusz diagramból',
      figure: (
        <ModeFrequencyBars
          items={[
            { label: '5', count: 2 },
            { label: '6', count: 5 },
            { label: '7', count: 3 },
            { label: '8', count: 5 },
            { label: '9', count: 1 },
          ]}
          highlightModes={false}
          xAxisLabel="Pontszám"
          yAxisLabel="fő"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep8-e-7',
      question: `Nyolc adat számtani átlaga $6{,}5$. Mennyi a nyolc adat összege?`,
      options: ['$48$', '$50$', '$52$', '$56$'],
      correctAnswer: 2,
      explanation: `Az összeg $\\text{átlag} \\cdot \\text{darabszám} = 6{,}5 \\cdot 8 = \\mathbf{52}$.`,
      questionTypeBadge: 'Összeg és átlag',
    },
    {
      id: 'kozep8-e-8',
      question: `Öt adat átlaga $10$. Felveszünk egy hatodik adatot, amely pontosan $10$. Hogyan változik az átlag?`,
      options: ['Nő', 'Csökken', 'Nem változik (marad $10$)', 'Nem dönthető el'],
      correctAnswer: 2,
      explanation: `Az $5$ adat összege $50$, a $10$-zel együtt $60$, így az új átlag $60 : 6 = \\mathbf{10}$ — pont az átlaggal egyenlő új adat nem változtatja meg az átlagot.`,
      questionTypeBadge: 'Új adat hatása',
    },
    {
      id: 'kozep8-e-9',
      question: `Ha egy adatsor minden eleméhez hozzáadunk $6$-ot, melyik statisztikai mutató **nem** változik meg?`,
      options: ['Az átlag', 'A medián', 'A módusz', 'A terjedelem'],
      correctAnswer: 3,
      explanation: `Az átlag, a medián és a módusz is $+6$-tal nő, de a terjedelem $(\\max + 6) - (\\min + 6) = \\max - \\min$, tehát **nem változik**.`,
      questionTypeBadge: 'Transzformáció',
    },
    {
      id: 'kozep8-e-10',
      question: `Egy adatsorban megjelenik egyetlen hatalmas **kiugró érték**. Melyik mutató a legkevésbé érzékeny rá?`,
      options: ['A számtani átlag', 'A medián', 'A terjedelem', 'Mindegyik ugyanúgy torzul'],
      correctAnswer: 1,
      explanation: `A számtani átlagot és a terjedelmet erősen elhúzza a kiugró érték, míg a **medián** a középső hely miatt alig (vagy egyáltalán nem) mozdul el.`,
      questionTypeBadge: 'Kiugró érték',
    },
  ],
  medium: [
    {
      id: 'kozep8-m-1',
      question: `Mennyi a táblázatban szereplő $20$ tanuló osztályzatának súlyozott átlaga?`,
      options: ['$3{,}5$', '$3{,}8$', '$3{,}9$', '$4{,}0$'],
      correctAnswer: 2,
      explanation: `Szorzatok összege: $2 \\cdot 2 + 3 \\cdot 4 + 4 \\cdot 8 + 5 \\cdot 6 = 4 + 12 + 32 + 30 = 78$. Átlag: $78 : 20 = \\mathbf{3{,}9}$.`,
      questionTypeBadge: 'Súlyozott átlag',
      figure: (
        <WeightedMeanTable
          headers={['Osztályzat', 'Tanulók (fő)']}
          rows={[
            { value: '2', frequency: '2' },
            { value: '3', frequency: '4' },
            { value: '4', frequency: '8' },
            { value: '5', frequency: '6' },
          ]}
          totalFrequency="20 fő"
          showProductCol={false}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kozep8-m-2',
      question: `Egy $25$ fős osztály dolgozatjegyei: $1$-es: $2$ fő, $2$-es: $5$ fő, $3$-as: $4$ fő, $4$-es: $9$ fő, $5$-ös: $5$ fő. Mennyi a jegyek **mediánja**?`,
      options: ['$3$', '$3{,}5$', '$4$', '$4{,}5$'],
      correctAnswer: 2,
      explanation: `A $25$ adat középső eleme a $\\frac{25 + 1}{2} = 13.$ adat. Halmozva: 1-es ($1$–$2.$), 2-es ($3$–$7.$), 3-as ($8$–$11.$), 4-es ($12$–$20.$). A $13.$ adat tehát **$4$**.`,
      questionTypeBadge: 'Medián táblázatból',
    },
    {
      id: 'kozep8-m-3',
      question: `Egy $12$ fős csoport átlaga $5$, egy $18$ fős csoport átlaga $10$. Mennyi a két csoport **egyesített átlaga**?`,
      options: ['$7$', '$7{,}5$', '$8$', '$8{,}5$'],
      correctAnswer: 2,
      explanation: `Összérték: $12 \\cdot 5 + 18 \\cdot 10 = 60 + 180 = 240$. Összlétszám: $12 + 18 = 30$. Egyesített átlag: $240 : 30 = \\mathbf{8}$.`,
      questionTypeBadge: 'Egyesített átlag',
    },
    {
      id: 'kozep8-m-4',
      question: `Az ábrán látható $5$ mérés átlaga pontosan $14$. Mennyi a kérdőjellel jelölt $5.$ adat?`,
      options: ['$10$', '$12$', '$14$', '$16$'],
      correctAnswer: 1,
      explanation: `Az $5$ adat összege $5 \\cdot 14 = 70$. Az első négy összege $11 + 16 + 12 + 19 = 58$, így a hiányzó adat $70 - 58 = \\mathbf{12}$.`,
      questionTypeBadge: 'Hiányzó adat',
      figure: (
        <BalanceMeanFigure
          items={[
            { label: '1.', value: 11 },
            { label: '2.', value: 16 },
            { label: '3.', value: 12 },
            { label: '4.', value: 19 },
            { label: '5.', value: null, placeholderHeight: 14 },
          ]}
          mean={14}
          maxValue={22}
          footerText="5 adat átlaga = 14  →  5. adat = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep8-m-5',
      question: `Egy vizsgán az írásbeli $70\\%$-os, a szóbeli $30\\%$-os súllyal számít. Dóra az írásbelin $80$, a szóbelin $90$ pontot szerzett. Mennyi a súlyozott összpontszáma?`,
      options: ['$82$ pont', '$83$ pont', '$85$ pont', '$87$ pont'],
      correctAnswer: 1,
      explanation: `Súlyozott átlag: $0{,}7 \\cdot 80 + 0{,}3 \\cdot 90 = 56 + 27 = \\mathbf{83}$ pont.`,
      questionTypeBadge: 'Súlyozott átlag',
    },
    {
      id: 'kozep8-m-6',
      question: `Egy $20$ fős csoportban $2$-est $3$ fő, $3$-ast $7$ fő, $4$-est $6$ fő, $5$-öst $4$ fő kapott. Mennyi a jegyek **mediánja**?`,
      options: ['$3$', '$3{,}5$', '$3{,}6$', '$4$'],
      correctAnswer: 1,
      explanation: `$20$ adatnál a $10.$ és a $11.$ adat átlaga a medián. Halmozva: 2-es ($1$–$3.$), 3-as ($4$–$10.$), 4-es ($11$–$16.$). Tehát a $10.$ adat $3$, a $11.$ adat $4$, átlaguk $(3 + 4) : 2 = \\mathbf{3{,}5}$.`,
      questionTypeBadge: 'Medián táblázatból',
    },
    {
      id: 'kozep8-m-7',
      question: `Egy adatsor átlaga $15$, terjedelme $8$. Minden adatot megszorzunk $2$-vel. Mennyi lesz az új átlag és az új terjedelem?`,
      options: ['$30$ és $8$', '$30$ és $16$', '$17$ és $10$', '$15$ és $16$'],
      correctAnswer: 1,
      explanation: `Pozitív számmal való szorzáskor **az átlag és a terjedelem is** a kétszeresére nő: $2 \\cdot 15 = \\mathbf{30}$ és $2 \\cdot 8 = \\mathbf{16}$.`,
      questionTypeBadge: 'Transzformáció',
    },
    {
      id: 'kozep8-m-8',
      question: `A számegyenesen ábrázolt $5$ adat: $5; 6; 6; 7; 26$. Mennyivel nagyobb az adatsor **átlaga**, mint a **mediánja**?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 2,
      explanation: `Az átlag $(5 + 6 + 6 + 7 + 26) : 5 = 50 : 5 = 10$, a medián a középső ($3.$) elem, vagyis $6$. A különbség $10 - 6 = \\mathbf{4}$.`,
      questionTypeBadge: 'Kiugró érték',
      figure: (
        <RangeAndOutlierLine
          values={[5, 6, 6, 7, 26]}
          minTick={0}
          maxTick={28}
          tickStep={4}
          showRange={false}
          outlierValue={26}
          title="Adatsor kiugró értékkel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep8-m-9',
      question: `Hat szám: $3; 5; 8; 13; 16$ és $x$. Tudjuk, hogy a hat szám mediánja pontosan $10$. Mennyi az $x$?`,
      options: ['$10$', '$11$', '$12$', '$14$'],
      correctAnswer: 2,
      explanation: `Ahhoz, hogy a két középső elem átlaga $10$ legyen, az $x$-nek $8$ és $13$ közé kell esnie, így a két középső elem $8$ és $x$: $(8 + x) : 2 = 10 \\implies x = \\mathbf{12}$.`,
      questionTypeBadge: 'Hiányzó adat és medián',
    },
    {
      id: 'kozep8-m-10',
      question: `Hét szám átlaga $13$. Az egyik számot törölve a maradék hat szám átlaga $12$ lesz. Melyik számot töröltük?`,
      options: ['$13$', '$17$', '$19$', '$21$'],
      correctAnswer: 2,
      explanation: `A $7$ szám összege $7 \\cdot 13 = 91$, a maradék $6$ számé $6 \\cdot 12 = 72$. A törölt szám $91 - 72 = \\mathbf{19}$.`,
      questionTypeBadge: 'Törölt adat',
    },
  ],
  hard: [
    {
      id: 'kozep8-h-1',
      question: `Egy dolgozaton $3$-ast $4$ fő, $4$-est $x$ fő, $5$-öst $6$ fő kapott. Az osztályátlag pontosan $4{,}1$ lett. Mennyi az $x$?`,
      options: ['$6$', '$8$', '$10$', '$12$'],
      correctAnswer: 2,
      explanation: `Az egyenlet: $\\frac{3 \\cdot 4 + 4x + 5 \\cdot 6}{4 + x + 6} = 4{,}1 \\implies 42 + 4x = 4{,}1(10 + x) = 41 + 4{,}1x \\implies 0{,}1x = 1 \\implies x = \\mathbf{10}$.`,
      questionTypeBadge: 'Hiányzó gyakoriság',
    },
    {
      id: 'kozep8-h-2',
      question: `Az A csoport átlaga $3{,}0$, a B csoporté $4{,}5$, a két csoport egyesített átlaga pedig pontosan $4{,}0$. Ha az A csoportban $10$ fő van, hány fő van a B csoportban?`,
      options: ['$10$ fő', '$15$ fő', '$20$ fő', '$30$ fő'],
      correctAnswer: 2,
      explanation: `Legyen a B csoport létszáma $b$: $\\frac{10 \\cdot 3 + 4{,}5b}{10 + b} = 4 \\implies 30 + 4{,}5b = 40 + 4b \\implies 0{,}5b = 10 \\implies b = \\mathbf{20}$ fő.`,
      questionTypeBadge: 'Egyesített átlag',
    },
    {
      id: 'kozep8-h-3',
      question: `Egy adatsor átlaga $8$, mediánja $7$, terjedelme $6$. Minden adatot megszorzunk $4$-gyel, majd mindegyikből kivonunk $5$-öt. Mennyi lesz sorban az új átlag, medián és terjedelem?`,
      options: ['$27; 23; 19$', '$27; 23; 24$', '$32; 28; 24$', '$27; 28; 19$'],
      correctAnswer: 1,
      explanation: `Az átlag és a medián mindkét műveletet követi ($4 \\cdot 8 - 5 = 27$; $4 \\cdot 7 - 5 = 23$), a terjedelem viszont csak a szorzást ($4 \\cdot 6 = 24$), a $-5$-öt nem!`,
      questionTypeBadge: 'Lineáris transzformáció',
    },
    {
      id: 'kozep8-h-4',
      question: `Az $10; 12; 12; 14; 52$ adatsorból elhagyjuk az $52$-es kiugró értéket. Hogyan változik az átlag és a medián?`,
      options: [
        'Az átlag $8$-cal csökken, a medián nem változik',
        'Az átlag $8$-cal csökken, a medián $2$-vel csökken',
        'Mindkettő $8$-cal csökken',
        'Az átlag $10$-zel csökken, a medián nem változik',
      ],
      correctAnswer: 0,
      explanation: `Eredetileg átlag $= 100 : 5 = 20$, medián $= 12$. Az $52$ elhagyásával a $10; 12; 12; 14$ sor átlaga $48 : 4 = 12$ ($8$-cal csökkent), a mediánja $(12 + 12) : 2 = 12$ (**nem változott**).`,
      questionTypeBadge: 'Kiugró érték hatása',
    },
    {
      id: 'kozep8-h-5',
      question: `Öt pozitív egész szám átlaga $8$, mediánja $7$, egyetlen módusza $7$ (pontosan két egyforma szám van), és a legkisebb szám $5$. Legfeljebb mekkora lehet a legnagyobb szám?`,
      options: ['$12$', '$13$', '$14$', '$15$'],
      correctAnswer: 3,
      explanation: `Az öt szám összege $5 \\cdot 8 = 40$. Hogy a legnagyobb elem ($e$) minél nagyobb legyen, a többi legyen minél kisebb: $5; 6; 7; 7; e$. Innen $e = 40 - (5 + 6 + 7 + 7) = \\mathbf{15}$. (Minden feltétel teljesül!)`,
      questionTypeBadge: 'Adatsor rekonstrukció',
    },
    {
      id: 'kozep8-h-6',
      question: `A táblázatban szereplő osztályzatok átlaga pontosan $3{,}9$. Hány tanuló kapott $4$-est?`,
      options: ['$2$ fő', '$3$ fő', '$4$ fő', '$5$ fő'],
      correctAnswer: 0,
      explanation: `Legyen $x$ a $4$-esek száma: $\\frac{2 \\cdot 1 + 3 \\cdot 3 + 4x + 5 \\cdot 4}{1 + 3 + x + 4} = 3{,}9 \\implies 31 + 4x = 3{,}9(8 + x) = 31{,}2 + 3{,}9x \\implies 0{,}1x = 0{,}2 \\implies x = \\mathbf{2}$ fő.`,
      questionTypeBadge: 'Hiányzó gyakoriság',
      figure: (
        <WeightedMeanTable
          headers={['Osztályzat', 'Tanulók (fő)']}
          rows={[
            { value: '2', frequency: '1' },
            { value: '3', frequency: '3' },
            { value: '4', frequency: '?' },
            { value: '5', frequency: '4' },
          ]}
          showProductCol={false}
          footerText="Osztályátlag = 3,9"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kozep8-h-7',
      question: `Egy $25$ fős osztály matekátlaga $3{,}6$. Két tanuló kijavítja a $2$-esét $5$-ösre. Mennyi lesz az osztály új átlaga?`,
      options: ['$3{,}72$', '$3{,}80$', '$3{,}84$', '$3{,}90$'],
      correctAnswer: 2,
      explanation: `Az eredeti összeg $25 \\cdot 3{,}6 = 90$. A két javítás $2 \\cdot (5 - 2) = 6$-tal növeli az összeget: $96 : 25 = \\mathbf{3{,}84}$.`,
      questionTypeBadge: 'Adat módosítása',
    },
    {
      id: 'kozep8-h-8',
      question: `A növekvő sorba rendezett hat szám mediánja $8{,}5$. Melyik szám áll a kérdőjel helyén?`,
      options: ['$8$', '$9$', '$10$', '$11$'],
      correctAnswer: 2,
      explanation: `A két középső elem a $7$ és a kérdőjeles szám: $(7 + x) : 2 = 8{,}5 \\implies 7 + x = 17 \\implies x = \\mathbf{10}$. (Valóban $7 \\le 10 \\le 12$.)`,
      questionTypeBadge: 'Medián visszafejtés',
      figure: (
        <SortedMedianStrip
          values={[2, 5, 7, '?', 12, 15]}
          highlightMedian={false}
          title="Növekvő sorrend, medián = 8,5"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep8-h-9',
      question: `Dávid eddigi dolgozatainak átlaga $76$ pont. Ha a következő dolgozata $100$ pontos lesz, az átlaga $80$ pontra emelkedik. Hány dolgozatot írt **eddig**?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `Legyen $n$ az eddigi dolgozatok száma: $\\frac{76n + 100}{n + 1} = 80 \\implies 76n + 100 = 80n + 80 \\implies 4n = 20 \\implies n = \\mathbf{5}$.`,
      questionTypeBadge: 'Egyenletes átlagfeladat',
    },
    {
      id: 'kozep8-h-10',
      question: `Egy $5$ különböző számból álló, növekvő adatsor legnagyobb elemét megnöveljük $10$-zel (a többi marad). Hogyan változnak a mutatók?`,
      options: [
        'Az átlag $2$-vel, a terjedelem $10$-zel nő, a medián nem változik',
        'Az átlag $10$-zel, a terjedelem $10$-zel nő, a medián nem változik',
        'Az átlag $2$-vel, a medián $2$-vel, a terjedelem $10$-zel nő',
        'Csak a terjedelem nő $10$-zel',
      ],
      correctAnswer: 0,
      explanation: `Az összeg $10$-zel nő, így az átlag $10 : 5 = 2$-vel nő; a max $10$-zel nő, így a terjedelem $10$-zel nő; a középső ($3.$) elem helye és értéke nem változik, így a medián változatlan marad.`,
      questionTypeBadge: 'Mutatók érzékenysége',
    },
  ],
  cheatSheets: [
    {
      title: 'A 4 mutató dióhéjban',
      items: [
        'Átlag: adatok összege : darabszám. (Összeg = átlag · darabszám.)',
        'Medián: RENDEZETT adatsor középső eleme (páros n-nél a két középső átlaga).',
        'Módusz: a leggyakoribb ÉRTÉK (lehet több, vagy lehet, hogy nincs).',
        'Terjedelem: T = max − min (negatív számoknál vigyázz az előjelre!).',
      ],
    },
    {
      title: 'Súlyozott és egyesített átlag',
      items: [
        'Gyakorisági táblázatból: átlag = (∑ x · f) : (∑ f).',
        'Két csoport egyesített átlaga: (n₁·x̄₁ + n₂·x̄₂) : (n₁ + n₂).',
        'Eltérő létszám esetén SOHA ne vedd a két átlag sima átlagát!',
      ],
    },
    {
      title: 'Medián gyakorisági táblázatból',
      items: [
        'Páratlan n-nél a (n + 1)/2-edik adat, páros n-nél az n/2-edik és (n/2 + 1)-edik átlaga.',
        'Add össze sorban a gyakoriságokat (halmozott gyakoriság), és nézd meg, melyik értékhez esik a középső sorszám!',
      ],
    },
    {
      title: 'Transzformációk és kiugró érték',
      items: [
        'Minden adathoz +c: átlag, medián, módusz +c; terjedelem NEM változik.',
        'Minden adat · k (k > 0): MINDEN mutató (a terjedelem is!) k-szorosára nő.',
        'Kiugró érték erősen elhúzza az átlagot és a terjedelmet, a medián viszont stabil marad.',
      ],
    },
  ],
};
