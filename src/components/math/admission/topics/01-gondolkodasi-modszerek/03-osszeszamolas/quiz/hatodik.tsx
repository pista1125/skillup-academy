import type { PracticeQuizSet } from '../../../../types';
import { SlotDiagram } from '../../../../figures/SlotDiagram';
import { DiceSumGrid, NumberCards } from '../figures';

/**
 * 1.3 Összeszámolás – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Felsorolás, ágrajz, táblázat, szorzási szabály (helyek rajz), „és”/„vagy”, kényes hely először, esetszétválasztás.
 * Komplementer számolás nélkül (az csak a 8. osztályos Tananyagban van).
 */

/** Háromsávos zászló kérdőjeles sávokkal (színezési feladathoz). */
function FlagStripes() {
  const W = 150;
  const H = 34;
  return (
    <svg viewBox={`0 0 ${W + 40} ${3 * H + 12}`} role="img" aria-label="Háromsávos zászló" style={{ maxWidth: 220 }}>
      <line x1={12} y1={4} x2={12} y2={3 * H + 10} stroke="#475569" strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={16} y={6 + i * H} width={W} height={H} fill="#f8fafc" stroke="#7c3aed" strokeWidth={1.6} />
          <text x={16 + W / 2} y={6 + i * H + H / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#94a3b8">
            ?
          </text>
        </g>
      ))}
    </svg>
  );
}

export const osszeszamolasQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'osz6-e-1',
      question: `Egy étteremben **5-féle** leves és **3-féle** főétel közül lehet választani. Hányféle ebédet kérhetünk, ha egy levest **és** egy főételt kérünk?`,
      options: ['8', '15', '12', '25'],
      correctAnswer: 1,
      explanation: `Minden leveshez 3 főétel választható: $5 \\cdot 3 = 15$. A 8 akkor jön ki, ha összeadsz, pedig mindkét fogást kérjük.`,
      questionTypeBadge: 'Szorzási szabály',
    },
    {
      id: 'osz6-e-2',
      question: `Egy háromjegyű kódban minden helyen 0 és 9 közötti számjegy állhat (ismétlődhetnek, és a kód kezdődhet 0-val). Hány kód van?`,
      options: ['999', '720', '1000', '30'],
      correctAnswer: 2,
      explanation: `Minden helyen 10 lehetőség van: $10 \\cdot 10 \\cdot 10 = 1000$ (000-tól 999-ig). A 720 akkor jönne ki, ha a jegyek nem ismétlődhetnének.`,
      questionTypeBadge: 'Kód',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy' },
            { value: '?', label: '2. jegy' },
            { value: '?', label: '3. jegy' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz6-e-3',
      question: `Egy osztályba 12 lány és 10 fiú jár. Egy lányt **és** egy fiút választanak a diákönkormányzatba. Hányféleképpen tehetik meg?`,
      options: ['22', '110', '240', '120'],
      correctAnswer: 3,
      explanation: `Két döntés egymás után: $12 \\cdot 10 = 120$. A 22 akkor lenne jó, ha csak **egy** gyereket választanának.`,
      questionTypeBadge: '„És”: szorzás',
    },
    {
      id: 'osz6-e-4',
      question: `Szombat délután a moziban 4-féle film, a színházban 3-féle előadás közül választhatunk. **Egy** programra megyünk el. Hány lehetőségünk van?`,
      options: ['7', '12', '4', '3'],
      correctAnswer: 0,
      explanation: `Filmet **vagy** színházat választunk, egymást kizáró csoportokból egyet: $4 + 3 = 7$. A 12 akkor lenne jó, ha mindkét helyre elmennénk.`,
      questionTypeBadge: '„Vagy”: összeadás',
    },
    {
      id: 'osz6-e-5',
      question: `Hány olyan kétjegyű szám van, amelynek **mindkét** jegye páratlan? (A jegyek egyezhetnek.)`,
      options: ['20', '10', '25', '50'],
      correctAnswer: 2,
      explanation: `Páratlan jegy 5 van (1, 3, 5, 7, 9), mindkét helyen 5 lehetőség: $5 \\cdot 5 = 25$. A 20 akkor jön ki, ha a jegyek nem egyezhetnének.`,
      questionTypeBadge: 'Ismétléssel',
    },
    {
      id: 'osz6-e-6',
      question: `Hány kétjegyű szám készíthető az **1, 3, 5, 7, 9** jegyekből, ha a két jegy **különböző**?`,
      options: ['25', '20', '10', '9'],
      correctAnswer: 1,
      explanation: `Első jegy: 5 lehetőség, második: a maradék 4. $5 \\cdot 4 = 20$. A 10 akkor jön ki, ha a 13-at és a 31-et egynek veszed.`,
      questionTypeBadge: 'Különböző jegyek',
    },
    {
      id: 'osz6-e-7',
      question: `Egy pénzérmével **háromszor** dobunk egymás után (fej vagy írás). Hány különböző dobássorozat lehet?`,
      options: ['6', '9', '3', '8'],
      correctAnswer: 3,
      explanation: `Minden dobásnál 2 lehetőség: $2 \\cdot 2 \\cdot 2 = 8$. A 6 akkor jön ki, ha szorzás helyett összeadsz ($2 + 2 + 2$).`,
      questionTypeBadge: 'Szorzási szabály',
    },
    {
      id: 'osz6-e-8',
      question: `Négy különböző könyvet teszünk egymás mellé a polcra. Hányféle sorrendben tehetjük?`,
      options: ['24', '16', '10', '12'],
      correctAnswer: 0,
      explanation: `Az első helyre 4, a másodikra 3, a harmadikra 2, az utolsóra 1 könyv kerülhet: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$. A 16 ($4 \\cdot 4$) hibás, mert egy könyv csak egy helyre kerülhet.`,
      questionTypeBadge: 'Sorrend',
    },
    {
      id: 'osz6-e-9',
      question: `Egy piros és egy kék dobókockával dobunk. Hányféleképpen lehet a dobott számok **összege 5**?`,
      options: ['2', '5', '4', '6'],
      correctAnswer: 2,
      explanation: `Piros–kék párok: 1–4, 2–3, 3–2, 4–1, vagyis 4 eset. A 2 akkor jön ki, ha az 1–4 és a 4–1 párt egynek veszed.`,
      questionTypeBadge: 'Táblázat',
      figure: <DiceSumGrid showSums={false} />,
    },
    {
      id: 'osz6-e-10',
      question: `Hány olyan **háromjegyű** szám van, amelynek **minden** számjegye páros?`,
      options: ['125', '100', '80', '64'],
      correctAnswer: 1,
      explanation: `Páros jegyek: 0, 2, 4, 6, 8. Az első helyen nem állhat 0 (4 lehetőség), a másik két helyen 5–5: $4 \\cdot 5 \\cdot 5 = 100$. A 125 a 0-val kezdődő „számokat” is beszámolja.`,
      questionTypeBadge: '0 nem állhat elöl',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy', restricted: true, note: '0 nem' },
            { value: '?', label: '2. jegy' },
            { value: '?', label: '3. jegy' },
          ]}
          result="?"
        />
      ),
    },
  ],
  medium: [
    {
      id: 'osz6-m-1',
      question: `Hány **páros** háromjegyű szám készíthető az **1, 2, 3, 5, 7** jegyekből, ha egy jegy többször is szerepelhet?`,
      options: ['25', '20', '125', '12'],
      correctAnswer: 0,
      explanation: `Kényes hely először: az utolsó helyen csak a 2 állhat (1 lehetőség), az első két helyen 5–5. $5 \\cdot 5 \\cdot 1 = 25$. A 125 a páros feltételt hagyja figyelmen kívül.`,
      questionTypeBadge: 'Kényes hely először',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy' },
            { value: '?', label: '2. jegy' },
            { value: '?', label: '3. jegy', restricted: true, note: 'páros' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz6-m-2',
      question: `Hány **különböző jegyű** háromjegyű szám készíthető a **0, 2, 4, 6** számjegyekből?`,
      options: ['24', '18', '12', '27'],
      correctAnswer: 1,
      explanation: `Első hely: 3 lehetőség (nem 0), második: 3 (most már a 0 is jöhet), harmadik: 2. $3 \\cdot 3 \\cdot 2 = 18$. A 24 ($4 \\cdot 3 \\cdot 2$) a 0-val kezdődőket is beszámolja.`,
      questionTypeBadge: '0 nem állhat elöl',
      figure: <NumberCards digits={[0, 2, 4, 6]} />,
    },
    {
      id: 'osz6-m-3',
      question: `Az **A, B, C, D** betűket mind felhasználva négybetűs „szavakat” írunk (minden betű egyszer szerepel), és ábécérendbe soroljuk őket. Hányadik a **BADC**?`,
      options: ['6', '7', '8', '10'],
      correctAnswer: 2,
      explanation: `Az A-val kezdődő szavak: $3 \\cdot 2 \\cdot 1 = 6$ darab. Utánuk jön a BACD (7.), majd a **BADC** (8.).`,
      questionTypeBadge: 'Szótársorrend',
    },
    {
      id: 'osz6-m-4',
      question: `A faluból **4** út vezet fel a várhoz. Hányféleképpen mehetünk fel és jöhetünk le, ha lefelé **másik** úton jövünk?`,
      options: ['16', '8', '7', '12'],
      correctAnswer: 3,
      explanation: `Felfelé 4 út közül, lefelé a maradék 3 közül választunk: $4 \\cdot 3 = 12$. A 16 akkor lenne jó, ha ugyanazon az úton is lejöhetnénk.`,
      questionTypeBadge: 'Szorzási szabály',
    },
    {
      id: 'osz6-m-5',
      question: `Az **1, 2, 3, 4** számkártyákból kétjegyű számokat rakunk ki (egy számban egy kártyát egyszer). Hány **páros** szám rakható ki?`,
      options: ['6', '12', '8', '4'],
      correctAnswer: 0,
      explanation: `Kényes hely először: a végére 2 vagy 4 kerülhet (2 lehetőség), az elejére a maradék 3 kártya: $2 \\cdot 3 = 6$ (12, 32, 42, 14, 24, 34). A 12 az összes kirakható szám.`,
      questionTypeBadge: 'Kényes hely először',
    },
    {
      id: 'osz6-m-6',
      question: `Zsófinak **3** sapkája, **4** sála és **2** pár kesztyűje van. Hányféleképpen öltözhet fel, ha mindhárom fajtából egyet-egyet vesz fel?`,
      options: ['9', '24', '12', '18'],
      correctAnswer: 1,
      explanation: `Három egymás utáni döntés: $3 \\cdot 4 \\cdot 2 = 24$. A 9 az összeadás ($3 + 4 + 2$) eredménye.`,
      questionTypeBadge: 'Szorzási szabály',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: 'sapka' },
            { value: '?', label: 'sál' },
            { value: '?', label: 'kesztyű' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz6-m-7',
      question: `Egy menüben előételnek **3-féle leves** vagy **2-féle saláta** közül egyet választhatunk, utána **4-féle** főétel közül egyet. Hányféle menüt állíthatunk össze?`,
      options: ['24', '9', '20', '14'],
      correctAnswer: 2,
      explanation: `Előétel: leves **vagy** saláta, $3 + 2 = 5$ lehetőség. Utána főétel **és**: $5 \\cdot 4 = 20$. A 24 ($3 \\cdot 2 \\cdot 4$) hibás, mert levest és salátát nem eszünk egyszerre.`,
      questionTypeBadge: '„És” és „vagy”',
    },
    {
      id: 'osz6-m-8',
      question: `Egy **ötjegyű** szám jegyei csak **1** vagy **2** lehetnek. Hány ilyen szám **páros**?`,
      options: ['32', '10', '8', '16'],
      correctAnswer: 3,
      explanation: `Az utolsó jegy csak 2 lehet (1 lehetőség), az első négy helyen 2–2: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 1 = 16$. A 32 az összes ilyen ötjegyű szám.`,
      questionTypeBadge: 'Kényes hely először',
    },
    {
      id: 'osz6-m-9',
      question: `Egy piros és egy kék dobókockával dobunk. Hány olyan eredmény van, amelyben a két kockán **különböző** szám áll?`,
      options: ['36', '30', '15', '6'],
      correctAnswer: 1,
      explanation: `A piros kocka 6-féle lehet, a kék a maradék 5-féle: $6 \\cdot 5 = 30$. (A táblázatban a 36 mezőből az átló 6 mezője esik ki.) A 15 akkor jön ki, ha a 2–5 és az 5–2 párt egynek veszed.`,
      questionTypeBadge: 'Táblázat',
      figure: <DiceSumGrid showSums={false} />,
    },
    {
      id: 'osz6-m-10',
      question: `Egy társasjáték kártyáinak kódja **két betűből és egy számjegyből** áll (pl. CA7). A betűk az **A, B, C, D, E** közül valók (ismétlődhetnek), a számjegy 0 és 9 közötti. Hány különböző kód van?`,
      options: ['250', '100', '50', '35'],
      correctAnswer: 0,
      explanation: `Helyenként: 5 betű, 5 betű, 10 számjegy. $5 \\cdot 5 \\cdot 10 = 250$. Az 50 akkor jön ki, ha az egyik betűhelyet kihagyod.`,
      questionTypeBadge: 'Kód',
    },
  ],
  hard: [
    {
      id: 'osz6-h-1',
      question: `Hány **páros** háromjegyű szám készíthető a **0, 1, 2, 3** jegyekből, ha a jegyek nem ismétlődhetnek?`,
      options: ['12', '10', '8', '18'],
      correctAnswer: 1,
      explanation: `Esetszétválasztás. **0-ra végződik:** első hely 3, középső 2, vagyis 6 szám. **2-re végződik:** első hely 2 (nem 0, nem 2), középső 2, vagyis 4 szám. Összesen $6 + 4 = 10$.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz6-h-2',
      question: `Anna, Bea, Csaba és Dani egy padon ül egymás mellett. Hány olyan ülésrend van, amelyben **Anna és Bea egymás mellett** ül?`,
      options: ['6', '24', '8', '12'],
      correctAnswer: 3,
      explanation: `Ragasszuk össze Annát és Beát egy „csomaggá”. 3 egységet rakunk sorba: $3 \\cdot 2 \\cdot 1 = 6$. A csomagon belül 2 sorrend lehet (AB vagy BA): $6 \\cdot 2 = 12$.`,
      questionTypeBadge: 'Összeragasztás',
    },
    {
      id: 'osz6-h-3',
      question: `Hány olyan kétjegyű szám van, amelynek a két számjegye **különböző**?`,
      options: ['81', '90', '72', '89'],
      correctAnswer: 0,
      explanation: `Első jegy: 9 lehetőség (1–9), második: 9 (a 0 már jöhet, csak az első jegy nem). $9 \\cdot 9 = 81$. Ellenőrzés: 90 kétjegyű szám van, ebből 9-ben egyforma a két jegy, $90 - 9 = 81$.`,
      questionTypeBadge: 'Különböző jegyek',
    },
    {
      id: 'osz6-h-4',
      question: `Hány **5-tel osztható** háromjegyű szám készíthető a **0, 2, 5, 8, 9** jegyekből, ha a jegyek különbözők?`,
      options: ['24', '12', '21', '30'],
      correctAnswer: 2,
      explanation: `**0-ra végződik:** első hely 4, középső 3, vagyis 12. **5-re végződik:** első hely 3 (nem 0, nem 5), középső 3 (a 0 már jöhet), vagyis 9. Összesen $12 + 9 = 21$. A 12 csak a 0-ra végződőket számolja.`,
      questionTypeBadge: 'Esetszétválasztás',
      figure: <NumberCards digits={[0, 2, 5, 8, 9]} />,
    },
    {
      id: 'osz6-h-5',
      question: `Egy **5 fokos** lépcsőn egy lépéssel 1 vagy 2 fokot léphetünk. Hányféleképpen juthatunk fel a lépcső tetejére?`,
      options: ['6', '10', '8', '5'],
      correctAnswer: 2,
      explanation: `Esetek a 2-es lépések száma szerint. 0 db: 1+1+1+1+1 (1 mód). 1 db: négy lépésből egy a 2-es (4 mód). 2 db: 2+2+1, 2+1+2, 1+2+2 (3 mód). Összesen $1 + 4 + 3 = 8$.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz6-h-6',
      question: `A zsebemben egy **10**, egy **20**, egy **50** és egy **100** forintos érme van. Hány **különböző összeget** tudok pontosan kifizetni, ha legalább egy érmét felhasználok?`,
      options: ['15', '16', '10', '14'],
      correctAnswer: 0,
      explanation: `Minden érméről eldöntjük, odaadjuk-e: $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$ lehetőség, de ebből egy az, hogy egyiket sem adjuk oda: $16 - 1 = 15$. Az összegek mind különbözők (10-től 180-ig), tehát 15 összeg van.`,
      questionTypeBadge: 'Szorzási szabály',
    },
    {
      id: 'osz6-h-7',
      question: `Hány olyan háromjegyű szám készíthető az **1, 2, 3, 4, 5** jegyekből, amelynek jegyei balról jobbra **szigorúan növekednek** (pl. 245)?`,
      options: ['60', '10', '20', '6'],
      correctAnswer: 1,
      explanation: `Rendben felsorolva: 123, 124, 125, 134, 135, 145, 234, 235, 245, 345, vagyis 10 szám. A 60 ($5 \\cdot 4 \\cdot 3$) az összes különböző jegyű szám, de azoknak csak egy része növekvő.`,
      questionTypeBadge: 'Rendszeres felsorolás',
    },
    {
      id: 'osz6-h-8',
      question: `Egy háromjegyű kód jegyei az **1, 2, 3, 4, 5** közül valók (ismétlődhetnek), és a kód utolsó jegye **páros**. Hány ilyen kód van?`,
      options: ['50', '125', '60', '25'],
      correctAnswer: 0,
      explanation: `Kényes hely először: a végére 2 vagy 4 kerülhet (2 lehetőség), az első két helyre 5–5: $5 \\cdot 5 \\cdot 2 = 50$. A 125 a páros feltételt hagyja figyelmen kívül.`,
      questionTypeBadge: 'Kényes hely először',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy' },
            { value: '?', label: '2. jegy' },
            { value: '?', label: '3. jegy', restricted: true, note: 'páros' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz6-h-9',
      question: `Egy háromsávos zászló sávjait **4** szín (piros, fehér, zöld, kék) közül színezzük ki. Egy szín többször is szerepelhet, de **szomszédos** sávok nem lehetnek egyforma színűek. Hányféle zászló készíthető?`,
      options: ['24', '64', '36', '48'],
      correctAnswer: 2,
      explanation: `Felső sáv: 4 szín. Középső: 3 (nem egyezhet a felsővel). Alsó: 3 (csak a középsővel nem egyezhet, a felsővel igen). $4 \\cdot 3 \\cdot 3 = 36$. A 24 akkor jön ki, ha mindhárom sáv különböző színű.`,
      questionTypeBadge: 'Színezés',
      figure: <FlagStripes />,
    },
    {
      id: 'osz6-h-10',
      question: `Egy asztaliteniszes körmérkőzésen **5** játékos indul, és mindenki mindenkivel **egyszer** játszik. Hány mérkőzés lesz?`,
      options: ['20', '25', '5', '10'],
      correctAnswer: 3,
      explanation: `Mindenkinek 4 ellenfele van: $5 \\cdot 4 = 20$, de így minden meccset kétszer számoltunk (A–B és B–A ugyanaz). $20 : 2 = 10$ mérkőzés.`,
      questionTypeBadge: 'Sorrend nem számít',
    },
  ],
  cheatSheets: [
    {
      title: 'Mielőtt számolsz',
      items: [
        'Számít a sorrend? (szám, kód: igen; kézfogás, csapat: nem)',
        'Ismétlődhet egy elem? (kód: igen; számkártya: nem)',
        'Kevés eset: rendszeres felsorolás vagy ágrajz; két döntés: táblázat.',
      ],
    },
    {
      title: 'Szorzási szabály',
      items: [
        'Egymás utáni döntések: a lehetőségek száma összeszorzódik (a · b · c).',
        'Feltétel: a lehetőségek SZÁMA ne függjön a korábbi döntésektől.',
        'Helyek rajz: minden helyre írd be, hány lehetőség van, és szorozz.',
        'Sorrend nem számít (pl. párok)? Oszd el annyival, ahányszor ugyanazt számoltad.',
      ],
    },
    {
      title: '„És” vagy „vagy”?',
      items: [
        '„És”: mindkét döntést meghozom → szorzás (3 szoknya és 5 blúz → 15).',
        '„Vagy”: egymást kizáró csoportokból egyet → összeadás (4 film vagy 3 előadás → 7).',
      ],
    },
    {
      title: 'Feltételek',
      items: [
        'Kényes hely először: a megkötött helyet (pl. páros → utolsó jegy) töltsd ki elsőként.',
        'A 0 nem állhat elöl: az első helyen eggyel kevesebb a lehetőség.',
        'Ütköző feltételek (páros szám 0-val): bonts esetekre (0-ra végződik / nem), és add össze.',
      ],
    },
  ],
};
