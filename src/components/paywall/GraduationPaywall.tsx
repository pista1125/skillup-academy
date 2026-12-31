import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, CheckCircle2, Info, Loader2, Lock, LogIn, ShieldCheck, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { AuthModal } from '@/components/auth/AuthModal';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { cn } from '@/lib/utils';
import {
  decideGraduation, formatHuf, GRADUATION_LEVEL_ADJ, GRADUATION_LEVEL_NAME, graduationUnlocked, graduationValidUntilMs, huUntil,
  levelWithArticle, LevelWithArticle, productPrice, REFUND_DAYS, type GraduationLevel, type GraduationProduct,
} from '@/lib/graduationPaywall';
import { startGraduationPurchase } from '@/services/graduationPurchaseService';

/** A bevezető ár utolsó napja: az áremelés előtti nap. */
const lastDayBefore = (iso: string) => huUntil(Date.parse(`${iso}T12:00:00Z`) - 24 * 60 * 60 * 1000);

/** Zárható rész: hozzáféréssel a tartalmat, anélkül a belépő vagy a vásárlási kártyát mutatja. */
export function GraduationGate({ level, free, title, children }: { level: GraduationLevel; free: boolean; title?: string; children: React.ReactNode }) {
  const ent = useEntitlements();
  if (ent.graduation.loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }
  const decision = decideGraduation(free, ent, level);
  if (decision === 'allowed') return <>{children}</>;
  return (
    <div className="p-4 sm:p-6 w-full">
      {decision === 'login' ? <LoginCard title={title} /> : <GraduationBuyCard level={level} title={title} />}
    </div>
  );
}

function Card({ icon, heading, title, children }: { icon: React.ReactNode; heading: string; title?: string; children: React.ReactNode }) {
  return (
    <div className="max-w-2xl mx-auto rounded-3xl border border-purple-100 bg-gradient-to-br from-white to-purple-50/60 shadow-sm p-6 sm:p-8 text-left">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 shrink-0 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-md">{icon}</div>
        <div className="min-w-0">
          <h3 className="text-xl font-black text-slate-800 leading-tight">{heading}</h3>
          {title && <p className="text-sm font-semibold text-purple-700 mt-1">{title}</p>}
        </div>
      </div>
      <div className="mt-5 space-y-5">{children}</div>
    </div>
  );
}

function LoginCard({ title }: { title?: string }) {
  const [authOpen, setAuthOpen] = useState(false);
  return (
    <Card icon={<LogIn className="w-6 h-6" />} heading="Ez a rész ingyenes, csak jelentkezz be!" title={title}>
      <p className="text-sm text-slate-600 leading-relaxed">
        Az 1. és a 2. témakör, valamint szintenként az első próbaérettségi bejelentkezés után ingyenes.
      </p>
      <Button onClick={() => setAuthOpen(true)} className="rounded-xl font-bold bg-purple-600 hover:bg-purple-700 text-white">
        <LogIn className="w-4 h-4 mr-2" /> Bejelentkezés / Regisztráció
      </Button>
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} defaultTab="register" />
    </Card>
  );
}

const benefits = (p: GraduationProduct) => [
  p === 'both' ? 'Minden témakör középszinten és emelt szinten is' : `Minden ${GRADUATION_LEVEL_ADJ[p]} témakör`,
  'Kidolgozott feladatok, gyakorló kvízek, AI Korrepetitor',
  `${p === 'both' ? 'Szintenként öt' : `Öt ${GRADUATION_LEVEL_ADJ[p]}`} próbaérettségi${p === 'kozep' ? '' : ', bizonyítás-kirakó a szóbelihez'}`,
  'Magyarázó és feladatmegoldó videók, ahogy elkészülnek',
];
const otherLevel = (l: GraduationLevel): GraduationLevel => (l === 'kozep' ? 'emelt' : 'kozep');

export function GraduationBuyCard({ level, title }: { level: GraduationLevel; title?: string }) {
  const { signedIn, graduation } = useEntitlements();
  const { price: levelPrice, nextPrice, nextPriceFrom, bundleDiscount } = graduation.pricing;
  // Együttes vásárlás csak akkor, ha a másik szint még nincs meg.
  const canBundle = bundleDiscount > 0 && !graduation.levels[otherLevel(level)].hasAccess;
  const [choice, setChoice] = useState<GraduationProduct>(level);
  const product = canBundle ? choice : level;
  const price = productPrice(graduation.pricing, product);
  const [authOpen, setAuthOpen] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [starting, setStarting] = useState(false);

  const buy = async () => {
    setStarting(true);
    try {
      await startGraduationPurchase(product, price);
    } catch (err) {
      toast.error((err as Error).message);
      setStarting(false);
    }
  };

  return (
    <Card icon={<Lock className="w-6 h-6" />} heading={`Nyisd meg a teljes ${GRADUATION_LEVEL_ADJ[level]} érettségi felkészítőt!`} title={title}>
      {canBundle ? (
        <div role="radiogroup" aria-label="Mit vásárolsz meg?" className="grid gap-3 sm:grid-cols-2">
          {([level, 'both'] as const).map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={product === p}
              onClick={() => setChoice(p)}
              className={cn(
                'rounded-2xl border-2 p-4 text-left transition-colors',
                product === p ? 'border-purple-600 bg-purple-50' : 'border-slate-200 bg-white hover:border-purple-300',
              )}
            >
              <span className="block text-sm font-black text-slate-800">{p === 'both' ? 'Közép- és emelt szint együtt' : `Csak ${GRADUATION_LEVEL_NAME[p]}`}</span>
              <span className="block text-lg font-black text-slate-900 tabular-nums">{formatHuf(productPrice(graduation.pricing, p))}</span>
              {p === 'both' && <span className="block text-xs font-bold text-emerald-700">{formatHuf(bundleDiscount)} kedvezmény a külön árhoz képest</span>}
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-600">
          Ez a vásárlás {levelWithArticle(level)} felkészítőre szól.
          {!graduation.levels[otherLevel(level)].hasAccess && ` ${LevelWithArticle(otherLevel(level))} külön vásárolható meg.`}
        </p>
      )}
      <ul className="space-y-1.5">
        {benefits(product).map((t) => (
          <li key={t} className="flex items-start gap-2 text-sm text-slate-700">
            <Check className="w-4 h-4 mt-0.5 text-emerald-600 shrink-0" /> {t}
          </li>
        ))}
      </ul>
      <div>
        <div className="flex flex-wrap items-end gap-x-3">
          <span className="text-3xl font-black text-slate-900 tabular-nums">{formatHuf(price)}</span>
          <span className="text-sm font-semibold text-slate-500 pb-1">egyszeri díj, nem előfizetés</span>
        </div>
        {nextPrice && nextPriceFrom && (
          <p className="text-sm font-bold text-purple-700 mt-1">
            Bevezető ár {lastDayBefore(nextPriceFrom)}, utána szintenként {formatHuf(nextPrice)}.
          </p>
        )}
        <p className="text-xs text-slate-500 mt-1">
          {product === 'both' ? 'A közép- és az emelt szintre együtt' : `Csak ${levelWithArticle(product)} anyagra`} szól. Alanyi adómentes, ez a teljes ár. A hozzáférés {huUntil(graduationValidUntilMs(Date.now()))} szól.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
        <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
        <span>
          <b>{REFUND_DAYS} napos pénz-visszafizetés.</b> Ha meggondolod magad, a vásárlástól számított {REFUND_DAYS} napon belül indoklás
          nélkül visszakérheted a teljes árat a Profilodban.
        </span>
      </div>

      {signedIn ? (
        <>
          <div className="space-y-3 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-xs text-slate-600">
            <label className="flex items-start gap-3 cursor-pointer">
              <Checkbox checked={acceptTerms} onCheckedChange={(v) => setAcceptTerms(v === true)} className="mt-0.5" />
              <span>
                Elfogadom a <Link to="/felhasznalasi-feltetelek" target="_blank" className="font-bold text-purple-700 underline">Felhasználási feltételeket</Link> és
                az <Link to="/adatkezeles" target="_blank" className="font-bold text-purple-700 underline">Adatkezelési tájékoztatót</Link>.
                Kiskorú esetén a fizetést szülő vagy gondviselő végzi.
              </span>
            </label>
          </div>
          <Button
            onClick={buy}
            disabled={!acceptTerms || starting}
            className="w-full sm:w-auto rounded-xl font-black bg-purple-600 hover:bg-purple-700 text-white h-11 px-6"
          >
            {starting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Megvásárolom: {GRADUATION_LEVEL_NAME[product]} – {formatHuf(price)}
          </Button>
        </>
      ) : (
        <Button onClick={() => setAuthOpen(true)} className="rounded-xl font-black bg-purple-600 hover:bg-purple-700 text-white h-11 px-6">
          <LogIn className="w-4 h-4 mr-2" /> Bejelentkezés a vásárláshoz
        </Button>
      )}
      <p className="text-xs text-slate-500">
        Az 1–2. témakör és szintenként az első próbaérettségi bejelentkezve ingyenes. {level === 'kozep' && ' Az élő órák teljes csomagjához a középszintű felkészítő ajándék.'}
      </p>
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} defaultTab="register" />
    </Card>
  );
}

/** A Stripe-ról visszatérve (?vasarlas=success|cancelled) jelzi, hogy megnyílt-e már a hozzáférés. */
export function GraduationReturnNotice() {
  const location = useLocation();
  const navigate = useNavigate();
  const { graduation } = useEntitlements();
  const params = new URLSearchParams(location.search);
  const status = params.get('vasarlas');
  if (status !== 'success' && status !== 'cancelled') return null;

  const dismiss = () => {
    params.delete('vasarlas');
    const qs = params.toString();
    navigate({ pathname: location.pathname, search: qs ? `?${qs}` : '' }, { replace: true });
  };
  const level: GraduationLevel = params.get('szint') === 'emelt' ? 'emelt' : 'kozep';
  const done = status === 'success' && graduation.levels[level].hasAccess;
  const open = graduation.levels[otherLevel(level)].hasAccess ? 'both' : level;

  return (
    <div className="px-4 sm:px-6 pt-4 max-w-5xl mx-auto w-full">
      <div
        role="status"
        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium text-left ${done ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-sky-50 border-sky-200 text-sky-900'}`}
      >
        {done ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : status === 'success' ? <Loader2 className="w-5 h-5 shrink-0 animate-spin" /> : <Info className="w-5 h-5 shrink-0" />}
        <span className="flex-1">
          {done
            ? `Köszönjük a vásárlást! ${LevelWithArticle(open)} érettségi felkészítő teljes anyaga nyitva áll ${huUntil(graduation.levels[level].validUntilMs)}.`
            : status === 'success'
              ? 'Sikeres fizetés, a hozzáférésed megnyitása folyamatban van. Ha egy-két percen belül nem nyílik meg, írj a kapcsolat@diakzona.hu címre.'
              : 'A fizetés megszakadt, nem terheltünk semmit. Bármikor újrakezdheted.'}
        </span>
        <button type="button" onClick={dismiss} aria-label="Bezárás" className="opacity-60 hover:opacity-100">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/** Az áttekintés tetején: mi ingyenes, mennyibe kerül a többi. Hozzáféréssel nem látszik. */
export function GraduationOffer({ level }: { level: GraduationLevel }) {
  const ent = useEntitlements();
  const [open, setOpen] = useState(false);
  if (ent.graduation.loading || graduationUnlocked(ent, level)) return null;
  return (
    <div className="px-4 sm:px-6 pt-4 max-w-5xl mx-auto w-full space-y-4">
      <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 flex flex-wrap items-center gap-3 text-left">
        <Lock className="w-6 h-6 text-purple-600 shrink-0" />
        <p className="flex-1 min-w-[14rem] text-sm text-slate-700">
          <b className="block text-slate-900">Teljes {GRADUATION_LEVEL_ADJ[level]} felkészítő: {formatHuf(ent.graduation.pricing.price)}, egyszeri díj</b>
          Az 1–2. témakör és szintenként az első próbaérettségi bejelentkezve ingyenes.
        </p>
        <Button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="rounded-xl font-bold bg-purple-600 hover:bg-purple-700 text-white">
          {open ? 'Bezárom' : 'Megnézem'}
        </Button>
      </div>
      {open && <GraduationBuyCard level={level} />}
    </div>
  );
}
