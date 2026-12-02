# 2. Számelmélet és számok

Szintek: **4.** = 8 évfolyamos gimnáziumba (`8-osztaly`), **6.** = 6 évfolyamos gimnáziumba (`6-osztaly`), **8.** = 9. évfolyamra (`9-osztaly`).
A felvételin ez a témakör adja a legtöbb pontot: a 8. és 6. osztályosoknál az 1. (számolós) feladat, a 6. osztályosoknál a
számjegyes feltételek, a 4. osztályosoknál az 1–2. feladat (számok, helyi érték, műveletek) – lásd `mock/BLUEPRINT.md`.

| # | Mappa | Altéma | 4. | 6. | 8. | id | Állapot |
|---|-------|--------|----|----|----|----|---------|
| 2.1 | `01-szamok-helyiertek/` | Számok és helyi érték (számképzés, számjegyes feltételek, számszomszédok) | ✓ | ✓ | ✓ | `a-num-helyiertek` | tervezett |
| 2.2 | `02-kerekites/` | Kerekítés és becslés | ✓ | ✓ | ✓ | `a-num-kerekites` | régi |
| 2.3 | `03-muveletek/` | Műveletek, műveleti sorrend, egész számok | ✓ | ✓ | ✓ | `a-num-muveletek` | tervezett |
| 2.4 | `04-tortek/` | Törtek és tizedes törtek | ✓ | ✓ | ✓ | `a-num-tortek` | pilot – készül |
| 2.5 | `05-oszthatosag/` | Osztó, többszörös, oszthatósági szabályok | ✓ | ✓ | ✓ | `a-num-oszthatosag` | régi |
| 2.6 | `06-primek-lnko-lkkt/` | Prímszámok, prímtényezős felbontás, LNKO, LKKT | – | ✓ | ✓ | `a-num-lnko-lkkt` | régi |
| 2.7 | `07-hatvanyok/` | Hatványok | – | ✓ | ✓ | `a-num-hatvanyok` | régi |
| 2.8 | `08-szamrendszerek/` | Számrendszerek | – | – | ✓ | `a-num-rendszerek` | régi |

Az altéma-mappák felépítése megegyezik az 1. témakörével (`index.ts`, `theory.tsx`, `examples.tsx`, `figures.tsx`,
`quiz/negyedik|hatodik|nyolcadik.tsx`).

## Eltérések a régi tananyagtól

- A régi lista 10 altémája túl apróra volt szedve, a 4. és 6. osztályosok legfontosabb témái (helyi érték, műveleti
  sorrend, negatív számok) pedig hiányoztak. Új altémák: **2.1** (számok és helyi érték) és **2.3** (műveletek).
- Beolvasztott régi altémák:
  - „A tizedes törtek fajtái” (`a-num-tizedestortek`) → **2.4**, a 8. osztályosok részeként;
  - „Összetett számok prímtényezős felbontása” (`a-num-felbontas`) → **2.6**;
  - „Osztó” (`a-num-oszto`) és „Többszörös” (`a-num-tobbszoros`) → **2.5**.
- Ahol volt megfelelő régi altéma, annak azonosítóját megtartjuk, így a diákok korábbi eredményei és a kiosztott
  feladatok megmaradnak.
- A számrendszerek a felvételin ritkák; a felhasználó döntése szerint a 8. osztályosoknak rövid altémaként maradnak.
