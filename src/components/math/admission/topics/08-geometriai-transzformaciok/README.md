# 8. Geometriai transzformációk

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin (lásd `mock/BLUEPRINT.md`): a 8. osztályosoknál a koordináta-rendszeres 5. feladatban gyakori a tükrözés és az
eltolás, a szögszámítós feladatban néha forgatás; a 4. és 6. osztályosoknál tükörkép és szimmetria négyzethálón.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 8.1 | `01-tengelyes-tukrozes/` | Tengelyes tükrözés, tengelyes szimmetria | ✓ | ✓ | ✓ | `a-trans-tengelyes` | hamarosan |
| 8.2 | `02-eltolas/` | Eltolás | ✓ | ✓ | ✓ | `a-trans-eltolas` | hamarosan |
| 8.3 | `03-kozeppontos-tukrozes/` | Középpontos tükrözés, középpontos szimmetria | – | – | ✓ | `a-trans-kozeppontos` | hamarosan |
| 8.4 | `04-forgatas/` | Forgatás | – | – | ✓ | `a-trans-forgatas` | hamarosan |
| 8.5 | `05-egybevagosag-nagyitas/` | Egybevágóság, nagyítás és kicsinyítés | – | ✓ | ✓ | `a-trans-egybevagóság` | hamarosan |
| 8.6 | `06-koordinata-rendszerben/` | Transzformációk a koordináta-rendszerben | – | – | ✓ | `a-trans-koordinata` | hamarosan |

A „hamarosan” altémák a menüben „Hamarosan” címkével látszanak (`comingSoonSubtopic`), a tartalom helyén előzetes kártya áll.
A régi, kezdetleges markdown-lecke 2026-12-03-án törölve; a régi kvízkérdések (`legacyQuizzes.ts`) forrásanyagként maradnak.

## Határok

- A pontok ábrázolása a 6.2-é; a 8.6 arra épít.
- A szimmetrikus sokszögek felsorolása a 7.4-ben is szerepel; itt maga a transzformáció a téma.
- A középpontos tükrözés és a forgatás a kerettanterv szerint 7–8. osztályos, ezért csak a 8. osztályosoknak.
- A felhasználó döntése (2026-12-03): a 8.6 külön altéma.
- A régi azonosító megmarad: `a-trans-egybevagóság` (ékezettel, így volt), a 8.5-ön.
