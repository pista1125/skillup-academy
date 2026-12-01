import { AdmissionTopic } from './types';
import { gondolkodasiTopic } from './topics/01-gondolkodasi-modszerek';
import { szamelmeletTopic } from './topics/02-szamelmelet-es-szamok';
import { algebraTopic } from './topics/03-algebra';
import { szazalekTopic } from './topics/04-szazalekszamitas';
import { fuggvenyekTopic } from './topics/05-fuggvenyek-koordinata-rendszer';
import { geometriaTopic } from './topics/06-geometriai-alakzatok';
import { transzformacioTopic } from './topics/07-geometriai-transzformaciok';
import { haromszogVonalaiTopic } from './topics/08-haromszogek-nevezetes-vonalai';
import { meresTopic } from './topics/09-meres-terulet-terfogat';
import { statisztikaTopic } from './topics/10-statisztika';

/** A felvételi felkészítő témakörei, menüsorrendben. */
export const admissionTopics: AdmissionTopic[] = [
  gondolkodasiTopic,
  szamelmeletTopic,
  algebraTopic,
  szazalekTopic,
  fuggvenyekTopic,
  geometriaTopic,
  transzformacioTopic,
  haromszogVonalaiTopic,
  meresTopic,
  statisztikaTopic,
];
