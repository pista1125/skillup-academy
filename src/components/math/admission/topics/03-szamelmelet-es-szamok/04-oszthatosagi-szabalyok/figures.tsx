/** 3.4 Oszthatósági szabályok – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const EMERALD = '#059669';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// Utolsó 1, 2 vagy 3 számjegy kiemelése (2/5/10, 4/25/100, 8/1000)
// ─────────────────────────────────────────────────────────────

export function LastDigitsHighlight({
  digits,
  highlightCount,
  divisorLabel,
  ruleNote,
  result,
  maxWidth = 420,
}: {
  digits: string[];
  highlightCount: 1 | 2 | 3;
  divisorLabel: string;
  ruleNote?: string;
  /** Ha `'?'`, a kvízben nem árulja el az eredményt. */
  result?: string;
  maxWidth?: number;
}) {
  const cw = 42;
  const ch = 46;
  const gap = 6;
  const pad = 18;
  const n = digits.length;
  const hiStart = Math.max(0, n - highlightCount);
  const digitsW = n * cw + (n - 1) * gap;
  const resW = result ? 116 : 0;
  const contentW = digitsW + resW;
  const W = Math.max(
    440,
    pad * 2 + contentW,
    ruleNote ? ruleNote.length * 6.5 + 28 : 0,
    divisorLabel.length * 6.8 + 28,
  );
  const x0 = (W - contentW) / 2;
  const topY = 26;
  const H = ruleNote ? 132 : 108;

  const hiX1 = x0 + hiStart * (cw + gap) - 4;
  const hiX2 = x0 + (n - 1) * (cw + gap) + cw + 4;
  const hiMid = (hiX1 + hiX2) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Utolsó számjegyek vizsgálata" style={{ maxWidth }}>
      <text x={x0 + digitsW / 2} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>
        {divisorLabel}
      </text>

      {/* Kiemelő keret az utolsó 1/2/3 jegy körül */}
      <rect
        x={hiX1}
        y={topY - 4}
        width={hiX2 - hiX1}
        height={ch + 8}
        rx={9}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth={2}
      />

      {digits.map((d, i) => {
        const x = x0 + i * (cw + gap);
        const isHi = i >= hiStart;
        return (
          <g key={`${d}-${i}`}>
            <rect
              x={x}
              y={topY}
              width={cw}
              height={ch}
              rx={7}
              fill={isHi ? '#fff' : '#f1f5f9'}
              stroke={isHi ? PURPLE : '#cbd5e1'}
              strokeWidth={isHi ? 1.8 : 1.2}
            />
            <text
              x={x + cw / 2}
              y={topY + 31}
              textAnchor="middle"
              fontSize={22}
              fontWeight={700}
              fill={isHi ? '#4c1d95' : MUTED}
            >
              {d}
            </text>
          </g>
        );
      })}

      {/* Alsó nyíl / címke a kiemelt végződéshez */}
      <path d={`M ${hiMid} ${topY + ch + 10} l -5 7 l 10 0 z`} fill={PURPLE} />
      <text x={hiMid} y={topY + ch + 30} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        {highlightCount === 1
          ? 'csak az utolsó jegy számít'
          : highlightCount === 2
            ? 'az utolsó 2 jegy együtt'
            : 'az utolsó 3 jegy együtt'}
      </text>

      {ruleNote && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={11.5} fill={SLATE}>
          {ruleNote}
        </text>
      )}

      {result && (
        <g>
          <line x1={hiX2 + 8} x2={hiX2 + 30} y1={topY + ch / 2} y2={topY + ch / 2} stroke={INDIGO} strokeWidth={2} />
          <path d={`M ${hiX2 + 36} ${topY + ch / 2} l -7 -4.5 l 0 9 z`} fill={INDIGO} />
          <rect
            x={hiX2 + 42}
            y={topY + 4}
            width={62}
            height={ch - 8}
            rx={8}
            fill={result === '?' ? SOFT_INDIGO : SOFT_EMERALD}
            stroke={result === '?' ? INDIGO : EMERALD}
            strokeWidth={1.8}
          />
          <text
            x={hiX2 + 73}
            y={topY + ch / 2 + 6}
            textAnchor="middle"
            fontSize={16}
            fontWeight={700}
            fill={result === '?' ? '#312e81' : '#065f46'}
          >
            {result}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Számjegyek összege (3-mal és 9-cel oszthatóság)
// ─────────────────────────────────────────────────────────────

export function DigitSumDiagram({
  digits,
  sum,
  note,
  hideSum = false,
  maxWidth = 420,
}: {
  digits: string[];
  sum: string;
  note?: string;
  hideSum?: boolean;
  maxWidth?: number;
}) {
  const cw = 36;
  const plusW = 20;
  const pad = 16;
  const n = digits.length;
  const exprW = n * cw + (n - 1) * plusW;
  const sumW = 54;
  const eqW = 26;
  const W = Math.max(440, pad * 2 + exprW + eqW + sumW, note ? note.length * 6.5 + 28 : 0);
  const x0 = (W - (exprW + eqW + sumW)) / 2;
  const y = 20;
  const ch = 40;
  const H = note ? 96 : 74;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számjegyek összege" style={{ maxWidth }}>
      {digits.map((d, i) => {
        const x = x0 + i * (cw + plusW);
        return (
          <g key={`${d}-${i}`}>
            <rect x={x} y={y} width={cw} height={ch} rx={7} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
            <text x={x + cw / 2} y={y + 27} textAnchor="middle" fontSize={19} fontWeight={700} fill="#312e81">
              {d}
            </text>
            {i < n - 1 && (
              <text x={x + cw + plusW / 2} y={y + 26} textAnchor="middle" fontSize={18} fontWeight={700} fill={PURPLE}>
                +
              </text>
            )}
          </g>
        );
      })}

      <text x={x0 + exprW + eqW / 2} y={y + 26} textAnchor="middle" fontSize={19} fontWeight={700} fill={SLATE}>
        =
      </text>

      <rect
        x={x0 + exprW + eqW}
        y={y}
        width={sumW}
        height={ch}
        rx={8}
        fill={hideSum ? '#f1f5f9' : LILAC}
        stroke={hideSum ? MUTED : PURPLE}
        strokeWidth={2}
      />
      <text
        x={x0 + exprW + eqW + sumW / 2}
        y={y + 27}
        textAnchor="middle"
        fontSize={19}
        fontWeight={700}
        fill={hideSum ? SLATE : '#4c1d95'}
      >
        {hideSum ? '?' : sum}
      </text>

      {note && (
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Összetett oszthatóság felbontása relatív prím párokra
// ─────────────────────────────────────────────────────────────

export function CompositeSplitCard({
  pairs = [
    { target: '6', factors: '2 és 3', ok: true },
    { target: '12', factors: '3 és 4', ok: true },
    { target: '15', factors: '3 és 5', ok: true },
    { target: '36', factors: '4 és 9', ok: true },
    { target: '12', factors: '2 és 6', ok: false },
  ],
  maxWidth = 440,
}: {
  pairs?: { target: string; factors: string; ok: boolean }[];
  maxWidth?: number;
}) {
  const cols = pairs.length;
  const cw = 76;
  const gap = 8;
  const pad = 14;
  const W = pad * 2 + cols * cw + (cols - 1) * gap;
  const H = 122;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Összetett oszthatósági szabályok felbontása" style={{ maxWidth }}>
      <text x={W / 2} y={16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Csak relatív prím (közös osztó nélküli) tényezőkre bontható!
      </text>
      {pairs.map((p, i) => {
        const x = pad + i * (cw + gap);
        const bg = p.ok ? LILAC : SOFT_ROSE;
        const stroke = p.ok ? PURPLE : ROSE;
        const text = p.ok ? '#4c1d95' : '#9f1239';
        return (
          <g key={`${p.target}-${p.factors}-${i}`}>
            <rect x={x} y={26} width={cw} height={84} rx={8} fill={bg} stroke={stroke} strokeWidth={1.7} />
            <text x={x + cw / 2} y={50} textAnchor="middle" fontSize={18} fontWeight={800} fill={text}>
              {p.target}
            </text>
            <text x={x + cw / 2} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill={stroke}>
              ↓
            </text>
            <text x={x + cw / 2} y={85} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={text}>
              {p.factors}
            </text>
            <text x={x + cw / 2} y={102} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={p.ok ? EMERALD : ROSE}>
              {p.ok ? '✓ jó' : '✗ hibás!'}
            </text>
            {!p.ok && (
              <line x1={x + 8} y1={96} x2={x + cw - 8} y2={42} stroke={ROSE} strokeWidth={1.8} opacity={0.55} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Hiányzó számjegyes sablon (pl. 3 a 7 b)
// ─────────────────────────────────────────────────────────────

export function MissingDigitPattern({
  slots,
  footer,
  maxWidth = 440,
}: {
  slots: { value: string; label?: string; accent?: 'fixed' | 'purple' | 'rose' | 'indigo' }[];
  footer?: string;
  maxWidth?: number;
}) {
  const gap = 12;
  const pad = 18;
  const measured = slots.map((s) => {
    const len = s.value.length;
    const fontSize = len <= 2 ? 22 : len <= 4 ? 18 : 14.5;
    const boxW = len <= 2 ? 64 : len <= 4 ? 76 : Math.max(88, len * 10 + 18);
    const colW = Math.max(boxW, s.label ? s.label.length * 6.5 + 8 : 0);
    return { ...s, boxW, colW, fontSize };
  });
  const slotsW =
    measured.reduce((acc, s) => acc + s.colW, 0) + Math.max(0, measured.length - 1) * gap;
  const W = Math.max(440, pad * 2 + slotsW, footer ? footer.length * 6.5 + 28 : 0);
  const x0 = (W - slotsW) / 2;
  const H = footer ? 108 : 84;

  const styles = {
    fixed: { bg: '#f1f5f9', stroke: '#94a3b8', text: SLATE },
    purple: { bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    rose: { bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
    indigo: { bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
  };

  let curX = x0;
  const positioned = measured.map((s) => {
    const cx = curX + s.colW / 2;
    curX += s.colW + gap;
    return { ...s, cx, boxX: cx - s.boxW / 2 };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Hiányzó számjegyes sablon" style={{ maxWidth }}>
      {positioned.map((s, i) => {
        const st = styles[s.accent ?? 'fixed'];
        const isUnknown = s.accent && s.accent !== 'fixed';
        return (
          <g key={`${s.value}-${i}`}>
            <rect
              x={s.boxX}
              y={12}
              width={s.boxW}
              height={44}
              rx={8}
              fill={st.bg}
              stroke={st.stroke}
              strokeWidth={isUnknown ? 2.2 : 1.4}
              strokeDasharray={isUnknown ? '5 3' : undefined}
            />
            <text
              x={s.cx}
              y={34 + s.fontSize * 0.34}
              textAnchor="middle"
              fontSize={s.fontSize}
              fontWeight={800}
              fill={st.text}
            >
              {s.value}
            </text>
            {s.label && (
              <text x={s.cx} y={73} textAnchor="middle" fontSize={11} fontWeight={600} fill={st.text}>
                {s.label}
              </text>
            )}
          </g>
        );
      })}
      {footer && (
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Paritási műveletszabályok (páros / páratlan)
// ─────────────────────────────────────────────────────────────

export function ParityRulesGrid({ maxWidth = 440 }: { maxWidth?: number }) {
  const W = 430;
  const H = 136;
  const cards = [
    { title: 'Összeadás / kivonás', lines: ['Páros ± Páros = Páros', 'Páratlan ± Páratlan = Páros', 'Páros ± Páratlan = Páratlan'], bg: SOFT_INDIGO, stroke: INDIGO, color: '#312e81' },
    { title: 'Szorzás', lines: ['Páros · bármi = Páros', 'Páratlan · Páratlan = Páratlan', '(elég egy páros tényező!)'], bg: LILAC, stroke: PURPLE, color: '#4c1d95' },
  ];
  const cw = 196;
  const gap = 14;
  const x0 = (W - (2 * cw + gap)) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Paritási szabályok összeadásnál és szorzásnál" style={{ maxWidth }}>
      {cards.map((c, i) => {
        const x = x0 + i * (cw + gap);
        return (
          <g key={c.title}>
            <rect x={x} y={10} width={cw} height={114} rx={10} fill={c.bg} stroke={c.stroke} strokeWidth={1.7} />
            <text x={x + cw / 2} y={32} textAnchor="middle" fontSize={13} fontWeight={800} fill={c.color}>
              {c.title}
            </text>
            {c.lines.map((line, li) => (
              <text key={line} x={x + cw / 2} y={56 + li * 22} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
