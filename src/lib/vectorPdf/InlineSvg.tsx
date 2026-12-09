import { useMemo } from 'react';
import { SCREEN_FONT } from './fonts';
import { layoutInline } from './inline';
import { PT, type Inline, type Measure } from './types';

/**
 * Egy matematikai sor kis SVG-képe (szerkesztők melletti előnézethez), a szöveg
 * színével rajzolva; ugyanaz a szedés, mint a PDF-ben.
 */
export function InlineSvg({ inline, measure, size = 10, scale = 3, className }: {
  inline: Inline; measure: Measure; size?: number; scale?: number; className?: string;
}) {
  const box = useMemo(() => layoutInline(inline, size, measure), [inline, size, measure]);
  const top = box.asc + 0.6;
  const height = top + box.desc + 0.6;
  const paint = (c?: string) => (!c || c === '#000000' ? 'currentColor' : c);
  return (
    <svg
      viewBox={`0 ${-top} ${Math.max(box.w, 0.1)} ${height}`}
      style={{ height: `${height * scale}px`, width: `${box.w * scale}px`, fontFamily: `${SCREEN_FONT}, sans-serif`, fontKerning: 'none', whiteSpace: 'pre' }}
      className={className}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden
    >
      {box.cmds.map((c, i) => {
        switch (c.k) {
          case 'text':
            return <text key={i} x={c.x} y={c.y} fontSize={c.size * PT} fontWeight={c.bold ? 700 : 400} fill={paint(c.color)} xmlSpace="preserve">{c.s}</text>;
          case 'line':
            return <line key={i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} stroke={paint(c.color)} strokeWidth={c.w} />;
          case 'rect':
            return <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill={c.fill ? paint(c.fill) : 'none'} stroke={c.fill ? 'none' : paint(c.stroke)} strokeWidth={c.lw} />;
          case 'circle':
            return <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={c.fill ? paint(c.fill) : 'none'} stroke={paint(c.stroke)} strokeWidth={c.lw} />;
          case 'image':
            return <image key={i} href={c.src} x={c.x} y={c.y} width={c.w} height={c.h} />;
          case 'poly': {
            const pts = c.pts.map((p) => p.join(',')).join(' ');
            return c.closed
              ? <polygon key={i} points={pts} fill="none" stroke={paint(c.stroke)} strokeWidth={c.lw} />
              : <polyline key={i} points={pts} fill="none" stroke={paint(c.stroke)} strokeWidth={c.lw} />;
          }
        }
      })}
    </svg>
  );
}
