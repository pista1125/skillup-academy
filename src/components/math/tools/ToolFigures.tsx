import React from 'react';

/**
 * Az Eszköztár indítókártyáinak fejlécébe kerülő mini-ábrák.
 * Egységes stílus: 120×72-es vászon, fehér, vastag vonalak a kártya színátmenetén,
 * belül sötétebb árnyalat csak ott, ahol fehér alapon kell olvashatónak lennie.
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

const NumberLine = () => (
  <Frame label="Ugrások a számegyenesen">
    <line x1={8} y1={52} x2={112} y2={52} {...line} />
    {Array.from({ length: 9 }, (_, i) => (
      <line key={i} x1={8 + 13 * i} y1={47} x2={8 + 13 * i} y2={57} {...line} strokeWidth={2} />
    ))}
    <path d="M34 48 Q47 22 60 48" {...line} strokeWidth={2.5} />
    <path d="M60 48 Q73 22 86 48" {...line} strokeWidth={2.5} />
    <polyline points="80,43 86,48 87,41" {...line} strokeWidth={2.5} />
    <polyline points="54,43 60,48 61,41" {...line} strokeWidth={2.5} />
    <text x={47} y={22} {...txt(10)}>+2</text>
    <text x={73} y={22} {...txt(10)}>+2</text>
    <circle cx={34} cy={52} r={3.5} fill={W} />
    <circle cx={86} cy={52} r={4.5} fill={W} />
    <text x={34} y={69} {...txt(9)}>−1</text>
    <text x={86} y={69} {...txt(9)}>3</text>
  </Frame>
);

const DebtAsset = () => (
  <Frame label="Piros és kék korongok, nullapár">
    <rect x={10} y={11} width={24} height={52} rx={12} fill="none" stroke={W} strokeWidth={2} strokeDasharray="4 3" />
    {[22, 44, 66].map((x) => (
      <g key={x}>
        <circle cx={x} cy={24} r={9} fill={W} />
        <text x={x} y={28.5} {...txt(13, '#dc2626')}>+</text>
      </g>
    ))}
    {[22, 44].map((x) => (
      <g key={x}>
        <circle cx={x} cy={50} r={9} fill="#1e3a8a" stroke={W} strokeWidth={2} />
        <text x={x} y={54.5} {...txt(13)}>−</text>
      </g>
    ))}
    <text x={96} y={42} {...txt(15)}>= +1</text>
  </Frame>
);

const DienesAddition = () => (
  <Frame label="Dienes-blokkok: százas, tízesek, egyesek">
    <rect x={8} y={12} width={34} height={34} rx={2} fill={W90} />
    {[1, 2, 3].map((i) => (
      <g key={i} stroke="rgba(6,95,70,0.35)" strokeWidth={1}>
        <line x1={8 + 8.5 * i} y1={12} x2={8 + 8.5 * i} y2={46} />
        <line x1={8} y1={12 + 8.5 * i} x2={42} y2={12 + 8.5 * i} />
      </g>
    ))}
    {[50, 59, 68].map((x) => (
      <g key={x}>
        <rect x={x} y={12} width={6} height={34} rx={1.5} fill={W90} />
        {[1, 2, 3].map((i) => (
          <line key={i} x1={x} y1={12 + 8.5 * i} x2={x + 6} y2={12 + 8.5 * i} stroke="rgba(6,95,70,0.35)" strokeWidth={1} />
        ))}
      </g>
    ))}
    {[[82, 30], [91, 30], [82, 39], [91, 39]].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width={7} height={7} rx={1.5} fill={W90} />
    ))}
    <text x={25} y={62} {...txt(11)}>1</text>
    <text x={62} y={62} {...txt(11)}>3</text>
    <text x={89} y={62} {...txt(11)}>4</text>
  </Frame>
);

const DienesDivision = () => (
  <Frame label="12 elem szétosztása 3 csoportba">
    {[22, 60, 98].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={30} r={16} fill={W35} stroke={W} strokeWidth={2} strokeDasharray="4 3" />
        {[[-8, -8], [1, -8], [-8, 1], [1, 1]].map(([dx, dy]) => (
          <rect key={`${dx}${dy}`} x={cx + dx} y={30 + dy} width={7} height={7} rx={1.5} fill={W} />
        ))}
      </g>
    ))}
    <text x={60} y={66} {...txt(11)}>12 : 3 = 4</text>
  </Frame>
);

const DecimalDiscs = () => (
  <Frame label="Helyiérték-korongok: 1; 0,1; 0,01">
    <line x1={42} y1={8} x2={42} y2={64} stroke={W60} strokeWidth={1.5} strokeDasharray="3 3" />
    <line x1={76} y1={8} x2={76} y2={64} stroke={W60} strokeWidth={1.5} strokeDasharray="3 3" />
    <circle cx={22} cy={36} r={15} fill={W} />
    <text x={22} y={41} {...txt(14, '#92400e')}>1</text>
    {[25, 48].map((y) => (
      <g key={y}>
        <circle cx={59} cy={y} r={10.5} fill={W} />
        <text x={59} y={y + 3.5} {...txt(9, '#92400e')}>0,1</text>
      </g>
    ))}
    {[18, 36, 54].map((y) => (
      <g key={y}>
        <circle cx={96} cy={y} r={8.5} fill={W} />
        <text x={96} y={y + 2.5} {...txt(6.5, '#92400e')}>0,01</text>
      </g>
    ))}
  </Frame>
);

const LongDivision = () => {
  const c = [20, 29, 38];
  const d = (x: number, y: number, s: string) => <text x={x} y={y} {...txt(13)}>{s}</text>;
  return (
    <Frame label="Írásbeli osztás: 936 : 4 = 234">
      {d(c[0], 16, '9')}{d(c[1], 16, '3')}{d(c[2], 16, '6')}
      <text x={47} y={16} {...txt(13)} textAnchor="start">: 4 = 234</text>
      {d(c[0], 33, '1')}{d(c[1], 33, '3')}
      {d(c[1], 50, '1')}{d(c[2], 50, '6')}
      {d(c[2], 67, '0')}
    </Frame>
  );
};

const Divisibility = () => {
  const rows = [
    { y: 10, label: '2-vel', ok: true },
    { y: 28, label: '3-mal', ok: true },
    { y: 46, label: '5-tel', ok: false },
  ];
  return (
    <Frame label="A 36 oszthatósága">
      <text x={26} y={46} {...txt(24)}>36</text>
      {rows.map((r) => (
        <g key={r.y}>
          <rect x={54} y={r.y} width={58} height={15} rx={7.5} fill={r.ok ? W90 : W35} />
          <text x={62} y={r.y + 10.5} {...txt(9, r.ok ? INK : W)} textAnchor="start">{r.label}</text>
          {r.ok ? (
            <path d={`M95 ${r.y + 7.5} l3.5 3.5 l7 -7`} stroke="#059669" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d={`M97 ${r.y + 4} l7 7 M104 ${r.y + 4} l-7 7`} stroke={W} strokeWidth={2.5} strokeLinecap="round" />
          )}
        </g>
      ))}
    </Frame>
  );
};

const DecimalShifter = () => (
  <Frame label="A tizedesvessző eltolása tízzel szorzáskor">
    <text x={28} y={32} {...txt(19)}>3,45</text>
    <text x={92} y={32} {...txt(19)}>34,5</text>
    <path d="M28 40 Q60 60 88 40" {...line} strokeWidth={2.5} />
    <polyline points="81,38 88,40 86,47" {...line} strokeWidth={2.5} />
    <text x={60} y={69} {...txt(11)}>· 10</text>
  </Frame>
);

const FractionCircle = () => (
  <Frame label="Háromnegyed rész">
    {[
      'M34 36 L34 12 A24 24 0 0 1 58 36 Z',
      'M34 36 L58 36 A24 24 0 0 1 34 60 Z',
      'M34 36 L34 60 A24 24 0 0 1 10 36 Z',
    ].map((d) => (
      <path key={d} d={d} fill={W} stroke="#c2410c" strokeWidth={1.5} strokeLinejoin="round" />
    ))}
    <path d="M34 36 L10 36 A24 24 0 0 1 34 12 Z" fill={W35} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
    <text x={88} y={30} {...txt(18)}>3</text>
    <line x1={78} y1={36} x2={98} y2={36} {...line} />
    <text x={88} y={56} {...txt(18)}>4</text>
  </Frame>
);

const PercentBar = () => (
  <Frame label="Százalékszalag: 25%">
    <rect x={10} y={26} width={100} height={16} rx={4} fill={W35} stroke={W} strokeWidth={2} />
    <rect x={10} y={26} width={25} height={16} rx={4} fill={W} />
    {[35, 60, 85].map((x) => (
      <line key={x} x1={x} y1={26} x2={x} y2={42} stroke={W} strokeWidth={1.5} strokeDasharray="2 2" />
    ))}
    <text x={22.5} y={19} {...txt(11)}>25%</text>
    <path d="M10 50 L10 54 L110 54 L110 50" {...line} strokeWidth={2} />
    <text x={60} y={68} {...txt(11)}>100%</text>
  </Frame>
);

const AlgebraCloud = () => (
  <Frame label="Felhő: 2(x+3)">
    <path
      d="M30 56 A13 13 0 0 1 31 30 A18 18 0 0 1 65 21 A15 15 0 0 1 91 30 A13 13 0 0 1 91 56 Z"
      fill={W90}
    />
    <text x={61} y={47} {...txt(15, '#4338ca')}>2(x+3)</text>
  </Frame>
);

const AreaModel = () => (
  <Frame label="(a+b)² területmodellje">
    <rect x={34} y={6} width={36} height={36} fill={W90} />
    <rect x={70} y={6} width={20} height={36} fill={W60} />
    <rect x={34} y={42} width={36} height={20} fill={W60} />
    <rect x={70} y={42} width={20} height={20} fill={W35} />
    <rect x={34} y={6} width={56} height={56} fill="none" stroke={W} strokeWidth={2.5} />
    <text x={52} y={28} {...txt(12, '#6d28d9')}>a²</text>
    <text x={80} y={28} {...txt(10, '#6d28d9')}>ab</text>
    <text x={52} y={56} {...txt(10, '#6d28d9')}>ab</text>
    <text x={80} y={56} {...txt(10)}>b²</text>
    <text x={26} y={28} {...txt(11)}>a</text>
    <text x={26} y={56} {...txt(11)}>b</text>
  </Frame>
);

const BarEquation = () => (
  <Frame label="Szalagos egyenlet: x + x + 5 = 17">
    <rect x={10} y={12} width={30} height={20} rx={3} fill={W90} />
    <rect x={40} y={12} width={30} height={20} rx={3} fill={W90} />
    <rect x={70} y={12} width={40} height={20} rx={3} fill={W60} />
    <line x1={40} y1={12} x2={40} y2={32} stroke="#9333ea" strokeWidth={1.5} />
    <line x1={70} y1={12} x2={70} y2={32} stroke="#9333ea" strokeWidth={1.5} />
    <text x={25} y={27} {...txt(13, '#7e22ce')}>x</text>
    <text x={55} y={27} {...txt(13, '#7e22ce')}>x</text>
    <text x={90} y={27} {...txt(13, '#7e22ce')}>5</text>
    <rect x={10} y={40} width={100} height={20} rx={3} fill={W35} stroke={W} strokeWidth={2} />
    <text x={60} y={55} {...txt(13)}>17</text>
  </Frame>
);

const Balance = () => (
  <Frame label="Mérleg: x + 2 = 5">
    <path d="M60 18 L52 64 L68 64 Z" fill={W} />
    <line x1={22} y1={18} x2={98} y2={18} {...line} />
    <circle cx={60} cy={18} r={3.5} fill={W} />
    <path d="M22 18 L8 44 M22 18 L36 44 M98 18 L84 44 M98 18 L112 44" stroke={W} strokeWidth={1.5} />
    <path d="M6 44 L38 44 Q22 56 6 44 Z" fill={W} />
    <path d="M82 44 L114 44 Q98 56 82 44 Z" fill={W} />
    <rect x={11} y={31} width={13} height={13} rx={2} fill={W} stroke="#6d28d9" strokeWidth={1.5} />
    <text x={17.5} y={41.5} {...txt(10, '#6d28d9')}>x</text>
    <circle cx={29} cy={39} r={4.5} fill="#fbbf24" />
    <circle cx={33} cy={31} r={4.5} fill="#fbbf24" />
    {[[90, 39], [99, 39], [108, 39], [94.5, 31], [103.5, 31]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={4.5} fill="#fbbf24" />
    ))}
  </Frame>
);

const Calculator = () => (
  <Frame label="Iskolai számológép">
    <rect x={36} y={3} width={48} height={66} rx={7} fill={W} />
    <rect x={42} y={9} width={36} height={16} rx={2.5} fill="#1e3a8a" />
    <text x={45} y={16} fontSize={6} fill="#bfdbfe" fontWeight={700}>sin 30</text>
    <text x={75} y={23} fontSize={8} fill={W} fontWeight={800} textAnchor="end">0,5</text>
    {Array.from({ length: 12 }, (_, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      return (
        <rect
          key={i}
          x={42 + col * 9.5}
          y={31 + row * 12}
          width={7.5}
          height={8}
          rx={1.5}
          fill={i === 11 ? '#f59e0b' : '#3b82f6'}
          opacity={i === 11 ? 1 : 0.55}
        />
      );
    })}
  </Frame>
);

const GeometryHub = () => (
  <Frame label="Síkidomok és testek">
    <path d="M8 60 L26 14 L46 60 Z" fill={W90} />
    <circle cx={62} cy={46} r={14} fill={W35} stroke={W} strokeWidth={2.5} />
    <g stroke="#047857" strokeWidth={1.5} strokeLinejoin="round">
      <path d="M84 30 L94 20 L114 20 L104 30 Z" fill={W60} />
      <path d="M104 30 L114 20 L114 42 L104 52 Z" fill={W35} />
      <rect x={84} y={30} width={20} height={22} fill={W} />
    </g>
  </Frame>
);

const PerimeterArea = () => (
  <Frame label="Alakzat területe egységnégyzetekkel">
    <path d="M30 20 L70 20 L70 40 L90 40 L90 60 L30 60 Z" fill={W90} />
    {Array.from({ length: 9 }, (_, i) => (
      <line key={`v${i}`} x1={20 + 10 * i} y1={10} x2={20 + 10 * i} y2={60} stroke="rgba(21,128,61,0.45)" strokeWidth={1} />
    ))}
    {Array.from({ length: 6 }, (_, i) => (
      <line key={`h${i}`} x1={20} y1={10 + 10 * i} x2={100} y2={10 + 10 * i} stroke="rgba(21,128,61,0.45)" strokeWidth={1} />
    ))}
    <path d="M30 20 L70 20 L70 40 L90 40 L90 60 L30 60 Z" fill="none" stroke="#14532d" strokeWidth={2.5} strokeDasharray="5 3" strokeLinejoin="round" />
  </Frame>
);

const VolumeNet = () => {
  const s = 11;
  const cells = [[8, 31], [19, 31], [30, 31], [41, 31], [19, 20], [19, 42]];
  return (
    <Frame label="Kocka hálója és a kocka">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={s} height={s} fill={W90} stroke="#1e40af" strokeWidth={1.2} />
      ))}
      <path d="M58 37 L68 37" {...line} strokeWidth={2.5} />
      <polyline points="64,33 68,37 64,41" {...line} strokeWidth={2.5} />
      <g stroke="#1e40af" strokeWidth={1.5} strokeLinejoin="round">
        <path d="M76 28 L86 18 L110 18 L100 28 Z" fill={W60} />
        <path d="M100 28 L110 18 L110 42 L100 52 Z" fill={W35} />
        <rect x={76} y={28} width={24} height={24} fill={W} />
      </g>
    </Frame>
  );
};

const Construction = () => (
  <Frame label="Szakaszfelező merőleges szerkesztése">
    <line x1={60} y1={8} x2={60} y2={66} stroke={W} strokeWidth={2} strokeDasharray="4 3" />
    <line x1={20} y1={54} x2={100} y2={54} {...line} />
    <path d="M65.4 33 A50 50 0 0 0 52.9 16.4" {...line} strokeWidth={2} />
    <path d="M54.6 33 A50 50 0 0 1 67.1 16.4" {...line} strokeWidth={2} />
    {/* derékszög: negyedkörív + pont */}
    <path d="M68 54 A8 8 0 0 0 60 46" {...line} strokeWidth={1.8} />
    <circle cx={62.9} cy={51.1} r={1.4} fill={W} />
    <circle cx={20} cy={54} r={3.5} fill={W} />
    <circle cx={100} cy={54} r={3.5} fill={W} />
    <circle cx={60} cy={24} r={2.5} fill={W} />
    <text x={20} y={68} {...txt(9)}>A</text>
    <text x={100} y={68} {...txt(9)}>B</text>
  </Frame>
);

const Symmetry = () => (
  <Frame label="Tengelyes tükrözés">
    <line x1={60} y1={4} x2={60} y2={68} stroke={W} strokeWidth={2} strokeDasharray="5 3" />
    {[[36, 20, 84, 20], [20, 56, 100, 56], [44, 56, 76, 56]].map(([x1, y1, x2, y2]) => (
      <line key={`${x1}${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={W60} strokeWidth={1.2} strokeDasharray="2 3" />
    ))}
    <path d="M20 56 L44 56 L36 20 Z" fill={W90} stroke={W} strokeWidth={2} strokeLinejoin="round" />
    <path d="M100 56 L76 56 L84 20 Z" fill={W35} stroke={W} strokeWidth={2} strokeLinejoin="round" />
  </Frame>
);

const Ruler = () => (
  <Frame label="Vonalzó centiméterekkel">
    <text x={60} y={16} {...txt(11)}>1 cm = 10 mm</text>
    <rect x={8} y={26} width={104} height={26} rx={3} fill={W90} />
    {Array.from({ length: 25 }, (_, i) => (
      <line
        key={i}
        x1={12 + 4 * i}
        y1={26}
        x2={12 + 4 * i}
        y2={26 + (i % 5 === 0 ? 11 : 6)}
        stroke="#0f766e"
        strokeWidth={i % 5 === 0 ? 1.6 : 1}
      />
    ))}
    {[0, 1, 2, 3, 4].map((k) => (
      <text key={k} x={12 + 20 * k} y={47} {...txt(7.5, '#0f766e')}>{k}</text>
    ))}
  </Frame>
);

const Capacity = () => (
  <Frame label="Mérőhenger és edény folyadékkal">
    <rect x={30} y={8} width={24} height={58} rx={3} fill={W35} stroke={W} strokeWidth={2.5} />
    <rect x={32.5} y={34} width={19} height={29.5} rx={1.5} fill={W90} />
    {[18, 26, 34, 42, 50, 58].map((y) => (
      <line key={y} x1={30} y1={y} x2={y % 16 === 2 ? 40 : 36} y2={y} stroke="#0e7490" strokeWidth={1.2} />
    ))}
    <path d="M72 50 L74 64 L102 64 L104 50 Z" fill={W90} />
    <path d="M70 30 L74 64 L102 64 L106 30" {...line} />
    <text x={88} y={22} {...txt(10)}>1 l = 10 dl</text>
  </Frame>
);

const Clock = () => (
  <Frame label="Számlapos óra 10:10-kor">
    <circle cx={60} cy={36} r={29} fill={W} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      const inner = i % 3 === 0 ? 20 : 23;
      return (
        <line
          key={i}
          x1={60 + inner * Math.sin(a)}
          y1={36 - inner * Math.cos(a)}
          x2={60 + 26 * Math.sin(a)}
          y2={36 - 26 * Math.cos(a)}
          stroke="#b45309"
          strokeWidth={i % 3 === 0 ? 2.2 : 1.2}
          strokeLinecap="round"
        />
      );
    })}
    <line x1={60} y1={36} x2={48.7} y2={29.5} stroke="#78350f" strokeWidth={3.2} strokeLinecap="round" />
    <line x1={60} y1={36} x2={77.3} y2={26} stroke="#78350f" strokeWidth={2.2} strokeLinecap="round" />
    <circle cx={60} cy={36} r={2.6} fill="#78350f" />
  </Frame>
);

const Money = () => (
  <Frame label="Forint bankjegy és érmék">
    <rect x={6} y={12} width={62} height={34} rx={3} fill={W90} />
    <rect x={10} y={16} width={54} height={26} rx={2} fill="none" stroke="#d97706" strokeWidth={1.2} />
    <circle cx={22} cy={29} r={7} fill="none" stroke="#d97706" strokeWidth={1.5} />
    <text x={46} y={33} {...txt(11, '#92400e')}>1000</text>
    {[
      { cx: 84, cy: 48, r: 14, v: '100', f: 8.5 },
      { cx: 105, cy: 28, r: 11, v: '50', f: 8 },
      { cx: 106, cy: 58, r: 9, v: '20', f: 7 },
    ].map((c) => (
      <g key={c.v}>
        <circle cx={c.cx} cy={c.cy} r={c.r} fill={W} stroke="#d97706" strokeWidth={2} />
        <text x={c.cx} y={c.cy + c.f / 3} {...txt(c.f, '#92400e')}>{c.v}</text>
      </g>
    ))}
  </Frame>
);

const Worksheet = () => (
  <Frame label="Fekvő feladatlap és stopper">
    <rect x={10} y={10} width={76} height={52} rx={3} fill={W} />
    {[18, 28, 38, 48].map((y) =>
      [16, 50].map((x) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={6} height={6} rx={1} fill="none" stroke="#059669" strokeWidth={1.2} />
          <rect x={x + 9} y={y + 1.5} width={20} height={3} rx={1.5} fill="#10b981" opacity={0.55} />
        </g>
      ))
    )}
    <circle cx={96} cy={46} r={15} fill={W} stroke="#047857" strokeWidth={2.5} />
    <rect x={93} y={26} width={6} height={5} rx={1} fill={W} stroke="#047857" strokeWidth={1.5} />
    <line x1={96} y1={46} x2={96} y2={36} stroke="#047857" strokeWidth={2.2} strokeLinecap="round" />
    <line x1={96} y1={46} x2={103} y2={46} stroke="#047857" strokeWidth={2.2} strokeLinecap="round" />
  </Frame>
);

const Matching = () => {
  const left = ['3·4', '9+1', '2·3'];
  const right = ['10', '6', '12'];
  const ys = [16, 36, 56];
  return (
    <Frame label="Párosító feladat">
      {[[16, 56], [36, 16], [56, 36]].map(([a, b]) => (
        <g key={a}>
          <line x1={40} y1={a} x2={80} y2={b} {...line} strokeWidth={2.2} />
          <circle cx={40} cy={a} r={2.5} fill={W} />
          <circle cx={80} cy={b} r={2.5} fill={W} />
        </g>
      ))}
      {ys.map((y, i) => (
        <g key={y}>
          <rect x={8} y={y - 7} width={30} height={14} rx={3} fill={W90} />
          <text x={23} y={y + 3.5} {...txt(9, '#1d4ed8')}>{left[i]}</text>
          <rect x={82} y={y - 7} width={30} height={14} rx={3} fill={W90} />
          <text x={97} y={y + 3.5} {...txt(9, '#1d4ed8')}>{right[i]}</text>
        </g>
      ))}
    </Frame>
  );
};

const Toto = () => {
  const cols = [72, 84, 96];
  const picks = [0, 2, 1, 0];
  return (
    <Frame label="Totószelvény">
      <rect x={14} y={4} width={92} height={64} rx={4} fill={W} />
      {['1', '2', 'X'].map((l, i) => (
        <text key={l} x={cols[i] + 3.5} y={14} {...txt(8, '#9a3412')}>{l}</text>
      ))}
      {[22, 33, 44, 55].map((y, r) => (
        <g key={y}>
          <rect x={20} y={y + 2} width={40} height={3} rx={1.5} fill="#f59e0b" opacity={0.6} />
          {cols.map((x, c) => (
            <rect
              key={x}
              x={x}
              y={y}
              width={7}
              height={7}
              rx={1}
              fill={picks[r] === c ? '#ea580c' : 'none'}
              stroke="#ea580c"
              strokeWidth={1.2}
            />
          ))}
        </g>
      ))}
    </Frame>
  );
};

const Crossword = () => {
  const s = 13;
  const cells: [number, number, string][] = [
    [28, 24, 'T'], [41, 24, 'Ö'], [54, 24, 'R'], [67, 24, 'T'],
    [41, 11, 'K'], [41, 37, 'R'],
    [67, 37, 'Í'], [67, 50, 'Z'],
  ];
  return (
    <Frame label="Keresztrejtvény">
      {cells.map(([x, y, l]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={s} height={s} fill={W} stroke="#6d28d9" strokeWidth={1.2} />
          <text x={x + s / 2} y={y + 9.5} {...txt(8.5, '#5b21b6')}>{l}</text>
        </g>
      ))}
    </Frame>
  );
};

const WordSearch = () => {
  const rows = ['KÖRABT', 'EGYENL', 'XSZÖGM', 'PITÚZR'];
  return (
    <Frame label="Szókereső háló">
      <rect x={20} y={8} width={80} height={56} rx={4} fill={W} />
      <rect x={35} y={35.5} width={50} height={13} rx={6.5} fill="rgba(99,102,241,0.22)" stroke="#4f46e5" strokeWidth={1.5} />
      {rows.map((row, r) =>
        row.split('').map((ch, c) => (
          <text key={`${r}-${c}`} x={30 + 12 * c} y={21 + 12 * r} {...txt(8, r === 2 && c >= 1 && c <= 4 ? '#3730a3' : '#64748b')}>
            {ch}
          </text>
        ))
      )}
    </Frame>
  );
};

const Sudoku = () => {
  const digits: [number, number, string][] = [[0, 0, '5'], [2, 0, '8'], [1, 1, '3'], [2, 1, '4'], [0, 2, '1'], [2, 2, '9']];
  return (
    <Frame label="Sudoku-rács">
      <rect x={36} y={12} width={48} height={48} rx={2} fill={W} />
      {[1, 2].map((i) => (
        <g key={i} stroke="#0e7490" strokeWidth={1}>
          <line x1={36 + 16 * i} y1={12} x2={36 + 16 * i} y2={60} />
          <line x1={36} y1={12 + 16 * i} x2={84} y2={12 + 16 * i} />
        </g>
      ))}
      <rect x={36} y={12} width={48} height={48} rx={2} fill="none" stroke={W} strokeWidth={3} />
      {digits.map(([c, r, d]) => (
        <text key={`${c}-${r}`} x={44 + 16 * c} y={24.5 + 16 * r} {...txt(11, '#155e75')}>{d}</text>
      ))}
    </Frame>
  );
};

const Target = () => (
  <Frame label="Céltábla diákjelekkel">
    <circle cx={60} cy={36} r={30} fill={W} />
    <circle cx={60} cy={36} r={21} fill="#fda4af" />
    <circle cx={60} cy={36} r={12} fill={W} />
    <circle cx={60} cy={36} r={4.5} fill="#e11d48" />
    {[[52, 29], [67, 40], [57, 46], [73, 25], [46, 43], [63, 32]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} fill={INK} />
    ))}
  </Frame>
);

const Whiteboard = () => (
  <Frame label="Okostábla alakzatfelismeréssel">
    <rect x={6} y={8} width={94} height={54} rx={4} fill={W} />
    <path d="M18 38 C16 24 34 18 40 28 C46 38 34 48 24 45 C20 44 19 41 20 38" fill="none" stroke="#a855f7" strokeWidth={2} strokeDasharray="3 2" strokeLinecap="round" />
    <path d="M46 35 L56 35" stroke="#9333ea" strokeWidth={2} strokeLinecap="round" />
    <polyline points="53,32 56,35 53,38" fill="none" stroke="#9333ea" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={76} cy={35} r={13} fill="none" stroke="#7e22ce" strokeWidth={2.5} />
    <line x1={114} y1={66} x2={97} y2={49} stroke={W} strokeWidth={4} strokeLinecap="round" />
    <path d="M110 6 L112 12 L118 14 L112 16 L110 22 L108 16 L102 14 L108 12 Z" fill={W} />
  </Frame>
);

const FIGURES: Record<string, React.FC> = {
  'number-line': NumberLine,
  'debt-asset-model': DebtAsset,
  'manipulative-addition': DienesAddition,
  'manipulative-division': DienesDivision,
  'decimal-fractions': DecimalDiscs,
  'long-division': LongDivision,
  divisibility: Divisibility,
  'decimal-shifter': DecimalShifter,
  fractions: FractionCircle,
  percentages: PercentBar,
  'algebra-cloud': AlgebraCloud,
  algebra: AreaModel,
  'equation-solver': BarEquation,
  'equation-balance': Balance,
  'scientific-calculator': Calculator,
  geometry: GeometryHub,
  'perimeter-area': PerimeterArea,
  'volume-surface': VolumeNet,
  construction: Construction,
  'symmetry-construction': Symmetry,
  'unit-converter': Ruler,
  'capacity-converter': Capacity,
  'analog-clock': Clock,
  'money-calculation': Money,
  idokitolto: Worksheet,
  'matching-creator': Matching,
  'toto-maker': Toto,
  'puzzle-maker': Crossword,
  'word-search': WordSearch,
  'sudoku-generator': Sudoku,
  'student-feedback': Target,
  'smart-whiteboard': Whiteboard,
};

/** Az eszköz mini-ábrája, vagy null, ha még nincs hozzá rajz (ilyenkor az emoji marad). */
export function toolFigure(toolId: string): React.ReactNode {
  const Figure = FIGURES[toolId];
  return Figure ? <Figure /> : null;
}
