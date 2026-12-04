import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { X, Zap } from 'lucide-react';
import { gameOf, type SpeedMathInvite } from '@/services/speedMathService';
import { formatChessTime, type ChessChallenge } from '@/lib/chess/chessInvites';
import { GAME_META } from '../shared/gameMeta';
import { useGameInvites } from '../shared/GameInvitesContext';

/**
 * Globális értesítés: ha a tanár (vagy egy barát) játékra hívja a diákot – vagy valaki sakkpartira
 * hívja ki –, a fejléc alatt jobb oldalt felugrik egy kártya. Az X / „Később” csak összecsukja:
 * ilyenkor egy kis lebegő jelvény marad a helyén, a meghívó pedig a fejléc-menüben és a Profil
 * oldalon is elérhető.
 */
export function InviteWatcher() {
  const location = useLocation();
  const g = useGameInvites();

  // már abban a játékban van, amelyre hívták
  const isInGame = (i: SpeedMathInvite) =>
    location.pathname.startsWith(GAME_META[gameOf(i)].path) && location.search.includes(i.sessionId);
  const isInChess = (c: ChessChallenge) =>
    location.pathname.startsWith('/jatekok/chess-game') && location.search.includes(c.id);

  const invite = g.popupInvite && !isInGame(g.popupInvite) ? g.popupInvite : null;
  const pills = g.minimizedInvites.filter((i) => !isInGame(i));
  const chess = g.chessPopup && !isInChess(g.chessPopup) ? g.chessPopup : null;
  const chessPills = g.chessMinimized.filter((c) => !isInChess(c));

  const items: ReactNode[] = [];
  if (chess) items.push(<ChessChallengeCard key="chess" challenge={chess} />);
  else if (chessPills.length > 0) {
    items.push(
      <Pill
        key="chess-pill"
        onClick={() => g.restoreChess(chessPills[0])}
        icon={<span className="text-base leading-none">♟️</span>}
        tone="indigo"
        label={chessPills.length > 1 ? `${chessPills.length} sakk-kihívás` : 'Sakk-kihívás'}
        title="Sakk-kihívás vár rád – kattints a megnyitáshoz"
        ariaLabel={`${chessPills.length} sakk-kihívás vár rád`}
      />,
    );
  }

  if (invite) {
    const meta = GAME_META[gameOf(invite)];
    items.push(
      <div
        key="game"
        role="alert"
        className="relative w-full sm:w-[360px] rounded-3xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 shadow-2xl shadow-amber-500/20 p-4 animate-in slide-in-from-top-4 fade-in duration-500"
      >
        <CloseButton onClick={() => g.minimize(invite)} />
        <div className="flex items-start gap-3 pr-6">
          <div className="relative h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center">
            {invite.kind === 'tournament' ? <span className="text-2xl">🏆</span> : meta.id === 'villam' ? <Zap className="w-7 h-7" /> : <span className="text-2xl">{meta.emoji}</span>}
            <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
          </div>
          <div className="min-w-0">
            <InviteTitle invite={invite} />
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => g.accept(invite)}
            className="flex-1 h-11 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black shadow-md"
          >
            Csatlakozom
          </button>
          <LaterButton onClick={() => g.minimize(invite)} />
        </div>
      </div>,
    );
  } else if (pills.length > 0) {
    const meta = GAME_META[gameOf(pills[0])];
    items.push(
      <Pill
        key="game-pill"
        onClick={() => g.restore(pills[0])}
        icon={meta.id === 'villam' ? <Zap className="w-4 h-4" /> : <span className="text-sm">{meta.emoji}</span>}
        tone="amber"
        label={pills.length > 1 ? `${pills.length} meghívó` : 'Meghívó'}
        title="Játékmeghívó vár rád – kattints a megnyitáshoz"
        ariaLabel={`${pills.length} játékmeghívó vár rád`}
      />,
    );
  }

  if (items.length === 0) return null;
  return (
    <div className="fixed z-[70] top-20 right-3 left-3 sm:left-auto flex flex-col items-end gap-2 pointer-events-none [&>*]:pointer-events-auto">
      {items}
    </div>
  );
}

function ChessChallengeCard({ challenge }: { challenge: ChessChallenge }) {
  const { acceptChess, minimizeChess, declineChess } = useGameInvites();
  return (
    <div
      role="alert"
      className="relative w-full sm:w-[360px] rounded-3xl border-2 border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 shadow-2xl shadow-indigo-500/25 p-4 animate-in slide-in-from-top-4 fade-in duration-500"
    >
      <CloseButton onClick={() => minimizeChess(challenge)} />
      <div className="flex items-start gap-3 pr-6">
        <div className="relative h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center">
          <span className="text-2xl leading-none">♟️</span>
          <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
        </div>
        <div className="min-w-0">
          <ChessInviteTitle challenge={challenge} />
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => acceptChess(challenge)}
          className="flex-1 h-11 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-black shadow-md"
        >
          Elfogadom
        </button>
        <LaterButton onClick={() => minimizeChess(challenge)} />
      </div>
      <button
        type="button"
        onClick={() => declineChess(challenge)}
        className="mt-1.5 w-full text-center text-xs font-bold text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
      >
        Most nem játszom – elutasítom
      </button>
    </div>
  );
}

/** A sakk-kihívás címsora (kártyán, Profil oldalon közös). */
export function ChessInviteTitle({ challenge }: { challenge: ChessChallenge }) {
  return (
    <>
      <p className="font-black text-slate-900 dark:text-white">♟️ Sakkpartira hívtak!</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{challenge.challengerName} kihívott</p>
      <p className="text-xs font-bold text-indigo-600 dark:text-indigo-300 mt-0.5">
        {challenge.iAmWhite ? '♔ Világossal' : '♚ Sötéttel'} · {formatChessTime(challenge.timeLimit)}
      </p>
    </>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute top-2 right-2 h-8 w-8 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
      aria-label="Bezárás (a meghívó megmarad)"
      title="Bezárás – a meghívót később is eléred"
    >
      <X className="w-4 h-4" />
    </button>
  );
}

function LaterButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
    >
      Később
    </button>
  );
}

function Pill({
  onClick,
  icon,
  label,
  title,
  tone,
  ariaLabel,
}: {
  onClick: () => void;
  icon: ReactNode;
  label: string;
  title: string;
  tone: 'amber' | 'indigo';
  ariaLabel: string;
}) {
  const t =
    tone === 'amber'
      ? {
          box: 'border-amber-300 dark:border-amber-700 shadow-amber-500/20 text-amber-700 dark:text-amber-300',
          dot: 'from-amber-400 to-orange-500',
        }
      : {
          box: 'border-indigo-300 dark:border-indigo-700 shadow-indigo-500/20 text-indigo-700 dark:text-indigo-300',
          dot: 'from-indigo-500 to-violet-600',
        };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 pl-2 pr-3.5 rounded-full border-2 bg-white dark:bg-slate-900 shadow-lg flex items-center gap-2 text-sm font-black hover:scale-105 active:scale-95 transition-transform animate-in fade-in zoom-in-90 duration-300 ${t.box}`}
      title={title}
      aria-label={ariaLabel}
    >
      <span className={`relative h-7 w-7 rounded-full bg-gradient-to-br ${t.dot} text-white flex items-center justify-center`}>
        {icon}
        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
      </span>
      {label}
    </button>
  );
}
/** A meghívó címsora (kártyán, menüben, Profil oldalon közös). */
export function InviteTitle({ invite }: { invite: SpeedMathInvite }) {
  const meta = GAME_META[gameOf(invite)];
  if (invite.kind === 'tournament') {
    return (
      <>
        <p className="font-black text-slate-900 dark:text-white">🏆 Bajnokságra hívtak!</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
          {invite.hostName}
          {invite.title ? ` · ${invite.title}` : ''}
        </p>
      </>
    );
  }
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
