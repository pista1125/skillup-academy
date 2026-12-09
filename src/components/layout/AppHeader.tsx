import { useNavigate } from 'react-router-dom';
import { Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarMenu } from '@/components/SidebarMenu';
import { UserMenu } from '@/components/auth/UserMenu';
import { ExploreMenu } from '@/components/nav/ExploreMenu';
import { HeaderSearch } from '@/components/search/HeaderSearch';
import { BrandName } from '@/components/BrandName';

interface AppHeaderProps {
  /** A logóra kattintás. Alapból a kezdőlapra visz. */
  onHome?: () => void;
}

/**
 * Közös, ragadós fejléc (főoldal, profil, korrepetálás).
 * Bal oldalt menü + logó + keresés, jobb oldalt szöveges linkek, egyetlen kiemelt gomb (Online kvíz) és a profil.
 */
export function AppHeader({ onHome }: AppHeaderProps) {
  const navigate = useNavigate();
  const goHome = onHome ?? (() => navigate('/'));

  return (
    <div className="sticky top-0 z-50 w-full">
      <header className="bg-gradient-math text-white shadow-lg shadow-indigo-900/20">
        <div className="w-full px-3 sm:px-4 lg:px-12 py-2 md:py-2.5 flex items-center justify-between gap-1.5 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <SidebarMenu />
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-2 sm:gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 min-w-0"
              aria-label="DiákZóna kezdőlap"
            >
              <span className="flex items-center bg-white rounded-lg sm:rounded-xl px-1.5 py-0.5 sm:px-2 sm:py-1 shadow-sm shrink-0">
                <img src="/logo_header.png" alt="" className="h-7 sm:h-9 md:h-10 w-auto object-contain" />
              </span>
              <BrandName className="hidden min-[400px]:inline text-base sm:text-xl md:text-2xl" />
            </button>
            <div className="ml-1 lg:ml-3">
              <HeaderSearch />
            </div>
          </div>

          <nav className="flex items-center gap-1 sm:gap-1.5 lg:gap-2 shrink-0" aria-label="Fő navigáció">
            <ExploreMenu />
            <Button
              variant="ghost"
              onClick={() => navigate('/korrepetalas')}
              className="text-white/90 hover:text-white hover:bg-white/10 font-bold h-8 sm:h-9 px-2 md:px-3 rounded-lg flex items-center gap-1.5 border border-white/20 md:border-transparent"
              title="Online korrepetálás"
            >
              <Video className="w-4 h-4 shrink-0 md:hidden" />
              <span className="hidden md:inline text-sm">Online korrepetálás</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => { window.location.assign('https://kviz.diakzona.hu/'); }}
              className="bg-white text-indigo-700 hover:bg-indigo-50 font-extrabold h-8 sm:h-9 px-2.5 sm:px-4 rounded-lg shadow-sm flex items-center gap-1.5"
              title="Online kvíz"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                <circle cx="12" cy="3" r="1.8" />
                <path d="M13 6.5L8 14H12.5L10.5 21.5L17 12H12.5L13.5 6.5H13Z" />
              </svg>
              <span className="hidden md:inline text-sm">Online kvíz</span>
            </Button>
            <UserMenu />
          </nav>
        </div>
      </header>
    </div>
  );
}

export default AppHeader;
