import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ArrowLeft, ChevronRight, Loader2, Printer, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  fetchHostedTournaments,
  fetchMyTournamentEntries,
  getSession,
  type SpeedMathSession,
  type TournamentEntry,
} from '@/services/speedMathService';
import { useStudentNames } from '@/services/studentNameService';
import { printCertificates, type CertificateData } from '../../shared/certificate';
import type { ChessTournament } from '@/lib/chess/ChessTournamentService';
import { chessTournamentRanking, fetchMyFinishedChessTournaments } from '@/lib/chess/chessTournamentResults';
import { certificateFor, tournamentResults, type ResultRow } from './results';
import { ResultsTables } from './ResultsTables';
import { KnockoutRanking } from './TournamentTable';

const MEDAL: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

interface Item {
  sessionId: string;
  title: string;
  at: number;
  entry: TournamentEntry | null;
  hosted: SpeedMathSession | null;
  /** Sakkbajnokság (a villámszámolásé helyett). */
  chess?: ChessTournament;
  /** Sakkban a saját helyezés (ha játszott). */
  chessPlace?: { place: number; of: number; label: string } | null;
}

/**
 * Korábbi villámszámolás-bajnokságok: amiken játszottam és amiket én vezettem.
 * Bármelyik megnyitható (tabella / ágrajz), és az oklevelek utólag is nyomtathatók.
 */
export function TournamentHistory() {
  const { user } = useAuth();
  const [entries, setEntries] = useState<TournamentEntry[] | null>(null);
  const [hosted, setHosted] = useState<SpeedMathSession[]>([]);
  const [chess, setChess] = useState<ChessTournament[]>([]);
  const [openChess, setOpenChess] = useState<ChessTournament | null>(null);
  const [open, setOpen] = useState<SpeedMathSession | null>(null);
  const [opening, setOpening] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let alive = true;
    Promise.all([
      fetchMyTournamentEntries(user.uid).catch(() => []),
      fetchHostedTournaments(user.uid).catch(() => []),
      fetchMyFinishedChessTournaments(user.uid).catch(() => []),
    ]).then(([e, h, c]) => {
      if (!alive) return;
      setEntries(e);
      setChess(c);
      setHosted(h.filter((s) => (s.rounds ?? []).length > 0));
    });
    return () => {
      alive = false;
    };
  }, [user]);

  const items = useMemo<Item[]>(() => {
    const map = new Map<string, Item>();
    for (const e of entries ?? []) map.set(e.sessionId, { sessionId: e.sessionId, title: e.title, at: e.createdAtMs, entry: e, hosted: null });
    for (const s of hosted) {
      const prev = map.get(s.id);
      map.set(s.id, { sessionId: s.id, title: s.title ?? 'Bajnokság', at: prev?.at ?? s.createdAtMs, entry: prev?.entry ?? null, hosted: s });
    }
    for (const t of chess) {
      const ranking = chessTournamentRanking(t);
      const mine = ranking.find((r) => r.participant.id === user?.uid);
      map.set(`chess:${t.id}`, {
        sessionId: `chess:${t.id}`,
        title: t.title || 'Sakkbajnokság',
        at: new Date(t.updated_at || t.created_at).getTime(),
        entry: null,
        hosted: null,
        chess: t,
        chessPlace: mine ? { place: mine.place, of: t.participants.length, label: mine.label } : null,
      });
    }
    return [...map.values()].sort((a, b) => b.at - a.at);
  }, [entries, hosted, chess, user?.uid]);

  if (!user) return null;
  if (entries === null) {
    return (
      <p className="py-8 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" /> Bajnokságok betöltése…
      </p>
    );
  }

  if (open) return <TournamentDetail session={open} myUid={user.uid} onBack={() => setOpen(null)} />;
  if (openChess) return <ChessDetail tournament={openChess} myUid={user.uid} onBack={() => setOpenChess(null)} />;

  const openItem = async (it: Item) => {
    if (it.chess) return setOpenChess(it.chess);
    if (it.hosted) return setOpen(it.hosted);
    setOpening(it.sessionId);
    try {
      const s = await getSession(it.sessionId);
      if (s) setOpen(s);
      else toast.error('Ez a bajnokság már nem érhető el.');
    } finally {
      setOpening(null);
    }
  };

  const played = entries;
  const chessPlayed = items.filter((it) => it.chessPlace).map((it) => it.chessPlace!);
  const wins = played.filter((e) => e.place === 1).length + chessPlayed.filter((c) => c.place === 1).length;
  const podiums = played.filter((e) => e.place <= 3).length + chessPlayed.filter((c) => c.place <= 3).length;

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-500">
        <Trophy className="w-8 h-8 mx-auto mb-2 text-slate-300" />
        Még nem vettél részt bajnokságon. A Villámszámolás → <b>Bajnokság</b> menüben indíthatsz egyet, vagy egy kóddal csatlakozhatsz.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 text-xs font-bold">
        <span className="rounded-full bg-violet-100 text-violet-800 dark:bg-violet-950/50 dark:text-violet-200 px-3 py-1">{played.length + chessPlayed.length} bajnokságon játszottál</span>
        <span className="rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200 px-3 py-1">{podiums} dobogó · {wins} győzelem</span>
        {chess.length > 0 && (
          <span className="rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 px-3 py-1">♞ {chess.length} sakkbajnokság</span>
        )}
        {hosted.length > 0 && (
          <span className="rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 px-3 py-1">{hosted.length} bajnokságot vezettél</span>
        )}
      </div>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.sessionId}>
            <button
              type="button"
              onClick={() => openItem(it)}
              className="w-full flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 text-left hover:border-violet-300 hover:shadow-sm transition"
            >
              <span className="text-2xl w-8 text-center">
                {it.entry ? (MEDAL[it.entry.place] ?? '🎪') : it.chessPlace ? (MEDAL[it.chessPlace.place] ?? '♟️') : it.chess ? '♞' : '📋'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-black text-slate-800 dark:text-slate-100 truncate">{it.title}</span>
                <span className="block text-xs text-slate-500">
                  {it.chess ? '♞ Sakk · ' : '⚡ Villámszámolás · '}
                  {new Date(it.at).toLocaleDateString('hu-HU')}
                  {it.chessPlace ? ` · ${it.chessPlace.place}. hely / ${it.chessPlace.of}` : ''}
                  {it.chess && it.chess.host_id === user.uid ? ' · te vezetted' : ''}
                  {it.entry ? ` · ${it.entry.place}. hely / ${it.entry.of}` : ''}
                  {it.hosted ? ' · te vezetted' : ''}
                  {it.hosted?.format === 'knockout' ? ' · ágrajz' : ''}
                </span>
              </span>
              {opening === it.sessionId ? <Loader2 className="w-4 h-4 animate-spin text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TournamentDetail({ session, myUid, onBack }: { session: SpeedMathSession; myUid: string; onBack: () => void }) {
  const nameOf = useStudentNames();
  const results = useMemo(() => tournamentResults(session), [session]);
  const isHost = session.hostId === myUid;
  const me = results.rows.find((r) => r.uid === myUid) ?? null;
  const date = new Date(session.createdAtMs);
  const unfinished = results.playedRounds < results.totalRounds;

  const print = (list: ResultRow[]) => {
    if (!printCertificates(list.map((r) => certificateFor(session, { ...r, name: nameOf(r.uid, r.name) }, date)))) {
      toast.error('A böngésző letiltotta az új ablakot – engedélyezd a felugró ablakokat.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="rounded-xl font-bold">
          <ArrowLeft className="w-4 h-4 mr-1" /> Vissza
        </Button>
      </div>
      <div>
        <h3 className="text-lg font-black text-slate-900 dark:text-white">🏆 {session.title ?? 'Bajnokság'}</h3>
        <p className="text-xs text-slate-500">
          {date.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' })} · vezette: {session.hostName} ·{' '}
          {results.format === 'knockout' ? 'kieséses ágrajz' : `${results.totalRounds} forduló`} · {results.rows.length} versenyző
          {unfinished && ' · félbeszakadt'}
        </p>
      </div>

      {me && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-4 py-2.5 flex flex-wrap items-center gap-3">
          <span className="text-2xl">{MEDAL[me.place] ?? '🎪'}</span>
          <span className="flex-1 min-w-0">
            <span className="block font-black text-amber-900 dark:text-amber-100">
              {me.place}. hely / {results.rows.length}
            </span>
            <span className="block text-xs text-amber-800/80 dark:text-amber-200/80">{me.detail}</span>
          </span>
          {me.place <= 3 && !unfinished && (
            <Button size="sm" onClick={() => print([me])} className="rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black">
              <Printer className="w-4 h-4 mr-1.5" /> Oklevelem
            </Button>
          )}
        </div>
      )}

      {isHost && !unfinished && results.rows.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => print(results.rows.filter((r) => r.place <= 3))} className="rounded-xl font-bold">
            <Printer className="w-4 h-4 mr-1.5" /> Oklevelek a dobogósoknak
          </Button>
          <Button size="sm" variant="outline" onClick={() => print(results.rows)} className="rounded-xl font-bold">
            <Printer className="w-4 h-4 mr-1.5" /> Oklevél mindenkinek ({results.rows.length})
          </Button>
        </div>
      )}

      <div className={cn(results.rows.length === 0 && 'opacity-60')}>
        <ResultsTables results={results} highlightUid={myUid} myTeam={me?.team ?? null} />
      </div>
    </div>
  );
}

function ChessDetail({ tournament: t, myUid, onBack }: { tournament: ChessTournament; myUid: string; onBack: () => void }) {
  const nameOf = useStudentNames();
  const ranking = useMemo(() => chessTournamentRanking(t), [t]);
  const isHost = t.host_id === myUid;
  const me = ranking.find((r) => r.participant.id === myUid) ?? null;
  const date = new Date(t.updated_at || t.created_at);
  const real = ranking.filter((r) => !r.participant.is_bot);
  const cert = (r: (typeof ranking)[number]): CertificateData => ({
    name: nameOf(r.participant.id, r.participant.name),
    place: r.place,
    title: t.title || 'Sakkbajnokság',
    event: 'sakkbajnokságon',
    detail: `${r.label} · ${t.participants.length} résztvevő`,
    date,
    theme: 'chess',
  });
  const print = (list: typeof ranking) => {
    if (!printCertificates(list.map(cert))) toast.error('A böngésző letiltotta az új ablakot – engedélyezd a felugró ablakokat.');
  };

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={onBack} className="rounded-xl font-bold">
        <ArrowLeft className="w-4 h-4 mr-1" /> Vissza
      </Button>
      <div>
        <h3 className="text-lg font-black text-slate-900 dark:text-white">♞ {t.title || 'Sakkbajnokság'}</h3>
        <p className="text-xs text-slate-500">
          {date.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' })} · vezette: {t.host_name} · {t.participants.length} résztvevő
        </p>
      </div>

      {me && (
        <div className="rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 px-4 py-2.5 flex flex-wrap items-center gap-3">
          <span className="text-2xl">{MEDAL[me.place] ?? '♟️'}</span>
          <span className="flex-1 min-w-0">
            <span className="block font-black text-indigo-900 dark:text-indigo-100">
              {me.place}. hely / {t.participants.length}
            </span>
            <span className="block text-xs text-indigo-800/80 dark:text-indigo-200/80">{me.label}</span>
          </span>
          <Button size="sm" onClick={() => print([me])} className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black">
            <Printer className="w-4 h-4 mr-1.5" /> Oklevelem
          </Button>
        </div>
      )}

      {isHost && real.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => print(real.filter((r) => r.place <= 3))} className="rounded-xl font-bold">
            <Printer className="w-4 h-4 mr-1.5" /> Oklevelek a dobogósoknak
          </Button>
          <Button size="sm" variant="outline" onClick={() => print(real)} className="rounded-xl font-bold">
            <Printer className="w-4 h-4 mr-1.5" /> Oklevél mindenkinek ({real.length})
          </Button>
        </div>
      )}

      <KnockoutRanking
        rows={ranking.map((r) => ({ uid: r.participant.id, name: r.participant.is_bot ? `${r.participant.name} 🤖` : r.participant.name, place: r.place, badge: r.label }))}
        highlightUid={myUid}
      />
    </div>
  );
}
