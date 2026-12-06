import type { PracticeQuizSet } from '../../../../types';
import {
  FrequencyTableCard,
  GroupedIntervalsCard,
  TwoWayTableCard,
} from '../figures';

/**
 * 11.1 Adatok gyűjtése és rendezése, táblázatok – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 */
export const adatokQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'stad8-e-1',
      question: `Egy $40$ fős csoportban $14$ diák választotta a kémiaszakkört. Mekkora a kémiaszakkörösök **relatív gyakorisága** tizedes tört alakban?`,
      options: ['$0{,}28$', '$0{,}35$', '$0{,}40$', '$0{,}32$'],
      correctAnswer: 1,
      explanation: `$r = \\frac{14}{40} = \\frac{7}{20} = 0{,}35$ ($35\\%$).`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-e-2',
      question: `Egy magasságtáblázat osztályközei $[150; 160)$, $[160; 170)$, $[170; 180)$, $[180; 190)$. Melyik osztályközbe tartozik egy **pontosan $170$ cm** magas diák?`,
      options: ['$[160; 170)$', '$[170; 180)$', 'Mindkettőbe', 'Egyikbe sem'],
      correctAnswer: 1,
      explanation: `A $[160; 170)$ osztályból a gömbölyű zárójel kizárja a $170$-et; a $[170; 180)$ osztályban szögletes zárójel áll mellette, tehát ide tartozik.`,
      questionTypeBadge: 'Osztályközök',
    },
    {
      id: 'stad8-e-3',
      question: `Egy felmérés négy kategóriájának relatív gyakorisága: $0{,}18$; $0{,}27$; $0{,}35$; és $x$. Mennyi $x$ értéke?`,
      options: ['$0{,}15$', '$0{,}20$', '$0{,}25$', '$0{,}30$'],
      correctAnswer: 1,
      explanation: `A relatív gyakoriságok összege $1$: $x = 1 - (0{,}18 + 0{,}27 + 0{,}35) = 1 - 0{,}80 = 0{,}20$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-e-4',
      question: `Az alábbi osztályközös táblázat szerint hány diák dobott **legalább $30$ métert**?`,
      options: ['$12$ fő', '$17$ fő', '$23$ fő', '$28$ fő'],
      correctAnswer: 1,
      explanation: `A „legalább $30$ m” a $[30; 40)$ és $[40; 50)$ osztályközöket foglalja magában: $12 + 5 = 17$ fő.`,
      questionTypeBadge: 'Osztályközös táblázat',
      figure: (
        <GroupedIntervalsCard
          title="Kislabdahajítás (N = 40 fő)"
          unit="m"
          rows={[
            { label: '[10; 20)', count: 7 },
            { label: '[20; 30)', count: 16 },
            { label: '[30; 40)', count: 12 },
            { label: '[40; 50)', count: 5 },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'stad8-e-5',
      question: `Egy $60$ fős évfolyamon a németet tanulók relatív gyakorisága $0{,}35$. Hány diák tanul németül?`,
      options: ['$18$ fő', '$21$ fő', '$24$ fő', '$25$ fő'],
      correctAnswer: 1,
      explanation: `$f = r \\cdot N = 0{,}35 \\cdot 60 = 21$ fő.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-e-6',
      question: `Egy felmérésben $9$ fő választotta a teniszt, ami $15\\%$-os relatív gyakoriságot jelent. Hányan vettek részt **összesen** a felmérésben?`,
      options: ['$45$ fő', '$50$ fő', '$60$ fő', '$75$ fő'],
      correctAnswer: 2,
      explanation: `$N = \\frac{f}{r} = \\frac{9}{0{,}15} = 60$ fő.`,
      questionTypeBadge: 'Összlétszám visszaszámítása',
    },
    {
      id: 'stad8-e-7',
      question: `Mekkora a $[125; 140)$ osztályköz **osztályszélessége**?`,
      options: ['$14$', '$15$', '$16$', '$25$'],
      correctAnswer: 1,
      explanation: `Az osztályszélesség a felső és az alsó határ különbsége: $140 - 125 = 15$.`,
      questionTypeBadge: 'Osztályközök',
    },
    {
      id: 'stad8-e-8',
      question: `Egy kereszttáblában $34$ fiú és $46$ lány szerepel. Összesen $48$-an járnak sportkörre, közülük $26$ lány. Hány **fiú jár** sportkörre?`,
      options: ['$18$', '$20$', '$22$', '$24$'],
      correctAnswer: 2,
      explanation: `Sportoló fiúk száma: $48 - 26 = 22$ fő.`,
      questionTypeBadge: 'Kereszttábla',
    },
    {
      id: 'stad8-e-9',
      question: `Egy $25$ fős osztályban a dolgozatjegyek: $1$-es ($1$ fő), $2$-es ($3$ fő), $3$-as ($5$ fő), $4$-es ($9$ fő), $5$-ös ($7$ fő). A tanulók hány százaléka kapott **legalább $4$-est**?`,
      options: ['$56\\%$', '$60\\%$', '$64\\%$', '$68\\%$'],
      correctAnswer: 2,
      explanation: `Legalább $4$-es: $9 + 7 = 16$ fő. Relatív gyakoriság: $\\frac{16}{25} = \\frac{64}{100} = 64\\%$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-e-10',
      question: `Az alábbi adatsorból hány adat esik a $[20; 30)$ osztályközbe? $$18,\\ 20,\\ 25,\\ 30,\\ 29,\\ 19,\\ 20,\\ 31$$`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 1,
      explanation: `A $[20; 30)$ intervallumba a $20$-nál nagyobb vagy egyenlő, de $30$-nál kisebb számok tartoznak: $20; 25; 29; 20$ $\\to 4$ adat. (A $30$ már nincs benne!)`,
      questionTypeBadge: 'Osztályközök',
    },
  ],

  medium: [
    {
      id: 'stad8-m-1',
      question: `A táblázat egy $80$ fős évfolyam közlekedési szokásait mutatja. Mekkora a **kerékpár** relatív gyakorisága százalékban?`,
      options: ['$15\\%$', '$17{,}5\\%$', '$20\\%$', '$22{,}5\\%$'],
      correctAnswer: 1,
      explanation: `Gyalog: $0{,}3 \\cdot 80 = 24$ fő; Autó: $0{,}15 \\cdot 80 = 12$ fő; Busz: $30$ fő. Kerékpár: $80 - (24 + 30 + 12) = 14$ fő. Relatív gyakorisága: $\\frac{14}{80} = \\frac{7}{40} = 0{,}175 = 17{,}5\\%$.`,
      questionTypeBadge: 'Relatív gyakoriság',
      figure: (
        <FrequencyTableCard
          title="Iskolába járás (N = 80 fő)"
          headers={['Mód', 'Gyakoriság', 'Rel. gyak.']}
          rows={[
            ['Gyalog', '?', '30%'],
            ['Busz', 30, '?'],
            ['Kerékpár', '?', '?'],
            ['Autó', '?', '15%'],
          ]}
          footer={['Összesen', 80, '100%']}
          maxWidth={410}
        />
      ),
    },
    {
      id: 'stad8-m-2',
      question: `A kereszttáblából hány **8.b-s diák** választotta a **fizika** faktot?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `1. lépés: 8.a összesen $= 9 + 11 + 8 = 28$ fő. 2. lépés: 8.b összesen $= 60 - 28 = 32$ fő. 3. lépés: 8.b fizika $= 32 - (13 + 10) = 9$ fő. (Ellenőrzés: Fizika oszlop $11 + 9 = 20$, Matek $9 + 13 = 22$, Biológia $8 + 10 = 18$, és $22 + 20 + 18 = 60$. ✓)`,
      questionTypeBadge: 'Kereszttábla',
      figure: (
        <TwoWayTableCard
          title="Faktválasztás (fő)"
          cornerLabel="Osztály / Fakt"
          colHeaders={['Matek', 'Fizika', 'Biológia']}
          rowHeaders={['8.a', '8.b']}
          cells={[
            [9, 11, 8],
            [13, '?', 10],
          ]}
          rowTotals={['?', '?']}
          colTotals={[22, '?', 18]}
          grandTotal={60}
          maxWidth={460}
        />
      ),
    },
    {
      id: 'stad8-m-3',
      question: `Egy osztályközös táblázatban a $[10; 20)$ osztályban $6$ fő ($12\\%$), a $[20; 30)$ osztályban $19$ fő, a $[30; 40)$ osztályban $15$ fő, a $[40; 50]$ osztályban pedig a maradék tanuló van. Hányan tartoznak a $[40; 50]$ osztályba?`,
      options: ['$8$ fő', '$10$ fő', '$12$ fő', '$14$ fő'],
      correctAnswer: 1,
      explanation: `$6$ fő $= 12\\% \\implies 1$ fő $= 2\\% \\implies N = 50$ fő. A maradék: $50 - (6 + 19 + 15) = 10$ fő.`,
      questionTypeBadge: 'Osztályközök és visszaszámítás',
    },
    {
      id: 'stad8-m-4',
      question: `Egy $50$ fős csoportban $30$ lány és $20$ fiú van. A kereszttábla szerint $12$ lány és $10$ fiú jár nyelvvizsga-előkészítőre. A **lányok hány százaléka** jár előkészítőre?`,
      options: ['$24\\%$', '$40\\%$', '$44\\%$', '$50\\%$'],
      correctAnswer: 1,
      explanation: `Az alap a **lányok száma** ($30$ fő), nem az egész csoport! $\\frac{12}{30} = \\frac{2}{5} = 40\\%$.`,
      questionTypeBadge: 'Feltételes arány kereszttáblából',
    },
    {
      id: 'stad8-m-5',
      question: `A táblázat egy $40$ fős osztály próbafelvételi pontszámait mutatja. Melyik állítás **NEM dönthető el** biztosan a táblázatból?`,
      options: [
        'Legalább $30$ pontot $22$ diák ért el.',
        'Kevesebb mint $20$ pontot a diákok $15\\%$-a ért el.',
        'A legmagasabb pontszám pontosan $49$ pont volt.',
        'A $[30; 40)$ osztályközbe tartozik a legtöbb diák.',
      ],
      correctAnswer: 2,
      explanation: `A $[40; 50]$ osztályban $8$ diák van, de az egyedi pontszámaik nem látszanak (lehet a maximum $45$ vagy $50$ is). A többi állítás pontosan ellenőrizhető: $14 + 8 = 22$ fő; $\\frac{6}{40} = 15\\%$; és $14$ a legnagyobb gyakoriság.`,
      questionTypeBadge: 'Osztályközös értelmezés',
      figure: (
        <GroupedIntervalsCard
          title="Próbafelvételi pontszámok (N = 40 fő)"
          unit="pont"
          rows={[
            { label: '[10; 20)', count: 6 },
            { label: '[20; 30)', count: 12 },
            { label: '[30; 40)', count: 14 },
            { label: '[40; 50]', count: 8 },
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'stad8-m-6',
      question: `Egy felmérésben az „A” válasz relatív gyakorisága $\\frac{3}{8}$, a „B” válaszé $0{,}25$, a „C” válaszé $20\\%$, a maradék „D” válaszé pedig $14$ fő. Hányan válaszoltak **összesen**?`,
      options: ['$64$ fő', '$80$ fő', '$96$ fő', '$100$ fő'],
      correctAnswer: 1,
      explanation: `„A”: $37{,}5\\%$, „B”: $25\\%$, „C”: $20\\%$. Összegük $82{,}5\\%$, így „D” $= 100\\% - 82{,}5\\% = 17{,}5\\%$ ($0{,}175$). Innen $N = \\frac{14}{0{,}175} = 80$ fő.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-m-7',
      question: `Egy $120$ fős sportnapon a diákok futás, úszás vagy kerékpár közül választottak. A futók száma $48$, az úszók relatív gyakorisága $0{,}35$. Hányan választották a **kerékpárt**?`,
      options: ['$24$ fő', '$30$ fő', '$36$ fő', '$42$ fő'],
      correctAnswer: 1,
      explanation: `Úszók: $0{,}35 \\cdot 120 = 42$ fő. Kerékpár: $120 - (48 + 42) = 120 - 90 = 30$ fő.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-m-8',
      question: `Egy vállalkozás havi bevétele (millió Ft): jan. $4{,}2$; feb. $3{,}6$; már. $4{,}5$; ápr. $5{,}4$. Hány százalékkal nőtt a bevétel **februárról márciusra**?`,
      options: ['$20\\%$', '$25\\%$', '$30\\%$', '$9\\%$'],
      correctAnswer: 1,
      explanation: `Növekedés: $4{,}5 - 3{,}6 = 0{,}9$ millió Ft. A februári alaphoz ($3{,}6$) viszonyítva: $\\frac{0{,}9}{3{,}6} = \\frac{1}{4} = 25\\%$.`,
      questionTypeBadge: 'Változások táblázatban',
    },
    {
      id: 'stad8-m-9',
      question: `Egy $25$ fős osztályban a hiányzások száma egy hónapban: $0$ nap ($11$ fő), $1$ nap ($6$ fő), $2$ nap ($5$ fő), $3$ nap ($2$ fő), $4$ nap ($1$ fő). Hány százaléka a diákoknak hiányzott **több mint $1$ napot**?`,
      options: ['$28\\%$', '$32\\%$', '$56\\%$', '$24\\%$'],
      correctAnswer: 1,
      explanation: `Több mint $1$ nap = $2$, $3$ vagy $4$ nap: $5 + 2 + 1 = 8$ fő. Százalékban: $\\frac{8}{25} = 32\\%$.`,
      questionTypeBadge: 'Feltételes relatív gyakoriság',
    },
    {
      id: 'stad8-m-10',
      question: `Egy kereszttáblában $24$ fiú és $36$ lány szerepel. A fiúk $75\\%$-a, a lányok $50\\%$-a rendelkezik kerékpárral. Az **egész sokaság** hány százalékának van kerékpárja?`,
      options: ['$55\\%$', '$60\\%$', '$62{,}5\\%$', '$65\\%$'],
      correctAnswer: 1,
      explanation: `Fiúk: $0{,}75 \\cdot 24 = 18$ fő; lányok: $0{,}5 \\cdot 36 = 18$ fő. Összesen $36$ fő a $60$-ból: $\\frac{36}{60} = \\frac{3}{5} = 60\\%$.`,
      questionTypeBadge: 'Kereszttábla és százalék',
    },
  ],

  hard: [
    {
      id: 'stad8-h-1',
      question: `Az osztályközös táblázatban $2$ gyakoriság és $2$ relatív gyakoriság hiányzik. Hány fő tartozik a **$[170; 180)$** osztályközbe?`,
      options: ['$12$ fő', '$14$ fő', '$16$ fő', '$18$ fő'],
      correctAnswer: 1,
      explanation: `1. lépés: $[150; 160)$ sorból $8$ fő $= 16\\% \\implies N = 8 : 0{,}16 = 50$ fő. 2. lépés: $[160; 170)$ gyakoriság $= 0{,}44 \\cdot 50 = 22$ fő. 3. lépés: $[170; 180)$ gyakoriság $= 50 - (8 + 22 + 6) = 14$ fő. (Ellenőrzés: $14/50 = 28\\%$, $6/50 = 12\\%$, és $16\\% + 44\\% + 28\\% + 12\\% = 100\\%$. ✓)`,
      questionTypeBadge: 'Osztályközös táblázat',
      figure: (
        <GroupedIntervalsCard
          title="Testmagasságok a 8. évfolyamon"
          unit="cm"
          showRelFreq
          rows={[
            { label: '[150; 160)', count: 8, relFreq: '16%' },
            { label: '[160; 170)', count: '?', relFreq: '44%' },
            { label: '[170; 180)', count: '?', relFreq: '?' },
            { label: '[180; 190)', count: 6, relFreq: '?' },
          ]}
          maxWidth={430}
        />
      ),
    },
    {
      id: 'stad8-h-2',
      question: `Egy $100$ fős évfolyamon a diákok angolul vagy németül tanulnak. A fiúk az évfolyam $40\\%$-át teszik ki. Összesen $68$-an tanulnak angolul, és a fiúk $65\\%$-a tanul angolul. A **lányok hány százaléka** tanul angolul?`,
      options: ['$65\\%$', '$70\\%$', '$72\\%$', '$75\\%$'],
      correctAnswer: 1,
      explanation: `Fiúk: $40$ fő, lányok: $60$ fő. Angolos fiúk: $0{,}65 \\cdot 40 = 26$ fő. Angolos lányok: $68 - 26 = 42$ fő. A lányokon belüli arány: $\\frac{42}{60} = \\frac{7}{10} = 70\\%$.`,
      questionTypeBadge: 'Kereszttábla és százalék',
    },
    {
      id: 'stad8-h-3',
      question: `Egy $40$ fős osztályban a dolgozatjegyek relatív gyakorisága: $2$-es $10\\%$, $3$-as $20\\%$, $4$-es $45\\%$, $5$-ös $25\\%$. Később $10$ hiányzó diák pótolta a dolgozatot, és közülük **mindegyik $5$-öst kapott**. Mennyire változott az $5$-ösök relatív gyakorisága?`,
      options: ['$35\\%$', '$40\\%$', '$45\\%$', '$50\\%$'],
      correctAnswer: 1,
      explanation: `Eredetileg $5$-öst kapott $0{,}25 \\cdot 40 = 10$ fő. A pótlás után $5$-öst kapott $10 + 10 = 20$ fő, az összlétszám pedig $40 + 10 = 50$ fő lett! Új relatív gyakoriság: $\\frac{20}{50} = 40\\%$.`,
      questionTypeBadge: 'Változó sokaság',
    },
    {
      id: 'stad8-h-4',
      question: `Egy kereszttáblában a „Kávé” és „Tea” fogyasztóit vizsgálták férfiak és nők körében ($N = 80$ fő). A férfiak száma $35$, a teázók száma $48$. Ha a nők közül $27$-en teáznak, hány **férfi kávézik**?`,
      options: ['$12$', '$14$', '$16$', '$18$'],
      correctAnswer: 1,
      explanation: `Összes teázó $48$, ebből $27$ nő, így teázó férfi $48 - 27 = 21$ fő. Mivel $35$ férfi van, a kávézó férfiak száma $35 - 21 = 14$ fő. (Ellenőrzés: kávézó nő $45 - 27 = 18$, kávé összesen $14 + 18 = 32$, és $48 + 32 = 80$. ✓)`,
      questionTypeBadge: 'Kereszttábla',
    },
    {
      id: 'stad8-h-5',
      question: `Egy $50$ fős felmérésben $10$-es szélességű osztályközökbe sorolták a pontszámokat: $[0; 10)$: $4$ fő, $[10; 20)$: $11$ fő, $[20; 30)$: $20$ fő, $[30; 40]$: $15$ fő. Legalább hány pontot kellett elérni ahhoz, hogy valaki a **felső $30\\%$**-ba tartozzon?`,
      options: ['$20$ pontot', '$25$ pontot', '$30$ pontot', '$35$ pontot'],
      correctAnswer: 2,
      explanation: `Az $50$ fő felső $30\\%$-a pontosan $0{,}30 \\cdot 50 = 15$ fő. A legfelső $[30; 40]$ osztályban éppen $15$ fő van, tehát legalább **$30$ pontot** kellett elérni!`,
      questionTypeBadge: 'Osztályközös táblázat',
    },
    {
      id: 'stad8-h-6',
      question: `Egy táblázatban 4 kategória gyakorisága $a$, $b$, $c$, $d$. Tudjuk, hogy $a$ relatív gyakorisága $0{,}2$, $b$ relatív gyakorisága $0{,}35$, $c = 18$, és $d$ pontosan fele $c$-nek. Mennyi az összes adat száma ($N$)?`,
      options: ['$50$', '$60$', '$75$', '$80$'],
      correctAnswer: 1,
      explanation: `$d = 18 : 2 = 9$, így $c + d = 18 + 9 = 27$. Ennek relatív gyakorisága $1 - (0{,}2 + 0{,}35) = 0{,}45$. Innen $N = \\frac{27}{0{,}45} = 60$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-h-7',
      question: `Egy $80$ fős iskolai versenyen a 7. és 8. osztályosok arany, ezüst vagy bronz minősítést kaptak. A táblázat alapján a **8. osztályosok hány százaléka** szerzett **arany** minősítést?`,
      options: ['$25\\%$', '$30\\%$', '$35\\%$', '$40\\%$'],
      correctAnswer: 2,
      explanation: `1. lépés: 7. évf. összesen $= 12 + 16 + 12 = 40$ fő, így 8. évf. összesen $= 80 - 40 = 40$ fő. 2. lépés: 8. évf. arany $= 26 - 12 = 14$ fő. 3. lépés: A 8. osztályosokon belül $\\frac{14}{40} = \\frac{7}{20} = 35\\%$.`,
      questionTypeBadge: 'Kereszttábla és százalék',
      figure: (
        <TwoWayTableCard
          title="Versenyeredmények (fő)"
          cornerLabel="Évf. / Díj"
          colHeaders={['Arany', 'Ezüst', 'Bronz']}
          rowHeaders={['7. évf.', '8. évf.']}
          cells={[
            [12, 16, 12],
            ['?', 18, '?'],
          ]}
          rowTotals={['?', '?']}
          colTotals={[26, 34, '?']}
          grandTotal={80}
          maxWidth={450}
        />
      ),
    },
    {
      id: 'stad8-h-8',
      question: `Egy $200$ fős közvélemény-kutatásban az „Igen” válaszok száma $32$-vel több, mint a „Nem” válaszok száma, és $16$-an nem válaszoltak. Mekkora az „Igen” válaszok relatív gyakorisága?`,
      options: ['$46\\%$', '$50\\%$', '$54\\%$', '$58\\%$'],
      correctAnswer: 2,
      explanation: `Igen + Nem $= 200 - 16 = 184$. Mivel Igen $= $ Nem $+ 32$, innen Nem $= (184 - 32) : 2 = 76$, Igen $= 76 + 32 = 108$. Relatív gyakoriság: $\\frac{108}{200} = 54\\%$.`,
      questionTypeBadge: 'Relatív gyakoriság',
    },
    {
      id: 'stad8-h-9',
      question: `Egy adatsor elemeit $[0; 20)$, $[20; 40)$, $[40; 60]$ osztályközökbe sorolták, a gyakoriságok rendre $5$, $15$, $10$. Legfeljebb mekkora lehet az adatsor **legkisebb** eleme?`,
      options: ['$0$', '$19$', '$19{,}99\\dots$ (de biztosan $< 20$)', '$20$'],
      correctAnswer: 2,
      explanation: `Mivel a $[0; 20)$ osztályban $5$ adat is van, a legkisebb elem biztosan ebbe az osztályba esik — tehát biztosan kisebb $20$-nál (még ha mind az $5$ adat $20$-hoz nagyon közeli is, $20$ nem lehet!).`,
      questionTypeBadge: 'Osztályközök elemzése',
    },
    {
      id: 'stad8-h-10',
      question: `Egy $60$ fős csoportban a telefonok márkáját vizsgálták: A márka $25\\%$, B márka $35\\%$, C márka a maradék. Ha $10$ olyan új diák érkezik a csoportba, akik közül senkinek nincs A márkájú telefonja, mennyi lesz az **A márka új relatív gyakorisága** (egész százalékra kerekítve)?`,
      options: ['$21\\%$', '$22\\%$', '$23\\%$', '$25\\%$'],
      correctAnswer: 0,
      explanation: `Eredetileg A márka: $0{,}25 \\cdot 60 = 15$ fő. Az új összlétszám $60 + 10 = 70$ fő, az A márka maradt $15$ fő. Új arány: $\\frac{15}{70} = \\frac{3}{14} \\approx 0{,}2143 = 21{,}4\\% \\approx 21\\%$.`,
      questionTypeBadge: 'Változó sokaság',
    },
  ],

  cheatSheets: [
    {
      title: 'Relatív gyakoriság oda-vissza',
      items: [
        'r = f / N (tört, tizedes tört, százalék), és Σr = 1 (100%).',
        'Gyakoriság: f = r · N.',
        'Összlétszám visszaszámítása: N = f / r (pl. 12 fő = 15% → N = 12 : 0,15 = 80).',
        'Ha bővül a sokaság (pl. pótló diákok), az N (nevező) IS megváltozik!',
      ],
    },
    {
      title: 'Osztályközök és intervallumhatárok',
      items: [
        '[a; b): az a BELETARTOZIK (●), a b MÁR NEM (○), az a következő [b; c) osztályba kerül!',
        'Osztályszélesség = b − a.',
        'Osztályközös táblázatból határ feletti/alatti darabszám pontosan leolvasható, de egyedi érték (pl. pontos max) NEM!',
      ],
    },
    {
      title: 'Kereszttáblák és feltételes százalék',
      items: [
        'Sorösszegek összege = oszlopösszegek összege = főösszeg (N).',
        'Mindig ellenőrizd a százalékalapot: „az évfolyam hány %-a” → osztás N-nel; „a lányok hány %-a” → osztás a lányok sorösszegével!',
        'Több hiányzó cellánál az egyismeretlenes sor/oszlop indítja a kitöltést.',
      ],
    },
  ],
};
