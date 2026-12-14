import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, ChevronDown, ExternalLink, FileText, Loader2, Receipt, Video } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { LIVE_KIND_LABEL, formatFt } from '@/components/math/graduation/live/schedule';
import {
  buildLiveIcs,
  liveMaterialUrl,
  subscribeLiveSessions,
  subscribeMeetLink,
  subscribeMyOrders,
  subscribeMyRegistrations,
  type LiveSession,
  type MyLiveOrder,
} from '@/services/liveClassService';

const dayFmt = (d: Date) => d.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' });
const timeFmt = (d: Date) => d.toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' });

/** A Meet-gomb ennyivel a kezdés előtt válik kiemeltté (a link mindig elérhető). */
const JOIN_WINDOW_MS = 30 * 60_000;

function download(name: string, content: string | Blob, type: string) {
  const url = typeof content === 'string' ? URL.createObjectURL(new Blob([content], { type })) : URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** Profil → Élő órák: a megvett órák, Meet-link, PDF-ek, naptárfájl, számlák. */
export function MyLiveClasses() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<LiveSession[] | null>(null);
  const [mine, setMine] = useState<Set<string> | null>(null);
  const [orders, setOrders] = useState<MyLiveOrder[]>([]);
  const [meet, setMeet] = useState<string | null>(null);
  const [showPast, setShowPast] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => subscribeLiveSessions(setSessions, () => setSessions([])), []);
  useEffect(() => {
    if (!user) return;
    const u1 = subscribeMyRegistrations(user.uid, setMine);
    const u2 = subscribeMyOrders(user.uid, setOrders);
    return () => { u1(); u2(); };
  }, [user]);
  // A Meet-link csak regisztrált diáknak olvasható – addig fel sem iratkozunk rá.
  useEffect(() => {
    if (!mine || mine.size === 0) return;
    return subscribeMeetLink(setMeet);
  }, [mine]);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  const own = useMemo(() => (sessions || []).filter((s) => mine?.has(s.id)), [sessions, mine]);
  const upcoming = own.filter((s) => s.startsAt.getTime() + s.durationMin * 60_000 > now);
  const past = own.filter((s) => s.startsAt.getTime() + s.durationMin * 60_000 <= now).reverse();
  const next = upcoming.find((s) => s.status === 'scheduled');

  if (sessions === null || mine === null) {
    return <Loader2 className="w-6 h-6 animate-spin text-slate-400" />;
  }

  if (own.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><Video className="w-7 h-7" /></div>
        <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">Élő érettségi felkészítő órák</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Januártól heti két élő online óra Google Meeten a középszintű matekérettségire. Itt fogod látni a megvett óráidat,
          a csatlakozási linket és az órák anyagát.
        </p>
        <Link to="/erettsegi?ful=elo" className="inline-block rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-2.5">
          Megnézem az órarendet
        </Link>
      </div>
    );
  }

  const openPdf = (id: string) =>
    liveMaterialUrl(id)
      .then((u) => window.open(u, '_blank', 'noopener'))
      .catch((e) => toast.error((e as Error).message));

  const live = next && next.startsAt.getTime() - now <= JOIN_WINDOW_MS;

  return (
    <div className="space-y-6">
      {next && (
        <div className="rounded-3xl bg-gradient-to-br from-teal-600 via-emerald-600 to-indigo-700 text-white p-6 shadow-lg space-y-3">
          <div className="text-[11px] font-black uppercase tracking-widest text-emerald-100">{live ? 'Most kezdődik' : 'Következő órád'}</div>
          <div className="text-2xl font-black leading-tight">{next.title}</div>
          <div className="text-sm text-emerald-50">
            {dayFmt(next.startsAt)}, <b>{timeFmt(next.startsAt)}</b> · {next.durationMin} perc
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {meet ? (
              <a
                href={meet}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-xl font-bold text-sm px-5 py-2.5 flex items-center gap-2 ${live ? 'bg-white text-emerald-700 animate-pulse' : 'bg-white/15 hover:bg-white/25 border border-white/30'}`}
              >
                <Video className="w-4 h-4" /> Csatlakozás (Google Meet)
              </a>
            ) : (
              <span className="text-xs bg-black/20 rounded-xl px-3 py-2">A Meet-linket hamarosan itt találod.</span>
            )}
            {next.materialPath && (
              <button onClick={() => openPdf(next.id)} className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 font-bold text-sm px-4 py-2.5 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Az óra anyaga (PDF)
              </button>
            )}
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-black text-lg text-slate-800 dark:text-slate-100 flex-1">Közelgő óráim ({upcoming.length})</h3>
          {upcoming.length > 0 && (
            <button
              onClick={() => download('erettsegi-orak.ics', buildLiveIcs(upcoming.filter((s) => s.status === 'scheduled'), meet), 'text/calendar')}
              className="text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <CalendarPlus className="w-4 h-4" /> Mind a naptáramba (.ics)
            </button>
          )}
          <Link to="/erettsegi?ful=elo" className="text-xs font-bold text-emerald-700 hover:underline">További órák →</Link>
        </div>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate-500">Nincs közelgő órád.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {upcoming.map((s) => <Row key={s.id} s={s} onPdf={openPdf} />)}
          </ul>
        )}
      </div>

      {past.length > 0 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
          <button onClick={() => setShowPast((v) => !v)} className="w-full flex items-center gap-2 font-black text-slate-700 dark:text-slate-200">
            <ChevronDown className={`w-4 h-4 transition-transform ${showPast ? '' : '-rotate-90'}`} /> Korábbi óráim ({past.length})
          </button>
          {showPast && (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 mt-3 opacity-80">
              {past.map((s) => <Row key={s.id} s={s} onPdf={openPdf} />)}
            </ul>
          )}
        </div>
      )}

      {orders.length > 0 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-2">
          <h3 className="font-black text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2"><Receipt className="w-5 h-5" /> Befizetéseim</h3>
          <ul className="text-sm divide-y divide-slate-100 dark:divide-slate-800">
            {orders.map((o) => (
              <li key={o.id} className="py-2 flex flex-wrap items-center gap-3">
                <span className="text-slate-500 w-28">{o.paidAt?.toLocaleDateString('hu-HU') ?? '–'}</span>
                <span className="flex-1 text-slate-700 dark:text-slate-300">{o.sessionCount} óra</span>
                <span className="font-bold tabular-nums">{formatFt(o.amount)}</span>
                {o.invoiceUrl ? (
                  <a href={o.invoiceUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                    Számla <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">{o.invoiceId ? `Számla: ${o.invoiceId}` : 'a számla e-mailben érkezik'}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Row({ s, onPdf }: { s: LiveSession; onPdf: (id: string) => void }) {
  const cancelled = s.status === 'cancelled';
  return (
    <li className="py-3 flex flex-wrap items-center gap-3">
      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${s.day === 'tue' ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'}`}>
        {LIVE_KIND_LABEL[s.kind]}
      </span>
      <span className="flex-1 min-w-[12rem]">
        <span className={`block text-sm font-semibold ${cancelled ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>{s.title}</span>
        <span className="block text-xs text-slate-500">
          {dayFmt(s.startsAt)}, {timeFmt(s.startsAt)}
          {cancelled && <b className="text-rose-600 ml-2">Elmarad</b>}
        </span>
      </span>
      {s.materialPath && (
        <button onClick={() => onPdf(s.id)} className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1">
          <FileText className="w-3.5 h-3.5" /> PDF
        </button>
      )}
    </li>
  );
}
