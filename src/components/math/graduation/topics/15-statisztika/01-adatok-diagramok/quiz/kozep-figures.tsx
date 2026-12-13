/** 15.1 Adatok, diagramok – középszintű gyakorló kvíz nem-spoileres SVG ábrái. */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LIGHT_GRAY = '#e2e8f0';

/** 1. Oszlopdiagram: 20 diák kedvenc színe (Kék 7, Zöld 5, Piros 6, Sárga 2). */
export function QuizKozepBarFigure() {
  const bars = [
    { label: 'Kék', v: 7, color: INDIGO },
    { label: 'Zöld', v: 5, color: EMERALD },
    { label: 'Piros', v: 6, color: ROSE },
    { label: 'Sárga', v: 2, color: AMBER },
  ];
  const baseY = 162;
  const scale = 16;

  return (
    <svg
      viewBox="0 0 320 192"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Oszlopdiagram egy osztály kedvenc színeiről: Kék 7, Zöld 5, Piros 6, Sárga 2 fő"
    >
      {[2, 4, 6, 8].map((v) => {
        const y = baseY - v * scale;
        return (
          <g key={v}>
            <line x1={42} y1={y} x2={298} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={36} y={y + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {v}
            </text>
          </g>
        );
      })}
      <line x1={42} y1={baseY} x2={300} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={42} y1={baseY} x2={42} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <text x={36} y={baseY + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
        0
      </text>

      {bars.map((b, i) => {
        const x = 60 + i * 60;
        const h = b.v * scale;
        return (
          <g key={b.label}>
            <rect x={x} y={baseY - h} width={38} height={h} rx={4} fill={b.color} fillOpacity={0.84} />
            <text x={x + 19} y={baseY - h - 5} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              {b.v}
            </text>
            <text x={x + 19} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Kördiagram: sportágak középponti szögekkel (108°, 90°, 72°, 90°). */
export function QuizKozepPieFigure() {
  const cx = 104;
  const cy = 96;
  const r = 72;

  const slices = [
    { label: 'Foci', deg: 108, start: -90, end: 18, color: INDIGO },
    { label: 'Kosár', deg: 90, start: 18, end: 108, color: EMERALD },
    { label: 'Röpi', deg: 72, start: 108, end: 180, color: AMBER },
    { label: 'Egyéb', deg: 90, start: 180, end: 270, color: ROSE },
  ];

  const polar = (deg: number, rad = r) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a) };
  };

  return (
    <svg
      viewBox="0 0 320 190"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kördiagram sportágakról középponti szögekkel: Foci 108 fok, Kosár 90 fok, Röpi 72 fok, Egyéb 90 fok"
    >
      {slices.map((s) => {
        const p1 = polar(s.start);
        const p2 = polar(s.end);
        const lp = polar((s.start + s.end) / 2, r * 0.58);
        return (
          <g key={s.label}>
            <path
              d={`M ${cx} ${cy} L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 0 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} Z`}
              fill={s.color}
              fillOpacity={0.82}
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text x={lp.x} y={lp.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
              {s.deg}°
            </text>
          </g>
        );
      })}

      {/* Jelmagyarázat */}
      <g transform="translate(196, 40)">
        {slices.map((s, idx) => (
          <g key={s.label} transform={`translate(0, ${idx * 28})`}>
            <rect x={0} y={0} width={13} height={13} rx={3} fill={s.color} fillOpacity={0.85} />
            <text x={20} y={11} fontSize={11.5} fontWeight={600} fill={SLATE}>
              {s.label} ({s.deg}°)
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** 3. Idősoros vonaldiagram: 5 napos napi látogatószám (H: 40, K: 55, Sze: 50, Cs: 80, P: 75). */
export function QuizKozepLineFigure() {
  const days = [
    { d: 'H', v: 40 },
    { d: 'K', v: 55 },
    { d: 'Sze', v: 50 },
    { d: 'Cs', v: 80 },
    { d: 'P', v: 75 },
  ];
  const x0 = 58;
  const dx = 56;
  const baseY = 160;
  const scale = 1.4; // 80 -> 112px

  const pts = days.map((item, i) => ({
    ...item,
    x: x0 + i * dx,
    y: baseY - item.v * scale,
  }));

  return (
    <svg
      viewBox="0 0 320 190"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Vonaldiagram egy kiállítás napi látogatószámáról hétfőtől péntekig: 40, 55, 50, 80, 75 fő"
    >
      {[20, 40, 60, 80].map((v) => {
        const y = baseY - v * scale;
        return (
          <g key={v}>
            <line x1={42} y1={y} x2={300} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={36} y={y + 4} textAnchor="end" fontSize={10} fill={MUTED}>
              {v}
            </text>
          </g>
        );
      })}
      <line x1={42} y1={baseY} x2={302} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={42} y1={baseY} x2={42} y2={26} stroke={SLATE} strokeWidth={1.5} />

      <polyline
        points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.3}
      />

      {pts.map((p) => (
        <g key={p.d}>
          <circle cx={p.x} cy={p.y} r={4} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
          <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
            {p.v}
          </text>
          <text x={p.x} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
            {p.d}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 4. Halmozott oszlopdiagram: 11.A és 11.B fiú/lány létszáma. */
export function QuizKozepStackedFigure() {
  const baseY = 160;
  const scale = 3.6; // 35 -> 126px
  // 11.A: fiúk 14 (0..14), lányok 16 (14..30)
  // 11.B: fiúk 18 (0..18), lányok 12 (18..30)
  return (
    <svg
      viewBox="0 0 320 192"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Halmozott oszlopdiagram a 11.A és 11.B osztályok fiú és lány létszámáról"
    >
      <rect x={88} y={8} width={11} height={11} rx={2} fill={INDIGO} fillOpacity={0.85} />
      <text x={104} y={18} fontSize={10.5} fontWeight={600} fill={SLATE}>
        Fiúk (alsó)
      </text>
      <rect x={182} y={8} width={11} height={11} rx={2} fill={ROSE} fillOpacity={0.82} />
      <text x={198} y={18} fontSize={10.5} fontWeight={600} fill={SLATE}>
        Lányok (felső)
      </text>

      {[10, 20, 30].map((v) => {
        const y = baseY - v * scale;
        return (
          <g key={v}>
            <line x1={46} y1={y} x2={292} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={40} y={y + 4} textAnchor="end" fontSize={10} fill={MUTED}>
              {v}
            </text>
          </g>
        );
      })}
      <line x1={46} y1={baseY} x2={294} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={46} y1={baseY} x2={46} y2={34} stroke={SLATE} strokeWidth={1.5} />

      {/* 11.A */}
      <rect x={86} y={baseY - 14 * scale} width={54} height={14 * scale} fill={INDIGO} fillOpacity={0.85} />
      <rect x={86} y={baseY - 30 * scale} width={54} height={16 * scale} fill={ROSE} fillOpacity={0.82} />
      <text x={113} y={baseY - 7 * scale + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        14
      </text>
      <text x={113} y={baseY - 30 * scale - 5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        össz: 30
      </text>
      <text x={113} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        11.A
      </text>

      {/* 11.B */}
      <rect x={188} y={baseY - 18 * scale} width={54} height={18 * scale} fill={INDIGO} fillOpacity={0.85} />
      <rect x={188} y={baseY - 30 * scale} width={54} height={12 * scale} fill={ROSE} fillOpacity={0.82} />
      <text x={215} y={baseY - 9 * scale + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        18
      </text>
      <text x={215} y={baseY - 30 * scale - 5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        össz: 30
      </text>
      <text x={215} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        11.B
      </text>
    </svg>
  );
}

/** 5. Levágott tengelyű félrevezető oszlopdiagram (90-től indul, A = 92, B = 98). */
export function QuizKozepTruncatedFigure() {
  const baseY = 160;
  // y-tengely 90-től 100-ig: 1 egység = 12 px
  return (
    <svg
      viewBox="0 0 320 192"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="90 százaléktól induló tengelyű oszlopdiagram, ahol A értéke 92 százalék és B értéke 98 százalék"
    >
      {[90, 92, 94, 96, 98, 100].map((v) => {
        const y = baseY - (v - 90) * 12;
        return (
          <g key={v}>
            <line x1={52} y1={y} x2={290} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={46} y={y + 4} textAnchor="end" fontSize={10} fill={MUTED}>
              {v}%
            </text>
          </g>
        );
      })}
      <line x1={52} y1={baseY} x2={292} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={52} y1={baseY} x2={52} y2={30} stroke={SLATE} strokeWidth={1.5} />

      {/* A = 92 (magasság 24px) */}
      <rect x={92} y={baseY - 24} width={52} height={24} rx={3} fill={AMBER} fillOpacity={0.85} />
      <text x={118} y={baseY - 29} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        92%
      </text>
      <text x={118} y={baseY + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        A márka
      </text>

      {/* B = 98 (magasság 96px) */}
      <rect x={192} y={baseY - 96} width={52} height={96} rx={3} fill={INDIGO} fillOpacity={0.85} />
      <text x={218} y={baseY - 101} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        98%
      </text>
      <text x={218} y={baseY + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        B márka
      </text>
    </svg>
  );
}
