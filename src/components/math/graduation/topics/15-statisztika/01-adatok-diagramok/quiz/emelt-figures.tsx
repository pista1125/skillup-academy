/** 15.1 Adatok, diagramok – emelt szintű gyakorló kvíz nem-spoileres SVG ábrái. */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LIGHT_GRAY = '#e2e8f0';

/** 1. Egyenlőtlen osztályszélességű hisztogram: [0;10) s=1, [10;20) s=2, [20;40) s=1,5. */
export function QuizEmeltHistogramFigure() {
  const baseY = 160;
  // x: 0 -> 50, 10 -> 110, 20 -> 170, 40 -> 290 (6px / egység)
  // y: s=1 -> 50px, s=2 -> 100px
  const bars = [
    { x: 50, w: 60, h: 50, s: '1,0', label: '0–10', color: INDIGO },
    { x: 110, w: 60, h: 100, s: '2,0', label: '10–20', color: PURPLE },
    { x: 170, w: 120, h: 75, s: '1,5', label: '20–40', color: EMERALD },
  ];

  return (
    <svg
      viewBox="0 0 320 194"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Egyenlőtlen osztályszélességű hisztogram sűrűség tengellyel: 0-10 sűrűség 1,0; 10-20 sűrűség 2,0; 20-40 sűrűség 1,5"
    >
      {[0.5, 1.0, 1.5, 2.0].map((v) => {
        const y = baseY - v * 50;
        return (
          <g key={v}>
            <line x1={48} y1={y} x2={300} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={42} y={y + 4} textAnchor="end" fontSize={10} fill={MUTED}>
              {v.toFixed(1).replace('.', ',')}
            </text>
          </g>
        );
      })}
      <line x1={48} y1={baseY} x2={302} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={48} y1={baseY} x2={48} y2={34} stroke={SLATE} strokeWidth={1.5} />
      <text x={16} y={102} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE} transform="rotate(-90 16 102)">
        Sűrűség (s)
      </text>

      {bars.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={baseY - b.h} width={b.w} height={b.h} fill={b.color} fillOpacity={0.8} stroke="#ffffff" strokeWidth={1.5} />
          <text x={b.x + b.w / 2} y={baseY - b.h - 5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
            s = {b.s}
          </text>
        </g>
      ))}

      {[
        { x: 50, v: '0' },
        { x: 110, v: '10' },
        { x: 170, v: '20' },
        { x: 290, v: '40' },
      ].map((t) => (
        <text key={t.v} x={t.x} y={baseY + 15} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
          {t.v}
        </text>
      ))}
    </svg>
  );
}

/** 2. Ogiva (kumulált relatív gyakorisági poligon): (0;0%), (10;20%), (20;60%), (30;90%), (40;100%). */
export function QuizEmeltOgiveFigure() {
  const pts = [
    { xVal: 0, pct: 0 },
    { xVal: 10, pct: 20 },
    { xVal: 20, pct: 60 },
    { xVal: 30, pct: 90 },
    { xVal: 40, pct: 100 },
  ];
  const x0 = 52;
  const dx = 60;
  const baseY = 160;
  const scaleY = 1.2;

  const coords = pts.map((p, i) => ({
    ...p,
    x: x0 + i * dx,
    y: baseY - p.pct * scaleY,
  }));

  return (
    <svg
      viewBox="0 0 320 192"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kumulált relatív gyakorisági poligon (ogiva) 0-tól 40-ig: (0;0%), (10;20%), (20;60%), (30;90%), (40;100%)"
    >
      {[20, 40, 60, 80, 100].map((pct) => {
        const y = baseY - pct * scaleY;
        return (
          <g key={pct}>
            <line x1={52} y1={y} x2={298} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={45} y={y + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
              {pct}%
            </text>
          </g>
        );
      })}
      <line x1={52} y1={baseY} x2={302} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={52} y1={baseY} x2={52} y2={26} stroke={SLATE} strokeWidth={1.5} />

      <polyline
        points={coords.map((c) => `${c.x},${c.y}`).join(' ')}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.4}
      />

      {coords.map((c) => (
        <g key={c.xVal}>
          <circle cx={c.x} cy={c.y} r={3.8} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
          <text x={c.x} y={baseY + 15} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
            {c.xVal}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 3. Pontdiagram: pozitív lineáris összefüggés + egy kiugró pont (outlier). */
export function QuizEmeltScatterFigure() {
  const baseY = 160;
  const x0 = 46;
  const pts = [
    { x: 68, y: 142 },
    { x: 92, y: 130 },
    { x: 118, y: 118 },
    { x: 144, y: 102 },
    { x: 170, y: 92 },
    { x: 196, y: 78 },
    { x: 222, y: 66 },
    { x: 248, y: 54 },
    { x: 274, y: 42 },
  ];
  const outlier = { x: 242, y: 138 };

  return (
    <svg
      viewBox="0 0 320 190"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Pontdiagram növekvő (pozitív) összefüggéssel és egy jobb alul elhelyezkedő kiugró adatponttal"
    >
      <line x1={x0} y1={baseY} x2={296} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={x0} y1={baseY} x2={x0} y2={24} stroke={SLATE} strokeWidth={1.5} />
      <text x={172} y={180} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        Tanulási idő (óra)
      </text>
      <text x={18} y={96} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE} transform="rotate(-90 18 96)">
        Pontszám
      </text>

      {pts.map((p, idx) => (
        <circle key={idx} cx={p.x} cy={p.y} r={4.2} fill={INDIGO} fillOpacity={0.85} />
      ))}

      {/* Kiugró pont */}
      <circle cx={outlier.x} cy={outlier.y} r={5} fill={ROSE} />
      <text x={outlier.x} y={outlier.y - 9} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        P
      </text>
    </svg>
  );
}

/** 4. 100%-os halmozott oszlopdiagram (A csoport: 70% igen, B csoport: 40% igen). */
export function QuizEmeltStacked100Figure() {
  const baseY = 160;
  const scale = 1.2; // 100% = 120px

  return (
    <svg
      viewBox="0 0 320 192"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="100 százalékos halmozott oszlopdiagram két csoportról: A csoportban 70 százalék igen, B csoportban 40 százalék igen"
    >
      <rect x={84} y={8} width={11} height={11} rx={2} fill={EMERALD} fillOpacity={0.85} />
      <text x={100} y={18} fontSize={10.5} fontWeight={600} fill={SLATE}>
        Igen
      </text>
      <rect x={160} y={8} width={11} height={11} rx={2} fill={AMBER} fillOpacity={0.82} />
      <text x={176} y={18} fontSize={10.5} fontWeight={600} fill={SLATE}>
        Nem
      </text>

      {[20, 40, 60, 80, 100].map((pct) => {
        const y = baseY - pct * scale;
        return (
          <g key={pct}>
            <line x1={48} y1={y} x2={290} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={42} y={y + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
              {pct}%
            </text>
          </g>
        );
      })}
      <line x1={48} y1={baseY} x2={292} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={48} y1={baseY} x2={48} y2={30} stroke={SLATE} strokeWidth={1.5} />

      {/* A csoport: 70% Igen, 30% Nem */}
      <rect x={86} y={baseY - 70 * scale} width={56} height={70 * scale} fill={EMERALD} fillOpacity={0.85} />
      <rect x={86} y={baseY - 100 * scale} width={56} height={30 * scale} fill={AMBER} fillOpacity={0.82} />
      <text x={114} y={baseY - 35 * scale + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        70%
      </text>
      <text x={114} y={baseY - 85 * scale + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        30%
      </text>
      <text x={114} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        A (n = 60)
      </text>

      {/* B csoport: 40% Igen, 60% Nem */}
      <rect x={188} y={baseY - 40 * scale} width={56} height={40 * scale} fill={EMERALD} fillOpacity={0.85} />
      <rect x={188} y={baseY - 100 * scale} width={56} height={60 * scale} fill={AMBER} fillOpacity={0.82} />
      <text x={216} y={baseY - 20 * scale + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        40%
      </text>
      <text x={216} y={baseY - 70 * scale + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        60%
      </text>
      <text x={216} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        B (n = 150)
      </text>
    </svg>
  );
}

/** 5. Skálázatlan tengelyű hisztogram: [0;5) h_rajz = 3 cm, [5;15) h_rajz = 2 cm. */
export function QuizEmeltUnscaledHistFigure() {
  const baseY = 160;
  return (
    <svg
      viewBox="0 0 320 192"
      style={{ width: '100%', maxWidth: 320, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Skálázatlan függőleges tengelyű hisztogram: 0-5 intervallum magassága 3 cm, 5-15 intervallum magassága 2 cm"
    >
      <line x1={48} y1={baseY} x2={296} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={48} y1={baseY} x2={48} y2={30} stroke={SLATE} strokeWidth={1.5} />

      {/* [0; 5): szélesség 70px, magasság 105px (3 cm) */}
      <rect x={64} y={baseY - 105} width={70} height={105} fill={INDIGO} fillOpacity={0.82} stroke="#ffffff" strokeWidth={1.5} />
      <text x={99} y={baseY - 112} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        3 cm
      </text>

      {/* [5; 15): szélesség 140px, magasság 70px (2 cm) */}
      <rect x={134} y={baseY - 70} width={140} height={70} fill={ROSE} fillOpacity={0.8} stroke="#ffffff" strokeWidth={1.5} />
      <text x={204} y={baseY - 77} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        2 cm
      </text>

      <text x={64} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        0
      </text>
      <text x={134} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        5
      </text>
      <text x={274} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        15
      </text>
    </svg>
  );
}
