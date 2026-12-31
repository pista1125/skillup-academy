# Érettségi felkészítő

Átdolgozás 2026-12-05-től, a felvételi felkészítő (`../admission`) mintájára.

## Szerkezet

- `types.ts`: szintek (`kozep` / `emelt`), témakör, altéma, `comingSoonSubtopic`.
- `registry.ts`: az öt nagy blokk (a vizsgaleírás arányaival), a 16 témakör, a sorszámozás (`subtopicNumber`) és a kereső (`findSubtopic`).
- `topics/NN-slug/index.ts`: témakörönként az altémák. Ha egy altéma tartalmat kap, a felvételihez hasonlóan saját `NN-slug/` mappába kerül (`theory.tsx`, `examples.tsx`, `quiz/kozep|emelt.tsx`, `figures.tsx`).
- `examFormat.ts`: az írásbeli szerkezete szintenként (az Áttekintés oldal használja).
- `GraduationPrep.tsx`: a főnézet. Elemei: Áttekintés, altéma, és négy önálló menüpont (Feladatsorok, Próbaérettségi, Szóbeli tételek – csak emelt szinten, Eszköztár).
- `mock/`: saját próbaérettségik a hivatalos szerkezetben.
  - `sets/kozep-NN.tsx`, `sets/emelt-NN.tsx`: a feladatsorok. Új sor: új fájl + felvétel a `registry.ts`-be; a szerkezetet, a pontösszegeket és az altémákat a `src/test/graduationMock.test.ts` ellenőrzi.
  - `GradMocks` (lista), `GradMockRunner` (írás, szünet, javítás), `GradMockResult` (eredmény, témakörönkénti kép), `GradPrintable` (nyomtatás), `session.ts` (félbehagyott írás a localStorage-ban).
  - Az eredmény a `graduation_exam_attempts` gyűjteménybe megy, `proba_{sorszám}_{szint}` kulccsal.
  - A kiemelt képletnél a `$$` jelek külön sorban álljanak, különben a képlet soron belüli méretben jelenik meg.
- `legacy/`: a régi tartalom (`graduationContent.ts` és az öt régi témakörmappa). Csak forrásanyag, a menü nem használja.

**Szintek:**
- Az altéma `levels: ['emelt']` jelzése azt jelenti, hogy csak emelt szinten látszik, a menüben „E” jelvénnyel.
- A közös altémák emelt többletét a `requirementsEmelt` írja le.
- A sorszám a témakörön belüli FIX hely, ezért középszinten a csak emelt szintű altémák helyén ugrik.

**Mélylink:**
```
/erettsegi?szint=kozep|emelt&altema=<id>&ful=papers|mock|oral|tools
```

## E0 – a vizsga a 2024-től érvényes vizsgaleírás szerint

Források:
- Oktatási Hivatal sajtóanyag, 2024. május 7.
- Új Köznevelés: „Érettségi változások: MATEMATIKA”
- Érintő 2024/4: a 2024-es dolgozatok elemzése
- iMatek: összefoglaló az emelt szintű változásokról (nem hivatalos)

**Középszint (180 perc):**
- I. feladatlap: 45 perc, 10–12 rövid feladat.
- II. feladatlap: 135 perc.
  - A rész: 3 feladat, mindegyik kötelező.
  - B rész: 3 azonos pontértékű feladat, ebből 2-t kell megoldani.
- Az időt a feladatlapokon belül szabadon lehet beosztani.

**Emelt szint (240 perc):**
- I. rész: 4 feladat.
- II. rész: 5 azonos pontértékű feladat, ebből 4-et kell megoldani.
- Kötelező szóbeli: 35 pont, legalább 20 tételből. Részei: definíció, tétel kimondása és bizonyítása, kitűzött feladat, alkalmazás.

**Arányok (közép / emelt):**

| Blokk | Közép | Emelt |
|---|---|---|
| Gondolkodási módszerek | 20% | 20% |
| Számelmélet, algebra | 25% | 25% |
| Függvények, analízis | 15% | 20% |
| Geometria | 25% | 20% |
| Statisztika, valószínűség | 15% | 15% |

**Segédeszközök:** függvénytáblázat, szöveg tárolására nem alkalmas zsebszámológép, körző, vonalzó, szögmérő.

**Pontszámok (az E2-ben a 2020–2026-os feladatsorokból kiolvasva, mind a 26 feladatsoron ugyanaz):**
- Középszint: I. rész 12 feladat, 30 pont; II. A rész 3 feladat, 9–14 pont, együtt 36 pont; II. B rész 3 × 17 pont, ebből 2 számít. Összesen 100 pont.
- Emelt szint: I. rész 4 feladat, 51 pont; II. rész 5 × 16 pont, ebből 4 számít, 64 pont. Összesen 115 pont.

### 2024-es változások, amelyeket a témakör-térkép követ

**Középszintre került vagy ott új:**
- logikai szita két-három halmazra (1.1)
- tételek bizonyítása (1.4)
- exponenciális folyamatok (7.3)
- megtakarítás, hitel, törlesztés, befektetés (7.4)
- statisztikai manipuláció felismerése, dobozdiagram leolvasása (15.2, 15.3)

**Csak emelt szint:**
- állítás megfordítása, szükséges és elégséges feltétel (1.3)
- másodfokú egyenletrendszerek (6.2)
- közepek közötti egyenlőtlenségek (6.8)
- inverz függvény (8.5)
- binomiális eloszlás és a valószínűség fogalmi definíciói (16.3)

**Emelt szinten új vagy pontosított:**
- gráfok: séta, körséta, komplementer gráf, izomorfia; a két azonos fokszámú csúcs tétele (2.4, 2.5)
- |f(x)| transzformáció (8.3)
- addíciós tételek: csak az összegre és a kétszeres szögre (12.5)
- parabola: csak y tengellyel párhuzamos tengelyű (13.5)
- kvartilisek, dobozdiagram (15.2)
- feltételes valószínűség (16.2)

**Kikerült:** a külső pontból húzott érintő egyenlete, a körhöz húzott érintő- és szelőszakaszok tétele, negatív szögek.

**Ellentmondásos:** az |ax + b| = cx + d típusú egyenletek a források szerint vagy teljesen kikerültek, vagy emelt szinten egyszerű formában maradtak. A 6.5 altémában csak az egyszerű esetek szerepelnek.

## Témakör-térkép (16 témakör, 73 altéma; középszinten 61)

Az altémák listája a `topics/*/index.ts` fájlokban van. Csak emelt szintű:
- a 10. Analízis témakör egésze
- 2.5, 6.8, 8.5, 9.5, 12.5, 13.5, 16.3, 16.4

## Ütemterv

| Fázis | Tartalom | Állapot |
|---|---|---|
| E0 | Vizsgaszerkezet és 2024-es változások | ✅ (a pontszámok az E2-ben) |
| E1 | Váz: menü, szintváltó, Áttekintés, 73 altéma „Hamarosan”, a régi tartalom a legacy/ mappában | ✅ |
| E2 | OH-archívum 2020–2026: 52 PDF a Storage-ban (`erettsegi/oh/`), feladatonkénti pontok, vizsgamód, önjavítás, helyi eredmények | ✅ (a 2025. októberi 4 PDF hiányzik; felhős eredmények később) |
| E3 | Pilot altéma (9.2 Számtani sorozat) | ✅ jóváhagyásra vár |
| E4 | Tartalomgyártás | |
| E5 | Próbaérettségi (`mock/`) | 5 közép + 5 emelt kész |
| E6 | Szóbeli és extrák | |

**E2 részletei:**
- Szkriptek: `scripts/graduation/mirror-oh-exams.mjs` (feltöltés + `archive/ohMirror.json`), `scripts/graduation/parse-oh-tasks.mjs` (feladatonkénti pontok az útmutatókból `pdftotext -raw`-val, összegellenőrzéssel).
- A tájékoztató jegy határai (`archive/ohExams.ts` → `estimatedGrade`): közép 25/40/60/80 %, emelt 20/33/47/60 % – ellenőrizendő.
- 2020–2026, május és október, közép és emelt szint, feladatlap és javítási útmutató: 56 PDF.
- Feladatonkénti pontok, vizsgamód, önértékelés.
- Az OH a gépi letöltést 403-mal tiltja, ezért a felhasználó böngészőből tölti le őket.

## Fizetőfal (egyszeri díj)

- Szabályok: `src/lib/graduationPaywall.ts`; ár és lejárat (a szerverrel közös): `functions/src/graduationAccess.ts`; felület: `src/components/paywall/GraduationPaywall.tsx`.
- Kapcsoló, ár és kézi hozzáférés: Profil → admin fizetőfal fül (`config/graduation`).
- Videók: `scripts/video/prepare-video.mjs`. A 3–16. témakör videója a zárt `fizetos/erettsegi/` mappába kerül, a lejátszó aláírt linket kér hozzá.
