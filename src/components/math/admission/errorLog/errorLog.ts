import { createErrorLog } from '../../shared/prep/errorLogStore';
import type { ExamType } from '../types';

/** A felvételi hibanaplója (a működés leírása: shared/prep/errorLogStore). Csak a diák látja, a tanár nem. */
export const admissionErrorLog = createErrorLog<ExamType>({
  storageKey: 'diakzona_admission_errorlog',
  event: 'diakzona-admission-errorlog',
  collection: 'admission_error_log',
});
