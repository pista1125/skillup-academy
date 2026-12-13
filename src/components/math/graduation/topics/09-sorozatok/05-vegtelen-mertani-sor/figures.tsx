/** 9.5 Sorozat határértéke, végtelen mértani sor (emelt szint) – egyedi SVG ábrák. */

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

/** 1. Sorozat határértékének ε-sáv és n₀ küszöbindex definíciós ábrája. */
export function EpsilonBandFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // a_n = 2 + (-1)^n * 2.2 / n, A = 2, eps = 0.45 -> n0 = 5 (n > 5-re |a_n - 2| < 0.45)
  const ox = 56;
  const oy = 228;
  const scaleX = 36;
  const scaleY = 48;
  const A = 2.0;
  const eps = 0.45;
  const yA = oy - A * scaleY;
  const yTop = oy - (A + eps) * scaleY;
  const yBot = oy - (A - eps) * scaleY;

  const pts = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1;
    const val = A + (n % 2 === 0 ? 1 : -1) * (2.1 / n);
    return {
      n,
      x: ox + n * scaleX,
      y: oy - val * scaleY,
      inside: Math.abs(val - A) < eps,
    };
  });

  const n0X = ox + 5 * scaleX;

  return (
    <svg
      viewBox="0 0 560 284"
      role="img"
      aria-label="Sorozat határértékének definíciója: A körüli epszilon-sáv és az n₀ küszöbindex, amely után minden tag a sávon belül van"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="560" height="284" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* ε-sáv */}
      <rect
        x={ox}
        y={yTop}
        width={470}
        height={yBot - yTop}
        fill={EMERALD_BG}
        opacity="0.65"
      />
      <line x1={ox} y1={yTop} x2={526} y2={yTop} stroke={EMERALD} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={ox} y1={yBot} x2={526} y2={yBot} stroke={EMERALD} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={ox} y1={yA} x2={526} y2={yA} stroke={INDIGO} strokeWidth="2" />

      {/* Tengelyek */}
      <line x1={ox} y1={244} x2={ox} y2={22} stroke={SLATE} strokeWidth="1.6" />
      <polygon points={`${ox},18 ${ox - 4},28 ${ox + 4},28`} fill={SLATE} />
      <line x1={40} y1={oy} x2={534} y2={oy} stroke={SLATE} strokeWidth="1.6" />
      <polygon points={`538,${oy} 528,${oy - 4} 528,${oy + 4}`} fill={SLATE} />

      <text x={ox - 10} y="26" textAnchor="end" fontSize="12" fontWeight="700" fill={SLATE}>
        a<tspan dy="3" fontSize="9">n</tspan>
      </text>
      <text x="536" y={oy + 16} textAnchor="end" fontSize="12" fontWeight="700" fill={SLATE}>
        n
      </text>

      {/* Bal oldali jelölések: A+ε, A, A-ε */}
      <text x={ox - 8} y={yTop + 4} textAnchor="end" fontSize="11" fontWeight="600" fill={DARK_EMERALD}>
        A + ε
      </text>
      <text x={ox - 8} y={yA + 4} textAnchor="end" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        A
      </text>
      <text x={ox - 8} y={yBot + 4} textAnchor="end" fontSize="11" fontWeight="600" fill={DARK_EMERALD}>
        A − ε
      </text>

      {/* n0 küszöbindex függőleges vonala */}
      <line x1={n0X} y1={32} x2={n0X} y2={oy + 6} stroke={PURPLE} strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x={n0X - 18} y={oy + 8} width={36} height={20} rx="5" fill={LILAC} stroke={PURPLE} strokeWidth="1.1" />
      <text x={n0X} y={oy + 22} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_PURPLE}>
        n<tspan dy="2" fontSize="8">0</tspan>
      </text>

      {/* Sorozat pontjai */}
      {pts.map((p) => (
        <g key={p.n}>
          <line x1={p.x} y1={oy} x2={p.x} y2={oy + 4} stroke={MUTED} strokeWidth="1" />
          {p.n !== 5 && (
            <text x={p.x} y={oy + 16} textAnchor="middle" fontSize="10" fill={MUTED}>
              {p.n}
            </text>
          )}
          <circle
            cx={p.x}
            cy={p.y}
            r="4.5"
            fill={p.inside ? EMERALD : ROSE}
            stroke="#ffffff"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Kiemelő szövegdobozok */}
      <rect x="66" y="34" width="160" height="36" rx="7" fill={ROSE_BG} stroke={ROSE} strokeWidth="1" />
      <text x="146" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_ROSE}>
        Legfeljebb véges sok tag
      </text>
      <text x="146" y="63" textAnchor="middle" fontSize="10" fill={DARK_ROSE}>
        kerülhet az ε-sávon kívülre
      </text>

      <rect x="260" y="34" width="256" height="36" rx="7" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1" />
      <text x="388" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_EMERALD}>
        Minden n &gt; n₀ indexre: |aₙ − A| &lt; ε
      </text>
      <text x="388" y="63" textAnchor="middle" fontSize="10" fill={DARK_EMERALD}>
        Végtelen sok tag bent van a sávban!
      </text>
    </svg>
  );
}

/** 2. A qⁿ sorozat viselkedése különböző q értékekre. */
export function GeometricPowerLimitFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 52;
  const oy = 186;
  const sx = 54;
  const sy = 38;

  const ns = [1, 2, 3, 4, 5, 6, 7, 8];
  const pt = (n: number, v: number) => `${ox + n * sx},${oy - v * sy}`;

  const qPosBig = ns.map((n) => ({ n, v: Math.min(3.55, Math.pow(1.22, n)) }));
  const qOne = ns.map((n) => ({ n, v: 1 }));
  const qPosSmall = ns.map((n) => ({ n, v: Math.pow(0.65, n) }));
  const qNegSmall = ns.map((n) => ({ n, v: Math.pow(-0.7, n) }));
  const qNegBig = ns.slice(0, 7).map((n) => ({ n, v: Math.max(-1.85, Math.min(2.6, Math.pow(-1.14, n))) }));

  return (
    <svg
      viewBox="0 0 560 296"
      role="img"
      aria-label="A q az n-ediken sorozat viselkedése különböző q alapokra: q nagyobb mint 1 esetén végtelenbe tart, q egyenlő 1 esetén konstans, abszolút értékben 1-nél kisebb q esetén nullához tart, q kisebb vagy egyenlő -1 esetén oszcillálva divergens"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="560" height="296" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* Rácsvonalak */}
      {[-1, 0, 1, 2, 3].map((v) => (
        <g key={v}>
          <line
            x1={ox}
            y1={oy - v * sy}
            x2={516}
            y2={oy - v * sy}
            stroke={v === 0 ? SLATE : GRID}
            strokeWidth={v === 0 ? 1.5 : 1}
          />
          <text x={ox - 8} y={oy - v * sy + 4} textAnchor="end" fontSize="10.5" fill={MUTED}>
            {v}
          </text>
        </g>
      ))}
      <line x1={ox} y1={266} x2={ox} y2={24} stroke={SLATE} strokeWidth="1.5" />
      <polygon points={`${ox},20 ${ox - 4},30 ${ox + 4},30`} fill={SLATE} />
      <polygon points={`520,${oy} 510,${oy - 4} 510,${oy + 4}`} fill={SLATE} />
      <text x={ox + 8} y="30" fontSize="11.5" fontWeight="700" fill={SLATE}>
        q<tspan dy="-4" fontSize="9">n</tspan>
      </text>
      <text x="522" y={oy + 15} textAnchor="end" fontSize="11.5" fontWeight="700" fill={SLATE}>
        n
      </text>

      {ns.map((n) => (
        <text key={n} x={ox + n * sx} y={oy + 15} textAnchor="middle" fontSize="10" fill={MUTED}>
          {n}
        </text>
      ))}

      {/* Görbék (szaggatott összekötés + pontok) */}
      <polyline
        fill="none"
        stroke={ROSE}
        strokeWidth="1.6"
        strokeDasharray="4 3"
        points={qPosBig.map((p) => pt(p.n, p.v)).join(' ')}
      />
      {qPosBig.map((p) => (
        <circle key={`rb-${p.n}`} cx={ox + p.n * sx} cy={oy - p.v * sy} r="3.6" fill={ROSE} />
      ))}

      <polyline
        fill="none"
        stroke={AMBER}
        strokeWidth="1.6"
        points={qOne.map((p) => pt(p.n, p.v)).join(' ')}
      />
      {qOne.map((p) => (
        <circle key={`o-${p.n}`} cx={ox + p.n * sx} cy={oy - p.v * sy} r="3.4" fill={AMBER} />
      ))}

      <polyline
        fill="none"
        stroke={EMERALD}
        strokeWidth="1.8"
        points={qPosSmall.map((p) => pt(p.n, p.v)).join(' ')}
      />
      {qPosSmall.map((p) => (
        <circle key={`ps-${p.n}`} cx={ox + p.n * sx} cy={oy - p.v * sy} r="3.8" fill={EMERALD} />
      ))}

      <polyline
        fill="none"
        stroke={INDIGO}
        strokeWidth="1.5"
        strokeDasharray="3 2"
        points={qNegSmall.map((p) => pt(p.n, p.v)).join(' ')}
      />
      {qNegSmall.map((p) => (
        <circle key={`ns-${p.n}`} cx={ox + p.n * sx} cy={oy - p.v * sy} r="3.5" fill={INDIGO} />
      ))}

      <polyline
        fill="none"
        stroke={PURPLE}
        strokeWidth="1.3"
        strokeDasharray="2 3"
        points={qNegBig.map((p) => pt(p.n, p.v)).join(' ')}
      />
      {qNegBig.map((p) => (
        <circle key={`nb-${p.n}`} cx={ox + p.n * sx} cy={oy - p.v * sy} r="3.2" fill={PURPLE} />
      ))}

      {/* Jelmagyarázat alul */}
      <rect x="20" y="264" width="520" height="24" rx="6" fill="#ffffff" stroke={GRID} />
      <circle cx="36" cy="276" r="4" fill={ROSE} />
      <text x="45" y="280" fontSize="10" fontWeight="600" fill={DARK_ROSE}>q &gt; 1 (→ +∞)</text>

      <circle cx="132" cy="276" r="4" fill={AMBER} />
      <text x="141" y="280" fontSize="10" fontWeight="600" fill={DARK_AMBER}>q = 1 (→ 1)</text>

      <circle cx="220" cy="276" r="4" fill={EMERALD} />
      <text x="229" y="280" fontSize="10" fontWeight="600" fill={DARK_EMERALD}>0 &lt; q &lt; 1 (→ 0)</text>

      <circle cx="326" cy="276" r="4" fill={INDIGO} />
      <text x="335" y="280" fontSize="10" fontWeight="600" fill={DARK_INDIGO}>−1 &lt; q &lt; 0 (→ 0)</text>

      <circle cx="436" cy="276" r="4" fill={PURPLE} />
      <text x="445" y="280" fontSize="10" fontWeight="600" fill={DARK_PURPLE}>q ≤ −1 (div.)</text>
    </svg>
  );
}

/** 3. Végtelen mértani sor 1/2 + 1/4 + 1/8 + 1/16 + ... = 1 egységnégyzet-felbontása. */
export function UnitSquareSeriesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const x0 = 40;
  const y0 = 30;
  const S = 200; // 1×1 egységnégyzet

  return (
    <svg
      viewBox="0 0 540 264"
      role="img"
      aria-label="Egységnégyzet felbontása 1/2 + 1/4 + 1/8 + 1/16 + 1/32 + ... részekre, szemléltetve, hogy a végtelen mértani sor összege 1"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="264" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* 1/2 bal fél */}
      <rect x={x0} y={y0} width={S / 2} height={S} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
      <text x={x0 + S / 4} y={y0 + S / 2 + 5} textAnchor="middle" fontSize="18" fontWeight="700" fill={DARK_INDIGO}>
        1/2
      </text>

      {/* 1/4 jobb felső */}
      <rect x={x0 + S / 2} y={y0} width={S / 2} height={S / 2} fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
      <text x={x0 + (3 * S) / 4} y={y0 + S / 4 + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={DARK_PURPLE}>
        1/4
      </text>

      {/* 1/8 jobb alsó bal fél */}
      <rect x={x0 + S / 2} y={y0 + S / 2} width={S / 4} height={S / 2} fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.4" />
      <text x={x0 + (5 * S) / 8} y={y0 + (3 * S) / 4 + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_EMERALD}>
        1/8
      </text>

      {/* 1/16 */}
      <rect x={x0 + (3 * S) / 4} y={y0 + S / 2} width={S / 4} height={S / 4} fill={AMBER_BG} stroke={AMBER} strokeWidth="1.3" />
      <text x={x0 + (7 * S) / 8} y={y0 + (5 * S) / 8 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_AMBER}>
        1/16
      </text>

      {/* 1/32 */}
      <rect x={x0 + (3 * S) / 4} y={y0 + (3 * S) / 4} width={S / 8} height={S / 4} fill={ROSE_BG} stroke={ROSE} strokeWidth="1.2" />
      <text x={x0 + (13 * S) / 16} y={y0 + (7 * S) / 8 + 3} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={DARK_ROSE}>
        1/32
      </text>

      {/* 1/64 és maradék */}
      <rect x={x0 + (7 * S) / 8} y={y0 + (3 * S) / 4} width={S / 8} height={S / 8} fill="#dbeafe" stroke={INDIGO} strokeWidth="1" />
      <rect x={x0 + (7 * S) / 8} y={y0 + (7 * S) / 8} width={S / 8} height={S / 8} fill="#f1f5f9" stroke={MUTED} strokeWidth="1" />
      <text x={x0 + (15 * S) / 16} y={y0 + (15 * S) / 16 + 3} textAnchor="middle" fontSize="9" fill={SLATE}>
        …
      </text>

      {/* Külső keret + oldalhossz 1 */}
      <rect x={x0} y={y0} width={S} height={S} fill="none" stroke={SLATE} strokeWidth="2.2" />
      {/* Magyar derékszög-jelölés bal alsó sarokban */}
      <path d={`M ${x0} ${y0 + S - 16} A 16 16 0 0 1 ${x0 + 16} ${y0 + S}`} fill="none" stroke={SLATE} strokeWidth="1.3" />
      <circle cx={x0 + 6.5} cy={y0 + S - 6.5} r="2" fill={SLATE} />

      <text x={x0 + S / 2} y={y0 - 10} textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        1 egység
      </text>
      <text x={x0 - 14} y={y0 + S / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE} transform={`rotate(-90 ${x0 - 14} ${y0 + S / 2})`}>
        1 egység
      </text>

      {/* Jobb oldali magyarázó panel */}
      <rect x="272" y="34" width="244" height="192" rx="10" fill="#ffffff" stroke={GRID} />
      <text x="394" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        Egységnégyzet = végtelen összeg
      </text>
      <text x="290" y="90" fontSize="12" fill={SLATE}>
        S<tspan dy="3" fontSize="9">1</tspan><tspan dy="-3"> = 1/2 = 0,5</tspan>
      </text>
      <text x="290" y="114" fontSize="12" fill={SLATE}>
        S<tspan dy="3" fontSize="9">2</tspan><tspan dy="-3"> = 1/2 + 1/4 = 3/4 = 0,75</tspan>
      </text>
      <text x="290" y="138" fontSize="12" fill={SLATE}>
        S<tspan dy="3" fontSize="9">3</tspan><tspan dy="-3"> = 7/8 = 0,875</tspan>
      </text>
      <text x="290" y="162" fontSize="12" fill={SLATE}>
        S<tspan dy="3" fontSize="9">n</tspan><tspan dy="-3"> = 1 − (1/2)ⁿ  →  1</tspan>
      </text>
      <rect x="288" y="180" width="212" height="32" rx="7" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.2" />
      <text x="394" y="201" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_EMERALD}>
        S = (1/2) / (1 − 1/2) = 1
      </text>
    </svg>
  );
}

/** 4. Részletösszegek Sₙ → S konvergenciája: bal oldalon q > 0, jobb oldalon −1 < q < 0. */
export function PartialSumsConvergenceFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  // Bal panel: a1 = 1, q = 0.5 -> S = 2
  const ns = [1, 2, 3, 4, 5, 6, 7];
  const leftPts = ns.map((n) => ({ n, s: 2 * (1 - Math.pow(0.5, n)) }));
  // Jobb panel: a1 = 1, q = -0.5 -> S = 2/3
  const rightPts = ns.map((n) => ({ n, s: (2 / 3) * (1 - Math.pow(-0.5, n)) }));

  const lx0 = 42;
  const ly0 = 216;
  const lsx = 29;
  const lsy = 72;

  const rx0 = 316;
  const ry0 = 216;
  const rsx = 29;
  const rsy = 130;

  return (
    <svg
      viewBox="0 0 560 264"
      role="img"
      aria-label="Részletösszegek konvergenciája: pozitív q esetén alulról monoton növekedve tart S-hez, negatív q esetén felváltva S fölött és alatt közeledik S-hez"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="560" height="264" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* Bal panel */}
      <rect x="14" y="14" width="258" height="236" rx="9" fill="#ffffff" stroke={GRID} />
      <text x="143" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_EMERALD}>
        Pozitív hányados: a₁ = 1, q = 0,5
      </text>
      <line x1={lx0} y1={ly0} x2={256} y2={ly0} stroke={SLATE} strokeWidth="1.4" />
      <line x1={lx0} y1={ly0 + 6} x2={lx0} y2={52} stroke={SLATE} strokeWidth="1.4" />
      {/* S = 2 aszimptota */}
      <line x1={lx0} y1={ly0 - 2 * lsy} x2={256} y2={ly0 - 2 * lsy} stroke={EMERALD} strokeWidth="1.6" strokeDasharray="5 4" />
      <text x={lx0 - 6} y={ly0 - 2 * lsy + 4} textAnchor="end" fontSize="11" fontWeight="700" fill={DARK_EMERALD}>
        S=2
      </text>
      <text x={lx0 - 6} y={ly0 - 1 * lsy + 4} textAnchor="end" fontSize="10" fill={MUTED}>
        1
      </text>

      <polyline
        fill="none"
        stroke={EMERALD}
        strokeWidth="1.6"
        points={leftPts.map((p) => `${lx0 + p.n * lsx},${ly0 - p.s * lsy}`).join(' ')}
      />
      {leftPts.map((p) => (
        <g key={`l-${p.n}`}>
          <circle cx={lx0 + p.n * lsx} cy={ly0 - p.s * lsy} r="4" fill={EMERALD} stroke="#fff" strokeWidth="1.2" />
          <text x={lx0 + p.n * lsx} y={ly0 + 15} textAnchor="middle" fontSize="10" fill={MUTED}>
            {p.n}
          </text>
        </g>
      ))}
      <text x="143" y="244" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Monoton nő alulról S felé
      </text>

      {/* Jobb panel */}
      <rect x="286" y="14" width="260" height="236" rx="9" fill="#ffffff" stroke={GRID} />
      <text x="416" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Alternáló sor: a₁ = 1, q = −0,5
      </text>
      <line x1={rx0} y1={ry0} x2={532} y2={ry0} stroke={SLATE} strokeWidth="1.4" />
      <line x1={rx0} y1={ry0 + 6} x2={rx0} y2={52} stroke={SLATE} strokeWidth="1.4" />
      {/* S = 2/3 aszimptota */}
      <line x1={rx0} y1={ry0 - (2 / 3) * rsy} x2={532} y2={ry0 - (2 / 3) * rsy} stroke={PURPLE} strokeWidth="1.6" strokeDasharray="5 4" />
      <text x={rx0 - 6} y={ry0 - (2 / 3) * rsy + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>
        2/3
      </text>
      <text x={rx0 - 6} y={ry0 - 1 * rsy + 4} textAnchor="end" fontSize="10" fill={MUTED}>
        1
      </text>

      <polyline
        fill="none"
        stroke={PURPLE}
        strokeWidth="1.5"
        strokeDasharray="3 2"
        points={rightPts.map((p) => `${rx0 + p.n * rsx},${ry0 - p.s * rsy}`).join(' ')}
      />
      {rightPts.map((p) => (
        <g key={`r-${p.n}`}>
          <circle cx={rx0 + p.n * rsx} cy={ry0 - p.s * rsy} r="4" fill={PURPLE} stroke="#fff" strokeWidth="1.2" />
          <text x={rx0 + p.n * rsx} y={ry0 + 15} textAnchor="middle" fontSize="10" fill={MUTED}>
            {p.n}
          </text>
        </g>
      ))}
      <text x="416" y="244" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Felváltva S fölött és alatt közelít
      </text>
    </svg>
  );
}

/** 5. Szakaszos tizedes törtek felbontása végtelen mértani sorrá. */
export function RepeatingDecimalFigure({ maxWidth = 550 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 226"
      role="img"
      aria-label="Tisztán és vegyesen szakaszos tizedes törtek felbontása végtelen mértani sorrá: 0,3636... és 0,24545..."
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="560" height="226" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* Felső sáv: tisztán szakaszos */}
      <rect x="18" y="16" width="524" height="88" rx="9" fill="#ffffff" stroke={INDIGO} strokeWidth="1.2" />
      <text x="32" y="38" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        1. Tisztán szakaszos: 0,363636… = 0,(36)
      </text>

      <rect x="32" y="50" width="96" height="38" rx="6" fill={INDIGO_BG} stroke={INDIGO} />
      <text x="80" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>a₁ = 0,36</text>
      <text x="80" y="82" textAnchor="middle" fontSize="10" fill={SLATE}>36 / 100</text>

      <text x="142" y="73" textAnchor="middle" fontSize="14" fontWeight="700" fill={SLATE}>+</text>

      <rect x="156" y="50" width="104" height="38" rx="6" fill={LILAC} stroke={PURPLE} />
      <text x="208" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>a₂ = 0,0036</text>
      <text x="208" y="82" textAnchor="middle" fontSize="10" fill={SLATE}>q = 0,01</text>

      <text x="274" y="73" textAnchor="middle" fontSize="14" fontWeight="700" fill={SLATE}>+</text>

      <rect x="288" y="50" width="84" height="38" rx="6" fill="#f1f5f9" stroke={MUTED} />
      <text x="330" y="73" textAnchor="middle" fontSize="12" fontWeight="600" fill={SLATE}>0,000036 + …</text>

      <text x="388" y="73" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_EMERALD}>=</text>

      <rect x="404" y="50" width="124" height="38" rx="6" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.4" />
      <text x="466" y="67" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>0,36 / (1 − 0,01)</text>
      <text x="466" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>= 36/99 = 4/11</text>

      {/* Alsó sáv: vegyesen szakaszos */}
      <rect x="18" y="120" width="524" height="90" rx="9" fill="#ffffff" stroke={AMBER} strokeWidth="1.2" />
      <text x="32" y="142" fontSize="12" fontWeight="700" fill={DARK_AMBER}>
        2. Vegyesen szakaszos: 0,2454545… = 0,2(45)
      </text>

      <rect x="32" y="154" width="86" height="40" rx="6" fill={AMBER_BG} stroke={AMBER} strokeWidth="1.3" />
      <text x="75" y="171" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_AMBER}>0,2 = 2/10</text>
      <text x="75" y="186" textAnchor="middle" fontSize="9.5" fill={DARK_AMBER}>nem ismétlődő</text>

      <text x="132" y="178" textAnchor="middle" fontSize="14" fontWeight="700" fill={SLATE}>+</text>

      <rect x="146" y="154" width="222" height="40" rx="6" fill={LILAC} stroke={PURPLE} strokeWidth="1.2" />
      <text x="257" y="171" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        (0,045 + 0,00045 + …)
      </text>
      <text x="257" y="186" textAnchor="middle" fontSize="10" fill={SLATE}>
        a₁ = 0,045, q = 0,01 → 45 / 990 = 1/22
      </text>

      <text x="382" y="178" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_EMERALD}>=</text>

      <rect x="396" y="154" width="132" height="40" rx="6" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.4" />
      <text x="462" y="171" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>1/5 + 1/22</text>
      <text x="462" y="186" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_EMERALD}>= 27 / 110</text>
    </svg>
  );
}

/** 6. Egymásba írt négyzetek végtelen sorozata (felezőpontok összekötése), magyar derékszög-jelöléssel. */
export function NestedSquaresFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 132;
  const r0 = 96; // félszélesség -> oldal a1 = 192

  // 4 egymásba írt négyzet csúcsai
  const sq = (scale: number, rotDeg: number) => {
    const rad = (rotDeg * Math.PI) / 180;
    const pts = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([dx, dy]) => {
      const x = cx + scale * r0 * (dx * Math.cos(rad) - dy * Math.sin(rad));
      const y = cy + scale * r0 * (dx * Math.sin(rad) + dy * Math.cos(rad));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return pts.join(' ');
  };

  return (
    <svg
      viewBox="0 0 540 264"
      role="img"
      aria-label="Egymásba írt négyzetek végtelen sorozata: minden új négyzet csúcsai az előző oldalainak felezőpontjai, hasonlósági arány gyök 2 per 2, területek aránya 1/2"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="264" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* 1. négyzet */}
      <polygon points={sq(1, 0)} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
      {/* 2. négyzet (45°-kal elforgatva, oldal a/√2) */}
      <polygon points={sq(Math.SQRT1_2, 45)} fill={LILAC} stroke={PURPLE} strokeWidth="2" />
      {/* 3. négyzet */}
      <polygon points={sq(0.5, 0)} fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.8" />
      {/* 4. négyzet */}
      <polygon points={sq(0.5 * Math.SQRT1_2, 45)} fill={AMBER_BG} stroke={AMBER} strokeWidth="1.5" />
      {/* 5. négyzet */}
      <polygon points={sq(0.25, 0)} fill="#ffffff" stroke={SLATE} strokeWidth="1.2" />

      {/* Magyar derékszög-jelölés a külső négyzet bal felső sarkában (a1/2 × a1/2 derékszögű háromszög) */}
      <path
        d={`M ${cx - r0} ${cy - r0 + 18} A 18 18 0 0 0 ${cx - r0 + 18} ${cy - r0}`}
        fill="none"
        stroke={DARK_INDIGO}
        strokeWidth="1.4"
      />
      <circle cx={cx - r0 + 7.5} cy={cy - r0 + 7.5} r="2.2" fill={DARK_INDIGO} />

      {/* Oldaljelölések */}
      <text x={cx} y={cy - r0 - 10} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        a₁ = a
      </text>
      <text x={cx - r0 - 16} y={cy - r0 / 2} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SLATE}>
        a/2
      </text>
      <text x={cx - r0 / 2 - 4} y={cy - r0 / 2 + 12} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>
        a₂
      </text>

      {/* Jobb oldali képletpanel */}
      <rect x="274" y="24" width="246" height="216" rx="10" fill="#ffffff" stroke={GRID} />
      <text x="397" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        Hasonlósági arány: λ vs. λ²
      </text>

      <text x="290" y="76" fontSize="11.5" fill={SLATE}>
        Pitagorasz-tétellel a sarokban:
      </text>
      <text x="290" y="96" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        a₂ = √((a/2)² + (a/2)²) = (√2 / 2)·a
      </text>

      <rect x="288" y="112" width="218" height="52" rx="7" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1" />
      <text x="397" y="131" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        Kerületek (1D): q = λ = √2 / 2
      </text>
      <text x="397" y="151" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        K<tspan dy="3" fontSize="8.5">össz</tspan><tspan dy="-3"> = 4a / (1 − √2/2) = 4a(2 + √2)</tspan>
      </text>

      <rect x="288" y="174" width="218" height="52" rx="7" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1" />
      <text x="397" y="193" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>
        Területek (2D): q = λ² = 1/2
      </text>
      <text x="397" y="213" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        T<tspan dy="3" fontSize="8.5">össz</tspan><tspan dy="-3"> = a² / (1 − 1/2) = 2a²</tspan>
      </text>
    </svg>
  );
}

/** 7. Pattogó labda pályája: első esés egyszer, minden visszapattanás kétszer (fel és le). */
export function BouncingBallFigure({ maxWidth = 550 }: { maxWidth?: number }) {
  const groundY = 224;
  const h0 = 162; // px
  const q = 0.65;
  const h1 = h0 * q;
  const h2 = h1 * q;
  const h3 = h2 * q;
  const h4 = h3 * q;

  return (
    <svg
      viewBox="0 0 560 264"
      role="img"
      aria-label="Pattogó labda pályája: a h₀ kezdeti esés egyszer szerepel, minden további h₁, h₂, h₃ magasság kétszer, felfelé és lefelé is"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="560" height="264" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* Talaj */}
      <line x1="24" y1={groundY} x2="536" y2={groundY} stroke={SLATE} strokeWidth="2.4" />

      {/* 0. esés: csak lefelé */}
      <line x1="76" y1={groundY - h0} x2="76" y2={groundY - 4} stroke={ROSE} strokeWidth="2.4" strokeDasharray="5 3" />
      <circle cx="76" cy={groundY - h0} r="7" fill={ROSE} />
      <text x="56" y={groundY - h0 / 2} textAnchor="end" fontSize="12" fontWeight="700" fill={DARK_ROSE}>
        h₀
      </text>
      <text x="76" y={groundY - h0 - 12} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_ROSE}>
        1× (csak le!)
      </text>

      {/* 1. pattanás (parabolaív) */}
      <path
        d={`M 76 ${groundY} Q 146 ${groundY - 2 * h1} 216 ${groundY}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth="2.2"
      />
      <line x1="146" y1={groundY} x2="146" y2={groundY - h1} stroke={INDIGO} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="146" cy={groundY - h1} r="5.5" fill={INDIGO} />
      <text x="146" y={groundY - h1 - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_INDIGO}>
        h₁ = q·h₀ (2×)
      </text>

      {/* 2. pattanás */}
      <path
        d={`M 216 ${groundY} Q 272 ${groundY - 2 * h2} 328 ${groundY}`}
        fill="none"
        stroke={PURPLE}
        strokeWidth="2.2"
      />
      <line x1="272" y1={groundY} x2="272" y2={groundY - h2} stroke={PURPLE} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="272" cy={groundY - h2} r="5" fill={PURPLE} />
      <text x="272" y={groundY - h2 - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_PURPLE}>
        h₂ = q²·h₀ (2×)
      </text>

      {/* 3. pattanás */}
      <path
        d={`M 328 ${groundY} Q 372 ${groundY - 2 * h3} 416 ${groundY}`}
        fill="none"
        stroke={EMERALD}
        strokeWidth="2"
      />
      <line x1="372" y1={groundY} x2="372" y2={groundY - h3} stroke={EMERALD} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="372" cy={groundY - h3} r="4.5" fill={EMERALD} />
      <text x="372" y={groundY - h3 - 10} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_EMERALD}>
        h₃ (2×)
      </text>

      {/* 4. pattanás + pontok */}
      <path
        d={`M 416 ${groundY} Q 450 ${groundY - 2 * h4} 484 ${groundY}`}
        fill="none"
        stroke={AMBER}
        strokeWidth="1.8"
      />
      <circle cx="450" cy={groundY - h4} r="4" fill={AMBER} />
      <text x="510" y={groundY - 12} textAnchor="middle" fontSize="14" fontWeight="700" fill={MUTED}>
        …
      </text>

      {/* Összegképlet doboz felül jobbra */}
      <rect x="282" y="18" width="256" height="52" rx="8" fill="#ffffff" stroke={INDIGO} strokeWidth="1.2" />
      <text x="410" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        Teljes megtett út:
      </text>
      <text x="410" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        s = h₀ + 2·(h₁ + h₂ + …) = h₀ · (1 + q)/(1 − q)
      </text>

      {/* Talaj felirat */}
      <text x="280" y="248" textAnchor="middle" fontSize="11" fill={MUTED}>
        Minden visszapattanásnál a labda ugyanannyit emelkedik, mint amennyit utána esik (2·hₖ).
      </text>
    </svg>
  );
}

/** 8. Egymásba írt szabályos háromszögek (középvonalak) és beírt körök sorozata. */
export function NestedTrianglesCirclesFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Szabályos háromszög csúcsai
  const t1 = {
    A: [42, 224],
    B: [242, 224],
    C: [142, 50.8],
  };
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const mAB = mid(t1.A, t1.B);
  const mBC = mid(t1.B, t1.C);
  const mCA = mid(t1.C, t1.A);

  const n1 = mid(mAB, mBC);
  const n2 = mid(mBC, mCA);
  const n3 = mid(mCA, mAB);

  const ptsStr = (arr: number[][]) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  // Beírt kör középpontja és sugara (r1 = a * sqrt(3)/6)
  const cx = 142;
  const cy = 224 - (200 * Math.sqrt(3)) / 6;
  const r1 = (200 * Math.sqrt(3)) / 6; // ~57.7
  const r2 = r1 / 2;

  return (
    <svg
      viewBox="0 0 540 264"
      role="img"
      aria-label="Egymásba írt szabályos háromszögek középvonalai és beírt körei: minden lépésben az oldalhossz és sugár feleződik, a terület negyedelődik"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="540" height="264" rx="12" fill="#f8fafc" stroke={GRID} />

      {/* 1. háromszög */}
      <polygon points={ptsStr([t1.A, t1.B, t1.C])} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2.2" />
      {/* 1. beírt kör */}
      <circle cx={cx} cy={cy} r={r1} fill="none" stroke={ROSE} strokeWidth="1.6" strokeDasharray="4 3" />
      {/* 2. háromszög (felezőpontok) */}
      <polygon points={ptsStr([mAB, mBC, mCA])} fill={LILAC} stroke={PURPLE} strokeWidth="2" />
      {/* 2. beírt kör */}
      <circle cx={cx} cy={cy} r={r2} fill="none" stroke={AMBER} strokeWidth="1.5" strokeDasharray="3 2" />
      {/* 3. háromszög */}
      <polygon points={ptsStr([n1, n2, n3])} fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.6" />

      {/* Feliratok a háromszögön */}
      <text x="142" y="244" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        a₁ = a
      </text>
      <text x="142" y="42" textAnchor="middle" fontSize="11" fontWeight="600" fill={SLATE}>
        Középvonal-háromszögek
      </text>

      {/* Jobb oldali összegző tábla */}
      <rect x="272" y="24" width="248" height="216" rx="10" fill="#ffffff" stroke={GRID} />
      <text x="396" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        Hasonlósági arány: λ = 1/2
      </text>

      <rect x="286" y="62" width="220" height="48" rx="7" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1" />
      <text x="396" y="81" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        Kerületek összege (q = 1/2):
      </text>
      <text x="396" y="100" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        K<tspan dy="3" fontSize="8.5">össz</tspan><tspan dy="-3"> = 3a / (1 − 1/2) = 6a</tspan>
      </text>

      <rect x="286" y="120" width="220" height="48" rx="7" fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1" />
      <text x="396" y="139" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_EMERALD}>
        Területek összege (q = λ² = 1/4):
      </text>
      <text x="396" y="158" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        T<tspan dy="3" fontSize="8.5">össz</tspan><tspan dy="-3"> = T₁ / (1 − 1/4) = (4/3)·T₁</tspan>
      </text>

      <rect x="286" y="178" width="220" height="48" rx="7" fill={ROSE_BG} stroke={ROSE} strokeWidth="1" />
      <text x="396" y="197" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_ROSE}>
        Beírt körök (rₙ = r₁ · (1/2)ⁿ⁻¹):
      </text>
      <text x="396" y="216" textAnchor="middle" fontSize="11" fill={SLATE}>
        Körök területe: q = 1/4 → (4/3)·r₁²π
      </text>
    </svg>
  );
}
