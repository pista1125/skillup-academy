import { Fragment, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** „számláló/nevező” minták (a „?” is lehet bármelyik helyén), pl. 1/2, 5/?, ?/12 */
const FRACTION_RE = /(\d+|\?)\/(\d+|\?)/g;

/** Emeletes tört: a számláló és a nevező egymás alatt, köztük törtvonal. */
export function StackedFraction({ num, den, className }: { num: string; den: string; className?: string }) {
  return (
    <span
      className={cn('inline-flex flex-col items-center align-middle leading-none mx-[0.08em]', className)}
      style={{ fontSize: '0.62em', verticalAlign: '-0.42em' }}
      role="math"
      aria-label={`${num} per ${den}`}
    >
      <span className="px-[0.12em] pb-[0.08em]">{num}</span>
      <span aria-hidden className="block self-stretch bg-current rounded-full" style={{ height: '0.09em', minHeight: 2 }} />
      <span className="px-[0.12em] pt-[0.08em]">{den}</span>
    </span>
  );
}

/** Szöveg, amelyben a „a/b” alakú törtek emeletes törtként jelennek meg. */
export function MathText({ text, className }: { text: string; className?: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(FRACTION_RE)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(<Fragment key={i++}>{text.slice(last, at)}</Fragment>);
    parts.push(<StackedFraction key={i++} num={m[1]} den={m[2]} />);
    last = at + m[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <span className={className}>{parts}</span>;
}
