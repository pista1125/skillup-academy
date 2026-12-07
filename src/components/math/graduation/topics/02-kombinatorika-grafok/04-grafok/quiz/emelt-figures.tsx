import React from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. 5 csúcsú gráf séta/út/körséta/kör azonosításához (élek: AB, BC, CD, DE, EA, BD, BE). */
export const EmeltWalkGraphFig: React.FC = () => {
  const nodes = [
    { id: 'A', x: 74, y: 98 },
    { id: 'B', x: 168, y: 46 },
    { id: 'C', x: 294, y: 54 },
    { id: 'D', x: 312, y: 146 },
    { id: 'E', x: 168, y: 154 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
    [1, 3],
    [1, 4],
  ];
  return (
    <svg
      viewBox="0 0 390 198"
      className="w-full max-w-md mx-auto"
      role="img"
      aria-label="5 csúcsú gráf A, B, C, D, E csúcsokkal és 7 éllel"
    >
      <rect x="6" y="6" width="378" height="186" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      {edges.map(([u, v], i) => (
        <line key={i} x1={nodes[u].x} y1={nodes[u].y} x2={nodes[v].x} y2={nodes[v].y} stroke={INDIGO} strokeWidth="2.3" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="13" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** 2. 5 csúcsú, 4 élű G gráf (AB, BC, BD, DE) a komplementer meghatározásához. */
export const EmeltComplementFig: React.FC = () => {
  const nodes = [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return {
      id: String.fromCharCode(65 + i),
      x: Math.round(190 + 64 * Math.cos(a)),
      y: Math.round(108 + 64 * Math.sin(a)),
    };
  });
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [1, 3],
    [3, 4],
  ];
  return (
    <svg
      viewBox="0 0 380 206"
      className="w-full max-w-sm mx-auto"
      role="img"
      aria-label="5 csúcsú, 4 élű G gráf A, B, C, D, E csúcsokkal"
    >
      <rect x="6" y="6" width="368" height="194" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="190" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        G gráf
      </text>
      {edges.map(([u, v], i) => (
        <line key={i} x1={nodes[u].x} y1={nodes[u].y} x2={nodes[v].x} y2={nodes[v].y} stroke={PURPLE} strokeWidth="2.5" />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="12" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
};

/** 3. Két 6 csúcsú, 7 élű gráf: C6 + átellenes átló (nincs háromszög) vs C6 + rövid átló (van háromszög). */
export const EmeltIsoPairFig: React.FC = () => {
  const hex = (cx: number, cy: number, r: number) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
      return { x: Math.round(cx + r * Math.cos(a)), y: Math.round(cy + r * Math.sin(a)) };
    });
  const g1 = hex(125, 114, 56);
  const g2 = hex(355, 114, 56);

  return (
    <svg
      viewBox="0 0 480 206"
      className="w-full max-w-lg mx-auto"
      role="img"
      aria-label="Két 6 csúcsú, 7 élű összefüggő gráf G1 és G2 egymás mellett, mindkettő fokszámsorozata 3,3,2,2,2,2"
    >
      <rect x="6" y="6" width="224" height="194" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="118" y="28" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        G₁
      </text>
      {g1.map((p, i) => (
        <line key={`g1-${i}`} x1={p.x} y1={p.y} x2={g1[(i + 1) % 6].x} y2={g1[(i + 1) % 6].y} stroke={PURPLE} strokeWidth="2.3" />
      ))}
      <line x1={g1[0].x} y1={g1[0].y} x2={g1[3].x} y2={g1[3].y} stroke={PURPLE} strokeWidth="2.3" />
      {g1.map((p, i) => (
        <circle key={`g1v-${i}`} cx={p.x} cy={p.y} r="7.5" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
      ))}

      <rect x="250" y="6" width="224" height="194" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="362" y="28" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INDIGO}>
        G₂
      </text>
      {g2.map((p, i) => (
        <line key={`g2-${i}`} x1={p.x} y1={p.y} x2={g2[(i + 1) % 6].x} y2={g2[(i + 1) % 6].y} stroke={INDIGO} strokeWidth="2.3" />
      ))}
      <line x1={g2[0].x} y1={g2[0].y} x2={g2[2].x} y2={g2[2].y} stroke={INDIGO} strokeWidth="2.3" />
      {g2.map((p, i) => (
        <circle key={`g2v-${i}`} cx={p.x} cy={p.y} r="7.5" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
      ))}
    </svg>
  );
};

/** 4. Két különálló háromszög (K3 ∪ K3) – komplementerének tulajdonságaihoz. */
export const EmeltDisjointTrianglesFig: React.FC = () => (
  <svg
    viewBox="0 0 380 184"
    className="w-full max-w-sm mx-auto"
    role="img"
    aria-label="6 csúcsú G gráf két különálló háromszögből"
  >
    <rect x="6" y="6" width="368" height="172" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <text x="190" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
      G gráf (6 csúcs)
    </text>
    <g stroke={INDIGO} strokeWidth="2.4">
      <line x1="106" y1="54" x2="62" y2="138" />
      <line x1="62" y1="138" x2="150" y2="138" />
      <line x1="150" y1="138" x2="106" y2="54" />
      <line x1="274" y1="54" x2="230" y2="138" />
      <line x1="230" y1="138" x2="318" y2="138" />
      <line x1="318" y1="138" x2="274" y2="54" />
    </g>
    {[
      [106, 54],
      [62, 138],
      [150, 138],
      [274, 54],
      [230, 138],
      [318, 138],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="9" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
    ))}
  </svg>
);

/** 5. 7 csúcsú, 6 élű, 2 komponensű gráf (háromszög + 4 csúcsú út). */
export const EmeltNotTreeFig: React.FC = () => (
  <svg
    viewBox="0 0 420 184"
    className="w-full max-w-md mx-auto"
    role="img"
    aria-label="7 csúcsú, 6 élű gráf egy háromszögből és egy 4 csúcsú útból"
  >
    <rect x="6" y="6" width="408" height="172" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
    <g stroke={PURPLE} strokeWidth="2.4">
      <line x1="94" y1="52" x2="54" y2="134" />
      <line x1="54" y1="134" x2="134" y2="134" />
      <line x1="134" y1="134" x2="94" y2="52" />
      <line x1="196" y1="126" x2="254" y2="68" />
      <line x1="254" y1="68" x2="312" y2="126" />
      <line x1="312" y1="126" x2="370" y2="68" />
    </g>
    {[
      { x: 94, y: 52, l: 'A' },
      { x: 54, y: 134, l: 'B' },
      { x: 134, y: 134, l: 'C' },
      { x: 196, y: 126, l: 'D' },
      { x: 254, y: 68, l: 'E' },
      { x: 312, y: 126, l: 'F' },
      { x: 370, y: 68, l: 'G' },
    ].map((v) => (
      <g key={v.l}>
        <circle cx={v.x} cy={v.y} r="11" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
        <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_PURPLE}>
          {v.l}
        </text>
      </g>
    ))}
    <text x="210" y="164" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      7 csúcs, 6 él
    </text>
  </svg>
);
