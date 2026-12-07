/** 1.2 Számhalmazok, intervallumok, számosság – emelt szintű kvíz ábrái (nem árulják el a megoldást). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

function fmt(v: number) {
  return String(v).replace('-', '−');
}

/** 1. Paraméteres intervallum mozgó ablakként egy rögzített A intervallum fölött. */
export function EmeltParamInterval({
  aFrom = 1,
  aTo = 5,
  paramLabel = 'Bₐ = [a; a + 2[',
  ariaLabel = 'Rögzített A intervallum és eltolható paraméteres B_a intervallum számegyenesen',
}: {
  aFrom?: number;
  aTo?: number;
  paramLabel?: string;
  ariaLabel?: string;
}) {
  const min = -2;
  const max = 8;
  const xStart = 34;
  const xEnd = 426;
  const axisY = 92;
  const xOf = (v: number) => xStart + ((v - min) / (max - min)) * (xEnd - xStart);

  const ticks: number[] = [];
  for (let t = min; t <= max; t++) ticks.push(t);

  return (
    <svg viewBox="0 0 460 124" role="img" aria-label={ariaLabel} style={{ maxWidth: 440 }}>
      {/* Rögzített A */}
      <text x={xOf((aFrom + aTo) / 2)} y={52} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={PURPLE}>
        A = [{fmt(aFrom)}; {fmt(aTo)}]
      </text>
      <line x1={xOf(aFrom)} y1={62} x2={xOf(aTo)} y2={62} stroke={PURPLE} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={xOf(aFrom)} cy={62} r={5} fill={PURPLE} stroke={PURPLE} strokeWidth={2} />
      <circle cx={xOf(aTo)} cy={62} r={5} fill={PURPLE} stroke={PURPLE} strokeWidth={2} />

      {/* Mozgó B_a vázlatosan (szaggatott keret) */}
      <rect x={xOf(2.4)} y={14} width={xOf(4.4) - xOf(2.4)} height={22} rx={6} fill="#fff1f2" stroke={ROSE} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={xOf(3.4)} y={29} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={ROSE}>
        {paramLabel}
      </text>
      <text x={xOf(1.6)} y={29} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        ←
      </text>
      <text x={xOf(5.2)} y={29} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        →
      </text>

      {/* Tengely */}
      <line x1={xStart - 14} y1={axisY} x2={xEnd + 14} y2={axisY} stroke={SLATE} strokeWidth={1.7} />
      <path d={`M ${xEnd + 16} ${axisY} l -8 -4 l 0 8 z`} fill={SLATE} />
      {ticks.map((t) => {
        const x = xOf(t);
        const hi = t === aFrom || t === aTo;
        return (
          <g key={t}>
            <line x1={x} y1={axisY - 4} x2={x} y2={axisY + 4} stroke={hi ? DARK_PURPLE : MUTED} strokeWidth={hi ? 2 : 1.2} />
            <text x={x} y={axisY + 20} textAnchor="middle" fontSize={12} fontWeight={hi ? 800 : 500} fill={hi ? DARK_PURPLE : MUTED}>
              {fmt(t)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Három intervallum (A, B, C) közös számegyenesen. */
export function EmeltThreeIntervals() {
  const min = -4;
  const max = 7;
  const xStart = 52;
  const xEnd = 432;
  const axisY = 114;
  const xOf = (v: number) => xStart + ((v - min) / (max - min)) * (xEnd - xStart);

  const ticks: number[] = [];
  for (let t = min; t <= max; t++) ticks.push(t);

  const items: { label: string; y: number; from: number; to: number; lc: boolean; rc: boolean; col: string }[] = [
    { label: 'A', y: 22, from: -3, to: 4, lc: true, rc: false, col: PURPLE },
    { label: 'B', y: 52, from: -1, to: 6, lc: false, rc: true, col: INDIGO },
    { label: 'C', y: 82, from: 1, to: 5, lc: true, rc: true, col: ROSE },
  ];

  const guides = [-3, -1, 1, 4, 5, 6];

  return (
    <svg viewBox="0 0 460 146" role="img" aria-label="Három intervallum (A, B, C) közös számegyenesen" style={{ maxWidth: 440 }}>
      {guides.map((g) => (
        <line key={g} x1={xOf(g)} y1={12} x2={xOf(g)} y2={axisY} stroke={GRID} strokeWidth={1.2} strokeDasharray="4 3" />
      ))}
      {items.map((it) => (
        <g key={it.label}>
          <text x={18} y={it.y + 5} fontSize={14} fontWeight={800} fill={it.col}>
            {it.label}
          </text>
          <line x1={xOf(it.from)} y1={it.y} x2={xOf(it.to)} y2={it.y} stroke={it.col} strokeWidth={4.2} strokeLinecap="round" />
          <circle cx={xOf(it.from)} cy={it.y} r={4.8} fill={it.lc ? it.col : '#ffffff'} stroke={it.col} strokeWidth={2.2} />
          <circle cx={xOf(it.to)} cy={it.y} r={4.8} fill={it.rc ? it.col : '#ffffff'} stroke={it.col} strokeWidth={2.2} />
        </g>
      ))}
      <line x1={xStart - 14} y1={axisY} x2={xEnd + 14} y2={axisY} stroke={SLATE} strokeWidth={1.7} />
      <path d={`M ${xEnd + 16} ${axisY} l -8 -4 l 0 8 z`} fill={SLATE} />
      {ticks.map((t) => {
        const x = xOf(t);
        const hi = guides.includes(t);
        return (
          <g key={t}>
            <line x1={x} y1={axisY - 4} x2={x} y2={axisY + 4} stroke={hi ? DARK_PURPLE : MUTED} strokeWidth={hi ? 2 : 1.2} />
            <text x={x} y={axisY + 20} textAnchor="middle" fontSize={12} fontWeight={hi ? 800 : 500} fill={hi ? DARK_PURPLE : MUTED}>
              {fmt(t)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 3. Bijekció-kártya: ℕ → ℤ megfeleltetés első 5 eleme + kérdőjel. */
export function EmeltBijectionCard() {
  const top = ['0', '1', '2', '3', '4', '…', '20'];
  const bot = ['0', '1', '−1', '2', '−2', '…', '?'];
  const x0 = 64;
  const step = 58;

  return (
    <svg viewBox="0 0 460 130" role="img" aria-label="Bijekció táblázat ℕ és ℤ között, a 20 képe kérdőjellel" style={{ maxWidth: 440 }}>
      <text x={16} y={38} fontSize={15} fontWeight={800} fill={PURPLE}>
        n ∈ ℕ
      </text>
      <text x={16} y={102} fontSize={15} fontWeight={800} fill={INDIGO}>
        g(n)
      </text>
      {top.map((t, i) => {
        const cx = x0 + i * step;
        const isDots = t === '…';
        const isQ = bot[i] === '?';
        return (
          <g key={i}>
            {!isDots ? (
              <>
                <rect x={cx - 19} y={18} width={38} height={28} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
                <text x={cx} y={37} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
                  {t}
                </text>
                <line x1={cx} y1={48} x2={cx} y2={78} stroke={isQ ? ROSE : MUTED} strokeWidth={1.6} />
                <path d={`M ${cx} 80 l -4 -6 l 8 0 z`} fill={isQ ? ROSE : MUTED} />
                <rect
                  x={cx - 19}
                  y={82}
                  width={38}
                  height={28}
                  rx={7}
                  fill={isQ ? '#fff1f2' : INDIGO_BG}
                  stroke={isQ ? ROSE : INDIGO}
                  strokeWidth={isQ ? 2 : 1.5}
                />
                <text x={cx} y={101} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={isQ ? ROSE : DARK_INDIGO}>
                  {bot[i]}
                </text>
              </>
            ) : (
              <>
                <text x={cx} y={37} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
                  …
                </text>
                <text x={cx} y={101} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
                  …
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** 4. Cantor átlós tizedesjegy-táblázat vázlata (kérdéshez, a megoldás nélkül). */
export function EmeltCantorDecimalSnippet() {
  const rows = [
    ['x₁ = 0,', '3', '7', '1', '8', '…'],
    ['x₂ = 0,', '5', '2', '9', '4', '…'],
    ['x₃ = 0,', '1', '0', '6', '2', '…'],
    ['x₄ = 0,', '8', '4', '5', '9', '…'],
  ];

  return (
    <svg viewBox="0 0 380 150" role="img" aria-label="Négy valós szám tizedestört-alakja kiemelt átlós számjegyekkel" style={{ maxWidth: 360 }}>
      <rect x={10} y={8} width={360} height={134} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      {rows.map((r, ri) => {
        const y = 38 + ri * 28;
        return (
          <g key={ri}>
            <text x={32} y={y} fontSize={15} fontWeight={700} fill={SLATE}>
              {r[0]}
            </text>
            {[1, 2, 3, 4].map((ci) => {
              const x = 114 + (ci - 1) * 44;
              const diag = ri + 1 === ci;
              return (
                <g key={ci}>
                  {diag && <rect x={x - 13} y={y - 17} width={26} height={24} rx={6} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} />}
                  <text x={x} y={y} textAnchor="middle" fontSize={15.5} fontWeight={diag ? 800 : 600} fill={diag ? ROSE : SLATE}>
                    {r[ci]}
                  </text>
                </g>
              );
            })}
            <text x={294} y={y} fontSize={15} fontWeight={600} fill={MUTED}>
              {r[5]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
