import { getFunctions, httpsCallable } from 'firebase/functions';
import app from '@/lib/firebase';

const functions = getFunctions(app, 'us-central1');

export interface AdminUserRow {
  uid: string;
  email: string;
  displayName: string;
  providers: string[];
  disabled: boolean;
  lastSignIn: string | null;
}

async function call<TReq, TRes>(name: string, data: TReq): Promise<TRes> {
  try {
    const { data: res } = await httpsCallable<TReq, TRes>(functions, name)(data);
    return res;
  } catch (err) {
    const e = err as { code?: string; message?: string };
    if (e?.code === 'functions/internal' || !e?.message) throw new Error('Hiba történt. Próbáld újra később!');
    throw new Error(e.message);
  }
}

/** Admin: felhasználók keresése e-mail-cím vagy név részlete alapján. */
export const adminSearchUsers = (query: string) =>
  call<{ query: string }, { users: AdminUserRow[] }>('adminSearchUsers', { query }).then((r) => r.users);

/** Admin: új jelszó beállítása egy felhasználónak. */
export const adminSetUserPassword = (uid: string, password: string) =>
  call<{ uid: string; password: string }, { ok: boolean; email: string }>('adminSetUserPassword', { uid, password });

/** Könnyen bediktálható, de nem kitalálható jelszó, pl. „Zona4821!k37”. */
export function generatePassword(): string {
  const rnd = (n: number) => {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  };
  const letters = 'abcdefghkmnprstuvz';
  return `Zona${1000 + rnd(9000)}!${letters[rnd(letters.length)]}${10 + rnd(90)}`;
}
