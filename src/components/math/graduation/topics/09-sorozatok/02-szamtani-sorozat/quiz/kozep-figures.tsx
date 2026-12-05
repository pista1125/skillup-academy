/** 9.2 Számtani sorozat – a középszintű kvíz saját kis ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const GRID = '#e2e8f0';

/**
 * Sorozat grafikonja: az (n; a_n) pontok egy koordináta-rendszerben, NEM összekötve.
 * `values[i]` az (i + 1)-edik tag; a függőleges tengely `yMin`-től `yMax`-ig egész rácsvonalakkal.
 */
export function SequencePlot({
  values,
  yMin,
  yMax,
  nMax,
  maxWidth = 380,
}: {
  values: number[];
  yMin: number;
  yMax: number;
  nMax?: number;
  maxWidth?: number;
}) {
  const width = 360;
  const height = 240;
  const left = 40;
  const right = 18;
  const top = 16;
  const bottom = 34;
  const nTo = nMax ?? values.length + 2;
  const W = width - left - right;
  const H = height - top - bottom;
  const x = (n: number) => left + (n / nTo) * W;
  const y = (v: number) => top + ((yMax - v) / (yMax - yMin)) * H;
  const ys = Array.from({ length: yMax - yMin + 1 }, (_, i) => yMin + i);
  const ns = Array.from({ length: nTo }, (_, i) => i + 1);
  const y0 = y(Math.max(yMin, Math.min(0, yMax)));
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sorozat grafikonja" style={{ maxWidth }}>
      {ys.map((v) => (
        <line key={`h${v}`} x1={left} x2={left + W} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
      ))}
      {ns.map((n) => (
        <line key={`v${n}`} x1={x(n)} x2={x(n)} y1={top} y2={top + H} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={left} x2={left + W + 8} y1={y0} y2={y0} stroke={SLATE} strokeWidth={1.8} />
      <line x1={left} x2={left} y1={top + H} y2={top - 6} stroke={SLATE} strokeWidth={1.8} />
      <text x={left + W + 6} y={y0 + 16} fontSize={13} fontStyle="italic" fill={SLATE}>
        n
      </text>
      <text x={left + 6} y={top + 4} fontSize={13} fontStyle="italic" fill={SLATE}>
        aₙ
      </text>
      {ys.map((v) => (
        <text key={`ty${v}`} x={left - 6} y={y(v) + 4} textAnchor="end" fontSize={11} fill={MUTED}>
          {v}
        </text>
      ))}
      {ns.map((n) => (
        <text key={`tx${n}`} x={x(n)} y={y0 + 15} textAnchor="middle" fontSize={11} fill={MUTED}>
          {n}
        </text>
      ))}
      {values.map((v, i) => (
        <circle key={i} cx={x(i + 1)} cy={y(v)} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      ))}
    </svg>
  );
}

/**
 * Nézőtér felülnézetben: sorok egymás alatt, a színpad felé szűkülve. `labels[i]` az i-edik sor felirata
 * (pl. „16 szék”, „…”, „?”); az első sor van legközelebb a színpadhoz.
 */
export function SeatingRows({ labels, maxWidth = 380 }: { labels: string[]; maxWidth?: number }) {
  const width = 360;
  const rowH = 26;
  const top = 40;
  const height = top + labels.length * rowH + 10;
  const cx = width / 2;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Nézőtér sorai" style={{ maxWidth }}>
      <rect x={cx - 70} y={6} width={140} height={22} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={cx} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#4c1d95">
        színpad
      </text>
      {labels.map((lab, i) => {
        const w = 120 + i * 34;
        const yy = top + i * rowH;
        const isQ = lab.includes('?');
        const dots = lab === '…';
        return (
          <g key={i}>
            {!dots && (
              <rect x={cx - w / 2} y={yy} width={w} height={rowH - 8} rx={4} fill={isQ ? '#fff1f2' : '#f8fafc'} stroke={isQ ? ROSE : SLATE} strokeWidth={1.3} />
            )}
            <text x={cx} y={yy + 13.5} textAnchor="middle" fontSize={dots ? 16 : 12} fontWeight={700} fill={isQ ? ROSE : SLATE}>
              {lab}
            </text>
            {!dots && (
              <text x={cx - w / 2 - 8} y={yy + 13} textAnchor="end" fontSize={10.5} fill={MUTED}>
                {i === labels.length - 1 ? 'utolsó sor' : `${i + 1}. sor`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Gerendarakás oldalnézetben: alul a leghosszabb sor, felfelé soronként eggyel kevesebb.
 * Csak a legalsó és a legfelső sor darabszáma van kiírva, a sorok száma nem.
 */
export function BeamStack({ bottom, topCount, maxWidth = 360 }: { bottom: string; topCount: string; maxWidth?: number }) {
  const width = 340;
  const height = 140;
  const cx = 150;
  const r = 7;
  const shown = [9, 8, 7, 0, 3, 2];
  const rows = shown.length;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Gerendarakás" style={{ maxWidth }}>
      {shown.map((cnt, i) => {
        const yy = height - 20 - i * 2 * r * 1.15;
        if (cnt === 0) {
          return (
            <text key={i} x={cx} y={yy + 6} textAnchor="middle" fontSize={18} fill={MUTED}>
              ⋮
            </text>
          );
        }
        return (
          <g key={i}>
            {Array.from({ length: cnt }, (_, k) => (
              <circle key={k} cx={cx + (k - (cnt - 1) / 2) * 2 * r} cy={yy} r={r - 0.6} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
            ))}
          </g>
        );
      })}
      <text x={cx + 9 * r + 14} y={height - 16} fontSize={12.5} fontWeight={700} fill={SLATE}>
        legalsó sor: {bottom}
      </text>
      <text x={cx + 9 * r + 14} y={height - 20 - (rows - 1) * 2 * r * 1.15 + 4} fontSize={12.5} fontWeight={700} fill={SLATE}>
        legfelső sor: {topCount}
      </text>
      <text x={cx} y={12} textAnchor="middle" fontSize={11} fill={MUTED}>
        (a rajz csak vázlat, nem méretarányos)
      </text>
    </svg>
  );
}
