import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { gameOf, getSession, setInviteStatus, subscribeMyInvites, type SpeedMathInvite } from '@/services/speedMathService';
import { GAME_META } from '../shared/gameMeta';

/**
 * Globális értesítés: ha a tanár Villámszámolásra hívja a diákot, a fejléc alatt jobb oldalt
 * felugrik egy kártya „Csatlakozom” gombbal – a diáknak nem kell megkeresnie a játékot.
 */
export function InviteWatcher() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [invites, setInvites] = useState<SpeedMathInvite[]>([]);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [closedSessions, setClosedSessions] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!user) {
      setInvites([]);
      return;
    }
    return subscribeMyInvites(user.uid, setInvites);
  }, [user]);

  const invite = invites.find((i) => !hidden.has(i.id) && !closedSessions.has(i.sessionId)) ?? null;

  // a már lezárt játékok meghívóit nem mutatjuk
  useEffect(() => {
    if (!invite) return;
    let alive = true;
    getSession(invite.sessionId)
      .then((s) => {
        if (alive && (!s || s.status === 'closed')) {
          setClosedSessions((prev) => new Set(prev).add(invite.sessionId));
          setInviteStatus(invite.id, 'dismissed').catch(() => undefined);
        }
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [invite]);

  if (!invite) return null;
  const meta = GAME_META[gameOf(invite)];
  // már a játékban van
  if (location.pathname.startsWith(meta.path) && location.search.includes(invite.sessionId)) return null;

  const accept = () => {
    setHidden((prev) => new Set(prev).add(invite.id));
    setInviteStatus(invite.id, 'accepted').catch(() => undefined);
    navigate(`${meta.path}?session=${invite.sessionId}&meghivo=${invite.id}`);
  };

  const dismiss = () => {
    setHidden((prev) => new Set(prev).add(invite.id));
    setInviteStatus(invite.id, 'dismissed').catch(() => undefined);
  };

  return (
    <div
      role="alert"
      className="fixed z-[70] top-20 right-3 left-3 sm:left-auto sm:w-[360px] rounded-3xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 shadow-2xl shadow-amber-500/20 p-4 animate-in slide-in-from-top-4 fade-in duration-500"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-2 right-2 h-8 w-8 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
        aria-label="Elutasítás"
      >
        <X className="w-4 h-4" />
      </button>
      <div className="flex items-start gap-3 pr-6">
        <div className="relative h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center">
          {meta.id === 'villam' ? <Zap className="w-7 h-7" /> : <span className="text-2xl">{meta.emoji}</span>}
          <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
        </div>
        <div className="min-w-0">
          {invite.kind === 'duel' ? (
            <>
              <p className="font-black text-slate-900 dark:text-white">⚔️ Párbajra hívtak!</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{invite.hostName} kihívott: {meta.title}</p>
            </>
          ) : (
            <>
              <p className="font-black text-slate-900 dark:text-white">{meta.id === 'villam' ? 'Villámszámolásra hívtak!' : `Játékra hívtak: ${meta.title}`}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                {invite.hostName}
                {invite.className ? ` · ${invite.className}` : ''}
              </p>
            </>
          )}
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={accept}
          className="flex-1 h-11 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black shadow-md"
        >
          Csatlakozom
        </button>
        <button
          type="button"
          onClick={() => setHidden((prev) => new Set(prev).add(invite.id))}
          className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          Később
        </button>
      </div>
    </div>
  );
}
