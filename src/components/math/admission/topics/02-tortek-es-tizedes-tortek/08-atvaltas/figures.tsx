/** 2.8 Átváltás, véges és szakaszos tizedes törtek – altéma-specifikus SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';

// ─────────────────────────────────────────────────────────────
// 1. ConvertFlow – 3 lépéses átváltási lánc (tört ↔ 10/100/1000 ↔ tizedes)
// ─────────────────────────────────────────────────────────────

export function ConvertFlow({
  step1,
  arrow1,
  step2,
  arrow2,
  step3,
}: {
  step1: string;
  arrow1: string;
  step2: string;
  arrow2: string;
  step3: string;
}) {
  const width = 410;
  const height = 74;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Átváltási lépések" style={{ maxWidth: 440 }}>
      <defs>
        <marker id="cf-arr" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
          <path d="M 0 0.6 L 6 3 L 0 5.4 Z" fill={PURPLE} />
        </marker>
      </defs>

      <rect x={8} y={20} width={88} height={36} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.6} />
      <text x={52} y={43} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>{step1}</text>

      <line x1={100} y1={38} x2={146} y2={38} stroke={PURPLE} strokeWidth={2} markerEnd="url(#cf-arr)" />
      <text x={123} y={28} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>{arrow1}</text>

      <rect x={152} y={20} width={104} height={36} rx={8} fill="#eef2ff" stroke={INDIGO} strokeWidth={1.6} />
      <text x={204} y={43} textAnchor="middle" fontSize={15} fontWeight={800} fill={INDIGO}>{step2}</text>

      <line x1={260} y1={38} x2={306} y2={38} stroke={PURPLE} strokeWidth={2} markerEnd="url(#cf-arr)" />
      <text x={283} y={28} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>{arrow2}</text>

      <rect x={312} y={20} width={90} height={36} rx={8} fill="#f5f3ff" stroke={PURPLE} strokeWidth={1.8} />
      <text x={357} y={43} textAnchor="middle" fontSize={15} fontWeight={800} fill={step3.includes('?') ? ROSE : PURPLE}>{step3}</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. RepeatingDigits – végtelen szakaszos tizedes tört ismétlődő blokkjai
// ─────────────────────────────────────────────────────────────

export function RepeatingDigits({
  prefix,
  period,
  repeats = 3,
  caption,
}: {
  /** Pl. '0,' vagy '0,1' */
  prefix: string;
  /** Pl. '3' vagy '27' vagy '142857' */
  period: string;
  repeats?: number;
  caption?: string;
}) {
  const preW = prefix.length * 13 + 12;
  const blkW = period.length * 14 + 14;
  const gap = 6;
  const width = 16 + preW + repeats * (blkW + gap) + 34;
  const height = caption ? 74 : 52;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Végtelen szakaszos tizedes tört" style={{ maxWidth: Math.min(440, width * 1.15) }}>
      <text x={12 + preW / 2} y={32} textAnchor="middle" fontSize={19} fontWeight={800} fill={SLATE}>
        {prefix}
      </text>

      {Array.from({ length: repeats }, (_, i) => {
        const x = 14 + preW + i * (blkW + gap);
        const isFirst = i === 0;
        return (
          <g key={i}>
            <rect
              x={x}
              y={10}
              width={blkW}
              height={32}
              rx={6}
              fill={isFirst ? '#ffe4e6' : '#f5f3ff'}
              stroke={isFirst ? ROSE : PURPLE}
              strokeWidth={1.6}
            />
            <text x={x + blkW / 2} y={32} textAnchor="middle" fontSize={18} fontWeight={800} fill={isFirst ? ROSE : PURPLE}>
              {period}
            </text>
          </g>
        );
      })}

      <text x={14 + preW + repeats * (blkW + gap) + 12} y={32} textAnchor="middle" fontSize={19} fontWeight={800} fill={MUTED}>
        …
      </text>

      {caption && (
        <text x={width / 2} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
          {caption}
        </text>
      )}
    </svg>
  );
}
