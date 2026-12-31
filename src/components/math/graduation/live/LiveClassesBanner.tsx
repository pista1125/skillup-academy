import { useEffect, useState } from 'react';
import { ChevronRight, Video } from 'lucide-react';
import { DEFAULT_LIVE_SETTINGS, formatFt, type LiveClassSettings } from './schedule';
import { subscribeLiveSettings } from '@/services/liveClassService';

/** Az érettségi áttekintő tetején: kiemelt sáv az élő órákhoz (az árak az admin beállításaiból). */
export function LiveClassesBanner({ onOpen }: { onOpen: () => void }) {
  const [s, setS] = useState<LiveClassSettings>(DEFAULT_LIVE_SETTINGS);
  useEffect(() => subscribeLiveSettings(setS), []);
  return (
    <div className="px-4 sm:px-6 pt-4 max-w-5xl mx-auto w-full">
      <button
        onClick={onOpen}
        className="w-full text-left rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white p-4 shadow-md flex items-center gap-3 transition-colors"
      >
        <Video className="w-7 h-7 shrink-0" />
        <span className="flex-1 min-w-0">
          <span className="block font-black text-sm sm:text-base">Élő érettségi felkészítő órák januártól</span>
          <span className="block text-xs text-emerald-50">
            16 hét · kedd elmélet, csütörtök érettségi feladatok · Google Meet · egy óra {formatFt(s.priceSingle)}, heti pár {formatFt(s.priceWeek)} · a teljes csomaghoz ajándék a középszintű felkészítő
          </span>
        </span>
        <ChevronRight className="w-5 h-5 shrink-0" />
      </button>
    </div>
  );
}
