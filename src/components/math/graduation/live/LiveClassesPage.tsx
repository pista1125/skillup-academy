import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CalendarDays, Check, CheckCircle2, Clock, CreditCard, FileText, Gift, Loader2, LogIn, Mail, Video } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { AuthModal } from '@/components/auth/AuthModal';
import {
  DEFAULT_LIVE_SETTINGS,
  LIVE_KIND_LABEL,
  LIVE_WEEKS,
  buildLiveSchedule,
  formatFt,
  priceSelection,
  type LiveClassSettings,
} from './schedule';
import {
  subscribeLiveSessions,
  subscribeLiveSettings,
  subscribeMyRegistrations,
  startLiveCheckout,
  type LiveSession,
} from '@/services/liveClassService';

interface LiveClassesPageProps {
  /** A hét témakörének megnyitása a tananyagban. */
  onOpenTopic: (topicId: string) => void;
}

const dayFmt = (d: Date) => d.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' });
const timeFmt = (d: Date) => d.toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' });

/** Az órarend az adatbázisból; amíg az admin nem hozta létre, az alapórarend látszik (csak megtekintésre). */
function fallbackSessions(settings: LiveClassSettings): LiveSession[] {
  return buildLiveSchedule(settings).map((s) => ({
    id: s.id,
    week: s.week,
    day: s.day,
    kind: s.kind,
    topicId: s.topicId,
    title: s.title,
    description: s.description,
    startsAt: new Date(s.startsAtIso),
    durationMin: s.durationMin,
    status: 'scheduled',
    materialPath: null,
  }));
}

export function LiveClassesPage({ onOpenTopic }: LiveClassesPageProps) {
  const { user, isAdmin } = useAuth();
  const [paying, setPaying] = useState(false);
  const [agree, setAgree] = useState(false);

  // Visszatérés a Stripe fizetőoldaláról (?live=success|cancelled).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get('live');
    if (!r) return;
    if (r === 'success') toast.success('Sikeres fizetés! A visszaigazolást a Meet-linkkel e-mailben küldöm, a megvett órák pár másodpercen belül megjelennek itt.', { duration: 10000 });
    if (r === 'cancelled') toast.info('A fizetés megszakadt, nem terheltünk semmit.');
    p.delete('live');
    const qs = p.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`);
  }, []);
  const [settings, setSettings] = useState<LiveClassSettings>(DEFAULT_LIVE_SETTINGS);
  const [dbSessions, setDbSessions] = useState<LiveSession[] | null>(null);
  const [mine, setMine] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [authOpen, setAuthOpen] = useState(false);
  const [now] = useState(() => Date.now());
  const { graduation } = useEntitlements();

  useEffect(() => subscribeLiveSettings(setSettings), []);
  useEffect(() => subscribeLiveSessions(setDbSessions, () => setDbSessions([])), []);
  useEffect(() => {
    if (!user) {
      setMine(new Set());
      return;
    }
    return subscribeMyRegistrations(user.uid, setMine);
  }, [user]);

  const seeded = (dbSessions?.length ?? 0) > 0;
  const sessions = useMemo(() => (seeded ? dbSessions! : fallbackSessions(settings)), [seeded, dbSessions, settings]);

  const isPurchasable = (s: LiveSession) =>
    seeded && s.status === 'scheduled' && s.startsAt.getTime() > now && !mine.has(s.id);
  const purchasable = useMemo(() => sessions.filter(isPurchasable), [sessions, mine, seeded]); // eslint-disable-line react-hooks/exhaustive-deps

  // Ha egy kiválasztott alkalom közben megvásárolttá vált, kivesszük a kosárból.
  useEffect(() => {
    setSelected((prev) => {
      const ok = new Set(purchasable.map((s) => s.id));
      const next = new Set([...prev].filter((id) => ok.has(id)));
      return next.size === prev.size ? prev : next;
    });
  }, [purchasable]);

  const weeks = useMemo(() => {
    const m = new Map<number, LiveSession[]>();
    sessions.forEach((s) => m.set(s.week, [...(m.get(s.week) || []), s]));
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, [sessions]);

  const chosen = purchasable.filter((s) => selected.has(s.id));
  const price = priceSelection(chosen, purchasable, settings);
  // A teljes csomag ajándéka a középszintű felkészítő; csak akkor hirdetjük, ha az összes óra tényleg csomagárat ad, és még nincs meg.
  const fullPrice = priceSelection(purchasable, purchasable, settings);
  const gift = fullPrice.fullPackage && !graduation.levels.kozep.hasAccess;
  const giftValue = graduation.paywallEnabled ? ` (${formatFt(graduation.pricing.price)} értékben)` : '';
  const missing = purchasable.length - chosen.length;
  const toFull = fullPrice.total - price.total;
  const nextSession = sessions.find((s) => s.status === 'scheduled' && s.startsAt.getTime() > now);
  const first = sessions[0]?.startsAt;
  const last = sessions[sessions.length - 1]?.startsAt;

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleWeek = (list: LiveSession[]) => {
    const ids = list.filter(isPurchasable).map((s) => s.id);
    if (ids.length === 0) return;
    setSelected((prev) => {
      const next = new Set(prev);
      const allIn = ids.every((id) => next.has(id));
      ids.forEach((id) => (allIn ? next.delete(id) : next.add(id)));
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(purchasable.map((s) => s.id)));

  // Zárt regisztrációnál az admin akkor is fizethet (próbavásárlás a Stripe sandboxban).
  const canBuy = settings.registrationOpen || isAdmin;

  const checkout = async () => {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    if (!canBuy || paying || !agree) return;
    setPaying(true);
    try {
      await startLiveCheckout(chosen.map((s) => s.id));
    } catch (e) {
      toast.error((e as Error).message);
      setPaying(false);
    }
  };

  const pairSaving = 2 * settings.priceSingle - settings.priceWeek;
  const fullCount = seeded ? purchasable.length + mine.size : sessions.length;
  const fullSaving = fullCount * settings.priceSingle - settings.priceFull;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto w-full text-left space-y-6 pb-32">
      {/* ── Bemutató ── */}
      <section className="rounded-3xl bg-gradient-to-br from-teal-600 via-emerald-600 to-indigo-700 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/10 rounded-full pointer-events-none" />
        <div className="relative space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <Video className="w-3.5 h-3.5" /> Élő online órák · középszint
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display leading-tight">Készülj velem élőben a matekérettségire!</h2>
          <p className="text-sm sm:text-base text-emerald-50 max-w-2xl leading-relaxed">
            16 hét, 16 témakör, heti két óra Google Meeten. <b>Kedden</b> elmélet 1–2 megértető feladattal,{' '}
            <b>csütörtökön</b> korábbi érettségi feladatok közös megoldása. Minden óra 60 perces.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            {first && last && (
              <span className="flex items-center gap-1.5 bg-black/20 rounded-full px-3 py-1.5">
                <CalendarDays className="w-4 h-4" /> {first.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })} – {last.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })}
              </span>
            )}
            <span className="flex items-center gap-1.5 bg-black/20 rounded-full px-3 py-1.5">
              <Clock className="w-4 h-4" /> kedd és csütörtök {settings.tueTime === settings.thuTime ? settings.tueTime : `${settings.tueTime} / ${settings.thuTime}`}
            </span>
            {nextSession && (
              <span className="flex items-center gap-1.5 bg-white text-emerald-800 rounded-full px-3 py-1.5">
                Következő óra: {dayFmt(nextSession.startsAt)}, {timeFmt(nextSession.startsAt)}
              </span>
            )}
          </div>
        </div>
      </section>

      {mine.size > 0 && (
        <Link
          to="/profil?tab=orak"
          className="flex items-center gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 p-4 transition-colors"
        >
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <span className="flex-1 text-sm text-emerald-900">
            <b>{mine.size} órád van.</b> A Meet-linket, az órák anyagát és a naptárfájlt a profilod „Élő órák” fülén találod.
          </span>
          <span className="text-sm font-bold text-emerald-700">Megnyitom →</span>
        </Link>
      )}

      {/* ── Hogyan működik ── */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { icon: CheckCircle2, t: 'Válaszd ki az órákat', d: 'Egy alkalmat, egy hetet vagy a teljes csomagot – lent, az órarendben.' },
          { icon: CreditCard, t: 'Fizess biztonságosan', d: 'Bankkártyával, a Stripe oldalán. Az e-számlát e-mailben kapod.' },
          { icon: Mail, t: 'Megkapod a linket', d: 'E-mailben és a profilodban is: Meet-link, az óra PDF-je és naptárfájl.' },
          { icon: Video, t: 'Csatlakozz az órára', d: 'Az óra előtt emlékeztetőt küldök. Kamera nem kötelező.' },
        ].map(({ icon: Icon, t, d }, i) => (
          <div key={t} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-xs font-black flex items-center justify-center">{i + 1}</span>
              <Icon className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-bold text-sm text-slate-800">{t}</div>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{d}</p>
          </div>
        ))}
      </section>

      {/* ── Árak ── */}
      <section className="grid md:grid-cols-3 gap-3">
        <PriceCard title="Egy alkalom" price={settings.priceSingle} note="Bármelyik óra külön is megvehető." />
        <PriceCard
          title="Heti pár"
          price={settings.priceWeek}
          note={`Kedd + csütörtök ugyanazon a héten.${pairSaving > 0 ? ` ${formatFt(pairSaving)} kedvezmény.` : ''}`}
          highlight
        />
        <PriceCard
          title={`Teljes csomag (${fullCount} óra)`}
          price={settings.priceFull}
          note={`${fullSaving > 0 ? `${formatFt(fullSaving)} megtakarítás az egyenkénti árhoz képest.` : 'Az összes hátralévő óra.'} Ajándék: a teljes online középszintű érettségi felkészítő.`}
          action={purchasable.length > 0 ? { label: 'Mindet kiválasztom', onClick: selectAll } : undefined}
        />
      </section>

      {/* ── Órarend ── */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h3 className="text-lg font-black text-slate-800">Órarend</h3>
          {!seeded && <span className="text-xs text-slate-500">Az órarend tájékoztató jellegű, a jelentkezés hamarosan nyílik.</span>}
        </div>
        {gift && (
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 flex flex-wrap items-center gap-3">
            <Gift className="w-7 h-7 shrink-0 text-amber-600" />
            <p className="flex-1 min-w-[14rem] text-sm text-amber-950">
              <b className="block text-base">Ajándék a teljes csomaghoz</b>
              Ha az összes hátralévő órát megveszed ({formatFt(fullPrice.total)}), automatikusan megnyílik a fiókodban a teljes középszintű online
              felkészítő is{giftValue}: minden témakör, kvíz, próbaérettségi és videó.
            </p>
            {missing > 0 ? (
              <button onClick={selectAll} className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold px-4 py-2">Mindet kiválasztom</button>
            ) : (
              <span className="flex items-center gap-1 text-sm font-bold text-emerald-700"><Check className="w-4 h-4" /> Mind kiválasztva</span>
            )}
          </div>
        )}
        {dbSessions === null ? (
          <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
        ) : (
          weeks.map(([week, list]) => {
            const plan = LIVE_WEEKS.find((w) => w.week === week);
            const buyable = list.filter(isPurchasable);
            const weekAllSelected = buyable.length > 0 && buyable.every((s) => selected.has(s.id));
            return (
              <div key={week} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">{week}. hét</span>
                  <span className="font-bold text-sm text-slate-800">{plan?.topicTitle}</span>
                  <div className="flex-1" />
                  {plan?.topicId && (
                    <button onClick={() => onOpenTopic(plan.topicId!)} className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> Tananyag
                    </button>
                  )}
                  {buyable.length === 2 && (
                    <button
                      onClick={() => toggleWeek(list)}
                      className={cn(
                        'text-xs font-bold rounded-full px-3 py-1 border transition-colors',
                        weekAllSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-emerald-300 text-emerald-700 hover:bg-emerald-50',
                      )}
                    >
                      {weekAllSelected ? 'Hét kiválasztva' : `Egész hét – ${formatFt(settings.priceWeek)}`}
                    </button>
                  )}
                </div>
                <div className="divide-y divide-slate-100">
                  {list.map((s) => (
                    <SessionLine
                      key={s.id}
                      s={s}
                      owned={mine.has(s.id)}
                      past={s.startsAt.getTime() <= now}
                      buyable={isPurchasable(s)}
                      checked={selected.has(s.id)}
                      onToggle={() => toggle(s.id)}
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* ── GYIK ── */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h3 className="text-lg font-black text-slate-800">Gyakori kérdések</h3>
        {[
          ['Kinek szól?', 'Azoknak, akik 2027 májusában középszinten érettségiznek matematikából, és szeretnének rendszerezetten, hétről hétre felkészülni.'],
          ['Mit kapok a jelentkezés után?', 'E-mailben és a profilod „Élő órák” fülén: a Google Meet-linket, az óra PDF-jét (miről lesz szó, mit készíts elő) és egy naptárfájlt. Az óra előtt emlékeztetőt is küldök.'],
          ['A felkészítő anyagai is járnak hozzá?', 'A teljes csomaghoz igen: ha az összes hátralévő órát csomagáron megveszed, ajándékba megnyílik a teljes középszintű online felkészítő. Egyes órákhoz és heti párhoz az óra PDF-je jár.'],
          ['Kell kamera vagy mikrofon?', 'Nem kötelező. Kérdezni a csetben is lehet.'],
          ['Kell előre készülni?', 'Nem kell, de ha a hét témakörének tananyagát átnézed a DiákZónán, többet profitálsz az órából.'],
          ['Kapok számlát?', 'Igen, minden fizetésről e-számlát kapsz e-mailben.'],
          ['Mi van, ha nem tudok ott lenni?', 'Ha legalább 24 órával az óra előtt jelzed a kapcsolat@diakzona.hu címen, visszakapod az óra díját, vagy átteheted egy másik órára.'],
          ['Mi van, ha az óra elmarad?', 'E-mailben értesítelek, és pótló időpontot ajánlok. Ha az neked nem jó, visszakapod az óra díját.'],
          ['Lesz felvétel az óráról?', 'Nem, az órákról nem készül felvétel – így bátrabban lehet kérdezni. Az óra anyagát (PDF) viszont megkapod.'],
        ].map(([q, a]) => (
          <details key={q} className="group rounded-xl border border-slate-100 px-4 py-2.5">
            <summary className="cursor-pointer font-semibold text-sm text-slate-800 list-none flex items-center justify-between">
              {q}
              <span className="text-slate-400 group-open:rotate-45 transition-transform text-lg leading-none">+</span>
            </summary>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{a}</p>
          </details>
        ))}
      </section>

      {/* ── Kosár ── */}
      {chosen.length > 0 && (
        <div className="fixed bottom-14 lg:bottom-4 left-0 right-0 lg:left-auto lg:right-6 z-30 px-3 lg:px-0">
          <div className="mx-auto lg:mx-0 max-w-xl rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700 p-4 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[10rem]">
              <div className="text-xs text-slate-300">
                {chosen.length} óra
                {price.fullPackage
                  ? ' · teljes csomag'
                  : [price.pairWeeks ? `${price.pairWeeks} heti pár` : '', price.singles ? `${price.singles} egyedi óra` : ''].filter(Boolean).map((x) => ` · ${x}`).join('')}
              </div>
              <div className="text-xl font-black tabular-nums">
                {formatFt(price.total)}
                {price.saving > 0 && <span className="ml-2 text-xs font-bold text-emerald-300">−{formatFt(price.saving)}</span>}
              </div>
            </div>
            {gift && (
              <div className={cn('basis-full order-first flex items-start gap-2 rounded-xl px-3 py-2 text-xs leading-snug', price.fullPackage ? 'bg-emerald-500/20 text-emerald-100' : 'bg-amber-400/15 text-amber-100')}>
                <Gift className="w-4 h-4 shrink-0" />
                {price.fullPackage ? (
                  <span><b>Ajándékod:</b> a teljes középszintű online felkészítő. Fizetés után automatikusan megnyílik.</span>
                ) : (
                  <span>
                    Vedd meg mind a {purchasable.length} órát{toFull > 0 ? ` (még ${formatFt(toFull)})` : ', így még olcsóbb is'}, és <b>ajándékba kapod a teljes középszintű online felkészítőt</b>.{' '}
                    <button onClick={selectAll} className="font-bold underline hover:text-white">Mindet kiválasztom</button>
                  </span>
                )}
              </div>
            )}
            <button onClick={() => setSelected(new Set())} className="text-xs text-slate-400 hover:text-white">Törlés</button>
            {user && canBuy && (
              <label className="basis-full order-last flex items-start gap-2 text-[11px] leading-snug text-slate-300 cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>
                  Elfogadom a{' '}
                  <Link to="/felhasznalasi-feltetelek" target="_blank" className="underline hover:text-white">Felhasználási feltételeket</Link>{' '}
                  (10. pont: élő órák), és kérem, hogy a szolgáltatás a 14 napos elállási időn belül is megkezdődjön. Tudomásul veszem, hogy a már megtartott órák díja nem jár vissza.
                </span>
              </label>
            )}
            <button
              onClick={checkout}
              disabled={!!user && (!canBuy || paying || !agree)}
              className="rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold text-sm px-4 py-2.5 flex items-center gap-2"
            >
              {!user ? (
                <>
                  <LogIn className="w-4 h-4" /> Bejelentkezés a jelentkezéshez
                </>
              ) : canBuy ? (
                <>
                  {paying ? <Loader2 className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
                  {settings.registrationOpen ? 'Tovább a fizetéshez' : 'Próbavásárlás (admin)'}
                </>
              ) : (
                'A jelentkezés hamarosan nyílik'
              )}
            </button>
          </div>
        </div>
      )}

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} defaultTab="register" />
    </div>
  );
}

function PriceCard({
  title,
  price,
  note,
  highlight,
  action,
}: {
  title: string;
  price: number;
  note: string;
  highlight?: boolean;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className={cn('rounded-2xl border p-5 shadow-sm flex flex-col', highlight ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-white')}>
      <div className="text-xs font-black uppercase tracking-wider text-slate-500">{title}</div>
      <div className="text-3xl font-black text-slate-900 mt-1 tabular-nums">{formatFt(price)}</div>
      <p className="text-xs text-slate-500 mt-2 leading-relaxed flex-1">{note}</p>
      {action && (
        <button onClick={action.onClick} className="mt-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-2">
          {action.label}
        </button>
      )}
    </div>
  );
}

function SessionLine({
  s,
  owned,
  past,
  buyable,
  checked,
  onToggle,
}: {
  s: LiveSession;
  owned: boolean;
  past: boolean;
  buyable: boolean;
  checked: boolean;
  onToggle: () => void;
}) {
  const cancelled = s.status === 'cancelled';
  return (
    <label
      className={cn(
        'flex items-start gap-3 px-4 py-3 transition-colors',
        buyable ? 'cursor-pointer hover:bg-emerald-50/50' : 'cursor-default',
        checked && 'bg-emerald-50',
        (past || cancelled) && 'opacity-60',
      )}
    >
      <span className="pt-0.5">
        {owned ? (
          <span className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center"><Check className="w-3.5 h-3.5" /></span>
        ) : (
          <input
            type="checkbox"
            className="w-5 h-5 accent-emerald-600"
            checked={checked}
            disabled={!buyable}
            onChange={onToggle}
          />
        )}
      </span>
      <span className="flex-1 min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              'text-[10px] font-black px-2 py-0.5 rounded-full',
              s.day === 'tue' ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700',
            )}
          >
            {LIVE_KIND_LABEL[s.kind]}
          </span>
          <span className="text-sm font-semibold text-slate-800">{s.title}</span>
        </span>
        <span className="block text-xs text-slate-500 mt-0.5">
          {dayFmt(s.startsAt)}, {timeFmt(s.startsAt)} · {s.durationMin} perc
        </span>
      </span>
      <span className="text-xs font-bold shrink-0 pt-0.5">
        {cancelled ? (
          <span className="text-rose-600">Elmarad</span>
        ) : owned ? (
          <span className="text-emerald-700 flex items-center gap-1">
            {s.materialPath && <FileText className="w-3.5 h-3.5" />} Megvan
          </span>
        ) : past ? (
          <span className="text-slate-400">Lezajlott</span>
        ) : null}
      </span>
    </label>
  );
}
