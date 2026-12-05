# 7. Geometriai alakzatok

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin (lásd `mock/BLUEPRINT.md`): a 8. osztályosoknál a 7. feladat (szögszámítás ábrán: láncolt egyenlő szárú
háromszögek, szögfelező, külső szög); a 6. osztályosoknál összerakott téglalapok, síkidomok; a 4. osztályosoknál
síkidomok felismerése és tulajdonságai négyzethálón.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 7.1 | `01-alapfogalmak/` | Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges | ✓ | ✓ | ✓ | `a-geo-alapfogalmak` | kész |
| 7.2 | `02-szogek/` | Szögek és szögpárok | ✓ | ✓ | ✓ | `a-geo-szogek` | kész |
| 7.3 | `03-haromszogek/` | Háromszögek: fajták, belső és külső szögek | ✓ | ✓ | ✓ | `a-geo-haromszogek` | kész |
| 7.4 | `04-negyszogek-sokszogek/` | Négyszögek és sokszögek | ✓ | ✓ | ✓ | `a-geo-sikidomok` | kész |
| 7.5 | `05-kor/` | A kör és részei, Thalész-tétel | – | ✓ | ✓ | `a-geo-kor` | kész |
| 7.6 | `06-szogszamitas/` | Szögszámítás összetett ábrákon | – | – | ✓ | `a-geo-szogszamitas` | kész |
| 7.7 | `07-pitagorasz/` | Pitagorasz-tétel | – | – | ✓ | `a-geo-pitagorasz` | kész |

Mind a 7 altéma (7.1–7.7) elkészült és aktív; a régi, kezdetleges markdown-lecke 2026-12-03-án törölve, a régi kvízkérdések (`legacyQuizzes.ts`) forrásanyagként maradnak.

Az altéma-mappák felépítése megegyezik az 1–6. témakörével (`index.ts`, `theory.tsx`, `examples.tsx`, `figures.tsx`,
`quiz/negyedik|hatodik|nyolcadik.tsx`).

## Határok

- Kerület, terület és a testek (háló, nézetek, felszín, térfogat, kiskocka-építmény) a 10. témakörbe tartoznak
  (a felhasználó döntése, 2026-12-03); a 7. csak síkbeli alakzatok és tulajdonságaik.
- A nevezetes vonalak (szögfelező, magasság, súlyvonal…) a 9. témakör; a tükrözés és a szimmetria a 8.-é.
- Derékszög jelölése az ábrákon: negyedkörív + pont (soha négyzet).
- A régi azonosító megmarad: `a-geo-sikidomok` (7.4).
