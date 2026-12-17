import React from 'react';

/**
 * A Matek játékok indítókártyáinak fejlécébe kerülő mini-ábrák.
 * Az Eszköztár ábráinak (tools/ToolFigures) stílusát követik: 120×72-es vászon, fehér, vastag vonalak a kártya
 * színátmenetén.
 */

const W = 'white';
const W90 = 'rgba(255,255,255,0.92)';
const W60 = 'rgba(255,255,255,0.6)';
const W35 = 'rgba(255,255,255,0.35)';
const INK = '#1e293b';

const line = { stroke: W, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
const txt = (size: number, fill = W, weight = 800) => ({
  fontSize: size,
  fill,
  fontWeight: weight,
  fontFamily: 'inherit',
  textAnchor: 'middle' as const,
});

const Frame = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <svg viewBox="0 0 120 72" className="h-16 w-auto overflow-visible" role="img" aria-label={label}>
    {children}
  </svg>
);

const Lightning = () => (
  <Frame label="Villám és egy szorzás">
    <path d="M34 4 L12 40 L27 40 L20 68 L46 28 L31 28 Z" fill={W} stroke={W} strokeWidth={2} strokeLinejoin="round" />
    <rect x={54} y={22} width={60} height={30} rx={8} fill={W} />
    <text x={84} y={42.5} {...txt(15, '#b45309')}>7 · 8 = ?</text>
  </Frame>
);

const NumberCards = () => (
  <Frame label="Számkártyákból kirakott célszám">
    {[
      { x: 4, t: '8', r: -8 },
      { x: 48, t: '3', r: 6 },
    ].map(({ x, t, r }) => (
      <g key={x} transform={`rotate(${r} ${x + 13} 40)`}>
        <rect x={x} y={21} width={26} height={36} rx={5} fill={W} />
        <text x={x + 13} y={46} {...txt(19, '#0f766e')}>{t}</text>
      </g>
    ))}
    <text x={39} y={46} {...txt(20)}>·</text>
    <text x={84} y={45} {...txt(16)}>=</text>
    <circle cx={105} cy={39} r={14} fill="none" stroke={W} strokeWidth={3} />
    <text x={105} y={44} {...txt(13)}>24</text>
  </Frame>
);

const NumberLineRun = () => (
  <Frame label="Zászló a számegyenesen a 70-nél">
    <line x1={8} y1={52} x2={112} y2={52} {...line} />
    {Array.from({ length: 11 }, (_, i) => (
      <line key={i} x1={10 + 10 * i} y1={i % 5 === 0 ? 45 : 48} x2={10 + 10 * i} y2={i % 5 === 0 ? 59 : 56} {...line} strokeWidth={2} />
    ))}
    <text x={10} y={70} {...txt(9)}>0</text>
    <text x={110} y={70} {...txt(9)}>100</text>
    <line x1={80} y1={50} x2={80} y2={16} {...line} strokeWidth={2.5} />
    <path d="M80 16 L54 24 L80 32 Z" fill={W} />
    <text x={71} y={27} {...txt(8, '#0369a1')}>70</text>
    <circle cx={80} cy={52} r={4.5} fill={W} />
    <path d="M14 40 Q22 28 30 40 Q38 28 46 40" {...line} strokeWidth={2} strokeDasharray="3 4" />
  </Frame>
);

const TreasureMap = () => (
  <Frame label="Kincs a koordináta-rendszerben">
    {Array.from({ length: 9 }, (_, i) => (
      <line key={`v${i}`} x1={12 + 12 * i} y1={6} x2={12 + 12 * i} y2={66} stroke={W35} strokeWidth={1} />
    ))}
    {Array.from({ length: 6 }, (_, i) => (
      <line key={`h${i}`} x1={12} y1={6 + 12 * i} x2={108} y2={6 + 12 * i} stroke={W35} strokeWidth={1} />
    ))}
    <line x1={36} y1={68} x2={36} y2={6} {...line} strokeWidth={2.5} />
    <polyline points="32,10 36,5 40,10" {...line} strokeWidth={2.5} />
    <line x1={10} y1={54} x2={110} y2={54} {...line} strokeWidth={2.5} />
    <polyline points="106,50 111,54 106,58" {...line} strokeWidth={2.5} />
    <path d="M36 54 L60 54 L60 30 L78 30" {...line} strokeWidth={2} strokeDasharray="4 4" />
    <circle cx={84} cy={30} r={11} fill={W} />
    <path d="M79 25 L89 35 M89 25 L79 35" stroke="#dc2626" strokeWidth={3.5} strokeLinecap="round" />
  </Frame>
);

const SudokuGrid = () => {
  const rows = ['5 3', ' 7 ', '1?8'];
  return (
    <Frame label="Sudoku részlete">
      <rect x={30} y={6} width={60} height={60} rx={5} fill={W} />
      <rect x={50} y={46} width={20} height={20} fill="#fde68a" />
      {[1, 2].map((i) => (
        <g key={i} stroke="#93c5fd" strokeWidth={1.5}>
          <line x1={30 + 20 * i} y1={6} x2={30 + 20 * i} y2={66} />
          <line x1={30} y1={6 + 20 * i} x2={90} y2={6 + 20 * i} />
        </g>
      ))}
      {rows.flatMap((r, y) =>
        [...r].map((c, x) => c !== ' ' && (
          <text key={`${x}-${y}`} x={40 + 20 * x} y={21 + 20 * y} {...txt(14, c === '?' ? '#b45309' : '#1d4ed8')}>{c}</text>
        )),
      )}
    </Frame>
  );
};

const Hanoi = () => (
  <Frame label="Hanoi tornyai három korongja">
    <line x1={6} y1={62} x2={114} y2={62} {...line} strokeWidth={5} />
    {[26, 60, 94].map((x) => (
      <line key={x} x1={x} y1={20} x2={x} y2={60} {...line} strokeWidth={4} />
    ))}
    <rect x={9} y={48} width={34} height={10} rx={5} fill="#fde047" />
    <rect x={14} y={37} width={24} height={10} rx={5} fill="#f9a8d4" />
    <rect x={52} y={8} width={16} height={10} rx={5} fill="#a7f3d0" />
    <path d="M32 26 Q36 12 46 12" {...line} strokeWidth={2} strokeDasharray="3 4" />
  </Frame>
);

const Snake = () => (
  <Frame label="Kígyó, amely a helyes választ gyűjti be">
    <path d="M8 58 H34 V36 H58 V56 H76 V34" fill="none" stroke={W} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 58 H34 V36 H58 V56 H76 V40" fill="none" stroke="#059669" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 7" />
    <circle cx={76} cy={31} r={8.5} fill={W} />
    <circle cx={73} cy={29} r={1.7} fill={INK} />
    <circle cx={79} cy={29} r={1.7} fill={INK} />
    <circle cx={104} cy={32} r={11} fill="#ef4444" stroke={W} strokeWidth={2} />
    <path d="M104 21 Q105 16 109 15" {...line} strokeWidth={2.5} />
    <text x={104} y={36.5} {...txt(12)}>12</text>
    <text x={22} y={22} {...txt(13)}>3 · 4</text>
  </Frame>
);

const Tower = () => (
  <Frame label="Torony Dienes-tömbökből: két tízes és három egyes">
    {[0, 1].map((r) => (
      <g key={r}>
        <rect x={10} y={48 - 12 * r} width={70} height={11} rx={1.5} fill={W90} />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={17 + 7 * i} y1={48 - 12 * r} x2={17 + 7 * i} y2={59 - 12 * r} stroke="rgba(30,64,175,0.35)" strokeWidth={1} />
        ))}
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={29 + 11 * i} y={25} width={10} height={10} rx={1.5} fill="#fde047" />
    ))}
    <line x1={4} y1={62} x2={86} y2={62} {...line} />
    <text x={103} y={50} {...txt(22)}>23</text>
  </Frame>
);

const Coloring = () => (
  <Frame label="Számok szerint színezett ház">
    <path d="M14 34 L40 8 L66 34 Z" fill="#fca5a5" stroke={W} strokeWidth={2.5} strokeLinejoin="round" />
    <rect x={20} y={34} width={40} height={32} fill="#fde68a" stroke={W} strokeWidth={2.5} />
    <rect x={34} y={46} width={12} height={20} fill={W} />
    <text x={40} y={30} {...txt(11, '#7f1d1d')}>8</text>
    <text x={27.5} y={50} {...txt(9, '#78350f')}>5</text>
    <text x={53} y={50} {...txt(9, '#78350f')}>5</text>
    <text x={40} y={60} {...txt(10, '#be185d')}>?</text>
    <g transform="rotate(35 92 42)">
      <rect x={88} y={14} width={8} height={28} rx={3} fill={W} />
      <rect x={87} y={42} width={10} height={6} fill={W60} />
      <path d="M87 48 H97 Q98 58 92 64 Q86 58 87 48 Z" fill="#7dd3fc" stroke={W} strokeWidth={1.5} />
    </g>
  </Frame>
);

const MemoryCards = () => (
  <Frame label="Memóriakártyák, közülük két egyforma felfordítva">
    {[0, 1, 2, 3].flatMap((c) =>
      [0, 1].map((r) => {
        const open = (c === 0 && r === 0) || (c === 2 && r === 1);
        const x = 10 + 26 * c;
        const y = 6 + 31 * r;
        return (
          <g key={`${c}-${r}`}>
            <rect x={x} y={y} width={22} height={28} rx={4} fill={open ? W : W35} stroke={W} strokeWidth={1.5} />
            {open ? (
              <path d={`M${x + 11} ${y + 6} L${x + 18} ${y + 20} H${x + 4} Z`} fill="#4f46e5" />
            ) : (
              <text x={x + 11} y={y + 19} {...txt(13)}>?</text>
            )}
          </g>
        );
      }),
    )}
  </Frame>
);

const ColorSequence = () => (
  <Frame label="Színes gombok sorrendje">
    {[
      { x: 16, c: '#ef4444', n: 1 },
      { x: 45, c: '#3b82f6', n: 2 },
      { x: 74, c: '#facc15', n: 3 },
      { x: 103, c: '#22c55e', n: 4 },
    ].map(({ x, c, n }) => (
      <g key={n}>
        <circle cx={x} cy={34} r={n === 3 ? 13 : 11} fill={c} stroke={W} strokeWidth={n === 3 ? 4 : 2.5} />
        <text x={x} y={66} {...txt(11)}>{n}</text>
      </g>
    ))}
    {[[66, 16, 62, 11], [74, 13, 74, 7], [82, 16, 86, 11]].map(([x1, y1, x2, y2]) => (
      <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} {...line} strokeWidth={2.5} />
    ))}
  </Frame>
);

const Chess = () => (
  <Frame label="Sakktábla részlete gyaloggal és bástyával">
    <rect x={24} y={0} width={72} height={72} rx={4} fill={W90} />
    {Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)])
      .filter(([c, r]) => (c + r) % 2 === 1)
      .map(([c, r]) => (
        <rect key={`${c}-${r}`} x={24 + 18 * c} y={18 * r} width={18} height={18} fill="#94a3b8" />
      ))}
    <g fill={INK} stroke={W} strokeWidth={1.2} strokeLinejoin="round">
      <path d="M44 68 H68 V63 Q62 60 60 48 H64 V44 H60.5 A8 8 0 1 0 51.5 44 H48 V48 H52 Q50 60 44 63 Z" />
      <path d="M72 40 H94 V35 L90 32 V20 H94 V9 H89 V13 H85.5 V9 H80.5 V13 H77 V9 H72 V20 H76 V32 L72 35 Z" />
    </g>
  </Frame>
);

const Torpedo = () => (
  <Frame label="Torpedójáték táblája egy eltalált hajóval">
    {['A', 'B', 'C', 'D', 'E', 'F'].map((l, i) => (
      <text key={l} x={30 + 14 * i} y={11} {...txt(8)}>{l}</text>
    ))}
    {[1, 2, 3, 4].map((n) => (
      <text key={n} x={16} y={11 + 14 * n} {...txt(8)}>{n}</text>
    ))}
    <rect x={23} y={15} width={84} height={56} rx={2} fill={W35} />
    {Array.from({ length: 7 }, (_, i) => (
      <line key={`v${i}`} x1={23 + 14 * i} y1={15} x2={23 + 14 * i} y2={71} stroke={W60} strokeWidth={1} />
    ))}
    {Array.from({ length: 5 }, (_, i) => (
      <line key={`h${i}`} x1={23} y1={15 + 14 * i} x2={107} y2={15 + 14 * i} stroke={W60} strokeWidth={1} />
    ))}
    <rect x={39} y={31} width={38} height={10} rx={5} fill={W} />
    <path d="M54 32 L62 40 M62 32 L54 40" stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
    <circle cx={86} cy={64} r={3.5} fill={W} />
    <circle cx={30} cy={50} r={3.5} fill={W} />
  </Frame>
);

const FIGURES: Record<string, React.FC> = {
  villamszamolas: Lightning,
  szamkirako: NumberCards,
  'szamegyenes-futam': NumberLineRun,
  kincsvadaszat: TreasureMap,
  sudoku: SudokuGrid,
  'hanoi-tower': Hanoi,
  'snake-game': Snake,
  'tower-builder': Tower,
  coloring: Coloring,
  'memory-game': MemoryCards,
  'color-sequence-game': ColorSequence,
  'chess-game': Chess,
  'torpedo-game': Torpedo,
};

/** A játék mini-ábrája, vagy null, ha még nincs hozzá rajz (ilyenkor a játék ikonja látszik). */
export function gameFigure(gameId: string): React.ReactNode {
  const Figure = FIGURES[gameId];
  return Figure ? <Figure /> : null;
}
