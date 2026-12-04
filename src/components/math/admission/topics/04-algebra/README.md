# 4. Algebra és szöveges feladatok

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin (lásd `mock/BLUEPRINT.md`): a 8. osztályosoknál a 10. feladat, egyenlettel megoldható szöveges feladat
(a legnehezebb, 7 pont); a 6. osztályosoknál a törtrészes szöveges feladat és a pénzváltás; a 4. osztályosoknál a szöveges
feladat (pénz, vásárlás, életkor) és az „alakzatok értéke” rejtvény.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 4.1 | `01-hianyzo-szam/` | Hiányzó szám, nyitott mondatok, alakzatok értéke | ✓ | ✓ | – | `a-alg-hianyzo-szam` | kész |
| 4.2 | `02-kifejezesek/` | Betűs kifejezések, helyettesítési érték, összevonás | – | ✓ | ✓ | `a-alg-kifejezesek` | kész |
| 4.3 | `03-zarojel-kiemeles/` | Zárójelfelbontás és kiemelés | – | – | ✓ | `a-alg-zarojel` | kész |
| 4.4 | `04-egyenletek/` | Elsőfokú egyenletek | – | ✓ | ✓ | `a-alg-egyenletek` | kész |
| 4.5 | `05-egyenlotlensegek/` | Egyenlőtlenségek | – | – | ✓ | `a-alg-egyenlotlensegek` | kész |
| 4.6 | `06-kovetkeztetes/` | Szöveges feladatok következtetéssel: pénz, vásárlás, életkor | ✓ | ✓ | ✓ | `a-alg-kovetkeztetes` | kész |
| 4.7 | `07-szoveges-egyenlettel/` | Szöveges feladatok egyenlettel | – | ✓ | ✓ | `a-alg-szoveges` | kész |
| 4.8 | `08-mozgasos-feladatok/` | Mozgásos feladatok (út, idő, sebesség) | – | ✓ | ✓ | `a-alg-mozgas` | kész |

Mind a 8 altéma (4.1–4.8) elkészült és aktív; a régi, kezdetleges markdown-leckék 2026-12-03-án törölve, a régi kvízkérdések (`legacyQuizzes.ts`) forrásanyagként maradnak.

Az altéma-mappák felépítése megegyezik az 1–3. témakörével (`index.ts`, `theory.tsx`, `examples.tsx`, `figures.tsx`,
`quiz/negyedik|hatodik|nyolcadik.tsx`).

## Határok

- Az 1.6 „Szöveges feladatok stratégiái” a módszereket tanítja (visszafelé következtetés, szakaszos ábra, próbálgatás);
  a 4.6 és a 4.7 a feladattípusokat, rájuk hivatkozva.
- A törtrész kiszámítása a 2.6-é, a 4.7 csak egyenletben használja. Az arányosság és a százalék az 5. témakörbe tartozik.
- A felhasználó döntése (2026-12-03): az egyenlőtlenségek (4.5) és a mozgásos feladatok (4.8) külön altémák.
- A régi azonosítók megmaradnak: `a-alg-kifejezesek`, `a-alg-zarojel`, `a-alg-egyenletek`, `a-alg-szoveges`.
