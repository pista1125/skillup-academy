/** 2.6 Törtrész és visszakövetkeztetés az egészre – altéma-specifikus SVG-ábrák (a közösek: '../figures'). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ON = '#ddd6fe';
const ON2 = '#c7d2fe';
const USED = '#e2e8f0';
const REST = '#ffe4e6';

function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = 10 * dir;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

// ─────────────────────────────────────────────────────────────
// 1. PartWholeBar – törtrész vagy visszakövetkeztetés az egészre
// ─────────────────────────────────────────────────────────────

export function PartWholeBar({
  parts,
  filled,
  wholeLabel,
  partLabel,
  restLabel,
  cellText,
  width = 350,
}: {
  parts: number;
  filled: number;
  wholeLabel?: string;
  partLabel?: string;
  restLabel?: string;
  cellText?: string;
  width?: number;
}) {
  const padX = 16;
  const topSpace = wholeLabel ? 34 : 10;
  const H = 34;
  const botSpace = partLabel || restLabel ? 38 : 12;
  const totalW = width + padX * 2;
  const height = topSpace + H + botSpace;
  const cw = width / parts;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      role="img"
      aria-label="Szakaszos ábra törtrészhez"
      style={{ maxWidth: Math.min(440, totalW * 1.12) }}
    >
      {wholeLabel && (
        <g>
          <path d={hBrace(padX + 1, padX + width - 1, topSpace - 4, -1)} fill="none" stroke={SLATE} strokeWidth={1.6} />
          <text x={padX + width / 2} y={14} textAnchor="middle" fontSize={13} fontWeight={800} fill={wholeLabel.includes('?') ? ROSE : SLATE}>
            {wholeLabel}
          </text>
        </g>
      )}

      {Array.from({ length: parts }, (_, k) => {
        const isOn = k < filled;
        const x = padX + k * cw;
        return (
          <g key={k}>
            <rect x={x} y={topSpace} width={cw} height={H} fill={isOn ? ON : '#ffffff'} stroke={PURPLE} strokeWidth={1.7} />
            {cellText && (
              <text x={x + cw / 2} y={topSpace + H / 2 + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isOn ? '#4c1d95' : MUTED}>
                {cellText}
              </text>
            )}
          </g>
        );
      })}

      {partLabel && (
        <g>
          <path d={hBrace(padX + 1, padX + filled * cw - 1, topSpace + H + 4, 1)} fill="none" stroke={PURPLE} strokeWidth={1.6} />
          <text x={padX + (filled * cw) / 2} y={topSpace + H + 28} textAnchor="middle" fontSize={13} fontWeight={800} fill={partLabel.includes('?') ? ROSE : PURPLE}>
            {partLabel}
          </text>
        </g>
      )}

      {restLabel && (
        <g>
          <path d={hBrace(padX + filled * cw + 1, padX + width - 1, topSpace + H + 4, 1)} fill="none" stroke={ROSE} strokeWidth={1.6} />
          <text x={padX + filled * cw + ((parts - filled) * cw) / 2} y={topSpace + H + 28} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
            {restLabel}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. RemainderCascade – „a maradék törtrésze” kétsoros szalagmodell
// ─────────────────────────────────────────────────────────────

export function RemainderCascade({
  parts1,
  used1,
  parts2,
  used2,
  label1 = '1. lépés',
  label2 = 'maradék',
  finalLabel = 'végső maradék',
  width = 340,
}: {
  parts1: number;
  used1: number;
  parts2: number;
  used2: number;
  label1?: string;
  label2?: string;
  finalLabel?: string;
  width?: number;
}) {
  const padX = 16;
  const y1 = 26;
  const H = 30;
  const y2 = y1 + H + 26;
  const totalW = width + padX * 2;
  const height = y2 + H + 36;

  const cw1 = width / parts1;
  const remStart = padX + used1 * cw1;
  const remW = (parts1 - used1) * cw1;
  const cw2 = remW / parts2;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${height}`}
      role="img"
      aria-label="A maradék törtrésze szalagmodell"
      style={{ maxWidth: Math.min(440, totalW * 1.12) }}
    >
      {/* 1. sor felirat */}
      <text x={padX + (used1 * cw1) / 2} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        {label1}
      </text>
      <text x={remStart + remW / 2} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {label2}
      </text>

      {/* 1. sor */}
      {Array.from({ length: parts1 }, (_, k) => {
        const isUsed = k < used1;
        return (
          <rect
            key={`r1-${k}`}
            x={padX + k * cw1}
            y={y1}
            width={cw1}
            height={H}
            fill={isUsed ? USED : ON}
            stroke={isUsed ? '#94a3b8' : PURPLE}
            strokeWidth={1.6}
          />
        );
      })}

      {/* Szaggatott összekötő vonalak a maradékhoz */}
      <line x1={remStart} x2={remStart} y1={y1 + H} y2={y2} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={remStart + remW} x2={remStart + remW} y1={y1 + H} y2={y2} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* 2. sor (csak a maradék újraosztva) */}
      {Array.from({ length: parts2 }, (_, k) => {
        const isUsed = k < used2;
        return (
          <rect
            key={`r2-${k}`}
            x={remStart + k * cw2}
            y={y2}
            width={cw2}
            height={H}
            fill={isUsed ? ON2 : REST}
            stroke={isUsed ? INDIGO : ROSE}
            strokeWidth={1.6}
          />
        );
      })}

      {/* Végső maradék kapcsos zárójel */}
      <path d={hBrace(remStart + used2 * cw2 + 1, remStart + remW - 1, y2 + H + 4, 1)} fill="none" stroke={ROSE} strokeWidth={1.6} />
      <text x={remStart + used2 * cw2 + ((parts2 - used2) * cw2) / 2} y={y2 + H + 28} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        {finalLabel}
      </text>
    </svg>
  );
}
