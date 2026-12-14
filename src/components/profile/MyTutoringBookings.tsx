import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, ChevronDown, ExternalLink, Loader2, Receipt, Video } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { buildTutoringIcs, subscribeMyTutoringBookings, type TutoringBooking } from '@/services/tutoringBookingsService';

const dayFmt = (d: Date) => d.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
const ft = (n: number) => `${n.toLocaleString('hu-HU')} Ft`;

/** A Meet-gomb ennyivel a kezdés előtt válik kiemeltté (a link mindig elérhető). */
const JOIN_WINDOW_MS = 30 * 60_000;

function downloadIcs(b: TutoringBooking) {
  const ics = buildTutoringIcs(b);
  if (!ics) return;
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `maganora-${b.date}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** Profil → Magánóráim: a lefoglalt egyéni órák, Meet-link, naptárfájl, számla. */
export function MyTutoringBookings() {
  const { user } = useAuth();
  const [rows, setRows] = useState<TutoringBooking[] | null>(null);
  const [showPast, setShowPast] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!user) return;
    // Az e-mail szerinti lekérdezést a szabály csak ellenőrzött e-mail-címmel engedi.
    return subscribeMyTutoringBookings(user.uid, user.emailVerified ? user.email : null, setRows);
  }, [user]);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  if (rows === null) return <Loader2 className="w-6 h-6 animate-spin text-slate-400" />;

  const isPast = (b: TutoringBooking) => (b.end ?? b.start ?? new Date(0)).getTime() <= now;
  const upcoming = rows.filter((b) => !isPast(b));
  const past = rows.filter(isPast).reverse();
  const next = upcoming.find((b) => b.status !== 'cancelled');

  if (rows.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><Video className="w-7 h-7" /></div>
        <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">Online magánórák</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Egyéni matekóra Google Meeten. Ha foglalsz időpontot, itt látod majd az órádat, a csatlakozási linket és a számládat.
          Időpontot bármelyik évfolyam bal menüjének tetején, az „Online korrepetálás” gombbal foglalhatsz.
        </p>
        <Link to="/5-osztaly?ful=korrepetalas" className="inline-block rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-2.5">
          Időpontot foglalok
        </Link>
      </div>
    );
  }

  const live = next?.start && next.start.getTime() - now <= JOIN_WINDOW_MS;

  return (
    <div className="space-y-6">
      {next && next.start && (
        <div className="rounded-3xl bg-gradient-to-br from-teal-600 via-emerald-600 to-indigo-700 text-white p-6 shadow-lg space-y-3">
          <div className="text-[11px] font-black uppercase tracking-widest text-emerald-100">{live ? 'Most kezdődik' : 'Következő magánórád'}</div>
          <div className="text-2xl font-black leading-tight">{next.topic || 'Online korrepetálás'}</div>
          <div className="text-sm text-emerald-50">
            {dayFmt(next.start)}, <b>{next.timeSlot}</b>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={next.meetLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl font-bold text-sm px-5 py-2.5 flex items-center gap-2 ${live ? 'bg-white text-emerald-700 animate-pulse' : 'bg-white/15 hover:bg-white/25 border border-white/30'}`}
            >
              <Video className="w-4 h-4" /> Csatlakozás (Google Meet)
            </a>
            <button
              onClick={() => downloadIcs(next)}
              className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 font-bold text-sm px-4 py-2.5 flex items-center gap-2"
            >
              <CalendarPlus className="w-4 h-4" /> Naptárba (.ics)
            </button>
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-black text-lg text-slate-800 dark:text-slate-100 flex-1">Közelgő magánóráim ({upcoming.length})</h3>
          <Link to="/5-osztaly?ful=korrepetalas" className="text-xs font-bold text-emerald-700 hover:underline">Új időpont →</Link>
        </div>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate-500">Nincs közelgő magánórád.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {upcoming.map((b) => <Row key={b.id} b={b} />)}
          </ul>
        )}
      </div>

      {past.length > 0 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
          <button onClick={() => setShowPast((v) => !v)} className="w-full flex items-center gap-2 font-black text-slate-700 dark:text-slate-200">
            <ChevronDown className={`w-4 h-4 transition-transform ${showPast ? '' : '-rotate-90'}`} /> Korábbi magánóráim ({past.length})
          </button>
          {showPast && (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 mt-3 opacity-80">
              {past.map((b) => <Row key={b.id} b={b} past />)}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function Row({ b, past }: { b: TutoringBooking; past?: boolean }) {
  const cancelled = b.status === 'cancelled';
  return (
    <li className="py-3 flex flex-wrap items-center gap-3">
      <span className="flex-1 min-w-[12rem]">
        <span className={`block text-sm font-semibold ${cancelled ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
          {b.topic || 'Online korrepetálás'}
        </span>
        <span className="block text-xs text-slate-500">
          {b.start ? dayFmt(b.start) : b.date}, {b.timeSlot}
          {cancelled && <b className="text-rose-600 ml-2">Lemondva</b>}
        </span>
      </span>
      <span className="text-xs font-bold tabular-nums text-slate-600 dark:text-slate-300">{ft(b.amount)}</span>
      {b.invoiceUrl ? (
        <a href={b.invoiceUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
          <Receipt className="w-3.5 h-3.5" /> Számla <ExternalLink className="w-3 h-3" />
        </a>
      ) : (
        <span className="text-xs text-slate-400">{b.invoiceId ? `Számla: ${b.invoiceId}` : 'a számla e-mailben érkezik'}</span>
      )}
      {!past && !cancelled && (
        <>
          <button onClick={() => downloadIcs(b)} className="text-xs font-bold text-slate-600 hover:underline flex items-center gap-1">
            <CalendarPlus className="w-3.5 h-3.5" /> .ics
          </button>
          <a href={b.meetLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1">
            <Video className="w-3.5 h-3.5" /> Meet
          </a>
        </>
      )}
    </li>
  );
}
