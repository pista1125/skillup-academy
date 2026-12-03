import { expect, it } from 'vitest';
import catalog from '@/data/admissionSearchCatalog.json';
import { buildAdmissionSearchCatalog } from './admissionSearchCatalog.helper';

// Ha elbukik: a felvételi témakörök/altémák változtak → generáld újra:
// npx vitest run --config scratch/felv/vitest.render.config.ts scratch/felv/gen-admission-search.test.tsx
it('a kereső felvételi névlistája egyezik a felvételi menüvel', () => {
  expect(catalog).toEqual(buildAdmissionSearchCatalog());
});
