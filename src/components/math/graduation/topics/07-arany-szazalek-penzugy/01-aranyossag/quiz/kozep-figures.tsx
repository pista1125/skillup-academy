/** 7.1 Arányosság – középszintű gyakorló kvíz ábrái (megoldást nem árulnak el; 0 nyers ^ és _). */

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
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';

// 1. Egyenes/fordított táblázat ? ismeretlennel
export function QuizDirectTablePrompt({
  title,
  xVals,
  yVals,
}: {
  title: string;
  xVals: string[];
  yVals: string[];
}) {
  const colW = 78;
  const startX = 96;
  return (
    <svg
      viewBox="0 0 440 116"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`${title} – értékpár táblázat ismeretlen értékkel`}
    >
      <text x={220} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      <rect x={28} y={30} width={384} height={72} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <line x1={28} y1={66} x2={412} y2={66} stroke={GRID} strokeWidth={1.4} />
      <line x1={startX} y1={30} x2={startX} y2={102} stroke={GRID} strokeWidth={1.4} />
      <text x={62} y={53} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        x
      </text>
      <text x={62} y={89} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        y
      </text>
      {xVals.map((xv, i) => {
        const cx = startX + i * colW + colW / 2;
        const isQ = yVals[i] === '?';
        return (
          <g key={`col-${i}`}>
            {i > 0 && <line x1={startX + i * colW} y1={30} x2={startX + i * colW} y2={102} stroke={GRID} strokeWidth={1.2} />}
            <text x={cx} y={53} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
              {xv}
            </text>
            {isQ && <rect x={cx - 18} y={72} width={36} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />}
            <text x={cx} y={89} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isQ ? ROSE : INDIGO}>
              {yVals[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// 2. Hiperbola grafikon egy adott ponttal és egy ? koordinátával
export function QuizInverseGraphPrompt({
  knownX,
  knownY,
  queryX,
}: {
  knownX: number;
  knownY: number;
  queryX: number;
}) {
  return (
    <svg
      viewBox="0 0 420 176"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Fordított arányosság grafikonja (${knownX}; ${knownY}) ponttal és (${queryX}; ?) ismeretlen ponttal`}
    >
      <text x={210} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Fordított arányosság grafikonja (x · y = állandó)
      </text>
      {/* Tengelyek */}
      <line x1={52} y1={148} x2={366} y2={148} stroke={SLATE} strokeWidth={1.7} />
      <polygon points="372,148 363,144 363,152" fill={SLATE} />
      <text x={378} y={152} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x
      </text>
      <line x1={52} y1={154} x2={52} y2={34} stroke={SLATE} strokeWidth={1.7} />
      <polygon points="52,28 48,37 56,37" fill={SLATE} />
      <text x={40} y={36} fontSize={11.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Hiperbola görbe */}
      <path d="M 86 42 Q 112 122 346 136" fill="none" stroke={PURPLE} strokeWidth={2.5} />

      {/* Ismert pont */}
      <line x1={126} y1={148} x2={126} y2={76} stroke={INDIGO} strokeWidth={1.1} strokeDasharray="3,3" />
      <line x1={52} y1={76} x2={126} y2={76} stroke={INDIGO} strokeWidth={1.1} strokeDasharray="3,3" />
      <circle cx={126} cy={76} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.5} />
      <text x={126} y={163} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        {knownX}
      </text>
      <text x={44} y={80} textAnchor="end" fontSize={11} fontWeight={700} fill={INDIGO}>
        {knownY}
      </text>
      <text x={136} y={70} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        ({knownX}; {knownY})
      </text>

      {/* Keresett pont */}
      <line x1={264} y1={148} x2={264} y2={122} stroke={ROSE} strokeWidth={1.1} strokeDasharray="3,3" />
      <line x1={52} y1={122} x2={264} y2={122} stroke={ROSE} strokeWidth={1.1} strokeDasharray="3,3" />
      <circle cx={264} cy={122} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={264} y={163} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        {queryX}
      </text>
      <text x={44} y={126} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        ?
      </text>
      <text x={274} y={116} fontSize={11} fontWeight={700} fill={ROSE}>
        ({queryX}; ?)
      </text>
    </svg>
  );
}

// 3. Arányos osztás sávdiagram (? jelöléssel)
export function QuizRatioBarPrompt({
  parts,
  totalLabel,
  highlightIndex,
}: {
  parts: number[];
  totalLabel: string;
  highlightIndex: number;
}) {
  const sum = parts.reduce((a, b) => a + b, 0);
  const totalW = 360;
  const startX = 40;
  const colors = [
    { bg: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { bg: LILAC, stroke: PURPLE, text: DARK_PURPLE },
    { bg: TEAL_BG, stroke: TEAL, text: TEAL },
  ];

  let curX = startX;
  return (
    <svg
      viewBox="0 0 440 128"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Arányos osztás sávdiagram: ${parts.join(' : ')} arány, összesen ${totalLabel}`}
    >
      <text x={220} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Összesen: {totalLabel} (arány: {parts.join(' : ')})
      </text>
      <path d="M 40 36 L 40 30 L 400 30 L 400 36" fill="none" stroke={MUTED} strokeWidth={1.4} />
      {parts.map((p, idx) => {
        const w = (p / sum) * totalW;
        const x = curX;
        curX += w;
        const c = colors[idx % colors.length];
        const isHi = idx === highlightIndex;
        return (
          <g key={`seg-${idx}`}>
            <rect
              x={x + 1}
              y={44}
              width={w - 2}
              height={40}
              rx={6}
              fill={c.bg}
              stroke={isHi ? ROSE : c.stroke}
              strokeWidth={isHi ? 2.2 : 1.5}
            />
            <text x={x + w / 2} y={68} textAnchor="middle" fontSize={12} fontWeight={700} fill={c.text}>
              {p} rész
            </text>
            {isHi && (
              <text x={x + w / 2} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>
                ?
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// 4. Térképi méretarány ábra
export function QuizMapScalePrompt({ scaleText, mapDist }: { scaleText: string; mapDist: string }) {
  return (
    <svg
      viewBox="0 0 420 132"
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Térkép ${scaleText} méretaránnyal, két pont távolsága a térképen ${mapDist}`}
    >
      <rect x={24} y={16} width={372} height={100} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <rect x={274} y={24} width={112} height={24} rx={6} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={330} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        M = {scaleText}
      </text>

      {/* Két település és szakasz */}
      <line x1={74} y1={72} x2={336} y2={72} stroke={PURPLE} strokeWidth={2.4} strokeDasharray="5,4" />
      <circle cx={74} cy={72} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.5} />
      <circle cx={336} cy={72} r={5.5} fill={TEAL} stroke="#ffffff" strokeWidth={1.5} />
      <text x={74} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        A pont
      </text>
      <text x={336} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        B pont
      </text>
      <text x={205} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Térképen: {mapDist}
      </text>
      <text x={205} y={98} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Valóságban: ?
      </text>
    </svg>
  );
}

// 5. Grafikon-felismerés (alapdíjas nem-origós egyenes)
export function QuizNonProportionalGraphPrompt() {
  return (
    <svg
      viewBox="0 0 380 162"
      className="w-full max-w-sm mx-auto block"
      role="img"
      aria-label="Koordinátarendszerben (0; 1200) pontból induló, emelkedő egyenes grafikonja"
    >
      <line x1={62} y1={132} x2={336} y2={132} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="342,132 333,128 333,136" fill={SLATE} />
      <text x={348} y={136} fontSize={11.5} fontWeight={700} fill={SLATE}>
        x (km)
      </text>
      <line x1={62} y1={138} x2={62} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="62,18 58,27 66,27" fill={SLATE} />
      <text x={52} y={24} textAnchor="end" fontSize={11.5} fontWeight={700} fill={SLATE}>
        y (Ft)
      </text>

      {/* Egyenes (0; 1200)-ból indul */}
      <line x1={62} y1={96} x2={302} y2={36} stroke={ROSE} strokeWidth={2.6} />
      <circle cx={62} cy={96} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={54} y={100} textAnchor="end" fontSize={10.5} fontWeight={700} fill={ROSE}>
        1200
      </text>
      <text x={54} y={145} textAnchor="end" fontSize={10.5} fill={MUTED}>
        0
      </text>

      <circle cx={182} cy={66} r={4} fill={INDIGO} />
      <line x1={182} y1={132} x2={182} y2={66} stroke={INDIGO} strokeWidth={1} strokeDasharray="3,3" />
      <text x={182} y={146} textAnchor="middle" fontSize={10.5} fill={INDIGO}>
        2
      </text>
      <text x={192} y={62} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        (2; 2000)
      </text>
    </svg>
  );
}
