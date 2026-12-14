import { SiteFooter } from '@/components/SiteFooter';
import { AppHeader } from '@/components/layout/AppHeader';
import { TutoringPanel } from '@/components/tutoring/TutoringPanel';

/**
 * Önálló /korrepetalas oldal. Már semmi nem linkel rá (a foglalás az évfolyamok bal menüjéből nyílik),
 * de életben marad a régi linkek és a régi Stripe-visszatérési cím miatt.
 */
export default function TutoringPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-12 py-6 md:py-10">
        <TutoringPanel />
      </main>
      <SiteFooter />
    </div>
  );
}
