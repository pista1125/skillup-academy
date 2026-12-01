import type { ExamType } from '../types';

/**
 * A központi írásbeli matematika feladatsorai az Oktatási Hivatal honlapján.
 * GENERÁLT FÁJL (scratch/felv/gen-ohexams.mjs) – az OH évenkénti oldalain listázott PDF-ek (M4, M6); az M8 ugyanezt a névmintát követi (2025-ös fájl ellenőrizve)
 * (mérés: 2026-12-01).
 * Fájlnév: {év}/{kód}_{év}_{1=fő|2=pótló}_{fl=feladatlap|ut=útmutató}.pdf
 */
export interface OhExam {
  year: number;
  round: 1 | 2;
  date?: string;
  fl: boolean;
  ut: boolean;
}

const OH_BASE = 'https://www.oktatas.hu/pub_bin/dload/kozoktatas/beiskolazas/feladatsorok';
export const OH_ARCHIVE_PAGE = 'https://www.oktatas.hu/kozneveles/kozepfoku_felveteli_eljaras/kozponti_feladatsorok';

const CODE: Record<ExamType, string> = { '8-osztaly': 'M4', '6-osztaly': 'M6', '9-osztaly': 'M8' };
export const ohCode = (e: ExamType) => CODE[e];
export const ohPdfUrl = (code: string, year: number, round: 1 | 2, type: 'fl' | 'ut') => `${OH_BASE}/${year}/${code}_${year}_${round}_${type}.pdf`;

export const OH_ZIP: Record<ExamType, string> = {
  '8-osztaly': `${OH_BASE}/felveteli_feladatsorok_8_osztalyos_gimnaziumba.zip`,
  '6-osztaly': `${OH_BASE}/felveteli_feladatsorok_6_osztalyos_gimnaziumba.zip`,
  '9-osztaly': `${OH_BASE}/felveteli_feladatsorok_9_evfolyamra.zip`,
};

export const OH_EXAMS: Record<ExamType, OhExam[]> = {
  "8-osztaly": [
    {
      "year": 2026,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2026. január 24."
    },
    {
      "year": 2026,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2026. február 3."
    },
    {
      "year": 2025,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2025. január 18."
    },
    {
      "year": 2025,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2025. január 28."
    },
    {
      "year": 2024,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2024. január 20."
    },
    {
      "year": 2024,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2024. január 30."
    },
    {
      "year": 2023,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2023. január 21."
    },
    {
      "year": 2023,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2023. január 31."
    }
  ],
  "6-osztaly": [
    {
      "year": 2026,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2026. január 24."
    },
    {
      "year": 2026,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2026. február 3."
    },
    {
      "year": 2025,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2025. január 18."
    },
    {
      "year": 2025,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2025. január 28."
    },
    {
      "year": 2024,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2024. január 20."
    },
    {
      "year": 2024,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2024. január 30."
    },
    {
      "year": 2023,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2023. január 21."
    },
    {
      "year": 2023,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2023. január 31."
    }
  ],
  "9-osztaly": [
    {
      "year": 2026,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2026. január 24."
    },
    {
      "year": 2026,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2026. február 3."
    },
    {
      "year": 2025,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2025. január 18."
    },
    {
      "year": 2025,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2025. január 28."
    },
    {
      "year": 2024,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2024. január 20."
    },
    {
      "year": 2024,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2024. január 30."
    },
    {
      "year": 2023,
      "round": 1,
      "fl": true,
      "ut": true,
      "date": "2023. január 21."
    },
    {
      "year": 2023,
      "round": 2,
      "fl": true,
      "ut": true,
      "date": "2023. január 31."
    }
  ]
};
