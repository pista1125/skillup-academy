/** 16.3 Visszatevéses és visszatevés nélküli mintavétel – emelt kvíz ábrák (nem spoileres). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** 1. Visszatevéses urna: 3 piros + 7 kék golyó, n = 4 húzás visszatevéssel. */
export function QuizBernoulliUrnFigure() {
  const balls = [
    { cx: 78, cy: 86, r: true },
    { cx: 112, cy: 86, r: true },
    { cx: 146, cy: 86, r: true },
    { cx: 64, cy: 120, r: false },
    { cx: 96, cy: 120, r: false },
    { cx: 128, cy: 120, r: false },
    { cx: 160, cy: 120, r: false },
    { cx: 80, cy: 152, r: false },
    { cx: 112, cy: 152, r: false },
    { cx: 144, cy: 152, r: false },
  ];
  return (
    <svg
      viewBox="0 0 380 185"
      role="img"
      aria-label="Urna 3 piros és 7 kék golyóval, visszatevéses húzással 4 alkalommal"
      style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="380" height="185" rx="10" fill="#f8fafc" stroke={GRID} />
      <rect x="34" y="54" width="156" height="116" rx="14" fill="#ffffff" stroke={INDIGO} strokeWidth="2" />
      <text x="112" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        Urna: 3 piros, 7 kék
      </text>
      {balls.map((b, i) => (
        <circle
          key={i}
          cx={b.cx}
          cy={b.cy}
          r="11"
          fill={b.r ? ROSE : INDIGO}
          stroke="#ffffff"
          strokeWidth="1.5"
        />
      ))}

      {/* Visszatevéses nyíl */}
      <path d="M 196 96 C 232 68, 250 68, 250 104 C 250 134, 224 140, 200 124" fill="none" stroke={EMERALD} strokeWidth="2.4" />
      <polygon points="195,120 207,118 202,129" fill={EMERALD} />
      <rect x="262" y="66" width="102" height="72" rx="8" fill={EMERALD_BG} stroke={EMERALD} />
      <text x="313" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>
        Visszatevéssel
      </text>
      <text x="313" y="110" textAnchor="middle" fontSize="11" fill={DARK_EMERALD}>
        n = 4 húzás
      </text>
      <text x="313" y="126" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        k = 2 piros?
      </text>
    </svg>
  );
}

/** 2. B(8; p) oszlopdiagram: a csúcs k = 2-nél, E(X) = 2 (nem spoileres). */
export function QuizBinomialBarChartFigure() {
  // B(8; 0.25)
  const probs = [0.1001, 0.267, 0.3115, 0.2076, 0.0865, 0.0231, 0.0038, 0.0004, 0.00002];
  const baseY = 148;
  const maxH = 102;
  return (
    <svg
      viewBox="0 0 380 185"
      role="img"
      aria-label="n = 8 paraméterű binomiális eloszlás oszlopdiagramja, csúcsa k = 2 értéknél"
      style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="380" height="185" rx="10" fill="#f8fafc" stroke={GRID} />
      <text x="190" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        X ~ B(8; p) eloszlásdiagramja (szimmetrikus vagy ferde?)
      </text>
      <line x1="34" y1={baseY} x2="354" y2={baseY} stroke={SLATE} strokeWidth="1.4" />
      <line x1="34" y1={baseY} x2="34" y2="34" stroke={SLATE} strokeWidth="1.4" />
      {probs.map((p, k) => {
        const x = 44 + k * 34;
        const h = Math.max(2, (p / 0.34) * maxH);
        return (
          <g key={k}>
            <rect
              x={x}
              y={baseY - h}
              width="22"
              height={h}
              rx="3"
              fill={k === 2 ? PURPLE : '#94a3b8'}
              opacity={k === 2 ? 0.95 : 0.72}
            />
            <text x={x + 11} y={baseY + 14} textAnchor="middle" fontSize="10.5" fontWeight={k === 2 ? '700' : '500'} fill={SLATE}>
              {k}
            </text>
          </g>
        );
      })}
      <text x="190" y="176" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Sikerek száma (k)
      </text>
    </svg>
  );
}

/** 3. Hipergeometrikus doboz: 10 alkatrész (3 hibás, 7 jó), 3 kivétele visszatevés nélkül. */
export function QuizHypergeometricBoxFigure() {
  const items = [
    { x: 54, y: 76, bad: true },
    { x: 96, y: 76, bad: true },
    { x: 138, y: 76, bad: true },
    { x: 180, y: 76, bad: false },
    { x: 222, y: 76, bad: false },
    { x: 54, y: 118, bad: false },
    { x: 96, y: 118, bad: false },
    { x: 138, y: 118, bad: false },
    { x: 180, y: 118, bad: false },
    { x: 222, y: 118, bad: false },
  ];
  return (
    <svg
      viewBox="0 0 380 176"
      role="img"
      aria-label="10 alkatrészből álló doboz 3 hibás és 7 jó darabbal, amelyből 3-at húzunk visszatevés nélkül"
      style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="380" height="176" rx="10" fill="#f8fafc" stroke={GRID} />
      <rect x="26" y="46" width="224" height="104" rx="10" fill="#ffffff" stroke={SLATE} strokeWidth="1.8" />
      <text x="138" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        Doboz: 10 db (3 hibás, 7 jó)
      </text>
      {items.map((it, i) => (
        <g key={i}>
          <rect
            x={it.x - 14}
            y={it.y - 14}
            width="28"
            height="28"
            rx="6"
            fill={it.bad ? ROSE_BG : EMERALD_BG}
            stroke={it.bad ? ROSE : EMERALD}
            strokeWidth="1.5"
          />
          <text
            x={it.x}
            y={it.y + 4.5}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={it.bad ? DARK_ROSE : DARK_EMERALD}
          >
            {it.bad ? '✕' : '✓'}
          </text>
        </g>
      ))}
      <rect x="264" y="60" width="100" height="76" rx="8" fill={AMBER_BG} stroke={AMBER} />
      <text x="314" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_AMBER}>
        Minta: n = 3
      </text>
      <text x="314" y="102" textAnchor="middle" fontSize="10.5" fill={DARK_AMBER}>
        visszatevés
      </text>
      <text x="314" y="117" textAnchor="middle" fontSize="10.5" fill={DARK_AMBER}>
        nélkül
      </text>
    </svg>
  );
}

/** 4. Háromszínű doboz: 4 piros, 3 kék, 2 zöld, n = 3 húzás visszatevés nélkül. */
export function QuizThreeColorUrnFigure() {
  return (
    <svg
      viewBox="0 0 380 170"
      role="img"
      aria-label="Doboz 4 piros, 3 kék és 2 zöld golyóval, 3 golyó kihúzása visszatevés nélkül"
      style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="380" height="170" rx="10" fill="#f8fafc" stroke={GRID} />
      <text x="190" y="25" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        Háromszínű urna (N = 9) — 3 golyó visszatevés nélkül
      </text>

      <rect x="24" y="42" width="102" height="86" rx="10" fill={ROSE_BG} stroke={ROSE} strokeWidth="1.6" />
      <text x="75" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_ROSE}>
        4 piros
      </text>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={44 + i * 20} cy="100" r="7.5" fill={ROSE} />
      ))}

      <rect x="139" y="42" width="102" height="86" rx="10" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
      <text x="190" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        3 kék
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={166 + i * 24} cy="100" r="7.5" fill={INDIGO} />
      ))}

      <rect x="254" y="42" width="102" height="86" rx="10" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.6" />
      <text x="305" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_EMERALD}>
        2 zöld
      </text>
      {[0, 1].map((i) => (
        <circle key={i} cx={290 + i * 30} cy="100" r="7.5" fill={EMERALD} />
      ))}

      <text x="190" y="152" textAnchor="middle" fontSize="11" fill={MUTED}>
        Kérdés: mekkora a valószínűsége, hogy mindhárom szín előfordul?
      </text>
    </svg>
  );
}

/** 5. Küszöbgörbe: 1 - (1 - p)^n >= 0,90 ismeretlen n-nel (nem spoileres). */
export function QuizThresholdCurveFigure() {
  const ox = 46;
  const oy = 148;
  const w = 304;
  const h = 104;
  const pts: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const x = ox + (i / 20) * w;
    const y = oy - (1 - Math.pow(0.7, i * 0.5)) * h;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const y90 = oy - 0.9 * h;
  const xHit = ox + 0.65 * w;
  return (
    <svg
      viewBox="0 0 380 182"
      role="img"
      aria-label="Legalább egy siker valószínűségének növekedése n függvényében, a 0,90-es küszöbvonallal és ismeretlen n értékkel"
      style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="380" height="182" rx="10" fill="#f8fafc" stroke={GRID} />
      <text x="190" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        P(X ≥ 1) = 1 − (1 − p)ⁿ ≥ 0,90 — legkisebb n?
      </text>
      <line x1={ox} y1={oy} x2={ox + w} y2={oy} stroke={SLATE} strokeWidth="1.5" />
      <line x1={ox} y1={oy} x2={ox} y2="36" stroke={SLATE} strokeWidth="1.5" />

      <line x1={ox} y1={y90} x2={ox + w} y2={y90} stroke={ROSE} strokeWidth="1.6" strokeDasharray="5,4" />
      <text x={ox - 6} y={y90 + 4} textAnchor="end" fontSize="10" fontWeight="700" fill={DARK_ROSE}>
        0,90
      </text>

      <polyline points={pts.join(' ')} fill="none" stroke={INDIGO} strokeWidth="2.4" />
      <line x1={xHit} y1={oy} x2={xHit} y2={y90} stroke={EMERALD} strokeWidth="1.6" strokeDasharray="4,3" />
      <circle cx={xHit} cy={y90} r="4.5" fill={EMERALD} />
      <text x={xHit} y={oy + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>
        n = ?
      </text>
      <text x={ox + w - 8} y={oy + 16} textAnchor="end" fontSize="10" fill={MUTED}>
        n
      </text>
    </svg>
  );
}
