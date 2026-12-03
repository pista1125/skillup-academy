/** 2.5 Törtek szorzása és osztása – altéma-specifikus SVG-ábrák (a közösek: '../figures'). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ON = '#ddd6fe';
const ON2 = '#c7d2fe';
const OVERLAP = '#a78bfa';

// ─────────────────────────────────────────────────────────────
// 1. AreaMultiplyGrid – területmodell két tört szorzásához (a/b · c/d)
// ─────────────────────────────────────────────────────────────

export function AreaMultiplyGrid({
  a,
  b,
  c,
  d,
  captionText,
}: {
  a: number;
  b: number;
  c: number;
  d: number;
  captionText?: string;
}) {
  const S = 38;
  const padL = 46;
  const padT = 32;
  const width = padL + d * S + 18;
  const height = padT + b * S + (captionText ? 34 : 14);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Törtek szorzása területmodellel"
      style={{ maxWidth: Math.min(380, width * 1.15) }}
    >
      {/* Felső jelölés: c/d */}
      <text x={padL + (c * S) / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={800} fill={INDIGO}>
        {c}/{d}
      </text>
      {/* Bal jelölés: a/b */}
      <text x={padL - 10} y={padT + (a * S) / 2 + 5} textAnchor="end" fontSize={13} fontWeight={800} fill={PURPLE}>
        {a}/{b}
      </text>

      {Array.from({ length: b }, (_, r) =>
        Array.from({ length: d }, (_, col) => {
          const inA = r < a;
          const inC = col < c;
          const fill = inA && inC ? OVERLAP : inA ? ON : inC ? ON2 : '#ffffff';
          return (
            <rect
              key={`${r}-${col}`}
              x={padL + col * S}
              y={padT + r * S}
              width={S}
              height={S}
              fill={fill}
              stroke={SLATE}
              strokeWidth={1.3}
            />
          );
        }),
      )}

      {/* Kiemelt keret az átfedés körül */}
      <rect
        x={padL + 1}
        y={padT + 1}
        width={c * S - 2}
        height={a * S - 2}
        fill="none"
        stroke={ROSE}
        strokeWidth={2.5}
        rx={2}
      />

      {captionText && (
        <text x={padL + (d * S) / 2} y={padT + b * S + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
          {captionText}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. CrossCancelDiagram – keresztben egyszerűsítés szorzás előtt
// ─────────────────────────────────────────────────────────────

export function CrossCancelDiagram({
  n1,
  d1,
  n2,
  d2,
  n1New,
  d1New,
  n2New,
  d2New,
  resN,
  resD,
}: {
  n1: number;
  d1: number;
  n2: number;
  d2: number;
  n1New: number;
  d1New: number;
  n2New: number;
  d2New: number;
  resN: number | string;
  resD: number | string;
}) {
  const width = 340;
  const height = 114;
  const midY = 58;
  const x1 = 68;
  const x2 = 166;
  const x3 = 276;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Keresztben egyszerűsítés"
      style={{ maxWidth: 380 }}
    >
      {/* 1. tört */}
      <text x={x1} y={midY - 10} textAnchor="middle" fontSize={17} fontWeight={700} fill={MUTED}>
        {n1}
      </text>
      {n1New !== n1 && (
        <>
          <line x1={x1 - 14} y1={midY - 8} x2={x1 + 14} y2={midY - 24} stroke={ROSE} strokeWidth={2} />
          <text x={x1} y={midY - 32} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
            {n1New}
          </text>
        </>
      )}
      <line x1={x1 - 20} x2={x1 + 20} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2} />
      <text x={x1} y={midY + 21} textAnchor="middle" fontSize={17} fontWeight={700} fill={MUTED}>
        {d1}
      </text>
      {d1New !== d1 && (
        <>
          <line x1={x1 - 14} y1={midY + 23} x2={x1 + 14} y2={midY + 7} stroke={INDIGO} strokeWidth={2} />
          <text x={x1} y={midY + 42} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
            {d1New}
          </text>
        </>
      )}

      {/* Szorzópont */}
      <text x={(x1 + x2) / 2} y={midY + 5} textAnchor="middle" fontSize={22} fontWeight={800} fill={SLATE}>
        ·
      </text>

      {/* 2. tört */}
      <text x={x2} y={midY - 10} textAnchor="middle" fontSize={17} fontWeight={700} fill={MUTED}>
        {n2}
      </text>
      {n2New !== n2 && (
        <>
          <line x1={x2 - 14} y1={midY - 8} x2={x2 + 14} y2={midY - 24} stroke={INDIGO} strokeWidth={2} />
          <text x={x2} y={midY - 32} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
            {n2New}
          </text>
        </>
      )}
      <line x1={x2 - 20} x2={x2 + 20} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2} />
      <text x={x2} y={midY + 21} textAnchor="middle" fontSize={17} fontWeight={700} fill={MUTED}>
        {d2}
      </text>
      {d2New !== d2 && (
        <>
          <line x1={x2 - 14} y1={midY + 23} x2={x2 + 14} y2={midY + 7} stroke={ROSE} strokeWidth={2} />
          <text x={x2} y={midY + 42} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>
            {d2New}
          </text>
        </>
      )}

      {/* Egyenlőségjel */}
      <text x={(x2 + x3) / 2} y={midY + 6} textAnchor="middle" fontSize={20} fontWeight={800} fill={MUTED}>
        =
      </text>

      {/* Eredmény */}
      <text x={x3} y={midY - 10} textAnchor="middle" fontSize={18} fontWeight={800} fill={PURPLE}>
        {resN}
      </text>
      <line x1={x3 - 20} x2={x3 + 20} y1={midY} y2={midY} stroke={PURPLE} strokeWidth={2.2} />
      <text x={x3} y={midY + 22} textAnchor="middle" fontSize={18} fontWeight={800} fill={PURPLE}>
        {resD}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. ReciprocalFlip – osztás = szorzás a reciprokával
// ─────────────────────────────────────────────────────────────

export function ReciprocalFlip({
  a,
  b,
  c,
  d,
}: {
  a: number | string;
  b: number | string;
  c: number | string;
  d: number | string;
}) {
  const width = 340;
  const height = 96;
  const midY = 50;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Osztás reciprokával való szorzással"
      style={{ maxWidth: 370 }}
    >
      {/* Bal oldal: a/b : c/d */}
      <text x={44} y={midY - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>{a}</text>
      <line x1={28} x2={60} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2} />
      <text x={44} y={midY + 20} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>{b}</text>

      <text x={82} y={midY + 6} textAnchor="middle" fontSize={19} fontWeight={800} fill={ROSE}>:</text>

      <text x={118} y={midY - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill={INDIGO}>{c}</text>
      <line x1={102} x2={134} y1={midY} y2={midY} stroke={INDIGO} strokeWidth={2} />
      <text x={118} y={midY + 20} textAnchor="middle" fontSize={17} fontWeight={800} fill={INDIGO}>{d}</text>

      {/* = */}
      <text x={166} y={midY + 6} textAnchor="middle" fontSize={20} fontWeight={800} fill={MUTED}>=</text>

      {/* Jobb oldal: a/b · d/c */}
      <text x={212} y={midY - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>{a}</text>
      <line x1={196} x2={228} y1={midY} y2={midY} stroke={SLATE} strokeWidth={2} />
      <text x={212} y={midY + 20} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>{b}</text>

      <text x={250} y={midY + 6} textAnchor="middle" fontSize={22} fontWeight={800} fill={PURPLE}>·</text>

      <rect x={268} y={midY - 29} width={44} height={58} rx={8} fill="#f5f3ff" stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />
      <text x={290} y={midY - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill={PURPLE}>{d}</text>
      <line x1={276} x2={304} y1={midY} y2={midY} stroke={PURPLE} strokeWidth={2} />
      <text x={290} y={midY + 20} textAnchor="middle" fontSize={17} fontWeight={800} fill={PURPLE}>{c}</text>
      <text x={290} y={midY + 41} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>reciprok</text>
    </svg>
  );
}
