import React from 'react';
import { GradeViewProps } from './types';
import { SectionHeader } from '@/components/math/shared/SectionHeader';
import { ActivityPlaceholder } from '@/components/math/shared/ActivityPlaceholder';
import { LessonVideoCards } from '@/components/video/LessonVideos';
import { MaterialGallery } from '@/components/math/shared/MaterialGallery';
import { useQuizProgress } from '@/hooks/useQuizProgress';
import {
  Activity,
  Binary,
  BookOpen,
  Boxes,
  Brain,
  Building2,
  Calculator,
  Circle,
  Clock,
  Compass,
  Divide,
  Lock,
  Network,
  Scale,
  Shapes,
  Share2,
  Shuffle,
  Split,
  Target,
  TrendingUp,
  Trophy,
  Users
} from 'lucide-react';

export const Grade11View: React.FC<GradeViewProps> = ({
  topicId,
  selectedGrade,
  activeSubSectionId,
  onActivitySelect,
  onMaterialSelect,
}) => {
  const { getTopicProgress } = useQuizProgress();

  // Topic I: Trigonometria
  if (topicId === 'g11-trigonometria') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Hegyesszög tangense */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-hegyesszog-tangense') && (
          <section>
            <SectionHeader id="g11-sec-trig-hegyesszog-tangense" number={1} title="Hegyesszög tangense" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-hegyesszog-tangense" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hegyesszög tangense Tananyag"
                subtitle="A tangens fogalma, víztorony-magasság 30 m-ről, hasonló derékszögű háromszögek, tankönyvi táblázat, hiányzó befogók"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-tangens-fogalma-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-hegyesszog-tangense" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: tg α definíciója, befogók aránya, hiányzó oldalak, árnyék- és lejtőfeladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-tangens-fogalma-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-trig-tangens-fogalma-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Számolás szögek tangensével */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-szamolas-tangenssel') && (
          <section>
            <SectionHeader id="g11-sec-trig-szamolas-tangenssel" number={2} title="Számolás szögek tangensével" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-szamolas-szogek-tangensevel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számolás tangenssel Tananyag"
                subtitle="tan és tan⁻¹ a számológépen, DEG mód, fok–perc átváltás, mérési pontosság, lejtők %-ban, interpoláció"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-tangens-szamolas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-szamolas-szogek-tangensevel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: számológépes tangens és szög, hibahatárok, meredekség, RAD-csapda, lineáris interpoláció"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-tangens-szamolas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-trig-tangens-szamolas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Hegyesszög szinusza, koszinusza */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-szinusz-koszinusz') && (
          <section>
            <SectionHeader id="g11-sec-trig-szinusz-koszinusz" number={3} title="Hegyesszög szinusza, koszinusza" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-hegyesszog-szinusza-koszinusza" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hegyesszög szinusza, koszinusza Tananyag"
                subtitle="Szinusz és koszinusz definíciója, számológép (sin⁻¹, cos⁻¹, DEG csapda), turistaút, téglalap átlója, egyenlő szárú háromszög"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-szinusz-koszinusz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-hegyesszog-szinusza-koszinusza" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: definíciók, hiányzó befogók és szögek, palló, létra, egyenlő szárú háromszög magasságai"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-szinusz-koszinusz-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-trig-szinusz-koszinusz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: A szögfüggvények tulajdonságai */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-tulajdonsagok') && (
          <section>
            <SectionHeader id="g11-sec-trig-tulajdonsagok" number={4} title="A szögfüggvények tulajdonságai" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-a-szogfuggvenyek-tulajdonsagai" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A szögfüggvények tulajdonságai Tananyag"
                subtitle="Nevezetes szögek (30°, 45°, 60°) pontos értékei, pótszögek, tg α = sin α / cos α, sin²α + cos²α = 1"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-tulajdonsagok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-a-szogfuggvenyek-tulajdonsagai" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: nevezetes értékek, azonosságok, Montserrat-felvonó, siklóernyő, Budavári Sikló, épületmagasság"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-tulajdonsagok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g11-trig-tulajdonsagok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Hosszúságok és szögek kiszámítása */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-hosszusagok-szogek') && (
          <section>
            <SectionHeader id="g11-sec-trig-hosszusagok-szogek" number={5} title="Hosszúságok és szögek kiszámítása" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-hosszusagok-es-szogek-kiszamitasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hosszúságok és szögek Tananyag"
                subtitle="Derékszögű háromszögek keresése és megoldása síkidomokban és gyakorlati feladatokban – szinusz, koszinusz, tangens, kotangens"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-derekszogu-megoldas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-hosszusagok-es-szogek-kiszamitasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: szögfüggvények, kidolgozott feladatok, daru, Szabadság-szobor, kotangens"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-derekszogu-megoldas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-trig-derekszogu-megoldas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Új területképlet */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-uj-teruletkeplet') && (
          <section>
            <SectionHeader id="g11-sec-trig-uj-teruletkeplet" number={6} title="Új területképlet" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-uj-teruletkeplet" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Új területképlet Tananyag"
                subtitle="A háromszög és a paralelogramma területe két oldalból és a közbezárt szög szinuszából – T = ab·sin γ / 2"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-teruletkeplet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-uj-teruletkeplet" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: területképlet, víztározó, húr és körcikk, deltoid, visszafelé számolás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-teruletkeplet-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-trig-teruletkeplet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Ráadás – Milyen magas a torony? */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-milyen-magas-a-torony') && (
          <section>
            <SectionHeader id="g11-sec-trig-milyen-magas-a-torony" number={7} title="Ráadás – Milyen magas a torony?" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-milyen-magas-a-torony" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Milyen magas a torony? Tananyag"
                subtitle="Megközelíthetetlen talppontú torony magassága két mérésből – derékszögű háromszögek a térben"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-torony-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-milyen-magas-a-torony" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: toronymérés, LED-lámpák, háztető, kocka és tetraéder"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-torony-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g11-trig-torony-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: A tompaszög és a derékszög szinusza */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-tompaszog-szinusz') && (
          <section>
            <SectionHeader id="g11-sec-trig-tompaszog-szinusz" number={8} title="A tompaszög és a derékszög szinusza" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-a-tompaszog-es-a-derekszog-szinusza" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A tompaszög szinusza Tananyag"
                subtitle="sin γ = sin(180° − γ), sin 90° = 1: a T = ab·sin γ/2 területképlet minden háromszögre"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-tompaszog-szinusz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-a-tompaszog-es-a-derekszog-szinusza" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: területszámítás, szög visszakeresése a területből, két megoldás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-tompaszog-szinusz-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g11-trig-tompaszog-szinusz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: A szinusztétel */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-szinusztetel') && (
          <section>
            <SectionHeader id="g11-sec-trig-szinusztetel" number={9} title="A szinusztétel" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-a-szinusztetel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A szinusztétel Tananyag"
                subtitle="a / b = sin α / sin β – a pozsonyi Új Híd kábelétől a hajó távolságáig"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-szinusztetel-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-a-szinusztetel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: a tétel, bizonyítása és alkalmazása oldalak kiszámítására"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-szinusztetel-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="red"
                {...getTopicProgress('g11-trig-szinusztetel-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Alkalmazások */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-alkalmazasok') && (
          <section>
            <SectionHeader id="g11-sec-trig-alkalmazasok" number={10} title="Alkalmazások" color="orange" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-alkalmazasok-szinusztetel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A szinusztétel alkalmazásai Tananyag"
                subtitle="Repülőgép, hegycsúcs, ferde torony – és amikor két háromszög is megfelel"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-alkalmazasok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="orange"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-alkalmazasok-szinusztetel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: távolság- és magasságmérés, 0, 1 vagy 2 megoldás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-alkalmazasok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g11-trig-alkalmazasok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: A tompaszög és a derékszög koszinusza */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-tompaszog-koszinusz') && (
          <section>
            <SectionHeader id="g11-sec-trig-tompaszog-koszinusz" number={11} title="A tompaszög és a derékszög koszinusza" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-a-tompaszog-es-a-derekszog-koszinusza" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A tompaszög koszinusza Tananyag"
                subtitle="Egységkör, a koszinusz előjele, cos(180° − α) = −cos α, cos 90° = 0"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-tompaszog-koszinusz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-a-tompaszog-es-a-derekszog-koszinusza" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: egységkör, kiegészítő szögek, cos⁻¹, egyenlő szárú háromszögek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-tompaszog-koszinusz-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-trig-tompaszog-koszinusz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: A koszinusztétel */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-koszinusztetel') && (
          <section>
            <SectionHeader id="g11-sec-trig-koszinusztetel" number={12} title="A koszinusztétel" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-a-koszinusztetel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A koszinusztétel Tananyag"
                subtitle="c² = a² + b² − 2ab·cos γ – a Pitagorasz-tétel általánosítása; Bécs–Zágráb távolsága"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-koszinusztetel-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-a-koszinusztetel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: harmadik oldal, szögek három oldalból, paralelogramma átlói"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-koszinusztetel-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g11-trig-koszinusztetel-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Sokszögek és szögfüggvények */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-sokszogek-szogfuggvenyek') && (
          <section>
            <SectionHeader id="g11-sec-trig-sokszogek-szogfuggvenyek" number={13} title="Sokszögek és szögfüggvények" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-sokszogek-es-szogfuggvenyek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Sokszögek és szögfüggvények Tananyag"
                subtitle="Sokszögek felbontása háromszögekre, térképes feladatok és a tompaszög tangense"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-sokszogek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-sokszogek-es-szogfuggvenyek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: tg tompaszögre, töltés és háromszög felbontása, Pécs–Budapest–Győr"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-sokszogek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-trig-sokszogek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 14: A kör és a szabályos sokszögek */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-kor-szabalyos-sokszogek') && (
          <section>
            <SectionHeader id="g11-sec-trig-kor-szabalyos-sokszogek" number={14} title="A kör és a szabályos sokszögek" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-a-kor-es-a-szabalyos-sokszogek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A kör és a szabályos sokszögek Tananyag"
                subtitle="Dísztárcsa, érme, terítő, cső: szabályos sokszögek oldala és területe, körív, körcikk, körszelet"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-szabalyos-sokszogek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-a-kor-es-a-szabalyos-sokszogek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: szabályos n-szög, körív, körcikk, körszelet"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-szabalyos-sokszogek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-trig-szabalyos-sokszogek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 15: Csoportverseny */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-csoportverseny') && (
          <section>
            <SectionHeader id="g11-sec-trig-csoportverseny" number={15} title="Csoportverseny" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-csoportverseny" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Csoportverseny Tananyag"
                subtitle="Csapatverseny a trigonometria eszközeivel: 5 feladat, 5 betű, egy végeredmény"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-csoportverseny-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-csoportverseny" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: versenyfeladatok, eszköztár, stratégia"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-csoportverseny-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g11-trig-csoportverseny-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 16: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g11-sec-trig-tudasproba') && (
          <section>
            <SectionHeader id="g11-sec-trig-tudasproba" number={16} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-trigonometria-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="A trigonometria fejezet összefoglalása: gyakorló feladatok, két tudáspróba, érettségi feladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-trig-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-trigonometria-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat (szintenként 30) a teljes trigonometria fejezetből"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-trig-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-trig-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic II: Kombinatorika, gráfok
  if (topicId === 'g11-kombinatorika-grafok') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Jelszavak */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-jelszavak') && (
          <section>
            <SectionHeader id="g11-sec-comb-jelszavak" number={1} title="Jelszavak" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-jelszavak" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Jelszavak Tananyag"
                subtitle="Rekeszes összeszámlálás és szorzási szabály: jelszavak, PIN-kódok, négyjegyű számok ismétléssel és ismétlés nélkül"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-jelszavak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-jelszavak" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: rekeszek, ismétlés, megkötések (első jegy nem 0, rögzített jegy)"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-jelszavak-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g11-comb-jelszavak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Sorba rendezés */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-sorba-rendezes') && (
          <section>
            <SectionHeader id="g11-sec-comb-sorba-rendezes" number={2} title="Sorba rendezés" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-sorba-rendezes" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Sorba rendezés Tananyag"
                subtitle="Faktoriális és sorrendek megkötésekkel: rögzített helyek, egymás mellé kerülő és nem kerülő elemek, körbe rendezés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-sorba-rendezes-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-sorba-rendezes" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: n!, blokkos és komplementer számolás, számjegykártyák"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-sorba-rendezes-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g11-comb-sorba-rendezes-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Amikor nem számít a kiválasztás sorrendje */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-nem-szamit-sorrend') && (
          <section>
            <SectionHeader id="g11-sec-comb-nem-szamit-sorrend" number={3} title="Amikor nem számít a kiválasztás sorrendje" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-amikor-nem-szamit-a-kivalasztas-sorrendje" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Kiválasztás sorrend nélkül Tananyag"
                subtitle="Részhalmazok száma: sorban kiválasztunk, majd osztunk k!-sal – az „n alatt a k” szám"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-kombinacio-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-amikor-nem-szamit-a-kivalasztas-sorrendje" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: részhalmazok, mérkőzések, kézfogások, lift, nyereménysorsolás, lottó"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-kombinacio-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-comb-kombinacio-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Binomiális együtthatók */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-binomialis-egyutthatok') && (
          <section>
            <SectionHeader id="g11-sec-comb-binomialis-egyutthatok" number={4} title="Binomiális együtthatók" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-binomialis-egyutthatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Binomiális együtthatók Tananyag"
                subtitle="Az n alatt a k jelentése, kiszámítása és szimmetriája – sálminták, kártyák, részhalmazok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-binomialis-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-binomialis-egyutthatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: (n alatt k) értéke, szimmetria, tankönyvi alkalmazások"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-binomialis-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-comb-binomialis-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-gyakorlas-1') && (
          <section>
            <SectionHeader id="g11-sec-comb-gyakorlas-1" number={5} title="Gyakorlás" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-gyakorlas-kombinatorika-1" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – kombinatorika Tananyag"
                subtitle="Lottó, zsűri, autók, jutalmak, szókiolvasás: az összeszámlálás alapesetei egy helyen"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-gyakorlas-elso-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-gyakorlas-kombinatorika-1" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes feladat 3 szinten az 1–5. lecke anyagából"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-gyakorlas-elso-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-comb-gyakorlas-elso-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Esetszétválasztás */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-esetszetvalasztas') && (
          <section>
            <SectionHeader id="g11-sec-comb-esetszetvalasztas" number={6} title="Esetszétválasztás" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-esetszetvalasztas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Esetszétválasztás Tananyag"
                subtitle="Bontsd egymást kizáró esetekre, számold meg külön, add össze! – jutalmak, bástyák, zászlók, kockadobások"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-esetszetvalasztas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-esetszetvalasztas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: esetszétválasztás, komplementer, érettségi feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-esetszetvalasztas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-comb-esetszetvalasztas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-gyakorlas-2') && (
          <section>
            <SectionHeader id="g11-sec-comb-gyakorlas-2" number={7} title="Gyakorlás" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-gyakorlas-kombinatorika-2" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Összeszámlálási ötletek Tananyag"
                subtitle="Zászlók, kitűzők, szökőkutak, ülésrendek: lépések, esetek, komplementer – és a kétszer számolt esetek csapdája"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-gyakorlas-masodik-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-gyakorlas-kombinatorika-2" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: alapmodellek, érettségi feladatok, komplementer, hibakeresés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-gyakorlas-masodik-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g11-comb-gyakorlas-masodik-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Gráfok jellemzői */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-grafok-jellemzoi') && (
          <section>
            <SectionHeader id="g11-sec-comb-grafok-jellemzoi" number={8} title="Gráfok jellemzői" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-grafok-jellemzoi" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gráfok jellemzői Tananyag"
                subtitle="Harry Beck metrótérképétől az ismeretségi hálókig: csúcsok, élek, fokszámok, hurokél – interaktív gráfszerkesztő"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-grafok-jellemzoi-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-grafok-jellemzoi" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: fogalmak, fokszám és élszám, létezik-e ilyen gráf?"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-grafok-jellemzoi-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-comb-grafok-jellemzoi-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Kombinatorika és gráfok */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-kombinatorika-es-grafok') && (
          <section>
            <SectionHeader id="g11-sec-comb-kombinatorika-es-grafok" number={9} title="Kombinatorika és gráfok" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-kombinatorika-es-grafok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Kombinatorika és gráfok Tananyag"
                subtitle="Hány mérkőzés van még hátra? Teljes gráf, a fokszámok összege, kiválasztás csúcsok vagy élek közül"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-kombinatorika-grafok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-kombinatorika-es-grafok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: teljes gráf, fokszámtétel, érettségi gráfos összeszámlálások"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-kombinatorika-grafok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g11-comb-kombinatorika-grafok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g11-sec-comb-tudasproba') && (
          <section>
            <SectionHeader id="g11-sec-comb-tudasproba" number={10} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="A kombinatorika és gráfok fejezet összefoglalása: modellválasztás, kiválasztások, fokszámok – érettségi feladatok és két tudáspróba"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-comb-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-kombinatorika-grafok-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat (szintenként 30) a teljes fejezetből: jelszavak, sorrendek, kiválasztás, esetszétválasztás, gráfok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-comb-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-comb-tudasproba-quiz')}
              />
            </div>
          </section>
        )}

      </div>
    );
  }

  // Topic III: Hatvány, gyök, logaritmus
  if (topicId === 'g11-hatvany-gyok-logaritmus') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Hatványozás – ismétlés */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-hatvanyozas-ismetles') && (
          <section>
            <SectionHeader id="g11-sec-exp-hatvanyozas-ismetles" number={1} title="Hatványozás – ismétlés" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-hatvanyozas-ismetles" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hatványozás – ismétlés Tananyag"
                subtitle="Egész kitevőjű hatványok, hatványazonosságok, 2 és 3 hatványai – fejtsd meg a szabadulószoba kódját!"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-hatvanyozas-ismetles-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-hatvanyozas-ismetles" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: negatív és nulla kitevő, azonosságok, átírás 2 hatványaira, összehasonlítás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-hatvanyozas-ismetles-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g11-exp-hatvanyozas-ismetles-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Számok n-edik gyöke */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-szamok-n-edik-gyoke') && (
          <section>
            <SectionHeader id="g11-sec-exp-szamok-n-edik-gyoke" number={2} title="Számok n-edik gyöke" color="orange" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-szamok-n-edik-gyoke" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számok n-edik gyöke Tananyag"
                subtitle="Páros és páratlan gyökkitevő, kocka éle, gömb sugara, átlagos évi népességváltozás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-n-edik-gyok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="orange"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-szamok-n-edik-gyoke" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: gyökvonás definíció alapján, páros/páratlan kitevő, kocka, gömb, növekedési ráta"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-n-edik-gyok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g11-exp-n-edik-gyok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Racionális számok a kitevőben I. */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-racionalis-szamok-1') && (
          <section>
            <SectionHeader id="g11-sec-exp-racionalis-szamok-1" number={3} title="Racionális számok a kitevőben I." color="yellow" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-racionalis-szamok-kitevoben-1" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Racionális kitevő I. Tananyag"
                subtitle="Az 1/n kitevő: a¹⁄ⁿ = ⁿ√a – népesség, tavirózsák, félhangok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-tortkitevo-elso-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="yellow"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-racionalis-szamok-kitevoben-1" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: 1/n kitevő, gyökök fejben, növekedési modellek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-tortkitevo-elso-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="yellow"
                {...getTopicProgress('g11-exp-tortkitevo-elso-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Racionális számok a kitevőben II. */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-racionalis-szamok-2') && (
          <section>
            <SectionHeader id="g11-sec-exp-racionalis-szamok-2" number={4} title="Racionális számok a kitevőben II." color="lime" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-racionalis-szamok-kitevoben-2" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Racionális kitevő II. Tananyag"
                subtitle="A p/q és a negatív törtkitevő, a hatványozás azonosságai"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-tortkitevo-masodik-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="lime"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-racionalis-szamok-kitevoben-2" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: törtkitevő, reciprok, azonosságok, kisebb gyökkitevő"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-tortkitevo-masodik-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="lime"
                {...getTopicProgress('g11-exp-tortkitevo-masodik-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-gyakorlas-1') && (
          <section>
            <SectionHeader id="g11-sec-exp-gyakorlas-1" number={5} title="Gyakorlás" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-hatvany-gyok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – hatvány és gyök Tananyag"
                subtitle="Hatvány és gyök összefoglalása: összehasonlítás, 2 hatványai, kitevő-helyettesítés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-hatvany-gyok-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-hatvany-gyok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes feladat 3 szinten a hatványokról és gyökökről"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-hatvany-gyok-gyakorlas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-exp-hatvany-gyok-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Pénzügyi számítások */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-penzugyi-szamitasok') && (
          <section>
            <SectionHeader id="g11-sec-exp-penzugyi-szamitasok" number={6} title="Pénzügyi számítások" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-penzugyi-szamitasok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Pénzügyi számítások Tananyag"
                subtitle="Kamatos kamat, értékcsökkenés és kamatadó: mennyi lesz a pénzünk, mekkora kamatláb kell, hány év alatt duplázódik?"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-penzugyek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-penzugyi-szamitasok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: kamatos kamat, kamatláb gyökvonással, futamidő próbálgatással, értékcsökkenés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-penzugyek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-exp-penzugyek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Exponenciális függvények */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-fuggvenyek') && (
          <section>
            <SectionHeader id="g11-sec-exp-fuggvenyek" number={7} title="Exponenciális függvények" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-exponencialis-fuggvenyek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Exponenciális függvények Tananyag"
                subtitle="Az x ↦ aˣ függvény: grafikon, értékkészlet, monotonitás – növekvő, ha a > 1, csökkenő, ha 0 < a < 1"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-exponencialis-fuggveny-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-exponencialis-fuggvenyek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: tulajdonságok, grafikonok leolvasása, becslés, tükrözés, pontillesztés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-exponencialis-fuggveny-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-exp-exponencialis-fuggveny-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Exponenciális folyamatok */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-folyamatok') && (
          <section>
            <SectionHeader id="g11-sec-exp-folyamatok" number={8} title="Exponenciális folyamatok" color="sky" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-exponencialis-folyamatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Exponenciális folyamatok Tananyag"
                subtitle="A t ↦ N₀ · kᵗ modell: kezdeti érték, növekedési tényező – baktériumok, népesség, városok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-exponencialis-folyamat-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="sky"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-exponencialis-folyamatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: N₀ és k leolvasása, átírás N₀ · kᵗ alakba, exponenciális vs. lineáris modell"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-exponencialis-folyamat-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="sky"
                {...getTopicProgress('g11-exp-exponencialis-folyamat-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Felezési idő */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-felezesi-ido') && (
          <section>
            <SectionHeader id="g11-sec-exp-felezesi-ido" number={9} title="Felezési idő" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-felezesi-ido" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Felezési idő Tananyag"
                subtitle="Mennyi idő alatt feleződik egy exponenciálisan csökkenő mennyiség? Gyógyszer kiürülése, radioaktív bomlás, szénizotópos kormeghatározás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-felezesi-ido-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-felezesi-ido" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: felezési idő képletből, gyógyszer, ¹⁴C, jód és cézium"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-felezesi-ido-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-exp-felezesi-ido-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: A logaritmus fogalma */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-logaritmus-fogalma') && (
          <section>
            <SectionHeader id="g11-sec-exp-logaritmus-fogalma" number={10} title="A logaritmus fogalma" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-a-logaritmus-fogalma" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A logaritmus fogalma Tananyag"
                subtitle="Ha a kitevőt keressük: logₐ b az a kitevő, amelyre a-t emelve b-t kapunk. Feltételek, hatványalak, ráadás: a logarléc"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-logaritmus-fogalom-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-a-logaritmus-fogalma" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: definíció, feltételek, hatványalak, számolás logaritmusokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-logaritmus-fogalom-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-exp-logaritmus-fogalom-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: A tízes alapú logaritmus használata */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-tizes-alapu-logaritmus') && (
          <section>
            <SectionHeader id="g11-sec-exp-tizes-alapu-logaritmus" number={11} title="A tízes alapú logaritmus használata" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-tizes-alapu-logaritmus" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A tízes alapú logaritmus Tananyag"
                subtitle="lg számológéppel, áttérés tízes alapra: logₐ b = lg b : lg a. Exponenciális egyenletek: kamatos kamat, felezési idő"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-tizes-logaritmus-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-tizes-alapu-logaritmus" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: lg értékek, áttérés, egyenletek ezredre kerekítve"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-tizes-logaritmus-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g11-exp-tizes-logaritmus-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: Hatvány, gyök, logaritmus */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-hatvany-gyok-logaritmus') && (
          <section>
            <SectionHeader id="g11-sec-exp-hatvany-gyok-logaritmus" number={12} title="Hatvány, gyök, logaritmus" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-hatvany-gyok-es-logaritmus" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hatvány, gyök, logaritmus Tananyag"
                subtitle="Exponenciális modellek a valóságban: ha az ismeretlen a kitevőben van, logaritmussal oldjuk meg (aˣ = b ⇒ x = lg b : lg a)"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-logaritmus-modellek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-hatvany-gyok-es-logaritmus" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: BSE-modell, növekedési tényező, érettségi feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-logaritmus-modellek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g11-exp-logaritmus-modellek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-gyakorlas-2') && (
          <section>
            <SectionHeader id="g11-sec-exp-gyakorlas-2" number={13} title="Gyakorlás" color="fuchsia" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-logaritmus-1" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – logaritmus Tananyag"
                subtitle="Érettségi feladatok logaritmusos és exponenciális egyenletekre, Richter-skála, élettartam-képlet"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-log-gyakorlas-elso-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="fuchsia"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-logaritmus-1" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes, érettségi típusú feladat 3 szinten"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-log-gyakorlas-elso-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="fuchsia"
                {...getTopicProgress('g11-exp-log-gyakorlas-elso-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 14: Exponenciális egyenlőtlenségek */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-egyenlotlensegek') && (
          <section>
            <SectionHeader id="g11-sec-exp-egyenlotlensegek" number={14} title="Exponenciális egyenlőtlenségek" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-exponencialis-egyenlotlensegek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Exponenciális egyenlőtlenségek Tananyag"
                subtitle="Grafikus megoldás és monotonitás: ha 0 < a < 1, a relációjel megfordul"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-exponencialis-egyenlotlenseg-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-exponencialis-egyenlotlensegek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: grafikus leolvasás, kettős egyenlőtlenségek, valós modellek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-exponencialis-egyenlotlenseg-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g11-exp-exponencialis-egyenlotlenseg-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 15: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-gyakorlas-3') && (
          <section>
            <SectionHeader id="g11-sec-exp-gyakorlas-3" number={15} title="Gyakorlás" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-logaritmus-2" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Logaritmus a gyakorlatban Tananyag"
                subtitle="Légnyomás, kávé hűlése, információtartalom: exponenciális egyenletek és egyenlőtlenségek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-log-gyakorlas-masodik-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-logaritmus-2" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: logaritmus fejben és számológéppel, modellek, értelmezési tartomány"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-log-gyakorlas-masodik-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g11-exp-log-gyakorlas-masodik-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 16: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g11-sec-exp-tudasproba') && (
          <section>
            <SectionHeader id="g11-sec-exp-tudasproba" number={16} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="Hatvány, gyök, törtkitevő, exponenciális folyamatok és logaritmus – fejezetzáró összefoglaló két tudáspróbával"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-exp-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-hatvany-gyok-logaritmus-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat (szintenként 30) a teljes III. témakörből"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-exp-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-exp-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic IV: Számelmélet
  if (topicId === 'g11-szamelmelet') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Számhalmazok */}
        {(showAll || activeSubSectionId === 'g11-sec-num-szamhalmazok') && (
          <section>
            <SectionHeader id="g11-sec-num-szamhalmazok" number={1} title="Számhalmazok" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-szamhalmazok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számhalmazok Tananyag"
                subtitle="N ⊂ Z ⊂ Q, műveleti zártság, véges és végtelen szakaszos tizedes törtek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-szamhalmazok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-szamhalmazok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: számhalmazok, zártság, tizedes tört alakok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-szamhalmazok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-num-szamhalmazok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Osztó, többszörös */}
        {(showAll || activeSubSectionId === 'g11-sec-num-oszto-tobbszoros') && (
          <section>
            <SectionHeader id="g11-sec-num-oszto-tobbszoros" number={2} title="Osztó, többszörös" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszto-tobbszoros" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Osztó, többszörös Tananyag"
                subtitle="Oszthatóság, prímek, osztópárok, prímtényezős felbontás – Eratoszthenész szitájával"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-oszto-tobbszoros-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszto-tobbszoros" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: prímek, osztók száma, felbontás, egyszerűsítés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-oszto-tobbszoros-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-num-oszto-tobbszoros-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Legnagyobb közös osztó, legkisebb közös többszörös */}
        {(showAll || activeSubSectionId === 'g11-sec-num-lnko-lkkt') && (
          <section>
            <SectionHeader id="g11-sec-num-lnko-lkkt" number={3} title="Legnagyobb közös osztó, legkisebb közös többszörös" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-lnko-lkkt" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="LNKO és LKKT Tananyag"
                subtitle="(a; b) és [a; b] a prímtényezőkből, euklideszi algoritmus lépésenként"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-lnko-lkkt-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-lnko-lkkt" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: relatív prímek, Euklidesz, tapéta-, díj-, burkolás- és ciklusfeladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-lnko-lkkt-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-num-lnko-lkkt-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Oszthatósági szabályok, osztási maradékok */}
        {(showAll || activeSubSectionId === 'g11-sec-num-oszthatosagi-szabalyok') && (
          <section>
            <SectionHeader id="g11-sec-num-oszthatosagi-szabalyok" number={4} title="Oszthatósági szabályok, osztási maradékok" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszthatosagi-szabalyok-maradekok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Oszthatósági szabályok Tananyag"
                subtitle="A szám vége vagy a jegyösszeg dönt; maradékos osztás, maradékosztályok, naptár"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-oszthatosagi-szabalyok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszthatosagi-szabalyok-maradekok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: szabályok, ismeretlen számjegyek, maradékok, napok, 7-es és 11-es próba"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-oszthatosagi-szabalyok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-num-oszthatosagi-szabalyok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Oszthatóság és logika */}
        {(showAll || activeSubSectionId === 'g11-sec-num-oszthatosag-es-logika') && (
          <section>
            <SectionHeader id="g11-sec-num-oszthatosag-es-logika" number={5} title="Oszthatóság és logika" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszthatosag-es-logika" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Oszthatóság és logika Tananyag"
                subtitle="Állítások, tagadás, „és”, „vagy”, „ha…, akkor” és a megfordítás – oszthatósági példákon"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-oszthatosag-logika-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszthatosag-es-logika" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: logikai értékek, tagadások, ellenpéldák, Venn-diagramok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-oszthatosag-logika-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-num-oszthatosag-logika-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Oszthatósági feladatok */}
        {(showAll || activeSubSectionId === 'g11-sec-num-oszthatosagi-feladatok') && (
          <section>
            <SectionHeader id="g11-sec-num-oszthatosagi-feladatok" number={6} title="Oszthatósági feladatok" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszthatosagi-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Oszthatósági feladatok Tananyag"
                subtitle="Összetett oszthatósági szabályok, lnko és lkkt a gyakorlatban: választások, buszok, dobozok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-oszthatosagi-feladatok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-oszthatosagi-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: 45 = 5 · 9, paritás, osztók, lnko-, lkkt-feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-oszthatosagi-feladatok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g11-num-oszthatosagi-feladatok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Számrendszerek I. */}
        {(showAll || activeSubSectionId === 'g11-sec-num-szamrendszerek-1') && (
          <section>
            <SectionHeader id="g11-sec-num-szamrendszerek-1" number={7} title="Számrendszerek I." color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-szamrendszerek-1" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számrendszerek I. Tananyag"
                subtitle="Tucatok és nagytucatok, helyiérték-táblázat, átírás tízes számrendszerbe, bitkapcsolós átváltó"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-szamrendszer-elso-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-szamrendszerek-1" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: számjegyek, helyi érték, átváltás, kettes és tizenhatos számrendszer"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-szamrendszer-elso-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g11-num-szamrendszer-elso-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Számrendszerek II. */}
        {(showAll || activeSubSectionId === 'g11-sec-num-szamrendszerek-2') && (
          <section>
            <SectionHeader id="g11-sec-num-szamrendszerek-2" number={8} title="Számrendszerek II." color="fuchsia" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-szamrendszerek-2" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számrendszerek II. Tananyag"
                subtitle="Átváltás ismételt osztással, 12-es és 16-os számrendszer, bitek csoportosítása, összeadás kettes számrendszerben"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-szamrendszer-masodik-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="fuchsia"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-szamrendszerek-2" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: ismételt osztás, hexadecimális számok, csoportosítás, ismeretlen alapszám"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-szamrendszer-masodik-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="fuchsia"
                {...getTopicProgress('g11-num-szamrendszer-masodik-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-num-gyakorlas-1') && (
          <section>
            <SectionHeader id="g11-sec-num-gyakorlas-1" number={9} title="Gyakorlás" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-gyakorlas-szamelmelet-1" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – számelmélet Tananyag"
                subtitle="A számelmélet összefoglalása: prímtényezők, lnko és lkkt, oszthatóság, maradékok, logika, számrendszerek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-gyakorlas-szamelmelet-1" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes feladat 3 szinten, érettségi típusú kérdésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-gyakorlas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g11-num-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Racionális számok, irracionális számok */}
        {(showAll || activeSubSectionId === 'g11-sec-num-racionalis-irracionalis') && (
          <section>
            <SectionHeader id="g11-sec-num-racionalis-irracionalis" number={10} title="Racionális számok, irracionális számok" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-racionalis-irracionalis-szamok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Racionális és irracionális számok Tananyag"
                subtitle="Irracionális számok, tizedes törtek fajtái, valós számok, a √2 irracionalitása, Theodórosz-spirál"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-irracionalis-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-racionalis-irracionalis-szamok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: számhalmazok, szakaszos törtek, műveletek, szerkesztés, bizonyítás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-irracionalis-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g11-num-irracionalis-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g11-sec-num-tudasproba') && (
          <section>
            <SectionHeader id="g11-sec-num-tudasproba" number={11} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-szamelmelet-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="A számelmélet fejezet összefoglalása, gyakorló feladatok és két tudáspróba megoldással"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-num-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-szamelmelet-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat (szintenként 30) a teljes számelmélet fejezetből"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-num-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-num-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic V: Statisztika és valószínűségszámítás
  if (topicId === 'g11-statisztika-valoszinuseg') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Adatrendezés – statisztikai jellemzők */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-adatrendezes') && (
          <section>
            <SectionHeader id="g11-sec-stat-adatrendezes" number={1} title="Adatrendezés – statisztikai jellemzők" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-adatrendezes-statisztikai-jellemzok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Adatrendezés Tananyag"
                subtitle="Átlag, módusz, medián, terjedelem – melyik középérték a legjellemzőbb?"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-adatrendezes-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-adatrendezes-statisztikai-jellemzok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat oszlop- és pontdiagramokkal: középértékek, terjedelem, súlyozott átlag"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-adatrendezes-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-stat-adatrendezes-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Diagramok */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-diagramok') && (
          <section>
            <SectionHeader id="g11-sec-stat-diagramok" number={2} title="Diagramok" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-diagramok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Diagramok Tananyag"
                subtitle="Oszlop-, kör-, sáv- és vonaldiagram olvasása, középponti szögek, súlyozott átlag"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-diagramok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-diagramok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 diagramos feladat: leolvasás, középponti szög, súlyozott átlag, félrevezető diagramok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-diagramok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-stat-diagramok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: A dobozdiagram */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-dobozdiagram') && (
          <section>
            <SectionHeader id="g11-sec-stat-dobozdiagram" number={3} title="A dobozdiagram" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-a-dobozdiagram" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A dobozdiagram Tananyag"
                subtitle="Kvartilisek, terjedelem, félterjedelem és kiugró adatok – húzható adatpontokkal, élő dobozdiagrammal"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-dobozdiagram-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-a-dobozdiagram" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: kvartilisek, dobozdiagramok leolvasása és összehasonlítása, kiugró adatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-dobozdiagram-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-stat-dobozdiagram-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Adatsokaság szórása */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-szoras') && (
          <section>
            <SectionHeader id="g11-sec-stat-szoras" number={4} title="Adatsokaság szórása" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-adatsokasag-szorasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Adatsokaság szórása Tananyag"
                subtitle="Szórásnégyzet és szórás lépésről lépésre, gyakorisági táblázattal – húzható adatokkal"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-szoras-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-adatsokasag-szorasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: szórás kiszámítása, eltolás és nagyítás hatása, értelmezés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-szoras-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g11-stat-szoras-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Ráadás – Statisztikai számítások számológéppel */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-szamologep') && (
          <section>
            <SectionHeader id="g11-sec-stat-szamologep" number={5} title="Ráadás – Statisztikai számítások számológéppel" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-statisztikai-szamitasok-szamologep" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Statisztika számológéppel Tananyag"
                subtitle="Átlag, szórás, kvartilisek a számológép statisztika üzemmódjában; σx vagy sx? – mit fogad el az érettségi"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-szamologep-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-statisztikai-szamitasok-szamologep" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: kijelző leolvasása, gyakoriságok bevitele, torzított és torzítatlan szórás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-szamologep-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g11-stat-szamologep-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-gyakorlas-1') && (
          <section>
            <SectionHeader id="g11-sec-stat-gyakorlas-1" number={6} title="Gyakorlás" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-gyakorlas-statisztika" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – statisztika Tananyag"
                subtitle="Statisztikai összefoglaló érettségi feladatokkal: kördiagram, kvartilisek, dobozdiagram, szórás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-statisztika-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-gyakorlas-statisztika" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes statisztikai feladat 3 szinten"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-statisztika-gyakorlas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g11-stat-statisztika-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Valószínűség – ismétlés */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-valoszinuseg-ismetles') && (
          <section>
            <SectionHeader id="g11-sec-stat-valoszinuseg-ismetles" number={7} title="Valószínűség – ismétlés" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-valoszinuseg-ismetles" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Valószínűség – ismétlés Tananyag"
                subtitle="Klasszikus valószínűség, komplementer esemény, két kocka 6 × 6-os táblázata, relatív gyakoriság – kocka- és érmeszimulátor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-valoszinuseg-ismetles-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-valoszinuseg-ismetles" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: kocka, érme, két kocka, Venn-diagram"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-valoszinuseg-ismetles-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g11-stat-valoszinuseg-ismetles-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Ráadás – Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-raadas-gyakorlas') && (
          <section>
            <SectionHeader id="g11-sec-stat-raadas-gyakorlas" number={8} title="Ráadás – Gyakorlás" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-raadas-gyakorlas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Ráadás – Gyakorlás Tananyag"
                subtitle="Vívók, védekező erő két kockával, dominók, sorban állás – és célba dobás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-raadas-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-raadas-gyakorlas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 valószínűségi feladat 3 szinten"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-raadas-gyakorlas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g11-stat-raadas-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Várható érték */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-varhato-ertek') && (
          <section>
            <SectionHeader id="g11-sec-stat-varhato-ertek" number={9} title="Várható érték" color="yellow" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-varhato-ertek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Várható érték Tananyag"
                subtitle="A kimenetelek valószínűségekkel súlyozott átlaga: sorsjegyek, tombolák és a méltányos játék"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-varhato-ertek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="yellow"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-varhato-ertek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: eloszlástáblázat, várható érték, igazságos játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-varhato-ertek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="yellow"
                {...getTopicProgress('g11-stat-varhato-ertek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Két vagy több elemet húzunk egyszerre */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-tobb-elem-egyszerre') && (
          <section>
            <SectionHeader id="g11-sec-stat-tobb-elem-egyszerre" number={10} title="Két vagy több elemet húzunk egyszerre" color="lime" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-ket-vagy-tobb-elem-egyszerre" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyszerre húzás Tananyag"
                subtitle="Binomiális együtthatók és urnamodell: lottó, kártyák, könyvek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-egyszerre-huzas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="lime"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-ket-vagy-tobb-elem-egyszerre" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: n alatt k, mind a csoportból, lottó"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-egyszerre-huzas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="lime"
                {...getTopicProgress('g11-stat-egyszerre-huzas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Visszatevés nélküli mintavétel */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-visszateves-nelkul') && (
          <section>
            <SectionHeader id="g11-sec-stat-visszateves-nelkul" number={11} title="Visszatevés nélküli mintavétel" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-visszateves-nelkuli-mintavetel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Visszatevés nélküli mintavétel Tananyag"
                subtitle="Pontosan hány „jó” elem lesz a mintában? Kombinációk és valószínűségi fa"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-visszateves-nelkul-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-visszateves-nelkuli-mintavetel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: pontosan j elem, valószínűségi fa, Aranycsapat, lottó"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-visszateves-nelkul-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-stat-visszateves-nelkul-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: Ugyanazt többször */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-ugyanazt-tobbszor') && (
          <section>
            <SectionHeader id="g11-sec-stat-ugyanazt-tobbszor" number={12} title="Ugyanazt többször" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-ugyanazt-tobbszor" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Ugyanazt többször Tananyag"
                subtitle="Független kísérletek ismétlése: szorzási szabály, pⁿ, pontosan egyszer, első siker, fagráf – binomiális oszlopdiagram"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-bernoulli-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-ugyanazt-tobbszor" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: független kísérletek, pontosan egyszer, első hatos, kígyós fagráf"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-bernoulli-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-stat-bernoulli-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Visszatevéses mintavétel */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-visszateveses') && (
          <section>
            <SectionHeader id="g11-sec-stat-visszateveses" number={13} title="Visszatevéses mintavétel" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-visszateveses-mintavetel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Visszatevéses mintavétel Tananyag"
                subtitle="Visszatevéses húzás és a binomiális eloszlás: (n alatt k) · pᵏ · (1 − p)ⁿ⁻ᵏ"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-visszateveses-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-visszateveses-mintavetel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: binomiális együttható, Ferkó lövései, rulett, selejtarány"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-visszateveses-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-stat-visszateveses-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 14: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-gyakorlas-2') && (
          <section>
            <SectionHeader id="g11-sec-stat-gyakorlas-2" number={14} title="Gyakorlás" color="sky" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-gyakorlas-valoszinuseg" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – valószínűség Tananyag"
                subtitle="Valószínűség összefoglaló: legalább, legfeljebb, komplementer, binomiális eloszlás, érettségi feladat"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-valoszinuseg-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="sky"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-gyakorlas-valoszinuseg" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes feladat 3 szinten a valószínűségszámításból"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-valoszinuseg-gyakorlas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="sky"
                {...getTopicProgress('g11-stat-valoszinuseg-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 15: Ráadás – Visszatevéssel vagy anélkül? */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-visszatevessel-vagy-anelkul') && (
          <section>
            <SectionHeader id="g11-sec-stat-visszatevessel-vagy-anelkul" number={15} title="Ráadás – Visszatevéssel vagy anélkül?" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-visszatevessel-vagy-anelkul" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Visszatevéssel vagy anélkül? Tananyag"
                subtitle="Binomiális vagy visszatevés nélküli modell? Mikor mindegy, melyiket választjuk – szimulációval"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-visszatevessel-vagy-anelkul-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-visszatevessel-vagy-anelkul" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: modellválasztás, a két mintavétel összehasonlítása"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-visszatevessel-vagy-anelkul-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-stat-visszatevessel-vagy-anelkul-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 16: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g11-sec-stat-tudasproba') && (
          <section>
            <SectionHeader id="g11-sec-stat-tudasproba" number={16} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="A teljes V. témakör összefoglalása érettségi típusú feladatokkal és tudáspróbával"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-stat-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-statisztika-valoszinusegszamitas-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat (szintenként 30) a statisztika és a valószínűségszámítás teljes anyagából"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-stat-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-stat-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic VI: Koordinátageometria
  if (topicId === 'g11-koordinatageometria') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Vektorok összeadása */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-vektorok-osszeadasa') && (
          <section>
            <SectionHeader id="g11-sec-geo-vektorok-osszeadasa" number={1} title="Vektorok összeadása" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektorok-osszeadasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Vektorok összeadása Tananyag"
                subtitle="Vektorfogalom, ellentett és nullvektor; összefűzés és paralelogrammamódszer húzható vektorokkal"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-vektor-osszeadas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektorok-osszeadasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: összegvektor szerkesztése és hossza, háromszög-egyenlőtlenség"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-vektor-osszeadas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g11-geo-vektor-osszeadas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Két vektor különbsége */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-ket-vektor-kulonbsege') && (
          <section>
            <SectionHeader id="g11-sec-geo-ket-vektor-kulonbsege" number={2} title="Két vektor különbsége" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-ket-vektor-kulonbsege" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Két vektor különbsége Tananyag"
                subtitle="A különbségvektor szerkesztése, a paralelogramma két átlója, a pilóta rátartása"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-vektor-kulonbseg-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-ket-vektor-kulonbsege" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: →a − →b szerkesztése, egyszerűsítések, átlók hossza"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-vektor-kulonbseg-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g11-geo-vektor-kulonbseg-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Vektorok számszorosa */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-vektorok-szamszorosa') && (
          <section>
            <SectionHeader id="g11-sec-geo-vektorok-szamszorosa" number={3} title="Vektorok számszorosa" color="fuchsia" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektorok-szamszorosa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Vektorok számszorosa Tananyag"
                subtitle="λ · →a iránya és hossza, rácsvektorok, hatszög, paralelogramma és kocka – λ-csúszkával"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-vektor-szamszoros-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="fuchsia"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektorok-szamszorosa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: számszoros iránya és hossza, párhuzamos vektorok, vektorok kifejezése"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-vektor-szamszoros-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="fuchsia"
                {...getTopicProgress('g11-geo-vektor-szamszoros-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Ráadás – Vektor felbontása összetevőkre */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-vektor-felbontasa') && (
          <section>
            <SectionHeader id="g11-sec-geo-vektor-felbontasa" number={4} title="Ráadás – Vektor felbontása összetevőkre" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektor-felbontasa-osszetevokre" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Vektor felbontása Tananyag"
                subtitle="Katamarán, fonálon függő test, lejtő: vektor felbontása két adott irányba, paralelogramma-módszerrel"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-vektor-felbontas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektor-felbontasa-osszetevokre" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: felbontás rácson, merőleges összetevők, szabályos hatszög"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-vektor-felbontas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g11-geo-vektor-felbontas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Vektorok a koordináta-rendszerben */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-vektorok-koordinatai') && (
          <section>
            <SectionHeader id="g11-sec-geo-vektorok-koordinatai" number={5} title="Vektorok a koordináta-rendszerben" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektorok-a-koordinata-rendszerben" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Vektorok koordinátái Tananyag"
                subtitle="Bázisvektorok, koordináták, helyvektor: műveletek, 90°-os elforgatás és a vektor hossza koordinátákkal"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-vektor-koordinatak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-vektorok-a-koordinata-rendszerben" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: →AB leolvasása, műveletek, elforgatás, hossz"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-vektor-koordinatak-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g11-geo-vektor-koordinatak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Távolság, kerület, terület */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-tavolsag-kerulet-terulet') && (
          <section>
            <SectionHeader id="g11-sec-geo-tavolsag-kerulet-terulet" number={6} title="Távolság, kerület, terület" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-tavolsag-kerulet-terulet" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Távolság, kerület, terület Tananyag"
                subtitle="Mekkora a Bermuda-háromszög? Két pont távolsága, sokszögek kerülete, terület befoglaló téglalappal – húzható csúcsokkal"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-tavolsag-terulet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-tavolsag-kerulet-terulet" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: távolságképlet, kerület, terület téglalappal, lépték"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-tavolsag-terulet-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g11-geo-tavolsag-terulet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Felezőpont */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-felezopont') && (
          <section>
            <SectionHeader id="g11-sec-geo-felezopont" number={7} title="Felezőpont" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-felezopont" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Felezőpont Tananyag"
                subtitle="A felezőpont koordinátái, negyedelőpontok, tükrözés pontra, nagyítás és a háromszög súlypontja"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-felezopont-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-felezopont" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: felezőpont, osztópont, meghosszabbítás, súlypont, paralelogramma-csúcs"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-felezopont-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g11-geo-felezopont-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Gyakorlás csoportban */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-gyakorlas-csoportban') && (
          <section>
            <SectionHeader id="g11-sec-geo-gyakorlas-csoportban" number={8} title="Gyakorlás csoportban" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-gyakorlas-csoportban" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás csoportban Tananyag"
                subtitle="Csoportmunka: paralelogramma és négyzet csúcsai, vektorok hossza és elforgatása, |→u ± →v|"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-csoportmunka-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-gyakorlas-csoportban" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 vegyes feladat 3 szinten a vektorok és koordináták témaköréből"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-csoportmunka-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g11-geo-csoportmunka-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Egyenesek a koordináta-rendszerben */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-egyenesek-a-sikban') && (
          <section>
            <SectionHeader id="g11-sec-geo-egyenesek-a-sikban" number={9} title="Egyenesek a koordináta-rendszerben" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-egyenesek-a-koordinata-rendszerben" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenesek a koordináta-rendszerben Tananyag"
                subtitle="Az alakzat egyenlete: x = a, y = b, y = ax + b; illeszkedés, eltolás, irány- és normálvektor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-egyenes-iranyvektor-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-egyenesek-a-koordinata-rendszerben" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: egyenletek leolvasása, pont illeszkedése, eltolás vektorral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-egyenes-iranyvektor-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g11-geo-egyenes-iranyvektor-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Az egyenes egyenlete */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-az-egyenes-egyenlete') && (
          <section>
            <SectionHeader id="g11-sec-geo-az-egyenes-egyenlete" number={10} title="Az egyenes egyenlete" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-az-egyenes-egyenlete" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Az egyenes egyenlete Tananyag"
                subtitle="Létra a falnál: y = mx + b és x = c, illeszkedés, tengelymetszetek, két pontra illeszkedő egyenes"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-egyenes-egyenlete-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-az-egyenes-egyenlete" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: egyenletalakok, illeszkedés, tengelymetszetek, egyenes két pontból"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-egyenes-egyenlete-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-geo-egyenes-egyenlete-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: A kör egyenlete */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-a-kor-egyenlete') && (
          <section>
            <SectionHeader id="g11-sec-geo-a-kor-egyenlete" number={11} title="A kör egyenlete" color="lime" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-a-kor-egyenlete" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A kör egyenlete Tananyag"
                subtitle="Kezdőkör a focipályán: (x − u)² + (y − v)² = r², rajta van-e a pont, teljes négyzetté kiegészítés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-kor-egyenlete-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="lime"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-a-kor-egyenlete" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: középpont és sugár, kör ponton át, átmérőből, kifejtett alak"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-kor-egyenlete-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="lime"
                {...getTopicProgress('g11-geo-kor-egyenlete-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: Körrel kapcsolatos feladatok */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-korrel-kapcsolatos-feladatok') && (
          <section>
            <SectionHeader id="g11-sec-geo-korrel-kapcsolatos-feladatok" number={12} title="Körrel kapcsolatos feladatok" color="yellow" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-korrel-kapcsolatos-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Körrel kapcsolatos feladatok Tananyag"
                subtitle="Kör és egyenes közös pontjai, érintők egy pontból, derékszögű háromszög köré írt köre"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-kor-feladatok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="yellow"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-korrel-kapcsolatos-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: szelő/érintő, érintők száma, Thalész-kör, híd és rádióadó"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-kor-feladatok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="yellow"
                {...getTopicProgress('g11-geo-kor-feladatok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Meredekség, iránytangens */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-meredekseg-iranytangens') && (
          <section>
            <SectionHeader id="g11-sec-geo-meredekseg-iranytangens" number={13} title="Meredekség, iránytangens" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-meredekseg-iranytangens" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Meredekség, iránytangens Tananyag"
                subtitle="Emelkedő %-ban, m = tg α, irányszög és az y = mx + b alak – meredekség-csúszkával"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-meredekseg-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-meredekseg-iranytangens" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: meredekség két pontból és egyenletből, irányszög, lejtők"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-meredekseg-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g11-geo-meredekseg-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 14: Egyenesek metszéspontja */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-egyenesek-metszespontja') && (
          <section>
            <SectionHeader id="g11-sec-geo-egyenesek-metszespontja" number={14} title="Egyenesek metszéspontja" color="orange" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-egyenesek-metszespontja" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenesek metszéspontja Tananyag"
                subtitle="Két egyenes ↔ egyenletrendszer: metsző, párhuzamos, egybeeső – hajóútvonalak"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-metszespont-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="orange"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-egyenesek-metszespontja" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: illeszkedés, egyenletrendszer, grafikus megoldás, súlyvonalak"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-metszespont-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g11-geo-metszespont-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 15: Merőleges, párhuzamos egyenesek */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-meroleges-parhuzamos') && (
          <section>
            <SectionHeader id="g11-sec-geo-meroleges-parhuzamos" number={15} title="Merőleges, párhuzamos egyenesek" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-meroleges-parhuzamos-egyenesek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Merőleges, párhuzamos egyenesek Tananyag"
                subtitle="m₁ = m₂ és m₁ · m₂ = −1, magasságvonal, pont és egyenes távolsága"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-meroleges-parhuzamos-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-meroleges-parhuzamos-egyenesek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: meredekségek, paraméteres feladatok, felezőmerőleges, távolság"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-meroleges-parhuzamos-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g11-geo-meroleges-parhuzamos-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 16: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-gyakorlas') && (
          <section>
            <SectionHeader id="g11-sec-geo-gyakorlas" number={16} title="Gyakorlás" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-gyakorlas-koordinatageometria" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás – koordinátageometria Tananyag"
                subtitle="Háromszög nevezetes vonalai koordinátákkal: magasságvonal, oldalfelező merőleges, körülírt kör; körök és egyenesek egyenletei"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-gyakorlas-koordinatageometria" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: vektorok, egyenesek kölcsönös helyzete, magasságvonal, felezőmerőleges, körülírt kör"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-gyakorlas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g11-geo-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 17: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g11-sec-geo-tudasproba') && (
          <section>
            <SectionHeader id="g11-sec-geo-tudasproba" number={17} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-11-koordinatageometria-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="A koordinátageometria összefoglalása: vektorok, egyenes, kör – érettségi feladatokkal és két tudáspróbával"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g11-geo-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-11-koordinatageometria-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat (szintenként 30) a teljes VI. témakörből"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g11-geo-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g11-geo-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Fallback for other Grade 11 topics: textbook materials
  return (
    <div className="py-2">
      <div className="mb-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-blue-500" />
        <p className="text-sm font-medium text-blue-700 italic">
          11. osztályos tankönyvi tananyagok, feladatgyűjtemények és segédletek.
        </p>
      </div>
      <MaterialGallery
        grade="high-3"
        onView={onMaterialSelect || (() => {})}
      />
    </div>
  );
};

export default Grade11View;
