import { Zap } from 'lucide-react';
import { gameOf } from '@/services/speedMathService';
import { GAME_META } from './gameMeta';
import { useGameInvites } from './GameInvitesContext';
import { ChessInviteTitle, InviteTitle } from '../villamszamolas/InviteWatcher';

/** Profil oldali sáv: az összes élő játékmeghívó és sakk-kihívás, elfogadás vagy végleges elutasítás. */
export function GameInvitesBanner() {
  const { invites, accept, decline, chessInvites, acceptChess, declineChess } = useGameInvites();
  if (invites.length === 0 && chessInvites.length === 0) return null;

  return (
    <section className="mb-8 rounded-3xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30 p-4 sm:p-5">
      <h2 className="flex items-center gap-2 font-black text-amber-900 dark:text-amber-200 mb-3">
        <Zap className="w-5 h-5 text-amber-500 animate-pulse" />
        Élő játék vár rád
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {chessInvites.map((c) => (
          <div key={c.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 p-3 flex items-center gap-3">
            <div className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center">
              <span className="text-xl">♟️</span>
            </div>
            <div className="min-w-0 flex-1">
              <ChessInviteTitle challenge={c} />
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => acceptChess(c)}
                className="h-9 px-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white text-sm font-black shadow-sm"
              >
                Elfogadom
              </button>
              <button
                type="button"
                onClick={() => declineChess(c)}
                className="h-7 px-3 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Elutasítom
              </button>
            </div>
          </div>
        ))}
        {invites.map((inv) => {
          const meta = GAME_META[gameOf(inv)];
          return (
            <div key={inv.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 p-3 flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center">
                {meta.id === 'villam' ? <Zap className="w-6 h-6" /> : <span className="text-xl">{meta.emoji}</span>}
              </div>
              <div className="min-w-0 flex-1">
                <InviteTitle invite={inv} />
              </div>
              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => accept(inv)}
                  className="h-9 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-sm font-black shadow-sm"
                >
                  Csatlakozom
                </button>
                <button
                  type="button"
                  onClick={() => decline(inv)}
                  className="h-7 px-3 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Elutasítom
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
