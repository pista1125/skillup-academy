import { SCREEN_FONT } from './fonts';
import { PT, type Cmd, type Page } from './types';

const f = (n: number) => +n.toFixed(3);

function node(c: Cmd, i: number) {
  switch (c.k) {
    case 'text':
      return (
        <text
          key={i} x={f(c.x)} y={f(c.y)} fontSize={f(c.size * PT)} fontWeight={c.bold ? 700 : 400}
          fill={c.color ?? '#000000'} xmlSpace="preserve"
          textAnchor={c.align === 'center' ? 'middle' : c.align === 'right' ? 'end' : 'start'}
        >
          {c.s}
        </text>
      );
    case 'line':
      return (
        <line
          key={i} x1={f(c.x1)} y1={f(c.y1)} x2={f(c.x2)} y2={f(c.y2)} stroke={c.color ?? '#000000'}
          strokeWidth={c.w} strokeDasharray={c.dash?.join(' ')}
        />
      );
    case 'rect':
      return (
        <rect
          key={i} x={f(c.x)} y={f(c.y)} width={f(c.w)} height={f(c.h)} fill={c.fill ?? 'none'}
          stroke={c.stroke ?? (c.fill ? 'none' : '#000000')} strokeWidth={c.lw}
          rx={c.r ? f(c.r) : undefined} strokeDasharray={c.dash?.join(" ")}
        />
      );
    case 'circle':
      return (
        <circle
          key={i} cx={f(c.cx)} cy={f(c.cy)} r={f(c.r)} fill={c.fill ?? 'none'}
          stroke={c.stroke ?? (c.fill ? 'none' : '#000000')} strokeWidth={c.lw}
        />
      );
    case 'image':
      return <image key={i} href={c.src} x={f(c.x)} y={f(c.y)} width={f(c.w)} height={f(c.h)} preserveAspectRatio="xMidYMid meet" />;
    case 'poly': {
      const pts = c.pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
      const props = { fill: c.fill ?? 'none', stroke: c.stroke ?? (c.fill ? 'none' : '#000000'), strokeWidth: c.lw };
      return c.closed ? <polygon key={i} points={pts} {...props} /> : <polyline key={i} points={pts} {...props} />;
    }
  }
}

/** Egy oldal képernyős előnézete – ugyanabból a rajzutasítás-listából, mint a PDF. */
export function SvgPage({ page, className, label }: { page: Page; className?: string; label?: string }) {
  return (
    <svg
      viewBox={`0 0 ${page.w} ${page.h}`} className={className} role="img" aria-label={label}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ fontFamily: `${SCREEN_FONT}, 'Noto Sans', sans-serif`, fontKerning: 'none', fontVariantLigatures: 'none', whiteSpace: 'pre' }}
    >
      <rect x={0} y={0} width={page.w} height={page.h} fill="#ffffff" />
      {page.cmds.map(node)}
    </svg>
  );
}
