import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CalendarPlus, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  buildLiveSchedule,
  planReschedule,
  scheduleError,
  type LiveClassSettings,
  type LiveScheduleSettings,
} from '@/components/math/graduation/live/schedule';
import { MATH_WRITTEN_EXAMS } from '@/components/math/graduation/tools/examDates';
import {
  applyLiveSchedule,
  formatSessionDate,
  seedMissingSessions,
  sendLiveNotice,
  type LiveRegistration,
  type LiveSession,
} from '@/services/liveClassService';

const label = 'text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1';

/**
 * Admin: az egész órarend időpontjai. A mentés a meglévő órákat is áthelyezi; előtte látszik,
 * melyik óra honnan hova kerül, és egyenként ki lehet hagyni.
 */
export function AdminLiveScheduleCard({
  saved,
  sessions,
  regsBySession,
}: {
  saved: LiveClassSettings;
  sessions: LiveSession[] | null;
  regsBySession: Map<string, LiveRegistration[]>;
}) {
  const { firstTuesday, tueTime, thuTime, durationMin } = saved;
  const [draft, setDraft] = useState<LiveScheduleSettings>({ firstTuesday, tueTime, thuTime, durationMin });
  /** Kézi pipálás; alapból minden óra változik, kivéve az egyenként áthelyezetteket. */
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setDraft({ firstTuesday, tueTime, thuTime, durationMin });
  }, [firstTuesday, tueTime, thuTime, durationMin]);

  const error = scheduleError(draft);
  const changes = useMemo(() => planReschedule(draft, saved, sessions || [], Date.now()), [draft, saved, sessions]);
  const isPicked = (c: { id: string; individual: boolean }) => picked[c.id] ?? !c.individual;
  const chosen = changes.filter(isPicked);
  const missing = useMemo(() => {
    const ids = new Set((sessions || []).map((s) => s.id));
    return buildLiveSchedule(saved).filter((s) => !ids.has(s.id)).length;
  }, [sessions, saved]);
  const dirty =
    draft.firstTuesday !== firstTuesday || draft.tueTime !== tueTime || draft.thuTime !== thuTime || draft.durationMin !== durationMin;

  const year = draft.firstTuesday.slice(0, 4);
  const exam = MATH_WRITTEN_EXAMS.find((e) => e.iso.startsWith(year));
  const afterExam = exam ? chosen.filter((c) => c.to.getTime() >= new Date(exam.iso).getTime()).length : 0;

  const set = (patch: Partial<LiveScheduleSettings>) => setDraft((d) => ({ ...d, ...patch }));

  const save = async () => {
    if (error) {
      toast.error(error);
      return;
    }
    const moved = chosen.filter((c) => c.to.getTime() !== c.from.getTime());
    const affected = moved.filter((c) => (regsBySession.get(c.id) || []).length > 0);
    setBusy(true);
    try {
      await applyLiveSchedule(draft, chosen);
      const created = missing > 0 ? await seedMissingSessions({ ...saved, ...draft }) : 0;
      setPicked({});
      toast.success(
        [chosen.length ? `${chosen.length} óra módosítva.` : '', created ? `${created} óra létrehozva.` : ''].filter(Boolean).join(' ') ||
          'Időpontok mentve.',
      );
      if (
        affected.length > 0 &&
        window.confirm(`${affected.length} olyan óra időpontja változott, amelyre már van jelentkező. Küldjünk körlevelet minden résztvevőnek az új időpontokról?`)
      ) {
        const n = await sendLiveNotice({
          kind: 'custom',
          subject: 'Megváltozott órarend – élő érettségi felkészítő',
          message: `Megváltozott az alábbi órák időpontja:\n\n${affected.map((c) => `• ${c.title}: ${formatSessionDate(c.to)}`).join('\n')}\n\nA saját óráidat a profilod „Élő órák” fülén találod.`,
        });
        toast.success(`Értesítés elküldve ${n} diáknak.`);
      }
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center"><CalendarDays className="w-5 h-5" /></div>
        <div className="flex-1">
          <h4 className="font-black text-lg text-slate-800 dark:text-slate-100">Időpontok – az egész órarend</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Az első kedd dátumából számolja a 16 hetet. Mentéskor a meglévő órák is átkerülnek az új időpontra.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <label className={label}>
          <span>Első óra (kedd)</span>
          {/* A min egy keddi nap, a 7-es lépésköz miatt a naptárban csak keddek választhatók. */}
          <Input type="date" min="2026-09-01" step={7} value={draft.firstTuesday} onChange={(e) => set({ firstTuesday: e.target.value })} />
        </label>
        <label className={label}>
          <span>Kedd, kezdés</span>
          <Input type="time" value={draft.tueTime} onChange={(e) => set({ tueTime: e.target.value })} />
        </label>
        <label className={label}>
          <span>Csütörtök, kezdés</span>
          <Input type="time" value={draft.thuTime} onChange={(e) => set({ thuTime: e.target.value })} />
        </label>
        <label className={label}>
          <span>Óra hossza (perc)</span>
          <Input type="number" min={1} value={draft.durationMin || ''} onChange={(e) => set({ durationMin: Number(e.target.value) || 0 })} />
        </label>
      </div>

      {error && <p className="text-sm font-bold text-rose-600">{error}</p>}

      {changes.length > 0 && (
        <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 p-3 space-y-2">
          <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
            {chosen.length > 0 ? `Mentéskor ${chosen.length} óra időpontja vagy hossza változik:` : 'Ezek az órák egyedi időponton maradnak:'}
          </p>
          <ul className="max-h-64 overflow-y-auto space-y-1 text-xs text-slate-700 dark:text-slate-300">
            {changes.map((c) => (
              <li key={c.id}>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 accent-teal-600"
                    checked={isPicked(c)}
                    onChange={(e) => setPicked((p) => ({ ...p, [c.id]: e.target.checked }))}
                  />
                  <span>
                    <b>{c.title}</b>
                    {c.individual && <span className="text-violet-700 dark:text-violet-300"> (egyenként áthelyezve)</span>}
                    <br />
                    {formatSessionDate(c.from)} → <b>{formatSessionDate(c.to)}</b> · {c.durationMin} perc
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-slate-500">Amelyik elől kiveszed a pipát, az a mostani időpontján marad.</p>
        </div>
      )}
      {afterExam > 0 && (
        <p className="text-sm font-bold text-rose-600">Figyelem: {afterExam} óra az írásbeli érettségi ({exam!.label}) utánra kerülne.</p>
      )}

      <div className="flex justify-end">
        <Button
          onClick={save}
          disabled={busy || sessions === null || !!error || (!dirty && chosen.length === 0 && missing === 0)}
          className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white"
        >
          {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : missing > 0 ? <CalendarPlus className="w-4 h-4 mr-2" /> : <Save className="w-4 h-4 mr-2" />}
          {missing > 0 ? `Mentés és ${missing} hiányzó óra létrehozása` : chosen.length > 0 ? `Időpontok mentése (${chosen.length} óra)` : 'Időpontok mentése'}
        </Button>
      </div>
    </div>
  );
}
