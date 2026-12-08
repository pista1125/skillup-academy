/** 7.4 Megtakarítás, hitel, törlesztés – emelt szintű kvíz saját ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const DARK_PURPLE = '#4c1d95';
const LILAC = '#ede9fe';
const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const BG_LIGHT = '#f8fafc';

/** 1. Törlesztési terv részlet (2 sor, egy cella „?”). */
export function EmeltAmortRow({
  row1,
  row2,
  maxWidth = 460,
}: {
  row1: [string, string, string, string, string];
  row2: [string, string, string, string, string];
  maxWidth?: number;
}) {
  const width = 460;
  const height = 114;
  const cols = [10, 56, 158, 256, 358, 450];
  const headers = ['Év', 'Nyitó', 'Kamat', 'Tőke', 'Záró'];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Törlesztési terv két sora ismeretlen cellával" style={{ maxWidth }}>
      <rect x={10} y={10} width={440} height={28} rx={5} fill={INDIGO} />
      {headers.map((h, i) => (
        <text key={h} x={(cols[i] + cols[i + 1]) / 2} y={28} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
          {h}
        </text>
      ))}
      {[row1, row2].map((r, rIdx) => {
        const y = 42 + rIdx * 32;
        return (
          <g key={rIdx}>
            <rect x={10} y={y} width={440} height={30} fill={rIdx === 0 ? BG_LIGHT : '#ffffff'} stroke={GRID} strokeWidth={0.9} />
            {r.map((val, c) => {
              const isQ = val.includes('?');
              return (
                <g key={c}>
                  {isQ && <rect x={cols[c] + 3} y={y + 3} width={cols[c + 1] - cols[c] - 6} height={24} rx={4} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />}
                  <text
                    x={(cols[c] + cols[c + 1]) / 2}
                    y={y + 19}
                    textAnchor="middle"
                    fontSize={10.5}
                    fontWeight={isQ || c === 0 ? 700 : 500}
                    fill={isQ ? ROSE : SLATE}
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Két banki hitelajánlat THM-összehasonlító kártyája. */
export function EmeltThmCompare({
  title,
  offerA,
  offerB,
  maxWidth = 450,
}: {
  title: string;
  offerA: { rate: string; fee: string };
  offerB: { rate: string; fee: string };
  maxWidth?: number;
}) {
  const width = 450;
  const height = 128;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Két banki hitelajánlat összehasonlítása kamattal és díjakkal" style={{ maxWidth }}>
      <text x={width / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>
      <rect x={16} y={30} width={196} height={84} rx={8} fill={AMBER_BG} fillOpacity={0.55} stroke={AMBER} strokeWidth={1.5} />
      <text x={114} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>
        „A” bank
      </text>
      <text x={114} y={70} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Kamat: {offerA.rate}
      </text>
      <text x={114} y={88} textAnchor="middle" fontSize={10} fill={ROSE} fontWeight={600}>
        Díj: {offerA.fee}
      </text>
      <text x={114} y={104} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        Összesen: ? Ft
      </text>

      <rect x={238} y={30} width={196} height={84} rx={8} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={1.5} />
      <text x={336} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        „B” bank
      </text>
      <text x={336} y={70} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Kamat: {offerB.rate}
      </text>
      <text x={336} y={88} textAnchor="middle" fontSize={10} fill={TEAL} fontWeight={600}>
        Díj: {offerB.fee}
      </text>
      <text x={336} y={104} textAnchor="middle" fontSize={10} fontWeight={700} fill={MUTED}>
        Összesen: ? Ft
      </text>
    </svg>
  );
}

/** 3. Előtörlesztés folyamata a futamidő közepén (? új törlesztőrészlet vagy futamidő). */
export function EmeltPrepayDiagram({
  remaining,
  prepay,
  leftTerm,
  questionLabel,
  maxWidth = 450,
}: {
  remaining: string;
  prepay: string;
  leftTerm: string;
  questionLabel: string;
  maxWidth?: number;
}) {
  const width = 450;
  const height = 112;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Előtörlesztés folyamata: fennálló tartozás csökkentése" style={{ maxWidth }}>
      <rect x={12} y={24} width={126} height={64} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={75} y={46} textAnchor="middle" fontSize={10} fill={MUTED}>
        Fennálló tőke
      </text>
      <text x={75} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        {remaining}
      </text>

      <text x={156} y={60} textAnchor="middle" fontSize={16} fontWeight={800} fill={ROSE}>
        −
      </text>

      <rect x={174} y={24} width={104} height={64} rx={8} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={226} y={46} textAnchor="middle" fontSize={10} fill={MUTED}>
        Előtörlesztés
      </text>
      <text x={226} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        {prepay}
      </text>

      <text x={294} y={60} textAnchor="middle" fontSize={16} fontWeight={800} fill={SLATE}>
        →
      </text>

      <rect x={312} y={24} width={126} height={64} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={375} y={44} textAnchor="middle" fontSize={10} fill={MUTED}>
        Hátralévő: {leftTerm}
      </text>
      <text x={375} y={68} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        {questionLabel}
      </text>
    </svg>
  );
}

/** 4. Induló tőke + rendszeres befizetés közös idővonalon. */
export function EmeltComboTimeline({
  initial,
  regular,
  rate,
  target,
  maxWidth = 450,
}: {
  initial: string;
  regular: string;
  rate: string;
  target: string;
  maxWidth?: number;
}) {
  const width = 450;
  const height = 118;
  const y = 70;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Induló tőke és rendszeres befizetés közös idővonala" style={{ maxWidth }}>
      <text x={width / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Induló tőke + év eleji befizetések ({rate} kamat)
      </text>
      <line x1={48} y1={y} x2={348} y2={y} stroke={SLATE} strokeWidth={2} />

      <circle cx={48} cy={y} r={6} fill={PURPLE} />
      <rect x={14} y={y - 38} width={82} height={24} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={55} y={y - 22} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DARK_PURPLE}>
        T₀ = {initial}
      </text>
      <text x={48} y={y + 20} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        0. év
      </text>

      {[118, 188, 258].map((x, idx) => (
        <g key={x}>
          <circle cx={x} cy={y} r={4.5} fill={TEAL} />
          <text x={x} y={y - 12} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
            +{regular}
          </text>
          <text x={x} y={y + 20} textAnchor="middle" fontSize={9.5} fill={MUTED}>
            {idx === 2 ? '…' : `${idx + 1}. év`}
          </text>
        </g>
      ))}

      <rect x={358} y={y - 22} width={80} height={44} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={398} y={y - 2} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        {target}
      </text>
      <text x={398} y={y + 14} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        n. év vége
      </text>
    </svg>
  );
}

/** 5. Fennálló tőketartozás alakulása a futamidő során (konkáv csökkenés). */
export function EmeltBalanceCurve({
  loan,
  midLabel,
  endLabel,
  maxWidth = 440,
}: {
  loan: string;
  midLabel: string;
  endLabel: string;
  maxWidth?: number;
}) {
  const width = 440;
  const height = 148;
  const x0 = 64;
  const xEnd = 394;
  const yTop = 30;
  const yBot = 116;
  const xMid = (x0 + xEnd) / 2;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Fennálló tőketartozás görbéje az idő függvényében" style={{ maxWidth }}>
      <line x1={x0} y1={yBot} x2={xEnd + 14} y2={yBot} stroke={SLATE} strokeWidth={1.6} />
      <line x1={x0} y1={yBot} x2={x0} y2={yTop - 10} stroke={SLATE} strokeWidth={1.6} />

      {/* Egyenes (lineáris fogyás referenciavonal) */}
      <line x1={x0} y1={yTop} x2={xEnd} y2={yBot} stroke={GRID} strokeWidth={1.4} strokeDasharray="4,4" />

      {/* Annuitásos tartozás görbe (felfelé domború) */}
      <path d={`M ${x0} ${yTop} Q ${xMid + 46} ${yTop + 14} ${xEnd} ${yBot}`} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Kérdéses pont a közepén */}
      <line x1={xMid} y1={yBot} x2={xMid} y2={62} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3,3" />
      <circle cx={xMid} cy={62} r={5.5} fill={ROSE_BG} stroke={ROSE} strokeWidth={2} />
      <text x={xMid + 8} y={56} fontSize={11} fontWeight={700} fill={ROSE}>
        H = ? Ft
      </text>

      <text x={x0 - 6} y={yTop + 4} textAnchor="end" fontSize={10} fontWeight={700} fill={SLATE}>
        {loan}
      </text>
      <text x={x0 - 6} y={yBot + 4} textAnchor="end" fontSize={10} fill={MUTED}>
        0
      </text>
      <text x={x0} y={yBot + 16} textAnchor="middle" fontSize={10} fill={MUTED}>
        0
      </text>
      <text x={xMid} y={yBot + 16} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        {midLabel}
      </text>
      <text x={xEnd} y={yBot + 16} textAnchor="middle" fontSize={10} fill={MUTED}>
        {endLabel}
      </text>
    </svg>
  );
}
