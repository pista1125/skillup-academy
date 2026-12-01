import type { PracticeQuizSet } from '../../../../types';
import { NumberChips, ShapeSet, SpeechBubbles, StatementCards } from '../figures';

/**
 * 1.2 Állítások, a logika nyelve – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Szavakkal, jelölés nélkül: igaz/hamis, „nem”, „és”, „vagy”, „minden”, „van olyan”, „egyik sem”, ellenpélda.
 * „Ha…, akkor…”, „legalább/legfeljebb”-tagadás nincs (az a 8. osztályos szint).
 */
export const allitasokQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'all4-e-1',
      question: `Melyik mondat **igaz**?`,
      options: ['A 15 páros szám.', 'Egy héten 7 nap van.', 'A háromszögnek 4 oldala van.', 'A 9 nagyobb, mint a 12.'],
      correctAnswer: 1,
      explanation: `Egy héten valóban 7 nap van. A 15 páratlan, a háromszögnek 3 oldala van, a 9 pedig kisebb a 12-nél, ezért a másik három mondat hamis.`,
      questionTypeBadge: 'Igaz vagy hamis?',
    },
    {
      id: 'all4-e-2',
      question: `Mi a **tagadása** ennek a mondatnak: „A labda piros.”?`,
      options: ['A labda kék.', 'A kocka piros.', 'A labda nem piros.', 'A labda zöld.'],
      correctAnswer: 2,
      explanation: `A tagadás azt mondja, hogy az állítás **nem igaz**: „A labda **nem** piros.” A „kék” nem jó, mert ha a labda zöld, akkor a „piros” és a „kék” is hamis.`,
      questionTypeBadge: 'Tagadás',
    },
    {
      id: 'all4-e-3',
      question: `Melyik számra **igaz** ez a mondat: „A szám páros, **és** nagyobb 10-nél.”?`,
      options: ['16', '8', '13', '9'],
      correctAnswer: 0,
      explanation: `Az „és” miatt **mindkét** résznek igaznak kell lennie. A 16 páros és nagyobb 10-nél. A 8 páros, de nem nagyobb 10-nél; a 13 nagyobb, de nem páros.`,
      questionTypeBadge: '„És”',
    },
    {
      id: 'all4-e-4',
      question: `Melyik számra **hamis** ez a mondat: „A szám páros, **vagy** 5-re végződik.”?`,
      options: ['10', '15', '4', '21'],
      correctAnswer: 3,
      explanation: `A „vagy” csak akkor hamis, ha **egyik rész sem** igaz. A 21 nem páros, és nem 5-re végződik, ezért rá hamis. A 10 és a 4 páros, a 15 pedig 5-re végződik.`,
      questionTypeBadge: '„Vagy”',
    },
    {
      id: 'all4-e-5',
      question: `Nézd meg az alakzatokat! Melyik mondat **igaz** rájuk?`,
      options: ['Minden alakzat piros.', 'Van olyan kör, amelyik kék.', 'Egyik háromszög sem zöld.', 'Minden kör piros.'],
      correctAnswer: 1,
      explanation: `A negyedik alakzat egy kék kör, ezért „van olyan kör, amelyik kék” igaz. A többi hamis: van nem piros alakzat, van zöld háromszög, és van kék kör is.`,
      questionTypeBadge: 'Minden / van olyan',
      figure: (
        <ShapeSet
          shapes={[
            { kind: 'kör', color: 'piros' },
            { kind: 'háromszög', color: 'piros' },
            { kind: 'négyzet', color: 'piros' },
            { kind: 'kör', color: 'kék' },
            { kind: 'háromszög', color: 'zöld' },
          ]}
        />
      ),
    },
    {
      id: 'all4-e-6',
      question: `Gergő azt mondja: „**Minden** páratlan szám kisebb 10-nél.” Melyik szám **ellenpélda**, vagyis mutatja meg, hogy Gergő téved?`,
      options: ['15', '7', '12', '9'],
      correctAnswer: 0,
      explanation: `Az ellenpélda olyan szám, amely **páratlan**, de **nem** kisebb 10-nél: a 15. A 12 is nagyobb 10-nél, de nem páratlan, ezért ő nem ellenpélda.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all4-e-7',
      question: `Ezek a számok vannak a kártyákon. Melyik mondat **igaz** rájuk?`,
      options: [
        'Van olyan kártya, amelyen páros szám van.',
        'Minden szám kisebb 20-nál.',
        'Egyik szám sem osztható 5-tel.',
        'Van olyan szám, amely nagyobb 20-nál.',
      ],
      correctAnswer: 3,
      explanation: `A 23 nagyobb 20-nál, ezért az utolsó mondat igaz. A többi hamis: mindegyik szám páratlan, a 23 nem kisebb 20-nál, a 15 pedig osztható 5-tel.`,
      questionTypeBadge: 'Minden / van olyan',
      figure: <NumberChips numbers={[3, 7, 11, 15, 19, 23]} perRow={6} />,
    },
    {
      id: 'all4-e-8',
      question: `Melyik számhármasra **igaz**: „**Egyik** szám **sem** páros.”?`,
      options: ['3, 5, 8', '1, 7, 9', '2, 4, 6', '5, 10, 15'],
      correctAnswer: 1,
      explanation: `„Egyik sem páros” azt jelenti, hogy **egyetlen** páros szám sincs köztük. Az 1, 7, 9 mind páratlan. A többi hármasban van páros szám (8, 2, 10).`,
      questionTypeBadge: 'Egyik sem',
    },
    {
      id: 'all4-e-9',
      question: `Hány **igaz** mondat van a kártyákon?`,
      options: ['2', '4', '3', '1'],
      correctAnswer: 2,
      explanation: `Igaz: a 30 kétjegyű, a 100 háromjegyű, a 7 páratlan. Hamis: egy órában 60 perc van, nem 100. Tehát **3** igaz mondat van.`,
      questionTypeBadge: 'Igaz vagy hamis?',
      figure: (
        <StatementCards
          items={[
            { text: 'A 30 kétjegyű szám.', tag: '?' },
            { text: 'A 100 háromjegyű szám.', tag: '?' },
            { text: 'A 7 páratlan szám.', tag: '?' },
            { text: 'Egy órában 100 perc van.', tag: '?' },
          ]}
        />
      ),
    },
    {
      id: 'all4-e-10',
      question: `Mi a **tagadása**: „**Minden** kártya piros.”?`,
      options: ['Minden kártya kék.', 'Egyik kártya sem piros.', 'Van olyan kártya, amelyik piros.', 'Van olyan kártya, amelyik nem piros.'],
      correctAnswer: 3,
      explanation: `Ha nem igaz, hogy mindegyik piros, akkor **van legalább egy**, amelyik **nem** piros. Az „egyik sem piros” túl sokat mond: elég egy kivétel.`,
      questionTypeBadge: 'Tagadás',
    },
  ],
  medium: [
    {
      id: 'all4-m-1',
      question: `A kártyákon a számok 11-től 20-ig vannak. Hány kártyára **igaz**: „A szám páros, **vagy** 5-re végződik.”?`,
      options: ['5', '6', '7', '1'],
      correctAnswer: 1,
      explanation: `Páros: 12, 14, 16, 18, 20. Ezekhez jön még a 15, amely 5-re végződik. Összesen **6** kártya. Ha csak a párosakat számolod, 5 jön ki.`,
      questionTypeBadge: '„Vagy”',
      figure: <NumberChips numbers={[11, 12, 13, 14, 15, 16, 17, 18, 19, 20]} perRow={10} />,
    },
    {
      id: 'all4-m-2',
      question: `Hány olyan szám van 1-től 20-ig, amely **páratlan és** osztható 3-mal?`,
      options: ['6', '10', '3', '13'],
      correctAnswer: 2,
      explanation: `A 3-mal osztható számok: 3, 6, 9, 12, 15, 18. Ezek közül páratlan: 3, 9, 15, tehát **3** szám. A 6 az összes 3-mal osztható szám, a 13 a „vagy” lenne.`,
      questionTypeBadge: '„És”',
    },
    {
      id: 'all4-m-3',
      question: `Nézd meg az alakzatokat! Hány **igaz** mondat van az alábbiak között?

**a)** Minden négyzet kék.
**b)** Van olyan kör, amelyik piros.
**c)** Egyik háromszög sem zöld.
**d)** Minden kék alakzat négyzet.`,
      options: ['3', '1', '4', '2'],
      correctAnswer: 3,
      explanation: `a) Igaz, mindkét négyzet kék. b) Hamis, a körök kékek és zöldek. c) Igaz, a háromszögek pirosak és kékek. d) Hamis, van kék kör is. Tehát **2** igaz mondat van.`,
      questionTypeBadge: 'Minden / van olyan',
      figure: (
        <ShapeSet
          shapes={[
            { kind: 'kör', color: 'kék' },
            { kind: 'négyzet', color: 'kék' },
            { kind: 'háromszög', color: 'piros' },
            { kind: 'kör', color: 'zöld' },
            { kind: 'négyzet', color: 'kék' },
            { kind: 'háromszög', color: 'kék' },
          ]}
        />
      ),
    },
    {
      id: 'all4-m-4',
      question: `Mi a **tagadása**: „**Van olyan** gyerek, aki szereti a spenótot.”?`,
      options: [
        'Egyik gyerek sem szereti a spenótot.',
        'Van olyan gyerek, aki nem szereti a spenótot.',
        'Minden gyerek szereti a spenótot.',
        'Van olyan gyerek, aki utálja a spenótot.',
      ],
      correctAnswer: 0,
      explanation: `Ha nem igaz, hogy van legalább egy ilyen gyerek, akkor **egy sincs**: „Egyik gyerek sem szereti a spenótot.” A „van olyan, aki nem szereti” az eredetivel együtt is lehet igaz.`,
      questionTypeBadge: 'Tagadás',
    },
    {
      id: 'all4-m-5',
      question: `Lili azt mondja: „**Minden** kétjegyű szám számjegyeinek összege kisebb 10-nél.” Melyik szám **ellenpélda**?`,
      options: ['45', '28', '70', '13'],
      correctAnswer: 1,
      explanation: `A 28 számjegyeinek összege $2 + 8 = 10$, ez nem kisebb 10-nél, tehát ellenpélda. A 45-nél $4 + 5 = 9$, a 70-nél 7, a 13-nál 4: ezekre igaz Lili mondata.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all4-m-6',
      question: `Négy gyerek szakkörre jár: **Ádám** rajzra, **Bea** rajzra és énekre, **Cili** énekre, **Dénes** sakkra. Melyik mondat **igaz**?`,
      options: ['Mindenki jár rajzra.', 'Egyik lány sem jár rajzra.', 'Senki sem jár sakkra.', 'Van olyan, aki két szakkörre jár.'],
      correctAnswer: 3,
      explanation: `Bea rajzra és énekre is jár, ezért „van olyan, aki két szakkörre jár” igaz. A többi hamis: Cili és Dénes nem jár rajzra, Bea lány és jár rajzra, Dénes sakkozik.`,
      questionTypeBadge: 'Igaz vagy hamis?',
    },
    {
      id: 'all4-m-7',
      question: `Kati ezt mondta: „Holnap úszni megyek, **vagy** biciklizek.” Másnap úszott **is** és biciklizett **is**. Igazat mondott?`,
      options: [
        'Nem, mert csak az egyiket szabadott volna.',
        'Nem, mert két dolgot csinált.',
        'Igen, mert legalább az egyik igaz.',
        'Csak akkor, ha előbb úszott.',
      ],
      correctAnswer: 2,
      explanation: `A „vagy” akkor igaz, ha **legalább az egyik** rész igaz. Itt mindkettő igaz, ezért Kati igazat mondott.`,
      questionTypeBadge: '„Vagy”',
    },
    {
      id: 'all4-m-8',
      question: `Gondoltam egy számra. Ezek mind **igazak** rá: kétjegyű; páratlan; a két számjegye egyforma; kisebb 50-nél; **nem** osztható 3-mal. Melyik ez a szám?`,
      options: ['33', '11', '55', '22'],
      correctAnswer: 1,
      explanation: `Egyforma jegyű, páratlan kétjegyű számok: 11, 33, 55, 77, 99. Ebből 50-nél kisebb: 11, 33. A 33 osztható 3-mal, ezért a szám a **11**.`,
      questionTypeBadge: 'Feltételek',
    },
    {
      id: 'all4-m-9',
      question: `„**Nem igaz**, hogy minden tanuló megírta a házi feladatot.” Mit tudunk ebből **biztosan**?`,
      options: [
        'Senki sem írta meg.',
        'Mindenki megírta.',
        'Pontosan egy tanuló nem írta meg.',
        'Van olyan tanuló, aki nem írta meg.',
      ],
      correctAnswer: 3,
      explanation: `Ha nem mindenki írta meg, akkor **legalább egy** tanuló nem írta meg. Hogy hányan, azt nem tudjuk: lehet egy, lehet több is.`,
      questionTypeBadge: 'Tagadás',
    },
    {
      id: 'all4-m-10',
      question: `Ezek a számok vannak a kártyákon. Melyik mondat **hamis** rájuk?`,
      options: ['Egyik szám sem páratlan.', 'Minden szám kétjegyű.', 'Van olyan szám, amely osztható 5-tel.', 'Van olyan szám, amely 0-ra végződik.'],
      correctAnswer: 0,
      explanation: `A 25 és az 55 páratlan, ezért „egyik szám sem páratlan” hamis. A többi igaz: mind kétjegyű, a 20 osztható 5-tel, és 0-ra is végződik.`,
      questionTypeBadge: 'Minden / van olyan',
      figure: <NumberChips numbers={[12, 20, 25, 30, 42, 55]} perRow={6} />,
    },
  ],
  hard: [
    {
      id: 'all4-h-1',
      question: `Valaki eltörte a vázát. Hárman beszélnek, és **pontosan egyikük hazudik**. Ki törte el a vázát, és ki hazudott?`,
      options: [
        'Csenge törte el, Csenge hazudott.',
        'Ábel törte el, Csenge hazudott.',
        'Ábel törte el, Ábel hazudott.',
        'Csenge törte el, Dóra hazudott.',
      ],
      correctAnswer: 2,
      explanation: `Ábel és Csenge mondata ellentmond egymásnak, ezért közülük hazudik valaki. Akkor Dóra igazat mond: **Ábel** volt. Így Ábel mondata („Csenge volt”) hamis, Csengéé („Nem én voltam”) igaz: pontosan egy hazug van, **Ábel**.`,
      questionTypeBadge: 'Ki mond igazat?',
      figure: (
        <SpeechBubbles
          speakers={[
            { name: 'Dóra', text: 'Ábel volt.' },
            { name: 'Ábel', text: 'Csenge volt.' },
            { name: 'Csenge', text: 'Nem én voltam.' },
          ]}
        />
      ),
    },
    {
      id: 'all4-h-2',
      question: `Hány **igaz** mondat van a kártyákon?`,
      options: ['3', '2', '4', '5'],
      correctAnswer: 0,
      explanation: `Igaz: $99 + 2 = 101$, ez nagyobb 100-nál; minden 0-ra végződő szám osztható 5-tel; a 25 és a 35 páratlan. Hamis: a 7-re végződő számok páratlanok; a 10 és a 11 közül egyik sem osztható 3-mal. Tehát **3** igaz.`,
      questionTypeBadge: 'Igaz vagy hamis?',
      figure: (
        <StatementCards
          items={[
            { text: 'A 100 kisebb, mint 99 + 2.', tag: '?' },
            { text: 'Van olyan páros szám, amely 7-re végződik.', tag: '?' },
            { text: 'Minden 0-ra végződő szám osztható 5-tel.', tag: '?' },
            { text: 'A 25 és a 35 is páratlan szám.', tag: '?' },
            { text: 'A 10 vagy a 11 osztható 3-mal.', tag: '?' },
          ]}
        />
      ),
    },
    {
      id: 'all4-h-3',
      question: `Marci szerint: „**Minden** 4-re végződő szám osztható 4-gyel.” Melyik szám mutatja meg, hogy **téved**?`,
      options: ['24', '14', '44', '64'],
      correctAnswer: 1,
      explanation: `$14 = 3 \\cdot 4 + 2$, tehát a 14 nem osztható 4-gyel, pedig 4-re végződik: ez az ellenpélda. A 24, a 44 és a 64 osztható 4-gyel, ezek nem cáfolják Marcit.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all4-h-4',
      question: `Egy dobozban 5 golyó van. Ez a két mondat **igaz**: „**Van olyan** golyó, amelyik piros.” és „**Nem minden** golyó piros.” Hány piros golyó lehet a dobozban?`,
      options: ['1, 2, 3 vagy 4', '0, 1, 2, 3, 4 vagy 5', '1, 2, 3, 4 vagy 5', '0, 1, 2, 3 vagy 4'],
      correctAnswer: 0,
      explanation: `„Van olyan, amelyik piros” miatt legalább 1 piros van, tehát a 0 nem lehet. „Nem minden piros” miatt nem lehet mind az 5 piros. Marad: **1, 2, 3 vagy 4**.`,
      questionTypeBadge: 'Minden / van olyan',
    },
    {
      id: 'all4-h-5',
      question: `Olyan számokat keresünk, amelyekre **mindkét** mondat igaz:

**1.** „A szám nagyobb 10-nél **és** kisebb 20-nál, **és** osztható 3-mal.”
**2.** „A szám páratlan, **vagy** osztható 4-gyel.”

Hány ilyen szám van?`,
      options: ['1', '2', '3', '0'],
      correctAnswer: 1,
      explanation: `Az 1. mondat miatt: 12, 15, 18. A 2. mondat: a 12 osztható 4-gyel (jó), a 15 páratlan (jó), a 18 se nem páratlan, se nem osztható 4-gyel. Tehát **2** szám van: 12 és 15.`,
      questionTypeBadge: 'És / vagy',
    },
    {
      id: 'all4-h-6',
      question: `Melyik mondat jelenti **ugyanazt**, mint ez: „**Nem igaz**, hogy van olyan gyerek, aki hiányzik.”?`,
      options: [
        'Van olyan gyerek, aki nem hiányzik.',
        'Minden gyerek hiányzik.',
        'Egyik gyerek sem hiányzik.',
        'Van olyan gyerek, aki hiányzik.',
      ],
      correctAnswer: 2,
      explanation: `A „van olyan” tagadása: „**egyik sem**”. Ha nincs egyetlen hiányzó sem, akkor egyik gyerek sem hiányzik, mindenki ott van.`,
      questionTypeBadge: 'Tagadás',
    },
    {
      id: 'all4-h-7',
      question: `Nézd meg az alakzatokat! Melyik mondat **igaz** rájuk?`,
      options: [
        'Minden kék alakzat kör vagy háromszög.',
        'Van olyan piros alakzat, amelyik négyzet.',
        'Egyik zöld alakzat sem négyzet.',
        'Minden háromszög piros vagy kék.',
      ],
      correctAnswer: 3,
      explanation: `A két háromszög kék és piros, ezért „minden háromszög piros vagy kék” igaz. A többi hamis: van kék négyzet; a piros alakzatok kör és háromszög; a zöld alakzat éppen négyzet.`,
      questionTypeBadge: 'Minden / és / vagy',
      figure: (
        <ShapeSet
          shapes={[
            { kind: 'kör', color: 'piros' },
            { kind: 'kör', color: 'kék' },
            { kind: 'háromszög', color: 'kék' },
            { kind: 'négyzet', color: 'zöld' },
            { kind: 'háromszög', color: 'piros' },
            { kind: 'négyzet', color: 'kék' },
          ]}
        />
      ),
    },
    {
      id: 'all4-h-8',
      question: `Dobtunk egy dobókockával. **Anna**: „Páros számot dobtunk.” **Bence**: „3-nál nagyobbat dobtunk.” **Cili**: „5-öt vagy 6-ot dobtunk.” **Pontosan ketten** mondtak igazat. Mit dobhattunk?`,
      options: ['4-et vagy 5-öt', 'csak 4-et', 'csak 6-ot', '2-t vagy 4-et'],
      correctAnswer: 0,
      explanation: `Nézzük végig: 1 és 3 → senki; 2 → csak Anna; 4 → Anna és Bence; 5 → Bence és Cili; 6 → mindhárman. Pontosan két igaz mondat a **4**-nél és az **5**-nél van.`,
      questionTypeBadge: 'Logikai fejtörő',
    },
    {
      id: 'all4-h-9',
      question: `Bálint azt mondja: „**Minden** szám nagyobb lesz, ha megkétszerezem.” Melyik szám **ellenpélda**?`,
      options: ['1', '0', '10', '5'],
      correctAnswer: 1,
      explanation: `A 0 kétszerese $2 \\cdot 0 = 0$, ez nem nagyobb a 0-nál. Tehát Bálint állítása hamis. Az 1, 5, 10 kétszerese nagyobb, ezek nem cáfolják.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all4-h-10',
      question: `Melyik sorban **rossz** a tagadás?`,
      options: [
        'A tábla zöld. → A tábla nem zöld.',
        'Minden szék foglalt. → Van olyan szék, amelyik szabad.',
        'Van olyan piros toll. → Egyik toll sem piros.',
        'Kati idősebb Panninál. → Kati fiatalabb Panninál.',
      ],
      correctAnswer: 3,
      explanation: `Kati és Panni lehetnek **egyidősek** is: ilyenkor az „idősebb” és a „fiatalabb” is hamis. A jó tagadás: „Kati **nem** idősebb Panninál.”`,
      questionTypeBadge: 'Tagadás',
    },
  ],
  cheatSheets: [
    {
      title: 'Állítás és tagadás',
      items: [
        'Állítás: olyan mondat, amelyről eldönthető, hogy igaz (I) vagy hamis (H).',
        'Tagadás: tedd bele a „nem” szót! „A 15 páros.” → „A 15 nem páros.”',
        'Az állítás és a tagadása közül mindig pontosan az egyik igaz.',
        'Vigyázz: a „nagyobb” tagadása nem a „kisebb”, hanem a „nem nagyobb” (lehetnek egyenlők).',
      ],
    },
    {
      title: '„És” és „vagy”',
      items: [
        '„A és B”: mindkettőnek igaznak kell lennie.',
        '„A vagy B”: legalább az egyiknek igaznak kell lennie (lehet mindkettő is).',
        'A „vagy” csak akkor hamis, ha egyik rész sem igaz.',
      ],
    },
    {
      title: 'Minden, van olyan, egyik sem',
      items: [
        '„Minden”: kivétel nélkül mindegyik.',
        '„Van olyan”: legalább egy (lehet több is).',
        '„Egyik sem”: egyetlen egy sem.',
        '„Minden … piros” tagadása: „Van olyan, amelyik nem piros.”',
        '„Van olyan … piros” tagadása: „Egyik sem piros.”',
      ],
    },
    {
      title: 'Ellenpélda',
      items: [
        'Ellenpélda: egy eset, amelyre a „minden”-es mondat nem igaz.',
        'Egyetlen ellenpélda elég: a mondat hamis.',
        'A „van olyan” mondathoz elég egy jó példát mutatni.',
      ],
    },
  ],
};
