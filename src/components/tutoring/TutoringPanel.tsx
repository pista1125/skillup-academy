import { useState, useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { hu } from 'date-fns/locale';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Loader2,
  Lock,
  Video,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { BookingCalendar } from '@/components/tutoring/BookingCalendar';
import { BookingForm, type BookingFormData } from '@/components/tutoring/BookingForm';
import { createStripeBookingSession, PERMANENT_MEET_LINK } from '@/services/bookingService';
import { buildTutoringIcs, subscribeMyTutoringBookings, type TutoringBooking } from '@/services/tutoringBookingsService';

/** Melyik iskolaszakasznak szól a bemutatkozó szöveg. */
export type TutoringStage = 'lower' | 'upper' | 'high';

interface TutoringPanelProps {
  /** az űrlap „Évfolyam” mezőjének kezdőértéke (BookingForm GRADE_OPTIONS egyike) */
  initialGradeLevel?: string;
  /** a „Témakör” mező kezdőértéke */
  initialTopic?: string;
  /** ide tér vissza a Stripe a fizetés után (csak útvonal, pl. /7-osztaly); üresen a régi /korrepetalas */
  returnPath?: string;
  /** a fejléc évfolyam-címkéje, pl. „7. osztály” */
  gradeName?: string;
  /** a bemutatkozó szöveg szakasza */
  stage?: TutoringStage;
}

const PRICE_FT = 5000;
const PRICE_LABEL = '5 000 Ft';

const STAGE_TEXT: Record<TutoringStage | 'general', string> = {
  lower:
    'Türelmes, játékos gyakorlás egy az egyben: számolás, szöveges feladatok, a házi feladat és a dolgozatra készülés. A szülő is ott ülhet az óra mellett.',
  upper:
    'Egyéni tempóban pótoljuk a lemaradást, és felkészülünk a témazárókra. 8. osztályban a központi felvételi feladattípusait is gyakoroljuk.',
  high:
    'Dolgozatok és témazárók előtt, vagy hosszabb távon a közép- és emelt szintű érettségire: a te anyagodból, a te kérdéseidre.',
  general:
    'Egyéni matekóra alsó tagozattól az érettségiig: lemaradás pótlása, dolgozatra készülés, felvételi és érettségi felkészítés.',
};

const FAQ: [string, string][] = [
  ['Hogyan zajlik az óra?', 'Google Meeten, élő videóhívásban, online táblával. Hozhatod a saját feladataidat, a házi feladatot vagy a dolgozat témáit, de a DiákZóna leckéiből is dolgozhatunk.'],
  ['Mire van szükség a csatlakozáshoz?', 'Számítógép, tablet vagy telefon és internetkapcsolat. Telepíteni nem kell semmit: a Meet-linkre kattintva a böngészőben indul az óra.'],
  ['Hol találom a csatlakozási linket?', 'A fizetés után e-mailben elküldjük. Ha bejelentkezve foglaltál, vagy a fiókod e-mail-címét adtad meg, a Profil → Magánóráim fülön is megtalálod, naptárfájllal együtt.'],
  ['Mikor kapom a számlát?', 'A sikeres fizetés után automatikusan, e-mailben (e-számla). A Profil → Magánóráim fülön is elérhető.'],
  ['Lemondhatom vagy áthelyezhetem az órát?', 'Igen: ha legalább 24 órával az óra előtt jelzed a kapcsolat@diakzona.hu címen, visszakapod az óra díját, vagy áttesszük egy másik időpontra.'],
];

/** Ma, vagy ha a mai utolsó idősáv (18:00) már elkezdődött, holnap. */
function firstBookableDay(): Date {
  const d = new Date();
  if (d.getHours() >= 18) d.setDate(d.getDate() + 1);
  return d;
}

const slotLabel = (slot: string) => slot.replace(' - ', '–');

/**
 * Online korrepetálás: következő óra sáv, bemutatkozás, „így működik”, időpontfoglalás (naptár → adatok → Stripe), GYIK.
 * Fejléc és lábléc nélkül – az évfolyam-oldalak jobb oldali tartalomrészébe és a /korrepetalas oldalba is beágyazható.
 */
export function TutoringPanel({ initialGradeLevel, initialTopic, returnPath, gradeName, stage }: TutoringPanelProps) {
  const { user, profile } = useAuth();
  const bookingRef = useRef<HTMLElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(firstBookableDay);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [formData, setFormData] = useState<BookingFormData>({
    studentName: '',
    studentEmail: '',
    studentPhone: '',
    gradeLevel: initialGradeLevel || '8. Osztály (Nyolcévfolyamos / Felvételi)',
    topic: initialTopic || 'Középiskolai felvételi felkészítő',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  /** ÁSZF 11. pont elfogadása + kérés, hogy az óra a 14 napos elállási időn belül is megtartható legyen */
  const [agree, setAgree] = useState(false);
  const [myBookings, setMyBookings] = useState<TutoringBooking[]>([]);
  const [now, setNow] = useState(() => Date.now());

  // Visszatérés a Stripe-ról
  useEffect(() => {
    const payment = new URLSearchParams(window.location.search).get('payment');
    if (payment === 'success') {
      setStep(3);
      toast.success(`Sikeres fizetés (${PRICE_LABEL})! A foglalásodat rögzítettük, a visszaigazolást e-mailben is elküldtük.`, { duration: 6000 });
      clearPaymentParams();
    } else if (payment === 'cancelled') {
      toast.error('A bankkártyás fizetés megszakadt. A foglaláshoz próbáld újra!');
      clearPaymentParams();
    }
  }, []);

  // Bejelentkezett diák adatai az űrlapba
  useEffect(() => {
    if (user || profile) {
      setFormData((prev) => ({
        ...prev,
        studentName: profile?.full_name || prev.studentName,
        studentEmail: user?.email || prev.studentEmail,
      }));
    }
  }, [user, profile]);

  // A diák magánórái (a felső sávhoz és a sikeres foglalás képernyőhöz)
  useEffect(() => {
    if (!user) return;
    return subscribeMyTutoringBookings(user.uid, user.emailVerified ? user.email : null, setMyBookings);
  }, [user]);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  const endOf = (b: TutoringBooking) => (b.end ?? b.start)?.getTime() ?? 0;
  const nextBooking = myBookings.find((b) => b.status !== 'cancelled' && endOf(b) > now);
  // Az épp most kifizetett foglalás: az utolsó fél órában létrehozott (a webhook pár másodperc alatt írja be).
  const justBooked = [...myBookings]
    .filter((b) => b.createdAt && now - b.createdAt.getTime() < 30 * 60_000)
    .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))[0];

  const scrollToBooking = () => bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const goToDetails = () => {
    if (!selectedDate) return void toast.error('Válassz egy napot!');
    if (!selectedTimeSlot) return void toast.error('Válassz egy szabad idősávot!');
    setStep(2);
    scrollToBooking();
  };

  const handleSubmitBooking = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.studentName.trim()) return void toast.error('Add meg a diák nevét!');
    if (!formData.studentEmail.trim()) return void toast.error('Add meg az e-mail-címet!');
    if (!formData.studentPhone.trim()) return void toast.error('Add meg a telefonszámot!');
    if (!selectedDate || !selectedTimeSlot) return void toast.error('Hiányzik a dátum vagy az időpont!');
    if (!agree) return void toast.error('A fizetéshez fogadd el a Felhasználási feltételeket!');

    setSubmitting(true);
    try {
      toast.loading('A fizetési felület előkészítése…', { id: 'stripe-loading' });
      const { url } = await createStripeBookingSession({
        studentId: user?.uid || null,
        studentName: formData.studentName,
        studentEmail: formData.studentEmail,
        studentPhone: formData.studentPhone,
        gradeLevel: formData.gradeLevel,
        topic: formData.topic,
        notes: formData.notes,
        date: format(selectedDate, 'yyyy-MM-dd'),
        timeSlot: selectedTimeSlot,
        returnPath,
      }, PRICE_FT);
      toast.dismiss('stripe-loading');
      if (!url) throw new Error('Nem érkezett érvényes fizetési link.');
      window.location.href = url;
    } catch (err: any) {
      toast.dismiss('stripe-loading');
      console.error('Failed to initiate Stripe checkout:', err);
      toast.error(err.message || 'Hiba történt a fizetési felület megnyitásakor!');
      setSubmitting(false);
    }
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedTimeSlot(null);
  };

  const dayLabel = selectedDate ? format(selectedDate, 'MMM d., EEEE', { locale: hu }) : null;

  return (
    <div className="space-y-6 text-left">
      {/* 1. Következő órád */}
      {nextBooking?.start && step !== 3 && <NextLessonStrip b={nextBooking} now={now} />}

      {/* 2. Bemutatkozás */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-emerald-600">
              <Video className="w-4 h-4" /> Online korrepetálás
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-black text-slate-900 dark:text-slate-100 leading-tight">
              Egyéni matekóra{gradeName ? <span className="text-emerald-600"> – {gradeName}</span> : null}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">{STAGE_TEXT[stage ?? 'general']}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Chip icon={<Clock className="w-3.5 h-3.5" />}>45 perc</Chip>
              <Chip icon={<Video className="w-3.5 h-3.5" />}>Google Meet</Chip>
              <Chip icon={<CreditCard className="w-3.5 h-3.5" />}>{PRICE_LABEL} / alkalom</Chip>
            </div>
            <button
              onClick={scrollToBooking}
              className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-2.5 shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" /> Időpontot foglalok
            </button>
          </div>

          <div className="rounded-2xl border border-emerald-100 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 flex items-center gap-3 md:w-64">
            <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-black flex items-center justify-center">
              OI
            </div>
            <div className="min-w-0">
              <div className="font-black text-sm text-slate-800 dark:text-slate-100">Orsós István</div>
              <div className="text-xs text-slate-500">matematikatanár</div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">a DiákZóna tananyagainak szerzője</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Így működik */}
      <section className="grid gap-3 sm:grid-cols-3">
        <HowStep n={1} title="Válassz időpontot" text="Nézd meg a naptárban a szabad idősávokat." />
        <HowStep n={2} title="Fizess bankkártyával" text="Biztonságos Stripe-fizetés, a számlát e-mailben kapod." />
        <HowStep n={3} title="Csatlakozz Meeten" text="A link e-mailben és a profilodban is megvan." />
      </section>

      {/* 4. Foglalás */}
      <section ref={bookingRef} className="scroll-mt-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-black text-lg text-slate-900 dark:text-slate-100">Időpontfoglalás</h2>
          <Stepper step={step} />
        </div>

        {step === 3 ? (
          <SuccessView loggedIn={!!user} onReset={resetBooking} booking={justBooked} />
        ) : (
          <div className="grid lg:grid-cols-[1fr_280px]">
            <div className="p-5 md:p-6">
              {step === 1 ? (
                <BookingCalendar
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                  selectedTimeSlot={selectedTimeSlot}
                  onSelectTimeSlot={setSelectedTimeSlot}
                />
              ) : (
                <form id="tutoring-form" onSubmit={handleSubmitBooking}>
                  <BookingForm formData={formData} onChange={(u) => setFormData((prev) => ({ ...prev, ...u }))} />
                </form>
              )}
            </div>

            {/* Összegző */}
            <aside className="border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-5 md:p-6">
              <div className="lg:sticky lg:top-4 space-y-4">
                <div className="text-[11px] font-black uppercase tracking-widest text-slate-400">Összegzés</div>
                <dl className="space-y-2.5 text-sm">
                  <SummaryRow label="Nap" value={dayLabel} placeholder="válassz napot" />
                  <SummaryRow label="Idősáv" value={selectedTimeSlot ? slotLabel(selectedTimeSlot) : null} placeholder="válassz idősávot" />
                  <SummaryRow label="Helyszín" value="Google Meet" />
                </dl>
                <div className="flex items-baseline justify-between border-t border-slate-200 dark:border-slate-800 pt-3">
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Fizetendő</span>
                  <span className="text-xl font-black text-slate-900 dark:text-slate-100 tabular-nums">{PRICE_LABEL}</span>
                </div>

                {step === 1 ? (
                  <button
                    type="button"
                    onClick={goToDetails}
                    disabled={!selectedDate || !selectedTimeSlot}
                    className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold text-sm py-3 flex items-center justify-center gap-2"
                  >
                    Tovább az adatokhoz <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="space-y-2">
                    <label className="flex items-start gap-2 text-[11px] leading-snug text-slate-600 dark:text-slate-400 cursor-pointer pb-1">
                      <input
                        type="checkbox"
                        className="mt-0.5 w-4 h-4 accent-emerald-600 shrink-0"
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                      />
                      <span>
                        Elfogadom a{' '}
                        <Link to="/felhasznalasi-feltetelek" target="_blank" className="underline font-bold text-emerald-700">Felhasználási feltételeket</Link>{' '}
                        (11. pont: magánórák), és kérem, hogy az óra a 14 napos elállási időn belül is megtartható legyen. Tudomásul veszem, hogy a megtartott óra díja nem jár vissza.
                      </span>
                    </label>
                    <button
                      type="submit"
                      form="tutoring-form"
                      disabled={submitting || !agree}
                      className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-3 flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20"
                    >
                      {submitting ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Átirányítás…</>
                      ) : (
                        <><CreditCard className="w-4 h-4" /> Fizetés ({PRICE_LABEL})</>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold text-xs py-2.5 flex items-center justify-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Másik időpont
                    </button>
                  </div>
                )}

                <p className="text-[11px] text-slate-500 leading-snug flex gap-1.5">
                  <Lock className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                  Biztonságos Stripe-fizetés. Lemondás vagy áthelyezés legalább 24 órával az óra előtt.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* 5. GYIK */}
      <section className="space-y-2">
        <h2 className="font-black text-base text-slate-800 dark:text-slate-200 px-1">Gyakori kérdések</h2>
        {FAQ.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-bold text-sm text-slate-800 dark:text-slate-100">
              {q}
              <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0" />
            </summary>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold px-3 py-1">
      <span className="text-emerald-600">{icon}</span>
      {children}
    </span>
  );
}

function HowStep({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex gap-3">
      <span className="w-8 h-8 shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-black text-sm flex items-center justify-center">{n}</span>
      <div>
        <div className="font-black text-sm text-slate-800 dark:text-slate-100">{title}</div>
        <div className="text-xs text-slate-500 leading-snug mt-0.5">{text}</div>
      </div>
    </div>
  );
}

function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const items = ['Időpont', 'Adatok', 'Kész'];
  return (
    <ol className="flex items-center gap-1.5 text-[11px] font-bold">
      {items.map((label, i) => {
        const n = i + 1;
        const done = step > n;
        const active = step === n;
        return (
          <li key={label} className="flex items-center gap-1.5">
            {i > 0 && <span className="w-4 h-px bg-slate-200 dark:bg-slate-700" />}
            <span
              className={cn(
                'flex items-center gap-1 rounded-full px-2.5 py-1',
                active ? 'bg-emerald-600 text-white' : done ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 dark:bg-slate-800 text-slate-400',
              )}
            >
              {done ? <CheckCircle2 className="w-3 h-3" /> : <span>{n}.</span>}
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function SummaryRow({ label, value, placeholder }: { label: string; value: string | null; placeholder?: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className={cn('text-right', value ? 'font-bold text-slate-800 dark:text-slate-100' : 'text-slate-400 italic')}>
        {value ?? placeholder}
      </dd>
    </div>
  );
}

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

function NextLessonStrip({ b, now }: { b: TutoringBooking; now: number }) {
  const soon = b.start!.getTime() - now <= 30 * 60_000;
  return (
    <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-5 py-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 shadow-md">
      <CalendarCheck className="w-5 h-5 shrink-0" />
      <div className="flex-1 min-w-[12rem]">
        <div className="text-[10px] font-black uppercase tracking-widest text-emerald-100">{soon ? 'Most kezdődik' : 'Következő magánórád'}</div>
        <div className="text-sm font-bold">
          {format(b.start!, 'MMMM d., EEEE', { locale: hu })} · {slotLabel(b.timeSlot)}
        </div>
      </div>
      <a
        href={b.meetLink}
        target="_blank"
        rel="noopener noreferrer"
        className={cn('rounded-xl font-bold text-xs px-4 py-2 flex items-center gap-1.5', soon ? 'bg-white text-emerald-700 animate-pulse' : 'bg-white/15 hover:bg-white/25 border border-white/30')}
      >
        <Video className="w-4 h-4" /> Csatlakozás
      </a>
      <Link to="/profil?tab=maganorak" className="text-xs font-bold text-emerald-50 hover:underline">Összes órám →</Link>
    </div>
  );
}

function SuccessView({ loggedIn, onReset, booking }: { loggedIn: boolean; onReset: () => void; booking?: TutoringBooking }) {
  return (
    <div className="p-6 md:p-10 text-center space-y-5 max-w-lg mx-auto">
      <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-8 h-8" />
      </div>
      <div className="space-y-1">
        <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">Sikeres foglalás!</h3>
        <p className="text-sm text-slate-500">
          A visszaigazolást, a Meet-linket és a számlát e-mailben elküldtük.
          {loggedIn && ' Az órádat a profilodban, a Magánóráim fülön is megtalálod.'}
        </p>
      </div>
      {booking?.start && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 text-sm font-bold text-slate-800 dark:text-slate-100">
          {format(booking.start, 'yyyy. MMMM d., EEEE', { locale: hu })} · {slotLabel(booking.timeSlot)}
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        <a
          href={booking?.meetLink || PERMANENT_MEET_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-2.5 flex items-center gap-2"
        >
          <Video className="w-4 h-4" /> Google Meet link
        </a>
        {booking && (
          <button onClick={() => downloadIcs(booking)} className="rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-sm px-4 py-2.5 flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800">
            <CalendarPlus className="w-4 h-4" /> Naptárba
          </button>
        )}
        {loggedIn && (
          <Link to="/profil?tab=maganorak" className="rounded-xl border border-emerald-300 text-emerald-700 hover:bg-emerald-50 font-bold text-sm px-4 py-2.5">
            Megnézem a profilomban
          </Link>
        )}
      </div>
      <button onClick={onReset} className="text-xs font-bold text-slate-500 hover:text-slate-800 hover:underline">
        Újabb időpontot foglalok
      </button>
    </div>
  );
}

/** A Stripe-visszatérés paramétereit törli, a többit (pl. ?ful=korrepetalas) megtartja. */
function clearPaymentParams() {
  const params = new URLSearchParams(window.location.search);
  params.delete('payment');
  params.delete('session_id');
  const qs = params.toString();
  window.history.replaceState(window.history.state, document.title, window.location.pathname + (qs ? `?${qs}` : ''));
}
