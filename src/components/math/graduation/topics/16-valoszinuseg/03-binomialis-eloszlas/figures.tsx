/** 16.3 Visszatevéses és visszatevés nélküli mintavétel (emelt szint) – egyedi SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** 1. Bernoulli fa-diagram n = 3 kísérletre, kiemelve a k = 2 sikerhez tartozó 3 útvonalat. */
export function BernoulliTreeFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Csomópontok (x, y)
  const r = { x: 52, y: 155 };
  const l1 = [
    { x: 162, y: 82, lbl: 'S', edge: 'p', hi: true },
    { x: 162, y: 228, lbl: 'H', edge: '1 − p', hi: true },
  ];
  const l2 = [
    { x: 276, y: 46, p: 0, lbl: 'S', edge: 'p', hi: true },
    { x: 276, y: 118, p: 0, lbl: 'H', edge: '1 − p', hi: true },
    { x: 276, y: 192, p: 1, lbl: 'S', edge: 'p', hi: true },
    { x: 276, y: 264, p: 1, lbl: 'H', edge: '1 − p', hi: false },
  ];
  const l3 = [
    { x: 392, y: 28, p: 0, lbl: 'S', seq: 'SSS', k: 3, hi: false },
    { x: 392, y: 64, p: 0, lbl: 'H', seq: 'SSH', k: 2, hi: true },
    { x: 392, y: 100, p: 1, lbl: 'S', seq: 'SHS', k: 2, hi: true },
    { x: 392, y: 136, p: 1, lbl: 'H', seq: 'SHH', k: 1, hi: false },
    { x: 392, y: 174, p: 2, lbl: 'S', seq: 'HSS', k: 2, hi: true },
    { x: 392, y: 210, p: 2, lbl: 'H', seq: 'HSH', k: 1, hi: false },
    { x: 392, y: 246, p: 3, lbl: 'S', seq: 'HHS', k: 1, hi: false },
    { x: 392, y: 282, p: 3, lbl: 'H', seq: 'HHH', k: 0, hi: false },
  ];

  return (
    <svg
      viewBox="0 0 560 326"
      role="img"
      aria-label="Bernoulli-kísérletsorozat fa-diagramja n = 3 ismétlésre, kiemelve a k = 2 sikert adó 3 útvonalat"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="560" height="326" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* Fejléc oszlopok */}
      <text x="52" y="18" textAnchor="middle" fontSize="11" fill={MUTED} fontWeight="600">
        Start
      </text>
      <text x="162" y="18" textAnchor="middle" fontSize="11" fill={MUTED} fontWeight="600">
        1. kísérlet
      </text>
      <text x="276" y="18" textAnchor="middle" fontSize="11" fill={MUTED} fontWeight="600">
        2. kísérlet
      </text>
      <text x="392" y="18" textAnchor="middle" fontSize="11" fill={MUTED} fontWeight="600">
        3. kísérlet
      </text>
      <text x="486" y="18" textAnchor="middle" fontSize="11" fill={DARK_PURPLE} fontWeight="700">
        Eredmény (k)
      </text>

      {/* Élek 0 -> 1 */}
      {l1.map((n, i) => (
        <g key={`e1-${i}`}>
          <line
            x1={r.x}
            y1={r.y}
            x2={n.x}
            y2={n.y}
            stroke={n.hi ? PURPLE : '#cbd5e1'}
            strokeWidth={n.hi ? 2.2 : 1.5}
          />
          <text
            x={(r.x + n.x) / 2 - 4}
            y={(r.y + n.y) / 2 + (i === 0 ? -7 : 15)}
            textAnchor="middle"
            fontSize="11"
            fill={n.hi ? DARK_PURPLE : MUTED}
            fontWeight="600"
          >
            {n.edge}
          </text>
        </g>
      ))}

      {/* Élek 1 -> 2 */}
      {l2.map((n, i) => {
        const par = l1[n.p];
        return (
          <g key={`e2-${i}`}>
            <line
              x1={par.x}
              y1={par.y}
              x2={n.x}
              y2={n.y}
              stroke={n.hi ? PURPLE : '#cbd5e1'}
              strokeWidth={n.hi ? 2.2 : 1.5}
            />
            <text
              x={(par.x + n.x) / 2}
              y={(par.y + n.y) / 2 + (i % 2 === 0 ? -5 : 13)}
              textAnchor="middle"
              fontSize="10.5"
              fill={n.hi ? DARK_PURPLE : MUTED}
            >
              {n.edge}
            </text>
          </g>
        );
      })}

      {/* Élek 2 -> 3 */}
      {l3.map((n, i) => {
        const par = l2[n.p];
        return (
          <line
            key={`e3-${i}`}
            x1={par.x}
            y1={par.y}
            x2={n.x}
            y2={n.y}
            stroke={n.hi ? EMERALD : '#cbd5e1'}
            strokeWidth={n.hi ? 2.5 : 1.4}
          />
        );
      })}

      {/* Csomópontok */}
      <circle cx={r.x} cy={r.y} r="13" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
      <text x={r.x} y={r.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_INDIGO}>
        0
      </text>

      {l1.map((n, i) => (
        <g key={`n1-${i}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="13"
            fill={n.lbl === 'S' ? EMERALD_BG : ROSE_BG}
            stroke={n.lbl === 'S' ? EMERALD : ROSE}
            strokeWidth="1.8"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={n.lbl === 'S' ? DARK_EMERALD : DARK_ROSE}
          >
            {n.lbl}
          </text>
        </g>
      ))}

      {l2.map((n, i) => (
        <g key={`n2-${i}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="12"
            fill={n.lbl === 'S' ? EMERALD_BG : ROSE_BG}
            stroke={n.lbl === 'S' ? EMERALD : ROSE}
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={n.lbl === 'S' ? DARK_EMERALD : DARK_ROSE}
          >
            {n.lbl}
          </text>
        </g>
      ))}

      {l3.map((n, i) => (
        <g key={`n3-${i}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="11"
            fill={n.hi ? EMERALD : n.lbl === 'S' ? EMERALD_BG : ROSE_BG}
            stroke={n.hi ? DARK_EMERALD : n.lbl === 'S' ? EMERALD : ROSE}
            strokeWidth={n.hi ? 2 : 1.4}
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={n.hi ? '#ffffff' : n.lbl === 'S' ? DARK_EMERALD : DARK_ROSE}
          >
            {n.lbl}
          </text>

          <rect
            x="416"
            y={n.y - 12}
            width="132"
            height="24"
            rx="6"
            fill={n.hi ? EMERALD_BG : '#ffffff'}
            stroke={n.hi ? EMERALD : GRID}
            strokeWidth={n.hi ? 1.8 : 1}
          />
          <text
            x="482"
            y={n.y + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight={n.hi ? '700' : '500'}
            fill={n.hi ? DARK_EMERALD : SLATE}
          >
            {n.seq} (k = {n.k}){n.hi ? ' ✓' : ''}
          </text>
        </g>
      ))}

      {/* Alsó magyarázó sáv */}
      <rect x="16" y="296" width="528" height="22" rx="6" fill={LILAC} />
      <text x="280" y="311" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        k = 2 sikerhez 3 útvonal vezet (SSH, SHS, HSS): mindegyik valószínűsége p²(1 − p), összesen C(3, 2)·p²(1 − p)
      </text>
    </svg>
  );
}

/** 2. Binomiális eloszlás alakja: szimmetrikus (p = 0,5) vs ferde (p = 0,2), n = 6. */
export function BinomialShapeComparisonFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const sym = [0.0156, 0.0938, 0.2344, 0.3125, 0.2344, 0.0938, 0.0156];
  const skew = [0.2621, 0.3932, 0.2458, 0.0819, 0.0154, 0.0015, 0.0001];

  const baseY = 210;
  const maxH = 145;

  const renderPanel = (
    offsetX: number,
    probs: number[],
    title: string,
    subtitle: string,
    barColor: string,
    peakColor: string,
    peakIdx: number,
  ) => (
    <g>
      <rect x={offsetX} y="16" width="252" height="232" rx="10" fill="#ffffff" stroke={GRID} />
      <text x={offsetX + 126} y="37" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
        {title}
      </text>
      <text x={offsetX + 126} y="53" textAnchor="middle" fontSize="11" fill={MUTED}>
        {subtitle}
      </text>

      {/* Vízszintes rácsvonalak */}
      {[0.1, 0.2, 0.3, 0.4].map((v) => {
        const y = baseY - (v / 0.42) * maxH;
        return (
          <g key={v}>
            <line x1={offsetX + 36} y1={y} x2={offsetX + 240} y2={y} stroke={GRID} strokeDasharray="3,3" />
            <text x={offsetX + 31} y={y + 3.5} textAnchor="end" fontSize="9.5" fill={MUTED}>
              {v.toFixed(1).replace('.', ',')}
            </text>
          </g>
        );
      })}

      {/* Tengelyek */}
      <line x1={offsetX + 36} y1={baseY} x2={offsetX + 242} y2={baseY} stroke={SLATE} strokeWidth="1.4" />
      <line x1={offsetX + 36} y1={baseY} x2={offsetX + 36} y2="62" stroke={SLATE} strokeWidth="1.4" />

      {/* Oszlopok */}
      {probs.map((p, k) => {
        const barW = 22;
        const x = offsetX + 43 + k * 28;
        const h = Math.max(2, (p / 0.42) * maxH);
        const isPeak = k === peakIdx;
        return (
          <g key={k}>
            <rect
              x={x}
              y={baseY - h}
              width={barW}
              height={h}
              rx="3"
              fill={isPeak ? peakColor : barColor}
              opacity={isPeak ? 1 : 0.78}
            />
            {p >= 0.08 && (
              <text
                x={x + barW / 2}
                y={baseY - h - 5}
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill={isPeak ? peakColor : SLATE}
              >
                {(p * 100).toFixed(0)}%
              </text>
            )}
            <text x={x + barW / 2} y={baseY + 15} textAnchor="middle" fontSize="11" fontWeight="600" fill={SLATE}>
              {k}
            </text>
          </g>
        );
      })}

      <text x={offsetX + 139} y={baseY + 31} textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Sikerek száma (k)
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 544 264"
      role="img"
      aria-label="Binomiális eloszlás oszlopdiagram összehasonlítása: n = 6, p = 0,5 szimmetrikus és p = 0,2 jobbra ferde eloszlás"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="544" height="264" rx="12" fill="#f8fafc" stroke={GRID} />
      {renderPanel(16, sym, 'B(6; 0,5) — Szimmetrikus', 'E(X) = 3, módusz = 3', '#818cf8', INDIGO, 3)}
      {renderPanel(276, skew, 'B(6; 0,2) — Jobbra ferde', 'E(X) = 1,2, módusz = 1', '#a78bfa', PURPLE, 1)}
    </svg>
  );
}

/** 3. Komplementer tartomány ábra: „legalább 2” vs „legfeljebb 1” (n = 6). */
export function BinomialComplementFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const probs = [0.1176, 0.3025, 0.3241, 0.1852, 0.0595, 0.0102, 0.0007]; // B(6; 0.3)
  const baseY = 188;
  const maxH = 120;

  return (
    <svg
      viewBox="0 0 540 258"
      role="img"
      aria-label="Komplementer esemény binomiális eloszlásnál: P(X legalább 2) = 1 minusz P(X = 0) minusz P(X = 1)"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="258" rx="12" fill="#f8fafc" stroke={GRID} />
      <text x="270" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
        Komplementer trükk: B(6; 0,3) esetén P(X ≥ 2) = 1 − [P(X = 0) + P(X = 1)]
      </text>

      {/* Két háttérzóna */}
      <rect x="52" y="42" width="128" height="166" rx="8" fill={ROSE_BG} opacity="0.55" />
      <text x="116" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_ROSE}>
        Komplementer (X ≤ 1)
      </text>
      <text x="116" y="73" textAnchor="middle" fontSize="10.5" fill={ROSE}>
        Csak 2 tag! (42,0%)
      </text>

      <rect x="188" y="42" width="322" height="166" rx="8" fill={EMERALD_BG} opacity="0.55" />
      <text x="349" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>
        Keresett esemény: „legalább 2” (X ≥ 2)
      </text>
      <text x="349" y="73" textAnchor="middle" fontSize="10.5" fill={EMERALD}>
        5 tag összege helyett: 1 − 0,420 = 0,580 (58,0%)
      </text>

      {/* Tengely */}
      <line x1="46" y1={baseY} x2="516" y2={baseY} stroke={SLATE} strokeWidth="1.5" />

      {/* Oszlopok */}
      {probs.map((p, k) => {
        const isComp = k <= 1;
        const x = 66 + k * 63;
        const h = Math.max(4, (p / 0.35) * maxH);
        return (
          <g key={k}>
            <rect
              x={x}
              y={baseY - h}
              width="38"
              height={h}
              rx="4"
              fill={isComp ? ROSE : EMERALD}
              opacity={isComp ? 0.85 : 0.85}
            />
            <text
              x={x + 19}
              y={baseY - h - 5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={isComp ? DARK_ROSE : DARK_EMERALD}
            >
              {(p * 100).toFixed(1).replace('.', ',')}%
            </text>
            <text x={x + 19} y={baseY + 15} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
              k = {k}
            </text>
          </g>
        );
      })}

      {/* Alsó figyelmeztetés */}
      <rect x="28" y="218" width="484" height="28" rx="6" fill={AMBER_BG} stroke={AMBER} />
      <text x="270" y="236" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_AMBER}>
        Figyelem: „legalább 2” ellentettje a „legfeljebb 1” (k = 0 ÉS k = 1 is ide tartozik!)
      </text>
    </svg>
  );
}

/** 4. Várható érték, szórás és módusz B(10; 0,4) eloszláson. */
export function BinomialModeExpectationFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // B(10; 0.4): E = 4, D = sqrt(2.4) ≈ 1.55, módusz = 4
  const probs = [0.006, 0.0403, 0.1209, 0.215, 0.2508, 0.2007, 0.1115, 0.0425, 0.0106, 0.0016, 0.0001];
  const baseY = 200;
  const maxH = 135;
  const xForK = (k: number) => 56 + k * 42;
  const xMean = xForK(4) + 15;
  const xLeft = xForK(4 - 1.55) + 15;
  const xRight = xForK(4 + 1.55) + 15;

  return (
    <svg
      viewBox="0 0 540 262"
      role="img"
      aria-label="B(10; 0,4) binomiális eloszlás: várható érték E(X) = 4, módusz m = 4 és szórás D(X) ≈ 1,55"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="262" rx="12" fill="#f8fafc" stroke={GRID} />
      <text x="270" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
        B(10; 0,4) eloszlás: E(X) = np = 4, D(X) = √(np(1 − p)) ≈ 1,55, módusz = 4
      </text>

      {/* Szórás sáv */}
      <rect x={xLeft} y="42" width={xRight - xLeft} height={baseY - 42} fill={LILAC} opacity="0.65" rx="6" />
      <line x1={xLeft} y1="48" x2={xRight} y2="48" stroke={PURPLE} strokeWidth="2" />
      <line x1={xLeft} y1="43" x2={xLeft} y2="53" stroke={PURPLE} strokeWidth="2" />
      <line x1={xRight} y1="43" x2={xRight} y2="53" stroke={PURPLE} strokeWidth="2" />
      <text x={xMean} y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>
        E(X) ± D(X) ≈ [2,45; 5,55]
      </text>

      {/* Tengely */}
      <line x1="42" y1={baseY} x2="516" y2={baseY} stroke={SLATE} strokeWidth="1.5" />

      {/* Oszlopok */}
      {probs.map((p, k) => {
        const x = xForK(k);
        const h = Math.max(2, (p / 0.27) * maxH);
        const isMode = k === 4;
        return (
          <g key={k}>
            <rect
              x={x}
              y={baseY - h}
              width="30"
              height={h}
              rx="3"
              fill={isMode ? INDIGO : '#94a3b8'}
              opacity={isMode ? 0.95 : 0.65}
            />
            {isMode && (
              <text x={x + 15} y={baseY - h - 7} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_INDIGO}>
                25,1% (módusz)
              </text>
            )}
            <text x={x + 15} y={baseY + 15} textAnchor="middle" fontSize="11" fontWeight={isMode ? '700' : '500'} fill={SLATE}>
              {k}
            </text>
          </g>
        );
      })}

      {/* E(X) szaggatott vonal */}
      <line x1={xMean} y1="58" x2={xMean} y2={baseY + 28} stroke={ROSE} strokeWidth="2" strokeDasharray="5,4" />
      <rect x={xMean - 46} y="226" width="92" height="24" rx="6" fill={ROSE_BG} stroke={ROSE} />
      <text x={xMean} y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_ROSE}>
        E(X) = 4
      </text>
    </svg>
  );
}

/** 5. Hipergeometrikus urnamodell: N = K + (N - K) sokaságból n = k + (n - k) minta. */
export function HypergeometricUrnFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 250"
      role="img"
      aria-label="Hipergeometrikus eloszlás urnamodellje: N elemű sokaságból (K kedvező és N mínusz K egyéb) n elemű minta visszatevés nélkül"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="250" rx="12" fill="#f8fafc" stroke={GRID} />
      <text x="270" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
        Visszatevés nélküli mintavétel (Hipergeometrikus modell)
      </text>

      {/* Bal oldali doboz: Sokaság (N) */}
      <rect x="24" y="42" width="212" height="154" rx="12" fill="#ffffff" stroke={INDIGO} strokeWidth="2" />
      <text x="130" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        Alapsokaság: N elem
      </text>

      {/* K kedvező rész */}
      <rect x="38" y="74" width="184" height="50" rx="8" fill={ROSE_BG} stroke={ROSE} />
      <text x="130" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_ROSE}>
        K db kedvező (pl. piros / selejt)
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={`r-${i}`} cx={70 + i * 30} cy={110} r="8" fill={ROSE} />
      ))}

      {/* N - K egyéb rész */}
      <rect x="38" y="132" width="184" height="52" rx="8" fill={INDIGO_BG} stroke={INDIGO} />
      <text x="130" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        N − K db egyéb (pl. kék / jó)
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={`b-${i}`} cx={58 + i * 28} cy={169} r="8" fill={INDIGO} />
      ))}

      {/* Középső nyilak */}
      <line x1="242" y1="99" x2="308" y2="99" stroke={ROSE} strokeWidth="2.4" />
      <polygon points="315,99 304,93 304,105" fill={ROSE} />
      <text x="276" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_ROSE}>
        C(K, k)
      </text>

      <line x1="242" y1="158" x2="308" y2="158" stroke={INDIGO} strokeWidth="2.4" />
      <polygon points="315,158 304,152 304,164" fill={INDIGO} />
      <text x="276" y="149" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_INDIGO}>
        C(N−K, n−k)
      </text>

      {/* Jobb oldali doboz: Minta (n) */}
      <rect x="322" y="42" width="194" height="154" rx="12" fill="#ffffff" stroke={EMERALD} strokeWidth="2" />
      <text x="419" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_EMERALD}>
        Minta (visszatevés nélkül): n elem
      </text>

      <rect x="336" y="74" width="166" height="50" rx="8" fill={ROSE_BG} stroke={ROSE} />
      <text x="419" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_ROSE}>
        k db kedvező
      </text>
      {[0, 1].map((i) => (
        <circle key={`mr-${i}`} cx={398 + i * 42} cy={110} r="8" fill={ROSE} />
      ))}

      <rect x="336" y="132" width="166" height="52" rx="8" fill={INDIGO_BG} stroke={INDIGO} />
      <text x="419" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        n − k db egyéb
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={`mb-${i}`} cx={386 + i * 33} cy={169} r="8" fill={INDIGO} />
      ))}

      {/* Alsó képletsáv */}
      <rect x="24" y="208" width="492" height="30" rx="8" fill={EMERALD_BG} stroke={EMERALD} />
      <text x="270" y="227" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_EMERALD}>
        Összes n elemű minta: C(N, n)  |  P(X = k) = [ C(K, k) · C(N − K, n − k) ] / C(N, n)
      </text>
    </svg>
  );
}

/** 6. Visszatevéses vs visszatevés nélküli összehasonlítás: kis N = 10 vs nagy N = 1000 (p = 0,4, n = 4). */
export function WithVsWithoutReplacementFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // n = 4, p = 0.4
  // Binomiális B(4; 0.4): [0.1296, 0.3456, 0.3456, 0.1536, 0.0256]
  // Hipergeometrikus N=10, K=4, n=4: [15/210=0.0714, 80/210=0.3810, 90/210=0.4286, 24/210=0.1143, 1/210=0.0048]
  // Hipergeometrikus N=1000, K=400, n=4: [0.1294, 0.3458, 0.3459, 0.1534, 0.0255]
  const bin = [0.1296, 0.3456, 0.3456, 0.1536, 0.0256];
  const hypSmall = [0.0714, 0.381, 0.4286, 0.1143, 0.0048];
  const hypLarge = [0.1294, 0.3458, 0.3459, 0.1534, 0.0255];

  const baseY = 196;
  const maxH = 122;

  const renderCompare = (offsetX: number, hyp: number[], title: string, note: string) => (
    <g>
      <rect x={offsetX} y="16" width="252" height="236" rx="10" fill="#ffffff" stroke={GRID} />
      <text x={offsetX + 126} y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        {title}
      </text>
      <text x={offsetX + 126} y="51" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        {note}
      </text>

      <line x1={offsetX + 26} y1={baseY} x2={offsetX + 238} y2={baseY} stroke={SLATE} strokeWidth="1.4" />

      {bin.map((bVal, k) => {
        const hVal = hyp[k];
        const x = offsetX + 34 + k * 40;
        const hB = Math.max(2, (bVal / 0.46) * maxH);
        const hH = Math.max(2, (hVal / 0.46) * maxH);
        return (
          <g key={k}>
            <rect x={x} y={baseY - hB} width="14" height={hB} rx="2" fill={INDIGO} opacity="0.85" />
            <rect x={x + 16} y={baseY - hH} width="14" height={hH} rx="2" fill={AMBER} opacity="0.9" />
            <text x={x + 15} y={baseY + 15} textAnchor="middle" fontSize="11" fontWeight="600" fill={SLATE}>
              k={k}
            </text>
          </g>
        );
      })}

      {/* Jelmagyarázat */}
      <rect x={offsetX + 26} y="222" width="10" height="10" rx="2" fill={INDIGO} />
      <text x={offsetX + 41} y="231" fontSize="10" fill={SLATE}>
        Binomiális
      </text>
      <rect x={offsetX + 114} y="222" width="10" height="10" rx="2" fill={AMBER} />
      <text x={offsetX + 129} y="231" fontSize="10" fill={SLATE}>
        Hipergeometrikus
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 544 268"
      role="img"
      aria-label="Visszatevéses és visszatevés nélküli eloszlás összehasonlítása kis N = 10 és nagy N = 1000 sokaság esetén"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="544" height="268" rx="12" fill="#f8fafc" stroke={GRID} />
      {renderCompare(16, hypSmall, 'Kis sokaság: N = 10, K = 4, n = 4', 'Nagy eltérés (n/N = 40%)')}
      {renderCompare(276, hypLarge, 'Nagy sokaság: N = 1000, K = 400, n = 4', 'Szinte azonos (n/N = 0,4% ≤ 5%)')}
    </svg>
  );
}

/** 7. Többkategóriás (3 színű) visszatevés nélküli húzás sémája. */
export function MulticategoryLotteryFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cats = [
    { name: 'Piros', total: 'K₁ = 5', pick: 'k₁ = 2', bg: ROSE_BG, stroke: ROSE, dark: DARK_ROSE, y: 52 },
    { name: 'Kék', total: 'K₂ = 4', pick: 'k₂ = 1', bg: INDIGO_BG, stroke: INDIGO, dark: DARK_INDIGO, y: 108 },
    { name: 'Zöld', total: 'K₃ = 3', pick: 'k₃ = 1', bg: EMERALD_BG, stroke: EMERALD, dark: DARK_EMERALD, y: 164 },
  ];

  return (
    <svg
      viewBox="0 0 540 258"
      role="img"
      aria-label="Háromkategóriás visszatevés nélküli húzás: 12 golyóból (5 piros, 4 kék, 3 zöld) 4-et húzunk"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="258" rx="12" fill="#f8fafc" stroke={GRID} />
      <text x="270" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
        Többkategóriás visszatevés nélküli húzás (N = 12, n = 4)
      </text>

      {cats.map((c) => (
        <g key={c.name}>
          <rect x="28" y={c.y} width="166" height="44" rx="8" fill={c.bg} stroke={c.stroke} strokeWidth="1.6" />
          <text x="111" y={c.y + 19} textAnchor="middle" fontSize="12" fontWeight="700" fill={c.dark}>
            {c.name}: {c.total}
          </text>
          <text x="111" y={c.y + 35} textAnchor="middle" fontSize="10.5" fill={c.dark}>
            Sokaság csoportja
          </text>

          <line x1="200" y1={c.y + 22} x2="294" y2={c.y + 22} stroke={c.stroke} strokeWidth="2.2" />
          <polygon points={`302,${c.y + 22} 291,${c.y + 16} 291,${c.y + 28}`} fill={c.stroke} />
          <text x="248" y={c.y + 15} textAnchor="middle" fontSize="11" fontWeight="700" fill={c.dark}>
            C({c.total.split('= ')[1]}, {c.pick.split('= ')[1]})
          </text>

          <rect x="308" y={c.y} width="204" height="44" rx="8" fill="#ffffff" stroke={c.stroke} strokeWidth="1.6" />
          <text x="410" y={c.y + 27} textAnchor="middle" fontSize="12" fontWeight="700" fill={c.dark}>
            Mintában: {c.pick} db {c.name.toLowerCase()}
          </text>
        </g>
      ))}

      {/* Ellenőrző összeg + képlet */}
      <rect x="28" y="218" width="484" height="28" rx="7" fill={LILAC} stroke={PURPLE} />
      <text x="270" y="236" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        Ellenőrzés: 5 + 4 + 3 = 12 (N) és 2 + 1 + 1 = 4 (n)  ⇒  P = [C(5,2)·C(4,1)·C(3,1)] / C(12,4)
      </text>
    </svg>
  );
}

/** 8. Ismeretlen n meghatározása: 1 - (1 - p)^n >= 0,99 küszöbgörbe (p = 0,2 esetén n >= 21). */
export function LogarithmicSampleSizeFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // p = 0.2 -> 1 - 0.8^n >= 0.99 => 0.8^n <= 0.01 => n >= ln(0.01)/ln(0.8) = 20.64 => n = 21
  const ox = 56;
  const oy = 210;
  const w = 440;
  const h = 152;
  const maxN = 28;

  const toX = (n: number) => ox + (n / maxN) * w;
  const toY = (prob: number) => oy - prob * h;

  const points: string[] = [];
  for (let n = 0; n <= maxN; n++) {
    const val = 1 - Math.pow(0.8, n);
    points.push(`${toX(n).toFixed(1)},${toY(val).toFixed(1)}`);
  }

  const y99 = toY(0.99);
  const x21 = toX(21);
  const y21 = toY(1 - Math.pow(0.8, 21));

  return (
    <svg
      viewBox="0 0 540 258"
      role="img"
      aria-label="Legalább egy siker valószínűsége n ismétlésből p = 0,2 esetén: 1 mínusz 0,8 az n-ediken eléri a 0,99-es küszöböt n = 21-nél"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="258" rx="12" fill="#f8fafc" stroke={GRID} />
      <text x="270" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
        Legalább 1 siker valószínűsége: P(X ≥ 1) = 1 − (1 − p)ⁿ ≥ 0,99 (p = 0,2)
      </text>

      {/* Rácsvonalak */}
      {[0.25, 0.5, 0.75, 1.0].map((v) => {
        const y = toY(v);
        return (
          <g key={v}>
            <line x1={ox} y1={y} x2={ox + w} y2={y} stroke={GRID} strokeDasharray="3,3" />
            <text x={ox - 8} y={y + 4} textAnchor="end" fontSize="10" fill={MUTED}>
              {v.toFixed(2).replace('.', ',')}
            </text>
          </g>
        );
      })}

      {/* 0,99 küszöbvonal */}
      <line x1={ox} y1={y99} x2={ox + w} y2={y99} stroke={ROSE} strokeWidth="1.8" strokeDasharray="6,4" />
      <text x={ox + 12} y={y99 - 6} fontSize="10.5" fontWeight="700" fill={DARK_ROSE}>
        Küszöb: 0,99 (99%)
      </text>

      {/* Tengelyek */}
      <line x1={ox} y1={oy} x2={ox + w + 10} y2={oy} stroke={SLATE} strokeWidth="1.6" />
      <line x1={ox} y1={oy} x2={ox} y2="44" stroke={SLATE} strokeWidth="1.6" />

      {/* Görbe */}
      <polyline points={points.join(' ')} fill="none" stroke={INDIGO} strokeWidth="2.8" />

      {/* n = 21 kiemelt pont */}
      <line x1={x21} y1={oy} x2={x21} y2={y21} stroke={EMERALD} strokeWidth="1.8" strokeDasharray="4,3" />
      <circle cx={x21} cy={y21} r="5.5" fill={EMERALD} stroke="#ffffff" strokeWidth="2" />

      <rect x={x21 - 74} y={y21 + 14} width="152" height="36" rx="7" fill={EMERALD_BG} stroke={EMERALD} />
      <text x={x21 + 2} y={y21 + 29} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_EMERALD}>
        n = 21: P ≈ 0,9908 ≥ 0,99
      </text>
      <text x={x21 + 2} y={y21 + 43} textAnchor="middle" fontSize="9.5" fill={DARK_EMERALD}>
        (n = 20-nál még csak 0,9885)
      </text>

      {/* x tengely feliratok */}
      {[0, 5, 10, 15, 20, 21, 25].map((n) => (
        <text
          key={n}
          x={toX(n)}
          y={oy + (n === 21 ? 26 : 14)}
          textAnchor="middle"
          fontSize={n === 21 ? '10.5' : '10'}
          fontWeight={n === 21 ? '700' : '500'}
          fill={n === 21 ? DARK_EMERALD : SLATE}
        >
          {n}
        </text>
      ))}
      <text x={ox + w / 2} y="246" textAnchor="middle" fontSize="11" fill={MUTED}>
        Kísérletek / mintaelemek száma (n)
      </text>
    </svg>
  );
}
