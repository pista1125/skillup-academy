import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 2. Kombinatorika és gráfok */
export const kombinatorikaGrafokTopic: GraduationTopic = {
  id: 'e-t02-kombinatorika-grafok',
  title: '2. Kombinatorika és gráfok',
  icon: '🔀',
  block: 'gondolkodas',
  subtopics: [
    cs({
      id: 'e-osszeszamlalas',
      title: 'Összeszámlálás, szorzási szabály',
      shortTitle: 'Összeszámlálás',
      requirementsKozep:
        'Rendszerezett felsorolás, fadiagram, táblázat; a szorzási és az összeadási szabály; komplementer (ellentett) összeszámlálás: „összes − rossz”.',
      requirementsEmelt: 'A középszint anyaga, összetettebb esetszétválasztással és a logikai szita alkalmazásával.',
    }),
    cs({
      id: 'e-permutacio-variacio',
      title: 'Permutáció és variáció',
      requirementsKozep:
        'Sorba rendezések ismétlés nélkül és ismétléssel (n!, ismétléses permutáció), kiválasztás sorrenddel (variáció, ismétléses variáció) gyakorlati helyzetekben.',
      requirementsEmelt: 'A középszint anyaga, továbbá a képletek indoklása, feltételes sorbarendezések (szomszédos, nem szomszédos elemek, körben ülés).',
    }),
    cs({
      id: 'e-kombinacio',
      title: 'Kombináció, binomiális együtthatók',
      shortTitle: 'Kombináció',
      requirementsKozep:
        'Kiválasztás sorrend nélkül, az „n alatt a k” jelölés és kiszámítása számológéppel, Pascal-háromszög; tipikus feladatok (csapatválasztás, kézfogások, lottó).',
      requirementsEmelt:
        'A középszint anyaga, továbbá ismétléses kombináció, a binomiális együtthatók tulajdonságai, a binomiális tétel és alkalmazása.',
    }),
    cs({
      id: 'e-grafok',
      title: 'Gráfok alapjai',
      requirementsKozep:
        'Gráf, csúcs, él, fokszám, egyszerű gráf, teljes gráf, összefüggő gráf, fa, kör; a fokszámok összege az élek számának kétszerese. Gráf mint modell (ismeretségek, mérkőzések).',
      requirementsEmelt:
        'A középszint anyaga, továbbá séta, út, körséta, komplementer gráf, izomorf gráfok, az n pontú teljes gráf élszáma.',
    }),
    cs({
      id: 'e-graf-bizonyitasok',
      title: 'Gráfelméleti tételek és bizonyítások',
      shortTitle: 'Gráfos bizonyítások',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'A páratlan fokú csúcsok száma páros; minden legalább kétpontú egyszerű gráfban van két azonos fokszámú csúcs; fák tulajdonságai (n csúcs, n − 1 él). Bizonyítások leírása vizsgaszinten.',
    }),
  ],
};
