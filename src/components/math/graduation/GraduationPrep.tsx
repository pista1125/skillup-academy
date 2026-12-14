import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, GraduationCap, Home, LayoutGrid, Video } from 'lucide-react';
import { cn } from '@/lib/utils';

import { graduationBlocks, graduationTopics, subtopicNumber, visibleSubtopics, findSubtopic } from './registry';
import { GRAD_LEVEL_LABEL, hasContent, isEmeltOnly, type GradLevel } from './types';
import { GraduationOverview } from './GraduationOverview';
import { EmeltBadge, SectionComingSoon, SubtopicComingSoon } from './GraduationComingSoon';
import { GraduationSubtopicView, type SubtopicTab } from './GraduationSubtopicView';
import { GradExamArchive } from './archive/GradExamArchive';
import { GraduationTools } from './tools/GraduationTools';
import { FormulaFinder } from './tools/FormulaFinder';
import { GradTaskMap } from './taskMap/GradTaskMap';
import { QuickTest } from './quick/QuickTest';
import { GradErrorLog } from './errorLog/GradErrorLog';
import { useErrorLogSync } from './errorLog/errorLog';
import { GradFixIt } from './fixit/GradFixIt';
import { ProofPuzzlePage } from './oral/ProofPuzzle';
import { LiveClassesPage } from './live/LiveClassesPage';

interface GraduationPrepProps {
  onBack: () => void;
}

/** Fő nézetek: áttekintés, altéma, illetve az önálló menüpontok. */
type View = 'overview' | 'subtopic' | 'live' | 'papers' | 'map' | 'quick' | 'errors' | 'fixit' | 'mock' | 'oral' | 'tools' | 'formulas';

type SectionGroup = 'exam' | 'practice';

const SECTION_GROUPS: { id: SectionGroup; title: string }[] = [
  { id: 'exam', title: 'Vizsgasorok' },
  { id: 'practice', title: 'Gyakorló eszközök' },
];

const SECTIONS: {
  view: Exclude<View, 'overview' | 'subtopic'>;
  group: SectionGroup;
  icon: string;
  label: string;
  /** rövid felirat a 2 oszlopos csempére */
  short: string;
  tone: string;
  active: string;
}[] = [
  {
    view: 'papers',
    group: 'exam',
    icon: '📝',
    label: 'Érettségi feladatsorok (OH, 2020–2026)',
    short: 'OH-feladatsorok',
    tone: 'border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200',
    active: 'bg-amber-500 text-white border-amber-400 shadow-md shadow-amber-900/30',
  },
  {
    view: 'map',
    group: 'practice',
    icon: '🗺️',
    label: 'Feladattérkép',
    short: 'Feladattérkép',
    tone: 'border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 text-orange-200',
    active: 'bg-orange-500 text-white border-orange-400 shadow-md shadow-orange-900/30',
  },
  {
    view: 'quick',
    group: 'practice',
    icon: '⚡',
    label: 'Villámteszt',
    short: 'Villámteszt',
    tone: 'border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-200',
    active: 'bg-yellow-500 text-white border-yellow-400 shadow-md shadow-yellow-900/30',
  },
  {
    view: 'errors',
    group: 'practice',
    icon: '📕',
    label: 'Hibanapló',
    short: 'Hibanapló',
    tone: 'border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200',
    active: 'bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-900/30',
  },
  {
    view: 'fixit',
    group: 'practice',
    icon: '🔍',
    label: 'Javítsd ki!',
    short: 'Javítsd ki!',
    tone: 'border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200',
    active: 'bg-cyan-600 text-white border-cyan-400 shadow-md shadow-cyan-900/30',
  },
  {
    view: 'mock',
    group: 'exam',
    icon: '🎯',
    label: 'Próbaérettségi',
    short: 'Próbaérettségi',
    tone: 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200',
    active: 'bg-emerald-500 text-white border-emerald-400 shadow-md shadow-emerald-900/30',
  },
  {
    view: 'oral',
    group: 'exam',
    icon: '🎤',
    label: 'Szóbeli tételek',
    short: 'Szóbeli tételek',
    tone: 'border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200',
    active: 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-900/30',
  },
  {
    view: 'tools',
    group: 'practice',
    icon: '🧮',
    label: 'Jegykalkulátor',
    short: 'Jegykalkulátor',
    tone: 'border-slate-500/30 bg-slate-500/10 hover:bg-slate-500/20 text-slate-200',
    active: 'bg-slate-500 text-white border-slate-400 shadow-md shadow-slate-900/30',
  },
  {
    view: 'formulas',
    group: 'practice',
    icon: '📘',
    label: 'Függvénytábla',
    short: 'Függvénytábla',
    tone: 'border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-200',
    active: 'bg-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-900/30',
  },
];

const SECTION_INFO: Record<'papers' | 'map' | 'quick' | 'errors' | 'fixit' | 'mock' | 'oral' | 'tools' | 'formulas', { title: string; intro: string; items: string[] }> = {
  papers: {
    title: 'Érettségi feladatsorok',
    intro: 'Az Oktatási Hivatal 2020–2026 közötti matematika-érettségi feladatsorai, közép- és emelt szinten, májusi és októberi vizsgaidőszakból.',
    items: [
      'Feladatlap és hivatalos javítási útmutató PDF-ben',
      'Vizsgamód időmérővel: 180 perc (közép) vagy 240 perc (emelt); a középszintű I. rész (45 perc) külön is gyakorolható',
      'Önértékelés feladatonkénti pontokkal, a választható feladatok (3-ból 2, 5-ből 4) kezelésével',
      'Eredményed százalékban és várható jegyben, a profilodba mentve',
    ],
  },
  map: { title: 'Feladattérkép', intro: '', items: [] },
  quick: { title: 'Villámteszt', intro: '', items: [] },
  errors: { title: 'Hibanapló', intro: '', items: [] },
  fixit: { title: 'Javítsd ki!', intro: '', items: [] },
  mock: {
    title: 'Próbaérettségi',
    intro: 'Saját, a valódi vizsga szerkezetét követő feladatsorok, saját feladatokkal.',
    items: [
      'Középszinten 4, emelt szinten 3 teljes feladatsor',
      'A rövid válaszokat a gép javítja, a hosszú megoldásokat te pontozod részpontos javítókulccsal',
      'Eredmény témakörönként, gyenge pontoknál link a megfelelő altémára',
      'Nyomtatható változat',
    ],
  },
  oral: {
    title: 'Szóbeli tételek',
    intro: 'Felkészítő az emelt szintű szóbelire: definíciók, tételek és bizonyítások.',
    items: [
      'Tételenként: kimondandó definíciók, tétel bizonyítással, kitűzött feladat, alkalmazás',
      'Bizonyítás-kirakó: a lépések sorba rendezése',
      'Kártyás ismétlés a definíciókhoz',
    ],
  },
  tools: {
    title: 'Jegykalkulátor',
    intro: 'Várható érettségi jegy és felvételi pontszám kiszámítása.',
    items: ['Jegykalkulátor a vizsgapontokból', 'Ponthatár- és felvételipont-kalkulátor'],
  },
  formulas: {
    title: 'Függvénytábla',
    intro: 'Függvénytáblázat-kereső: mi van benne, és mit kell mégis fejben tudni.',
    items: [],
  },
};

export default function GraduationPrep({ onBack }: GraduationPrepProps) {
  useErrorLogSync(); // a hibanapló felhős szinkronja (belépett diáknál)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [level, setLevel] = useState<GradLevel>('kozep');
  const [view, setView] = useState<View>('overview');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(graduationTopics[0].id);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string>(graduationTopics[0].subtopics[0].id);
  /** Mélylinkből érkező kezdő fül (pl. ?ful=quiz). */
  const [initialTab, setInitialTab] = useState<SubtopicTab>('lesson');
  /** a „Javítsd ki!” szűrése egy altémára (az altéma oldaláról nyitva) */
  const [fixitSubtopic, setFixitSubtopic] = useState<string | undefined>();
  /** a „Gyakorlás és vizsga” blokk nyitva van-e; altémánál magától becsukódik, hogy a tananyag kerüljön előre */
  const [isToolsOpen, setIsToolsOpen] = useState(true);

  const activeTopic = useMemo(
    () => graduationTopics.find((t) => t.id === selectedTopicId) ?? graduationTopics[0],
    [selectedTopicId],
  );
  const activeSubtopic = useMemo(() => {
    const visible = visibleSubtopics(activeTopic, level);
    return visible.find((s) => s.id === selectedSubtopicId) ?? visible[0];
  }, [activeTopic, selectedSubtopicId, level]);

  // Szintváltáskor: ha a kiválasztott témakörnek ezen a szinten nincs altémája (pl. Analízis középszinten), az áttekintésre lépünk.
  useEffect(() => {
    if (level === 'kozep' && view === 'oral') setView('overview'); // a szóbeli tételek menüpont csak emelt szinten látszik
    if (visibleSubtopics(activeTopic, level).length === 0) {
      setView('overview');
      const first = graduationTopics[0];
      setSelectedTopicId(first.id);
      setSelectedSubtopicId(visibleSubtopics(first, level)[0].id);
    }
  }, [level, activeTopic]);

  // Mélylink: /erettsegi?szint=kozep|emelt&altema=<altéma-id>&ful=papers|mock|oral|tools|quiz|examples|videos|ai-assistant
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const szint = p.get('szint');
    if (szint === 'kozep' || szint === 'emelt') setLevel(szint);
    const altema = p.get('altema');
    const found = altema ? findSubtopic(altema) : undefined;
    if (found) {
      setSelectedTopicId(found.topic.id);
      setSelectedSubtopicId(found.subtopic.id);
      setView('subtopic');
      if (isEmeltOnly(found.subtopic.levels) || isEmeltOnly(found.topic.levels)) setLevel('emelt');
    }
    const ful = p.get('ful');
    if (ful === 'elo') setView('live');
    if (ful === 'papers' || ful === 'map' || ful === 'quick' || ful === 'errors' || ful === 'fixit' || ful === 'mock' || ful === 'oral' || ful === 'tools' || ful === 'formulas') setView(ful);
    if (ful === 'fixit' && found) setFixitSubtopic(found.subtopic.id);
    if (found && (ful === 'quiz' || ful === 'examples' || ful === 'videos' || ful === 'ai-assistant')) setInitialTab(ful);
  }, []);

  // Nézetváltáskor a tartalom a tetejéről induljon.
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [view, activeSubtopic?.id]);

  // Nézetváltáskor a blokk igazodik: altémánál csukva, áttekintésen és az eszközök nézeteiben nyitva (kézzel bármikor átállítható).
  useEffect(() => {
    setIsToolsOpen(view !== 'subtopic');
  }, [view]);

  const openTopic = (topicId: string) => {
    const topic = graduationTopics.find((t) => t.id === topicId);
    if (!topic) return;
    const first = visibleSubtopics(topic, level)[0];
    setSelectedTopicId(topic.id);
    if (first) setSelectedSubtopicId(first.id);
    setView('subtopic');
  };

  /** Altéma megnyitása azonosító alapján (feladattérképről, villámteszt-eredményből). */
  const openSubtopic = (subtopicId: string) => {
    const found = findSubtopic(subtopicId);
    if (!found) return;
    if (isEmeltOnly(found.subtopic.levels) || isEmeltOnly(found.topic.levels)) setLevel('emelt');
    setSelectedTopicId(found.topic.id);
    setSelectedSubtopicId(found.subtopic.id);
    setInitialTab('lesson');
    setView('subtopic');
  };

  const totals = useMemo(() => {
    const subs = graduationTopics.flatMap((t) => visibleSubtopics(t, level));
    return { all: subs.length, done: subs.filter(hasContent).length };
  }, [level]);

  const headerTitle =
    view === 'overview'
      ? 'Matematika érettségi felkészítő'
      : view === 'subtopic'
        ? activeSubtopic?.title ?? ''
        : view === 'live'
          ? 'Élő felkészítő órák'
          : SECTION_INFO[view].title;

  const openLive = () => {
    setView('live');
    setIsMobileMenuOpen(false);
    if (isSidebarCollapsed) setIsSidebarCollapsed(false);
  };

  const visibleSections = SECTIONS.filter((s) => s.view !== 'oral' || level === 'emelt');
  const activeSection = visibleSections.find((s) => s.view === view);

  const openSection = (target: (typeof SECTIONS)[number]['view']) => {
    setView(target);
    if (target === 'fixit') setFixitSubtopic(undefined);
    setIsMobileMenuOpen(false);
    if (isSidebarCollapsed) setIsSidebarCollapsed(false);
  };

  // Sima függvényként hívjuk (nem komponensként), különben minden rendereléskor újraépülne a <nav>, és a görgetés a tetejére ugrana.
  const renderSidebarContent = (showFull: boolean) => (
    <>
      <nav className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Élő órák – kiemelt gomb a menü elején */}
        <button
          onClick={openLive}
          title="Élő felkészítő órák"
          className={cn(
            'w-full text-left rounded-xl transition-all flex items-center gap-2.5 border',
            showFull ? 'p-3' : 'p-2.5 justify-center',
            view === 'live'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 border-emerald-300 text-white shadow-md shadow-emerald-900/40'
              : 'bg-gradient-to-r from-emerald-600/25 to-teal-600/20 border-emerald-400/40 text-emerald-100 hover:from-emerald-600/40 hover:to-teal-600/30',
          )}
        >
          <span className="relative shrink-0">
            <Video className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          </span>
          {showFull && (
            <span className="min-w-0">
              <span className="block font-black text-xs">Élő felkészítő órák</span>
              <span className="block text-[10px] opacity-80">Google Meet · kedd és csütörtök · januártól</span>
            </span>
          )}
        </button>

        <button
          onClick={() => {
            setView('overview');
            setIsMobileMenuOpen(false);
          }}
          className={cn(
            'w-full text-left p-2.5 rounded-xl transition-all font-semibold text-xs flex items-center gap-2.5',
            view === 'overview' ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-900/35' : 'hover:bg-slate-800 text-slate-300',
          )}
        >
          <LayoutGrid className="w-4 h-4" />
          {showFull && <span>Áttekintés</span>}
        </button>

        {showFull ? (
          <div className="space-y-1.5">
            <button
              onClick={() => setIsToolsOpen((o) => !o)}
              aria-expanded={isToolsOpen}
              className="w-full flex items-center gap-2 px-2 pt-2 pb-1 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-200 border-t border-slate-800 transition-colors"
            >
              <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', !isToolsOpen && '-rotate-90')} />
              <span className="flex-1 text-left">Gyakorlás és vizsga</span>
              {!isToolsOpen && activeSection && (
                <span className="normal-case tracking-normal font-bold text-[10px] text-slate-200 bg-slate-800 border border-slate-700 rounded-full px-2 py-0.5 truncate max-w-[9rem]">
                  {activeSection.icon} {activeSection.short}
                </span>
              )}
              {(isToolsOpen || !activeSection) && (
                <span className="tracking-normal font-bold text-slate-500 tabular-nums">{visibleSections.length}</span>
              )}
            </button>

            {isToolsOpen &&
              SECTION_GROUPS.map((g) => {
                const items = visibleSections.filter((s) => s.group === g.id);
                return (
                  <div key={g.id} className="space-y-1">
                    <div className="px-2 text-[9px] font-bold uppercase tracking-wider text-slate-500">{g.title}</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {items.map((s) => (
                        <button
                          key={s.view}
                          onClick={() => openSection(s.view)}
                          title={s.label}
                          className={cn(
                            'min-w-0 text-left px-2 py-1.5 rounded-lg transition-all font-semibold text-[11px] flex items-center gap-1.5 border',
                            view === s.view ? s.active : s.tone,
                          )}
                        >
                          <span className="text-sm shrink-0">{s.icon}</span>
                          <span className="truncate">{s.short}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        ) : (
          <div className="space-y-1.5">
            {visibleSections.map((s) => (
              <button
                key={s.view}
                onClick={() => openSection(s.view)}
                title={s.label}
                className={cn(
                  'w-full text-left p-2.5 rounded-xl transition-all font-semibold text-xs flex items-center gap-2.5 border',
                  view === s.view ? s.active : s.tone,
                )}
              >
                <span className="text-base">{s.icon}</span>
              </button>
            ))}
          </div>
        )}

        {graduationBlocks.map((block) => {
          const topics = graduationTopics.filter((t) => t.block === block.id && visibleSubtopics(t, level).length > 0);
          if (topics.length === 0) return null;
          return (
            <div key={block.id} className="space-y-1">
              {showFull && (
                <div className="px-2 pt-2 pb-1 text-[10px] font-black uppercase tracking-widest text-slate-500 border-t border-slate-800">
                  {block.title}
                </div>
              )}
              {topics.map((topic) => {
                const isTopicActive = view === 'subtopic' && selectedTopicId === topic.id;
                return (
                  <div key={topic.id} className="space-y-1">
                    <button
                      onClick={() => {
                        openTopic(topic.id);
                        if (isSidebarCollapsed) setIsSidebarCollapsed(false);
                      }}
                      title={topic.title}
                      className={cn(
                        'w-full text-left p-2.5 rounded-xl transition-all font-semibold text-xs flex items-center gap-2.5',
                        isTopicActive ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-900/35' : 'hover:bg-slate-800 text-slate-300',
                      )}
                    >
                      <span className="text-base w-5 text-center">{topic.icon}</span>
                      {showFull && <span className="line-clamp-2 flex-1">{topic.title}</span>}
                      {showFull && isEmeltOnly(topic.levels) && <EmeltBadge />}
                    </button>

                    {isTopicActive && showFull && (
                      <div className="pl-2 pr-1 py-1 border-l-2 border-purple-500/30 space-y-1 ml-3 mt-1">
                        {visibleSubtopics(topic, level).map((sub) => {
                          const isActive = activeSubtopic?.id === sub.id;
                          return (
                            <button
                              key={sub.id}
                              onClick={() => {
                                setSelectedSubtopicId(sub.id);
                                setIsMobileMenuOpen(false);
                              }}
                              className={cn(
                                'w-full text-left py-2 pr-2 pl-3 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between gap-2',
                                isActive
                                  ? 'bg-purple-950/60 text-purple-300 font-bold border-l-2 border-purple-400 pl-2'
                                  : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200',
                              )}
                            >
                              <span className="line-clamp-2" title={sub.title}>
                                <span className="opacity-60 mr-1 tabular-nums">{subtopicNumber(topic, sub)}</span>
                                {sub.shortTitle ?? sub.title}
                              </span>
                              <span className="flex items-center gap-1 shrink-0">
                                {isEmeltOnly(sub.levels) && !isEmeltOnly(topic.levels) && <EmeltBadge />}
                                {sub.comingSoon && (
                                  <span className="text-[9px] font-black uppercase tracking-wide text-slate-500 border border-slate-700 rounded-full px-1.5 py-0.5">
                                    Hamarosan
                                  </span>
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </nav>

      {showFull && (
        <div className="p-4 border-t border-slate-800 bg-slate-950 text-xs text-slate-400 flex items-center justify-between">
          <span>Elkészült altémák ({GRAD_LEVEL_LABEL[level].toLowerCase()}):</span>
          <span className="font-bold text-slate-200 tabular-nums">
            {totals.done} / {totals.all}
          </span>
        </div>
      )}
    </>
  );

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-slate-50 text-slate-900 overflow-hidden relative text-left">
      {/* ── ASZTALI OLDALSÁV (lg+) ── */}
      <aside
        className={cn(
          'hidden lg:flex bg-slate-900 text-slate-100 flex-col border-r border-slate-800 transition-all duration-300 relative z-30 shrink-0',
          isSidebarCollapsed ? 'lg:w-16' : 'lg:w-80',
        )}
      >
        <div className="p-4 flex items-center justify-between border-b border-slate-800 bg-slate-950">
          {!isSidebarCollapsed ? (
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-purple-400" />
              <span className="font-display font-black text-sm uppercase tracking-wider text-purple-200">Érettségi menü</span>
            </div>
          ) : (
            <GraduationCap className="w-6 h-6 text-purple-400 mx-auto" />
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-100"
          >
            {isSidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>
        {renderSidebarContent(!isSidebarCollapsed)}
      </aside>

      {/* ── MOBIL ALSÓ FIÓK (< lg) ── */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />}
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-slate-900 text-slate-100 rounded-t-2xl shadow-2xl border-t border-slate-700 transition-transform duration-300 ease-in-out',
          isMobileMenuOpen ? 'translate-y-0' : 'translate-y-[calc(100%-3rem)]',
        )}
        style={{ maxHeight: '75vh' }}
      >
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-full h-12 flex items-center justify-between px-5 bg-slate-950 rounded-t-2xl border-b border-slate-800 flex-shrink-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GraduationCap className="w-5 h-5 text-purple-400 flex-shrink-0" />
            <span className="font-black text-xs uppercase tracking-wider text-purple-200 flex-shrink-0">Témakörök</span>
            <span className="bg-purple-700/50 text-purple-300 text-[10px] font-bold px-2 py-0.5 rounded-full truncate">{headerTitle}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 flex-shrink-0">
            <span className="text-[10px] font-semibold">{isMobileMenuOpen ? 'Bezárás' : 'Megnyitás'}</span>
            {isMobileMenuOpen ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
          </div>
        </button>
        <div className="overflow-y-auto" style={{ maxHeight: 'calc(75vh - 3rem)' }}>
          {renderSidebarContent(true)}
        </div>
      </div>

      {/* ── TARTALOM ── */}
      <main ref={mainRef} className="flex-1 flex flex-col min-w-0 bg-white pb-12 lg:pb-0 overflow-y-auto">
        <header className="py-3 px-6 shrink-0 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-800 text-white shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <button
                onClick={onBack}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/10"
                title="Főoldal"
              >
                <Home className="w-5 h-5 text-white" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="bg-purple-500/35 border border-purple-400/40 text-purple-200 text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                    Érettségi felkészítő
                  </span>
                  {view === 'subtopic' && activeSubtopic && (
                    <span className="text-[10px] font-bold text-purple-200 tabular-nums">{subtopicNumber(activeTopic, activeSubtopic)}</span>
                  )}
                </div>
                <h1 className="text-xl md:text-2xl font-black font-display tracking-tight text-white leading-tight">{headerTitle}</h1>
                <p className="text-xs text-purple-200 mt-1 line-clamp-1">A 2024-től érvényes vizsgakövetelmények szerint.</p>
              </div>
            </div>

            {/* Szintváltó */}
            <div className="flex items-center shrink-0 whitespace-nowrap bg-black/35 p-1 rounded-2xl border border-white/10 self-start md:self-auto shadow-inner">
              {(['kozep', 'emelt'] as const).map((lv) => (
                <button
                  key={lv}
                  onClick={() => setLevel(lv)}
                  className={cn(
                    'px-3 py-1.5 rounded-xl text-[11px] font-black transition-all',
                    level === lv ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'text-slate-300 hover:text-white',
                  )}
                >
                  {GRAD_LEVEL_LABEL[lv]}
                </button>
              ))}
            </div>
          </div>
        </header>

        {view === 'overview' && (
          <div className="px-4 sm:px-6 pt-4 max-w-5xl mx-auto w-full">
            <button
              onClick={openLive}
              className="w-full text-left rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white p-4 shadow-md flex items-center gap-3 transition-colors"
            >
              <Video className="w-7 h-7 shrink-0" />
              <span className="flex-1 min-w-0">
                <span className="block font-black text-sm sm:text-base">Élő érettségi felkészítő órák januártól</span>
                <span className="block text-xs text-emerald-50">16 hét · kedd elmélet, csütörtök érettségi feladatok · Google Meet · egy óra 3000 Ft, heti pár 5000 Ft</span>
              </span>
              <ChevronRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        )}
        {view === 'live' && <LiveClassesPage onOpenTopic={openTopic} />}
        {view === 'overview' && <GraduationOverview level={level} onOpenTopic={openTopic} onOpenSection={setView} />}
        {view === 'subtopic' && activeSubtopic && hasContent(activeSubtopic) && (
          <GraduationSubtopicView
            subtopic={activeSubtopic}
            number={subtopicNumber(activeTopic, activeSubtopic)}
            topicTitle={activeTopic.title}
            level={level}
            initialTab={initialTab}
            onOpenFixIt={() => {
              setFixitSubtopic(activeSubtopic.id);
              setView('fixit');
            }}
          />
        )}
        {view === 'subtopic' && activeSubtopic && !hasContent(activeSubtopic) && (
          <SubtopicComingSoon subtopic={activeSubtopic} number={subtopicNumber(activeTopic, activeSubtopic)} level={level} />
        )}
        {view === 'papers' && (
          <div className="p-6 max-w-5xl mx-auto w-full">
            <GradExamArchive key={level} level={level} />
          </div>
        )}
        {view === 'tools' && <GraduationTools level={level} />}
        {view === 'formulas' && (
          <div className="p-6 max-w-4xl mx-auto w-full text-left">
            <FormulaFinder key={level} level={level} onOpenSubtopic={openSubtopic} />
          </div>
        )}
        {view === 'map' && <GradTaskMap key={level} level={level} onOpenSubtopic={openSubtopic} />}
        {view === 'quick' && <QuickTest key={level} level={level} onOpenSubtopic={openSubtopic} />}
        {view === 'errors' && <GradErrorLog key={level} level={level} onOpenSubtopic={openSubtopic} />}
        {view === 'fixit' && <GradFixIt key={`${level}-${fixitSubtopic}`} level={level} initialSubtopic={fixitSubtopic} onOpenSubtopic={openSubtopic} />}
        {view === 'oral' && <ProofPuzzlePage onOpenSubtopic={openSubtopic} />}
        {view === 'mock' && <SectionComingSoon {...SECTION_INFO[view]} />}
      </main>
    </div>
  );
}
