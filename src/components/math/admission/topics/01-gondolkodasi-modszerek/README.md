# 1. Gondolkodási módszerek, logika, kombinatorika

A tartalmi térkép forrása: a 2026-os központi írásbeli témaköreinek OH-listája (Eduline, 2025-10-30), szintenként.
Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).

| # | Mappa | Altéma | 4. | 6. | 8. | Állapot |
|---|-------|--------|----|----|----|---------|
| 1.1 | `01-halmazok/` | Halmazok, Venn-diagram, halmazműveletek | ✓ | ✓ | ✓ | kész (kvíz nélkül) |
| 1.2 | `02-allitasok/` | Állítások, a logika nyelve (és, vagy, nem, minden, van olyan, ha… akkor) | ✓ | ✓ | ✓ | kész (régi kvíz) |
| 1.3 | `03-osszeszamolas/` | Összeszámolás: felsorolás, ágrajz, táblázat, szorzási szabály | ✓ | ✓ | ✓ | kész |
| 1.4 | `04-sorrendek-kivalasztas/` | Sorrendek és kiválasztások (sorba rendezés, párok, „számít-e a sorrend”) | ✓ | ✓ | ✓ | kész (régi kvíz) |
| 1.5 | `05-sorozatok-szabalyok/` | Sorozatok, szabályok felismerése és folytatása | ✓ | ✓ | ✓ | kész (kvíz nélkül) |
| 1.6 | `06-szoveges-strategiak/` | Szöveges feladatok stratégiái (visszafelé következtetés, szakaszos ábra, táblázat, próbálgatás) | ✓ | ✓ | ✓ | kész (kvíz nélkül) |

## Altéma-mappa felépítése

```
NN-slug/
  index.ts      – AdmissionSubtopicContent (id, címek, követelmények, bekötés)
  theory.tsx    – „Tananyag” fül: elmélet (LessonBlock[], a lesson mezőbe)
  examples.tsx  – „Kidolgozott feladatok” fül (LessonBlock[], a workedExamples mezőbe)
  quiz.tsx      – könnyű / közepes / nehéz kvíz (badge, figure, levels)
  figures.tsx   – altéma-specifikus SVG-ábrák (ha kell)
```

## Megjegyzések

- Az 1.3 a régi „Elemi kombinatorika” (`a-comb-elemi`) azonosítóját örökli, így a diákok korábbi kvízeredményei megmaradnak.
- Az 1.2 és az 1.4 ideiglenesen a régi kvízeket (`legacyQuizzes.ts`) használja; az 1.1, 1.5 és 1.6 kvíze a kvízrész átdolgozásakor készül el.

## Eltérések a régi tananyagtól

- A régi altéma egyben kezelte az összeszámolást, a sorrendeket és a kiválasztást. Ezt kettébontottuk: 1.3 összeszámolás, 1.4 sorrend és kiválasztás.
- A felvételi megoldásokban a szorzatos írásmód ($3 \cdot 2 \cdot 1$) a megszokott, ezért ezt használjuk; az $n!$ jelölés legfeljebb kiegészítésként jelenik meg (1.4).
