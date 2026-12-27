import React from 'react';
import { GradeViewProps } from './types';
import { SectionHeader } from '@/components/math/shared/SectionHeader';
import { ActivityPlaceholder } from '@/components/math/shared/ActivityPlaceholder';
import { LessonVideoCards } from '@/components/video/LessonVideos';
import { MaterialGallery } from '@/components/math/shared/MaterialGallery';
import {
  BookOpen,
  Section,
  Sparkles,
  Target,
  Trophy
} from 'lucide-react';
import { useQuizProgress } from '@/hooks/useQuizProgress';

export const Grade7View: React.FC<GradeViewProps> = ({
  topicId,
  activeSubSectionId,
  onActivitySelect,
  onMaterialSelect,
}) => {
  const { getTopicProgress } = useQuizProgress();

    if (topicId === 'g7-geom-trans') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Geometriai fogalmak */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-fogalmak') && (
            <section>
              <SectionHeader id="g7-sec-trans-fogalmak" number={1} title="Geometriai fogalmak" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-geom-concepts-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Geometriai fogalmak elmélet"
                  subtitle="Pont, egyenes, sík, távolságok, szögtípusok és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-concepts-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="g7-geom-concepts-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-concepts-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-geom-concepts')}
                />
              </div>
            </section>
          )}

          {/* Section 2: Háromszögek nevezetes vonalai */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-haromszog-vonalak') && (
            <section>
              <SectionHeader id="g7-sec-trans-haromszog-vonalak" number={2} title="Háromszögek nevezetes vonalai" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-haromszogek-nevezetes-vonalai" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Háromszögek nevezetes vonalai elmélet"
                  subtitle="Oldalfelezők, szögfelezők, magasságok, súlyvonalak és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-triangle-lines-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="violet"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-haromszogek-nevezetes-vonalai" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-triangle-lines-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="purple"
                  {...getTopicProgress('g7-geom-triangle-lines')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Háromszögek és négyszögek */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-haromszog-negyszog') && (
            <section>
              <SectionHeader id="g7-sec-trans-haromszog-negyszog" number={3} title="Háromszögek és négyszögek" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-haromszogek-es-negyszogek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Háromszögek és négyszögek elmélet"
                  subtitle="Csoportosítás, belső és külső szögek, egyenlőtlenség, családfa és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-triangles-quads-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="emerald"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-haromszogek-es-negyszogek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-triangles-quads-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-geom-triangles-quads')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Geometriai transzformációk */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-transzformaciok') && (
            <section>
              <SectionHeader id="g7-sec-trans-transzformaciok" number={4} title="Geometriai transzformációk" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-theory" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Geometriai transzformációk elmélet"
                  subtitle="Egybevágóság, 4 alaptípus, invariánsok, fixpontok és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-transformations-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-theory" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-transformations-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-geom-transformations')}
                />
              </div>
            </section>
          )}

          {/* Section 5: Középpontos tükrözés */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-kozeppontos-tukrozes') && (
            <section>
              <SectionHeader id="g7-sec-trans-kozeppontos-tukrozes" number={5} title="Középpontos tükrözés" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-kozeppontos-tukrozes" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Középpontos tükrözés elmélet"
                  subtitle="Definíció, fixpont, fixegyenesek, forgatás és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-point-reflection-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-kozeppontos-tukrozes" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-point-reflection-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-geom-point-reflection')}
                />
              </div>
            </section>
          )}

          {/* Section 6: A középpontos tükrözés alkalmazása */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-kozeppontos-alkalmazas') && (
            <section>
              <SectionHeader id="g7-sec-trans-kozeppontos-alkalmazas" number={6} title="A középpontos tükrözés alkalmazása" color="sky" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-a-kozeppontos-tukrozes-alkalmazasa" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Középpontos tükrözés alkalmazásai elmélet"
                  subtitle="Középvonal-tétel, paralelogramma alaptételek, felezőpontok és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-reflection-app-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="sky"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-a-kozeppontos-tukrozes-alkalmazasa" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-reflection-app-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="blue"
                  {...getTopicProgress('g7-geom-reflection-app')}
                />
              </div>
            </section>
          )}

          {/* Section 7: Szögpárok */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-szogparok') && (
            <section>
              <SectionHeader id="g7-sec-trans-szogparok" number={7} title="Szögpárok" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-szogparok" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szögpárok elmélet"
                  subtitle="Mellékszögek, csúcsszögek, pótszögek, kiegészítő, váltó- és társszögek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-angle-pairs-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-szogparok" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-angle-pairs-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="amber"
                  {...getTopicProgress('g7-geom-angle-pairs')}
                />
              </div>
            </section>
          )}

          {/* Section 8: Középpontos és tengelyes szimmetria */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-szimmetria') && (
            <section>
              <SectionHeader id="g7-sec-trans-szimmetria" number={8} title="Középpontos és tengelyes szimmetria" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-kozeppontos-es-tengelyes-szimmetria" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szimmetria elmélet"
                  subtitle="Tengelyes és középpontos szimmetria, síkidomok osztályozása"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-symmetry-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="violet"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-kozeppontos-es-tengelyes-szimmetria" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-symmetry-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="violet"
                  {...getTopicProgress('g7-geom-symmetry')}
                />
              </div>
            </section>
          )}

          {/* Section 9: Paralelogramma és deltoid */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-paralelogramma-deltoid') && (
            <section>
              <SectionHeader id="g7-sec-trans-paralelogramma-deltoid" number={9} title="Paralelogramma és deltoid" color="purple" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-paralelogramma-es-deltoid" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Paralelogramma és deltoid elmélet"
                  subtitle="Családfa, átlótulajdonságok, szimmetriák és képletek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-parallelogram-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-paralelogramma-es-deltoid" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-parallelogram-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="purple"
                  {...getTopicProgress('g7-geom-parallelogram')}
                />
              </div>
            </section>
          )}

          {/* Section 10: Középpontosan szimmetrikus alakzatok */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-kozeppontosan-szimmetrikus') && (
            <section>
              <SectionHeader id="g7-sec-trans-kozeppontosan-szimmetrikus" number={10} title="Középpontosan szimmetrikus alakzatok" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-kozeppontosan-szimmetrikus-alakzatok" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Középpontos szimmetria elmélet"
                  subtitle="Forgásszimmetria, centrumok, sokszögek és betűk szimmetriája"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-point-symmetric-shapes-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-kozeppontosan-szimmetrikus-alakzatok" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-point-symmetric-shapes-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="rose"
                  {...getTopicProgress('g7-geom-point-symmetric-shapes')}
                />
              </div>
            </section>
          )}

          {/* Section 11: Szabályos sokszögek */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-szabalyos-sokszogek') && (
            <section>
              <SectionHeader id="g7-sec-trans-szabalyos-sokszogek" number={11} title="Szabályos sokszögek" color="orange" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-szabalyos-sokszogek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szabályos sokszögek elmélet"
                  subtitle="Belső és külső szögek, átlók, szimmetriák és síkparkettázás"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-regular-polygons-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="orange"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-szabalyos-sokszogek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-regular-polygons-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="orange"
                  {...getTopicProgress('g7-geom-regular-polygons')}
                />
              </div>
            </section>
          )}

          {/* Section 12: A kör */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-kor') && (
            <section>
              <SectionHeader id="g7-sec-trans-kor" number={12} title="A kör" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-a-kor" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="A kör elmélet"
                  subtitle="Kör és körlap, részek, egyenes és két kör kölcsönös helyzete"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-circle-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-a-kor" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-circle-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="rose"
                  {...getTopicProgress('g7-geom-circle')}
                />
              </div>
            </section>
          )}

          {/* Section 13: Szerkesztések */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-szerkesztesek') && (
            <section>
              <SectionHeader id="g7-sec-trans-szerkesztesek" number={13} title="Szerkesztések" color="teal" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-szerkesztesek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szerkesztések elmélet"
                  subtitle="Euklideszi alapszerkesztések, nevezetes szögek és háromszögalapesetek"
                  type="Tananyag"
                  emoji="📐"
                  onClick={() => onActivitySelect('g7-geom-constructions-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="teal"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-szerkesztesek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-constructions-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-geom-constructions')}
                />
              </div>
            </section>
          )}

          {/* Section 14: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-trans-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-trans-osszefoglalas" number={14} title="Összefoglalás" color="teal" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-osszefoglalas" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Geometria összefoglalás"
                  subtitle="A teljes fejezet elméleti szintézise, tételei és interaktív témaböngésző"
                  type="Tananyag"
                  emoji="📐"
                  onClick={() => onActivitySelect('g7-geom-summary-theory', 'g7-geom-trans')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="teal"
                />
                <LessonVideoCards lessonId="grade-7-geometriai-transzformaciok-osszefoglalas" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Fejezetzáró Nagykvíz"
                  subtitle="90 feladat (30-30-30), 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🏆"
                  onClick={() => onActivitySelect('g7-geom-summary-quiz', 'g7-geom-trans')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-geom-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

    if (topicId === 'g7-powers-divisibility') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Nagy számok és a hatványalak */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-nagy-szamok') && (
            <section>
              <SectionHeader id="g7-sec-pow-nagy-szamok" number={1} title="Nagy számok és a hatványalak" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-large-numbers-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Nagy számok és hatványalak elmélet"
                  subtitle="A hatványozás fogalma, műveleti szabályok és a normálalak"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pow-large-numbers-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="g7-powers-large-numbers-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-large-numbers-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="amber"
                  {...getTopicProgress('g7-powers-large-numbers')}
                />
              </div>
            </section>
          )}

          {/* Section 2: Hatványok alkalmazása */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-alkalmazas') && (
            <section>
              <SectionHeader id="g7-sec-pow-alkalmazas" number={2} title="Hatványok alkalmazása" color="orange" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-application-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Hatványok alkalmazása elmélet"
                  subtitle="A hatványozás azonosságai, szorzás, osztás és algebrai hatványok"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pow-application-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="orange"
                />
                <LessonVideoCards lessonId="g7-powers-application-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-application-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="orange"
                  {...getTopicProgress('g7-powers-application')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Mit tanultunk az oszthatóságról? (Ismétlés) */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-mit-tanultunk-ismetles') && (
            <section>
              <SectionHeader id="g7-sec-pow-mit-tanultunk-ismetles" number={3} title="Mit tanultunk az oszthatóságról? (Ismétlés)" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-divisibility-review-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Mit tanultunk az oszthatóságról? elmélet"
                  subtitle="Alapvető szabályok (2, 3, 4, 5, 8, 9, 10, 25, 100), összeg és szorzat oszthatósága"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pow-divisibility-review-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="g7-powers-divisibility-review-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-divisibility-review-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="blue"
                  {...getTopicProgress('g7-powers-divisibility-review')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Egy kis logika */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-logika') && (
            <section>
              <SectionHeader id="g7-sec-pow-logika" number={4} title="Egy kis logika" color="indigo" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-logic-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Egy kis logika elmélet"
                  subtitle="Állítások, tagadás, megfordítás, szükséges és elégséges feltétel"
                  type="Tananyag"
                  emoji="💡"
                  onClick={() => onActivitySelect('g7-pow-logic-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="indigo"
                />
                <LessonVideoCards lessonId="g7-powers-logic-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-logic-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-powers-logic')}
                />
              </div>
            </section>
          )}

          {/* Section 5: A prímszámok. A számok prímtényezős felbontása */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-prim-felbontas') && (
            <section>
              <SectionHeader id="g7-sec-pow-prim-felbontas" number={5} title="A prímszámok. A számok prímtényezős felbontása" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-prime-factors-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Prímszámok és felbontás elmélet"
                  subtitle="Prímszámok, Eratoszthenész szitája, a számelmélet alaptétele és kanonikus alak"
                  type="Tananyag"
                  emoji="🧱"
                  onClick={() => onActivitySelect('g7-pow-prime-factors-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="emerald"
                />
                <LessonVideoCards lessonId="g7-powers-prime-factors-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-prime-factors-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="emerald"
                  {...getTopicProgress('g7-powers-prime-factors')}
                />
              </div>
            </section>
          )}

          {/* Section 6: Készítsünk magunknak oszthatósági szabályokat! */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-szabaly-keszites') && (
            <section>
              <SectionHeader id="g7-sec-pow-szabaly-keszites" number={6} title="Készítsünk magunknak oszthatósági szabályokat!" color="teal" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-custom-rules-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Oszthatósági szabályok alkotása elmélet"
                  subtitle="Összetett szabályok (6, 12, 15, 18, 36, 45), relatív prímek és hiányzó számjegyek"
                  type="Tananyag"
                  emoji="🛠️"
                  onClick={() => onActivitySelect('g7-pow-custom-rules-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="teal"
                />
                <LessonVideoCards lessonId="g7-powers-custom-rules-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-custom-rules-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-powers-custom-rules')}
                />
              </div>
            </section>
          )}

          {/* Section 7: Osztókról, többszörösökről még egyszer */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-osztok-tobbszorosok') && (
            <section>
              <SectionHeader id="g7-sec-pow-osztok-tobbszorosok" number={7} title="Osztókról, többszörösökről még egyszer" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-divisors-multiples-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Osztókról, többszörösökről még egyszer elmélet"
                  subtitle="Osztópárok, keresési korlát (√n), az osztók száma d(n) és négyzetszámok"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pow-divisors-multiples-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="g7-powers-divisors-multiples-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-divisors-multiples-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="cyan"
                  {...getTopicProgress('g7-powers-divisors-multiples')}
                />
              </div>
            </section>
          )}

          {/* Section 8: Legnagyobb közös osztó */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-lnko') && (
            <section>
              <SectionHeader id="g7-sec-pow-lnko" number={8} title="Legnagyobb közös osztó" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-gcd-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Legnagyobb közös osztó elmélet"
                  subtitle="Közös osztók, prímfelbontásos kiszámítás (kisebb kitevők), relatív prímek és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pow-gcd-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="violet"
                />
                <LessonVideoCards lessonId="g7-powers-gcd-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-gcd-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="violet"
                  {...getTopicProgress('g7-powers-gcd')}
                />
              </div>
            </section>
          )}

          {/* Section 9: Legkisebb közös többszörös */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-lkkt') && (
            <section>
              <SectionHeader id="g7-sec-pow-lkkt" number={9} title="Legkisebb közös többszörös" color="purple" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-lcm-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Legkisebb közös többszörös elmélet"
                  subtitle="Közös többszörösök, prímfelbontás (nagyobb kitevők), alaptétel és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pow-lcm-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="g7-powers-lcm-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-lcm-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="purple"
                  {...getTopicProgress('g7-powers-lcm')}
                />
              </div>
            </section>
          )}

          {/* Section 10: Matematikai játékok */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-jatekok') && (
            <section>
              <SectionHeader id="g7-sec-pow-jatekok" number={10} title="Matematikai játékok" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-games-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Matematikai játékok elmélet"
                  subtitle="Számversenyek, kulcspozíciók, kiegészítő lépések, szimmetria és interaktív labor"
                  type="Tananyag"
                  emoji="🎮"
                  onClick={() => onActivitySelect('g7-pow-games-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="g7-powers-games-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-games-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="rose"
                  {...getTopicProgress('g7-powers-games')}
                />
              </div>
            </section>
          )}

          {/* Section 11: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-pow-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-pow-osszefoglalas" number={11} title="Összefoglalás" color="slate" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-powers-summary-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglalás elmélet"
                  subtitle="Hatványozás, normálalak, oszthatóság, prímek, LNKO és LKKT átfogó szintézise"
                  type="Tananyag"
                  emoji="🏆"
                  onClick={() => onActivitySelect('g7-pow-summary-theory', 'g7-powers-divisibility')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="slate"
                />
                <LessonVideoCards lessonId="g7-powers-summary-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Fejezeti Összefoglaló Kvíz"
                  subtitle="90 feladat, 3 nehézségi szint (szintenként 30 kérdés)"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pow-summary-quiz', 'g7-powers-divisibility')}
                  icon={<Target className="w-6 h-6" />}
                  color="slate"
                  {...getTopicProgress('g7-powers-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

    if (topicId === 'g7-rational-algebra') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Az egész számok tulajdonságainak áttekintése */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-egesz-attekintes') && (
            <section>
              <SectionHeader id="g7-sec-rat-egesz-attekintes" number={1} title="Az egész számok tulajdonságainak áttekintése" color="purple" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-integer-properties-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Egész számok elmélet"
                  subtitle="Előjelek, abszolútérték, azonosságok és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-integer-properties-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="g7-integer-properties-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-integer-properties-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-integer-properties')}
                />
              </div>
            </section>
          )}

          {/* Section 2: Törtek, tizedes törtek – minden, amit erről tudni kell */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-tortek-tizedes') && (
            <section>
              <SectionHeader id="g7-sec-rat-tortek-tizedes" number={2} title="Törtek, tizedes törtek – minden, amit erről tudni kell" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-fractions-decimals-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Törtek és tizedestörtek"
                  subtitle="Bővítés, egyszerűsítés, szakaszos tizedesek és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-fractions-decimals-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="g7-fractions-decimals-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-fractions-decimals-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-fractions-decimals')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Műveletek a racionális számok halmazán */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-muveletek') && (
            <section>
              <SectionHeader id="g7-sec-rat-muveletek" number={3} title="Műveletek a racionális számok halmazán" color="indigo" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-rational-operations-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Műveletek elmélet"
                  subtitle="Alapműveletek, reciprokok, előjelek és kalkulátor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-operations-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="g7-rational-operations-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-operations-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-operations')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Szöveges feladatok */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-szoveges') && (
            <section>
              <SectionHeader id="g7-sec-rat-szoveges" number={4} title="Szöveges feladatok" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-word-problems-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szöveges feladatok"
                  subtitle="Törtrész, az egész visszakeresése és arányszámítás"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-word-problems-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="g7-word-problems-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-word-problems-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-word-problems')}
                />
              </div>
            </section>
          )}

          {/* Section 5: Összetett műveletek, zárójelfelbontás */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-osszetett-zarojel') && (
            <section>
              <SectionHeader id="g7-sec-rat-osszetett-zarojel" number={5} title="Összetett műveletek, zárójelfelbontás" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-osszetett-muveletek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összetett műveletek"
                  subtitle="Műveleti sorrend, zárójelfelbontás és többszörös zárójelek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-complex-operations-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-osszetett-muveletek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-complex-operations-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-complex-operations')}
                />
              </div>
            </section>
          )}

          {/* Section 6: Számok és betűk használata */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-szamok-betuk') && (
            <section>
              <SectionHeader id="g7-sec-rat-szamok-betuk" number={6} title="Számok és betűk használata" color="purple" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-szamok-es-betuk" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Számok és betűk használata"
                  subtitle="Változók, betűs kifejezések, együtthatók és algebranyelv"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-numbers-letters-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-szamok-es-betuk" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-numbers-letters-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-numbers-letters')}
                />
              </div>
            </section>
          )}

          {/* Section 7: Összevonás, helyettesítési érték */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-osszevonas-ertek') && (
            <section>
              <SectionHeader id="g7-sec-rat-osszevonas-ertek" number={7} title="Összevonás, helyettesítési érték" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-osszevonas-ertek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összevonás és behelyettesítés"
                  subtitle="Egynemű tagok összevonása, helyettesítési érték"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-combining-substitution-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-osszevonas-ertek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-combining-substitution-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-combining-substitution')}
                />
              </div>
            </section>
          )}

          {/* Section 8: Zárójelfelbontás, kiemelés */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-zarojel-kiemeles') && (
            <section>
              <SectionHeader id="g7-sec-rat-zarojel-kiemeles" number={8} title="Zárójelfelbontás, kiemelés" color="orange" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-zarojelfelbontas-kiemeles" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Zárójelfelbontás, kiemelés"
                  subtitle="Beszorzás és közös tényező kiemelése"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-expansion-factoring-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="orange"
                />
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-zarojelfelbontas-kiemeles" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-rat-expansion-factoring-quiz', 'g7-rational-algebra')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-expansion-factoring')}
                />
              </div>
            </section>
          )}

          {/* Section 9: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-rat-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-rat-osszefoglalas" number={9} title="Összefoglalás" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-osszefoglalas" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglalás"
                  subtitle="II. Racionális számok és kifejezések teljes ismétlése"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-rat-summary-theory', 'g7-rational-algebra')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="grade-7-racionalis-szamok-algebra-osszefoglalas" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="90 feladat, 3 nehézségi szint (30-30-30)"
                  type="Kvíz"
                  emoji="🏆"
                  onClick={() => onActivitySelect('g7-rat-summary-quiz', 'g7-rational-algebra')}
                  icon={<Trophy className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-rat-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

    if (topicId === 'g7-percent-equations' || topicId === 'g7-percentages') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Az arányosságról még egyszer */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-aranyossag') && (
            <section>
              <SectionHeader id="g7-sec-pct-aranyossag" number={1} title="Az arányosságról még egyszer" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-ratio-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Az arányosságról elmélet"
                  subtitle="Arány fogalma, egyszerűsítése, aránypárok és arányos osztás"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-pct-ratio-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="g7-pct-ratio-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-ratio-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="blue"
                  {...getTopicProgress('g7-pct-ratio')}
                />
              </div>
            </section>
          )}

          {/* Section 2: Mit tanultunk a százalékszámításról? */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-mit-tanultunk') && (
            <section>
              <SectionHeader id="g7-sec-pct-mit-tanultunk" number={2} title="Mit tanultunk a százalékszámításról?" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-review-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="A százalékszámításról elmélet"
                  subtitle="Százalék és ezrelék, alap, láb, érték, 3 számítási mód"
                  type="Tananyag"
                  emoji="📊"
                  onClick={() => onActivitySelect('g7-pct-review-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="g7-pct-review-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-review-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="rose"
                  {...getTopicProgress('g7-pct-review')}
                />
              </div>
            </section>
          )}

          {/* Section 3: A 100% kiszámítása */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-100-szazalek') && (
            <section>
              <SectionHeader id="g7-sec-pct-100-szazalek" number={3} title="A 100% kiszámítása" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-100-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="A 100% kiszámítása elmélet"
                  subtitle="Százalékalap meghatározása, következtetés és tizedes osztás"
                  type="Tananyag"
                  emoji="💯"
                  onClick={() => onActivitySelect('g7-pct-100-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="emerald"
                />
                <LessonVideoCards lessonId="g7-pct-100-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-100-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="emerald"
                  {...getTopicProgress('g7-pct-100')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Hány százalék? */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-hany-szazalek') && (
            <section>
              <SectionHeader id="g7-sec-pct-hany-szazalek" number={4} title="Hány százalék?" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-what-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Hány százalék? elmélet"
                  subtitle="Százalékláb kiszámítása, tört- és tizedes átváltás, árváltozások"
                  type="Tananyag"
                  emoji="❓"
                  onClick={() => onActivitySelect('g7-pct-what-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="g7-pct-what-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-what-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="cyan"
                  {...getTopicProgress('g7-pct-what')}
                />
              </div>
            </section>
          )}

          {/* Section 5: A százalékszámítás gyakorlása */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-gyakorlas') && (
            <section>
              <SectionHeader id="g7-sec-pct-gyakorlas" number={5} title="A százalékszámítás gyakorlása" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-practice-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Százalékszámítás elmélet"
                  subtitle="Alaptípusok, ÁFA, alapváltás, egymást követő változások"
                  type="Tananyag"
                  emoji="💡"
                  onClick={() => onActivitySelect('g7-pct-practice-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="g7-pct-practice-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-practice-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="amber"
                  {...getTopicProgress('g7-pct-practice')}
                />
              </div>
            </section>
          )}

          {/* Section 6: Összetett százalékszámítási feladatok */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-osszetett') && (
            <section>
              <SectionHeader id="g7-sec-pct-osszetett" number={6} title="Összetett százalékszámítási feladatok" color="purple" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-complex-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összetett elmélet"
                  subtitle="Többlépéses árváltozások, amortizáció, láncolt szorzók"
                  type="Tananyag"
                  emoji="🧩"
                  onClick={() => onActivitySelect('g7-pct-complex-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="g7-pct-complex-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-complex-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="purple"
                  {...getTopicProgress('g7-pct-complex')}
                />
              </div>
            </section>
          )}

          {/* Section 7: Szöveges feladatok */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-szoveges') && (
            <section>
              <SectionHeader id="g7-sec-pct-szoveges" number={7} title="Szöveges feladatok" color="teal" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-word-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szöveges elmélet"
                  subtitle="Gyakorlati problémák, pénzügy, arányok, hatékonyság"
                  type="Tananyag"
                  emoji="📝"
                  onClick={() => onActivitySelect('g7-pct-word-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="teal"
                />
                <LessonVideoCards lessonId="g7-pct-word-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-word-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-pct-word')}
                />
              </div>
            </section>
          )}

          {/* Section 8: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-pct-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-pct-osszefoglalas" number={8} title="Összefoglalás" color="slate" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-szazalekszamitas-osszefoglalas" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglaló elmélet"
                  subtitle="Hármas alapképlet, egylépéses szorzók, keverések"
                  type="Tananyag"
                  emoji="📖"
                  onClick={() => onActivitySelect('g7-pct-summary-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="slate"
                />
                <LessonVideoCards lessonId="grade-7-szazalekszamitas-osszefoglalas" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Fejezeti Kvíz"
                  subtitle="90 feladat, 30 feladat szintenként"
                  type="Kvíz"
                  emoji="🏆"
                  onClick={() => onActivitySelect('g7-pct-summary-quiz', topicId)}
                  icon={<Trophy className="w-6 h-6" />}
                  color="slate"
                  {...getTopicProgress('g7-pct-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

    if (topicId === 'g7-equations') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Egyenletmegoldási módszerek: próbálgatás és lebontogatás */}
          {(showAll || activeSubSectionId === 'g7-sec-eq-modszerek' || activeSubSectionId === 'g7-sec-pct-egyenlet-modszerek') && (
            <section>
              <SectionHeader id="g7-sec-eq-modszerek" number={1} title="Egyenletmegoldási módszerek: próbálgatás és lebontogatás" color="indigo" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-eq-methods-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Módszerek elmélet"
                  subtitle="Betűs kifejezések, lebontogatás, szisztematikus próbálgatás"
                  type="Tananyag"
                  emoji="🔍"
                  onClick={() => onActivitySelect('g7-pct-eq-methods-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="indigo"
                />
                <LessonVideoCards lessonId="g7-pct-eq-methods-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-eq-methods-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-pct-eq-methods')}
                />
              </div>
            </section>
          )}

          {/* Section 2: A mérlegelv */}
          {(showAll || activeSubSectionId === 'g7-sec-eq-merlegelv' || activeSubSectionId === 'g7-sec-pct-merlegelv') && (
            <section>
              <SectionHeader id="g7-sec-eq-merlegelv" number={2} title="A mérlegelv" color="sky" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-pct-balance-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="A mérlegelv elmélet"
                  subtitle="Mérleg modell, ekvivalens átalakítások és ellenőrzés"
                  type="Tananyag"
                  emoji="⚖️"
                  onClick={() => onActivitySelect('g7-pct-balance-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="sky"
                />
                <LessonVideoCards lessonId="g7-pct-balance-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-pct-balance-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="sky"
                  {...getTopicProgress('g7-pct-balance')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Egyenletek megoldása mérlegelvvel */}
          {(showAll || activeSubSectionId === 'g7-sec-eq-megoldas' || activeSubSectionId === 'g7-sec-pct-egyenletek-merlegelvvel') && (
            <section>
              <SectionHeader id="g7-sec-eq-megoldas" number={3} title="Egyenletek megoldása mérlegelvvel" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-egyenletek-egyenletek-megoldasa-merlegelvvel" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Egyenletek mérlegelvvel elmélet"
                  subtitle="A 7 lépéses algoritmus, zárójelek és törtek kiküszöbölése, ellenőrzés"
                  type="Tananyag"
                  emoji="🧮"
                  onClick={() => onActivitySelect('g7-eq-solve-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="violet"
                />
                <LessonVideoCards lessonId="grade-7-egyenletek-egyenletek-megoldasa-merlegelvvel" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="90 feladat, 30 feladat szintenként"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-eq-solve-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="violet"
                  {...getTopicProgress('g7-eq-solve')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Szöveges feladatok megoldása egyenlettel */}
          {(showAll || activeSubSectionId === 'g7-sec-eq-szoveges' || activeSubSectionId === 'g7-sec-pct-szoveges-egyenlettel') && (
            <section>
              <SectionHeader id="g7-sec-eq-szoveges" number={4} title="Szöveges feladatok megoldása egyenlettel" color="orange" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-egyenletek-szoveges-feladatok-megoldasa-egyenlettel" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szöveges feladatok elmélet"
                  subtitle="Az 5 lépéses modell, életkoros és számelméleti feladatok"
                  type="Tananyag"
                  emoji="💡"
                  onClick={() => onActivitySelect('g7-eq-word-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="orange"
                />
                <LessonVideoCards lessonId="grade-7-egyenletek-szoveges-feladatok-megoldasa-egyenlettel" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="90 feladat, 30 feladat szintenként"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-eq-word-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="orange"
                  {...getTopicProgress('g7-eq-word')}
                />
              </div>
            </section>
          )}

          {/* Section 5: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-eq-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-eq-osszefoglalas" number={5} title="Összefoglalás" color="slate" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-egyenletek-osszefoglalas" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglalás elmélet"
                  subtitle="VI. Egyenletek átfogó rendszerezése és módszertana"
                  type="Tananyag"
                  emoji="🏆"
                  onClick={() => onActivitySelect('g7-eq-summary-theory', topicId)}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="slate"
                />
                <LessonVideoCards lessonId="grade-7-egyenletek-osszefoglalas" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglaló Kvíz"
                  subtitle="90 feladat, 30 feladat szintenként"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-eq-summary-quiz', topicId)}
                  icon={<Target className="w-6 h-6" />}
                  color="slate"
                  {...getTopicProgress('g7-eq-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

    if (topicId === 'g7-geometry') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Egybevágó háromszögek, szerkesztések */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-egybevagosag') && (
            <section>
              <SectionHeader id="g7-sec-geom-egybevagosag" number={1} title="Egybevágó háromszögek, szerkesztések" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-egybevago-haromszogek-szerkesztesek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Egybevágó háromszögek elmélet"
                  subtitle="4 alapeset, szerkesztések és interaktív labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-congruence-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="grade-7-geometria-egybevago-haromszogek-szerkesztesek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-congruence-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-geom-congruence')}
                />
              </div>
            </section>
          )}

          {/* Section 2: Összefüggések a háromszög oldalai és szögei között */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-oldalak-szogek') && (
            <section>
              <SectionHeader id="g7-sec-geom-oldalak-szogek" number={2} title="Összefüggések a háromszög oldalai és szögei között" color="indigo" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-osszefuggesek-a-haromszog-oldalai-es-szogei-kozott" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Oldalak és szögek elmélet"
                  subtitle="Háromszög-egyenlőtlenség, szemközti szögek, belső és külső szögek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-sides-angles-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="indigo"
                />
                <LessonVideoCards lessonId="grade-7-geometria-osszefuggesek-a-haromszog-oldalai-es-szogei-kozott" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-sides-angles-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="violet"
                  {...getTopicProgress('g7-geom-triangle-inequality')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Sokszögek szögei és átlói */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-sokszogek-szogei-atloi') && (
            <section>
              <SectionHeader id="g7-sec-geom-sokszogek-szogei-atloi" number={3} title="Sokszögek szögei és átlói" color="purple" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-sokszogek-szogei-es-atloi" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Sokszögek elmélet"
                  subtitle="Átlók száma, háromszögekre bontás, belső és külső szögek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-polygons-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="purple"
                />
                <LessonVideoCards lessonId="grade-7-geometria-sokszogek-szogei-es-atloi" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-polygons-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="violet"
                  {...getTopicProgress('g7-geom-polygons')}
                />
              </div>
            </section>
          )}

          {/* Section 4: A terület és a térfogat mértékegységei */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-mertekegysegek') && (
            <section>
              <SectionHeader id="g7-sec-geom-mertekegysegek" number={4} title="A terület és a térfogat mértékegységei" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-a-terulet-es-a-terfogat-mertekegysegei" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Mértékegységek elmélet"
                  subtitle="Terület- és térfogatváltások, ár, ha és liter kapcsolatok"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-units-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="grade-7-geometria-a-terulet-es-a-terfogat-mertekegysegei" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-units-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="blue"
                  {...getTopicProgress('g7-geom-units')}
                />
              </div>
            </section>
          )}

          {/* Section 5: A paralelogramma területe */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-paralelogramma-terulet') && (
            <section>
              <SectionHeader id="g7-sec-geom-paralelogramma-terulet" number={5} title="A paralelogramma területe" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-a-paralelogramma-terulete" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Paralelogramma elmélet"
                  subtitle="Alap × magasság, átlók képlete és átdarabolás"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-parallelogram-area-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="emerald"
                />
                <LessonVideoCards lessonId="grade-7-geometria-a-paralelogramma-terulete" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-parallelogram-area-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-geom-parallelogram-area')}
                />
              </div>
            </section>
          )}

          {/* Section 6: A háromszög területe */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-haromszog-terulet') && (
            <section>
              <SectionHeader id="g7-sec-geom-haromszog-terulet" number={6} title="A háromszög területe" color="teal" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-a-haromszog-terulete" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Háromszög elmélet"
                  subtitle="Alap × magasság / 2, derékszögű esetek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-triangle-area-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="teal"
                />
                <LessonVideoCards lessonId="grade-7-geometria-a-haromszog-terulete" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-triangle-area-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="emerald"
                  {...getTopicProgress('g7-geom-triangle-area')}
                />
              </div>
            </section>
          )}

          {/* Section 7: A trapéz területe */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-trapez-terulet') && (
            <section>
              <SectionHeader id="g7-sec-geom-trapez-terulet" number={7} title="A trapéz területe" color="green" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-a-trapez-terulete" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Trapéz elmélet"
                  subtitle="Középvonal, magasság és bizonyítás"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-trapezoid-area-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="green"
                />
                <LessonVideoCards lessonId="grade-7-geometria-a-trapez-terulete" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-trapezoid-area-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="emerald"
                  {...getTopicProgress('g7-geom-trapezoid-area')}
                />
              </div>
            </section>
          )}

          {/* Section 8: A deltoid területe */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-deltoid-terulet') && (
            <section>
              <SectionHeader id="g7-sec-geom-deltoid-terulet" number={8} title="A deltoid területe" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-a-deltoid-terulete" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Deltoid elmélet"
                  subtitle="Átlók szorzata per kettő, bizonyítás"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-deltoid-area-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="grade-7-geometria-a-deltoid-terulete" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-deltoid-area-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="yellow"
                  {...getTopicProgress('g7-geom-deltoid-area')}
                />
              </div>
            </section>
          )}

          {/* Section 9: A hasáb felszíne és térfogata */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-hasab-felszin-terfogat') && (
            <section>
              <SectionHeader id="g7-sec-geom-hasab-felszin-terfogat" number={9} title="A hasáb felszíne és térfogata" color="orange" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-a-hasab-felszine-es-terfogata" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Hasáb elmélet"
                  subtitle="Felszín, térfogat, testek hálója"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-prism-surface-volume-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="orange"
                />
                <LessonVideoCards lessonId="grade-7-geometria-a-hasab-felszine-es-terfogata" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-prism-surface-volume-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="amber"
                  {...getTopicProgress('g7-geom-prism-surface-volume')}
                />
              </div>
            </section>
          )}

          {/* Section 10: Testek térben és síkban */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-testek-terben-sikban') && (
            <section>
              <SectionHeader id="g7-sec-geom-testek-terben-sikban" number={10} title="Testek térben és síkban" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-testek-terben-es-sikban" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Testek elmélet"
                  subtitle="Hálók, nézetek, Euler-tétel"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-solids-space-plane-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="grade-7-geometria-testek-terben-es-sikban" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geom-solids-space-plane-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="pink"
                  {...getTopicProgress('g7-geom-solids-space-plane')}
                />
              </div>
            </section>
          )}

          {/* Section 11: Szabadulószoba */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-szabaduloszoba') && (
            <section>
              <SectionHeader id="g7-sec-geom-szabaduloszoba" number={11} title="Szabadulószoba" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-szabaduloszoba" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Szabadulószoba elmélet"
                  subtitle="Rejtvények és kódfejtési útmutató"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geom-escape-room-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="violet"
                />
                <LessonVideoCards lessonId="grade-7-geometria-szabaduloszoba" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Geometriai Szabadulószoba"
                  subtitle="Interaktív kódfejtés és geometriai feladványok"
                  type="Kvíz"
                  emoji="🔐"
                  onClick={() => onActivitySelect('g7-geom-escape-room-quiz', 'g7-geometry')}
                  icon={<Sparkles className="w-6 h-6" />}
                  color="purple"
                  {...getTopicProgress('g7-geom-escape-room')}
                />
              </div>
            </section>
          )}

          {/* Section 12: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-geom-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-geom-osszefoglalas" number={12} title="Összefoglalás" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-geometria-osszefoglalas" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglaló elmélet"
                  subtitle="Képlettár, síkidomok és hasábok"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-geometry-summary-theory', 'g7-geometry')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="grade-7-geometria-osszefoglalas" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-geometry-summary-quiz', 'g7-geometry')}
                  icon={<Target className="w-6 h-6" />}
                  color="pink"
                  {...getTopicProgress('g7-geom-summary')}
                />
              </div>
            </section>
          )}
          {/* VII. Geometria vége */}
        </div>
      );
    }

    if (topicId === 'g7-stats') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Két halmaz közötti hozzárendelések */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-halmazok-hozzarendeles') && (
            <section>
              <SectionHeader id="g7-sec-stats-halmazok-hozzarendeles" number={1} title="Két halmaz közötti hozzárendelések" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-ket-halmaz-kozotti-hozzarendelesek" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Hozzárendelések tananyag"
                  subtitle="Halmazok, nyíldiagramok és a függvény fogalma"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-relations-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-ket-halmaz-kozotti-hozzarendelesek" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-relations-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="blue"
                  {...getTopicProgress('g7-stats-relations')}
                />
              </div>
            </section>
          )}

          {/* Section 2: A hozzárendelések megadási módjai */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-megadasi-modok') && (
            <section>
              <SectionHeader id="g7-sec-stats-megadasi-modok" number={2} title="A hozzárendelések megadási módjai" color="indigo" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-a-hozzarendelesek-megadasi-modjai" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Megadási módok tananyag"
                  subtitle="Szöveg, képlet, táblázat, számpárok és grafikon"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-rep-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="indigo"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-a-hozzarendelesek-megadasi-modjai" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-rep-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-stats-rep')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Olvassunk a grafikonról! */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-olvassunk-grafikonrol') && (
            <section>
              <SectionHeader id="g7-sec-stats-olvassunk-grafikonrol" number={3} title="Olvassunk a grafikonról!" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-olvassunk-a-grafikonrol" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Grafikonolvasás tananyag"
                  subtitle="Tengelyek, értékek leolvasása, növekedés és szélsőértékek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-graph-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-olvassunk-a-grafikonrol" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-graph-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="cyan"
                  {...getTopicProgress('g7-stats-graph')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Átlag, módusz, medián */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-atlag-modusz-median') && (
            <section>
              <SectionHeader id="g7-sec-stats-atlag-modusz-median" number={4} title="Átlag, módusz, medián" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-atlag-modusz-median" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Átlag, módusz, medián tananyag"
                  subtitle="Középértékek, rendezett minta mediánja és szóródási terjedelem"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-central-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="emerald"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-atlag-modusz-median" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-central-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="emerald"
                  {...getTopicProgress('g7-stats-central')}
                />
              </div>
            </section>
          )}

          {/* Section 5: Gyakoriság, relatív gyakoriság */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-gyakorisag-relativ') && (
            <section>
              <SectionHeader id="g7-sec-stats-gyakorisag-relativ" number={5} title="Gyakoriság, relatív gyakoriság" color="teal" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-gyakorisag-relativ-gyakorisag" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakoriság és relatív gyakoriság"
                  subtitle="Gyakorisági táblázatok, tört és százalékos alak, kördiagram"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-freq-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="teal"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-gyakorisag-relativ-gyakorisag" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-freq-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-stats-freq')}
                />
              </div>
            </section>
          )}

          {/* Section 6: Valószínűség */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-valoszinuseg') && (
            <section>
              <SectionHeader id="g7-sec-stats-valoszinuseg" number={6} title="Valószínűség" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-valoszinuseg" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Valószínűségszámítás alapjai"
                  subtitle="Klasszikus modell, események, kocka- és érmedobások"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-prob-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-valoszinuseg" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-prob-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="amber"
                  {...getTopicProgress('g7-stats-prob')}
                />
              </div>
            </section>
          )}

          {/* Section 7: Tippelj, kísérletezz, ellenőrizz! */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-tippelj-kiserletezz') && (
            <section>
              <SectionHeader id="g7-sec-stats-tippelj-kiserletezz" number={7} title="Tippelj, kísérletezz, ellenőrizz!" color="orange" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-tippelj-kiserletezz-ellenorizz" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Kísérleti statisztika"
                  subtitle="A nagy számok törvénye, relatív gyakoriság és kísérletek"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-exp-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="orange"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-tippelj-kiserletezz-ellenorizz" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-exp-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="orange"
                  {...getTopicProgress('g7-stats-exp')}
                />
              </div>
            </section>
          )}

          {/* Section 8: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-stats-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-stats-osszefoglalas" number={8} title="Összefoglalás" color="slate" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-osszefoglalas" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglaló elmélet"
                  subtitle="A fejezet fogalmainak és képleteinek áttekintése"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-stats-summary-theory', 'g7-stats')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="slate"
                />
                <LessonVideoCards lessonId="grade-7-hozzarendelesek-statisztika-osszefoglalas" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Összefoglaló Kvíz"
                  subtitle="30 feladat ábrákkal, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-stats-summary-quiz', 'g7-stats')}
                  icon={<Target className="w-6 h-6" />}
                  color="slate"
                  {...getTopicProgress('g7-stats-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

    if (topicId === 'g7-other') {
      return (
        <div className="py-2">
          <MaterialGallery
            grade={7}
            onView={onMaterialSelect || (() => {})}
            initialMaterialId={typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('material') : null}
          />
        </div>
      );
    }

    if (topicId === 'g7-logic') {
      const showAll = !activeSubSectionId;
      return (
        <div className="flex flex-col gap-10 py-6">
          {/* Section 1: Számold össze! */}
          {(showAll || activeSubSectionId === 'g7-sec-szamold-ossze') && (
            <section>
              <SectionHeader id="g7-sec-szamold-ossze" number={1} title="Számold össze!" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-count-it-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Számold össze! elmélet"
                  subtitle="Leszámlálás, fa-diagram, skatulya-elv és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-logic-count-it-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="g7-logic-count-it-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-count-it-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-logic-count-it')}
                />
              </div>
            </section>
          )}

          {/* Section 2: Rendezd sorba! */}
          {(showAll || activeSubSectionId === 'g7-sec-rendezd-sorba') && (
            <section>
              <SectionHeader id="g7-sec-rendezd-sorba" number={2} title="Rendezd sorba!" color="violet" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-order-it-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Rendezd sorba! elmélet"
                  subtitle="Sorrendek, permutációk, faktoriális és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-logic-order-it-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="violet"
                />
                <LessonVideoCards lessonId="g7-logic-order-it-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-order-it-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="purple"
                  {...getTopicProgress('g7-logic-order-it')}
                />
              </div>
            </section>
          )}

          {/* Section 3: Hány eset van? */}
          {(showAll || activeSubSectionId === 'g7-sec-hany-eset-van') && (
            <section>
              <SectionHeader id="g7-sec-hany-eset-van" number={3} title="Hány eset van?" color="blue" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-how-many-cases-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Hány eset van? elmélet"
                  subtitle="Összeadás, szorzás, fa-diagram, visszatevés és labor"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-logic-how-many-cases-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="blue"
                />
                <LessonVideoCards lessonId="g7-logic-how-many-cases-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-how-many-cases-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-logic-how-many-cases')}
                />
              </div>
            </section>
          )}

          {/* Section 4: Gráfok */}
          {(showAll || activeSubSectionId === 'g7-sec-grafok') && (
            <section>
              <SectionHeader id="g7-sec-grafok" number={4} title="Gráfok" color="emerald" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-graphs-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Gráfok elmélet"
                  subtitle="Csúcsok, élek, fokszámtétel, egyszerű és teljes gráfok, fák"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-logic-graphs-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="emerald"
                />
                <LessonVideoCards lessonId="g7-logic-graphs-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-graphs-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-logic-graphs')}
                />
              </div>
            </section>
          )}

          {/* Section 5: Igazold! Cáfold! */}
          {(showAll || activeSubSectionId === 'g7-sec-igazold-cafold') && (
            <section>
              <SectionHeader id="g7-sec-igazold-cafold" number={5} title="Igazold! Cáfold!" color="cyan" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-proofs-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Igazold! Cáfold! elmélet"
                  subtitle="Kijelentések, tagadás, bizonyítások, ellenpéldák és skatulya-elv"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-logic-proofs-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="cyan"
                />
                <LessonVideoCards lessonId="g7-logic-proofs-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-proofs-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="teal"
                  {...getTopicProgress('g7-logic-proofs')}
                />
              </div>
            </section>
          )}

          {/* Section 6: Matematikai játékok */}
          {(showAll || activeSubSectionId === 'g7-sec-matematikai-jatekok') && (
            <section>
              <SectionHeader id="g7-sec-matematikai-jatekok" number={6} title="Matematikai játékok" color="amber" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-games-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Matematikai játékok elmélet"
                  subtitle="Nyerő stratégiák, 21-es játék, szimmetria-elv és Nim"
                  type="Tananyag"
                  emoji="📘"
                  onClick={() => onActivitySelect('g7-logic-games-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="amber"
                />
                <LessonVideoCards lessonId="g7-logic-games-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Gyakorló Kvíz"
                  subtitle="30 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-games-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-logic-games')}
                />
              </div>
            </section>
          )}

          {/* Section 7: Összefoglalás */}
          {(showAll || activeSubSectionId === 'g7-sec-osszefoglalas') && (
            <section>
              <SectionHeader id="g7-sec-osszefoglalas" number={7} title="Összefoglalás" color="rose" />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <LessonVideoCards lessonId="g7-logic-summary-theory-doc" kind="magyarazo" comingSoon />
                <ActivityPlaceholder
                  title="Fejezeti Összefoglaló elmélet"
                  subtitle="I. Gondolkodjunk! fejezet 6 témakörének átfogó szintézise"
                  type="Tananyag"
                  emoji="🏆"
                  onClick={() => onActivitySelect('g7-logic-summary-theory', 'g7-logic')}
                  icon={<BookOpen className="w-6 h-6" />}
                  color="rose"
                />
                <LessonVideoCards lessonId="g7-logic-summary-theory-doc" kind="gyakorlo" comingSoon />
                <ActivityPlaceholder
                  title="Fejezeti Záróteszt Kvíz"
                  subtitle="90 feladat, 3 nehézségi szint"
                  type="Kvíz"
                  emoji="🎯"
                  onClick={() => onActivitySelect('g7-logic-summary-quiz', 'g7-logic')}
                  icon={<Target className="w-6 h-6" />}
                  color="indigo"
                  {...getTopicProgress('g7-logic-summary')}
                />
              </div>
            </section>
          )}
        </div>
      );
    }

  return (
    <div className="py-2">
      <div className="mb-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-blue-500" />
        <p className="text-sm font-medium text-blue-700 italic">Ehhez a témakörhöz jelenleg a tankönyvi anyagok érhetőek el.</p>
      </div>
      <MaterialGallery
        grade={7}
        onView={onMaterialSelect || (() => {})}
      />
    </div>
  );
};

export default Grade7View;
