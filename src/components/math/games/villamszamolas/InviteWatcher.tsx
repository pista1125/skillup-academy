import { useLocation } from 'react-router-dom';
import { X, Zap } from 'lucide-react';
import { gameOf, type SpeedMathInvite } from '@/services/speedMathService';
import { GAME_META } from '../shared/gameMeta';
import { useGameInvites } from '../shared/GameInvitesContext';

/**
 * Globális értesítés: ha a tanár (vagy egy barát) játékra hívja a diákot, a fejléc alatt jobb oldalt
 * felugrik egy kártya „Csatlakozom” gombbal. Az X / „Később” csak összecsukja: ilyenkor egy kis
 * lebegő jelvény marad a helyén, a meghívó pedig a fejléc-menüben és a Profil oldalon is elérhető.
 */
export function InviteWatcher() {
  const location = useLocation();
  const { popupInvite, minimizedInvites, accept, minimize, restore } = useGameInvites();

  // már abban a játékban van, amelyre hívták
  const isInGame = (i: SpeedMathInvite) =>
    location.pathname.startsWith(GAME_META[gameOf(i)].path) && location.search.includes(i.sessionId);

  const invite = popupInvite && !isInGame(popupInvite) ? popupInvite : null;
  const pills = minimizedInvites.filter((i) => !isInGame(i));

  if (invite) {
    const meta = GAME_META[gameOf(invite)];
    return (
      <div
        role="alert"
        className="fixed z-[70] top-20 right-3 left-3 sm:left-auto sm:w-[360px] rounded-3xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 shadow-2xl shadow-amber-500/20 p-4 animate-in slide-in-from-top-4 fade-in duration-500"
      >
        <button
          type="button"
          onClick={() => minimize(invite)}
          className="absolute top-2 right-2 h-8 w-8 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
          aria-label="Bezárás (a meghívó megmarad)"
          title="Bezárás – a meghívót később is eléred"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-start gap-3 pr-6">
          <div className="relative h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center">
            {meta.id === 'villam' ? <Zap className="w-7 h-7" /> : <span className="text-2xl">{meta.emoji}</span>}
            <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
          </div>
          <div className="min-w-0">
            <InviteTitle invite={invite} />
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => accept(invite)}
            className="flex-1 h-11 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black shadow-md"
          >
            Csatlakozom
          </button>
          <button
            type="button"
            onClick={() => minimize(invite)}
            className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Később
          </button>
        </div>
      </div>
    );
  }

  if (pills.length === 0) return null;
  const newest = pills[0];
  const meta = GAME_META[gameOf(newest)];
  return (
    <button
      type="button"
      onClick={() => restore(newest)}
      className="fixed z-[70] top-20 right-3 h-10 pl-2 pr-3.5 rounded-full border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 shadow-lg shadow-amber-500/20 flex items-center gap-2 text-sm font-black text-amber-700 dark:text-amber-300 hover:scale-105 active:scale-95 transition-transform animate-in fade-in zoom-in-90 duration-300"
      title="Játékmeghívó vár rád – kattints a megnyitáshoz"
      aria-label={`${pills.length} játékmeghívó vár rád`}
    >
      <span className="relative h-7 w-7 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center">
        {meta.id === 'villam' ? <Zap className="w-4 h-4" /> : <span className="text-sm">{meta.emoji}</span>}
        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
      </span>
      {pills.length > 1 ? `${pills.length} meghívó` : 'Meghívó'}
    </button>
  );
}

/** A meghívó címsora (kártyán, menüben, Profil oldalon közös). */
export function InviteTitle({ invite }: { invite: SpeedMathInvite }) {
  const meta = GAME_META[gameOf(invite)];
  return invite.kind === 'duel' ? (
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
  );
}
