import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink, Loader2, Mail, Phone, Receipt, Video } from 'lucide-react';
import { subscribeAllTutoringBookings, type TutoringBooking } from '@/services/tutoringBookingsService';

const card = 'rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6';
const dayFmt = (d: Date) => d.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'short' });
const ft = (n: number) => `${n.toLocaleString('hu-HU')} Ft`;

/** Admin → Élő órák → Magánórák: a diákok által foglalt (kifizetett) egyéni órák. */
export function AdminTutoringBookingsPanel() {
  const [rows, setRows] = useState<TutoringBooking[] | null>(null);
  const [showPast, setShowPast] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => subscribeAllTutoringBookings(setRows), []);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  if (rows === null) return <Loader2 className="w-6 h-6 animate-spin text-slate-400" />;

  const isPast = (b: TutoringBooking) => (b.end ?? b.start ?? new Date(0)).getTime() <= now;
  const upcoming = rows.filter((b) => !isPast(b));
  const past = rows.filter(isPast).reverse();
  const paidTotal = rows.filter((b) => b.status !== 'cancelled').reduce((s, b) => s + b.amount, 0);
  const in7days = upcoming.filter((b) => b.start && b.start.getTime() - now < 7 * 86_400_000).length;

  return (
    <div className="space-y-6">
      <div className={`${card} grid grid-cols-3 gap-3 text-center`}>
        <Stat label="Közelgő óra" value={String(upcoming.length)} />
        <Stat label="A következő 7 napban" value={String(in7days)} />
        <Stat label="Összes bevétel" value={ft(paidTotal)} />
      </div>

      <div className={`${card} space-y-3`}>
        <h3 className="font-black text-lg text-slate-800 dark:text-slate-100">Közelgő magánórák ({upcoming.length})</h3>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate-500">Nincs közelgő foglalás.</p>
        ) : (
          <ul className="space-y-3">
            {upcoming.map((b) => <BookingCard key={b.id} b={b} />)}
          </ul>
        )}
      </div>

      <div className={card}>
        <button onClick={() => setShowPast((v) => !v)} className="w-full flex items-center gap-2 font-black text-slate-700 dark:text-slate-200">
          <ChevronDown className={`w-4 h-4 transition-transform ${showPast ? '' : '-rotate-90'}`} /> Korábbi magánórák ({past.length})
        </button>
        {showPast && (
          past.length === 0 ? (
            <p className="text-sm text-slate-500 mt-3">Még nincs korábbi óra.</p>
          ) : (
            <ul className="space-y-3 mt-3 opacity-85">
              {past.map((b) => <BookingCard key={b.id} b={b} />)}
            </ul>
          )
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100 tabular-nums">{value}</div>
      <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{label}</div>
    </div>
  );
}

function BookingCard({ b }: { b: TutoringBooking }) {
  const cancelled = b.status === 'cancelled';
  return (
    <li className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className={`font-black text-sm ${cancelled ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
          {b.start ? dayFmt(b.start) : b.date} · {b.timeSlot}
        </span>
        <span className="font-bold text-sm text-emerald-700 dark:text-emerald-400">{b.studentName}</span>
        {b.gradeLevel && <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">{b.gradeLevel}</span>}
        {cancelled && <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">Lemondva</span>}
        {!b.studentId && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600" title="Bejelentkezés nélkül foglalt">vendég</span>}
      </div>
      <div className="text-sm text-slate-700 dark:text-slate-300">
        <b>Téma:</b> {b.topic || '–'}
      </div>
      {b.notes && (
        <div className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2 whitespace-pre-wrap">{b.notes}</div>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <a href={`mailto:${b.studentEmail}`} className="flex items-center gap-1 text-slate-600 hover:underline"><Mail className="w-3.5 h-3.5" /> {b.studentEmail}</a>
        {b.studentPhone && <a href={`tel:${b.studentPhone}`} className="flex items-center gap-1 text-slate-600 hover:underline"><Phone className="w-3.5 h-3.5" /> {b.studentPhone}</a>}
        <span className="font-bold tabular-nums">{ft(b.amount)}</span>
        {b.invoiceUrl ? (
          <a href={b.invoiceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-bold text-indigo-600 hover:underline">
            <Receipt className="w-3.5 h-3.5" /> Számla <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="text-slate-400">{b.invoiceId ? `Számla: ${b.invoiceId}` : 'nincs számla'}</span>
        )}
        <a href={b.meetLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-bold text-emerald-700 hover:underline">
          <Video className="w-3.5 h-3.5" /> Meet
        </a>
      </div>
    </li>
  );
}
