import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { huUntil } from '@/lib/graduationPaywall';
import { requestGraduationRefund } from '@/services/graduationPurchaseService';

/** A 14 napos visszakérés sora a Profil „Érettségi felkészítő” kártyáján. */
export function GraduationRefund() {
  const { refund } = useEntitlements().graduation;
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  if (!refund) return null;

  const send = async () => {
    setSending(true);
    try {
      const { auto } = await requestGraduationRefund();
      toast.success(auto ? 'Elindítottuk a visszatérítést. Hamarosan e-mailt is küldünk róla.' : 'Megkaptuk a kérésedet, hamarosan teljesítjük.');
      setOpen(false);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="basis-full flex flex-wrap items-center gap-3 border-t border-purple-200 dark:border-purple-900 pt-3 text-sm text-slate-600 dark:text-slate-300">
      {refund.state === 'requested' ? (
        <p role="status">A visszatérítési kérésed feldolgozás alatt van. A hozzáférésed a visszatérítéssel szűnik meg.</p>
      ) : (
        <>
          <p className="flex-1 min-w-[12rem]">Meggondoltad magad? {huUntil(refund.deadlineMs)} indoklás nélkül visszakérheted a teljes árat.</p>
          <Button variant="outline" size="sm" className="rounded-xl font-bold" onClick={() => setOpen(true)}>Visszakérem a pénzt</Button>
        </>
      )}
      <AlertDialog open={open} onOpenChange={(o) => !sending && setOpen(o)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Visszakéred az érettségi felkészítő árát?</AlertDialogTitle>
            <AlertDialogDescription>
              A teljes összeget arra a kártyára térítjük vissza, amellyel fizettél; általában 5–10 munkanap, mire megjelenik.
              A fizetős részekhez a hozzáférésed megszűnik, az eredményeid megmaradnak.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={sending}>Mégsem</AlertDialogCancel>
            <Button variant="destructive" onClick={send} disabled={sending}>
              {sending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Igen, visszakérem
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
