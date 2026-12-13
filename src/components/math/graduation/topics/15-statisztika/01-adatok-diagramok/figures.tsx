/** 15.1 Adatok rendezése és ábrázolása – egyedi SVG ábrák. */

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
const LIGHT_GRAY = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Magyar derékszög-jelölés: negyedkörív + középponti pont. */
function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 14,
  color = SLATE,
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;

  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;

  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);

  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2} fill={color} />
    </g>
  );
}

/** 1. Gyakorisági oszlopdiagram: 25 diák dolgozatjegyei (1–5). */
export function FrequencyBarChartFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const data = [
    { label: '1', freq: 2, pct: '8%', color: ROSE },
    { label: '2', freq: 4, pct: '16%', color: AMBER },
    { label: '3', freq: 7, pct: '28%', color: INDIGO },
    { label: '4', freq: 8, pct: '32%', color: PURPLE },
    { label: '5', freq: 4, pct: '16%', color: EMERALD },
  ];
  const baseY = 188;
  const scaleY = 15; // 1 fő = 15 px

  return (
    <svg
      viewBox="0 0 480 232"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Gyakorisági oszlopdiagram 25 tanuló matematika dolgozatjegyeiről 1-től 5-ig"
    >
      <text x={240} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Dolgozatjegyek eloszlása (n = 25 fő)
      </text>

      {/* Vízszintes rácsvonalak */}
      {[2, 4, 6, 8].map((v) => {
        const y = baseY - v * scaleY;
        return (
          <g key={v}>
            <line x1={62} y1={y} x2={445} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={54} y={y + 4} textAnchor="end" fontSize={11} fill={MUTED}>
              {v}
            </text>
          </g>
        );
      })}

      {/* Tengelyek */}
      <line x1={62} y1={baseY} x2={450} y2={baseY} stroke={SLATE} strokeWidth={1.6} />
      <line x1={62} y1={baseY} x2={62} y2={42} stroke={SLATE} strokeWidth={1.6} />
      <text x={54} y={baseY + 4} textAnchor="end" fontSize={11} fill={MUTED}>
        0
      </text>
      <text x={22} y={118} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE} transform="rotate(-90 22 118)">
        Gyakoriság (fő)
      </text>
      <text x={256} y={222} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Osztályzat
      </text>

      {/* Oszlopok (hézaggal elválasztva, diszkrét adatok) */}
      {data.map((d, i) => {
        const x = 90 + i * 70;
        const h = d.freq * scaleY;
        const y = baseY - h;
        return (
          <g key={d.label}>
            <rect x={x} y={y} width={44} height={h} rx={4} fill={d.color} fillOpacity={0.85} />
            <text x={x + 22} y={y - 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {d.freq} fő
            </text>
            <text x={x + 22} y={y - 4} textAnchor="middle" fontSize={10} fill={MUTED}>
              ({d.pct})
            </text>
            <text x={x + 22} y={baseY + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Kördiagram középponti szögekkel (iskolába járás módja). */
export function PieChartAnglesFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 122;
  const r = 84;

  // Szeletek: Busz 40% (144°), Gyalog 25% (90°), Kerékpár 20% (72°), Autó 15% (54°)
  const slices = [
    { label: 'Busz', pct: '40%', deg: 144, start: -90, end: 54, color: INDIGO, bg: INDIGO_BG, dark: DARK_INDIGO },
    { label: 'Gyalog', pct: '25%', deg: 90, start: 54, end: 144, color: EMERALD, bg: EMERALD_BG, dark: DARK_EMERALD },
    { label: 'Kerékpár', pct: '20%', deg: 72, start: 144, end: 216, color: AMBER, bg: AMBER_BG, dark: DARK_AMBER },
    { label: 'Autó', pct: '15%', deg: 54, start: 216, end: 270, color: ROSE, bg: ROSE_BG, dark: DARK_ROSE },
  ];

  const polar = (deg: number, radius = r) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  // A 90°-os Gyalog szelet két sugara: 54° és 144°
  const gA = polar(54, r);
  const gB = polar(144, r);

  return (
    <svg
      viewBox="0 0 480 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kördiagram az iskolába járás módjairól százalékokkal és középponti szögekkel"
    >
      <text x={240} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Kördiagram: középponti szög = relatív gyakoriság · 360°
      </text>

      {slices.map((s) => {
        const p1 = polar(s.start);
        const p2 = polar(s.end);
        const largeArc = s.deg > 180 ? 1 : 0;
        const mid = (s.start + s.end) / 2;
        const lp = polar(mid, r * 0.62);
        return (
          <g key={s.label}>
            <path
              d={`M ${cx} ${cy} L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} Z`}
              fill={s.color}
              fillOpacity={0.82}
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text x={lp.x} y={lp.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">
              {s.deg}°
            </text>
          </g>
        );
      })}

      {/* 90°-os szelet magyar derékszög-jelölése */}
      {rightAngleMark(cx, cy, gA.x, gA.y, gB.x, gB.y, 16, '#ffffff')}

      {/* Jelmagyarázat és számítás */}
      <g transform="translate(262, 48)">
        <rect x={0} y={0} width={202} height={154} rx={8} fill="#f8fafc" stroke={LIGHT_GRAY} strokeWidth={1.2} />
        <text x={12} y={22} fontSize={11.5} fontWeight={700} fill={SLATE}>
          1% = 3,6° (360° / 100)
        </text>
        {slices.map((s, idx) => {
          const y = 44 + idx * 28;
          return (
            <g key={s.label}>
              <rect x={12} y={y - 10} width={12} height={12} rx={3} fill={s.color} fillOpacity={0.85} />
              <text x={30} y={y} fontSize={11} fontWeight={600} fill={SLATE}>
                {s.label}: {s.pct}
              </text>
              <text x={190} y={y} textAnchor="end" fontSize={11} fontWeight={700} fill={s.dark}>
                {s.deg}°
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** 3. Idősoros vonaldiagram: havi átlaghőmérséklet alakulása (jan–jún). */
export function LineChartTimeSeriesFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const months = [
    { m: 'Jan', t: 1 },
    { m: 'Feb', t: 3 },
    { m: 'Már', t: 8 },
    { m: 'Ápr', t: 13 },
    { m: 'Máj', t: 18 },
    { m: 'Jún', t: 21 },
  ];
  const x0 = 70;
  const dx = 72;
  const baseY = 186;
  const scaleY = 6; // 1 °C = 6 px

  const pts = months.map((d, i) => ({
    ...d,
    x: x0 + i * dx,
    y: baseY - d.t * scaleY,
  }));

  const polylinePoints = pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg
      viewBox="0 0 480 226"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Idősoros vonaldiagram a havi átlaghőmérséklet alakulásáról januártól júniusig"
    >
      <text x={240} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Idősoros vonaldiagram: havi átlaghőmérséklet (°C)
      </text>

      {[5, 10, 15, 20].map((v) => {
        const y = baseY - v * scaleY;
        return (
          <g key={v}>
            <line x1={55} y1={y} x2={450} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={47} y={y + 4} textAnchor="end" fontSize={11} fill={MUTED}>
              {v}°
            </text>
          </g>
        );
      })}

      <line x1={55} y1={baseY} x2={452} y2={baseY} stroke={SLATE} strokeWidth={1.6} />
      <line x1={55} y1={baseY} x2={55} y2={42} stroke={SLATE} strokeWidth={1.6} />
      <text x={47} y={baseY + 4} textAnchor="end" fontSize={11} fill={MUTED}>
        0°
      </text>

      {/* Kitöltött terület a görbe alatt */}
      <polygon
        points={`${pts[0].x},${baseY} ${polylinePoints} ${pts[pts.length - 1].x},${baseY}`}
        fill={INDIGO_BG}
        fillOpacity={0.55}
      />

      {/* Töröttvonal */}
      <polyline points={polylinePoints} fill="none" stroke={INDIGO} strokeWidth={2.5} strokeLinejoin="round" />

      {/* Pontok és feliratok */}
      {pts.map((p) => (
        <g key={p.m}>
          <circle cx={p.x} cy={p.y} r={4.5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.2} />
          <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
            {p.t} °C
          </text>
          <text x={p.x} y={baseY + 17} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
            {p.m}
          </text>
        </g>
      ))}

      <text x={252} y={218} textAnchor="middle" fontSize={11} fill={MUTED}>
        Az összekötő szakaszok az időbeli tendenciát (emelkedő trendet) mutatják
      </text>
    </svg>
  );
}

/** 4. Osztályba sorolt adatok: osztályközök [a; b) és osztályközepek. */
export function GroupedDataIntervalsFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const intervals = [
    { start: 150, end: 160, mid: 155, f: 4, color: INDIGO, bg: INDIGO_BG },
    { start: 160, end: 170, mid: 165, f: 11, color: PURPLE, bg: LILAC },
    { start: 170, end: 180, mid: 175, f: 10, color: EMERALD, bg: EMERALD_BG },
    { start: 180, end: 190, mid: 185, f: 5, color: AMBER, bg: AMBER_BG },
  ];
  const x0 = 56;
  const w = 92; // 10 cm = 92 px
  const axisY = 128;

  return (
    <svg
      viewBox="0 0 480 205"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Osztályba sorolt testmagasság adatok számegyenesen balról zárt, jobbról nyitott intervallumokkal és osztályközepekkel"
    >
      <text x={240} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Osztályba sorolt adatok: [a; b) intervallumok és osztályközepek
      </text>

      {/* Osztálydobozok */}
      {intervals.map((iv, i) => {
        const x = x0 + i * w;
        const cx = x + w / 2;
        return (
          <g key={iv.start}>
            <rect x={x + 2} y={48} width={w - 4} height={58} rx={6} fill={iv.bg} stroke={iv.color} strokeWidth={1.5} />
            <text x={cx} y={67} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              [{iv.start}; {iv.end})
            </text>
            <text x={cx} y={83} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              f = {iv.f} fő
            </text>
            <text x={cx} y={98} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={iv.color}>
              közép: {iv.mid}
            </text>

            {/* Osztályközép jelölése a számegyenesen */}
            <line x1={cx} y1={106} x2={cx} y2={axisY} stroke={iv.color} strokeWidth={1.2} strokeDasharray="3 2" />
            <circle cx={cx} cy={axisY} r={3.5} fill={iv.color} />
            <text x={cx} y={axisY + 28} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={iv.color}>
              {iv.mid}
            </text>
          </g>
        );
      })}

      {/* Számegyenes */}
      <line x1={38} y1={axisY} x2={446} y2={axisY} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="446,124 456,128 446,132" fill={SLATE} />

      {/* Határértékek */}
      {[150, 160, 170, 180, 190].map((val, i) => {
        const x = x0 + i * w;
        return (
          <g key={val}>
            <line x1={x} y1={axisY - 6} x2={x} y2={axisY + 6} stroke={SLATE} strokeWidth={1.8} />
            <text x={x} y={axisY + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              {val}
            </text>
          </g>
        );
      })}

      {/* Balról zárt, jobbról nyitott jelmagyarázat */}
      <g transform="translate(56, 174)">
        <circle cx={8} cy={6} r={4.5} fill={SLATE} />
        <text x={18} y={10} fontSize={10.5} fill={SLATE}>
          Alsó határ beletartozik ([a)
        </text>
        <circle cx={196} cy={6} r={4.5} fill="#ffffff" stroke={SLATE} strokeWidth={1.6} />
        <text x={206} y={10} fontSize={10.5} fill={SLATE}>
          Felső határ a következő osztályba esik (b))
        </text>
      </g>
    </svg>
  );
}

/** 5. EMELT: Hisztogram egyenlő vs. egyenlőtlen osztályszélességgel (területarányosság). */
export function HistogramDensityFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const baseY = 178;

  // Bal panel: egyenlő szélesség h = 10 -> [0;10) f=4, [10;20) f=8, [20;30) f=6
  const eqBars = [
    { x: 46, w: 48, f: 4, label: '0–10', color: INDIGO },
    { x: 94, w: 48, f: 8, label: '10–20', color: PURPLE },
    { x: 142, w: 48, f: 6, label: '20–30', color: EMERALD },
  ];

  // Jobb panel: egyenlőtlen szélesség -> [0;10) h=10 f=4 s=0,4; [10;20) h=10 f=8 s=0,8; [20;40) h=20 f=10 s=0,5
  const uneqBars = [
    { x: 282, w: 40, h: 48, f: 4, s: '0,4', label: '0–10', color: INDIGO },
    { x: 322, w: 40, h: 96, f: 8, s: '0,8', label: '10–20', color: PURPLE },
    { x: 362, w: 80, h: 60, f: 10, s: '0,5', label: '20–40', color: ROSE },
  ];

  return (
    <svg
      viewBox="0 0 500 225"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Hisztogram összehasonlítása egyenlő és egyenlőtlen osztályszélességek esetén, a területarányosság és a gyakorisági sűrűség bemutatásával"
    >
      {/* Bal panel */}
      <text x={118} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Egyenlő szélesség (h = 10)
      </text>
      <text x={118} y={32} textAnchor="middle" fontSize={10} fill={MUTED}>
        magasság arányos f-fel
      </text>
      <line x1={38} y1={baseY} x2={205} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={38} y1={baseY} x2={38} y2={52} stroke={SLATE} strokeWidth={1.5} />
      {eqBars.map((b) => {
        const bh = b.f * 13;
        const y = baseY - bh;
        return (
          <g key={b.label}>
            <rect x={b.x} y={y} width={b.w} height={bh} fill={b.color} fillOpacity={0.78} stroke="#ffffff" strokeWidth={1.4} />
            <text x={b.x + b.w / 2} y={y - 5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
              f = {b.f}
            </text>
            <text x={b.x + b.w / 2} y={baseY + 15} textAnchor="middle" fontSize={10} fill={SLATE}>
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Elválasztó vonal */}
      <line x1={232} y1={24} x2={232} y2={205} stroke={LIGHT_GRAY} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Jobb panel */}
      <text x={364} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Egyenlőtlen szélesség (h = 10, 10, 20)
      </text>
      <text x={364} y={32} textAnchor="middle" fontSize={10} fill={MUTED}>
        magasság = sűrűség (s = f / h), terület = f
      </text>
      <line x1={274} y1={baseY} x2={460} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={274} y1={baseY} x2={274} y2={52} stroke={SLATE} strokeWidth={1.5} />
      <text x={268} y={baseY - 96 + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
        0,8
      </text>
      <text x={268} y={baseY - 60 + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
        0,5
      </text>
      <text x={268} y={baseY - 48 + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
        0,4
      </text>
      {uneqBars.map((b) => {
        const y = baseY - b.h;
        return (
          <g key={b.label}>
            <rect x={b.x} y={y} width={b.w} height={b.h} fill={b.color} fillOpacity={0.78} stroke="#ffffff" strokeWidth={1.4} />
            <text x={b.x + b.w / 2} y={y + b.h / 2 + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
              T = {b.f}
            </text>
            <text x={b.x + b.w / 2} y={y - 5} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
              s = {b.s}
            </text>
            <text x={b.x + b.w / 2} y={baseY + 15} textAnchor="middle" fontSize={10} fill={SLATE}>
              {b.label}
            </text>
          </g>
        );
      })}

      <text x={250} y={214} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        Hisztogramban az oszlopok összeérnek (folytonos skála), és a téglalap területe adja a gyakoriságot!
      </text>
    </svg>
  );
}

/** 6. EMELT: Kumulált gyakorisági poligon (ogiva) medián leolvasással. */
export function CumulativeOgiveFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Pontok (felső határ, kumulált relatív gyakoriság %)
  const pts = [
    { val: 150, pct: 0 },
    { val: 160, pct: 15 },
    { val: 170, pct: 55 },
    { val: 180, pct: 85 },
    { val: 190, pct: 100 },
  ];
  const x0 = 66;
  const dx = 90; // 10 egység = 90 px
  const baseY = 186;
  const scaleY = 1.35; // 100% = 135 px

  const coords = pts.map((p, i) => ({
    ...p,
    x: x0 + i * dx,
    y: baseY - p.pct * scaleY,
  }));

  // 50% interpoláció: 160 (15%) és 170 (55%) között -> 160 + (35/40)*10 = 168,75
  const medX = x0 + dx + (35 / 40) * dx;
  const medY = baseY - 50 * scaleY;

  return (
    <svg
      viewBox="0 0 480 226"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kumulált relatív gyakorisági poligon (ogiva) 0%-tól 100%-ig, az 50%-nál leolvasható becsült mediánnal"
    >
      <text x={240} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Kumulált relatív gyakorisági poligon (ogiva)
      </text>

      {[25, 50, 75, 100].map((pct) => {
        const y = baseY - pct * scaleY;
        return (
          <g key={pct}>
            <line x1={66} y1={y} x2={435} y2={y} stroke={LIGHT_GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={58} y={y + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {pct}%
            </text>
          </g>
        );
      })}

      <line x1={66} y1={baseY} x2={442} y2={baseY} stroke={SLATE} strokeWidth={1.6} />
      <line x1={66} y1={baseY} x2={66} y2={42} stroke={SLATE} strokeWidth={1.6} />
      <text x={58} y={baseY + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
        0%
      </text>

      {/* Medián segédvonal (50%) */}
      <line x1={66} y1={medY} x2={medX} y2={medY} stroke={ROSE} strokeWidth={1.5} strokeDasharray="5 3" />
      <line x1={medX} y1={medY} x2={medX} y2={baseY} stroke={ROSE} strokeWidth={1.5} strokeDasharray="5 3" />
      <circle cx={medX} cy={medY} r={4} fill={ROSE} />
      <text x={medX + 6} y={medY + 14} fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        Medián ≈ 168,8
      </text>

      {/* Ogiva töröttvonal */}
      <polyline
        points={coords.map((c) => `${c.x},${c.y}`).join(' ')}
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.5}
      />

      {coords.map((c) => (
        <g key={c.val}>
          <circle cx={c.x} cy={c.y} r={4} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
          <text x={c.x} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
            {c.val}
          </text>
        </g>
      ))}

      <text x={246} y={218} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A felső osztályhatárokhoz rendelt kumulált gyakoriság monoton növekvő
      </text>
    </svg>
  );
}

/** 7. Csoportosított és halmozott oszlopdiagram összehasonlítása. */
export function GroupedStackedBarFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const baseY = 178;
  // Adatok: 10.A (12 fiú, 18 lány), 10.B (16 fiú, 14 lány)
  return (
    <svg
      viewBox="0 0 500 222"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Csoportosított és halmozott oszlopdiagram összehasonlítása két osztály fiú és lány létszámáról"
    >
      {/* Jelmagyarázat felül */}
      <rect x={165} y={8} width={12} height={12} rx={3} fill={INDIGO} fillOpacity={0.85} />
      <text x={182} y={18} fontSize={11} fontWeight={600} fill={SLATE}>
        Fiúk
      </text>
      <rect x={240} y={8} width={12} height={12} rx={3} fill={ROSE} fillOpacity={0.82} />
      <text x={257} y={18} fontSize={11} fontWeight={600} fill={SLATE}>
        Lányok
      </text>

      {/* Bal panel: Csoportosított */}
      <text x={118} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Csoportosított oszlopdiagram
      </text>
      <line x1={38} y1={baseY} x2={212} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={38} y1={baseY} x2={38} y2={58} stroke={SLATE} strokeWidth={1.5} />

      {/* 10.A: 12, 18 (scale 5px/fő) */}
      <rect x={54} y={baseY - 60} width={28} height={60} rx={3} fill={INDIGO} fillOpacity={0.85} />
      <text x={68} y={baseY - 64} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        12
      </text>
      <rect x={85} y={baseY - 90} width={28} height={90} rx={3} fill={ROSE} fillOpacity={0.82} />
      <text x={99} y={baseY - 94} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_ROSE}>
        18
      </text>
      <text x={83} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        10.A
      </text>

      {/* 10.B: 16, 14 */}
      <rect x={136} y={baseY - 80} width={28} height={80} rx={3} fill={INDIGO} fillOpacity={0.85} />
      <text x={150} y={baseY - 84} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
        16
      </text>
      <rect x={167} y={baseY - 70} width={28} height={70} rx={3} fill={ROSE} fillOpacity={0.82} />
      <text x={181} y={baseY - 74} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_ROSE}>
        14
      </text>
      <text x={165} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        10.B
      </text>

      <line x1={242} y1={34} x2={242} y2={200} stroke={LIGHT_GRAY} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Jobb panel: Halmozott (scale 3.5px/fő -> 30 fő = 105px) */}
      <text x={372} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Halmozott oszlopdiagram
      </text>
      <line x1={276} y1={baseY} x2={468} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={276} y1={baseY} x2={276} y2={58} stroke={SLATE} strokeWidth={1.5} />

      {/* 10.A: alul 12 (42px), felül 18 (63px), összesen 30 (105px) */}
      <rect x={306} y={baseY - 42} width={48} height={42} fill={INDIGO} fillOpacity={0.85} />
      <text x={330} y={baseY - 17} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        12
      </text>
      <rect x={306} y={baseY - 105} width={48} height={63} fill={ROSE} fillOpacity={0.82} />
      <text x={330} y={baseY - 70} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        18
      </text>
      <text x={330} y={baseY - 110} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
        Σ = 30
      </text>
      <text x={330} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        10.A
      </text>

      {/* 10.B: alul 16 (56px), felül 14 (49px), összesen 30 (105px) */}
      <rect x={390} y={baseY - 56} width={48} height={56} fill={INDIGO} fillOpacity={0.85} />
      <text x={414} y={baseY - 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        16
      </text>
      <rect x={390} y={baseY - 105} width={48} height={49} fill={ROSE} fillOpacity={0.82} />
      <text x={414} y={baseY - 76} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        14
      </text>
      <text x={414} y={baseY - 110} textAnchor="middle" fontSize={10} fontWeight={700} fill={SLATE}>
        Σ = 30
      </text>
      <text x={414} y={baseY + 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        10.B
      </text>

      <text x={250} y={214} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Csoportosított: alcsoportok pontos összevetése · Halmozott: összlétszám és arány egyszerre
      </text>
    </svg>
  );
}

/** 8. EMELT: Diagramválasztási döntési térkép adattípus és kérdés szerint. */
export function ChartSelectionMapFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const rows = [
    {
      q: 'Kategóriák közvetlen összehasonlítása',
      chart: 'Oszlop- / sávdiagram',
      color: INDIGO,
      bg: INDIGO_BG,
      dark: DARK_INDIGO,
    },
    {
      q: 'Rész–egész arányok (összeg = 100%)',
      chart: 'Kördiagram',
      color: EMERALD,
      bg: EMERALD_BG,
      dark: DARK_EMERALD,
    },
    {
      q: 'Időbeli változás, trend (idősor)',
      chart: 'Vonaldiagram',
      color: PURPLE,
      bg: LILAC,
      dark: DARK_PURPLE,
    },
    {
      q: 'Folytonos / osztályba sorolt eloszlás',
      chart: 'Hisztogram',
      color: ROSE,
      bg: ROSE_BG,
      dark: DARK_ROSE,
    },
    {
      q: 'Két mennyiségi változó kapcsolata',
      chart: 'Pontdiagram (szórás)',
      color: AMBER,
      bg: AMBER_BG,
      dark: DARK_AMBER,
    },
  ];

  return (
    <svg
      viewBox="0 0 500 232"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Diagramválasztási döntési térkép az adattípus és a statisztikai kérdés alapján"
    >
      <text x={250} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Melyik diagramot válaszd? – Döntési térkép
      </text>

      {rows.map((r, i) => {
        const y = 34 + i * 38;
        return (
          <g key={r.chart}>
            <rect x={16} y={y} width={262} height={30} rx={6} fill="#f8fafc" stroke={LIGHT_GRAY} strokeWidth={1.3} />
            <text x={28} y={y + 19} fontSize={11} fontWeight={600} fill={SLATE}>
              {r.q}
            </text>

            {/* Nyíl */}
            <line x1={284} y1={y + 15} x2={316} y2={y + 15} stroke={r.color} strokeWidth={2} />
            <polygon points={`316,${y + 11} 324,${y + 15} 316,${y + 19}`} fill={r.color} />

            {/* Cél diagram */}
            <rect x={328} y={y} width={156} height={30} rx={6} fill={r.bg} stroke={r.color} strokeWidth={1.5} />
            <text x={406} y={y + 19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={r.dark}>
              {r.chart}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
