import { useState, useEffect, useMemo } from 'react';
import {
    Grid2X2,
    Plus,
    Trash2,
    Download,
    Settings,
    Eye,
    EyeOff,
    Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildPdf } from '@/lib/vectorPdf/renderPdf';
import { SvgPage } from '@/lib/vectorPdf/SvgPage';
import { useVectorMeasure } from '@/lib/vectorPdf/useMeasure';
import { buildWordSearchPages, type PlacedWord } from './wordSearchPdf';
// ----------------------------------------------------------------------
// Types & Algorithms
// ----------------------------------------------------------------------

type Direction = 'RIGHT' | 'LEFT' | 'DOWN' | 'UP' | 'DIAGONAL_DR' | 'DIAGONAL_DL' | 'DIAGONAL_UR' | 'DIAGONAL_UL';
const BASIC_DIRECTIONS: Direction[] = ['RIGHT', 'LEFT', 'DOWN', 'UP'];
const DIAGONAL_DIRECTIONS: Direction[] = ['DIAGONAL_DR', 'DIAGONAL_DL', 'DIAGONAL_UR', 'DIAGONAL_UL'];
const ALL_DIRECTIONS: Direction[] = [...BASIC_DIRECTIONS, ...DIAGONAL_DIRECTIONS];

interface GridCell {
    letter: string;
    isPartOfWord: boolean;
}

const HUNGARIAN_ALPHABET = "AÁBCDEÉFGHIÍJKLMNOÓÖŐPQRSTUÚÜŰVWXYZ";

const generateRandomLetter = () => {
    return HUNGARIAN_ALPHABET[Math.floor(Math.random() * HUNGARIAN_ALPHABET.length)];
};

const getDirOffsets = (dir: Direction) => {
    switch (dir) {
        case 'RIGHT':       return { dr: 0, dc: 1 };
        case 'LEFT':        return { dr: 0, dc: -1 };
        case 'DOWN':        return { dr: 1, dc: 0 };
        case 'UP':          return { dr: -1, dc: 0 };
        case 'DIAGONAL_DR': return { dr: 1, dc: 1 };
        case 'DIAGONAL_DL': return { dr: 1, dc: -1 };
        case 'DIAGONAL_UR': return { dr: -1, dc: 1 };
        case 'DIAGONAL_UL': return { dr: -1, dc: -1 };
    }
};

const canPlaceWord = (grid: GridCell[][], word: string, row: number, col: number, dir: Direction): boolean => {
    const height = grid.length;
    const width = grid[0].length;
    const { dr, dc } = getDirOffsets(dir);

    for (let i = 0; i < word.length; i++) {
        const r = row + i * dr;
        const c = col + i * dc;

        if (r < 0 || r >= height || c < 0 || c >= width) return false;
        if (grid[r][c].letter !== '' && grid[r][c].letter !== word[i]) return false;
    }
    return true;
};

const placeWord = (grid: GridCell[][], word: string, row: number, col: number, dir: Direction) => {
    const { dr, dc } = getDirOffsets(dir);
    for (let i = 0; i < word.length; i++) {
        const r = row + i * dr;
        const c = col + i * dc;
        grid[r][c] = { letter: word[i], isPartOfWord: true };
    }
};

export function WordSearchTool() {
    // ----------------------------------------------------------------------
    // State
    // ----------------------------------------------------------------------
    const [words, setWords] = useState<string[]>(['MATEK', 'ISKOLA', 'TANÁR', 'DIÁK']);
    const [newWord, setNewWord] = useState('');
    const [gridWidth, setGridWidth] = useState<number>(10);
    const [gridHeight, setGridHeight] = useState<number>(10);
    const [enabledDirections, setEnabledDirections] = useState<Set<string>>(new Set(['RIGHT', 'DOWN', 'DIAGONAL']));
    const [showSolution, setShowSolution] = useState<boolean>(true);
    const [showWordsOnStudentSheet, setShowWordsOnStudentSheet] = useState<boolean>(true);
    
    const [grid, setGrid] = useState<GridCell[][]>([]);
    const [placedWords, setPlacedWords] = useState<PlacedWord[]>([]);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [isExporting, setIsExporting] = useState<boolean>(false);
    const { measure, fontError } = useVectorMeasure();

    // ----------------------------------------------------------------------
    // Handlers
    // ----------------------------------------------------------------------
    const handleAddWord = () => {
        const upper = newWord.trim().toUpperCase().replace(/[^A-ZÁÉÍÓÖŐÚÜŰ]/g, '');
        if (upper && !words.includes(upper)) {
            setWords([...words, upper]);
            setNewWord('');
        }
    };

    const handleRemoveWord = (wordToRemove: string) => {
        setWords(words.filter(w => w !== wordToRemove));
    };

    // ----------------------------------------------------------------------
    // Generation Logic
    // ----------------------------------------------------------------------
    const generateGrid = () => {
        setErrorMsg(null);
        
        // Validation: Is any word longer than the maximum possible dimension?
        const maxDim = Math.max(gridWidth, gridHeight);
        for (const w of words) {
            if (w.length > maxDim) {
                setErrorMsg(`A "${w}" szó túl hosszú a jelenlegi rácshoz (${maxDim} mező). Növeld a méretet!`);
                setGrid([]);
                setPlacedWords([]);
                return;
            }
        }

        // Initialize empty grid
        const newGrid: GridCell[][] = Array.from({ length: gridHeight }, () => 
            Array.from({ length: gridWidth }, () => ({ letter: '', isPartOfWord: false }))
        );

        // Sort words strictly by length descending (hardest first)
        const sortedWords = [...words].sort((a, b) => b.length - a.length);
        const placed: PlacedWord[] = [];
        
        // Determine available directions based on toggles
        const activePool: Direction[] = [];
        if (enabledDirections.has('RIGHT')) activePool.push('RIGHT');
        if (enabledDirections.has('LEFT')) activePool.push('LEFT');
        if (enabledDirections.has('DOWN')) activePool.push('DOWN');
        if (enabledDirections.has('UP')) activePool.push('UP');
        if (enabledDirections.has('DIAGONAL')) activePool.push(...DIAGONAL_DIRECTIONS);

        if (activePool.length === 0) {
            setErrorMsg('Válassz ki legalább egy irányt!');
            setGrid([]);
            setPlacedWords([]);
            return;
        }

        for (let i = 0; i < sortedWords.length; i++) {
            const word = sortedWords[i];
            let placedSuccessfully = false;
            let attempts = 0;
            const MAX_ATTEMPTS = 400;

            // Variety logic: try to use all active groups
            const activeGroups = Array.from(enabledDirections);
            const preferredGroup = activeGroups[i % activeGroups.length];
            let preferredPool: Direction[] = [];
            if (preferredGroup === 'DIAGONAL') preferredPool = DIAGONAL_DIRECTIONS;
            else preferredPool = [preferredGroup as Direction];

            while (!placedSuccessfully && attempts < MAX_ATTEMPTS) {
                const row = Math.floor(Math.random() * gridHeight);
                const col = Math.floor(Math.random() * gridWidth);
                
                // Use preferred pool for first attempts to force variety
                const dir = (attempts < 100 && preferredPool.length > 0)
                    ? preferredPool[Math.floor(Math.random() * preferredPool.length)]
                    : activePool[Math.floor(Math.random() * activePool.length)];

                const { dr, dc } = getDirOffsets(dir);
                const endR = row + (word.length - 1) * dr;
                const endC = col + (word.length - 1) * dc;
                
                if (endR >= 0 && endR < gridHeight && endC >= 0 && endC < gridWidth) {
                     if (canPlaceWord(newGrid, word, row, col, dir)) {
                        placeWord(newGrid, word, row, col, dir);
                        placedSuccessfully = true;
                        placed.push({ word, row, col, dir });
                     }
                }
                attempts++;
            }

            if (!placedSuccessfully) {
                setErrorMsg(`Nem sikerült minden szót elhelyezni (pl. "${word}"). Túl sok a szó a megadott mérethez, növeld a rács méretét!`);
                setGrid([]);
                setPlacedWords([]);
                return;
            }
        }

        // Fill empty spaces with random letters
        for (let r = 0; r < gridHeight; r++) {
            for (let c = 0; c < gridWidth; c++) {
                if (newGrid[r][c].letter === '') {
                    newGrid[r][c] = { letter: generateRandomLetter(), isPartOfWord: false };
                }
            }
        }

        setGrid(newGrid);
        setPlacedWords(placed);
        setShowSolution(true); // Default to showing solution so teacher sees they were placed
    };

    // Auto-generate on mount or size changes if reasonable initially
    useEffect(() => {
        if (words.length > 0) {
            generateGrid();
        }
    }, []);

    // ----------------------------------------------------------------------
    // PDF Export
    // ----------------------------------------------------------------------
    const pages = useMemo(() => {
        if (!measure || grid.length === 0) return null;
        return buildWordSearchPages({
            letters: grid.map((row) => row.map((c) => c.letter)),
            placed: placedWords,
            directions: ['RIGHT', 'LEFT', 'DOWN', 'UP', 'DIAGONAL'].filter((d) => enabledDirections.has(d)),
            showWords: showWordsOnStudentSheet,
        }, measure);
    }, [measure, grid, placedWords, enabledDirections, showWordsOnStudentSheet]);

    const exportToPDF = async () => {
        if (!pages) return;
        setIsExporting(true);
        try {
            const pdf = await buildPdf([pages.task, pages.key], 'Szókereső');
            pdf.save('szokereso_feladat.pdf');
        } catch (error) {
            console.error('Error generating PDF:', error);
            setErrorMsg('Hiba történt a letöltés során.');
        } finally {
            setIsExporting(false);
        }
    };

    // ----------------------------------------------------------------------
    // UI Render
    // ----------------------------------------------------------------------
    return (
        <div className="max-w-7xl mx-auto space-y-6">
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            <Grid2X2 className="w-8 h-8" />
                            Szókereső Készítő
                        </h2>
                        <p className="text-blue-100 text-lg">
                            Készíts egyedi méretű és szókészletű szókeresőket differenciált oktatáshoz.
                        </p>
                    </div>
                </div>

                <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    
                    {/* LEFT COLUMN - CONTROLS */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Settings */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
                            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <Settings className="w-4 h-4 text-indigo-500" />
                                Rács Mérete
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Oszlopok</label>
                                    <Input 
                                        type="number" 
                                        min={3} max={30} 
                                        value={gridWidth} 
                                        onChange={(e) => setGridWidth(parseInt(e.target.value) || 10)}
                                        className="h-8 text-sm"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Sorok</label>
                                    <Input 
                                        type="number" 
                                        min={3} max={30} 
                                        value={gridHeight} 
                                        onChange={(e) => setGridHeight(parseInt(e.target.value) || 10)}
                                        className="h-8 text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Directions */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <Settings className="w-4 h-4 text-indigo-500" />
                                Szavak iránya
                            </h3>
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    { id: 'RIGHT', label: '➡', title: 'Balról jobbra' },
                                    { id: 'LEFT', label: '⬅', title: 'Jobbról balra' },
                                    { id: 'DOWN', label: '⬇', title: 'Föntről le' },
                                    { id: 'UP', label: '⬆', title: 'Lentről föl' },
                                    { id: 'DIAGONAL', label: '↗', title: 'Átlósan' },
                                ].map((dir) => (
                                    <button
                                        key={dir.id}
                                        title={dir.title}
                                        onClick={() => {
                                            const newDirs = new Set(enabledDirections);
                                            if (newDirs.has(dir.id)) newDirs.delete(dir.id);
                                            else newDirs.add(dir.id);
                                            setEnabledDirections(newDirs);
                                        }}
                                        className={cn(
                                            "w-8 h-8 flex items-center justify-center rounded-lg border-2 transition-all font-bold text-base",
                                            enabledDirections.has(dir.id)
                                                ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                                                : "bg-white border-slate-200 text-slate-400 hover:border-indigo-300"
                                        )}
                                    >
                                        {dir.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Student Word List Toggle */}
                        <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm space-y-2">
                            <button
                                onClick={() => setShowWordsOnStudentSheet(!showWordsOnStudentSheet)}
                                className={cn(
                                    "w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all",
                                    showWordsOnStudentSheet 
                                        ? "bg-amber-50 border-amber-200 text-amber-700" 
                                        : "bg-slate-50 border-slate-200 text-slate-500"
                                )}
                            >
                                <div className="flex items-center gap-2">
                                    {showWordsOnStudentSheet ? <Eye className="w-4 h-4 text-amber-500" /> : <EyeOff className="w-4 h-4 text-slate-400" />}
                                    <span className="text-xs font-bold uppercase tracking-tight">Keresendő szavak a lapon</span>
                                </div>
                                <span className={cn(
                                    "text-[10px] font-black px-1.5 py-0.5 rounded-md uppercase",
                                    showWordsOnStudentSheet ? "bg-amber-500 text-white" : "bg-slate-200 text-slate-400"
                                )}>
                                    {showWordsOnStudentSheet ? 'Látható' : 'Rejtett'}
                                </span>
                            </button>
                            <p className="text-[9px] text-slate-400 px-1 leading-tight">
                                {showWordsOnStudentSheet 
                                    ? "A szavak rajta lesznek a diák lapján." 
                                    : "A diák lapjáról hiányozni fognak a szavak (nehezítés)."}
                            </p>
                        </div>

                        {/* Word List */}
                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 space-y-6">
                            <h3 className="text-lg font-bold text-slate-700 flex items-center justify-between">
                                Keresendő Szavak
                                <span className="bg-indigo-100 text-indigo-700 text-xs py-1 px-2 rounded-full">
                                    {words.length} db
                                </span>
                            </h3>
                            
                            <div className="flex gap-2">
                                <Input 
                                    placeholder="IDE ÍRD A SZÓT..."
                                    value={newWord}
                                    onChange={(e) => setNewWord(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddWord()}
                                    className="uppercase font-semibold"
                                />
                                <Button onClick={handleAddWord} className="bg-indigo-600 hover:bg-indigo-700">
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                                {words.map((w, idx) => (
                                    <div key={idx} className="flex justify-between items-center bg-white border p-2 rounded-lg shadow-sm">
                                        <span className="font-bold text-slate-700 tracking-wider pl-2">{w}</span>
                                        <Button variant="ghost" size="icon" onClick={() => handleRemoveWord(w)} className="text-red-400 hover:text-red-600 hover:bg-red-50 h-8 w-8">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}
                                {words.length === 0 && (
                                    <p className="text-sm text-slate-400 italic text-center py-4">Nincsenek szavak hozzáadva.</p>
                                )}
                            </div>
                        </div>

                        <Button 
                            onClick={generateGrid}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 shadow-md"
                            disabled={words.length === 0}
                        >
                            <Grid2X2 className="w-5 h-5 mr-2" />
                            Szókereső Generálása
                        </Button>
                        
                        {errorMsg && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg text-red-700 text-sm">
                                {errorMsg}
                            </div>
                        )}
                    </div>

                    {/* RIGHT COLUMN - PREVIEW */}
                    <div className="lg:col-span-8 flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-slate-800">Előnézet</h3>
                            
                            {grid.length > 0 && (
                                <div className="flex gap-3">
                                    <Button 
                                        variant="outline" 
                                        onClick={() => setShowSolution(!showSolution)}
                                        className="border-slate-300 text-slate-600 focus:ring-0"
                                    >
                                        {showSolution ? <><EyeOff className="w-4 h-4 mr-2" /> Feladatlap</> : <><Eye className="w-4 h-4 mr-2" /> Megoldókulcs</>}
                                    </Button>
                                    <Button 
                                        onClick={exportToPDF}
                                        className="bg-emerald-600 hover:bg-emerald-700 shadow-sm"
                                        disabled={isExporting}
                                    >
                                        <Download className="w-4 h-4 mr-2" />
                                        {isExporting ? 'Készítés...' : 'Letöltés (PDF + Kulcs)'}
                                    </Button>
                                </div>
                            )}
                        </div>

                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 flex-1 flex flex-col items-center justify-center overflow-auto min-h-[500px]">
                            {grid.length === 0 ? (
                                <div className="text-center text-slate-400">
                                    <Grid2X2 className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                    <p>Állítsd be a paramétereket és kattints a "Generálás" gombra!</p>
                                </div>
                            ) : fontError ? (
                                <p className="rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600">
                                    Nem sikerült betölteni a betűkészletet. Frissítsd az oldalt, és próbáld újra.
                                </p>
                            ) : pages ? (
                                <SvgPage
                                    page={showSolution ? pages.key : pages.task}
                                    label={showSolution ? 'A szókereső megoldókulcsa' : 'A szókereső feladatlapja'}
                                    className="w-full max-w-2xl h-auto bg-white border border-slate-200 shadow-md"
                                />
                            ) : (
                                <div className="flex aspect-[210/297] w-full max-w-2xl items-center justify-center bg-white border border-slate-200">
                                    <Loader2 className="animate-spin text-slate-400" />
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
