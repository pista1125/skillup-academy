import React, { useState, useMemo } from 'react';
import { CloudContainer, CloudItem, RepresentationMode } from './types';
import { formatCloudExpression } from './data';
import { FACTORING_PRESETS, FactoringPreset } from './FactoringCloudStage';
import { buildPdf, safeFileName } from '@/lib/vectorPdf/renderPdf';
import { SvgPage } from '@/lib/vectorPdf/SvgPage';
import { useVectorMeasure } from '@/lib/vectorPdf/useMeasure';
import { emojiImage } from '@/lib/vectorPdf/images';
import { buildAlgebraWorksheetPages, type WsTask } from './algebraWorksheetPdf';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Printer,
  Download,
  Plus,
  Trash2,
  Shuffle,
  FileText,
  X,
  Palette,
  Sparkles,
  BookOpen,
  LayoutGrid,
  Check,
  Loader2
} from 'lucide-react';

export interface WorksheetTask {
  id: string;
  title: string;
  originalExpr: string;
  numClouds: number;
  repMode?: RepresentationMode;
  items: {
    symbol: string;
    emoji?: string;
    label?: string;
    type: 'variable' | 'constant';
    coeff: number;
  }[];
  solution: {
    factor: number;
    innerExpr: string;
    innerItems: {
      symbol: string;
      emoji?: string;
      label?: string;
      coeff: number;
    }[];
  };
}

export const DIDACTIC_LEVELS: { id: RepresentationMode; label: string; shortLabel: string; icon: string; desc: string }[] = [
  { id: 'concrete', label: 'Egyenként rajzolva (külön ikonok)', shortLabel: '🍎 Egyenként', icon: '🍎', desc: 'Minden elem külön ikonként (pl. 3 alma = 🍎 🍎 🍎)' },
  { id: 'concrete-fused', label: 'Csoportosítva (darabszám)', shortLabel: '🔢 Csoportos', icon: '🔢', desc: 'Darabszámos csoportok (pl. 3 db 🍎)' },
  { id: 'bridge', label: 'Áthidaló (kép + betű)', shortLabel: '🌉 Áthidaló', icon: '🌉', desc: 'Betű és kép együtt (pl. 3a 🍎)' },
  { id: 'abstract', label: 'Algebrai tagok (betűk)', shortLabel: '📐 Algebrai', icon: '📐', desc: 'Tiszta algebrai betűk és számok (pl. 3a + 6b)' },
];

interface FactoringWorksheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTopCloud: CloudContainer;
  currentSmallClouds: CloudContainer[];
  repMode: RepresentationMode;
}

export const FactoringWorksheetModal: React.FC<FactoringWorksheetModalProps> = ({
  isOpen,
  onClose,
  currentTopCloud,
  currentSmallClouds,
  repMode,
}) => {
  // 1. Layout configuration: 2 per page or 4 per page
  const [layout, setLayout] = useState<'2-per-page' | '4-per-page'>('2-per-page');

  // 2. Color mode: Full vibrant colors or B&W ink-saver line art
  const [colorMode, setColorMode] = useState<'color' | 'bw'>('color');

  // 3. Worksheet meta
  const [worksheetTitle, setWorksheetTitle] = useState('Matematika Dolgozat: Kiemelés és Szétosztás');
  const [instructions, setInstructions] = useState('Oszd szét a felhőben lévő elemeket egyenlően a kis felhőkbe! Rajzold vagy írd be őket, majd töltsd ki az egyenlőséget!');
  const [includeSolutions, setIncludeSolutions] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  // 4. Global Didactic representation mode for the starting set
  const [globalRepMode, setGlobalRepMode] = useState<RepresentationMode>(repMode || 'concrete');

  // Dynamic expression formatters based on active didactic mode
  const getTaskExpr = (task: WorksheetTask, mode: RepresentationMode) => {
    const virtualCloud: CloudContainer = {
      id: task.id,
      title: task.title,
      multiplier: 1,
      items: task.items.map((it, idx) => ({
        id: `${task.id}-item-${idx}`,
        symbol: it.symbol,
        emoji: it.emoji,
        label: it.label,
        type: it.type,
        coefficient: it.coeff,
      })),
      colorTheme: 'blue',
    };
    return formatCloudExpression(virtualCloud, mode);
  };

  const getTaskSolutionExpr = (task: WorksheetTask, mode: RepresentationMode) => {
    const innerVirtualCloud: CloudContainer = {
      id: `${task.id}-sol`,
      title: '',
      multiplier: 1,
      items: task.solution.innerItems.map((it, idx) => ({
        id: `${task.id}-sol-item-${idx}`,
        symbol: it.symbol,
        emoji: it.emoji,
        label: it.label,
        type: it.symbol === '1' ? 'constant' : 'variable',
        coefficient: it.coeff,
      })),
      colorTheme: 'blue',
    };
    return formatCloudExpression(innerVirtualCloud, mode);
  };

  // Helper to dynamically size concrete icons so starting clouds fit fixed height (enlarged by additional 20%)
  const getConcreteIconSize = (count: number, isCompact: boolean) => {
    if (isCompact) {
      if (count <= 6) return "w-[46px] h-[46px] text-2xl";
      if (count <= 10) return "w-[40px] h-[40px] text-xl";
      if (count <= 16) return "w-[34px] h-[34px] text-base";
      return "w-[28px] h-[28px] text-sm";
    } else {
      if (count <= 6) return "w-[56px] h-[56px] text-3xl";
      if (count <= 10) return "w-[48px] h-[48px] text-2xl";
      if (count <= 16) return "w-[42px] h-[42px] text-xl";
      return "w-[34px] h-[34px] text-base";
    }
  };

  // Helper to convert a preset into a WorksheetTask
  const createWorksheetTaskFromPreset = (preset: FactoringPreset, index: number, customMode?: RepresentationMode): WorksheetTask => {
    const factor = preset.numClouds;
    const taskRep = customMode || globalRepMode;
    const innerItems = preset.items.map(it => ({
      symbol: it.symbol,
      emoji: it.emoji,
      label: it.label,
      coeff: Math.round(it.coeff / factor),
    }));

    const innerVirtualCloud: CloudContainer = {
      id: `virtual-sol-${index}`,
      title: '',
      multiplier: 1,
      colorTheme: 'blue',
      items: innerItems.map((v, i) => ({
        id: `sol-item-${i}`,
        symbol: v.symbol,
        emoji: v.emoji,
        label: v.label,
        type: v.symbol === '1' ? 'constant' : 'variable',
        coefficient: v.coeff,
      })),
    };

    const innerExpr = formatCloudExpression(innerVirtualCloud, taskRep);

    return {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: `${index + 1}. Feladat`,
      originalExpr: preset.name,
      numClouds: preset.numClouds,
      repMode: taskRep,
      items: preset.items,
      solution: {
        factor,
        innerExpr,
        innerItems,
      },
    };
  };

  // Helper to convert current top cloud / stage into a WorksheetTask
  const createCurrentStageTask = (index: number): WorksheetTask | null => {
    // Collect all items either in topCloud or smallClouds
    const allItems: CloudItem[] = [
      ...(currentTopCloud.items || []),
      ...(currentSmallClouds.flatMap(c => c.items || [])),
    ];
    if (allItems.length === 0) return null;

    // Group items
    const grouped = new Map<string, { symbol: string; emoji?: string; label?: string; type: 'variable' | 'constant'; coeff: number }>();
    allItems.forEach(it => {
      const key = `${it.symbol}:${it.type}`;
      const ex = grouped.get(key);
      if (ex) ex.coeff += it.coefficient;
      else grouped.set(key, { symbol: it.symbol, emoji: it.emoji, label: it.label, type: it.type, coeff: it.coefficient });
    });

    const items = Array.from(grouped.values()).filter(i => i.coeff !== 0);
    if (items.length === 0) return null;

    const numClouds = Math.max(2, currentSmallClouds.length || 3);
    const virtualCloud: CloudContainer = {
      id: 'current-virtual',
      title: '',
      multiplier: 1,
      colorTheme: 'blue',
      items: items.map((v, i) => ({
        id: `curr-${i}`,
        symbol: v.symbol,
        emoji: v.emoji,
        label: v.label,
        type: v.type,
        coefficient: v.coeff,
      })),
    };
    const originalExpr = formatCloudExpression(virtualCloud, repMode);

    const innerItems = items.map(it => ({
      symbol: it.symbol,
      emoji: it.emoji,
      label: it.label,
      coeff: Math.round(it.coeff / numClouds),
    }));

    const innerVirtual: CloudContainer = {
      id: 'inner-virtual',
      title: '',
      multiplier: 1,
      colorTheme: 'blue',
      items: innerItems.map((v, i) => ({
        id: `inner-${i}`,
        symbol: v.symbol,
        emoji: v.emoji,
        label: v.label,
        type: v.symbol === '1' ? 'constant' : 'variable',
        coefficient: v.coeff,
      })),
    };
    const innerExpr = formatCloudExpression(innerVirtual, repMode);

    return {
      id: `task-curr-${Date.now()}`,
      title: `${index + 1}. Feladat`,
      originalExpr,
      numClouds,
      repMode: globalRepMode,
      items,
      solution: {
        factor: numClouds,
        innerExpr,
        innerItems,
      },
    };
  };

  // Initial task list: 2 or 4 tasks
  const [tasks, setTasks] = useState<WorksheetTask[]>(() => {
    const list: WorksheetTask[] = [];
    // If current stage has items, include it first
    const stageTask = createCurrentStageTask(0);
    if (stageTask) {
      list.push(stageTask);
    } else {
      list.push(createWorksheetTaskFromPreset(FACTORING_PRESETS[0], 0)); // 4🍎 + 8🍐
    }
    list.push(createWorksheetTaskFromPreset(FACTORING_PRESETS[1], 1)); // 3🍎 + 6
    list.push(createWorksheetTaskFromPreset(FACTORING_PRESETS[2], 2)); // 6🍕 + 9🍩
    list.push(createWorksheetTaskFromPreset(FACTORING_PRESETS[4], 3)); // 4🐶 + 6🐱
    return list;
  });

  // Global Representation Mode switcher
  const handleSetGlobalRepMode = (mode: RepresentationMode) => {
    setGlobalRepMode(mode);
    setTasks(prev => prev.map(t => ({ ...t, repMode: mode })));
    toast.success(`Kiinduló készlet ábrázolása: ${DIDACTIC_LEVELS.find(d => d.id === mode)?.label}`);
  };

  // Per-task representation mode updater
  const handleUpdateTaskRepMode = (taskId: string, mode: RepresentationMode) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, repMode: mode } : t));
  };

  // Handle adding current stage task
  const handleAddCurrentStage = () => {
    const newTask = createCurrentStageTask(tasks.length);
    if (newTask) {
      setTasks(prev => [...prev, newTask]);
      toast.success('Aktuális feladat hozzáadva a feladatlaphoz!');
    } else {
      toast.error('A felhők jelenleg üresek! Helyezz el elemeket a játéktéren.');
    }
  };

  // Handle adding a preset
  const handleAddPreset = (preset: FactoringPreset) => {
    const newTask = createWorksheetTaskFromPreset(preset, tasks.length);
    setTasks(prev => [...prev, newTask]);
    toast.success(`Hozzáadva: ${preset.name}`);
  };

  // Handle generating random tasks
  const handleGenerateRandom = (count: number) => {
    const shuffled = [...FACTORING_PRESETS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);
    const newTasks = selected.map((p, idx) => createWorksheetTaskFromPreset(p, idx));
    setTasks(newTasks);
    toast.success(`${count} új véletlenszerű feladat legenerálva!`);
  };

  // Handle deleting a task
  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id).map((t, idx) => ({ ...t, title: `${idx + 1}. Feladat` })));
  };


  // Handle Native Print

  // Handle PDF Download

  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const { measure, fontError } = useVectorMeasure();
  const toWsTask = (task: WorksheetTask): WsTask => {
    const mode = task.repMode || globalRepMode;
    const expr = getTaskExpr(task, mode);
    return {
      headline: expr,
      sideNote: `${task.numClouds} egyenlő felhőbe`,
      mode,
      givenLabel: 'Kiinduló készlet (szétosztandó elemek):',
      groups: [{ items: task.items, text: expr }],
      workLabel: 'Rajzold vagy írd be az elemeket a felhőkbe:',
      workBoxes: task.numClouds,
      eqLabel: 'Matematikai felírás (kiemelés)',
      eqHint: 'Töltsd ki az üreseket!',
      eqLeft: expr,
      eqKind: 'factor',
      solution: `${task.solution.factor} · (${getTaskSolutionExpr(task, mode)})`,
      solutionNote: `Minden kis felhőbe került: ${task.solution.innerItems.map((it) => `${it.coeff} db ${it.emoji || it.symbol}${it.label ? ` (${it.label})` : ''}`).join(', ')}`,
    };
  };
  const pdfPages = useMemo(() => {
    if (!measure) return null;
    return buildAlgebraWorksheetPages({
      title: worksheetTitle,
      instructions,
      showHeader,
      perPage: layout === '4-per-page' ? 4 : 2,
      color: colorMode === 'color',
      includeSolutions,
      theme: 'sky',
      footerLabel: 'Készült a DiákZóna Algebra-felhő eszközével',
      tasks: tasks.map(toWsTask),
    }, measure, emojiImage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, worksheetTitle, instructions, showHeader, layout, colorMode, includeSolutions, tasks, globalRepMode]);

  const handlePrint = async () => {
    if (!pdfPages) return;
    // A lapot még a kattintáskor nyitjuk meg (különben a böngésző letilthatja),
    // és a kész PDF-et töltjük bele; onnan nyomtatható.
    const win = window.open('', '_blank');
    try {
      const pdf = await buildPdf(pdfPages, worksheetTitle);
      const url = pdf.output('bloburl').toString();
      if (win) win.location.href = url;
      else window.open(url, '_blank');
    } catch (err) {
      win?.close();
      console.error('PDF print error:', err);
      toast.error('Nem sikerült elkészíteni a PDF-et.');
    }
  };

  const handleDownloadPDF = async () => {
    if (!pdfPages) return;
    setIsExportingPdf(true);
    try {
      const pdf = await buildPdf(pdfPages, worksheetTitle);
      pdf.save(`${safeFileName(worksheetTitle || 'feladatlap')}.pdf`);
    } catch (err) {
      console.error('PDF export error:', err);
      toast.error('Nem sikerült elkészíteni a PDF-et.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
      {/* 1. Modal Top Bar */}
      <header className="h-16 px-4 md:px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shadow-md flex-shrink-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-500 text-white flex items-center justify-center shadow-md flex-shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm md:text-base font-black text-slate-800 dark:text-white truncate">
              Kiemelés Dolgozat & Feladatlap Készítő
            </h1>
            <p className="text-[11px] text-slate-500 font-semibold truncate hidden sm:block">
              SNI és Általános iskolás diákoknak nyomtatható játékos felhős feladatlap
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={handlePrint}
            className="h-9 px-3.5 text-xs font-black rounded-xl gap-1.5 shadow-sm bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
            title="Azonnali nyomtatás papírra vagy PDF-be"
          >
            <Printer className="w-4 h-4" />
            <span>Nyomtatás</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            disabled={isExportingPdf}
            onClick={handleDownloadPDF}
            className="h-9 px-3.5 text-xs font-black rounded-xl gap-1.5 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
            title="Letöltés közvetlen PDF fájlként"
          >
            <Download className="w-4 h-4" />
            <span>{isExportingPdf ? 'Mentés...' : 'PDF Mentése'}</span>
          </Button>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer ml-1"
            title="Bezárás"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 2. Main Builder Body (Left: Config & Task Manager | Right: Live A4 Sheet Preview) */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Settings Sidebar */}
        <aside className="w-full lg:w-[380px] xl:w-[420px] bg-white/95 dark:bg-slate-900/95 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 p-4 overflow-y-auto space-y-4 shadow-sm flex-shrink-0">
          {/* Elrendezés választó */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              1. Oldal elrendezés (A4)
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setLayout('2-per-page')}
                className={cn(
                  "p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1",
                  layout === '2-per-page'
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-400 text-indigo-900 dark:text-indigo-200 shadow-2xs font-black"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <LayoutGrid className="w-4 h-4 text-indigo-600" />
                  <span>2 feladat / lap</span>
                </div>
                <span className="text-[10px] text-slate-400">
                  Nagy, tágas rajztér (SNI ajánlott)
                </span>
              </button>

              <button
                onClick={() => setLayout('4-per-page')}
                className={cn(
                  "p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1",
                  layout === '4-per-page'
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-400 text-indigo-900 dark:text-indigo-200 shadow-2xs font-black"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <LayoutGrid className="w-4 h-4 text-indigo-600" />
                  <span>4 feladat / lap</span>
                </div>
                <span className="text-[10px] text-slate-400">
                  Kompakt 2×2 rács (Gyors dolgozat)
                </span>
              </button>
            </div>
          </div>

          {/* Stílus választó: Színes vs Fekete-fehér */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              2. Nyomtatási Stílus
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setColorMode('color')}
                className={cn(
                  "p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5",
                  colorMode === 'color'
                    ? "bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-amber-900 dark:text-amber-200 shadow-2xs font-black"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                <Palette className="w-3.5 h-3.5 text-amber-500" />
                <span>🎨 Színes</span>
              </button>

              <button
                onClick={() => setColorMode('bw')}
                className={cn(
                  "p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5",
                  colorMode === 'bw'
                    ? "bg-slate-100 dark:bg-slate-800 border-slate-400 text-slate-900 dark:text-white shadow-2xs font-black"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>🖨️ Fekete-fehér (vonalas)</span>
              </button>
            </div>
          </div>

          {/* 3. Kiinduló készlet didaktikai szintje (Alapértelmezett választó) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                3. Kiinduló készlet ábrázolása
              </span>
              <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold">
                Alapértelmezett
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {DIDACTIC_LEVELS.map(lvl => (
                <button
                  key={lvl.id}
                  onClick={() => handleSetGlobalRepMode(lvl.id)}
                  className={cn(
                    "p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-0.5",
                    globalRepMode === lvl.id
                      ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-400 text-indigo-900 dark:text-indigo-200 shadow-2xs font-black"
                      : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                  )}
                  title={lvl.desc}
                >
                  <div className="flex items-center gap-1 text-xs font-bold">
                    <span>{lvl.icon}</span>
                    <span className="truncate">{lvl.shortLabel}</span>
                  </div>
                  <span className="text-[9px] text-slate-400 line-clamp-1 leading-tight">
                    {lvl.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Fejléc és Megoldókulcs opciók */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={showHeader}
                onChange={e => setShowHeader(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span>Fejléc megjelenítése (Név, Dátum, Osztály, Pontszám)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={includeSolutions}
                onChange={e => setIncludeSolutions(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                Tanári megoldókulcs mellékelése
              </span>
            </label>
          </div>

          {/* 5. Feladatok kezelése és feladatonkénti didaktikai szint */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                5. Feladatok a lapon ({tasks.length} db):
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleGenerateRandom(layout === '2-per-page' ? 2 : 4)}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 flex items-center gap-1 cursor-pointer"
                  title="Új véletlenszerű feladatok generálása"
                >
                  <Shuffle className="w-3 h-3" />
                  Véletlen
                </button>
                <button
                  onClick={handleAddCurrentStage}
                  className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 flex items-center gap-1 cursor-pointer"
                  title="A játéktér jelenlegi feladatának hozzáadása"
                >
                  <Plus className="w-3 h-3" />
                  Aktuális
                </button>
              </div>
            </div>

            {/* Task list with delete and per-task representation mode */}
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {tasks.map((task, idx) => {
                const currentTaskMode = task.repMode || globalRepMode;
                return (
                  <div
                    key={task.id}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 flex items-center justify-center font-black text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="font-mono font-black text-slate-800 dark:text-slate-100 truncate">
                          {getTaskExpr(task, currentTaskMode)}
                        </span>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">
                          ({task.numClouds} felhő)
                        </span>
                      </div>

                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Feladat törlése"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Per-task Didactic Level Selector */}
                    <div className="flex items-center gap-1 pt-1 border-t border-slate-100 dark:border-slate-750">
                      <span className="text-[9px] text-slate-400 font-bold whitespace-nowrap">Készlet:</span>
                      <div className="flex items-center gap-1 flex-1 overflow-x-auto no-scrollbar">
                        {DIDACTIC_LEVELS.map(lvl => {
                          const isSelected = currentTaskMode === lvl.id;
                          return (
                            <button
                              key={lvl.id}
                              onClick={() => handleUpdateTaskRepMode(task.id, lvl.id)}
                              className={cn(
                                "px-1.5 py-0.5 rounded text-[9px] font-bold transition-all whitespace-nowrap cursor-pointer border",
                                isSelected
                                  ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs font-black"
                                  : "bg-slate-50 dark:bg-slate-750 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                              )}
                              title={lvl.desc}
                            >
                              {lvl.shortLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Presets Picker */}
            <div className="pt-1">
              <span className="text-[10px] font-bold text-slate-400 block mb-1">
                + Mintapélda hozzáadása a dolgozathoz:
              </span>
              <div className="flex flex-wrap gap-1">
                {FACTORING_PRESETS.slice(0, 8).map(preset => (
                  <button
                    key={preset.id}
                    onClick={() => handleAddPreset(preset)}
                    className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    + {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Live A4 Sheet Preview Area */}
        <main className="flex-1 min-w-0 bg-slate-200/70 dark:bg-slate-950 p-4 md:p-6 overflow-y-auto flex flex-col items-center gap-6">
          <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5 self-start max-w-2xl mx-auto w-full">
            <span>📄</span>
            <span>A4 Lap Előnézet ({pdfPages?.length ?? 0} oldal) – Nyomtatáskor vagy PDF letöltéskor pontosan így fog kinézni:</span>
          </div>

          {/* Printable Worksheet Element (Container that is captured or printed) */}
          {fontError ? (
            <p className="rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600 max-w-[210mm] w-full">
              Nem sikerült betölteni a betűkészletet. Frissítsd az oldalt, és próbáld újra.
            </p>
          ) : pdfPages ? (
            <div className="w-full max-w-[210mm] space-y-6">
              {pdfPages.map((p, i) => (
                <SvgPage
                  key={i}
                  page={p}
                  label={`A feladatlap ${i + 1}. oldala`}
                  className="w-full h-auto bg-white shadow-2xl border border-slate-300"
                />
              ))}
            </div>
          ) : (
            <div className="flex aspect-[210/297] w-full max-w-[210mm] items-center justify-center bg-white">
              <Loader2 className="animate-spin text-slate-400" />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
