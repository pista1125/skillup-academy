import { useState, type DragEvent } from 'react';
import { toast } from 'sonner';
import { Hand, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { assignTeam, setTeams, type SpeedMathPlayer, type SpeedMathSession } from '@/services/speedMathService';
import { TEAMS } from './teams';

/**
 * Csapatverseny-panel a tanári (gazda) nézethez: csapatszám, keverés és KÉZI beosztás.
 * Egy diákot át lehet húzni egy másik csapatba, vagy (érintőképernyőn, kivetítőn) rákattintani,
 * majd a célcsapatra kattintani. Az újonnan érkezők továbbra is a legkisebb csapatba kerülnek,
 * a kézzel beosztottak a helyükön maradnak (új körben is).
 */
export function TeamPanel({ session, players }: { session: SpeedMathSession; players: SpeedMathPlayer[] }) {
  const teams = session.teams ?? 0;
  const [selected, setSelected] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  const changeTeams = (n: number, shuffle = false) => {
    setSelected(null);
    setTeams(session, players, n, shuffle).catch(() => toast.error('Nem sikerült a csapatbeosztás.'));
  };

  const move = (playerId: string, team: number) => {
    setSelected(null);
    const p = players.find((x) => x.id === playerId);
    if (!p || p.team === team) return;
    assignTeam(session.id, playerId, team).catch(() => toast.error('Nem sikerült áttenni a diákot.'));
  };

  const onDrop = (e: DragEvent, team: number) => {
    e.preventDefault();
    setDragOver(null);
    const id = e.dataTransfer.getData('text/plain');
    if (id) move(id, team);
  };

  const selectedPlayer = players.find((p) => p.id === selected);

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-black text-slate-800 dark:text-slate-100">Csapatverseny</h3>
          <p className="text-xs text-slate-500">
            A csapatok fejenkénti átlaga dönt, így a létszámkülönbség nem számít. Az újonnan érkezők a legkisebb csapatba kerülnek – onnan bárkit áttehetsz.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[0, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => changeTeams(n)}
              className={cn(
                'h-10 px-3 rounded-xl border-2 text-sm font-black',
                teams === n ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300',
              )}
            >
              {n === 0 ? 'Egyéni' : `${n} csapat`}
            </button>
          ))}
          {teams >= 2 && (
            <Button variant="outline" size="sm" onClick={() => changeTeams(teams, true)} className="h-10 rounded-xl font-bold">
              <Shuffle className="w-4 h-4 mr-1.5" /> Keverés
            </Button>
          )}
        </div>
      </div>

      {teams >= 2 && (
        <>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300" aria-live="polite">
            <Hand className="w-3.5 h-3.5" />
            {selectedPlayer
              ? `${selectedPlayer.name} kiválasztva – kattints arra a csapatra, ahová át szeretnéd tenni.`
              : 'Húzd át a diákot egy másik csapatba, vagy kattints a nevére, majd a célcsapatra.'}
          </p>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TEAMS.slice(0, teams).map((t, i) => {
              const members = players.filter((p) => p.team === i).sort((a, b) => a.name.localeCompare(b.name, 'hu'));
              const isTarget = selectedPlayer != null && selectedPlayer.team !== i;
              return (
                <div
                  key={t.name}
                  data-testid={`team-${i}`}
                  role={isTarget ? 'button' : undefined}
                  tabIndex={isTarget ? 0 : undefined}
                  aria-label={isTarget ? `Áthelyezés ide: ${t.name}` : undefined}
                  onClick={() => isTarget && selected && move(selected, i)}
                  onKeyDown={(e) => {
                    if (isTarget && selected && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      move(selected, i);
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                    setDragOver(i);
                  }}
                  onDragLeave={() => setDragOver((d) => (d === i ? null : d))}
                  onDrop={(e) => onDrop(e, i)}
                  className={cn(
                    'rounded-2xl border-2 p-3 min-h-[96px] transition-all',
                    t.soft,
                    isTarget && 'cursor-pointer ring-2 ring-indigo-400/60 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 hover:scale-[1.02]',
                    dragOver === i && 'scale-[1.03] ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900',
                  )}
                >
                  <div className="flex items-center gap-1.5 font-black">
                    <span className={cn('h-3 w-3 rounded-full', t.dot)} /> {t.name} ({members.length})
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {members.length === 0 && <span className="text-xs font-semibold opacity-60">Húzz ide valakit</span>}
                    {members.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', m.id);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragEnd={() => setDragOver(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected((s) => (s === m.id ? null : m.id));
                        }}
                        aria-pressed={selected === m.id}
                        title="Húzd át, vagy kattints rá, majd a célcsapatra"
                        className={cn(
                          'px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-900/80 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-sm cursor-grab active:cursor-grabbing border border-transparent hover:border-indigo-300',
                          selected === m.id && 'border-indigo-500 ring-2 ring-indigo-400 bg-indigo-50 dark:bg-indigo-950',
                        )}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
