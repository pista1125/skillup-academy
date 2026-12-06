import type { PracticeQuizSet } from '../../../../types';
import {
  FrequencyTableCard,
  TallyChartCard,
  TimetableCard,
  TwoWayTableCard,
} from '../figures';

/**
 * 11.1 Adatok gyűjtése és rendezése, táblázatok – gyakorló kvíz a 4. osztályosoknak ('8-osztaly').
 * Nincs tizedes tört, százalék vagy relatív gyakoriság – kizárólag egész számok, táblázatok, strigulák, menetrend, órarend!
 */
export const adatokQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'stad4-e-1',
      question: `Egy strigulázó táblázatban a „Macska” sorban $2$ teljes 5-ös csomag és még $3$ függőleges vonal látható. Hány gyerek választotta a macskát?`,
      options: ['$10$', '$13$', '$15$', '$8$'],
      correctAnswer: 1,
      explanation: `Két 5-ös csomag $2 \\cdot 5 = 10$, plusz még $3$ vonal: $10 + 3 = 13$ gyerek.`,
      questionTypeBadge: 'Strigulázás',
    },
    {
      id: 'stad4-e-2',
      question: `Az ábrán a 4.a osztály kedvenc fagylaltjait strigulázták. Hányan választották a vaníliát?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 2,
      explanation: `A vanília sorban $1$ teljes 5-ös csomag és $3$ külön vonal látható: $5 + 3 = 8$ fő.`,
      questionTypeBadge: 'Strigulázó táblázat',
      figure: (
        <TallyChartCard
          title="Kedvenc fagylalt a 4.a-ban"
          categoryHeader="Íz"
          tallyHeader="Strigulák"
          showCountCol={false}
          rows={[
            { label: 'Csokoládé', tallyCount: 11 },
            { label: 'Vanília', tallyCount: 8 },
            { label: 'Eper', tallyCount: 6 },
          ]}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'stad4-e-3',
      question: `Egy gyakorisági táblázat szerint a 4.b-ben $5$-en kaptak $3$-ast, $10$-en $4$-est és $9$-en $5$-öst (más jegy nem volt). Hány tanuló írt dolgozatot összesen?`,
      options: ['$24$', '$23$', '$25$', '$19$'],
      correctAnswer: 0,
      explanation: `A gyakoriságok összege: $5 + 10 + 9 = 24$ tanuló.`,
      questionTypeBadge: 'Gyakorisági táblázat',
    },
    {
      id: 'stad4-e-4',
      question: `Négy gyerek távolugrási eredménye: Anna $240$ cm, Bence $265$ cm, Csaba $250$ cm, Dóra $272$ cm. Ki végzett az **első helyen**?`,
      options: ['Anna', 'Bence', 'Csaba', 'Dóra'],
      correctAnswer: 3,
      explanation: `Távolugrásban a legnagyobb távolság a legjobb: $272 > 265 > 250 > 240$, tehát Dóra nyert.`,
      questionTypeBadge: 'Rangsor',
    },
    {
      id: 'stad4-e-5',
      question: `Egy $60$ méteres futóversenyen a négy leggyorsabb idő: $11$ mp, $9$ mp, $12$ mp, $10$ mp. Melyik időeredmény ért **első helyet**?`,
      options: ['$12$ mp', '$11$ mp', '$10$ mp', '$9$ mp'],
      correctAnswer: 3,
      explanation: `Futóversenyen a **legkisebb** időeredmény a leggyorsabb, tehát a $9$ másodperc nyert.`,
      questionTypeBadge: 'Rangsor',
    },
    {
      id: 'stad4-e-6',
      question: `A táblázat szerint mikor érkezik a 2. vonat Hatvanba?`,
      options: ['$07:45$', '$08:15$', '$08:45$', '$09:15$'],
      correctAnswer: 2,
      explanation: `A „Hatvan” sor és a „2. vonat” oszlop metszéspontjában $08:45$ áll.`,
      questionTypeBadge: 'Menetrend',
      figure: (
        <TimetableCard
          title="Budapest – Miskolc menetrend"
          headers={['Állomás', '1. vonat', '2. vonat', '3. vonat']}
          rows={[
            ['Budapest', '07:00', '08:00', '09:00'],
            ['Hatvan', '07:45', '08:45', '09:45'],
            ['Miskolc', '09:10', '10:10', '11:10'],
          ]}
          maxWidth={420}
        />
      ),
    },
    {
      id: 'stad4-e-7',
      question: `Egy busz $08:15$-kor indul és $08:50$-kor érkezik meg. Hány percig tart az út?`,
      options: ['$25$ perc', '$35$ perc', '$45$ perc', '$30$ perc'],
      correctAnswer: 1,
      explanation: `Ugyanabban az órában maradunk: $50 - 15 = 35$ perc.`,
      questionTypeBadge: 'Menetrend',
    },
    {
      id: 'stad4-e-8',
      question: `Egy boltban hétfőn $34$ kiflit, kedden $52$ kiflit adtak el. Mennyivel több kiflit adtak el kedden, mint hétfőn?`,
      options: ['$18$ db', '$22$ db', '$16$ db', '$28$ db'],
      correctAnswer: 0,
      explanation: `Kivonással számolunk: $52 - 34 = 18$ darabbal többet.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'stad4-e-9',
      question: `Egy $26$ fős osztályban $12$ fiú van. Hány lány jár az osztályba?`,
      options: ['$12$', '$13$', '$14$', '$16$'],
      correctAnswer: 2,
      explanation: `A lányok száma $26 - 12 = 14$ fő.`,
      questionTypeBadge: 'Táblázat',
    },
    {
      id: 'stad4-e-10',
      question: `Ha növekvő sorrendbe rendezzük a $48; 19; 63; 27; 51$ számokat, melyik szám áll **középen** (a harmadik helyen)?`,
      options: ['$27$', '$48$', '$51$', '$19$'],
      correctAnswer: 1,
      explanation: `Növekvő sorrendben: $19; 27; 48; 51; 63$. A középső (3.) szám a $48$.`,
      questionTypeBadge: 'Rendezés',
    },
  ],

  medium: [
    {
      id: 'stad4-m-1',
      question: `A táblázat a 4.c osztály szavazatait mutatja. Összesen $27$ gyerek szavazott. Hányan választották a **kék** színt?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 2,
      explanation: `Piros: $9$, zöld: $6$, sárga: $4$. Ezek összege $9 + 6 + 4 = 19$. A kékre szavazók száma $27 - 19 = 8$ fő.`,
      questionTypeBadge: 'Hiányzó gyakoriság',
      figure: (
        <FrequencyTableCard
          title="Kedvenc szín a 4.c-ben (N = 27)"
          headers={['Szín', 'Piros', 'Kék', 'Zöld', 'Sárga']}
          rows={[['Tanulók (fő)', 9, '?', 6, 4]]}
          maxWidth={430}
        />
      ),
    },
    {
      id: 'stad4-m-2',
      question: `Egy vonat $09:40$-kor indul és $10:25$-kor érkezik meg. Hány percig tart az utazás?`,
      options: ['$85$ perc', '$45$ perc', '$55$ perc', '$35$ perc'],
      correctAnswer: 1,
      explanation: `$09:40 \\to 10:00$ az $20$ perc, $10:00 \\to 10:25$ pedig $25$ perc. Összesen $20 + 25 = 45$ perc.`,
      questionTypeBadge: 'Menetrend',
    },
    {
      id: 'stad4-m-3',
      question: `Az alábbi dolgozattáblázat alapján hány tanuló kapott **legalább $4$-es** jegyet?`,
      options: ['$8$ fő', '$14$ fő', '$17$ fő', '$23$ fő'],
      correctAnswer: 2,
      explanation: `A „legalább $4$-es” a $4$-eseket és az $5$-ösöket jelenti együtt: $9 + 8 = 17$ fő.`,
      questionTypeBadge: 'Feltételes számlálás',
      figure: (
        <FrequencyTableCard
          title="Matekdolgozat jegyei"
          headers={['Jegy', '2', '3', '4', '5']}
          rows={[['Fő', 3, 6, 9, 8]]}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'stad4-m-4',
      question: `Ugyanebben a dolgozattáblázatban ($2$-es: $3$ fő, $3$-as: $6$ fő, $4$-es: $9$ fő, $5$-ös: $8$ fő) hány tanuló kapott **több mint $3$-as** jegyet?`,
      options: ['$17$ fő', '$23$ fő', '$15$ fő', '$8$ fő'],
      correctAnswer: 0,
      explanation: `A „több mint $3$-as” szigorúan nagyobb $3$-nál, tehát a $4$-esek és $5$-ösök száma: $9 + 8 = 17$ fő.`,
      questionTypeBadge: 'Feltételes számlálás',
    },
    {
      id: 'stad4-m-5',
      question: `A kereszttáblából hiányzik a focizó lányok száma. Melyik szám kerül a **?** helyére?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 1,
      explanation: `A Foci oszlop összege $19$, és $13$ fiú focizik, így a focizó lányok száma $19 - 13 = 6$ fő. (Ellenőrzés a lányok sorában: $6 + 10 = 16$, és $20 + 16 = 36$. ✓)`,
      questionTypeBadge: 'Kereszttábla',
      figure: (
        <TwoWayTableCard
          title="Sportágak (fő)"
          cornerLabel="Nem / Sport"
          colHeaders={['Foci', 'Úszás']}
          rowHeaders={['Fiúk', 'Lányok']}
          cells={[
            [13, 7],
            ['?', 10],
          ]}
          rowTotals={[20, 16]}
          colTotals={[19, 17]}
          grandTotal={36}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'stad4-m-6',
      question: `A heti könyvkölcsönzések száma: hétfő $18$, kedd $24$, szerda $19$, csütörtök $31$, péntek $27$. Melyik két egymást követő nap között **nőtt a legtöbbet** a kölcsönzések száma?`,
      options: ['Hétfőről keddre', 'Keddről szerdára', 'Szerdáról csütörtökre', 'Csütörtökről péntekre'],
      correctAnswer: 2,
      explanation: `H→K: $+6$; K→Sz: $-5$; Sz→Cs: $31 - 19 = +12$; Cs→P: $-4$. A legnagyobb növekedés szerdáról csütörtökre volt ($+12$).`,
      questionTypeBadge: 'Változások',
    },
    {
      id: 'stad4-m-7',
      question: `Az iskolai órarendben hétfőn $4$, kedden $5$, szerdán $5$, csütörtökön $4$, pénteken $4$ tanóra van. Hány tanórájuk van összesen egy héten?`,
      options: ['$20$', '$21$', '$22$', '$23$'],
      correctAnswer: 2,
      explanation: `Összeadjuk a napi óraszámokat: $4 + 5 + 5 + 4 + 4 = 22$ tanóra.`,
      questionTypeBadge: 'Órarend',
    },
    {
      id: 'stad4-m-8',
      question: `Peti $10:00$-ra szeretne beérni Győrbe. Az alábbi vonatok közül **legkésőbb melyikkel** indulhat el Budapestről?`,
      options: ['$07:20$-as vonat', '$08:10$-es vonat', '$08:45$-ös vonat', '$09:05$-ös vonat'],
      correctAnswer: 1,
      explanation: `A győri érkezések: $08:50$, $09:40$, $10:15$, $10:35$. A $10:00$ előtt érkező legutolsó vonat a $09:40$-kor érkező, amely $08:10$-kor indul Budapestről.`,
      questionTypeBadge: 'Menetrend',
      figure: (
        <TimetableCard
          title="Budapest – Győr vonatok"
          headers={['Állomás', '1.', '2.', '3.', '4.']}
          rows={[
            ['Budapest', '07:20', '08:10', '08:45', '09:05'],
            ['Győr', '08:50', '09:40', '10:15', '10:35'],
          ]}
          maxWidth={430}
        />
      ),
    },
    {
      id: 'stad4-m-9',
      question: `Egy strigulázó táblázatban az almánál $3$ ötös csomag és $2$ vonal, a körténél $1$ ötös csomag és $4$ vonal van. Mennyivel több az alma, mint a körte?`,
      options: ['$7$', '$8$', '$9$', '$6$'],
      correctAnswer: 1,
      explanation: `Alma: $3 \\cdot 5 + 2 = 17$. Körte: $1 \\cdot 5 + 4 = 9$. Különbség: $17 - 9 = 8$.`,
      questionTypeBadge: 'Strigulázás',
    },
    {
      id: 'stad4-m-10',
      question: `Egy boltban hétfőn $12$ csomag kekszet adtak el, kedden pedig **háromszor annyit**. Hány csomag kekszet adtak el ezen a két napon összesen?`,
      options: ['$36$ csomag', '$48$ csomag', '$24$ csomag', '$42$ csomag'],
      correctAnswer: 1,
      explanation: `Kedden $3 \\cdot 12 = 36$ csomagot adtak el. A két nap összesen: $12 + 36 = 48$ csomag.`,
      questionTypeBadge: 'Összehasonlítás',
    },
  ],

  hard: [
    {
      id: 'stad4-h-1',
      question: `A kereszttáblában két belső adat és két összeg hiányzik. Hány **németes lány** (a 2. sor 2. oszlopa) van az évfolyamon?`,
      options: ['$8$', '$9$', '$10$', '$11$'],
      correctAnswer: 2,
      explanation: `1. lépés: Összesen $44$ fő, fiú $21$, tehát lány $44 - 21 = 23$ fő. 2. lépés: A lányok közül $13$ angolos, így németes lány $23 - 13 = 10$ fő. (Ellenőrzés: fiú német $21 - 12 = 9$, német összesen $9 + 10 = 19$, angol összesen $12 + 13 = 25$, és $25 + 19 = 44$. ✓)`,
      questionTypeBadge: 'Kereszttábla',
      figure: (
        <TwoWayTableCard
          title="Nyelvválasztás (fő)"
          cornerLabel="Nem / Nyelv"
          colHeaders={['Angol', 'Német']}
          rowHeaders={['Fiúk', 'Lányok']}
          cells={[
            [12, '?'],
            [13, '?'],
          ]}
          rowTotals={[21, '?']}
          colTotals={[25, '?']}
          grandTotal={44}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'stad4-h-2',
      question: `Egy vonat $13:45$-kor indul, és $1$ óra $35$ percig utazik. Mikor érkezik meg a célállomásra?`,
      options: ['$15:10$', '$15:20$', '$14:80$', '$15:15$'],
      correctAnswer: 1,
      explanation: `$13:45 + 1$ óra $= 14:45$. Innen még $35$ perc: $15$ perc $15:00$-ig, majd még $20$ perc $\\to 15:20$.`,
      questionTypeBadge: 'Menetrend',
    },
    {
      id: 'stad4-h-3',
      question: `Egy $30$ fős osztályban a gyerekek állatokat tartanak otthon: $12$-en kutyát, $10$-en macskát, $4$-en hörcsögöt, a többieknek nincs háziállatuk (senkinek nincs többféle). Mennyivel több a kutyások száma, mint azoké, akiknek nincs háziállatuk?`,
      options: ['$6$', '$8$', '$4$', '$10$'],
      correctAnswer: 1,
      explanation: `Állatot tart: $12 + 10 + 4 = 26$ fő. Nincs háziállata: $30 - 26 = 4$ fő. Különbség: $12 - 4 = 8$ fő.`,
      questionTypeBadge: 'Gyakorisági táblázat',
    },
    {
      id: 'stad4-h-4',
      question: `Az órarendben minden tanóra $45$ perces, és az órák között $10$ perces szünet van (a 2. és 3. óra között viszont $15$ perces a nagyszünet). Ha az 1. óra $08:00$-kor kezdődik, mikor ér véget a **3. óra**?`,
      options: ['$10:30$', '$10:35$', '$10:40$', '$10:45$'],
      correctAnswer: 2,
      explanation: `1. óra: $08:00$–$08:45$; 10 perc szünet; 2. óra: $08:55$–$09:40$; 15 perc nagyszünet; 3. óra: $09:55$–$10:40$.`,
      questionTypeBadge: 'Órarend',
    },
    {
      id: 'stad4-h-5',
      question: `Egy osztályban $28$ gyerek szavazott kedvenc évszakára: a tavaszt $7$-en, a telet $5$-en, az őszt $3$-an választották, a többiek a nyarat. Hány **teljes 5-ös strigulacsomag** lesz a nyár sorában?`,
      options: ['$1$ csomag', '$2$ csomag', '$3$ csomag', '$4$ csomag'],
      correctAnswer: 1,
      explanation: `Nyárra szavazott: $28 - (7 + 5 + 3) = 28 - 15 = 13$ fő. A $13 = 2 \\cdot 5 + 3$, tehát **$2$ teljes 5-ös csomag** (és $3$ külön vonal) lesz benne.`,
      questionTypeBadge: 'Strigulázás',
    },
    {
      id: 'stad4-h-6',
      question: `Egy $40$ fős táborban $18$ fiú van. A táborozók közül $25$-en tudnak úszni, és a lányok közül $14$-en tudnak úszni. Hány **fiú nem tud** úszni?`,
      options: ['$7$', '$8$', '$9$', '$11$'],
      correctAnswer: 0,
      explanation: `Összesen $25$ úszóból $14$ lány, tehát $25 - 14 = 11$ fiú tud úszni. Mivel $18$ fiú van, nem tud úszni $18 - 11 = 7$ fiú.`,
      questionTypeBadge: 'Kereszttábla',
    },
    {
      id: 'stad4-h-7',
      question: `A táblázat négy gyerek elolvasott oldalait mutatja hétfőtől szerdáig. Ki olvasta el a **legtöbb oldalt összesen** a három nap alatt?`,
      options: ['Kata', 'Marci', 'Nóra', 'Peti'],
      correctAnswer: 2,
      explanation: `Kata: $18 + 22 + 15 = 55$; Marci: $25 + 14 + 19 = 58$; Nóra: $16 + 24 + 21 = 61$; Peti: $20 + 20 + 19 = 59$. Nóra olvasta a legtöbbet ($61$ oldal).`,
      questionTypeBadge: 'Táblázat összesítés',
      figure: (
        <FrequencyTableCard
          title="Elolvasott oldalak száma"
          headers={['Név', 'Hétfő', 'Kedd', 'Szerda']}
          rows={[
            ['Kata', 18, 22, 15],
            ['Marci', 25, 14, 19],
            ['Nóra', 16, 24, 21],
            ['Peti', 20, 20, 19],
          ]}
          maxWidth={410}
        />
      ),
    },
    {
      id: 'stad4-h-8',
      question: `Egy busz $07:50$-kor indul a faluból, és $35$ perc alatt ér a vasútállomásra. A vonatok $08:20$-kor, $08:40$-kor és $09:00$-kor indulnak. Hány percet kell várnia a legkorábbi **elérhető** vonatra?`,
      options: ['$10$ perc', '$15$ perc', '$20$ perc', '$5$ perc'],
      correctAnswer: 1,
      explanation: `A busz érkezése: $07:50 + 35$ perc $= 08:25$. A $08:20$-as vonat már elment, a következő $08:40$-kor indul. Várakozás: $40 - 25 = 15$ perc.`,
      questionTypeBadge: 'Menetrend és átszállás',
    },
    {
      id: 'stad4-h-9',
      question: `Egy számkártya-játékban $5$ gyerek pontszámait csökkenő sorrendbe rendezték: $84$, $79$, $?$, $65$, $58$. A 3. helyezett pontszáma pontosan $7$-tel több, mint a 4. helyezetté. Mennyivel kevesebb a 3. helyezett pontszáma az 1. helyezetténél?`,
      options: ['$12$', '$14$', '$10$', '$7$'],
      correctAnswer: 0,
      explanation: `A 4. helyezett $65$ pont, így a 3. helyezett $65 + 7 = 72$ pont. Az 1. helyezett ($84$) és a 3. helyezett ($72$) különbsége: $84 - 72 = 12$ pont.`,
      questionTypeBadge: 'Rangsor',
    },
    {
      id: 'stad4-h-10',
      question: `Egy táblázatban a heti zöldségeladást **kg-ban** írták fel: paradicsom $45$ kg, paprika $30$ kg, uborka $25$ kg. Ha egy rekeszbe pontosan $5$ kg zöldség fér, hány rekeszre van szükség az összes zöldséghez?`,
      options: ['$18$ rekesz', '$19$ rekesz', '$20$ rekesz', '$25$ rekesz'],
      correctAnswer: 2,
      explanation: `Összes zöldség: $45 + 30 + 25 = 100$ kg. Rekeszek száma: $100 : 5 = 20$ rekesz.`,
      questionTypeBadge: 'Táblázat és műveletek',
    },
  ],

  cheatSheets: [
    {
      title: 'Strigulázás és gyakorisági táblázat',
      items: [
        '4 függőleges vonalat az 5. ferdén áthúz → 1 csomag mindig 5 adat.',
        'A gyakoriságok összege mindig egyenlő az összes adat (tanuló) számával.',
        'Hiányzó gyakoriság = összes adat − a többi gyakoriság összege.',
      ],
    },
    {
      title: 'Menetrend és időtartam (60 perces szabály!)',
      items: [
        '1 óra = 60 perc (soha ne vonj ki 100-asával!).',
        'Óraátlépésnél lépcsőzz az egész óráig: pl. 09:40 → 10:00 (20 perc) + 10:00 → 10:25 (25 perc) = 45 perc.',
        'Átszállásnál figyeld meg, hogy az érkezés után induló első járatot válaszd!',
      ],
    },
    {
      title: 'Rangsor, kulcsszavak és kereszttábla',
      items: [
        'Futásnál a KISEBB idő a jobb; pontszámnál és ugrásnál a NAGYOBB érték a jobb.',
        '„Legalább 4” = 4 és 5 (a 4 benne van!); „több mint 3” = csak 4 és 5 (a 3 nincs benne!).',
        'Kereszttáblában mindig olyan sorból vagy oszlopból indulj, ahol csak EGYETLEN szám hiányzik.',
      ],
    },
  ],
};
