import type { GradBlock, GradLevel, GraduationSubtopic, GraduationTopic } from './types';
import { isForGradLevel } from './types';
import { halmazokLogikaTopic } from './topics/01-halmazok-logika';
import { kombinatorikaGrafokTopic } from './topics/02-kombinatorika-grafok';
import { szamokSzamelmeletTopic } from './topics/03-szamok-szamelmelet';
import { hatvanyGyokLogTopic } from './topics/04-hatvany-gyok-logaritmus';
import { algebraiKifejezesekTopic } from './topics/05-algebrai-kifejezesek';
import { egyenletekTopic } from './topics/06-egyenletek-egyenlotlensegek';
import { aranySzazalekTopic } from './topics/07-arany-szazalek-penzugy';
import { fuggvenyekTopic } from './topics/08-fuggvenyek';
import { sorozatokTopic } from './topics/09-sorozatok';
import { analizisTopic } from './topics/10-analizis';
import { sikgeometriaTopic } from './topics/11-sikgeometria';
import { trigonometriaTopic } from './topics/12-trigonometria';
import { koordinataGeometriaTopic } from './topics/13-koordinatageometria-vektorok';
import { tergeometriaTopic } from './topics/14-tergeometria';
import { statisztikaTopic } from './topics/15-statisztika';
import { valoszinusegTopic } from './topics/16-valoszinuseg';

/**
 * A vizsgaleírás öt nagy témaköre és a feladatsorokban képviselt arányuk (%)
 * – forrás: Új Köznevelés, „Érettségi változások: MATEMATIKA” (a 2024-től érvényes követelmények).
 */
export const graduationBlocks: GradBlock[] = [
  { id: 'gondolkodas', title: 'I. Gondolkodási módszerek', weight: { kozep: 20, emelt: 20 } },
  { id: 'algebra', title: 'II. Számelmélet, algebra', weight: { kozep: 25, emelt: 25 } },
  { id: 'fuggvenyek', title: 'III. Függvények, analízis', weight: { kozep: 15, emelt: 20 } },
  { id: 'geometria', title: 'IV. Geometria', weight: { kozep: 25, emelt: 20 } },
  { id: 'statisztika', title: 'V. Statisztika, valószínűség', weight: { kozep: 15, emelt: 15 } },
];

/** Az érettségi felkészítő témakörei, menüsorrendben (a sorszám a címben van). */
export const graduationTopics: GraduationTopic[] = [
  halmazokLogikaTopic,
  kombinatorikaGrafokTopic,
  szamokSzamelmeletTopic,
  hatvanyGyokLogTopic,
  algebraiKifejezesekTopic,
  egyenletekTopic,
  aranySzazalekTopic,
  fuggvenyekTopic,
  sorozatokTopic,
  analizisTopic,
  sikgeometriaTopic,
  trigonometriaTopic,
  koordinataGeometriaTopic,
  tergeometriaTopic,
  statisztikaTopic,
  valoszinusegTopic,
];

/** Az adott szinten látható altémák (a sorrend a témakörön belüli fix helyet őrzi). */
export const visibleSubtopics = (topic: GraduationTopic, level: GradLevel): GraduationSubtopic[] =>
  isForGradLevel(topic.levels, level) ? topic.subtopics.filter((s) => isForGradLevel(s.levels, level)) : [];

/**
 * Az altéma sorszáma, pl. „6.3”. A szám a témakörön belüli FIX hely: a szint szerint rejtett altémák helyén
 * ugrik, így a „lásd a 6.3-at” hivatkozások mindkét szinten stimmelnek.
 */
export const subtopicNumber = (topic: GraduationTopic, sub: GraduationSubtopic): string => {
  const topicNo = topic.title.match(/^(\d+)\./)?.[1] ?? '';
  return `${topicNo}.${topic.subtopics.indexOf(sub) + 1}`;
};

/** Altéma és témaköre id alapján. */
export const findSubtopic = (id: string): { topic: GraduationTopic; subtopic: GraduationSubtopic } | undefined => {
  for (const topic of graduationTopics) {
    const subtopic = topic.subtopics.find((s) => s.id === id);
    if (subtopic) return { topic, subtopic };
  }
  return undefined;
};
