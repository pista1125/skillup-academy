import type { PracticeQuizSet } from '../../../../types';
import { LetterTiles, PeopleRow, PolygonDiagonals } from '../figures';

/**
 * 1.4 Sorrendek és kiválasztások – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Szint: n! (szorzatos alak), részleges sorrend, párok n · (n−1) : 2, oda-visszavágó, sokszög átlói n · (n−3) : 2,
 * ismétlődő elemek sorrendje (osztás), tisztségek vs. bizottság, összeragasztás, valaki a szélén.
 */

/** Rács a „csak jobbra és felfelé” útvonalakhoz (a kvízfájl saját ábrája). */
function StepGrid({ cols, rows }: { cols: number; rows: number }) {
  const S = 52;
  const P = 26;
  const width = cols * S + 2 * P;
  const height = rows * S + 2 * P;
  const lines = [];
  for (let i = 0; i <= cols; i++)
    lines.push(<line key={`v${i}`} x1={P + i * S} y1={P} x2={P + i * S} y2={P + rows * S} stroke="#94a3b8" strokeWidth={1.5} />);
  for (let j = 0; j <= rows; j++)
    lines.push(<line key={`h${j}`} x1={P} y1={P + j * S} x2={P + cols * S} y2={P + j * S} stroke="#94a3b8" strokeWidth={1.5} />);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rács" style={{ maxWidth: Math.min(width * 1.1, 320) }}>
      {lines}
      <circle cx={P} cy={P + rows * S} r={7} fill="#7c3aed" />
      <text x={P + 10} y={P + rows * S + 19} fontSize={12} fontWeight={700} fill="#7c3aed">
        Start
      </text>
      <circle cx={P + cols * S} cy={P} r={7} fill="#e11d48" />
      <text x={P + cols * S - 10} y={P - 11} textAnchor="end" fontSize={12} fontWeight={700} fill="#e11d48">
        Cél
      </text>
    </svg>
  );
}

export const sorrendekQuizNyolcadik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'sor8-e-1',
      question: `Hat különböző könyvet teszünk egymás mellé a polcra. Hányféle sorrendben tehetjük őket?`,
      options: ['36', '720', '120', '21'],
      correctAnswer: 1,
      explanation: `$6! = 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$. A 36 ($6 \\cdot 6$) és a 21 ($6 + 5 + \\ldots + 1$) tipikus tévút.`,
      questionTypeBadge: 'Sorrendek száma',
    },
    {
      id: 'sor8-e-2',
      question: `Kilenc ember mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
      options: ['72', '81', '36', '45'],
      correctAnswer: 2,
      explanation: `A sorrend nem számít: $\\dfrac{9 \\cdot 8}{2} = 36$. A 72-ben minden kézfogás kétszer szerepel, a 45 pedig 10 emberre lenne igaz.`,
      questionTypeBadge: 'Párok',
    },
    {
      id: 'sor8-e-3',
      question: `Hány átlója van egy **nyolcszögnek**?`,
      options: ['40', '20', '28', '16'],
      correctAnswer: 1,
      explanation: `Minden csúcsból $8 - 3 = 5$ átló indul, de így minden átlót két végéről számolunk: $\\dfrac{8 \\cdot 5}{2} = 20$. A 28 az összes csúcspár (az oldalakkal együtt).`,
      questionTypeBadge: 'Átlók',
      figure: <PolygonDiagonals n={8} mode="none" />,
    },
    {
      id: 'sor8-e-4',
      question: `Mennyi $5!$ (öt faktoriális)?`,
      options: ['120', '25', '15', '60'],
      correctAnswer: 0,
      explanation: `$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. A 15 az összeg ($5 + 4 + 3 + 2 + 1$), a 25 az $5 \\cdot 5$.`,
      questionTypeBadge: 'Faktoriális',
    },
    {
      id: 'sor8-e-5',
      question: `Egy **10** fős döntőben hányféleképpen alakulhat a dobogó (1., 2. és 3. hely)?`,
      options: ['720', '1000', '30', '120'],
      correctAnswer: 0,
      explanation: `Számít a sorrend, és csak 3 helyet töltünk be: $10 \\cdot 9 \\cdot 8 = 720$. A 120 akkor lenne jó, ha csak a három érmes csoportja érdekelne (sorrend nélkül).`,
      questionTypeBadge: 'Részleges sorrend',
    },
    {
      id: 'sor8-e-6',
      question: `Hány különböző betűsor rakható ki az **ANNA** szó betűiből (értelmetlenek is számítanak)?`,
      options: ['24', '12', '6', '4'],
      correctAnswer: 2,
      explanation: `Ha minden betű különböző lenne, $4! = 24$ sor lenne. A két A és a két N cseréje nem ad új sort, ezért $\\dfrac{24}{2 \\cdot 2} = 6$. A 12 csak az egyik betűpárral oszt.`,
      questionTypeBadge: 'Ismétlődő elemek',
      figure: <LetterTiles letters={['A', 'N', 'N', 'A']} />,
    },
    {
      id: 'sor8-e-7',
      question: `Egy 5 fős csoportból **2 fős küldöttséget** választanak (a két küldött egyenrangú). Hányféleképpen tehetik?`,
      options: ['20', '25', '5', '10'],
      correctAnswer: 3,
      explanation: `A sorrend nem számít: $\\dfrac{5 \\cdot 4}{2} = 10$. A 20 akkor lenne jó, ha a két küldöttnek különböző szerepe lenne.`,
      questionTypeBadge: 'Kiválasztás',
    },
    {
      id: 'sor8-e-8',
      question: `**3 piros** és **1 kék** golyót teszünk egy sorba (az egyszínű golyók egyformák). Hány különböző sor lehetséges?`,
      options: ['24', '6', '12', '4'],
      correctAnswer: 3,
      explanation: `Csak az a kérdés, hová kerül a kék golyó: 4 hely közül egyre. Képlettel: $\\dfrac{4!}{3!} = \\dfrac{24}{6} = 4$.`,
      questionTypeBadge: 'Ismétlődő elemek',
    },
    {
      id: 'sor8-e-9',
      question: `Melyik esetben **nem** számít a sorrend?`,
      options: ['elnök és alelnök választása', 'a dobogó kialakulása', '3 fős bizottság választása', 'PIN-kód különböző számjegyekből'],
      correctAnswer: 2,
      explanation: `A bizottság tagjai egyenrangúak: ha két tagot felcserélsz, ugyanaz a bizottság marad. A többi esetben a csere új esetet ad.`,
      questionTypeBadge: 'Számít a sorrend?',
    },
    {
      id: 'sor8-e-10',
      question: `**Anna**, **Bence**, **Csaba** és **Dóra** egy sorban ül. Hány olyan ültetés van, amelyben Anna és Bence **egymás mellett** ül?`,
      options: ['12', '6', '24', '8'],
      correctAnswer: 0,
      explanation: `Összeragasztás: Anna–Bence blokk + Csaba + Dóra = 3 egység, $3! = 6$ sorrend; a blokkon belül még 2: $6 \\cdot 2 = 12$. A 6 a blokkon belüli sorrendet felejti el.`,
      questionTypeBadge: 'Összeragasztás',
      figure: <PeopleRow people={['A', 'B', 'C', 'D']} names={['Anna', 'Bence', 'Csaba', 'Dóra']} />,
    },
  ],
  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'sor8-m-1',
      question: `Egy **8** fős szakkör tagjai közül **3 fős bizottságot** választanak (a tagok egyenrangúak). Hányféleképpen tehetik?`,
      options: ['336', '56', '112', '24'],
      correctAnswer: 1,
      explanation: `Ha számítana a sorrend: $8 \\cdot 7 \\cdot 6 = 336$. Minden bizottság ebben $3! = 6$-szor szerepel, ezért $\\dfrac{336}{6} = 56$.`,
      questionTypeBadge: 'Bizottság',
    },
    {
      id: 'sor8-m-2',
      question: `Ugyanez a **8** fős szakkör **elnököt**, **titkárt** és **pénztárost** választ (három különböző embert). Hányféleképpen tehetik?`,
      options: ['56', '512', '336', '24'],
      correctAnswer: 2,
      explanation: `A tisztségeknél számít, ki melyik szerepet kapja: $8 \\cdot 7 \\cdot 6 = 336$. Az 56 a bizottság (egyenrangú tagok), az 512 ($8^3$) ugyanazt az embert több tisztségre is választaná.`,
      questionTypeBadge: 'Tisztségek',
    },
    {
      id: 'sor8-m-3',
      question: `Hány különböző betűsor rakható ki a **BARACK** szó betűiből (értelmetlenek is számítanak)?`,
      options: ['360', '720', '120', '180'],
      correctAnswer: 0,
      explanation: `6 betű, ebből a két A egyforma: $\\dfrac{6!}{2} = \\dfrac{720}{2} = 360$. A 720 a két A cseréjét is új sornak számolná.`,
      questionTypeBadge: 'Ismétlődő elemek',
      figure: <LetterTiles letters={['B', 'A', 'R', 'A', 'C', 'K']} />,
    },
    {
      id: 'sor8-m-4',
      question: `Öt barát egy sorban ül a moziban. Hány olyan ültetés van, amelyben **Anna és Bence egymás mellett** ül?`,
      options: ['24', '96', '48', '72'],
      correctAnswer: 2,
      explanation: `Anna és Bence egy blokk: 4 egység, $4! = 24$ sorrend; a blokkon belül még 2: $24 \\cdot 2 = 48$. A 24 a blokkon belüli sorrendet felejti el.`,
      questionTypeBadge: 'Összeragasztás',
    },
    {
      id: 'sor8-m-5',
      question: `Öt barát egy sorban ül a moziban. Hány olyan ültetés van, amelyben **Anna és Bence nem ül egymás mellett**?`,
      options: ['72', '48', '96', '60'],
      correctAnswer: 0,
      explanation: `Számolj fordítva! Összes ültetés: $5! = 120$, ebből egymás mellett: $4! \\cdot 2 = 48$. Nem egymás mellett: $120 - 48 = 72$.`,
      questionTypeBadge: 'Komplementer',
    },
    {
      id: 'sor8-m-6',
      question: `Hány átlója van egy **tízszögnek**?`,
      options: ['70', '45', '40', '35'],
      correctAnswer: 3,
      explanation: `$\\dfrac{10 \\cdot (10 - 3)}{2} = \\dfrac{70}{2} = 35$. A 45 az összes csúcspár ($\\dfrac{10 \\cdot 9}{2}$), abból a 10 oldalt még le kell vonni: $45 - 10 = 35$. ✓`,
      questionTypeBadge: 'Átlók',
      figure: <PolygonDiagonals n={10} mode="none" />,
    },
    {
      id: 'sor8-m-7',
      question: `Hat ember ül le egy sorba, hat egymás melletti székre. Hány olyan ültetés van, amelyben **Anna a sor valamelyik szélén** ül?`,
      options: ['120', '360', '240', '480'],
      correctAnswer: 2,
      explanation: `A kényes helyű Annát ültesd le először: 2 hely (bal vagy jobb szél). A többi 5 ember a maradék 5 helyen: $5! = 120$. Összesen $2 \\cdot 120 = 240$.`,
      questionTypeBadge: 'Valaki a szélén',
    },
    {
      id: 'sor8-m-8',
      question: `**4 piros** és **2 kék** golyót teszünk egy sorba (az egyszínűek egyformák). Hány különböző sor lehetséges?`,
      options: ['30', '720', '12', '15'],
      correctAnswer: 3,
      explanation: `$\\dfrac{6!}{4! \\cdot 2!} = \\dfrac{720}{48} = 15$. Másképp: a 6 helyből kiválasztjuk a 2 kék golyó helyét: $\\dfrac{6 \\cdot 5}{2} = 15$. A 30 a 2-vel való osztást felejti el.`,
      questionTypeBadge: 'Ismétlődő elemek',
    },
    {
      id: 'sor8-m-9',
      question: `Egy körmérkőzéses bajnokságon (mindenki mindenkivel egyszer) **66** meccset játszottak. Hány csapat indult?`,
      options: ['11', '33', '13', '12'],
      correctAnswer: 3,
      explanation: `$\\dfrac{n \\cdot (n-1)}{2} = 66$, vagyis $n \\cdot (n-1) = 132 = 12 \\cdot 11$. Tehát **12** csapat indult.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'sor8-m-10',
      question: `Az **1**, **1**, **2**, **3** számkártyák mindegyikét felhasználva négyjegyű számokat rakunk ki. Hány különböző szám kapható?`,
      options: ['24', '12', '6', '18'],
      correctAnswer: 1,
      explanation: `Ha a két 1-es különböző lenne, $4! = 24$ sorrend lenne. A két 1-es cseréje ugyanazt a számot adja, ezért $\\dfrac{24}{2} = 12$.`,
      questionTypeBadge: 'Ismétlődő elemek',
      figure: <LetterTiles letters={['1', '1', '2', '3']} />,
    },
  ],
  // ── Nehéz: felvételi szint (8. osztály) ────────────────────
  hard: [
    {
      id: 'sor8-h-1',
      question: `Egy **7** fős társaságból **3 fős** csapatot választanak (a tagok egyenrangúak). Hány olyan csapat van, amelyben **Hanna benne van**?`,
      options: ['15', '35', '30', '20'],
      correctAnswer: 0,
      explanation: `Hanna biztosan bent van, mellé a maradék 6 emberből kell 2 egyenrangú társ: $\\dfrac{6 \\cdot 5}{2} = 15$. A 30 a 2-vel osztást felejti el, a 35 az összes csapat.`,
      questionTypeBadge: 'Feltételes kiválasztás',
    },
    {
      id: 'sor8-h-2',
      question: `Egy **10** fős szakkör **elnököt** és mellé egy **2 fős**, egyenrangú tagokból álló **vezetőséget** választ (az elnök nem vezetőségi tag). Hányféleképpen tehetik?`,
      options: ['720', '360', '120', '180'],
      correctAnswer: 1,
      explanation: `Elnök: 10-féle. A maradék 9 emberből 2 egyenrangú tag: $\\dfrac{9 \\cdot 8}{2} = 36$. Összesen $10 \\cdot 36 = 360$. A 720 ($10 \\cdot 9 \\cdot 8$) a két vezetőségi tagot is megkülönböztetné.`,
      questionTypeBadge: 'Vegyes kiválasztás',
    },
    {
      id: 'sor8-h-3',
      question: `Hat ember ül egy sorban. Hány olyan ültetés van, amelyben **Anna, Bence és Csaba közvetlenül egymás mellett** ül (valamilyen sorrendben)?`,
      options: ['24', '72', '144', '720'],
      correctAnswer: 2,
      explanation: `A hármas blokk + a másik 3 ember = 4 egység: $4! = 24$. A blokkon belül hárman $3! = 6$-féleképpen ülhetnek: $24 \\cdot 6 = 144$. A 24 a blokkon belüli sorrendet felejti el.`,
      questionTypeBadge: 'Összeragasztás',
      figure: <PeopleRow people={['A', 'B', 'C', 'D', 'E', 'F']} />,
    },
    {
      id: 'sor8-h-4',
      question: `Hány különböző betűsor rakható ki a **KOKOS** szó betűiből (értelmetlenek is számítanak)?`,
      options: ['120', '60', '30', '15'],
      correctAnswer: 2,
      explanation: `5 betű: két K, két O és egy S. $\\dfrac{5!}{2! \\cdot 2!} = \\dfrac{120}{4} = 30$. A 60 csak az egyik ismétlődő betűvel oszt.`,
      questionTypeBadge: 'Ismétlődő elemek',
      figure: <LetterTiles letters={['K', 'O', 'K', 'O', 'S']} />,
    },
    {
      id: 'sor8-h-5',
      question: `Melyik sokszögnek van pontosan **27** átlója? (Hány csúcsa van?)`,
      options: ['9', '27', '8', '10'],
      correctAnswer: 0,
      explanation: `$\\dfrac{n \\cdot (n-3)}{2} = 27$, vagyis $n \\cdot (n-3) = 54 = 9 \\cdot 6$. Tehát $n = 9$: kilencszög. Ellenőrzés: nyolcszögnek 20, tízszögnek 35 átlója van.`,
      questionTypeBadge: 'Átlók',
    },
    {
      id: 'sor8-h-6',
      question: `Egy szakkörre **5 lány** és **3 fiú** jár. Hányféleképpen választhatnak ki egy **4 fős** csapatot, amelyben **2 lány és 2 fiú** van?`,
      options: ['70', '13', '60', '30'],
      correctAnswer: 3,
      explanation: `2 lány az 5-ből: $\\dfrac{5 \\cdot 4}{2} = 10$; 2 fiú a 3-ból: $\\dfrac{3 \\cdot 2}{2} = 3$. A kettő egymástól független, ezért szorzunk: $10 \\cdot 3 = 30$. (A 13 összeadna, a 70 a feltétel nélküli 4 fős csapatok száma.)`,
      questionTypeBadge: 'Vegyes kiválasztás',
    },
    {
      id: 'sor8-h-7',
      question: `A rácson a **Start** pontból a **Cél** pontba megyünk, minden lépésben egy rácsélnyit **jobbra** vagy **felfelé**. Hány különböző útvonal van?`,
      options: ['6', '20', '32', '10'],
      correctAnswer: 3,
      explanation: `Minden útvonal 3 jobbra (J) és 2 felfelé (F) lépés valamilyen sorrendben, pl. JJFJF. Ez ismétlődő elemek sorrendje: $\\dfrac{5!}{3! \\cdot 2!} = 10$. Másképp: az 5 lépésből kiválasztjuk a 2 felfelé lépést: $\\dfrac{5 \\cdot 4}{2} = 10$.`,
      questionTypeBadge: 'Útvonalak',
      figure: <StepGrid cols={3} rows={2} />,
    },
    {
      id: 'sor8-h-8',
      question: `Hány olyan **páros** négyjegyű szám van, amelynek számjegyei **különbözők**, és mindegyik az **1, 2, 3, 4, 5** közül való?`,
      options: ['120', '24', '48', '60'],
      correctAnswer: 2,
      explanation: `A kényes hely az utolsó: 2 vagy 4 (2 lehetőség). Az első három helyre a maradék 4 számjegyből: $4 \\cdot 3 \\cdot 2 = 24$. Összesen $2 \\cdot 24 = 48$.`,
      questionTypeBadge: 'Számjegyek',
    },
    {
      id: 'sor8-h-9',
      question: `Egy **12** fős csoportból **2 fős** küldöttséget választanak (egyenrangú tagok). Hány olyan küldöttség van, amelyben **Zsófi nincs benne**?`,
      options: ['66', '55', '11', '110'],
      correctAnswer: 1,
      explanation: `Zsófi nélkül 11 ember marad, ebből 2: $\\dfrac{11 \\cdot 10}{2} = 55$. Ellenőrzés: összes $\\dfrac{12 \\cdot 11}{2} = 66$, Zsófival 11 küldöttség van, $66 - 11 = 55$. ✓`,
      questionTypeBadge: 'Feltételes kiválasztás',
    },
    {
      id: 'sor8-h-10',
      question: `Egy **7** fős csapatból **4 fős** bizottságot választanak (a tagok egyenrangúak). Hányféleképpen tehetik?`,
      options: ['840', '35', '28', '210'],
      correctAnswer: 1,
      explanation: `Sorrenddel: $7 \\cdot 6 \\cdot 5 \\cdot 4 = 840$. Minden bizottság $4! = 24$-szer szerepel benne: $\\dfrac{840}{24} = 35$. (Gyors ellenőrzés: 4 fő kiválasztása ugyanaz, mint a kimaradó 3 főé: $\\dfrac{7 \\cdot 6 \\cdot 5}{6} = 35$. ✓)`,
      questionTypeBadge: 'Bizottság',
    },
  ],
  cheatSheets: [
    {
      title: 'Számít a sorrend?',
      items: [
        'Felcserélés-próba: ha két kiválasztottat felcserélsz, új eset lesz?',
        'Igen: sorba állítás, dobogó, tisztségek, kódok, oda-visszavágó.',
        'Nem: kézfogás, körmérkőzés, pár, bizottság, csapat.',
        'Kapnak-e különböző szerepet a kiválasztottak? Ha nem, ossz!',
      ],
    },
    {
      title: 'Sorrendek',
      items: [
        'n különböző dolog sorrendje: n! = n · (n − 1) · … · 2 · 1',
        'Csak az első k hely: k tényező, pl. dobogó 10-ből: 10 · 9 · 8 = 720',
        'Kényes helyű elemet (szél, utolsó számjegy, 0) helyezd el először.',
        'Azonos elemek: oszd el az azonosak egymás közti sorrendjeinek számával, pl. KOKOS: 5! : (2! · 2!) = 30.',
      ],
    },
    {
      title: 'Kiválasztások',
      items: [
        'Párok: n · (n − 1) : 2; oda-visszavágó: n · (n − 1)',
        '3 fős bizottság 10-ből: 10 · 9 · 8 : (3 · 2 · 1) = 120',
        'k fős bizottság: a sorrendes szám osztva k!-sal.',
        'Független választások (2 lány ÉS 2 fiú): szorzás.',
        'Sokszög átlói: n · (n − 3) : 2',
      ],
    },
    {
      title: 'Ültetések',
      items: [
        'Egymás mellett: összeragasztás → egységek sorrendje · blokkon belüli sorrend.',
        'Két ember egymás mellett n-ből: (n − 1)! · 2',
        'Nem egymás mellett: összes − egymás mellett.',
        'Valaki a szélén: 2 · (n − 1)!',
      ],
    },
  ],
};
