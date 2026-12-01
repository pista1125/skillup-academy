import type { PracticeQuizSet } from '../../../../types';
import { SlotDiagram } from '../../../../figures/SlotDiagram';
import { HandshakeGraph, LetterTiles, PeopleRow, Podium } from '../figures';

/**
 * 1.4 Sorrendek és kiválasztások – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Szint: felcserélés-próba, n különböző dolog sorrendje (n · (n−1) · … · 1), részleges sorrend (dobogó),
 * párok n · (n−1) : 2 (kézfogás, körmérkőzés), oda-visszavágó n · (n−1). Nincs bizottság, ismétlődő elem, összeragasztás, átló.
 */
export const sorrendekQuizHatodik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'sor6-e-1',
      question: `Öt különböző könyvet teszünk egymás mellé a polcra. Hányféle sorrendben tehetjük őket?`,
      options: ['25', '120', '15', '60'],
      correctAnswer: 1,
      explanation: `Az 1. helyre 5, a 2.-ra 4, a 3.-ra 3, a 4.-re 2, az 5.-re 1 könyv jut: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. A 25 ($5 \\cdot 5$) hibás, mert egy könyv nem kerülhet két helyre.`,
      questionTypeBadge: 'Sorrendek száma',
      figure: (
        <SlotDiagram
          slots={[
            { value: '5', label: '1. hely' },
            { value: '?', label: '2. hely' },
            { value: '?', label: '3. hely' },
            { value: '?', label: '4. hely' },
            { value: '?', label: '5. hely' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'sor6-e-2',
      question: `Egy úszóversenyen **6** versenyző indul. Hányféleképpen alakulhat a **dobogó** (1., 2. és 3. hely)?`,
      options: ['120', '18', '720', '216'],
      correctAnswer: 0,
      explanation: `Az 1. helyre 6, a 2.-ra 5, a 3.-ra 4 versenyző közül kerülhet valaki: $6 \\cdot 5 \\cdot 4 = 120$. A 720 a teljes célba érkezési sorrend lenne, a dobogónál csak 3 tényező kell.`,
      questionTypeBadge: 'Dobogó',
      figure: <Podium values={['6', '?', '?']} />,
    },
    {
      id: 'sor6-e-3',
      question: `Hat barát találkozik, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
      options: ['30', '36', '15', '12'],
      correctAnswer: 2,
      explanation: `Mindenki 5 kezet fog meg: $6 \\cdot 5 = 30$, de így minden kézfogást kétszer számoltunk. $\\dfrac{6 \\cdot 5}{2} = 15$.`,
      questionTypeBadge: 'Kézfogás',
      figure: <HandshakeGraph labels={['A', 'B', 'C', 'D', 'E', 'F']} edges="none" />,
    },
    {
      id: 'sor6-e-4',
      question: `Melyik helyzetben **nem** számít a sorrend?`,
      options: ['oda-visszavágós mérkőzések', 'kétjegyű szám kirakása kártyákból', 'osztálytitkár és helyettese választása', 'két gyerek kiválasztása a szertárba'],
      correctAnswer: 3,
      explanation: `Ha a szertárba menő két gyereket felcseréled, ugyanaz a két gyerek megy: nem lesz új eset. A többinél a csere új esetet ad (más pályán játszanak, más szám lesz, más a titkár).`,
      questionTypeBadge: 'Számít a sorrend?',
    },
    {
      id: 'sor6-e-5',
      question: `Négy gyerek leül egy padra, amelyen pontosan 4 hely van. Hányféleképpen ülhetnek le?`,
      options: ['16', '10', '24', '12'],
      correctAnswer: 2,
      explanation: `$4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$. A 10 az összeadásból ($4 + 3 + 2 + 1$), a 16 a $4 \\cdot 4$-ből jönne, mindkettő hibás.`,
      questionTypeBadge: 'Sorrendek száma',
    },
    {
      id: 'sor6-e-6',
      question: `Négy csapat **oda-visszavágós** bajnokságot játszik: minden csapat mindegyik másikkal egyszer a saját, egyszer a másik pályáján játszik. Hány meccs lesz?`,
      options: ['6', '12', '8', '16'],
      correctAnswer: 1,
      explanation: `Itt számít, ki a hazai csapat, ezért nem osztunk 2-vel: $4 \\cdot 3 = 12$. A 6 az egyszeri körmérkőzés meccsszáma lenne.`,
      questionTypeBadge: 'Oda-visszavágó',
    },
    {
      id: 'sor6-e-7',
      question: `Egy rajzversenyen **5** gyerek indul, és csak **arany- és ezüstérmet** osztanak. Hányféleképpen kaphatják meg az érmeket?`,
      options: ['20', '10', '25', '9'],
      correctAnswer: 0,
      explanation: `Számít a sorrend (arany vagy ezüst). Az arany 5-féle, az ezüst a maradék 4-féle lehet: $5 \\cdot 4 = 20$. A 10 akkor lenne jó, ha a két érem egyforma lenne.`,
      questionTypeBadge: 'Részleges sorrend',
    },
    {
      id: 'sor6-e-8',
      question: `5 különböző tárgynak 120 sorrendje van. Hány sorrendje van **6** különböző tárgynak?`,
      options: ['126', '600', '720', '240'],
      correctAnswer: 2,
      explanation: `Az új, hatodik tárgy a régi sorrendek mindegyikébe 6 helyre kerülhet, ezért $120 \\cdot 6 = 720$. (Hozzáadni nem elég, a 126 hibás.)`,
      questionTypeBadge: 'Sorrendek száma',
    },
    {
      id: 'sor6-e-9',
      question: `Az **1**, **2**, **3**, **4**, **5** számkártyákból kétjegyű számokat rakunk ki, egy számban minden kártya legfeljebb egyszer szerepel. Hány ilyen szám van?`,
      options: ['25', '20', '10', '9'],
      correctAnswer: 1,
      explanation: `Az első számjegy 5-féle, a második a maradék 4-féle lehet: $5 \\cdot 4 = 20$. A 25-ben a 11, 22, … is benne lenne, ezekhez két egyforma kártya kellene.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'sor6-e-10',
      question: `Öt csapat **körmérkőzést** játszik (mindenki mindenkivel egyszer). Hány meccs lesz?`,
      options: ['20', '25', '15', '10'],
      correctAnswer: 3,
      explanation: `$\\dfrac{5 \\cdot 4}{2} = 10$. A 20-ban minden meccs kétszer szerepel (A–B és B–A).`,
      questionTypeBadge: 'Körmérkőzés',
      figure: <HandshakeGraph labels={['A', 'B', 'C', 'D', 'E']} edges="none" />,
    },
  ],
  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'sor6-m-1',
      question: `Egy futóversenyen **8** versenyző indul. Kati biztosan **első** lesz, ebben mindenki egyetért. Hányféleképpen alakulhat így a dobogó?`,
      options: ['42', '56', '336', '21'],
      correctAnswer: 0,
      explanation: `Az 1. hely már eldőlt (1 lehetőség). A 2. helyre a maradék 7, a 3. helyre a maradék 6 futó közül kerülhet valaki: $1 \\cdot 7 \\cdot 6 = 42$.`,
      questionTypeBadge: 'Dobogó',
      figure: <Podium values={['1', '?', '?']} />,
    },
    {
      id: 'sor6-m-2',
      question: `Egy körmérkőzéses bajnokságon (mindenki mindenkivel egyszer) összesen **28** meccset játszottak. Hány csapat indult?`,
      options: ['14', '7', '8', '9'],
      correctAnswer: 2,
      explanation: `Próbálgassunk a $\\dfrac{n \\cdot (n-1)}{2}$ szabállyal: 7 csapatnál $\\dfrac{7 \\cdot 6}{2} = 21$, 8 csapatnál $\\dfrac{8 \\cdot 7}{2} = 28$. Tehát **8** csapat indult.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'sor6-m-3',
      question: `Hat különböző könyvet teszünk a polcra, de a **szótárnak a bal szélen** kell lennie. Hányféle sorrend lehetséges?`,
      options: ['720', '120', '600', '24'],
      correctAnswer: 1,
      explanation: `A bal szélső hely kötött (csak a szótár). A többi 5 könyv a maradék 5 helyen: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. A 720 a feltétel nélküli sorrendek száma.`,
      questionTypeBadge: 'Rögzített hely',
      figure: (
        <SlotDiagram
          slots={[
            { value: '1', label: 'bal szél', restricted: true, note: 'szótár' },
            { value: '?', label: '2.' },
            { value: '?', label: '3.' },
            { value: '?', label: '4.' },
            { value: '?', label: '5.' },
            { value: '?', label: '6.' },
          ]}
        />
      ),
    },
    {
      id: 'sor6-m-4',
      question: `A fagyizóban **5** féle fagyi van. Bence két **különböző** gombócot kér egy **pohárba** (mindegy, melyiket teszik be előbb). Hányféleképpen választhat?`,
      options: ['20', '25', '10', '5'],
      correctAnswer: 2,
      explanation: `A pohárban nem számít a sorrend, ezért párokat keresünk: $\\dfrac{5 \\cdot 4}{2} = 10$. A 20 a tölcsér (felül–alul számít) esete lenne.`,
      questionTypeBadge: 'Párok',
    },
    {
      id: 'sor6-m-5',
      question: `Az **1**, **3**, **5**, **7** számkártyákból háromjegyű számokat rakunk ki, egy számban minden kártya legfeljebb egyszer szerepel. Hány ilyen szám van?`,
      options: ['64', '24', '12', '4'],
      correctAnswer: 1,
      explanation: `Csak az első három helyet töltjük be: $4 \\cdot 3 \\cdot 2 = 24$. A 64 ($4 \\cdot 4 \\cdot 4$) akkor lenne jó, ha egy kártyát többször is használhatnánk.`,
      questionTypeBadge: 'Számkártyák',
      figure: <LetterTiles letters={['1', '3', '5', '7']} />,
    },
    {
      id: 'sor6-m-6',
      question: `Egy **25** fős osztály **osztálytitkárt** és **helyettest** választ (két különböző embert). Hányféleképpen választhatnak?`,
      options: ['300', '625', '49', '600'],
      correctAnswer: 3,
      explanation: `Számít a sorrend: más, ki a titkár és ki a helyettes. A titkár 25-féle, a helyettes a maradék 24-féle lehet: $25 \\cdot 24 = 600$. A 300 akkor lenne jó, ha két egyenrangú embert választanánk.`,
      questionTypeBadge: 'Részleges sorrend',
    },
    {
      id: 'sor6-m-7',
      question: `**Hét** ember már mindenkivel kezet fogott. Ekkor megérkezik **Zoli**, aki mindenkivel kezet fog. Hány kézfogás történt **összesen**?`,
      options: ['28', '29', '56', '21'],
      correctAnswer: 0,
      explanation: `A hét ember között $\\dfrac{7 \\cdot 6}{2} = 21$ kézfogás volt, Zoli még 7-et tesz hozzá: $21 + 7 = 28$. Ellenőrzés: 8 ember, $\\dfrac{8 \\cdot 7}{2} = 28$. ✓`,
      questionTypeBadge: 'Kézfogás',
    },
    {
      id: 'sor6-m-8',
      question: `Az **1**, **2**, **3**, **4**, **5** számkártyákból kétjegyű számokat rakunk ki, egy számban minden kártya legfeljebb egyszer szerepel. Hány **páratlan** szám van köztük?`,
      options: ['15', '12', '10', '20'],
      correctAnswer: 1,
      explanation: `Kezdd a kényes hellyel! A páratlan szám utolsó jegye 1, 3 vagy 5 (3 lehetőség), az első jegy a maradék 4 kártya egyike: $3 \\cdot 4 = 12$.`,
      questionTypeBadge: 'Számkártyák',
      figure: <LetterTiles letters={['1', '2', '3', '4', '5']} />,
    },
    {
      id: 'sor6-m-9',
      question: `Öt gyerek sorba áll, de **Peti nem állhat elöl**. Hány sorrend lehetséges?`,
      options: ['24', '100', '96', '120'],
      correctAnswer: 2,
      explanation: `Elöl a másik 4 gyerek egyike állhat, mögötte a maradék 4 ember $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$-féleképpen: $4 \\cdot 24 = 96$. Másképp: $120 - 24 = 96$.`,
      questionTypeBadge: 'Feltételes sorrend',
    },
    {
      id: 'sor6-m-10',
      question: `A városi bajnokságban **6** csapat **oda-visszavágót** játszik. Hány meccs lesz összesen?`,
      options: ['15', '36', '12', '30'],
      correctAnswer: 3,
      explanation: `Minden csapat mind az 5 másikkal kétszer játszik, és itt számít, ki a hazai: $6 \\cdot 5 = 30$, nem osztunk 2-vel. A 15 az egyszeri körmérkőzés lenne.`,
      questionTypeBadge: 'Oda-visszavágó',
    },
  ],
  // ── Nehéz: felvételi szint (6. osztály) ────────────────────
  hard: [
    {
      id: 'sor6-h-1',
      question: `Tavaly **8** csapat játszott körmérkőzést, idén **10** csapat (mindenki mindenkivel egyszer). Hány meccsel több lesz idén?`,
      options: ['17', '2', '34', '18'],
      correctAnswer: 0,
      explanation: `Tavaly $\\dfrac{8 \\cdot 7}{2} = 28$, idén $\\dfrac{10 \\cdot 9}{2} = 45$ meccs. A különbség $45 - 28 = 17$. (A 34 a 2-vel osztás elfelejtéséből jön: $90 - 56$.)`,
      questionTypeBadge: 'Körmérkőzés',
    },
    {
      id: 'sor6-h-2',
      question: `Egy **8** fős futóversenyen Gábor megsérült, és biztosan **nem** kerül dobogóra. Hányféleképpen alakulhat a dobogó?`,
      options: ['336', '210', '126', '294'],
      correctAnswer: 1,
      explanation: `A dobogóra csak a másik 7 futó kerülhet: $7 \\cdot 6 \\cdot 5 = 210$. A 336 ($8 \\cdot 7 \\cdot 6$) Gábort is beleszámolná.`,
      questionTypeBadge: 'Dobogó',
      figure: <Podium values={['7', '?', '?']} />,
    },
    {
      id: 'sor6-h-3',
      question: `A **0**, **2**, **4**, **6** számkártyákból háromjegyű számokat rakunk ki, egy számban minden kártya legfeljebb egyszer szerepel. Hány ilyen szám van? (A szám nem kezdődhet 0-val.)`,
      options: ['24', '12', '18', '27'],
      correctAnswer: 2,
      explanation: `Az első jegy nem lehet 0: 3 lehetőség. A második jegy a maradék 3 kártya (köztük a 0) egyike, a harmadik a maradék 2 egyike: $3 \\cdot 3 \\cdot 2 = 18$. A 24 a 0-val kezdődőket is beleszámolná.`,
      questionTypeBadge: 'Számkártyák',
      figure: <LetterTiles letters={['0', '2', '4', '6']} />,
    },
    {
      id: 'sor6-h-4',
      question: `Egy tornán **20** csapatot **4** csoportba osztanak, minden csoportban **5** csapat van. A csoportokon belül körmérkőzést játszanak (mindenki mindenkivel egyszer). Hány csoportmeccs lesz összesen?`,
      options: ['40', '190', '80', '20'],
      correctAnswer: 0,
      explanation: `Egy csoportban $\\dfrac{5 \\cdot 4}{2} = 10$ meccs van, 4 csoportban $4 \\cdot 10 = 40$. A 190 akkor jönne ki, ha mind a 20 csapat mindenkivel játszana.`,
      questionTypeBadge: 'Körmérkőzés',
    },
    {
      id: 'sor6-h-5',
      question: `Egy osztálytalálkozón mindenki mindenkivel egyszer kezet fogott, és összesen **45** kézfogás volt. Hányan voltak a találkozón?`,
      options: ['9', '15', '45', '10'],
      correctAnswer: 3,
      explanation: `Keressük azt az $n$-et, amelyre $\\dfrac{n \\cdot (n-1)}{2} = 45$, vagyis $n \\cdot (n-1) = 90$. Mivel $10 \\cdot 9 = 90$, **10**-en voltak. (9 embernél csak 36 kézfogás lenne.)`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'sor6-h-6',
      question: `**Anna**, **Bea**, **Cili**, **Dénes** és **Ernő** egy padra ül egymás mellé. Anna és Bea a **pad két szélén** ül. Hányféleképpen ülhetnek le?`,
      options: ['6', '12', '24', '3'],
      correctAnswer: 1,
      explanation: `A két szélre Anna és Bea kétféleképpen ülhet (Anna balra vagy Bea balra). A középső 3 helyre a többiek $3 \\cdot 2 \\cdot 1 = 6$-féleképpen: $2 \\cdot 6 = 12$. A 6 a két szélső sorrendjét felejti el.`,
      questionTypeBadge: 'Feltételes sorrend',
      figure: <PeopleRow people={['A', 'B', 'C', 'D', 'E']} names={['Anna', 'Bea', 'Cili', 'Dénes', 'Ernő']} />,
    },
    {
      id: 'sor6-h-7',
      question: `Egy széf kódja **4 különböző számjegyből** áll, a számjegyek 1-től 9-ig lehetnek. Hány különböző kód lehetséges?`,
      options: ['1512', '6561', '3024', '30'],
      correctAnswer: 2,
      explanation: `Csak 4 helyet töltünk be, és a számjegyek nem ismétlődhetnek: $9 \\cdot 8 \\cdot 7 \\cdot 6 = 3024$. A 6561 ($9 \\cdot 9 \\cdot 9 \\cdot 9$) ismétlést is megengedne.`,
      questionTypeBadge: 'Részleges sorrend',
    },
    {
      id: 'sor6-h-8',
      question: `Lili **7** különböző könyve közül **3**-at kiválaszt, és ezeket egymás mellé teszi a polcra. Hányféle sor alakulhat ki a polcon?`,
      options: ['343', '35', '21', '210'],
      correctAnswer: 3,
      explanation: `A polcon számít a sorrend, és csak 3 helyet töltünk be: $7 \\cdot 6 \\cdot 5 = 210$. A 343 ($7 \\cdot 7 \\cdot 7$) ugyanazt a könyvet többször is feltenné.`,
      questionTypeBadge: 'Részleges sorrend',
    },
    {
      id: 'sor6-h-9',
      question: `**6** csapat bajnokságot rendez. Hány meccsel lesz **több**, ha oda-visszavágós bajnokságot játszanak, mint ha csak egyszeres körmérkőzést?`,
      options: ['15', '30', '6', '12'],
      correctAnswer: 0,
      explanation: `Oda-visszavágó: $6 \\cdot 5 = 30$ meccs, egyszeres körmérkőzés: $\\dfrac{6 \\cdot 5}{2} = 15$ meccs. A különbség $30 - 15 = 15$.`,
      questionTypeBadge: 'Oda-visszavágó',
    },
    {
      id: 'sor6-h-10',
      question: `Egy **6** csapatos körmérkőzésen (mindenki mindenkivel egyszer) a győztes **2** pontot kap, a vesztes 0-t, döntetlennél mindkét csapat 1-1 pontot. Hány pontot osztanak ki **összesen** a bajnokságon?`,
      options: ['15', '30', '60', '36'],
      correctAnswer: 1,
      explanation: `Minden meccsen pontosan 2 pont kerül kiosztásra (2 + 0 vagy 1 + 1). A meccsek száma $\\dfrac{6 \\cdot 5}{2} = 15$, így összesen $15 \\cdot 2 = 30$ pont.`,
      questionTypeBadge: 'Körmérkőzés',
    },
  ],
  cheatSheets: [
    {
      title: 'Számít a sorrend?',
      items: [
        'Felcserélés-próba: ha két kiválasztottat felcserélsz, új eset lesz?',
        'Igen → számít a sorrend (sor, dobogó, tisztségek, számkártyák, oda-visszavágó).',
        'Nem → nem számít (kézfogás, körmérkőzés, pár, két gombóc egy pohárba).',
      ],
    },
    {
      title: 'Sorba állítás',
      items: [
        'n különböző dolog sorrendje: n · (n − 1) · … · 2 · 1',
        'Minden helyre eggyel kevesebb jut, mert a már elhelyezett dolog elfogyott.',
        '2, 3, 4, 5, 6, 7 dolog: 2, 6, 24, 120, 720, 5040 sorrend',
        'Kötött hely (pl. valaki elöl): azt töltsd ki először, a többieket utána állítsd sorba.',
      ],
    },
    {
      title: 'Csak az első néhány hely',
      items: [
        'Dobogó 8 versenyzőből: 8 · 7 · 6 = 336',
        'Annyi tényező kell, ahány helyet betöltünk.',
        'Arany + ezüst 5 versenyzőből: 5 · 4 = 20',
        'Számjegyek ismétlés nélkül: ugyanígy, csökkenő tényezők; a 0 nem állhat elöl!',
      ],
    },
    {
      title: 'Párok, meccsek',
      items: [
        'Párok (kézfogás, körmérkőzés): n · (n − 1) : 2',
        'Miért : 2? Az n · (n − 1) minden párt kétszer számol (A–B és B–A).',
        'Oda-visszavágó: n · (n − 1), osztás nélkül.',
        '4, 5, 6, 7, 8, 10 csapat körmérkőzése: 6, 10, 15, 21, 28, 45 meccs',
      ],
    },
  ],
};
