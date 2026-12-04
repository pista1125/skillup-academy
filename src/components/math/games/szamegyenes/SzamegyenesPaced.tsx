import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ArrowRight, Check, Eye, Hourglass, Trophy, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { setSessionStep, updatePlayer } from '@/services/speedMathService';
import { MathText } from '../villamszamolas/MathText';
import { parseLevel, parseTopics } from '../shared/gameMeta';
import type { PacedHostProps, PacedPlayerProps } from '../shared/types';
import { isGood, itemStream, pointsFor, posOf, relError, valueAt, type NLItem } from './engine/items';
import { ItemPrompt, NumberLineTrack } from './NumberLineTrack';

/** A közös tippelés feladatai (a session seedjéből, csak elhelyezős feladatok). */
export function pacedItems(seed: number, level: number, steps: number, topics?: string[]): NLItem[] {
  const next = itemStream(seed, level, true, topics);
  return Array.from({ length: steps }, () => next());
}

/** Diák: az aktuális feladatra egy tipp, a tanár fedi fel a helyes helyet. */
export function SzamegyenesPacedPlayer({ session, playerId, me }: PacedPlayerProps) {
  const level = parseLevel(session.typeIds, 5);
  const topicKey = parseTopics(session.typeIds).join(',');
  const items = useMemo(
    () => pacedItems(session.seed, level, session.steps ?? 10, topicKey ? topicKey.split(',') : undefined),
    [session.seed, level, session.steps, topicKey],
  );
  const step = session.step ?? 0;
  const item = items[Math.min(step, items.length - 1)];
  const [marker, setMarker] = useState<number | null>(null);
  const [markerStep, setMarkerStep] = useState(step);
  const [sending, setSending] = useState(false);
  if (markerStep !== step) {
    setMarkerStep(step);
    setMarker(null);
  }
  const sent = me?.tipStep === step && me?.tip != null;
  const myPos = sent ? me!.tip! : marker;
  const err = sent ? relError(item, valueAt(item, me!.tip!)) : null;

  const send = async () => {
    if (marker === null || !me || sent) return;
    setSending(true);
    const e = relError(item, valueAt(item, marker));
    try {
      await updatePlayer(session.id, playerId, {
        tip: marker,
        tipStep: step,
        score: me.score + pointsFor(e),
        answered: me.answered + 1,
        correct: me.correct + (isGood(e) ? 1 : 0),
      });
    } catch {
      toast.error('Nem sikerült elküldeni a tippet.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 text-center">
      <p className="text-sm font-bold text-slate-500">
        {step + 1}. / {items.length} feladat · {me?.name} · ⭐ {session.revealed || !sent ? (me?.score ?? 0) : '…'}
      </p>
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <ItemPrompt item={item} />
        <NumberLineTrack
          item={item}
          marker={myPos}
          truth={session.revealed ? posOf(item, item.value) : null}
          truthLabel={session.revealed ? item.label : null}
          onPick={!sent && !session.revealed ? setMarker : undefined}
        />
        {session.revealed ? (
          <p className={cn('rounded-2xl px-4 py-3 font-black', err !== null && isGood(err) ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800')}>
            {err === null ? 'Erre a feladatra nem tippeltél.' : `+${pointsFor(err)} pont – ${String(Math.round(err * 1000) / 10).replace('.', ',')}%-kal mellé.`} A helyes érték: <MathText text={item.label} />
          </p>
        ) : sent ? (
          <p className="flex items-center justify-center gap-2 font-bold text-slate-500">
            <Hourglass className="w-4 h-4 animate-pulse" /> Tipp elküldve – várd meg, amíg a tanár felfedi a helyes helyet!
          </p>
        ) : (
          <Button onClick={send} disabled={marker === null || sending} className="h-12 px-10 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black">
            <Check className="w-5 h-5 mr-2" /> Beküldöm a tippem
          </Button>
        )}
      </div>
    </div>
  );
}

/** Tanár (kivetítve): a tippek pontfelhőként, felfedés, következő feladat. */
export function SzamegyenesPacedHost({ session, players, onFinish }: PacedHostProps) {
  const level = parseLevel(session.typeIds, 5);
  const topicKey = parseTopics(session.typeIds).join(',');
  const items = useMemo(
    () => pacedItems(session.seed, level, session.steps ?? 10, topicKey ? topicKey.split(',') : undefined),
    [session.seed, level, session.steps, topicKey],
  );
  const step = session.step ?? 0;
  const item = items[Math.min(step, items.length - 1)];
  const tips = players.filter((p) => p.tipStep === step && p.tip != null).map((p) => p.tip as number);
  const last = step >= items.length - 1;
  const truth = posOf(item, item.value);
  const avgErr = tips.length ? tips.reduce((s, t) => s + relError(item, valueAt(item, t)), 0) / tips.length : null;
  const good = tips.filter((t) => isGood(relError(item, valueAt(item, t)))).length;

  return (
    <div className="space-y-5 text-center">
      <p className="text-sm font-black uppercase tracking-wider text-slate-500">
        {step + 1}. / {items.length} feladat
      </p>
      <div className="rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-4">
        <ItemPrompt item={item} big />
        <NumberLineTrack item={item} cloud={tips} truth={session.revealed ? truth : null} truthLabel={session.revealed ? item.label : null} />
        <div className="flex flex-wrap justify-center gap-3 text-sm font-bold">
          <span className="rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 inline-flex items-center gap-1.5">
            <Users className="w-4 h-4" /> Tippelt: {tips.length} / {players.length}
          </span>
          {session.revealed && avgErr !== null && (
            <>
              <span className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 px-3 py-1.5">3%-on belül: {good} fő</span>
              <span className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300 px-3 py-1.5">
                Átlagos eltérés: {String(Math.round(avgErr * 1000) / 10).replace('.', ',')}%
              </span>
            </>
          )}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {!session.revealed ? (
          <Button onClick={() => setSessionStep(session.id, { revealed: true }).catch(() => undefined)} className="h-12 px-8 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black">
            <Eye className="w-5 h-5 mr-2" /> Felfedés
          </Button>
        ) : last ? (
          <Button onClick={onFinish} className="h-12 px-8 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black">
            <Trophy className="w-5 h-5 mr-2" /> Eredményhirdetés
          </Button>
        ) : (
          <Button onClick={() => setSessionStep(session.id, { step: step + 1, revealed: false }).catch(() => undefined)} className="h-12 px-8 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black">
            Következő feladat <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        )}
      </div>
      <p className="text-xs text-slate-500">
        Tipp: felfedés előtt kérdezd meg, miért gondolják többen ugyanoda – a pontfelhőn jól látszanak a tipikus tévedések (pl. 1/3 ≈ 0,3).
      </p>
    </div>
  );
}
