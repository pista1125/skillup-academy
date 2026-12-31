import { getFunctions, httpsCallable } from 'firebase/functions';
import app from '@/lib/firebase';

const functions = getFunctions(app, 'us-central1');

async function call<I, O>(name: string, data: I): Promise<O> {
  try {
    return (await httpsCallable<I, O>(functions, name)(data)).data;
  } catch (err) {
    const e = err as { code?: string; message?: string };
    // a szerver magyar üzenetét mutatjuk; a belső hibák helyett általánosat
    const internal = !e?.message || e.code === 'functions/internal' || e.message === 'internal';
    throw new Error(internal ? 'Nem sikerült elérni a szervert. Próbáld újra később!' : e.message);
  }
}

/** A Stripe fizetőoldal indítása; a böngésző átirányul. A látott árat elküldjük, hogy ne lehessen eltérés. */
export async function startGraduationPurchase(expectedPrice: number): Promise<void> {
  const { url } = await call<{ expectedPrice: number }, { url: string }>('createGraduationCheckout', { expectedPrice });
  window.location.assign(url);
}

export const fetchPaidVideoUrl = async (path: string): Promise<string> =>
  (await call<{ path: string }, { url: string }>('getGraduationVideoUrl', { path })).url;

/** 14 napos visszakérés; auto: azonnal teljesült, különben az üzemeltető intézi. */
export const requestGraduationRefund = () => call<Record<string, never>, { auto: boolean }>('requestGraduationRefund', {});

export const adminRefundGraduation = (orderId: string) => call<{ orderId: string }, { ok: boolean }>('adminRefundGraduation', { orderId });

export const adminSetGraduationAccess = (uid: string, grant: boolean) =>
  call<{ uid: string; grant: boolean }, { validUntilMs: number | null }>('adminSetGraduationAccess', { uid, grant });
