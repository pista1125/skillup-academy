import React, { useState } from 'react';
import { Check, Copy, KeyRound, Loader2, Search, Sparkles, UserRound } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { adminSearchUsers, adminSetUserPassword, generatePassword, type AdminUserRow } from '@/services/adminUserService';

const providerLabel = (p: string) => (p === 'password' ? 'e-mail + jelszó' : p === 'google.com' ? 'Google' : p);

/** Admin: bármely felhasználó jelszavának beállítása (a régi jelszó nem olvasható ki). */
export function AdminPasswordPanel() {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<AdminUserRow[] | null>(null);
  const [selected, setSelected] = useState<AdminUserRow | null>(null);
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState<{ email: string; password: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const search = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = query.trim();
    if (q.length < 3) {
      toast.error('Legalább 3 karaktert írj be!');
      return;
    }
    setSearching(true);
    setSelected(null);
    setDone(null);
    try {
      setResults(await adminSearchUsers(q));
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSearching(false);
    }
  };

  const pick = (u: AdminUserRow) => {
    setSelected(u);
    setPassword(generatePassword());
    setDone(null);
    setCopied(false);
  };

  const askConfirm = () => {
    if (!selected) return;
    if (password.length < 6) {
      toast.error('A jelszó legalább 6 karakter legyen!');
      return;
    }
    setConfirmOpen(true);
  };

  const save = async () => {
    setConfirmOpen(false);
    if (!selected) return;
    setSaving(true);
    try {
      const res = await adminSetUserPassword(selected.uid, password);
      setDone({ email: res.email || selected.email, password });
      setCopied(false);
      toast.success('Az új jelszó be van állítva.');
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const copy = async () => {
    if (!done) return;
    try {
      await navigator.clipboard.writeText(`E-mail: ${done.email}\nJelszó: ${done.password}`);
      setCopied(true);
    } catch {
      toast.error('Nem sikerült a vágólapra másolni.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
        <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white tracking-tight mb-1 flex items-center gap-2.5">
          <KeyRound className="w-7 h-7 text-emerald-500" />
          Jelszó visszaállítása
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
          Keresd meg a felhasználót, és állíts be neki új jelszót. A régi jelszót nem lehet megnézni, csak újat adhatsz meg.
        </p>
      </div>

      <form onSubmit={search} className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="E-mail-cím vagy név részlete"
          className="rounded-xl"
          autoComplete="off"
        />
        <Button type="submit" disabled={searching} className="rounded-xl">
          {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          <span className="ml-2">Keresés</span>
        </Button>
      </form>

      {results && (
        <div className="space-y-2">
          {results.length === 0 ? (
            <p className="text-sm text-slate-500">Nincs találat. Próbáld rövidebb részlettel (pl. csak a névvel).</p>
          ) : (
            <>
              <p className="text-xs font-bold text-slate-500">{results.length} találat – kattints a megfelelő fiókra:</p>
              {results.map((u) => (
                <button
                  key={u.uid}
                  type="button"
                  onClick={() => pick(u)}
                  className={cn(
                    'w-full text-left flex items-center gap-3 rounded-2xl border px-4 py-3 transition-all',
                    selected?.uid === u.uid
                      ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50',
                  )}
                >
                  <UserRound className="w-5 h-5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-800 dark:text-white truncate">{u.email || '(nincs e-mail)'}</div>
                    <div className="text-xs text-slate-500 truncate">
                      {u.displayName || 'névtelen'} · {u.providers.map(providerLabel).join(', ') || 'ismeretlen belépés'}
                      {u.disabled && ' · letiltva'}
                    </div>
                  </div>
                </button>
              ))}
            </>
          )}
        </div>
      )}

      {selected && !done && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Új jelszó ehhez: <span className="text-emerald-600">{selected.email}</span>
          </p>
          {!selected.providers.includes('password') && (
            <p className="text-xs text-amber-600">
              Ez a fiók eddig nem e-mail + jelszóval lépett be. A jelszó beállítása után ezzel is be tud majd lépni.
            </p>
          )}
          <div className="flex gap-2">
            <Input value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-xl font-mono" autoComplete="off" />
            <Button type="button" variant="outline" className="rounded-xl" onClick={() => setPassword(generatePassword())}>
              <Sparkles className="w-4 h-4 mr-2" />
              Generálj
            </Button>
          </div>
          <Button type="button" onClick={askConfirm} disabled={saving} className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white">
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <KeyRound className="w-4 h-4 mr-2" />}
            Beállítás
          </Button>
        </div>
      )}

      {done && (
        <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 p-5 space-y-3">
          <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <Check className="w-4 h-4" /> Az új jelszó be van állítva
          </p>
          <div className="text-sm text-slate-700 dark:text-slate-200">E-mail: <b>{done.email}</b></div>
          <div className="text-3xl font-black font-mono tracking-wide text-slate-900 dark:text-white select-all">{done.password}</div>
          <Button type="button" variant="outline" onClick={copy} className="rounded-xl">
            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? 'Kimásolva' : 'Másolás (e-mail + jelszó)'}
          </Button>
        </div>
      )}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="rounded-3xl border-slate-200 dark:border-slate-800 sm:max-w-md">
          <AlertDialogHeader>
            <div className="mx-auto sm:mx-0 mb-2 w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center">
              <KeyRound className="w-6 h-6 text-emerald-600" />
            </div>
            <AlertDialogTitle className="text-xl font-black text-slate-800 dark:text-white">
              Új jelszó beállítása
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1">
                  <div className="font-bold text-slate-800 dark:text-white break-all">{selected?.email}</div>
                  {selected?.displayName && <div className="text-xs text-slate-500">{selected.displayName}</div>}
                  <div className="pt-1 text-xs text-slate-500">
                    Új jelszó: <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{password}</span>
                  </div>
                </div>
                <p>A régi jelszó ezzel megszűnik, a felhasználó ezután csak az új jelszóval tud belépni.</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="rounded-xl">Mégse</AlertDialogCancel>
            <AlertDialogAction onClick={save} className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white">
              Beállítom
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
