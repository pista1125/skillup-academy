import { useState } from 'react';
import { pt as ptText, type Pt } from './engine/clues';

export interface PlaneMark {
  p: Pt;
  kind: 'wrong' | 'treasure' | 'lost';
}

interface Props {
  range: number;
  /** Kiemelt rácspontok (pl. a még lehetséges helyek). */
  highlight?: Pt[];
  marks?: PlaneMark[];
  onPick?: (p: Pt) => void;
}

const CELL = 40;
const PAD = 34;

/** Koordináta-rendszer kattintható rácspontokkal (SVG, a szélességhez igazodik). */
export function CoordinatePlane({ range: R, highlight = [], marks = [], onPick }: Props) {
  const [hover, setHover] = useState<Pt | null>(null);
  const size = 2 * R * CELL + 2 * PAD;
  const X = (x: number) => PAD + (x + R) * CELL;
  const Y = (y: number) => PAD + (R - y) * CELL;
  const step = R > 6 ? 2 : 1;
  const hi = new Set(highlight.map((p) => `${p.x},${p.y}`));
  const coords = Array.from({ length: 2 * R + 1 }, (_, i) => i - R);

  return (
    <div className="relative w-full max-w-[640px] mx-auto select-none">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto" role="img" aria-label={`Koordináta-rendszer −${R}-től ${R}-ig`}>
        {/* rácsvonalak */}
        {coords.map((c) => (
          <g key={c}>
            <line x1={X(c)} y1={Y(R)} x2={X(c)} y2={Y(-R)} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth={1} />
            <line x1={X(-R)} y1={Y(c)} x2={X(R)} y2={Y(c)} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth={1} />
          </g>
        ))}
        {/* tengelyek nyíllal */}
        <line x1={X(-R) - 10} y1={Y(0)} x2={X(R) + 18} y2={Y(0)} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth={2.5} />
        <line x1={X(0)} y1={Y(-R) + 10} x2={X(0)} y2={Y(R) - 18} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth={2.5} />
        <polygon points={`${X(R) + 26},${Y(0)} ${X(R) + 14},${Y(0) - 6} ${X(R) + 14},${Y(0) + 6}`} className="fill-slate-700 dark:fill-slate-300" />
        <polygon points={`${X(0)},${Y(R) - 26} ${X(0) - 6},${Y(R) - 14} ${X(0) + 6},${Y(R) - 14}`} className="fill-slate-700 dark:fill-slate-300" />
        <text x={X(R) + 20} y={Y(0) + 22} fontSize={18} fontWeight={800} className="fill-slate-700 dark:fill-slate-300">x</text>
        <text x={X(0) + 10} y={Y(R) - 12} fontSize={18} fontWeight={800} className="fill-slate-700 dark:fill-slate-300">y</text>
        {/* számozás */}
        {coords
          .filter((c) => c !== 0 && c % step === 0)
          .map((c) => (
            <g key={`l${c}`} className="fill-slate-500 dark:fill-slate-400" fontSize={13} fontWeight={700}>
              <text x={X(c)} y={Y(0) + 17} textAnchor="middle">{c < 0 ? `−${-c}` : c}</text>
              <text x={X(0) - 7} y={Y(c) + 4} textAnchor="end">{c < 0 ? `−${-c}` : c}</text>
            </g>
          ))}
        <text x={X(0) - 7} y={Y(0) + 17} textAnchor="end" fontSize={13} fontWeight={700} className="fill-slate-500">0</text>
        {/* rácspontok */}
        {coords.flatMap((x) =>
          coords.map((y) => {
            const key = `${x},${y}`;
            const isHi = hi.has(key);
            return (
              <g key={key}>
                <circle cx={X(x)} cy={Y(y)} r={isHi ? 7 : 3} className={isHi ? 'fill-amber-400/80 stroke-amber-600' : 'fill-slate-300 dark:fill-slate-700'} strokeWidth={isHi ? 1.5 : 0} />
                {onPick && (
                  <circle
                    cx={X(x)}
                    cy={Y(y)}
                    r={CELL / 2}
                    fill="transparent"
                    className="cursor-pointer"
                    onPointerEnter={() => setHover({ x, y })}
                    onPointerLeave={() => setHover(null)}
                    onClick={() => onPick({ x, y })}
                  >
                    <title>{ptText(x, y)}</title>
                  </circle>
                )}
              </g>
            );
          }),
        )}
        {hover && onPick && <circle cx={X(hover.x)} cy={Y(hover.y)} r={11} className="fill-none stroke-indigo-500" strokeWidth={3} pointerEvents="none" />}
        {/* jelölések */}
        {marks.map((m, i) =>
          m.kind === 'wrong' ? (
            <g key={i} className="stroke-rose-600" strokeWidth={4} strokeLinecap="round" pointerEvents="none">
              <line x1={X(m.p.x) - 9} y1={Y(m.p.y) - 9} x2={X(m.p.x) + 9} y2={Y(m.p.y) + 9} />
              <line x1={X(m.p.x) + 9} y1={Y(m.p.y) - 9} x2={X(m.p.x) - 9} y2={Y(m.p.y) + 9} />
            </g>
          ) : (
            <text key={i} x={X(m.p.x)} y={Y(m.p.y) + 11} textAnchor="middle" fontSize={32} pointerEvents="none" opacity={m.kind === 'lost' ? 0.7 : 1}>
              💰
            </text>
          ),
        )}
      </svg>
      {hover && onPick && (
        <div className="absolute top-2 left-2 rounded-lg bg-slate-900/85 text-white text-sm font-black px-2 py-1 pointer-events-none">{ptText(hover.x, hover.y)}</div>
      )}
    </div>
  );
}
