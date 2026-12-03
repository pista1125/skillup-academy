import { AdmissionTopic } from './types';
import { gondolkodasiTopic } from './topics/01-gondolkodasi-modszerek';
import { tortekTopic } from './topics/02-tortek-es-tizedes-tortek';
import { szamelmeletTopic } from './topics/03-szamelmelet-es-szamok';
import { algebraTopic } from './topics/04-algebra';
import { szazalekTopic } from './topics/05-szazalekszamitas';
import { fuggvenyekTopic } from './topics/06-fuggvenyek-koordinata-rendszer';
import { geometriaTopic } from './topics/07-geometriai-alakzatok';
import { transzformacioTopic } from './topics/08-geometriai-transzformaciok';
import { haromszogVonalaiTopic } from './topics/09-haromszogek-nevezetes-vonalai';
import { meresTopic } from './topics/10-meres-terulet-terfogat';
import { statisztikaTopic } from './topics/11-statisztika';

/** A felvételi felkészítő témakörei, menüsorrendben. */
export const admissionTopics: AdmissionTopic[] = [
  gondolkodasiTopic,
  tortekTopic,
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
