import type { PracticeQuizSet } from '../../../../types';
import {
  FrequencyTableCard,
  TallyChartCard,
  TimetableCard,
  TwoWayTableCard,
} from '../figures';

/**
 * 11.1 Adatok gyűjtése és rendezése, táblázatok – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 */
export const adatokQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'stad6-e-1',
      question: `Egy $25$ fős 6. osztályban $6$ diák jár biciklivel iskolába. Mekkora a biciklisek **relatív gyakorisága** százalékban?`,
      options: ['$20\\%$', '$24\\%$', '$25\\%$', '$30\\%$'],
      correctAnswer: 1,
      explanation: `$\\frac{6}{25} = \\frac{24}{100} = 24\\%$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-e-2',
      question: `A strigulázó táblázat a 6.a osztály dolgozatjegyeit mutatja. Hányan írták meg a dolgozatot összesen?`,
      options: ['$24$', '$25$', '$26$', '$27$'],
      correctAnswer: 2,
      explanation: `$2$-es: $3$, $3$-as: $6$, $4$-es: $10$, $5$-ös: $7$. Összesen: $3 + 6 + 10 + 7 = 26$ tanuló.`,
      questionTypeBadge: 'Strigulázó táblázat',
      figure: (
        <TallyChartCard
          title="6.a dolgozatjegyei"
          categoryHeader="Jegy"
          tallyHeader="Strigulák"
          showCountCol={false}
          rows={[
            { label: '2-es', tallyCount: 3 },
            { label: '3-as', tallyCount: 6 },
            { label: '4-es', tallyCount: 10 },
            { label: '5-ös', tallyCount: 7 },
          ]}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'stad6-e-3',
      question: `Egy táblázat szerint a négy kategória gyakorisága: $8$, $12$, $?$, $5$, és az összes adat száma $N = 32$. Mennyi a hiányzó gyakoriság?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 1,
      explanation: `Az ismert gyakoriságok összege $8 + 12 + 5 = 25$, így a hiányzó adat $32 - 25 = 7$.`,
      questionTypeBadge: 'Gyakorisági táblázat',
    },
    {
      id: 'stad6-e-4',
      question: `Egy $20$ fős csoportban $5$ fő németül, a többiek angolul tanulnak. Mekkora a németesek relatív gyakorisága **tizedes tört** alakban?`,
      options: ['$0{,}2$', '$0{,}25$', '$0{,}4$', '$0{,}5$'],
      correctAnswer: 1,
      explanation: `$\\frac{5}{20} = \\frac{1}{4} = 0{,}25$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-e-5',
      question: `Egy adatsor elemei: $14; 9; 23; 18; 7; 21$. Mennyi a **maximum** és a **minimum** különbsége?`,
      options: ['$14$', '$15$', '$16$', '$17$'],
      correctAnswer: 2,
      explanation: `A maximum $23$, a minimum $7$, különbségük $23 - 7 = 16$.`,
      questionTypeBadge: 'Szélsőértékek',
    },
    {
      id: 'stad6-e-6',
      question: `A táblázat szerint hány diák szerzett **legfeljebb $3$** pontot a röpdolgozaton?`,
      options: ['$11$ fő', '$14$ fő', '$17$ fő', '$6$ fő'],
      correctAnswer: 0,
      explanation: `A „legfeljebb $3$” az $1$, $2$ és $3$ pontosokat jelenti együtt: $2 + 4 + 5 = 11$ fő.`,
      questionTypeBadge: 'Feltételes számlálás',
      figure: (
        <FrequencyTableCard
          title="Röpdolgozat pontszámai"
          headers={['Pont', '1', '2', '3', '4', '5']}
          rows={[['Tanulók (fő)', 2, 4, 5, 8, 6]]}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'stad6-e-7',
      question: `Egy táblázatban a relatív gyakoriságok közül három ismert: $0{,}25$; $0{,}35$; $0{,}15$. Mennyi a negyedik (utolsó) kategória relatív gyakorisága?`,
      options: ['$0{,}15$', '$0{,}20$', '$0{,}25$', '$0{,}30$'],
      correctAnswer: 2,
      explanation: `A relatív gyakoriságok összege mindig $1$: $1 - (0{,}25 + 0{,}35 + 0{,}15) = 1 - 0{,}75 = 0{,}25$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-e-8',
      question: `Egy gyorsvonat $11:35$-kor indul és $13:10$-kor érkezik meg. Mennyi a menetidő?`,
      options: ['$1$ óra $25$ perc', '$1$ óra $35$ perc', '$1$ óra $45$ perc', '$2$ óra $25$ perc'],
      correctAnswer: 1,
      explanation: `$11:35 \\to 12:35$ pontosan $1$ óra, majd $12:35 \\to 13:10$ még $25 + 10 = 35$ perc. Összesen $1$ óra $35$ perc.`,
      questionTypeBadge: 'Menetrend',
    },
    {
      id: 'stad6-e-9',
      question: `Egy $50$ fős felmérésben $18$-an választották a mozit. Mekkora a mozi relatív gyakorisága **legegyszerűbb tört** alakban?`,
      options: ['$\\frac{9}{25}$', '$\\frac{18}{50}$', '$\\frac{3}{10}$', '$\\frac{4}{11}$'],
      correctAnswer: 0,
      explanation: `$\\frac{18}{50} = \\frac{9}{25}$ (2-vel egyszerűsítve).`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-e-10',
      question: `Egy bolt havi bevétele **ezer Ft-ban**: január $420$, február $380$, március $510$. Mennyivel volt nagyobb a márciusi bevétel a februárinál?`,
      options: ['$130$ Ft', '$130\\,000$ Ft', '$90\\,000$ Ft', '$13\\,000$ Ft'],
      correctAnswer: 1,
      explanation: `A táblázat mértékegysége **ezer Ft**! Különbség: $510 - 380 = 130$ ezer Ft $= 130\\,000$ Ft.`,
      questionTypeBadge: 'Mértékegység táblázatban',
    },
  ],

  medium: [
    {
      id: 'stad6-m-1',
      question: `A kereszttábla egy $40$ fős hatodik évfolyam szakköri adatait mutatja. Hány **lány** jár **sakkra**?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 1,
      explanation: `1. lépés: Összesen $40$ fő, fiú $19$, tehát lány $40 - 19 = 21$ fő. 2. lépés: A lányok közül $14$ rajzos, így sakkos lány $21 - 14 = 7$ fő.`,
      questionTypeBadge: 'Kereszttábla',
      figure: (
        <TwoWayTableCard
          title="Szakkörök (fő)"
          cornerLabel="Nem / Kör"
          colHeaders={['Rajz', 'Sakk']}
          rowHeaders={['Fiúk', 'Lányok']}
          cells={[
            [8, 11],
            [14, '?'],
          ]}
          rowTotals={[19, '?']}
          colTotals={[22, '?']}
          grandTotal={40}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'stad6-m-2',
      question: `Egy $40$ fős csoportban a kosárlabdát választók relatív gyakorisága $0{,}35$. Hány tanuló választotta a kosárlabdát?`,
      options: ['$12$ fő', '$14$ fő', '$15$ fő', '$16$ fő'],
      correctAnswer: 1,
      explanation: `$f = r \\cdot N = 0{,}35 \\cdot 40 = 14$ fő.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-m-3',
      question: `A táblázat egy település havi csapadékmennyiségét mutatja (mm). Melyik két egymást követő hónap között volt a **legnagyobb a csökkenés**?`,
      options: ['Áprilisról májusra', 'Májustól júniusig', 'Júniusról júliusra', 'Júliusról augusztusra'],
      correctAnswer: 2,
      explanation: `Ápr→Máj: $+26$; Máj→Jún: $+14$; Jún→Júl: $42 - 78 = -36$ mm; Júl→Aug: $+11$. A legnagyobb csökkenés júniusról júliusra volt ($36$ mm).`,
      questionTypeBadge: 'Változások táblázatban',
      figure: (
        <FrequencyTableCard
          title="Havi csapadék (mm)"
          headers={['Hónap', 'Ápr.', 'Máj.', 'Jún.', 'Júl.', 'Aug.']}
          rows={[['Csapadék (mm)', 38, 64, 78, 42, 53]]}
          maxWidth={430}
        />
      ),
    },
    {
      id: 'stad6-m-4',
      question: `Egy $30$ fős osztály dolgozatjegyei: $2$-es: $3$ fő, $3$-as: $6$ fő, $4$-es: $9$ fő, $5$-ös: $12$ fő. A tanulók hány százaléka kapott **több mint $3$-as** jegyet?`,
      options: ['$60\\%$', '$70\\%$', '$75\\%$', '$80\\%$'],
      correctAnswer: 1,
      explanation: `Több mint $3$-as = $4$-es és $5$-ös: $9 + 12 = 21$ fő. Relatív gyakoriság: $\\frac{21}{30} = \\frac{7}{10} = 70\\%$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-m-5',
      question: `A menetrend szerint hány perccel **rövidebb** az IC vonat útja Budapesttől Szegedig a személyvonaténál?`,
      options: ['$25$ perc', '$30$ perc', '$35$ perc', '$40$ perc'],
      correctAnswer: 2,
      explanation: `Személyvonat: $07:10 \\to 10:00$ az $2$ óra $50$ perc ($170$ perc). IC vonat: $08:25 \\to 10:40$ az $2$ óra $15$ perc ($135$ perc). Különbség: $170 - 135 = 35$ perc.`,
      questionTypeBadge: 'Menetrend',
      figure: (
        <TimetableCard
          title="Budapest – Szeged menetrend"
          headers={['Állomás', 'Személyvonat', 'IC vonat']}
          rows={[
            ['Budapest', '07:10', '08:25'],
            ['Kecskemét', '08:35', '09:35'],
            ['Szeged', '10:00', '10:40'],
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'stad6-m-6',
      question: `Egy kereszttáblában $60$ diák szerepel. Közülük $28$ fiú, és összesen $36$-an járnak délutáni sportkörre. Ha $18$ lány jár sportkörre, hány **fiú jár** sportkörre?`,
      options: ['$14$', '$16$', '$18$', '$20$'],
      correctAnswer: 2,
      explanation: `Összesen $36$ sportolóból $18$ lány, így a sportoló fiúk száma $36 - 18 = 18$ fő.`,
      questionTypeBadge: 'Kereszttábla',
    },
    {
      id: 'stad6-m-7',
      question: `Egy felmérésben négy válaszlehetőség relatív gyakorisága: $28\\%$, $34\\%$, $18\\%$, és a negyedik $10$ fő. Hányan válaszoltak **összesen**?`,
      options: ['$40$ fő', '$50$ fő', '$60$ fő', '$80$ fő'],
      correctAnswer: 1,
      explanation: `A negyedik kategória relatív gyakorisága $100\\% - (28\\% + 34\\% + 18\\%) = 20\\%$. Mivel $20\\%$ (ötödrész) $= 10$ fő, az összlétszám $5 \\cdot 10 = 50$ fő.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-m-8',
      question: `Négy kerékpáros időeredménye egy körpályán: Anna $4$ perc $18$ mp, Bálint $3$ perc $56$ mp, Csenge $4$ perc $05$ mp, Dávid $4$ perc $12$ mp. Hány másodperccel volt gyorsabb az **első** helyezett a **másodiknál**?`,
      options: ['$9$ mp', '$11$ mp', '$16$ mp', '$22$ mp'],
      correctAnswer: 0,
      explanation: `A leggyorsabb Bálint ($3$ perc $56$ mp), a második Csenge ($4$ perc $05$ mp). Különbség: $4\\,\\text{perc}\\,05\\,\\text{mp} - 3\\,\\text{perc}\\,56\\,\\text{mp} = 9$ mp.`,
      questionTypeBadge: 'Rangsor és idő',
    },
    {
      id: 'stad6-m-9',
      question: `Egy könyvesboltban hétfőn $24$, kedden $30$, szerdán $42$ könyvet adtak el. Hányszor annyi könyvet adtak el szerdán, mint hétfőn?`,
      options: ['$1{,}5$-szer', '$1{,}75$-ször', '$2$-szer', '$1{,}25$-ször'],
      correctAnswer: 1,
      explanation: `$42 : 24 = \\frac{42}{24} = \\frac{7}{4} = 1{,}75$-ször annyit.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'stad6-m-10',
      question: `Egy $25$ fős osztályban a gyerekek testvéreinek számát felírták egy gyakorisági táblázatba: $0$ testvér ($5$ fő), $1$ testvér ($12$ fő), $2$ testvér ($6$ fő), $3$ testvér ($2$ fő). Hány **testvérük van összesen** az osztály tanulóinak?`,
      options: ['$25$', '$28$', '$30$', '$32$'],
      correctAnswer: 2,
      explanation: `Összes testvér: $0 \\cdot 5 + 1 \\cdot 12 + 2 \\cdot 6 + 3 \\cdot 2 = 0 + 12 + 12 + 6 = 30$.`,
      questionTypeBadge: 'Gyakorisági táblázat',
    },
  ],

  hard: [
    {
      id: 'stad6-h-1',
      question: `A háromoszlopos kereszttábla egy $75$ fős évfolyam táborválasztását mutatja. Hányan választották a **6.b osztályból a kerékpártábort**?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `1. lépés: 6.a összesen $= 10 + 8 + 7 = 25$ fő. 2. lépés: 6.b összesen $= 75 - (25 + 24) = 26$ fő. 3. lépés: 6.b kerékpár $= 26 - (9 + 8) = 9$ fő. (Ellenőrzés: Kerékpár oszlop $7 + 9 + 6 = 22$, Úszás $10 + 9 + 11 = 30$, Kézműves $8 + 8 + 7 = 23$, és $30 + 23 + 22 = 75$. ✓)`,
      questionTypeBadge: 'Kereszttábla',
      figure: (
        <TwoWayTableCard
          title="Nyári tábor választás (fő)"
          cornerLabel="Osztály / Tábor"
          colHeaders={['Úszás', 'Kézműves', 'Kerékpár']}
          rowHeaders={['6.a', '6.b', '6.c']}
          cells={[
            [10, 8, 7],
            [9, 8, '?'],
            [11, 7, 6],
          ]}
          rowTotals={['?', '?', 24]}
          colTotals={[30, 23, '?']}
          grandTotal={75}
          maxWidth={460}
        />
      ),
    },
    {
      id: 'stad6-h-2',
      question: `Egy $60$ fős évfolyamon a tanulók $40\\%$-a fiú. A fiúk fele, a lányok harmada szemüveges. Hány **szemüveges** tanuló jár az évfolyamra összesen?`,
      options: ['$20$ fő', '$22$ fő', '$24$ fő', '$26$ fő'],
      correctAnswer: 2,
      explanation: `Fiúk: $0{,}4 \\cdot 60 = 24$ fő, ebből szemüveges $24 : 2 = 12$ fő. Lányok: $60 - 24 = 36$ fő, ebből szemüveges $36 : 3 = 12$ fő. Összesen $12 + 12 = 24$ szemüveges.`,
      questionTypeBadge: 'Kereszttábla és arányok',
    },
    {
      id: 'stad6-h-3',
      question: `Egy felmérésben $18$ fő választotta a zöld színt, ami $36\\%$-os relatív gyakoriságot jelent. A kék színt $14$-en választották. Hány százalék a kék relatív gyakorisága?`,
      options: ['$24\\%$', '$26\\%$', '$28\\%$', '$30\\%$'],
      correctAnswer: 2,
      explanation: `$18$ fő $= 36\\% \\implies 1$ fő $= 2\\%$ (vagy $N = 18 : 0{,}36 = 50$ fő). Így $14$ fő $= 14 \\cdot 2\\% = 28\\%$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-h-4',
      question: `Egy táblázatban 5 nap eladásai szerepelnek: H $24$, K $32$, Sz $28$, Cs $?$, P $40$. Tudjuk, hogy csütörtökről péntekre **pontosan feleannyival nőtt** az eladás, mint hétfőről keddre. Mennyi volt a csütörtöki eladás?`,
      options: ['$34$', '$36$', '$38$', '$32$'],
      correctAnswer: 1,
      explanation: `Hétfőről keddre a növekedés $32 - 24 = 8$. Ennek a fele $4$, tehát csütörtökről péntekre $4$-gyel nőtt: Cs $+ 4 = 40 \\implies$ Cs $= 36$.`,
      questionTypeBadge: 'Változások táblázatban',
    },
    {
      id: 'stad6-h-5',
      question: `Egy $40$ fős táborban $18$ fiú van. A lányok közül $15$-en tudnak sakkozni, és összesen $13$ gyerek **nem** tud sakkozni. Hány **fiú tud** sakkozni?`,
      options: ['$10$', '$11$', '$12$', '$13$'],
      correctAnswer: 2,
      explanation: `Összesen $40 - 13 = 27$ gyerek tud sakkozni. Mivel $15$ lány tud sakkozni, a sakkozó fiúk száma $27 - 15 = 12$ fő. (Ellenőrzés: $6$ fiú és $7$ lány nem tud, $6 + 7 = 13$. ✓)`,
      questionTypeBadge: 'Kereszttábla',
    },
    {
      id: 'stad6-h-6',
      question: `A táblázat egy $50$ fős osztály könyvtári könyveinek számát mutatja. Hány százaléka a tanulóknak kölcsönzött **legalább $2$**, de **kevesebb mint $4$** könyvet?`,
      options: ['$44\\%$', '$48\\%$', '$52\\%$', '$56\\%$'],
      correctAnswer: 2,
      explanation: `„Legalább $2$, de kevesebb mint $4$” pontosan a $2$ és $3$ könyvet kölcsönzőket jelenti: $15 + 11 = 26$ fő. Százalékban: $\\frac{26}{50} = 52\\%$.`,
      questionTypeBadge: 'Feltételes relatív gyakoriság',
      figure: (
        <FrequencyTableCard
          title="Kölcsönzött könyvek (N = 50 fő)"
          headers={['Könyvek', '0', '1', '2', '3', '4', '5']}
          rows={[['Fő', 4, 10, 15, 11, 6, 4]]}
          maxWidth={410}
        />
      ),
    },
    {
      id: 'stad6-h-7',
      question: `Egy busz $07:42$-kor indul, $48$ percet utazik az átszállóhelyig, ott $15$ percet kell várni, majd a második busz $35$ perc alatt ér célba. Mikor érkezik meg az utas?`,
      options: ['$09:10$', '$09:15$', '$09:20$', '$09:25$'],
      correctAnswer: 2,
      explanation: `Összes idő: $48 + 15 + 35 = 98$ perc $= 1$ óra $38$ perc. $07:42 + 1$ óra $= 08:42$; $+ 38$ perc: $18$ perc $09:00$-ig, majd még $20$ perc $\\to 09:20$.`,
      questionTypeBadge: 'Menetrend',
    },
    {
      id: 'stad6-h-8',
      question: `Egy $25$ fős osztályban a dolgozatjegyek: $3$-as: $5$ fő, $4$-es: $12$ fő, $5$-ös: $8$ fő. Mennyivel nagyobb a $4$-esek relatív gyakorisága a $3$-asok relatív gyakoriságánál (százalékpontban)?`,
      options: ['$24$ százalékponttal', '$28$ százalékponttal', '$32$ százalékponttal', '$7$ százalékponttal'],
      correctAnswer: 1,
      explanation: `$4$-esek: $\\frac{12}{25} = 48\\%$; $3$-asok: $\\frac{5}{25} = 20\\%$. Különbség: $48 - 20 = 28$ százalékpont.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad6-h-9',
      question: `Egy üzletben hétfőn és kedden összesen $90$ füzetet adtak el. Kedden $18$-cal több füzet fogyott, mint hétfőn. Hány százaléka fogyott a két nap összes eladásának **kedden**?`,
      options: ['$55\\%$', '$60\\%$', '$64\\%$', '$40\\%$'],
      correctAnswer: 1,
      explanation: `Hétfő: $(90 - 18) : 2 = 36$ db; kedd: $36 + 18 = 54$ db. Keddi arány: $\\frac{54}{90} = \\frac{3}{5} = 60\\%$.`,
      questionTypeBadge: 'Táblázat és százalék',
    },
    {
      id: 'stad6-h-10',
      question: `Egy kereszttáblában a fiúk száma $24$, a lányok száma $16$. A fiúk $25\\%$-a, a lányok $50\\%$-a kosarazik. Az **egész csoport** hány százaléka kosarazik?`,
      options: ['$35\\%$', '$37{,}5\\%$', '$40\\%$', '$32{,}5\\%$'],
      correctAnswer: 0,
      explanation: `Kosarazó fiúk: $0{,}25 \\cdot 24 = 6$ fő. Kosarazó lányok: $0{,}5 \\cdot 16 = 8$ fő. Összesen $6 + 8 = 14$ fő a $24 + 16 = 40$ főből: $\\frac{14}{40} = \\frac{7}{20} = 35\\%$.`,
      questionTypeBadge: 'Kereszttábla és százalék',
    },
  ],

  cheatSheets: [
    {
      title: 'Gyakoriság és relatív gyakoriság',
      items: [
        'Relatív gyakoriság: r = f / N (tört, tizedes tört vagy százalék).',
        'A relatív gyakoriságok összege mindig 1 (100%).',
        'Visszaszámolás: f = r · N, illetve N = f / r.',
        'Gyors váltás: N = 20 → ×5; N = 25 → ×4; N = 50 → ×2 adja a százalékot!',
      ],
    },
    {
      title: 'Kereszttáblák kitöltése',
      items: [
        'Sorösszegek összege = oszlopösszegek összege = főösszeg (jobb alsó sarok).',
        'Mindig az egyetlen hiányzó adatot tartalmazó sorral vagy oszloppal kezdj!',
        'Százaléknál figyeld az alapot: „az évfolyam hány %-a” (/ N) vs „a fiúk hány %-a” (/ fiúk száma)!',
      ],
    },
    {
      title: 'Kulcsszavak és mértékegységek',
      items: [
        '„Legalább 3” → 3, 4, 5 (3 benne van); „több mint 3” → 4, 5 (3 nincs benne).',
        '„Legfeljebb 3” → 1, 2, 3 (3 benne van); „kevesebb mint 3” → 1, 2 (3 nincs benne).',
        'Mindig ellenőrizd a fejléc mértékegységét (pl. ezer Ft, mm, perc)!',
      ],
    },
  ],
};
