import { useRef } from 'react';
import { MathText } from '../villamszamolas/MathText';
import { fmtNum, type NLItem } from './engine/items';

const W = 1000;
const X0 = 50;
const X1 = 950;
const Y = 70;
const xOf = (t: number) => X0 + Math.max(0, Math.min(1, t)) * (X1 - X0);

interface Props {
  item: NLItem;
  /** A diák jelölője (0–1), ha van. */
  marker?: number | null;
  /** A helyes hely (0–1) – felfedéskor vagy leolvasós feladatnál. */
  truth?: number | null;
  /** Leolvasós feladat: a helyes hely jelölve, de érték nélkül. */
  truthLabel?: string | null;
  /** Közös tippelés: a többiek tippjei (0–1). */
  cloud?: number[];
  onPick?: (t: number) => void;
}

/** Érintéssel/egérrel húzható jelölős számegyenes (SVG, a szélességhez igazodik). */
export function NumberLineTrack({ item, marker, truth, truthLabel, cloud, onPick }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  const pickAt = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg || !onPick) return;
    const rect = svg.getBoundingClientRect();
    const vx = ((clientX - rect.left) / rect.width) * W;
    onPick(Math.max(0, Math.min(1, (vx - X0) / (X1 - X0))));
  };

  const ticks = item.ticks > 0 ? Array.from({ length: item.ticks + 1 }, (_, i) => i / item.ticks) : [0, 1];
  const span = item.max - item.min;

  return (
    <div className="w-full select-none touch-none">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} 150`}
        className={onPick ? 'w-full cursor-crosshair' : 'w-full'}
        role={onPick ? 'slider' : 'img'}
        aria-label={`Számegyenes ${item.minLabel} és ${item.maxLabel} között`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={marker != null ? Math.round(marker * 100) : undefined}
        onPointerDown={(e) => {
          if (!onPick) return;
          dragging.current = true;
          (e.target as Element).setPointerCapture?.(e.pointerId);
          pickAt(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && pickAt(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* tapintható sáv (nagyobb célterület) */}
        <rect x={0} y={20} width={W} height={100} fill="transparent" />
        <line x1={X0 - 25} y1={Y} x2={X1 + 25} y2={Y} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth={4} strokeLinecap="round" />
        <polygon points={`${X1 + 35},${Y} ${X1 + 20},${Y - 8} ${X1 + 20},${Y + 8}`} className="fill-slate-700 dark:fill-slate-300" />
        {ticks.map((t, i) => {
          const end = i === 0 || i === ticks.length - 1;
          return (
            <g key={i}>
              <line x1={xOf(t)} y1={Y - (end ? 18 : 11)} x2={xOf(t)} y2={Y + (end ? 18 : 11)} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth={end ? 4 : 2.5} />
              {(end || item.labelTicks) && (
                <text x={xOf(t)} y={Y + 48} textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize={end ? 30 : 22} fontWeight={800}>
                  {end ? (i === 0 ? item.minLabel : item.maxLabel) : fmtNum(item.min + t * span, 3)}
                </text>
              )}
            </g>
          );
        })}
        {cloud?.map((t, i) => (
          <circle key={i} cx={xOf(t)} cy={Y - 30 - (i % 4) * 9} r={7} className="fill-indigo-500/60" />
        ))}
        {truth != null && (
          <g>
            <line x1={xOf(truth)} y1={Y - 34} x2={xOf(truth)} y2={Y + 8} className="stroke-emerald-600" strokeWidth={5} />
            <circle cx={xOf(truth)} cy={Y} r={10} className="fill-emerald-500 stroke-white" strokeWidth={3} />
            {truthLabel && (
              <text x={xOf(truth)} y={Y - 42} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400" fontSize={24} fontWeight={900}>
                {truthLabel}
              </text>
            )}
          </g>
        )}
        {marker != null && (
          <g>
            <polygon points={`${xOf(marker)},${Y - 4} ${xOf(marker) - 14},${Y - 34} ${xOf(marker) + 14},${Y - 34}`} className="fill-rose-500 stroke-white" strokeWidth={2} />
            <line x1={xOf(marker)} y1={Y - 4} x2={xOf(marker)} y2={Y + 14} className="stroke-rose-500" strokeWidth={4} />
          </g>
        )}
      </svg>
    </div>
  );
}

/** A kérdés szövege a feladat fajtája szerint. */
export function ItemPrompt({ item, big = false }: { item: NLItem; big?: boolean }) {
  return item.kind === 'place' ? (
    <p className={big ? 'text-3xl sm:text-5xl font-black' : 'text-2xl sm:text-3xl font-black'}>
      Hol van a(z) <span className="text-sky-600 dark:text-sky-400"><MathText text={item.label} /></span>?
    </p>
  ) : (
    <p className={big ? 'text-3xl sm:text-5xl font-black' : 'text-2xl sm:text-3xl font-black'}>Mennyi a zölddel jelölt szám?</p>
  );
}
