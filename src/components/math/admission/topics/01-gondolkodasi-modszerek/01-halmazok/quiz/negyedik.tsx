import type { PracticeQuizSet } from '../../../../types';
import { VennDiagram } from '../figures';

/**
 * 1.1 Halmazok – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Jelölés (∩, ∪, ⊆) nélkül, szavakkal: csoportosítás, kétkörös Venn-diagram, „és” = közös rész, „nem” = a körön kívül.
 */
export const halmazokQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'hal4-e-1',
      question: `Melyik szám tartozik a **páros számok** csoportjába?`,
      options: ['7', '13', '16', '21'],
      correctAnswer: 2,
      explanation: `Páros az a szám, amelyik 0-ra, 2-re, 4-re, 6-ra vagy 8-ra végződik. A 16 ilyen, a 7, a 13 és a 21 páratlan.`,
      questionTypeBadge: 'Csoportosítás',
    },
    {
      id: 'hal4-e-2',
      question: `A diagram azt mutatja, kinek van **kutyája** és kinek van **macskája**. Kinek van kutyája **és** macskája is?`,
      options: ['Réka', 'Bálint', 'Gergő', 'Olivér'],
      correctAnswer: 0,
      explanation: `Az „és” a két kör **közös részét** jelenti. Ott csak Réka áll, tehát neki van kutyája és macskája is.`,
      questionTypeBadge: 'Leolvasás',
      figure: (
        <VennDiagram
          sets={['kutyája van', 'macskája van']}
          universe=""
          values={{ A: ['Bálint', 'Zsófi'], AB: ['Réka'], B: ['Olivér', 'Panni'], none: ['Gergő'] }}
          perLine={1}
        />
      ),
    },
    {
      id: 'hal4-e-3',
      question: `A diagram egy osztály tanulóiról szól. Hányan úsznak **és** fociznak is?`,
      options: ['8', '3', '14', '9'],
      correctAnswer: 1,
      explanation: `Akik mindkettőt csinálják, a **közös részben** vannak: ők 3-an. A 8 az összes úszó ($5 + 3$), nem a közös rész.`,
      questionTypeBadge: 'Közös rész',
      figure: <VennDiagram sets={['úszik', 'focizik']} universe="az osztály" values={{ A: 5, AB: 3, B: 6, none: 4 }} />,
    },
    {
      id: 'hal4-e-4',
      question: `Az egyik kör a **páratlan** számoké, a másik a **10-nél nagyobb** számoké. Hova kerül a **15**?`,
      options: ['csak a „páratlan” körbe', 'csak a „10-nél nagyobb” körbe', 'mindkét körön kívülre', 'a közös részbe'],
      correctAnswer: 3,
      explanation: `Tedd fel a két kérdést! A 15 páratlan? Igen. Nagyobb 10-nél? Igen. Mindkettő igaz, ezért a **közös részbe** kerül.`,
      questionTypeBadge: 'Elem helye',
    },
    {
      id: 'hal4-e-5',
      question: `Az egyik kör azoké, akik a **csokifagyit** szeretik, a másik azoké, akik a **vaníliafagyit**. Peti a vaníliát szereti, a csokit **nem**. Hova kerül Peti?`,
      options: ['a közös részbe', 'csak a „csoki” körbe', 'a „vanília” körbe, a közös részen kívül', 'mindkét körön kívülre'],
      correctAnswer: 2,
      explanation: `Peti a „vanília” körben van, mert szereti a vaníliát. A „csoki” körbe nem kerülhet, ezért a közös részbe sem: a vanília kör **közös részen kívüli** részébe kerül.`,
      questionTypeBadge: 'Elem helye',
    },
    {
      id: 'hal4-e-6',
      question: `Az egyik kör a **páros** számoké, a másik a **10-nél kisebb** számoké. Melyik szám kerül **mindkét körön kívülre**?`,
      options: ['4', '12', '7', '15'],
      correctAnswer: 3,
      explanation: `Kívülre az kerül, amire egyik tulajdonság sem igaz. A 15 nem páros, és nem kisebb 10-nél. (A 4 mindkét körben, a 12 csak a párosban, a 7 csak a „10-nél kisebb” körben van.)`,
      questionTypeBadge: 'Egyik sem',
    },
    {
      id: 'hal4-e-7',
      question: `A diagram színes kártyákról szól. Hány kártyán **nincs se piros, se kék** szín?`,
      options: ['3', '14', '11', '2'],
      correctAnswer: 0,
      explanation: `Akin se piros, se kék nincs, az **mindkét körön kívül** van. Ott 3 kártya van.`,
      questionTypeBadge: 'Egyik sem',
      figure: <VennDiagram sets={['van rajta piros', 'van rajta kék']} universe="kártyák" values={{ A: 4, AB: 2, B: 5, none: 3 }} />,
    },
    {
      id: 'hal4-e-8',
      question: `A diagram azt mutatja, kik tanulnak **zongorázni** és kik **gitározni**. Hányan tanulnak zongorázni?`,
      options: ['6', '8', '12', '2'],
      correctAnswer: 1,
      explanation: `A teljes „zongora” kör kell, a közös résszel együtt: $6 + 2 = 8$. A 6 csak azokat számolja, akik **csak** zongoráznak.`,
      questionTypeBadge: 'Megszámolás',
      figure: <VennDiagram sets={['zongora', 'gitár']} values={{ A: 6, AB: 2, B: 4 }} />,
    },
    {
      id: 'hal4-e-9',
      question: `Melyik **nem** alkot jól meghatározott csoportot (halmazt)?`,
      options: ['a 10-nél kisebb páros számok', 'az osztály szemüveges tanulói', 'a szép virágok', 'a hét napjai'],
      correctAnswer: 2,
      explanation: `Azt, hogy egy virág szép-e, mindenki másképp döntheti el. A többinél mindenről biztosan megmondható, hogy a csoporthoz tartozik-e.`,
      questionTypeBadge: 'Halmaz',
    },
    {
      id: 'hal4-e-10',
      question: `Az egyik kör a **kétjegyű** számoké, a másik a **0-ra végződő** számoké. Melyik szám kerül a **közös részbe**?`,
      options: ['30', '8', '47', '100'],
      correctAnswer: 0,
      explanation: `A 30 kétjegyű **és** 0-ra végződik, ezért a közös részbe kerül. A 100 is 0-ra végződik, de háromjegyű, ezért ő csak a „0-ra végződő” körben van.`,
      questionTypeBadge: 'Közös rész',
    },
  ],
  medium: [
    {
      id: 'hal4-m-1',
      question: `Egy 24 fős osztályban 13-an járnak úszni, 8-an focira, és közülük 5-en mindkettőre. Hányan járnak **csak** úszni?`,
      options: ['13', '5', '8', '18'],
      correctAnswer: 2,
      explanation: `A 13 úszó között ott van az 5 is, aki focira is jár. Csak úszni $13 - 5 = 8$-an járnak. Tipikus hiba a 13-at a „csak úszás” részbe írni.`,
      questionTypeBadge: 'Csak az egyik',
    },
    {
      id: 'hal4-m-2',
      question: `A diagram egy osztály tanulóiról szól. Hányan járnak **legalább az egyik** edzésre (kosárlabdára vagy kézilabdára)?`,
      options: ['18', '15', '12', '21'],
      correctAnswer: 1,
      explanation: `A két kör három részét adjuk össze, a közös részt **egyszer**: $7 + 3 + 5 = 15$. A 18 akkor jön ki, ha a közös 3-at kétszer számolod.`,
      questionTypeBadge: 'Megszámolás',
      figure: <VennDiagram sets={['kosárlabda', 'kézilabda']} universe="az osztály" values={{ A: 7, AB: 3, B: 5, none: 6 }} />,
    },
    {
      id: 'hal4-m-3',
      question: `A diagram azt mutatja, kik szeretnek olvasni és kik rajzolni. Hányan **nem** szeretnek rajzolni?`,
      options: ['5', '6', '15', '11'],
      correctAnswer: 3,
      explanation: `Aki nem szeret rajzolni, az a „rajzol” körön **kívül** van: ők a csak olvasók és az egyiket sem kedvelők. $6 + 5 = 11$. Nem elég csak a körökön kívüli 5-öt számolni!`,
      questionTypeBadge: '„Nem”',
      figure: <VennDiagram sets={['olvas', 'rajzol']} universe="a csoport" values={{ A: 6, AB: 4, B: 8, none: 5 }} />,
    },
    {
      id: 'hal4-m-4',
      question: `Ezeket a számokat kell beírni egy diagramba: **2, 5, 9, 12, 14, 17, 20**. Az egyik kör a **páros** számoké, a másik a **10-nél nagyobb** számoké. Hány szám kerül a **közös részbe**?`,
      options: ['3', '4', '5', '2'],
      correctAnswer: 0,
      explanation: `Páros és 10-nél nagyobb is: 12, 14, 20, tehát 3 szám. (Páros 4 van: 2, 12, 14, 20; a 2 viszont nem nagyobb 10-nél.)`,
      questionTypeBadge: 'Elemek beírása',
    },
    {
      id: 'hal4-m-5',
      question: `Számkártyák: **3, 8, 10, 15, 21, 24, 30, 35**. Az egyik kör a **páratlan** számoké, a másik a **0-ra vagy 5-re végződő** számoké. Hány kártya kerül **egyik körbe sem**?`,
      options: ['3', '4', '0', '2'],
      correctAnswer: 3,
      explanation: `Egyik körbe sem az kerül, ami páros, és nem 0-ra vagy 5-re végződik: a 8 és a 24. Ez 2 kártya. (A 10 és a 30 páros, de 0-ra végződik, ezért ők a második körben vannak.)`,
      questionTypeBadge: 'Egyik sem',
    },
    {
      id: 'hal4-m-6',
      question: `Dorka beírta a számokat a diagramba. Az egyik kör a **páros**, a másik a **kétjegyű** számoké. Melyik szám került **rossz helyre**?`,
      options: ['15', '46', '8', '30'],
      correctAnswer: 1,
      explanation: `A 46 páros **és** kétjegyű is, ezért a közös részbe kellett volna írni, nem csak a „kétjegyű” körbe. A többi szám jó helyen van.`,
      questionTypeBadge: 'Hibakeresés',
      figure: (
        <VennDiagram
          sets={['páros', 'kétjegyű']}
          universe=""
          values={{ A: [4, 8], AB: [12, 30], B: [15, 21, 46], none: [7] }}
        />
      ),
    },
    {
      id: 'hal4-m-7',
      question: `A diagram egy csoport minden tanulóját mutatja: ki szeret táncolni, ki énekelni. **Hány tanuló** van a csoportban?`,
      options: ['21', '15', '19', '17'],
      correctAnswer: 2,
      explanation: `Mind a négy részt összeadjuk, mindegyiket egyszer: $8 + 2 + 5 + 4 = 19$. A 15-ben kimaradtak a körökön kívüliek, a 21-ben a közös részt kétszer számoltuk.`,
      questionTypeBadge: 'Összes elem',
      figure: <VennDiagram sets={['táncol', 'énekel']} universe="a csoport" values={{ A: 8, AB: 2, B: 5, none: 4 }} />,
    },
    {
      id: 'hal4-m-8',
      question: `Anna, Bori, Csabi, Dóri és Ede barátok. **Biciklizni** Anna, Bori és Csabi tud, **görkorcsolyázni** Bori és Dóri. Ede egyiket sem tudja. Hányan tudnak **legalább az egyiket**?`,
      options: ['4', '5', '3', '1'],
      correctAnswer: 0,
      explanation: `Írd be őket a diagramba! Bori a közös részbe kerül, és csak **egyszer** számít: Anna, Bori, Csabi, Dóri, vagyis 4-en. Ha $3 + 2$-t számolsz, Borit kétszer veszed.`,
      questionTypeBadge: 'Névsor',
    },
    {
      id: 'hal4-m-9',
      question: `Egy 26 fős osztályban 9-en hegedülnek, 7-en zongoráznak, és 3-an mindkét hangszeren játszanak. Hányan játszanak **legalább az egyik** hangszeren?`,
      options: ['16', '10', '23', '13'],
      correctAnswer: 3,
      explanation: `Csak hegedű: $9 - 3 = 6$, csak zongora: $7 - 3 = 4$, mindkettő 3. Összesen $6 + 4 + 3 = 13$. A 16-ban a 3 közös tanuló kétszer szerepel.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hal4-m-10',
      question: `Egy dobozban 20 golyó van. 9 golyón van **piros** csík, 7 golyón **kék** csík, és 4 golyón mindkettő. Hány golyón **nincs csík**?`,
      options: ['4', '12', '8', '16'],
      correctAnswer: 2,
      explanation: `Belülről kifelé: közös 4, csak piros $9 - 4 = 5$, csak kék $7 - 4 = 3$. A körökben $4 + 5 + 3 = 12$ golyó van, csík nélküli tehát $20 - 12 = 8$.`,
      questionTypeBadge: 'Egyik sem',
      figure: <VennDiagram sets={['piros csík: 9', 'kék csík: 7']} universe="20 golyó" values={{ AB: 4 }} question={['none']} />,
    },
  ],
  hard: [
    {
      id: 'hal4-h-1',
      question: `Egy 28 fős osztályban 15-en járnak úszni, 11-en focira, és közülük 6-an mindkettőre. Hányan **nem járnak egyikre sem**?`,
      options: ['2', '8', '14', '20'],
      correctAnswer: 1,
      explanation: `Csak úszás $15 - 6 = 9$, csak foci $11 - 6 = 5$, mindkettő 6: a körökben $9 + 5 + 6 = 20$-an vannak. Egyikre sem jár $28 - 20 = 8$. (A 2 akkor jön ki, ha $15 + 11$-et vonod le, a 14, ha a közös részt kifelejted.)`,
      questionTypeBadge: 'Egyik sem',
      figure: <VennDiagram sets={['úszás: 15', 'foci: 11']} universe="28 tanuló" values={{ AB: 6 }} question={['none']} />,
    },
    {
      id: 'hal4-h-2',
      question: `Egy 30 fős osztályban 18-an szeretik a kakaót, 14-en a teát, 4-en pedig egyiket sem. Hányan szeretik **mindkettőt**?`,
      options: ['2', '4', '10', '6'],
      correctAnswer: 3,
      explanation: `A körökben $30 - 4 = 26$ tanuló van. Ha $18 + 14 = 32$-t számolunk, a mindkettőt szeretőket kétszer vettük, ezért ők $32 - 26 = 6$-an vannak. Ellenőrzés: $12 + 6 + 8 + 4 = 30$.`,
      questionTypeBadge: 'Közös rész',
      figure: <VennDiagram sets={['kakaó: 18', 'tea: 14']} universe="30 tanuló" values={{ none: 4 }} question={['AB']} />,
    },
    {
      id: 'hal4-h-3',
      question: `Egy táborban 24 gyerek volt. 13-an túráztak, 15-en kenuztak, és 2 gyerek egyiket sem csinálta. Hányan **csak kenuztak**?`,
      options: ['9', '15', '6', '7'],
      correctAnswer: 0,
      explanation: `A körökben $24 - 2 = 22$ gyerek van. Mindkettő: $13 + 15 - 22 = 6$. Csak kenu: $15 - 6 = 9$. (A 7 a csak túrázók száma.)`,
      questionTypeBadge: 'Csak az egyik',
    },
    {
      id: 'hal4-h-4',
      question: `A diagram egy **25 fős** osztályt mutat: ki jár rajzszakkörre és ki zeneórára. Az egyik szám hiányzik. Hányan járnak **zeneórára összesen**?`,
      options: ['10', '18', '13', '15'],
      correctAnswer: 2,
      explanation: `A hiányzó rész: $25 - 7 - 3 - 5 = 10$, ők csak zenére járnak. Zeneórára összesen a közös résszel együtt $10 + 3 = 13$-an járnak.`,
      questionTypeBadge: 'Hiányzó rész',
      figure: <VennDiagram sets={['rajz', 'zene']} universe="25 tanuló" values={{ A: 7, AB: 3, none: 5 }} question={['B']} />,
    },
    {
      id: 'hal4-h-5',
      question: `Az 1, 2, 3, …, 20 számokat két körbe rendezzük: az egyik a **páros** számoké, a másik a **0-ra vagy 5-re végződő** számoké. Hány szám kerül **egyik körbe sem**?`,
      options: ['6', '10', '12', '8'],
      correctAnswer: 3,
      explanation: `Páros 10 szám van; a 0-ra vagy 5-re végződők: 5, 10, 15, 20. A 10 és a 20 mindkettőben benne van, így a körökben $10 + 2 = 12$ szám van (a páros számok, meg az 5 és a 15). Kívül marad $20 - 12 = 8$ szám.`,
      questionTypeBadge: 'Számok 1–20',
    },
    {
      id: 'hal4-h-6',
      question: `Egy 30 fős osztályban **mindenki** jár legalább egy szakkörre: 17-en sakkra, 19-en robotikára. Hányan járnak **csak robotikára**?`,
      options: ['19', '13', '6', '11'],
      correctAnswer: 1,
      explanation: `Most nincs „egyik sem”, a körökben mind a 30-an benne vannak. Mindkettőre $17 + 19 - 30 = 6$-an járnak, csak robotikára $19 - 6 = 13$-an.`,
      questionTypeBadge: 'Csak az egyik',
    },
    {
      id: 'hal4-h-7',
      question: `Egy 26 fős osztályban 14 lány van, és 11 tanuló szemüveges. A szemüvegesek közül 4 lány. Hány **fiú nem szemüveges**?`,
      options: ['12', '15', '5', '7'],
      correctAnswer: 2,
      explanation: `Két kör: „lány” és „szemüveges”, közös rész 4. Csak lány $14 - 4 = 10$, csak szemüveges (fiú) $11 - 4 = 7$. A körökben $10 + 4 + 7 = 21$-en vannak; a körökön kívül, vagyis fiú és nem szemüveges: $26 - 21 = 5$.`,
      questionTypeBadge: '„Nem”',
    },
    {
      id: 'hal4-h-8',
      question: `A diagram azt mutatja, kinek van kutyája és kinek macskája. Hány gyereknek van a kettő közül **pontosan egy** fajta állata?`,
      options: ['9', '11', '15', '2'],
      correctAnswer: 0,
      explanation: `„Pontosan egy” = vagy csak kutya, vagy csak macska: $5 + 4 = 9$. A közös rész (2) nem számít, mert nekik mindkettő van.`,
      questionTypeBadge: 'Pontosan egy',
      figure: <VennDiagram sets={['kutya', 'macska']} universe="a gyerekek" values={{ A: 5, AB: 2, B: 4, none: 6 }} />,
    },
    {
      id: 'hal4-h-9',
      question: `Egy 22 fős csoportban 9-en **csak** rajzolni szeretnek, 5-en **csak** énekelni, 6-an pedig mindkettőt. Hányan **nem** szeretnek rajzolni?`,
      options: ['2', '7', '15', '5'],
      correctAnswer: 1,
      explanation: `Egyiket sem szereti $22 - (9 + 5 + 6) = 2$ gyerek. Nem szeret rajzolni, aki a „rajz” körön kívül van: a csak éneklők és az egyiket sem szeretők, $5 + 2 = 7$.`,
      questionTypeBadge: '„Nem”',
    },
    {
      id: 'hal4-h-10',
      question: `Egy osztályban 11-en járnak kosárra, 9-en atlétikára, 4-en mindkettőre, 7-en pedig egyikre sem. **Hányan járnak** az osztályba?`,
      options: ['27', '16', '19', '23'],
      correctAnswer: 3,
      explanation: `Csak kosár 7, csak atlétika 5, mindkettő 4, egyik sem 7: $7 + 5 + 4 + 7 = 23$. A 27-ben a közös 4 tanulót kétszer számoltuk.`,
      questionTypeBadge: 'Összes elem',
    },
  ],
  cheatSheets: [
    {
      title: 'Hova kerül egy elem?',
      items: [
        'Tedd fel a két kérdést: igaz rá az első tulajdonság? És a második?',
        'Mindkettő igaz → a közös részbe.',
        'Csak az egyik igaz → abba a körbe, de a közös részen kívülre.',
        'Egyik sem igaz → mindkét körön kívülre.',
        'Minden elem pontosan egy helyre kerül!',
      ],
    },
    {
      title: 'Szavakból a diagramra',
      items: [
        '„és” (mindkettő) → a közös rész',
        '„csak úszik” → az úszás kör, a közös rész nélkül',
        '„nem úszik” → minden, ami az úszás körön kívül van',
        '„egyik sem” → mindkét körön kívül',
        '„pontosan egy” → a két „csak” rész együtt',
      ],
    },
    {
      title: 'Kitöltés belülről kifelé',
      items: [
        '1. Először a közös rész.',
        '2. „Csak” rész = a kör teljes száma − közös rész.',
        '3. Egyik sem = összes − a körökben lévők.',
        'A kör teljes száma (pl. „13-an úsznak”) NEM a „csak” részbe kerül!',
      ],
    },
    {
      title: 'Megszámolás',
      items: [
        'Egy kör összesen = csak az a rész + közös rész.',
        'Legalább az egyik = a körök három része (a közös részt egyszer).',
        'Összes = mind a négy rész.',
        'Ha a két kör számának összege több, mint ahányan a körökben vannak, a különbség a közös rész.',
      ],
    },
  ],
};
