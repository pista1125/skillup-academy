# 6. Függvények és koordináta-rendszer

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin (lásd `mock/BLUEPRINT.md`): a 8. osztályosoknál az 5. feladat (tükrözés a koordináta-rendszerben,
rácssokszög területe, pont az egyenesen, hiányzó csúcs); a 6. osztályosoknál ritkább; a 4. osztályosoknál négyzethálós tájékozódás.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 6.1 | `01-negyzetalo/` | Tájékozódás négyzethálón, helymeghatározás | ✓ | ✓ | ✓ | `a-fug-negyzetalo` | kész |
| 6.2 | `02-koordinata-rendszer/` | A derékszögű koordináta-rendszer, pontok ábrázolása | – | ✓ | ✓ | `a-fug-derékszogust` | kész |
| 6.3 | `03-alakzatok-koordinata-rendszerben/` | Alakzatok a koordináta-rendszerben | – | ✓ | ✓ | `a-fug-alakzatok` | kész |
| 6.4 | `04-hozzarendelesek-grafikonok/` | Hozzárendelések, táblázatok, grafikonok | – | ✓ | ✓ | `a-fug-grafikonok` | kész |
| 6.5 | `05-linearis-fuggvenyek/` | Lineáris függvények | – | – | ✓ | `a-fug-linearis` | kész |

Mind az 5 altéma (6.1–6.5) elkészült és aktív; a régi, kezdetleges markdown-leckék 2026-12-03-án törölve, a régi kvízkérdések (`legacyQuizzes.ts`) forrásanyagként maradnak.

Az altéma-mappák felépítése megegyezik az 1–5. témakörével (`index.ts`, `theory.tsx`, `examples.tsx`, `figures.tsx`,
`quiz/negyedik|hatodik|nyolcadik.tsx`).

## Határok

- A tükrözés és az eltolás a koordináta-rendszerben a 8. Geometriai transzformációké; a 6.2 és a 6.3 hivatkozik rá.
- Az arányosságok grafikonja az 5.1-é; a statisztikai diagramok (oszlop-, kördiagram) a 11. témaköré.
- A régi azonosítók megmaradnak: `a-fug-derékszogust` (ékezettel, így volt), `a-fug-linearis`.
- Felhasználói döntés: a 6.1 a 4., a 6. és a 8. osztályosoknak is szól (`8-osztaly`, `6-osztaly`, `9-osztaly`).
