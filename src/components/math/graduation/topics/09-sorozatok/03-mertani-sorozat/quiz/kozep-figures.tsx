/** 9.3 Mértani sorozat – a középszintű kvíz saját kis ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const GRID = '#e2e8f0';

/**
 * Szorzóugrások: a tagok dobozokban egymás mellett, fölöttük „×q” ívek.
 * `labels[i]` az (i + 1)-edik tag felirata (pl. „12”, „?”, üres = nem ismert, de nem is kérdés).
 */
export function MultiplyJumps({ labels, jumpLabel = '×q', maxWidth = 420 }: { labels: string[]; jumpLabel?: string; maxWidth?: number }) {
  const width = 420;
  const height = 130;
  const n = labels.length;
  const boxW = 62;
  const gap = (width - 20 - n * boxW) / Math.max(1, n - 1);
  const cx = (i: number) => 10 + boxW / 2 + i * (boxW + gap);
  const boxY = 62;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Szorzóugrások a tagok között" style={{ maxWidth }}>
      <defs>
        <marker id="mrt-k-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={PURPLE} />
        </marker>
      </defs>
      {labels.slice(0, -1).map((_, i) => {
        const x1 = cx(i) + 6;
        const x2 = cx(i + 1) - 6;
        const mid = (x1 + x2) / 2;
        return (
          <g key={`j${i}`}>
            <path d={`M${x1},${boxY - 4} Q${mid},${boxY - 46} ${x2},${boxY - 4}`} fill="none" stroke={PURPLE} strokeWidth={1.8} markerEnd="url(#mrt-k-arrow)" />
            <text x={mid} y={boxY - 30} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
              {jumpLabel}
            </text>
          </g>
        );
      })}
      {labels.map((lab, i) => {
        const isQ = lab.includes('?');
        return (
          <g key={`b${i}`}>
            <rect x={cx(i) - boxW / 2} y={boxY} width={boxW} height={34} rx={6} fill={isQ ? '#fff1f2' : LILAC} stroke={isQ ? ROSE : PURPLE} strokeWidth={1.5} />
            <text x={cx(i)} y={boxY + 22} textAnchor="middle" fontSize={15} fontWeight={700} fill={isQ ? ROSE : SLATE}>
              {lab}
            </text>
            <text x={cx(i)} y={boxY + 52} textAnchor="middle" fontSize={12} fontStyle="italic" fill={MUTED}>
              {`a${['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'][i] ?? ''}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Évenkénti oszlopdiagram (pl. kamatos kamat): az oszlopok magassága csak vázlatos,
 * a feliratok a `labels`-ből jönnek; a „?” feliratú oszlop rózsaszín. Nincs számozott függőleges tengely.
 */
export function GrowthBars({ labels, heights, caption, maxWidth = 420 }: { labels: string[]; heights: number[]; caption?: string; maxWidth?: number }) {
  const width = 420;
  const height = 210;
  const base = 168;
  const n = labels.length;
  const slot = (width - 40) / n;
  const barW = Math.min(56, slot * 0.6);
  const hMax = Math.max(...heights);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Évenkénti oszlopdiagram" style={{ maxWidth }}>
      <line x1={20} x2={width - 16} y1={base} y2={base} stroke={SLATE} strokeWidth={1.8} />
      {labels.map((lab, i) => {
        const h = (heights[i] / hMax) * 118;
        const x = 20 + slot * i + (slot - barW) / 2;
        const isQ = lab.includes('?');
        return (
          <g key={i}>
            <rect x={x} y={base - h} width={barW} height={h} rx={3} fill={isQ ? '#fff1f2' : LILAC} stroke={isQ ? ROSE : PURPLE} strokeWidth={1.4} strokeDasharray={isQ ? '5 3' : undefined} />
            <text x={x + barW / 2} y={base - h - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={isQ ? ROSE : SLATE}>
              {lab}
            </text>
            <text x={x + barW / 2} y={base + 16} textAnchor="middle" fontSize={11} fill={MUTED}>
              {i === 0 ? 'kezdetben' : `${i}. év végén`}
            </text>
          </g>
        );
      })}
      {caption && (
        <text x={width / 2} y={height - 6} textAnchor="middle" fontSize={11} fill={MUTED}>
          {caption}
        </text>
      )}
    </svg>
  );
}

/**
 * Pattogó labda oldalnézetben: a talaj fölötti ívek egyre alacsonyabbak (vázlat, nem méretarányos).
 * `labels[i]` az i-edik csúcsmagasság felirata (az első a leejtési magasság).
 */
export function BounceArcs({ labels, maxWidth = 440 }: { labels: string[]; maxWidth?: number }) {
  const width = 440;
  const height = 190;
  const ground = 160;
  const h0 = 120;
  const ratio = 0.72;
  const peaks = labels.map((_, i) => h0 * ratio ** i);
  const xs: number[] = [30];
  for (let i = 1; i <= labels.length; i++) xs.push(xs[i - 1] + (i === 1 ? 50 : 50 + 90 * ratio ** (i - 1)));
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Pattogó labda egyre kisebb ívei" style={{ maxWidth }}>
      <line x1={10} x2={width - 10} y1={ground} y2={ground} stroke={SLATE} strokeWidth={2} />
      {Array.from({ length: 22 }, (_, k) => (
        <line key={k} x1={14 + k * 20} x2={6 + k * 20} y1={ground + 2} y2={ground + 10} stroke={GRID} strokeWidth={1.5} />
      ))}
      {labels.map((lab, i) => {
        const isQ = lab.includes('?');
        const dots = lab === '…';
        const top = ground - peaks[i];
        if (i === 0) {
          return (
            <g key={i}>
              <path d={`M${xs[0]},${top} Q${xs[1] - 20},${top} ${xs[1]},${ground}`} fill="none" stroke={PURPLE} strokeWidth={1.8} strokeDasharray="4 3" />
              <circle cx={xs[0]} cy={top} r={7} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
              <text x={xs[0] + 12} y={top - 6} fontSize={12} fontWeight={700} fill={SLATE}>
                {lab}
              </text>
            </g>
          );
        }
        const a = xs[i];
        const b = xs[i + 1];
        const mid = (a + b) / 2;
        return (
          <g key={i}>
            <path d={`M${a},${ground} Q${mid},${ground - 2 * peaks[i]} ${b},${ground}`} fill="none" stroke={PURPLE} strokeWidth={1.8} strokeDasharray={dots ? '2 4' : '4 3'} />
            {!dots && <line x1={mid} x2={mid} y1={top} y2={ground} stroke={isQ ? ROSE : MUTED} strokeWidth={1} strokeDasharray="3 3" />}
            <text x={mid} y={top - 7} textAnchor="middle" fontSize={dots ? 15 : 11.5} fontWeight={700} fill={isQ ? ROSE : SLATE}>
              {lab}
            </text>
          </g>
        );
      })}
      <text x={width / 2} y={height - 6} textAnchor="middle" fontSize={11} fill={MUTED}>
        (vázlat, nem méretarányos)
      </text>
    </svg>
  );
}
