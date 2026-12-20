import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import { Crown, Power, Printer, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useStudentNames } from '@/services/studentNameService';
import { saveTournamentEntry, type SpeedMathSession } from '@/services/speedMathService';
import type { Badge, TrophySummary } from '../engine/badges';
import { teamOf } from '../teams';
import { printCertificates } from '../../shared/certificate';
import { certificateFor, type ResultRow, type TournamentResults } from './results';
import { ResultsTables } from './ResultsTables';

/** A felfedés lépései: 0 = dobpergés, 1 = 3. hely, 2 = 2. hely, 3 = győztes, 4 = teljes végeredmény. */
const STEP_MS = 1600;

interface Props {
  session: SpeedMathSession;
  results: TournamentResults;
  myUid: string | null;
  isHost: boolean;
  /** A saját bajnoki eredmény rögzítése a kitűzőkhöz (új kitűzőket ad vissza). */
  recordTrophy: (t: TrophySummary) => Badge[];
  onClose: () => void;
  onExit: () => void;
}

export function TournamentCeremony({ session, results, myUid, isHost, recordTrophy, onClose, onExit }: Props) {
  const nameOf = useStudentNames();
  const [step, setStep] = useState(0);
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const { rows, teamRows, totalRounds } = results;
  const title = session.title ?? 'Bajnokság';
  const me = rows.find((r) => r.uid === myUid) ?? null;
  const teams = session.teams ?? 0;
  const winnerTeam = results.format === 'points' && teams >= 2 ? teamRows[0] : undefined;
  const knockout = results.format === 'knockout';

  useEffect(() => {
    if (step >= 4) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), step === 0 ? STEP_MS + 400 : STEP_MS);
    return () => window.clearTimeout(id);
  }, [step]);

  useEffect(() => {
    if (step !== 3) return;
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.55 } });
    const id = window.setTimeout(() => {
      confetti({ particleCount: 120, angle: 60, spread: 70, origin: { x: 0, y: 0.7 } });
      confetti({ particleCount: 120, angle: 120, spread: 70, origin: { x: 1, y: 0.7 } });
    }, 500);
    return () => window.clearTimeout(id);
  }, [step]);

  // saját végeredmény mentése (egyszer) + bajnoki kitűzők
  const savedRef = useRef(false);
  useEffect(() => {
    if (!me || savedRef.current) return;
    savedRef.current = true;
    const teamPlace = me.team != null ? (teamRows.find((t) => t.team === me.team)?.place ?? null) : null;
    saveTournamentEntry({
      userId: me.uid,
      userName: me.name,
      sessionId: session.id,
      title: title.slice(0, 60),
      place: me.place,
      of: rows.length,
      points: me.points,
      totalScore: me.totalScore,
      rounds: totalRounds,
      team: me.team,
      teamPlace,
    }).catch(() => undefined);
    setNewBadges(recordTrophy({ place: me.place }));
  }, [me, rows.length, session.id, title, totalRounds, teamRows, recordTrophy]);

  const print = (list: ResultRow[]) => {
    if (!printCertificates(list.map((r) => certificateFor(session, { ...r, name: nameOf(r.uid, r.name) })))) {
      toast.error('A böngésző letiltotta az új ablakot – engedélyezd a felugró ablakokat.');
    }
  };

  // dobogó: 1., 2. és (ágrajzban akár két) 3. helyezett
  const first = rows.find((r) => r.place === 1);
  const second = rows.find((r) => r.place === 2 && r !== first) ?? rows[1];
  const thirds = rows.filter((r) => r.place === 3 && r !== first && r !== second).slice(0, 2);
  const third = thirds.length ? thirds : rows[2] ? [rows[2]] : [];
  const slots = [
    { rows: second ? [second] : [], showAt: 2, height: 'h-24 sm:h-32', color: 'from-slate-300 to-slate-400 text-slate-800', place: 2 },
    { rows: first ? [first] : [], showAt: 3, height: 'h-32 sm:h-40', color: 'from-amber-300 to-amber-500 text-amber-950', place: 1 },
    { rows: third, showAt: 1, height: 'h-16 sm:h-24', color: 'from-orange-300 to-orange-500 text-orange-950', place: 3 },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="text-center space-y-0.5">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-600">Eredményhirdetés</p>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">🏆 {title}</h2>
        <p className="text-xs text-slate-500">
          {knockout ? 'Kieséses ágrajz' : `${totalRounds} forduló`} · {rows.length} versenyző
        </p>
      </div>

      {step === 0 && (
        <div className="flex flex-col items-center gap-3 py-10" aria-live="polite">
          <span className="text-6xl animate-bounce">🥁</span>
          <p className="text-lg font-black text-slate-600 dark:text-slate-300 animate-pulse">És a bajnokság dobogósai…</p>
        </div>
      )}

      {step >= 1 && (
        <div className="flex items-end justify-center gap-2 sm:gap-4 pt-4 min-h-[14rem]" aria-live="polite">
          {slots.map((s) =>
            s.rows.length > 0 && step >= s.showAt ? (
              <div key={s.place} className="flex flex-col items-center w-24 sm:w-36 animate-in slide-in-from-bottom-8 fade-in zoom-in-90 duration-700">
                {s.place === 1 && <Crown className="w-8 h-8 text-amber-500 mb-1 animate-in zoom-in-50 duration-700" />}
                {s.rows.map((r) => (
                  <div key={r.uid} className="w-full text-center">
                    <div className="text-sm sm:text-base font-black text-slate-800 dark:text-white truncate">{r.name}</div>
                    <div className="text-xs font-bold text-slate-500 mb-1">{r.badge}</div>
                  </div>
                ))}
                <div className={cn('w-full rounded-t-2xl bg-gradient-to-b flex items-start justify-center pt-2 text-3xl sm:text-4xl font-black', s.height, s.color)}>
                  {s.place}
                </div>
              </div>
            ) : (
              <div key={'empty' + s.place} className="w-24 sm:w-36" />
            ),
          )}
        </div>
      )}

      {step >= 4 && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {winnerTeam && teamOf(winnerTeam.team) && (
            <p className="text-center text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              🏆 A(z) <span className={cn('px-2 rounded-xl', teamOf(winnerTeam.team)?.soft)}>{teamOf(winnerTeam.team)?.name}</span> csapat nyerte a bajnokságot!
            </p>
          )}

          {me && (
            <div className="rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white px-4 py-3 text-center shadow-md shadow-orange-500/20">
              <p className="text-xs font-bold opacity-90">A te eredményed</p>
              <p className="text-2xl sm:text-3xl font-black">
                {me.place}. hely <span className="text-lg opacity-90">/ {rows.length}</span>
              </p>
              <p className="text-sm font-semibold opacity-90">{me.detail}</p>
              {me.place <= 3 && (
                <Button onClick={() => print([me])} className="mt-2 h-9 rounded-xl bg-white text-orange-600 hover:bg-orange-50 font-black">
                  <Printer className="w-4 h-4 mr-2" /> Oklevelem nyomtatása
                </Button>
              )}
            </div>
          )}

          {newBadges.length > 0 && (
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-700 p-3 text-center">
              <p className="font-black text-amber-800 dark:text-amber-200 mb-2">Új kitűző!</p>
              <div className="flex flex-wrap justify-center gap-3">
                {newBadges.map((b) => (
                  <span key={b.id} className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-slate-900 px-3 py-2 font-bold shadow-sm animate-in zoom-in-75">
                    <span className="text-2xl">{b.icon}</span> {b.title}
                  </span>
                ))}
              </div>
            </div>
          )}

          <ResultsTables results={results} highlightUid={myUid} myTeam={me?.team ?? null} />

          <div className="flex flex-wrap justify-center gap-3">
            {isHost && rows.some((r) => r.place <= 3) && (
              <Button variant="outline" onClick={() => print(rows.filter((r) => r.place <= 3))} className="h-11 rounded-xl font-bold">
                <Printer className="w-4 h-4 mr-2" /> Oklevelek a dobogósoknak
              </Button>
            )}
            {isHost ? (
              <Button onClick={onClose} className="h-11 px-6 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-black">
                <Power className="w-4 h-4 mr-2" /> Bajnokság lezárása
              </Button>
            ) : (
              <Button onClick={onExit} className="h-11 px-6 rounded-xl font-black">
                <Trophy className="w-4 h-4 mr-2" /> Vissza a menübe
              </Button>
            )}
          </div>
          <p className="text-center text-xs text-slate-400">Az okleveleket később is kinyomtathatod: Profil → Aktivitásaim → Bajnokságok.</p>
        </div>
      )}

      {step < 4 && (
        <div className="text-center">
          <button type="button" onClick={() => setStep(4)} className="text-xs font-bold text-slate-400 hover:text-slate-600 underline-offset-2 hover:underline">
            Ugrás a végeredményre
          </button>
        </div>
      )}
    </div>
  );
}
