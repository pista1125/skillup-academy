import React from 'react';
import { GradeViewProps } from './types';
import { SectionHeader } from '@/components/math/shared/SectionHeader';
import { ActivityPlaceholder } from '@/components/math/shared/ActivityPlaceholder';
import { LessonVideoCards } from '@/components/video/LessonVideos';
import { MaterialGallery } from '@/components/math/shared/MaterialGallery';
import { useQuizProgress } from '@/hooks/useQuizProgress';
import {
  ArrowRightLeft,
  BarChart3,
  Binary,
  BookOpen,
  Calculator,
  Circle,
  Clock,
  Compass,
  Dices,
  Divide,
  FlaskConical,
  GitFork,
  Hash,
  LineChart,
  Map,
  Maximize2,
  MoveHorizontal,
  PieChart,
  Scale,
  Shapes,
  Split,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap
} from 'lucide-react';

export const Grade10View: React.FC<GradeViewProps> = ({
  topicId,
  selectedGrade,
  activeSubSectionId,
  onActivitySelect,
  onMaterialSelect,
}) => {
  const { getTopicProgress } = useQuizProgress();

  // Topic I: Logika
  if (topicId === 'g10-logika') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Igaz vagy hamis */}
        {(showAll || activeSubSectionId === 'g10-sec-igaz-vagy-hamis') && (
          <section>
            <SectionHeader id="g10-sec-igaz-vagy-hamis" number={1} title="Igaz vagy hamis" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-logika-igaz-vagy-hamis" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Igaz vagy hamis? Tananyag"
                subtitle="Kijelentések, igazságértékek, kizárt harmadik és a negáció elve"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-logic-igaz-hamis-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-logika-igaz-vagy-hamis" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és kompetencia példákkal"
                type="Kvíz"
                emoji="⚖️"
                onClick={() => onActivitySelect('g10-logic-igaz-hamis-quiz', topicId)}
                icon={<Scale className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-logic-igaz-hamis-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Állítás és tagadása */}
        {(showAll || activeSubSectionId === 'g10-sec-allitas-es-tagadasa') && (
          <section>
            <SectionHeader id="g10-sec-allitas-es-tagadasa" number={2} title="Állítás és tagadása" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-logika-allitas-es-tagadasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Állítás és tagadása Tananyag"
                subtitle="A tagadás feltétele, a 'minden' és 'van olyan' kvantorok negálása és határértékek"
                type="Tananyag"
                emoji="🔄"
                onClick={() => onActivitySelect('g10-logic-allitas-tagadas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-logika-allitas-es-tagadasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és érettségi példákkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-logic-allitas-tagadas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g10-logic-allitas-tagadas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: VAGY művelet, ÉS művelet */}
        {(showAll || activeSubSectionId === 'g10-sec-vagy-muvelet-es-muvelet') && (
          <section>
            <SectionHeader id="g10-sec-vagy-muvelet-es-muvelet" number={3} title="VAGY művelet, ÉS művelet" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-logika-vagy-es-muvelet" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="VAGY és ÉS művelet Tananyag"
                subtitle="Diszjunkció, konjunkció, igazságtáblázatok és a 'de' kötőszó logikája"
                type="Tananyag"
                emoji="🔀"
                onClick={() => onActivitySelect('g10-logic-vagy-es-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-logika-vagy-es-muvelet" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és kompetencia példákkal"
                type="Kvíz"
                emoji="⚖️"
                onClick={() => onActivitySelect('g10-logic-vagy-es-quiz', topicId)}
                icon={<Scale className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-logic-vagy-es-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Igaz vagy hamis? Foglaljuk táblázatba! */}
        {(showAll || activeSubSectionId === 'g10-sec-igaz-vagy-hamis-tablazatba') && (
          <section>
            <SectionHeader id="g10-sec-igaz-vagy-hamis-tablazatba" number={4} title="Igaz vagy hamis? Foglaljuk táblázatba!" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-logika-tablazatba-foglalva" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Igazságtáblázatok és De Morgan Tananyag"
                subtitle="Szisztematikus esetelemzés, táblázatkészítés, De Morgan-szabályok és Smullyan-rejtvények"
                type="Tananyag"
                emoji="📊"
                onClick={() => onActivitySelect('g10-logic-tablazat-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-logika-tablazatba-foglalva" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és logikai feladványokkal"
                type="Kvíz"
                emoji="🧩"
                onClick={() => onActivitySelect('g10-logic-tablazat-quiz', topicId)}
                icon={<Binary className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-logic-tablazat-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Állítás és megfordítása */}
        {(showAll || activeSubSectionId === 'g10-sec-allitas-es-megforditasa') && (
          <section>
            <SectionHeader id="g10-sec-allitas-es-megforditasa" number={5} title="Állítás és megfordítása" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-logika-allitas-es-megforditasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Állítás és Megfordítása Tananyag"
                subtitle="Implikáció (A ⇒ B), megfordítás (B ⇒ A), szükséges és elégséges feltételek, ekvivalencia"
                type="Tananyag"
                emoji="🔀"
                onClick={() => onActivitySelect('g10-logic-allitas-megforditas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-logika-allitas-es-megforditasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, geometriai tételekkel és logikai fejtörőkkel"
                type="Kvíz"
                emoji="⚖️"
                onClick={() => onActivitySelect('g10-logic-allitas-megforditas-quiz', topicId)}
                icon={<ArrowRightLeft className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g10-logic-allitas-megforditas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-gyakorlas-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-gyakorlas-tudasproba" number={6} title="Gyakorlás, tudáspróba" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-logika-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, Tudáspróba Tananyag"
                subtitle="Fejezeti összefoglaló elmélet, bizonyítási módszerek és esettanulmányok"
                type="Tananyag"
                emoji="📚"
                onClick={() => onActivitySelect('g10-logic-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-logika-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 válogatott feladat 3 szinten (30 feladat szintenként!), érettségi és kompetencia példákkal"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g10-logic-tudasproba-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="red"
                {...getTopicProgress('g10-logic-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic II: Egyenletrendszerek
  if (topicId === 'g10-egyenletrendszerek') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Egyenletrendszerek grafikus megoldása */}
        {(showAll || activeSubSectionId === 'g10-sec-egyenletrendszerek-grafikus') && (
          <section>
            <SectionHeader id="g10-sec-egyenletrendszerek-grafikus" number={1} title="Egyenletrendszerek grafikus megoldása" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-egyenletrendszerek-grafikus-megoldasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Grafikus Megoldás Tananyag"
                subtitle="Kétismeretlenes lineáris egyenletek, egyenesek ábrázolása, metszéspontok és a megoldásszám"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-graphic-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-egyenletrendszerek-grafikus-megoldasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és érettségi példákkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-graphic-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-eq-graphic-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Egyenletrendszerek megoldása algebrai módszerekkel */}
        {(showAll || activeSubSectionId === 'g10-sec-egyenletrendszerek-algebrai') && (
          <section>
            <SectionHeader id="g10-sec-egyenletrendszerek-algebrai" number={2} title="Egyenletrendszerek megoldása algebrai módszerekkel" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-egyenletrendszerek-megoldasa-algebrai-modszerekkel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Algebrai Megoldás Tananyag"
                subtitle="Behelyettesítés, egyenlő együtthatók módszere, segédváltozók és 3-ismeretlenes rendszerek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-algebraic-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-egyenletrendszerek-megoldasa-algebrai-modszerekkel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és érettségi példákkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-algebraic-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g10-eq-algebraic-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Egyenletrendszerek */}
        {(showAll || activeSubSectionId === 'g10-sec-egyenletrendszerek-osszetett') && (
          <section>
            <SectionHeader id="g10-sec-egyenletrendszerek-osszetett" number={3} title="Egyenletrendszerek" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-egyenletrendszerek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Összetett Rendszerek Tananyag"
                subtitle="Háromismeretlenes lineáris, másodfokú rendszerek és valós szöveges modellek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-composite-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-egyenletrendszerek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és érettségi példákkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-composite-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-eq-composite-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g10-sec-egyenletrendszerek-gyakorlas') && (
          <section>
            <SectionHeader id="g10-sec-egyenletrendszerek-gyakorlas" number={4} title="Gyakorlás" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-gyakorlas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás Tananyag"
                subtitle="Módszerválasztás, paraméteres rendszerek és érettségi típusfeladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-practice-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-gyakorlas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és érettségi példákkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-practice-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-eq-practice-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-egyenletrendszerek-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-egyenletrendszerek-tudasproba" number={5} title="Gyakorlás, tudáspróba" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Tananyag"
                subtitle="Fejezeti összefoglalás, modellezési stratégiák és kidolgozott mintapéldák"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-exam-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-egyenletrendszerek-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 fejezeti nagyteszt feladat 3 szinten (30 feladat/szint), ábrákkal és részletes magyarázatokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-exam-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-eq-exam-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic III: Hatványozás és a négyzetgyök
  if (topicId === 'g10-hatvanyozas-negyzetgyok') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: A hatványozás (ismétlés) */}
        {(showAll || activeSubSectionId === 'g10-sec-hatvanyozas-ismetles') && (
          <section>
            <SectionHeader id="g10-sec-hatvanyozas-ismetles" number={1} title="A hatványozás (ismétlés)" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-a-hatvanyozas-ismetles" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A hatványozás Tananyag"
                subtitle="A hatványozás alapfogalma, műveleti azonosságai, előjelszabályai és gyakorlati számítási stratégiák"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-pow-basics-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-a-hatvanyozas-ismetles" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-pow-basics-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-pow-basics-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Egész kitevőjű hatványok */}
        {(showAll || activeSubSectionId === 'g10-sec-egesz-kitevoju-hatvanyok') && (
          <section>
            <SectionHeader id="g10-sec-egesz-kitevoju-hatvanyok" number={2} title="Egész kitevőjű hatványok" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-egesz-kitevoju-hatvanyok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egész kitevőjű hatványok Tananyag"
                subtitle="A hatványfogalom kiterjesztése permanencia-elvvel, nulla és negatív kitevők, azonosságok és tízes hatványok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-int-powers-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-egesz-kitevoju-hatvanyok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-int-powers-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-int-powers-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Hatványozás gyakorlása */}
        {(showAll || activeSubSectionId === 'g10-sec-hatvany-gyakorlas') && (
          <section>
            <SectionHeader id="g10-sec-hatvany-gyakorlas" number={3} title="Hatványozás gyakorlása" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-gyakorlas-hatvanyozas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hatványozás gyakorlása Tananyag"
                subtitle="Összetett kifejezések, prímhatványokra bontás, algebrai törtek egyszerűsítése és hatványok összehasonlítása"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-powers-practice-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-gyakorlas-hatvanyozas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-powers-practice-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-powers-practice-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Számok normálalakja */}
        {(showAll || activeSubSectionId === 'g10-sec-szamok-normalalakja') && (
          <section>
            <SectionHeader id="g10-sec-szamok-normalalakja" number={4} title="Számok normálalakja" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-szamok-normalalakja" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számok normálalakja Tananyag"
                subtitle="A normálalak fogalma (1 ≤ |a| < 10), nagyságrendi kitevők, SI prefixumok, műveletek és gyakorlati példák"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-scientific-notation-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-szamok-normalalakja" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-scientific-notation-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-scientific-notation-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: A gyökvonás azonosságai */}
        {(showAll || activeSubSectionId === 'g10-sec-gyokvonas-azonossagai') && (
          <section>
            <SectionHeader id="g10-sec-gyokvonas-azonossagai" number={5} title="A gyökvonás azonosságai" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-a-gyokvonas-azonossagai" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A gyökvonás azonosságai Tananyag"
                subtitle="A négyzetgyök fogalma, a √(a²) = |a| szabály, szorzat és hányados négyzetgyöke, kiemelés és bevitel"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-root-identities-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-a-gyokvonas-azonossagai" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-root-identities-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-root-identities-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Négyzetgyökös feladatok */}
        {(showAll || activeSubSectionId === 'g10-sec-negyzetgyokos-feladatok') && (
          <section>
            <SectionHeader id="g10-sec-negyzetgyokos-feladatok" number={6} title="Négyzetgyökös feladatok" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-negyzetgyokos-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Négyzetgyökös feladatok Tananyag"
                subtitle="Tényező kiemelése/bevitele, egynemű gyökök összevonása és a nevező gyöktelenítése"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-sqrt-tasks-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-negyzetgyokos-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-sqrt-tasks-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g10-sqrt-tasks-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g10-sec-gyok-gyakorlas') && (
          <section>
            <SectionHeader id="g10-sec-gyok-gyakorlas" number={7} title="Gyakorlás" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-gyakorlas-gyokvonas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás Tananyag"
                subtitle="Kikötések, értelmezési tartomány, nevezetes azonosságok, emeletes gyökök és egyenletek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-root-practice-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-gyakorlas-gyokvonas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-root-practice-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g10-root-practice-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-hatvany-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-hatvany-tudasproba" number={8} title="Gyakorlás, tudáspróba" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Tananyag"
                subtitle="Átfogó fejezeti összefoglaló, hatványozás és gyökvonás szintézise, érettségi típusfeladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-hatvany-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-hatvanyozas-es-negyzetgyok-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g10-hatvany-tudasproba-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g10-hatvany-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic IV: Függvénytranszformációk
  if (topicId === 'g10-fuggvenytranszformaciok') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Függvények egy-egy konkrét problémához */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-konkret-problema') && (
          <section>
            <SectionHeader id="g10-sec-transz-konkret-problema" number={1} title="Függvények egy-egy konkrét problémához" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-fuggvenyek-egy-egy-konkret-problemahoz" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Függvények modellezése Tananyag"
                subtitle="Valós jelenségek modellezése, változók kapcsolata, reális értelmezési tartomány és szélsőértékek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-konkret-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-fuggvenyek-egy-egy-konkret-problemahoz" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-konkret-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-transz-konkret-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Parabolák a koordináta-rendszerben */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-parabolak') && (
          <section>
            <SectionHeader id="g10-sec-transz-parabolak" number={2} title="Parabolák a koordináta-rendszerben" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-parabolak-a-koordinata-rendszerben" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Parabolák Tananyag"
                subtitle="Normálparabola tulajdonságai, szimmetriája, csúcspontja és eltolásai"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-parabolak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-parabolak-a-koordinata-rendszerben" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-parabolak-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-parabolak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: „Fel”-, „le”, „jobbra”-, „balra” */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-fel-le-jobbra-balra') && (
          <section>
            <SectionHeader id="g10-sec-transz-fel-le-jobbra-balra" number={3} title="„Fel”-, „le”, „jobbra”-, „balra”" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-fel-le-jobbra-balra" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Párhuzamos Eltolások Tananyag"
                subtitle="f(x) ± c és f(x ∓ u) transzformációk, eltolásvektorok és tartományvizsgálat"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-fel-le-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-fel-le-jobbra-balra" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-fel-le-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-fel-le-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: „Soványabb”, „kövérebb” */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-sovanyabb-koverebb') && (
          <section>
            <SectionHeader id="g10-sec-transz-sovanyabb-koverebb" number={4} title="„Soványabb”, „kövérebb”" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-sovanyabb-koverebb" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Nyújtás és Tükrözés Tananyag"
                subtitle="a · f(x) függőleges skálázás, merőleges affinitás és x-tengelyes tükrözés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-sovanyabb-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-sovanyabb-koverebb" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-sovanyabb-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-sovanyabb-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Összetett függvénytranszformációk */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-osszetett') && (
          <section>
            <SectionHeader id="g10-sec-transz-osszetett" number={5} title="Összetett függvénytranszformációk" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-osszetett-fuggvenytranszformaciok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Összetett Transzformációk Tananyag"
                subtitle="Kanonikus alak, a lépések helyes sorrendje és felhajtott abszolútérték-grafikonok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-osszetett-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-osszetett-fuggvenytranszformaciok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-osszetett-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-osszetett-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Másodfokú függvények */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-masodfoku-fuggvenyek') && (
          <section>
            <SectionHeader id="g10-sec-transz-masodfoku-fuggvenyek" number={6} title="Másodfokú függvények" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-masodfoku-fuggvenyek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Másodfokú Függvények Tananyag"
                subtitle="Polinom alak átírása a(x-u)² + v kanonikus alakra, teljes négyzetté kiegészítés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-masodfoku-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-masodfoku-fuggvenyek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-masodfoku-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-masodfoku-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Másodfokú függvények grafikonja */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-masodfoku-grafikonja') && (
          <section>
            <SectionHeader id="g10-sec-transz-masodfoku-grafikonja" number={7} title="Másodfokú függvények grafikonja" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-masodfoku-fuggvenyek-grafikonja" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Másodfokú Grafikonok Tananyag"
                subtitle="A parabola ábrázolása 5 lépésben, segédfüggvény zérushelyei és teljes jellemzés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-masodfoku-grafikon-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-masodfoku-fuggvenyek-grafikonja" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-masodfoku-grafikon-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-masodfoku-grafikon-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Gyakorlás, alkalmazás */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-gyakorlas-alkalmazas') && (
          <section>
            <SectionHeader id="g10-sec-transz-gyakorlas-alkalmazas" number={8} title="Gyakorlás, alkalmazás" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-gyakorlas-alkalmazas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás és Alkalmazás Tananyag"
                subtitle="Területoptimalizálás kordonnal, hajítási modellek és grafikus egyenletmegoldás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-alkalmazas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-gyakorlas-alkalmazas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-transz-alkalmazas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-alkalmazas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-transz-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-transz-tudasproba" number={9} title="Gyakorlás, tudáspróba" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Fejezeti Tudáspróba Tananyag"
                subtitle="A transzformációk teljes szintézise, mesterképlet és összefoglaló elmélet"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-transz-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-10-fuggvenytranszformaciok-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Fejezeti Tudáspróba Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g10-transz-tudasproba-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-transz-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic V: Másodfokú egyenletek
  if (topicId === 'g10-masodfoku-egyenletek') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Teljes négyzetté kiegészítés */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-teljes-negyzet') && (
          <section>
            <SectionHeader id="g10-sec-quad-teljes-negyzet" number={1} title="Teljes négyzetté kiegészítés" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-teljes-negyzette-kiegeszites" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Teljes négyzetté kiegészítés Tananyag"
                subtitle="Hiányos egyenletek megoldása, geometriai négyzetkiegészítés és az (x ± d)² alakra hozás lépései"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-teljes-negyzet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-teljes-negyzette-kiegeszites" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-teljes-negyzet-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g10-quad-teljes-negyzet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Teljes négyzetté kiegészítés alkalmazása */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-teljes-negyzet-alkalmazasa') && (
          <section>
            <SectionHeader id="g10-sec-quad-teljes-negyzet-alkalmazasa" number={2} title="Teljes négyzetté kiegészítés alkalmazása" color="orange" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-teljes-negyzette-kiegeszites-alkalmazasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Alkalmazások és Szélsőértékek Tananyag"
                subtitle="Főegyüttható kiemelése és leosztása, törtekkel való négyzetkiegészítés és parabola csúcspontja"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-teljes-negyzet-alkalmazasa-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="orange"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-teljes-negyzette-kiegeszites-alkalmazasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-teljes-negyzet-alkalmazasa-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g10-quad-teljes-negyzet-alkalmazasa-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: A másodfokú egyenlet megoldóképlete */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-megoldokeplet') && (
          <section>
            <SectionHeader id="g10-sec-quad-megoldokeplet" number={3} title="A másodfokú egyenlet megoldóképlete" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-a-masodfoku-egyenlet-megoldokeplete" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Megoldóképlet és Diszkrimináns Tananyag"
                subtitle="A megoldóképlet 4a-s levezetése, a diszkrimináns szerepe és a 4 aranyszabály"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-megoldokeplet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-a-masodfoku-egyenlet-megoldokeplete" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-megoldokeplet-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g10-quad-megoldokeplet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Alkalmazzuk a megoldóképletet! */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-megoldokeplet-alkalmazasa') && (
          <section>
            <SectionHeader id="g10-sec-quad-megoldokeplet-alkalmazasa" number={4} title="Alkalmazzuk a megoldóképletet!" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-alkalmazzuk-a-megoldokepletet" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Megoldóképlet Gyakorlása Tananyag"
                subtitle="Összetett egyenletek 0-ra rendezése, törtes egyenletek kikötése és Viète-ellenőrzés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-megoldokeplet-alkalmazasa-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-alkalmazzuk-a-megoldokepletet" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-megoldokeplet-alkalmazasa-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="red"
                {...getTopicProgress('g10-quad-megoldokeplet-alkalmazasa-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Szöveges feladatok */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-szoveges-alap') && (
          <section>
            <SectionHeader id="g10-sec-quad-szoveges-alap" number={5} title="Szöveges feladatok" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-szoveges-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Szöveges Feladatok Tananyag"
                subtitle="Számelméleti feladványok, szomszédos számok, reciprokos és osztozkodási feladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-szoveges-alap-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-szoveges-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-szoveges-alap-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-quad-szoveges-alap-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Diszkrimináns */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-diszkriminans') && (
          <section>
            <SectionHeader id="g10-sec-quad-diszkriminans" number={6} title="Diszkrimináns" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-diszkriminans" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Diszkrimináns Tananyag"
                subtitle="A D = b² - 4ac jelentése, a gyökök száma, parabola és paraméteres vizsgálatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-diszkriminans-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-diszkriminans" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, puskákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-diszkriminans-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-quad-diszkriminans-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Szöveges feladatok geometriából */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-szoveges-geometria') && (
          <section>
            <SectionHeader id="g10-sec-quad-szoveges-geometria" number={7} title="Szöveges feladatok geometriából" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-szoveges-feladatok-geometriabol" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Geometriai Feladatok Tananyag"
                subtitle="Téglalapok, derékszögű háromszögek, kerti ösvények és sokszögek átlói"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-szoveges-geometria-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-szoveges-feladatok-geometriabol" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, puskákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-szoveges-geometria-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-quad-szoveges-geometria-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Másodfokú egyenletre visszavezethető feladatok */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-visszavezetheto') && (
          <section>
            <SectionHeader id="g10-sec-quad-visszavezetheto" number={8} title="Másodfokú egyenletre visszavezethető feladatok" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-masodfoku-egyenletre-visszavezetheto-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Visszavezethető Egyenletek Tananyag"
                subtitle="Bikvadratikus, törtes és gyökös egyenletek, helyettesítés és szorzattá alakítás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-visszavezetheto-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-masodfoku-egyenletre-visszavezetheto-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, puskákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-visszavezetheto-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-quad-visszavezetheto-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Pénzügyekkel kapcsolatos szöveges feladatok */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-szoveges-penzugy') && (
          <section>
            <SectionHeader id="g10-sec-quad-szoveges-penzugy" number={9} title="Pénzügyekkel kapcsolatos szöveges feladatok" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-penzugyekkel-kapcsolatos-szoveges-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Pénzügyi Modellek Tananyag"
                subtitle="Árváltozások, kamatos kamat, bevételoptimalizálás és költségmegosztás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-szoveges-penzugy-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-penzugyekkel-kapcsolatos-szoveges-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, puskákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-szoveges-penzugy-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-quad-szoveges-penzugy-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Szöveges feladatok mozgásról és munkavégzésről */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-szoveges-mozgas-munka') && (
          <section>
            <SectionHeader id="g10-sec-quad-szoveges-mozgas-munka" number={10} title="Szöveges feladatok mozgásról és munkavégzésről" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-szoveges-feladatok-mozgasrol-es-munkavegzesrol" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Mozgás és Munkavégzés Tananyag"
                subtitle="Sebesség, menetidő-különbségek, folyami hajózás és együttes munkavégzés"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-szoveges-mozgas-munka-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-szoveges-feladatok-mozgasrol-es-munkavegzesrol" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, puskákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-quad-szoveges-mozgas-munka-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-quad-szoveges-mozgas-munka-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-quad-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-quad-tudasproba" number={11} title="Gyakorlás, tudáspróba" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás és Tudáspróba Tananyag"
                subtitle="A fejezet átfogó összefoglalása, megoldási arzenál, visszavezetési atlasz és vizsgatippek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-quad-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-10-masodfoku-egyenletek-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz és Játékok"
                subtitle="90 kérdéses átfogó témazáró kvíz (szintenként 30 kérdés), párosító és rendező kihívások"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g10-quad-tudasproba-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g10-quad-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic VI: Egybevágóság és kör
  if (topicId === 'g10-egybevagosag-kor') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Háromszögek egybevágóságának alapesetei */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-haromszog-alapesetek') && (
          <section>
            <SectionHeader id="g10-sec-geo-haromszog-alapesetek" number={1} title="Háromszögek egybevágóságának alapesetei" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-haromszogek-egybevagosaganak-alapesetei" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Négy Egybevágósági Alapeset Tananyag"
                subtitle="o-o-o, o-sz-o, sz-o-sz, o-o-sz feltételek, az SSA csapda és alkalmazásuk"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-haromszog-alapesetek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-haromszogek-egybevagosaganak-alapesetei" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ábrákkal és beépített Wordwall játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-haromszog-alapesetek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-geo-haromszog-alapesetek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Egybevágó háromszögek */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-egybevago-haromszogek') && (
          <section>
            <SectionHeader id="g10-sec-geo-egybevago-haromszogek" number={2} title="Egybevágó háromszögek" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-egybevago-haromszogek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egybevágó Háromszögek Tananyag"
                subtitle="Egybevágósági transzformációk, szakaszok és szögek egyenlőségének levezetése"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-egybevago-haromszogek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-egybevago-haromszogek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, szimmetriákkal és bizonyítási lépésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-egybevago-haromszogek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-geo-egybevago-haromszogek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: A kör kerülete és területe */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-kor-kerulet-terulet') && (
          <section>
            <SectionHeader id="g10-sec-geo-kor-kerulet-terulet" number={3} title="A kör kerülete és területe" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-a-kor-kerulete-es-terulete" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Kör Kerülete és Területe Tananyag"
                subtitle="K = 2rπ és T = r²π összefüggések, a π definíciója és körgyűrűk"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-kor-kerulet-terulet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-a-kor-kerulete-es-terulete" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, kör metrika és körgyűrű feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-kor-kerulet-terulet-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g10-geo-kor-kerulet-terulet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Középponti szög, körív, körcikk */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-kozepponti-szog-iv-cikk') && (
          <section>
            <SectionHeader id="g10-sec-geo-kozepponti-szog-iv-cikk" number={4} title="Középponti szög, körív, körcikk" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-kozepponti-szog-koriv-korcikk" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Középponti Szög, Körív és Körcikk Tananyag"
                subtitle="Ívhossz és körcikk területe, arányosság a szöggel és kerületi szögek tétele"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-kozepponti-szog-iv-cikk-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-kozepponti-szog-koriv-korcikk" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, ívhossz, körcikk és szögszámítások"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-kozepponti-szog-iv-cikk-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-geo-kozepponti-szog-iv-cikk-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Körszámítások és összetett alakzatok */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-gyakorlas-kor') && (
          <section>
            <SectionHeader id="g10-sec-geo-gyakorlas-kor" number={5} title="Körszámítások és összetett alakzatok" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-gyakorlas-kor-alapok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Körszámítások és Összetett Alakzatok Tananyag"
                subtitle="Kombinált alakzatok, futópályák, beírt és körülírt körök feladatai lépésről lépésre"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-gyakorlas-kor-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-gyakorlas-kor-alapok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, összetett síkidomok és körrészek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-gyakorlas-kor-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-geo-gyakorlas-kor-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Körívek, körcikkek a mindennapokban */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-korivek-mindennapokban') && (
          <section>
            <SectionHeader id="g10-sec-geo-korivek-mindennapokban" number={6} title="Körívek, körcikkek a mindennapokban" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-korivek-korcikkek-a-mindennapokban" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Körívek és Körcikkek a Mindennapokban Tananyag"
                subtitle="Kerékpárok, fogaskerekek, szórásfejek és kanyarodási sugarak modellezése"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-korivek-mindennapokban-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-korivek-korcikkek-a-mindennapokban" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, forgómozgások és körmodellek a gyakorlatban"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-korivek-mindennapokban-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g10-geo-korivek-mindennapokban-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Sokszögek és körök */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-sokszogek-es-korok') && (
          <section>
            <SectionHeader id="g10-sec-geo-sokszogek-es-korok" number={7} title="Sokszögek és körök" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-sokszogek-es-korok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Sokszögek és Körök Kapcsolata Tananyag"
                subtitle="Szabályos n-szögek beírt és körülírt köre, húrnégyszögek, érintőnégyszögek és Thálész-tétel"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-sokszogek-es-korok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-sokszogek-es-korok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, húr- és érintőnégyszög tételek, szabályos sokszögek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-sokszogek-es-korok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g10-geo-sokszogek-es-korok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Érintőtrapézok és szabályos sokszögek */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-gyakorlas-sokszogek') && (
          <section>
            <SectionHeader id="g10-sec-geo-gyakorlas-sokszogek" number={8} title="Érintőtrapézok és szabályos sokszögek" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-gyakorlas-sokszogek-korok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Érintőtrapézok és Szabályos Sokszögek Tananyag"
                subtitle="Hatszögek, szimmetrikus és derékszögű érintőtrapézok, sokszögek metrikája"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-gyakorlas-sokszogek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-gyakorlas-sokszogek-korok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, összetett felvételi és érettségi típusfeladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-gyakorlas-sokszogek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g10-geo-gyakorlas-sokszogek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-geo-ismetles') && (
          <section>
            <SectionHeader id="g10-sec-geo-ismetles" number={9} title="Gyakorlás, tudáspróba" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-ismetles" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, Tudáspróba Tananyag"
                subtitle="A 4 alappillér: egybevágóság, kör metrika, szögek és sokszögek szintézise"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-geo-ismetles-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-10-egybevagosag-es-kor-ismetles" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Tudáspróba Kvíz"
                subtitle="30 feladat 3 szinten, átfogó felkészülés és témazáró tudáspróba"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-geo-ismetles-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-geo-ismetles-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic VII: Statisztika és valószínűségszámítás
  if (topicId === 'g10-statisztika-valoszinuseg') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Átlag, számtani közép */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-atlag-szamtani-kozep') && (
          <section>
            <SectionHeader id="g10-sec-stat-atlag-szamtani-kozep" number={1} title="Átlag, számtani közép" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-average-arithmetic-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Átlag, számtani közép Tananyag"
                subtitle="Egyszerű és súlyozott számtani közép, eltérések összege és célátlagok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-atlag-szamtani-kozep-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade10-average-arithmetic-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, mérleg modellel és beépített játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-atlag-szamtani-kozep-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-stat-atlag-szamtani-kozep-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Ráadás – Számtani közép, mértani közép */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-szamtani-mertani-kozep') && (
          <section>
            <SectionHeader id="g10-sec-stat-szamtani-mertani-kozep" number={2} title="Ráadás – Számtani közép, mértani közép" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-arithmetic-geometric-mean-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számtani és mértani közép Tananyag"
                subtitle="A nevezetes egyenlőtlenség, algebrai és Thálész-körös bizonyítás, szélsőérték-feladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-szamtani-mertani-kozep-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade10-arithmetic-geometric-mean-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, telekbekerítés, pénzügyek és beépített játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-szamtani-mertani-kozep-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-stat-szamtani-mertani-kozep-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Változások */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-valtozasok') && (
          <section>
            <SectionHeader id="g10-sec-stat-valtozasok" number={3} title="Változások" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-changes-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Változások Tananyag"
                subtitle="Abszolút és relatív változás, százalékpont, bázis- és láncviszonyszámok, bázis-eltolódás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-valtozasok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade10-changes-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, kerékpártúra, amortizáció, bázisszorzatok és játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-valtozasok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g10-stat-valtozasok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Számsokaságok statisztikai jellemzői */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-statisztikai-jellemzok') && (
          <section>
            <SectionHeader id="g10-sec-stat-statisztikai-jellemzok" number={4} title="Számsokaságok statisztikai jellemzői" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-summary-stats-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Statisztikai Jellemzők Tananyag"
                subtitle="Átlag, módusz, medián, terjedelem, robusztusság és adatrekonstrukció"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-statisztikai-jellemzok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade10-summary-stats-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, céges bérek, érettségi adatrekonstrukciók és játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-statisztikai-jellemzok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-stat-statisztikai-jellemzok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Osztályba sorolás, átlagok átlaga */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-osztalyba-sorolas-atlagok') && (
          <section>
            <SectionHeader id="g10-sec-stat-osztalyba-sorolas-atlagok" number={5} title="Osztályba sorolás, átlagok átlaga" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-class-interval-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Osztályba sorolás Tananyag"
                subtitle="Osztályközök, hisztogram, az átlagok átlaga csapda és súlyozott átlag"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-osztalyba-sorolas-atlagok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade10-class-interval-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, Bence példája, izzók élettartama és játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-osztalyba-sorolas-atlagok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-stat-osztalyba-sorolas-atlagok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Véletlen? – Relatív gyakoriság */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-veletlen-relativ-gyakorisag') && (
          <section>
            <SectionHeader id="g10-sec-stat-veletlen-relativ-gyakorisag" number={6} title="Véletlen? – Relatív gyakoriság" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-random-frequency-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Relatív Gyakoriság Tananyag"
                subtitle="Véletlen kísérletek, érmedobások, a relatív gyakoriság stabilitása és Tibor csapdája"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-veletlen-relativ-gyakorisag-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade10-random-frequency-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, 3 érme esetei, 850 kockadobás és stabilitási játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-veletlen-relativ-gyakorisag-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g10-stat-veletlen-relativ-gyakorisag-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Megismerhető véletlen */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-megismerheto-veletlen') && (
          <section>
            <SectionHeader id="g10-sec-stat-megismerheto-veletlen" number={7} title="Megismerhető véletlen" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-classical-prob-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Klasszikus Valószínűség Tananyag"
                subtitle="Laplace-modell, két dobókocka 36 esete, Zsombor csapdája és fair játékok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-megismerheto-veletlen-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade10-classical-prob-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, két kocka összege és szorzata, Kő-papír-olló-gyík-Spock"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-megismerheto-veletlen-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g10-stat-megismerheto-veletlen-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Biztos, lehetetlen, véletlen */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-biztos-lehetetlen-veletlen') && (
          <section>
            <SectionHeader id="g10-sec-stat-biztos-lehetetlen-veletlen" number={8} title="Biztos, lehetetlen, véletlen" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-event-certainty-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Biztos és Véletlen Tananyag"
                subtitle="Eseménytípusok, komplementerek, kizáró események és dinamikus arányok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-biztos-lehetetlen-veletlen-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade10-event-certainty-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, gyöngyök, müzliszeletek és repülőutasok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-biztos-lehetetlen-veletlen-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g10-stat-biztos-lehetetlen-veletlen-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Valószínűség a gyakorlatban */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-valoszinuseg-gyakorlatban') && (
          <section>
            <SectionHeader id="g10-sec-stat-valoszinuseg-gyakorlatban" number={9} title="Valószínűség a gyakorlatban" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade10-practical-prob-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlati Valószínűség Tananyag"
                subtitle="Logikai szita, Venn-diagramok, véradók, biztosítási adatok és sorrendek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-valoszinuseg-gyakorlatban-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade10-practical-prob-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, 36 fős osztály, orvosi táblázatok és felelések"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-stat-valoszinuseg-gyakorlatban-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g10-stat-valoszinuseg-gyakorlatban-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-stat-gyakorlas-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-stat-gyakorlas-tudasproba" number={10} title="Gyakorlás, tudáspróba" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-statisztika-es-valoszinusegszamitas-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Fejezeti Tudáspróba Tananyag"
                subtitle="Átfogó szintézis, Jánosék almái, 30 fős érettségi jegyeloszlás és mesterfeladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-stat-gyakorlas-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-statisztika-es-valoszinusegszamitas-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 válogatott feladat 3 szinten (30 kérdés szintenként!), érettségi és felvételi példákkal"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g10-stat-gyakorlas-tudasproba-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-stat-gyakorlas-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic VIII: Egyenletek és egyenlőtlenségek
  if (topicId === 'g10-egyenletek-egyenlotlensegek') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Ekvivalens egyenletek */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-ekvivalens-egyenletek') && (
          <section>
            <SectionHeader id="g10-sec-eq-ekvivalens-egyenletek" number={1} title="Ekvivalens egyenletek" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-ekvivalens-egyenletek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Ekvivalens egyenletek Tananyag"
                subtitle="Azonos lépések, mérlegelv, hamis gyökök és gyökvesztés megelőzése"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-ekvivalens-egyenletek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-ekvivalens-egyenletek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, mérleg modellel és beépített játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-ekvivalens-egyenletek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-eq-ekvivalens-egyenletek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Gyökös egyenletek */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-gyokos-egyenletek') && (
          <section>
            <SectionHeader id="g10-sec-eq-gyokos-egyenletek" number={2} title="Gyökös egyenletek" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-gyokos-egyenletek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyökös egyenletek Tananyag"
                subtitle="Kikötések, gyökjel izolálása, négyzetre emelés és hamis gyökök kizárása"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-gyokos-egyenletek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-gyokos-egyenletek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, beépített párosító és csoportosító játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-gyokos-egyenletek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g10-eq-gyokos-egyenletek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Ráadás – Laboratóriumi fejlesztések */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-laboratoriumi-fejlesztesek') && (
          <section>
            <SectionHeader id="g10-sec-eq-laboratoriumi-fejlesztesek" number={3} title="Ráadás – Laboratóriumi fejlesztések" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-laboratoriumi-fejlesztesek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Laboratóriumi modellek Tananyag"
                subtitle="Keverési és hígítási törvény, együttes munka, műszaki képletek"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-laboratoriumi-fejlesztesek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-laboratoriumi-fejlesztesek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 gyakorlati feladat 3 szinten, beépített párosító és csoportosító játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-laboratoriumi-fejlesztesek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-eq-laboratoriumi-fejlesztesek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Másodfokú egyenlőtlenségek */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-masodfoku-egyenlotlensegek') && (
          <section>
            <SectionHeader id="g10-sec-eq-masodfoku-egyenlotlensegek" number={4} title="Másodfokú egyenlőtlenségek" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-masodfoku-egyenlotlensegek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Grafikus és Előjeltáblázatos Megoldás"
                subtitle="Parabolák zérushelyei és állása, intervallum-megoldások és interaktív labor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-masodfoku-egyenlotlensegek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-masodfoku-egyenlotlensegek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, beépített párosító és rendszerező játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-masodfoku-egyenlotlensegek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-eq-masodfoku-egyenlotlensegek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-gyakorlas-egyenlotlensegek') && (
          <section>
            <SectionHeader id="g10-sec-eq-gyakorlas-egyenlotlensegek" number={5} title="Gyakorlás" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-gyakorlas-egyenlotlensegek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Törtes és Abszolútértékes Egyenlőtlenségek"
                subtitle="Közös nevező, tényezők előjele, abszolútérték és interaktív labor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-gyakorlas-egyenlotlensegek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-gyakorlas-egyenlotlensegek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, beépített párosító és rendszerező játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-gyakorlas-egyenlotlensegek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-eq-gyakorlas-egyenlotlensegek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Polinom gyöktényezős alakja */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-polinom-gyoktenyezos-alakja') && (
          <section>
            <SectionHeader id="g10-sec-eq-polinom-gyoktenyezos-alakja" number={6} title="Polinom gyöktényezős alakja" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-polinom-gyoktenyezos-alakja" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Másodfokú Szorzattá Alakítás"
                subtitle="a(x - x₁)(x - x₂) képlet, algebrai törtek egyszerűsítése és labor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-polinom-gyoktenyezos-alakja-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-polinom-gyoktenyezos-alakja" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, beépített párosító és rendszerező játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-polinom-gyoktenyezos-alakja-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g10-eq-polinom-gyoktenyezos-alakja-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Ráadás – Viète-formulák! */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-viete-formulak') && (
          <section>
            <SectionHeader id="g10-sec-eq-viete-formulak" number={7} title="Ráadás – Viète-formulák!" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-viete-formulak" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyökök és Együtthatók Összefüggései"
                subtitle="Viète-formulák, szimmetrikus kifejezések, előjelek és interaktív labor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-viete-formulak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-viete-formulak" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, beépített párosító és rendszerező játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-viete-formulak-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g10-eq-viete-formulak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Csoportverseny */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-csoportverseny') && (
          <section>
            <SectionHeader id="g10-sec-eq-csoportverseny" number={8} title="Csoportverseny" color="pink" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-csoportverseny" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Kooperatív Csapatverseny"
                subtitle="Gyorsasági Viète-reflexek, detektív hibakeresés és interaktív aréna"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-csoportverseny-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="pink"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-csoportverseny" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, beépített párosító és rendszerező játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-csoportverseny-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g10-eq-csoportverseny-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Ráadás – Másodfokú egyenletrendszerek */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-masodfoku-egyenletrendszerek') && (
          <section>
            <SectionHeader id="g10-sec-eq-masodfoku-egyenletrendszerek" number={9} title="Ráadás – Másodfokú egyenletrendszerek" color="orange" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-masodfoku-egyenletrendszerek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Kétismeretlenes Nemlineáris Rendszerek"
                subtitle="Behelyettesítés, szimmetrikus rendszerek, tagelimináció és interaktív labor"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-masodfoku-egyenletrendszerek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="orange"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-masodfoku-egyenletrendszerek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, beépített párosító és rendszerező játékkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-eq-masodfoku-egyenletrendszerek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g10-eq-masodfoku-egyenletrendszerek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-eq-gyakorlas-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-eq-gyakorlas-tudasproba" number={10} title="Gyakorlás, tudáspróba" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Fejezeti Tudáspróba Tananyag"
                subtitle="Átfogó szintézis, ekvivalens átalakítások, egyenlőtlenségek és érettségi javítókulcs"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-eq-gyakorlas-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-10-egyenletek-es-egyenlotlensegek-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 válogatott feladat 3 szinten (30 kérdés szintenként!), érettségi és felvételi példákkal"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g10-eq-gyakorlas-tudasproba-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g10-eq-gyakorlas-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic IX: Hasonlóság
  if (topicId === 'g10-hasonlosag') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Középpontos nagyítás, kicsinyítés */}
        {(showAll || activeSubSectionId === 'g10-sec-has-nagyitas-kicsinyites') && (
          <section>
            <SectionHeader id="g10-sec-has-nagyitas-kicsinyites" number={1} title="Középpontos nagyítás, kicsinyítés" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-kozeppontos-nagyitas-kicsinyites" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Középpontos nagyítás Tananyag"
                subtitle="Centrum és arány, képpontok szerkesztése, aránytartás és méretek változása"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-nagyitas-kicsinyites-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-kozeppontos-nagyitas-kicsinyites" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, dinamikus laboratóriummal és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-nagyitas-kicsinyites-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g10-has-nagyitas-kicsinyites-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Középpontos hasonlóság */}
        {(showAll || activeSubSectionId === 'g10-sec-has-kozeppontos-hasonlosag') && (
          <section>
            <SectionHeader id="g10-sec-has-kozeppontos-hasonlosag" number={2} title="Középpontos hasonlóság" color="orange" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-kozeppontos-hasonlosag" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Középpontos hasonlóság Tananyag"
                subtitle="Fixpontok, fixegyenesek, invarianciák, körök és térbeli testek hasonlósága"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-kozeppontos-hasonlosag-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="orange"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-kozeppontos-hasonlosag" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, érintőkkel, invarianciákkal és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-kozeppontos-hasonlosag-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g10-has-kozeppontos-hasonlosag-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Geometriai hozzárendelések */}
        {(showAll || activeSubSectionId === 'g10-sec-has-geometriai-hozzarendelesek') && (
          <section>
            <SectionHeader id="g10-sec-has-geometriai-hozzarendelesek" number={3} title="Geometriai hozzárendelések" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-geometriai-hozzarendelesek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Geometriai hozzárendelések Tananyag"
                subtitle="Leképezések hierarchiája, merőleges vetítés, vetületi képlet, napóra és munka"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-geometriai-hozzarendelesek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-geometriai-hozzarendelesek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, vetületekkel, hierarchiával és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-geometriai-hozzarendelesek-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g10-has-geometriai-hozzarendelesek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Hasonlóság */}
        {(showAll || activeSubSectionId === 'g10-sec-has-hasonlosag-alapjai') && (
          <section>
            <SectionHeader id="g10-sec-has-hasonlosag-alapjai" number={4} title="Hasonlóság" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-hasonlosag" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hasonlóság Tananyag"
                subtitle="Hasonlósági transzformáció, kerület-, terület- és térfogatarányok, tervrajzok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-hasonlosag-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-hasonlosag" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, skálázási törvényekkel, tervrajzokkal és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-hasonlosag-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="red"
                {...getTopicProgress('g10-has-hasonlosag-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Ráadás – Mit mutat a tervrajz? */}
        {(showAll || activeSubSectionId === 'g10-sec-has-tervrajz') && (
          <section>
            <SectionHeader id="g10-sec-has-tervrajz" number={5} title="Ráadás – Mit mutat a tervrajz?" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-mit-mutat-a-tervrajz" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Mit mutat a tervrajz? Tananyag"
                subtitle="Méretarányok, műszaki kótázás, a Gyulai Várfürdő tartóváza és úszómedencéje"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-tervrajz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-mit-mutat-a-tervrajz" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, mérnöki számításokkal, Lovarda-projekttel és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-tervrajz-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="blue"
                {...getTopicProgress('g10-has-tervrajz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Alkalmazzuk a hasonlóságot! */}
        {(showAll || activeSubSectionId === 'g10-sec-has-alkalmazzuk-hasonlosagot') && (
          <section>
            <SectionHeader id="g10-sec-has-alkalmazzuk-hasonlosagot" number={6} title="Alkalmazzuk a hasonlóságot!" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-alkalmazzuk-a-hasonlosagot" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Alkalmazzuk a hasonlóságot! Tananyag"
                subtitle="Közvetett magasság- és távolságmérés, Thálész-módszer, margó-csapda, biometria"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-alkalmazzuk-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-alkalmazzuk-a-hasonlosagot" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, terepi mérésekkel, érettségi logikával és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-alkalmazzuk-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g10-has-alkalmazzuk-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Ráadás – Párhuzamos szelők tétele */}
        {(showAll || activeSubSectionId === 'g10-sec-has-parhuzamos-szelok') && (
          <section>
            <SectionHeader id="g10-sec-has-parhuzamos-szelok" number={7} title="Ráadás – Párhuzamos szelők tétele" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-parhuzamos-szelok-tetele" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Párhuzamos szelők tétele Tananyag"
                subtitle="Párhuzamos szelők és szelőszakaszok, trapéz-szár csapda, szakaszfelosztás és telekosztás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-parhuzamos-szelok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-parhuzamos-szelok-tetele" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, szelőtétel aránypárok, telekosztás és szerkesztési eljárások"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-parhuzamos-szelok-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g10-has-parhuzamos-szelok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Háromszögek hasonlósága */}
        {(showAll || activeSubSectionId === 'g10-sec-has-haromszogek-hasonlosaga') && (
          <section>
            <SectionHeader id="g10-sec-has-haromszogek-hasonlosaga" number={8} title="Háromszögek hasonlósága" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-haromszogek-hasonlosaga" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Háromszögek hasonlósága Tananyag"
                subtitle="A 4 hasonlósági alapeset, matrózok szögátlagolása, felhőkarcolók skálázása, érettségi geometriai konfigurációk"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-haromszogek-hasonlosaga-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-haromszogek-hasonlosaga" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, alapesetek tesztelése, homokóra, téglalap negyedelőpont és derékszögű trapéz"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-haromszogek-hasonlosaga-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-has-haromszogek-hasonlosaga-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Háromszög középvonalai és súlyvonalai */}
        {(showAll || activeSubSectionId === 'g10-sec-has-kozepvonalak-sulyvonalak') && (
          <section>
            <SectionHeader id="g10-sec-has-kozepvonalak-sulyvonalak" number={9} title="Háromszög középvonalai és súlyvonalai" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-haromszog-kozepvonalai-es-sulyvonalai" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Középvonalak és súlyvonalak Tananyag"
                subtitle="Középvonal-tétel (k = c/2), súlypont 2:1 osztása, területfelezés (T/2, T/4, T/6) és derékszögű átfogó-súlyvonal"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-kozepvonalak-sulyvonalak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-haromszog-kozepvonalai-es-sulyvonalai" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, középvonal- és súlypont-számítások, Pitagoraszi hármasok és bizonyítások"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-kozepvonalak-sulyvonalak-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g10-has-kozepvonalak-sulyvonalak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Ráadás – Magasságtétel, befogótétel */}
        {(showAll || activeSubSectionId === 'g10-sec-has-magassag-befogotetel') && (
          <section>
            <SectionHeader id="g10-sec-has-magassag-befogotetel" number={10} title="Ráadás – Magasságtétel, befogótétel" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-magassagtetel-befogotetel" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Magasságtétel és befogótétel Tananyag"
                subtitle="m = √(p·q), a = √(p·c), b = √(q·c), Pitagorasz-tétel levezetése és AM-GM egyenlőtlenség Thálész-félkörrel"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-magassag-befogotetel-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-magassagtetel-befogotetel" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, magasságtétel, befogótétel, mértani közép és Pitagorasz levezetések ábrákkal és játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-magassag-befogotetel-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g10-has-magassag-befogotetel-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g10-sec-has-tudasproba') && (
          <section>
            <SectionHeader id="g10-sec-has-tudasproba" number={11} title="Gyakorlás, tudáspróba" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-10-hasonlosag-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlás, tudáspróba Tananyag"
                subtitle="Fejezeti összefoglaló elmélet, alaptételek, skálázási törvények, laboratóriumok és levezetések"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g10-has-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-10-hasonlosag-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (30 feladat/szint), átfogó fejezeti témazáró tudáspróba ábrákkal és beépített játékokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g10-has-tudasproba-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g10-has-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic X: Év végi ismétlés
  if (topicId === 'g10-ev-vegi-ismetles') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {(showAll || activeSubSectionId === 'g10-sec-ev-vegi-ismetles-hamarosan') && (
          <section>
            <SectionHeader id="g10-sec-ev-vegi-ismetles-hamarosan" number={1} title="Év végi ismétlés" color="violet" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <ActivityPlaceholder
                title="Év végi átfogó ismétlés"
                subtitle="A 10. osztályos tananyag témaköreit átfogó feladatsorok és érettségi előkészítő tudáspróbák hamarosan elérhetők."
                type="Hamarosan"
                emoji="⏳"
                disabled={true}
                icon={<Clock className="w-6 h-6" />}
                color="violet"
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Fallback for other Grade 10 topics: textbook materials
  return (
    <div className="py-2">
      <div className="mb-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-blue-500" />
        <p className="text-sm font-medium text-blue-700 italic">
          10. osztályos tankönyvi tananyagok, feladatgyűjtemények és segédletek.
        </p>
      </div>
      <MaterialGallery
        grade="high-2"
        onView={onMaterialSelect || (() => { })}
      />
    </div>
  );
};

export default Grade10View;
