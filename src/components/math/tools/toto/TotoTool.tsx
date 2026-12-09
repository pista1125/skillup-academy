import React, { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    Plus,
    Trash2,
    Download,
    Eye,
    Sparkles,
    Loader2,
    RotateCcw,
    ChevronDown,
    ChevronUp,
    Trophy,
    Sigma,
    GripVertical,
    Bookmark,
    Save
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
    TOTO_PRESET_NAME_MAX,
    deleteTotoPreset,
    saveTotoPreset,
    subscribeTotoPresets,
    type TotoPreset
} from './presets';
import { cn } from '@/lib/utils';
import { createMeasure, ensureScreenFonts } from '@/lib/vectorPdf/fonts';
import { InlineSvg } from '@/lib/vectorPdf/InlineSvg';
import { hasMathMarkup, parseMathText } from '@/lib/vectorPdf/latex';
import { buildPdf, safeFileName } from '@/lib/vectorPdf/renderPdf';
import { SvgPage } from '@/lib/vectorPdf/SvgPage';
import type { Measure } from '@/lib/vectorPdf/types';
import { invokeAiFunction } from '@/lib/aiService';
import { repairLatexControlChars } from '@/lib/aiJson';
import { useAuth } from '@/contexts/AuthContext';
import { AuthModal } from '@/components/auth/AuthModal';
import { toast } from 'sonner';
import { buildTotoPages, type TotoSheet } from './totoPdf';

interface TotoQuestion {
    id: number;
    question: string;
    options: string[];
    correctAnswerIndex: number;
    randomLetters: string[];
}

interface TotoToolProps {
    onBack: () => void;
}

const MIN_QUESTIONS = 1;
const MAX_QUESTIONS = 15;

const HUNGARIAN_ALPHABET = 'AÁBCDEÉFGHIÍJKLMNOÓÖŐPQRSTUÚÜŰVWXYZ'.split('');

/** A beírt képlet kis képe a szerkesztőmező alatt – ugyanaz a szedés, mint a PDF-ben. */
const MathHint = ({ text, measure, size = 9 }: { text: string; measure: Measure | null; size?: number }) => {
    const inline = useMemo(() => parseMathText(text), [text]);
    if (!measure) return <span className="text-slate-500">{text}</span>;
    return <InlineSvg inline={inline} measure={measure} size={size} scale={3.2} className="max-w-full" />;
};

const MATH_SHORTCUTS = [
    { label: 'x²', snippet: '^2', desc: 'Négyzetre emelés' },
    { label: 'xʸ', snippet: '^{}', desc: 'Tetszőleges hatvány' },
    { label: '·', snippet: ' \\cdot ', desc: 'Szorzásjel' },
    { label: 'a/b', snippet: '\\frac{}{}', desc: 'Tört alak' },
    { label: '√x', snippet: '\\sqrt{}', desc: 'Négyzetgyök' },
    { label: '( )²', snippet: '()^2', desc: 'Zárójeles hatvány' },
    { label: '±', snippet: '\\pm', desc: 'Plusz-mínusz' },
    { label: '°', snippet: '^\\circ', desc: 'Fokjel' },
    { label: '$x$', snippet: '$x$', desc: 'Matematikai változó' }
];

export function TotoTool({ onBack }: TotoToolProps) {
    const { user, loading: authLoading } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [measure, setMeasure] = useState<Measure | null>(null);
    const [fontError, setFontError] = useState(false);

    useEffect(() => {
        let alive = true;
        Promise.all([createMeasure(), ensureScreenFonts()])
            .then(([m]) => { if (alive) setMeasure(() => m); })
            .catch(() => { if (alive) setFontError(true); });
        return () => { alive = false; };
    }, []);

    const [questions, setQuestions] = useState<TotoQuestion[]>([
        { 
            id: 1, 
            question: 'Mennyi a(z) $5^2 \\cdot 5^3$ művelet eredménye?', 
            options: ['$5^5$', '$5^6$', '$5^7$'], 
            correctAnswerIndex: 0, 
            randomLetters: ['A', 'B', 'C'] 
        },
        { 
            id: 2, 
            question: 'Mennyi a(z) $(3^4)^2$ kifejezés hatványalakban?', 
            options: ['$3^6$', '$3^8$', '$3^{16}$'], 
            correctAnswerIndex: 1, 
            randomLetters: ['D', 'E', 'F'] 
        }
    ]);
    const [title, setTitle] = useState('Hatványozás Totó Kvíz');
    const [solutionWord, setSolutionWord] = useState('');
    const [isTopToBottom, setIsTopToBottom] = useState(true);
    const [showPreview, setShowPreview] = useState(false);
    const [nextId, setNextId] = useState(3);

    const [aiTopic, setAiTopic] = useState('');
    const [aiQuestionCount, setAiQuestionCount] = useState(13);
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState('');
    const [aiSuccess, setAiSuccess] = useState(false);

    const [groupCount, setGroupCount] = useState(2);
    const [isExporting, setIsExporting] = useState(false);

    // ── Mentett totók (bejelentkezve a fiókba, különben a böngészőbe) ──
    const uid = user?.uid ?? null;
    const [presets, setPresets] = useState<TotoPreset[]>([]);
    const [activePresetId, setActivePresetId] = useState<string | null>(null);
    const [presetName, setPresetName] = useState('');
    const [presetsOpen, setPresetsOpen] = useState(false);
    const [savingPreset, setSavingPreset] = useState(false);
    useEffect(() => subscribeTotoPresets(uid, setPresets), [uid]);
    const activePreset = presets.find(p => p.id === activePresetId) ?? null;
    const sameNamePreset = (name: string) =>
        presets.find(p => p.name.toLocaleLowerCase('hu') === name.trim().toLocaleLowerCase('hu'));

    const openPresets = (open: boolean) => {
        setPresetsOpen(open);
        if (open) setPresetName(activePreset?.name ?? (title.trim() || 'Totó'));
    };

    const storePreset = async () => {
        const name = presetName.trim();
        if (!name) return;
        const same = sameNamePreset(name);
        setSavingPreset(true);
        try {
            const id = await saveTotoPreset(uid, {
                id: same?.id,
                name,
                data: {
                    title,
                    questions: questions.map(({ question, options, correctAnswerIndex, randomLetters }) => ({ question, options, correctAnswerIndex, randomLetters })),
                    solutionWord,
                    isTopToBottom,
                    groupCount,
                },
            });
            setActivePresetId(id);
            toast.success(same ? `„${name}” frissítve.` : `„${name}” elmentve.`);
        } catch (err) {
            console.error('Totó mentése:', err);
            toast.error('Nem sikerült menteni a totót.');
        } finally {
            setSavingPreset(false);
        }
    };

    const loadPreset = (p: TotoPreset) => {
        if (!p.questions.length) {
            toast.error('Ebben a mentésben nincs kérdés.');
            return;
        }
        setQuestions(p.questions.map((q, i) => ({ ...q, id: nextId + i })));
        setNextId(nextId + p.questions.length);
        setTitle(p.title);
        setSolutionWord(p.solutionWord);
        setIsTopToBottom(p.isTopToBottom);
        setGroupCount(p.groupCount);
        setActivePresetId(p.id);
        setAiError('');
        setPresetsOpen(false);
        toast.success(`„${p.name}” betöltve.`);
    };

    const removePreset = async (p: TotoPreset) => {
        if (!window.confirm(`Törlöd a(z) „${p.name}” totót?`)) return;
        try {
            await deleteTotoPreset(uid, p.id);
            if (activePresetId === p.id) setActivePresetId(null);
        } catch (err) {
            console.error('Totó törlése:', err);
            toast.error('Nem sikerült törölni.');
        }
    };

    // Track active target for quick math symbol insertion
    const [activeTarget, setActiveTarget] = useState<{ qId: number; field: 'question' | number } | null>(null);

    // Drag & Drop reordering state
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [isDraggingVisually, setIsDraggingVisually] = useState(false);

    const moveQuestion = (fromIdx: number, toIdx: number) => {
        if (toIdx < 0 || toIdx >= questions.length || fromIdx === toIdx) return;
        const newQuestions = [...questions];
        const [item] = newQuestions.splice(fromIdx, 1);
        newQuestions.splice(toIdx, 0, item);
        setQuestions(newQuestions);
    };

    const generateRandomLetter = () => {
        return HUNGARIAN_ALPHABET[Math.floor(Math.random() * HUNGARIAN_ALPHABET.length)];
    };

    const shuffleOptions = (options: string[], incomingCorrectIndex: number) => {
        const indexedOptions = options.map((opt, i) => ({ opt, isCorrect: i === incomingCorrectIndex }));
        const shuffled = [...indexedOptions];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        const newOptions = shuffled.map(o => o.opt);
        const newCorrectIndex = shuffled.findIndex(o => o.isCorrect);
        return { shuffled: newOptions, newCorrectIndex };
    };

    const updateNoiseLetters = (qs: TotoQuestion[]) => {
        return qs.map(q => ({
            ...q,
            randomLetters: q.randomLetters.map(() => generateRandomLetter())
        }));
    };

    const addQuestion = () => {
        if (questions.length >= MAX_QUESTIONS) return;
        setQuestions([...questions, { 
            id: nextId, 
            question: '', 
            options: ['', '', ''], 
            correctAnswerIndex: 0, 
            randomLetters: [generateRandomLetter(), generateRandomLetter(), generateRandomLetter()] 
        }]);
        setNextId(nextId + 1);
    };

    const removeQuestion = (id: number) => {
        if (questions.length <= MIN_QUESTIONS) return;
        setQuestions(questions.filter(q => q.id !== id));
    };

    const updateQuestionField = (id: number, field: keyof TotoQuestion, value: any) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q));
    };

    const updateOption = (qId: number, oIdx: number, value: string) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                const newOptions = [...q.options];
                newOptions[oIdx] = value;
                return { ...q, options: newOptions };
            }
            return q;
        }));
    };

    const insertMathSnippet = (snippet: string) => {
        if (!activeTarget) {
            if (questions.length > 0) {
                const q = questions[0];
                updateQuestionField(q.id, 'question', (q.question || '') + snippet);
                toast.info(`Beszúrva az 1. kérdésbe: ${snippet}`);
            }
            return;
        }

        const q = questions.find(item => item.id === activeTarget.qId);
        if (!q) return;

        if (activeTarget.field === 'question') {
            updateQuestionField(q.id, 'question', (q.question || '') + snippet);
        } else {
            const currentVal = q.options[activeTarget.field] || '';
            updateOption(q.id, activeTarget.field, currentVal + snippet);
        }
    };

    const generateWithAI = async () => {
        if (!aiTopic.trim()) {
            setAiError('Kérlek add meg a témakört!');
            return;
        }

        setAiLoading(true);
        setAiError('');
        setAiSuccess(false);

        try {
            const { data, error } = await invokeAiFunction('generate-toto', {
                topic: aiTopic.trim(), 
                questionCount: aiQuestionCount
            });

            if (error) throw new Error(error.message || 'Hiba az AI hívás során');
            if (!data.questions) throw new Error('Érvénytelen válasz az AI-tól');

            const newQuestions: TotoQuestion[] = data.questions.map((q: any, idx: number) => {
                const { shuffled, newCorrectIndex } = shuffleOptions(
                    (q.options || []).map(repairLatexControlChars),
                    q.correctAnswerIndex
                );
                return {
                    id: nextId + idx,
                    question: repairLatexControlChars(q.question),
                    options: shuffled,
                    correctAnswerIndex: newCorrectIndex,
                    randomLetters: [generateRandomLetter(), generateRandomLetter(), generateRandomLetter()]
                };
            });

            setQuestions(newQuestions);
            setNextId(nextId + newQuestions.length);
            if (data.title) setTitle(data.title);
            setAiSuccess(true);
            setTimeout(() => setAiSuccess(false), 3000);
        } catch (err: any) {
            setAiError(err.message || 'Ismeretlen hiba történt');
        } finally {
            setAiLoading(false);
        }
    };

    const isValid = questions.every(q => q.question.trim() && q.options.every(o => o.trim()));
    const solutionWordMatch = !solutionWord || solutionWord.replace(/\s+/g, '').length === questions.length;

    // Vektoros lap: ugyanazokból a rajzutasításokból készül az előnézet és a PDF.
    const sheet: TotoSheet = useMemo(() => ({
        title, questions, solutionWord, isTopToBottom, groupCount,
    }), [title, questions, solutionWord, isTopToBottom, groupCount]);
    const pages = useMemo(() => (measure ? buildTotoPages(sheet, measure) : null), [sheet, measure]);

    const downloadPDF = async () => {
        if (!isValid || !pages) return;
        if (!solutionWordMatch) {
            setAiError(`A megfejtés hossza (${solutionWord.replace(/\s+/g, '').length}) nem egyezik a kérdések számával (${questions.length})!`);
            return;
        }

        setIsExporting(true);
        try {
            const pdf = await buildPdf([pages.task, pages.key], title || 'Totó');
            pdf.save(`${safeFileName(title || 'toto')}-toto.pdf`);
            toast.success('PDF sikeresen letöltve!');
        } catch (err: any) {
            console.error('PDF generálási hiba:', err);
            toast.error('Hiba a PDF generálása során');
            setAiError('Hiba a PDF generálása során: ' + (err.message || ''));
        } finally {
            setIsExporting(false);
        }
    };

    if (authLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-3 w-full">
            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
            
            {/* Sleek Compact Header Bar */}
            <div className="flex items-center justify-between bg-white border border-slate-200/80 rounded-2xl px-4 py-2.5 shadow-xs">
                <div className="flex items-center gap-3">
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={onBack} 
                        className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 h-8 px-2.5 text-xs font-semibold rounded-xl border border-slate-200"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 mr-1 text-amber-600" /> Vissza
                    </Button>
                    <div className="h-4 w-[1px] bg-slate-200" />
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-amber-100 text-amber-600 rounded-lg">
                            <Trophy className="w-4 h-4" />
                        </div>
                        <div>
                            <h2 className="text-base font-black text-slate-800 leading-tight">Totó Készítő</h2>
                            <p className="text-[11px] text-slate-500 hidden sm:block">13+1 kvíz szerkesztő és PDF export</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Popover open={presetsOpen} onOpenChange={openPresets}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" size="sm" className="h-8 text-xs font-bold border-slate-200 gap-1" title="Mentett totók">
                                <Bookmark className="w-3.5 h-3.5 text-amber-600" />
                                <span className="max-w-[120px] truncate">{activePreset ? activePreset.name : 'Mentettek'}</span>
                                {presets.length > 0 && !activePreset && (
                                    <span className="rounded-full bg-slate-100 px-1.5 text-[10px] font-bold tabular-nums">{presets.length}</span>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent align="end" className="w-80 space-y-3">
                            <div>
                                <p className="mb-1.5 text-sm font-semibold">A mostani totó mentése</p>
                                <form className="flex gap-1.5" onSubmit={(e) => { e.preventDefault(); void storePreset(); }}>
                                    <Input
                                        value={presetName} maxLength={TOTO_PRESET_NAME_MAX} placeholder="Név, pl. 7.a – hatványozás"
                                        onChange={(e) => setPresetName(e.target.value)} className="h-9" aria-label="A totó neve a mentésben"
                                    />
                                    <Button type="submit" size="sm" className="h-9 shrink-0 gap-1 bg-amber-500 hover:bg-amber-600 text-white" disabled={!presetName.trim() || savingPreset}>
                                        {savingPreset ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Mentés
                                    </Button>
                                </form>
                                <p className="mt-1 text-xs text-slate-500">
                                    {sameNamePreset(presetName)
                                        ? 'Ilyen nevű már van: a mentés felülírja.'
                                        : uid ? 'A fiókodba mentjük, minden gépen eléred.' : 'Bejelentkezés nélkül csak ebbe a böngészőbe mentjük.'}
                                </p>
                            </div>
                            <div className="border-t pt-2">
                                <p className="mb-1 text-sm font-semibold">Mentett totók</p>
                                {presets.length === 0 ? (
                                    <p className="text-xs text-slate-500">Még nincs mentett totód. A mentés a kérdéseket, a válaszokat, a megfejtést és a sarokbetűket is megőrzi, így ugyanazt a lapot később újra kinyomtathatod.</p>
                                ) : (
                                    <ul className="max-h-64 space-y-0.5 overflow-y-auto">
                                        {presets.map((p) => (
                                            <li key={p.id} className={cn('flex items-center gap-1 rounded-md', p.id === activePresetId && 'bg-amber-50')}>
                                                <button type="button" onClick={() => loadPreset(p)} className="min-w-0 flex-1 rounded-md px-2 py-1.5 text-left hover:bg-slate-100">
                                                    <span className="block truncate text-sm font-medium">{p.name}</span>
                                                    <span className="block truncate text-xs text-slate-500">
                                                        {p.questions.length} kérdés{p.solutionWord ? ` · megfejtés: ${p.solutionWord}` : ''}
                                                    </span>
                                                </button>
                                                <button type="button" onClick={() => void removePreset(p)} aria-label={`${p.name} törlése`} className="shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </PopoverContent>
                    </Popover>
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs font-bold border-slate-200"
                        onClick={() => setShowPreview(!showPreview)}
                    >
                        <Eye className="w-3.5 h-3.5 mr-1 text-slate-500" /> {showPreview ? 'Szerkesztés' : 'Megoldókulcs'}
                    </Button>
                    <Button 
                        size="sm" 
                        className="h-8 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-xs" 
                        onClick={downloadPDF} 
                        disabled={!isValid || isExporting}
                    >
                        {isExporting ? <Loader2 className="animate-spin w-3.5 h-3.5 mr-1" /> : <Download className="w-3.5 h-3.5 mr-1" />} PDF Letöltés
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 w-full">
                {/* Left: Editor (Narrowed by 40% -> 5 cols) */}
                <div className="lg:col-span-5 xl:col-span-5 space-y-3">
                    {/* Compact AI Panel */}
                    <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-1.5">
                            <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> AI Generálás
                            </h3>
                            {!user && <span className="text-[10px] text-amber-400 font-medium">🔒 Bejelentkezés szükséges</span>}
                        </div>
                        <div className="flex gap-2 items-center">
                            <input 
                                type="text" 
                                placeholder="Témakör (pl. 7. osztályos hatványozás azonosságai)" 
                                value={aiTopic} 
                                onChange={e => setAiTopic(e.target.value)}
                                className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs placeholder:text-slate-500 outline-none focus:border-amber-500 transition-all"
                            />
                            <div className="w-14 shrink-0">
                                <input 
                                    type="number" 
                                    value={aiQuestionCount} 
                                    onChange={e => setAiQuestionCount(Number(e.target.value))} 
                                    title="Kérdések száma"
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-white text-xs text-center font-bold outline-none focus:border-amber-500" 
                                />
                            </div>
                            <Button 
                                onClick={() => user ? generateWithAI() : setIsAuthModalOpen(true)} 
                                disabled={aiLoading} 
                                size="sm"
                                className="h-8 px-3 bg-gradient-to-r from-amber-500 to-orange-500 font-bold text-xs shrink-0"
                            >
                                {aiLoading ? <Loader2 className="animate-spin w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 mr-1" />} Generálás
                            </Button>
                        </div>
                    </div>

                    {/* Compact Basic Info & Settings */}
                    <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-xs space-y-2.5">
                        <div className="flex flex-col sm:flex-row gap-2 items-center">
                            <input 
                                type="text" 
                                placeholder="Totó címe" 
                                value={title} 
                                onChange={e => setTitle(e.target.value)}
                                className="w-full sm:flex-1 text-sm font-bold bg-slate-50/70 border border-slate-200/80 rounded-lg px-3 py-1.5 focus:border-amber-500 outline-none"
                            />
                            {/* PDF Groups Selector */}
                            <div className="flex items-center gap-1 shrink-0 bg-slate-100/70 p-1 rounded-lg border border-slate-200/60">
                                <span className="text-[10px] font-bold text-slate-500 px-1.5">PDF oszlopok:</span>
                                {[1, 2, 3, 4].map(num => (
                                    <button
                                        key={num}
                                        type="button"
                                        onClick={() => setGroupCount(num)}
                                        className={cn(
                                            "w-6 h-6 text-xs font-bold rounded flex items-center justify-center transition-all",
                                            groupCount === num ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:bg-slate-200"
                                        )}
                                    >
                                        {num}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Secret Word & Direction */}
                        <div className="flex flex-col sm:flex-row gap-2 items-center pt-2 border-t border-slate-100">
                            <div className="flex-1 w-full flex items-center gap-2">
                                <label className="text-[10px] font-bold text-slate-500 uppercase shrink-0">Megfejtés:</label>
                                <input 
                                    type="text" 
                                    placeholder="pl. VAKÁCIÓ" 
                                    value={solutionWord} 
                                    onChange={e => setSolutionWord(e.target.value.toUpperCase())}
                                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider focus:border-amber-500 outline-none"
                                />
                            </div>
                            <div className="flex gap-1 shrink-0">
                                <Button 
                                    variant={isTopToBottom ? 'default' : 'outline'} 
                                    size="sm" 
                                    onClick={() => setIsTopToBottom(true)}
                                    className={cn("text-[10px] h-7 px-2.5", isTopToBottom ? "bg-amber-500 hover:bg-amber-600" : "border-slate-200")}
                                >
                                    <ChevronDown className="w-3 h-3 mr-1" /> Fentről le
                                </Button>
                                <Button 
                                    variant={!isTopToBottom ? 'default' : 'outline'} 
                                    size="sm" 
                                    onClick={() => setIsTopToBottom(false)}
                                    className={cn("text-[10px] h-7 px-2.5", !isTopToBottom ? "bg-amber-500 hover:bg-amber-600" : "border-slate-200")}
                                >
                                    <ChevronUp className="w-3 h-3 mr-1" /> Lentről fel
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Compact Math Quick Toolbar */}
                    <div className="bg-amber-50/70 rounded-xl p-2.5 border border-amber-200/60 shadow-2xs flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] font-bold text-amber-900 flex items-center gap-1 shrink-0">
                            <Sigma className="w-3.5 h-3.5 text-amber-600" /> Képlet:
                        </span>
                        <div className="flex flex-wrap gap-1">
                            {MATH_SHORTCUTS.map(sc => (
                                <button
                                    key={sc.label}
                                    type="button"
                                    onClick={() => insertMathSnippet(sc.snippet)}
                                    title={sc.desc}
                                    className="px-2 py-0.5 bg-white hover:bg-amber-100 border border-amber-300/80 rounded text-[11px] font-semibold text-amber-950 transition-colors shadow-2xs active:scale-95"
                                >
                                    {sc.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Questions Section */}
                    <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-xs space-y-3">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                                Kérdések ({questions.length})
                            </h3>
                            <Button 
                                size="sm" 
                                onClick={addQuestion} 
                                className="bg-amber-500 hover:bg-amber-600 text-white text-[11px] h-7 font-bold px-2.5"
                            >
                                <Plus className="w-3 h-3 mr-1" /> Új kérdés
                            </Button>
                        </div>
                        <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                            {questions.map((q, qIdx) => {
                                const hasQuestionMath = hasMathMarkup(q.question);

                                return (
                                    <div 
                                        key={q.id}
                                        draggable={true}
                                        onDragStart={(e) => {
                                            setDraggedIndex(qIdx);
                                            e.dataTransfer.effectAllowed = 'move';
                                            setTimeout(() => setIsDraggingVisually(true), 0);
                                        }}
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            if (draggedIndex === null || draggedIndex === qIdx) return;

                                            const targetRect = e.currentTarget.getBoundingClientRect();
                                            const targetMiddle = targetRect.top + targetRect.height / 2;
                                            const isDraggingDown = draggedIndex < qIdx;

                                            if (isDraggingDown && e.clientY < targetMiddle) return;
                                            if (!isDraggingDown && e.clientY > targetMiddle) return;

                                            const newQuestions = [...questions];
                                            const [draggedItem] = newQuestions.splice(draggedIndex, 1);
                                            newQuestions.splice(qIdx, 0, draggedItem);

                                            setQuestions(newQuestions);
                                            setDraggedIndex(qIdx);
                                        }}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            setDraggedIndex(null);
                                            setIsDraggingVisually(false);
                                        }}
                                        onDragEnd={() => {
                                            setDraggedIndex(null);
                                            setIsDraggingVisually(false);
                                        }}
                                        className={cn(
                                            "p-2.5 rounded-xl border transition-all relative group",
                                            draggedIndex === qIdx && isDraggingVisually
                                                ? "opacity-30 border-dashed border-amber-400 bg-amber-100/50"
                                                : "opacity-100 bg-slate-50/80 border-slate-200/80 hover:border-amber-300"
                                        )}
                                    >
                                        {/* Action buttons on top-right: Move up, Move down, Delete */}
                                        <div className="absolute top-2 right-2 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all bg-white/95 backdrop-blur-xs rounded-lg p-0.5 border border-slate-200 shadow-xs z-10">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    moveQuestion(qIdx, qIdx - 1);
                                                }}
                                                disabled={qIdx === 0}
                                                className="p-1 text-slate-400 hover:text-amber-600 disabled:opacity-20 disabled:hover:text-slate-400 transition-colors"
                                                title="Mozgatás feljebb"
                                            >
                                                <ChevronUp className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    moveQuestion(qIdx, qIdx + 1);
                                                }}
                                                disabled={qIdx === questions.length - 1}
                                                className="p-1 text-slate-400 hover:text-amber-600 disabled:opacity-20 disabled:hover:text-slate-400 transition-colors"
                                                title="Mozgatás lejjebb"
                                            >
                                                <ChevronDown className="w-3.5 h-3.5" />
                                            </button>
                                            <div className="w-px h-3 bg-slate-200 my-auto" />
                                            <button 
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeQuestion(q.id);
                                                }} 
                                                className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                                                title="Törlés"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>

                                        <div className="space-y-1">
                                            <div className="flex gap-1.5 items-center pr-16">
                                                {/* Drag handle */}
                                                <div 
                                                    className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-amber-600 transition-colors p-0.5 shrink-0"
                                                    title="Húzd a sorrend módosításához"
                                                >
                                                    <GripVertical className="w-3.5 h-3.5" />
                                                </div>

                                                <div className="w-5 h-5 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-[10px] font-black shrink-0">
                                                    {qIdx + 1}
                                                </div>
                                                <input 
                                                    value={q.question} 
                                                    onFocus={() => setActiveTarget({ qId: q.id, field: 'question' })}
                                                    onChange={e => updateQuestionField(q.id, 'question', e.target.value)}
                                                    placeholder="Kérdés szövege vagy képlet (pl. Mennyi $5^2 \cdot 5^3$?)..." 
                                                    className="flex-1 bg-transparent border-b border-slate-200 focus:border-amber-500 transition-all text-xs outline-none py-0.5"
                                                />
                                            </div>
                                            {hasQuestionMath && (
                                                <div className="ml-11 text-[11px] text-slate-700 bg-amber-50/70 border border-amber-200/60 rounded px-2 py-0.5 flex items-center gap-1.5">
                                                    <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                                                    <span className="font-semibold text-amber-900 text-[9px] uppercase">Képlet:</span>
                                                    <MathHint text={q.question} measure={measure} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-3 gap-2 pl-5">
                                            {q.options.map((opt, oIdx) => {
                                                const hasOptMath = hasMathMarkup(opt);
                                                return (
                                                    <div key={oIdx} className="space-y-0.5">
                                                        <div className="flex items-center gap-1">
                                                            <input 
                                                                type="radio" 
                                                                name={`correct-${q.id}`} 
                                                                checked={q.correctAnswerIndex === oIdx} 
                                                                onChange={() => updateQuestionField(q.id, 'correctAnswerIndex', oIdx)}
                                                                className="w-3 h-3 text-amber-500"
                                                            />
                                                            <span className="text-[10px] font-bold text-slate-400">
                                                                {oIdx === 2 ? 'X' : oIdx + 1}
                                                            </span>
                                                        </div>
                                                        <input 
                                                            value={opt} 
                                                            onFocus={() => setActiveTarget({ qId: q.id, field: oIdx })}
                                                            onChange={e => updateOption(q.id, oIdx, e.target.value)}
                                                            placeholder="Válasz..." 
                                                            className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-xs outline-none focus:border-amber-500"
                                                        />
                                                        {hasOptMath && (
                                                            <div className="text-[10.5px] text-slate-800 bg-amber-50/70 border border-amber-200/50 rounded px-1 py-0.5 truncate flex items-center justify-center min-h-[18px]">
                                                                <MathHint text={opt} measure={measure} size={8.5} />
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {aiError && (
                        <p className="text-xs text-red-500 bg-red-50 p-2.5 rounded-xl border border-red-100 flex items-center gap-1.5">
                            {aiError}
                        </p>
                    )}
                </div>

                {/* Right: Live Preview (7 cols) – a letöltendő PDF oldala */}
                <div className="lg:col-span-7 xl:col-span-7 bg-slate-50/80 rounded-2xl border border-slate-200/80 p-3 sm:p-5 flex flex-col items-center justify-start space-y-4">
                    <div className="w-full max-w-[820px]">
                        {fontError ? (
                            <p className="rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600">
                                Nem sikerült betölteni a betűkészletet. Frissítsd az oldalt, és próbáld újra.
                            </p>
                        ) : pages ? (
                            <SvgPage
                                page={showPreview ? pages.key : pages.task}
                                label={showPreview ? 'A totó megoldókulcsa' : 'A totó feladatlapja'}
                                className="w-full h-auto bg-white shadow-md border border-slate-200"
                            />
                        ) : (
                            <div className="flex aspect-[210/297] w-full items-center justify-center bg-white shadow-md border border-slate-200">
                                <Loader2 className="animate-spin text-slate-400" />
                            </div>
                        )}
                    </div>

                    {/* Preview Controls */}
                    <div className="flex flex-col items-center gap-1.5">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setQuestions(updateNoiseLetters(questions))}
                            className="text-slate-500 hover:text-amber-600 text-xs h-8 px-3"
                        >
                            <RotateCcw className="w-3.5 h-3.5 mr-1.5" /> Véletlen betűk újragenerálása
                        </Button>
                        {!solutionWordMatch && (
                            <p className="text-xs text-amber-600 font-bold animate-pulse text-center">
                                ⚠️ A megfejtés hossza ({solutionWord.replace(/\s+/g, '').length}) nem egyezik a kérdésekkel ({questions.length})!
                            </p>
                        )}
                        {pages?.overflow && (
                            <p className="text-xs text-amber-600 font-bold text-center">
                                ⚠️ Túl sok szöveg: a lap a legkisebb betűmérettel sem fér el teljesen. Rövidíts a kérdéseken!
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
