import type { AdmissionFixItItem } from '../types';
import { FractionBars, FractionNumberLine, FractionPies } from '../../topics/02-tortek-es-tizedes-tortek/figures';
import { SquareGrid } from '../../topics/02-tortek-es-tizedes-tortek/01-ertelmezes/figures';
import { BalanceScale, ShapePuzzleCard } from '../../topics/04-algebra/01-hianyzo-szam/figures';

const PURPLE = '#7c3aed';
const SLATE = '#334155';

/** Méretarányos téglalap alakú kert, két oldalfelirattal (a vegyes számok tört alakban). */
function GardenFig() {
  const mixed = (x: number, y: number, whole: string, n: string, d: string) => (
    <g fill={SLATE} fontSize={15} fontWeight={700}>
      <text x={x} y={y + 5} textAnchor="end">{whole}</text>
      <text x={x + 9} y={y - 4} textAnchor="middle" fontSize={13}>{n}</text>
      <line x1={x + 3} x2={x + 15} y1={y} y2={y} stroke={SLATE} strokeWidth={1.4} />
      <text x={x + 9} y={y + 13} textAnchor="middle" fontSize={13}>{d}</text>
      <text x={x + 20} y={y + 5}>m</text>
    </g>
  );
  return (
    <svg viewBox="0 0 300 172" role="img" aria-label="Téglalap alakú kert" style={{ maxWidth: 300 }}>
      <rect x={30} y={10} width={175} height={120} rx={2} fill="#d1fae5" stroke="#059669" strokeWidth={2.2} />
      {mixed(110, 151, '3', '1', '2')}
      {mixed(226, 70, '2', '2', '5')}
    </svg>
  );
}

/** Gondolt szám lánca: ? → : 3 → − 4 → 8. */
function NumberChainFig() {
  const boxes = ['?', '', '8'];
  const ops = [': 3', '− 4'];
  return (
    <svg viewBox="0 0 340 70" role="img" aria-label="A gondolt szám lánca" style={{ maxWidth: 340 }}>
      {boxes.map((b, i) => (
        <g key={i}>
          <rect x={6 + i * 134} y={20} width={60} height={40} rx={8} fill={i === 1 ? '#ffffff' : '#ede9fe'} stroke={PURPLE} strokeWidth={2} />
          <text x={36 + i * 134} y={46} textAnchor="middle" fontSize={18} fontWeight={800} fill="#4c1d95">{b}</text>
        </g>
      ))}
      {ops.map((o, i) => (
        <g key={i}>
          <line x1={72 + i * 134} x2={128 + i * 134} y1={40} y2={40} stroke={SLATE} strokeWidth={2} />
          <path d={`M ${137 + i * 134} 40 l -10 -5 v 10 z`} fill={SLATE} />
          <text x={103 + i * 134} y={29} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>{o}</text>
        </g>
      ))}
    </svg>
  );
}

/** Kerékpártúra idő–út grafikonja: 0–2 óra 48 km, 2–3 óra pihenő, 3–4 óra még 12 km. */
function BikeGraphFig() {
  const X = (t: number) => 50 + t * 72;
  const Y = (s: number) => 206 - s * 2.8;
  return (
    <svg viewBox="0 0 380 252" role="img" aria-label="Idő–út grafikon" style={{ maxWidth: 380 }}>
      {[0, 12, 24, 36, 48, 60].map((s) => (
        <g key={s}>
          <line x1={X(0)} x2={X(4.2)} y1={Y(s)} y2={Y(s)} stroke="#e2e8f0" />
          <text x={X(0) - 8} y={Y(s) + 5} textAnchor="end" fontSize={13} fill={SLATE}>{s}</text>
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={Y(0)} y2={Y(62)} stroke="#e2e8f0" />
          <text x={X(t)} y={Y(0) + 18} textAnchor="middle" fontSize={13} fill={SLATE}>{t}</text>
        </g>
      ))}
      <line x1={X(0)} x2={X(4.35)} y1={Y(0)} y2={Y(0)} stroke={SLATE} strokeWidth={2} />
      <line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(65)} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${X(4.35) + 8} ${Y(0)} l -9 -4.5 v 9 z M ${X(0)} ${Y(65) - 8} l -4.5 9 h 9 z`} fill={SLATE} />
      <text x={X(0) + 10} y={Y(65) + 1} fontSize={13} fontWeight={700} fill={SLATE}>megtett út (km)</text>
      <text x={X(4.35)} y={Y(0) + 38} textAnchor="end" fontSize={13} fontWeight={700} fill={SLATE}>idő (óra)</text>
      <polyline points={[[0, 0], [2, 48], [3, 48], [4, 60]].map(([t, s]) => `${X(t)},${Y(s)}`).join(' ')} fill="none" stroke={PURPLE} strokeWidth={3} strokeLinejoin="round" />
      {[[0, 0], [2, 48], [3, 48], [4, 60]].map(([t, s]) => (
        <circle key={t} cx={X(t)} cy={Y(s)} r={4} fill={PURPLE} />
      ))}
    </svg>
  );
}

export const fixIt0204: AdmissionFixItItem[] = [
  // ───────────── 2.1 A tört értelmezése ─────────────
  {
    id: 'afx-frac-ertelmezes-1',
    subtopic: 'a-frac-ertelmezes',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Színes négyzetek a téglalapban',
    errorType: 'Rész a részhez hasonlítva',
    problem: 'Az ábrán látható téglalap egyforma négyzetekből áll. A téglalap hányad része színes, és mekkora rész hiányzik az egészhez?',
    figure: <SquareGrid rows={2} cols={5} cells={[0, 1, 5]} />,
    steps: [
      'A téglalap 10 egyforma négyzetből áll.',
      'A négyzetek közül 3 színes, a többi 7 fehér.',
      'A téglalap $\\frac{3}{7}$ része színes.',
      'Az egészhez még $\\frac{4}{7}$ rész hiányzik.',
    ],
    wrongStep: 2,
    options: [
      'A téglalap $\\frac{7}{10}$ része színes.',
      'A téglalap $\\frac{3}{10}$ része színes.',
      'A téglalap $\\frac{1}{3}$ része színes.',
    ],
    correctOption: 1,
    explanation: 'A nevező azt mutatja, hány egyenlő részből áll az egész: itt 10, nem pedig a fehér négyzetek száma. A téglalap $\\frac{3}{10}$ része színes, az egészhez $\\frac{7}{10}$ rész hiányzik.',
  },
  {
    id: 'afx-frac-ertelmezes-2',
    subtopic: 'a-frac-ertelmezes',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Melyik számot jelöli a P pont?',
    errorType: 'Vonások száma közök helyett',
    problem: 'Melyik számot jelöli a P pont a számegyenesen? Add meg vegyes számként és áltörtként is!',
    figure: <FractionNumberLine from={0} to={3} ticks={5} width={380} marks={[{ value: 2.6, label: 'P' }]} />,
    steps: [
      'A P pont 2 és 3 között van, tehát az egész rész 2.',
      'A 2 és a 3 között 4 kis vonás van, ezért egy beosztás $\\frac{1}{4}$.',
      'A P pont a 2 után a harmadik vonásnál van, tehát a $2\\frac{3}{4}$-et jelöli.',
      'Áltörtként: $2\\frac{3}{4} = \\frac{11}{4}$.',
    ],
    wrongStep: 1,
    options: [
      'A 2 és a 3 között a két végponttal együtt 6 vonás van, ezért egy beosztás $\\frac{1}{6}$.',
      'A 2 és a 3 között 3 vonás után jön a P pont, ezért egy beosztás $\\frac{1}{3}$.',
      'A 2 és a 3 között 5 egyenlő köz van, ezért egy beosztás $\\frac{1}{5}$.',
    ],
    correctOption: 2,
    explanation: 'Nem a vonásokat, hanem az egyenlő közöket kell számolni: a 4 kis vonás 5 egyenlő részre osztja az egységet. A P pont a $2\\frac{3}{5} = \\frac{13}{5}$ számot jelöli.',
  },

  // ───────────── 2.2 Bővítés, egyszerűsítés ─────────────
  {
    id: 'afx-frac-bovites-1',
    subtopic: 'a-frac-bovites',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hány nyolcad pizza maradt?',
    errorType: 'Bővítés hozzáadással',
    problem: 'Egy pizza $\\frac{3}{4}$ része maradt meg (az ábrán ez a színes rész). Hány nyolcad pizza ez?',
    figure: <FractionPies pies={[{ parts: 4, filled: 3 }]} r={56} />,
    steps: [
      'Negyedek helyett nyolcadokra vágjuk a pizzát, így a nevező 4 helyett 8 lesz.',
      'A nevező 4-gyel lett több, ezért a számlálóhoz is 4-et adunk: $3 + 4 = 7$.',
      'A pizza $\\frac{7}{8}$ része maradt meg.',
      'Az egészhez $\\frac{1}{8}$ rész hiányzik.',
    ],
    wrongStep: 1,
    options: [
      'A nevező a 2-szeresére nőtt, ezért a számlálót is 2-vel szorozzuk: $3 \\cdot 2 = 6$.',
      'A nevező 4-gyel lett több, ezért a számlálót 4-gyel szorozzuk: $3 \\cdot 4 = 12$.',
      'A megmaradt pizza nem változott, ezért a számláló marad 3.',
    ],
    correctOption: 0,
    explanation: 'Bővítéskor a számlálót és a nevezőt ugyanazzal a számmal szorozzuk, nem pedig ugyanannyit adunk hozzájuk. Ha minden negyedet kettévágunk, $\\frac{3}{4} = \\frac{6}{8}$, vagyis 6 nyolcad pizza maradt.',
  },
  {
    id: 'afx-frac-bovites-2',
    subtopic: 'a-frac-bovites',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Egyszerűsítsünk számolás közben!',
    errorType: 'Összeg tagjának egyszerűsítése',
    problem: 'Számítsd ki legegyszerűbb alakban: $\\frac{18 + 12}{24} + \\frac{14}{35}$',
    steps: [
      'Az első törtet 12-vel egyszerűsítjük: $\\frac{18 + 12}{24} = \\frac{18 + 1}{2} = \\frac{19}{2}$.',
      'A második törtet 7-tel egyszerűsítjük: $\\frac{14}{35} = \\frac{2}{5}$.',
      'A közös nevező 10: $\\frac{19}{2} + \\frac{2}{5} = \\frac{95}{10} + \\frac{4}{10}$.',
      'Az összeg: $\\frac{95}{10} + \\frac{4}{10} = \\frac{99}{10}$.',
    ],
    wrongStep: 0,
    options: [
      'Az első tört: $\\frac{18 + 12}{24} = \\frac{3 + 12}{4} = \\frac{15}{4}$.',
      'Az első tört: $\\frac{18 + 12}{24} = \\frac{30}{24} = \\frac{10}{6} = \\frac{5}{3}$.',
      'Az első tört: $\\frac{18 + 12}{24} = \\frac{30}{24} = \\frac{5}{4}$.',
    ],
    correctOption: 2,
    explanation: 'Összegnek nem lehet csak az egyik tagját egyszerűsíteni; előbb el kell végezni az összeadást. $\\frac{30}{24} = \\frac{5}{4}$, így az eredmény $\\frac{5}{4} + \\frac{2}{5} = \\frac{25}{20} + \\frac{8}{20} = \\frac{33}{20}$.',
  },

  // ───────────── 2.3 Összehasonlítás ─────────────
  {
    id: 'afx-frac-osszehasonlitas-1',
    subtopic: 'a-frac-osszehasonlitas',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Ki festett be többet?',
    errorType: 'Nagyobb nevező, nagyobb rész',
    problem: 'Zitának és Verának egyforma hosszú szalagja van. Zita a szalagja $\\frac{3}{5}$ részét, Vera a szalagja $\\frac{3}{8}$ részét festette be. Ki festett be többet?',
    steps: [
      'Zita szalagja 5, Vera szalagja 8 egyenlő részből áll.',
      'Mindketten 3 részt festettek be.',
      'Vera szalagján nagyobb egy rész, mert a 8 nagyobb, mint az 5.',
      'Három nagyobb rész több, mint három kisebb, ezért Vera festett be többet.',
    ],
    wrongStep: 2,
    options: [
      'A két szalagon egyforma nagy egy rész, mert a szalagok egyforma hosszúak.',
      'Zita szalagján nagyobb egy rész, mert ott kevesebb részre osztották a szalagot.',
      'Zita szalagján kisebb egy rész, mert az 5 kisebb, mint a 8.',
    ],
    correctOption: 1,
    explanation: 'Minél több egyenlő részre osztunk valamit, annál kisebb lesz egy rész. Az ötöd nagyobb a nyolcadnál, ezért $\\frac{3}{5} > \\frac{3}{8}$: Zita festett be többet.',
  },
  {
    id: 'afx-frac-osszehasonlitas-2',
    subtopic: 'a-frac-osszehasonlitas',
    levels: ['9-osztaly'],
    title: 'Négy szám növekvő sorrendben',
    errorType: 'Negatív számok sorrendje',
    problem: 'Rendezd növekvő sorrendbe: $-\\frac{5}{8}$; $\\frac{1}{2}$; $-0{,}6$; $-\\frac{2}{3}$',
    steps: [
      'Tizedes tört alakban: $-\\frac{5}{8} = -0{,}625$ és $-\\frac{2}{3} \\approx -0{,}667$.',
      'Az egyetlen pozitív szám az $\\frac{1}{2}$, ezért ez a legnagyobb.',
      'A negatív számok távolsága a nullától: $0{,}6 < \\frac{5}{8} < \\frac{2}{3}$.',
      'A negatív számok sorrendje: $-0{,}6 < -\\frac{5}{8} < -\\frac{2}{3}$.',
      'A teljes sorrend: $-0{,}6 < -\\frac{5}{8} < -\\frac{2}{3} < \\frac{1}{2}$.',
    ],
    wrongStep: 3,
    options: [
      'A negatív számok sorrendje: $-\\frac{2}{3} < -\\frac{5}{8} < -0{,}6$.',
      'A negatív számok sorrendje: $-\\frac{5}{8} < -\\frac{2}{3} < -0{,}6$.',
      'A negatív számok sorrendje: $-\\frac{2}{3} < -0{,}6 < -\\frac{5}{8}$.',
    ],
    correctOption: 0,
    explanation: 'Két negatív szám közül az a kisebb, amelyik távolabb van a nullától, tehát a távolságok sorrendje megfordul. A helyes sorrend: $-\\frac{2}{3} < -\\frac{5}{8} < -0{,}6 < \\frac{1}{2}$.',
  },

  // ───────────── 2.4 Összeadás, kivonás ─────────────
  {
    id: 'afx-num-tortek-1',
    subtopic: 'a-num-tortek',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Mennyi pite maradt?',
    errorType: 'Nevezők összeadása',
    problem: 'Egy tepsi pitét 9 egyforma szeletre vágtak. Délelőtt a pite $\\frac{2}{9}$ része, délután a $\\frac{4}{9}$ része fogyott el. A pite hányad része maradt meg?',
    figure: <SquareGrid rows={3} cols={3} />,
    steps: [
      'Először kiszámoljuk, mennyi fogyott el összesen, ehhez összeadjuk a két részt.',
      'Elfogyott: $\\frac{2}{9} + \\frac{4}{9} = \\frac{6}{18}$ rész.',
      'Az egész pite $\\frac{18}{18}$, tehát megmaradt: $\\frac{18}{18} - \\frac{6}{18} = \\frac{12}{18}$ rész.',
    ],
    wrongStep: 1,
    options: [
      'Elfogyott: $\\frac{2}{9} + \\frac{4}{9} = \\frac{8}{9}$ rész.',
      'Elfogyott: $\\frac{4}{9} - \\frac{2}{9} = \\frac{2}{9}$ rész.',
      'Elfogyott: $\\frac{2}{9} + \\frac{4}{9} = \\frac{6}{9}$ rész.',
    ],
    correctOption: 2,
    explanation: 'Egyenlő nevezőjű törteknél csak a számlálókat adjuk össze, a nevező nem változik: 2 kilenced meg 4 kilenced az 6 kilenced. Megmaradt $\\frac{9}{9} - \\frac{6}{9} = \\frac{3}{9}$ rész, vagyis a pite harmada.',
  },
  {
    id: 'afx-num-tortek-2',
    subtopic: 'a-num-tortek',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Mennyi kötél maradt?',
    errorType: 'Hibás egészfelváltás',
    problem: 'Egy $4\\frac{1}{6}$ méteres kötélből levágtak $1\\frac{3}{4}$ métert. Hány méter kötél maradt?',
    steps: [
      'A közös nevező 12: $4\\frac{1}{6} - 1\\frac{3}{4} = 4\\frac{2}{12} - 1\\frac{9}{12}$.',
      'A $\\frac{2}{12}$ kisebb, mint a $\\frac{9}{12}$, ezért a 4 egészből egyet tizenketted részekre váltunk.',
      'A felváltás után $4\\frac{2}{12} = 3\\frac{12}{12}$.',
      'A kivonás: $3\\frac{12}{12} - 1\\frac{9}{12} = 2\\frac{3}{12}$.',
      'Egyszerűsítve $2\\frac{1}{4}$ méter kötél maradt.',
    ],
    wrongStep: 2,
    options: [
      'A felváltás után $4\\frac{2}{12} = 4\\frac{14}{12}$.',
      'A felváltás után $4\\frac{2}{12} = 3\\frac{14}{12}$.',
      'A felváltás után $4\\frac{2}{12} = 3\\frac{10}{12}$.',
    ],
    correctOption: 1,
    explanation: 'Az 1 egész $\\frac{12}{12}$, és ehhez hozzá kell adni a már meglévő $\\frac{2}{12}$-et is: $\\frac{14}{12}$. Így $3\\frac{14}{12} - 1\\frac{9}{12} = 2\\frac{5}{12}$ méter kötél maradt.',
  },

  // ───────────── 2.5 Szorzás, osztás ─────────────
  {
    id: 'afx-frac-szorzas-1',
    subtopic: 'a-frac-szorzas',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Fűmag a kertbe',
    errorType: 'Vegyes számok részenként szorozva',
    problem: 'Egy téglalap alakú kis kert oldalai $3\\frac{1}{2}$ m és $2\\frac{2}{5}$ m hosszúak. Egy négyzetméterre 10 dkg fűmag kell. Hány dkg fűmag kell a kertbe?',
    figure: <GardenFig />,
    steps: [
      'A kert területe a két oldal szorzata: $3\\frac{1}{2} \\cdot 2\\frac{2}{5}$.',
      'Az egészeket és a törtrészeket szorozzuk össze: $3 \\cdot 2 = 6$ és $\\frac{1}{2} \\cdot \\frac{2}{5} = \\frac{1}{5}$, tehát a terület $6\\frac{1}{5}\\text{ m}^2$.',
      'A szükséges fűmag: $6\\frac{1}{5} \\cdot 10 = 62$ dkg.',
    ],
    wrongStep: 1,
    options: [
      'Áltörtekkel: $\\frac{7}{2} \\cdot \\frac{12}{5} = \\frac{42}{5}$, tehát a terület $8\\frac{2}{5}\\text{ m}^2$.',
      'Áltörtekkel: $\\frac{7}{2} \\cdot \\frac{12}{5} = \\frac{42}{10}$, tehát a terület $4\\frac{1}{5}\\text{ m}^2$.',
      'Áltörtekkel: $\\frac{7}{2} \\cdot \\frac{5}{12} = \\frac{35}{24}$, tehát a terület $1\\frac{11}{24}\\text{ m}^2$.',
    ],
    correctOption: 0,
    explanation: 'Vegyes számokat szorzás előtt áltörtté alakítunk, mert a részenkénti szorzásból kimarad az egész és a törtrész szorzata. A terület $\\frac{42}{5} = 8\\frac{2}{5}\\text{ m}^2$, ezért 84 dkg fűmag kell.',
  },
  {
    id: 'afx-frac-szorzas-2',
    subtopic: 'a-frac-szorzas',
    levels: ['9-osztaly'],
    title: 'Három tört egymás után',
    errorType: 'Szorzás az osztás előtt',
    problem: 'Számítsd ki: $\\frac{9}{10} : \\frac{3}{5} \\cdot \\left(-\\frac{4}{9}\\right)$',
    steps: [
      'Először a szorzást végezzük el: $\\frac{3}{5} \\cdot \\left(-\\frac{4}{9}\\right) = -\\frac{4}{15}$.',
      'A $-\\frac{4}{15}$-del osztunk, vagyis a reciprokával szorzunk: $\\frac{9}{10} \\cdot \\left(-\\frac{15}{4}\\right)$.',
      'Egyszerűsítés 5-tel, majd szorzás: $\\frac{9}{2} \\cdot \\left(-\\frac{3}{4}\\right) = -\\frac{27}{8}$.',
      'Vegyes számként: $-3\\frac{3}{8}$.',
    ],
    wrongStep: 0,
    options: [
      'Balról jobbra haladunk, először osztunk: $\\frac{10}{9} \\cdot \\frac{3}{5} = \\frac{2}{3}$.',
      'Balról jobbra haladunk, először osztunk: $\\frac{9}{10} \\cdot \\frac{5}{3} = \\frac{3}{2}$.',
      'Balról jobbra haladunk, először osztunk: $\\frac{9}{10} \\cdot \\frac{3}{5} = \\frac{27}{50}$.',
    ],
    correctOption: 1,
    explanation: 'A szorzás és az osztás egyenrangú művelet, zárójel nélkül balról jobbra haladva végezzük el őket. $\\frac{9}{10} : \\frac{3}{5} = \\frac{3}{2}$, majd $\\frac{3}{2} \\cdot \\left(-\\frac{4}{9}\\right) = -\\frac{2}{3}$.',
  },

  // ───────────── 2.6 Törtrész ─────────────
  {
    id: 'afx-frac-tortresz-1',
    subtopic: 'a-frac-tortresz',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Piros és sárga gyöngyök',
    errorType: 'Kimaradt számláló',
    problem: 'Egy nyaklánc 35 gyöngyből áll. A gyöngyök $\\frac{3}{5}$ része piros, a többi sárga. Hány sárga gyöngy van a nyakláncon?',
    figure: (
      <FractionBars
        rows={[{ parts: 5, tones: ['rest', 'rest', 'rest', 'off', 'off'] }]}
        braces={[{ row: 0, from: 0, to: 5, text: '35 gyöngy', side: 'top' }]}
        width={340}
      />
    ),
    steps: [
      'A gyöngyök egyötöde: $35 : 5 = 7$ gyöngy.',
      'A gyöngyök $\\frac{3}{5}$ része piros, ez 7 gyöngy.',
      'A többi gyöngy sárga: $35 - 7 = 28$.',
    ],
    wrongStep: 1,
    options: [
      'A gyöngyök $\\frac{3}{5}$ része piros, ez $7 + 3 = 10$ gyöngy.',
      'A gyöngyök $\\frac{3}{5}$ része piros, ez $35 - 3 = 32$ gyöngy.',
      'A gyöngyök $\\frac{3}{5}$ része piros, ez $3 \\cdot 7 = 21$ gyöngy.',
    ],
    correctOption: 2,
    explanation: 'A 7 gyöngy még csak egy ötöd rész. Három ötöd ennek a háromszorosa: $3 \\cdot 7 = 21$ piros gyöngy, ezért $35 - 21 = 14$ sárga gyöngy van a nyakláncon.',
  },
  {
    id: 'afx-frac-tortresz-2',
    subtopic: 'a-frac-tortresz',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Mennyi pénze volt Virágnak?',
    errorType: 'Maradék helyett egész része',
    problem: 'Virág a pénze $\\frac{1}{3}$ részéért könyvet vett, majd a maradék pénze $\\frac{1}{4}$ részéért mozijegyet. Ezután 3000 Ft-ja maradt. Mennyi pénze volt eredetileg?',
    figure: (
      <FractionBars
        rows={[{ parts: 3, tones: ['used', 'off', 'off'], texts: ['könyv', '', ''] }]}
        braces={[
          { row: 0, from: 0, to: 3, text: 'Virág pénze', side: 'top' },
          { row: 0, from: 1, to: 3, text: 'maradék', side: 'bottom' },
        ]}
        width={340}
      />
    ),
    steps: [
      'A könyv után az eredeti pénz $\\frac{2}{3}$ része maradt meg.',
      'A mozijegy az eredeti pénz $\\frac{1}{4}$ része, így utána $\\frac{2}{3} - \\frac{1}{4} = \\frac{5}{12}$ rész maradt.',
      'Az eredeti pénz $\\frac{5}{12}$ része 3000 Ft, ezért az $\\frac{1}{12}$ része $3000 : 5 = 600$ Ft.',
      'Virágnak eredetileg $12 \\cdot 600 = 7200$ Ft-ja volt.',
    ],
    wrongStep: 1,
    options: [
      'A mozijegy az eredeti pénz $\\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{6}$ része, így utána $\\frac{2}{3} - \\frac{1}{6} = \\frac{1}{2}$ rész maradt.',
      'A mozijegy az eredeti pénz $\\frac{1}{3} \\cdot \\frac{1}{4} = \\frac{1}{12}$ része, így utána $\\frac{2}{3} - \\frac{1}{12} = \\frac{7}{12}$ rész maradt.',
      'A mozijegy az eredeti pénz $\\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{6}$ része, így utána $1 - \\frac{1}{6} = \\frac{5}{6}$ rész maradt.',
    ],
    correctOption: 0,
    explanation: 'Az $\\frac{1}{4}$ részt a maradékból kell venni, nem az egészből: $\\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{6}$. A 3000 Ft így az eredeti pénz fele, Virágnak 6000 Ft-ja volt.',
  },

  // ───────────── 2.7 Tizedes törtek ─────────────
  {
    id: 'afx-frac-tizedes-1',
    subtopic: 'a-frac-tizedes',
    levels: ['6-osztaly'],
    title: 'Távolugróverseny',
    errorType: 'Tizedes rész egészként hasonlítva',
    problem: 'Egy távolugróversenyen Bence 4,35 métert, Marci 4,5 métert, Olivér 4,08 métert ugrott. Hány méterrel ugrott messzebbre az első helyezett, mint a harmadik?',
    steps: [
      'Mindhárom szám egész része 4, ezért a tizedes részek döntenek.',
      'A legkisebb a 4,08, mert ebben a tizedek helyén 0 áll, tehát Olivér lett a harmadik.',
      'A másik kettő közül $4{,}35 > 4{,}5$, mert $35 > 5$, tehát Bence lett az első.',
      'A különbség: $4{,}35 - 4{,}08 = 0{,}27$ méter.',
    ],
    wrongStep: 2,
    options: [
      'A másik kettő közül $4{,}35 = 4{,}5$, mert mindkettőnek 4 az egész része, tehát ketten lettek elsők.',
      'A másik kettő közül $4{,}35 > 4{,}5$, mert a 4,35 több számjegyből áll, tehát Bence lett az első.',
      'A másik kettő közül $4{,}5 > 4{,}35$, mert a tizedek helyén $5 > 3$, tehát Marci lett az első.',
    ],
    correctOption: 2,
    explanation: 'A tizedes törteket helyi értékenként hasonlítjuk össze, a tizedekkel kezdve: $4{,}5 = 4{,}50$, és ez több, mint 4,35. Marci nyert, és $4{,}5 - 4{,}08 = 0{,}42$ méterrel ugrott messzebbre Olivérnél.',
  },
  {
    id: 'afx-frac-tizedes-2',
    subtopic: 'a-frac-tizedes',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Szalagdarabok a gépből',
    errorType: 'Vessző eltérő eltolása',
    problem: 'Egy gép 7,2 m szalagot 0,08 m hosszú darabokra vág fel. Egy darabot 15 Ft-ért adnak el. Mennyi a bevétel, ha minden darab elkel?',
    steps: [
      'A darabok száma: $7{,}2 : 0{,}08$.',
      'A tizedesvesszőket elhagyjuk, hogy egész számokkal oszthassunk: $7{,}2 : 0{,}08 = 72 : 8$.',
      'A hányados $72 : 8 = 9$, tehát 9 darab lesz.',
      'A bevétel: $9 \\cdot 15 = 135$ Ft.',
    ],
    wrongStep: 1,
    options: [
      'Az osztandót és az osztót is 100-zal szorozzuk: $7{,}2 : 0{,}08 = 720 : 80$.',
      'Az osztandót és az osztót is 100-zal szorozzuk: $7{,}2 : 0{,}08 = 720 : 8$.',
      'Csak az osztót szorozzuk 100-zal: $7{,}2 : 0{,}08 = 7{,}2 : 8$.',
    ],
    correctOption: 1,
    explanation: 'A hányados csak akkor nem változik, ha az osztandót és az osztót ugyanazzal a számmal szorozzuk. A 72 a 7,2 tízszerese, a 8 viszont a 0,08 százszorosa. Helyesen $720 : 8 = 90$ darab lesz, a bevétel $90 \\cdot 15 = 1350$ Ft.',
  },

  // ───────────── 2.8 Átváltás ─────────────
  {
    id: 'afx-frac-atvaltas-1',
    subtopic: 'a-frac-atvaltas',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Két csomag együtt',
    errorType: 'Nevezőből tizedesjegy',
    problem: 'Az egyik csomag tömege $2\\frac{1}{8}$ kg, a másiké 0,375 kg. Hány kilogramm a két csomag együtt? Add meg közönséges törttel felírt vegyes számként is!',
    steps: [
      'A 0,375 már tizedes tört, ezért a másik tömeget is tizedes törtté írjuk át.',
      'Mivel $\\frac{1}{8} = 0{,}8$, az első csomag tömege 2,8 kg.',
      'A két csomag együtt: $2{,}8 + 0{,}375 = 3{,}175$ kg.',
      'Vegyes számként: $3\\frac{175}{1000} = 3\\frac{7}{40}$ kg.',
    ],
    wrongStep: 1,
    options: [
      'Mivel $\\frac{1}{8} = 0{,}125$, az első csomag tömege 2,125 kg.',
      'Mivel $\\frac{1}{8} = 0{,}18$, az első csomag tömege 2,18 kg.',
      'Mivel $\\frac{1}{8} = 0{,}0125$, az első csomag tömege 2,0125 kg.',
    ],
    correctOption: 0,
    explanation: 'A nevező nem írható egyszerűen a tizedesvessző után: az $\\frac{1}{8}$ egy osztás, $1 : 8 = 0{,}125$. A két csomag együtt $2{,}125 + 0{,}375 = 2{,}5$ kg, azaz $2\\frac{1}{2}$ kg.',
  },
  {
    id: 'afx-frac-atvaltas-2',
    subtopic: 'a-frac-atvaltas',
    levels: ['9-osztaly'],
    title: 'Összeadás szakaszos tizedes törttel',
    errorType: 'Vegyes szakaszos tört átírása',
    problem: 'Számítsd ki pontosan, közönséges törtekkel: $0{,}2\\dot{7} + \\frac{2}{9}$',
    steps: [
      'A $0{,}2\\dot{7}$ számban csak a 7-es ismétlődik: $0{,}2777\\ldots$',
      'Közönséges törtként $0{,}2\\dot{7} = \\frac{27}{99} = \\frac{3}{11}$.',
      'A közös nevező 99: $\\frac{3}{11} + \\frac{2}{9} = \\frac{27}{99} + \\frac{22}{99}$.',
      'Az összeg: $\\frac{49}{99}$.',
    ],
    wrongStep: 1,
    options: [
      'Ha $x = 0{,}2\\dot{7}$, akkor $100x - 10x = 27$, tehát $x = \\frac{27}{90} = \\frac{3}{10}$.',
      'Ha $x = 0{,}2\\dot{7}$, akkor $100x - x = 25$, tehát $x = \\frac{25}{99}$.',
      'Ha $x = 0{,}2\\dot{7}$, akkor $100x - 10x = 27 - 2 = 25$, tehát $x = \\frac{25}{90} = \\frac{5}{18}$.',
    ],
    correctOption: 2,
    explanation: 'A $\\frac{27}{99}$ a $0{,}272727\\ldots$ szám, ahol a 27 ismétlődik; itt viszont csak a 7-es. Ezért $100x$ és $10x$ különbségét vesszük: $x = \\frac{5}{18}$. Az összeg $\\frac{5}{18} + \\frac{4}{18} = \\frac{9}{18} = \\frac{1}{2}$.',
  },

  // ───────────── 2.9 Negatív törtek, összetett kifejezések ─────────────
  {
    id: 'afx-frac-osszetett-1',
    subtopic: 'a-frac-osszetett',
    levels: ['9-osztaly'],
    title: 'Zárójel, hatvány, szorzás',
    errorType: 'Páratlan kitevő előjele',
    problem: 'Számítsd ki: $\\left(\\frac{1}{4} - \\frac{3}{4}\\right)^3 \\cdot 6 + \\frac{1}{4}$',
    steps: [
      'A zárójelben: $\\frac{1}{4} - \\frac{3}{4} = -\\frac{2}{4} = -\\frac{1}{2}$.',
      'A hatvány: $\\left(-\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.',
      'A szorzás: $\\frac{1}{8} \\cdot 6 = \\frac{6}{8} = \\frac{3}{4}$.',
      'Az összeadás: $\\frac{3}{4} + \\frac{1}{4} = 1$.',
    ],
    wrongStep: 1,
    options: [
      'A hatvány: $\\left(-\\frac{1}{2}\\right)^3 = -\\frac{3}{2}$.',
      'A hatvány: $\\left(-\\frac{1}{2}\\right)^3 = -\\frac{1}{8}$.',
      'A hatvány: $\\left(-\\frac{1}{2}\\right)^3 = -\\frac{1}{6}$.',
    ],
    correctOption: 1,
    explanation: 'Három negatív tényező szorzata negatív, ezért negatív szám köbe is negatív: $-\\frac{1}{8}$. Így a végeredmény $-\\frac{3}{4} + \\frac{1}{4} = -\\frac{1}{2}$.',
  },
  {
    id: 'afx-frac-osszetett-2',
    subtopic: 'a-frac-osszetett',
    levels: ['9-osztaly'],
    title: 'Tizedes és közönséges törtek együtt',
    errorType: 'Kivonás az osztás előtt',
    problem: 'Számítsd ki: $2 - 0{,}8 : \\left(\\frac{1}{2} - \\frac{7}{10}\\right)$',
    steps: [
      'Tizedes törtekkel számolunk: $\\frac{1}{2} = 0{,}5$ és $\\frac{7}{10} = 0{,}7$.',
      'A zárójelben: $0{,}5 - 0{,}7 = -0{,}2$.',
      'Balról jobbra haladva a kivonás következik: $2 - 0{,}8 = 1{,}2$.',
      'Végül az osztás: $1{,}2 : (-0{,}2) = -6$.',
    ],
    wrongStep: 2,
    options: [
      'Az osztás következik: $0{,}8 : (-0{,}2) = -4$.',
      'Az osztás következik: $0{,}8 : (-0{,}2) = 4$.',
      'Az osztás következik: $0{,}8 : (-0{,}2) = -0{,}4$.',
    ],
    correctOption: 0,
    explanation: 'A zárójel után az osztás megelőzi a kivonást, akkor is, ha a kivonás áll előbb. $0{,}8 : (-0{,}2) = -4$, ezért az eredmény $2 - (-4) = 6$.',
  },

  // ───────────── 4.1 Hiányzó szám ─────────────
  {
    id: 'afx-alg-hianyzo-szam-1',
    subtopic: 'a-alg-hianyzo-szam',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Melyik számra gondolt Lotti?',
    errorType: 'Elmaradt ellentétes művelet',
    problem: 'Lotti gondolt egy számra. Elosztotta 3-mal, aztán az eredményből elvett 4-et. Így 8-at kapott. Melyik számra gondolt?',
    figure: <NumberChainFig />,
    steps: [
      'Visszafelé gondolkodunk, a 8-tól indulunk.',
      'Lotti utoljára elvett 4-et, ezért most hozzáadunk 4-et: $8 + 4 = 12$.',
      'Lotti előtte 3-mal osztott, ezért a 12-t is elosztjuk 3-mal: $12 : 3 = 4$.',
      'Lotti a 4-re gondolt.',
    ],
    wrongStep: 2,
    options: [
      'Lotti előtte 3-mal osztott, ezért most elveszünk 3-at: $12 - 3 = 9$.',
      'Lotti előtte 3-mal osztott, ezért most hozzáadunk 3-at: $12 + 3 = 15$.',
      'Lotti előtte 3-mal osztott, ezért most 3-mal szorzunk: $12 \\cdot 3 = 36$.',
    ],
    correctOption: 2,
    explanation: 'Visszafelé minden műveletnek az ellentétét végezzük el, az osztásé a szorzás. Lotti a 36-ra gondolt. Próba: $36 : 3 = 12$ és $12 - 4 = 8$.',
  },
  {
    id: 'afx-alg-hianyzo-szam-2',
    subtopic: 'a-alg-hianyzo-szam',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Háromszögek és körök értéke',
    errorType: 'Különbség több alakzatra',
    problem: 'Az azonos alakzatok azonos számot jelentenek. Mennyi egy háromszög és egy kör összege?',
    figure: (
      <ShapePuzzleCard
        title=""
        rows={[
          { left: [{ kind: 'triangle', coeff: 3, opAfter: '+' }, { kind: 'circle', coeff: 2 }], right: '33' },
          { left: [{ kind: 'triangle', coeff: 3, opAfter: '+' }, { kind: 'circle', coeff: 5 }], right: '42' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'circle' }], right: '?' },
        ]}
      />
    ),
    steps: [
      'Az első két sorban ugyanannyi háromszög van, csak a körök száma különbözik.',
      'A második sorban 3 körrel több van, és az összeg $42 - 33 = 9$-cel nagyobb.',
      'Egy kör értéke tehát 9.',
      'Az első sorból: $3 \\cdot \\triangle = 33 - 2 \\cdot 9 = 15$, ezért $\\triangle = 5$.',
      'A keresett összeg: $5 + 9 = 14$.',
    ],
    wrongStep: 2,
    options: [
      'Egy kör értéke tehát $9 : 3 = 3$.',
      'Egy kör értéke tehát $9 - 3 = 6$.',
      'Egy kör értéke tehát $9 \\cdot 3 = 27$.',
    ],
    correctOption: 0,
    explanation: 'A 9 a különbséget adó három kör együttes értéke, nem egyetlen köré. Egy kör 3, így $3 \\cdot \\triangle = 33 - 6 = 27$, vagyis egy háromszög 9. Az összeg $9 + 3 = 12$.',
  },

  // ───────────── 4.2 Betűs kifejezések ─────────────
  {
    id: 'afx-alg-kifejezesek-1',
    subtopic: 'a-alg-kifejezesek',
    levels: ['6-osztaly'],
    title: 'Üveggolyók dobozokban',
    errorType: 'Különnemű tagok összevonása',
    problem: 'Minden dobozban $b$ darab üveggolyó van. Petinek 3 doboza és még 5 golyója, Rékának 2 doboza és még 1 golyója van. Hány golyójuk van együtt? Számítsd ki akkor is, ha $b = 8$!',
    steps: [
      'Petinek $3b + 5$, Rékának $2b + 1$ golyója van.',
      'Együtt: $3b + 5 + 2b + 1 = 5b + 6$ golyójuk van.',
      'Ez tovább összevonható: $5b + 6 = 11b$.',
      'Ha $b = 8$, akkor $11 \\cdot 8 = 88$ golyójuk van.',
    ],
    wrongStep: 2,
    options: [
      'Ez tovább összevonható: $5b + 6 = 30b$.',
      'Ez nem vonható tovább össze, marad $5b + 6$.',
      'Ez tovább összevonható: $5b + 6 = 11 + b$.',
    ],
    correctOption: 1,
    explanation: 'Csak egynemű tagokat lehet összevonni: az $5b$ dobozokban lévő golyókat jelent, a 6 pedig különálló golyókat. Ha $b = 8$, akkor $5 \\cdot 8 + 6 = 46$ golyójuk van.',
  },
  {
    id: 'afx-alg-kifejezesek-2',
    subtopic: 'a-alg-kifejezesek',
    levels: ['9-osztaly'],
    title: 'Helyettesítési érték',
    errorType: 'Szorzás a hatványozás előtt',
    problem: 'Mennyi a $2x^2 - 5x + 1$ kifejezés értéke, ha $x = -3$?',
    steps: [
      'Behelyettesítünk: $2 \\cdot (-3)^2 - 5 \\cdot (-3) + 1$.',
      'A második tag: $-5 \\cdot (-3) = 15$.',
      'Az első tag: $2 \\cdot (-3)^2 = (-6)^2 = 36$.',
      'Az összeg: $36 + 15 + 1 = 52$.',
    ],
    wrongStep: 2,
    options: [
      'Az első tag: $2 \\cdot (-3)^2 = 2 \\cdot (-9) = -18$.',
      'Az első tag: $2 \\cdot (-3)^2 = 2 \\cdot (-6) = -12$.',
      'Az első tag: $2 \\cdot (-3)^2 = 2 \\cdot 9 = 18$.',
    ],
    correctOption: 2,
    explanation: 'A hatványozás megelőzi a szorzást, a négyzet csak a $-3$-ra vonatkozik, a 2-es szorzóra nem. $2 \\cdot 9 = 18$, ezért a kifejezés értéke $18 + 15 + 1 = 34$.',
  },

  // ───────────── 4.3 Zárójelfelbontás, kiemelés ─────────────
  {
    id: 'afx-alg-zarojel-1',
    subtopic: 'a-alg-zarojel',
    levels: ['9-osztaly'],
    title: 'Két zárójel egy kifejezésben',
    errorType: 'Csak első tag szorozva',
    problem: 'Hozd egyszerűbb alakra az $5(2x - 3) - 2(x - 4)$ kifejezést, majd számítsd ki az értékét, ha $x = 2$!',
    steps: [
      'Az első zárójel felbontása: $5(2x - 3) = 10x - 3$.',
      'A második zárójel felbontása: $-2(x - 4) = -2x + 8$.',
      'Összevonás: $10x - 3 - 2x + 8 = 8x + 5$.',
      'Ha $x = 2$, akkor az érték $8 \\cdot 2 + 5 = 21$.',
    ],
    wrongStep: 0,
    options: [
      'Az első zárójel felbontása: $5(2x - 3) = 10x - 15$.',
      'Az első zárójel felbontása: $5(2x - 3) = 7x - 8$.',
      'Az első zárójel felbontása: $5(2x - 3) = 10x + 15$.',
    ],
    correctOption: 0,
    explanation: 'A zárójel előtti számmal a zárójel minden tagját meg kell szorozni, tehát a $-3$-at is. A kifejezés $10x - 15 - 2x + 8 = 8x - 7$, az értéke $x = 2$ esetén 9.',
  },
  {
    id: 'afx-alg-zarojel-2',
    subtopic: 'a-alg-zarojel',
    levels: ['9-osztaly'],
    title: 'Ügyes számolás kiemeléssel',
    errorType: 'Negatív szám kiemelése',
    problem: 'Vond össze a $4(x + 3) - 10x + 6$ kifejezést, emelj ki belőle $-6$-ot, majd számítsd ki ügyesen az értékét, ha $x = 103$!',
    steps: [
      'A zárójel felbontása: $4(x + 3) = 4x + 12$.',
      'Összevonás: $4x + 12 - 10x + 6 = -6x + 18$.',
      'Kiemelés: $-6x + 18 = -6(x + 3)$.',
      'Ha $x = 103$, akkor az érték $-6 \\cdot 106 = -636$.',
    ],
    wrongStep: 2,
    options: [
      'Kiemelés: $-6x + 18 = -6(x + 18)$.',
      'Kiemelés: $-6x + 18 = -6(x - 3)$.',
      'Kiemelés: $-6x + 18 = -6(x - 12)$.',
    ],
    correctOption: 1,
    explanation: 'Negatív szám kiemelésekor minden tag előjele megváltozik: $18 : (-6) = -3$. Visszaszorzással ellenőrizhető: $-6(x - 3) = -6x + 18$. Az érték $-6 \\cdot 100 = -600$.',
  },

  // ───────────── 4.4 Egyenletek ─────────────
  {
    id: 'afx-alg-egyenletek-1',
    subtopic: 'a-alg-egyenletek',
    levels: ['6-osztaly'],
    title: 'Egyforma dobozok a mérlegen',
    errorType: 'Osztás helyett kivonás',
    problem: 'A mérleg egyensúlyban van. A négyzetek egyforma dobozokat, a számok dekagrammot jelentenek. Hány dekagramm egy doboz?',
    figure: (
      <BalanceScale
        left={[...Array.from({ length: 6 }, () => ({ kind: 'square' as const })), { weight: '5' }]}
        right={[{ kind: 'square' }, { kind: 'square' }, { weight: '33' }]}
      />
    ),
    steps: [
      'Ha egy doboz tömege $x$ dkg, akkor $6x + 5 = 2x + 33$.',
      'Mindkét oldalból elveszünk $2x$-et: $4x + 5 = 33$.',
      'Mindkét oldalból elveszünk 5-öt: $4x = 28$.',
      'Mindkét oldalból elveszünk 4-et: $x = 24$.',
      'Egy doboz tehát 24 dkg.',
    ],
    wrongStep: 3,
    options: [
      'Mindkét oldalt megszorozzuk 4-gyel: $x = 112$.',
      'Mindkét oldalból elveszünk $4x$-et: $x = 28$.',
      'Mindkét oldalt elosztjuk 4-gyel: $x = 7$.',
    ],
    correctOption: 2,
    explanation: 'A $4x$ azt jelenti, hogy 4-szer $x$. A szorzás ellentéte az osztás, ezért $x = 28 : 4 = 7$. Egy doboz 7 dkg. Próba: $6 \\cdot 7 + 5 = 47$ és $2 \\cdot 7 + 33 = 47$.',
  },
  {
    id: 'afx-alg-egyenletek-2',
    subtopic: 'a-alg-egyenletek',
    levels: ['9-osztaly'],
    title: 'Törtes egyenlet',
    errorType: 'Mínuszjel a törtvonal előtt',
    problem: 'Oldd meg az egyenletet: $\\frac{x}{2} - \\frac{x - 3}{4} = 3$',
    steps: [
      'Mindkét oldalt 4-gyel szorozzuk: $4 \\cdot \\frac{x}{2} - 4 \\cdot \\frac{x - 3}{4} = 12$.',
      'Egyszerűsítés után: $2x - x - 3 = 12$.',
      'Összevonás: $x - 3 = 12$.',
      'Mindkét oldalhoz hozzáadunk 3-at: $x = 15$.',
    ],
    wrongStep: 1,
    options: [
      'Egyszerűsítés után: $2x - x + 3 = 12$.',
      'Egyszerűsítés után: $2x - x - 12 = 12$.',
      'Egyszerűsítés után: $2x - 4x + 3 = 12$.',
    ],
    correctOption: 0,
    explanation: 'A törtvonal zárójelet helyettesít: $2x - (x - 3) = 2x - x + 3$. Így $x + 3 = 12$, tehát $x = 9$. Próba: $\\frac{9}{2} - \\frac{6}{4} = 4{,}5 - 1{,}5 = 3$.',
  },

  // ───────────── 4.5 Egyenlőtlenségek ─────────────
  {
    id: 'afx-alg-egyenlotlensegek-1',
    subtopic: 'a-alg-egyenlotlensegek',
    levels: ['9-osztaly'],
    title: 'Megoldás-e a nulla?',
    errorType: 'Elmaradt relációfordítás',
    problem: 'Oldd meg a $8 - 5x \\le 23$ egyenlőtlenséget a valós számok halmazán, és döntsd el, hogy a 0 megoldás-e!',
    steps: [
      'Mindkét oldalból kivonunk 8-at: $-5x \\le 15$.',
      'Mindkét oldalt osztjuk $(-5)$-tel: $x \\le -3$.',
      'A 0 nagyobb, mint $-3$, ezért a 0 nem megoldás.',
    ],
    wrongStep: 1,
    options: [
      'Mindkét oldalt osztjuk $(-5)$-tel: $x \\le 3$.',
      'Mindkét oldalt osztjuk $(-5)$-tel: $x \\ge -3$.',
      'Mindkét oldalt osztjuk $(-5)$-tel: $x \\ge 3$.',
    ],
    correctOption: 1,
    explanation: 'Ha egy egyenlőtlenség mindkét oldalát negatív számmal osztjuk, a relációs jel megfordul: $x \\ge -3$. A 0 tehát megoldás, hiszen $8 - 5 \\cdot 0 = 8 \\le 23$.',
  },
  {
    id: 'afx-alg-egyenlotlensegek-2',
    subtopic: 'a-alg-egyenlotlensegek',
    levels: ['9-osztaly'],
    title: 'Gyűjtés görkorcsolyára',
    errorType: 'Kerekítés lefelé',
    problem: 'Soma egy $18\\,300$ Ft-os görkorcsolyára gyűjt. Már van 7500 Ft-ja, és minden héten 1500 Ft-ot tesz félre. Legalább hány hétig, vagyis hány napig kell még gyűjtenie?',
    steps: [
      'Ha $x$ hétig gyűjt, akkor $7500 + 1500x \\ge 18\\,300$.',
      'Mindkét oldalból kivonunk 7500-at: $1500x \\ge 10\\,800$.',
      'Mindkét oldalt osztjuk 1500-zal: $x \\ge 7{,}2$.',
      'A 7,2 kerekítve 7, ezért legalább 7 hétig kell gyűjtenie.',
      'Ez $7 \\cdot 7 = 49$ nap.',
    ],
    wrongStep: 3,
    options: [
      'A 7,2 nem egész szám, ezért a feladatnak nincs megoldása.',
      'A 8 hét még kevés, ezért legalább 9 hétig kell gyűjtenie.',
      'A legkisebb egész szám, amely legalább 7,2, a 8, ezért legalább 8 hétig kell gyűjtenie.',
    ],
    correctOption: 2,
    explanation: 'Az $x \\ge 7{,}2$ feltételt a 7 nem teljesíti: 7 hét után csak $18\\,000$ Ft-ja lenne. Ilyenkor nem a kerekítés szabálya dönt, hanem a legkisebb megfelelő egész szám: 8 hét, vagyis 56 nap kell.',
  },

  // ───────────── 4.6 Következtetés ─────────────
  {
    id: 'afx-alg-kovetkeztetes-1',
    subtopic: 'a-alg-kovetkeztetes',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hanna és a nagybátyja',
    errorType: 'Változó korkülönbség',
    problem: 'Hanna most 9 éves, a nagybátyja 33 éves. Hány éves lesz a nagybátyja, amikor Hanna 15 éves lesz?',
    steps: [
      'A nagybátyja most $33 - 9 = 24$ évvel idősebb Hannánál.',
      'Hanna $15 - 9 = 6$ év múlva lesz 15 éves.',
      'Addig a különbség is 6 évvel nő: $24 + 6 = 30$ év lesz.',
      'A nagybátyja akkor $15 + 30 = 45$ éves lesz.',
    ],
    wrongStep: 2,
    options: [
      'A különbség nem változik, akkor is 24 év lesz.',
      'Addig a különbség 6 évvel csökken: $24 - 6 = 18$ év lesz.',
      'Addig mindketten 6 évet öregszenek, ezért a különbség $24 + 12 = 36$ év lesz.',
    ],
    correctOption: 0,
    explanation: 'Mindketten ugyanannyit öregszenek, ezért a korkülönbségük mindig 24 év marad. A nagybátyja $15 + 24 = 39$ éves lesz. Próba: $33 + 6 = 39$.',
  },
  {
    id: 'afx-alg-kovetkeztetes-2',
    subtopic: 'a-alg-kovetkeztetes',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Jegyek a kalandparkba',
    errorType: 'Hibás változás cserénként',
    problem: 'Egy csoport 16 belépőjegyet vett a kalandparkba, összesen $17\\,200$ Ft-ért. Egy gyerekjegy 700 Ft, egy felnőttjegy 1200 Ft. Hány gyerekjegyet vettek?',
    steps: [
      'Ha mind a 16 jegy gyerekjegy lenne, $16 \\cdot 700 = 11\\,200$ Ft-ot fizettek volna.',
      'Ez $17\\,200 - 11\\,200 = 6000$ Ft-tal kevesebb a valódi összegnél.',
      'Ha egy gyerekjegyet felnőttjegyre cserélünk, az összeg 1200 Ft-tal nő.',
      'A cserék száma $6000 : 1200 = 5$, tehát 5 felnőttjegyet vettek.',
      'Gyerekjegyből $16 - 5 = 11$ darabot vettek.',
    ],
    wrongStep: 2,
    options: [
      'Ha egy gyerekjegyet felnőttjegyre cserélünk, az összeg $1200 + 700 = 1900$ Ft-tal nő.',
      'Ha egy gyerekjegyet felnőttjegyre cserélünk, az összeg $1200 - 700 = 500$ Ft-tal nő.',
      'Ha egy gyerekjegyet felnőttjegyre cserélünk, az összeg 700 Ft-tal nő.',
    ],
    correctOption: 1,
    explanation: 'Cserénél a gyerekjegy ára kiesik, ezért az összeg csak a két ár különbségével, 500 Ft-tal nő. $6000 : 500 = 12$ felnőttjegyet és 4 gyerekjegyet vettek. Próba: $12 \\cdot 1200 + 4 \\cdot 700 = 17\\,200$.',
  },

  // ───────────── 4.7 Szöveges feladat egyenlettel ─────────────
  {
    id: 'afx-alg-szoveges-1',
    subtopic: 'a-alg-szoveges',
    levels: ['6-osztaly'],
    title: 'Kinek hány matricája van?',
    errorType: 'Felcserélt viszony',
    problem: 'Kingának háromszor annyi matricája van, mint Leventének. Kettejüknek összesen 52 matricájuk van. Hány matricájuk van külön-külön?',
    steps: [
      'Jelölje $x$ Kinga matricáinak a számát.',
      'Ekkor Leventének $3x$ matricája van.',
      'Az egyenlet: $x + 3x = 52$.',
      'Összevonva $4x = 52$, tehát $x = 13$.',
      'Kingának 13, Leventének $3 \\cdot 13 = 39$ matricája van.',
    ],
    wrongStep: 1,
    options: [
      'Ekkor Leventének $x - 3$ matricája van.',
      'Ekkor Leventének $x + 3$ matricája van.',
      'Ekkor Leventének $\\frac{x}{3}$ matricája van.',
    ],
    correctOption: 2,
    explanation: 'Kingának van több, tehát Leventének harmadannyi matricája van: $\\frac{x}{3}$. Az $x + \\frac{x}{3} = 52$ egyenletből $x = 39$: Kingának 39, Leventének 13 matricája van. (Egyszerűbb, ha Levente matricáit jelöljük $x$-szel.)',
  },
  {
    id: 'afx-alg-szoveges-2',
    subtopic: 'a-alg-szoveges',
    levels: ['9-osztaly'],
    title: 'Felcserélt számjegyek',
    errorType: 'Többlet a rossz oldalon',
    problem: 'Egy kétjegyű szám számjegyeinek összege 12. Ha a két számjegyet felcseréljük, az eredetinél 18-cal nagyobb számot kapunk. Melyik az eredeti szám?',
    steps: [
      'Ha a tízesek helyén $x$ áll, akkor az egyesek helyén $12 - x$.',
      'Az eredeti szám: $10x + (12 - x) = 9x + 12$.',
      'A felcserélt szám: $10(12 - x) + x = 120 - 9x$.',
      'A felcserélt szám 18-cal nagyobb, ezért $120 - 9x + 18 = 9x + 12$.',
      'Rendezve $126 = 18x$, tehát $x = 7$.',
      'Az eredeti szám a 75.',
    ],
    wrongStep: 3,
    options: [
      'A felcserélt szám 18-cal nagyobb, ezért $120 - 9x = 9x + 12 + 18$.',
      'A felcserélt szám 18-cal nagyobb, ezért $120 - 9x = 18 \\cdot (9x + 12)$.',
      'A felcserélt szám 18-cal nagyobb, ezért $(120 - 9x) + (9x + 12) = 18$.',
    ],
    correctOption: 0,
    explanation: 'A kisebb számhoz, vagyis az eredetihez kell 18-at adni, hogy egyenlők legyenek. Így $90 = 18x$, $x = 5$, az eredeti szám az 57. Próba: $75 - 57 = 18$.',
  },

  // ───────────── 4.8 Mozgásos feladatok ─────────────
  {
    id: 'afx-alg-mozgas-1',
    subtopic: 'a-alg-mozgas',
    levels: ['6-osztaly'],
    title: 'Mennyi van még hátra az útból?',
    errorType: 'Perc tizedes törtként',
    problem: 'Egy busz 120 km-es utat tesz meg, végig 72 km/h sebességgel. Hány kilométer van még hátra az indulás után 1 óra 15 perccel?',
    steps: [
      'A megtett út a sebesség és az idő szorzata: $s = v \\cdot t$.',
      'Az eltelt idő: 1 óra 15 perc $= 1{,}15$ óra.',
      'A megtett út: $72 \\cdot 1{,}15 = 82{,}8$ km.',
      'Hátravan még $120 - 82{,}8 = 37{,}2$ km.',
    ],
    wrongStep: 1,
    options: [
      'Az eltelt idő: 1 óra 15 perc $= 1{,}5$ óra.',
      'Az eltelt idő: 1 óra 15 perc $= 1{,}25$ óra.',
      'Az eltelt idő: 1 óra 15 perc $= 1{,}4$ óra.',
    ],
    correctOption: 1,
    explanation: 'Egy óra 60 perc, nem 100, ezért 15 perc $= \\frac{15}{60} = 0{,}25$ óra. A busz $72 \\cdot 1{,}25 = 90$ km-t tett meg, így még 30 km van hátra.',
  },
  {
    id: 'afx-alg-mozgas-2',
    subtopic: 'a-alg-mozgas',
    levels: ['9-osztaly'],
    title: 'Kerékpártúra grafikonja',
    errorType: 'Sebességek átlagolása',
    problem: 'A grafikon egy 4 órás kerékpártúrát mutat. Mekkora volt az átlagsebesség a teljes túrán, a pihenőt is beleszámítva? Ekkora átlagsebességgel hány óráig tartana egy 90 km-es túra?',
    figure: <BikeGraphFig />,
    steps: [
      'Az első 2 órában 48 km-t tett meg, ez $48 : 2 = 24$ km/h.',
      'A 2. és a 3. óra között pihent, mert a megtett út nem nőtt.',
      'Az utolsó órában $60 - 48 = 12$ km-t tett meg, ez 12 km/h.',
      'Az átlagsebesség: $(24 + 12) : 2 = 18$ km/h.',
      'Ekkora átlagsebességgel a 90 km-es túra $90 : 18 = 5$ óráig tartana.',
    ],
    wrongStep: 3,
    options: [
      'Az átlagsebesség: $(24 + 0 + 12) : 3 = 12$ km/h.',
      'Az átlagsebesség: $60 : 3 = 20$ km/h.',
      'Az átlagsebesség: $60 : 4 = 15$ km/h.',
    ],
    correctOption: 2,
    explanation: 'Az átlagsebesség az összes út és az összes idő hányadosa, nem a sebességek átlaga, és a pihenő ideje is beleszámít: $60 : 4 = 15$ km/h. Így a 90 km-es túra $90 : 15 = 6$ óráig tartana.',
  },
];
