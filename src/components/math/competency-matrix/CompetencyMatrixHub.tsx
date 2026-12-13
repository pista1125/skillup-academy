import React, { useMemo, useState, useEffect, useRef } from 'react';
import TaskCard from './TaskCard';
import PracticeTests from './PracticeTests';
import TeacherTestResultsView from './TeacherTestResultsView';
import StudentTestResultsView from './StudentTestResultsView';
import { useAuth } from '@/contexts/AuthContext';
import { subscribeStudentCompetencySubmissions } from '@/services/competencySubmissionService';
import { CONTENT_AREAS, THINKING_LEVELS } from './taxonomy';
import { loadCompetencyGrade, type CompetencyGradeData } from './loader';
import {
  COMPETENCY_GRADES,
  DEFAULT_COMPETENCY_GRADE,
  gradeOfSubmission,
  gradeOfTaskId,
  gradeOfTestId,
  loadStoredGrade,
  parseCompetencyGrade,
  storeGrade,
  type CompetencyGrade,
} from './grades';
import { useSearchParams } from 'react-router-dom';
import {
  COMPETENCY_AREA_PARAM,
  COMPETENCY_GRADE_PARAM,
  COMPETENCY_TASK_PARAM,
  COMPETENCY_TEST_PARAM,
  COMPETENCY_VIEW_PARAM,
  COMPETENCY_VIEWS,
} from '@/data/navCatalog';
import '@/styles/competency-matrix.css';
import 'katex/dist/katex.min.css';

const NO_TASKS: any[] = [];

/** Kezdő évfolyam: URL (?evf=, ?feladat=G4-…, ?meres=PM8-…), majd a legutóbbi választás, végül 6. */
function initialGrade(): CompetencyGrade {
  const p = new URLSearchParams(window.location.search);
  const taskId = p.get(COMPETENCY_TASK_PARAM);
  const testId = p.get(COMPETENCY_TEST_PARAM);
  return (
    parseCompetencyGrade(p.get(COMPETENCY_GRADE_PARAM)) ??
    (taskId ? gradeOfTaskId(taskId) : null) ??
    (testId ? gradeOfTestId(testId) : null) ??
    loadStoredGrade() ??
    DEFAULT_COMPETENCY_GRADE
  );
}

export default function CompetencyMatrixHub({ onBack }: { onBack: () => void }) {
  const { user, profile } = useAuth();
  const isTeacher = profile?.role === 'teacher' || user?.email?.toLowerCase() === 'pista1125@gmail.com';

  // Évfolyamszint és a hozzá tartozó (külön csomagban betöltött) feladatbank
  const [grade, setGrade] = useState<CompetencyGrade>(initialGrade);
  const [gradeData, setGradeData] = useState<CompetencyGradeData | null>(null);
  const [loadError, setLoadError] = useState(false);
  const ready = gradeData?.grade === grade;
  const tasks = ready ? gradeData.tasks : NO_TASKS;
  const practiceTests = ready ? gradeData.practiceTests : [];

  useEffect(() => {
    let cancelled = false;
    setLoadError(false);
    loadCompetencyGrade(grade)
      .then((d) => { if (!cancelled) setGradeData(d); })
      .catch((err) => {
        console.error('Kompetencia-feladatok betöltése sikertelen:', err);
        if (!cancelled) setLoadError(true);
      });
    return () => { cancelled = true; };
  }, [grade]);

  const taxonomy = { contentAreas: CONTENT_AREAS, thinkingLevels: THINKING_LEVELS };
  const [view, setView] = useState('browse'); // 'browse' | 'practice' | 'results' | 'my-results'
  const [selectedPracticeTestId, setSelectedPracticeTestId] = useState<string | null>(null);
  const [mySubmissionsCount, setMySubmissionsCount] = useState<number>(0);
  const [contentFilter, setContentFilter] = useState<string | null>(null);
  const [thinkingFilter, setThinkingFilter] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  // Egy konkrét feladatra ugrás (a keresőből): a szűrők törlése után a feladat indexére állunk.
  const [pendingTaskId, setPendingTaskId] = useState<string | null>(null);

  // Évfolyamváltás: a szűrők és a kiválasztott mérés az új feladatbankra nem érvényesek.
  const changeGrade = (g: CompetencyGrade) => {
    storeGrade(g);
    if (g === grade) return;
    setGrade(g);
    setContentFilter(null);
    setThinkingFilter(null);
    setSearch('');
    setSelectedPracticeTestId(null);
  };

  // Mélylinkek a fejléc menüjéből és keresőjéből:
  // ?evf=4|6|8, ?terulet=M, ?nezet=probameresek[&meres=PM-01]|eredmenyeim, ?feladat=A-A-01 (G4-…, G8-…).
  // Alkalmazás után levesszük a paramétereket, hogy ugyanaz a link újra is működjön.
  useEffect(() => {
    const evf = parseCompetencyGrade(searchParams.get(COMPETENCY_GRADE_PARAM));
    const area = searchParams.get(COMPETENCY_AREA_PARAM);
    const nezet = searchParams.get(COMPETENCY_VIEW_PARAM);
    const taskId = searchParams.get(COMPETENCY_TASK_PARAM);
    const testId = searchParams.get(COMPETENCY_TEST_PARAM);
    if (!evf && !area && !nezet && !taskId) return;
    // Előbb a link évfolyamára váltunk; a hatás az új évfolyammal újra lefut.
    const wanted = evf ?? (taskId ? gradeOfTaskId(taskId) : testId ? gradeOfTestId(testId) : null);
    if (wanted && wanted !== grade) {
      changeGrade(wanted);
      return;
    }
    // A feladatra ugráshoz és a méréshez meg kell várni az évfolyam feladatbankját.
    if ((taskId || testId) && !ready) return;
    if (wanted) storeGrade(wanted);
    const task = taskId ? tasks.find((t) => t.id === taskId) : undefined;
    if (taskId && task) {
      // Egyedi feladat csak aktív szűrővel jelenik meg: a feladat saját tartalmi területére szűrünk.
      setView('browse');
      setContentFilter(task.contentArea);
      setThinkingFilter(null);
      setSearch('');
      setPendingTaskId(taskId);
    } else if (area && CONTENT_AREAS.some((a) => a.id === area)) {
      setView('browse');
      setThinkingFilter(null);
      setSearch('');
      setContentFilter(area);
    } else if (nezet === COMPETENCY_VIEWS.practice) {
      setSelectedPracticeTestId(testId);
      setView('practice');
    } else if (nezet === COMPETENCY_VIEWS.myResults) {
      setView('my-results');
    }
    const next = new URLSearchParams(searchParams);
    [COMPETENCY_GRADE_PARAM, COMPETENCY_AREA_PARAM, COMPETENCY_VIEW_PARAM, COMPETENCY_TASK_PARAM, COMPETENCY_TEST_PARAM].forEach((p) => next.delete(p));
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, setSearchParams, tasks, grade, ready]);

  // Subscribe to student's own submissions count in real time (a választott évfolyamon)
  useEffect(() => {
    if (!user) {
      setMySubmissionsCount(0);
      return;
    }
    const unsubscribe = subscribeStudentCompetencySubmissions(user.uid, (data) => {
      setMySubmissionsCount(data.filter((s) => gradeOfSubmission(s) === grade).length);
    });
    return () => unsubscribe();
  }, [user, grade]);
  
  // Sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Single task navigation state
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  // Fullscreen state and ref
  const mainRef = useRef<HTMLElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const filtered = useMemo(() => {
    let list = tasks;
    if (contentFilter) list = list.filter((t) => t.contentArea === contentFilter);
    if (thinkingFilter) list = list.filter((t) => t.thinkingLevel === thinkingFilter);
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(s) ||
          t.question.toLowerCase().includes(s) ||
          (t.keywords || []).some((k) => k.toLowerCase().includes(s))
      );
    }
    return list;
  }, [tasks, contentFilter, thinkingFilter, search]);

  // Reset active task index when filters or search query change
  useEffect(() => {
    setActiveTaskIndex(0);
  }, [contentFilter, thinkingFilter, search]);

  // A fenti nullázás UTÁN fut (ugyanabban a commitban), így a mélylinkelt feladat marad kiválasztva.
  useEffect(() => {
    if (!pendingTaskId) return;
    const idx = filtered.findIndex((t) => t.id === pendingTaskId);
    if (idx >= 0) setActiveTaskIndex(idx);
    setPendingTaskId(null);
  }, [pendingTaskId, filtered]);

  // Fullscreen toggle handler
  const toggleFullscreen = () => {
    if (!mainRef.current) return;
    if (!document.fullscreenElement) {
      mainRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error("Fullscreen error:", err);
      });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Sync state with browser fullscreen changes (e.g. Esc key pressed)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const countByContent = useMemo(() => {
    const c = {};
    for (const t of tasks) c[t.contentArea] = (c[t.contentArea] || 0) + 1;
    return c;
  }, [tasks]);
  const countByThinking = useMemo(() => {
    const c = {};
    for (const t of tasks) c[t.thinkingLevel] = (c[t.thinkingLevel] || 0) + 1;
    return c;
  }, [tasks]);
  const countMatrix = useMemo(() => {
    const m = {};
    for (const t of tasks) {
      const k = `${t.contentArea}::${t.thinkingLevel}`;
      m[k] = (m[k] || 0) + 1;
    }
    return m;
  }, [tasks]);

  const { contentAreas, thinkingLevels } = taxonomy;

  return (
    <div className={`competency-matrix-shell ${isSidebarOpen ? '' : 'sidebar-collapsed'}`}>
      <aside className="sidebar">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <button className="btn-back" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 14, fontWeight: 500 }}>
            ← Vissza a főoldalra
          </button>
          <button 
            className="sidebar-toggle"
            onClick={() => setIsSidebarOpen(false)}
            title="Menü bezárása"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
        </div>
        <h1>Kompetencia {grade}.</h1>
        <div className="subtitle">Matematika feladatok — OKM 2021 tartalmi keret alapján</div>
        <div className="grade-switch" role="radiogroup" aria-label="Évfolyam">
          {COMPETENCY_GRADES.map((g) => (
            <button
              key={g}
              role="radio"
              aria-checked={g === grade}
              className={`grade-switch-btn ${g === grade ? 'active' : ''}`}
              onClick={() => changeGrade(g)}
            >
              {g}. osztály
            </button>
          ))}
        </div>

        <div className="filter-group">
          <h3>Nézet</h3>
          <button
            className={`filter-chip ${view === 'browse' ? 'active' : ''}`}
            onClick={() => setView('browse')}
          >
            <span>📚 Feladatböngésző</span>
            <span className="count">{tasks.length}</span>
          </button>
          <button
            className={`filter-chip ${view === 'practice' ? 'active' : ''}`}
            onClick={() => {
              setSelectedPracticeTestId(null);
              setView('practice');
            }}
          >
            <span>📝 Próbamérések</span>
            <span className="count">{ready ? practiceTests.length : '…'}</span>
          </button>
          {isTeacher && (
            <button
              className={`filter-chip ${view === 'results' ? 'active' : ''}`}
              onClick={() => setView('results')}
            >
              <span>📊 Diákok Eredményei</span>
              <span className="count" style={{ background: '#2563eb', color: '#fff', fontSize: 10, padding: '1px 6px', borderRadius: 4 }}>Tanár</span>
            </button>
          )}
          <button
            className={`filter-chip ${view === 'my-results' ? 'active' : ''}`}
            onClick={() => setView('my-results')}
          >
            <span>{isTeacher ? '📈 Saját Eredményeim' : '📊 Eredményeim'}</span>
            {mySubmissionsCount > 0 && (
              <span className="count">{mySubmissionsCount}</span>
            )}
          </button>
        </div>

        {view === 'browse' && (
        <div className="filter-group">
          <h3>Keresés</h3>
          <input
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cím, kulcsszó..."
          />
        </div>
        )}

        {view === 'browse' && (<>
        <div className="filter-group">
          <h3>Tartalmi terület</h3>
          <button
            className={`filter-chip ${!contentFilter ? 'active' : ''}`}
            onClick={() => {
              setContentFilter(null);
              if (!thinkingFilter && !search) setIsSidebarOpen(true);
            }}
          >
            <span>Mind</span>
            <span className="count">{tasks.length}</span>
          </button>
          {contentAreas.map((c) => {
            const isActive = contentFilter === c.id;
            return (
              <button
                key={c.id}
                className={`filter-chip ${isActive ? 'active' : ''}`}
                onClick={() => {
                  const nextFilter = isActive ? null : c.id;
                  setContentFilter(nextFilter);
                  if (nextFilter) {
                    setIsSidebarOpen(false);
                  } else if (!thinkingFilter && !search) {
                    setIsSidebarOpen(true);
                  }
                }}
              >
                <span className="dot" style={{ background: c.color }} />
                <span>{c.name}</span>
                <span className="count">{countByContent[c.id] || 0}</span>
              </button>
            );
          })}
        </div>

        <div className="filter-group">
          <h3>Gondolkodási szint</h3>
          <button
            className={`filter-chip ${!thinkingFilter ? 'active' : ''}`}
            onClick={() => {
              setThinkingFilter(null);
              if (!contentFilter && !search) setIsSidebarOpen(true);
            }}
          >
            <span>Mind</span>
            <span className="count">{tasks.length}</span>
          </button>
          {thinkingLevels.map((l) => {
            const isActive = thinkingFilter === l.id;
            return (
              <button
                key={l.id}
                className={`filter-chip ${isActive ? 'active' : ''}`}
                onClick={() => {
                  const nextFilter = isActive ? null : l.id;
                  setThinkingFilter(nextFilter);
                  if (nextFilter) {
                    setIsSidebarOpen(false);
                  } else if (!contentFilter && !search) {
                    setIsSidebarOpen(true);
                  }
                }}
              >
                <span className="dot" style={{ background: l.color }} />
                <span>{l.name}</span>
                <span className="count">{countByThinking[l.id] || 0}</span>
              </button>
            );
          })}
        </div>

        <div className="filter-group">
          <h3>Matematikai ismeretek</h3>
          <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5 }}>
            A feladatok az Országos Kompetenciamérés <strong>{grade}. évfolyamos</strong>
            {' '}matematika tartalmi keretére épülnek. A mátrix {contentAreas.length} tartalmi területet
            {' '}és {thinkingLevels.length} gondolkodási szintet fed le.
          </div>
        </div>
        </>)}
      </aside>

      <main className="main" ref={mainRef}>
        {!isSidebarOpen && (
          <button 
            className="sidebar-toggle-open"
            onClick={() => setIsSidebarOpen(true)}
            title="Menü megnyitása"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            Menü
          </button>
        )}

        {loadError ? (
          <FullMessage>
            Nem sikerült betölteni a {grade}. évfolyamos feladatokat. Ellenőrizd az internetkapcsolatot, majd töltsd újra az oldalt.
          </FullMessage>
        ) : !ready ? (
          <FullMessage>Feladatok betöltése…</FullMessage>
        ) : view === 'results' ? (
          <TeacherTestResultsView
            key={grade}
            grade={grade}
            practiceTestCount={practiceTests.length}
            onBackToBrowse={() => setView('browse')}
          />
        ) : view === 'my-results' ? (
          <StudentTestResultsView
            key={grade}
            grade={grade}
            practiceTestCount={practiceTests.length}
            onBackToBrowse={() => setView('browse')}
            onSelectPractice={(testId) => {
              setSelectedPracticeTestId(testId || practiceTests[0]?.id || null);
              setView('practice');
            }}
          />
        ) : view === 'practice' ? (
          <PracticeTests
            key={`${grade}:${selectedPracticeTestId ?? 'list'}`}
            contentAreas={contentAreas}
            thinkingLevels={thinkingLevels}
            isFullscreen={isFullscreen}
            toggleFullscreen={toggleFullscreen}
            initialTestId={selectedPracticeTestId}
            tests={practiceTests}
            grade={grade}
          />
        ) : (<>
        <header className="main-header" style={{ paddingLeft: !isSidebarOpen ? 80 : 0 }}>
          <div>
            <h2>
              {contentFilter || thinkingFilter
                ? filtered.length + ' feladat'
                : 'Összes feladat'}
            </h2>
            <div className="meta">
              {contentFilter && `Tartalmi: ${contentAreas.find((c) => c.id === contentFilter)?.name}. `}
              {thinkingFilter && `Gondolkodási: ${thinkingLevels.find((l) => l.id === thinkingFilter)?.name}. `}
              {!contentFilter && !thinkingFilter && `${tasks.length} feladat a teljes mátrixban.`}
            </div>
          </div>
          
          {/* Top-right controls: dropdown select and clear button */}
          {(contentFilter || thinkingFilter || search) && filtered.length > 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Ugrás:</span>
                <select
                  value={activeTaskIndex}
                  onChange={(e) => setActiveTaskIndex(Number(e.target.value))}
                  className="task-select-dropdown"
                >
                  {filtered.map((t, idx) => (
                    <option key={t.id} value={idx}>
                      {idx + 1}. feladat: {t.title}
                    </option>
                  ))}
                </select>
              </div>
              
              <button className="btn btn-secondary" onClick={() => { setContentFilter(null); setThinkingFilter(null); setSearch(''); setIsSidebarOpen(true); }}>
                Szűrők törlése
              </button>
            </div>
          ) : (
            <button className="btn btn-secondary" onClick={() => { setContentFilter(null); setThinkingFilter(null); setSearch(''); setIsSidebarOpen(true); }}>
              Szűrők törlése
            </button>
          )}
        </header>

        {tasks.length === 0 && (
          <div className="grade-notice">
            A <strong>{grade}. évfolyamos</strong> feladatbank fejlesztés alatt áll — hamarosan itt lesznek a feladatok.
            {' '}Addig a többi évfolyam feladatai között gyakorolhatsz (fent, az évfolyamválasztóban).
          </div>
        )}

        {/* Show matrix OR Task list (not both at once) */}
        {(!contentFilter && !thinkingFilter && !search) ? (
          <div className="matrix">
            <div className="head top-head" />
            {thinkingLevels.map((l) => (
              <div key={l.id} className="head">{l.name}</div>
            ))}
            {contentAreas.map((c) => (
              <React.Fragment key={c.id}>
                <div className="row-head">
                  <span className="dot" style={{ background: c.color, width: 12, height: 12, borderRadius: '50%' }} />
                  {c.name}
                </div>
                {thinkingLevels.map((l) => {
                  const cnt = countMatrix[`${c.id}::${l.id}`] || 0;
                  return (
                    <button key={l.id} className="cell" onClick={() => { setContentFilter(c.id); setThinkingFilter(l.id); setIsSidebarOpen(false); }}>
                      <div className="count" style={{ color: cnt > 0 ? c.color : '#cbd5e1' }}>{cnt}</div>
                      <div className="cell-desc">{cnt} feladat</div>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <>
            {filtered.length === 0 ? (
              <div className="empty-state">
                Ezekhez a szűrőkhöz nincs feladat. Próbálj másikat választani.
              </div>
            ) : (
              <div className="single-task-container">
                {filtered[activeTaskIndex] && (
                  <TaskCard 
                    key={filtered[activeTaskIndex].id} 
                    task={filtered[activeTaskIndex]} 
                    contentAreas={contentAreas} 
                    thinkingLevels={thinkingLevels} 
                  />
                )}
                
                <div className="action-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 16, flexWrap: 'wrap' }}>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => { setContentFilter(null); setThinkingFilter(null); setSearch(''); setIsSidebarOpen(true); }}
                    style={{ padding: '10px 20px' }}
                  >
                    ← Vissza a mátrixhoz
                  </button>

                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <button
                      className="btn btn-secondary"
                      onClick={toggleFullscreen}
                      style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                      title="Teljes képernyős mód"
                    >
                      {isFullscreen ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14h6v6m10-6h-6v6M4 10h6V4m10 6h-6V4"/></svg>
                          <span>Kilépés</span>
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
                          <span>Teljes képernyő</span>
                        </>
                      )}
                    </button>

                    <button
                      className="btn btn-secondary"
                      disabled={activeTaskIndex === 0}
                      onClick={() => setActiveTaskIndex(prev => prev - 1)}
                      style={{ display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      ← Előző
                    </button>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-muted)', padding: '0 8px' }}>
                      {activeTaskIndex + 1} / {filtered.length}
                    </span>
                    <button
                      className="btn btn-secondary"
                      disabled={activeTaskIndex === filtered.length - 1}
                      onClick={() => setActiveTaskIndex(prev => prev + 1)}
                      style={{ display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      Következő →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        </>)}
      </main>
    </div>
  );
}

function FullMessage({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: 40, color: '#64748b', textAlign: 'center', maxWidth: 600, margin: '80px auto' }}>
      {children}
    </div>
  );
}
