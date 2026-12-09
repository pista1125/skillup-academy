import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    Plus,
    Trash2,
    Download,
    Eye,
    Sparkles,
    Loader2,
    AlertCircle,
    RotateCcw,
    Puzzle,
    CheckCircle2,
    Variable,
    ImageIcon,
    FileText,
    Sigma,
    Upload
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineSvg } from '@/lib/vectorPdf/InlineSvg';
import { loadImageAsset, type ImageAsset } from '@/lib/vectorPdf/images';
import { parseMathText } from '@/lib/vectorPdf/latex';
import { buildPdf, safeFileName } from '@/lib/vectorPdf/renderPdf';
import { SvgPage } from '@/lib/vectorPdf/SvgPage';
import type { Measure } from '@/lib/vectorPdf/types';
import { useVectorMeasure } from '@/lib/vectorPdf/useMeasure';
import { buildMatchingPages, posOf, type MatchingSheet } from './matchingPdf';
import { invokeAiFunction } from '@/lib/aiService';
import { useAuth } from '@/contexts/AuthContext';
import { AuthModal } from '@/components/auth/AuthModal';
import { toast } from 'sonner';

export type MatchingItemType = 'text' | 'math' | 'image';

export interface MatchingElement {
    content: string;
    type: MatchingItemType;
}

interface MatchingGroup {
    id: string;
    elements: MatchingElement[];
}

interface GridItem {
    id: string;
    content: string;
    type: MatchingItemType;
    groupId: string;
    elementIndex: number;
    gridPos?: string; 
}

interface MatchingCreatorProps {
    onBack: () => void;
}

const MAX_PAIRS = 12;
const MIN_PAIRS = 2;

const COLORS = [
    { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', btn: 'text-blue-500' },
    { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', btn: 'text-indigo-500' },
    { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', btn: 'text-purple-500' },
    { bg: 'bg-teal-100', text: 'text-teal-600', border: 'border-teal-200', btn: 'text-teal-500' }
];
const LABELS = ['A', 'B', 'C', 'D'];

/** A beírt elem kis képe – ugyanaz a szedés, mint a PDF-ben. */
const MathRenderer = ({ tex, measure, className }: { tex: string; measure: Measure | null; className?: string }) => {
    const inline = useMemo(() => parseMathText(tex.includes('$') ? tex : `$${tex}$`), [tex]);
    if (!measure) return <span className={className}>{tex}</span>;
    return <InlineSvg inline={inline} measure={measure} size={10} scale={3.2} className={cn('max-w-full', className)} />;
};

export function MatchingCreator({ onBack }: MatchingCreatorProps) {
    const { user, loading: authLoading } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    const [groupSize, setGroupSize] = useState<number>(2);
    const [groups, setGroups] = useState<MatchingGroup[]>([
        { id: '1', elements: [{ content: '', type: 'math' }, { content: '', type: 'text' }, { content: '', type: 'text' }, { content: '', type: 'text' }] },
        { id: '2', elements: [{ content: '', type: 'math' }, { content: '', type: 'text' }, { content: '', type: 'text' }, { content: '', type: 'text' }] },
        { id: '3', elements: [{ content: '', type: 'math' }, { content: '', type: 'text' }, { content: '', type: 'text' }, { content: '', type: 'text' }] }
    ]);
    const [title, setTitle] = useState('Párosító Feladat');
    const [solution, setSolution] = useState('');
    const [showPreview, setShowPreview] = useState(false);
    const [shuffledItems, setShuffledItems] = useState<GridItem[]>([]);

    const [aiTopic, setAiTopic] = useState('');
    const [aiPairCount, setAiPairCount] = useState(5);
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState('');
    const [aiSuccess, setAiSuccess] = useState(false);

    const [isExporting, setIsExporting] = useState(false);
    const { measure, fontError } = useVectorMeasure();
    const [images, setImages] = useState<Record<string, ImageAsset | null>>({});

    useEffect(() => {
        handleShuffle();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [groupSize]);

    useEffect(() => {
        if (shuffledItems.length === 0) return;

        setShuffledItems(prev => prev.map(item => {
            const group = groups.find(g => g.id === item.groupId);
            if (!group || !group.elements[item.elementIndex]) return item;
            
            const newContent = group.elements[item.elementIndex].content;
            const newType = group.elements[item.elementIndex].type;
            
            return { ...item, content: newContent, type: newType };
        }));
    }, [groups]);

    const handleShuffle = () => {
        const validGroups = groups.filter(g => g.elements.slice(0, groupSize).every(e => e.content.trim()));
        const items: GridItem[] = [];
        
        validGroups.forEach(g => {
            for (let i = 0; i < groupSize; i++) {
                items.push({ 
                    id: `${g.id}-${i}`, 
                    content: g.elements[i].content, 
                    type: g.elements[i].type, 
                    groupId: g.id, 
                    elementIndex: i 
                });
            }
        });

        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }

        items.forEach((item, idx) => {
            item.gridPos = posOf(idx);
        });

        setShuffledItems(items);
    };

    // A képelemek betöltése (PNG-vé alakítva), hogy a lapra és a PDF-be is bekerüljenek.
    useEffect(() => {
        const srcs = [...new Set(shuffledItems.filter(it => it.type === 'image' && it.content).map(it => it.content))];
        const missing = srcs.filter(src => !(src in images));
        if (!missing.length) return;
        let alive = true;
        Promise.all(missing.map(async src => [src, await loadImageAsset(src)] as const)).then(results => {
            if (alive) setImages(prev => ({ ...prev, ...Object.fromEntries(results) }));
        });
        return () => { alive = false; };
    }, [shuffledItems, images]);

    const sheet: MatchingSheet = useMemo(() => ({
        title,
        groupSize,
        solution,
        items: shuffledItems.map(it => ({ pos: it.gridPos || '', content: it.content, type: it.type, groupId: it.groupId, elementIndex: it.elementIndex })),
        images,
    }), [title, groupSize, solution, shuffledItems, images]);
    const pages = useMemo(() => (measure && sheet.items.length ? buildMatchingPages(sheet, measure) : null), [measure, sheet]);

    const addGroup = () => {
        if (groups.length >= MAX_PAIRS) return;
        setGroups([...groups, { 
            id: Math.random().toString(36).substr(2, 9), 
            elements: Array(4).fill(null).map((_, i) => ({ content: '', type: i === 0 ? 'math' : 'text' }))
        }]);
    };

    const removeGroup = (id: string) => {
        if (groups.length <= MIN_PAIRS) return;
        setGroups(groups.filter(g => g.id !== id));
    };

    const updateElement = (id: string, index: number, value: string) => {
        setGroups(groups.map(g => {
            if (g.id !== id) return g;
            const newElements = [...g.elements];
            newElements[index] = { ...newElements[index], content: value };
            return { ...g, elements: newElements };
        }));
    };

    const updateElementType = (id: string, index: number, type: MatchingItemType) => {
        setGroups(groups.map(g => {
            if (g.id !== id) return g;
            const newElements = [...g.elements];
            newElements[index] = { ...newElements[index], type };
            return { ...g, elements: newElements };
        }));
    };

    const insertFraction = (id: string, index: number) => {
        const group = groups.find(g => g.id === id);
        if (!group) return;
        updateElement(id, index, group.elements[index].content + '\\frac{}{}');
    };

    const processImageFile = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(file);
        });
    };

    const handleImageUpload = async (id: string, index: number, file: File) => {
        try {
            const base64 = await processImageFile(file);
            updateElement(id, index, base64);
            updateElementType(id, index, 'image');
        } catch (err) {
            toast.error('Hiba a kép feldolgozása során');
        }
    };

    const handlePaste = async (id: string, index: number, e: React.ClipboardEvent) => {
        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                const file = items[i].getAsFile();
                if (file) {
                    e.preventDefault();
                    await handleImageUpload(id, index, file);
                }
            }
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
            const { data, error } = await invokeAiFunction('generate-matching-pairs', {
                topic: aiTopic.trim(), 
                pairCount: aiPairCount, 
                groupSize 
            });

            if (error) throw new Error(error.message || 'Hiba az AI hívás során');
            if (!data.groups) throw new Error('Érvénytelen válasz az AI-tól');

            const newGroups: MatchingGroup[] = data.groups.map((g: any) => {
                const elements = Array(4).fill(null).map((_, i) => ({ content: '', type: 'text' as MatchingItemType }));
                g.elements.forEach((el: any, i: number) => {
                    if (i < 4) {
                        elements[i] = {
                            content: el.content,
                            type: el.type || (el.content?.includes('\\') ? 'math' : 'text')
                        };
                    }
                });
                return {
                    id: Math.random().toString(36).substr(2, 9),
                    elements
                };
            });

            setGroups(newGroups);
            if (data.title) setTitle(data.title);
            setAiSuccess(true);
            setTimeout(() => setAiSuccess(false), 3000);
        } catch (err: any) {
            setAiError(err.message || 'Ismeretlen hiba történt');
        } finally {
            setAiLoading(false);
        }
    };

    const validGroupsCount = groups.filter(g => g.elements.slice(0, groupSize).every(e => e.content.trim())).length;

    const downloadPDF = async () => {
        if (validGroupsCount < MIN_PAIRS) {
            toast.error('Legalább 2 teljes csoport szükséges!');
            return;
        }

        if (solution.trim() && solution.length !== validGroupsCount) {
            toast.error(`A megoldási szó hossza (${solution.length}) nem egyezik a csoportok számával (${validGroupsCount})!`);
            return;
        }

        if (!pages) return;
        setIsExporting(true);
        try {
            const pdf = await buildPdf([pages.task, pages.key], title || 'Párosító');
            pdf.save(`${safeFileName(title || 'parosito')}.pdf`);
        } catch (err) {
            console.error(err);
            toast.error('Hiba a PDF generálása során');
        } finally {
            setIsExporting(false);
        }
    };

    if (authLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-6">
            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
            
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-white/20 border border-white/20 mb-4">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Vissza
                </Button>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm"><Puzzle className="w-8 h-8" /></div>
                    <div>
                        <h2 className="text-2xl font-black italic">Párosító Készítő</h2>
                        <p className="text-white/80 text-sm font-medium">Készíts nyomtatható csoportosító feladatokat koordináta-rendszerrel!</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700 shadow-xl">
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold text-white flex items-center gap-2"><Sparkles className="w-4 h-4 text-blue-400" /> AI Generálás</h3>
                                <div className="flex bg-black/50 p-1 rounded-xl">
                                    {[2, 3, 4].map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setGroupSize(size)}
                                            className={cn(
                                                "px-3 py-1 rounded-lg text-xs font-bold transition-colors",
                                                groupSize === size ? "bg-blue-500 text-white" : "text-slate-400 hover:text-white hover:bg-white/10"
                                            )}
                                        >
                                            {size} elemű
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <input 
                                type="text" placeholder="Témakör (pl. Törtek és tizedes törtek)" 
                                value={aiTopic} onChange={e => setAiTopic(e.target.value)}
                                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:border-blue-500 outline-none"
                            />
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Csoportok száma</label>
                                    <input type="number" value={aiPairCount} min={2} max={12} onChange={e => setAiPairCount(Number(e.target.value))} className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-1.5 text-white" />
                                </div>
                                <Button 
                                    onClick={() => user ? generateWithAI() : setIsAuthModalOpen(true)} 
                                    disabled={aiLoading} 
                                    className="h-12 mt-4 flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 font-bold"
                                >
                                    {aiLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />} Generálás
                                </Button>
                            </div>
                            {!user && <p className="text-[10px] text-blue-400 font-bold text-center">🔒 Jelentkezz be az AI használatához!</p>}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Lecke címe</label>
                            <input 
                                type="text" placeholder="Lecke címe" value={title} onChange={e => setTitle(e.target.value)}
                                className="w-full text-lg font-bold border-none focus:ring-0 p-0"
                            />
                        </div>
                        <div className="h-px bg-slate-100" />
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Megoldás (Pl. egy szó, amit a párosítás kiad)</label>
                            <input 
                                type="text" placeholder="Megoldási szó (opcionális)" value={solution} onChange={e => setSolution(e.target.value)}
                                className={cn(
                                    "w-full text-sm font-semibold border-none focus:ring-0 p-0 text-blue-600 placeholder:text-slate-300",
                                    solution.trim() && solution.length !== validGroupsCount && "text-red-500"
                                )}
                            />
                            {solution.trim() && solution.length !== validGroupsCount && (
                                <p className="text-[10px] text-red-500 font-bold mt-1 animate-pulse">
                                    ⚠️ A szó hossza ({solution.length}) nem egyezik a csoportok számával ({validGroupsCount})!
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-slate-800">Csoportok ({groups.length})</h3>
                            <Button size="sm" onClick={addGroup} disabled={groups.length >= MAX_PAIRS} className="bg-blue-500 hover:bg-blue-600 text-xs"><Plus className="w-3 h-3 mr-1" /> Új csoport</Button>
                        </div>
                        <div className="space-y-3 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                            {groups.map((g, idx) => (
                                <div key={g.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col gap-3 relative group">
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-black">{idx + 1}.</div>
                                        <Button 
                                            variant="ghost" size="icon" onClick={() => removeGroup(g.id)}
                                            className="text-slate-300 hover:text-red-500 h-6 w-6"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>

                                    {g.elements.slice(0, groupSize).map((el, elIdx) => {
                                        const color = COLORS[elIdx];
                                        return (
                                            <div key={elIdx} className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-4 text-center font-bold text-slate-400 text-xs">{LABELS[elIdx]}</div>
                                                    <div className="flex bg-white rounded-lg border border-slate-200 p-0.5">
                                                        <Button size="icon" variant="ghost" onClick={() => updateElementType(g.id, elIdx, 'math')} className={cn("h-7 w-7 rounded-md", el.type === 'math' ? `${color.bg} ${color.text}` : "text-slate-400")} title="Matematika (LaTeX)"><Sigma className="w-3.5 h-3.5" /></Button>
                                                        <Button size="icon" variant="ghost" onClick={() => updateElementType(g.id, elIdx, 'text')} className={cn("h-7 w-7 rounded-md", el.type === 'text' ? `${color.bg} ${color.text}` : "text-slate-400")} title="Szöveg"><FileText className="w-3.5 h-3.5" /></Button>
                                                        <Button size="icon" variant="ghost" onClick={() => updateElementType(g.id, elIdx, 'image')} className={cn("h-7 w-7 rounded-md", el.type === 'image' ? `${color.bg} ${color.text}` : "text-slate-400")} title="Kép (URL / Feltöltés / Ctrl+V)"><ImageIcon className="w-3.5 h-3.5" /></Button>
                                                        {el.type === 'math' && (
                                                            <Button size="sm" variant="ghost" className={cn("h-7 px-2 text-[10px] font-bold border-l border-slate-200", color.btn)} onClick={() => insertFraction(g.id, elIdx)}>Tört</Button>
                                                        )}
                                                        {el.type === 'image' && (
                                                            <div className="flex border-l border-slate-200">
                                                                <Button size="sm" variant="ghost" className={cn("h-7 px-2 text-[10px] font-bold", color.btn)} onClick={() => { const url = window.prompt('URL:'); if (url) updateElement(g.id, elIdx, url); }}>Link</Button>
                                                                <label className={cn("h-7 px-2 flex items-center justify-center cursor-pointer hover:bg-slate-100 rounded transition-colors", color.btn)}><Upload className="w-3.5 h-3.5" /><input type="file" className="hidden" accept="image/*" onChange={(e) => e.target.files?.[0] && handleImageUpload(g.id, elIdx, e.target.files[0])} /></label>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <input 
                                                        value={el.content.startsWith('data:') ? '[Feltöltött kép]' : el.content} 
                                                        onChange={e => updateElement(g.id, elIdx, e.target.value)}
                                                        onPaste={(e) => handlePaste(g.id, elIdx, e)}
                                                        readOnly={el.content.startsWith('data:')}
                                                        placeholder={el.type === 'math' ? "LaTeX" : el.type === 'image' ? "URL vagy Ctrl+V" : "Szöveg"} 
                                                        className={cn("flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm", el.content.startsWith('data:') && "bg-slate-50 text-slate-500 italic")}
                                                    />
                                                    {el.content.startsWith('data:') && <Button size="icon" variant="ghost" onClick={() => updateElement(g.id, elIdx, '')} className="h-8 w-8 text-slate-400 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></Button>}
                                                </div>
                                                {el.content.trim() && (
                                                    <div className="ml-8 p-2 bg-white rounded-lg border border-slate-100 min-h-[40px] flex items-center justify-center">
                                                        {el.type === 'math' && <MathRenderer tex={el.content} measure={measure} />}
                                                        {el.type === 'text' && <span className="text-sm font-bold">{el.content}</span>}
                                                        {el.type === 'image' && (
                                                            el.content.startsWith('http') || el.content.startsWith('data:') ? (
                                                                <img src={el.content} alt="preview" className="max-h-24 rounded object-contain shadow-sm" onError={(e) => (e.currentTarget.src = 'https://placehold.co/100x100?text=Hibás+URL')} />
                                                            ) : <div className="text-[10px] text-slate-400 italic py-2">Érvénytelen kép URL</div>
                                                        )}
                                                    </div>
                                                )}
                                                {elIdx < groupSize - 1 && <div className="h-px bg-slate-200 w-1/3 mx-auto my-2" />}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" className="flex-1 font-bold border-2" onClick={() => setShowPreview(!showPreview)}>
                            <Eye className="w-4 h-4 mr-2" /> {showPreview ? 'Feladatlap' : 'Megoldókulcs'}
                        </Button>
                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700 font-bold" onClick={downloadPDF} disabled={isExporting}>
                            {isExporting ? <Loader2 className="animate-spin mr-2" /> : <Download className="w-4 h-4 mr-2" />} PDF Letöltés
                        </Button>
                    </div>

                    {aiError && <p className="text-xs text-red-500 bg-red-50 p-3 rounded-xl border border-red-100 flex items-center gap-2"><AlertCircle className="w-4 h-4" /> {aiError}</p>}
                </div>

                <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-6 flex flex-col items-center min-h-[600px]">
                    <div className="w-full max-w-[520px]">
                        {fontError ? (
                            <p className="rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600">
                                Nem sikerült betölteni a betűkészletet. Frissítsd az oldalt, és próbáld újra.
                            </p>
                        ) : pages ? (
                            <SvgPage
                                page={showPreview ? pages.key : pages.task}
                                label={showPreview ? 'A párosító megoldókulcsa' : 'A párosító feladatlapja'}
                                className="w-full h-auto bg-white shadow-2xl border border-slate-200"
                            />
                        ) : (
                            <div className="flex aspect-[210/297] w-full items-center justify-center bg-white shadow-2xl border border-slate-200 text-sm text-slate-400 p-6 text-center">
                                {measure ? 'Tölts ki legalább két teljes csoportot, és itt megjelenik a lap.' : <Loader2 className="animate-spin" />}
                            </div>
                        )}
                    </div>

                    <div className="mt-6 flex flex-col items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={handleShuffle} className="text-slate-400 hover:text-blue-500 text-[10px]">
                            <RotateCcw className="w-3 h-3 mr-1" /> Rács újrakeverése
                        </Button>
                        {pages?.overflow && (
                            <p className="text-xs text-amber-600 font-bold text-center">
                                ⚠️ Túl sok tartalom: a lap a legkisebb betűmérettel sem fér el teljesen.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
