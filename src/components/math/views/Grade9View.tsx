import React from 'react';
import { GradeViewProps } from './types';
import { SectionHeader } from '@/components/math/shared/SectionHeader';
import { ActivityPlaceholder } from '@/components/math/shared/ActivityPlaceholder';
import { LessonVideoCards } from '@/components/video/LessonVideos';
import { MaterialGallery } from '@/components/math/shared/MaterialGallery';
import {
  ArrowRightLeft,
  Award,
  Binary,
  Blocks,
  BookOpen,
  Boxes,
  Brain,
  Calculator,
  CheckCircle2,
  CircleDot,
  Coins,
  Compass,
  Divide,
  GitFork,
  Hash,
  HelpCircle,
  Layers,
  LayoutGrid,
  ListOrdered,
  Lock,
  MoveHorizontal,
  Network,
  Percent,
  PieChart,
  Repeat,
  Scale,
  Share2,
  Shuffle,
  Sparkles,
  Split,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Variable,
  Zap
} from 'lucide-react';
import { useQuizProgress } from '@/hooks/useQuizProgress';

export const Grade9View: React.FC<GradeViewProps> = ({
  topicId,
  selectedGrade,
  activeSubSectionId,
  onActivitySelect,
  onMaterialSelect,
}) => {
  const { getTopicProgress } = useQuizProgress();

  // Topic I: Kombinatorika, halmazok
  if (topicId === 'g9-kombinatorika-halmazok') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Hányféleképpen lehet? */}
        {(showAll || activeSubSectionId === 'g9-sec-hanyfelekeppen') && (
          <section>
            <SectionHeader id="g9-sec-hanyfelekeppen" number={1} title="Hányféleképpen lehet?" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="how-many-ways-theory-document" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hányféleképpen lehet? Tananyag"
                subtitle="Szisztematikus felsorolás, fadiagramok és szabályok"
                type="Tananyag"
                emoji="🌲"
                onClick={() => onActivitySelect('g9-komb-hanyfelekeppen-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="how-many-ways-theory-document" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, magyarázatokkal"
                type="Kvíz"
                emoji="🎲"
                onClick={() => onActivitySelect('g9-komb-hanyfelekeppen-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-komb-hanyfelekeppen-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Gráfok */}
        {(showAll || activeSubSectionId === 'g9-sec-grafok') && (
          <section>
            <SectionHeader id="g9-sec-grafok" number={2} title="Gráfok" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="graphs-theory-document" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gráfok Tananyag"
                subtitle="Csúcsok, élek, fokszámok, Euler-tétel és hálózatmodellek"
                type="Tananyag"
                emoji="🕸️"
                onClick={() => onActivitySelect('g9-komb-grafok-theory', topicId)}
                icon={<Network className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="graphs-theory-document" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, kézfogási lemmával"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-grafok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-komb-grafok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Számzárak */}
        {(showAll || activeSubSectionId === 'g9-sec-szamzarak') && (
          <section>
            <SectionHeader id="g9-sec-szamzarak" number={3} title="Számzárak" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-kombinatorika-halmazok-szamzarak" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számzárak és Kódok Tananyag"
                subtitle="Bőröndzárak, PIN kódok, rendszámok, n^k képlet és megkötések"
                type="Tananyag"
                emoji="🔒"
                onClick={() => onActivitySelect('g9-komb-szamzarak-theory', topicId)}
                icon={<Lock className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-kombinatorika-halmazok-szamzarak" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, komplementer szabály és jelszavak"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-szamzarak-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-komb-szamzarak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Folytatjuk az összeszámlálást */}
        {(showAll || activeSubSectionId === 'g9-sec-osszeszamlalas') && (
          <section>
            <SectionHeader id="g9-sec-osszeszamlalas" number={4} title="Folytatjuk az összeszámlálást" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="counting-cont-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Permutációk és Sorbarendezések Tananyag"
                subtitle="Faktoriális (n!), sorbarendezések, ültetési rendek, körasztal és kézfogások"
                type="Tananyag"
                emoji="🔀"
                onClick={() => onActivitySelect('g9-komb-osszeszamlalas-theory', topicId)}
                icon={<Shuffle className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="counting-cont-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, körasztal, dobogók és blokk-trükk"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-osszeszamlalas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-komb-osszeszamlalas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g9-sec-gyakorlas-kombi') && (
          <section>
            <SectionHeader id="g9-sec-gyakorlas-kombi" number={5} title="Gyakorlás (Kombinatorika)" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="combinatorics-practice-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Kombinatorika Feladattár és Gyakorlás"
                subtitle="Összetett típusfeladatok, Dirichlet-skatulyaelv, kézfogási tétel és esetszétválasztás"
                type="Tananyag"
                emoji="📝"
                onClick={() => onActivitySelect('g9-komb-gyakorlas-theory', topicId)}
                icon={<Brain className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="combinatorics-practice-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, skatulya-elv és típusfeladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-gyakorlas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g9-komb-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Halmazok */}
        {(showAll || activeSubSectionId === 'g9-sec-halmazok') && (
          <section>
            <SectionHeader id="g9-sec-halmazok" number={6} title="Halmazok" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="sets-concept-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Halmaz Fogalma és Részhalmazai Tananyag"
                subtitle="Eleme/nem eleme reláció, nevezetes számhalmazok (N, Z, Q, Q*, R), 2ⁿ részhalmaz"
                type="Tananyag"
                emoji="⭕"
                onClick={() => onActivitySelect('g9-komb-halmazok-theory', topicId)}
                icon={<CircleDot className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="sets-concept-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, számhalmazok, hatványhalmaz és párosító módok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-halmazok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g9-komb-halmazok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Halmazok uniója, metszete, különbsége */}
        {(showAll || activeSubSectionId === 'g9-sec-halmaz-muveletek') && (
          <section>
            <SectionHeader id="g9-sec-halmaz-muveletek" number={7} title="Halmazok uniója, metszete, különbsége" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="set-operations-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Halmazműveletek Tananyag"
                subtitle="Metszet (∩), unió (∪), különbség (\\), komplementer és De Morgan szabályok"
                type="Tananyag"
                emoji="⋂"
                onClick={() => onActivitySelect('g9-komb-halmaz-muveletek-theory', topicId)}
                icon={<Split className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="set-operations-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, Venn-diagramok és De Morgan azonosságok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-halmaz-muveletek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-komb-halmaz-muveletek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: A szitaformula */}
        {(showAll || activeSubSectionId === 'g9-sec-szitaformula') && (
          <section>
            <SectionHeader id="g9-sec-szitaformula" number={8} title="A szitaformula" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="sieve-formula-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Szitaformula Tananyag"
                subtitle="Két és három halmaz szitaformulája, Poincaré-elv, oszthatóság és Venn kitöltés"
                type="Tananyag"
                emoji="📊"
                onClick={() => onActivitySelect('g9-komb-szitaformula-theory', topicId)}
                icon={<PieChart className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="sieve-formula-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, szöveges felmérések és oszthatósági szita"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-szitaformula-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-komb-szitaformula-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Intervallumok */}
        {(showAll || activeSubSectionId === 'g9-sec-intervallumok') && (
          <section>
            <SectionHeader id="g9-sec-intervallumok" number={9} title="Intervallumok" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="intervals-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Intervallumok Tananyag"
                subtitle="Nyílt, zárt, félig nyílt és végtelen intervallumok, metszet, unió, különbség és interaktív labor"
                type="Tananyag"
                emoji="📏"
                onClick={() => onActivitySelect('g9-komb-intervallumok-theory', topicId)}
                icon={<MoveHorizontal className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="intervals-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, számegyenesek, halmazműveletek és párosító módok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-intervallumok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-komb-intervallumok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g9-sec-gyakorlas-halmaz') && (
          <section>
            <SectionHeader id="g9-sec-gyakorlas-halmaz" number={10} title="Gyakorlás (Halmazok)" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="sets-practice-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Halmazok Gyakorlása Tananyag"
                subtitle="Összetett halmazműveletek, szimmetrikus differencia, szitaformula és interaktív labor"
                type="Tananyag"
                emoji="🟣"
                onClick={() => onActivitySelect('g9-komb-gyakorlas-halmaz-theory', topicId)}
                icon={<Layers className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="sets-practice-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, szitaformula, számhalmazok és párosító játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-gyakorlas-halmaz-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g9-komb-gyakorlas-halmaz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g9-sec-tudasproba') && (
          <section>
            <SectionHeader id="g9-sec-tudasproba" number={11} title="Gyakorlás, tudáspróba" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="knowledge-test-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Fejezeti Összefoglalás & Tudáspróba Tananyag"
                subtitle="A fejezet 6 alappillére, 5-módos laboratórium és 100 pontos mintadolgozat részletes megoldással"
                type="Tananyag"
                emoji="🏆"
                onClick={() => onActivitySelect('g9-komb-tudasproba-theory', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="knowledge-test-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="I. Fejezeti Témazáró Kvíz"
                subtitle="90 átfogó feladat, 30 kérdés szintenként, érettségi típusok és játékmódok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-komb-tudasproba-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g9-komb-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic II: A számok világa
  if (topicId === 'g9-szamok-vilaga') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Műveletek számhalmazokban */}
        {(showAll || activeSubSectionId === 'g9-sec-muveletek-szamhalmazokban') && (
          <section>
            <SectionHeader id="g9-sec-muveletek-szamhalmazokban" number={1} title="Műveletek számhalmazokban" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="numbersets-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Műveletek Számhalmazokban Tananyag"
                subtitle="N, Z, Q, Q*, R hierarchiája, axiómák és műveleti zártság"
                type="Tananyag"
                emoji="🔢"
                onClick={() => onActivitySelect('g9-szamok-muveletek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="numbersets-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, zártsági ellenpéldákkal és magyarázatokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-muveletek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-szamok-muveletek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Számolás törtekkel */}
        {(showAll || activeSubSectionId === 'g9-sec-szamolas-tortekkel') && (
          <section>
            <SectionHeader id="g9-sec-szamolas-tortekkel" number={2} title="Számolás törtekkel" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="fractions-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számolás Törtekkel Tananyag"
                subtitle="Közönséges és emeletes törtek műveletei, egyszerűsítés és törtrész"
                type="Tananyag"
                emoji="➗"
                onClick={() => onActivitySelect('g9-szamok-tortek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="fractions-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi feladatokkal és levezetésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-tortek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-szamok-tortek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Racionális és irracionális számok */}
        {(showAll || activeSubSectionId === 'g9-sec-racionalis-irracionalis') && (
          <section>
            <SectionHeader id="g9-sec-racionalis-irracionalis" number={3} title="Racionális és irracionális számok" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="rational-irrational-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Racionális és Irracionális Számok Tananyag"
                subtitle="Tizedestört alakok (2 és 5 szabálya), szakaszos törtek átírása, √2 indirekt bizonyítása"
                type="Tananyag"
                emoji="♾️"
                onClick={() => onActivitySelect('g9-szamok-racionalis-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="rational-irrational-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, tankönyvi és érettségi típusfeladatokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-racionalis-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="amber"
                {...getTopicProgress('g9-szamok-racionalis-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Arányosság */}
        {(showAll || activeSubSectionId === 'g9-sec-aranyossag') && (
          <section>
            <SectionHeader id="g9-sec-aranyossag" number={4} title="Arányosság" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="proportionality-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Arányosság Tananyag"
                subtitle="Egyenes és fordított arányosság, aránypárok alaptétele, hármasszabály és hiperbolák"
                type="Tananyag"
                emoji="📈"
                onClick={() => onActivitySelect('g9-szamok-aranyossag-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="proportionality-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, életszerű feladatokkal és részletes levezetésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-aranyossag-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-szamok-aranyossag-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Arányos osztás */}
        {(showAll || activeSubSectionId === 'g9-sec-aranyos-osztas') && (
          <section>
            <SectionHeader id="g9-sec-aranyos-osztas" number={5} title="Arányos osztás" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="proportional-division-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Arányos Osztás Tananyag"
                subtitle="4 lépéses algoritmus, háromszög szögei, kerület, receptek és interaktív labor"
                type="Tananyag"
                emoji="🍰"
                onClick={() => onActivitySelect('g9-szamok-aranyos-osztas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="proportional-division-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, életszerű feladatokkal és részletes levezetésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-aranyos-osztas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g9-szamok-aranyos-osztas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Százalékszámítás */}
        {(showAll || activeSubSectionId === 'g9-sec-szazalekszamitas') && (
          <section>
            <SectionHeader id="g9-sec-szazalekszamitas" number={6} title="Százalékszámítás" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="percentage-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Százalékszámítás Tananyag"
                subtitle="3 alapképlet, szorzótényezős módszer (ÁFA, akciók), kördiagramok és interaktív labor"
                type="Tananyag"
                emoji="％"
                onClick={() => onActivitySelect('g9-szamok-szazalek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="percentage-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, életszerű feladatokkal és részletes levezetésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-szazalek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-szamok-szazalek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Hatványozás */}
        {(showAll || activeSubSectionId === 'g9-sec-hatvanyozas') && (
          <section>
            <SectionHeader id="g9-sec-hatvanyozas" number={7} title="Hatványozás" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="powers-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hatványozás és Azonosságok"
                subtitle="Hatványalap, kitevő, nulladik és negatív kitevők, 5 alapazonosság és érettségi alkalmazások"
                type="Tananyag"
                emoji="⚡"
                onClick={() => onActivitySelect('g9-szamok-hatvany-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="powers-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, azonosságok, kiemelés és párosító játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-hatvany-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-szamok-hatvany-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g9-sec-gyakorlas-hatvany') && (
          <section>
            <SectionHeader id="g9-sec-gyakorlas-hatvany" number={8} title="Gyakorlás (Hatványozás)" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-gyakorlas-hatvanyozas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Hatványozás Gyakorlása"
                subtitle="Összetett törtkifejezések, prímalapra bontás, kiemelés és nagyságrendi összehasonlítás"
                type="Tananyag"
                emoji="📝"
                onClick={() => onActivitySelect('g9-szamok-gyakorlas-hatvany-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-gyakorlas-hatvanyozas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, érettségi típuspéldák és párosító játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-gyakorlas-hatvany-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g9-szamok-gyakorlas-hatvany-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: A négyzetgyök */}
        {(showAll || activeSubSectionId === 'g9-sec-negyzetgyok') && (
          <section>
            <SectionHeader id="g9-sec-negyzetgyok" number={9} title="A négyzetgyök" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-a-negyzetgyok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Négyzetgyök és Azonosságai"
                subtitle="Definíció nemnegatív számokra, √(x²) = |x|, szorzat/hányados gyöke, kiemelés és gyöktelenítés"
                type="Tananyag"
                emoji="√"
                onClick={() => onActivitySelect('g9-szamok-negyzetgyok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-a-negyzetgyok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, műveleti technikák, abszolút érték és párosító játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-negyzetgyok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-szamok-negyzetgyok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Számok normálalakja */}
        {(showAll || activeSubSectionId === 'g9-sec-szamok-normalalakja') && (
          <section>
            <SectionHeader id="g9-sec-szamok-normalalakja" number={10} title="Számok normálalakja" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-szamok-normalalakja" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számok Normálalakja Tananyag"
                subtitle="a · 10^k alak, 1 ≤ |a| < 10, tizedesvessző léptetése, mikro- és makrovilág, számológép kijelző"
                type="Tananyag"
                emoji="🔬"
                onClick={() => onActivitySelect('g9-szamok-normalalak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-szamok-normalalakja" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, érettségi típusfeladatok, párosító és rendező játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-normalalak-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-szamok-normalalak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Számolás normálalakkal */}
        {(showAll || activeSubSectionId === 'g9-sec-szamolas-normalalakkal') && (
          <section>
            <SectionHeader id="g9-sec-szamolas-normalalakkal" number={11} title="Számolás normálalakkal" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-szamolas-normalalakkal" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számolás Normálalakkal Tananyag"
                subtitle="Szorzás, osztás, hatványozás, összeadás közös kitevővel, SI prefixumok és interaktív labor"
                type="Tananyag"
                emoji="🔢"
                onClick={() => onActivitySelect('g9-szamok-szamolas-normalalak-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-szamolas-normalalakkal" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, érettségi alkalmazások, párosító és rendező játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-szamolas-normalalak-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-szamok-szamolas-normalalak-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: Kamatos kamat */}
        {(showAll || activeSubSectionId === 'g9-sec-kamatos-kamat') && (
          <section>
            <SectionHeader id="g9-sec-kamatos-kamat" number={12} title="Kamatos kamat" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-kamatos-kamat" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Kamatos Kamat Tananyag"
                subtitle="Tn = T0 · q^n, kamattényező, egyszerű vs. kamatos kamat, értékcsökkenés és interaktív labor"
                type="Tananyag"
                emoji="💰"
                onClick={() => onActivitySelect('g9-szamok-kamatos-kamat-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-kamatos-kamat" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, életszerű pénzügyi modellek, párosító és rendező játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-szamok-kamatos-kamat-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-szamok-kamatos-kamat-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g9-sec-tudasproba-szamok') && (
          <section>
            <SectionHeader id="g9-sec-tudasproba-szamok" number={13} title="Gyakorlás, tudáspróba" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Összefoglalás & Tudáspróba Tananyag"
                subtitle="A 12 témakör átfogó szintézise, témazáró és érettségi mintapéldák, 100 pontos mintadolgozat és interaktív labor"
                type="Tananyag"
                emoji="⚡"
                onClick={() => onActivitySelect('g9-szamok-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-9-szamok-vilaga-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Témazáró Tudáspróba Kvíz"
                subtitle="90 válogatott feladat 3 szinten (30 kérdés / szint), vizsgaidő-követéssel, párosító és rendező játékokkal"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g9-szamok-tudasproba-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g9-szamok-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic III: Egyenletek és azonosságok
  if (topicId === 'g9-egyenletek-azonossagok') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: A betűk szerepe a számolásban */}
        {(showAll || activeSubSectionId === 'g9-sec-betuk-szerepe') && (
          <section>
            <SectionHeader id="g9-sec-betuk-szerepe" number={1} title="A betűk szerepe a számolásban" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="variables-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Betűk Szerepe a Számolásban Tananyag"
                subtitle="Monomok, polinomok, együtthatók, kitevők és helyettesítési érték"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g9-egyenlet-betuk-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="variables-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, műveleti sorrenddel és előjeles számításokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-betuk-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-egyenlet-betuk-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Számolás az algebrában */}
        {(showAll || activeSubSectionId === 'g9-sec-algebrai-szamolas') && (
          <section>
            <SectionHeader id="g9-sec-algebrai-szamolas" number={2} title="Számolás az algebrában" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="algebraic-operations-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Számolás az Algebrában Tananyag"
                subtitle="Egynemű tagok összevonása, polinomok szorzása és zárójelfelbontás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g9-egyenlet-algebrai-szamolas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="algebraic-operations-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és rendező játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-algebrai-szamolas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-egyenlet-algebrai-szamolas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Nevezetes szorzatok */}
        {(showAll || activeSubSectionId === 'g9-sec-nevezetes-szorzatok') && (
          <section>
            <SectionHeader id="g9-sec-nevezetes-szorzatok" number={3} title="Nevezetes szorzatok" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="special-products-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Nevezetes Szorzatok Tananyag"
                subtitle="Összeg és különbség négyzete, négyzetek különbsége és fejszámolási trükkök"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g9-egyenlet-nevezetes-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="special-products-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és rendező játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-nevezetes-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-egyenlet-nevezetes-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Szorzattá alakítás */}
        {(showAll || activeSubSectionId === 'g9-sec-szorzatta-alakitas') && (
          <section>
            <SectionHeader id="g9-sec-szorzatta-alakitas" number={4} title="Szorzattá alakítás" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="factorization-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Szorzattá Alakítás Tananyag"
                subtitle="Közös tényező kiemelése, nevezetes azonosságok és csoportosítás"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g9-egyenlet-szorzatta-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="factorization-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és rendező játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-szorzatta-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g9-egyenlet-szorzatta-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Egyenletek */}
        {(showAll || activeSubSectionId === 'g9-sec-egyenletek-alap') && (
          <section>
            <SectionHeader id="g9-sec-egyenletek-alap" number={5} title="Egyenletek" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="equations-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenletek Alapjai Tananyag"
                subtitle="Egyenlet, azonosság, ellentmondás, gyök, ellenőrzés és grafikus ábrázolás"
                type="Tananyag"
                emoji="⚖️"
                onClick={() => onActivitySelect('g9-egyenlet-alap-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="equations-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, azonosság, gyök és ellenőrzés gyakorlása"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-alap-quiz', topicId)}
                icon={<Scale className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-egyenlet-alap-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Problémamegoldás egyenletekkel */}
        {(showAll || activeSubSectionId === 'g9-sec-problemamegoldas-egyenletekkel') && (
          <section>
            <SectionHeader id="g9-sec-problemamegoldas-egyenletekkel" number={6} title="Problémamegoldás egyenletekkel" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="problem-solving-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Problémamegoldás Egyenletekkel Tananyag"
                subtitle="Szövegértés, modellalkotás, életkoros, keverési és mozgásos feladatok"
                type="Tananyag"
                emoji="📖"
                onClick={() => onActivitySelect('g9-egyenlet-problemamegoldas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="problem-solving-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és csoportosító játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-problemamegoldas-quiz', topicId)}
                icon={<Target className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-egyenlet-problemamegoldas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Alaphalmaz, értelmezési tartomány, megoldáshalmaz */}
        {(showAll || activeSubSectionId === 'g9-sec-alaphalmaz-megoldashalmaz') && (
          <section>
            <SectionHeader id="g9-sec-alaphalmaz-megoldashalmaz" number={7} title="Alaphalmaz, értelmezési tartomány, megoldáshalmaz" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="domain-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Alaphalmaz és Megoldáshalmaz Tananyag"
                subtitle="Kikötések, nullával való osztás és négyzetgyökök kizárásai, halmazok kapcsolata"
                type="Tananyag"
                emoji="🔒"
                onClick={() => onActivitySelect('g9-egyenlet-alaphalmaz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="domain-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és csoportosító játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-alaphalmaz-quiz', topicId)}
                icon={<Lock className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g9-egyenlet-alaphalmaz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Egyenletek megoldása */}
        {(showAll || activeSubSectionId === 'g9-sec-egyenletek-megoldasa') && (
          <section>
            <SectionHeader id="g9-sec-egyenletek-megoldasa" number={8} title="Egyenletek megoldása" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="solving-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenletek Megoldása Tananyag"
                subtitle="Az 5 lépéses algoritmus, zárójelbontás, közös nevező és ekvivalens mérlegelv"
                type="Tananyag"
                emoji="⚖️"
                onClick={() => onActivitySelect('g9-egyenlet-megoldasa-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="solving-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és csoportosító játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-megoldasa-quiz', topicId)}
                icon={<Scale className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g9-egyenlet-megoldasa-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Elsőfokú kétismeretlenes egyenletrendszer */}
        {(showAll || activeSubSectionId === 'g9-sec-ketismeretlenes-egyenletrendszer') && (
          <section>
            <SectionHeader id="g9-sec-ketismeretlenes-egyenletrendszer" number={9} title="Elsőfokú kétismeretlenes egyenletrendszer" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="linear-systems-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenletrendszerek Tananyag"
                subtitle="Behelyettesítő és egyenlő együtthatók módszere, grafikus metszéspontok"
                type="Tananyag"
                emoji="🔄"
                onClick={() => onActivitySelect('g9-egyenlet-rendszerek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="linear-systems-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és csoportosító játékmódokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-egyenlet-rendszerek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g9-egyenlet-rendszerek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g9-sec-tudasproba-egyenletek' || activeSubSectionId === 'g9-sec-egyenletek-gyakorlas-tudasproba') && (
          <section>
            <SectionHeader id="g9-sec-tudasproba-egyenletek" number={10} title="Gyakorlás, tudáspróba" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="practice-test-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Összefoglaló Tananyag & Tudáspróba"
                subtitle="A teljes III. témakör átfogó összefoglalása és felkészítő laboratórium"
                type="Tananyag"
                emoji="📚"
                onClick={() => onActivitySelect('g9-egyenlet-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="practice-test-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Nagy Tudáspróba Kvíz"
                subtitle="90 válogatott feladat 3 szinten (szintenként 30 kérdés) a teljes fejezetből"
                type="Kvíz"
                emoji="🏆"
                onClick={() => onActivitySelect('g9-egyenlet-gyakorlas-quiz', topicId)}
                icon={<Trophy className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-egyenlet-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic IV: Bevezetés a geometriába
  if (topicId === 'g9-bevezetes-geometriaba') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: A sík geometriája */}
        {(showAll || activeSubSectionId === 'g9-sec-sik-geometria') && (
          <section>
            <SectionHeader id="g9-sec-sik-geometria" number={1} title="A sík geometriája" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="plane-geometry-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Sík Geometriája Tananyag"
                subtitle="Geometriai alapelemek, axiómák, szögfajták és nevezetes szögpárok"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-sik-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="plane-geometry-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, szögfajtákkal, szögpárokkal és egyenletekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-sik-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-geom-sik-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Általános és szimmetrikus háromszögek */}
        {(showAll || activeSubSectionId === 'g9-sec-altalanos-szimmetrikus-haromszogek') && (
          <section>
            <SectionHeader id="g9-sec-altalanos-szimmetrikus-haromszogek" number={2} title="Általános és szimmetrikus háromszögek" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="triangles-theory" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Általános és Szimmetrikus Háromszögek Tananyag"
                subtitle="Háromszög-egyenlőtlenség, belső és külső szögösszeg, egyenlő szárú és szabályos háromszögek"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-haromszogek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="triangles-theory" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív szimulációkkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-haromszogek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-geom-haromszogek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Pitagorasz tétele */}
        {(showAll || activeSubSectionId === 'g9-sec-pitagorasz') && (
          <section>
            <SectionHeader id="g9-sec-pitagorasz" number={3} title="Pitagorasz tétele" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-pitagorasz-tetele" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Pitagorasz Tétele Tananyag"
                subtitle="a² + b² = c², befogók és átfogó kiszámítása, a tétel megfordítása és alkalmazásai"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-pitagorasz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-pitagorasz-tetele" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten, párosító és csoportosító módokkal, interaktív laborral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-pitagorasz-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-geom-pitagorasz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Különleges derékszögű háromszögek */}
        {(showAll || activeSubSectionId === 'g9-sec-kulonleges-derekszogu') && (
          <section>
            <SectionHeader id="g9-sec-kulonleges-derekszogu" number={4} title="Különleges derékszögű háromszögek" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-kulonleges-derekszogu-haromszogek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Különleges Derékszögű Háromszögek Tananyag"
                subtitle="A 30°-60°-90° és 45°-45°-90° háromszögek oldalarányai és geometriai alkalmazásai"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-kulonleges-derekszogu-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-kulonleges-derekszogu-haromszogek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 interaktív feladat 3 szinten, párosító és csoportosító módokkal, dinamikus laborral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-kulonleges-derekszogu-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="yellow"
                {...getTopicProgress('g9-geom-kulonleges-derekszogu-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Távolságok */}
        {(showAll || activeSubSectionId === 'g9-sec-tavolsagok') && (
          <section>
            <SectionHeader id="g9-sec-tavolsagok" number={5} title="Távolságok" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-tavolsagok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Távolságok Tananyag"
                subtitle="Pont és egyenes távolsága, párhuzamosok, merőleges szakasz és nevezetes mértani helyek"
                type="Tananyag"
                emoji="📏"
                onClick={() => onActivitySelect('g9-geom-tavolsagok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-tavolsagok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív merőleges laborral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-tavolsagok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-geom-tavolsagok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: A kör */}
        {(showAll || activeSubSectionId === 'g9-sec-a-kor') && (
          <section>
            <SectionHeader id="g9-sec-a-kor" number={6} title="A kör" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-kor" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Kör Tananyag"
                subtitle="Kör részei, húr, ív, körcikk, körszelet, kör és egyenes kölcsönös helyzete, érintőszakaszok"
                type="Tananyag"
                emoji="⭕"
                onClick={() => onActivitySelect('g9-geom-kor-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-kor" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív kör és egyenes szimulációval"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-kor-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g9-geom-kor-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: A háromszög nevezetes vonalai és pontjai I. */}
        {(showAll || activeSubSectionId === 'g9-sec-nevezetes-vonalak-1') && (
          <section>
            <SectionHeader id="g9-sec-nevezetes-vonalak-1" number={7} title="A háromszög nevezetes vonalai és pontjai I." color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-haromszog-nevezetes-vonalai-es-pontjai-1" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Nevezetes Vonalak I. Tananyag"
                subtitle="Oldalfelező merőlegesek, belső szögfelezők, köré írható kör (O) és beírt kör (I)"
                type="Tananyag"
                emoji="⭕"
                onClick={() => onActivitySelect('g9-geom-nevezetes-vonalak-1-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-haromszog-nevezetes-vonalai-es-pontjai-1" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív háromszög körök laborral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-nevezetes-vonalak-1-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g9-geom-nevezetes-vonalak-1-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: A háromszög nevezetes vonalai és pontjai II. */}
        {(showAll || activeSubSectionId === 'g9-sec-nevezetes-vonalak-2') && (
          <section>
            <SectionHeader id="g9-sec-nevezetes-vonalak-2" number={8} title="A háromszög nevezetes vonalai és pontjai II." color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-haromszog-nevezetes-vonalai-es-pontjai-2" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Nevezetes Vonalak II. Tananyag"
                subtitle="Magasságvonalak (M), súlyvonalak (S), 2:1 osztásarány, középvonalak és Euler-egyenes"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-nevezetes-vonalak-2-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-haromszog-nevezetes-vonalai-es-pontjai-2" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív Euler-laborral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-nevezetes-vonalak-2-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="emerald"
                {...getTopicProgress('g9-geom-nevezetes-vonalak-2-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Gyakorlás */}
        {(showAll || activeSubSectionId === 'g9-sec-gyakorlas-geom') && (
          <section>
            <SectionHeader id="g9-sec-gyakorlas-geom" number={9} title="Gyakorlás (Háromszögek)" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-gyakorlas-haromszogek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Háromszögek Gyakorlása Tananyag"
                subtitle="Szögek, külső szögek, egyenlőtlenség, Pitagorasz-tétel, súlypont és nevezetes sugarak"
                type="Tananyag"
                emoji="📚"
                onClick={() => onActivitySelect('g9-geom-gyakorlas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-gyakorlas-haromszogek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív háromszög kalkulátorral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-gyakorlas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-geom-gyakorlas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Thalész tétele */}
        {(showAll || activeSubSectionId === 'g9-sec-thalesz') && (
          <section>
            <SectionHeader id="g9-sec-thalesz" number={10} title="Thalész tétele" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-thalesz-tetele" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Thalész-tétel Tananyag"
                subtitle="Az átmérőhöz tartozó szög, a tétel bizonyítása, megfordítása és a Thalész-kör mint mértani hely"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-thalesz-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-thalesz-tetele" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív Thalész-szimulációval"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-thalesz-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-geom-thalesz-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: A Thalész-tétel alkalmazásai */}
        {(showAll || activeSubSectionId === 'g9-sec-thalesz-alkalmazas') && (
          <section>
            <SectionHeader id="g9-sec-thalesz-alkalmazas" number={11} title="A Thalész-tétel alkalmazásai" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-thalesz-tetel-alkalmazasai" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Thalész Alkalmazásai Tananyag"
                subtitle="Érintők szerkesztése Thalész-körrel, érintőszakaszok egyenlősége és derékszögű háromszögek szerkesztése"
                type="Tananyag"
                emoji="⭕"
                onClick={() => onActivitySelect('g9-geom-thalesz-alkalmazas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-a-thalesz-tetel-alkalmazasai" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív érintőszakasz-kalkulátorral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-thalesz-alkalmazas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="sky"
                {...getTopicProgress('g9-geom-thalesz-alkalmazas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: Háromszögek kerülete és területe */}
        {(showAll || activeSubSectionId === 'g9-sec-haromszog-kerulet-terulet') && (
          <section>
            <SectionHeader id="g9-sec-haromszog-kerulet-terulet" number={12} title="Háromszögek kerülete és területe" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-haromszogek-kerulete-es-terulete" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Háromszögek Területe Tananyag"
                subtitle="Alap és magasság, derékszögű és szabályos háromszög, Hérón-képlet és sugaras képletek"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-geom-haromszog-kerulet-terulet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-haromszogek-kerulete-es-terulete" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten, párosító és csoportosító módokkal, interaktív Hérón-kalkulátorral"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-haromszog-kerulet-terulet-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-geom-haromszog-kerulet-terulet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g9-sec-tudasproba-geom') && (
          <section>
            <SectionHeader id="g9-sec-tudasproba-geom" number={13} title="Gyakorlás, tudáspróba" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Geometria Tudáspróba Tananyag"
                subtitle="A IV. fejezet teljes elméleti összefoglalója, képlettár, tévhit-kalauz és interaktív labor"
                type="Tananyag"
                emoji="🏆"
                onClick={() => onActivitySelect('g9-geom-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-9-bevezetes-a-geometriaba-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="90 feladat 3 szinten (szintenként 30 kérdés!), párosító és csoportosító módokkal, részletes magyarázatokkal"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-geom-tudasproba-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g9-geom-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic V: Függvények
  if (topicId === 'g9-fuggvenyek') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Táblázatok */}
        {(showAll || activeSubSectionId === 'g9-sec-tablazatok') && (
          <section>
            <SectionHeader id="g9-sec-tablazatok" number={1} title="Táblázatok" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-tablazatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Táblázatok Tananyag"
                subtitle="Táblázatok szerkezete, kontingencia-táblázatok, peremösszegek és függvény-értéktáblázatok"
                type="Tananyag"
                emoji="📊"
                onClick={() => onActivitySelect('g9-func-tablazatok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-tablazatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: adatolvasás, százalékos elemzés és függvénykapcsolatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-tablazatok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-func-tablazatok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Diagramok */}
        {(showAll || activeSubSectionId === 'g9-sec-diagramok') && (
          <section>
            <SectionHeader id="g9-sec-diagramok" number={2} title="Diagramok" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-diagramok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Diagramok Tananyag"
                subtitle="Oszlop-, sáv-, kör- és vonaldiagramok, szektorszögek számítása és megtévesztő ábrázolások"
                type="Tananyag"
                emoji="📊"
                onClick={() => onActivitySelect('g9-func-diagramok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-diagramok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: diagramolvasás, középponti szögek és kritikus elemzés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-diagramok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-func-diagramok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Változások ábrázolása */}
        {(showAll || activeSubSectionId === 'g9-sec-valtozasok-abrazolasa') && (
          <section>
            <SectionHeader id="g9-sec-valtozasok-abrazolasa" number={3} title="Változások ábrázolása" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-valtozasok-abrazolasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Változások Ábrázolása Tananyag"
                subtitle="Derékszögű koordinátasík, síknegyedek, folyamatok lefolyása és átlagos változási sebesség"
                type="Tananyag"
                emoji="📈"
                onClick={() => onActivitySelect('g9-func-valtozasok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-valtozasok-abrazolasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: pontok, folyamatszakaszok és változási sebességek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-valtozasok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-func-valtozasok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Grafikonok a mindennapokban */}
        {(showAll || activeSubSectionId === 'g9-sec-grafikonok-mindennapokban') && (
          <section>
            <SectionHeader id="g9-sec-grafikonok-mindennapokban" number={4} title="Grafikonok a mindennapokban" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-grafikonok-a-mindennapokban" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Grafikonok a Mindennapokban Tananyag"
                subtitle="Út-idő és sebesség-idő diagramok, pihenők, találkozások és a görbe alatti terület jelentése"
                type="Tananyag"
                emoji="🚗"
                onClick={() => onActivitySelect('g9-func-mindennapok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-grafikonok-a-mindennapokban" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: s-t és v-t grafikonok, átlagsebesség és életszerű modellek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-mindennapok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-func-mindennapok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: A függvény fogalma */}
        {(showAll || activeSubSectionId === 'g9-sec-fuggveny-fogalma') && (
          <section>
            <SectionHeader id="g9-sec-fuggveny-fogalma" number={5} title="A függvény fogalma" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-a-fuggveny-fogalma" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="A Függvény Fogalma Tananyag"
                subtitle="Egyértelmű hozzárendelés, Df és Rf, függőleges vonal teszt és az 5 megadási mód"
                type="Tananyag"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-fogalom-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-a-fuggveny-fogalma" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: fogalmak, Df kikötések (nevező ≠ 0, gyök ≥ 0) és Rf"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-fogalom-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-func-fogalom-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Készítsünk grafikont! */}
        {(showAll || activeSubSectionId === 'g9-sec-keszitsunk-grafikont') && (
          <section>
            <SectionHeader id="g9-sec-keszitsunk-grafikont" number={6} title="Készítsünk grafikont!" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-keszitsunk-grafikont" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Grafikonkészítés Tananyag"
                subtitle="A képlettől a görbéig: 4 alaplépés, pontilleszkedés és diszkrét/folytonos ábrázolás"
                type="Tananyag"
                emoji="📈"
                onClick={() => onActivitySelect('g9-func-grafikon-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-keszitsunk-grafikont" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: értéktáblázatok, pontilleszkedés és korlátozott tartományok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-grafikon-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g9-func-grafikon-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Az egyenes és fordított arányosság függvénye */}
        {(showAll || activeSubSectionId === 'g9-sec-aranyossagok-fuggvenye') && (
          <section>
            <SectionHeader id="g9-sec-aranyossagok-fuggvenye" number={7} title="Az egyenes és fordított arányosság függvénye" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-az-egyenes-es-forditott-aranyossag-fuggvenye" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Arányosságok Tananyag"
                subtitle="Egyenes (y = k·x) és fordított (y = k/x) arányosság, k számítása pontból és hiperbola"
                type="Tananyag"
                emoji="⚖️"
                onClick={() => onActivitySelect('g9-func-aranyossag-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-az-egyenes-es-forditott-aranyossag-fuggvenye" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: k meghatározása, hiperbola negyedei és szöveges feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-aranyossag-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-func-aranyossag-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Egyenesek meredeksége */}
        {(showAll || activeSubSectionId === 'g9-sec-egyenesek-meredeksege') && (
          <section>
            <SectionHeader id="g9-sec-egyenesek-meredeksege" number={8} title="Egyenesek meredeksége" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-egyenesek-meredeksege" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Meredekség Tananyag"
                subtitle="m = Δy / Δx képlet, irányháromszög, párhuzamos és merőleges egyenesek"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-func-meredekseg-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-egyenesek-meredeksege" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: kétpontos meredekség, párhuzamosság és merőlegesség"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-meredekseg-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-func-meredekseg-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 9: Lineáris függvények */}
        {(showAll || activeSubSectionId === 'g9-sec-linearis-fuggvenyek') && (
          <section>
            <SectionHeader id="g9-sec-linearis-fuggvenyek" number={9} title="Lineáris függvények" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-linearis-fuggvenyek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Lineáris Függvények Tananyag"
                subtitle="f(x) = mx + b, zérushely x0 = -b/m, gyors rajzolás 3 lépésben és konstans függvények"
                type="Tananyag"
                emoji="📏"
                onClick={() => onActivitySelect('g9-func-linearis-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-linearis-fuggvenyek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: paraméterek, zérushelyek és életszerű költségmodellek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-linearis-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-func-linearis-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 10: Abszolútérték-függvény */}
        {(showAll || activeSubSectionId === 'g9-sec-abszolut-fuggveny') && (
          <section>
            <SectionHeader id="g9-sec-abszolut-fuggveny" number={10} title="Abszolútérték-függvény" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-abszoluterteek-fuggveny" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Abszolútérték-függvény Tananyag"
                subtitle="f(x) = a|x - u| + v, csúcspont C(u; v), V-alak transzformációi és zérushelyek száma"
                type="Tananyag"
                emoji="✌️"
                onClick={() => onActivitySelect('g9-func-abszolut-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-abszoluterteek-fuggveny" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: csúcspontok, szélsőértékek és zérushelyek algebrai számítása"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-abszolut-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g9-func-abszolut-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 11: Függvények jellemzése */}
        {(showAll || activeSubSectionId === 'g9-sec-fuggvenyek-jellemzese') && (
          <section>
            <SectionHeader id="g9-sec-fuggvenyek-jellemzese" number={11} title="Függvények jellemzése" color="teal" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-fuggvenyek-jellemzese" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Függvények Jellemzése Tananyag"
                subtitle="Df, Rf, zérushely, szigorú monotonitás, paritás és korlátosság lépésről lépésre"
                type="Tananyag"
                emoji="📋"
                onClick={() => onActivitySelect('g9-func-jellemzes-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="teal"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-fuggvenyek-jellemzese" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: intervallumok, paritás, korlátosság és párosító játékok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-jellemzes-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="cyan"
                {...getTopicProgress('g9-func-jellemzes-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 12: Szélsőértékek */}
        {(showAll || activeSubSectionId === 'g9-sec-szelsoertekek') && (
          <section>
            <SectionHeader id="g9-sec-szelsoertekek" number={12} title="Szélsőértékek" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-szelsoertekek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Függvények Szélsőértékei Tananyag"
                subtitle="Minimum és maximum, a hely (x) és érték (y) megkülönböztetése, zárt intervallumok"
                type="Tananyag"
                emoji="🏔️"
                onClick={() => onActivitySelect('g9-func-szelsoertek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-szelsoertekek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: leolvasás, csúcspontok, szöveges szélsőérték-feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-szelsoertek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-func-szelsoertek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 13: Másodfokú függvény és a négyzetgyök-függvény */}
        {(showAll || activeSubSectionId === 'g9-sec-masodfoku-negyzetgyok') && (
          <section>
            <SectionHeader id="g9-sec-masodfoku-negyzetgyok" number={13} title="Másodfokú függvény és a négyzetgyök-függvény" color="indigo" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-masodfoku-es-negyzetgyok-fuggveny" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Másodfokú és Négyzetgyök-függvény Tananyag"
                subtitle="Parabola transzformációk, teljes négyzetté alakítás és a négyzetgyök-függvény szigorú korlátai"
                type="Tananyag"
                emoji="⚡"
                onClick={() => onActivitySelect('g9-func-masodfoku-gyok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="indigo"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-masodfoku-es-negyzetgyok-fuggveny" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: csúcspontok, zérushelyek, gyökös egyenletek és modellek"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-masodfoku-gyok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-func-masodfoku-gyok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 14: Gyakorlati feladatok */}
        {(showAll || activeSubSectionId === 'g9-sec-fuggveny-gyakorlat') && (
          <section>
            <SectionHeader id="g9-sec-fuggveny-gyakorlat" number={14} title="Gyakorlati feladatok" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-gyakorlati-feladatok" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlati Feladatok Tananyag"
                subtitle="Pénzügyi modellezés, fedezeti pont, fizikai hajítások és geometriai szélsőértékek"
                type="Tananyag"
                emoji="🛠️"
                onClick={() => onActivitySelect('g9-func-gyakorlat-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-gyakorlati-feladatok" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 életszerű feladat 3 szinten: költségfüggvények, fékutak, hajítási magasság és optimalizálás"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-gyakorlat-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="sky"
                {...getTopicProgress('g9-func-gyakorlat-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 15: Egyenletek grafikus megoldása */}
        {(showAll || activeSubSectionId === 'g9-sec-egyenletek-grafikus') && (
          <section>
            <SectionHeader id="g9-sec-egyenletek-grafikus" number={15} title="Egyenletek grafikus megoldása" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-egyenletek-grafikus-megoldasa" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenletek Grafikus Megoldása Tananyag"
                subtitle="Két görbe metszéspontja, f(x) = g(x) szétválasztása és a megoldások száma"
                type="Tananyag"
                emoji="✖️"
                onClick={() => onActivitySelect('g9-func-grafikus-egyenlet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-egyenletek-grafikus-megoldasa" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: metszéspontok leolvasása, gyökök száma és algebrai ellenőrzés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-grafikus-egyenlet-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-func-grafikus-egyenlet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 16: Egyenlőtlenségek */}
        {(showAll || activeSubSectionId === 'g9-sec-egyenlotlensegek') && (
          <section>
            <SectionHeader id="g9-sec-egyenlotlensegek" number={16} title="Egyenlőtlenségek" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-egyenlotlensegek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Egyenlőtlenségek Tananyag"
                subtitle="A „melyik görbe van felül” elv, határpontok, nyílt és zárt intervallumok, távolságok"
                type="Tananyag"
                emoji="↕️"
                onClick={() => onActivitySelect('g9-func-egyenlotlenseg-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-egyenlotlensegek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: intervallumos lejegyzés, abszolútértékes és másodfokú zónák"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-egyenlotlenseg-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="orange"
                {...getTopicProgress('g9-func-egyenlotlenseg-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 17: Abszolút értékes egyenletek */}
        {(showAll || activeSubSectionId === 'g9-sec-abszolut-egyenletek') && (
          <section>
            <SectionHeader id="g9-sec-abszolut-egyenletek" number={17} title="Abszolút értékes egyenletek" color="rose" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-abszolut-ertekes-egyenletek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Abszolút Értékes Egyenletek"
                subtitle="Geometriai távolság |x-a|=b, felezőpont módszer |x-a|=|x-b| és algebrai esetszétválasztás"
                type="Tananyag"
                emoji="📏"
                onClick={() => onActivitySelect('g9-func-abszolut-egyenlet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="rose"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-abszolut-ertekes-egyenletek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 feladat 3 szinten: távolságértelmezés, felezőpontok, esetszétválasztás és hamis gyökök"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-abszolut-egyenlet-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="pink"
                {...getTopicProgress('g9-func-abszolut-egyenlet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 18: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g9-sec-tudasproba-fuggveny') && (
          <section>
            <SectionHeader id="g9-sec-tudasproba-fuggveny" number={18} title="Gyakorlás, tudáspróba" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-fuggvenyek-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="V. Fejezeti Összefoglalás & Tudáspróba Tananyag"
                subtitle="A 4 fő függvénytípus, 7 lépéses jellemzési szintézis, típushibák és 100 pontos mintadolgozat"
                type="Tananyag"
                emoji="🏆"
                onClick={() => onActivitySelect('g9-func-tudasproba-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-9-fuggvenyek-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="V. Fejezeti Témazáró Kvíz"
                subtitle="30 válogatott feladat 3 szinten: a fejezet teljes átfogó tesztje és felkészülés a dolgozatra"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-func-tudasproba-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g9-func-tudasproba-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Topic VI: Egybevágóság, négyszögek
  if (topicId === 'g9-egybevagosag-negyszogek') {
    const showAll = !activeSubSectionId;

    return (
      <div className="flex flex-col gap-10 py-6">
        {/* Section 1: Forgatás és középpontos tükrözés */}
        {(showAll || activeSubSectionId === 'g9-sec-forgatas-kozeppontos-tukrozes') && (
          <section>
            <SectionHeader id="g9-sec-forgatas-kozeppontos-tukrozes" number={1} title="Forgatás és középpontos tükrözés" color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-forgatas-es-kozeppontos-tukrozes" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Forgatás és Tükrözés Tananyag"
                subtitle="Középpontos tükrözés, forgatás szöge és iránya, koordináta-szabályok és forgásszimmetriák"
                type="Tananyag"
                emoji="🔄"
                onClick={() => onActivitySelect('g9-trans-forgatas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="blue"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-forgatas-es-kozeppontos-tukrozes" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: definíciók, koordináták, transzformációk kompozíciója"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-forgatas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="indigo"
                {...getTopicProgress('g9-trans-forgatas-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 2: Vektorok és az eltolás */}
        {(showAll || activeSubSectionId === 'g9-sec-vektorok-eltolas') && (
          <section>
            <SectionHeader id="g9-sec-vektorok-eltolas" number={2} title="Vektorok és az eltolás" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-vektorok-es-az-eltolas" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Vektorok és Eltolás Tananyag"
                subtitle="Irányított szakaszok, vektorműveletek, koordinátás számítások és az eltolás transzformáció"
                type="Tananyag"
                emoji="➡️"
                onClick={() => onActivitySelect('g9-trans-vektorok-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-vektorok-es-az-eltolas" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: vektorok jellemzői, háromszög-szabály és eltolásfeladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-vektorok-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-trans-vektorok-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 3: Tengelyes tükrözés */}
        {(showAll || activeSubSectionId === 'g9-sec-tengelyes-tukrozes') && (
          <section>
            <SectionHeader id="g9-sec-tengelyes-tukrozes" number={3} title="Tengelyes tükrözés" color="purple" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-tengelyes-tukrozes" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Tengelyes Tükrözés Tananyag"
                subtitle="Felezőmerőleges elve, körüljárási irány megfordulása, koordináta-szabályok és szimmetriatengelyek"
                type="Tananyag"
                emoji="🪞"
                onClick={() => onActivitySelect('g9-trans-tengelyes-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="purple"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-tengelyes-tukrozes" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: definíciók, koordináták, szimmetriatengelyek és kompozíciók"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-tengelyes-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="violet"
                {...getTopicProgress('g9-trans-tengelyes-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 4: Szerkesztések */}
        {(showAll || activeSubSectionId === 'g9-sec-szerkesztesek') && (
          <section>
            <SectionHeader id="g9-sec-szerkesztesek" number={4} title="Szerkesztések" color="amber" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-szerkesztesek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Szerkesztések Tananyag"
                subtitle="Euklideszi alapszerkesztések, felezőmerőleges, szögfelező, nevezetes szögek és háromszögek"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-trans-szerkesztes-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="amber"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-szerkesztesek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: alapszerkesztések, szögek előállítása és háromszög-megoldhatóság"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-szerkesztes-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="yellow"
                {...getTopicProgress('g9-trans-szerkesztes-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 5: Egybevágósági transzformációk a gyakorlatban */}
        {(showAll || activeSubSectionId === 'g9-sec-transzformaciok-gyakorlatban') && (
          <section>
            <SectionHeader id="g9-sec-transzformaciok-gyakorlatban" number={5} title="Egybevágósági transzformációk a gyakorlatban" color="cyan" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-egybevagosagi-transzformaciok-a-gyakorlatban" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorlati Transzformációk Tananyag"
                subtitle="A 7 szalagornamens, parkettázás, csúcsszögek szabálya és Escher-féle mozaikok"
                type="Tananyag"
                emoji="🎀"
                onClick={() => onActivitySelect('g9-trans-gyakorlat-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="cyan"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-egybevagosagi-transzformaciok-a-gyakorlatban" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: frizcsoportok, parkettázhatóság és csúsztatva tükrözés"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-gyakorlat-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-trans-gyakorlat-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 6: Szimmetrikus négyszögek */}
        {(showAll || activeSubSectionId === 'g9-sec-szimmetrikus-negyszogek') && (
          <section>
            <SectionHeader id="g9-sec-szimmetrikus-negyszogek" number={6} title="Szimmetrikus négyszögek" color="violet" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-szimmetrikus-negyszogek" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Szimmetrikus Négyszögek Tananyag"
                subtitle="Hierarchia, átlók tulajdonságai, szimmetriák, húr- és érintőnégyszögek"
                type="Tananyag"
                emoji="🔷"
                onClick={() => onActivitySelect('g9-trans-negyszogek-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="violet"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-szimmetrikus-negyszogek" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: definíciók, átlóviszonyok, Pithot-tétel és bizonyítások"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-negyszogek-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="purple"
                {...getTopicProgress('g9-trans-negyszogek-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 7: Nevezetes négyszögek területe */}
        {(showAll || activeSubSectionId === 'g9-sec-negyszogek-terulete') && (
          <section>
            <SectionHeader id="g9-sec-negyszogek-terulete" number={7} title="Nevezetes négyszögek területe" color="emerald" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-nevezetes-negyszogek-terulete" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Négyszögek Területe Tananyag"
                subtitle="Átdarabolás elve, paralelogramma, trapéz, rombusz és deltoid képletei"
                type="Tananyag"
                emoji="📐"
                onClick={() => onActivitySelect('g9-trans-terulet-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="emerald"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-nevezetes-negyszogek-terulete" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Gyakorló Kvíz"
                subtitle="30 válogatott feladat 3 szinten: képletek, Pitagorasz-tételes magasság és összetett feladatok"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-terulet-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="teal"
                {...getTopicProgress('g9-trans-terulet-quiz')}
              />
            </div>
          </section>
        )}

        {/* Section 8: Gyakorlás, tudáspróba */}
        {(showAll || activeSubSectionId === 'g9-sec-tudasproba-negyszogek') && (
          <section>
            <SectionHeader id="g9-sec-tudasproba-negyszogek" number={8} title="Gyakorlás, tudáspróba" color="red" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-gyakorlas-tudasproba" kind="magyarazo" comingSoon />
              <ActivityPlaceholder
                title="Geometria Összefoglalás Tananyag"
                subtitle="Transzformációk, sokszögek átlói és szögei, négyszögek és területek mestertára"
                type="Tananyag"
                emoji="🏆"
                onClick={() => onActivitySelect('g9-trans-osszefoglalas-theory', topicId)}
                icon={<BookOpen className="w-6 h-6" />}
                color="red"
              />
              <LessonVideoCards lessonId="grade-9-egybevagosag-negyszogek-gyakorlas-tudasproba" kind="gyakorlo" comingSoon />
              <ActivityPlaceholder
                title="Témazáró Tudáspróba Kvíz"
                subtitle="90 átfogó vizsgafeladat (szintenként 30) a teljes VI. témakörből részletes levezetésekkel"
                type="Kvíz"
                emoji="🎯"
                onClick={() => onActivitySelect('g9-trans-osszefoglalas-quiz', topicId)}
                icon={<Calculator className="w-6 h-6" />}
                color="rose"
                {...getTopicProgress('g9-trans-osszefoglalas-quiz')}
              />
            </div>
          </section>
        )}
      </div>
    );
  }

  // Fallback for other topics: textbook materials
  return (
    <div className="py-2">
      <div className="mb-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-blue-500" />
        <p className="text-sm font-medium text-blue-700 italic">
          9. osztályos tankönyvi tananyagok, feladatgyűjtemények és segédletek.
        </p>
      </div>
      <MaterialGallery
        grade="high-1"
        onView={onMaterialSelect || (() => { })}
      />
    </div>
  );
};

export default Grade9View;
