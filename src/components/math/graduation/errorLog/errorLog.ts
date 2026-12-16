import { createErrorLog } from '../../shared/prep/errorLogStore';
import type { GradLevel } from '../types';

/** Az érettségi hibanaplója (a működés leírása: shared/prep/errorLogStore). */
export const gradErrorLog = createErrorLog<GradLevel>({
  storageKey: 'diakzona_grad_errorlog',
  event: 'diakzona-grad-errorlog',
  collection: 'graduation_error_log',
});
export const { readErrorLog, logAnswers, removeEntry, seedEntries, useErrorLogSync } = gradErrorLog;
export { mergeErrorLogs } from '../../shared/prep/errorLogStore';
