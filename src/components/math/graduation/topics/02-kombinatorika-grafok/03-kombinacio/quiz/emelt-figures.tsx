/**
 * 2.3 Kombináció, binomiális együtthatók – emelt szintű kvíz segítő SVG-ábrái.
 * Egyik ábra sem árulja el a megoldást (az ismeretlen „?”).
 */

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

/** 1. Ismétléses kombináció: n fajta rekesz és k egyforma golyó. */
export function EmeltStarsBarsHint({
  types = 4,
  items = 7,
  constraint,
}: {
  types?: number;
  items?: number;
  constraint?: string;
}) {
  const boxW = 72;
  const gap = 16;
  const totalW = types * boxW + (types - 1) * gap;
  const startX = (420 - totalW) / 2;

  return (
    <svg
      viewBox="0 0 420 132"
      className="w-full max-w-[420px] mx-auto block"
      role="img"
      aria-label={`${items} darab egyforma elem szétosztása ${types} fajta rekeszbe`}
    >
      {/* Felső golyók jelzése */}
      <text x="210" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        {items} darab (egyforma) elem → {types} különböző fajta
      </text>
      <g>
        {Array.from({ length: Math.min(items, 9) }, (_, i) => {
          const cx = 210 + (i - (Math.min(items, 9) - 1) / 2) * 24;
          return <circle key={i} cx={cx} cy="44" r="7.5" fill={PURPLE} />;
        })}
      </g>

      {/* Rekeszek */}
      {Array.from({ length: types }, (_, i) => {
        const x = startX + i * (boxW + gap);
        return (
          <g key={i}>
            <rect x={x} y="66" width={boxW} height="38" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
            <text x={x + boxW / 2} y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
              {i + 1}. fajta
            </text>
          </g>
        );
      })}

      <text x="210" y="122" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={constraint ? ROSE : MUTED}>
        {constraint ? `${constraint}  |  lehetőségek = ?` : 'Sorrend nem számít, ismétlés megengedett — lehetőségek = ?'}
      </text>
    </svg>
  );
}

/** 2. Binomiális kifejtés céltag kártyája. */
export function EmeltBinomialTermCard({
  expr,
  target,
}: {
  expr: string;
  target: string;
}) {
  return (
    <svg
      viewBox="0 0 420 104"
      className="w-full max-w-[420px] mx-auto block"
      role="img"
      aria-label={`A ${expr} hatvány kifejtésében keresett tag: ${target}`}
    >
      <rect x="16" y="14" width="184" height="74" rx="12" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
      <text x="108" y="42" textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>
        Hatvány
      </text>
      <text x="108" y="68" textAnchor="middle" fontSize="15" fontWeight="700" fill={DARK_INDIGO}>
        {expr}
      </text>

      <line x1="206" y1="51" x2="232" y2="51" stroke={PURPLE} strokeWidth="2.2" />
      <polygon points="236,51 228,46 228,56" fill={PURPLE} />

      <rect x="242" y="14" width="162" height="74" rx="12" fill="#fff1f2" stroke={ROSE} strokeWidth="1.6" />
      <text x="323" y="42" textAnchor="middle" fontSize="11" fontWeight="600" fill={ROSE}>
        Keresett tag
      </text>
      <text x="323" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill={SLATE}>
        {target}
      </text>
    </svg>
  );
}

/** 3. Rácsutak tiltott C ponttal (piros X jelzéssel). */
export function EmeltGridForbidden({
  cols = 5,
  rows = 3,
  forbidden = { x: 2, y: 1 },
}: {
  cols?: number;
  rows?: number;
  forbidden?: { x: number; y: number };
}) {
  const cell = 38;
  const x0 = 46;
  const y0 = 24;
  const w = cols * cell;
  const h = rows * cell;
  const fx = x0 + forbidden.x * cell;
  const fy = y0 + (rows - forbidden.y) * cell;

  return (
    <svg
      viewBox={`0 0 ${w + 100} ${h + 62}`}
      className="w-full max-w-[380px] mx-auto block"
      role="img"
      aria-label={`${cols}×${rows}-as rács A-ból B-be, tiltott C(${forbidden.x},${forbidden.y}) ponttal`}
    >
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`v-${i}`}
          x1={x0 + i * cell}
          y1={y0}
          x2={x0 + i * cell}
          y2={y0 + h}
          stroke={GRID}
          strokeWidth="1.8"
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line
          key={`h-${j}`}
          x1={x0}
          y1={y0 + j * cell}
          x2={x0 + w}
          y2={y0 + j * cell}
          stroke={GRID}
          strokeWidth="1.8"
        />
      ))}

      <circle cx={x0} cy={y0 + h} r="6" fill={INDIGO} />
      <text x={x0 - 15} y={y0 + h + 5} fontSize="12.5" fontWeight="700" fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={x0 + w} cy={y0} r="6" fill={PURPLE} />
      <text x={x0 + w + 12} y={y0 + 5} fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        B
      </text>

      {/* Tiltott pont piros X */}
      <circle cx={fx} cy={fy} r="10" fill="#fff1f2" stroke={ROSE} strokeWidth="2" />
      <line x1={fx - 5} y1={fy - 5} x2={fx + 5} y2={fy + 5} stroke={ROSE} strokeWidth="2.4" />
      <line x1={fx + 5} y1={fy - 5} x2={fx - 5} y2={fy + 5} stroke={ROSE} strokeWidth="2.4" />
      <text x={fx + 14} y={fy - 8} fontSize="11.5" fontWeight="700" fill={ROSE}>
        C (tiltott)
      </text>

      <text x={x0 + w / 2} y={y0 + h + 24} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>
        C-t elkerülő utak száma = ?
      </text>
    </svg>
  );
}

/** 4. Egész együtthatós összeg-egyenlet dobozos ábrázolása. */
export function EmeltEquationBoxes({
  vars = ['x₁', 'x₂', 'x₃', 'x₄'],
  sum = 10,
  cond = 'xᵢ ≥ 1 (pozitív egészek)',
}: {
  vars?: string[];
  sum?: number;
  cond?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 102"
      className="w-full max-w-[420px] mx-auto block"
      role="img"
      aria-label={`${vars.join(' + ')} = ${sum} egyenlet, feltétel: ${cond}`}
    >
      {vars.map((v, i) => {
        const x = 22 + i * 78;
        return (
          <g key={v}>
            <rect x={x} y="18" width="54" height="38" rx="9" fill={LILAC} stroke={PURPLE} strokeWidth="1.6" />
            <text x={x + 27} y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_PURPLE}>
              {v}
            </text>
            {i < vars.length - 1 && (
              <text x={x + 66} y="42" textAnchor="middle" fontSize="15" fontWeight="700" fill={SLATE}>
                +
              </text>
            )}
          </g>
        );
      })}
      <text x="336" y="42" textAnchor="middle" fontSize="15" fontWeight="700" fill={SLATE}>
        =
      </text>
      <rect x="352" y="18" width="50" height="38" rx="9" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
      <text x="377" y="42" textAnchor="middle" fontSize="15" fontWeight="700" fill={DARK_INDIGO}>
        {sum}
      </text>

      <text x="210" y="84" textAnchor="middle" fontSize="12" fontWeight="600" fill={ROSE}>
        {cond}  →  megoldások száma = ?
      </text>
    </svg>
  );
}
