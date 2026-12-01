import type { PracticeQuizSet } from '../../../../types';
import { SlotDiagram } from '../../../../figures/SlotDiagram';
import { DiceSumGrid, NumberCards } from '../figures';

/**
 * 1.3 Összeszámolás – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Szorzási szabály, kényes hely először, esetszétválasztás, „és”/„vagy”, komplementer („legalább egy” → összes − egy sem).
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

export const osszeszamolasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'osz8-e-1',
      question: `Egy futóversenyen **5** versenyző indul. Hányféleképpen alakulhat a dobogó (1., 2. és 3. hely), ha nincs holtverseny?`,
      options: ['125', '60', '15', '10'],
      correctAnswer: 1,
      explanation: `Az 1. helyre 5, a 2.-ra 4, a 3.-ra 3 versenyző kerülhet: $5 \\cdot 4 \\cdot 3 = 60$. A 125 ($5 \\cdot 5 \\cdot 5$) hibás, mert egy versenyző csak egy helyen állhat.`,
      questionTypeBadge: 'Szorzási szabály',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. hely' },
            { value: '?', label: '2. hely' },
            { value: '?', label: '3. hely' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz8-e-2',
      question: `Egy négyjegyű PIN-kód minden helyén 0 és 9 közötti számjegy állhat (ismétlődhetnek, és a kód kezdődhet 0-val). Hány kód van?`,
      options: ['9999', '5040', '10000', '40'],
      correctAnswer: 2,
      explanation: `Minden helyen 10 lehetőség: $10 \\cdot 10 \\cdot 10 \\cdot 10 = 10\\,000$ (0000-tól 9999-ig). Az 5040 a különböző jegyű kódok száma.`,
      questionTypeBadge: 'Kód',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy' },
            { value: '?', label: '2. jegy' },
            { value: '?', label: '3. jegy' },
            { value: '?', label: '4. jegy' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz8-e-3',
      question: `Hány **háromjegyű** szám van összesen?`,
      options: ['999', '1000', '899', '900'],
      correctAnswer: 3,
      explanation: `Első jegy: 9 lehetőség (nem 0), a másik kettő 10–10: $9 \\cdot 10 \\cdot 10 = 900$. Ellenőrzés: 100-tól 999-ig $999 - 100 + 1 = 900$ szám van.`,
      questionTypeBadge: '0 nem állhat elöl',
    },
    {
      id: 'osz8-e-4',
      question: `Egy osztályba 6 lány és 8 fiú jár. **Egy** tanulót választanak osztálytitkárnak. Hányféleképpen tehetik meg?`,
      options: ['14', '48', '8', '2'],
      correctAnswer: 0,
      explanation: `Egy lányt **vagy** egy fiút választanak, egymást kizáró csoportokból egyet: $6 + 8 = 14$. A 48 akkor lenne jó, ha egy lányt **és** egy fiút választanának.`,
      questionTypeBadge: '„Vagy”: összeadás',
    },
    {
      id: 'osz8-e-5',
      question: `Hány háromjegyű „szó” írható az **A, B, C, D, E** betűkből, ha egy betű többször is szerepelhet? (A szónak nem kell értelmesnek lennie.)`,
      options: ['60', '15', '125', '243'],
      correctAnswer: 2,
      explanation: `Minden helyen 5 betű állhat: $5 \\cdot 5 \\cdot 5 = 125$. A 60 akkor jön ki, ha a betűk nem ismétlődhetnének.`,
      questionTypeBadge: 'Ismétléssel',
    },
    {
      id: 'osz8-e-6',
      question: `Hány olyan háromjegyű szám van, amelynek jegyei **különbözők**, és egyik jegye sem 0?`,
      options: ['729', '504', '84', '720'],
      correctAnswer: 1,
      explanation: `Az 1–9 jegyekből: első hely 9, második 8, harmadik 7 lehetőség: $9 \\cdot 8 \\cdot 7 = 504$. A 729 ($9 \\cdot 9 \\cdot 9$) megengedi az ismétlést.`,
      questionTypeBadge: 'Különböző jegyek',
    },
    {
      id: 'osz8-e-7',
      question: `Egy dobókockával **háromszor** dobunk egymás után. Hány különböző dobássorozat lehet?`,
      options: ['18', '36', '120', '216'],
      correctAnswer: 3,
      explanation: `Minden dobásnál 6 lehetőség: $6 \\cdot 6 \\cdot 6 = 216$. A 18 az összeadás ($6 + 6 + 6$), a 120 csak a különböző számokból álló sorozatokat számolja.`,
      questionTypeBadge: 'Szorzási szabály',
    },
    {
      id: 'osz8-e-8',
      question: `Egy pénzérmével **négyszer** dobunk. Hány olyan dobássorozat van, amelyben **legalább egy** írás szerepel?`,
      options: ['15', '16', '8', '4'],
      correctAnswer: 0,
      explanation: `Komplementer: összesen $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$ sorozat van, ebből egyetlenben nincs írás (FFFF). $16 - 1 = 15$.`,
      questionTypeBadge: 'Komplementer',
    },
    {
      id: 'osz8-e-9',
      question: `Hány olyan **kétjegyű** szám van, amelynek a két számjegye különböző?`,
      options: ['90', '72', '81', '89'],
      correctAnswer: 2,
      explanation: `Első jegy: 9 lehetőség (nem 0), második: 9 (a 0 jöhet, csak az első jegy nem). $9 \\cdot 9 = 81$. Komplementerrel: $90 - 9 = 81$ (a 11, 22, …, 99 esik ki).`,
      questionTypeBadge: 'Különböző jegyek',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: 'tízes', restricted: true, note: '0 nem' },
            { value: '?', label: 'egyes' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz8-e-10',
      question: `Hány olyan **négyjegyű** szám van, amelynek **minden** jegye páratlan? (A jegyek ismétlődhetnek.)`,
      options: ['120', '1024', '500', '625'],
      correctAnswer: 3,
      explanation: `Páratlan jegy 5 van (1, 3, 5, 7, 9), minden helyen 5 lehetőség: $5 \\cdot 5 \\cdot 5 \\cdot 5 = 625$. A 120 csak a különböző jegyűeket számolja.`,
      questionTypeBadge: 'Ismétléssel',
    },
  ],
  medium: [
    {
      id: 'osz8-m-1',
      question: `Hány olyan **négyjegyű** szám van, amelynek minden jegye páratlan, és a jegyek **különbözők**?`,
      options: ['625', '24', '120', '256'],
      correctAnswer: 2,
      explanation: `Öt páratlan jegy van (1, 3, 5, 7, 9): $5 \\cdot 4 \\cdot 3 \\cdot 2 = 120$. A 625 megengedi az ismétlést.`,
      questionTypeBadge: 'Különböző jegyek',
    },
    {
      id: 'osz8-m-2',
      question: `Két (különböző színű) dobókockával dobunk. Hány olyan eredmény van, amelyben **legalább az egyik** kockán 6-os áll?`,
      options: ['12', '10', '6', '11'],
      correctAnswer: 3,
      explanation: `Komplementer: összesen $6 \\cdot 6 = 36$ eredmény van, ebből egyik kockán sincs 6-os: $5 \\cdot 5 = 25$. $36 - 25 = 11$. A 12 a 6–6-ot kétszer számolja.`,
      questionTypeBadge: 'Komplementer',
      figure: <DiceSumGrid showSums={false} />,
    },
    {
      id: 'osz8-m-3',
      question: `Hány **páros**, különböző jegyű háromjegyű szám készíthető az **1, 2, 3, 4, 5, 6** jegyekből?`,
      options: ['60', '120', '36', '90'],
      correctAnswer: 0,
      explanation: `Kényes hely először: a végére 2, 4 vagy 6 kerülhet (3 lehetőség), az elejére a maradék 5 jegy, középre 4: $3 \\cdot 5 \\cdot 4 = 60$. A 120 az összes különböző jegyű szám.`,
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
      id: 'osz8-m-4',
      question: `Hány olyan háromjegyű szám van, amelyben **legalább egy** 0 számjegy szerepel?`,
      options: ['81', '180', '271', '171'],
      correctAnswer: 3,
      explanation: `Összes háromjegyű szám: 900. Amelyikben nincs 0: $9 \\cdot 9 \\cdot 9 = 729$. Jó esetek: $900 - 729 = 171$.`,
      questionTypeBadge: 'Komplementer',
    },
    {
      id: 'osz8-m-5',
      question: `Egy 6 fős csoportból **2 fős** küldöttséget választanak (a két küldött egyenrangú). Hányféleképpen tehetik meg?`,
      options: ['30', '36', '15', '12'],
      correctAnswer: 2,
      explanation: `Ha a sorrend számítana: $6 \\cdot 5 = 30$. De Anna–Bence ugyanaz a küldöttség, mint Bence–Anna, így minden párt kétszer számoltunk: $30 : 2 = 15$.`,
      questionTypeBadge: 'Sorrend nem számít',
    },
    {
      id: 'osz8-m-6',
      question: `Hány olyan **páros** kétjegyű szám van, amelynek a két jegye **különböző**?`,
      options: ['45', '41', '36', '40'],
      correctAnswer: 1,
      explanation: `Esetszétválasztás. **0-ra végződik:** az első jegy 9-féle (10, 20, …, 90). **2, 4, 6 vagy 8-ra végződik:** $4$ végződés, az első jegy 8-féle (nem 0, nem a végződés): $4 \\cdot 8 = 32$. Összesen $9 + 32 = 41$.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz8-m-7',
      question: `Egy háromsávos zászló sávjait **5** szín közül színezzük ki. Egy szín többször is szerepelhet, de **szomszédos** sávok nem lehetnek egyforma színűek. Hányféle zászló készíthető?`,
      options: ['60', '125', '100', '80'],
      correctAnswer: 3,
      explanation: `Felső sáv: 5 szín, középső: 4 (nem egyezhet a felsővel), alsó: 4 (csak a középsővel nem egyezhet). $5 \\cdot 4 \\cdot 4 = 80$. A 60 akkor jön ki, ha mindhárom sáv különböző.`,
      questionTypeBadge: 'Színezés',
      figure: <FlagStripes />,
    },
    {
      id: 'osz8-m-8',
      question: `Hány olyan **háromjegyű** szám van, amelynek számjegyeinek összege **5**?`,
      options: ['15', '21', '10', '12'],
      correctAnswer: 0,
      explanation: `Az első jegy szerint: 1 → a másik kettő összege 4 (5 mód: 04, 13, 22, 31, 40); 2 → 4 mód; 3 → 3; 4 → 2; 5 → 1 (500). Összesen $5 + 4 + 3 + 2 + 1 = 15$. A 21 a 0-val kezdődőket is beszámolja.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz8-m-9',
      question: `Egy sorban 5 lámpa van, mindegyik vagy ég, vagy nem. Hány olyan állapot van, amelyben **legalább egy** lámpa ég?`,
      options: ['32', '25', '31', '10'],
      correctAnswer: 2,
      explanation: `Minden lámpánál 2 lehetőség: $2^5 = 32$ állapot. Ebből egyben egy lámpa sem ég: $32 - 1 = 31$. A 25 ($5 \\cdot 5$) a szorzási szabály félreolvasása.`,
      questionTypeBadge: 'Komplementer',
    },
    {
      id: 'osz8-m-10',
      question: `Az **1, 2, 3, 4, 5** számkártyákból háromjegyű számokat rakunk ki (egy számban egy kártyát egyszer). Hány ilyen szám **nagyobb 300-nál**?`,
      options: ['60', '36', '24', '48'],
      correctAnswer: 1,
      explanation: `Kényes hely először: az első jegy 3, 4 vagy 5 (3 lehetőség), utána 4, majd 3: $3 \\cdot 4 \\cdot 3 = 36$. A 60 az összes kirakható szám.`,
      questionTypeBadge: 'Kényes hely először',
      figure: <NumberCards digits={[1, 2, 3, 4, 5]} />,
    },
  ],
  hard: [
    {
      id: 'osz8-h-1',
      question: `Hány olyan háromjegyű szám van, amelyben **legalább egy** 5-ös számjegy szerepel?`,
      options: ['252', '271', '300', '243'],
      correctAnswer: 0,
      explanation: `Összes háromjegyű szám: 900. Amelyikben **nincs** 5-ös: első hely 8 (nem 0, nem 5), a másik kettő 9–9: $8 \\cdot 9 \\cdot 9 = 648$. Jó esetek: $900 - 648 = 252$. A 300 „helyenként 100” típusú hibás becslés: többször számolja az 55-öt tartalmazókat.`,
      questionTypeBadge: 'Komplementer',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy', restricted: true, note: 'nem 0, nem 5' },
            { value: '?', label: '2. jegy', note: 'nem 5' },
            { value: '?', label: '3. jegy', note: 'nem 5' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz8-h-2',
      question: `Hány olyan háromjegyű szám van, amely **osztható 5-tel**, és a számjegyei különbözők?`,
      options: ['144', '136', '128', '180'],
      correctAnswer: 1,
      explanation: `**0-ra végződik:** első hely 9, középső 8: $72$. **5-re végződik:** első hely 8 (nem 0, nem 5), középső 8 (a 0 már jöhet): $64$. Összesen $72 + 64 = 136$. A 144 ($2 \\cdot 9 \\cdot 8$) nem veszi figyelembe, hogy az 5-ös végnél a 0 nem állhat elöl.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz8-h-3',
      question: `Anna, Bea, Csaba, Dani és Emese egy sorban ül. Hány olyan ülésrend van, amelyben Anna és Bea **nem** ül egymás mellett?`,
      options: ['48', '96', '72', '60'],
      correctAnswer: 2,
      explanation: `Összes ülésrend: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. Egymás mellett ülnek („csomag” + 3 ember): $4 \\cdot 3 \\cdot 2 \\cdot 1 \\cdot 2 = 48$. Nem ülnek egymás mellett: $120 - 48 = 72$.`,
      questionTypeBadge: 'Komplementer',
    },
    {
      id: 'osz8-h-4',
      question: `Hány **páros**, különböző jegyű **négyjegyű** szám készíthető a **0, 1, 2, 3, 4** jegyekből?`,
      options: ['48', '72', '96', '60'],
      correctAnswer: 3,
      explanation: `**0-ra végződik:** a többi helyre $4 \\cdot 3 \\cdot 2 = 24$. **2-re vagy 4-re végződik:** első hely 3 (nem 0, nem a végződés), utána $3 \\cdot 2$: $2 \\cdot 3 \\cdot 3 \\cdot 2 = 36$. Összesen $24 + 36 = 60$.`,
      questionTypeBadge: 'Esetszétválasztás',
      figure: <NumberCards digits={[0, 1, 2, 3, 4]} />,
    },
    {
      id: 'osz8-h-5',
      question: `Hány olyan **ötjegyű** szám van, amelynek számjegyeinek **szorzata páros**?`,
      options: ['96875', '3125', '45000', '86875'],
      correctAnswer: 3,
      explanation: `A szorzat akkor páros, ha van legalább egy páros jegy. Komplementer: összes ötjegyű szám 90 000, csupa páratlan jegyű $5^5 = 3125$. $90\\,000 - 3125 = 86\\,875$. A 96 875 a 0-val kezdődőket is beszámolja.`,
      questionTypeBadge: 'Komplementer',
    },
    {
      id: 'osz8-h-6',
      question: `Egy négyjegyű kód minden helyén 0–9 számjegy állhat. Hány olyan kód van, amelyben **legalább két egyforma** jegy szerepel?`,
      options: ['5040', '4990', '10000', '4960'],
      correctAnswer: 3,
      explanation: `Az ellentét: minden jegy különböző, ez $10 \\cdot 9 \\cdot 8 \\cdot 7 = 5040$ kód. Összes kód: $10\\,000$. Jó esetek: $10\\,000 - 5040 = 4960$.`,
      questionTypeBadge: 'Komplementer',
      figure: (
        <SlotDiagram
          slots={[
            { value: '?', label: '1. jegy' },
            { value: '?', label: '2. jegy' },
            { value: '?', label: '3. jegy' },
            { value: '?', label: '4. jegy' },
          ]}
          result="?"
        />
      ),
    },
    {
      id: 'osz8-h-7',
      question: `Egy **6 fokos** lépcsőn egy lépéssel 1 vagy 2 fokot léphetünk. Hányféleképpen juthatunk fel a lépcső tetejére?`,
      options: ['12', '13', '16', '11'],
      correctAnswer: 1,
      explanation: `A 2-es lépések száma szerint: 0 db → 1 mód; 1 db (5 lépésből egy 2-es) → 5 mód; 2 db (4 lépésből kettő 2-es) → 6 mód; 3 db (2+2+2) → 1 mód. Összesen $1 + 5 + 6 + 1 = 13$.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz8-h-8',
      question: `Hány olyan kétjegyű szám van, amelyben az egyesek helyén **nagyobb** jegy áll, mint a tízesek helyén (pl. 37)?`,
      options: ['36', '45', '40', '72'],
      correctAnswer: 0,
      explanation: `A tízes jegy szerint: 1 → 8 lehetőség (2–9), 2 → 7, …, 8 → 1, 9 → 0. Összesen $8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 36$.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz8-h-9',
      question: `Egy bajnokságban **8** csapat játszik; minden csapat minden másikkal **kétszer** mérkőzik (egyszer otthon, egyszer idegenben). Hány mérkőzés lesz?`,
      options: ['28', '64', '56', '16'],
      correctAnswer: 2,
      explanation: `Egy mérkőzést a (hazai; vendég) pár határoz meg, itt a sorrend számít: $8 \\cdot 7 = 56$. A 28 akkor jön ki, ha mindenki mindenkivel csak egyszer játszik.`,
      questionTypeBadge: 'Sorrend számít',
    },
    {
      id: 'osz8-h-10',
      question: `Egy társaságban mindenki mindenkivel egyszer kezet fogott, összesen **45** kézfogás történt. Hányan voltak?`,
      options: ['9', '10', '45', '15'],
      correctAnswer: 1,
      explanation: `$n$ ember esetén a kézfogások száma $\\frac{n \\cdot (n - 1)}{2}$. Kipróbálva: $n = 10$ esetén $\\frac{10 \\cdot 9}{2} = 45$. (9 embernél csak 36 kézfogás lenne.)`,
      questionTypeBadge: 'Visszafelé számolás',
    },
  ],
  cheatSheets: [
    {
      title: 'Mielőtt számolsz',
      items: [
        'Számít a sorrend? Ismétlődhet egy elem?',
        'Kevés eset: rendszeres felsorolás, ágrajz vagy táblázat.',
        'Ha a sorrend nem számít (párok, küldöttség): a sorrendes eredményt oszd el (pároknál 2-vel).',
      ],
    },
    {
      title: 'Szorzási szabály',
      items: [
        'Egymás utáni döntések: a · b · c.',
        'Csak akkor szorozhatsz, ha a lehetőségek SZÁMA nem függ a korábbi döntésektől.',
        '„És” → szorzás; „vagy” (egymást kizáró csoportok) → összeadás.',
      ],
    },
    {
      title: 'Feltételek',
      items: [
        'Kényes hely először (pl. páros → az utolsó jegy).',
        'A 0 nem állhat elöl.',
        'Ütköző feltételek: bonts esetekre (pl. 0-ra végződik / nem), és add össze.',
        'Szomszéd ne egyezzen: az első helyen n, utána mindig n − 1 lehetőség.',
      ],
    },
    {
      title: 'Komplementer',
      items: [
        '„Legalább egy” ellentéte: „egy sem”.',
        'Jó esetek = összes eset − rossz esetek.',
        'Háromjegyű számok: 900; ebből 5-ös nélkül 8 · 9 · 9 = 648.',
        '„Nem ülnek egymás mellett” = összes − egymás mellett ülnek.',
      ],
    },
  ],
};
