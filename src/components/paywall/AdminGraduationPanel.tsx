import React, { useEffect, useMemo, useState } from 'react';
import { collection, doc, onSnapshot, query, setDoc, where } from 'firebase/firestore';
import { GraduationCap, Loader2, Search } from 'lucide-react';
import { toast } from 'sonner';
import { db } from '@/lib/firebase';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { toDateOrNull } from '@/lib/teacherApproval';
import {
  formatHuf, GRADUATION_LEVEL_NAME, GRADUATION_LEVELS, graduationAccessLive, huUntil, latestValidUntilMs, levelWithArticle, productPrice,
  type GraduationLevel, type GraduationProduct, type GraduationSource,
} from '@/lib/graduationPaywall';
import { adminSearchUsers, type AdminUserRow } from '@/services/adminUserService';
import { adminRefundGraduation, adminSetGraduationAccess } from '@/services/graduationPurchaseService';

interface OrderRow { id: string; product: GraduationProduct; name: string; email: string; amount: number; status: string; paidAtMs: number; invoiceError?: string; stornoError?: string; refundRequested: boolean }

/** Visszatérítést kértek, de még nem történt meg. */
const waiting = (o: OrderRow) => o.status === 'paid' && o.refundRequested;

const field = 'rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm';

/** Admin: az érettségi felkészítő kapcsolója, ára, vásárlói és a kézi hozzáférés. */
export function AdminGraduationPanel() {
  const { graduation } = useEntitlements();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ price: '', nextPrice: '', nextPriceFrom: '', bundleDiscount: '' });
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [access, setAccess] = useState<Record<string, Record<string, GraduationSource>>>({});
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<AdminUserRow[] | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const u1 = onSnapshot(doc(db, 'config', 'graduation'), (s) => {
      const d = s.data() ?? {};
      setForm({ price: String(d.price ?? 11990), nextPrice: String(d.nextPrice ?? 14990), nextPriceFrom: String(d.nextPriceFrom ?? ''), bundleDiscount: String(d.bundleDiscount ?? 3990) });
    }, () => undefined);
    const u2 = onSnapshot(query(collection(db, 'graduationOrders'), where('status', 'in', ['paid', 'refunded'])), (s) => {
      setOrders(s.docs.map((d) => ({
        id: d.id, product: (d.get('product') ?? 'both') as GraduationProduct, name: String(d.get('name') || ''), email: String(d.get('email') || ''), amount: Number(d.get('amount')) || 0,
        status: String(d.get('status')), paidAtMs: toDateOrNull(d.get('paidAt'))?.getTime() ?? 0, invoiceError: d.get('invoiceError'),
        stornoError: d.get('stornoError'), refundRequested: Boolean(d.get('refundRequestedAt')),
      })).sort((a, b) => Number(waiting(b)) - Number(waiting(a)) || b.paidAtMs - a.paidAtMs));
    }, () => setOrders([]));
    const u3 = onSnapshot(collection(db, 'graduationAccess'), (s) => {
      setAccess(Object.fromEntries(s.docs.map((d) => [d.id, d.get('sources') ?? {}])));
    }, () => setAccess({}));
    return () => { u1(); u2(); u3(); };
  }, []);

  const paid = orders.filter((o) => o.status === 'paid');
  const liveCount = useMemo(() => {
    const count = (level: GraduationLevel) => Object.values(access).filter((s) => graduationAccessLive(latestValidUntilMs(s, level))).length;
    return { kozep: count('kozep'), emelt: count('emelt') };
  }, [access]);

  const save = async (data: Record<string, unknown>, ok: string) => {
    setSaving(true);
    try {
      await setDoc(doc(db, 'config', 'graduation'), { ...data, updatedAt: new Date().toISOString() }, { merge: true });
      toast.success(ok);
    } catch (err) {
      toast.error((err as Error).message || 'Nem sikerült menteni.');
    } finally {
      setSaving(false);
    }
  };

  const toggle = (next: boolean) => {
    if (next && !window.confirm('Bekapcsolod az érettségi fizetőfalat? Ezután a 3–16. témakör és a 2–5. próbaérettségi csak vásárlással érhető el.')) return;
    void save({ paywallEnabled: next }, next ? 'Érettségi fizetőfal bekapcsolva.' : 'Érettségi fizetőfal kikapcsolva.');
  };

  const savePrices = () => {
    const ok = (v: string) => /^\d+$/.test(v) && Number(v) >= 1000 && Number(v) <= 100000;
    if (!ok(form.price) || (form.nextPriceFrom && !ok(form.nextPrice))) return toast.error('Az ár 1000 és 100 000 Ft közötti egész szám legyen.');
    if (!/^\d+$/.test(form.bundleDiscount) || Number(form.bundleDiscount) >= Number(form.price)) return toast.error('Az együttes kedvezmény legyen kisebb egy szint áránál (0 = nincs együttes vásárlás).');
    void save({ price: Number(form.price), bundleDiscount: Number(form.bundleDiscount), nextPrice: ok(form.nextPrice) ? Number(form.nextPrice) : null, nextPriceFrom: form.nextPriceFrom || null }, 'Ár elmentve.');
  };

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const refund = (o: OrderRow) => {
    if (!window.confirm(`Visszatéríted a teljes árat (${GRADUATION_LEVEL_NAME[o.product]}, ${formatHuf(o.amount)}) neki: ${o.name || o.email}? Az ehhez tartozó hozzáférése megszűnik.`)) return;
    void run(async () => {
      await adminRefundGraduation(o.id);
      toast.success('A visszatérítés elindult.');
    });
  };

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6 text-left">
      <div className="flex flex-wrap items-center gap-4">
        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${graduation.paywallEnabled ? 'bg-purple-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
          <GraduationCap className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-[12rem]">
          <h4 className="font-black text-lg text-slate-800 dark:text-slate-100">Érettségi felkészítő – egyszeri díj</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {graduation.paywallEnabled ? 'BEKAPCSOLVA – az 1–2. témakör és az 1. próbák ingyenesek, a többi fizetős.' : 'KIKAPCSOLVA – minden nyitott; próbavásárlást csak te indíthatsz.'}
          </p>
        </div>
        <Switch checked={graduation.paywallEnabled} onCheckedChange={toggle} disabled={saving} aria-label="Érettségi fizetőfal be/ki" />
      </div>

      <div className="flex flex-wrap items-end gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
        <label className="grid gap-1">Egy szint ára most (Ft)
          <input className={field} inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        </label>
        <label className="grid gap-1">Egy szint későbbi ára (Ft)
          <input className={field} inputMode="numeric" value={form.nextPrice} onChange={(e) => setForm({ ...form, nextPrice: e.target.value })} />
        </label>
        <label className="grid gap-1">Ettől a naptól
          <input className={field} type="date" value={form.nextPriceFrom} onChange={(e) => setForm({ ...form, nextPriceFrom: e.target.value })} />
        </label>
        <label className="grid gap-1">Együttes kedvezmény (Ft)
          <input className={field} inputMode="numeric" value={form.bundleDiscount} onChange={(e) => setForm({ ...form, bundleDiscount: e.target.value })} />
        </label>
        <Button onClick={savePrices} disabled={saving} className="rounded-xl font-bold">{saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}Ár mentése</Button>
        <p className="basis-full font-medium text-slate-500">
          Most érvényes: egy szint {formatHuf(graduation.pricing.price)}, a kettő együtt {formatHuf(productPrice(graduation.pricing, 'both'))}. A megadott napon az ár magától átvált; dátum nélkül nem hirdetünk áremelést. Ha a kedvezmény 0, a két szint csak külön vehető meg.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
          {paid.length} vásárlás, {formatHuf(paid.reduce((s, o) => s + o.amount, 0))} · élő hozzáférés: középszint {liveCount.kozep}, emelt szint {liveCount.emelt}
        </p>
        <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 text-xs text-slate-600 dark:text-slate-300">
          {orders.map((o) => (
            <li key={o.id} className="py-2 flex flex-wrap gap-x-3">
              <span className="font-bold">{o.name || o.email}</span>
              <span>{o.email}</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">{GRADUATION_LEVEL_NAME[o.product]}</span>
              <span>{o.paidAtMs ? new Date(o.paidAtMs).toLocaleDateString('hu-HU') : ''}</span>
              <span className="ml-auto tabular-nums">{formatHuf(o.amount)}{o.status === 'refunded' && ' – visszatérítve'}</span>
              {o.status === 'paid' && (
                <Button type="button" size="sm" variant={waiting(o) ? 'default' : 'outline'} disabled={busy} className="h-7 rounded-lg text-xs" onClick={() => refund(o)}>
                  Visszatérítem
                </Button>
              )}
              {waiting(o) && <span className="basis-full font-bold text-amber-700 dark:text-amber-400">Visszakérte a pénzt, a te jóváhagyásodra vár.</span>}
              {o.stornoError && <span className="basis-full font-bold text-rose-700 dark:text-rose-400">Sikertelen sztornó, kézzel kell kiállítani: {o.stornoError}</span>}
              {o.invoiceError && <span className="basis-full font-bold text-rose-700 dark:text-rose-400">Sikertelen számla, kézzel kell kiállítani: {o.invoiceError}</span>}
            </li>
          ))}
        </ul>
      </div>

      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          void run(async () => setUsers(await adminSearchUsers(search)));
        }}
      >
        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Kézi hozzáférés</p>
        <div className="flex gap-2">
          <input className={`${field} flex-1 min-w-0`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Név vagy e-mail-cím" aria-label="Felhasználó keresése" />
          <Button type="submit" variant="outline" disabled={busy} className="rounded-xl"><Search className="w-4 h-4 mr-2" />Keresés</Button>
        </div>
        {users?.length === 0 && <p className="text-xs text-slate-500">Nincs találat.</p>}
        {users?.map((u) => {
          return (
            <div key={u.uid} className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
              <span className="flex-1 min-w-[10rem]"><b>{u.displayName || '—'}</b> {u.email}</span>
              {GRADUATION_LEVELS.map((level) => {
                const until = latestValidUntilMs(access[u.uid], level);
                const has = graduationAccessLive(until);
                return (
                  <Button key={level} type="button" size="sm" variant="outline" disabled={busy} className="rounded-xl"
                    onClick={() => run(async () => {
                      const { validUntilMs } = await adminSetGraduationAccess(u.uid, level, !has);
                      toast.success(!has ? 'Hozzáférés megadva.' : validUntilMs ? `A kézi hozzáférés megszűnt, de ${levelWithArticle(level)} anyaghoz más jogcímen továbbra is hozzáfér.` : 'Kézi hozzáférés visszavonva.');
                    })}>
                    {has ? `${GRADUATION_LEVEL_NAME[level]}: visszavonás (${huUntil(until!)})` : `${GRADUATION_LEVEL_NAME[level]}: megadás`}
                  </Button>
                );
              })}
            </div>
          );
        })}
      </form>
    </div>
  );
}
