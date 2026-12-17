# Felvételi felkészítő

```
admission/
  AdmissionPrep.tsx            – a felület (menü, fülek, kvíz, feladatsorok)
  AdmissionOverview.tsx        – kezdőoldal: visszaszámláló, a vizsga szerkezete, témakörök pontsúllyal
  examFormat.ts                – a vizsga szerkezete szintenként; pontsúlyok a próbafelvételikből
  tools/examDates.ts           – az írásbeli időpontjai (ÉVENTE frissítendő)
  quick/quickConfig.ts         – a villámteszt és a hibanapló kérdésforrásai (a felület: ../shared/prep)
  taskMap/                     – feladattérkép: ohTaskMap.json (480 OH-feladat altémák szerint + villámteszt-kérdések), nézetek
  errorLog/                    – hibanapló: errorLog (tár + Firestore admission_error_log/{uid}), seeds, AdmissionErrorLog
  fixit/                       – „Javítsd ki!”: items/*.tsx (altémánként 2 hibakereső feladat), AdmissionFixIt (a felület: ../shared/prep/FixIt)
  tools/formulas.ts            – képlettár (szintenként; a vizsgán nincs képletgyűjtemény), nézet: AdmissionFormulas
  tools/points.ts              – felvételi pontszám számítása állítható súlyokkal, nézet: PointsCalculator
  gradeLinks.json/.ts          – „Hol tanultad?”: altéma → 1–8. osztályos leckék (generálja: scratch/felv-map/build-links.mjs)
  types.ts                     – ExamType, LessonBlock, AdmissionSubtopicContent, AdmissionQuizQuestion …
  registry.ts                  – admissionTopics: a témakörök menüsorrendben
  archive/                     – „Felvételi feladatsorok” menüpont (2020–2026): ExamArchive (lista + eredmények),
                                 ExamSession (45 perces próbaírás → javítás az útmutatóval, feladatonként),
                                 examResults (localStorage + Firestore admission_exam_attempts), ohExams + ohMirror.json
                                 (saját PDF-másolat a Storage felveteli/oh/ alatt; scripts/admission/mirror-oh-exams.mjs)
  lesson/
    AdmissionLessonRenderer.tsx  – a Tananyag és a Kidolgozott feladatok fül blokkos megjelenítője
    LessonMarkdown.tsx           – közös markdown + KaTeX tipográfia
  figures/                     – több altémában használt SVG-ábrák (TreeDiagram, SlotDiagram …)
  topics/
    NN-temakor-slug/
      index.ts                 – AdmissionTopic (altémák sorrendje)
      README.md                – tartalmi térkép, szintek, állapot, eltérések
      legacyQuizzes.ts         – régi kvízek (átdolgozásig)
      NN-altema-slug/          – átdolgozott altéma: index.ts, theory.tsx, examples.tsx, quiz.tsx, figures.tsx
```

## Szintek (`ExamType`)

| Azonosító | Kinek szól | Felirat a felületen |
|-----------|-----------|---------------------|
| `9-osztaly` | 8. osztályosoknak, 9. évfolyamra | 9. évf. (8-ról) |
| `6-osztaly` | 6. osztályosoknak, 6 évfolyamos gimnáziumba | 6 évf. gimn. |
| `8-osztaly` | 4. osztályosoknak, 8 évfolyamos gimnáziumba | 8 évf. gimn. |

Minden blokk, kvízkérdés és altéma kaphat `levels` mezőt; ha hiányzik, mindhárom szintnél megjelenik.

## Új altéma felvétele

1. Hozz létre egy `topics/NN-temakor/NN-altema/` mappát (`index.ts`, `theory.tsx`, `examples.tsx`, `quiz.tsx`, szükség esetén `figures.tsx`).
2. Vedd fel az altémát a témakör `index.ts`-ében a megfelelő helyre.
3. Frissítsd a témakör `README.md` táblázatát.

Ha egy altéma régi markdownos (`lesson9th` / `lesson6th` / `lesson8th`) és még nincs `lesson` mezője, a felület a markdownt mutatja.
