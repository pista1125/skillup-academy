import type { MockExam } from '../types';

/** 4. osztályosok – 2. próbafelvételi (8 évfolyamos gimnázium). Szerkezet: BLUEPRINT.md, M4 (1–10). */

const INK = '#334155';

/** Alakzatok értéke: három sor, mindegyikben egy igaz művelet. */
function ShapeRows() {
  const tri = (x: number, y: number) => (
    <polygon points={`${x},${y + 15} ${x + 16},${y - 13} ${x + 32},${y + 15}`} fill="#fde68a" stroke="#b45309" strokeWidth="2" />
  );
  const circ = (x: number, y: number) => <circle cx={x + 16} cy={y} r="15" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />;
  const sq = (x: number, y: number) => <rect x={x + 2} y={y - 14} width="28" height="28" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />;
  const op = (x: number, y: number, s: string) => (
    <text x={x + 10} y={y + 7} fontSize="22" textAnchor="middle" fill={INK} fontWeight="bold">
      {s}
    </text>
  );
  return (
    <svg viewBox="0 0 360 170" className="w-full h-auto" role="img" aria-label="alakzatokkal felírt műveletek" style={{ maxWidth: 360 }}>
      {tri(20, 30)}
      {op(56, 30, '+')}
      {tri(80, 30)}
      {op(116, 30, '+')}
      {tri(140, 30)}
      {op(178, 30, '=')}
      {op(220, 30, '27')}

      {tri(20, 85)}
      {op(56, 85, '+')}
      {circ(80, 85)}
      {op(116, 85, '+')}
      {circ(140, 85)}
      {op(178, 85, '=')}
      {op(220, 85, '25')}

      {circ(20, 140)}
      {op(56, 140, '·')}
      {sq(80, 140)}
      {op(118, 140, '=')}
      {op(160, 140, '48')}
    </svg>
  );
}

/** Útvonalak nyilakkal Rókalaktól Mókusvárig (csak a nyilak irányában szabad haladni). */
function RouteMap() {
  const N: Record<string, [number, number]> = { R: [44, 150], A: [160, 60], B: [160, 240], C: [270, 150], D: [380, 60], M: [440, 160] };
  const r = 18;
  const edge = (a: string, b: string) => {
    const [x1, y1] = N[a];
    const [x2, y2] = N[b];
    const d = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / d;
    const uy = (y2 - y1) / d;
    return (
      <line key={a + b} x1={x1 + ux * r} y1={y1 + uy * r} x2={x2 - ux * (r + 4)} y2={y2 - uy * (r + 4)} stroke="#7c3aed" strokeWidth="2.4" markerEnd="url(#m402arrow)" />
    );
  };
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label="útvonalak térképe nyilakkal">
      <defs>
        <marker id="m402arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed" />
        </marker>
      </defs>
      {[
        ['R', 'A'],
        ['R', 'B'],
        ['A', 'C'],
        ['B', 'C'],
        ['A', 'D'],
        ['C', 'D'],
        ['C', 'M'],
        ['D', 'M'],
      ].map(([a, b]) => edge(a, b))}
      <path d="M 177 246 Q 340 285 427 176" fill="none" stroke="#7c3aed" strokeWidth="2.4" markerEnd="url(#m402arrow)" />
      {Object.entries(N).map(([k, [x, y]]) => (
        <g key={k}>
          <circle cx={x} cy={y} r={r} fill={k === 'R' || k === 'M' ? '#fde68a' : '#ede9fe'} stroke={INK} strokeWidth="2" />
          <text x={x} y={y + 6} fontSize="16" textAnchor="middle" fontWeight="bold" fill={INK}>
            {k}
          </text>
        </g>
      ))}
      <text x={44} y={190} fontSize="12" textAnchor="middle" fill={INK}>
        Rókalak
      </text>
      <text x={474} y={206} fontSize="12" textAnchor="end" fill={INK}>
        Mókusvár
      </text>
    </svg>
  );
}

/** Képdiagram: egy makk-kép 20 makkot jelent, a fél kép 10-et. */
function AcornChart() {
  const rows: [string, number][] = [
    ['Mókus', 3.5],
    ['Sün', 2],
    ['Vaddisznó', 4.5],
    ['Mackó', 3],
  ];
  const acorn = (x: number, y: number, key: string, half = false) => (
    <g key={key} transform={`translate(${x} ${y})`}>
      <g clipPath={half ? 'url(#m402half)' : undefined}>
        <ellipse cx="0" cy="6" rx="11" ry="13" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
        <path d="M -13 -2 Q 0 -16 13 -2 Z" fill="#78350f" />
        <line x1="0" y1="-10" x2="2" y2="-16" stroke="#78350f" strokeWidth="2" />
      </g>
    </g>
  );
  return (
    <svg viewBox="0 0 420 250" className="w-full h-auto" role="img" aria-label="képdiagram a gyűjtött makkokról" style={{ maxWidth: 420 }}>
      <defs>
        <clipPath id="m402half">
          <rect x="-14" y="-20" width="14" height="40" />
        </clipPath>
      </defs>
      {rows.map(([name, n], i) => {
        const y = 30 + i * 46;
        return (
          <g key={name}>
            <text x="10" y={y + 10} fontSize="14" fill={INK} fontWeight="bold">
              {name}
            </text>
            <line x1="100" y1={y - 22} x2="100" y2={y + 24} stroke="#cbd5e1" />
            {Array.from({ length: Math.ceil(n) }, (_, j) => acorn(130 + j * 34, y, `${name}${j}`, j + 1 > n))}
          </g>
        );
      })}
      <line x1="10" y1="208" x2="410" y2="208" stroke="#cbd5e1" />
      {acorn(30, 230, 'legend')}
      <text x="50" y="240" fontSize="13" fill={INK}>
        = 20 makk
      </text>
    </svg>
  );
}

const TILE_COLORS: Record<string, string> = { K: '#93c5fd', S: '#fde047', P: '#fca5a5' };

/** Csempesor: az első 12 csempe. */
function TileRow() {
  const seq = 'KKSPKKSPKKSP'.split('');
  return (
    <svg viewBox="0 0 470 80" className="w-full h-auto" role="img" aria-label="csempesor">
      {seq.map((c, i) => (
        <g key={i}>
          <rect x={8 + i * 34} y={14} width="32" height="32" fill={TILE_COLORS[c]} stroke={INK} strokeWidth="1.5" />
          <text x={24 + i * 34} y={35} fontSize="13" textAnchor="middle" fill={INK} fontWeight="bold">
            {c}
          </text>
          <text x={24 + i * 34} y={64} fontSize="10" textAnchor="middle" fill="#64748b">
            {i + 1}.
          </text>
        </g>
      ))}
      <text x={430} y={36} fontSize="22" fill={INK}>
        …
      </text>
    </svg>
  );
}

/** Négyzetrácsra rajzolt vár (a kapu alul kivágás). */
function CastleGrid() {
  const cells = new Set<string>(['0,0', '5,0']);
  for (let y = 1; y <= 3; y++) for (let x = 0; x < 6; x++) if (!(y === 3 && (x === 2 || x === 3))) cells.add(`${x},${y}`);
  const s = 40;
  const ox = 80;
  const oy = 40;
  const edges: [number, number, number, number][] = [];
  cells.forEach((c) => {
    const [x, y] = c.split(',').map(Number);
    const X = ox + x * s;
    const Y = oy + y * s;
    if (!cells.has(`${x},${y - 1}`)) edges.push([X, Y, X + s, Y]);
    if (!cells.has(`${x},${y + 1}`)) edges.push([X, Y + s, X + s, Y + s]);
    if (!cells.has(`${x - 1},${y}`)) edges.push([X, Y, X, Y + s]);
    if (!cells.has(`${x + 1},${y}`)) edges.push([X + s, Y, X + s, Y + s]);
  });
  return (
    <svg viewBox="0 0 400 240" className="w-full h-auto" role="img" aria-label="vár a négyzetrácson" style={{ maxWidth: 400 }}>
      {Array.from({ length: 11 }, (_, i) => (
        <line key={`v${i}`} x1={i * s} y1={0} x2={i * s} y2={240} stroke="#e2e8f0" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`h${i}`} x1={0} y1={i * s} x2={400} y2={i * s} stroke="#e2e8f0" />
      ))}
      {[...cells].map((c) => {
        const [x, y] = c.split(',').map(Number);
        return <rect key={c} x={ox + x * s} y={oy + y * s} width={s} height={s} fill="#ddd6fe" stroke="#a78bfa" strokeWidth="1" />;
      })}
      {edges.map(([a, b, c, d], i) => (
        <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#5b21b6" strokeWidth="3" strokeLinecap="round" />
      ))}
      <line x1={360} y1={200} x2={400} y2={200} stroke={INK} strokeWidth="2.5" />
      <text x={380} y={194} fontSize="12" textAnchor="middle" fill={INK} fontWeight="bold">
        1 cm
      </text>
    </svg>
  );
}

/** Zsák golyókkal: 3 piros, 2 kék, 1 sárga. */
function BallBag() {
  const balls: [number, number, string][] = [
    [190, 120, 'P'],
    [230, 125, 'P'],
    [270, 118, 'P'],
    [205, 160, 'K'],
    [250, 162, 'K'],
    [228, 88, 'S'],
  ];
  const fill: Record<string, string> = { P: '#f87171', K: '#60a5fa', S: '#facc15' };
  return (
    <svg viewBox="130 40 280 165" className="w-full h-auto" role="img" aria-label="zsák hat golyóval" style={{ maxWidth: 320 }}>
      <path d="M 170 60 Q 140 120 160 185 Q 230 205 300 185 Q 320 120 290 60 Q 230 48 170 60 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
      <path d="M 175 58 Q 230 70 285 58" fill="none" stroke="#92400e" strokeWidth="3" />
      {balls.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" fill={fill[c]} stroke={INK} strokeWidth="1.5" />
          <text x={x} y={y + 5} fontSize="14" textAnchor="middle" fontWeight="bold" fill={INK}>
            {c}
          </text>
        </g>
      ))}
      <text x={330} y={110} fontSize="13" fill={INK}>
        P = piros
      </text>
      <text x={330} y={132} fontSize="13" fill={INK}>
        K = kék
      </text>
      <text x={330} y={154} fontSize="13" fill={INK}>
        S = sárga
      </text>
    </svg>
  );
}

export const m4_02: MockExam = {
  id: 'm4-02',
  examType: '8-osztaly',
  index: 2,
  tasks: [
    {
      badge: 'Számkártyák',
      topic: 3,
      intro:
        'Kippkopp, a gesztenyemanó négy számkártyát talált egy odúban: **0**, **4**, **6**, **9**. Mindegyik kártyát pontosan egyszer felhasználva **négyjegyű** számokat rak ki belőlük. (A 0 nem állhat a szám elején.)',
      items: [
        { id: 'a', prompt: 'Melyik a **legnagyobb** szám, amelyet kirakhat?', points: 1, answer: { kind: 'number', value: 9640 }, explain: 'Elölre a legnagyobb számjegy kerül: 9640.' },
        { id: 'b', prompt: 'Melyik a **legkisebb** szám, amelyet kirakhat?', points: 1, answer: { kind: 'number', value: 4069 }, explain: 'A 0 nem lehet elöl, ezért 4-gyel kezdünk, utána 0, 6, 9: 4069.' },
        { id: 'c', prompt: 'Kerekítsd a legnagyobb kirakható számot **ezresekre**!', points: 1, answer: { kind: 'number', value: 10000 }, explain: '9640 százas jegye 6, ezért felfelé kerekítünk: 10 000.' },
        {
          id: 'd',
          prompt: 'Sorold fel az összes olyan kirakható számot, amely **páratlan** és **5000-nél nagyobb**! (Hibás számért pontlevonás jár.)',
          points: 2,
          answer: { kind: 'set', values: [6049, 6409] },
          explain: 'Páratlan csak 9-re végződő lehet; 5000-nél nagyobb, ha 6-tal kezdődik: 6049 és 6409.',
        },
      ],
    },
    {
      badge: 'Alakzatok értéke',
      topic: 4,
      intro:
        'A varázsló minden alakzat mögé egy számot rejtett. **Egyforma alakzat mögött ugyanaz a szám áll.** Az ábrán látható mindhárom művelet igaz. (A pont szorzást jelent.)',
      figure: <ShapeRows />,
      items: [
        { id: 'a', prompt: 'Mennyit ér a **háromszög**?', points: 1, answer: { kind: 'number', value: 9 }, explain: 'Három egyforma háromszög 27: $27:3=9$.' },
        { id: 'b', prompt: 'Mennyit ér a **kör**?', points: 1, answer: { kind: 'number', value: 8 }, explain: 'A két kör együtt $25-9=16$, egy kör $16:2=8$.' },
        { id: 'c', prompt: 'Mennyit ér a **négyzet**?', points: 1, answer: { kind: 'number', value: 6 }, explain: '$8\\cdot\\ldots=48$, így a négyzet $48:8=6$.' },
        { id: 'd', prompt: 'Mennyi a négyzet + háromszög − kör értéke?', points: 1, answer: { kind: 'number', value: 7 }, explain: '$6+9-8=7$' },
        { id: 'e', prompt: 'Mennyi a háromszög · négyzet − kör értéke?', points: 1, answer: { kind: 'number', value: 46 }, explain: 'Előbb szorzunk: $9\\cdot6=54$, aztán $54-8=46$.' },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Kukori és Kotkoda vásárba készül. Segíts nekik: írd be a hiányzó mérőszámokat!',
      items: [
        { id: 'a', prompt: '7 dm 4 cm = … mm', points: 1, suffix: 'mm', answer: { kind: 'number', value: 740 }, explain: '$1\\ \\text{dm}=100\\ \\text{mm}$, $1\\ \\text{cm}=10\\ \\text{mm}$: $700+40=740$.' },
        { id: 'b', prompt: '3500 g = … dkg', points: 1, suffix: 'dkg', answer: { kind: 'number', value: 350 }, explain: '$1\\ \\text{dkg}=10\\ \\text{g}$, így $3500:10=350$.' },
        { id: 'c', prompt: '3 nap = … óra', points: 1, suffix: 'óra', answer: { kind: 'number', value: 72 }, explain: '$1$ nap $=24$ óra, $3\\cdot24=72$.' },
        { id: 'd', prompt: 'fél liter + negyed liter = … cl', points: 1, suffix: 'cl', answer: { kind: 'number', value: 75 }, explain: '$1\\ \\text{l}=100\\ \\text{cl}$; fél liter 50 cl, negyed liter 25 cl, együtt 75 cl.' },
        {
          id: 'e',
          prompt: 'Kotkoda 1 kg lisztet vett. **Fél kilót** a kalácsba tett, **15 dkg**-ot a pogácsába. Hány dkg liszt maradt?',
          points: 1,
          suffix: 'dkg',
          answer: { kind: 'number', value: 35 },
          explain: '1 kg = 100 dkg, fél kiló = 50 dkg: $100-50-15=35$ dkg.',
        },
      ],
    },
    {
      badge: 'Utak nyilakkal',
      topic: 1,
      intro:
        'Vuk, a kis róka Rókalakból (**R**) Mókusvárba (**M**) indul. Az ösvényeken **csak a nyíl irányában** haladhat. Egy útvonalat a pontok betűivel írj le, sorban (például: **RBM**).',
      figure: <RouteMap />,
      items: [
        { id: 'a', prompt: 'Hány olyan útvonal van, amely áthalad a **D** ponton?', points: 1, suffix: 'útvonal', answer: { kind: 'number', value: 3 }, explain: 'RACDM, RADM, RBCDM – ez 3 útvonal.' },
        {
          id: 'b',
          prompt: 'Sorold fel az összes olyan útvonalat, amely áthalad a **C** ponton! Az útvonalakat vesszővel válaszd el. (Hibás útvonalért pontlevonás jár.)',
          points: 4,
          answer: { kind: 'set', values: ['RACDM', 'RACM', 'RBCDM', 'RBCM'] },
          explain: 'C-be A-ból vagy B-ből lehet jutni, C-ből M-be közvetlenül vagy D-n át: RACM, RACDM, RBCM, RBCDM.',
        },
      ],
    },
    {
      badge: 'Képdiagram',
      topic: 11,
      intro: 'Az erdei iskola állatai makkot gyűjtöttek. A képdiagram mutatja, ki mennyit gyűjtött. **Egy makk-kép 20 makkot jelent**, a fél makk-kép 10 makkot.',
      figure: <AcornChart />,
      items: [
        { id: 'a', prompt: 'Hány makkot gyűjtött a Sün?', points: 1, suffix: 'makkot', answer: { kind: 'number', value: 40 }, explain: '2 kép: $2\\cdot20=40$.' },
        {
          id: 'b',
          prompt: 'Ki gyűjtötte a legtöbb makkot?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Mókus', '(B) Sün', '(C) Vaddisznó', '(D) Mackó'], correct: 2 },
          explain: 'A Vaddisznó sorában van a legtöbb kép (4 és fél): 90 makk.',
        },
        { id: 'c', prompt: 'Hány makkot gyűjtöttek összesen?', points: 1, suffix: 'makkot', answer: { kind: 'number', value: 260 }, explain: '$70+40+90+60=260$' },
        { id: 'd', prompt: 'Hány makkal gyűjtött többet a Vaddisznó, mint a Sün?', points: 1, suffix: 'makkal', answer: { kind: 'number', value: 50 }, explain: '$90-40=50$' },
        {
          id: 'e',
          prompt: 'A Mackó a saját makkjainak **harmadát** megette. Hány makkja maradt?',
          points: 1,
          suffix: 'makk',
          answer: { kind: 'number', value: 40 },
          explain: 'A Mackó 60 makkot gyűjtött, ennek harmada 20; $60-20=40$.',
        },
      ],
    },
    {
      badge: 'Sorba rendezés',
      topic: 1,
      intro:
        'Öt törpe – **Tudor, Vidor, Szundi, Hapci és Morgó** – sorba áll a bányában. Mindegyikük más magas.\n\n- Vidor magasabb Szundinál.\n- Hapci a legalacsonyabb.\n- Tudor magasabb Vidornál, de alacsonyabb Morgónál.',
      items: [
        {
          id: 'a',
          prompt: 'Ki a legmagasabb törpe?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Tudor', '(B) Vidor', '(C) Szundi', '(D) Hapci', '(E) Morgó'], correct: 4 },
          explain: 'A sorrend a legmagasabbtól: Morgó, Tudor, Vidor, Szundi, Hapci.',
        },
        {
          id: 'b',
          prompt: 'Ki a harmadik legmagasabb?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Tudor', '(B) Vidor', '(C) Szundi', '(D) Hapci', '(E) Morgó'], correct: 1 },
          explain: 'Morgó > Tudor > Vidor > Szundi > Hapci, a harmadik Vidor.',
        },
        { id: 'c', prompt: 'Hány törpe alacsonyabb Tudornál?', points: 1, suffix: 'törpe', answer: { kind: 'number', value: 3 }, explain: 'Vidor, Szundi és Hapci: 3 törpe.' },
        {
          id: 'd',
          prompt: 'Hapci 86 cm magas, és mindegyik törpe **4 cm-rel** magasabb annál, aki nála eggyel alacsonyabb. Hány cm magas Morgó?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 102 },
          explain: 'Hapci 86, Szundi 90, Vidor 94, Tudor 98, Morgó 102 cm.',
        },
        {
          id: 'e',
          prompt: 'Hány cm az öt törpe magasságának összege?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 470 },
          explain: '$86+90+94+98+102=470$',
        },
      ],
    },
    {
      badge: 'Csempesor',
      topic: 1,
      intro:
        'Hófehérke a konyha falára egy hosszú sorba csempéket ragaszt. A színek mindig ugyanebben a sorrendben ismétlődnek: **kék, kék, sárga, piros**, aztán megint kék, kék, sárga, piros… Az ábrán az első 12 csempét látod (K = kék, S = sárga, P = piros).',
      figure: <TileRow />,
      items: [
        {
          id: 'a',
          prompt: 'Milyen színű a **15.** csempe?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) kék', '(B) sárga', '(C) piros'], correct: 1 },
          explain: 'Négyesével ismétlődik: a 12. piros, így a 13. kék, a 14. kék, a 15. sárga.',
        },
        {
          id: 'b',
          prompt: 'Milyen színű a **40.** csempe?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) kék', '(B) sárga', '(C) piros'], correct: 2 },
          explain: 'A 4-gyel osztható sorszámú csempék pirosak; 40 osztható 4-gyel.',
        },
        {
          id: 'c',
          prompt: 'Az első 30 csempe között hány kék van?',
          points: 1,
          suffix: 'kék',
          answer: { kind: 'number', value: 16 },
          explain: 'Az első 28 csempe 7 teljes ismétlés, ebben $7\\cdot2=14$ kék; a 29. és a 30. is kék: 16.',
        },
        {
          id: 'd',
          prompt: 'A sor összesen 50 csempéből áll. Hány sárga csempe van benne?',
          points: 1,
          suffix: 'sárga',
          answer: { kind: 'number', value: 12 },
          explain: '50 csempe = 12 teljes ismétlés (48 csempe) + 2 kék. Minden ismétlésben 1 sárga: 12.',
        },
        {
          id: 'e',
          prompt: 'Hányadik csempe a sorban a **20. piros** csempe?',
          points: 1,
          suffix: '. csempe',
          answer: { kind: 'number', value: 80 },
          explain: 'Minden 4. csempe piros, így a 20. piros a $20\\cdot4=80$. csempe.',
        },
      ],
    },
    {
      badge: 'Négyzetrács',
      topic: 10,
      intro:
        'Rapunzel egy várat rajzolt a négyzetrácsra. A vár két tornyos, alul kapu van rajta. A rács egy kis négyzetének oldala **1 cm**.',
      figure: <CastleGrid />,
      items: [
        { id: 'a', prompt: 'Hány kis négyzetből áll a vár?', points: 1, suffix: 'négyzetből', answer: { kind: 'number', value: 18 }, explain: 'Két torony (2) + két teljes sor (12) + az alsó sor a kapu nélkül (4): 18.' },
        { id: 'b', prompt: 'Hány cm a vár kerülete?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 24 }, explain: 'A határvonalat körbejárva 24 egységnyi rácsél van; ugyanez: $6+6+3+3=18$, a két torony $+4$, a kapu $+2$.' },
        {
          id: 'c',
          prompt: 'Rapunzel befalazza a kaput, vagyis a kapu helyére is beszínez 2 kis négyzetet. Hány cm lesz így a vár kerülete?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 22 },
          explain: 'A kapu két oldala (2 cm) eltűnik: $24-2=22$.',
        },
        {
          id: 'd',
          prompt: 'Az eredeti vár mellé legalább hány kis négyzetet kell még beszínezni, hogy a vár egy téglalappá egészüljön ki?',
          points: 1,
          suffix: 'négyzetet',
          answer: { kind: 'number', value: 6 },
          explain: 'A legkisebb körülötte lévő téglalap $6\\cdot4=24$ négyzet; $24-18=6$.',
        },
        {
          id: 'e',
          prompt: 'Rapunzel egy másik lapra ugyanezt a várat rajzolja le, de ott a kis négyzetek oldala **2 cm**. Hány $\\text{cm}^2$ lesz ennek a várnak a területe?',
          points: 1,
          suffix: 'cm²',
          answer: { kind: 'number', value: 72 },
          explain: 'Egy kis négyzet területe most $2\\cdot2=4\\ \\text{cm}^2$, így $18\\cdot4=72\\ \\text{cm}^2$.',
        },
      ],
    },
    {
      badge: 'Gyűjtögetés',
      topic: 4,
      intro:
        'Piroska perselyében **850 Ft** van. Egy **2000 Ft**-os mesekönyvre gyűjt, ezért **minden hét végén 150 Ft**-ot tesz a perselybe (máskor nem tesz bele és nem is vesz ki belőle).',
      items: [
        {
          id: 'a',
          prompt: 'Hány forint lesz a perselyben **3 hét** múlva?',
          points: 1,
          suffix: 'Ft',
          answer: { kind: 'number', value: 1300 },
          explain: '$850+3\\cdot150=850+450=1300$ Ft.',
        },
        {
          id: 'b',
          prompt: 'Legalább hány hét kell ahhoz, hogy a perselyben elég pénz legyen a mesekönyvre? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'Hiányzik: $2000-850=1150$ Ft.\n\n7 hét alatt $7\\cdot150=1050$ Ft gyűlik – ez még kevés ($850+1050=1900$ Ft).\n\n8 hét alatt $8\\cdot150=1200$ Ft gyűlik – ez már elég ($850+1200=2050$ Ft).\n\nTehát **8 hét** kell.',
            rubric: [
              { text: 'A hiányzó összeg: 1150 Ft (vagy a hetenkénti összegek felírása)', points: 1 },
              { text: 'Annak megmutatása, hogy 7 hét még kevés (1900 Ft), 8 hét már elég (2050 Ft)', points: 1 },
              { text: 'Helyes válasz: 8 hét', points: 1 },
            ],
          },
        },
        {
          id: 'c',
          prompt: 'Piroska a mesekönyvet azonnal megveszi, amint elég pénz gyűlt össze. Hány forint marad a perselyben a vásárlás után?',
          points: 1,
          suffix: 'Ft',
          answer: { kind: 'number', value: 50 },
          explain: '8 hét után $850+1200=2050$ Ft van a perselyben; $2050-2000=50$ Ft.',
        },
      ],
    },
    {
      badge: 'Biztos – lehetséges – lehetetlen',
      topic: 1,
      intro:
        'A zsákban **3 piros, 2 kék és 1 sárga** golyó van. Jancsi csukott szemmel kihúz közülük **4 golyót**. Döntsd el mindegyik állításról, hogy **biztos**, **lehetséges** (de nem biztos) vagy **lehetetlen**!',
      figure: <BallBag />,
      items: [
        {
          id: 'a',
          prompt: 'A kihúzott golyók között van piros.',
          points: 1,
          answer: { kind: 'choice', options: ['biztos', 'lehetséges', 'lehetetlen'], correct: 0 },
          explain: 'Csak 3 nem piros golyó van, így a 4 kihúzott közül legalább egy piros.',
        },
        {
          id: 'b',
          prompt: 'Mind a 4 kihúzott golyó piros.',
          points: 1,
          answer: { kind: 'choice', options: ['biztos', 'lehetséges', 'lehetetlen'], correct: 2 },
          explain: 'Csak 3 piros golyó van a zsákban.',
        },
        {
          id: 'c',
          prompt: 'A kihúzott golyók között van sárga.',
          points: 1,
          answer: { kind: 'choice', options: ['biztos', 'lehetséges', 'lehetetlen'], correct: 1 },
          explain: 'Lehet: pl. piros, piros, kék, sárga. De nem biztos: pl. piros, piros, piros, kék.',
        },
        {
          id: 'd',
          prompt: 'A kihúzott golyók között van két egyforma színű.',
          points: 1,
          answer: { kind: 'choice', options: ['biztos', 'lehetséges', 'lehetetlen'], correct: 0 },
          explain: 'Csak 3 szín van, így 4 golyó között biztosan van két egyforma színű.',
        },
        {
          id: 'e',
          prompt: 'A kihúzott golyók között nincs sárga, és **kevesebb** piros van köztük, mint kék.',
          points: 1,
          answer: { kind: 'choice', options: ['biztos', 'lehetséges', 'lehetetlen'], correct: 2 },
          explain: 'Sárga nélkül csak piros és kék lehet; kék legfeljebb 2, így piros legalább 2 – a piros nem lehet kevesebb.',
        },
      ],
    },
  ],
};
