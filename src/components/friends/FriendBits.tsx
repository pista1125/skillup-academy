import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Check, Copy, KeyRound, Loader2, Search, UserCheck, UserPlus, Hourglass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  acceptFriendRequest,
  findByCode,
  sendFriendRequest,
  sendResultMessage,
  type FriendPerson,
  type FriendsState,
} from '@/services/friendsService';

/** Avatar: kép, emoji vagy a név kezdőbetűje. */
export function FriendAvatar({ person, className }: { person: Pick<FriendPerson, 'full_name' | 'avatar_url'>; className?: string }) {
  const url = person.avatar_url;
  return (
    <div
      className={cn(
        'w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center text-sm font-black text-indigo-700 dark:text-indigo-300 shrink-0 overflow-hidden',
        className,
      )}
    >
      {url && (url.startsWith('http') || url.startsWith('data:')) ? (
        <img src={url} alt="" className="w-full h-full object-cover" />
      ) : url && url.length <= 4 ? (
        <span className="select-none">{url}</span>
      ) : (
        <span className="select-none">{(person.full_name || '?').trim().charAt(0).toUpperCase()}</span>
      )}
    </div>
  );
}

export function formatCode(code?: string) {
  return code && code.length === 6 ? `${code.slice(0, 3)} ${code.slice(3)}` : code || '——';
}

/** A saját 6 jegyű kód másolás gombbal. `pill`: kis, játékokba illő változat. */
export function MyCode({ variant = 'card', className }: { variant?: 'card' | 'pill'; className?: string }) {
  const { profile } = useAuth();
  const [copied, setCopied] = useState(false);
  const code = profile?.user_code;
  const copy = () => {
    if (!code) return;
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    toast.success(`Kód kimásolva: ${code}`);
    setTimeout(() => setCopied(false), 1800);
  };

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={copy}
        title="Ezt a kódot add meg a barátodnak – kattints a másoláshoz"
        className={cn(
          'inline-flex items-center gap-1.5 h-8 px-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 text-xs font-bold',
          className,
        )}
      >
        <KeyRound className="w-3.5 h-3.5" /> Kódod:
        <span className="font-mono font-black tracking-wider">{formatCode(code)}</span>
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 opacity-60" />}
      </button>
    );
  }

  return (
    <div className={cn('rounded-2xl border border-indigo-100 dark:border-indigo-900/50 bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-violet-950/30 p-4 flex items-center justify-between gap-3', className)}>
      <div>
        <p className="text-[11px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
          <KeyRound className="w-3.5 h-3.5" /> A te kódod
        </p>
        <p className="text-3xl font-black font-mono tracking-widest text-indigo-950 dark:text-indigo-100">{formatCode(code)}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">Ezt add meg a barátodnak, hogy jelölni tudjon.</p>
      </div>
      <Button variant="outline" onClick={copy} disabled={!code} className="rounded-xl font-bold shrink-0">
        {copied ? <Check className="w-4 h-4 mr-1.5" /> : <Copy className="w-4 h-4 mr-1.5" />}
        {copied ? 'Másolva' : 'Másolás'}
      </Button>
    </div>
  );
}

/** A kódkereső találatánál a barát-állapotnak megfelelő gomb. */
export function FriendRequestButton({ person, friends, size = 'sm' }: { person: FriendPerson; friends: FriendsState; size?: 'sm' | 'icon' }) {
  const [busy, setBusy] = useState(false);
  const rel = friends.relationOf(person.id);
  const incomingReq = friends.incoming.find((r) => r.id === person.id);

  if (rel === 'friend') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
        <UserCheck className="w-4 h-4" /> Barátod
      </span>
    );
  }
  if (rel === 'outgoing') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
        <Hourglass className="w-3.5 h-3.5" /> Jelölve, válaszra vár
      </span>
    );
  }
  const act = async () => {
    setBusy(true);
    try {
      if (incomingReq) {
        await acceptFriendRequest(incomingReq.requestId);
        toast.success(`${person.full_name} mostantól a barátod!`);
      } else {
        const msg = sendResultMessage(await sendFriendRequest(person.id), person.full_name);
        (msg.ok ? toast.success : toast.error)(msg.text);
      }
    } catch (e) {
      console.error(e);
      toast.error('Nem sikerült a barátkérés.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={act}
      disabled={busy}
      className="h-8 rounded-xl font-bold text-xs border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
    >
      {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : incomingReq ? <Check className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
      {size === 'sm' && <span className="ml-1">{incomingReq ? 'Elfogadom' : 'Barátnak jelölöm'}</span>}
    </Button>
  );
}

/** Kódos kereső (kompakt): találat + barát-gomb + opcionális játék-specifikus művelet. */
export function AddFriendByCode({
  friends,
  extraAction,
  placeholder = 'Barátod kódja (6 számjegy)',
}: {
  friends: FriendsState;
  extraAction?: (p: FriendPerson) => ReactNode;
  placeholder?: string;
}) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState<FriendPerson | null>(null);
  const [error, setError] = useState<string | null>(null);

  const search = async (value = code) => {
    const c = value.trim();
    setFound(null);
    if (!/^\d{6}$/.test(c)) {
      setError('A kód 6 számjegyből áll.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const p = await findByCode(c);
      if (p) setFound(p);
      else setError(`Nincs más felhasználó ezzel a kóddal (${c}).`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Nem sikerült a keresés.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2 max-w-sm">
        <Input
          value={code}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, '').slice(0, 6);
            setCode(v);
            setError(null);
            if (v.length === 6) search(v);
          }}
          onKeyDown={(e) => e.key === 'Enter' && search()}
          placeholder={placeholder}
          inputMode="numeric"
          aria-label="Kód alapján keresés"
          className="h-10 rounded-xl font-mono tracking-wider"
        />
        <Button variant="outline" onClick={() => search()} disabled={busy} className="h-10 rounded-xl" aria-label="Keresés">
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
        </Button>
      </div>
      {error && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{error}</p>}
      {found && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/30 p-2.5">
          <FriendAvatar person={found} />
          <div className="min-w-0 mr-auto">
            <p className="font-black text-sm truncate">{found.full_name}</p>
            <p className="text-[11px] text-slate-500 font-mono">#{found.user_code}{found.role === 'teacher' ? ' · tanár' : ''}</p>
          </div>
          {extraAction?.(found)}
          <FriendRequestButton person={found} friends={friends} />
        </div>
      )}
    </div>
  );
}
