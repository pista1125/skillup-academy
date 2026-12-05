import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 1. Halmazok és logika */
export const halmazokLogikaTopic: GraduationTopic = {
  id: 'e-t01-halmazok-logika',
  title: '1. Halmazok és logika',
  icon: '🔵',
  block: 'gondolkodas',
  subtopics: [
    cs({
      id: 'e-halmazmuveletek',
      title: 'Halmazok, halmazműveletek, Venn-diagram',
      shortTitle: 'Halmazok, Venn-diagram',
      requirementsKozep:
        'Halmazok megadása, részhalmaz, üres halmaz; unió, metszet, különbség, komplementer. Venn-diagram két-három halmazzal, a logikai szita elve két-három halmazra (2024 óta középszinten is).',
      requirementsEmelt:
        'A középszint anyaga, továbbá a halmazműveletek tulajdonságai (kommutativitás, asszociativitás, disztributivitás, De Morgan-azonosságok) és ezek indoklása, összetettebb szitás feladatok.',
    }),
    cs({
      id: 'e-szamhalmazok-intervallumok',
      title: 'Számhalmazok, intervallumok, számosság',
      shortTitle: 'Számhalmazok, intervallumok',
      requirementsKozep:
        'A számhalmazok (ℕ, ℤ, ℚ, ℝ) kapcsolata, intervallumok jelölése és ábrázolása számegyenesen, intervallumok metszete és uniója. Véges halmaz elemszáma, n elemű halmaz részhalmazainak száma.',
      requirementsEmelt:
        'A középszint anyaga, továbbá véges és végtelen halmazok, megszámlálhatóan végtelen halmaz fogalma, a racionális számok megszámlálhatósága szemléletesen.',
    }),
    cs({
      id: 'e-logika',
      title: 'Állítások, logikai műveletek, kvantorok',
      shortTitle: 'Matematikai logika',
      requirementsKozep:
        'Állítás és tagadása; „és”, „vagy”, „ha…, akkor” (implikáció), „akkor és csak akkor”; „minden” és „van olyan” állítások tagadása. Igazságtáblázat egyszerű esetekben, állítások igazságértékének eldöntése.',
      requirementsEmelt:
        'A középszint anyaga, továbbá állítás megfordítása, a szükséges és az elégséges feltétel (2024 óta csak emelt szinten), a kizáró „vagy”, logikai azonosságok.',
    }),
    cs({
      id: 'e-bizonyitas',
      title: 'Tételek és bizonyítási módszerek',
      shortTitle: 'Bizonyítási módszerek',
      requirementsKozep:
        'Definíció, tétel, bizonyítás szerepe; egyszerű tételek bizonyításának követése és leírása (2024 óta középszinten is), példa és ellenpélda használata.',
      requirementsEmelt:
        'A középszint anyaga, továbbá direkt és indirekt bizonyítás, skatulyaelv, teljes indukció; a szóbeli vizsga bizonyításai.',
    }),
  ],
};
