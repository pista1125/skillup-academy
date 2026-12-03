# 3. Számelmélet és számok

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin ez a témakör adja a legtöbb pontot: a 8. és 6. osztályosoknál az 1. (számolós) feladat, a 6. osztályosoknál a
számjegyes feltételek, a 4. osztályosoknál az 1–2. feladat (számok, helyi érték, műveletek) – lásd `mock/BLUEPRINT.md`.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 3.1 | `01-szamok-helyiertek/` | Számok és helyi érték | ✓ | ✓ | ✓ | `a-num-helyiertek` | hamarosan |
| 3.2 | `02-kerekites/` | Kerekítés és becslés | ✓ | ✓ | ✓ | `a-num-kerekites` | kész |
| 3.3 | `03-muveletek/` | Műveletek, műveleti sorrend, egész számok | ✓ | ✓ | ✓ | `a-num-muveletek` | hamarosan |
| 3.4 | `04-oszthatosagi-szabalyok/` | Oszthatósági szabályok | ✓ | ✓ | ✓ | `a-num-oszthatosag` | hamarosan |
| 3.5 | `05-oszto-tobbszoros/` | Osztó és többszörös | ✓ | ✓ | ✓ | `a-num-oszto` | hamarosan |
| 3.6 | `06-primek/` | Prímszámok és összetett számok | – | ✓ | ✓ | `a-num-prim` | hamarosan |
| 3.7 | `07-primtenyezos-felbontas/` | Prímtényezős felbontás | – | ✓ | ✓ | `a-num-felbontas` | hamarosan |
| 3.8 | `08-lnko-lkkt/` | Legnagyobb közös osztó és legkisebb közös többszörös | – | ✓ | ✓ | `a-num-lnko-lkkt` | hamarosan |
| 3.9 | `09-hatvanyok/` | Pozitív egész kitevőjű hatványok | – | ✓ | ✓ | `a-num-hatvanyok` | hamarosan |
| 3.10 | `10-szamrendszerek/` | Számrendszerek | – | – | ✓ | `a-num-rendszerek` | hamarosan |

A „hamarosan” altémák a menüben „Hamarosan” címkével látszanak (`comingSoonSubtopic`), a tartalom helyén előzetes kártya áll.
A régi, kezdetleges markdown-leckék és a hozzájuk kötött (valójában törtes) régi kvízek (`legacyQuizzes.ts`) 2026-12-03-án törölve.

Az altéma-mappák felépítése megegyezik az 1. témakörével (`index.ts`, `theory.tsx`, `examples.tsx`, `figures.tsx`,
`quiz/negyedik|hatodik|nyolcadik.tsx`).

## Eltérések a régi tananyagtól

- A régi lista 10 altémája túl apróra volt szedve, a 4. és 6. osztályosok legfontosabb témái (helyi érték, műveleti
  sorrend, negatív számok) pedig hiányoztak. Új altémák: **3.1** (számok és helyi érték) és **3.3** (műveletek).
- 2026-12-03: a törtek önálló **2. témakörbe** kerültek (`../02-tortek-es-tizedes-tortek/`), a Számelmélet a 3. lett.
  A korábbi 2.6 „Prím, felbontás, LNKO, LKKT” a felhasználó kérésére három altéma (3.6, 3.7, 3.8), és az oszthatósági
  szabályok is külön altémát kaptak (3.4, az osztó és többszörös a 3.5).
- Beolvasztott régi altémák:
  - „A tizedes törtek fajtái” (`a-num-tizedestortek`) → a 2. témakör 2.8-as altémájába;
  - „Osztó” (`a-num-oszto`, ezt az azonosítót a 3.5 viszi tovább) és „Többszörös” (`a-num-tobbszoros`) → **3.5**.
- Ahol volt megfelelő régi altéma, annak azonosítóját megtartjuk, így a diákok korábbi eredményei és a kiosztott
  feladatok megmaradnak.
- A számrendszerek a felvételin ritkák; a felhasználó döntése szerint a 8. osztályosoknak rövid altémaként maradnak.
