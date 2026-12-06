# 10. Mérés, terület és térfogat

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin (lásd `mock/BLUEPRINT.md`) minden szinten sok pont: a 8. osztályosoknál a 2. (mértékegységek) és a 9.
(kockákból ragasztott test) feladat; a 6. osztályosoknál a 3. (mértékegységek), a 6. (síkgeometria) és a 8. (testek);
a 4. osztályosoknál mértékegységek, négyzetrácsos terület, kiskocka-építmény.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 10.1 | `01-mertekegysegek/` | Hosszúság, tömeg, űrtartalom: mértékegységek és átváltás | ✓ | ✓ | ✓ | `a-mer-mertkegységek` | kész |
| 10.2 | `02-ido/` | Idő: időpont, időtartam | ✓ | ✓ | ✓ | `a-mer-ido` | kész |
| 10.3 | `03-terulet-terfogat-mertekegysegei/` | Terület és térfogat mértékegységei | – | ✓ | ✓ | `a-mer-terulet-terfogat-egysegek` | kész |
| 10.4 | `04-kerulet-terulet/` | Kerület és terület: téglalap, négyzet, összetett alakzatok | ✓ | ✓ | ✓ | `a-mer-kerulet-terulet` | kész |
| 10.5 | `05-sikidomok-terulete/` | Háromszög, paralelogramma, trapéz, deltoid területe | – | – | ✓ | `a-mer-sikidomok` | kész |
| 10.6 | `06-kor-kerulete-terulete/` | A kör kerülete és területe | – | – | ✓ | `a-mer-kor` | kész |
| 10.7 | `07-testek-halo-nezetek/` | Testek: felismerés, háló, nézetek, kiskocka-építmények | ✓ | ✓ | ✓ | `a-mer-testek` | kész |
| 10.8 | `08-teglatest-kocka/` | Téglatest és kocka felszíne és térfogata | ✓ | ✓ | ✓ | `a-mer-teglatest` | kész |
| 10.9 | `09-hasab-henger/` | Hasáb és henger | – | – | ✓ | `a-mer-hasab-henger` | kész |

Mind a 9 altéma (10.1–10.9) elkészült és aktív; a régi, kezdetleges markdown-lecke 2026-12-03-án törölve, a régi kvízkérdések (`legacyQuizzes.ts`) forrásanyagként maradnak.

Az altéma-mappák felépítése megegyezik a 2–9. témakörével (`index.ts`, `theory.tsx`, `examples.tsx`, `figures.tsx`,
`quiz/negyedik|hatodik|nyolcadik.tsx`).

## Határok

- A rácssokszögek a koordináta-rendszerben a 6.3-é; a síkidomok tulajdonságai a 7.4-é, a Pitagorasz-tétel a 7.7-é;
  itt a mérés és a számolás. A méretarány az 5.3-é.
- A felhasználó döntése (2026-12-03): a testek és a hálók itt vannak (nem a 7.-ben); az idő (10.2) külön altéma.
- A régi azonosító megmarad: `a-mer-mertkegységek` (ékezettel, így volt), a 10.1-en.
