/** 2.9 Negatív törtek, összetett kifejezések – altéma-specifikus SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';

// ─────────────────────────────────────────────────────────────
// 1. OrderOfOpsLadder – a műveleti sorrend 4 lépcsője
// ─────────────────────────────────────────────────────────────

export function OrderOfOpsLadder() {
  const steps = [
    { num: '1.', title: 'Zárójelek', sub: '( ) → [ ] belülről kifelé', bg: '#fff1f2', stroke: ROSE, color: ROSE },
    { num: '2.', title: 'Hatványok', sub: '(−a/b)² vs. −(a/b)²', bg: '#f5f3ff', stroke: PURPLE, color: PURPLE },
    { num: '3.', title: 'Szorzás és osztás', sub: 'balról jobbra, keresztben egyszerűsítve', bg: '#eef2ff', stroke: INDIGO, color: INDIGO },
    { num: '4.', title: 'Összeadás és kivonás', sub: 'balról jobbra, közös nevezővel', bg: '#f8fafc', stroke: SLATE, color: SLATE },
  ];
  const width = 410;
  const rowH = 38;
  const gap = 8;
  const height = 16 + steps.length * (rowH + gap);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Műveleti sorrend lépcsői" style={{ maxWidth: 440 }}>
      {steps.map((s, i) => {
        const y = 8 + i * (rowH + gap);
        return (
          <g key={s.num}>
            <rect x={10} y={y} width={width - 20} height={rowH} rx={8} fill={s.bg} stroke={s.stroke} strokeWidth={1.6} />
            <text x={28} y={y + 24} fontSize={14} fontWeight={800} fill={s.color}>
              {s.num}
            </text>
            <text x={52} y={y + 24} fontSize={13.5} fontWeight={800} fill={s.color}>
              {s.title}
            </text>
            <text x={width - 22} y={y + 23.5} textAnchor="end" fontSize={11.5} fontWeight={600} fill={MUTED}>
              {s.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. SignRulesGrid – előjelszabályok szorzásnál/osztásnál és hatványozásnál
// ─────────────────────────────────────────────────────────────

export function SignRulesGrid() {
  const width = 390;
  const height = 98;
  const cells = [
    { x: 10, y: 10, text: '(+) · (+) = +', bg: '#f5f3ff', color: PURPLE },
    { x: 200, y: 10, text: '(−) · (−) = +', bg: '#f5f3ff', color: PURPLE },
    { x: 10, y: 54, text: '(+) · (−) = −', bg: '#fff1f2', color: ROSE },
    { x: 200, y: 54, text: '(−) · (+) = −', bg: '#fff1f2', color: ROSE },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Előjelszabályok" style={{ maxWidth: 410 }}>
      {cells.map((c) => (
        <g key={c.text}>
          <rect x={c.x} y={c.y} width={180} height={34} rx={8} fill={c.bg} stroke={c.color} strokeWidth={1.5} />
          <text x={c.x + 90} y={c.y + 22} textAnchor="middle" fontSize={14} fontWeight={800} fill={c.color}>
            {c.text}
          </text>
        </g>
      ))}
    </svg>
  );
}
