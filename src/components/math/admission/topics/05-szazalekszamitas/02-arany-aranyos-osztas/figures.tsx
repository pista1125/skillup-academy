import { useId } from 'react';

/** 5.2 Arány, arányos osztás – altéma-specifikus SVG-ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const EMERALD = '#059669';
const AMBER = '#d97706';
const ROSE = '#e11d48';
const SLATE = '#334155';
const MUTED = '#64748b';

const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';

const PART_THEMES = [
  { fill: LILAC, stroke: PURPLE, text: '#4c1d95' },
  { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46' },
  { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
  { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e' },
] as const;

type ColorKey = 'purple' | 'emerald' | 'indigo' | 'amber' | 'rose';

function themeFor(key: ColorKey) {
  switch (key) {
    case 'purple':
      return { fill: LILAC, stroke: PURPLE, text: '#4c1d95', accent: PURPLE };
    case 'emerald':
      return { fill: SOFT_EMERALD, stroke: EMERALD, text: '#065f46', accent: EMERALD };
    case 'indigo':
      return { fill: SOFT_INDIGO, stroke: INDIGO, text: '#312e81', accent: INDIGO };
    case 'amber':
      return { fill: SOFT_AMBER, stroke: AMBER, text: '#92400e', accent: AMBER };
    case 'rose':
      return { fill: SOFT_ROSE, stroke: ROSE, text: '#9f1239', accent: ROSE };
  }
}

// ─────────────────────────────────────────────────────────────
// 1. Színes egységrészekből álló szalagdiagram (arányos osztás)
// ─────────────────────────────────────────────────────────────

export function RatioPartsBar({
  parts,
  labels,
  totalLabel,
  diffLabel,
  partValueLabel,
  title,
  hideUnknown = false,
  maxWidth = 450,
}: {
  parts: number[];
  labels?: string[];
  totalLabel?: string;
  diffLabel?: string;
  partValueLabel?: string;
  title?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const W = 450;
  const totalUnits = Math.max(
    1,
    parts.reduce((acc, p) => acc + p, 0),
  );
  const topPad = title ? 32 : 12;
  const hasTopBracket = Boolean(totalLabel);
  const barY = topPad + (hasTopBracket ? 36 : 8);
  const barH = 44;
  const hasDiff = Boolean(diffLabel && parts.length >= 2);
  const hasFooter = Boolean(partValueLabel);
  const H = barY + barH + 28 + (hasDiff ? 32 : 0) + (hasFooter ? 28 : 0);

  const marginX = 24;
  const usableW = W - marginX * 2;
  const unitW = usableW / totalUnits;

  let cursorUnits = 0;
  const groupBoxes = parts.map((count, idx) => {
    const startX = marginX + cursorUnits * unitW;
    const width = count * unitW;
    cursorUnits += count;
    const theme = PART_THEMES[idx % PART_THEMES.length];
    return {
      idx,
      count,
      startX,
      width,
      label: labels?.[idx] ?? `${count} rész`,
      theme,
    };
  });

  const shownTotal = hideUnknown && totalLabel ? '?' : totalLabel;
  const shownDiff = hideUnknown && diffLabel ? '?' : diffLabel;
  const shownPart = hideUnknown && partValueLabel ? '1 rész = ?' : partValueLabel;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Arányos osztás egységrész-szalagdiagramja'}
      style={{ maxWidth }}
    >
      {title && (
        <text x={W / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Felső összeg-kapocs */}
      {totalLabel && (
        <g>
          <path
            d={`M ${marginX + 2} ${barY - 6} L ${marginX + 2} ${barY - 14} L ${W - marginX - 2} ${barY - 14} L ${W - marginX - 2} ${barY - 6}`}
            fill="none"
            stroke={SLATE}
            strokeWidth={1.6}
          />
          <rect
            x={W / 2 - 76}
            y={barY - 30}
            width={152}
            height={22}
            rx={11}
            fill={hideUnknown ? SOFT_ROSE : '#f8fafc'}
            stroke={hideUnknown ? ROSE : SLATE}
            strokeWidth={1.4}
          />
          <text
            x={W / 2}
            y={barY - 15}
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={hideUnknown ? '#9f1239' : SLATE}
          >
            {shownTotal}
          </text>
        </g>
      )}

      {/* Egységrészek dobozai */}
      {groupBoxes.map((grp) => {
        const units = Array.from({ length: grp.count }, (_, uIdx) => {
          const ux = grp.startX + uIdx * unitW;
          return (
            <g key={`u-${grp.idx}-${uIdx}`}>
              <rect
                x={ux + 1.5}
                y={barY}
                width={Math.max(8, unitW - 3)}
                height={barH}
                rx={6}
                fill={grp.theme.fill}
                stroke={grp.theme.stroke}
                strokeWidth={1.8}
              />
              <text
                x={ux + unitW / 2}
                y={barY + barH / 2 + 5}
                textAnchor="middle"
                fontSize={unitW >= 34 ? 12.5 : 10.5}
                fontWeight={800}
                fill={grp.theme.text}
              >
                {hideUnknown ? '1' : '1 rész'}
              </text>
            </g>
          );
        });

        return (
          <g key={`grp-${grp.idx}`}>
            {units}
            <text
              x={grp.startX + grp.width / 2}
              y={barY + barH + 17}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={700}
              fill={grp.theme.text}
            >
              {grp.label}
            </text>
          </g>
        );
      })}

      {/* Különbség-kapocs az első két csoport eltéréséhez */}
      {diffLabel && parts.length >= 2 && (() => {
        const diffUnits = Math.abs(parts[1] - parts[0]);
        if (diffUnits === 0) return null;
        const diffStartUnits = Math.min(parts[0], parts[1]);
        const anchorStart =
          parts[1] > parts[0]
            ? marginX + (parts[0] + parts[0]) * unitW
            : marginX + parts[1] * unitW;
        const spanW = Math.max(54, diffUnits * unitW);
        const cx = Math.min(W - marginX - 64, Math.max(marginX + 64, anchorStart + spanW / 2));
        const bracketStart = parts[1] > parts[0]
          ? marginX + (parts[0] + diffStartUnits) * unitW
          : marginX + diffStartUnits * unitW;
        const bracketEnd = bracketStart + diffUnits * unitW;
        const dy = barY + barH + 26;

        return (
          <g>
            <path
              d={`M ${bracketStart + 2} ${dy} L ${bracketStart + 2} ${dy + 7} L ${bracketEnd - 2} ${dy + 7} L ${bracketEnd - 2} ${dy}`}
              fill="none"
              stroke={AMBER}
              strokeWidth={1.6}
            />
            <rect
              x={cx - 72}
              y={dy + 10}
              width={144}
              height={21}
              rx={10}
              fill={SOFT_AMBER}
              stroke={AMBER}
              strokeWidth={1.3}
            />
            <text x={cx} y={dy + 24.5} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
              Különbség: {shownDiff}
            </text>
          </g>
        );
      })()}

      {/* Alsó egységrész-érték kiemelés */}
      {partValueLabel && (
        <g>
          <rect
            x={W / 2 - 115}
            y={H - 26}
            width={230}
            height={22}
            rx={11}
            fill={hideUnknown ? SOFT_ROSE : SOFT_EMERALD}
            stroke={hideUnknown ? ROSE : EMERALD}
            strokeWidth={1.3}
          />
          <text
            x={W / 2}
            y={H - 11}
            textAnchor="middle"
            fontSize={12}
            fontWeight={800}
            fill={hideUnknown ? '#9f1239' : '#065f46'}
          >
            {shownPart}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Arányok összekapcsolása (a : b és b : c → a : b : c)
// ─────────────────────────────────────────────────────────────

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function RatioChainLink({
  a1 = 2,
  b1 = 3,
  b2 = 4,
  c2 = 5,
  labels = ['A', 'B', 'C'],
  hideUnknown = false,
  maxWidth = 450,
}: {
  a1?: number;
  b1?: number;
  b2?: number;
  c2?: number;
  labels?: [string, string, string];
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowDownId = `rcl-dn-${uid}`;
  const W = 450;
  const H = 228;

  const commonB = lcm(b1, b2);
  const mult1 = commonB / b1;
  const mult2 = commonB / b2;
  const finalA = a1 * mult1;
  const finalC = c2 * mult2;

  const colX = [88, 225, 362];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Két arány összekapcsolása a közös tag legkisebb közös többszörösével"
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowDownId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={PURPLE} />
        </marker>
      </defs>

      {/* Oszlopfejlécek */}
      {labels.map((lbl, idx) => {
        const theme = PART_THEMES[idx];
        return (
          <g key={`hdr-${lbl}`}>
            <rect
              x={colX[idx] - 34}
              y={8}
              width={68}
              height={24}
              rx={12}
              fill={theme.fill}
              stroke={theme.stroke}
              strokeWidth={1.5}
            />
            <text x={colX[idx]} y={24.5} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={theme.text}>
              {lbl}
            </text>
          </g>
        );
      })}

      {/* 1. sor: a : b */}
      <rect x={24} y={42} width={270} height={36} rx={9} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={colX[0]} y={65} textAnchor="middle" fontSize={15} fontWeight={800} fill="#4c1d95">
        {a1}
      </text>
      <text x={156} y={64} textAnchor="middle" fontSize={15} fontWeight={800} fill={MUTED}>
        :
      </text>
      <rect x={colX[1] - 24} y={47} width={48} height={26} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.4} />
      <text x={colX[1]} y={65} textAnchor="middle" fontSize={15} fontWeight={800} fill="#92400e">
        {b1}
      </text>
      <rect x={312} y={47} width={118} height={26} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={371} y={64.5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
        {hideUnknown ? '1. arány (· ?)' : `szorozzuk ${mult1}-gyel`}
      </text>

      {/* 2. sor: b : c */}
      <rect x={156} y={90} width={270} height={36} rx={9} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <rect x={colX[1] - 24} y={95} width={48} height={26} rx={7} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.4} />
      <text x={colX[1]} y={113} textAnchor="middle" fontSize={15} fontWeight={800} fill="#92400e">
        {b2}
      </text>
      <text x={294} y={112} textAnchor="middle" fontSize={15} fontWeight={800} fill={MUTED}>
        :
      </text>
      <text x={colX[2]} y={113} textAnchor="middle" fontSize={15} fontWeight={800} fill="#312e81">
        {c2}
      </text>
      <rect x={20} y={95} width={118} height={26} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
      <text x={79} y={112.5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#312e81">
        {hideUnknown ? '2. arány (· ?)' : `szorozzuk ${mult2}-vel`}
      </text>

      {/* LKKT nyíl a közös B oszlopon */}
      <line x1={colX[1]} y1={128} x2={colX[1]} y2={156} stroke={PURPLE} strokeWidth={2.2} markerEnd={`url(#${arrowDownId})`} />
      <rect x={colX[1] + 12} y={132} width={144} height={22} rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.2} />
      <text x={colX[1] + 84} y={147} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#92400e">
        {hideUnknown ? `LKKT(${b1}; ${b2}) = ?` : `Közös B: LKKT(${b1}; ${b2}) = ${commonB}`}
      </text>

      {/* Közös zárósor: a : b : c */}
      <rect
        x={24}
        y={164}
        width={402}
        height={52}
        rx={12}
        fill={hideUnknown ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideUnknown ? ROSE : EMERALD}
        strokeWidth={1.8}
      />
      <text
        x={colX[0]}
        y={192}
        textAnchor="middle"
        fontSize={17}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : '#4c1d95'}
      >
        {hideUnknown ? '?' : finalA}
      </text>
      <text x={156} y={191} textAnchor="middle" fontSize={17} fontWeight={800} fill={MUTED}>
        :
      </text>
      <text
        x={colX[1]}
        y={192}
        textAnchor="middle"
        fontSize={17}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : '#065f46'}
      >
        {hideUnknown ? '?' : commonB}
      </text>
      <text x={294} y={191} textAnchor="middle" fontSize={17} fontWeight={800} fill={MUTED}>
        :
      </text>
      <text
        x={colX[2]}
        y={192}
        textAnchor="middle"
        fontSize={17}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : '#312e81'}
      >
        {hideUnknown ? '?' : finalC}
      </text>
      <text
        x={W / 2}
        y={209}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill={hideUnknown ? '#9f1239' : '#065f46'}
      >
        {hideUnknown ? 'Mennyi a közös A : B : C arány?' : `${labels[0]} : ${labels[1]} : ${labels[2]} = ${finalA} : ${commonB} : ${finalC}`}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Keverék-pohár / összetevők aránya
// ─────────────────────────────────────────────────────────────

export interface MixtureComponent {
  label: string;
  amountLabel: string;
  parts: number;
  color?: ColorKey;
}

export function MixtureBeakerDiagram({
  components,
  totalLabel,
  ratioLabel,
  title,
  hideUnknown = false,
  maxWidth = 440,
}: {
  components: MixtureComponent[];
  totalLabel?: string;
  ratioLabel?: string;
  title?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `mix-clip-${uid}`;
  const W = 440;
  const topOffset = title ? 26 : 4;
  const beakerX = 36;
  const beakerY = topOffset + 12;
  const beakerW = 128;
  const cardH = 34;
  const cardGap = 8;
  const rightAreaH = components.length * (cardH + cardGap) + 38;
  const beakerH = Math.max(148, rightAreaH);
  const H = beakerY + beakerH + 16;

  const totalParts = Math.max(
    1,
    components.reduce((acc, c) => acc + c.parts, 0),
  );

  // Rétegek alulról felfelé a pohárban
  let accH = 0;
  const layers = components.map((comp, idx) => {
    const defaultColors: ColorKey[] = ['purple', 'emerald', 'indigo', 'amber'];
    const th = themeFor(comp.color ?? defaultColors[idx % defaultColors.length]);
    const layerH = (comp.parts / totalParts) * (beakerH - 14);
    const layerY = beakerY + beakerH - accH - layerH;
    accH += layerH;
    return { comp, th, layerY, layerH, idx };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title ?? 'Keverék összetevőinek aránydiagramja'}
      style={{ maxWidth }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={beakerX + 3} y={beakerY + 3} width={beakerW - 6} height={beakerH - 6} rx={10} />
        </clipPath>
      </defs>

      {title && (
        <text x={W / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
          {title}
        </text>
      )}

      {/* Pohár rétegei */}
      <g clipPath={`url(#${clipId})`}>
        <rect x={beakerX} y={beakerY} width={beakerW} height={beakerH} fill="#f8fafc" />
        {layers.map((ly) => (
          <g key={`layer-${ly.idx}`}>
            <rect
              x={beakerX}
              y={ly.layerY}
              width={beakerW}
              height={ly.layerH + 1}
              fill={ly.th.fill}
              stroke={ly.th.stroke}
              strokeWidth={1.2}
            />
            {ly.layerH >= 22 && (
              <text
                x={beakerX + beakerW / 2}
                y={ly.layerY + ly.layerH / 2 + 4.5}
                textAnchor="middle"
                fontSize={12}
                fontWeight={800}
                fill={ly.th.text}
              >
                {ly.comp.parts} rész
              </text>
            )}
          </g>
        ))}
      </g>

      {/* Pohár kontúr + perem */}
      <rect
        x={beakerX}
        y={beakerY}
        width={beakerW}
        height={beakerH}
        rx={12}
        fill="none"
        stroke={SLATE}
        strokeWidth={2.4}
      />
      <line x1={beakerX - 6} y1={beakerY} x2={beakerX + beakerW + 6} y2={beakerY} stroke={SLATE} strokeWidth={3} strokeLinecap="round" />

      {/* Jobb oldali kártyák az összetevőkről */}
      {layers.map((ly) => {
        const cardY = beakerY + ly.idx * (cardH + cardGap);
        const shownAmount = hideUnknown && ly.comp.amountLabel.includes('?') ? '?' : ly.comp.amountLabel;
        return (
          <g key={`card-${ly.idx}`}>
            <rect
              x={192}
              y={cardY}
              width={228}
              height={cardH}
              rx={9}
              fill={ly.th.fill}
              stroke={ly.th.stroke}
              strokeWidth={1.5}
            />
            <text x={204} y={cardY + 21.5} fontSize={12.5} fontWeight={800} fill={ly.th.text}>
              {ly.comp.label} ({ly.comp.parts} rész)
            </text>
            <text x={408} y={cardY + 21.5} textAnchor="end" fontSize={12.5} fontWeight={800} fill={SLATE}>
              {shownAmount}
            </text>
          </g>
        );
      })}

      {/* Összeg és arány kártya alul */}
      <rect
        x={192}
        y={beakerY + beakerH - 36}
        width={228}
        height={36}
        rx={9}
        fill={hideUnknown ? SOFT_ROSE : '#f1f5f9'}
        stroke={hideUnknown ? ROSE : SLATE}
        strokeWidth={1.4}
      />
      <text
        x={306}
        y={beakerY + beakerH - 20}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        fill={hideUnknown ? '#9f1239' : SLATE}
      >
        {totalLabel ? (hideUnknown && totalLabel.includes('?') ? 'Teljes keverék: ?' : `Összesen: ${totalLabel}`) : `Összes rész: ${totalParts} rész`}
      </text>
      {ratioLabel && (
        <text
          x={306}
          y={beakerY + beakerH - 6}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={MUTED}
        >
          Arány: {ratioLabel}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Vizuális arány-egyszerűsítő és törtmentesítő kártya
// ─────────────────────────────────────────────────────────────

export interface SimplifyStep {
  ratioText: string;
  opText?: string;
  badge?: string;
}

export function RatioSimplifyCard({
  title,
  steps,
  footerNote,
  hideUnknown = false,
  maxWidth = 450,
}: {
  title: string;
  steps: SimplifyStep[];
  footerNote?: string;
  hideUnknown?: boolean;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `rsc-arr-${uid}`;
  const W = 450;
  const stepH = 54;
  const topPad = 42;
  const H = topPad + steps.length * stepH + (footerNote ? 30 : 8);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={PURPLE} />
        </marker>
      </defs>

      <rect x={8} y={6} width={W - 16} height={H - 12} rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={W / 2} y={27} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {steps.map((st, idx) => {
        const y = topPad + idx * stepH;
        const isLast = idx === steps.length - 1;
        const arrowOp = !isLast ? (steps[idx + 1]?.opText ?? st.opText) : undefined;
        const displayText = isLast && hideUnknown ? '? : ?' : st.ratioText;
        const fill = isLast ? (hideUnknown ? SOFT_ROSE : SOFT_EMERALD) : idx === 0 ? LILAC : SOFT_INDIGO;
        const stroke = isLast ? (hideUnknown ? ROSE : EMERALD) : idx === 0 ? PURPLE : INDIGO;
        const textFill = isLast ? (hideUnknown ? '#9f1239' : '#065f46') : idx === 0 ? '#4c1d95' : '#312e81';

        return (
          <g key={`step-${idx}`}>
            <rect x={28} y={y} width={240} height={34} rx={8} fill={fill} stroke={stroke} strokeWidth={1.7} />
            <text x={148} y={y + 22} textAnchor="middle" fontSize={14} fontWeight={800} fill={textFill}>
              {displayText}
            </text>

            {st.badge && (
              <rect x={282} y={y + 4} width={140} height={26} rx={7} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.1} />
            )}
            {st.badge && (
              <text x={352} y={y + 21} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
                {st.badge}
              </text>
            )}

            {!isLast && (
              <g>
                <line
                  x1={148}
                  y1={y + 35}
                  x2={148}
                  y2={y + stepH - 3}
                  stroke={PURPLE}
                  strokeWidth={2}
                  markerEnd={`url(#${arrowId})`}
                />
                {arrowOp && (
                  <g>
                    <rect
                      x={160}
                      y={y + 35}
                      width={176}
                      height={18}
                      rx={6}
                      fill={SOFT_AMBER}
                      stroke={AMBER}
                      strokeWidth={1.1}
                    />
                    <text x={248} y={y + 47.5} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#92400e">
                      {arrowOp}
                    </text>
                  </g>
                )}
              </g>
            )}
          </g>
        );
      })}

      {footerNote && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
          {footerNote}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Arányváltozás összehasonlítása (előtte → változás → utána)
// ─────────────────────────────────────────────────────────────

export function RatioChangeCompare({
  title,
  itemALabel,
  itemBLabel,
  beforeA,
  beforeB,
  afterA,
  afterB,
  changeBadge,
  constantSide = 'B',
  footerNote,
  maxWidth = 450,
}: {
  title: string;
  itemALabel: string;
  itemBLabel: string;
  beforeA: number;
  beforeB: number;
  afterA: number;
  afterB: number;
  changeBadge: string;
  constantSide?: 'A' | 'B';
  footerNote?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `rcc-arr-${uid}`;
  const W = 450;
  const H = footerNote ? 210 : 188;
  const maxUnits = Math.max(beforeA + beforeB, afterA + afterB, 1);
  const barX = 92;
  const maxBarW = 330;
  const unitW = maxBarW / maxUnits;

  const drawRow = (y: number, rowTitle: string, a: number, b: number) => {
    const wA = a * unitW;
    const wB = b * unitW;
    const aConst = constantSide === 'A';
    const bConst = constantSide === 'B';
    return (
      <g>
        <text x={18} y={y + 23} fontSize={12} fontWeight={800} fill={SLATE}>
          {rowTitle}
        </text>
        <rect
          x={barX}
          y={y}
          width={Math.max(24, wA - 2)}
          height={36}
          rx={7}
          fill={aConst ? SOFT_EMERALD : LILAC}
          stroke={aConst ? EMERALD : PURPLE}
          strokeWidth={aConst ? 2 : 1.6}
        />
        <text
          x={barX + wA / 2}
          y={y + 22.5}
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill={aConst ? '#065f46' : '#4c1d95'}
        >
          {itemALabel}: {a} rész
        </text>

        <rect
          x={barX + wA + 2}
          y={y}
          width={Math.max(24, wB - 2)}
          height={36}
          rx={7}
          fill={bConst ? SOFT_EMERALD : SOFT_INDIGO}
          stroke={bConst ? EMERALD : INDIGO}
          strokeWidth={bConst ? 2 : 1.6}
        />
        <text
          x={barX + wA + 2 + wB / 2}
          y={y + 22.5}
          textAnchor="middle"
          fontSize={12}
          fontWeight={800}
          fill={bConst ? '#065f46' : '#312e81'}
        >
          {itemBLabel}: {b} rész
        </text>
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      style={{ maxWidth }}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill={AMBER} />
        </marker>
      </defs>

      <rect x={8} y={6} width={W - 16} height={H - 12} rx={12} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={W / 2} y={26} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {title}
      </text>

      {drawRow(42, 'Előtte:', beforeA, beforeB)}

      {/* Középső nyíl + változás jelvény */}
      <line x1={barX + 36} y1={82} x2={barX + 36} y2={114} stroke={AMBER} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
      <rect x={barX + 54} y={86} width={264} height={24} rx={8} fill={SOFT_AMBER} stroke={AMBER} strokeWidth={1.3} />
      <text x={barX + 186} y={102} textAnchor="middle" fontSize={11} fontWeight={800} fill="#92400e">
        {changeBadge}
      </text>

      {drawRow(122, 'Utána:', afterA, afterB)}

      {footerNote && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
          {footerNote}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Geometriai arányfeladatok (háromszög 180° és téglalap K/2)
// ─────────────────────────────────────────────────────────────

export function GeometricRatioDiagram({
  maxWidth = 460,
}: {
  maxWidth?: number;
}) {
  const W = 460;
  const H = 192;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Geometriai arányfeladatok: háromszög szögei és téglalap félkerülete"
      style={{ maxWidth }}
    >
      {/* Bal kártya: Háromszög szögei */}
      <rect x={10} y={8} width={214} height={176} rx={12} fill="#faf5ff" stroke={PURPLE} strokeWidth={1.5} />
      <text x={117} y={27} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
        Háromszög szögei (2 : 3 : 4)
      </text>

      <polygon points="48,128 186,128 134,46" fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={66} y={122} fontSize={11.5} fontWeight={800} fill="#4c1d95">
        2x
      </text>
      <text x={156} y={122} fontSize={11.5} fontWeight={800} fill="#4c1d95">
        3x
      </text>
      <text x={127} y={68} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#4c1d95">
        4x
      </text>

      <rect x={24} y={142} width={186} height={30} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x={117} y={161} textAnchor="middle" fontSize={11} fontWeight={800} fill={SLATE}>
        2x + 3x + 4x = 180° (9 rész)
      </text>

      {/* Jobb kártya: Téglalap oldalai */}
      <rect x={236} y={8} width={214} height={176} rx={12} fill="#f0fdf4" stroke={EMERALD} strokeWidth={1.5} />
      <text x={343} y={27} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">
        Téglalap oldalai (2 : 3)
      </text>

      <rect x={274} y={52} width={136} height={74} rx={4} fill={SOFT_EMERALD} stroke="#94a3b8" strokeWidth={1.6} />
      {/* Kiemelt félkerület (alsó + jobb oldal) */}
      <polyline points="274,126 410,126 410,52" fill="none" stroke={EMERALD} strokeWidth={3.2} />
      <text x={342} y={118} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">
        b = 3x
      </text>
      <text x={428} y={93} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">
        a = 2x
      </text>
      <text x={342} y={76} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>
        a + b = K : 2
      </text>

      <rect x={250} y={142} width={186} height={30} rx={8} fill="#ffffff" stroke={EMERALD} strokeWidth={1.2} />
      <text x={343} y={161} textAnchor="middle" fontSize={11} fontWeight={800} fill={SLATE}>
        2x + 3x = K : 2 (félkerület!)
      </text>
    </svg>
  );
}
