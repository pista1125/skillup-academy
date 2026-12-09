import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    Download,
    Eye,
    Sparkles,
    Settings2,
    RefreshCw,
    Info,
    Grid3X3,
    FileText,
    DownloadCloud,
    Key,
    Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { buildPdf } from '@/lib/vectorPdf/renderPdf';
import { SvgPage } from '@/lib/vectorPdf/SvgPage';
import { useVectorMeasure } from '@/lib/vectorPdf/useMeasure';
import { buildSudokuPages, type SudokuPuzzle } from './sudokuPdf';
import { generateSudoku, SudokuType, SudokuDifficulty } from '@/lib/sudokuUtils';
import { useAuth } from '@/contexts/AuthContext';
import { AuthModal } from '@/components/auth/AuthModal';

interface SudokuGeneratorToolProps {
    onBack: () => void;
}

type Quantity = 1 | 2 | 4 | 6;

export function SudokuGeneratorTool({ onBack }: SudokuGeneratorToolProps) {
    const [type, setType] = useState<SudokuType>('classic');
    const [difficulty, setDifficulty] = useState<SudokuDifficulty>('medium');
    const [quantity, setQuantity] = useState<Quantity>(1);
    const [puzzles, setPuzzles] = useState<SudokuPuzzle[]>([]);
    const [showKey, setShowKey] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const { user } = useAuth();
    const { measure, fontError } = useVectorMeasure();

    // Az előnézet pontosan azokat a feladványokat mutatja, amelyek a PDF-be kerülnek.
    const refreshPreview = () => {
        setPuzzles(Array.from({ length: quantity }, () => generateSudoku(type, difficulty)));
    };

    useEffect(() => {
        refreshPreview();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [type, difficulty, quantity]);

    const pages = useMemo(
        () => (measure && puzzles.length ? buildSudokuPages(puzzles, type, difficulty, measure) : null),
        [measure, puzzles, type, difficulty],
    );

    const downloadPDF = async () => {
        if (!user) {
            setIsAuthModalOpen(true);
            return;
        }
        if (!pages) return;
        setIsGenerating(true);
        try {
            const pdf = await buildPdf([pages.task, pages.key], 'Sudoku');
            pdf.save(`Sudoku_${type}_${difficulty}_${quantity}db.pdf`);
        } catch (err) {
            console.error('PDF generation error:', err);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-12">
            {/* Header */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl opacity-50" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full -ml-16 -mb-16 blur-2xl opacity-30" />

                <div className="relative z-10">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onBack}
                        className="text-white hover:bg-white/20 border border-white/20 mb-6 rounded-xl backdrop-blur-sm"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Vissza az eszközökhöz
                    </Button>

                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="p-4 bg-white/20 rounded-3xl backdrop-blur-md shadow-inner">
                            <Grid3X3 className="w-12 h-12" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black tracking-tight mb-2">Sudoku Generátor</h2>
                            <p className="text-blue-100 text-lg font-medium opacity-90">
                                Készíts egyedi Sudoku feladványokat és nyomtasd ki PDF-ben!
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Configuration Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-6">
                            <Settings2 className="w-5 h-5 text-blue-600" />
                            <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Beállítások</h3>
                        </div>

                        <div className="space-y-6">
                            {/* Type Selection */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Sudoku Típus</label>
                                <div className="grid grid-cols-1 gap-2">
                                    {[
                                        { id: 'classic', label: 'Klasszikus 9x9', icon: '🔢' },
                                        { id: 'extreme', label: 'Extrém-X 9x9', icon: '⚡' },
                                        { id: 'mini6', label: 'Junior 6x6', icon: '👦' },
                                        { id: 'mini4', label: 'Mini 4x4', icon: '👶' },
                                    ].map((t) => (
                                        <button
                                            key={t.id}
                                            onClick={() => setType(t.id as SudokuType)}
                                            className={cn(
                                                "flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all",
                                                type === t.id
                                                    ? "border-blue-500 bg-blue-50 text-blue-700 font-bold shadow-md shadow-blue-500/10"
                                                    : "border-slate-50 bg-slate-50 text-slate-600 hover:border-slate-200"
                                            )}
                                        >
                                            <span className="text-xl">{t.icon}</span>
                                            <span className="text-sm">{t.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Difficulty */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Nehézség</label>
                                <div className="flex flex-wrap gap-2">
                                    {(['easy', 'medium', 'hard', 'expert'] as SudokuDifficulty[]).map((d) => (
                                        <button
                                            key={d}
                                            onClick={() => setDifficulty(d)}
                                            className={cn(
                                                "px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all",
                                                difficulty === d
                                                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                                                    : "border-slate-50 bg-slate-50 text-slate-500 hover:border-slate-200"
                                            )}
                                        >
                                            {d === 'easy' ? 'Könnyű' : d === 'medium' ? 'Közepes' : d === 'hard' ? 'Nehéz' : 'Profi'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Mennyiség a PDF-ben</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {([1, 2, 4, 6] as Quantity[]).map((q) => (
                                        <button
                                            key={q}
                                            onClick={() => setQuantity(q)}
                                            className={cn(
                                                "py-3 rounded-xl text-sm font-bold border-2 transition-all",
                                                quantity === q
                                                    ? "border-violet-500 bg-violet-50 text-violet-700"
                                                    : "border-slate-50 bg-slate-50 text-slate-500 hover:border-slate-200"
                                            )}
                                        >
                                            {q} db
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-50">
                            <Button
                                onClick={downloadPDF}
                                disabled={isGenerating}
                                className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-lg shadow-lg shadow-blue-500/20 gap-3"
                            >
                                {isGenerating ? <RefreshCw className="w-6 h-6 animate-spin" /> : (
                                    <>
                                        {!user ? <Key className="w-6 h-6" /> : <DownloadCloud className="w-6 h-6" />}
                                        PDF Generálása
                                    </>
                                )}
                            </Button>
                            {!user && (
                                <p className="text-[10px] text-amber-600 text-center mt-3 font-bold uppercase tracking-wider">
                                    🔒 Jelentkezz be a letöltéshez!
                                </p>
                            )}
                            <p className="text-[10px] text-slate-400 text-center mt-1 font-medium">
                                A PDF tartalmazni fogja a feladványokat és a megoldókulcsot is külön oldalon.
                            </p>
                        </div>
                    </div>

                    <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100/50 flex items-start gap-4">
                        <Info className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold text-blue-800 text-sm mb-1">Tipp Tanároknak</h4>
                            <p className="text-xs text-blue-600/80 leading-relaxed font-menu font-medium">
                                A Generált feladatlapokat kinyomtathatod és kioszthatod a diákoknak. A 4 vagy 6 darabos elrendezés segít spórolni a papírral!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Preview Area */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 min-h-full flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-100 text-amber-600 rounded-xl">
                                    <Eye className="w-5 h-5" />
                                </div>
                                <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Előnézet</h3>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={refreshPreview}
                                className="rounded-xl border-slate-200 gap-2 font-bold text-xs"
                            >
                                <RefreshCw className="w-3.5 h-3.5" />
                                Új feladványok
                            </Button>
                        </div>

                        {/* Paper Preview */}
                        <div className="flex-1 flex items-center justify-center bg-slate-50/50 rounded-[2rem] border-2 border-dashed border-slate-200 p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4">
                                <FileText className="w-20 h-20 text-slate-100" />
                            </div>

                            <div className="w-full max-w-[520px] space-y-3">
                                <div className="flex justify-center gap-1">
                                    {([[false, 'Feladatlap'], [true, 'Megoldókulcs']] as const).map(([k, label]) => (
                                        <button
                                            key={label}
                                            type="button"
                                            onClick={() => setShowKey(k)}
                                            className={cn(
                                                'px-3 py-1 rounded-lg text-xs font-bold border transition-all',
                                                showKey === k ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                                            )}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                                {fontError ? (
                                    <p className="rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600">
                                        Nem sikerült betölteni a betűkészletet. Frissítsd az oldalt, és próbáld újra.
                                    </p>
                                ) : pages ? (
                                    <SvgPage
                                        page={showKey ? pages.key : pages.task}
                                        label={showKey ? 'A sudoku megoldókulcsa' : 'A sudoku feladatlapja'}
                                        className="w-full h-auto bg-white shadow-2xl border border-slate-200 relative"
                                    />
                                ) : (
                                    <div className="flex aspect-[210/297] w-full items-center justify-center bg-white shadow-2xl border border-slate-200">
                                        <Loader2 className="animate-spin text-slate-400" />
                                    </div>
                                )}
                                <p className="flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                                    <Sparkles className="w-4 h-4 text-amber-500" /> Pontosan ez kerül a PDF-be
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        </div>
    );
}
